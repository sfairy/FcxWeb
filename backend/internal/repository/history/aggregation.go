package history

import (
	"strconv"
	"strings"
	"time"
)

// ==================== 通用聚合 ====================

// aggregateHourBuckets 把原始点按粒度聚合成桶（取桶内末值作为聚合值）
func aggregateHourBuckets(queryRows []HistoryRow, currentHistoryGranularity historyGranularity) []HourDataBucket {
	if currentHistoryGranularity == historyGranularityRaw {
		currentHistoryGranularity = historyGranularityHour
	}
	out := make([]HourDataBucket, 0, len(queryRows))
	var lastKey int64
	started := false
	for _, bucketsValue := range queryRows {
		currentBucketsValue, ok := parseHistoryValue(bucketsValue.Value)
		if !ok {
			continue
		}
		bucketsKey := currentHistoryGranularity.granularityKey(bucketsValue.Timestamp)
		if started && bucketsKey == lastKey {
			bucketsItem := &out[len(out)-1]
			bucketsItem.Value = currentBucketsValue
			bucketsItem.Count++
			bucketsItem.Sample.Last = currentBucketsValue
			bucketsItem.Sample.HasLast = true
			continue
		}
		out = append(out, HourDataBucket{
			Timestamp: bucketsValue.Timestamp.In(historyLoc),
			Sample:    HourDataPair{Timestamp: bucketsValue.Timestamp, First: currentBucketsValue, Last: currentBucketsValue, HasFirst: true, HasLast: true},
			Count:     1,
			Value:     currentBucketsValue,
		})
		lastKey, started = bucketsKey, true
	}
	return out
}

// aggregateTrendBuckets 按粒度统计 min/max/avg/count
func aggregateTrendBuckets(queryRows []HistoryRow, currentHistoryGranularity historyGranularity) []TrendChartPoint {
	if currentHistoryGranularity == historyGranularityRaw {
		currentHistoryGranularity = historyGranularityHour
	}
	type acc struct {
		ts    time.Time
		min   float64
		max   float64
		sum   float64
		count int
	}
	accs := make([]acc, 0, len(queryRows))
	keys := make([]int64, 0, len(queryRows))
	for _, bucketsValue := range queryRows {
		currentBucketsValue, ok := parseHistoryValue(bucketsValue.Value)
		if !ok {
			continue
		}
		previousBucketsValue := currentHistoryGranularity.granularityKey(bucketsValue.Timestamp)
		if len(accs) > 0 && keys[len(keys)-1] == previousBucketsValue {
			bucketsItem := &accs[len(accs)-1]
			if currentBucketsValue < bucketsItem.min {
				bucketsItem.min = currentBucketsValue
			}
			if currentBucketsValue > bucketsItem.max {
				bucketsItem.max = currentBucketsValue
			}
			bucketsItem.sum += currentBucketsValue
			bucketsItem.count++
			continue
		}
		accs = append(accs, acc{ts: bucketsValue.Timestamp.In(historyLoc), min: currentBucketsValue, max: currentBucketsValue, sum: currentBucketsValue, count: 1})
		keys = append(keys, previousBucketsValue)
	}
	out := make([]TrendChartPoint, 0, len(accs))
	for _, nextBucketsValue := range accs {
		out = append(out, TrendChartPoint{
			Timestamp: nextBucketsValue.ts,
			Min:       nextBucketsValue.min,
			Max:       nextBucketsValue.max,
			Avg:       nextBucketsValue.sum / float64(nextBucketsValue.count),
			Count:     nextBucketsValue.count,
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
func historyFilterClause(currentHistoryQuery *historyQuery, args []interface{}) (string, []interface{}) {
	conds := make([]string, 0, 6)
	args = append(args, currentHistoryQuery.Start)
	conds = append(conds, "record_time >= ?")
	args = append(args, currentHistoryQuery.End)
	conds = append(conds, "record_time <= ?")
	if currentHistoryQuery.ProjectUuid != "" {
		args = append(args, currentHistoryQuery.ProjectUuid)
		conds = append(conds, "project_uuid = ?")
	}
	if currentHistoryQuery.DeviceUuid != "" {
		args = append(args, currentHistoryQuery.DeviceUuid)
		conds = append(conds, "device_uuid = ?")
	}
	if currentHistoryQuery.DataUuid != "" {
		args = append(args, currentHistoryQuery.DataUuid)
		conds = append(conds, "data_uuid = ?")
	}
	return strings.Join(conds, " AND "), args
}

// ==================== 差分聚合 ====================

// differenceBuckets 按粒度铺出 [start, end] 的桶边界；buckets 非空时直接采用。
func differenceBuckets(start, end time.Time, currentHistoryGranularity historyGranularity, buckets []time.Time) []time.Time {
	if len(buckets) > 0 {
		return buckets
	}
	if end.Before(start) {
		start, end = end, start
	}
	start = start.In(historyLoc)
	end = end.In(historyLoc)
	var out []time.Time
	switch currentHistoryGranularity {
	case historyGranularityMonth:
		bucketsValue, currentBucketsValue, _ := start.Date()
		cur := time.Date(bucketsValue, currentBucketsValue, 1, 0, 0, 0, 0, historyLoc)
		for !cur.After(end) {
			out = append(out, cur)
			cur = cur.AddDate(0, 1, 0)
		}
	case historyGranularityYear:
		previousBucketsValue, _, _ := start.Date()
		cur := time.Date(previousBucketsValue, time.January, 1, 0, 0, 0, 0, historyLoc)
		for !cur.After(end) {
			out = append(out, cur)
			cur = cur.AddDate(1, 0, 0)
		}
	case historyGranularityWeek:
		nextBucketsValue, selectedBucketsValue, parsedBucketsValue := start.Date()
		cur := time.Date(nextBucketsValue, selectedBucketsValue, parsedBucketsValue, 0, 0, 0, 0, historyLoc)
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
func buildHistoryDifferenceData(queryRows []HistoryRow, buckets []time.Time, unit string) HistoryDifferenceResult {
	historyDifferenceResultResult := HistoryDifferenceResult{Unit: unit}
	if len(buckets) == 0 {
		return historyDifferenceResultResult
	}
	first := make([]HourDataPair, len(buckets))
	last := make([]HourDataPair, len(buckets))
	counts := make([]int, len(buckets))
	for i := range queryRows {
		differenceValue, ok := parseHistoryValue(queryRows[i].Value)
		if !ok {
			continue
		}
		differenceIndex := bucketIndex(buckets, queryRows[i].Timestamp)
		if differenceIndex < 0 {
			continue
		}
		counts[differenceIndex]++
		currentDifferenceValue := queryRows[i].Timestamp.In(historyLoc)
		if counts[differenceIndex] == 1 {
			first[differenceIndex] = HourDataPair{Timestamp: currentDifferenceValue, First: differenceValue, Last: differenceValue, HasFirst: true, HasLast: true}
			last[differenceIndex] = first[differenceIndex]
			continue
		}
		last[differenceIndex] = HourDataPair{Timestamp: currentDifferenceValue, First: first[differenceIndex].First, Last: differenceValue, HasFirst: true, HasLast: true}
	}
	historyDifferenceResultResult.Buckets = make([]HistoryDifferenceBucket, 0, len(buckets))
	for i, previousDifferenceValue := range buckets {
		dv, ok := yearlyDifferenceValue(last[i])
		if !ok {
			historyDifferenceResultResult.Buckets = append(historyDifferenceResultResult.Buckets, HistoryDifferenceBucket{Timestamp: previousDifferenceValue, Missing: true})
			continue
		}
		historyDifferenceResultResult.Buckets = append(historyDifferenceResultResult.Buckets, HistoryDifferenceBucket{
			Timestamp: previousDifferenceValue,
			Value:     formatDifferenceValue(dv),
			Count:     counts[i],
		})
	}
	return historyDifferenceResultResult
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
func buildHistoryWeeklyDifferenceData(queryRows []HistoryRow, start, end time.Time, unit string) HistoryDifferenceResult {
	currentDifferenceQuery := differenceQuery{historyQuery: historyQuery{Start: start, End: end, Granularity: historyGranularityWeek}}
	return buildHistoryDifferenceData(queryRows, differenceBuckets(start, end, currentDifferenceQuery.Granularity, nil), unit)
}

// buildHistoryMonthlyDifferenceData 内置/SQL 后端的月差分
func buildHistoryMonthlyDifferenceData(queryRows []HistoryRow, start, end time.Time, unit string) HistoryDifferenceResult {
	return buildHistoryDifferenceData(queryRows, differenceBuckets(start, end, historyGranularityMonth, nil), unit)
}

// buildClickHouseWeeklyDifferenceData ClickHouse 周差分（沿用同一分桶差分算法）
func buildClickHouseWeeklyDifferenceData(queryRows []HistoryRow, start, end time.Time) HistoryDifferenceResult {
	return buildHistoryWeeklyDifferenceData(queryRows, start, end, "")
}

// buildClickHouseMonthlyDifferenceData ClickHouse 月差分
func buildClickHouseMonthlyDifferenceData(queryRows []HistoryRow, start, end time.Time) HistoryDifferenceResult {
	return buildHistoryMonthlyDifferenceData(queryRows, start, end, "")
}

// buildHistoryDifferenceData 通用差分入口（按 granularity 自动铺桶）
func buildHistoryDifferenceDataAuto(queryRows []HistoryRow, start, end time.Time, currentHistoryGranularity historyGranularity) HistoryDifferenceResult {
	return buildHistoryDifferenceData(queryRows, differenceBuckets(start, end, currentHistoryGranularity, nil), "")
}

// buildDiyDifferenceData 自定义（DIY）差分：点集来自 custom_data，值经表达式换算后作差
func buildDiyDifferenceData(queryRows []HistoryRow, start, end time.Time, currentHistoryGranularity historyGranularity) HistoryDifferenceResult {
	return buildHistoryDifferenceDataAuto(queryRows, start, end, currentHistoryGranularity)
}

// buildClickHouseDifferenceData ClickHouse 通用差分入口
func buildClickHouseDifferenceData(queryRows []HistoryRow, start, end time.Time, currentHistoryGranularity historyGranularity) HistoryDifferenceResult {
	return buildHistoryDifferenceDataAuto(queryRows, start, end, currentHistoryGranularity)
}

// getDifferenceQueryRange 由类型串（day/week/month/year）推算查询范围与粒度
func getDifferenceQueryRange(dateType string, now time.Time) (time.Time, time.Time, historyGranularity) {
	now = now.In(historyLoc)
	switch strings.ToLower(strings.TrimSpace(dateType)) {
	case "week", "weekly":
		rangeValue, currentRangeValue, previousRangeValue := now.Date()
		start := time.Date(rangeValue, currentRangeValue, previousRangeValue, 0, 0, 0, 0, historyLoc)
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
func buildHourBatchWhereClause(currentHistoryQuery *historyQuery, args *[]interface{}) string {
	conds := make([]string, 0, 4)
	*args = append(*args, currentHistoryQuery.Start)
	conds = append(conds, "record_time >= ?")
	*args = append(*args, currentHistoryQuery.End)
	conds = append(conds, "record_time <= ?")
	if currentHistoryQuery.DeviceUuid != "" {
		*args = append(*args, currentHistoryQuery.DeviceUuid)
		conds = append(conds, "device_uuid = ?")
	}
	if currentHistoryQuery.DataUuid != "" {
		*args = append(*args, currentHistoryQuery.DataUuid)
		conds = append(conds, "data_uuid = ?")
	}
	return strings.Join(conds, " AND ")
}

// buildDiyDifferenceBatchWhereClause 自定义差分批查询的 WHERE 片段：
// 额外带上 custom_data 来源过滤（is_device + data_uuid）。
func buildDiyDifferenceBatchWhereClause(currentHistoryQuery *historyQuery, args *[]interface{}) string {
	where := buildHourBatchWhereClause(currentHistoryQuery, args)
	if currentHistoryQuery.ProjectUuid == "" {
		return where
	}
	*args = append(*args, currentHistoryQuery.ProjectUuid)
	return where + " AND project_uuid = ?"
}
