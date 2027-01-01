// Package controllers —— ISMServer 逆向还原（AlarmCtl.go）。
// 报警查询辅助：HTTP 契约层，业务编排在 service 包（alarm_Service.go）。
package controllers

import (
	"fcxweb/backend/internal/models"
	"fcxweb/backend/internal/service"
)

// aiHelpExecuteAlarmQuery 执行 AI 帮助报警查询：按项目返回当前报警计数与最近报警摘要
func aiHelpExecuteAlarmQuery(projectUuid string) map[string]interface{} {
	summary := service.ExecuteAlarmQuery(projectUuid)
	return map[string]interface{}{
		"current_count": summary.CurrentCount,
		"recent":        summary.Recent,
	}
}

// filterDeviceAlarmByPermission 按设备权限过滤设备报警记录
func filterDeviceAlarmByPermission(alarms []*models.DevicesAlarmList, devicePermission string) []*models.DevicesAlarmList {
	return service.FilterDevicesAlarmByPermission(alarms, devicePermission)
}

// filterVideoAlarmByPermission 按项目过滤视频报警记录（视频报警无设备权限维度，按项目归属放行）
func filterVideoAlarmByPermission(dataRecords []*models.VideoAlarmRecords, projectUuid string) []*models.VideoAlarmRecords {
	return service.FilterVideoAlarmByProject(dataRecords, projectUuid)
}
