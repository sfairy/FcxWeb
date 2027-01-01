// Package controllers —— ISMServer 逆向还原（ProjectHistory.go）。
// 项目历史数据导出/还原辅助：关系表历史收集与主记录写入。
// 数据访问全部委托 service/repository，控制器仅保留流程编排。
package controllers

import (
	"fmt"
	"strings"

	"fcxweb/backend/internal/models"
	"fcxweb/backend/internal/service"
)

// projectHistoryTableList 参与项目历史导出的关系表清单
var projectHistoryTableList = []string{
	"devices_model", "monitor_list", "flow_definition", "task_plan_list",
	"report_templete", "sql_report_templete", "system_data_templete",
	"system_data_interface", "data_recipe", "data_recipe_version",
	"project_menu_config", "roles_list", "static_data", "custom_data",
}

// projectHistoryTables 返回当前数据库中实际存在的项目历史导出表清单。
func projectHistoryTables() []string {
	return service.ProjectHistoryTables(projectHistoryTableList)
}

// projectHistoryTableName 返回项目历史数据表名（按表名生成快照表名）
func projectHistoryTableName(table string) string {
	return "history_" + strings.TrimPrefix(table, "history_")
}

// appendProjectHistoryExportError 向导出错误清单追加错误
func appendProjectHistoryExportError(errs *[]string, table string, err error) {
	if err != nil {
		*errs = append(*errs, fmt.Sprintf("导出表 %s 失败: %v", table, err))
	}
}

// collectProjectHistoryData 收集项目历史数据：逐表读取行并写入快照表
func collectProjectHistoryData(projectUuid string) ([]string, int) {
	errs := make([]string, 0)
	total := 0
	for _, table := range projectHistoryTables() {
		historyRows := service.LoadProjectRows(table, projectUuid)
		if len(historyRows) == 0 {
			continue
		}
		snapshot := projectHistoryTableName(table)
		for _, historyRow := range historyRows {
			historyRow["project_uuid"] = projectUuid
			if err := service.InsertTableRow(snapshot, historyRow); err != nil {
				appendProjectHistoryExportError(&errs, snapshot, err)
				continue
			}
			total++
		}
	}
	return errs, total
}

// collectRelationalProjectHistory 收集关系型历史：仅导出含 project_uuid 列的表行数统计
func collectRelationalProjectHistory(projectUuid string) map[string]int {
	stats := make(map[string]int)
	for _, table := range projectHistoryTables() {
		count := service.CountRowsWhere(table, "project_uuid = ? AND deleted_at IS NULL", projectUuid)
		if count > 0 {
			stats[table] = int(count)
		}
	}
	return stats
}

// insertMainProjectHistory 写入项目历史主记录（system_journal，journal_type=3 历史归档）
func insertMainProjectHistory(projectUuid, operator string, tables int, queryRows int) {
	content := fmt.Sprintf("项目历史归档完成：项目 %s，%d 张表 %d 行", projectUuid, tables, queryRows)
	systemJournal := &models.SystemJournal{
		Content:     content,
		JournalType: 3,
		Operator:    operator,
		UserName:    operator,
		ProjectUuid: projectUuid,
	}
	_ = service.WriteJournalModel(systemJournal)
}

// restoreExternalProjectHistory 从外部快照表还原项目历史数据到业务表
func restoreExternalProjectHistory(projectUuid string) ([]string, error) {
	errs := make([]string, 0)
	for _, table := range projectHistoryTables() {
		snapshot := projectHistoryTableName(table)
		if !service.TableExists(snapshot) {
			continue
		}
		historyRows := service.LoadProjectRows(snapshot, projectUuid)
		for _, historyRow := range historyRows {
			if err := service.InsertTableRow(table, historyRow); err != nil {
				appendProjectHistoryExportError(&errs, table, err)
			}
		}
	}
	if len(errs) > 0 {
		return errs, fmt.Errorf("还原完成但存在 %d 条错误", len(errs))
	}
	return errs, nil
}
