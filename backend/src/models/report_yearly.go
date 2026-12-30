package models

import "time"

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
func (e *yearlyDifferenceEndpoints) add(row HistoryRow) {
	v, ok := parseHistoryValue(row.Value)
	if !ok {
		return
	}
	ts := row.Timestamp.In(historyLoc)
	if !e.hasFirst {
		e.first = HourDataPair{Timestamp: ts, First: v, Last: v, HasFirst: true, HasLast: true}
		e.hasFirst = true
	}
	e.last = HourDataPair{Timestamp: ts, First: e.first.First, Last: v, HasFirst: true, HasLast: true}
	e.hasLast = true
}

// value 返回首末值差。
func (e *yearlyDifferenceEndpoints) value() (float64, bool) {
	if !e.hasFirst || !e.hasLast {
		return 0, false
	}
	return yearlyDifferenceValue(HourDataPair{First: e.first.First, Last: e.last.Last, HasFirst: true, HasLast: true})
}
