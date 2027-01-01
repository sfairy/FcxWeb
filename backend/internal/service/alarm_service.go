// Package service —— ISMServer 业务编排层。
//
// Task 5 分层：把控制器里的纯业务逻辑（权限过滤、编排、状态流转）从 controllers
// 包下沉到本包，控制器只保留 HTTP 契约（路由动作、请求解析、响应写出）。
// 本文件承载报警查询与权限过滤编排；判定规则与 models 保持逐行一致。
package service

import (
	"encoding/json"
	"strings"

	"fcxweb/backend/internal/models"
	opsrepo "fcxweb/backend/internal/repository/ops"
)

// PermissionList 尝试把权限字符串按 JSON 数组解析为 []string（失败返回 nil）
func PermissionList(text string) []string {
	text = strings.TrimSpace(text)
	if text == "" {
		return nil
	}
	var permissionList []string
	if err := json.Unmarshal([]byte(text), &permissionList); err != nil {
		return nil
	}
	return permissionList
}

// AlarmQuerySummary AI 帮助报警查询结果：当前报警计数与最近报警摘要
type AlarmQuerySummary struct {
	CurrentCount int      `json:"current_count"`
	Recent       []string `json:"recent"`
}

// ExecuteAlarmQuery 执行报警查询：按项目返回当前报警计数与最近报警摘要（最多 10 条）
func ExecuteAlarmQuery(projectUuid string) AlarmQuerySummary {
	alarms, _ := opsrepo.GetCurrentAlarmList(projectUuid)
	summary := AlarmQuerySummary{CurrentCount: len(alarms), Recent: make([]string, 0, len(alarms))}
	for i, alarmValue := range alarms {
		if i >= 10 {
			break
		}
		summary.Recent = append(summary.Recent, alarmValue.AlarmMessage)
	}
	return summary
}

// DevicePermissionAllows 判断设备 uuid 是否在用户设备权限白名单内（空白名单表示全部允许）
func DevicePermissionAllows(deviceUuid, devicePermission string) bool {
	allowed := PermissionList(devicePermission)
	if len(allowed) == 0 {
		return true
	}
	for _, allowsValue := range allowed {
		if allowsValue == deviceUuid || allowsValue == "*" {
			return true
		}
	}
	return false
}

// FilterDevicesAlarmByPermission 按设备权限过滤设备报警记录
func FilterDevicesAlarmByPermission(alarms []*models.DevicesAlarmList, devicePermission string) []*models.DevicesAlarmList {
	out := make([]*models.DevicesAlarmList, 0, len(alarms))
	for _, permissionValue := range alarms {
		if DevicePermissionAllows(permissionValue.DeviceUuid, devicePermission) {
			out = append(out, permissionValue)
		}
	}
	return out
}

// FilterVideoAlarmByProject 按项目过滤视频报警记录（视频报警无设备权限维度，按项目归属放行）
func FilterVideoAlarmByProject(dataRecords []*models.VideoAlarmRecords, projectUuid string) []*models.VideoAlarmRecords {
	out := make([]*models.VideoAlarmRecords, 0, len(dataRecords))
	for _, projectValue := range dataRecords {
		if projectUuid == "" || projectValue.ProjectUuid == projectUuid {
			out = append(out, projectValue)
		}
	}
	return out
}
