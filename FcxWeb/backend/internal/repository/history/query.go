package history

import (
	"strconv"
	"strings"
	"time"
)

// ==================== 图表 / 数据查询族 ====================

// historyChartDataOf 按后端取图表曲线
func historyChartDataOf(store historyStore, currentHistoryQuery *historyQuery) (*HistoryChartSeries, error) {
	currentHistoryQuery = currentHistoryQuery.normalize()
	buckets, err := store.QueryHourly(currentHistoryQuery)
	if err != nil {
		return nil, err
	}
	series := &HistoryChartSeries{Name: currentHistoryQuery.DataUuid, Granularity: currentHistoryQuery.Granularity}
	for _, chartValue := range buckets {
		series.Points = append(series.Points, HistoryChartPoint{Timestamp: chartValue.Timestamp, Value: chartValue.Value})
	}
	return series, nil
}

// GetChartDataHistoryList 内置 TS 图表曲线
func GetChartDataHistoryList(currentHistoryQuery *historyQuery) (*HistoryChartSeries, error) {
	return historyChartDataOf(historyStoreOrDefault(currentHistoryQuery.DataSource), currentHistoryQuery)
}

// GetChartDataInfluxHistoryList InfluxDB 图表曲线
func GetChartDataInfluxHistoryList(currentHistoryQuery *historyQuery) (*HistoryChartSeries, error) {
	return historyChartDataOf(newInfluxHistoryStore(), currentHistoryQuery)
}

// GetChartDataClickHouseHistoryList ClickHouse 图表曲线
func GetChartDataClickHouseHistoryList(currentHistoryQuery *historyQuery) (*HistoryChartSeries, error) {
	return historyChartDataOf(newHistoryStore("clickhouse"), currentHistoryQuery)
}

// GetChartDataTsHistoryList 内置 TS 图表曲线（与 GetChartDataHistoryList 同义，保留双入口）
func GetChartDataTsHistoryList(currentHistoryQuery *historyQuery) (*HistoryChartSeries, error) {
	return historyChartDataOf(newHistoryStore(""), currentHistoryQuery)
}

// historyRowsOf 按后端取原始点
func historyRowsOf(store historyStore, currentHistoryQuery *historyQuery) ([]HistoryRow, error) {
	switch historyValue := store.(type) {
	case *historyLocalStore:
		return historyValue.querySeries(currentHistoryQuery)
	case *influxHistoryStore:
		return historyValue.querySeries(currentHistoryQuery)
	}
	return store.QuerySeries(currentHistoryQuery)
}

// GetDataHistoryList 内置 TS 原始数据列表
func GetDataHistoryList(currentHistoryQuery *historyQuery) ([]HistoryRow, error) {
	return historyRowsOf(historyStoreOrDefault(currentHistoryQuery.DataSource), currentHistoryQuery)
}

// GetDataInfluxHistoryList InfluxDB 原始数据列表
func GetDataInfluxHistoryList(currentHistoryQuery *historyQuery) ([]HistoryRow, error) {
	return historyRowsOf(newInfluxHistoryStore(), currentHistoryQuery)
}

// GetDataClickHouseHistoryList ClickHouse 原始数据列表
func GetDataClickHouseHistoryList(currentHistoryQuery *historyQuery) ([]HistoryRow, error) {
	return historyRowsOf(newHistoryStore("clickhouse"), currentHistoryQuery)
}

// GetDataTsHistoryList 内置 TS 原始数据列表
func GetDataTsHistoryList(currentHistoryQuery *historyQuery) ([]HistoryRow, error) {
	return historyRowsOf(newHistoryStore(""), currentHistoryQuery)
}

// GetDiyDataHistoryList 内置 TS 自定义点数据列表
func GetDiyDataHistoryList(currentHistoryQuery *historyQuery) ([]HistoryRow, error) {
	return historyRowsOf(historyStoreOrDefault(currentHistoryQuery.DataSource), currentHistoryQuery)
}

// GetDiyDataInfluxHistoryList InfluxDB 自定义点数据列表
func GetDiyDataInfluxHistoryList(currentHistoryQuery *historyQuery) ([]HistoryRow, error) {
	return historyRowsOf(newInfluxHistoryStore(), currentHistoryQuery)
}

// GetDiyDataClickHouseHistoryList ClickHouse 自定义点数据列表
func GetDiyDataClickHouseHistoryList(currentHistoryQuery *historyQuery) ([]HistoryRow, error) {
	return historyRowsOf(newHistoryStore("clickhouse"), currentHistoryQuery)
}

// GetDiyDataTsHistoryList 内置 TS 自定义点数据列表
func GetDiyDataTsHistoryList(currentHistoryQuery *historyQuery) ([]HistoryRow, error) {
	return historyRowsOf(newHistoryStore(""), currentHistoryQuery)
}

// ==================== 小时/差分/趋势 后端族 ====================

// hourDataBatchOf 按后端取小时桶批量
func hourDataBatchOf(store historyStore, currentHistoryQuery *historyQuery) ([]HourDataBucket, error) {
	return store.QueryHourly(currentHistoryQuery)
}

// GetTsHourDataBatch 内置 TS 小时批
func GetTsHourDataBatch(currentHistoryQuery *historyQuery) ([]HourDataBucket, error) {
	return hourDataBatchOf(newHistoryStore(""), currentHistoryQuery)
}

// GetInfluxHourDataBatch InfluxDB 小时批
func GetInfluxHourDataBatch(currentHistoryQuery *historyQuery) ([]HourDataBucket, error) {
	return hourDataBatchOf(newInfluxHistoryStore(), currentHistoryQuery)
}

// GetClickHouseHourDataBatch ClickHouse 小时批
func GetClickHouseHourDataBatch(currentHistoryQuery *historyQuery) ([]HourDataBucket, error) {
	return hourDataBatchOf(newHistoryStore("clickhouse"), currentHistoryQuery)
}

// GetMysqlHourDataBatch MySQL 小时批
func GetMysqlHourDataBatch(currentHistoryQuery *historyQuery) ([]HourDataBucket, error) {
	return hourDataBatchOf(newHistoryStore("mysql"), currentHistoryQuery)
}

// weeklyDifferenceOf 周差分
func weeklyDifferenceOf(store historyStore, currentHistoryQuery *historyQuery) (HistoryDifferenceResult, error) {
	currentHistoryQuery.Granularity = historyGranularityWeek
	return store.QueryDifference(&differenceQuery{historyQuery: *currentHistoryQuery})
}

// monthlyDifferenceOf 月差分
func monthlyDifferenceOf(store historyStore, currentHistoryQuery *historyQuery) (HistoryDifferenceResult, error) {
	currentHistoryQuery.Granularity = historyGranularityMonth
	return store.QueryDifference(&differenceQuery{historyQuery: *currentHistoryQuery})
}

// GetTsWeeklyDifferenceDataBatch 内置 TS 周差分批
func GetTsWeeklyDifferenceDataBatch(currentHistoryQuery *historyQuery) (HistoryDifferenceResult, error) {
	return weeklyDifferenceOf(newHistoryStore(""), currentHistoryQuery)
}

// GetInfluxWeeklyDifferenceDataBatch InfluxDB 周差分批
func GetInfluxWeeklyDifferenceDataBatch(currentHistoryQuery *historyQuery) (HistoryDifferenceResult, error) {
	return weeklyDifferenceOf(newInfluxHistoryStore(), currentHistoryQuery)
}

// GetClickHouseWeeklyDifferenceDataBatch ClickHouse 周差分批
func GetClickHouseWeeklyDifferenceDataBatch(currentHistoryQuery *historyQuery) (HistoryDifferenceResult, error) {
	return weeklyDifferenceOf(newHistoryStore("clickhouse"), currentHistoryQuery)
}

// GetMysqlWeeklyDifferenceDataBatch MySQL 周差分批
func GetMysqlWeeklyDifferenceDataBatch(currentHistoryQuery *historyQuery) (HistoryDifferenceResult, error) {
	return weeklyDifferenceOf(newHistoryStore("mysql"), currentHistoryQuery)
}

// GetTsMonthlyDifferenceDataBatch 内置 TS 月差分批
func GetTsMonthlyDifferenceDataBatch(currentHistoryQuery *historyQuery) (HistoryDifferenceResult, error) {
	return monthlyDifferenceOf(newHistoryStore(""), currentHistoryQuery)
}

// GetInfluxMonthlyDifferenceDataBatch InfluxDB 月差分批
func GetInfluxMonthlyDifferenceDataBatch(currentHistoryQuery *historyQuery) (HistoryDifferenceResult, error) {
	return monthlyDifferenceOf(newInfluxHistoryStore(), currentHistoryQuery)
}

// GetClickHouseMonthlyDifferenceDataBatch ClickHouse 月差分批
func GetClickHouseMonthlyDifferenceDataBatch(currentHistoryQuery *historyQuery) (HistoryDifferenceResult, error) {
	return monthlyDifferenceOf(newHistoryStore("clickhouse"), currentHistoryQuery)
}

// GetMysqlMonthlyDifferenceDataBatch MySQL 月差分批
func GetMysqlMonthlyDifferenceDataBatch(currentHistoryQuery *historyQuery) (HistoryDifferenceResult, error) {
	return monthlyDifferenceOf(newHistoryStore("mysql"), currentHistoryQuery)
}

// differenceDataOf 通用差分（按 granularity）
func differenceDataOf(store historyStore, currentHistoryQuery *historyQuery) (HistoryDifferenceResult, error) {
	return store.QueryDifference(&differenceQuery{historyQuery: *currentHistoryQuery})
}

// GetTsDifferenceDataBatch 内置 TS 差分批
func GetTsDifferenceDataBatch(currentHistoryQuery *historyQuery) (HistoryDifferenceResult, error) {
	return differenceDataOf(newHistoryStore(""), currentHistoryQuery)
}

// GetInfluxDifferenceDataBatch InfluxDB 差分批
func GetInfluxDifferenceDataBatch(currentHistoryQuery *historyQuery) (HistoryDifferenceResult, error) {
	return differenceDataOf(newInfluxHistoryStore(), currentHistoryQuery)
}

// GetClickHouseDifferenceDataBatch ClickHouse 差分批
func GetClickHouseDifferenceDataBatch(currentHistoryQuery *historyQuery) (HistoryDifferenceResult, error) {
	return differenceDataOf(newHistoryStore("clickhouse"), currentHistoryQuery)
}

// GetMysqlDifferenceDataBatch MySQL 差分批
func GetMysqlDifferenceDataBatch(currentHistoryQuery *historyQuery) (HistoryDifferenceResult, error) {
	return differenceDataOf(newHistoryStore("mysql"), currentHistoryQuery)
}

// diyDifferenceDataOf 自定义差分：按点集换算后作差
func diyDifferenceDataOf(store historyStore, currentHistoryQuery *historyQuery) (HistoryDifferenceResult, error) {
	return differenceDataOf(store, currentHistoryQuery)
}

// GetTsDiyDifferenceDataBatch 内置 TS 自定义差分批
func GetTsDiyDifferenceDataBatch(currentHistoryQuery *historyQuery) (HistoryDifferenceResult, error) {
	return diyDifferenceDataOf(newHistoryStore(""), currentHistoryQuery)
}

// GetInfluxDiyDifferenceDataBatch InfluxDB 自定义差分批
func GetInfluxDiyDifferenceDataBatch(currentHistoryQuery *historyQuery) (HistoryDifferenceResult, error) {
	return diyDifferenceDataOf(newInfluxHistoryStore(), currentHistoryQuery)
}

// GetClickHouseDiyDifferenceDataBatch ClickHouse 自定义差分批
func GetClickHouseDiyDifferenceDataBatch(currentHistoryQuery *historyQuery) (HistoryDifferenceResult, error) {
	return diyDifferenceDataOf(newHistoryStore("clickhouse"), currentHistoryQuery)
}

// GetMysqlDiyDifferenceDataBatch MySQL 自定义差分批
func GetMysqlDiyDifferenceDataBatch(currentHistoryQuery *historyQuery) (HistoryDifferenceResult, error) {
	return diyDifferenceDataOf(newHistoryStore("mysql"), currentHistoryQuery)
}

// trendDataOf 趋势图统计
func trendDataOf(store historyStore, currentHistoryQuery *historyQuery) ([]TrendChartPoint, error) {
	return store.QueryTrend(currentHistoryQuery)
}

// GetTsTrendChartData 内置 TS 趋势图
func GetTsTrendChartData(currentHistoryQuery *historyQuery) ([]TrendChartPoint, error) {
	return trendDataOf(newHistoryStore(""), currentHistoryQuery)
}

// GetInfluxTrendChartData InfluxDB 趋势图
func GetInfluxTrendChartData(currentHistoryQuery *historyQuery) ([]TrendChartPoint, error) {
	return trendDataOf(newInfluxHistoryStore(), currentHistoryQuery)
}

// GetClickHouseTrendChartData ClickHouse 趋势图
func GetClickHouseTrendChartData(currentHistoryQuery *historyQuery) ([]TrendChartPoint, error) {
	return trendDataOf(newHistoryStore("clickhouse"), currentHistoryQuery)
}

// GetMysqlTrendChartData MySQL 趋势图
func GetMysqlTrendChartData(currentHistoryQuery *historyQuery) ([]TrendChartPoint, error) {
	return trendDataOf(newHistoryStore("mysql"), currentHistoryQuery)
}

// GetTsTrendChartDataByDate 内置 TS 趋势图（指定单日）
func GetTsTrendChartDataByDate(currentHistoryQuery *historyQuery, date time.Time) ([]TrendChartPoint, error) {
	currentHistoryQuery.Kind = historyKindChart
	currentHistoryQuery.Granularity = historyGranularityHour
	currentHistoryQuery.Start = time.Date(date.Year(), date.Month(), date.Day(), 0, 0, 0, 0, historyLoc)
	currentHistoryQuery.End = currentHistoryQuery.Start.Add(24 * time.Hour)
	return trendDataOf(newHistoryStore(""), currentHistoryQuery)
}

// GetInfluxTrendChartDataByDate InfluxDB 趋势图（指定单日）
func GetInfluxTrendChartDataByDate(currentHistoryQuery *historyQuery, date time.Time) ([]TrendChartPoint, error) {
	return GetTsTrendChartDataByDate(currentHistoryQuery, date)
}

// GetClickHouseTrendChartDataByDate ClickHouse 趋势图（指定单日）
func GetClickHouseTrendChartDataByDate(currentHistoryQuery *historyQuery, date time.Time) ([]TrendChartPoint, error) {
	return GetTsTrendChartDataByDate(currentHistoryQuery, date)
}

// GetMysqlTrendChartDataByDate MySQL 趋势图（指定单日）
func GetMysqlTrendChartDataByDate(currentHistoryQuery *historyQuery, date time.Time) ([]TrendChartPoint, error) {
	return GetTsTrendChartDataByDate(currentHistoryQuery, date)
}

// parseDiyDifferenceValue 解析自定义差分值（支持 "a-b" 与纯数值两种写法）
func parseDiyDifferenceValue(text string) (float64, bool) {
	text = strings.TrimSpace(text)
	if text == "" {
		return 0, false
	}
	if differenceValue, ok := parseHistoryValue(text); ok {
		return differenceValue, true
	}
	if i := strings.IndexByte(text, '-'); i > 0 {
		currentDifferenceValue, parseSucceeded := parseHistoryValue(text[:i])
		previousDifferenceValue, currentParseSucceeded := parseHistoryValue(text[i+1:])
		if parseSucceeded && currentParseSucceeded {
			return currentDifferenceValue - previousDifferenceValue, true
		}
	}
	return 0, false
}

// GetDataHistoryReport 历史报表：按 dateType 铺桶取差分，返回可直接落 CSV 的报表
func GetDataHistoryReport(currentHistoryQuery *historyQuery, dateType string) (*HandExportRecord, HistoryDifferenceResult, error) {
	currentHistoryQuery = currentHistoryQuery.normalize()
	start, end, reportValue := getDifferenceQueryRange(dateType, time.Now())
	currentHistoryQuery.Start, currentHistoryQuery.End, currentHistoryQuery.Granularity = start, end, reportValue
	store := historyStoreOrDefault(currentHistoryQuery.DataSource)
	if _, err := historyRowsOf(store, currentHistoryQuery); err != nil {
		return nil, HistoryDifferenceResult{}, err
	}
	queryResult, err := store.QueryDifference(&differenceQuery{historyQuery: *currentHistoryQuery})
	if err != nil {
		return nil, HistoryDifferenceResult{}, err
	}
	handExportModel := &HandExportRecord{Columns: []string{"周期", "差分", "样本数", "缺失"}}
	for _, currentReportValue := range queryResult.Buckets {
		miss := ""
		if currentReportValue.Missing {
			miss = "是"
		}
		handExportModel.Rows = append(handExportModel.Rows, []string{
			currentReportValue.Timestamp.Format("2006-01-02"), currentReportValue.Value, strconv.Itoa(currentReportValue.Count), miss,
		})
	}
	return handExportModel, queryResult, nil
}
