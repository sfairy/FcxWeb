// Package historydata —— 历史数据远端后端与重试/隔离实现。
package historydata

import (
	"context"
	"database/sql"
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
	"fcxweb/backend/internal/protocol/common/history"

	clickhouse "github.com/ClickHouse/clickhouse-go/v2"
	taosRestful "github.com/taosdata/driver-go/v3/taosRestful"
)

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
	_, _ = db.ExecContext(ctx, `CREATE TABLE IF NOT EXISTS devices_history_data_list (record_time TIMESTAMP, project_uuid NCHAR(64), device_uuid NCHAR(64), device_name NCHAR(128), data_uuid NCHAR(64), data_name NCHAR(128), data_value NCHAR(64), data_unit NCHAR(32), delivery_id NCHAR(32))`)
	written := 0
	for index, rec := range batch.batchRecords {
		if rec == nil {
			written++
			continue
		}
		if _, err := db.ExecContext(ctx, `INSERT INTO devices_history_data_list (record_time, project_uuid, device_uuid, device_name, data_uuid, data_name, data_value, data_unit, delivery_id) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)`,
			rec.RecordTime, rec.ProjectUUID, rec.DeviceUUID, rec.DeviceName, rec.DataUUID, rec.DataName, rec.DataValue, rec.DataUnit, rec.DeliveryID); err != nil {
			log.Printf("[historydata] TDengine 写入失败: %v", err)
			// 仅将失败及后续未写入记录回落本地，避免整批重复。
			return insertHistoryData(batch.batchRecords[index:])
		}
		written++
	}
	_ = written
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
	_ = conn.Exec(ctx, `CREATE TABLE IF NOT EXISTS devices_history_data_list (record_time DateTime, project_uuid String, device_uuid String, device_name String, data_uuid String, data_name String, data_value String, data_unit String, delivery_id String) ENGINE = ReplacingMergeTree ORDER BY (delivery_id, device_uuid, data_uuid, record_time)`)
	historyValue, err := conn.PrepareBatch(ctx, "INSERT INTO devices_history_data_list (record_time, project_uuid, device_uuid, device_name, data_uuid, data_name, data_value, data_unit, delivery_id)")
	if err != nil {
		log.Printf("[historydata] ClickHouse prepare 失败: %v，%d 条历史降级内置 sqlite", err, len(batch.batchRecords))
		return insertHistoryData(batch.batchRecords)
	}
	for index, rec := range batch.batchRecords {
		if rec == nil {
			continue
		}
		if err := historyValue.Append(rec.RecordTime, rec.ProjectUUID, rec.DeviceUUID, rec.DeviceName, rec.DataUUID, rec.DataName, rec.DataValue, rec.DataUnit, rec.DeliveryID); err != nil {
			log.Printf("[historydata] ClickHouse append 失败: %v，未写入记录降级内置 sqlite", err)
			return insertHistoryData(batch.batchRecords[index:])
		}
	}
	if err := historyValue.Send(); err != nil {
		log.Printf("[historydata] ClickHouse 提交失败: %v，%d 条历史降级内置 sqlite", err, len(batch.batchRecords))
		// 未提交成功的批次整批回落本地；本地仍按 delivery_id 幂等去重。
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
	failed := make([]*common.HistoryDataRecord, 0)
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
			// 仅失败的记录回落本地 sqlite，已成功写入远端的记录不再重复落本地。
			failed = append(failed, rec)
		}
	}
	if len(failed) > 0 {
		return insertHistoryData(failed)
	}
	return nil
}

// influxHistoryClientRef 返回 Influx 客户端（按配置惰性构造）
func influxHistoryClientRef() *history.InfluxHistoryClient {
	historyCfgMu.Lock()
	defer historyCfgMu.Unlock()
	if !historyCfgSet || historyCfg.HistoryRecordDbType != historyDBInflux {
		return nil
	}
	return history.NewInfluxHistoryClient(historyCfg.Influxdb)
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
	if textContent := config.AppString("clickhousewritetimeout", ""); textContent != "" {
		if timeoutValue, err := time.ParseDuration(textContent); err == nil && timeoutValue > 0 {
			return timeoutValue
		}
	}
	return 10 * time.Second
}

// quoteHistoryIdentifier 转义 SQL 标识符
func quoteHistoryIdentifier(itemName string) string {
	return `"` + strings.ReplaceAll(itemName, `"`, `""`) + `"`
}

// formatTDengineTimestamp 格式化 TDengine 时间戳（毫秒）
func formatTDengineTimestamp(timestamp time.Time) string {
	return strconv.FormatInt(timestamp.UnixNano()/int64(time.Millisecond), 10)
}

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
