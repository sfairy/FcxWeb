// Package CustomReport —— 自定义报表调度与保留策略（Scheduler.go）。
//
// 依据：原 ELF 符号 task/CustomReport.*（CustomReportPthread / reportJob.Run /
// reportTimezoneSchedule.Next / registerEvent / retentionLoop / fillReportOutput 等）。
//
// 语义：周期性扫描 custom_report_event，按 cron 表达式（或固定间隔）触发报表生成：
// 创建 custom_report_run → 读取模板版本 schema → 生成 CSV 输出 → 写入填充记录 →
// 可选邮件通知；另有保留策略循环按 custom_report_retention 清理历史运行/输出/填充记录。
package customreport

import (
	"encoding/csv"
	"encoding/json"
	"fmt"
	"log"
	"os"
	"path/filepath"
	"strings"
	"sync"
	"time"

	"github.com/jakecoffman/cron"

	"fcxweb/backend/internal/models"
	opsrepo "fcxweb/backend/internal/repository/ops"
	"fcxweb/backend/internal/task/alarm"
)

// reportJob 单个报表事件的一次运行任务。
type reportJob struct {
	EventUUID   string
	ProjectUUID string
	TemplateID  string
	Format      string
	Parameters  string
}

// reportTimezoneSchedule 带时区的 cron 调度器（Next 计算下一次触发时刻）。
type reportTimezoneSchedule struct {
	location *time.Location
}

// Next 返回 t 之后的下一次整点/周期触发时间（用于按事件时区计算 N 秒后的校验点）。
func (currentReportTimezoneSchedule *reportTimezoneSchedule) Next(timestamp time.Time) time.Time {
	if currentReportTimezoneSchedule.location != nil {
		timestamp = timestamp.In(currentReportTimezoneSchedule.location)
	}
	return timestamp.Add(time.Second)
}

var (
	cronScheduler *cron.Cron
	jobMu         sync.Mutex
	registered    = map[string]bool{}
	cronOnce      sync.Once
	reportStop    = make(chan struct{})
)

// CustomReportPthread 自定义报表调度主线程：注册全部事件并启动保留策略循环。
func CustomReportPthread() {
	cronOnce.Do(func() {
		registerAll()
	})
	retentionLoop()
}

// registerAll 读取全部启用的报表事件并注册 cron 任务。
func registerAll() {
	if cronScheduler == nil {
		cronScheduler = cron.New()
		cronScheduler.Start()
	}
	events := loadEnabledEvents()
	for i := range events {
		registerEvent(&events[i])
	}
}

// registerEvent 为单个事件按 cron 表达式注册调度（无效表达式按 interval_seconds 退化）。
func registerEvent(ev *models.CustomReportEvent) {
	if ev == nil || !ev.Enabled {
		return
	}
	spec := strings.TrimSpace(ev.CronExpression)
	if spec == "" {
		sec := ev.IntervalSeconds
		if sec <= 0 {
			sec = 60
		}
		if sec < 5 {
			sec = 5
		}
		spec = fmt.Sprintf("*/%d * * * * *", sec)
	} else if len(strings.Fields(spec)) == 5 {
		// 标准 5 段 cron 补秒字段
		spec = "0 " + spec
	}
	jobMu.Lock()
	defer jobMu.Unlock()
	if cronScheduler == nil {
		return
	}
	eventName := "report:" + ev.Uuid
	if registered[eventName] {
		cronScheduler.RemoveJob(eventName)
	}
	eventUuid := ev.Uuid
	projectUuid := ev.ProjectUuid
	cronScheduler.AddFunc(spec, func() {
		runEvent(eventUuid, projectUuid)
	}, eventName)
	registered[eventName] = true
}

// Register 注册全部报表任务（幂等，供外部重新加载事件后调用）。
func Register() {
	registerAll()
}

// Remove 移除指定事件任务。
func Remove(eventUuid string) {
	jobMu.Lock()
	defer jobMu.Unlock()
	itemName := "report:" + eventUuid
	if registered[itemName] && cronScheduler != nil {
		cronScheduler.RemoveJob(itemName)
		delete(registered, itemName)
	}
}

// ValidateEvent 校验事件配置（名称、模板、调度表达式）。
func ValidateEvent(ev *models.CustomReportEvent) error {
	if ev == nil {
		return fmt.Errorf("事件为空")
	}
	if strings.TrimSpace(ev.Name) == "" {
		return fmt.Errorf("事件名称不能为空")
	}
	if strings.TrimSpace(ev.TemplateUuid) == "" {
		return fmt.Errorf("模板 uuid 不能为空")
	}
	if err := validateSchedule(ev.CronExpression, ev.IntervalSeconds); err != nil {
		return err
	}
	return nil
}

// validateSchedule 校验 cron 表达式或间隔（至少一种有效）。
func validateSchedule(expr string, intervalSeconds int) error {
	expr = strings.TrimSpace(expr)
	if expr == "" && intervalSeconds <= 0 {
		return fmt.Errorf("cron 表达式与间隔不能同时为空")
	}
	if expr != "" {
		fields := strings.Fields(expr)
		if len(fields) != 5 && len(fields) != 6 {
			return fmt.Errorf("cron 表达式字段数应为 5 或 6: %q", expr)
		}
	}
	return nil
}

// loadEnabledEvents 读取全部启用的报表事件。
func loadEnabledEvents() []models.CustomReportEvent {
	db := models.EnsureDB()
	if db == nil {
		return nil
	}
	var customReportEventList []models.CustomReportEvent
	if err := db.Where("enabled = ?", true).Find(&customReportEventList).Error; err != nil {
		log.Printf("[CustomReport] 读取报表事件失败: %v", err)
		return nil
	}
	return customReportEventList
}

func runEvent(eventUuid, projectUuid string) {
	db := models.EnsureDB()
	if db == nil {
		return
	}
	var ev models.CustomReportEvent
	if err := db.Where("uuid = ?", eventUuid).First(&ev).Error; err != nil {
		return
	}
	if !ev.Enabled {
		return
	}
	job := &reportJob{
		EventUUID:   ev.Uuid,
		ProjectUUID: ev.ProjectUuid,
		TemplateID:  ev.TemplateUuid,
		Parameters:  ev.Config,
	}
	if err := job.Run(); err != nil {
		log.Printf("[CustomReport] 事件 %s 执行失败: %v", ev.Name, err)
	}
	ev.LastRunAt = time.Now()
	_ = db.Save(&ev).Error
}

// Run 执行一次报表事件：创建运行记录 → 生成输出 → 落填充记录 → 邮件通知。
func (currentReportJob *reportJob) Run() error {
	if currentReportJob == nil || currentReportJob.EventUUID == "" {
		return fmt.Errorf("报表任务无效")
	}
	start := time.Now()
	run, err := createRun(currentReportJob.ProjectUUID, currentReportJob.EventUUID, currentReportJob.TemplateID, "pending")
	if err != nil {
		return err
	}
	run.StartedAt = start
	_ = models.EnsureDB().Save(run).Error

	jobRows, schemaErr := currentReportJob.collectRows()
	schemaErrIgnored := false
	if schemaErr != nil {
		run.Status = "failed"
		run.Error = schemaErr.Error()
		run.FinishedAt = time.Now()
		run.DurationMs = int(time.Since(start).Milliseconds())
		_ = models.EnsureDB().Save(run).Error
		return schemaErr
	}
	_ = schemaErrIgnored

	format := eventFormats(currentReportJob)
	run.OutputFormat = format
	outputPath, written, err := fillReportOutput(currentReportJob, run, jobRows, format)
	if err != nil {
		run.Status = "failed"
		run.Error = err.Error()
		run.FinishedAt = time.Now()
		run.DurationMs = int(time.Since(start).Milliseconds())
		_ = models.EnsureDB().Save(run).Error
		return err
	}
	run.Status = "success"
	run.OutputPath = outputPath
	run.Rows = written
	run.FinishedAt = time.Now()
	run.DurationMs = int(time.Since(start).Milliseconds())
	_ = models.EnsureDB().Save(run).Error

	if err := persistFillRows(currentReportJob, run, jobRows); err != nil {
		log.Printf("[CustomReport] 写入填充记录失败: %v", err)
	}
	if _, err := archiveOutput(currentReportJob, run, outputPath); err != nil {
		log.Printf("[CustomReport] 归档输出失败: %v", err)
	}
	sendEventMail(currentReportJob, run, outputPath)
	return nil
}

// collectRows 按模板 schema 配置的数据源/表查询真实数据行。
func (currentReportJob *reportJob) collectRows() ([]map[string]interface{}, error) {
	db := models.EnsureDB()
	if db == nil {
		return nil, fmt.Errorf("数据库未初始化")
	}
	var tpl models.CustomReportTemplate
	if err := db.Where("uuid = ?", currentReportJob.TemplateID).First(&tpl).Error; err != nil {
		return nil, fmt.Errorf("模板不存在: %s", currentReportJob.TemplateID)
	}
	schema := tpl.Schema
	if tpl.PublishedVersion > 0 {
		var ver models.CustomReportTemplateVersion
		if err := db.Where("template_uuid = ? AND version = ?", tpl.Uuid, tpl.PublishedVersion).First(&ver).Error; err == nil && ver.Schema != "" {
			schema = ver.Schema
		}
	}
	if strings.TrimSpace(schema) == "" {
		return []map[string]interface{}{}, nil
	}
	var doc map[string]interface{}
	if err := json.Unmarshal([]byte(schema), &doc); err != nil {
		return nil, fmt.Errorf("模板 schema 解析失败: %w", err)
	}
	table := schemaTableName(doc)
	if table == "" {
		return []map[string]interface{}{}, nil
	}
	switch table {
	case "设备历史数据":
		table = "devices_history_data_list"
	case "设备实时数据":
		table = "device_real_data"
	case "告警记录":
		table = "devices_alarm_list"
	}
	if !validTableName(table) {
		return nil, fmt.Errorf("模板数据源表名非法: %s", table)
	}
	limit := 1000
	if collectValue, ok := schemaNumber(doc, "limit", "page_size", "top"); ok && collectValue > 0 {
		limit = int(collectValue)
		if limit > 5000 {
			limit = 5000
		}
	}
	currentCollectValue := db.Table(table).Limit(limit)
	if currentReportJob.ProjectUUID != "" && db.Migrator().HasTable(table) {
		if db.Migrator().HasColumn(table, "project_uuid") {
			currentCollectValue = currentCollectValue.Where("project_uuid = ?", currentReportJob.ProjectUUID)
		}
	}
	var collectRows []map[string]interface{}
	if err := currentCollectValue.Find(&collectRows).Error; err != nil {
		return nil, err
	}
	if collectRows == nil {
		collectRows = []map[string]interface{}{}
	}
	return collectRows, nil
}

// schemaTableName 从模板 schema 中递归查找数据源表名。
func schemaTableName(doc map[string]interface{}) string {
	keys := []string{"table", "dataset", "source", "data_source", "datasetName", "dataSource"}
	var walk func(any) string
	walk = func(rawFieldValue any) string {
		switch tableValue := rawFieldValue.(type) {
		case map[string]interface{}:
			for _, currentTableValue := range keys {
				if text, ok := tableValue[currentTableValue].(string); ok && strings.TrimSpace(text) != "" {
					return strings.TrimSpace(text)
				}
			}
			for _, child := range tableValue {
				if previousTableValue := walk(child); previousTableValue != "" {
					return previousTableValue
				}
			}
		case []interface{}:
			for _, child := range tableValue {
				if nextTableValue := walk(child); nextTableValue != "" {
					return nextTableValue
				}
			}
		}
		return ""
	}
	return walk(doc)
}

// schemaNumber 从 schema 中查找数值配置。
func schemaNumber(doc map[string]interface{}, keys ...string) (float64, bool) {
	for _, numberValue := range keys {
		if count, ok := doc[numberValue].(float64); ok {
			return count, true
		}
	}
	return 0, false
}

// validTableName 校验数据源表名仅含字母/数字/下划线。
func validTableName(itemName string) bool {
	if itemName == "" {
		return false
	}
	for i, tableValue := range itemName {
		if !(tableValue == '_' || (tableValue >= 'a' && tableValue <= 'z') || (tableValue >= 'A' && tableValue <= 'Z') || (i > 0 && tableValue >= '0' && tableValue <= '9')) {
			return false
		}
	}
	return true
}

// eventFormats 解析事件输出格式（默认 csv）。
func eventFormats(currentReportJob *reportJob) string {
	db := models.EnsureDB()
	if db != nil {
		var ev models.CustomReportEvent
		if err := db.Where("uuid = ?", currentReportJob.EventUUID).First(&ev).Error; err == nil {
			for _, formatsValue := range strings.Split(ev.OutputFormats, ",") {
				if text := strings.TrimSpace(formatsValue); text != "" {
					return text
				}
			}
		}
	}
	return "csv"
}

// eventParameters 解析事件运行参数 JSON。
func eventParameters(currentReportJob *reportJob) map[string]interface{} {
	out := map[string]interface{}{}
	if currentReportJob == nil || strings.TrimSpace(currentReportJob.Parameters) == "" {
		return out
	}
	_ = json.Unmarshal([]byte(currentReportJob.Parameters), &out)
	return out
}

// createRun 创建运行记录。
func createRun(projectUuid, eventUuid, templateUuid, status string) (*models.CustomReportRun, error) {
	run := &models.CustomReportRun{
		Uuid:         opsrepo.RandString(16),
		ProjectUuid:  projectUuid,
		TemplateUuid: templateUuid,
		EventUuid:    eventUuid,
		Status:       status,
		StartedAt:    time.Now(),
	}
	if err := models.EnsureDB().Create(run).Error; err != nil {
		return nil, err
	}
	return run, nil
}

// createRunWithID 创建给定 uuid 的运行记录。
func createRunWithID(uuid, projectUuid, eventUuid, templateUuid, status string) (*models.CustomReportRun, error) {
	run := &models.CustomReportRun{
		Uuid:         uuid,
		ProjectUuid:  projectUuid,
		TemplateUuid: templateUuid,
		EventUuid:    eventUuid,
		Status:       status,
		StartedAt:    time.Now(),
	}
	if err := models.EnsureDB().Create(run).Error; err != nil {
		return nil, err
	}
	return run, nil
}

// safeProjectPath 构造项目下安全输出路径，阻止路径穿越。
func safeProjectPath(projectUuid string, elem ...string) (string, error) {
	base := filepath.Join("reportTemplete", "projects", filepath.Base(strings.TrimSpace(projectUuid)))
	for _, pathValue := range elem {
		pathValue = strings.TrimSpace(pathValue)
		if pathValue == "" || strings.Contains(pathValue, "..") || filepath.IsAbs(pathValue) {
			return "", fmt.Errorf("非法路径片段: %q", pathValue)
		}
		base = filepath.Join(base, pathValue)
	}
	return base, nil
}

// managedOutputPath 返回运行输出文件路径。
func managedOutputPath(projectUuid, runUuid, format string) (string, error) {
	if format == "" {
		format = "csv"
	}
	dir, err := safeProjectPath(projectUuid, "outputs")
	if err != nil {
		return "", err
	}
	return filepath.Join(dir, runUuid+"."+strings.ToLower(format)), nil
}

// managedArchivePath 返回运行归档文件路径。
func managedArchivePath(projectUuid, runUuid, format string) (string, error) {
	if format == "" {
		format = "csv"
	}
	dir, err := safeProjectPath(projectUuid, "archives")
	if err != nil {
		return "", err
	}
	return filepath.Join(dir, runUuid+"."+strings.ToLower(format)), nil
}

// fillReportOutput 将行集写出为 CSV，返回输出路径与行数。
func fillReportOutput(currentReportJob *reportJob, run *models.CustomReportRun, queryRows []map[string]interface{}, format string) (string, int, error) {
	outPath, err := managedOutputPath(currentReportJob.ProjectUUID, run.Uuid, format)
	if err != nil {
		return "", 0, err
	}
	if err := os.MkdirAll(filepath.Dir(outPath), 0o755); err != nil {
		return "", 0, err
	}
	file, err := os.Create(outPath)
	if err != nil {
		return "", 0, err
	}
	defer file.Close()
	outputValue := csv.NewWriter(file)
	headers := orderedHeaders(queryRows)
	if len(headers) > 0 {
		_ = outputValue.Write(headers)
	}
	for _, outputRow := range queryRows {
		rec := make([]string, 0, len(headers))
		for _, currentOutputValue := range headers {
			rec = append(rec, fmt.Sprint(outputRow[currentOutputValue]))
		}
		_ = outputValue.Write(rec)
	}
	outputValue.Flush()
	if err := outputValue.Error(); err != nil {
		return "", 0, err
	}
	return outPath, len(queryRows), nil
}

func orderedHeaders(queryRows []map[string]interface{}) []string {
	if len(queryRows) == 0 {
		return nil
	}
	keys := make([]string, 0, len(queryRows[0]))
	for headersKey := range queryRows[0] {
		keys = append(keys, headersKey)
	}
	for i := 1; i < len(keys); i++ {
		for headersValue := i; headersValue > 0 && keys[headersValue] < keys[headersValue-1]; headersValue-- {
			keys[headersValue], keys[headersValue-1] = keys[headersValue-1], keys[headersValue]
		}
	}
	return keys
}

// persistFillRows 将输出行写入 custom_report_fill_record。
func persistFillRows(currentReportJob *reportJob, run *models.CustomReportRun, queryRows []map[string]interface{}) error {
	db := models.EnsureDB()
	if db == nil {
		return fmt.Errorf("数据库未初始化")
	}
	now := time.Now()
	for i, fillRow := range queryRows {
		payload, _ := json.Marshal(fillRow)
		rec := &models.CustomReportFillRecord{
			Uuid:         opsrepo.RandString(16),
			ProjectUuid:  currentReportJob.ProjectUUID,
			EventUuid:    currentReportJob.EventUUID,
			RecordKey:    fillRecordKeyValue(currentReportJob.EventUUID, run.Uuid, i),
			TemplateUuid: currentReportJob.TemplateID,
			RunUuid:      run.Uuid,
			FilledAt:     now,
			RecordTime:   now,
			RowIndex:     i,
			Payload:      string(payload),
		}
		if err := db.Create(rec).Error; err != nil {
			return err
		}
	}
	return nil
}

// fillRecordKeyValue 生成填充记录唯一键。
func fillRecordKeyValue(eventUuid, runUuid string, rowIndex int) string {
	return fmt.Sprintf("%s:%s:%d", eventUuid, runUuid, rowIndex)
}

// cloneFillRow 复制一行测试/展示数据。
func cloneFillRow(databaseRow map[string]interface{}) map[string]interface{} {
	out := make(map[string]interface{}, len(databaseRow))
	for fillKey, fillValue := range databaseRow {
		out[fillKey] = fillValue
	}
	return out
}

// eventFillTarget 返回事件填充目标键。
func eventFillTarget(eventUuid, runUuid string) string {
	return eventUuid + ":" + runUuid
}

// parseFillRecordTime 解析填充记录时间（多种常见格式）。
func parseFillRecordTime(text string) time.Time {
	text = strings.TrimSpace(text)
	layouts := []string{time.RFC3339, "2006-01-02 15:04:05", "2006-01-02"}
	for _, timeValue := range layouts {
		if timestamp, err := time.ParseInLocation(timeValue, text, time.Local); err == nil {
			return timestamp
		}
	}
	return time.Time{}
}

// archiveOutput 将输出文件复制到归档目录并更新运行记录。
func archiveOutput(currentReportJob *reportJob, run *models.CustomReportRun, outputPath string) (string, error) {
	archPath, err := managedArchivePath(currentReportJob.ProjectUUID, run.Uuid, run.OutputFormat)
	if err != nil {
		return "", err
	}
	if err := os.MkdirAll(filepath.Dir(archPath), 0o755); err != nil {
		return "", err
	}
	outputData, err := os.ReadFile(outputPath)
	if err != nil {
		return "", err
	}
	if err := os.WriteFile(archPath, outputData, 0o644); err != nil {
		return "", err
	}
	run.OutputArchived = true
	_ = models.EnsureDB().Save(run).Error
	return archPath, nil
}

// sendEventMail 按事件收件人发送结果邮件（SMTP 未配置时仅记录）。
func sendEventMail(currentReportJob *reportJob, run *models.CustomReportRun, outputPath string) {
	db := models.EnsureDB()
	if db == nil {
		return
	}
	var ev models.CustomReportEvent
	if err := db.Where("uuid = ?", currentReportJob.EventUUID).First(&ev).Error; err != nil {
		return
	}
	recipients := strings.TrimSpace(ev.Recipients)
	if recipients == "" {
		return
	}
	subject := "自定义报表生成通知：" + ev.Name
	body := fmt.Sprintf("报表 %s 已生成，运行 %s，状态 %s，输出文件 %s。", ev.Name, run.Uuid, run.Status, outputPath)
	for _, to := range strings.FieldsFunc(recipients, func(payloadData rune) bool { return payloadData == ',' || payloadData == ';' || payloadData == ' ' }) {
		if to == "" {
			continue
		}
		if err := alarm.SendMail(to, subject, body); err != nil {
			log.Printf("[CustomReport] 邮件发送失败 %s: %v", to, err)
		}
	}
}

// retentionLoop 保留策略循环：按小时执行清理。
func retentionLoop() {
	go func() {
		defer func() {
			if loopValue := recover(); loopValue != nil {
				log.Printf("[CustomReport] retentionLoop panic: %v", loopValue)
			}
		}()
		ticker := time.NewTicker(time.Hour)
		defer ticker.Stop()
		cleanupExpired()
		for {
			select {
			case <-reportStop:
				return
			case <-ticker.C:
				cleanupExpired()
			}
		}
	}()
}

// cleanupExpired 按保留策略清理全部项目的过期数据。
func cleanupExpired() {
	db := models.EnsureDB()
	if db == nil {
		return
	}
	var policies []models.CustomReportRetention
	if err := db.Find(&policies).Error; err != nil {
		return
	}
	for i := range policies {
		expiredItem := &policies[i]
		cleanupProjectFillRecords(expiredItem.ProjectUuid, expiredItem.FillDays)
		cleanupProjectArchives(expiredItem.ProjectUuid, expiredItem.OutputDays, expiredItem.RunDays, expiredItem.ArchiveEnabled)
		cleanupProjectOutputs(expiredItem.ProjectUuid, expiredItem.OutputDays)
	}
}

// cleanupProjectFillRecords 删除项目过期填充记录。
func cleanupProjectFillRecords(projectUuid string, days int) {
	if days <= 0 {
		return
	}
	db := models.EnsureDB()
	if db == nil {
		return
	}
	cutoff := time.Now().AddDate(0, 0, -days)
	db.Unscoped().Where("project_uuid = ? AND filled_at < ?", projectUuid, cutoff).Delete(&models.CustomReportFillRecord{})
}

// cleanupProjectOutputs 删除项目过期输出文件与运行记录。
func cleanupProjectOutputs(projectUuid string, days int) {
	if days <= 0 {
		return
	}
	db := models.EnsureDB()
	if db == nil {
		return
	}
	cutoff := time.Now().AddDate(0, 0, -days)
	var runs []models.CustomReportRun
	if err := db.Where("project_uuid = ? AND finished_at < ?", projectUuid, cutoff).Find(&runs).Error; err != nil {
		return
	}
	dir, err := safeProjectPath(projectUuid, "outputs")
	if err != nil {
		return
	}
	for i := range runs {
		path := filepath.Join(dir, runs[i].Uuid+"."+strings.ToLower(runs[i].OutputFormat))
		_ = os.Remove(path)
	}
	db.Unscoped().Where("project_uuid = ? AND finished_at < ?", projectUuid, cutoff).Delete(&models.CustomReportRun{})
}

// cleanupProjectArchives 删除项目过期归档目录文件。
func cleanupProjectArchives(projectUuid string, outputDays, runDays int, archiveEnabled bool) {
	if !archiveEnabled || outputDays <= 0 {
		return
	}
	dir, err := safeProjectPath(projectUuid, "archives")
	if err != nil {
		return
	}
	entries, err := os.ReadDir(dir)
	if err != nil {
		return
	}
	cutoff := time.Now().AddDate(0, 0, -outputDays)
	for _, archivesValue := range entries {
		if archivesInfo, err := archivesValue.Info(); err == nil && archivesInfo.ModTime().Before(cutoff) {
			_ = os.RemoveAll(filepath.Join(dir, archivesValue.Name()))
		}
	}
}

// Stop 停止保留策略循环（测试用）。
func Stop() {
	select {
	case <-reportStop:
	default:
		close(reportStop)
	}
}
