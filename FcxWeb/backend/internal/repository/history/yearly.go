package history

import "time"

// GetHistoryYearDifferenceSeries 年差分序列（按年分组，年内按月细分）
func GetHistoryYearDifferenceSeries(currentHistoryQuery *historyQuery) (map[int]HistoryDifferenceResult, error) {
	currentHistoryQuery = currentHistoryQuery.normalize()
	historyRows, err := historyRowsOf(historyStoreOrDefault(currentHistoryQuery.DataSource), currentHistoryQuery)
	if err != nil {
		return nil, err
	}
	years := make([]int, 0, 1)
	sy, ey := currentHistoryQuery.Start.In(historyLoc).Year(), currentHistoryQuery.End.In(historyLoc).Year()
	for seriesValue := sy; seriesValue <= ey; seriesValue++ {
		years = append(years, seriesValue)
	}
	return buildYearlyDifferenceSeries(historyRows, years, ""), nil
}

// buildYearlyDifferenceSeries 年差分序列：每年一条，年内按月细分后取年首末作差
func buildYearlyDifferenceSeries(queryRows []HistoryRow, years []int, unit string) map[int]HistoryDifferenceResult {
	out := make(map[int]HistoryDifferenceResult, len(years))
	for _, seriesValue := range years {
		out[seriesValue] = HistoryDifferenceResult{Unit: unit}
	}
	byYear := make(map[int][]HistoryRow)
	for i := range queryRows {
		if _, ok := parseHistoryValue(queryRows[i].Value); !ok {
			continue
		}
		currentSeriesValue := queryRows[i].Timestamp.In(historyLoc).Year()
		if _, ok := out[currentSeriesValue]; !ok {
			continue
		}
		byYear[currentSeriesValue] = append(byYear[currentSeriesValue], queryRows[i])
	}
	for _, previousSeriesValue := range years {
		months := make([]time.Time, 0, 12)
		for _, nextSeriesValue := range yearlyDifferenceMonths() {
			months = append(months, time.Date(previousSeriesValue, time.Month(nextSeriesValue+1), 1, 0, 0, 0, 0, historyLoc))
		}
		out[previousSeriesValue] = buildHistoryDifferenceData(byYear[previousSeriesValue], months, unit)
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

// yearlyDifferenceEndpoints 年差分首末值收集器。
type yearlyDifferenceEndpoints struct {
	first    HourDataPair
	last     HourDataPair
	hasFirst bool
	hasLast  bool
}

// add 追加一个原始采样：保留首值并持续更新末值。
func (currentYearlyDifferenceEndpoints *yearlyDifferenceEndpoints) add(databaseRow HistoryRow) {
	endpointsValue, ok := parseHistoryValue(databaseRow.Value)
	if !ok {
		return
	}
	ts := databaseRow.Timestamp.In(historyLoc)
	if !currentYearlyDifferenceEndpoints.hasFirst {
		currentYearlyDifferenceEndpoints.first = HourDataPair{Timestamp: ts, First: endpointsValue, Last: endpointsValue, HasFirst: true, HasLast: true}
		currentYearlyDifferenceEndpoints.hasFirst = true
	}
	currentYearlyDifferenceEndpoints.last = HourDataPair{Timestamp: ts, First: currentYearlyDifferenceEndpoints.first.First, Last: endpointsValue, HasFirst: true, HasLast: true}
	currentYearlyDifferenceEndpoints.hasLast = true
}

// value 返回首末值差。
func (currentYearlyDifferenceEndpoints *yearlyDifferenceEndpoints) value() (float64, bool) {
	if !currentYearlyDifferenceEndpoints.hasFirst || !currentYearlyDifferenceEndpoints.hasLast {
		return 0, false
	}
	return yearlyDifferenceValue(HourDataPair{First: currentYearlyDifferenceEndpoints.first.First, Last: currentYearlyDifferenceEndpoints.last.Last, HasFirst: true, HasLast: true})
}
