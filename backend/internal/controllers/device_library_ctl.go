// Package controllers —— ISMServer 逆向还原（DeviceLibraryCtl.go）。
// 设备库辅助：HTTP 契约层，权限过滤与 LVGL 运行时设备发现在 service 包（device_Service.go）。
package controllers

import (
	"fcxweb/backend/internal/models"
	"fcxweb/backend/internal/service"
)

// deviceAllowed 判断设备 uuid 是否在用户设备权限白名单内（空白名单表示全部允许）
func deviceAllowed(deviceUuid string, devicePermission string) bool {
	return service.DevicePermissionAllows(deviceUuid, devicePermission)
}

// deviceNames 提取设备列表的名称切片
func deviceNames(devices []*models.DevicesModel) []string {
	names := make([]string, 0, len(devices))
	for _, deviceValue := range devices {
		names = append(names, deviceValue.Name)
	}
	return names
}

// lvglRuntimeDevice LVGL 运行时设备条目
type lvglRuntimeDevice = service.RuntimeDevice

// discoverLVGLRuntimeDevices 扫描 data/lvgl 目录发现 LVGL 运行时设备配置
func discoverLVGLRuntimeDevices() []lvglRuntimeDevice {
	return service.DiscoverRuntimeDevices()
}

// lvglRuntimeDeviceByName 按名称在 data/lvgl 中查找单个 LVGL 运行时设备配置
func lvglRuntimeDeviceByName(itemName string) (lvglRuntimeDevice, bool) {
	return service.RuntimeDeviceByName(itemName)
}

// filterDeviceHistoryByPermission 按设备权限过滤历史记录数据的设备归属
func filterDeviceHistoryByPermission(queryRows []map[string]interface{}, devicePermission string) []map[string]interface{} {
	return service.FilterHistoryRowsByPermission(queryRows, devicePermission)
}

// filterDeviceCHHistoryByPermission 按设备权限过滤通道（CH）历史数据
func filterDeviceCHHistoryByPermission(queryRows []map[string]interface{}, devicePermission string) []map[string]interface{} {
	return service.FilterHistoryRowsByPermission(queryRows, devicePermission)
}

// filterDeviceRealDataByPermission 按设备权限过滤实时数据
func filterDeviceRealDataByPermission(queryRows []*models.DeviceRealData, devicePermission string) []*models.DeviceRealData {
	return service.FilterRealDataByPermission(queryRows, devicePermission)
}

// restartDeviceProtocolGather 重启指定设备的协议采集：置 monitor_list 采集开关翻转触发重连
func restartDeviceProtocolGather(deviceUuid string) error {
	return service.RestartDeviceProtocolGather(deviceUuid)
}

// localDeviceStatuses 汇总项目内本地设备在线状态（按设备 uuid 映射状态文本）。
func localDeviceStatuses(projectUuid string, devices []*models.DevicesModel) map[string]string {
	statuses := make(map[string]string, len(devices))
	for _, device := range devices {
		if device == nil {
			continue
		}
		if projectUuid != "" && device.ProjectUuid != projectUuid {
			continue
		}
		status := "offline"
		if device.Type == 0 {
			status = "online"
		}
		statuses[device.Uuid] = status
	}
	return statuses
}
