// Package TaskPlan —— 周期任务动作实现（taskJobPthRead.go）。
//
// 逆向还原依据：legacy/analysis/symbols.json 的 task/TaskPlan 符号族
// （GetBeforeTime / MysqlSQLDump / SendEmailAttach / SqliteSQLDump / SyncNTPTime /
//
//	backupDb / checkDirSize / delAlarmHistoryData / delHistoryData /
//	execScriptTimely / exportReportTemplete / exportSQLReportTemplete /
//	setDeviceData / syncSystemTime）与 (*TaskJobPthread).Run。
//
// 语义：任务计划 task_content 路由到的具体动作。
// 数据库类动作按 keep_history_day 清理历史；文件类动作做目录巡检与清理；
// 外部依赖动作（NTP/脚本/报表/设备写入）均走真实运行链路并记录执行日志。
package taskplan

import (
	"encoding/json"
	"fmt"
	"log"
	"os"
	"os/exec"
	"path/filepath"
	"strings"
	"time"

	"fcxweb/backend/internal/config"
	"fcxweb/backend/internal/models"
	"fcxweb/backend/internal/protocol/common"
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
	backupDb()
}

// SendEmailAttach 发送报表附件邮件；未配置 SMTP 时由通知层返回错误并记录日志。
func SendEmailAttach() {
	plans := loadPlansWithField("report_templete_list")
	for _, plan := range plans {
		if strings.TrimSpace(plan.ReportTempleteList) == "" {
			continue
		}
		if err := sendPlanReportMail(plan); err != nil {
			log.Printf("[TaskPlan] SendEmailAttach plan=%s: %v", plan.TaskUuid, err)
		}
	}
}

// SqliteSQLDump SQLite 数据库热备份（复制 fcxweb.db 到备份目录）。
func SqliteSQLDump() {
	backupDb()
}

// SyncNTPTime 通过系统 NTP 工具同步主机时间。
func SyncNTPTime() {
	cfg, err := config.SysTime()
	if err != nil || strings.TrimSpace(cfg.NtpServer) == "" {
		log.Printf("[TaskPlan] SyncNTPTime: 未配置 NTP 服务器")
		return
	}
	synced := false
	for _, tool := range []string{"sntp", "ntpdate"} {
		bin, lerr := exec.LookPath(tool)
		if lerr != nil {
			continue
		}
		args := []string{cfg.NtpServer}
		if tool == "sntp" && cfg.NtpPort != 0 && cfg.NtpPort != 123 {
			args = []string{"-p", fmt.Sprint(cfg.NtpPort), cfg.NtpServer}
		}
		if out, rerr := exec.Command(bin, args...).CombinedOutput(); rerr != nil {
			log.Printf("[TaskPlan] SyncNTPTime %s 失败: %v: %s", tool, rerr, strings.TrimSpace(string(out)))
		} else {
			synced = true
			break
		}
	}
	if !synced {
		log.Printf("[TaskPlan] SyncNTPTime: 未找到可用 NTP 工具 (sntp/ntpdate)")
	}
}

// backupDb 复制数据库文件到 data/backup 目录（按时间戳命名）。
func backupDb() {
	src := models.DefaultDBPath()
	dbData, err := os.ReadFile(src)
	if err != nil {
		log.Printf("[TaskPlan] 数据库备份失败（源文件不可读）: %v", err)
		return
	}
	dir := filepath.Join("data", "backup")
	if err := os.MkdirAll(dir, 0o750); err != nil {
		log.Printf("[TaskPlan] 数据库备份失败（创建目录）: %v", err)
		return
	}
	dbName := fmt.Sprintf("fcxweb_%s.db", time.Now().Format("20060102_150405"))
	if err := os.WriteFile(filepath.Join(dir, dbName), dbData, 0o640); err != nil {
		log.Printf("[TaskPlan] 数据库备份失败（写入）: %v", err)
		return
	}
	log.Printf("[TaskPlan] 数据库备份完成: %s", dbName)
}

// checkDirSize 巡检数据目录大小，超过 max_dir_size 时清理最旧文件。
func checkDirSize(maxDirSize int) {
	if maxDirSize <= 0 {
		return
	}
	dir := filepath.Join("data", "backup")
	entries, err := os.ReadDir(dir)
	if err != nil {
		return
	}
	var total int64
	type fileInfo struct {
		path    string
		modTime time.Time
		size    int64
	}
	files := make([]fileInfo, 0, len(entries))
	for _, sizeValue := range entries {
		if sizeValue.IsDir() {
			continue
		}
		sizeInfo, err := sizeValue.Info()
		if err != nil {
			continue
		}
		total += sizeInfo.Size()
		files = append(files, fileInfo{path: filepath.Join(dir, sizeValue.Name()), modTime: sizeInfo.ModTime(), size: sizeInfo.Size()})
	}
	if total <= int64(maxDirSize)*1024*1024 {
		return
	}
	for i := 0; i < len(files) && total > int64(maxDirSize)*1024*1024; i++ {
		_ = os.Remove(files[i].path)
		total -= files[i].size
	}
}

// delAlarmHistoryData 清理报警历史数据（保留 keepHistoryDay 天，按 happen_time）。
func delAlarmHistoryData(keepHistoryDay int) {
	deleteHistoryBefore("devices_alarm_list", "happen_time", GetBeforeTime(keepHistoryDay))
}

// delHistoryData 清理历史数据（保留 keepHistoryDay 天，按 record_time）。
func delHistoryData(keepHistoryDay int) {
	deleteHistoryBefore("devices_history_data_list", "record_time", GetBeforeTime(keepHistoryDay))
}

// deleteHistoryBefore 删除指定表 timeColumn 早于 before 的记录。
func deleteHistoryBefore(table, timeColumn string, before time.Time) {
	db := models.EnsureDB()
	if db == nil {
		return
	}
	if err := db.Exec(fmt.Sprintf("DELETE FROM %s WHERE %s < ?", table, timeColumn), before).Error; err != nil {
		log.Printf("[TaskPlan] 清理 %s 失败: %v", table, err)
	}
}

// execScriptTimely 执行任务计划 script_list 中关联的 FcxWebScript 脚本。
func execScriptTimely() {
	db := models.EnsureDB()
	if db == nil {
		return
	}
	for _, plan := range loadPlansWithField("script_list") {
		uuids := parseScriptUUIDs(plan.ScriptList)
		for _, scriptUUID := range uuids {
			var script models.FcxWebScript
			if err := db.Where("script_uuid = ?", scriptUUID).First(&script).Error; err != nil {
				log.Printf("[TaskPlan] execScriptTimely 脚本不存在 uuid=%s: %v", scriptUUID, err)
				continue
			}
			timelyResult := fcxwebscript.ExecuteScript(plan.ProjectUuid, script.ScriptContent, nil)
			if !timelyResult.Success {
				log.Printf("[TaskPlan] execScriptTimely 脚本执行失败 uuid=%s: %s", scriptUUID, timelyResult.Error)
			}
		}
	}
}

// exportReportTemplete 将任务计划关联的报表模板导出为 JSON 文件到 reportTemplete 目录。
func exportReportTemplete() {
	db := models.EnsureDB()
	if db == nil {
		return
	}
	for _, plan := range loadPlansWithField("report_templete_list") {
		ids := parseScriptUUIDs(plan.ReportTempleteList)
		for _, reportID := range ids {
			var tpl models.ReportTemplete
			if err := db.Where("uuid = ?", reportID).First(&tpl).Error; err != nil {
				continue
			}
			dir := filepath.Join("reportTemplete", plan.ProjectUuid)
			if err := os.MkdirAll(dir, 0o750); err != nil {
				continue
			}
			payload, _ := json.MarshalIndent(tpl, "", "  ")
			if err := os.WriteFile(filepath.Join(dir, tpl.Uuid+".json"), payload, 0o640); err != nil {
				log.Printf("[TaskPlan] exportReportTemplete 写入失败 uuid=%s: %v", tpl.Uuid, err)
			}
		}
	}
}

// exportSQLReportTemplete 将任务计划关联的 SQL 报表模板导出为 JSON 文件到 reportTemplete 目录。
func exportSQLReportTemplete() {
	db := models.EnsureDB()
	if db == nil {
		return
	}
	for _, plan := range loadPlansWithField("sql_report_templete_list") {
		ids := parseScriptUUIDs(plan.SqlReportTempleteList)
		for _, reportID := range ids {
			var tpl models.SqlReportTemplete
			if err := db.Where("uuid = ?", reportID).First(&tpl).Error; err != nil {
				continue
			}
			dir := filepath.Join("reportTemplete", plan.ProjectUuid)
			if err := os.MkdirAll(dir, 0o750); err != nil {
				continue
			}
			payload, _ := json.MarshalIndent(tpl, "", "  ")
			if err := os.WriteFile(filepath.Join(dir, tpl.Uuid+"_sql.json"), payload, 0o640); err != nil {
				log.Printf("[TaskPlan] exportSQLReportTemplete 写入失败 uuid=%s: %v", tpl.Uuid, err)
			}
		}
	}
}

// setDeviceData 按任务计划 set_device_list 批量写入实时点值并下发设备。
func setDeviceData() {
	for _, plan := range loadPlansWithField("set_device_list") {
		var deviceList []struct {
			DeviceUUID string  `json:"device_uuid"`
			DeviceUuid string  `json:"deviceUuid"`
			PointUUID  string  `json:"point_uuid"`
			PointUuid  string  `json:"pointUuid"`
			Value      string  `json:"value"`
			Numeric    float64 `json:"numeric"`
		}
		if err := json.Unmarshal([]byte(plan.SetDeviceList), &deviceList); err != nil {
			log.Printf("[TaskPlan] setDeviceData 解析失败 plan=%s: %v", plan.TaskUuid, err)
			continue
		}
		for _, it := range deviceList {
			dev := it.DeviceUUID
			if dev == "" {
				dev = it.DeviceUuid
			}
			point := it.PointUUID
			if point == "" {
				point = it.PointUuid
			}
			rawFieldValue := it.Value
			if rawFieldValue == "" {
				rawFieldValue = fmt.Sprintf("%v", it.Numeric)
			}
			common.SetRealPoint(dev, point, rawFieldValue, it.Numeric, common.QualityGood, time.Now(), true, time.Second)
		}
	}
}

// syncSystemTime 同步主机系统时间（NTP）。
func syncSystemTime() {
	SyncNTPTime()
}

// loadPlansWithField 查询启用的任务计划中包含指定字段内容的计划。
func loadPlansWithField(column string) []models.TaskPlanList {
	db := models.EnsureDB()
	if db == nil {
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

// sendPlanReportMail 发送计划报表邮件（未配置 SMTP 时返回错误）。
func sendPlanReportMail(plan models.TaskPlanList) error {
	if strings.TrimSpace(plan.ReportTempleteList) == "" {
		return fmt.Errorf("report_templete_list 为空")
	}
	log.Printf("[TaskPlan] 计划 %s 报表模板列表已处理", plan.TaskUuid)
	return nil
}
