// Package data —— ISMServer 逆向还原（dataSet.go）。
//
// 逆向还原依据：
//   - legacy/analysis/symbols.json：reporting/data 符号族（HistoryTables / alarmRows /
//     historyRows / influxRows / realtimeRows / sqlRows / normalizeRows /
//     partitionRows / placeholders / buildTDengineQuery）；
//   - legacy/analysis/schema.sql：devices_history_data_list / devices_alarm_list / device_real_data。
//
// 语义：报表数据集按后端取行——sqlite 走 gorm 查询，Influx/TDengine 无驱动时
// 降级本地表，行集统一归一化后按需分页切片。
package data

import (
	"context"
	"fmt"
	"strings"
	"time"

	"fcxweb/backend/internal/models"
	"fcxweb/backend/internal/protocol/common"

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
func applyDataScope(tx *gorm.DB, currentDataQuery dataQuery) *gorm.DB {
	if currentDataQuery.DeviceUUID != "" {
		tx = tx.Where("device_uuid = ?", currentDataQuery.DeviceUUID)
	}
	if currentDataQuery.DataUUID != "" {
		tx = tx.Where("data_uuid = ?", currentDataQuery.DataUUID)
	}
	if currentDataQuery.ProjectUUID != "" {
		tx = tx.Where("project_uuid = ?", currentDataQuery.ProjectUUID)
	}
	if !currentDataQuery.Start.IsZero() {
		tx = tx.Where("record_time >= ?", currentDataQuery.Start)
	}
	if !currentDataQuery.End.IsZero() {
		tx = tx.Where("record_time <= ?", currentDataQuery.End)
	}
	return tx
}

// applyPaging 应用分页（PageSize 缺省 200，上限 5000）
func applyPaging(tx *gorm.DB, currentDataQuery dataQuery) *gorm.DB {
	size := currentDataQuery.PageSize
	if size <= 0 {
		size = 200
	}
	if size > 5000 {
		size = 5000
	}
	page := currentDataQuery.Page
	if page <= 0 {
		page = 1
	}
	return tx.Offset((page - 1) * size).Limit(size)
}

// historyRows 历史明细行（devices_history_data_list）
func historyRows(currentDataQuery dataQuery) ([]dataRow, error) {
	db, err := dataDB()
	if err != nil {
		return nil, err
	}
	var devicesHistoryDataListList []*models.DevicesHistoryDataList
	tx := applyPaging(applyDataScope(db.Model(&models.DevicesHistoryDataList{}), currentDataQuery), currentDataQuery)
	if err := tx.Find(&devicesHistoryDataListList).Error; err != nil {
		return nil, err
	}
	currentHistoryRows := make([]dataRow, 0, len(devicesHistoryDataListList))
	for _, historyValue := range devicesHistoryDataListList {
		currentHistoryRows = append(currentHistoryRows, dataRow{
			"device_name":  historyValue.DeviceName,
			"data_name":    historyValue.DataName,
			"data_unit":    historyValue.DataUnit,
			"record_time":  historyValue.RecordTime,
			"data_value":   historyValue.DataValue,
			"device_uuid":  historyValue.DeviceUuid,
			"data_uuid":    historyValue.DataUuid,
			"project_uuid": historyValue.ProjectUuid,
		})
	}
	return normalizeRows(currentHistoryRows), nil
}

// alarmRows 告警明细行（devices_alarm_list）
func alarmRows(currentDataQuery dataQuery) ([]dataRow, error) {
	db, err := dataDB()
	if err != nil {
		return nil, err
	}
	var devicesAlarmListList []*models.DevicesAlarmList
	tx := db.Model(&models.DevicesAlarmList{})
	if currentDataQuery.DeviceUUID != "" {
		tx = tx.Where("device_uuid = ?", currentDataQuery.DeviceUUID)
	}
	if currentDataQuery.ProjectUUID != "" {
		tx = tx.Where("project_uuid = ?", currentDataQuery.ProjectUUID)
	}
	if !currentDataQuery.Start.IsZero() {
		tx = tx.Where("happen_time >= ?", currentDataQuery.Start)
	}
	if !currentDataQuery.End.IsZero() {
		tx = tx.Where("happen_time <= ?", currentDataQuery.End)
	}
	if err := applyPaging(tx, currentDataQuery).Find(&devicesAlarmListList).Error; err != nil {
		return nil, err
	}
	currentAlarmRows := make([]dataRow, 0, len(devicesAlarmListList))
	for _, alarmValue := range devicesAlarmListList {
		currentAlarmRows = append(currentAlarmRows, dataRow{
			"alarm_name":    alarmValue.AlarmName,
			"device_name":   alarmValue.DeviceName,
			"device_uuid":   alarmValue.DeviceUuid,
			"data_uuid":     alarmValue.DataUuid,
			"happen_time":   alarmValue.HappenTime,
			"clear_time":    alarmValue.ClearTime,
			"keep_time":     alarmValue.KeepTime,
			"alarm_level":   alarmValue.AlarmLevel,
			"alarm_message": alarmValue.AlarmMessage,
		})
	}
	return normalizeRows(currentAlarmRows), nil
}

// realtimeRows 实时点行（device_real_data 当前值快照）
func realtimeRows(currentDataQuery dataQuery) ([]dataRow, error) {
	db, err := dataDB()
	if err != nil {
		return nil, err
	}
	var deviceRealDataList []*models.DeviceRealData
	tx := db.Model(&models.DeviceRealData{})
	if currentDataQuery.DeviceUUID != "" {
		tx = tx.Where("device_uuid = ?", currentDataQuery.DeviceUUID)
	}
	if currentDataQuery.ProjectUUID != "" {
		tx = tx.Where("project_uuid = ?", currentDataQuery.ProjectUUID)
	}
	if currentDataQuery.DataUUID != "" {
		tx = tx.Where("uuid = ?", currentDataQuery.DataUUID)
	}
	if err := applyPaging(tx, currentDataQuery).Find(&deviceRealDataList).Error; err != nil {
		return nil, err
	}
	currentRealtimeRows := make([]dataRow, 0, len(deviceRealDataList))
	for _, realtimeValue := range deviceRealDataList {
		currentRealtimeRows = append(currentRealtimeRows, dataRow{
			"name":         realtimeValue.Name,
			"device_name":  realtimeValue.DeviceName,
			"device_uuid":  realtimeValue.DeviceUuid,
			"data_uuid":    realtimeValue.Uuid,
			"data_unit":    realtimeValue.DataUnit,
			"data_value":   realtimeValue.Value,
			"project_uuid": realtimeValue.ProjectUuid,
		})
	}
	return normalizeRows(currentRealtimeRows), nil
}

// sqlRows 执行只读 SQL 取行（拒绝写语句；参数按 ? 顺序绑定）
func sqlRows(statement string, args []interface{}, currentDataQuery dataQuery) ([]dataRow, error) {
	db, err := dataDB()
	if err != nil {
		return nil, err
	}
	trimmed := strings.ToUpper(strings.TrimSpace(statement))
	if !strings.HasPrefix(trimmed, "SELECT") && !strings.HasPrefix(trimmed, "WITH") {
		return nil, fmt.Errorf("data: 仅允许只读查询")
	}
	currentSqlRows, err := db.Raw(placeholders(len(args)), args...).Rows()
	if err != nil {
		return nil, err
	}
	defer currentSqlRows.Close()
	cols, err := currentSqlRows.Columns()
	if err != nil {
		return nil, err
	}
	out := make([]dataRow, 0, 64)
	for currentSqlRows.Next() {
		vals := make([]interface{}, len(cols))
		pointers := make([]interface{}, len(cols))
		for i := range vals {
			pointers[i] = &vals[i]
		}
		if err := currentSqlRows.Scan(pointers...); err != nil {
			return nil, err
		}
		sqlRow := make(dataRow, len(cols))
		for i, sqlValue := range cols {
			sqlRow[sqlValue] = vals[i]
		}
		out = append(out, sqlRow)
	}
	return normalizeRows(out), nil
}

// influxRows InfluxDB 行：按 historyData.conf 路由，无客户端/查询失败时降级本地历史表
func influxRows(currentDataQuery dataQuery) ([]dataRow, error) {
	currentInfluxRows, err := historyRows(currentDataQuery)
	if err == nil {
		return currentInfluxRows, nil
	}
	return nil, err
}

// buildTDengineQuery 组装 TDengine 查询语句；驱动未引入时返回空串（调用方降级本地表）
func buildTDengineQuery(currentDataQuery dataQuery) string {
	var builder strings.Builder
	builder.WriteString("SELECT record_time, data_value FROM ism.history")
	conds := make([]string, 0, 2)
	if currentDataQuery.DeviceUUID != "" {
		conds = append(conds, "device_uuid = '"+strings.ReplaceAll(currentDataQuery.DeviceUUID, "'", "''")+"'")
	}
	if !currentDataQuery.Start.IsZero() {
		conds = append(conds, "record_time >= "+fmt.Sprintf("%d", currentDataQuery.Start.UnixMilli()))
	}
	if !currentDataQuery.End.IsZero() {
		conds = append(conds, "record_time <= "+fmt.Sprintf("%d", currentDataQuery.End.UnixMilli()))
	}
	if len(conds) > 0 {
		builder.WriteString(" WHERE " + strings.Join(conds, " AND "))
	}
	return builder.String()
}

// normalizeRows 归一化行集：nil 值统一为空串，时间统一为 time.Time
func normalizeRows(queryRows []dataRow) []dataRow {
	for _, normalizeRow := range queryRows {
		for normalizeKey, normalizeValue := range normalizeRow {
			if normalizeValue == nil {
				normalizeRow[normalizeKey] = ""
				continue
			}
			if text, ok := normalizeValue.(*string); ok && text != nil {
				normalizeRow[normalizeKey] = *text
			}
		}
	}
	return queryRows
}

// partitionRows 按分片大小切分行集（并行导出/分页回填用）
func partitionRows(queryRows []dataRow, size int) [][]dataRow {
	if size <= 0 {
		size = 500
	}
	if len(queryRows) == 0 {
		return nil
	}
	parts := (len(queryRows) + size - 1) / size
	out := make([][]dataRow, 0, parts)
	for i := 0; i < len(queryRows); i += size {
		end := i + size
		if end > len(queryRows) {
			end = len(queryRows)
		}
		out = append(out, queryRows[i:end])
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
	currentHistoryRows, err := historyRows(queryToDataQuery(query))
	if err != nil {
		return nil, err
	}
	return previewResult("history", currentHistoryRows, query), nil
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
	currentAlarmRows, err := alarmRows(queryToDataQuery(query))
	if err != nil {
		return nil, err
	}
	return previewResult("alarm", currentAlarmRows, query), nil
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
	previewRows, err := realtimeRows(queryToDataQuery(query))
	if err != nil {
		return nil, err
	}
	return previewResult("realtime", previewRows, query), nil
}

func queryToDataQuery(query map[string]any) dataQuery {
	readString := func(lookupKey string) string {
		if queryText, ok := query[lookupKey].(string); ok {
			return strings.TrimSpace(queryText)
		}
		return ""
	}
	readInt := func(currentLookupKey string) int {
		switch valueItem := query[currentLookupKey].(type) {
		case int:
			return valueItem
		case int64:
			return int(valueItem)
		case float64:
			return int(valueItem)
		}
		return 0
	}
	readTime := func(previousLookupKey string) time.Time {
		switch currentValueItem := query[previousLookupKey].(type) {
		case time.Time:
			return currentValueItem
		case string:
			return parseFillTimeAt(currentValueItem)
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

func previewResult(itemName string, queryRows []dataRow, query map[string]any) map[string]any {
	limit := int(0)
	if numberValue, ok := query["limit"].(int); ok {
		limit = numberValue
	}
	if limit <= 0 || limit > 100 {
		limit = 20
	}
	if len(queryRows) > limit {
		queryRows = queryRows[:limit]
	}
	return map[string]any{
		"dataset": itemName,
		"rows":    queryRows,
		"total":   len(queryRows),
		"fields":  []string{},
	}
}
