// Package historydata —— FcxWeb 逆向还原（DealWithHistoryData.go）。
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
	"gorm.io/gorm/clause"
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

// HistoryRecordDb 返回当前配置的历史记录库类型（1=sqlite 2=TDengine 3=Influxdb 4=ClickHouse）。
// 每次按当前配置文件解析，保存 historyData.conf 后无需重启即可切换路由。
func HistoryRecordDb() int {
	cfg, err := config.HistoryData()
	historyCfgMu.Lock()
	if err == nil {
		historyCfg = cfg
		historyCfgSet = true
		dbType := normalizeHistoryDBType(cfg.HistoryRecordDbType)
		historyCfgMu.Unlock()
		return dbType
	}
	if historyCfgSet {
		dbType := normalizeHistoryDBType(historyCfg.HistoryRecordDbType)
		historyCfgMu.Unlock()
		return dbType
	}
	historyCfgMu.Unlock()
	return historyDBSqlite
}

// normalizeHistoryDBType 将配置值归一化为支持的后端枚举。
func normalizeHistoryDBType(dbType int) int {
	switch dbType {
	case historyDBTDengine, historyDBInflux, historyDBClickHouse:
		return dbType
	case 5: // mysql/clickhouse 兼容枚举
		return historyDBClickHouse
	default:
		return historyDBSqlite
	}
}

// ReloadConfig 热加载 historyData.conf：校验并更新写入/查询后端配置，
// 写入协程在下一批即按新后端路由；配置非法时保留旧配置并返回错误。
func ReloadConfig() error {
	cfg, err := config.ReloadHistoryData()
	if err != nil {
		return err
	}
	switch cfg.HistoryRecordDbType {
	case historyDBSqlite, historyDBTDengine, historyDBInflux, historyDBClickHouse:
	default:
		return fmt.Errorf("historydata: 不支持的 HistoryRecordDbType=%d", cfg.HistoryRecordDbType)
	}
	historyCfgMu.Lock()
	historyCfg = cfg
	historyCfgSet = true
	historyCfgMu.Unlock()
	// 若落库主循环已启动但写协程尚未创建，则补齐写协程以应用新配置。
	historyQueueMu.Lock()
	workersOn := historyWorkersOn
	historyQueueMu.Unlock()
	if !workersOn {
		startHistoryWriteWorkers()
	}
	return nil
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
		recordTime := now
		if pv.TS > 0 {
			recordTime = time.Unix(0, pv.TS)
		}
		rec := pointRecord(historyKey, pv, recordTime)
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

// pointRecord 由实时点构造历史记录：补设备名/项目 uuid/单位等元信息。
func pointRecord(lookupKey string, pv common.PointValue, ts time.Time) *common.HistoryDataRecord {
	deviceUUID, pointUUID := lookupKey, ""
	if i := strings.Index(lookupKey, "/"); i > 0 {
		deviceUUID, pointUUID = lookupKey[:i], lookupKey[i+1:]
	}
	if pointUUID == "" && pv.PointUUID != "" {
		pointUUID = pv.PointUUID
	}
	if strings.TrimSpace(deviceUUID) == "" || strings.TrimSpace(pointUUID) == "" {
		log.Printf("[historydata] 历史记录缺少设备/点位 UUID，跳过: key=%q", lookupKey)
		return nil
	}
	rec := &common.HistoryDataRecord{
		DataUUID:         pointUUID,
		DeviceUUID:       deviceUUID,
		DataValue:        pv.Value,
		RecordTime:       ts,
		RecordDataTimely: "1",
	}
	fillPointMeta(rec, deviceUUID, pointUUID)
	if strings.TrimSpace(rec.ProjectUUID) == "" || strings.TrimSpace(rec.ModelDataUUID) == "" {
		log.Printf("[historydata] 历史记录元信息不完整 device=%s point=%s project=%q model=%q",
			deviceUUID, pointUUID, rec.ProjectUUID, rec.ModelDataUUID)
	}
	// 采样时刻可能来自实时点 TS（pv.TS），保证重投递时 delivery_id 稳定。
	if pv.TS > 0 {
		rec.RecordTime = time.Unix(0, pv.TS)
	}
	rec.DeliveryID = historyDeliveryIDFromLevelDBKey(cloneHistoryLevelDbKey(
		fmt.Sprintf("%s/%s/%d", deviceUUID, pointUUID, rec.RecordTime.UnixNano())))
	return rec
}

// pointMeta 点元信息缓存（设备 uuid → 项目 uuid / 点 uuid → 名称与单位）
type pointMeta struct {
	projectUUID   string
	deviceName    string
	dataName      string
	unit          string
	modelDataUUID string
	record        bool
	recordType    int
	interval      int
	charge        string
}

var (
	pointMetaMu       sync.RWMutex
	pointMetaCache    map[string]pointMeta
	pointMetaCacheGen uint64
)

// InvalidatePointMetaCache 设备/点位编辑、重命名、删除、项目迁移后清理元信息缓存。
func InvalidatePointMetaCache() {
	pointMetaMu.Lock()
	pointMetaCache = make(map[string]pointMeta)
	pointMetaCacheGen++
	pointMetaMu.Unlock()
}

// fillPointMeta 用实时点表/点库补齐记录元信息（查不到时记录告警，不阻断落库）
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
		// 不缓存空的元信息，避免设备/点位稍后创建后永久命中空缓存。
		if meta.projectUUID != "" || meta.deviceName != "" || meta.dataName != "" || meta.modelDataUUID != "" {
			pointMetaMu.Lock()
			if pointMetaCache == nil {
				pointMetaCache = make(map[string]pointMeta)
			}
			pointMetaCache[cacheKey] = meta
			pointMetaMu.Unlock()
		}
	}
	rec.ProjectUUID = meta.projectUUID
	rec.DeviceName = meta.deviceName
	rec.DataName = meta.dataName
	rec.DataUnit = meta.unit
	// ModelDataUUID 必须取点模型的真实 model_data_uuid 字段，不能用点名称填充。
	if meta.modelDataUUID != "" {
		rec.ModelDataUUID = meta.modelDataUUID
	}
	if meta.record {
		rec.RecordInterval = meta.interval
		rec.RecordType = meta.recordType
		rec.RecordDataCharge = meta.charge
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
	meta.modelDataUUID = pointItem.ModelDataUuid
	meta.record = pointItem.IsRecord == 1
	meta.recordType = pointItem.RecordType
	meta.interval = pointItem.RecordInterval
	meta.charge = pointItem.RecordDataCharge
	if deviceUUID != "" && deviceUUID != pointItem.DeviceUuid {
		var devices []*models.DevicesModel
		if err := db.Where("uuid = ?", deviceUUID).Find(&devices).Error; err == nil && len(devices) > 0 {
			meta.deviceName = devices[0].Name
			if meta.projectUUID == "" {
				meta.projectUUID = devices[0].ProjectUuid
			}
		}
	} else if deviceUUID != "" && meta.projectUUID == "" {
		var devices []*models.DevicesModel
		if err := db.Where("uuid = ?", deviceUUID).Find(&devices).Error; err == nil && len(devices) > 0 {
			if meta.deviceName == "" {
				meta.deviceName = devices[0].Name
			}
			meta.projectUUID = devices[0].ProjectUuid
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

// insertIdempotentHistoryRows 幂等落库：同 delivery_id 已存在则跳过（写入前预检 + 唯一索引冲突忽略）。
func insertIdempotentHistoryRows(dataRecords []*common.HistoryDataRecord) error {
	db := models.EnsureDB()
	if db == nil {
		return fmt.Errorf("historydata: 数据库未初始化")
	}
	seen := make(map[string]bool, len(dataRecords))
	filtered := make([]*common.HistoryDataRecord, 0, len(dataRecords))
	deliveryIDs := make([]string, 0, len(dataRecords))
	for _, rec := range dataRecords {
		if rec == nil {
			continue
		}
		if rec.DeliveryID != "" {
			if seen[rec.DeliveryID] {
				continue
			}
			seen[rec.DeliveryID] = true
			deliveryIDs = append(deliveryIDs, rec.DeliveryID)
		}
		filtered = append(filtered, rec)
	}
	if len(filtered) == 0 {
		return nil
	}
	existing := make(map[string]bool)
	if len(deliveryIDs) > 0 && db.Migrator().HasTable(historyTableName()) && db.Migrator().HasColumn(historyTableName(), "delivery_id") {
		var found []string
		// 分批查询避免 SQLite 变量数量上限。
		for start := 0; start < len(deliveryIDs); start += 500 {
			end := start + 500
			if end > len(deliveryIDs) {
				end = len(deliveryIDs)
			}
			if err := db.Table(historyTableName()).Where("delivery_id IN ?", deliveryIDs[start:end]).Pluck("delivery_id", &found).Error; err != nil {
				return err
			}
		}
		for _, id := range found {
			existing[id] = true
		}
	}
	historyRows := make([]models.DevicesHistoryDataList, 0, len(filtered))
	for _, rec := range filtered {
		if rec.DeliveryID != "" && existing[rec.DeliveryID] {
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
	// 静态库使用 ON CONFLICT(delivery_id) DO NOTHING；其他方言通过 GORM 适配/应用层预检兜底。
	query := db
	if db.Dialector != nil && strings.EqualFold(db.Dialector.Name(), "sqlite") {
		query = db.Clauses(clause.OnConflict{Columns: []clause.Column{{Name: "delivery_id"}}, DoNothing: true})
	}
	if err := query.CreateInBatches(&historyRows, effectiveHistoryWriteBatchSize()).Error; err != nil {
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
	ensureHistoryDeliveryUniqueIndex(db)
	configureHistorySQLPool()
	return nil
}

// ensureHistoryDeliveryUniqueIndex 确保 delivery_id 上存在唯一索引（老库非唯一索引会被重建）。
func ensureHistoryDeliveryUniqueIndex(db *gorm.DB) {
	const indexName = "idx_devices_history_data_list_delivery_id"
	if db == nil {
		return
	}
	// 已有索引若为唯一则直接返回；SQLite 下检查 sqlite_master.sql。
	var existingSQL string
	_ = db.Raw("SELECT sql FROM sqlite_master WHERE type='index' AND name = ?", indexName).Scan(&existingSQL).Error
	if strings.Contains(strings.ToUpper(existingSQL), "UNIQUE") {
		return
	}
	if existingSQL != "" {
		_ = db.Exec("DROP INDEX IF EXISTS " + indexName).Error
	}
	if err := db.Exec("CREATE UNIQUE INDEX IF NOT EXISTS " + indexName + " ON " + historyTableName() + " (delivery_id)").Error; err != nil {
		// 老库存在历史重复行时退化为普通索引，写入路径仍做应用层去重。
		_ = db.Exec("CREATE INDEX IF NOT EXISTS " + indexName + " ON " + historyTableName() + " (delivery_id)").Error
	}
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
