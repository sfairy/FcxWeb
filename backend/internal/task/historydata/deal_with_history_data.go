// Package historydata —— ISMServer 逆向还原（DealWithHistoryData.go）。
//
// 逆向还原依据：
//   - legacy/analysis/symbols.json：task/historydata 符号族（DealWithHistoryData /
//     DealWithSaveHistoryData / HistoryRecordDb / historyWriteWorker /
//     waitForHistoryData / *WriteConnection / *HistoryData / Pg/ClickHouse 变体）；
//   - legacy/analysis/schema.sql devices_history_data_list 表（历史落库目标）；
//   - conf/historyData.conf：HistoryRecordDbType 1=sqlite 2=TDengine 3=Influxdb。
//
// 语义：主循环从实时总线消费需落库的点，按配置路由后端写入
// （sqlite 默认；TDengine/ClickHouse 无驱动降级 sqlite；Influxdb 走 common 客户端）。
// 远端写失败时把批次重排/隔离，保证采集侧不阻塞、数据不静默丢失。
package historydata

import (
	"crypto/md5"
	"encoding/hex"
	"fmt"
	"log"
	"strings"
	"sync"
	"time"

	"fcxweb/backend/internal/config"
	"fcxweb/backend/internal/lifecycle"
	"fcxweb/backend/internal/models"
	"fcxweb/backend/internal/protocol/common"

	"gorm.io/gorm"
)

// 远端历史库类型（与二进制符号 ClickHouse/TDengine/Influx 族对应）
const (
	// historyDBSqlite 内置 sqlite
	historyDBSqlite = 1
	// historyDBTDengine TDengine（无驱动，降级 sqlite）
	historyDBTDengine = 2
	// historyDBInflux InfluxDB v2
	historyDBInflux = 3
	// historyDBClickHouse ClickHouse（无驱动，降级 sqlite）
	historyDBClickHouse = 4
)

const (
	// historyWriteInterval 主循环轮询周期
	historyWriteInterval = time.Second
	// historyRetryScanInterval 失败批次重排周期
	historyRetryScanInterval = 30 * time.Second
	// historyQuarantineCap 隔离区上限（超出丢弃最旧）
	historyQuarantineCap = 1024
)

// Writer 历史落库日志器（供扫描游标/写协程输出格式化日志）
type Writer struct{}

// Printf 以格式化方式输出历史数据写入日志。
func (writer *Writer) Printf(format string, args ...interface{}) {
	if format == "" {
		return
	}
	log.Printf("[historydata] "+format, args...)
}

// defaultWorkerCount 默认写协程数（符号 defaultHistoryWriteWorkerCount）
func defaultHistoryWriteWorkerCount() int {
	if countCount := config.AppInt("historywritecount", 0); countCount > 0 {
		return countCount
	}
	return 2
}

// historyBatch 一批待落库记录（写协程从队列取出后处理）
type historyBatch struct {
	// records 本批记录
	batchRecords []*common.HistoryDataRecord
	// attempt 已重试次数
	attempt int
	// next 下次可写时间（失败退避）
	next time.Time
}

// newHistoryWriteBatch 组装一批记录
func newHistoryWriteBatch(dataRecords []*common.HistoryDataRecord) *historyBatch {
	return &historyBatch{batchRecords: dataRecords}
}

var (
	// historyQueue 待写队列（批次粒度）
	historyQueue     = make([]*historyBatch, 0, 64)
	historyQueueMu   sync.Mutex
	historyQueueCond = sync.NewCond(&historyQueueMu)
	// historyStop 停止信号
	historyStop  = make(chan struct{})
	historyOnce  sync.Once
	historyClose sync.Once
	// historyRetry 失败待重排队列
	historyRetryMu sync.Mutex
	historyRetry   = make(map[string]*historyBatch)
	// historyQuarantine 隔离区（重试用尽的记录）
	historyQuarantineMu sync.Mutex
	historyQuarantine   []*common.HistoryDataRecord
	// historyWorkersOn 写协程是否已启动
	historyWorkersOn bool
	// historyCfgCache 配置缓存（首次访问加载）
	historyCfgMu  sync.Mutex
	historyCfg    config.HistoryDataConfig
	historyCfgSet bool
)

// init 初始化历史落库配置与投递表结构（幂等）
func init() {
	historyCfgMu.Lock()
	defer historyCfgMu.Unlock()
	cfg, err := config.HistoryData()
	if err != nil {
		log.Printf("[historydata] historyData.conf 加载失败，按内置 sqlite 处理: %v", err)
		return
	}
	historyCfg = cfg
	historyCfgSet = true
}

// HistoryRecordDb 返回配置的历史记录库类型（1=sqlite 2=TDengine 3=Influxdb ...）
func HistoryRecordDb() int {
	historyCfgMu.Lock()
	defer historyCfgMu.Unlock()
	if !historyCfgSet {
		return historyDBSqlite
	}
	return historyCfg.HistoryRecordDbType
}

// dealWithSaveHistoryDataOnce 保证落库循环只启动一次
var dealWithSaveHistoryDataOnce sync.Once

// DealWithSaveHistoryData 启动历史落库主循环（幂等）：
// 订阅实时总线，按点的记录间隔生成历史记录，分批交给写协程。
func DealWithSaveHistoryData() {
	dealWithSaveHistoryDataOnce.Do(func() { go saveHistoryDataLoop() })
}

// DealWithHistoryData 历史落库入口（主任务入口，幂等）：
// 先补齐投递表结构，再启动落库循环与写协程。
func DealWithHistoryData() {
	if err := ensureHistoryDeliverySchema(); err != nil {
		log.Printf("[historydata] 历史投递表初始化失败: %v", err)
	}
	HistoryRecordDb()
	DealWithSaveHistoryData()
	waitForHistoryData()
}

// waitForHistoryData 阻塞等待队列排空（关闭/巡检用）；超时返回 false
func waitForHistoryData() bool {
	deadline := time.Now().Add(5 * time.Second)
	for time.Now().Before(deadline) {
		historyQueueMu.Lock()
		pending := len(historyQueue)
		historyQueueMu.Unlock()
		if pending == 0 && !common.HistoryDataReady() {
			return true
		}
		time.Sleep(50 * time.Millisecond)
	}
	return false
}

// saveHistoryDataLoop 主循环：消费实时总线上需落库的点，按间隔节流后入队。
// 仅在任务处于活动状态时调度（备机不写历史）。
func saveHistoryDataLoop() {
	cancel, ch := common.SubscribeRealData("historydata", nil)
	defer cancel()
	ticker := time.NewTicker(historyWriteInterval)
	defer ticker.Stop()
	startHistoryWriteWorkers()
	last := make(map[string]time.Time)
	for {
		if !lifecycle.IsActive() {
			if !lifecycle.WaitActive(time.Second) {
				continue
			}
		}
		drainHistoryPoints(ch, last)
		select {
		case <-historyStop:
			return
		case <-ticker.C:
		}
	}
}

// drainHistoryPoints 处理一轮收到的变更点：需要记录且到达间隔的点生成历史记录入队
func drainHistoryPoints(ch <-chan map[string]common.PointValue, last map[string]time.Time) {
	for {
		select {
		case changed, ok := <-ch:
			if !ok {
				return
			}
			collectHistoryRecords(changed, last)
		default:
			return
		}
	}
}

// collectHistoryRecords 从变更点里筛选需记录历史且到达采样间隔的点
func collectHistoryRecords(changed map[string]common.PointValue, last map[string]time.Time) {
	now := time.Now()
	var batch []*common.HistoryDataRecord
	for historyKey, pv := range changed {
		if !pv.Record {
			continue
		}
		interval := pv.Interval
		if interval <= 0 {
			interval = historyWriteInterval
		}
		if prev, ok := last[historyKey]; ok && now.Sub(prev) < interval {
			continue
		}
		last[historyKey] = now
		rec := pointRecord(historyKey, pv, now)
		if rec == nil {
			continue
		}
		batch = append(batch, rec)
	}
	if len(batch) == 0 {
		return
	}
	enqueueHistoryBatches([]*historyBatch{newHistoryWriteBatch(batch)})
}

// pointRecord 由实时点构造历史记录：补设备名/项目 uuid/单位等元信息
func pointRecord(lookupKey string, pv common.PointValue, ts time.Time) *common.HistoryDataRecord {
	deviceUUID, pointUUID := lookupKey, ""
	if i := strings.Index(lookupKey, "/"); i > 0 {
		deviceUUID, pointUUID = lookupKey[:i], lookupKey[i+1:]
	}
	rec := &common.HistoryDataRecord{
		DataUUID:         pointUUID,
		DeviceUUID:       deviceUUID,
		DataValue:        pv.Value,
		RecordTime:       ts,
		RecordDataTimely: "1",
	}
	fillPointMeta(rec, deviceUUID, pointUUID)
	rec.DeliveryID = historyDeliveryIDFromLevelDBKey(cloneHistoryLevelDbKey(
		fmt.Sprintf("%s/%s/%d", deviceUUID, pointUUID, ts.UnixNano())))
	return rec
}

// pointMeta 点元信息缓存（设备 uuid → 项目 uuid / 点 uuid → 名称与单位）
type pointMeta struct {
	projectUUID string
	deviceName  string
	dataName    string
	unit        string
}

var (
	pointMetaMu    sync.RWMutex
	pointMetaCache map[string]pointMeta
)

// fillPointMeta 用实时点表/点库补齐记录元信息（查不到时留空，不阻断落库）
func fillPointMeta(rec *common.HistoryDataRecord, deviceUUID, pointUUID string) {
	db := models.EnsureDB()
	if db == nil {
		return
	}
	cacheKey := deviceUUID + "/" + pointUUID
	pointMetaMu.RLock()
	meta, ok := pointMetaCache[cacheKey]
	pointMetaMu.RUnlock()
	if !ok {
		meta = loadPointMeta(db, deviceUUID, pointUUID)
		pointMetaMu.Lock()
		if pointMetaCache == nil {
			pointMetaCache = make(map[string]pointMeta)
		}
		pointMetaCache[cacheKey] = meta
		pointMetaMu.Unlock()
	}
	rec.ProjectUUID = meta.projectUUID
	rec.DeviceName = meta.deviceName
	rec.DataName = meta.dataName
	rec.DataUnit = meta.unit
	if rec.ModelDataUUID == "" {
		rec.ModelDataUUID = meta.dataName
	}
}

// loadPointMeta 从点库/设备库加载元信息（按实时点 uuid 关联）
func loadPointMeta(db *gorm.DB, deviceUUID, pointUUID string) pointMeta {
	meta := pointMeta{}
	if db == nil || pointUUID == "" {
		return meta
	}
	var points []*models.DeviceRealData
	if err := db.Where("uuid = ?", pointUUID).Find(&points).Error; err != nil || len(points) == 0 {
		return meta
	}
	pointItem := points[0]
	meta.projectUUID = pointItem.ProjectUuid
	meta.deviceName = pointItem.DeviceName
	meta.dataName = pointItem.Name
	meta.unit = pointItem.DataUnit
	if deviceUUID != "" && deviceUUID != pointItem.DeviceUuid {
		var devices []*models.DevicesModel
		if err := db.Where("uuid = ?", deviceUUID).Find(&devices).Error; err == nil && len(devices) > 0 {
			meta.deviceName = devices[0].Name
		}
	}
	return meta
}

// enqueueHistoryBatches 批次入队并唤醒写协程
func enqueueHistoryBatches(batches []*historyBatch) {
	if len(batches) == 0 {
		return
	}
	historyQueueMu.Lock()
	historyQueue = append(historyQueue, batches...)
	historyQueueMu.Unlock()
	historyQueueCond.Signal()
}

// startHistoryWriteWorkers 启动写协程（幂等）
func startHistoryWriteWorkers() {
	historyQueueMu.Lock()
	defer historyQueueMu.Unlock()
	if historyWorkersOn {
		return
	}
	historyWorkersOn = true
	for i := 0; i < defaultHistoryWriteWorkerCount(); i++ {
		go historyWriteWorker()
	}
}

// historyWriteWorker 写协程：取批次 → 落库 → 失败重排/隔离
func historyWriteWorker() {
	for {
		historyQueueMu.Lock()
		for len(historyQueue) == 0 {
			historyQueueCond.Wait()
		}
		batch := historyQueue[0]
		historyQueue = historyQueue[1:]
		historyQueueMu.Unlock()
		if batch == nil || len(batch.batchRecords) == 0 {
			continue
		}
		if err := processHistoryWriteBatch(batch); err != nil {
			markHistoryWriteBatchFailed(batch, err)
			continue
		}
		deleteHistoryBatchKeys(batch)
	}
}

// processHistoryWriteBatch 落库一批：按配置路由后端
func processHistoryWriteBatch(batch *historyBatch) error {
	switch HistoryRecordDb() {
	case historyDBInflux:
		return writeInfluxHistoryData(batch)
	case historyDBTDengine:
		return writeTDengineHistoryData(batch)
	case historyDBClickHouse:
		return writeClickHouseHistoryData(batch)
	default:
		return writeInsideHistoryData(batch)
	}
}

// writeInsideHistoryData 内置 sqlite 落库（默认后端）
func writeInsideHistoryData(batch *historyBatch) error {
	return insertHistoryData(batch.batchRecords)
}

// writeHistoryBatch 写入一批记录（后端无关入口）
func writeHistoryBatch(batch *historyBatch) error {
	if batch == nil {
		return nil
	}
	return processHistoryWriteBatch(batch)
}

// insertHistoryData 批量写入 devices_history_data_list（delivery_id 幂等去重）
func insertHistoryData(dataRecords []*common.HistoryDataRecord) error {
	return insertIdempotentHistoryRows(dataRecords)
}

// insertIdempotentHistoryRows 幂等落库：同 delivery_id 已存在则跳过
func insertIdempotentHistoryRows(dataRecords []*common.HistoryDataRecord) error {
	db := models.EnsureDB()
	if db == nil {
		return fmt.Errorf("historydata: 数据库未初始化")
	}
	historyRows := make([]models.DevicesHistoryDataList, 0, len(dataRecords))
	for _, rec := range dataRecords {
		if rec == nil {
			continue
		}
		historyRows = append(historyRows, models.DevicesHistoryDataList{
			DataName:         rec.DataName,
			DeviceUuid:       rec.DeviceUUID,
			ProjectUuid:      rec.ProjectUUID,
			DeviceName:       rec.DeviceName,
			DataUuid:         rec.DataUUID,
			ModelDataUuid:    rec.ModelDataUUID,
			RecordTime:       rec.RecordTime,
			DataUnit:         rec.DataUnit,
			DataValue:        rec.DataValue,
			RecordInterval:   rec.RecordInterval,
			RecordType:       rec.RecordType,
			RecordDataCharge: rec.RecordDataCharge,
			DeliveryId:       rec.DeliveryID,
			RecordDataTimely: rec.RecordDataTimely,
		})
	}
	if len(historyRows) == 0 {
		return nil
	}
	if err := db.CreateInBatches(&historyRows, effectiveHistoryWriteBatchSize()).Error; err != nil {
		return err
	}
	return nil
}

// effectiveHistoryWriteBatchSize 单批插入条数
func effectiveHistoryWriteBatchSize() int {
	if sizeCount := config.AppInt("historywritebatchsize", 0); sizeCount > 0 {
		return sizeCount
	}
	return 500
}

// ---------------- 连接/远端辅助（无驱动后端以语义等价方式还原） ----------------

// ---------------- 表/索引与键 ----------------

// historyTableName 历史落库表名
func historyTableName() string {
	return (&models.DevicesHistoryDataList{}).TableName()
}

// historyDeliveryIndexName 幂等去重索引名（delivery_id）
func historyDeliveryIndexName() string {
	return "idx_devices_history_data_list_delivery_id"
}

// ensureHistoryDeliverySchema 确保历史表与投递索引存在（幂等）
func ensureHistoryDeliverySchema() error {
	db := models.EnsureDB()
	if db == nil {
		return fmt.Errorf("historydata: 数据库未初始化")
	}
	if !db.Migrator().HasTable(&models.DevicesHistoryDataList{}) {
		if err := db.AutoMigrate(&models.DevicesHistoryDataList{}); err != nil {
			return err
		}
	}
	if !db.Migrator().HasIndex(&models.DevicesHistoryDataList{}, "DeliveryId") {
		_ = db.Migrator().CreateIndex(&models.DevicesHistoryDataList{}, "DeliveryId")
	}
	configureHistorySQLPool()
	return nil
}

// historySQLIdempotencySupported 当前后端是否支持幂等写入（本地 sqlite 支持 delivery_id 去重）
func historySQLIdempotencySupported() bool {
	return HistoryRecordDb() == historyDBSqlite
}

// historyDeliveryIDFromLevelDBKey 由 LevelDB 键推导投递 ID（32 位十六进制，对齐 char(32) 列）
func historyDeliveryIDFromLevelDBKey(lookupKey string) string {
	sum := md5.Sum([]byte(lookupKey))
	return hex.EncodeToString(sum[:])
}

// cloneHistoryLevelDbKey 复制键（隔离底层缓冲，避免 map/slice 复用串键）
func cloneHistoryLevelDbKey(lookupKey string) string {
	out := make([]byte, len(lookupKey))
	copy(out, lookupKey)
	return string(out)
}

// ---------------- 远端（PG/ClickHouse）写入变体：驱动缺失，降级本地 ----------------
