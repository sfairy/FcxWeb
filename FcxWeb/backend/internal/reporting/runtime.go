package reporting

import (
	"database/sql"
	"encoding/csv"
	"encoding/json"
	"errors"
	"fmt"
	"os"
	"path/filepath"
	"regexp"
	"sort"
	"strconv"
	"strings"
	"sync"
	"time"

	"github.com/tealeg/xlsx"
	"gorm.io/gorm"

	"fcxweb/backend/internal/models"
	historyrepo "fcxweb/backend/internal/repository/history"
	opsrepo "fcxweb/backend/internal/repository/ops"
	"fcxweb/backend/internal/safepath"
)

// AllowedFormats 报表输出格式白名单。
var AllowedFormats = map[string]bool{"csv": true, "xlsx": true, "json": true}

const (
	maxReportRows      = 5000
	maxReportSQLLength = 20000
)

// ReportRoot 全局报表根目录（测试可通过环境变量 FCXWEB_REPORT_ROOT 覆盖）。
func reportRoot() string {
	if value := strings.TrimSpace(os.Getenv("FCXWEB_REPORT_ROOT")); value != "" {
		return value
	}
	return "reportTemplete"
}

func safeSegment(segment string) string {
	segment = strings.TrimSpace(segment)
	if segment == "" {
		return "default"
	}
	var builder strings.Builder
	for _, r := range segment {
		switch {
		case r >= 'a' && r <= 'z', r >= 'A' && r <= 'Z', r >= '0' && r <= '9', r == '-', r == '_':
			builder.WriteRune(r)
		default:
			builder.WriteByte('_')
		}
	}
	out := builder.String()
	if out == "" || out == "." || out == ".." {
		return "default"
	}
	return out
}

// ProjectRoot 返回项目受控根目录。
func ProjectRoot(projectUUID string) string {
	return filepath.Join(reportRoot(), "projects", safeSegment(projectUUID))
}

// ArchiveRoot 返回项目归档目录。
func ArchiveRoot(projectUUID string) string {
	return filepath.Join(ProjectRoot(projectUUID), "archives")
}

func outputPath(projectUUID, runUUID, format string) (string, error) {
	format = strings.ToLower(strings.TrimSpace(format))
	if format == "" {
		format = "csv"
	}
	if !AllowedFormats[format] {
		return "", fmt.Errorf("不支持的输出格式: %q", format)
	}
	rel := filepath.ToSlash(filepath.Join("outputs", runUUID+"."+format))
	resolved, err := safepath.Resolve(ProjectRoot(projectUUID), rel)
	if err != nil {
		return "", fmt.Errorf("非法输出路径 root=%s rel=%s: %w", ProjectRoot(projectUUID), rel, err)
	}
	return resolved, nil
}

func archivePath(projectUUID, runUUID, format string) (string, error) {
	format = strings.ToLower(strings.TrimSpace(format))
	if format == "" {
		format = "csv"
	}
	if !AllowedFormats[format] {
		return "", fmt.Errorf("不支持的输出格式: %q", format)
	}
	rel := filepath.ToSlash(filepath.Join("archives", runUUID+"."+format))
	return safepath.Resolve(ProjectRoot(projectUUID), rel)
}

// ResolveArchiveFile 解析项目归档目录下的安全文件路径。
func ResolveArchiveFile(projectUUID, name string) (string, error) {
	name = strings.TrimSpace(name)
	if name == "" || strings.ContainsAny(name, `/\`) || strings.Contains(name, "..") {
		return "", safepath.ErrUnsafePath
	}
	return safepath.ResolveExisting(ArchiveRoot(projectUUID), name)
}

// ResolveRunOutput 解析某次运行产物文件的受控路径（限定项目输出根目录）。
func ResolveRunOutput(run *models.CustomReportRun) (string, error) {
	if run == nil {
		return "", errors.New("运行记录为空")
	}
	format := strings.ToLower(strings.TrimSpace(run.OutputFormat))
	if format == "" {
		format = "csv"
	}
	if !AllowedFormats[format] {
		return "", fmt.Errorf("不支持的输出格式: %q", format)
	}
	rel := filepath.ToSlash(filepath.Join("outputs", run.Uuid+"."+format))
	return safepath.ResolveExisting(ProjectRoot(run.ProjectUuid), rel)
}

// eventLocks 事件/运行防重入锁。
var eventLocks sync.Map

func acquireRunLock(key string) bool {
	_, loaded := eventLocks.LoadOrStore(key, struct{}{})
	return !loaded
}

func releaseRunLock(key string) {
	eventLocks.Delete(key)
}

// ValidateEvent 校验事件配置：名称、模板、Cron/间隔与时区、输出格式白名单。
func ValidateEvent(ev *models.CustomReportEvent) error {
	if ev == nil {
		return errors.New("事件为空")
	}
	if strings.TrimSpace(ev.Name) == "" {
		return errors.New("事件名称不能为空")
	}
	if strings.TrimSpace(ev.TemplateUuid) == "" {
		return errors.New("模板 uuid 不能为空")
	}
	expr := strings.TrimSpace(ev.CronExpression)
	if expr == "" {
		if ev.IntervalSeconds <= 0 {
			return errors.New("cron 表达式与间隔不能同时为空")
		}
	} else {
		if _, err := ParseCron(expr, ev.TimeZone); err != nil {
			return err
		}
	}
	if strings.TrimSpace(ev.TimeZone) != "" && !strings.EqualFold(strings.TrimSpace(ev.TimeZone), "local") {
		if _, err := time.LoadLocation(strings.TrimSpace(ev.TimeZone)); err != nil {
			return fmt.Errorf("非法时区 %q", ev.TimeZone)
		}
	}
	if strings.TrimSpace(ev.OutputFormats) != "" {
		for _, raw := range strings.Split(ev.OutputFormats, ",") {
			format := strings.ToLower(strings.TrimSpace(raw))
			if format == "" {
				continue
			}
			if !AllowedFormats[format] {
				return fmt.Errorf("不支持的输出格式: %q", format)
			}
		}
	}
	return nil
}

func eventCron(ev *models.CustomReportEvent) (*Cron, error) {
	expr := strings.TrimSpace(ev.CronExpression)
	if expr == "" {
		seconds := ev.IntervalSeconds
		if seconds <= 0 {
			seconds = 60
		}
		expr = fmt.Sprintf("@every %ds", seconds)
	}
	return ParseCron(expr, ev.TimeZone)
}

func eventOutputFormat(ev *models.CustomReportEvent) (string, error) {
	if ev == nil || strings.TrimSpace(ev.OutputFormats) == "" {
		return "csv", nil
	}
	for _, raw := range strings.Split(ev.OutputFormats, ",") {
		format := strings.ToLower(strings.TrimSpace(raw))
		if format == "" {
			continue
		}
		if !AllowedFormats[format] {
			return "", fmt.Errorf("不支持的输出格式: %q", format)
		}
		return format, nil
	}
	return "csv", nil
}

func normalizeOutputFormat(format string) (string, error) {
	format = strings.ToLower(strings.TrimSpace(format))
	if format == "" {
		format = "csv"
	}
	if !AllowedFormats[format] {
		return "", fmt.Errorf("不支持的输出格式: %q", format)
	}
	return format, nil
}

// ExecuteReport 执行模板（含版本、参数、触发来源、执行者），落库真实运行与填充记录并生成产物文件。
func ExecuteReport(templateUUID, version, format, paramsJSON, trigger, actor, eventUUID string) (*models.CustomReportRun, []map[string]interface{}, error) {
	db := models.EnsureDB()
	if db == nil {
		return nil, nil, errors.New("数据库未初始化")
	}
	templateUUID = strings.TrimSpace(templateUUID)
	if templateUUID == "" {
		return nil, nil, errors.New("缺少 template_uuid")
	}
	var tpl models.CustomReportTemplate
	if err := db.Where("uuid = ?", templateUUID).First(&tpl).Error; err != nil {
		return nil, nil, fmt.Errorf("模板不存在: %s", templateUUID)
	}
	normalizedFormat, err := normalizeOutputFormat(format)
	if err != nil {
		return nil, nil, err
	}
	params := parseParams(paramsJSON)
	run := &models.CustomReportRun{
		Uuid:         opsrepo.RandString(20),
		ProjectUuid:  tpl.ProjectUuid,
		TemplateUuid: tpl.Uuid,
		EventUuid:    eventUUID,
		OwnerUuid:    actor,
		Status:       "running",
		StartedAt:    time.Now(),
		OutputFormat: normalizedFormat,
		Parameters:   paramsJSON,
	}
	if version != "" && version != "0" {
		if parsed, err := strconv.Atoi(version); err == nil {
			run.PublishedVersion = parsed
		}
	}
	if run.PublishedVersion == 0 {
		run.PublishedVersion = tpl.PublishedVersion
	}
	if err := db.Create(run).Error; err != nil {
		return nil, nil, err
	}
	rows, execErr := executeRun(db, run, &tpl, params, trigger)
	return run, rows, execErr
}

func executeRun(db *gorm.DB, run *models.CustomReportRun, tpl *models.CustomReportTemplate, params map[string]interface{}, trigger string) ([]map[string]interface{}, error) {
	start := time.Now()
	finishFailed := func(err error) {
		run.Status = "failed"
		run.Error = err.Error()
		run.FinishedAt = time.Now()
		run.DurationMs = int(time.Since(start).Milliseconds())
		_ = db.Save(run).Error
	}
	format, err := normalizeOutputFormat(run.OutputFormat)
	if err != nil {
		finishFailed(err)
		return nil, err
	}
	run.OutputFormat = format
	schemaText := tpl.Schema
	version := run.PublishedVersion
	if version > 0 {
		var ver models.CustomReportTemplateVersion
		if err := db.Where("template_uuid = ? AND version = ?", tpl.Uuid, version).First(&ver).Error; err == nil && strings.TrimSpace(ver.Schema) != "" {
			schemaText = ver.Schema
			run.PublishedVersion = ver.Version
		}
	}
	rows, schemaErr := collectRows(db, run.ProjectUuid, schemaText, params)
	if schemaErr != nil {
		finishFailed(schemaErr)
		return nil, schemaErr
	}
	outPath, err := outputPath(run.ProjectUuid, run.Uuid, format)
	if err != nil {
		finishFailed(err)
		return nil, err
	}
	if err := os.MkdirAll(filepath.Dir(outPath), 0o755); err != nil {
		finishFailed(err)
		return nil, err
	}
	written, err := writeOutput(outPath, format, rows)
	if err != nil {
		finishFailed(err)
		return nil, err
	}
	// 写入填充记录，失败则整体标记失败，不写绿色假成功。
	if err := persistFillRows(db, run, rows); err != nil {
		finishFailed(err)
		return nil, err
	}
	run.Status = "success"
	run.Error = ""
	run.OutputPath = outPath
	run.Rows = written
	run.FinishedAt = time.Now()
	run.DurationMs = int(time.Since(start).Milliseconds())
	if err := db.Save(run).Error; err != nil {
		return nil, err
	}
	// 归档仅在项目开启归档时执行。
	if err := archiveIfEnabled(db, run); err != nil {
		// 归档失败记录日志但不影响已生成的主输出与成功运行。
		run.OutputArchived = false
	}
	_ = trigger
	return rows, nil
}

func archiveIfEnabled(db *gorm.DB, run *models.CustomReportRun) error {
	var retention models.CustomReportRetention
	if err := db.Where("project_uuid = ?", run.ProjectUuid).First(&retention).Error; err != nil {
		return nil
	}
	if !retention.ArchiveEnabled {
		return nil
	}
	source, err := ResolveRunOutput(run)
	if err != nil {
		return err
	}
	target, err := archivePath(run.ProjectUuid, run.Uuid, run.OutputFormat)
	if err != nil {
		return err
	}
	if err := os.MkdirAll(filepath.Dir(target), 0o755); err != nil {
		return err
	}
	payload, err := os.ReadFile(source)
	if err != nil {
		return err
	}
	if err := os.WriteFile(target, payload, 0o644); err != nil {
		return err
	}
	run.OutputArchived = true
	return db.Model(&models.CustomReportRun{}).Where("uuid = ?", run.Uuid).Update("output_archived", true).Error
}

// RunEvent 按事件当前配置执行一次（调度与 HTTP 共用），校验启用状态与防并发重入。
func RunEvent(eventUUID, trigger string) (*models.CustomReportRun, error) {
	db := models.EnsureDB()
	if db == nil {
		return nil, errors.New("数据库未初始化")
	}
	eventUUID = strings.TrimSpace(eventUUID)
	if eventUUID == "" {
		return nil, errors.New("缺少事件 uuid")
	}
	var ev models.CustomReportEvent
	if err := db.Where("uuid = ?", eventUUID).First(&ev).Error; err != nil {
		return nil, fmt.Errorf("报表事件不存在: %s", eventUUID)
	}
	if !ev.Enabled {
		return nil, errors.New("报表事件已禁用")
	}
	lockKey := "event:" + eventUUID
	if !acquireRunLock(lockKey) {
		return nil, errors.New("报表事件正在执行中")
	}
	defer releaseRunLock(lockKey)
	if err := ValidateEvent(&ev); err != nil {
		return nil, err
	}
	var tpl models.CustomReportTemplate
	if err := db.Where("uuid = ?", ev.TemplateUuid).First(&tpl).Error; err != nil {
		return nil, fmt.Errorf("报表模板不存在: %s", ev.TemplateUuid)
	}
	if ev.ProjectUuid != "" && tpl.ProjectUuid != "" && ev.ProjectUuid != tpl.ProjectUuid {
		return nil, errors.New("事件与模板不属于同一项目")
	}
	format, err := eventOutputFormat(&ev)
	if err != nil {
		return nil, err
	}
	paramsJSON := ev.Config
	if strings.TrimSpace(paramsJSON) == "" {
		paramsJSON = "{}"
	}
	version := ""
	if ev.PublishedVersion > 0 {
		version = strconv.Itoa(ev.PublishedVersion)
	}
	run, _, err := ExecuteReport(ev.TemplateUuid, version, format, paramsJSON, trigger, ev.OwnerUuid, ev.Uuid)
	now := time.Now()
	_ = db.Model(&models.CustomReportEvent{}).Where("uuid = ?", ev.Uuid).Update("last_run_at", now).Error
	if err != nil {
		return run, err
	}
	return run, nil
}

// RetryRun 基于历史运行重新执行（新运行记录、真实产物）。
func RetryRun(runUUID, actor string) (*models.CustomReportRun, error) {
	db := models.EnsureDB()
	if db == nil {
		return nil, errors.New("数据库未初始化")
	}
	var old models.CustomReportRun
	if err := db.Where("uuid = ?", runUUID).First(&old).Error; err != nil {
		return nil, fmt.Errorf("运行记录不存在: %s", runUUID)
	}
	lockKey := "retry:" + runUUID
	if !acquireRunLock(lockKey) {
		return nil, errors.New("该运行记录正在重试中")
	}
	defer releaseRunLock(lockKey)
	version := ""
	if old.PublishedVersion > 0 {
		version = strconv.Itoa(old.PublishedVersion)
	}
	run, _, err := ExecuteReport(old.TemplateUuid, version, old.OutputFormat, old.Parameters, "retry", actor, old.EventUuid)
	return run, err
}

// GetRun 取运行记录并按项目校验访问权（传空 project 表示管理员跨项目查看）。
func GetRun(runUUID, projectUUID string) (*models.CustomReportRun, error) {
	db := models.EnsureDB()
	if db == nil {
		return nil, errors.New("数据库未初始化")
	}
	var run models.CustomReportRun
	if err := db.Where("uuid = ?", runUUID).First(&run).Error; err != nil {
		return nil, fmt.Errorf("运行记录不存在: %s", runUUID)
	}
	if strings.TrimSpace(projectUUID) != "" && run.ProjectUuid != "" && run.ProjectUuid != strings.TrimSpace(projectUUID) {
		return nil, errors.New("运行记录不属于当前项目")
	}
	return &run, nil
}

// ---------------- 数据集采集与列映射 ----------------

func parseParams(paramsJSON string) map[string]interface{} {
	out := map[string]interface{}{}
	if strings.TrimSpace(paramsJSON) == "" {
		return out
	}
	if err := json.Unmarshal([]byte(paramsJSON), &out); err != nil {
		// 兼容字符串数组形式参数（如 key=value 由调用方拼装）
		out = map[string]interface{}{}
	}
	return out
}

func collectRows(db *gorm.DB, projectUUID, schemaText string, params map[string]interface{}) ([]map[string]interface{}, error) {
	if strings.TrimSpace(schemaText) == "" {
		return nil, errors.New("模板未配置数据集 schema")
	}
	var doc map[string]interface{}
	if err := json.Unmarshal([]byte(schemaText), &doc); err != nil {
		return nil, fmt.Errorf("模板 schema 解析失败: %w", err)
	}
	// 数据范围参数：起止时间/设备/数据点/limit
	limit := extractInt(doc, "limit", "page_size", "top", "max_rows")
	if limit <= 0 {
		if value, ok := paramInt(params, "limit", "page_size", "size"); ok && value > 0 {
			limit = value
		} else {
			limit = 1000
		}
	}
	if limit > maxReportRows {
		limit = maxReportRows
	}
	var rows []map[string]interface{}
	if sqlText := schemaString(doc, "sql", "query", "sql_script", "sqlText", "sql_text", "select"); sqlText != "" {
		if err := validateReadOnlySQL(sqlText); err != nil {
			return nil, err
		}
		args := buildSQLArgs(sqlText, params)
		if err := db.Raw(sqlText, args...).Scan(&rows).Error; err != nil {
			return nil, fmt.Errorf("报表 SQL 执行失败: %w", err)
		}
	} else {
		table := schemaString(doc, "table", "dataset", "source", "data_source", "datasetName", "dataSource")
		switch table {
		case "设备历史数据":
			table = "devices_history_data_list"
		case "设备实时数据":
			table = "device_real_data"
		case "告警记录":
			table = "devices_alarm_list"
		}
		if table == "" {
			return nil, errors.New("模板未配置数据集/数据源")
		}
		if !validTableName(table) {
			return nil, fmt.Errorf("模板数据源表名非法: %s", table)
		}
		if table == "devices_history_data_list" {
			// 历史数据统一走当前配置的历史后端（Influx/TDengine/ClickHouse/SQLite）。
			startTime, _ := paramTime(params, "start_time", "startTime", "start")
			endTime, _ := paramTime(params, "end_time", "endTime", "end")
			if startTime.IsZero() {
				startTime = time.Now().Add(-24 * time.Hour)
			}
			if endTime.IsZero() {
				endTime = time.Now()
			}
			historyRows, err := historyrepo.QueryReportHistoryRows(historyrepo.ReportHistoryQuery{
				ProjectUUID: projectUUID,
				DeviceUUID:  paramString(params, "device_uuid", "deviceUuid"),
				DataUUID:    paramString(params, "data_uuid", "dataUuid"),
				Start:       startTime,
				End:         endTime,
				Limit:       limit,
				DataSource:  schemaString(doc, "data_source", "dataSource"),
			})
			if err != nil {
				return nil, fmt.Errorf("历史数据查询失败: %w", err)
			}
			for _, row := range historyRows {
				rows = append(rows, map[string]interface{}{
					"record_time":  row.Timestamp,
					"data_value":   row.Value,
					"data_unit":    row.Unit,
					"device_name":  row.DeviceName,
					"data_name":    row.DataName,
					"device_uuid":  row.DeviceUUID,
					"data_uuid":    row.DataUUID,
					"project_uuid": row.ProjectUUID,
				})
			}
			if rows == nil {
				rows = []map[string]interface{}{}
			}
			rows = applyColumnMapping(doc, rows)
			return rows, nil
		}
		query := db.Table(table)
		if projectUUID != "" && db.Migrator().HasTable(table) && db.Migrator().HasColumn(table, "project_uuid") {
			query = query.Where("project_uuid = ?", projectUUID)
		}
		// 时间范围参数
		startTime, hasStart := paramTime(params, "start_time", "startTime", "start")
		endTime, hasEnd := paramTime(params, "end_time", "endTime", "end")
		if hasStart || hasEnd {
			timeColumn := schemaString(doc, "time_field", "timeField", "time_field_name")
			if timeColumn == "" || !validColumnName(timeColumn) {
				for _, candidate := range []string{"record_time", "happen_time", "created_at"} {
					if db.Migrator().HasColumn(table, candidate) {
						timeColumn = candidate
						break
					}
				}
			}
			if timeColumn != "" && db.Migrator().HasColumn(table, timeColumn) {
				if hasStart {
					query = query.Where(timeColumn+" >= ?", startTime)
				}
				if hasEnd {
					query = query.Where(timeColumn+" <= ?", endTime)
				}
			}
		}
		for _, filterKey := range []string{"device_uuid", "data_uuid", "uuid"} {
			if value := paramString(params, filterKey); value != "" && db.Migrator().HasColumn(table, filterKey) {
				query = query.Where(filterKey+" = ?", value)
			}
		}
		if err := query.Limit(limit).Find(&rows).Error; err != nil {
			return nil, err
		}
	}
	if len(rows) > limit {
		rows = rows[:limit]
	}
	if rows == nil {
		rows = []map[string]interface{}{}
	}
	rows = applyColumnMapping(doc, rows)
	return rows, nil
}

type columnSpec struct {
	Field     string
	Label     string
	Aggregate string
}

func extractColumnSpecs(doc map[string]interface{}) []columnSpec {
	raw, ok := findKey(doc, "columns", "fields", "columnMapping", "column_mapping")
	if !ok {
		return nil
	}
	list, ok := raw.([]interface{})
	if !ok {
		return nil
	}
	specs := make([]columnSpec, 0, len(list))
	for _, item := range list {
		switch typed := item.(type) {
		case string:
			if strings.TrimSpace(typed) != "" {
				specs = append(specs, columnSpec{Field: strings.TrimSpace(typed), Label: strings.TrimSpace(typed)})
			}
		case map[string]interface{}:
			field := firstString(typed, "field", "name", "key", "column", "prop", "dataIndex")
			label := firstString(typed, "label", "title", "header", "alias")
			agg := strings.ToLower(strings.TrimSpace(firstString(typed, "aggregate", "agg", "function", "aggregation")))
			if field == "" {
				field = label
			}
			if field == "" {
				continue
			}
			if label == "" {
				label = field
			}
			specs = append(specs, columnSpec{Field: field, Label: label, Aggregate: agg})
		}
	}
	return specs
}

func applyColumnMapping(doc map[string]interface{}, rows []map[string]interface{}) []map[string]interface{} {
	specs := extractColumnSpecs(doc)
	aggSpecs := extractAggregations(doc)
	if len(specs) == 0 && len(aggSpecs) == 0 {
		return rows
	}
	// 聚合模式：group_by 分组 + 聚合列
	if len(aggSpecs) > 0 || hasAggregateColumn(specs) {
		groupField := schemaString(doc, "group_by", "groupBy", "group")
		return aggregateRows(rows, specs, aggSpecs, groupField)
	}
	if len(specs) == 0 {
		return rows
	}
	out := make([]map[string]interface{}, 0, len(rows))
	for _, row := range rows {
		mapped := map[string]interface{}{}
		for _, spec := range specs {
			mapped[spec.Label] = row[spec.Field]
		}
		out = append(out, mapped)
	}
	return out
}

func hasAggregateColumn(specs []columnSpec) bool {
	for _, spec := range specs {
		if spec.Aggregate != "" {
			return true
		}
	}
	return false
}

type aggSpec struct {
	Function string
	Field    string
	Alias    string
}

func extractAggregations(doc map[string]interface{}) []aggSpec {
	raw, ok := findKey(doc, "aggregations", "aggregates", "aggregation")
	if !ok {
		return nil
	}
	list, ok := raw.([]interface{})
	if !ok {
		return nil
	}
	out := make([]aggSpec, 0, len(list))
	for _, item := range list {
		mapping, ok := item.(map[string]interface{})
		if !ok {
			continue
		}
		fn := strings.ToLower(strings.TrimSpace(firstString(mapping, "function", "func", "agg", "aggregate", "type")))
		field := firstString(mapping, "field", "column", "key")
		alias := firstString(mapping, "alias", "label", "name")
		if fn == "" || field == "" {
			continue
		}
		if alias == "" {
			alias = fn + "_" + field
		}
		out = append(out, aggSpec{Function: fn, Field: field, Alias: alias})
	}
	return out
}

func aggregateRows(rows []map[string]interface{}, specs []columnSpec, extra []aggSpec, groupField string) []map[string]interface{} {
	groups := map[string][]map[string]interface{}{}
	order := []string{}
	for _, row := range rows {
		key := ""
		if groupField != "" {
			key = fmt.Sprint(row[groupField])
		}
		if _, exists := groups[key]; !exists {
			order = append(order, key)
		}
		groups[key] = append(groups[key], row)
	}
	out := make([]map[string]interface{}, 0, len(order))
	for _, key := range order {
		groupRows := groups[key]
		mapped := map[string]interface{}{}
		if groupField != "" {
			mapped[groupField] = key
		}
		for _, spec := range specs {
			if spec.Aggregate != "" {
				mapped[spec.Label] = computeAggregate(spec.Aggregate, spec.Field, groupRows)
			} else if len(groupRows) > 0 {
				mapped[spec.Label] = groupRows[0][spec.Field]
			}
		}
		for _, agg := range extra {
			mapped[agg.Alias] = computeAggregate(agg.Function, agg.Field, groupRows)
		}
		out = append(out, mapped)
	}
	return out
}

func computeAggregate(function, field string, rows []map[string]interface{}) interface{} {
	var count int
	var sum, min, max float64
	var first bool
	for _, row := range rows {
		raw := row[field]
		value, ok := toFloat(raw)
		if !ok {
			if function == "count" {
				count++
			}
			continue
		}
		count++
		sum += value
		if !first {
			min, max = value, value
			first = true
		} else {
			if value < min {
				min = value
			}
			if value > max {
				max = value
			}
		}
	}
	switch function {
	case "count":
		return count
	case "sum":
		return sum
	case "avg", "mean":
		if count == 0 {
			return 0.0
		}
		return sum / float64(count)
	case "min":
		return min
	case "max":
		return max
	default:
		return nil
	}
}

func toFloat(raw interface{}) (float64, bool) {
	switch typed := raw.(type) {
	case float64:
		return typed, true
	case float32:
		return float64(typed), true
	case int:
		return float64(typed), true
	case int64:
		return float64(typed), true
	case int32:
		return float64(typed), true
	case uint:
		return float64(typed), true
	case uint64:
		return float64(typed), true
	case json.Number:
		v, err := typed.Float64()
		return v, err == nil
	case string:
		v, err := strconv.ParseFloat(strings.TrimSpace(typed), 64)
		return v, err == nil
	case []byte:
		v, err := strconv.ParseFloat(strings.TrimSpace(string(typed)), 64)
		return v, err == nil
	default:
		return 0, false
	}
}

// ---------------- 参数与 schema 辅助 ----------------

func findKey(doc map[string]interface{}, keys ...string) (interface{}, bool) {
	for _, key := range keys {
		if value, ok := doc[key]; ok && value != nil {
			return value, true
		}
	}
	for _, value := range doc {
		switch typed := value.(type) {
		case map[string]interface{}:
			if found, ok := findKey(typed, keys...); ok {
				return found, true
			}
		case []interface{}:
			for _, item := range typed {
				if nested, ok := item.(map[string]interface{}); ok {
					if found, ok := findKey(nested, keys...); ok {
						return found, true
					}
				}
			}
		}
	}
	return nil, false
}

func schemaString(doc map[string]interface{}, keys ...string) string {
	if raw, ok := findKey(doc, keys...); ok {
		if text, ok := raw.(string); ok {
			return strings.TrimSpace(text)
		}
	}
	return ""
}

func extractInt(doc map[string]interface{}, keys ...string) int {
	if raw, ok := findKey(doc, keys...); ok {
		if value, ok := toFloat(raw); ok {
			return int(value)
		}
	}
	return 0
}

func firstString(mapping map[string]interface{}, keys ...string) string {
	for _, key := range keys {
		if raw, ok := mapping[key]; ok {
			if text, ok := raw.(string); ok && strings.TrimSpace(text) != "" {
				return strings.TrimSpace(text)
			}
		}
	}
	return ""
}

func paramString(params map[string]interface{}, keys ...string) string {
	for _, key := range keys {
		if raw, ok := params[key]; ok && raw != nil {
			text := strings.TrimSpace(fmt.Sprint(raw))
			if text != "" && text != "<nil>" {
				return text
			}
		}
	}
	return ""
}

func paramInt(params map[string]interface{}, keys ...string) (int, bool) {
	for _, key := range keys {
		if raw, ok := params[key]; ok {
			if value, ok := toFloat(raw); ok {
				return int(value), true
			}
		}
	}
	return 0, false
}

func paramTime(params map[string]interface{}, keys ...string) (time.Time, bool) {
	text := paramString(params, keys...)
	if text == "" {
		return time.Time{}, false
	}
	if num, err := strconv.ParseFloat(text, 64); err == nil {
		seconds := int64(num)
		if num > 1e12 {
			return time.UnixMilli(seconds), true
		}
		return time.Unix(seconds, 0), true
	}
	for _, layout := range []string{time.RFC3339, "2006-01-02 15:04:05", "2006-01-02T15:04:05", "2006-01-02"} {
		if ts, err := time.ParseInLocation(layout, text, time.Local); err == nil {
			return ts, true
		}
	}
	return time.Time{}, false
}

// ---------------- SQL 安全 ----------------

var (
	readOnlySQLPattern = regexp.MustCompile(`(?i)^\s*(select|with)\b`)
	forbiddenSQLWord   = regexp.MustCompile(`(?i)\b(insert|update|delete|drop|alter|create|replace|truncate|attach|detach|pragma|vacuum|reindex|trigger|exec|execute|grant|revoke|merge|call|copy|load|outfile|dumpfile)\b`)
)

func validateReadOnlySQL(sqlText string) error {
	sqlText = strings.TrimSpace(sqlText)
	if sqlText == "" {
		return errors.New("SQL 不能为空")
	}
	if len(sqlText) > maxReportSQLLength {
		return errors.New("SQL 过长")
	}
	cleaned := strings.TrimSpace(strings.TrimSuffix(sqlText, ";"))
	if strings.Contains(cleaned, ";") {
		return errors.New("仅允许单条只读 SQL 语句")
	}
	if strings.Contains(cleaned, "--") || strings.Contains(cleaned, "/*") || strings.Contains(cleaned, "*/") {
		return errors.New("SQL 不允许包含注释")
	}
	if !readOnlySQLPattern.MatchString(cleaned) {
		return errors.New("仅允许 SELECT/WITH 只读查询")
	}
	if forbiddenSQLWord.MatchString(cleaned) {
		return errors.New("SQL 包含禁止的写入/管理关键字")
	}
	return nil
}

func buildSQLArgs(sqlText string, params map[string]interface{}) []interface{} {
	if args, ok := params["args"].([]interface{}); ok && strings.Contains(sqlText, "?") {
		return args
	}
	// 优先命名参数绑定（@name 或 :name）
	var args []interface{}
	// 参数仅传声明的标量键，避免注入结构对象
	for key, value := range params {
		if key == "args" {
			continue
		}
		switch value.(type) {
		case string, float64, int, int64, bool, nil:
			args = append(args, sql.Named(key, value))
		}
	}
	if len(args) == 0 {
		return nil
	}
	// 仅绑定 SQL 中实际引用的命名参数，避免未使用参数导致驱动报错。
	var referenced []interface{}
	for _, named := range args {
		if n, ok := named.(sql.NamedArg); ok {
			if strings.Contains(sqlText, "@"+n.Name) || strings.Contains(sqlText, ":"+n.Name) {
				referenced = append(referenced, n)
			}
		}
	}
	return referenced
}

func validTableName(name string) bool {
	if name == "" {
		return false
	}
	for i, r := range name {
		if r == '_' || (r >= 'a' && r <= 'z') || (r >= 'A' && r <= 'Z') || (i > 0 && r >= '0' && r <= '9') {
			continue
		}
		return false
	}
	return true
}

func validColumnName(name string) bool {
	if name == "" {
		return false
	}
	for _, r := range name {
		if r == '_' || (r >= 'a' && r <= 'z') || (r >= 'A' && r <= 'Z') || (r >= '0' && r <= '9') {
			continue
		}
		return false
	}
	return true
}

// ---------------- 输出生成 ----------------

func orderedHeaders(rows []map[string]interface{}) []string {
	if len(rows) == 0 {
		return nil
	}
	keySet := map[string]bool{}
	for _, row := range rows {
		for key := range row {
			keySet[key] = true
		}
	}
	keys := make([]string, 0, len(keySet))
	for key := range keySet {
		keys = append(keys, key)
	}
	sort.Strings(keys)
	return keys
}

func writeOutput(path, format string, rows []map[string]interface{}) (int, error) {
	switch format {
	case "csv":
		return writeCSV(path, rows)
	case "json":
		return writeJSON(path, rows)
	case "xlsx":
		return writeXLSX(path, rows)
	default:
		return 0, fmt.Errorf("不支持的输出格式: %q", format)
	}
}

func formatCell(raw interface{}) string {
	switch typed := raw.(type) {
	case nil:
		return ""
	case []byte:
		return string(typed)
	case string:
		return typed
	case time.Time:
		return typed.Format(time.RFC3339)
	default:
		return fmt.Sprint(raw)
	}
}

func writeCSV(path string, rows []map[string]interface{}) (int, error) {
	file, err := os.Create(path)
	if err != nil {
		return 0, err
	}
	defer file.Close()
	writer := csv.NewWriter(file)
	headers := orderedHeaders(rows)
	if len(headers) > 0 {
		if err := writer.Write(headers); err != nil {
			return 0, err
		}
	}
	for _, row := range rows {
		record := make([]string, 0, len(headers))
		for _, header := range headers {
			record = append(record, formatCell(row[header]))
		}
		if err := writer.Write(record); err != nil {
			return 0, err
		}
	}
	writer.Flush()
	if err := writer.Error(); err != nil {
		return 0, err
	}
	return len(rows), nil
}

func writeJSON(path string, rows []map[string]interface{}) (int, error) {
	payload, err := json.MarshalIndent(rows, "", "  ")
	if err != nil {
		return 0, err
	}
	if err := os.WriteFile(path, payload, 0o644); err != nil {
		return 0, err
	}
	return len(rows), nil
}

func writeXLSX(path string, rows []map[string]interface{}) (int, error) {
	book := xlsx.NewFile()
	sheet, err := book.AddSheet("Report")
	if err != nil {
		return 0, err
	}
	headers := orderedHeaders(rows)
	if len(headers) > 0 {
		headerRow := sheet.AddRow()
		for _, header := range headers {
			headerRow.AddCell().SetString(header)
		}
	}
	for _, row := range rows {
		sheetRow := sheet.AddRow()
		for _, header := range headers {
			sheetRow.AddCell().SetString(formatCell(row[header]))
		}
	}
	if err := book.Save(path); err != nil {
		return 0, err
	}
	return len(rows), nil
}

// ---------------- 填充记录 ----------------

func persistFillRows(db *gorm.DB, run *models.CustomReportRun, rows []map[string]interface{}) error {
	now := time.Now()
	for i, row := range rows {
		payload, _ := json.Marshal(row)
		eventKey := run.EventUuid
		if strings.TrimSpace(eventKey) == "" {
			eventKey = "manual:" + run.TemplateUuid
		}
		record := &models.CustomReportFillRecord{
			Uuid:         opsrepo.RandString(20),
			ProjectUuid:  run.ProjectUuid,
			EventUuid:    run.EventUuid,
			RecordKey:    fmt.Sprintf("%s:%s:%d", eventKey, run.Uuid, i),
			TemplateUuid: run.TemplateUuid,
			RunUuid:      run.Uuid,
			FilledAt:     now,
			RecordTime:   now,
			RowIndex:     i,
			Payload:      string(payload),
		}
		if err := db.Create(record).Error; err != nil {
			return fmt.Errorf("写入填充记录失败: %w", err)
		}
	}
	return nil
}
