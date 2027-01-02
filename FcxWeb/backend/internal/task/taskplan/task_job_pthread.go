// Package TaskPlan —— 周期任务动作实现（taskJobPthRead.go）。
//
// 语义：任务计划 task_content 路由到的具体动作。
// 所有动作只处理当前传入的 plan（禁止扫描全表），失败返回错误由执行器记录并重试。
package taskplan

import (
	"context"
	"encoding/json"
	"errors"
	"fmt"
	"log"
	"os"
	"os/exec"
	"path/filepath"
	"strings"
	"time"

	"gorm.io/gorm"

	"fcxweb/backend/internal/config"
	"fcxweb/backend/internal/flow/devicewriter"
	"fcxweb/backend/internal/models"
	"fcxweb/backend/internal/safepath"
	"fcxweb/backend/internal/task/alarm"
	"fcxweb/backend/internal/task/fcxwebscript"
)

// TaskJobPthread 任务动作载体（Run 按内容执行一次动作）。
type TaskJobPthread struct{}

// Run 执行一次任务动作并交由 runTaskPlan 路由到具体实现。
func (taskJobPthread *TaskJobPthread) Run(plan *models.TaskPlanList) {
	if plan == nil {
		return
	}
	runTaskPlan(plan)
}

// GetBeforeTime 返回保留天数前的时间点（keepHistoryDay <= 0 时取默认 30 天）。
func GetBeforeTime(keepHistoryDay int) time.Time {
	if keepHistoryDay <= 0 {
		keepHistoryDay = 30
	}
	return time.Now().AddDate(0, 0, -keepHistoryDay)
}

// MysqlSQLDump MySQL 数据备份：当前部署以 SQLite 为持久化存储，委托热备份。
func MysqlSQLDump() {
	if err := backupDatabase(); err != nil {
		log.Printf("[TaskPlan] MysqlSQLDump: %v", err)
	}
}

// SqliteSQLDump SQLite 数据库热备份（复制 fcxweb.db 到备份目录）。
func SqliteSQLDump() {
	if err := backupDatabase(); err != nil {
		log.Printf("[TaskPlan] SqliteSQLDump: %v", err)
	}
}

// SyncNTPTime 通过系统 NTP 工具同步主机时间。
func SyncNTPTime() {
	if err := syncNTPTime(); err != nil {
		log.Printf("[TaskPlan] SyncNTPTime: %v", err)
	}
}

func syncNTPTime() error {
	cfg, err := config.SysTime()
	if err != nil || strings.TrimSpace(cfg.NtpServer) == "" {
		return errors.New("未配置 NTP 服务器")
	}
	synced := false
	var lastErr error
	for _, tool := range []string{"sntp", "ntpdate"} {
		bin, lerr := exec.LookPath(tool)
		if lerr != nil {
			continue
		}
		args := []string{cfg.NtpServer}
		if tool == "sntp" && cfg.NtpPort != 0 && cfg.NtpPort != 123 {
			args = []string{"-p", fmt.Sprint(cfg.NtpPort), cfg.NtpServer}
		}
		ctx, cancel := context.WithTimeout(context.Background(), 20*time.Second)
		out, rerr := exec.CommandContext(ctx, bin, args...).CombinedOutput()
		cancel()
		if rerr != nil {
			lastErr = fmt.Errorf("%s 失败: %v: %s", tool, rerr, strings.TrimSpace(string(out)))
			log.Printf("[TaskPlan] SyncNTPTime %v", lastErr)
		} else {
			synced = true
			break
		}
	}
	if !synced {
		if lastErr != nil {
			return lastErr
		}
		return errors.New("未找到可用 NTP 工具 (sntp/ntpdate)")
	}
	return nil
}

// backupDatabase 复制数据库文件到 data/backup 目录（按时间戳命名）。
func backupDatabase() error {
	src := models.DefaultDBPath()
	dbData, err := os.ReadFile(src)
	if err != nil {
		return fmt.Errorf("数据库备份失败（源文件不可读）: %w", err)
	}
	dir := filepath.Join("data", "backup")
	if err := os.MkdirAll(dir, 0o750); err != nil {
		return fmt.Errorf("数据库备份失败（创建目录）: %w", err)
	}
	dbName := fmt.Sprintf("fcxweb_%s.db", time.Now().Format("20060102_150405"))
	target, err := safepath.Resolve(dir, dbName)
	if err != nil {
		return fmt.Errorf("数据库备份失败（非法路径）: %w", err)
	}
	if err := os.WriteFile(target, dbData, 0o640); err != nil {
		return fmt.Errorf("数据库备份失败（写入）: %w", err)
	}
	log.Printf("[TaskPlan] 数据库备份完成: %s", dbName)
	return nil
}

// videoRecordRoot 返回录像清理根目录（支持环境变量覆盖，默认取 GB28181 配置/ data/record）。
func videoRecordRoot() string {
	if configured := strings.TrimSpace(os.Getenv("FCXWEB_VIDEO_RECORD_DIR")); configured != "" {
		return configured
	}
	if cfg, err := config.GB28181Server(); err == nil && strings.TrimSpace(cfg.RecordPath) != "" {
		return cfg.RecordPath
	}
	return filepath.Join("data", "record")
}

// checkDirSizeForPlan 按计划视频容量阈值与保留天数清理录像文件。
func checkDirSizeForPlan(plan *models.TaskPlanList) error {
	if plan == nil || plan.MaxDirSize <= 0 {
		return errors.New("视频容量阈值必须大于 0")
	}
	dir := videoRecordRoot()
	entries, err := os.ReadDir(dir)
	if err != nil {
		if os.IsNotExist(err) {
			return nil
		}
		return err
	}
	type fileInfo struct {
		path    string
		modTime time.Time
		size    int64
	}
	files := make([]fileInfo, 0, len(entries))
	var total int64
	cutoff := time.Time{}
	if plan.MinFileAge > 0 {
		cutoff = time.Now().AddDate(0, 0, -plan.MinFileAge)
	}
	for _, entry := range entries {
		if entry.IsDir() {
			continue
		}
		info, statErr := entry.Info()
		if statErr != nil {
			continue
		}
		filePath := filepath.Join(dir, entry.Name())
		if !cutoff.IsZero() && info.ModTime().Before(cutoff) {
			if rmErr := os.Remove(filePath); rmErr == nil {
				continue
			}
		}
		total += info.Size()
		files = append(files, fileInfo{path: filePath, modTime: info.ModTime(), size: info.Size()})
	}
	limitBytes := int64(plan.MaxDirSize) * 1024 * 1024
	if total <= limitBytes {
		return nil
	}
	// 按修改时间升序删除最旧文件直到低于阈值
	for i := 0; i < len(files) && total > limitBytes; i++ {
		for j := i + 1; j < len(files); j++ {
			if files[j].modTime.Before(files[i].modTime) {
				files[i], files[j] = files[j], files[i]
			}
		}
		if err := os.Remove(files[i].path); err != nil {
			return err
		}
		total -= files[i].size
	}
	return nil
}

// delAlarmHistoryData 清理报警历史数据（保留 keepHistoryDay 天，按 happen_time）。
func delAlarmHistoryData(keepHistoryDay int) error {
	if keepHistoryDay <= 0 {
		return errors.New("报警历史保留天数必须大于 0")
	}
	return deleteHistoryBefore("devices_alarm_list", "happen_time", GetBeforeTime(keepHistoryDay))
}

// delHistoryData 清理历史数据（保留 keepHistoryDay 天，按 record_time）。
func delHistoryData(keepHistoryDay int) error {
	if keepHistoryDay <= 0 {
		return errors.New("历史数据保留天数必须大于 0")
	}
	return deleteHistoryBefore("devices_history_data_list", "record_time", GetBeforeTime(keepHistoryDay))
}

// deleteHistoryBefore 删除指定表 timeColumn 早于 before 的记录。
func deleteHistoryBefore(table, timeColumn string, before time.Time) error {
	// 表名/列名使用代码内固定常量白名单，禁止外部输入拼接
	allowed := map[string]string{
		"devices_alarm_list":        "happen_time",
		"devices_history_data_list": "record_time",
	}
	if expected, ok := allowed[table]; !ok || expected != timeColumn {
		return fmt.Errorf("非法清理目标 %s.%s", table, timeColumn)
	}
	db := models.EnsureDB()
	if db == nil {
		return errors.New("数据库未初始化")
	}
	if err := db.Exec(fmt.Sprintf("DELETE FROM %s WHERE %s < ?", table, timeColumn), before).Error; err != nil {
		return fmt.Errorf("清理 %s 失败: %w", table, err)
	}
	return nil
}

// execScriptTimely 仅执行当前计划 script_list 中关联的 FcxWebScript 脚本（项目隔离）。
func execScriptTimely(ctx context.Context, plan *models.TaskPlanList, triggerType, actorUUID string) error {
	if plan == nil {
		return errors.New("任务计划为空")
	}
	db := models.EnsureDB()
	if db == nil {
		return errors.New("数据库未初始化")
	}
	scriptUUIDs := parseScriptUUIDs(plan.ScriptList)
	if len(scriptUUIDs) == 0 {
		return errors.New("script_list 为空")
	}
	var firstErr error
	for _, scriptUUID := range scriptUUIDs {
		var script models.FcxWebScript
		query := db.Where("script_uuid = ?", scriptUUID)
		if strings.TrimSpace(plan.ProjectUuid) != "" {
			query = query.Where("project_uuid = ?", plan.ProjectUuid)
		}
		if err := query.First(&script).Error; err != nil {
			if firstErr == nil {
				firstErr = fmt.Errorf("脚本不存在或不属于当前项目 uuid=%s: %w", scriptUUID, err)
			}
			continue
		}
		if script.IsDisable != 0 {
			if firstErr == nil {
				firstErr = fmt.Errorf("脚本 %s 已禁用", scriptUUID)
			}
			continue
		}
		extra := map[string]interface{}{
			"taskUuid": plan.TaskUuid,
			"taskName": plan.TaskName,
		}
		result := fcxwebscript.RunScript(ctx, plan.ProjectUuid, &script, triggerType, actorUUID, extra)
		if !result.Success && firstErr == nil {
			firstErr = fmt.Errorf("脚本 %s 执行失败: %s", scriptUUID, result.Error)
		}
	}
	return firstErr
}

// projectOutputDir 解析项目受控输出目录（校验项目 UUID 不越界）。
func projectOutputDir(base, projectUUID string) (string, error) {
	projectUUID = strings.TrimSpace(projectUUID)
	if projectUUID == "" || !safepath.IsSafeRelative(projectUUID) {
		return "", fmt.Errorf("非法项目 UUID: %q", projectUUID)
	}
	rootDir, err := safepath.Resolve(base, projectUUID)
	if err != nil {
		return "", err
	}
	if err := os.MkdirAll(rootDir, 0o750); err != nil {
		return "", err
	}
	return rootDir, nil
}

// writeTemplateExport 将模板内容写入项目受控导出目录。
func writeTemplateExport(plan *models.TaskPlanList, tplUUID, suffix string, payload []byte) error {
	dir, err := projectOutputDir("reportTemplete", plan.ProjectUuid)
	if err != nil {
		return err
	}
	fileName := tplUUID + suffix
	if !safepath.IsSafeRelative(fileName) {
		return fmt.Errorf("非法模板文件名: %q", fileName)
	}
	target, err := safepath.Resolve(dir, fileName)
	if err != nil {
		return err
	}
	if err := os.WriteFile(target, payload, 0o640); err != nil {
		return fmt.Errorf("写入失败 uuid=%s: %w", tplUUID, err)
	}
	return nil
}

// exportReportTemplete 仅导出当前计划 report_templete_list 中的模板（项目隔离）。
func exportReportTemplete(ctx context.Context, plan *models.TaskPlanList) error {
	if plan == nil {
		return errors.New("任务计划为空")
	}
	db := models.EnsureDB()
	if db == nil {
		return errors.New("数据库未初始化")
	}
	ids := parseScriptUUIDs(plan.ReportTempleteList)
	if len(ids) == 0 {
		return errors.New("report_templete_list 为空")
	}
	var firstErr error
	for _, reportID := range ids {
		var tpl models.ReportTemplete
		query := db.Where("uuid = ?", reportID)
		if strings.TrimSpace(plan.ProjectUuid) != "" {
			query = query.Where("project_uuid = ?", plan.ProjectUuid)
		}
		if err := query.First(&tpl).Error; err != nil {
			if firstErr == nil {
				firstErr = fmt.Errorf("报表模板不存在或不属于当前项目 uuid=%s: %w", reportID, err)
			}
			continue
		}
		payload, err := json.MarshalIndent(tpl, "", "  ")
		if err != nil {
			if firstErr == nil {
				firstErr = err
			}
			continue
		}
		if err := writeTemplateExport(plan, tpl.Uuid, ".json", payload); err != nil {
			if firstErr == nil {
				firstErr = err
			}
		}
	}
	return firstErr
}

// exportSQLReportTemplete 仅导出当前计划 sql_report_templete_list 中的 SQL 报表模板。
func exportSQLReportTemplete(ctx context.Context, plan *models.TaskPlanList) error {
	if plan == nil {
		return errors.New("任务计划为空")
	}
	db := models.EnsureDB()
	if db == nil {
		return errors.New("数据库未初始化")
	}
	ids := parseScriptUUIDs(plan.SqlReportTempleteList)
	if len(ids) == 0 {
		return errors.New("sql_report_templete_list 为空")
	}
	var firstErr error
	for _, reportID := range ids {
		var tpl models.SqlReportTemplete
		query := db.Where("uuid = ?", reportID)
		if strings.TrimSpace(plan.ProjectUuid) != "" {
			query = query.Where("project_uuid = ?", plan.ProjectUuid)
		}
		if err := query.First(&tpl).Error; err != nil {
			if firstErr == nil {
				firstErr = fmt.Errorf("SQL 报表模板不存在或不属于当前项目 uuid=%s: %w", reportID, err)
			}
			continue
		}
		payload, err := json.MarshalIndent(tpl, "", "  ")
		if err != nil {
			if firstErr == nil {
				firstErr = err
			}
			continue
		}
		if err := writeTemplateExport(plan, tpl.Uuid, "_sql.json", payload); err != nil {
			if firstErr == nil {
				firstErr = err
			}
		}
	}
	return firstErr
}

// setDeviceListEntry 计划写点条目（兼容多种字段命名）。
type setDeviceListEntry struct {
	DeviceUUID    string  `json:"device_uuid"`
	DeviceUuid    string  `json:"deviceUuid"`
	DeviceSN      string  `json:"deviceSN"`
	PointUUID     string  `json:"point_uuid"`
	PointUuid     string  `json:"pointUuid"`
	DataSN        string  `json:"DataSN"`
	DataUuid      string  `json:"data_uuid"`
	DataUUID      string  `json:"dataUuid"`
	ModelUUID     string  `json:"model_data_uuid"`
	ModelDataUUID string  `json:"modelDataUuid"`
	Value         string  `json:"value"`
	Numeric       float64 `json:"numeric"`
}

func entryDeviceKey(item setDeviceListEntry) string {
	return firstNonEmpty(item.DeviceUUID, item.DeviceUuid, item.DeviceSN)
}

func entryPointKey(item setDeviceListEntry) string {
	return firstNonEmpty(item.PointUUID, item.PointUuid, item.DataSN, item.DataUuid, item.DataUUID, item.ModelUUID, item.ModelDataUUID)
}

func parseSetDeviceList(raw string) ([]setDeviceListEntry, error) {
	raw = strings.TrimSpace(raw)
	if raw == "" {
		return nil, errors.New("set_device_list 为空")
	}
	var deviceList []setDeviceListEntry
	if err := json.Unmarshal([]byte(raw), &deviceList); err != nil {
		return nil, fmt.Errorf("set_device_list JSON 解析失败: %w", err)
	}
	if len(deviceList) == 0 {
		return nil, errors.New("set_device_list 不能为空数组")
	}
	for index, item := range deviceList {
		device := entryDeviceKey(item)
		point := entryPointKey(item)
		if device == "" || point == "" {
			return nil, fmt.Errorf("set_device_list 第 %d 项缺少设备或点位 UUID", index+1)
		}
	}
	return deviceList, nil
}

func firstNonEmpty(values ...string) string {
	for _, value := range values {
		if strings.TrimSpace(value) != "" {
			return strings.TrimSpace(value)
		}
	}
	return ""
}

// setDeviceData 仅写入当前计划 set_device_list 的点位值（统一走 DeviceWriter）。
func setDeviceData(ctx context.Context, plan *models.TaskPlanList) error {
	if plan == nil {
		return errors.New("任务计划为空")
	}
	deviceList, err := parseSetDeviceList(plan.SetDeviceList)
	if err != nil {
		return err
	}
	var firstErr error
	for _, it := range deviceList {
		dev := entryDeviceKey(it)
		point := entryPointKey(it)
		rawFieldValue := it.Value
		if rawFieldValue == "" {
			rawFieldValue = fmt.Sprintf("%v", it.Numeric)
		}
		if _, werr := devicewriter.WritePoint(ctx, plan.ProjectUuid, dev, point, rawFieldValue, "taskplan"); werr != nil {
			if firstErr == nil {
				firstErr = fmt.Errorf("写值失败 device=%s point=%s: %w", dev, point, werr)
			}
		}
	}
	return firstErr
}

func parseFloat(text string) (float64, error) {
	var parsed float64
	_, err := fmt.Sscanf(strings.TrimSpace(text), "%g", &parsed)
	return parsed, err
}

// SendEmailAttach 发送当前计划 report_templete_list 的报表附件邮件。
func SendEmailAttach(ctx context.Context, plan *models.TaskPlanList) error {
	if plan == nil {
		return errors.New("任务计划为空")
	}
	if strings.TrimSpace(plan.ReportTempleteList) == "" {
		return errors.New("report_templete_list 为空")
	}
	db := models.EnsureDB()
	if db == nil {
		return errors.New("数据库未初始化")
	}
	ids := parseScriptUUIDs(plan.ReportTempleteList)
	attachments := make([]map[string]interface{}, 0, len(ids))
	for _, reportID := range ids {
		var tpl models.ReportTemplete
		query := db.Where("uuid = ?", reportID)
		if strings.TrimSpace(plan.ProjectUuid) != "" {
			query = query.Where("project_uuid = ?", plan.ProjectUuid)
		}
		if err := query.First(&tpl).Error; err != nil {
			return fmt.Errorf("报表模板不存在或不属于当前项目 uuid=%s: %w", reportID, err)
		}
		attachments = append(attachments, map[string]interface{}{
			"uuid": tpl.Uuid, "name": tpl.Name, "describe": tpl.Describe, "path": tpl.TempletePath,
		})
	}
	payload, _ := json.MarshalIndent(attachments, "", "  ")
	to := strings.TrimSpace(os.Getenv("FCXWEB_TASKPLAN_MAIL_TO"))
	if to == "" {
		if sec, err := config.AppConf(); err == nil && sec != nil {
			to = firstNonEmpty(sec.Key("taskplan_mail_to").String(), sec.Key("alarm_mail_to").String(), sec.Key("mail_to").String())
		}
	}
	if to == "" {
		return errors.New("未配置任务计划邮件收件人")
	}
	return alarm.SendMail(to, "FcxWeb 任务计划报表: "+plan.TaskName, string(payload))
}

// executeTaskPlanAction 按当前计划 task_content 路由动作（按前端/文档约定映射）。
func executeTaskPlanAction(ctx context.Context, plan *models.TaskPlanList, triggerType, actorUUID string) error {
	if plan == nil {
		return errors.New("任务计划为空")
	}
	if ctx == nil {
		ctx = context.Background()
	}
	switch plan.TaskContent {
	case 1:
		return backupDatabase()
	case 2:
		return setDeviceData(ctx, plan)
	case 3:
		return delHistoryData(plan.KeepHistoryDay)
	case 4:
		return delAlarmHistoryData(plan.KeepHistoryDay)
	case 5:
		return exportReportTemplete(ctx, plan)
	case 6:
		return execScriptTimely(ctx, plan, triggerType, actorUUID)
	case 7:
		return checkDirSizeForPlan(plan)
	case 8:
		return syncNTPTime()
	case 9:
		return exportSQLReportTemplete(ctx, plan)
	default:
		return fmt.Errorf("未知任务内容 task_content=%d: %s", plan.TaskContent, plan.TaskName)
	}
}

// loadPlansWithField 保留兼容读取辅助（执行路径不再使用，禁止扫描全表执行）。
func loadPlansWithField(column string) []models.TaskPlanList {
	db := models.EnsureDB()
	if db == nil {
		return nil
	}
	allowed := map[string]bool{
		"script_list": true, "report_templete_list": true, "sql_report_templete_list": true, "set_device_list": true,
	}
	if !allowed[column] {
		return nil
	}
	var plans []models.TaskPlanList
	if err := db.Where(column + " IS NOT NULL AND " + column + " <> ''").Find(&plans).Error; err != nil {
		log.Printf("[TaskPlan] 查询任务计划失败: %v", err)
		return nil
	}
	return plans
}

// parseScriptUUIDs 解析 JSON 数组或逗号/换行分隔的 UUID 列表。
func parseScriptUUIDs(raw string) []string {
	raw = strings.TrimSpace(raw)
	if raw == "" {
		return nil
	}
	var dsList []string
	if strings.HasPrefix(raw, "[") {
		if err := json.Unmarshal([]byte(raw), &dsList); err == nil {
			return dsList
		}
	}
	for _, dsValue := range strings.FieldsFunc(raw, func(payloadData rune) bool { return payloadData == ',' || payloadData == '\n' || payloadData == ';' }) {
		if text := strings.TrimSpace(dsValue); text != "" {
			dsList = append(dsList, text)
		}
	}
	return dsList
}

// ValidateTaskPlan 校验任务计划 cron、task_content 枚举及对应参数与项目归属。
func ValidateTaskPlan(plan *models.TaskPlanList, db *gorm.DB) error {
	if plan == nil {
		return errors.New("任务计划不能为空")
	}
	if err := ValidateCronExpression(plan.CronExpression); err != nil {
		return err
	}
	if plan.TaskContent < 1 || plan.TaskContent > 9 {
		return fmt.Errorf("非法 task_content: %d", plan.TaskContent)
	}
	if db == nil {
		db = models.EnsureDB()
	}
	switch plan.TaskContent {
	case 2:
		if _, err := parseSetDeviceList(plan.SetDeviceList); err != nil {
			return err
		}
	case 3, 4:
		if plan.KeepHistoryDay <= 0 {
			return errors.New("保留天数必须大于 0")
		}
	case 5:
		if err := validateTemplateRefs(db, plan, "report_templete_list", plan.ReportTempleteList); err != nil {
			return err
		}
	case 6:
		if err := validateScriptRefs(db, plan, plan.ScriptList); err != nil {
			return err
		}
	case 7:
		if plan.MaxDirSize <= 0 {
			return errors.New("视频容量阈值(max_dir_size)必须大于 0")
		}
		if plan.MinFileAge < 0 {
			return errors.New("视频保留天数(min_file_age)不能为负数")
		}
	case 9:
		if err := validateTemplateRefs(db, plan, "sql_report_templete_list", plan.SqlReportTempleteList); err != nil {
			return err
		}
	}
	return nil
}

func validateScriptRefs(db *gorm.DB, plan *models.TaskPlanList, raw string) error {
	ids := parseScriptUUIDs(raw)
	if len(ids) == 0 {
		return errors.New("script_list 不能为空")
	}
	if db == nil {
		return nil
	}
	for _, id := range ids {
		var script models.FcxWebScript
		query := db.Where("script_uuid = ?", id)
		if strings.TrimSpace(plan.ProjectUuid) != "" {
			query = query.Where("project_uuid = ?", plan.ProjectUuid)
		}
		if err := query.First(&script).Error; err != nil {
			return fmt.Errorf("脚本不存在或不属于当前项目: %s", id)
		}
	}
	return nil
}

func validateTemplateRefs(db *gorm.DB, plan *models.TaskPlanList, column, raw string) error {
	ids := parseScriptUUIDs(raw)
	if len(ids) == 0 {
		return fmt.Errorf("%s 不能为空", column)
	}
	if db == nil {
		return nil
	}
	for _, id := range ids {
		var err error
		switch column {
		case "sql_report_templete_list":
			var tpl models.SqlReportTemplete
			query := db.Where("uuid = ?", id)
			if strings.TrimSpace(plan.ProjectUuid) != "" {
				query = query.Where("project_uuid = ?", plan.ProjectUuid)
			}
			err = query.First(&tpl).Error
		default:
			var tpl models.ReportTemplete
			query := db.Where("uuid = ?", id)
			if strings.TrimSpace(plan.ProjectUuid) != "" {
				query = query.Where("project_uuid = ?", plan.ProjectUuid)
			}
			err = query.First(&tpl).Error
		}
		if err != nil {
			return fmt.Errorf("报表模板不存在或不属于当前项目: %s", id)
		}
	}
	return nil
}
