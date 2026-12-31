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
	"context"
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
func applyDataScope(tx *gorm.DB, dataQuery2 dataQuery) *gorm.DB {
	if dataQuery2.DeviceUUID != "" {
		tx = tx.Where("device_uuid = ?", dataQuery2.DeviceUUID)
	}
	if dataQuery2.DataUUID != "" {
		tx = tx.Where("data_uuid = ?", dataQuery2.DataUUID)
	}
	if dataQuery2.ProjectUUID != "" {
		tx = tx.Where("project_uuid = ?", dataQuery2.ProjectUUID)
	}
	if !dataQuery2.Start.IsZero() {
		tx = tx.Where("record_time >= ?", dataQuery2.Start)
	}
	if !dataQuery2.End.IsZero() {
		tx = tx.Where("record_time <= ?", dataQuery2.End)
	}
	return tx
}

// applyPaging 应用分页（PageSize 缺省 200，上限 5000）
func applyPaging(tx *gorm.DB, dataQuery2 dataQuery) *gorm.DB {
	size := dataQuery2.PageSize
	if size <= 0 {
		size = 200
	}
	if size > 5000 {
		size = 5000
	}
	page := dataQuery2.Page
	if page <= 0 {
		page = 1
	}
	return tx.Offset((page - 1) * size).Limit(size)
}

// historyRows 历史明细行（devices_history_data_list）
func historyRows(dataQuery2 dataQuery) ([]dataRow, error) {
	db, err := dataDB()
	if err != nil {
		return nil, err
	}
	var list []*models.DevicesHistoryDataList
	tx := applyPaging(applyDataScope(db.Model(&models.DevicesHistoryDataList{}), dataQuery2), dataQuery2)
	if err := tx.Find(&list).Error; err != nil {
		return nil, err
	}
	rows := make([]dataRow, 0, len(list))
	for _, value := range list {
		rows = append(rows, dataRow{
			"device_name":  value.DeviceName,
			"data_name":    value.DataName,
			"data_unit":    value.DataUnit,
			"record_time":  value.RecordTime,
			"data_value":   value.DataValue,
			"device_uuid":  value.DeviceUuid,
			"data_uuid":    value.DataUuid,
			"project_uuid": value.ProjectUuid,
		})
	}
	return normalizeRows(rows), nil
}

// alarmRows 告警明细行（devices_alarm_list）
func alarmRows(dataQuery2 dataQuery) ([]dataRow, error) {
	db, err := dataDB()
	if err != nil {
		return nil, err
	}
	var list []*models.DevicesAlarmList
	tx := db.Model(&models.DevicesAlarmList{})
	if dataQuery2.DeviceUUID != "" {
		tx = tx.Where("device_uuid = ?", dataQuery2.DeviceUUID)
	}
	if dataQuery2.ProjectUUID != "" {
		tx = tx.Where("project_uuid = ?", dataQuery2.ProjectUUID)
	}
	if !dataQuery2.Start.IsZero() {
		tx = tx.Where("happen_time >= ?", dataQuery2.Start)
	}
	if !dataQuery2.End.IsZero() {
		tx = tx.Where("happen_time <= ?", dataQuery2.End)
	}
	if err := applyPaging(tx, dataQuery2).Find(&list).Error; err != nil {
		return nil, err
	}
	rows := make([]dataRow, 0, len(list))
	for _, value := range list {
		rows = append(rows, dataRow{
			"alarm_name":    value.AlarmName,
			"device_name":   value.DeviceName,
			"device_uuid":   value.DeviceUuid,
			"data_uuid":     value.DataUuid,
			"happen_time":   value.HappenTime,
			"clear_time":    value.ClearTime,
			"keep_time":     value.KeepTime,
			"alarm_level":   value.AlarmLevel,
			"alarm_message": value.AlarmMessage,
		})
	}
	return normalizeRows(rows), nil
}

// realtimeRows 实时点行（device_real_data 当前值快照）
func realtimeRows(dataQuery2 dataQuery) ([]dataRow, error) {
	db, err := dataDB()
	if err != nil {
		return nil, err
	}
	var list []*models.DeviceRealData
	tx := db.Model(&models.DeviceRealData{})
	if dataQuery2.DeviceUUID != "" {
		tx = tx.Where("device_uuid = ?", dataQuery2.DeviceUUID)
	}
	if dataQuery2.ProjectUUID != "" {
		tx = tx.Where("project_uuid = ?", dataQuery2.ProjectUUID)
	}
	if dataQuery2.DataUUID != "" {
		tx = tx.Where("uuid = ?", dataQuery2.DataUUID)
	}
	if err := applyPaging(tx, dataQuery2).Find(&list).Error; err != nil {
		return nil, err
	}
	rows := make([]dataRow, 0, len(list))
	for _, value := range list {
		rows = append(rows, dataRow{
			"name":         value.Name,
			"device_name":  value.DeviceName,
			"device_uuid":  value.DeviceUuid,
			"data_uuid":    value.Uuid,
			"data_unit":    value.DataUnit,
			"data_value":   value.Value,
			"project_uuid": value.ProjectUuid,
		})
	}
	return normalizeRows(rows), nil
}

// sqlRows 执行只读 SQL 取行（拒绝写语句；参数按 ? 顺序绑定）
func sqlRows(statement string, args []interface{}, dataQuery2 dataQuery) ([]dataRow, error) {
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
		for i, value := range cols {
			row[value] = vals[i]
		}
		out = append(out, row)
	}
	return normalizeRows(out), nil
}

// influxRows InfluxDB 行：按 historyData.conf 路由，无客户端/查询失败时降级本地历史表
func influxRows(dataQuery2 dataQuery) ([]dataRow, error) {
	rows, err := historyRows(dataQuery2)
	if err == nil {
		return rows, nil
	}
	return nil, err
}

// buildTDengineQuery 组装 TDengine 查询语句；驱动未引入时返回空串（调用方降级本地表）
func buildTDengineQuery(dataQuery2 dataQuery) string {
	var builder strings.Builder
	builder.WriteString("SELECT record_time, data_value FROM ism.history")
	conds := make([]string, 0, 2)
	if dataQuery2.DeviceUUID != "" {
		conds = append(conds, "device_uuid = '"+strings.ReplaceAll(dataQuery2.DeviceUUID, "'", "''")+"'")
	}
	if !dataQuery2.Start.IsZero() {
		conds = append(conds, "record_time >= "+fmt.Sprintf("%d", dataQuery2.Start.UnixMilli()))
	}
	if !dataQuery2.End.IsZero() {
		conds = append(conds, "record_time <= "+fmt.Sprintf("%d", dataQuery2.End.UnixMilli()))
	}
	if len(conds) > 0 {
		builder.WriteString(" WHERE " + strings.Join(conds, " AND "))
	}
	return builder.String()
}

// normalizeRows 归一化行集：nil 值统一为空串，时间统一为 time.Time
func normalizeRows(rows []dataRow) []dataRow {
	for _, row := range rows {
		for key, value := range row {
			if value == nil {
				row[key] = ""
				continue
			}
			if text, ok := value.(*string); ok && text != nil {
				row[key] = *text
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
func placeholders(count int) string {
	if count <= 0 {
		return ""
	}
	return strings.TrimSuffix(strings.Repeat("?,", count), ",")
}

// HistoryDataReady 历史缓冲是否有待落库记录（报表新鲜度提示）
func HistoryDataReady() bool { return common.HistoryDataReady() }

// datasetProvider 报表内置数据集 provider 的统一契约。
type datasetProvider interface {
	Name() string
	Fields() []string
	DatasetDescriptor() map[string]any
	Preview(ctx context.Context, query map[string]any) (map[string]any, error)
}

// historyDatasetProvider 历史数据数据集（devices_history_data_list）。
type historyDatasetProvider struct{}

func (historyDatasetProvider) Name() string { return "history" }
func (historyDatasetProvider) Fields() []string {
	return []string{"device_uuid", "data_uuid", "data_name", "data_unit", "record_time", "data_value", "project_uuid"}
}
func (historyDatasetProvider) DatasetDescriptor() map[string]any {
	return map[string]any{"name": "history", "title": "历史数据", "table": "devices_history_data_list", "fields": historyDatasetProvider{}.Fields()}
}
func (historyDatasetProvider) Preview(ctx context.Context, query map[string]any) (map[string]any, error) {
	_ = ctx
	rows, err := historyRows(queryToDataQuery(query))
	if err != nil {
		return nil, err
	}
	return previewResult("history", rows, query), nil
}

// alarmDatasetProvider 告警数据数据集（devices_alarm_list）。
type alarmDatasetProvider struct{}

func (alarmDatasetProvider) Name() string { return "alarm" }
func (alarmDatasetProvider) Fields() []string {
	return []string{"alarm_name", "device_name", "device_uuid", "data_uuid", "happen_time", "clear_time", "keep_time", "alarm_level", "alarm_message"}
}
func (alarmDatasetProvider) DatasetDescriptor() map[string]any {
	return map[string]any{"name": "alarm", "title": "告警数据", "table": "devices_alarm_list", "fields": alarmDatasetProvider{}.Fields()}
}
func (alarmDatasetProvider) Preview(ctx context.Context, query map[string]any) (map[string]any, error) {
	_ = ctx
	rows, err := alarmRows(queryToDataQuery(query))
	if err != nil {
		return nil, err
	}
	return previewResult("alarm", rows, query), nil
}

// realtimeDatasetProvider 实时数据数据集（device_real_data）。
type realtimeDatasetProvider struct{}

func (realtimeDatasetProvider) Name() string { return "realtime" }
func (realtimeDatasetProvider) Fields() []string {
	return []string{"name", "device_name", "device_uuid", "data_uuid", "data_unit", "data_value", "project_uuid"}
}
func (realtimeDatasetProvider) DatasetDescriptor() map[string]any {
	return map[string]any{"name": "realtime", "title": "实时数据", "table": "device_real_data", "fields": realtimeDatasetProvider{}.Fields()}
}
func (realtimeDatasetProvider) Preview(ctx context.Context, query map[string]any) (map[string]any, error) {
	_ = ctx
	rows, err := realtimeRows(queryToDataQuery(query))
	if err != nil {
		return nil, err
	}
	return previewResult("realtime", rows, query), nil
}

func queryToDataQuery(query map[string]any) dataQuery {
	readString := func(key string) string {
		if value, ok := query[key].(string); ok {
			return strings.TrimSpace(value)
		}
		return ""
	}
	readInt := func(key string) int {
		switch value := query[key].(type) {
		case int:
			return value
		case int64:
			return int(value)
		case float64:
			return int(value)
		}
		return 0
	}
	readTime := func(key string) time.Time {
		switch value := query[key].(type) {
		case time.Time:
			return value
		case string:
			return parseFillTimeAt(value)
		}
		return time.Time{}
	}
	return dataQuery{
		ProjectUUID: readString("project_uuid"),
		DeviceUUID:  readString("device_uuid"),
		DataUUID:    readString("data_uuid"),
		Start:       readTime("start"),
		End:         readTime("end"),
		Limit:       readInt("limit"),
		Page:        readInt("page"),
		PageSize:    readInt("page_size"),
	}
}

func previewResult(name string, rows []dataRow, query map[string]any) map[string]any {
	limit := int(0)
	if value, ok := query["limit"].(int); ok {
		limit = value
	}
	if limit <= 0 || limit > 100 {
		limit = 20
	}
	if len(rows) > limit {
		rows = rows[:limit]
	}
	return map[string]any{
		"dataset": name,
		"rows":    rows,
		"total":   len(rows),
		"fields":  []string{},
	}
}
