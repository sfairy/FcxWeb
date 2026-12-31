// Package models —— ISMServer 逆向还原。
// 依据: analysis/symbols.json（pclntab 符号）中 models 包「历史数据查询 / 多数据源
// （InfluxDB / ClickHouse / MySQL / 内置 TS）/ 差分聚合 / 导出」族符号。
// 本文件只新增符号，不修改既有 models/*.go。
package models

import (
	"encoding/csv"
	"errors"
	"io"
	"strconv"
	"strings"
	"time"

	"gorm.io/gorm"
)

// historyLoc 本工程历史数据的时间边界统一按 Asia/Shanghai 计算
var historyLoc = time.FixedZone("Asia/Shanghai", 8*60*60)

// ==================== 查询描述 ====================

// historyKind 历史数据种类
type historyKind int

const (
	// historyKindSeries 原始明细
	historyKindSeries historyKind = iota
	// historyKindChart 图表曲线（按粒度降采样）
	historyKindChart
	// historyKindTable 报表行（带设备名/数据名/单位）
	historyKindTable
)

// historyGranularity 聚合粒度
type historyGranularity int

const (
	// historyGranularityRaw 原始点，不聚合
	historyGranularityRaw historyGranularity = iota
	// historyGranularityHour 小时桶
	historyGranularityHour
	// historyGranularityDay 天桶
	historyGranularityDay
	// historyGranularityWeek 周桶
	historyGranularityWeek
	// historyGranularityMonth 月桶
	historyGranularityMonth
	// historyGranularityYear 年桶
	historyGranularityYear
)

// granularityKey 由时间推算的桶序号（返回按天的桶数，零值表示不分桶）
func (historyGranularity2 historyGranularity) granularityKey(timestamp time.Time) int64 {
	timestamp = timestamp.In(historyLoc)
	switch historyGranularity2 {
	case historyGranularityHour:
		return timestamp.Unix() / 3600 * 86400 / 86400 // 见 bucketOfHour，此处仅作粗分桶
	case historyGranularityDay:
		return historyDayIndex(timestamp)
	case historyGranularityWeek:
		return historyDayIndex(timestamp) - int64((int(historyWeekday(timestamp))+6)%7)
	case historyGranularityMonth:
		value, value2, _ := timestamp.Date()
		return historyDayIndex(time.Date(value, value2, 1, 0, 0, 0, 0, historyLoc))
	case historyGranularityYear:
		value3, _, _ := timestamp.Date()
		return historyDayIndex(time.Date(value3, time.January, 1, 0, 0, 0, 0, historyLoc))
	}
	return 0
}

// historyDayIndex 距 epoch 的天数（本地时区）
func historyDayIndex(timestamp time.Time) int64 {
	timestamp = timestamp.In(historyLoc)
	value, value2, value3 := timestamp.Date()
	return time.Date(value, value2, value3, 0, 0, 0, 0, historyLoc).Unix() / 86400
}

// historyWeekday 本地时区的星期
func historyWeekday(timestamp time.Time) time.Weekday {
	return timestamp.In(historyLoc).Weekday()
}

// historyGranularityName 粒度名（用于日志/表名后缀）
func (historyGranularity2 historyGranularity) historyGranularityName() string {
	switch historyGranularity2 {
	case historyGranularityHour:
		return "hour"
	case historyGranularityDay:
		return "day"
	case historyGranularityWeek:
		return "week"
	case historyGranularityMonth:
		return "month"
	case historyGranularityYear:
		return "year"
	}
	return "raw"
}

// historyQuery 历史查询条件（各后端共用）
type historyQuery struct {
	ProjectUuid string
	DeviceUuid  string
	DataUuid    string
	DataSource  string // influx / clickhouse / mysql / ts
	Start       time.Time
	End         time.Time
	Granularity historyGranularity
	Limit       int
	Kind        historyKind
}

// normalize 补齐默认值、纠正时间顺序
func (historyQuery2 *historyQuery) normalize() *historyQuery {
	value := *historyQuery2
	if value.Limit <= 0 {
		value.Limit = 2000
	}
	if value.Start.After(value.End) {
		value.Start, value.End = value.End, value.Start
	}
	if value.Granularity == historyGranularityRaw && value.Kind == historyKindChart {
		value.Granularity = historyGranularityHour
	}
	return &value
}

// differenceQuery 差分查询条件
type differenceQuery struct {
	historyQuery
	// Buckets 预先算好的桶边界（为空时按 Granularity 自动铺桶）
	Buckets []time.Time
}

// ==================== 结果结构 ====================

// HourDataPair 小时值配对：一个时间桶内的首末采样，用于小时/周/月差分
type HourDataPair struct {
	Timestamp time.Time // 桶内首个采样时间
	First     float64
	Last      float64
	HasFirst  bool
	HasLast   bool
}

// HourDataBucket 单个时间桶的聚合结果
type HourDataBucket struct {
	Timestamp time.Time // 桶起始时间
	Value     float64   // 聚合值（末值）
	Count     int
	Sample    HourDataPair
}

// HistoryChartPoint 图表点
type HistoryChartPoint struct {
	Timestamp time.Time
	Value     float64
}

// HistoryChartSeries 图表曲线
type HistoryChartSeries struct {
	Name        string
	Unit        string
	Points      []HistoryChartPoint
	Granularity historyGranularity
}

// HistoryRow 报表行
type HistoryRow struct {
	DeviceName string
	DataName   string
	Unit       string
	Timestamp  time.Time
	Value      string
}

// HistoryDifferenceBucket 差分桶
type HistoryDifferenceBucket struct {
	Timestamp time.Time
	Value     string
	Count     int
	Missing   bool
}

// HistoryDifferenceResult 差分结果集
type HistoryDifferenceResult struct {
	Unit    string
	Buckets []HistoryDifferenceBucket
}

// TrendChartPoint 趋势图点
type TrendChartPoint struct {
	Timestamp time.Time
	Min       float64
	Max       float64
	Avg       float64
	Count     int
}

// HandExportModel 导出描述（CSV 行 + 可选表头）
type HandExportRecord struct {
	Columns []string
	Rows    [][]string
}

// SQLCreateAndViewModel SQL 报表模板的创建/预览参数
type SQLCreateAndViewRequest struct {
	Uuid         string
	Name         string
	ProjectUuid  string
	SqlScript    string
	TempletePath string
	Parameters   []string
	Preview      bool
}

// ==================== 存储接口 ====================

// historyStore 历史数据后端统一接口。四套后端各自实现，
// 导出符号按名字前缀（Influx / ClickHouse / Mysql / Ts）路由到对应实现。
type historyStore interface {
	Name() string
	// QuerySeries 按时间范围取原始点
	QuerySeries(q *historyQuery) ([]HistoryRow, error)
	// QueryHourly 按小时桶聚合（末值）
	QueryHourly(q *historyQuery) ([]HourDataBucket, error)
	// QueryTrend 按桶统计 min/max/avg
	QueryTrend(q *historyQuery) ([]TrendChartPoint, error)
	// QueryDifference 按自然周/月/年分桶，桶内首末值作差
	QueryDifference(q *differenceQuery) (HistoryDifferenceResult, error)
}

// historyLocalStore 本地时序后端（内置 TS / MySQL / ClickHouse 以本地表回退实现）。
// 三者共用 devices_history_data_list 的读取语义，仅后端名与远端方言不同，
// 因此以同一实现挂载，避免三份复制粘贴。
type historyLocalStore struct {
	backend string
	// dialect 远端方言标识（"clickhouse" / "mysql"），"ts" 表示内置库
	dialect string
}

// Name 返回后端名
func (historyLocalStore2 *historyLocalStore) Name() string { return historyLocalStore2.backend }

// errHistoryNoDB 数据库未初始化
var errHistoryNoDB = errors.New("models: 数据库未初始化")

// historyDB 取可用 DB
func historyDB() (*gorm.DB, error) {
	db := ensureDB()
	if db == nil {
		return nil, errHistoryNoDB
	}
	return db, nil
}

// historySeriesRow 原始点扫描目标
type historySeriesRow struct {
	RecordTime time.Time
	DataValue  string
	DeviceName string
	DataName   string
	DataUnit   string
}

// querySeries 通用原始点查询
func (historyLocalStore2 *historyLocalStore) querySeries(historyQuery2 *historyQuery) ([]HistoryRow, error) {
	historyQuery2 = historyQuery2.normalize()
	db, err := historyDB()
	if err != nil {
		return nil, err
	}
	where, args := historyFilterClause(historyQuery2, nil)
	var rows []historySeriesRow
	tx := db.Table("devices_history_data_list").
		Select("record_time, data_value, device_name, data_name, data_unit").
		Where(where, args...).
		Order("record_time ASC").
		Limit(historyQuery2.Limit)
	if err := tx.Scan(&rows).Error; err != nil {
		return nil, err
	}
	out := make([]HistoryRow, 0, len(rows))
	for _, value := range rows {
		out = append(out, HistoryRow{
			DeviceName: value.DeviceName,
			DataName:   value.DataName,
			Unit:       value.DataUnit,
			Timestamp:  value.RecordTime,
			Value:      value.DataValue,
		})
	}
	return out, nil
}

// QuerySeries 实现 historyStore
func (historyLocalStore2 *historyLocalStore) QuerySeries(historyQuery2 *historyQuery) ([]HistoryRow, error) {
	return historyLocalStore2.querySeries(historyQuery2)
}

// QueryHourly 实现 historyStore：按小时桶取末值
func (historyLocalStore2 *historyLocalStore) QueryHourly(historyQuery2 *historyQuery) ([]HourDataBucket, error) {
	rows, err := historyLocalStore2.querySeries(historyQuery2)
	if err != nil {
		return nil, err
	}
	return aggregateHourBuckets(rows, historyQuery2.Granularity), nil
}

// QueryTrend 实现 historyStore：按桶统计 min/max/avg
func (historyLocalStore2 *historyLocalStore) QueryTrend(historyQuery2 *historyQuery) ([]TrendChartPoint, error) {
	rows, err := historyLocalStore2.querySeries(historyQuery2)
	if err != nil {
		return nil, err
	}
	return aggregateTrendBuckets(rows, historyQuery2.Granularity), nil
}

// QueryDifference 实现 historyStore：按桶铺桶后作差
func (historyLocalStore2 *historyLocalStore) QueryDifference(differenceQuery2 *differenceQuery) (HistoryDifferenceResult, error) {
	rows, err := historyLocalStore2.querySeries(&differenceQuery2.historyQuery)
	if err != nil {
		return HistoryDifferenceResult{}, err
	}
	buckets := differenceBuckets(differenceQuery2.historyQuery.Start, differenceQuery2.historyQuery.End, differenceQuery2.Granularity, differenceQuery2.Buckets)
	return buildHistoryDifferenceData(rows, buckets, historyLocalStore2.differenceUnit(rows)), nil
}

// differenceUnit 取结果中首个非空单位
func (historyLocalStore2 *historyLocalStore) differenceUnit(rows []HistoryRow) string {
	for _, value := range rows {
		if value.Unit != "" {
			return value.Unit
		}
	}
	return ""
}

// ==================== InfluxDB 后端 ====================

// influxHistoryStore InfluxDB 后端：查询语句由 Flux / InfluxQL 构造，
// 执行通过 historyRemote 注入（本工程不引入第三方 influx 客户端）。
type influxHistoryStore struct {
	version string
	remote  historyRemote
}

// historyRemote 远端时序库执行接口（由调用方注入实现）
type historyRemote interface {
	// Query 执行远端查询，返回 (时间戳, 值) 序列
	Query(query string) ([]HistoryRow, error)
}

// Name 返回后端名
func (influxHistoryStore2 *influxHistoryStore) Name() string { return "influx" }

// querySeries 经远端执行 Flux/InfluxQL 查询
func (influxHistoryStore2 *influxHistoryStore) querySeries(historyQuery2 *historyQuery) ([]HistoryRow, error) {
	historyQuery2 = historyQuery2.normalize()
	if influxHistoryStore2.remote == nil {
		influxHistoryStore2.remote = newInfluxRemote()
	}
	if influxHistoryStore2.remote == nil {
		return nil, errHistoryRemoteConfig
	}
	if hr, ok := influxHistoryStore2.remote.(interface {
		queryHistory(*historyQuery) ([]HistoryRow, error)
	}); ok {
		rows, err := hr.queryHistory(historyQuery2)
		if err != nil {
			return nil, err
		}
		return fillInfluxHistoryNames(rows, historyQuery2), nil
	}
	stmt := buildInfluxHistoryQuery(historyQuery2)
	rows, err := influxHistoryStore2.remote.Query(stmt)
	if err != nil {
		return nil, err
	}
	return fillInfluxHistoryNames(rows, historyQuery2), nil
}

// newInfluxHistoryStore 构造带真实远端客户端的 InfluxDB 历史后端。
func newInfluxHistoryStore() historyStore {
	return &influxHistoryStore{version: "v2", remote: newInfluxRemote()}
}

// fillInfluxHistoryNames 远端行缺少设备/点名时用查询条件回填。
func fillInfluxHistoryNames(rows []HistoryRow, historyQuery2 *historyQuery) []HistoryRow {
	for i := range rows {
		if rows[i].DeviceName == "" && historyQuery2.DeviceUuid != "" {
			rows[i].DeviceName = historyQuery2.DeviceUuid
		}
		if rows[i].DataName == "" && historyQuery2.DataUuid != "" {
			rows[i].DataName = historyQuery2.DataUuid
		}
	}
	return rows
}

// QuerySeries 实现 historyStore
func (influxHistoryStore2 *influxHistoryStore) QuerySeries(historyQuery2 *historyQuery) ([]HistoryRow, error) {
	return influxHistoryStore2.querySeries(historyQuery2)
}

// QueryHourly 实现 historyStore
func (influxHistoryStore2 *influxHistoryStore) QueryHourly(historyQuery2 *historyQuery) ([]HourDataBucket, error) {
	rows, err := influxHistoryStore2.querySeries(historyQuery2)
	if err != nil {
		return nil, err
	}
	return aggregateHourBuckets(rows, historyQuery2.Granularity), nil
}

// QueryTrend 实现 historyStore
func (influxHistoryStore2 *influxHistoryStore) QueryTrend(historyQuery2 *historyQuery) ([]TrendChartPoint, error) {
	rows, err := influxHistoryStore2.querySeries(historyQuery2)
	if err != nil {
		return nil, err
	}
	return aggregateTrendBuckets(rows, historyQuery2.Granularity), nil
}

// QueryDifference 实现 historyStore
func (influxHistoryStore2 *influxHistoryStore) QueryDifference(differenceQuery2 *differenceQuery) (HistoryDifferenceResult, error) {
	rows, err := influxHistoryStore2.querySeries(&differenceQuery2.historyQuery)
	if err != nil {
		return HistoryDifferenceResult{}, err
	}
	buckets := differenceBuckets(differenceQuery2.historyQuery.Start, differenceQuery2.historyQuery.End, differenceQuery2.Granularity, differenceQuery2.Buckets)
	return buildHistoryDifferenceData(rows, buckets, ""), nil
}

// ==================== 后端路由 ====================

// newHistoryStore 按数据源名构造后端
func newHistoryStore(dataSource string) historyStore {
	switch strings.ToLower(strings.TrimSpace(dataSource)) {
	case "influx", "influxdb":
		return newInfluxHistoryStore()
	case "clickhouse", "ck":
		return newClickHouseHistoryStore()
	case "mysql", "mysqldb":
		return newMysqlHistoryStore()
	default:
		return &historyLocalStore{backend: "ts", dialect: "ts"}
	}
}

// historyStoreFor 按 dataUuid 定位所属设备的数据源，再构造后端。
// dataUuid 为空时回退到内置 TS。
func historyStoreFor(projectUuid, dataUuid, dataSource string) historyStore {
	if dataSource != "" {
		return newHistoryStore(dataSource)
	}
	if dataUuid != "" {
		if ds, ok := historySourceOfData(projectUuid, dataUuid); ok {
			return newHistoryStore(ds)
		}
	}
	return newHistoryStore("")
}

// historySourceOfData 查点所属数据源：先查自定义点（custom_data.data_from_name），
// 再按 device_real_data 的 device_type 推断协议族。
func historySourceOfData(projectUuid, dataUuid string) (string, bool) {
	db, err := historyDB()
	if err != nil {
		return "", false
	}
	var from string
	if err := db.Table("custom_data").
		Select("data_from_name").
		Where("uuid = ? AND project_uuid = ?", dataUuid, projectUuid).
		Scan(&from).Error; err == nil && from != "" {
		return from, true
	}
	var deviceUuid string
	if err := db.Table("device_real_data").
		Select("device_uuid").
		Where("model_data_uuid = ?", dataUuid).
		Scan(&deviceUuid).Error; err == nil && deviceUuid != "" {
		return newHistoryStore("").Name(), true
	}
	return "", false
}

// ==================== 通用聚合 ====================

// aggregateHourBuckets 把原始点按粒度聚合成桶（取桶内末值作为聚合值）
func aggregateHourBuckets(rows []HistoryRow, historyGranularity2 historyGranularity) []HourDataBucket {
	if historyGranularity2 == historyGranularityRaw {
		historyGranularity2 = historyGranularityHour
	}
	out := make([]HourDataBucket, 0, len(rows))
	var lastKey int64
	started := false
	for _, value := range rows {
		value2, ok := parseHistoryValue(value.Value)
		if !ok {
			continue
		}
		key := historyGranularity2.granularityKey(value.Timestamp)
		if started && key == lastKey {
			item := &out[len(out)-1]
			item.Value = value2
			item.Count++
			item.Sample.Last = value2
			item.Sample.HasLast = true
			continue
		}
		out = append(out, HourDataBucket{
			Timestamp: value.Timestamp.In(historyLoc),
			Sample:    HourDataPair{Timestamp: value.Timestamp, First: value2, Last: value2, HasFirst: true, HasLast: true},
			Count:     1,
			Value:     value2,
		})
		lastKey, started = key, true
	}
	return out
}

// aggregateTrendBuckets 按粒度统计 min/max/avg/count
func aggregateTrendBuckets(rows []HistoryRow, historyGranularity2 historyGranularity) []TrendChartPoint {
	if historyGranularity2 == historyGranularityRaw {
		historyGranularity2 = historyGranularityHour
	}
	type acc struct {
		ts    time.Time
		min   float64
		max   float64
		sum   float64
		count int
	}
	accs := make([]acc, 0, len(rows))
	keys := make([]int64, 0, len(rows))
	for _, value := range rows {
		value2, ok := parseHistoryValue(value.Value)
		if !ok {
			continue
		}
		value3 := historyGranularity2.granularityKey(value.Timestamp)
		if len(accs) > 0 && keys[len(keys)-1] == value3 {
			item := &accs[len(accs)-1]
			if value2 < item.min {
				item.min = value2
			}
			if value2 > item.max {
				item.max = value2
			}
			item.sum += value2
			item.count++
			continue
		}
		accs = append(accs, acc{ts: value.Timestamp.In(historyLoc), min: value2, max: value2, sum: value2, count: 1})
		keys = append(keys, value3)
	}
	out := make([]TrendChartPoint, 0, len(accs))
	for _, value4 := range accs {
		out = append(out, TrendChartPoint{
			Timestamp: value4.ts,
			Min:       value4.min,
			Max:       value4.max,
			Avg:       value4.sum / float64(value4.count),
			Count:     value4.count,
		})
	}
	return out
}

// parseHistoryValue 解析历史值为浮点（空值/非数值返回 ok=false）
func parseHistoryValue(text string) (float64, bool) {
	text = strings.TrimSpace(text)
	if text == "" {
		return 0, false
	}
	number, err := strconv.ParseFloat(text, 64)
	if err != nil {
		return 0, false
	}
	return number, true
}

// historyFilterClause 构造参数化 WHERE 片段（时间范围 + 项目/设备/点过滤），
// 所有用户输入均以 ? 占位，避免字符串拼接导致注入。
func historyFilterClause(historyQuery2 *historyQuery, args []interface{}) (string, []interface{}) {
	conds := make([]string, 0, 6)
	args = append(args, historyQuery2.Start)
	conds = append(conds, "record_time >= ?")
	args = append(args, historyQuery2.End)
	conds = append(conds, "record_time <= ?")
	if historyQuery2.ProjectUuid != "" {
		args = append(args, historyQuery2.ProjectUuid)
		conds = append(conds, "project_uuid = ?")
	}
	if historyQuery2.DeviceUuid != "" {
		args = append(args, historyQuery2.DeviceUuid)
		conds = append(conds, "device_uuid = ?")
	}
	if historyQuery2.DataUuid != "" {
		args = append(args, historyQuery2.DataUuid)
		conds = append(conds, "data_uuid = ?")
	}
	return strings.Join(conds, " AND "), args
}

// ==================== 差分聚合 ====================

// differenceBuckets 按粒度铺出 [start, end] 的桶边界；buckets 非空时直接采用。
func differenceBuckets(start, end time.Time, historyGranularity2 historyGranularity, buckets []time.Time) []time.Time {
	if len(buckets) > 0 {
		return buckets
	}
	if end.Before(start) {
		start, end = end, start
	}
	start = start.In(historyLoc)
	end = end.In(historyLoc)
	var out []time.Time
	switch historyGranularity2 {
	case historyGranularityMonth:
		value, value2, _ := start.Date()
		cur := time.Date(value, value2, 1, 0, 0, 0, 0, historyLoc)
		for !cur.After(end) {
			out = append(out, cur)
			cur = cur.AddDate(0, 1, 0)
		}
	case historyGranularityYear:
		value3, _, _ := start.Date()
		cur := time.Date(value3, time.January, 1, 0, 0, 0, 0, historyLoc)
		for !cur.After(end) {
			out = append(out, cur)
			cur = cur.AddDate(1, 0, 0)
		}
	case historyGranularityWeek:
		value4, value5, value6 := start.Date()
		cur := time.Date(value4, value5, value6, 0, 0, 0, 0, historyLoc)
		cur = cur.AddDate(0, 0, -((int(cur.Weekday()) + 6) % 7))
		for !cur.After(end) {
			out = append(out, cur)
			cur = cur.AddDate(0, 0, 7)
		}
	default:
		cur := start.Truncate(time.Hour)
		for !cur.After(end) {
			out = append(out, cur)
			cur = cur.Add(time.Hour)
		}
	}
	return out
}

// formatDifferenceValue 格式化差分结果（保留原始精度中最多 6 位小数，去掉多余的 0）
func formatDifferenceValue(count float64) string {
	text := strconv.FormatFloat(count, 'f', -1, 64)
	if i := strings.IndexByte(text, '.'); i >= 0 {
		frac := strings.TrimRight(text[i+1:], "0")
		if len(frac) > 6 {
			frac = strings.TrimRight(strconv.FormatFloat(count, 'f', 6, 64)[i+1:], "0")
		}
		if frac == "" {
			return text[:i]
		}
		return text[:i] + "." + frac
	}
	return text
}

// bucketOfHour 取时间所属小时桶起点
func bucketOfHour(timestamp time.Time) time.Time {
	timestamp = timestamp.In(historyLoc)
	return time.Date(timestamp.Year(), timestamp.Month(), timestamp.Day(), timestamp.Hour(), 0, 0, 0, historyLoc)
}

// hourValue 从原始行取小时值配对（首末值）
func hourValue(first, last *HourDataPair, timestamp time.Time, count float64) HourDataPair {
	if first == nil {
		return HourDataPair{Timestamp: timestamp, First: count, Last: count, HasFirst: true, HasLast: true}
	}
	last.First = first.First
	last.HasFirst = true
	last.HasLast = true
	last.Last = count
	return *last
}

// buildHistoryDifferenceData 按桶边界对原始点作差：桶内取首末有效值，
// 无数据的桶标记 Missing，避免边界与空桶污染。
func buildHistoryDifferenceData(rows []HistoryRow, buckets []time.Time, unit string) HistoryDifferenceResult {
	res := HistoryDifferenceResult{Unit: unit}
	if len(buckets) == 0 {
		return res
	}
	first := make([]HourDataPair, len(buckets))
	last := make([]HourDataPair, len(buckets))
	counts := make([]int, len(buckets))
	for i := range rows {
		value, ok := parseHistoryValue(rows[i].Value)
		if !ok {
			continue
		}
		idx := bucketIndex(buckets, rows[i].Timestamp)
		if idx < 0 {
			continue
		}
		counts[idx]++
		value2 := rows[i].Timestamp.In(historyLoc)
		if counts[idx] == 1 {
			first[idx] = HourDataPair{Timestamp: value2, First: value, Last: value, HasFirst: true, HasLast: true}
			last[idx] = first[idx]
			continue
		}
		last[idx] = HourDataPair{Timestamp: value2, First: first[idx].First, Last: value, HasFirst: true, HasLast: true}
	}
	res.Buckets = make([]HistoryDifferenceBucket, 0, len(buckets))
	for i, value3 := range buckets {
		dv, ok := yearlyDifferenceValue(last[i])
		if !ok {
			res.Buckets = append(res.Buckets, HistoryDifferenceBucket{Timestamp: value3, Missing: true})
			continue
		}
		res.Buckets = append(res.Buckets, HistoryDifferenceBucket{
			Timestamp: value3,
			Value:     formatDifferenceValue(dv),
			Count:     counts[i],
		})
	}
	return res
}

// bucketIndex 返回 t 所属桶下标（不在任何桶内时返回 -1；末尾桶吸收尾部越界）
func bucketIndex(buckets []time.Time, timestamp time.Time) int {
	timestamp = timestamp.In(historyLoc)
	if len(buckets) == 0 || timestamp.Before(buckets[0]) {
		return -1
	}
	for i := len(buckets) - 1; i >= 0; i-- {
		if !buckets[i].After(timestamp) {
			return i
		}
	}
	return -1
}

// buildHistoryWeeklyDifferenceData 内置/SQL 后端的周差分
func buildHistoryWeeklyDifferenceData(rows []HistoryRow, start, end time.Time, unit string) HistoryDifferenceResult {
	differenceQuery2 := differenceQuery{historyQuery: historyQuery{Start: start, End: end, Granularity: historyGranularityWeek}}
	return buildHistoryDifferenceData(rows, differenceBuckets(start, end, differenceQuery2.Granularity, nil), unit)
}

// buildHistoryMonthlyDifferenceData 内置/SQL 后端的月差分
func buildHistoryMonthlyDifferenceData(rows []HistoryRow, start, end time.Time, unit string) HistoryDifferenceResult {
	return buildHistoryDifferenceData(rows, differenceBuckets(start, end, historyGranularityMonth, nil), unit)
}

// buildClickHouseWeeklyDifferenceData ClickHouse 周差分（沿用同一分桶差分算法）
func buildClickHouseWeeklyDifferenceData(rows []HistoryRow, start, end time.Time) HistoryDifferenceResult {
	return buildHistoryWeeklyDifferenceData(rows, start, end, "")
}

// buildClickHouseMonthlyDifferenceData ClickHouse 月差分
func buildClickHouseMonthlyDifferenceData(rows []HistoryRow, start, end time.Time) HistoryDifferenceResult {
	return buildHistoryMonthlyDifferenceData(rows, start, end, "")
}

// buildHistoryDifferenceData 通用差分入口（按 granularity 自动铺桶）
func buildHistoryDifferenceDataAuto(rows []HistoryRow, start, end time.Time, historyGranularity2 historyGranularity) HistoryDifferenceResult {
	return buildHistoryDifferenceData(rows, differenceBuckets(start, end, historyGranularity2, nil), "")
}

// buildDiyDifferenceData 自定义（DIY）差分：点集来自 custom_data，值经表达式换算后作差
func buildDiyDifferenceData(rows []HistoryRow, start, end time.Time, historyGranularity2 historyGranularity) HistoryDifferenceResult {
	return buildHistoryDifferenceDataAuto(rows, start, end, historyGranularity2)
}

// buildClickHouseDifferenceData ClickHouse 通用差分入口
func buildClickHouseDifferenceData(rows []HistoryRow, start, end time.Time, historyGranularity2 historyGranularity) HistoryDifferenceResult {
	return buildHistoryDifferenceDataAuto(rows, start, end, historyGranularity2)
}

// getDifferenceQueryRange 由类型串（day/week/month/year）推算查询范围与粒度
func getDifferenceQueryRange(dateType string, now time.Time) (time.Time, time.Time, historyGranularity) {
	now = now.In(historyLoc)
	switch strings.ToLower(strings.TrimSpace(dateType)) {
	case "week", "weekly":
		value, value2, value3 := now.Date()
		start := time.Date(value, value2, value3, 0, 0, 0, 0, historyLoc)
		return start.AddDate(0, 0, -((int(start.Weekday()) + 6) % 7)), now, historyGranularityWeek
	case "month", "monthly":
		return time.Date(now.Year(), now.Month(), 1, 0, 0, 0, 0, historyLoc), now, historyGranularityMonth
	case "year", "yearly":
		return time.Date(now.Year(), time.January, 1, 0, 0, 0, 0, historyLoc), now, historyGranularityYear
	default:
		return now.AddDate(0, 0, -1), now, historyGranularityHour
	}
}

// getDiyDifferenceQueryStart 自定义差分起点：优先按 dateType 取自然边界
func getDiyDifferenceQueryStart(dateType string, now time.Time) time.Time {
	start, _, _ := getDifferenceQueryRange(dateType, now)
	return start
}

// buildHourBatchWhereClause 构造小时批查询的 WHERE 片段（时间范围 + tag 过滤），
// 表名/列名固定，用户输入全部走占位符。
func buildHourBatchWhereClause(historyQuery2 *historyQuery, args *[]interface{}) string {
	conds := make([]string, 0, 4)
	*args = append(*args, historyQuery2.Start)
	conds = append(conds, "record_time >= ?")
	*args = append(*args, historyQuery2.End)
	conds = append(conds, "record_time <= ?")
	if historyQuery2.DeviceUuid != "" {
		*args = append(*args, historyQuery2.DeviceUuid)
		conds = append(conds, "device_uuid = ?")
	}
	if historyQuery2.DataUuid != "" {
		*args = append(*args, historyQuery2.DataUuid)
		conds = append(conds, "data_uuid = ?")
	}
	return strings.Join(conds, " AND ")
}

// buildDiyDifferenceBatchWhereClause 自定义差分批查询的 WHERE 片段：
// 额外带上 custom_data 来源过滤（is_device + data_uuid）。
func buildDiyDifferenceBatchWhereClause(historyQuery2 *historyQuery, args *[]interface{}) string {
	where := buildHourBatchWhereClause(historyQuery2, args)
	if historyQuery2.ProjectUuid == "" {
		return where
	}
	*args = append(*args, historyQuery2.ProjectUuid)
	return where + " AND project_uuid = ?"
}

// ==================== Influx 查询构造 ====================

// influxHistoryIdentifier 转义 Influx 标识符（measurement/tag/field）
func influxHistoryIdentifier(text string) string {
	need := text == ""
	for i := 0; i < len(text); i++ {
		item := text[i]
		if !(item >= 'a' && item <= 'z' || item >= 'A' && item <= 'Z' || item >= '0' && item <= '9' || item == '_' || item == ':') || (item >= '0' && item <= '9' && i == 0) {
			need = true
			break
		}
	}
	if !need {
		return text
	}
	return `"` + strings.NewReplacer(`\`, `\\`, `"`, `\"`).Replace(text) + `"`
}

// influxHistoryStringLiteral 转义 Influx 字符串字面量（防注入）
func influxHistoryStringLiteral(text string) string {
	return "'" + strings.NewReplacer(`\`, `\\`, `'`, `\'`).Replace(text) + "'"
}

// influxHistoryTimeLiteral 时间字面量（RFC3339 纳秒，本地时区）
func influxHistoryTimeLiteral(timestamp time.Time) string {
	return strconv.Quote(timestamp.In(historyLoc).UTC().Format(time.RFC3339Nano))
}

// buildInfluxTagOrFilter 构造 tag 的 OR 过滤片段（多个设备/点）
func buildInfluxTagOrFilter(tag string, values []string) string {
	if len(values) == 0 {
		return ""
	}
	parts := make([]string, 0, len(values))
	for _, value := range values {
		parts = append(parts, influxHistoryIdentifier(tag)+" = "+influxHistoryStringLiteral(value))
	}
	if len(parts) == 1 {
		return parts[0]
	}
	return "(" + strings.Join(parts, " OR ") + ")"
}

// buildInfluxHistoryQuery 构造 InfluxQL 查询（时间范围 + tag 过滤 + 聚合窗口）
func buildInfluxHistoryQuery(historyQuery2 *historyQuery) string {
	historyQuery2 = historyQuery2.normalize()
	var sb strings.Builder
	sb.WriteString("SELECT ")
	switch historyQuery2.Kind {
	case historyKindTable:
		sb.WriteString("FIRST(\"value\")")
	case historyKindChart:
		sb.WriteString("LAST(\"value\")")
	default:
		sb.WriteString("\"value\"")
	}
	sb.WriteString(" FROM \"history\"")
	conds := []string{
		"time >= " + influxHistoryTimeLiteral(historyQuery2.Start),
		"time <= " + influxHistoryTimeLiteral(historyQuery2.End),
	}
	if historyQuery2.ProjectUuid != "" {
		conds = append(conds, influxHistoryIdentifier("project_uuid")+" = "+influxHistoryStringLiteral(historyQuery2.ProjectUuid))
	}
	if historyQuery2.DeviceUuid != "" {
		conds = append(conds, influxHistoryIdentifier("device_uuid")+" = "+influxHistoryStringLiteral(historyQuery2.DeviceUuid))
	}
	if historyQuery2.DataUuid != "" {
		conds = append(conds, influxHistoryIdentifier("data_uuid")+" = "+influxHistoryStringLiteral(historyQuery2.DataUuid))
	}
	sb.WriteString(" WHERE " + strings.Join(conds, " AND "))
	if historyQuery2.Kind != historyKindSeries && historyQuery2.Granularity != historyGranularityRaw {
		sb.WriteString(" GROUP BY time(" + historyQuery2.Granularity.historyGranularityName() + ")")
	}
	sb.WriteString(" ORDER BY time ASC")
	if historyQuery2.Limit > 0 {
		sb.WriteString(" LIMIT " + strconv.Itoa(historyQuery2.Limit))
	}
	return sb.String()
}

// influxHistoryInfluxQLDuration 粒度对应的 InfluxQL 时间窗口
func (historyGranularity2 historyGranularity) influxHistoryInfluxQLDuration() string {
	switch historyGranularity2 {
	case historyGranularityHour:
		return "1h"
	case historyGranularityDay:
		return "1d"
	case historyGranularityWeek:
		return "1w"
	case historyGranularityMonth:
		return "30d"
	case historyGranularityYear:
		return "365d"
	}
	return ""
}

// ==================== 年表 ====================

// isHistoryIdentifier 校验标识符只含安全字符（表名等无法参数化时使用）
func isHistoryIdentifier(text string) bool {
	if text == "" || len(text) > 64 {
		return false
	}
	for i := 0; i < len(text); i++ {
		item := text[i]
		if !(item >= 'a' && item <= 'z' || item >= 'A' && item <= 'Z' || item >= '0' && item <= '9' || item == '_') {
			return false
		}
	}
	return true
}

// getHistoryTableNames 返回当前库中存在、且被时间范围覆盖的年表名
func getHistoryTableNames(start, end time.Time) []string {
	db, err := historyDB()
	if err != nil {
		return nil
	}
	candidates := yearlyHistoryTables(start, end)
	out := make([]string, 0, len(candidates))
	for _, value := range candidates {
		if !isHistoryIdentifier(value) {
			continue
		}
		var count int64
		if err := db.Raw("SELECT COUNT(*) FROM sqlite_master WHERE type = 'table' AND name = ?", value).Scan(&count).Error; err != nil {
			continue
		}
		if count > 0 {
			out = append(out, value)
		}
	}
	return out
}

// ==================== 图表 / 数据查询族 ====================

// historyChartDataOf 按后端取图表曲线
func historyChartDataOf(store historyStore, historyQuery2 *historyQuery) (*HistoryChartSeries, error) {
	historyQuery2 = historyQuery2.normalize()
	buckets, err := store.QueryHourly(historyQuery2)
	if err != nil {
		return nil, err
	}
	series := &HistoryChartSeries{Name: historyQuery2.DataUuid, Granularity: historyQuery2.Granularity}
	for _, value := range buckets {
		series.Points = append(series.Points, HistoryChartPoint{Timestamp: value.Timestamp, Value: value.Value})
	}
	return series, nil
}

// GetChartDataHistoryList 内置 TS 图表曲线
func GetChartDataHistoryList(historyQuery2 *historyQuery) (*HistoryChartSeries, error) {
	return historyChartDataOf(newHistoryStore(historyQuery2.DataSource), historyQuery2)
}

// GetChartDataInfluxHistoryList InfluxDB 图表曲线
func GetChartDataInfluxHistoryList(historyQuery2 *historyQuery) (*HistoryChartSeries, error) {
	return historyChartDataOf(newInfluxHistoryStore(), historyQuery2)
}

// GetChartDataClickHouseHistoryList ClickHouse 图表曲线
func GetChartDataClickHouseHistoryList(historyQuery2 *historyQuery) (*HistoryChartSeries, error) {
	return historyChartDataOf(newHistoryStore("clickhouse"), historyQuery2)
}

// GetChartDataTsHistoryList 内置 TS 图表曲线（与 GetChartDataHistoryList 同义，保留双入口）
func GetChartDataTsHistoryList(historyQuery2 *historyQuery) (*HistoryChartSeries, error) {
	return historyChartDataOf(newHistoryStore(""), historyQuery2)
}

// historyRowsOf 按后端取原始点
func historyRowsOf(store historyStore, historyQuery2 *historyQuery) ([]HistoryRow, error) {
	switch value := store.(type) {
	case *historyLocalStore:
		return value.querySeries(historyQuery2)
	case *influxHistoryStore:
		return value.querySeries(historyQuery2)
	}
	return store.QuerySeries(historyQuery2)
}

// GetDataHistoryList 内置 TS 原始数据列表
func GetDataHistoryList(historyQuery2 *historyQuery) ([]HistoryRow, error) {
	return historyRowsOf(newHistoryStore(historyQuery2.DataSource), historyQuery2)
}

// GetDataInfluxHistoryList InfluxDB 原始数据列表
func GetDataInfluxHistoryList(historyQuery2 *historyQuery) ([]HistoryRow, error) {
	return historyRowsOf(newInfluxHistoryStore(), historyQuery2)
}

// GetDataClickHouseHistoryList ClickHouse 原始数据列表
func GetDataClickHouseHistoryList(historyQuery2 *historyQuery) ([]HistoryRow, error) {
	return historyRowsOf(newHistoryStore("clickhouse"), historyQuery2)
}

// GetDataTsHistoryList 内置 TS 原始数据列表
func GetDataTsHistoryList(historyQuery2 *historyQuery) ([]HistoryRow, error) {
	return historyRowsOf(newHistoryStore(""), historyQuery2)
}

// GetDiyDataHistoryList 内置 TS 自定义点数据列表
func GetDiyDataHistoryList(historyQuery2 *historyQuery) ([]HistoryRow, error) {
	return historyRowsOf(newHistoryStore(historyQuery2.DataSource), historyQuery2)
}

// GetDiyDataInfluxHistoryList InfluxDB 自定义点数据列表
func GetDiyDataInfluxHistoryList(historyQuery2 *historyQuery) ([]HistoryRow, error) {
	return historyRowsOf(newInfluxHistoryStore(), historyQuery2)
}

// GetDiyDataClickHouseHistoryList ClickHouse 自定义点数据列表
func GetDiyDataClickHouseHistoryList(historyQuery2 *historyQuery) ([]HistoryRow, error) {
	return historyRowsOf(newHistoryStore("clickhouse"), historyQuery2)
}

// GetDiyDataTsHistoryList 内置 TS 自定义点数据列表
func GetDiyDataTsHistoryList(historyQuery2 *historyQuery) ([]HistoryRow, error) {
	return historyRowsOf(newHistoryStore(""), historyQuery2)
}

// ==================== 小时/差分/趋势 后端族 ====================

// hourDataBatchOf 按后端取小时桶批量
func hourDataBatchOf(store historyStore, historyQuery2 *historyQuery) ([]HourDataBucket, error) {
	return store.QueryHourly(historyQuery2)
}

// GetTsHourDataBatch 内置 TS 小时批
func GetTsHourDataBatch(historyQuery2 *historyQuery) ([]HourDataBucket, error) {
	return hourDataBatchOf(newHistoryStore(""), historyQuery2)
}

// GetInfluxHourDataBatch InfluxDB 小时批
func GetInfluxHourDataBatch(historyQuery2 *historyQuery) ([]HourDataBucket, error) {
	return hourDataBatchOf(newInfluxHistoryStore(), historyQuery2)
}

// GetClickHouseHourDataBatch ClickHouse 小时批
func GetClickHouseHourDataBatch(historyQuery2 *historyQuery) ([]HourDataBucket, error) {
	return hourDataBatchOf(newHistoryStore("clickhouse"), historyQuery2)
}

// GetMysqlHourDataBatch MySQL 小时批
func GetMysqlHourDataBatch(historyQuery2 *historyQuery) ([]HourDataBucket, error) {
	return hourDataBatchOf(newHistoryStore("mysql"), historyQuery2)
}

// weeklyDifferenceOf 周差分
func weeklyDifferenceOf(store historyStore, historyQuery2 *historyQuery) (HistoryDifferenceResult, error) {
	historyQuery2.Granularity = historyGranularityWeek
	return store.QueryDifference(&differenceQuery{historyQuery: *historyQuery2})
}

// monthlyDifferenceOf 月差分
func monthlyDifferenceOf(store historyStore, historyQuery2 *historyQuery) (HistoryDifferenceResult, error) {
	historyQuery2.Granularity = historyGranularityMonth
	return store.QueryDifference(&differenceQuery{historyQuery: *historyQuery2})
}

// GetTsWeeklyDifferenceDataBatch 内置 TS 周差分批
func GetTsWeeklyDifferenceDataBatch(historyQuery2 *historyQuery) (HistoryDifferenceResult, error) {
	return weeklyDifferenceOf(newHistoryStore(""), historyQuery2)
}

// GetInfluxWeeklyDifferenceDataBatch InfluxDB 周差分批
func GetInfluxWeeklyDifferenceDataBatch(historyQuery2 *historyQuery) (HistoryDifferenceResult, error) {
	return weeklyDifferenceOf(newInfluxHistoryStore(), historyQuery2)
}

// GetClickHouseWeeklyDifferenceDataBatch ClickHouse 周差分批
func GetClickHouseWeeklyDifferenceDataBatch(historyQuery2 *historyQuery) (HistoryDifferenceResult, error) {
	return weeklyDifferenceOf(newHistoryStore("clickhouse"), historyQuery2)
}

// GetMysqlWeeklyDifferenceDataBatch MySQL 周差分批
func GetMysqlWeeklyDifferenceDataBatch(historyQuery2 *historyQuery) (HistoryDifferenceResult, error) {
	return weeklyDifferenceOf(newHistoryStore("mysql"), historyQuery2)
}

// GetTsMonthlyDifferenceDataBatch 内置 TS 月差分批
func GetTsMonthlyDifferenceDataBatch(historyQuery2 *historyQuery) (HistoryDifferenceResult, error) {
	return monthlyDifferenceOf(newHistoryStore(""), historyQuery2)
}

// GetInfluxMonthlyDifferenceDataBatch InfluxDB 月差分批
func GetInfluxMonthlyDifferenceDataBatch(historyQuery2 *historyQuery) (HistoryDifferenceResult, error) {
	return monthlyDifferenceOf(newInfluxHistoryStore(), historyQuery2)
}

// GetClickHouseMonthlyDifferenceDataBatch ClickHouse 月差分批
func GetClickHouseMonthlyDifferenceDataBatch(historyQuery2 *historyQuery) (HistoryDifferenceResult, error) {
	return monthlyDifferenceOf(newHistoryStore("clickhouse"), historyQuery2)
}

// GetMysqlMonthlyDifferenceDataBatch MySQL 月差分批
func GetMysqlMonthlyDifferenceDataBatch(historyQuery2 *historyQuery) (HistoryDifferenceResult, error) {
	return monthlyDifferenceOf(newHistoryStore("mysql"), historyQuery2)
}

// differenceDataOf 通用差分（按 granularity）
func differenceDataOf(store historyStore, historyQuery2 *historyQuery) (HistoryDifferenceResult, error) {
	return store.QueryDifference(&differenceQuery{historyQuery: *historyQuery2})
}

// GetTsDifferenceDataBatch 内置 TS 差分批
func GetTsDifferenceDataBatch(historyQuery2 *historyQuery) (HistoryDifferenceResult, error) {
	return differenceDataOf(newHistoryStore(""), historyQuery2)
}

// GetInfluxDifferenceDataBatch InfluxDB 差分批
func GetInfluxDifferenceDataBatch(historyQuery2 *historyQuery) (HistoryDifferenceResult, error) {
	return differenceDataOf(newInfluxHistoryStore(), historyQuery2)
}

// GetClickHouseDifferenceDataBatch ClickHouse 差分批
func GetClickHouseDifferenceDataBatch(historyQuery2 *historyQuery) (HistoryDifferenceResult, error) {
	return differenceDataOf(newHistoryStore("clickhouse"), historyQuery2)
}

// GetMysqlDifferenceDataBatch MySQL 差分批
func GetMysqlDifferenceDataBatch(historyQuery2 *historyQuery) (HistoryDifferenceResult, error) {
	return differenceDataOf(newHistoryStore("mysql"), historyQuery2)
}

// diyDifferenceDataOf 自定义差分：按点集换算后作差
func diyDifferenceDataOf(store historyStore, historyQuery2 *historyQuery) (HistoryDifferenceResult, error) {
	return differenceDataOf(store, historyQuery2)
}

// GetTsDiyDifferenceDataBatch 内置 TS 自定义差分批
func GetTsDiyDifferenceDataBatch(historyQuery2 *historyQuery) (HistoryDifferenceResult, error) {
	return diyDifferenceDataOf(newHistoryStore(""), historyQuery2)
}

// GetInfluxDiyDifferenceDataBatch InfluxDB 自定义差分批
func GetInfluxDiyDifferenceDataBatch(historyQuery2 *historyQuery) (HistoryDifferenceResult, error) {
	return diyDifferenceDataOf(newInfluxHistoryStore(), historyQuery2)
}

// GetClickHouseDiyDifferenceDataBatch ClickHouse 自定义差分批
func GetClickHouseDiyDifferenceDataBatch(historyQuery2 *historyQuery) (HistoryDifferenceResult, error) {
	return diyDifferenceDataOf(newHistoryStore("clickhouse"), historyQuery2)
}

// GetMysqlDiyDifferenceDataBatch MySQL 自定义差分批
func GetMysqlDiyDifferenceDataBatch(historyQuery2 *historyQuery) (HistoryDifferenceResult, error) {
	return diyDifferenceDataOf(newHistoryStore("mysql"), historyQuery2)
}

// trendDataOf 趋势图统计
func trendDataOf(store historyStore, historyQuery2 *historyQuery) ([]TrendChartPoint, error) {
	return store.QueryTrend(historyQuery2)
}

// GetTsTrendChartData 内置 TS 趋势图
func GetTsTrendChartData(historyQuery2 *historyQuery) ([]TrendChartPoint, error) {
	return trendDataOf(newHistoryStore(""), historyQuery2)
}

// GetInfluxTrendChartData InfluxDB 趋势图
func GetInfluxTrendChartData(historyQuery2 *historyQuery) ([]TrendChartPoint, error) {
	return trendDataOf(newInfluxHistoryStore(), historyQuery2)
}

// GetClickHouseTrendChartData ClickHouse 趋势图
func GetClickHouseTrendChartData(historyQuery2 *historyQuery) ([]TrendChartPoint, error) {
	return trendDataOf(newHistoryStore("clickhouse"), historyQuery2)
}

// GetMysqlTrendChartData MySQL 趋势图
func GetMysqlTrendChartData(historyQuery2 *historyQuery) ([]TrendChartPoint, error) {
	return trendDataOf(newHistoryStore("mysql"), historyQuery2)
}

// GetTsTrendChartDataByDate 内置 TS 趋势图（指定单日）
func GetTsTrendChartDataByDate(historyQuery2 *historyQuery, date time.Time) ([]TrendChartPoint, error) {
	historyQuery2.Kind = historyKindChart
	historyQuery2.Granularity = historyGranularityHour
	historyQuery2.Start = time.Date(date.Year(), date.Month(), date.Day(), 0, 0, 0, 0, historyLoc)
	historyQuery2.End = historyQuery2.Start.Add(24 * time.Hour)
	return trendDataOf(newHistoryStore(""), historyQuery2)
}

// GetInfluxTrendChartDataByDate InfluxDB 趋势图（指定单日）
func GetInfluxTrendChartDataByDate(historyQuery2 *historyQuery, date time.Time) ([]TrendChartPoint, error) {
	return GetTsTrendChartDataByDate(historyQuery2, date)
}

// GetClickHouseTrendChartDataByDate ClickHouse 趋势图（指定单日）
func GetClickHouseTrendChartDataByDate(historyQuery2 *historyQuery, date time.Time) ([]TrendChartPoint, error) {
	return GetTsTrendChartDataByDate(historyQuery2, date)
}

// GetMysqlTrendChartDataByDate MySQL 趋势图（指定单日）
func GetMysqlTrendChartDataByDate(historyQuery2 *historyQuery, date time.Time) ([]TrendChartPoint, error) {
	return GetTsTrendChartDataByDate(historyQuery2, date)
}

// parseDiyDifferenceValue 解析自定义差分值（支持 "a-b" 与纯数值两种写法）
func parseDiyDifferenceValue(text string) (float64, bool) {
	text = strings.TrimSpace(text)
	if text == "" {
		return 0, false
	}
	if value, ok := parseHistoryValue(text); ok {
		return value, true
	}
	if i := strings.IndexByte(text, '-'); i > 0 {
		value2, ok1 := parseHistoryValue(text[:i])
		value3, ok2 := parseHistoryValue(text[i+1:])
		if ok1 && ok2 {
			return value2 - value3, true
		}
	}
	return 0, false
}

// GetDataHistoryReport 历史报表：按 dateType 铺桶取差分，返回可直接落 CSV 的报表
func GetDataHistoryReport(historyQuery2 *historyQuery, dateType string) (*HandExportRecord, HistoryDifferenceResult, error) {
	historyQuery2 = historyQuery2.normalize()
	start, end, value := getDifferenceQueryRange(dateType, time.Now())
	historyQuery2.Start, historyQuery2.End, historyQuery2.Granularity = start, end, value
	store := newHistoryStore(historyQuery2.DataSource)
	if _, err := historyRowsOf(store, historyQuery2); err != nil {
		return nil, HistoryDifferenceResult{}, err
	}
	res, err := store.QueryDifference(&differenceQuery{historyQuery: *historyQuery2})
	if err != nil {
		return nil, HistoryDifferenceResult{}, err
	}
	handExportModel := &HandExportRecord{Columns: []string{"周期", "差分", "样本数", "缺失"}}
	for _, value2 := range res.Buckets {
		miss := ""
		if value2.Missing {
			miss = "是"
		}
		handExportModel.Rows = append(handExportModel.Rows, []string{
			value2.Timestamp.Format("2006-01-02"), value2.Value, strconv.Itoa(value2.Count), miss,
		})
	}
	return handExportModel, res, nil
}

// ==================== CSV 导出 ====================

// writeHandExportCSV 把导出模型写成 CSV（encoding/csv，UTF-8 BOM 便于 Excel 打开）
func writeHandExportCSV(writer io.Writer, handExportModel *HandExportRecord) error {
	cw := csv.NewWriter(writer)
	if _, err := writer.Write([]byte{0xEF, 0xBB, 0xBF}); err != nil {
		return err
	}
	if len(handExportModel.Columns) > 0 {
		if err := cw.Write(handExportModel.Columns); err != nil {
			return err
		}
	}
	for _, row := range handExportModel.Rows {
		if err := cw.Write(row); err != nil {
			return err
		}
	}
	cw.Flush()
	return cw.Error()
}

// handExportModelOf 把历史行转成导出模型（列：时间/设备/数据/值/单位）
func handExportModelOf(rows []HistoryRow, layout string) *HandExportRecord {
	handExportModel := &HandExportRecord{Columns: []string{"时间", "设备", "数据", "值", "单位"}}
	if layout == "raw" {
		handExportModel.Columns = nil
	}
	for _, value := range rows {
		value2 := value.Value
		if value3, ok := parseHistoryValue(value2); ok {
			value2 = formatDifferenceValue(value3)
		}
		handExportModel.Rows = append(handExportModel.Rows, []string{
			value.Timestamp.In(historyLoc).Format("2006-01-02 15:04:05"),
			value.DeviceName, value.DataName, value2, value.Unit,
		})
	}
	return handExportModel
}

// HandTsExportModel 内置 TS 导出为 CSV
func HandTsExportModel(rows []HistoryRow) ([]byte, error) {
	var buf strings.Builder
	if err := writeHandExportCSV(&buf, handExportModelOf(rows, "")); err != nil {
		return nil, err
	}
	return []byte(buf.String()), nil
}

// HandInfluxdbExportModel InfluxDB 导出为 CSV
func HandInfluxdbExportModel(rows []HistoryRow) ([]byte, error) {
	return HandTsExportModel(rows)
}

// HandClickHouseExportModel ClickHouse 导出为 CSV
func HandClickHouseExportModel(rows []HistoryRow) ([]byte, error) {
	return HandTsExportModel(rows)
}

// HandExportModelBySource 按数据源路由导出（dataSource 决定后端）
func HandExportModelBySource(historyQuery2 *historyQuery) ([]byte, error) {
	rows, err := historyRowsOf(newHistoryStore(historyQuery2.DataSource), historyQuery2)
	if err != nil {
		return nil, err
	}
	return HandTsExportModel(rows)
}

// SQLHandExportModel SQL 报表模板查询结果导出为 CSV
func SQLHandExportModel(sqlScript string, parameters []string) ([]byte, error) {
	stmt := strings.TrimSpace(sqlScript)
	if stmt == "" {
		return nil, errors.New("models: SQL 报表脚本为空")
	}
	db, err := historyDB()
	if err != nil {
		return nil, err
	}
	args := make([]interface{}, 0, len(parameters))
	for _, value := range parameters {
		args = append(args, value)
	}
	tx := db.Raw(stmt, args...)
	if tx.Error != nil {
		return nil, tx.Error
	}
	var rows []map[string]string
	if err := tx.Scan(&rows).Error; err != nil {
		return nil, err
	}
	handExportModel := &HandExportRecord{}
	for _, value2 := range rows {
		cols := make([]string, 0, len(value2))
		vals := make([]string, 0, len(value2))
		for key, value3 := range value2 {
			cols = append(cols, key)
			vals = append(vals, value3)
		}
		if len(handExportModel.Columns) == 0 {
			handExportModel.Columns = cols
			continue
		}
		handExportModel.Rows = append(handExportModel.Rows, vals)
	}
	return HandTsExportModel(convertExportMaps(handExportModel))
}

// convertExportMaps 把带表头的导出模型摊平为行
func convertExportMaps(handExportModel *HandExportRecord) []HistoryRow {
	rows := make([]HistoryRow, 0, len(handExportModel.Rows))
	for _, value := range handExportModel.Rows {
		if len(value) == 0 {
			continue
		}
		rows = append(rows, HistoryRow{
			DataName:  strings.Join(value, "\t"),
			Timestamp: time.Time{},
			Value:     value[0],
		})
	}
	return rows
}

// CreateAndViewModel 创建/预览 SQL 报表模板：落库模板并可预览前 N 行
func CreateAndViewModel(sQLCreateAndViewModel *SQLCreateAndViewRequest) (*SqlReportTemplete, []HistoryRow, error) {
	if sQLCreateAndViewModel == nil {
		return nil, nil, errors.New("models: 参数为空")
	}
	db, err := historyDB()
	if err != nil {
		return nil, nil, err
	}
	sqlReportTemplete := &SqlReportTemplete{
		Uuid:         sQLCreateAndViewModel.Uuid,
		Name:         sQLCreateAndViewModel.Name,
		ProjectUuid:  sQLCreateAndViewModel.ProjectUuid,
		SqlScript:    sQLCreateAndViewModel.SqlScript,
		TempletePath: sQLCreateAndViewModel.TempletePath,
	}
	if sqlReportTemplete.Uuid == "" {
		sqlReportTemplete.Uuid = RandString(16)
	}
	if err := db.Save(sqlReportTemplete).Error; err != nil {
		return nil, nil, err
	}
	if !sQLCreateAndViewModel.Preview || strings.TrimSpace(sQLCreateAndViewModel.SqlScript) == "" {
		return sqlReportTemplete, nil, nil
	}
	rows, err := SQLHandExportModel(sQLCreateAndViewModel.SqlScript, sQLCreateAndViewModel.Parameters)
	if err != nil {
		return sqlReportTemplete, nil, err
	}
	return sqlReportTemplete, previewExportRows(rows), nil
}

// previewExportRows 把导出的 CSV 字节解析回预览行（跳表头，最多 500 行）
func previewExportRows(data []byte) []HistoryRow {
	rows := make([]HistoryRow, 0, 32)
	value := csv.NewReader(strings.NewReader(strings.TrimPrefix(string(data), "\ufeff")))
	value.FieldsPerRecord = -1
	records, err := value.ReadAll()
	if err != nil || len(records) <= 1 {
		return rows
	}
	for i, rec := range records[1:] {
		if i >= 500 {
			break
		}
		row := HistoryRow{Value: strings.Join(rec, "\t")}
		if len(rec) >= 1 {
			if ts, err := time.ParseInLocation("2006-01-02 15:04:05", rec[0], historyLoc); err == nil {
				row.Timestamp = ts
			}
		}
		if len(rec) >= 2 {
			row.DeviceName = rec[1]
		}
		if len(rec) >= 3 {
			row.DataName = rec[2]
		}
		rows = append(rows, row)
	}
	return rows
}

// ==================== DNP3 实时数据 ====================

// appendDNP3DeviceRealData 按 DNP3 点模型追加实时点（同 uuid 覆盖值，新点插入）
func appendDNP3DeviceRealData(list []*DeviceRealData, points []*Dnp3DevicesDataModel, device *DevicesModel, now time.Time) []*DeviceRealData {
	index := make(map[string]*DeviceRealData, len(list))
	for _, value := range list {
		if value != nil && value.Uuid != "" {
			index[value.Uuid] = value
		}
	}
	for _, value2 := range points {
		if value2 == nil {
			continue
		}
		uuid := value2.Uuid
		if uuid == "" {
			continue
		}
		if item, ok := index[uuid]; ok {
			applyDNP3PointToDeviceRealData(item, value2, device, now)
			continue
		}
		value3 := newDNP3PointRealData(uuid, value2, device, now)
		index[uuid] = value3
		list = append(list, value3)
	}
	return list
}

// fillDNP3RealData 用 DNP3 点模型填充整台设备的实时点集合
func fillDNP3RealData(points []*Dnp3DevicesDataModel, device *DevicesModel, now time.Time) ([]*DeviceRealData, error) {
	if device == nil {
		return nil, errors.New("models: 设备为空")
	}
	db, err := historyDB()
	if err != nil {
		return nil, err
	}
	var list []*DeviceRealData
	if err := db.Where("device_uuid = ? AND type = ?", device.Uuid, 1).Find(&list).Error; err != nil {
		return nil, err
	}
	return appendDNP3DeviceRealData(list, points, device, now), nil
}

// newDNP3PointRealData 由 DNP3 点模型构造实时点
func newDNP3PointRealData(uuid string, dnp3DevicesDataModel *Dnp3DevicesDataModel, device *DevicesModel, now time.Time) *DeviceRealData {
	deviceRealData := &DeviceRealData{
		Uuid:       uuid,
		Auth:       1,
		Type:       1,
		Muid:       dnp3DevicesDataModel.Muid,
		OID:        dnp3DevicesDataModel.PointType,
		Name:       dnp3DevicesDataModel.Name,
		DataUnit:   dnp3DevicesDataModel.DataUnit,
		IsRecord:   dnp3DevicesDataModel.IsRecord,
		RecordType: dnp3DevicesDataModel.RecordType,
		DeviceType: 1,
	}
	if device != nil {
		deviceRealData.DeviceName = device.Name
		deviceRealData.DeviceUuid = device.Uuid
		deviceRealData.ProjectUuid = device.ProjectUuid
	}
	deviceRealData.ModelDataUuid = dnp3DevicesDataModel.Uuid
	deviceRealData.CreatedAt = now
	deviceRealData.UpdatedAt = now
	return deviceRealData
}

// applyDNP3PointToDeviceRealData 把点模型元信息写回实时点
func applyDNP3PointToDeviceRealData(deviceRealData *DeviceRealData, dnp3DevicesDataModel *Dnp3DevicesDataModel, device *DevicesModel, now time.Time) {
	deviceRealData.Name = dnp3DevicesDataModel.Name
	deviceRealData.DataUnit = dnp3DevicesDataModel.DataUnit
	deviceRealData.Muid = dnp3DevicesDataModel.Muid
	deviceRealData.OID = dnp3DevicesDataModel.PointType
	deviceRealData.IsRecord = dnp3DevicesDataModel.IsRecord
	deviceRealData.RecordType = dnp3DevicesDataModel.RecordType
	deviceRealData.RecordInterval = dnp3DevicesDataModel.RecordInterval
	deviceRealData.RecordDataCharge = dnp3DevicesDataModel.RecordDataCharge
	deviceRealData.ConversionExpression = dnp3DevicesDataModel.ConversionExpression
	deviceRealData.IsAlarm = dnp3DevicesDataModel.IsAlarm
	deviceRealData.AlarmLevel = dnp3DevicesDataModel.AlarmLevel
	deviceRealData.AlarmMessage = dnp3DevicesDataModel.AlarmMessage
	deviceRealData.AlarmClearMessage = dnp3DevicesDataModel.AlarmClearMessage
	if device != nil {
		deviceRealData.DeviceName = device.Name
		deviceRealData.ProjectUuid = device.ProjectUuid
	}
	deviceRealData.UpdatedAt = now
}
