// Package history 提供历史数据查询、多数据源存储、差分聚合与报表导出实现。
// 实体模型仍由 models 包持有，本包只承载查询/存储逻辑。
package history

import "time"

// historyLoc 本工程历史数据的时间边界统一按 Asia/Shanghai 计算
var historyLoc = time.FixedZone("Asia/Shanghai", 8*60*60)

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
func (currentHistoryGranularity historyGranularity) granularityKey(timestamp time.Time) int64 {
	timestamp = timestamp.In(historyLoc)
	switch currentHistoryGranularity {
	case historyGranularityHour:
		return timestamp.Unix() / 3600 * 86400 / 86400 // 见 bucketOfHour，此处仅作粗分桶
	case historyGranularityDay:
		return historyDayIndex(timestamp)
	case historyGranularityWeek:
		return historyDayIndex(timestamp) - int64((int(historyWeekday(timestamp))+6)%7)
	case historyGranularityMonth:
		granularityValue, currentGranularityValue, _ := timestamp.Date()
		return historyDayIndex(time.Date(granularityValue, currentGranularityValue, 1, 0, 0, 0, 0, historyLoc))
	case historyGranularityYear:
		previousGranularityValue, _, _ := timestamp.Date()
		return historyDayIndex(time.Date(previousGranularityValue, time.January, 1, 0, 0, 0, 0, historyLoc))
	}
	return 0
}

// historyDayIndex 距 epoch 的天数（本地时区）
func historyDayIndex(timestamp time.Time) int64 {
	timestamp = timestamp.In(historyLoc)
	dayValue, currentDayValue, previousDayValue := timestamp.Date()
	return time.Date(dayValue, currentDayValue, previousDayValue, 0, 0, 0, 0, historyLoc).Unix() / 86400
}

// historyWeekday 本地时区的星期
func historyWeekday(timestamp time.Time) time.Weekday {
	return timestamp.In(historyLoc).Weekday()
}

// historyGranularityName 粒度名（用于日志/表名后缀）
func (currentHistoryGranularity historyGranularity) historyGranularityName() string {
	switch currentHistoryGranularity {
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
func (currentHistoryQuery *historyQuery) normalize() *historyQuery {
	normalizeValue := *currentHistoryQuery
	if normalizeValue.Limit <= 0 {
		normalizeValue.Limit = 2000
	}
	if normalizeValue.Start.After(normalizeValue.End) {
		normalizeValue.Start, normalizeValue.End = normalizeValue.End, normalizeValue.Start
	}
	if normalizeValue.Granularity == historyGranularityRaw && normalizeValue.Kind == historyKindChart {
		normalizeValue.Granularity = historyGranularityHour
	}
	return &normalizeValue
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
	Timestamp  time.Time // 桶起始时间
	DeviceName string    // 所属设备名（分组标识）
	DataName   string    // 所属点名（分组标识）
	Value      float64   // 聚合值（末值）
	Count      int
	Sample     HourDataPair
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
	DeviceUUID  string
	DataUUID    string
	ProjectUUID string
	DeviceName  string
	DataName    string
	Unit        string
	Timestamp   time.Time
	Value       string
}

// HistoryDifferenceBucket 差分桶
type HistoryDifferenceBucket struct {
	Timestamp  time.Time
	DeviceName string
	DataName   string
	Value      string
	Count      int
	Missing    bool
}

// HistoryDifferenceResult 差分结果集
type HistoryDifferenceResult struct {
	Unit    string
	Buckets []HistoryDifferenceBucket
}

// TrendChartPoint 趋势图点
type TrendChartPoint struct {
	Timestamp  time.Time
	DeviceName string
	DataName   string
	Min        float64
	Max        float64
	Avg        float64
	Count      int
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
