package models

import (
	"fmt"
	"strconv"
	"time"
)

// fetchSQLYearlyDifference SQL 后端年差分：按年表逐一扫描后作差
func fetchSQLYearlyDifference(start, end time.Time, granularity historyGranularity) (HistoryDifferenceResult, error) {
	var all []HistoryRow
	for _, value := range yearlyHistoryTables(start, end) {
		if isMissingYearlyHistoryTable(value) {
			continue
		}
		rows, err := scanYearlyHistoryRows(value, start, end)
		if err != nil {
			continue
		}
		all = append(all, rows...)
	}
	return buildHistoryDifferenceDataAuto(all, start, end, granularity), nil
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

// yearlyHistoryQueryEnd 年表查询的结束时间（end 所在年最后一天 23:59:59）
func yearlyHistoryQueryEnd(end time.Time) time.Time {
	value := end.In(historyLoc)
	return time.Date(value.Year(), value.Month(), value.Day(), 23, 59, 59, 0, historyLoc)
}

// yearlyHistoryTables 返回 [start, end] 覆盖的年表名（yyyy_history）
func yearlyHistoryTables(start, end time.Time) []string {
	if end.Before(start) {
		start, end = end, start
	}
	sy := start.In(historyLoc).Year()
	ey := end.In(historyLoc).Year()
	out := make([]string, 0, ey-sy+1)
	for value := sy; value <= ey; value++ {
		out = append(out, strconv.Itoa(value)+"_history")
	}
	return out
}
