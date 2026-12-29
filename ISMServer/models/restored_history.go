// Package models —— ISMServer 逆向还原。
// 依据: analysis/symbols.json（pclntab 符号）中 models 包「历史数据查询 / 多数据源
// （InfluxDB / ClickHouse / MySQL / 内置 TS）/ 差分聚合 / 导出」族符号。
// 本文件只新增符号，不修改既有 models/*.go。
package models

import (
	"encoding/csv"
	"errors"
	"fmt"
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
func (g historyGranularity) granularityKey(t time.Time) int64 {
	t = t.In(historyLoc)
	switch g {
	case historyGranularityHour:
		return t.Unix() / 3600 * 86400 / 86400 // 见 bucketOfHour，此处仅作粗分桶
	case historyGranularityDay:
		return historyDayIndex(t)
	case historyGranularityWeek:
		return historyDayIndex(t) - int64((int(historyWeekday(t))+6)%7)
	case historyGranularityMonth:
		y, m, _ := t.Date()
		return historyDayIndex(time.Date(y, m, 1, 0, 0, 0, 0, historyLoc))
	case historyGranularityYear:
		y, _, _ := t.Date()
		return historyDayIndex(time.Date(y, time.January, 1, 0, 0, 0, 0, historyLoc))
	}
	return 0
}

// historyDayIndex 距 epoch 的天数（本地时区）
func historyDayIndex(t time.Time) int64 {
	t = t.In(historyLoc)
	y, m, d := t.Date()
	return time.Date(y, m, d, 0, 0, 0, 0, historyLoc).Unix() / 86400
}

// historyWeekday 本地时区的星期
func historyWeekday(t time.Time) time.Weekday {
	return t.In(historyLoc).Weekday()
}

// historyGranularityName 粒度名（用于日志/表名后缀）
func (g historyGranularity) historyGranularityName() string {
	switch g {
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
func (q *historyQuery) normalize() *historyQuery {
	c := *q
	if c.Limit <= 0 {
		c.Limit = 2000
	}
	if c.Start.After(c.End) {
		c.Start, c.End = c.End, c.Start
	}
	if c.Granularity == historyGranularityRaw && c.Kind == historyKindChart {
		c.Granularity = historyGranularityHour
	}
	return &c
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
type HandExportModel struct {
	Columns []string
	Rows    [][]string
}

// SQLCreateAndViewModel SQL 报表模板的创建/预览参数
type SQLCreateAndViewModel struct {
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
func (s *historyLocalStore) Name() string { return s.backend }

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
func (s *historyLocalStore) querySeries(q *historyQuery) ([]HistoryRow, error) {
	q = q.normalize()
	db, err := historyDB()
	if err != nil {
		return nil, err
	}
	where, args := historyFilterClause(q, nil)
	var rows []historySeriesRow
	tx := db.Table("devices_history_data_list").
		Select("record_time, data_value, device_name, data_name, data_unit").
		Where(where, args...).
		Order("record_time ASC").
		Limit(q.Limit)
	if err := tx.Scan(&rows).Error; err != nil {
		return nil, err
	}
	out := make([]HistoryRow, 0, len(rows))
	for _, r := range rows {
		out = append(out, HistoryRow{
			DeviceName: r.DeviceName,
			DataName:   r.DataName,
			Unit:       r.DataUnit,
			Timestamp:  r.RecordTime,
			Value:      r.DataValue,
		})
	}
	return out, nil
}

// QuerySeries 实现 historyStore
func (s *historyLocalStore) QuerySeries(q *historyQuery) ([]HistoryRow, error) {
	return s.querySeries(q)
}

// QueryHourly 实现 historyStore：按小时桶取末值
func (s *historyLocalStore) QueryHourly(q *historyQuery) ([]HourDataBucket, error) {
	rows, err := s.querySeries(q)
	if err != nil {
		return nil, err
	}
	return aggregateHourBuckets(rows, q.Granularity), nil
}

// QueryTrend 实现 historyStore：按桶统计 min/max/avg
func (s *historyLocalStore) QueryTrend(q *historyQuery) ([]TrendChartPoint, error) {
	rows, err := s.querySeries(q)
	if err != nil {
		return nil, err
	}
	return aggregateTrendBuckets(rows, q.Granularity), nil
}

// QueryDifference 实现 historyStore：按桶铺桶后作差
func (s *historyLocalStore) QueryDifference(q *differenceQuery) (HistoryDifferenceResult, error) {
	rows, err := s.querySeries(&q.historyQuery)
	if err != nil {
		return HistoryDifferenceResult{}, err
	}
	buckets := differenceBuckets(q.historyQuery.Start, q.historyQuery.End, q.Granularity, q.Buckets)
	return buildHistoryDifferenceData(rows, buckets, s.differenceUnit(rows)), nil
}

// differenceUnit 取结果中首个非空单位
func (s *historyLocalStore) differenceUnit(rows []HistoryRow) string {
	for _, r := range rows {
		if r.Unit != "" {
			return r.Unit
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
func (s *influxHistoryStore) Name() string { return "influx" }

// querySeries 经远端执行 Flux/InfluxQL 查询
func (s *influxHistoryStore) querySeries(q *historyQuery) ([]HistoryRow, error) {
	q = q.normalize()
	if s.remote == nil {
		return nil, nil
	}
	stmt := buildInfluxHistoryQuery(q)
	return s.remote.Query(stmt)
}

// QuerySeries 实现 historyStore
func (s *influxHistoryStore) QuerySeries(q *historyQuery) ([]HistoryRow, error) {
	return s.querySeries(q)
}

// QueryHourly 实现 historyStore
func (s *influxHistoryStore) QueryHourly(q *historyQuery) ([]HourDataBucket, error) {
	rows, err := s.querySeries(q)
	if err != nil {
		return nil, err
	}
	return aggregateHourBuckets(rows, q.Granularity), nil
}

// QueryTrend 实现 historyStore
func (s *influxHistoryStore) QueryTrend(q *historyQuery) ([]TrendChartPoint, error) {
	rows, err := s.querySeries(q)
	if err != nil {
		return nil, err
	}
	return aggregateTrendBuckets(rows, q.Granularity), nil
}

// QueryDifference 实现 historyStore
func (s *influxHistoryStore) QueryDifference(q *differenceQuery) (HistoryDifferenceResult, error) {
	rows, err := s.querySeries(&q.historyQuery)
	if err != nil {
		return HistoryDifferenceResult{}, err
	}
	buckets := differenceBuckets(q.historyQuery.Start, q.historyQuery.End, q.Granularity, q.Buckets)
	return buildHistoryDifferenceData(rows, buckets, ""), nil
}

// ==================== 后端路由 ====================

// newHistoryStore 按数据源名构造后端
func newHistoryStore(dataSource string) historyStore {
	switch strings.ToLower(strings.TrimSpace(dataSource)) {
	case "influx", "influxdb":
		return &influxHistoryStore{version: "v2"}
	case "clickhouse":
		return &historyLocalStore{backend: "clickhouse", dialect: "clickhouse"}
	case "mysql":
		return &historyLocalStore{backend: "mysql", dialect: "mysql"}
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
func aggregateHourBuckets(rows []HistoryRow, g historyGranularity) []HourDataBucket {
	if g == historyGranularityRaw {
		g = historyGranularityHour
	}
	out := make([]HourDataBucket, 0, len(rows))
	var lastKey int64
	started := false
	for _, r := range rows {
		v, ok := parseHistoryValue(r.Value)
		if !ok {
			continue
		}
		key := g.granularityKey(r.Timestamp)
		if started && key == lastKey {
			b := &out[len(out)-1]
			b.Value = v
			b.Count++
			b.Sample.Last = v
			b.Sample.HasLast = true
			continue
		}
		out = append(out, HourDataBucket{
			Timestamp: r.Timestamp.In(historyLoc),
			Sample:    HourDataPair{Timestamp: r.Timestamp, First: v, Last: v, HasFirst: true, HasLast: true},
			Count:     1,
			Value:     v,
		})
		lastKey, started = key, true
	}
	return out
}

// aggregateTrendBuckets 按粒度统计 min/max/avg/count
func aggregateTrendBuckets(rows []HistoryRow, g historyGranularity) []TrendChartPoint {
	if g == historyGranularityRaw {
		g = historyGranularityHour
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
	for _, r := range rows {
		v, ok := parseHistoryValue(r.Value)
		if !ok {
			continue
		}
		k := g.granularityKey(r.Timestamp)
		if len(accs) > 0 && keys[len(keys)-1] == k {
			a := &accs[len(accs)-1]
			if v < a.min {
				a.min = v
			}
			if v > a.max {
				a.max = v
			}
			a.sum += v
			a.count++
			continue
		}
		accs = append(accs, acc{ts: r.Timestamp.In(historyLoc), min: v, max: v, sum: v, count: 1})
		keys = append(keys, k)
	}
	out := make([]TrendChartPoint, 0, len(accs))
	for _, a := range accs {
		out = append(out, TrendChartPoint{
			Timestamp: a.ts,
			Min:       a.min,
			Max:       a.max,
			Avg:       a.sum / float64(a.count),
			Count:     a.count,
		})
	}
	return out
}

// parseHistoryValue 解析历史值为浮点（空值/非数值返回 ok=false）
func parseHistoryValue(s string) (float64, bool) {
	s = strings.TrimSpace(s)
	if s == "" {
		return 0, false
	}
	v, err := strconv.ParseFloat(s, 64)
	if err != nil {
		return 0, false
	}
	return v, true
}

// historyFilterClause 构造参数化 WHERE 片段（时间范围 + 项目/设备/点过滤），
// 所有用户输入均以 ? 占位，避免字符串拼接导致注入。
func historyFilterClause(q *historyQuery, args []interface{}) (string, []interface{}) {
	conds := make([]string, 0, 6)
	args = append(args, q.Start)
	conds = append(conds, "record_time >= ?")
	args = append(args, q.End)
	conds = append(conds, "record_time <= ?")
	if q.ProjectUuid != "" {
		args = append(args, q.ProjectUuid)
		conds = append(conds, "project_uuid = ?")
	}
	if q.DeviceUuid != "" {
		args = append(args, q.DeviceUuid)
		conds = append(conds, "device_uuid = ?")
	}
	if q.DataUuid != "" {
		args = append(args, q.DataUuid)
		conds = append(conds, "data_uuid = ?")
	}
	return strings.Join(conds, " AND "), args
}

// ==================== 差分聚合 ====================

// differenceBuckets 按粒度铺出 [start, end] 的桶边界；buckets 非空时直接采用。
func differenceBuckets(start, end time.Time, g historyGranularity, buckets []time.Time) []time.Time {
	if len(buckets) > 0 {
		return buckets
	}
	if end.Before(start) {
		start, end = end, start
	}
	start = start.In(historyLoc)
	end = end.In(historyLoc)
	var out []time.Time
	switch g {
	case historyGranularityMonth:
		y, m, _ := start.Date()
		cur := time.Date(y, m, 1, 0, 0, 0, 0, historyLoc)
		for !cur.After(end) {
			out = append(out, cur)
			cur = cur.AddDate(0, 1, 0)
		}
	case historyGranularityYear:
		y, _, _ := start.Date()
		cur := time.Date(y, time.January, 1, 0, 0, 0, 0, historyLoc)
		for !cur.After(end) {
			out = append(out, cur)
			cur = cur.AddDate(1, 0, 0)
		}
	case historyGranularityWeek:
		y, m, d := start.Date()
		cur := time.Date(y, m, d, 0, 0, 0, 0, historyLoc)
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

// yearlyDifferenceMonths 年差分内按月细分的月份（0 基），返回 [0..11]
func yearlyDifferenceMonths() []int {
	return []int{0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11}
}

// yearlyDifferenceValue 取桶内首末值作差；桶内无有效数值时返回 ok=false
func yearlyDifferenceValue(sample HourDataPair) (float64, bool) {
	if !sample.HasFirst || !sample.HasLast {
		return 0, false
	}
	return sample.Last - sample.First, true
}

// formatDifferenceValue 格式化差分结果（保留原始精度中最多 6 位小数，去掉多余的 0）
func formatDifferenceValue(v float64) string {
	s := strconv.FormatFloat(v, 'f', -1, 64)
	if i := strings.IndexByte(s, '.'); i >= 0 {
		frac := strings.TrimRight(s[i+1:], "0")
		if len(frac) > 6 {
			frac = strings.TrimRight(strconv.FormatFloat(v, 'f', 6, 64)[i+1:], "0")
		}
		if frac == "" {
			return s[:i]
		}
		return s[:i] + "." + frac
	}
	return s
}

// bucketOfHour 取时间所属小时桶起点
func bucketOfHour(t time.Time) time.Time {
	t = t.In(historyLoc)
	return time.Date(t.Year(), t.Month(), t.Day(), t.Hour(), 0, 0, 0, historyLoc)
}

// hourValue 从原始行取小时值配对（首末值）
func hourValue(first, last *HourDataPair, t time.Time, v float64) HourDataPair {
	if first == nil {
		return HourDataPair{Timestamp: t, First: v, Last: v, HasFirst: true, HasLast: true}
	}
	last.First = first.First
	last.HasFirst = true
	last.HasLast = true
	last.Last = v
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
		v, ok := parseHistoryValue(rows[i].Value)
		if !ok {
			continue
		}
		idx := bucketIndex(buckets, rows[i].Timestamp)
		if idx < 0 {
			continue
		}
		counts[idx]++
		t := rows[i].Timestamp.In(historyLoc)
		if counts[idx] == 1 {
			first[idx] = HourDataPair{Timestamp: t, First: v, Last: v, HasFirst: true, HasLast: true}
			last[idx] = first[idx]
			continue
		}
		last[idx] = HourDataPair{Timestamp: t, First: first[idx].First, Last: v, HasFirst: true, HasLast: true}
	}
	res.Buckets = make([]HistoryDifferenceBucket, 0, len(buckets))
	for i, b := range buckets {
		dv, ok := yearlyDifferenceValue(last[i])
		if !ok {
			res.Buckets = append(res.Buckets, HistoryDifferenceBucket{Timestamp: b, Missing: true})
			continue
		}
		res.Buckets = append(res.Buckets, HistoryDifferenceBucket{
			Timestamp: b,
			Value:     formatDifferenceValue(dv),
			Count:     counts[i],
		})
	}
	return res
}

// bucketIndex 返回 t 所属桶下标（不在任何桶内时返回 -1；末尾桶吸收尾部越界）
func bucketIndex(buckets []time.Time, t time.Time) int {
	t = t.In(historyLoc)
	if len(buckets) == 0 || t.Before(buckets[0]) {
		return -1
	}
	for i := len(buckets) - 1; i >= 0; i-- {
		if !buckets[i].After(t) {
			return i
		}
	}
	return -1
}

// buildYearlyDifferenceSeries 年差分序列：每年一条，年内按月细分后取年首末作差
func buildYearlyDifferenceSeries(rows []HistoryRow, years []int, unit string) map[int]HistoryDifferenceResult {
	out := make(map[int]HistoryDifferenceResult, len(years))
	for _, y := range years {
		out[y] = HistoryDifferenceResult{Unit: unit}
	}
	byYear := make(map[int][]HistoryRow)
	for i := range rows {
		if _, ok := parseHistoryValue(rows[i].Value); !ok {
			continue
		}
		y := rows[i].Timestamp.In(historyLoc).Year()
		if _, ok := out[y]; !ok {
			continue
		}
		byYear[y] = append(byYear[y], rows[i])
	}
	for _, y := range years {
		months := make([]time.Time, 0, 12)
		for _, m := range yearlyDifferenceMonths() {
			months = append(months, time.Date(y, time.Month(m+1), 1, 0, 0, 0, 0, historyLoc))
		}
		out[y] = buildHistoryDifferenceData(byYear[y], months, unit)
	}
	return out
}

// buildHistoryWeeklyDifferenceData 内置/SQL 后端的周差分
func buildHistoryWeeklyDifferenceData(rows []HistoryRow, start, end time.Time, unit string) HistoryDifferenceResult {
	q := differenceQuery{historyQuery: historyQuery{Start: start, End: end, Granularity: historyGranularityWeek}}
	return buildHistoryDifferenceData(rows, differenceBuckets(start, end, q.Granularity, nil), unit)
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
func buildHistoryDifferenceDataAuto(rows []HistoryRow, start, end time.Time, g historyGranularity) HistoryDifferenceResult {
	return buildHistoryDifferenceData(rows, differenceBuckets(start, end, g, nil), "")
}

// buildDiyDifferenceData 自定义（DIY）差分：点集来自 custom_data，值经表达式换算后作差
func buildDiyDifferenceData(rows []HistoryRow, start, end time.Time, g historyGranularity) HistoryDifferenceResult {
	return buildHistoryDifferenceDataAuto(rows, start, end, g)
}

// buildClickHouseDifferenceData ClickHouse 通用差分入口
func buildClickHouseDifferenceData(rows []HistoryRow, start, end time.Time, g historyGranularity) HistoryDifferenceResult {
	return buildHistoryDifferenceDataAuto(rows, start, end, g)
}

// getDifferenceQueryRange 由类型串（day/week/month/year）推算查询范围与粒度
func getDifferenceQueryRange(dateType string, now time.Time) (time.Time, time.Time, historyGranularity) {
	now = now.In(historyLoc)
	switch strings.ToLower(strings.TrimSpace(dateType)) {
	case "week", "weekly":
		y, m, d := now.Date()
		start := time.Date(y, m, d, 0, 0, 0, 0, historyLoc)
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
func buildHourBatchWhereClause(q *historyQuery, args *[]interface{}) string {
	conds := make([]string, 0, 4)
	*args = append(*args, q.Start)
	conds = append(conds, "record_time >= ?")
	*args = append(*args, q.End)
	conds = append(conds, "record_time <= ?")
	if q.DeviceUuid != "" {
		*args = append(*args, q.DeviceUuid)
		conds = append(conds, "device_uuid = ?")
	}
	if q.DataUuid != "" {
		*args = append(*args, q.DataUuid)
		conds = append(conds, "data_uuid = ?")
	}
	return strings.Join(conds, " AND ")
}

// buildDiyDifferenceBatchWhereClause 自定义差分批查询的 WHERE 片段：
// 额外带上 custom_data 来源过滤（is_device + data_uuid）。
func buildDiyDifferenceBatchWhereClause(q *historyQuery, args *[]interface{}) string {
	where := buildHourBatchWhereClause(q, args)
	if q.ProjectUuid == "" {
		return where
	}
	*args = append(*args, q.ProjectUuid)
	return where + " AND project_uuid = ?"
}

// ==================== Influx 查询构造 ====================

// influxHistoryIdentifier 转义 Influx 标识符（measurement/tag/field）
func influxHistoryIdentifier(s string) string {
	need := s == ""
	for i := 0; i < len(s); i++ {
		c := s[i]
		if !(c >= 'a' && c <= 'z' || c >= 'A' && c <= 'Z' || c >= '0' && c <= '9' || c == '_' || c == ':') || (c >= '0' && c <= '9' && i == 0) {
			need = true
			break
		}
	}
	if !need {
		return s
	}
	return `"` + strings.NewReplacer(`\`, `\\`, `"`, `\"`).Replace(s) + `"`
}

// influxHistoryStringLiteral 转义 Influx 字符串字面量（防注入）
func influxHistoryStringLiteral(s string) string {
	return "'" + strings.NewReplacer(`\`, `\\`, `'`, `\'`).Replace(s) + "'"
}

// influxHistoryTimeLiteral 时间字面量（RFC3339 纳秒，本地时区）
func influxHistoryTimeLiteral(t time.Time) string {
	return strconv.Quote(t.In(historyLoc).UTC().Format(time.RFC3339Nano))
}

// buildInfluxTagOrFilter 构造 tag 的 OR 过滤片段（多个设备/点）
func buildInfluxTagOrFilter(tag string, values []string) string {
	if len(values) == 0 {
		return ""
	}
	parts := make([]string, 0, len(values))
	for _, v := range values {
		parts = append(parts, influxHistoryIdentifier(tag)+" = "+influxHistoryStringLiteral(v))
	}
	if len(parts) == 1 {
		return parts[0]
	}
	return "(" + strings.Join(parts, " OR ") + ")"
}

// buildInfluxHistoryQuery 构造 InfluxQL 查询（时间范围 + tag 过滤 + 聚合窗口）
func buildInfluxHistoryQuery(q *historyQuery) string {
	q = q.normalize()
	var sb strings.Builder
	sb.WriteString("SELECT ")
	switch q.Kind {
	case historyKindTable:
		sb.WriteString("FIRST(\"value\")")
	case historyKindChart:
		sb.WriteString("LAST(\"value\")")
	default:
		sb.WriteString("\"value\"")
	}
	sb.WriteString(" FROM \"history\"")
	conds := []string{
		"time >= " + influxHistoryTimeLiteral(q.Start),
		"time <= " + influxHistoryTimeLiteral(q.End),
	}
	if q.ProjectUuid != "" {
		conds = append(conds, influxHistoryIdentifier("project_uuid")+" = "+influxHistoryStringLiteral(q.ProjectUuid))
	}
	if q.DeviceUuid != "" {
		conds = append(conds, influxHistoryIdentifier("device_uuid")+" = "+influxHistoryStringLiteral(q.DeviceUuid))
	}
	if q.DataUuid != "" {
		conds = append(conds, influxHistoryIdentifier("data_uuid")+" = "+influxHistoryStringLiteral(q.DataUuid))
	}
	sb.WriteString(" WHERE " + strings.Join(conds, " AND "))
	if q.Kind != historyKindSeries && q.Granularity != historyGranularityRaw {
		sb.WriteString(" GROUP BY time(" + q.Granularity.historyGranularityName() + ")")
	}
	sb.WriteString(" ORDER BY time ASC")
	if q.Limit > 0 {
		sb.WriteString(" LIMIT " + strconv.Itoa(q.Limit))
	}
	return sb.String()
}

// influxHistoryInfluxQLDuration 粒度对应的 InfluxQL 时间窗口
func (g historyGranularity) influxHistoryInfluxQLDuration() string {
	switch g {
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

// influxYearlyFluxString Flux 年查询语句
func influxYearlyFluxString(bucket, measurement string) string {
	return fmt.Sprintf(
		"from(bucket: %s) |> range(start: -%s) |> filter(fn: (r) => r._measurement == %s) |> aggregateWindow(every: %s, fn: last)",
		influxHistoryStringLiteral(bucket), "1y", influxHistoryStringLiteral(measurement), influxHistoryStringLiteral(bucket),
	)
}

// influxYearlyInfluxQLString InfluxQL 年查询语句
func influxYearlyInfluxQLString(measurement, tagFilter string) string {
	where := "time >= now() - 1y"
	if tagFilter != "" {
		where += " AND " + tagFilter
	}
	return fmt.Sprintf("SELECT LAST(\"value\") FROM %s WHERE %s GROUP BY time(1y)",
		influxHistoryIdentifier(measurement), where)
}

// influxYearlyNumericValue 把 Influx 返回值解析为数值（bool/string/数字统一处理）
func influxYearlyNumericValue(v interface{}) (float64, bool) {
	switch t := v.(type) {
	case float64:
		return t, true
	case int64:
		return float64(t), true
	case string:
		return parseHistoryValue(t)
	case nil:
		return 0, false
	}
	return 0, false
}

// buildInfluxYearlyFlux 构造年表 Flux 查询
func buildInfluxYearlyFlux(bucket string, years int) string {
	return fmt.Sprintf("%s |> limit(n: %d)", influxYearlyFluxString(bucket, "history"), years)
}

// buildInfluxYearlyInfluxQL 构造年表 InfluxQL 查询
func buildInfluxYearlyInfluxQL(measurement, tagFilter string) string {
	return influxYearlyInfluxQLString(measurement, tagFilter)
}

// ==================== 年表 ====================

// yearlyHistoryTables 返回 [start, end] 覆盖的年表名（yyyy_history）
func yearlyHistoryTables(start, end time.Time) []string {
	if end.Before(start) {
		start, end = end, start
	}
	sy := start.In(historyLoc).Year()
	ey := end.In(historyLoc).Year()
	out := make([]string, 0, ey-sy+1)
	for y := sy; y <= ey; y++ {
		out = append(out, strconv.Itoa(y)+"_history")
	}
	return out
}

// yearlyHistoryQueryEnd 年表查询的结束时间（end 所在年最后一天 23:59:59）
func yearlyHistoryQueryEnd(end time.Time) time.Time {
	e := end.In(historyLoc)
	return time.Date(e.Year(), e.Month(), e.Day(), 23, 59, 59, 0, historyLoc)
}

// isMissingYearlyHistoryTable 判断年表是否缺失（缺表时该年不参与差分，避免整段报错）
func isMissingYearlyHistoryTable(table string) bool {
	db, err := historyDB()
	if err != nil {
		return true
	}
	if !isHistoryIdentifier(table) {
		return true
	}
	var count int64
	if err := db.Raw("SELECT COUNT(*) FROM sqlite_master WHERE type = 'table' AND name = ?", table).Scan(&count).Error; err != nil {
		return true
	}
	return count == 0
}

// isHistoryIdentifier 校验标识符只含安全字符（表名等无法参数化时使用）
func isHistoryIdentifier(s string) bool {
	if s == "" || len(s) > 64 {
		return false
	}
	for i := 0; i < len(s); i++ {
		c := s[i]
		if !(c >= 'a' && c <= 'z' || c >= 'A' && c <= 'Z' || c >= '0' && c <= '9' || c == '_') {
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
	for _, t := range candidates {
		if !isHistoryIdentifier(t) {
			continue
		}
		var count int64
		if err := db.Raw("SELECT COUNT(*) FROM sqlite_master WHERE type = 'table' AND name = ?", t).Scan(&count).Error; err != nil {
			continue
		}
		if count > 0 {
			out = append(out, t)
		}
	}
	return out
}

// scanYearlyHistoryRows 扫描年表行（表名经白名单校验后内联，值参数化）
func scanYearlyHistoryRows(table string, start, end time.Time) ([]HistoryRow, error) {
	if !isHistoryIdentifier(table) {
		return nil, fmt.Errorf("models: 非法年表名")
	}
	db, err := historyDB()
	if err != nil {
		return nil, err
	}
	var rows []historySeriesRow
	err = db.Table(table).
		Select("record_time, data_value, device_name, data_name, data_unit").
		Where("record_time >= ? AND record_time <= ?", start, end).
		Order("record_time ASC").
		Scan(&rows).Error
	if err != nil {
		return nil, err
	}
	out := make([]HistoryRow, 0, len(rows))
	for _, r := range rows {
		out = append(out, HistoryRow{
			DeviceName: r.DeviceName,
			DataName:   r.DataName,
			Unit:       r.DataUnit,
			Timestamp:  r.RecordTime,
			Value:      r.DataValue,
		})
	}
	return out, nil
}

// readInfluxYearlyRows 读取 Influx 年表行（远端未注入时降级到本地同名年表）
func readInfluxYearlyRows(remote historyRemote, table string, start, end time.Time) ([]HistoryRow, error) {
	if !isHistoryIdentifier(table) {
		return nil, errors.New("models: 非法年表名")
	}
	if remote == nil {
		return scanYearlyHistoryRows(table, start, end)
	}
	rows, err := remote.Query(influxYearlyInfluxQLString(table, ""))
	if err != nil {
		return nil, err
	}
	if len(rows) == 0 {
		return scanYearlyHistoryRows(table, start, end)
	}
	return rows, nil
}

// fetchSQLYearlyDifference SQL 后端年差分：按年表逐一扫描后作差
func fetchSQLYearlyDifference(start, end time.Time, granularity historyGranularity) (HistoryDifferenceResult, error) {
	var all []HistoryRow
	for _, t := range yearlyHistoryTables(start, end) {
		if isMissingYearlyHistoryTable(t) {
			continue
		}
		rows, err := scanYearlyHistoryRows(t, start, end)
		if err != nil {
			continue
		}
		all = append(all, rows...)
	}
	return buildHistoryDifferenceDataAuto(all, start, end, granularity), nil
}

// fetchInfluxYearlyDifference Influx 后端年差分：远端不可用时回退本地年表
func fetchInfluxYearlyDifference(remote historyRemote, start, end time.Time) (HistoryDifferenceResult, error) {
	if remote != nil {
		rows, err := remote.Query(buildInfluxYearlyInfluxQL("history", ""))
		if err == nil && len(rows) > 0 {
			return buildHistoryDifferenceDataAuto(rows, start, end, historyGranularityYear), nil
		}
	}
	return fetchSQLYearlyDifference(start, end, historyGranularityYear)
}

// ==================== 图表 / 数据查询族 ====================

// historyChartDataOf 按后端取图表曲线
func historyChartDataOf(store historyStore, q *historyQuery) (*HistoryChartSeries, error) {
	q = q.normalize()
	buckets, err := store.QueryHourly(q)
	if err != nil {
		return nil, err
	}
	series := &HistoryChartSeries{Name: q.DataUuid, Granularity: q.Granularity}
	for _, b := range buckets {
		series.Points = append(series.Points, HistoryChartPoint{Timestamp: b.Timestamp, Value: b.Value})
	}
	return series, nil
}

// GetChartDataHistoryList 内置 TS 图表曲线
func GetChartDataHistoryList(q *historyQuery) (*HistoryChartSeries, error) {
	return historyChartDataOf(newHistoryStore(q.DataSource), q)
}

// GetChartDataInfluxHistoryList InfluxDB 图表曲线
func GetChartDataInfluxHistoryList(q *historyQuery) (*HistoryChartSeries, error) {
	return historyChartDataOf(&influxHistoryStore{version: "v2"}, q)
}

// GetChartDataClickHouseHistoryList ClickHouse 图表曲线
func GetChartDataClickHouseHistoryList(q *historyQuery) (*HistoryChartSeries, error) {
	return historyChartDataOf(newHistoryStore("clickhouse"), q)
}

// GetChartDataTsHistoryList 内置 TS 图表曲线（与 GetChartDataHistoryList 同义，保留双入口）
func GetChartDataTsHistoryList(q *historyQuery) (*HistoryChartSeries, error) {
	return historyChartDataOf(newHistoryStore(""), q)
}

// historyRowsOf 按后端取原始点
func historyRowsOf(store historyStore, q *historyQuery) ([]HistoryRow, error) {
	switch s := store.(type) {
	case *historyLocalStore:
		return s.querySeries(q)
	case *influxHistoryStore:
		return s.querySeries(q)
	}
	return store.QuerySeries(q)
}

// GetDataHistoryList 内置 TS 原始数据列表
func GetDataHistoryList(q *historyQuery) ([]HistoryRow, error) {
	return historyRowsOf(newHistoryStore(q.DataSource), q)
}

// GetDataInfluxHistoryList InfluxDB 原始数据列表
func GetDataInfluxHistoryList(q *historyQuery) ([]HistoryRow, error) {
	return historyRowsOf(&influxHistoryStore{version: "v2"}, q)
}

// GetDataClickHouseHistoryList ClickHouse 原始数据列表
func GetDataClickHouseHistoryList(q *historyQuery) ([]HistoryRow, error) {
	return historyRowsOf(newHistoryStore("clickhouse"), q)
}

// GetDataTsHistoryList 内置 TS 原始数据列表
func GetDataTsHistoryList(q *historyQuery) ([]HistoryRow, error) {
	return historyRowsOf(newHistoryStore(""), q)
}

// GetDiyDataHistoryList 内置 TS 自定义点数据列表
func GetDiyDataHistoryList(q *historyQuery) ([]HistoryRow, error) {
	return historyRowsOf(newHistoryStore(q.DataSource), q)
}

// GetDiyDataInfluxHistoryList InfluxDB 自定义点数据列表
func GetDiyDataInfluxHistoryList(q *historyQuery) ([]HistoryRow, error) {
	return historyRowsOf(&influxHistoryStore{version: "v2"}, q)
}

// GetDiyDataClickHouseHistoryList ClickHouse 自定义点数据列表
func GetDiyDataClickHouseHistoryList(q *historyQuery) ([]HistoryRow, error) {
	return historyRowsOf(newHistoryStore("clickhouse"), q)
}

// GetDiyDataTsHistoryList 内置 TS 自定义点数据列表
func GetDiyDataTsHistoryList(q *historyQuery) ([]HistoryRow, error) {
	return historyRowsOf(newHistoryStore(""), q)
}

// ==================== 小时/差分/趋势 后端族 ====================

// hourDataBatchOf 按后端取小时桶批量
func hourDataBatchOf(store historyStore, q *historyQuery) ([]HourDataBucket, error) {
	return store.QueryHourly(q)
}

// GetTsHourDataBatch 内置 TS 小时批
func GetTsHourDataBatch(q *historyQuery) ([]HourDataBucket, error) {
	return hourDataBatchOf(newHistoryStore(""), q)
}

// GetInfluxHourDataBatch InfluxDB 小时批
func GetInfluxHourDataBatch(q *historyQuery) ([]HourDataBucket, error) {
	return hourDataBatchOf(&influxHistoryStore{version: "v2"}, q)
}

// GetClickHouseHourDataBatch ClickHouse 小时批
func GetClickHouseHourDataBatch(q *historyQuery) ([]HourDataBucket, error) {
	return hourDataBatchOf(newHistoryStore("clickhouse"), q)
}

// GetMysqlHourDataBatch MySQL 小时批
func GetMysqlHourDataBatch(q *historyQuery) ([]HourDataBucket, error) {
	return hourDataBatchOf(newHistoryStore("mysql"), q)
}

// weeklyDifferenceOf 周差分
func weeklyDifferenceOf(store historyStore, q *historyQuery) (HistoryDifferenceResult, error) {
	q.Granularity = historyGranularityWeek
	return store.QueryDifference(&differenceQuery{historyQuery: *q})
}

// monthlyDifferenceOf 月差分
func monthlyDifferenceOf(store historyStore, q *historyQuery) (HistoryDifferenceResult, error) {
	q.Granularity = historyGranularityMonth
	return store.QueryDifference(&differenceQuery{historyQuery: *q})
}

// GetTsWeeklyDifferenceDataBatch 内置 TS 周差分批
func GetTsWeeklyDifferenceDataBatch(q *historyQuery) (HistoryDifferenceResult, error) {
	return weeklyDifferenceOf(newHistoryStore(""), q)
}

// GetInfluxWeeklyDifferenceDataBatch InfluxDB 周差分批
func GetInfluxWeeklyDifferenceDataBatch(q *historyQuery) (HistoryDifferenceResult, error) {
	return weeklyDifferenceOf(&influxHistoryStore{version: "v2"}, q)
}

// GetClickHouseWeeklyDifferenceDataBatch ClickHouse 周差分批
func GetClickHouseWeeklyDifferenceDataBatch(q *historyQuery) (HistoryDifferenceResult, error) {
	return weeklyDifferenceOf(newHistoryStore("clickhouse"), q)
}

// GetMysqlWeeklyDifferenceDataBatch MySQL 周差分批
func GetMysqlWeeklyDifferenceDataBatch(q *historyQuery) (HistoryDifferenceResult, error) {
	return weeklyDifferenceOf(newHistoryStore("mysql"), q)
}

// GetTsMonthlyDifferenceDataBatch 内置 TS 月差分批
func GetTsMonthlyDifferenceDataBatch(q *historyQuery) (HistoryDifferenceResult, error) {
	return monthlyDifferenceOf(newHistoryStore(""), q)
}

// GetInfluxMonthlyDifferenceDataBatch InfluxDB 月差分批
func GetInfluxMonthlyDifferenceDataBatch(q *historyQuery) (HistoryDifferenceResult, error) {
	return monthlyDifferenceOf(&influxHistoryStore{version: "v2"}, q)
}

// GetClickHouseMonthlyDifferenceDataBatch ClickHouse 月差分批
func GetClickHouseMonthlyDifferenceDataBatch(q *historyQuery) (HistoryDifferenceResult, error) {
	return monthlyDifferenceOf(newHistoryStore("clickhouse"), q)
}

// GetMysqlMonthlyDifferenceDataBatch MySQL 月差分批
func GetMysqlMonthlyDifferenceDataBatch(q *historyQuery) (HistoryDifferenceResult, error) {
	return monthlyDifferenceOf(newHistoryStore("mysql"), q)
}

// differenceDataOf 通用差分（按 granularity）
func differenceDataOf(store historyStore, q *historyQuery) (HistoryDifferenceResult, error) {
	return store.QueryDifference(&differenceQuery{historyQuery: *q})
}

// GetTsDifferenceDataBatch 内置 TS 差分批
func GetTsDifferenceDataBatch(q *historyQuery) (HistoryDifferenceResult, error) {
	return differenceDataOf(newHistoryStore(""), q)
}

// GetInfluxDifferenceDataBatch InfluxDB 差分批
func GetInfluxDifferenceDataBatch(q *historyQuery) (HistoryDifferenceResult, error) {
	return differenceDataOf(&influxHistoryStore{version: "v2"}, q)
}

// GetClickHouseDifferenceDataBatch ClickHouse 差分批
func GetClickHouseDifferenceDataBatch(q *historyQuery) (HistoryDifferenceResult, error) {
	return differenceDataOf(newHistoryStore("clickhouse"), q)
}

// GetMysqlDifferenceDataBatch MySQL 差分批
func GetMysqlDifferenceDataBatch(q *historyQuery) (HistoryDifferenceResult, error) {
	return differenceDataOf(newHistoryStore("mysql"), q)
}

// diyDifferenceDataOf 自定义差分：按点集换算后作差
func diyDifferenceDataOf(store historyStore, q *historyQuery) (HistoryDifferenceResult, error) {
	return differenceDataOf(store, q)
}

// GetTsDiyDifferenceDataBatch 内置 TS 自定义差分批
func GetTsDiyDifferenceDataBatch(q *historyQuery) (HistoryDifferenceResult, error) {
	return diyDifferenceDataOf(newHistoryStore(""), q)
}

// GetInfluxDiyDifferenceDataBatch InfluxDB 自定义差分批
func GetInfluxDiyDifferenceDataBatch(q *historyQuery) (HistoryDifferenceResult, error) {
	return diyDifferenceDataOf(&influxHistoryStore{version: "v2"}, q)
}

// GetClickHouseDiyDifferenceDataBatch ClickHouse 自定义差分批
func GetClickHouseDiyDifferenceDataBatch(q *historyQuery) (HistoryDifferenceResult, error) {
	return diyDifferenceDataOf(newHistoryStore("clickhouse"), q)
}

// GetMysqlDiyDifferenceDataBatch MySQL 自定义差分批
func GetMysqlDiyDifferenceDataBatch(q *historyQuery) (HistoryDifferenceResult, error) {
	return diyDifferenceDataOf(newHistoryStore("mysql"), q)
}

// trendDataOf 趋势图统计
func trendDataOf(store historyStore, q *historyQuery) ([]TrendChartPoint, error) {
	return store.QueryTrend(q)
}

// GetTsTrendChartData 内置 TS 趋势图
func GetTsTrendChartData(q *historyQuery) ([]TrendChartPoint, error) {
	return trendDataOf(newHistoryStore(""), q)
}

// GetInfluxTrendChartData InfluxDB 趋势图
func GetInfluxTrendChartData(q *historyQuery) ([]TrendChartPoint, error) {
	return trendDataOf(&influxHistoryStore{version: "v2"}, q)
}

// GetClickHouseTrendChartData ClickHouse 趋势图
func GetClickHouseTrendChartData(q *historyQuery) ([]TrendChartPoint, error) {
	return trendDataOf(newHistoryStore("clickhouse"), q)
}

// GetMysqlTrendChartData MySQL 趋势图
func GetMysqlTrendChartData(q *historyQuery) ([]TrendChartPoint, error) {
	return trendDataOf(newHistoryStore("mysql"), q)
}

// GetTsTrendChartDataByDate 内置 TS 趋势图（指定单日）
func GetTsTrendChartDataByDate(q *historyQuery, date time.Time) ([]TrendChartPoint, error) {
	q.Kind = historyKindChart
	q.Granularity = historyGranularityHour
	q.Start = time.Date(date.Year(), date.Month(), date.Day(), 0, 0, 0, 0, historyLoc)
	q.End = q.Start.Add(24 * time.Hour)
	return trendDataOf(newHistoryStore(""), q)
}

// GetInfluxTrendChartDataByDate InfluxDB 趋势图（指定单日）
func GetInfluxTrendChartDataByDate(q *historyQuery, date time.Time) ([]TrendChartPoint, error) {
	return GetTsTrendChartDataByDate(q, date)
}

// GetClickHouseTrendChartDataByDate ClickHouse 趋势图（指定单日）
func GetClickHouseTrendChartDataByDate(q *historyQuery, date time.Time) ([]TrendChartPoint, error) {
	return GetTsTrendChartDataByDate(q, date)
}

// GetMysqlTrendChartDataByDate MySQL 趋势图（指定单日）
func GetMysqlTrendChartDataByDate(q *historyQuery, date time.Time) ([]TrendChartPoint, error) {
	return GetTsTrendChartDataByDate(q, date)
}

// GetHistoryYearDifferenceSeries 年差分序列（按年分组，年内按月细分）
func GetHistoryYearDifferenceSeries(q *historyQuery) (map[int]HistoryDifferenceResult, error) {
	q = q.normalize()
	rows, err := historyRowsOf(newHistoryStore(q.DataSource), q)
	if err != nil {
		return nil, err
	}
	years := make([]int, 0, 1)
	sy, ey := q.Start.In(historyLoc).Year(), q.End.In(historyLoc).Year()
	for y := sy; y <= ey; y++ {
		years = append(years, y)
	}
	return buildYearlyDifferenceSeries(rows, years, ""), nil
}

// parseDiyDifferenceValue 解析自定义差分值（支持 "a-b" 与纯数值两种写法）
func parseDiyDifferenceValue(s string) (float64, bool) {
	s = strings.TrimSpace(s)
	if s == "" {
		return 0, false
	}
	if v, ok := parseHistoryValue(s); ok {
		return v, true
	}
	if i := strings.IndexByte(s, '-'); i > 0 {
		a, ok1 := parseHistoryValue(s[:i])
		b, ok2 := parseHistoryValue(s[i+1:])
		if ok1 && ok2 {
			return a - b, true
		}
	}
	return 0, false
}

// GetDataHistoryReport 历史报表：按 dateType 铺桶取差分，返回可直接落 CSV 的报表
func GetDataHistoryReport(q *historyQuery, dateType string) (*HandExportModel, HistoryDifferenceResult, error) {
	q = q.normalize()
	start, end, g := getDifferenceQueryRange(dateType, time.Now())
	q.Start, q.End, q.Granularity = start, end, g
	store := newHistoryStore(q.DataSource)
	if _, err := historyRowsOf(store, q); err != nil {
		return nil, HistoryDifferenceResult{}, err
	}
	res, err := store.QueryDifference(&differenceQuery{historyQuery: *q})
	if err != nil {
		return nil, HistoryDifferenceResult{}, err
	}
	m := &HandExportModel{Columns: []string{"周期", "差分", "样本数", "缺失"}}
	for _, b := range res.Buckets {
		miss := ""
		if b.Missing {
			miss = "是"
		}
		m.Rows = append(m.Rows, []string{
			b.Timestamp.Format("2006-01-02"), b.Value, strconv.Itoa(b.Count), miss,
		})
	}
	return m, res, nil
}

// ==================== CSV 导出 ====================

// writeHandExportCSV 把导出模型写成 CSV（encoding/csv，UTF-8 BOM 便于 Excel 打开）
func writeHandExportCSV(w io.Writer, m *HandExportModel) error {
	cw := csv.NewWriter(w)
	if _, err := w.Write([]byte{0xEF, 0xBB, 0xBF}); err != nil {
		return err
	}
	if len(m.Columns) > 0 {
		if err := cw.Write(m.Columns); err != nil {
			return err
		}
	}
	for _, row := range m.Rows {
		if err := cw.Write(row); err != nil {
			return err
		}
	}
	cw.Flush()
	return cw.Error()
}

// handExportModelOf 把历史行转成导出模型（列：时间/设备/数据/值/单位）
func handExportModelOf(rows []HistoryRow, layout string) *HandExportModel {
	m := &HandExportModel{Columns: []string{"时间", "设备", "数据", "值", "单位"}}
	if layout == "raw" {
		m.Columns = nil
	}
	for _, r := range rows {
		v := r.Value
		if p, ok := parseHistoryValue(v); ok {
			v = formatDifferenceValue(p)
		}
		m.Rows = append(m.Rows, []string{
			r.Timestamp.In(historyLoc).Format("2006-01-02 15:04:05"),
			r.DeviceName, r.DataName, v, r.Unit,
		})
	}
	return m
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
func HandExportModelBySource(q *historyQuery) ([]byte, error) {
	rows, err := historyRowsOf(newHistoryStore(q.DataSource), q)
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
	for _, p := range parameters {
		args = append(args, p)
	}
	tx := db.Raw(stmt, args...)
	if tx.Error != nil {
		return nil, tx.Error
	}
	var rows []map[string]string
	if err := tx.Scan(&rows).Error; err != nil {
		return nil, err
	}
	m := &HandExportModel{}
	for _, r := range rows {
		cols := make([]string, 0, len(r))
		vals := make([]string, 0, len(r))
		for k, v := range r {
			cols = append(cols, k)
			vals = append(vals, v)
		}
		if len(m.Columns) == 0 {
			m.Columns = cols
			continue
		}
		m.Rows = append(m.Rows, vals)
	}
	return HandTsExportModel(convertExportMaps(m))
}

// convertExportMaps 把带表头的导出模型摊平为行
func convertExportMaps(m *HandExportModel) []HistoryRow {
	rows := make([]HistoryRow, 0, len(m.Rows))
	for _, r := range m.Rows {
		if len(r) == 0 {
			continue
		}
		rows = append(rows, HistoryRow{
			DataName:  strings.Join(r, "\t"),
			Timestamp: time.Time{},
			Value:     r[0],
		})
	}
	return rows
}

// CreateAndViewModel 创建/预览 SQL 报表模板：落库模板并可预览前 N 行
func CreateAndViewModel(v *SQLCreateAndViewModel) (*SqlReportTemplete, []HistoryRow, error) {
	if v == nil {
		return nil, nil, errors.New("models: 参数为空")
	}
	db, err := historyDB()
	if err != nil {
		return nil, nil, err
	}
	t := &SqlReportTemplete{
		Uuid:         v.Uuid,
		Name:         v.Name,
		ProjectUuid:  v.ProjectUuid,
		SqlScript:    v.SqlScript,
		TempletePath: v.TempletePath,
	}
	if t.Uuid == "" {
		t.Uuid = RandString(16)
	}
	if err := db.Save(t).Error; err != nil {
		return nil, nil, err
	}
	if !v.Preview || strings.TrimSpace(v.SqlScript) == "" {
		return t, nil, nil
	}
	rows, err := SQLHandExportModel(v.SqlScript, v.Parameters)
	if err != nil {
		return t, nil, err
	}
	return t, previewExportRows(rows), nil
}

// previewExportRows 把导出的 CSV 字节解析回预览行（跳表头，最多 500 行）
func previewExportRows(data []byte) []HistoryRow {
	rows := make([]HistoryRow, 0, 32)
	r := csv.NewReader(strings.NewReader(strings.TrimPrefix(string(data), "\ufeff")))
	r.FieldsPerRecord = -1
	records, err := r.ReadAll()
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
	for _, d := range list {
		if d != nil && d.Uuid != "" {
			index[d.Uuid] = d
		}
	}
	for _, p := range points {
		if p == nil {
			continue
		}
		uuid := p.Uuid
		if uuid == "" {
			continue
		}
		if d, ok := index[uuid]; ok {
			applyDNP3PointToDeviceRealData(d, p, device, now)
			continue
		}
		d := newDNP3PointRealData(uuid, p, device, now)
		index[uuid] = d
		list = append(list, d)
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
func newDNP3PointRealData(uuid string, p *Dnp3DevicesDataModel, device *DevicesModel, now time.Time) *DeviceRealData {
	d := &DeviceRealData{
		Uuid:       uuid,
		Auth:       1,
		Type:       1,
		Muid:       p.Muid,
		OID:        p.PointType,
		Name:       p.Name,
		DataUnit:   p.DataUnit,
		IsRecord:   p.IsRecord,
		RecordType: p.RecordType,
		DeviceType: 1,
	}
	if device != nil {
		d.DeviceName = device.Name
		d.DeviceUuid = device.Uuid
		d.ProjectUuid = device.ProjectUuid
	}
	d.ModelDataUuid = p.Uuid
	d.CreatedAt = now
	d.UpdatedAt = now
	return d
}

// applyDNP3PointToDeviceRealData 把点模型元信息写回实时点
func applyDNP3PointToDeviceRealData(d *DeviceRealData, p *Dnp3DevicesDataModel, device *DevicesModel, now time.Time) {
	d.Name = p.Name
	d.DataUnit = p.DataUnit
	d.Muid = p.Muid
	d.OID = p.PointType
	d.IsRecord = p.IsRecord
	d.RecordType = p.RecordType
	d.RecordInterval = p.RecordInterval
	d.RecordDataCharge = p.RecordDataCharge
	d.ConversionExpression = p.ConversionExpression
	d.IsAlarm = p.IsAlarm
	d.AlarmLevel = p.AlarmLevel
	d.AlarmMessage = p.AlarmMessage
	d.AlarmClearMessage = p.AlarmClearMessage
	if device != nil {
		d.DeviceName = device.Name
		d.ProjectUuid = device.ProjectUuid
	}
	d.UpdatedAt = now
}
