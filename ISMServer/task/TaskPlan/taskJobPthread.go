// Package TaskPlan —— 周期任务动作实现（taskJobPthread.go）。
//
// 逆向还原依据：analysis/symbols.json 的 task/TaskPlan 符号族
// （GetBeforeTime / MysqlSQLDump / SendEmailAttach / SqliteSQLDump / SyncNTPTime /
//
//	backupDb / checkDirSize / delAlarmHistoryData / delHistoryData /
//	execScriptTimely / exportReportTemplete / exportSQLReportTemplete /
//	setDeviceData / syncSystemTime）与 (*TaskJobPthread).Run。
//
// 语义：任务计划 task_content 路由到的具体动作。
// 数据库类动作按 keep_history_day 清理历史；文件类动作做目录巡检与清理；
// 无真机/外部依赖的动作只落日志。
package TaskPlan

import (
	"fmt"
	"log"
	"os"
	"path/filepath"
	"time"

	"ISMServer/models"
)

// TaskJobPthread 任务动作载体（Run 按内容执行一次动作）。
type TaskJobPthread struct{}

// Run 执行一次任务动作（当前用于日志占位，实际路由在 runTaskPlan）。
func (j *TaskJobPthread) Run(plan *models.TaskPlanList) {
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

// MysqlSQLDump MySQL 数据库备份（无外部 MySQL 环境时仅记录日志）。
func MysqlSQLDump() {
	log.Printf("[TaskPlan] MysqlSQLDump: 当前部署使用 SQLite，跳过 MySQL 备份")
}

// SendEmailAttach 发送带附件的邮件通知（无邮件服务时仅记录日志）。
func SendEmailAttach() {
	log.Printf("[TaskPlan] SendEmailAttach: 邮件服务未配置，跳过发送")
}

// SqliteSQLDump SQLite 数据库热备份（复制 ism.db 到备份目录）。
func SqliteSQLDump() {
	backupDb()
}

// SyncNTPTime NTP 时间同步（无 NTP 客户端时仅记录日志）。
func SyncNTPTime() {
	log.Printf("[TaskPlan] SyncNTPTime: NTP 同步未启用")
}

// backupDb 复制数据库文件到 data/backup 目录（按时间戳命名）。
func backupDb() {
	src := models.DefaultDBPath()
	data, err := os.ReadFile(src)
	if err != nil {
		log.Printf("[TaskPlan] 数据库备份失败（源文件不可读）: %v", err)
		return
	}
	dir := filepath.Join("data", "backup")
	if err := os.MkdirAll(dir, 0o750); err != nil {
		log.Printf("[TaskPlan] 数据库备份失败（创建目录）: %v", err)
		return
	}
	name := fmt.Sprintf("ism_%s.db", time.Now().Format("20060102_150405"))
	if err := os.WriteFile(filepath.Join(dir, name), data, 0o640); err != nil {
		log.Printf("[TaskPlan] 数据库备份失败（写入）: %v", err)
		return
	}
	log.Printf("[TaskPlan] 数据库备份完成: %s", name)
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
	for _, e := range entries {
		if e.IsDir() {
			continue
		}
		info, err := e.Info()
		if err != nil {
			continue
		}
		total += info.Size()
		files = append(files, fileInfo{path: filepath.Join(dir, e.Name()), modTime: info.ModTime(), size: info.Size()})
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

// execScriptTimely 按时执行任务计划 script_list 中的脚本（无脚本运行时环境时仅记录日志）。
func execScriptTimely() {
	log.Printf("[TaskPlan] execScriptTimely: 脚本执行环境未启用")
}

// exportReportTemplete 导出报表模板（无报表引擎时仅记录日志）。
func exportReportTemplete() {
	log.Printf("[TaskPlan] exportReportTemplete: 报表导出未启用")
}

// exportSQLReportTemplete 导出 SQL 报表模板（无报表引擎时仅记录日志）。
func exportSQLReportTemplete() {
	log.Printf("[TaskPlan] exportSQLReportTemplete: SQL 报表导出未启用")
}

// setDeviceData 按 set_device_list 批量下发点位设置（无真机时仅记录日志）。
func setDeviceData() {
	log.Printf("[TaskPlan] setDeviceData: 设备下发通道未启用")
}

// syncSystemTime 同步系统时间到设备（无真机时仅记录日志）。
func syncSystemTime() {
	log.Printf("[TaskPlan] syncSystemTime: 设备时间同步未启用")
}
