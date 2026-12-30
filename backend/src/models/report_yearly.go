package models

import "time"

// GetHistoryYearDifferenceSeries 年差分序列（按年分组，年内按月细分）
func GetHistoryYearDifferenceSeries(historyQuery2 *historyQuery) (map[int]HistoryDifferenceResult, error) {
	historyQuery2 = historyQuery2.normalize()
	rows, err := historyRowsOf(newHistoryStore(historyQuery2.DataSource), historyQuery2)
	if err != nil {
		return nil, err
	}
	years := make([]int, 0, 1)
	sy, ey := historyQuery2.Start.In(historyLoc).Year(), historyQuery2.End.In(historyLoc).Year()
	for value := sy; value <= ey; value++ {
		years = append(years, value)
	}
	return buildYearlyDifferenceSeries(rows, years, ""), nil
}

// buildYearlyDifferenceSeries 年差分序列：每年一条，年内按月细分后取年首末作差
func buildYearlyDifferenceSeries(rows []HistoryRow, years []int, unit string) map[int]HistoryDifferenceResult {
	out := make(map[int]HistoryDifferenceResult, len(years))
	for _, value := range years {
		out[value] = HistoryDifferenceResult{Unit: unit}
	}
	byYear := make(map[int][]HistoryRow)
	for i := range rows {
		if _, ok := parseHistoryValue(rows[i].Value); !ok {
			continue
		}
		value2 := rows[i].Timestamp.In(historyLoc).Year()
		if _, ok := out[value2]; !ok {
			continue
		}
		byYear[value2] = append(byYear[value2], rows[i])
	}
	for _, value3 := range years {
		months := make([]time.Time, 0, 12)
		for _, value4 := range yearlyDifferenceMonths() {
			months = append(months, time.Date(value3, time.Month(value4+1), 1, 0, 0, 0, 0, historyLoc))
		}
		out[value3] = buildHistoryDifferenceData(byYear[value3], months, unit)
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
func (yearlyDifferenceEndpoints2 *yearlyDifferenceEndpoints) add(row HistoryRow) {
	value, ok := parseHistoryValue(row.Value)
	if !ok {
		return
	}
	ts := row.Timestamp.In(historyLoc)
	if !yearlyDifferenceEndpoints2.hasFirst {
		yearlyDifferenceEndpoints2.first = HourDataPair{Timestamp: ts, First: value, Last: value, HasFirst: true, HasLast: true}
		yearlyDifferenceEndpoints2.hasFirst = true
	}
	yearlyDifferenceEndpoints2.last = HourDataPair{Timestamp: ts, First: yearlyDifferenceEndpoints2.first.First, Last: value, HasFirst: true, HasLast: true}
	yearlyDifferenceEndpoints2.hasLast = true
}

// value 返回首末值差。
func (yearlyDifferenceEndpoints2 *yearlyDifferenceEndpoints) value() (float64, bool) {
	if !yearlyDifferenceEndpoints2.hasFirst || !yearlyDifferenceEndpoints2.hasLast {
		return 0, false
	}
	return yearlyDifferenceValue(HourDataPair{First: yearlyDifferenceEndpoints2.first.First, Last: yearlyDifferenceEndpoints2.last.Last, HasFirst: true, HasLast: true})
}
