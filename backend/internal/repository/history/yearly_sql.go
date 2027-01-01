package history

import (
	"fmt"
	"strconv"
	"time"
)

// fetchSQLYearlyDifference SQL 后端年差分：按年表逐一扫描后作差
func fetchSQLYearlyDifference(start, end time.Time, granularity historyGranularity) (HistoryDifferenceResult, error) {
	var all []HistoryRow
	for _, differenceValue := range yearlyHistoryTables(start, end) {
		if isMissingYearlyHistoryTable(differenceValue) {
			continue
		}
		differenceRows, err := scanYearlyHistoryRows(differenceValue, start, end)
		if err != nil {
			continue
		}
		all = append(all, differenceRows...)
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
	var historyRows []historySeriesRow
	err = db.Table(table).
		Select("record_time, data_value, device_name, data_name, data_unit").
		Where("record_time >= ? AND record_time <= ?", start, end).
		Order("record_time ASC").
		Scan(&historyRows).Error
	if err != nil {
		return nil, err
	}
	out := make([]HistoryRow, 0, len(historyRows))
	for _, historyValue := range historyRows {
		out = append(out, HistoryRow{
			DeviceName: historyValue.DeviceName,
			DataName:   historyValue.DataName,
			Unit:       historyValue.DataUnit,
			Timestamp:  historyValue.RecordTime,
			Value:      historyValue.DataValue,
		})
	}
	return out, nil
}

// yearlyHistoryQueryEnd 年表查询的结束时间（end 所在年最后一天 23:59:59）
func yearlyHistoryQueryEnd(end time.Time) time.Time {
	endValue := end.In(historyLoc)
	return time.Date(endValue.Year(), endValue.Month(), endValue.Day(), 23, 59, 59, 0, historyLoc)
}

// yearlyHistoryTables 返回 [start, end] 覆盖的年表名（yyyy_history）
func yearlyHistoryTables(start, end time.Time) []string {
	if end.Before(start) {
		start, end = end, start
	}
	sy := start.In(historyLoc).Year()
	ey := end.In(historyLoc).Year()
	out := make([]string, 0, ey-sy+1)
	for tablesValue := sy; tablesValue <= ey; tablesValue++ {
		out = append(out, strconv.Itoa(tablesValue)+"_history")
	}
	return out
}

// ==================== 年表 ====================

// isHistoryIdentifier 校验标识符只含安全字符（表名等无法参数化时使用）
func isHistoryIdentifier(text string) bool {
	if text == "" || len(text) > 64 {
		return false
	}
	for i := 0; i < len(text); i++ {
		identifierItem := text[i]
		if !(identifierItem >= 'a' && identifierItem <= 'z' || identifierItem >= 'A' && identifierItem <= 'Z' || identifierItem >= '0' && identifierItem <= '9' || identifierItem == '_') {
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
	for _, tableValue := range candidates {
		if !isHistoryIdentifier(tableValue) {
			continue
		}
		var count int64
		if err := db.Raw("SELECT COUNT(*) FROM sqlite_master WHERE type = 'table' AND name = ?", tableValue).Scan(&count).Error; err != nil {
			continue
		}
		if count > 0 {
			out = append(out, tableValue)
		}
	}
	return out
}
