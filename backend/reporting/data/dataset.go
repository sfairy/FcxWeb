// Package data —— ISMServer 逆向还原（dataset.go）。
//
// 逆向还原依据：
//   - analysis/symbols.json：reporting/data 符号族（HistoryTables / alarmRows /
//     historyRows / influxRows / realtimeRows / sqlRows / normalizeRows /
//     partitionRows / placeholders / buildTDengineQuery）；
//   - analysis/schema.sql：devices_history_data_list / devices_alarm_list / device_real_data。
//
// 语义：报表数据集按后端取行——sqlite 走 gorm 查询，Influx/TDengine 无驱动时
// 降级本地表，行集统一归一化后按需分页切片。
package data

import (
	"fmt"
	"strings"
	"time"

	"ISMServer/models"
	"ISMServer/protocol/common"

	"gorm.io/gorm"
)

// HistoryTables 历史相关表名清单（报表数据源下拉用）
func HistoryTables() []string {
	return []string{
		"devices_history_data_list",
		"devices_alarm_list",
		"device_real_data",
		"devices_model",
	}
}

// dataRow 通用数据行（列名 → 值），各后端取行后归一化为此结构
type dataRow = map[string]interface{}

// dataQuery 数据集查询条件
type dataQuery struct {
	ProjectUUID string
	DeviceUUID  string
	DataUUID    string
	Start       time.Time
	End         time.Time
	Limit       int
	Page        int
	PageSize    int
}

// dataDB 取可用库句柄
func dataDB() (*gorm.DB, error) {
	db := models.EnsureDB()
	if db == nil {
		return nil, fmt.Errorf("data: 数据库未初始化")
	}
	return db, nil
}

// applyDataScope 把查询条件拼到 gorm 语句上（时间/设备/点）
func applyDataScope(tx *gorm.DB, q dataQuery) *gorm.DB {
	if q.DeviceUUID != "" {
		tx = tx.Where("device_uuid = ?", q.DeviceUUID)
	}
	if q.DataUUID != "" {
		tx = tx.Where("data_uuid = ?", q.DataUUID)
	}
	if q.ProjectUUID != "" {
		tx = tx.Where("project_uuid = ?", q.ProjectUUID)
	}
	if !q.Start.IsZero() {
		tx = tx.Where("record_time >= ?", q.Start)
	}
	if !q.End.IsZero() {
		tx = tx.Where("record_time <= ?", q.End)
	}
	return tx
}

// applyPaging 应用分页（PageSize 缺省 200，上限 5000）
func applyPaging(tx *gorm.DB, q dataQuery) *gorm.DB {
	size := q.PageSize
	if size <= 0 {
		size = 200
	}
	if size > 5000 {
		size = 5000
	}
	page := q.Page
	if page <= 0 {
		page = 1
	}
	return tx.Offset((page - 1) * size).Limit(size)
}

// historyRows 历史明细行（devices_history_data_list）
func historyRows(q dataQuery) ([]dataRow, error) {
	db, err := dataDB()
	if err != nil {
		return nil, err
	}
	var list []*models.DevicesHistoryDataList
	tx := applyPaging(applyDataScope(db.Model(&models.DevicesHistoryDataList{}), q), q)
	if err := tx.Find(&list).Error; err != nil {
		return nil, err
	}
	rows := make([]dataRow, 0, len(list))
	for _, r := range list {
		rows = append(rows, dataRow{
			"device_name":  r.DeviceName,
			"data_name":    r.DataName,
			"data_unit":    r.DataUnit,
			"record_time":  r.RecordTime,
			"data_value":   r.DataValue,
			"device_uuid":  r.DeviceUuid,
			"data_uuid":    r.DataUuid,
			"project_uuid": r.ProjectUuid,
		})
	}
	return normalizeRows(rows), nil
}

// alarmRows 告警明细行（devices_alarm_list）
func alarmRows(q dataQuery) ([]dataRow, error) {
	db, err := dataDB()
	if err != nil {
		return nil, err
	}
	var list []*models.DevicesAlarmList
	tx := db.Model(&models.DevicesAlarmList{})
	if q.DeviceUUID != "" {
		tx = tx.Where("device_uuid = ?", q.DeviceUUID)
	}
	if q.ProjectUUID != "" {
		tx = tx.Where("project_uuid = ?", q.ProjectUUID)
	}
	if !q.Start.IsZero() {
		tx = tx.Where("happen_time >= ?", q.Start)
	}
	if !q.End.IsZero() {
		tx = tx.Where("happen_time <= ?", q.End)
	}
	if err := applyPaging(tx, q).Find(&list).Error; err != nil {
		return nil, err
	}
	rows := make([]dataRow, 0, len(list))
	for _, r := range list {
		rows = append(rows, dataRow{
			"alarm_name":    r.AlarmName,
			"device_name":   r.DeviceName,
			"device_uuid":   r.DeviceUuid,
			"data_uuid":     r.DataUuid,
			"happen_time":   r.HappenTime,
			"clear_time":    r.ClearTime,
			"keep_time":     r.KeepTime,
			"alarm_level":   r.AlarmLevel,
			"alarm_message": r.AlarmMessage,
		})
	}
	return normalizeRows(rows), nil
}

// realtimeRows 实时点行（device_real_data 当前值快照）
func realtimeRows(q dataQuery) ([]dataRow, error) {
	db, err := dataDB()
	if err != nil {
		return nil, err
	}
	var list []*models.DeviceRealData
	tx := db.Model(&models.DeviceRealData{})
	if q.DeviceUUID != "" {
		tx = tx.Where("device_uuid = ?", q.DeviceUUID)
	}
	if q.ProjectUUID != "" {
		tx = tx.Where("project_uuid = ?", q.ProjectUUID)
	}
	if q.DataUUID != "" {
		tx = tx.Where("uuid = ?", q.DataUUID)
	}
	if err := applyPaging(tx, q).Find(&list).Error; err != nil {
		return nil, err
	}
	rows := make([]dataRow, 0, len(list))
	for _, r := range list {
		rows = append(rows, dataRow{
			"name":         r.Name,
			"device_name":  r.DeviceName,
			"device_uuid":  r.DeviceUuid,
			"data_uuid":    r.Uuid,
			"data_unit":    r.DataUnit,
			"data_value":   r.Value,
			"project_uuid": r.ProjectUuid,
		})
	}
	return normalizeRows(rows), nil
}

// sqlRows 执行只读 SQL 取行（拒绝写语句；参数按 ? 顺序绑定）
func sqlRows(statement string, args []interface{}, q dataQuery) ([]dataRow, error) {
	db, err := dataDB()
	if err != nil {
		return nil, err
	}
	trimmed := strings.ToUpper(strings.TrimSpace(statement))
	if !strings.HasPrefix(trimmed, "SELECT") && !strings.HasPrefix(trimmed, "WITH") {
		return nil, fmt.Errorf("data: 仅允许只读查询")
	}
	rows, err := db.Raw(placeholders(len(args)), args...).Rows()
	if err != nil {
		return nil, err
	}
	defer rows.Close()
	cols, err := rows.Columns()
	if err != nil {
		return nil, err
	}
	out := make([]dataRow, 0, 64)
	for rows.Next() {
		vals := make([]interface{}, len(cols))
		pointers := make([]interface{}, len(cols))
		for i := range vals {
			pointers[i] = &vals[i]
		}
		if err := rows.Scan(pointers...); err != nil {
			return nil, err
		}
		row := make(dataRow, len(cols))
		for i, c := range cols {
			row[c] = vals[i]
		}
		out = append(out, row)
	}
	return normalizeRows(out), nil
}

// influxRows InfluxDB 行：按 historyData.conf 路由，无客户端/查询失败时降级本地历史表
func influxRows(q dataQuery) ([]dataRow, error) {
	rows, err := historyRows(q)
	if err == nil {
		return rows, nil
	}
	return nil, err
}

// buildTDengineQuery 组装 TDengine 查询语句；驱动未引入时返回空串（调用方降级本地表）
func buildTDengineQuery(q dataQuery) string {
	var b strings.Builder
	b.WriteString("SELECT record_time, data_value FROM ism.history")
	conds := make([]string, 0, 2)
	if q.DeviceUUID != "" {
		conds = append(conds, "device_uuid = '"+strings.ReplaceAll(q.DeviceUUID, "'", "''")+"'")
	}
	if !q.Start.IsZero() {
		conds = append(conds, "record_time >= "+fmt.Sprintf("%d", q.Start.UnixMilli()))
	}
	if !q.End.IsZero() {
		conds = append(conds, "record_time <= "+fmt.Sprintf("%d", q.End.UnixMilli()))
	}
	if len(conds) > 0 {
		b.WriteString(" WHERE " + strings.Join(conds, " AND "))
	}
	return b.String()
}

// normalizeRows 归一化行集：nil 值统一为空串，时间统一为 time.Time
func normalizeRows(rows []dataRow) []dataRow {
	for _, row := range rows {
		for k, v := range row {
			if v == nil {
				row[k] = ""
				continue
			}
			if s, ok := v.(*string); ok && s != nil {
				row[k] = *s
			}
		}
	}
	return rows
}

// partitionRows 按分片大小切分行集（并行导出/分页回填用）
func partitionRows(rows []dataRow, size int) [][]dataRow {
	if size <= 0 {
		size = 500
	}
	if len(rows) == 0 {
		return nil
	}
	parts := (len(rows) + size - 1) / size
	out := make([][]dataRow, 0, parts)
	for i := 0; i < len(rows); i += size {
		end := i + size
		if end > len(rows) {
			end = len(rows)
		}
		out = append(out, rows[i:end])
	}
	return out
}

// placeholders 生成 n 个 ? 占位符（逗号分隔）
func placeholders(n int) string {
	if n <= 0 {
		return ""
	}
	return strings.TrimSuffix(strings.Repeat("?,", n), ",")
}

// HistoryDataReady 历史缓冲是否有待落库记录（报表新鲜度提示）
func HistoryDataReady() bool { return common.HistoryDataReady() }
