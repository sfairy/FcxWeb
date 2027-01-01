// Package service —— ISMServer 业务编排层。
//
// Task 5 分层：把控制器里的纯业务逻辑（权限过滤、编排、状态流转）从 controllers
// 包下沉到本包，控制器只保留 HTTP 契约（路由动作、请求解析、响应写出）。
// 本文件承载 LVGL 运行时设备发现与设备协议采集重启编排。
package service

import (
	"os"
	"path/filepath"
	"strings"

	"fcxweb/backend/internal/models"
	devicerepo "fcxweb/backend/internal/repository/device"
)

// ErrDeviceUUIDEmpty 设备 uuid 为空错误
var ErrDeviceUUIDEmpty = &ServiceError{Message: "device_uuid 不能为空"}

// ErrDeviceNotFound 设备不存在错误
var ErrDeviceNotFound = &ServiceError{Message: "设备不存在"}

// ServiceError 业务层错误（携带对外可读信息，HTTP 语义由控制器决定）
type ServiceError struct {
	Message string
}

func (err *ServiceError) Error() string {
	return err.Message
}

// RuntimeDevice LVGL 运行时设备条目
type RuntimeDevice struct {
	Name string `json:"name"`
	Path string `json:"path"`
}

// DiscoverRuntimeDevices 扫描 data/lvgl 目录发现 LVGL 运行时设备配置
func DiscoverRuntimeDevices() []RuntimeDevice {
	dir := filepath.Join("data", "lvgl")
	entries, err := os.ReadDir(dir)
	if err != nil {
		return nil
	}
	devices := make([]RuntimeDevice, 0, len(entries))
	for _, devicesValue := range entries {
		if devicesValue.IsDir() || !strings.HasSuffix(devicesValue.Name(), ".json") {
			continue
		}
		devices = append(devices, RuntimeDevice{
			Name: strings.TrimSuffix(devicesValue.Name(), ".json"),
			Path: filepath.ToSlash(filepath.Join(dir, devicesValue.Name())),
		})
	}
	return devices
}

// RuntimeDeviceByName 按名称在 data/lvgl 中查找单个 LVGL 运行时设备配置
func RuntimeDeviceByName(itemName string) (RuntimeDevice, bool) {
	for _, deviceValue := range DiscoverRuntimeDevices() {
		if deviceValue.Name == itemName {
			return deviceValue, true
		}
	}
	return RuntimeDevice{}, false
}

// FilterHistoryRowsByPermission 按设备权限过滤历史记录数据的设备归属
func FilterHistoryRowsByPermission(queryRows []map[string]interface{}, devicePermission string) []map[string]interface{} {
	out := make([]map[string]interface{}, 0, len(queryRows))
	for _, historyRow := range queryRows {
		uuid, _ := historyRow["device_uuid"].(string)
		if DevicePermissionAllows(uuid, devicePermission) {
			out = append(out, historyRow)
		}
	}
	return out
}

// FilterRealDataByPermission 按设备权限过滤实时数据
func FilterRealDataByPermission(queryRows []*models.DeviceRealData, devicePermission string) []*models.DeviceRealData {
	out := make([]*models.DeviceRealData, 0, len(queryRows))
	for _, permissionValue := range queryRows {
		if DevicePermissionAllows(permissionValue.DeviceUuid, devicePermission) {
			out = append(out, permissionValue)
		}
	}
	return out
}

// RestartDeviceProtocolGather 重启指定设备的协议采集：先停后启触发协议层重连。
// models.SetDeviceEnable 的 Update 对不存在设备返回 ErrRecordNotFound，据此判定设备缺失，
// 避免在 service 层直连 gorm。
func RestartDeviceProtocolGather(deviceUuid string) error {
	if deviceUuid == "" {
		return ErrDeviceUUIDEmpty
	}
	if err := devicerepo.SetDeviceEnable(deviceUuid, false); err != nil {
		return ErrDeviceNotFound
	}
	return devicerepo.SetDeviceEnable(deviceUuid, true)
}
