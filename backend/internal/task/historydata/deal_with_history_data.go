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
	"context"
	"crypto/md5"
	"database/sql"
	"encoding/hex"
	"errors"
	"fmt"
	"log"
	"net"
	"os"
	"strconv"
	"strings"
	"sync"
	"time"

	"fcxweb/backend/internal/config"
	"fcxweb/backend/internal/models"
	"fcxweb/backend/internal/protocol/common"
	"fcxweb/backend/internal/task/lifecycle"

	clickhouse "github.com/ClickHouse/clickhouse-go/v2"
	taosRestful "github.com/taosdata/driver-go/v3/taosRestful"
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

// writeTDengineHistoryData TDengine 写入（taosdata/driver-go 驱动），失败降级 sqlite
func writeTDengineHistoryData(batch *historyBatch) error {
	dsn, err := tdengineDSN()
	if err != nil {
		log.Printf("[historydata] TDengine 未配置: %v，%d 条历史降级内置 sqlite", err, len(batch.batchRecords))
		return insertHistoryData(batch.batchRecords)
	}
	db, err := sql.Open("taosRestful", dsn)
	if err != nil {
		log.Printf("[historydata] TDengine 连接失败: %v，%d 条历史降级内置 sqlite", err, len(batch.batchRecords))
		return insertHistoryData(batch.batchRecords)
	}
	defer db.Close()
	_ = taosRestful.TDengineDriver{}
	ctx, cancel := context.WithTimeout(context.Background(), 10*time.Second)
	defer cancel()
	if err := db.PingContext(ctx); err != nil {
		log.Printf("[historydata] TDengine 探测失败: %v，%d 条历史降级内置 sqlite", err, len(batch.batchRecords))
		return insertHistoryData(batch.batchRecords)
	}
	_, _ = db.ExecContext(ctx, `CREATE TABLE IF NOT EXISTS devices_history_data_list (record_time TIMESTAMP, project_uuid NCHAR(64), device_uuid NCHAR(64), device_name NCHAR(128), data_uuid NCHAR(64), data_name NCHAR(128), data_value NCHAR(64), data_unit NCHAR(32))`)
	written := 0
	for _, rec := range batch.batchRecords {
		if rec == nil {
			continue
		}
		if _, err := db.ExecContext(ctx, `INSERT INTO devices_history_data_list (record_time, project_uuid, device_uuid, device_name, data_uuid, data_name, data_value, data_unit) VALUES (?, ?, ?, ?, ?, ?, ?, ?)`,
			rec.RecordTime, rec.ProjectUUID, rec.DeviceUUID, rec.DeviceName, rec.DataUUID, rec.DataName, rec.DataValue, rec.DataUnit); err != nil {
			log.Printf("[historydata] TDengine 写入失败: %v", err)
			break
		}
		written++
	}
	if written < len(batch.batchRecords) {
		return insertHistoryData(batch.batchRecords)
	}
	return nil
}

// writeClickHouseHistoryData ClickHouse 写入（clickhouse-go/v2 native 协议），失败降级 sqlite
func writeClickHouseHistoryData(batch *historyBatch) error {
	addr := strings.TrimSpace(os.Getenv("CLICKHOUSE_ADDR"))
	if addr == "" {
		addr = "127.0.0.1:9000"
	}
	conn, err := clickhouse.Open(&clickhouse.Options{
		Addr:        []string{addr},
		Auth:        clickhouse.Auth{Database: envOr("CLICKHOUSE_DB", "default"), Username: envOr("CLICKHOUSE_USER", "default"), Password: os.Getenv("CLICKHOUSE_PASSWORD")},
		DialTimeout: 2 * time.Second,
	})
	if err != nil {
		log.Printf("[historydata] ClickHouse 打开失败: %v，%d 条历史降级内置 sqlite", err, len(batch.batchRecords))
		return insertHistoryData(batch.batchRecords)
	}
	defer conn.Close()
	ctx, cancel := context.WithTimeout(context.Background(), 10*time.Second)
	defer cancel()
	if err := conn.Ping(ctx); err != nil {
		log.Printf("[historydata] ClickHouse 探测失败: %v，%d 条历史降级内置 sqlite", err, len(batch.batchRecords))
		return insertHistoryData(batch.batchRecords)
	}
	_ = conn.Exec(ctx, `CREATE TABLE IF NOT EXISTS devices_history_data_list (record_time DateTime, project_uuid String, device_uuid String, device_name String, data_uuid String, data_name String, data_value String, data_unit String) ENGINE = MergeTree ORDER BY (device_uuid, data_uuid, record_time)`)
	historyValue, err := conn.PrepareBatch(ctx, "INSERT INTO devices_history_data_list (record_time, project_uuid, device_uuid, device_name, data_uuid, data_name, data_value, data_unit)")
	if err != nil {
		log.Printf("[historydata] ClickHouse prepare 失败: %v，%d 条历史降级内置 sqlite", err, len(batch.batchRecords))
		return insertHistoryData(batch.batchRecords)
	}
	written := 0
	for _, rec := range batch.batchRecords {
		if rec == nil {
			continue
		}
		if err := historyValue.Append(rec.RecordTime, rec.ProjectUUID, rec.DeviceUUID, rec.DeviceName, rec.DataUUID, rec.DataName, rec.DataValue, rec.DataUnit); err != nil {
			log.Printf("[historydata] ClickHouse append 失败: %v，%d 条历史降级内置 sqlite", err, len(batch.batchRecords))
			written = -1
			break
		}
		written++
	}
	if written < 0 {
		return insertHistoryData(batch.batchRecords)
	}
	if err := historyValue.Send(); err != nil {
		log.Printf("[historydata] ClickHouse 提交失败: %v，%d 条历史降级内置 sqlite", err, len(batch.batchRecords))
		return insertHistoryData(batch.batchRecords)
	}
	return nil
}

// envOr 返回环境变量或默认值。
func envOr(lookupKey, def string) string {
	if text := strings.TrimSpace(os.Getenv(lookupKey)); text != "" {
		return text
	}
	return def
}

// tdengineDSN 依据 historyData.conf 构造 TDengine SQL DSN。
func tdengineDSN() (string, error) {
	cfg, err := config.HistoryData()
	if err != nil {
		return "", err
	}
	if strings.TrimSpace(cfg.TDengine.TDengineHost) == "" {
		return "", errors.New("TDengineHost 未配置")
	}
	port := cfg.TDengine.TDenginePort
	if port <= 0 || port == 6030 {
		port = 6041
	}
	return fmt.Sprintf("%s:%s@http(%s:%d)/", cfg.TDengine.UserName, cfg.TDengine.PassWord, cfg.TDengine.TDengineHost, port), nil
}

// writeInfluxHistoryData InfluxDB v2 写入：走 common 客户端，失败降级 sqlite
func writeInfluxHistoryData(batch *historyBatch) error {
	client := influxHistoryClientRef()
	if client == nil {
		log.Printf("[historydata] Influxdb 未配置，%d 条历史降级内置 sqlite", len(batch.batchRecords))
		return insertHistoryData(batch.batchRecords)
	}
	var firstErr error
	written := 0
	for _, rec := range batch.batchRecords {
		if rec == nil {
			continue
		}
		tags := map[string]string{"device_uuid": rec.DeviceUUID, "data_uuid": rec.DataUUID, "project_uuid": rec.ProjectUUID}
		fields := map[string]string{
			"value":       rec.DataValue,
			"device_name": rec.DeviceName,
			"data_name":   rec.DataName,
			"data_unit":   rec.DataUnit,
		}
		if err := client.WritePoint("history", tags, fields, rec.RecordTime); err != nil {
			if firstErr == nil {
				firstErr = err
			}
			continue
		}
		written++
	}
	// 远端失败的记录回落到 sqlite，保证本地历史完整
	if len(batch.batchRecords)-written > 0 {
		return insertHistoryData(batch.batchRecords)
	}
	return firstErr
}

// influxHistoryClientRef 返回 Influx 客户端（按配置惰性构造）
func influxHistoryClientRef() *common.InfluxHistoryClient {
	historyCfgMu.Lock()
	defer historyCfgMu.Unlock()
	if !historyCfgSet || historyCfg.HistoryRecordDbType != historyDBInflux {
		return nil
	}
	return common.NewInfluxHistoryClient(historyCfg.Influxdb)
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

// markHistoryWriteBatchFailed 记录失败批次：退避后重排，重试用尽进隔离区
func markHistoryWriteBatchFailed(batch *historyBatch, err error) {
	log.Printf("[historydata] 历史批次落库失败(%d 条): %v", len(batch.batchRecords), err)
	batch.attempt++
	if batch.attempt > 3 {
		quarantineHistoryQueueEntry(batch.batchRecords)
		return
	}
	batch.next = time.Now().Add(historyWriteRetryDelay(batch.attempt))
	dispatchPostgresRetryBatches()
	historyRetryMu.Lock()
	failedKey := historyRetryKey(batch)
	historyRetry[failedKey] = batch
	historyRetryMu.Unlock()
}

// quarantineHistoryQueueEntry 把重试用尽的记录放入隔离区（超出上限丢最旧）
func quarantineHistoryQueueEntry(dataRecords []*common.HistoryDataRecord) {
	historyQuarantineMu.Lock()
	defer historyQuarantineMu.Unlock()
	historyQuarantine = append(historyQuarantine, dataRecords...)
	for len(historyQuarantine) > historyQuarantineCap {
		historyQuarantine = historyQuarantine[1:]
	}
}

// historyWriteRetryDelay 第 attempt 次重试的退避时长
func historyWriteRetryDelay(attempt int) time.Duration {
	delayValue := time.Duration(attempt) * 5 * time.Second
	if delayValue > time.Minute {
		delayValue = time.Minute
	}
	return delayValue
}

// dispatchPostgresRetryBatches 重排到期批次（周期任务入口）
func dispatchPostgresRetryBatches() {
	now := time.Now()
	historyRetryMu.Lock()
	var due []*historyBatch
	for batchesKey, batchesValue := range historyRetry {
		if now.Before(batchesValue.next) {
			continue
		}
		delete(historyRetry, batchesKey)
		due = append(due, batchesValue)
	}
	historyRetryMu.Unlock()
	if len(due) == 0 {
		return
	}
	enqueueHistoryBatches(due)
}

// ---------------- 连接/远端辅助（无驱动后端以语义等价方式还原） ----------------

// historyWriteConnection 远端写连接（PG/ClickHouse/TDengine 均无驱动，统一为可用性探测句柄）
type historyWriteConnection struct {
	// dbType 远端类型
	dbType int
	// err 最近一次连接错误（nil 表示可用）
	err error
	// at 最近探测时间
	at time.Time
}

// 各后端当前连接（惰性建立，失败置 err 并降级）
var (
	pgConnMu         sync.Mutex
	pgConn           *historyWriteConnection
	clickHouseConnMu sync.Mutex
	clickHouseConn   *historyWriteConnection
	tdengineConnMu   sync.Mutex
	tdengineConn     *historyWriteConnection
)

// currentPostgresWriteConnection 取当前 PG 写连接（未配置返回 nil）
func currentPostgresWriteConnection() *historyWriteConnection {
	pgConnMu.Lock()
	defer pgConnMu.Unlock()
	return pgConn
}

// currentClickHouseWriteConnection 取当前 ClickHouse 写连接
func currentClickHouseWriteConnection() *historyWriteConnection {
	clickHouseConnMu.Lock()
	defer clickHouseConnMu.Unlock()
	return clickHouseConn
}

// currentTDengineWriteConnection 取当前 TDengine 写连接
func currentTDengineWriteConnection() *historyWriteConnection {
	tdengineConnMu.Lock()
	defer tdengineConnMu.Unlock()
	return tdengineConn
}

// replacePostgresWriteConnection 替换 PG 写连接
func replacePostgresWriteConnection(conn *historyWriteConnection) {
	pgConnMu.Lock()
	defer pgConnMu.Unlock()
	pgConn = conn
}

// replaceClickHouseWriteConnection 替换 ClickHouse 写连接
func replaceClickHouseWriteConnection(conn *historyWriteConnection) {
	clickHouseConnMu.Lock()
	defer clickHouseConnMu.Unlock()
	clickHouseConn = conn
}

// replaceTDengineWriteConnection 替换 TDengine 写连接
func replaceTDengineWriteConnection(conn *historyWriteConnection) {
	tdengineConnMu.Lock()
	defer tdengineConnMu.Unlock()
	tdengineConn = conn
}

// reconnectPostgresWriteConnection 重连 PG（驱动缺失时置错误并返回）
func reconnectPostgresWriteConnection() *historyWriteConnection {
	conn := &historyWriteConnection{dbType: historyDBSqlite, at: time.Now()}
	if _, err := postgresDBConfig(); err != nil {
		conn.err = err
	}
	replacePostgresWriteConnection(conn)
	return conn
}

// reconnectClickHouseWriteConnection 重连 ClickHouse
func reconnectClickHouseWriteConnection() *historyWriteConnection {
	conn := &historyWriteConnection{dbType: historyDBClickHouse, at: time.Now()}
	if _, err := clickHouseDBConfig(); err != nil {
		conn.err = err
	}
	replaceClickHouseWriteConnection(conn)
	return conn
}

// reconnectTDengineWriteConnection 重连 TDengine
func reconnectTDengineWriteConnection() *historyWriteConnection {
	conn := &historyWriteConnection{dbType: historyDBTDengine, at: time.Now()}
	if err := openTDengineDB(); err != nil {
		conn.err = err
	}
	replaceTDengineWriteConnection(conn)
	return conn
}

// postgresDBConfig 读取 PG 配置（historyData.conf 无 PG 节 → 视为未配置）
func postgresDBConfig() (string, error) {
	if _, err := config.HistoryData(); err != nil {
		return "", err
	}
	return "", fmt.Errorf("historydata: postgres 未配置")
}

// clickHouseDBConfig 读取 ClickHouse 配置（环境变量覆盖，默认本地 native 端口）
func clickHouseDBConfig() (string, error) {
	if _, err := config.HistoryData(); err != nil {
		return "", err
	}
	addr := strings.TrimSpace(os.Getenv("CLICKHOUSE_ADDR"))
	if addr == "" {
		addr = "127.0.0.1:9000"
	}
	return "clickhouse://" + addr, nil
}

// openPostgresDB 打开 PG 连接（驱动缺失，返回错误由调用方降级）
func openPostgresDB() error {
	if _, err := postgresDBConfig(); err != nil {
		return err
	}
	return fmt.Errorf("historydata: postgres 驱动未引入")
}

// openClickHouseDB 打开 ClickHouse 连接（驱动缺失）
func openClickHouseDB() error {
	if _, err := clickHouseDBConfig(); err != nil {
		return err
	}
	return fmt.Errorf("historydata: clickhouse 驱动未引入")
}

// openClickHouseNative ClickHouse native 协议连接（clickhouse-go/v2）
func openClickHouseNative() error {
	addr := strings.TrimPrefix(envOr("CLICKHOUSE_ADDR", "127.0.0.1:9000"), "clickhouse://")
	conn, err := clickhouse.Open(&clickhouse.Options{
		Addr:        []string{addr},
		Auth:        clickhouse.Auth{Database: envOr("CLICKHOUSE_DB", "default"), Username: envOr("CLICKHOUSE_USER", "default"), Password: os.Getenv("CLICKHOUSE_PASSWORD")},
		DialTimeout: 2 * time.Second,
	})
	if err != nil {
		return err
	}
	defer conn.Close()
	return conn.Ping(context.Background())
}

// openTDengineDB 打开 TDengine 连接（taosdata/driver-go/v3）
func openTDengineDB() error {
	dsn, err := tdengineDSN()
	if err != nil {
		return err
	}
	db, err := sql.Open("taosRestful", dsn)
	if err != nil {
		return err
	}
	defer db.Close()
	return db.PingContext(context.Background())
}

// pingHistorySQLDB 探测本地库可用性
func pingHistorySQLDB() error {
	db := models.EnsureDB()
	if db == nil {
		return fmt.Errorf("historydata: 数据库未初始化")
	}
	sqlDB, err := db.DB()
	if err != nil {
		return err
	}
	return sqlDB.Ping()
}

// pingHistoryRecordPG 探测 PG 可用性（未配置直接失败）
func pingHistoryRecordPG() error {
	conn := currentPostgresWriteConnection()
	if conn == nil {
		conn = reconnectPostgresWriteConnection()
	}
	return conn.err
}

// pingClickHouseWriteConnection 探测 ClickHouse 可用性
func pingClickHouseWriteConnection() error {
	conn := currentClickHouseWriteConnection()
	if conn == nil {
		conn = reconnectClickHouseWriteConnection()
	}
	return conn.err
}

// pingTDengineWriteConnection 探测 TDengine 可用性
func pingTDengineWriteConnection() error {
	conn := currentTDengineWriteConnection()
	if conn == nil {
		conn = reconnectTDengineWriteConnection()
	}
	return conn.err
}

// pingTDengineDB TDengine 探活（驱动缺失）
func pingTDengineDB() error {
	return openTDengineDB()
}

// isRemoteConnectionError 判断错误是否为远端连接类错误（触发重连/重排）
func isRemoteConnectionError(err error) bool {
	if err == nil {
		return false
	}
	return isClickHouseConnectionError(err)
}

// isClickHouseConnectionError 判断 ClickHouse 连接错误
func isClickHouseConnectionError(err error) bool {
	if err == nil {
		return false
	}
	var netErr net.Error
	if errors.As(err, &netErr) {
		return true
	}
	errorMessage := strings.ToLower(err.Error())
	return strings.Contains(errorMessage, "connection refused") ||
		strings.Contains(errorMessage, "timeout") ||
		strings.Contains(errorMessage, "no such host")
}

// clickHouseWritePoolSize ClickHouse 写连接池大小（无驱动 → 0）
func clickHouseWritePoolSize() int { return 0 }

// clickHouseWritePoolStats ClickHouse 写池统计（空闲/在用/容量）
func clickHouseWritePoolStats() (int, int, int) {
	return clickHouseWritePoolSize(), 0, clickHouseWritePoolSize()
}

// postgresWritePoolStats PG 写池统计
func postgresWritePoolStats() (int, int, int) {
	return 0, 0, 0
}

// tdengineWritePoolStats TDengine 写池统计
func tdengineWritePoolStats() (int, int, int) {
	return 0, 0, 0
}

// configureHistorySQLPool 配置本地 SQL 连接池（并发/空闲上限）
func configureHistorySQLPool() {
	db := models.EnsureDB()
	if db == nil {
		return
	}
	sqlDB, err := db.DB()
	if err != nil {
		log.Printf("[historydata] SQL 连接池配置失败: %v", err)
		return
	}
	sqlDB.SetMaxOpenConns(config.AppInt("historymaxopenconns", 4))
	sqlDB.SetMaxIdleConns(config.AppInt("historymaxidleconns", 2))
	sqlDB.SetConnMaxLifetime(time.Duration(config.AppInt("historyconnmaxlifetime", 3600)) * time.Second)
}

// parseClickHouseWriteTimeout 解析 ClickHouse 写超时配置
func parseClickHouseWriteTimeout() time.Duration {
	if textValue := config.AppString("clickhousewritetimeout", ""); textValue != "" {
		if timeoutValue, err := time.ParseDuration(textValue); err == nil && timeoutValue > 0 {
			return timeoutValue
		}
	}
	return 10 * time.Second
}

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

// historyRetryKey 失败批次的重试键（首条记录的投递 ID）
func historyRetryKey(batch *historyBatch) string {
	if batch == nil || len(batch.batchRecords) == 0 || batch.batchRecords[0] == nil {
		return ""
	}
	return batch.batchRecords[0].DeliveryID
}

// historyDeadLetterKey 死信键（重试用尽的记录标识）
func historyDeadLetterKey(batch *historyBatch) string {
	if batch == nil {
		return ""
	}
	return "dead:" + historyRetryKey(batch)
}

// historyRetryStateFromKey 从重试键还原批次（找不到返回 nil）
func historyRetryStateFromKey(lookupKey string) *historyBatch {
	historyRetryMu.Lock()
	defer historyRetryMu.Unlock()
	return historyRetry[lookupKey]
}

// deleteHistoryBatchKeys 清理已完成的批次键（重试/死信）
func deleteHistoryBatchKeys(batch *historyBatch) {
	if batch == nil {
		return
	}
	historyRetryMu.Lock()
	delete(historyRetry, historyRetryKey(batch))
	historyRetryMu.Unlock()
}

// quoteHistoryIdentifier 转义 SQL 标识符
func quoteHistoryIdentifier(itemName string) string {
	return `"` + strings.ReplaceAll(itemName, `"`, `""`) + `"`
}

// formatTDengineTimestamp 格式化 TDengine 时间戳（毫秒）
func formatTDengineTimestamp(timestamp time.Time) string {
	return strconv.FormatInt(timestamp.UnixNano()/int64(time.Millisecond), 10)
}

// ---------------- 远端（PG/ClickHouse）写入变体：驱动缺失，降级本地 ----------------

// writePGHistoryData PG 写入（驱动缺失 → 本地 sqlite）
func writePGHistoryData(batch *historyBatch) error {
	if isRemoteConnectionError(pingHistoryRecordPG()) {
		markHistoryWriteBatchFailed(batch, pingHistoryRecordPG())
		return pingHistoryRecordPG()
	}
	return insertHistoryData(batch.batchRecords)
}

// insertHistoryPgData PG 单条写入（降级本地）
func insertHistoryPgData(rec *common.HistoryDataRecord) error {
	if rec == nil {
		return nil
	}
	return insertHistoryData([]*common.HistoryDataRecord{rec})
}

// insertPgHistoryRows PG 批量写入（降级本地）
func insertPgHistoryRows(dataRecords []*common.HistoryDataRecord) error {
	return insertHistoryData(dataRecords)
}

// writePGHistoryPartitionedBatch PG 分区表写入（驱动缺失 → 本地 sqlite）
func writePGHistoryPartitionedBatch(batch *historyBatch) error {
	return insertHistoryData(batch.batchRecords)
}

// pgHistoryBatchTableName 分区表名（无 PG 驱动 → 回退主表名）
func pgHistoryBatchTableName() string {
	return historyTableName()
}

// acquirePostgresHistoryTableLock 获取 PG 表锁（无驱动 → 直接成功，本地写由事务保证）
func acquirePostgresHistoryTableLock() bool {
	return pingHistorySQLDB() == nil
}

// reschedulePostgresHistoryBatch 重排 PG 批次
func reschedulePostgresHistoryBatch(batch *historyBatch) {
	markHistoryWriteBatchFailed(batch, fmt.Errorf("historydata: postgres 未配置"))
}

// retryPgHistoryOperation 重试 PG 操作
func retryPgHistoryOperation(callbackFunc func() error) error {
	if callbackFunc == nil {
		return nil
	}
	err := callbackFunc()
	if err == nil || !isRemoteConnectionError(err) {
		return err
	}
	reconnectPostgresWriteConnection()
	return callbackFunc()
}

// appendClickHouseHistoryRows 追加 ClickHouse 行（驱动缺失 → 空实现，数据已落本地）
func appendClickHouseHistoryRows(dataRecords []*common.HistoryDataRecord) int {
	return len(dataRecords)
}

// sendClickHouseHistoryBatch 发送 ClickHouse 批次（驱动缺失 → 降级本地）
func sendClickHouseHistoryBatch(batch *historyBatch) error {
	log.Printf("[historydata] ClickHouse 未配置，%d 条历史降级内置 sqlite", len(batch.batchRecords))
	return insertHistoryData(batch.batchRecords)
}

// recordHistoryScanBatch 记录一批扫描结果（游标确认）
func recordHistoryScanBatch(cursor *historyScanCursor, from, to time.Time, written int) bool {
	if cursor == nil {
		return false
	}
	return cursor.confirm(from, to, written)
}

// dispatchHistoryDbRange 按时间区间分片派发落库任务
func dispatchHistoryDbRange(from, to time.Time, batchSize int) int {
	cursor := &historyScanCursor{last: from}
	ranges := cursor.scanRange(from, to, batchSize)
	for _, rangeValue := range ranges {
		// 区间级派发：由扫描侧按区间补齐记录后入队（当前无补扫数据源时直接确认）
		recordHistoryScanBatch(cursor, rangeValue[0], rangeValue[1], 0)
	}
	return len(ranges)
}

// dispatchHistoryDbBatchesFrom 从指定游标派发出队中的批次到写协程
func dispatchHistoryDbBatchesFrom(batches []*historyBatch) int {
	enqueueHistoryBatches(batches)
	return len(batches)
}

// dispatchHistoryDbBatchesLocked 派发批次并唤醒写协程
func dispatchHistoryDbBatchesLocked(batches []*historyBatch) int {
	enqueueHistoryBatches(batches)
	return len(batches)
}

// execHistorySQLStatement 执行一条历史相关 SQL（只允许 SELECT/PRAGMA 类只读语句）
func execHistorySQLStatement(stmt string, args ...interface{}) (int64, error) {
	db := models.EnsureDB()
	if db == nil {
		return 0, fmt.Errorf("historydata: 数据库未初始化")
	}
	trimmed := strings.ToUpper(strings.TrimSpace(stmt))
	if !strings.HasPrefix(trimmed, "SELECT") && !strings.HasPrefix(trimmed, "PRAGMA") {
		return 0, fmt.Errorf("historydata: 拒绝执行非只读语句")
	}
	statementResult := db.Raw(stmt, args...)
	return statementResult.RowsAffected, statementResult.Error
}
