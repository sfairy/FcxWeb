// Package controllers —— ISMServer 逆向还原（alarmCtl.go）。
// 报警查询辅助：AI 帮助查询与权限过滤。
package controllers

import (
	"ISMServer/models"
)

// aiHelpExecuteAlarmQuery 执行 AI 帮助报警查询：按项目返回当前报警计数与最近报警摘要
func aiHelpExecuteAlarmQuery(projectUuid string) map[string]interface{} {
	alarms, _ := models.GetCurrentAlarmList(projectUuid)
	result := map[string]interface{}{
		"current_count": len(alarms),
		"recent":        make([]string, 0, len(alarms)),
	}
	recent := result["recent"].([]string)
	for i, value := range alarms {
		if i >= 10 {
			break
		}
		recent = append(recent, value.AlarmMessage)
	}
	result["recent"] = recent
	return result
}

// filterDeviceAlarmByPermission 按设备权限过滤设备报警记录
func filterDeviceAlarmByPermission(alarms []*models.DevicesAlarmList, devicePermission string) []*models.DevicesAlarmList {
	out := make([]*models.DevicesAlarmList, 0, len(alarms))
	for _, value := range alarms {
		if deviceAllowed(value.DeviceUuid, devicePermission) {
			out = append(out, value)
		}
	}
	return out
}

// filterVideoAlarmByPermission 按项目过滤视频报警记录（视频报警无设备权限维度，按项目归属放行）
func filterVideoAlarmByPermission(records []*models.VideoAlarmRecords, projectUuid string) []*models.VideoAlarmRecords {
	out := make([]*models.VideoAlarmRecords, 0, len(records))
	for _, value := range records {
		if projectUuid == "" || value.ProjectUuid == projectUuid {
			out = append(out, value)
		}
	}
	return out
}
