// Package controllers —— ISMServer 逆向还原（deviceLibraryCtl.go）。
// 设备库辅助：权限过滤、设备名清单、LVGL 运行时设备发现。
package controllers

import (
	"errors"
	"os"
	"path/filepath"
	"strings"

	"ISMServer/models"
)

// deviceAllowed 判断设备 uuid 是否在用户设备权限白名单内（空白名单表示全部允许）
func deviceAllowed(deviceUuid string, devicePermission string) bool {
	allowed := maintenanceJSONList(devicePermission)
	if len(allowed) == 0 {
		return true
	}
	for _, value := range allowed {
		if value == deviceUuid || value == "*" {
			return true
		}
	}
	return false
}

// deviceNames 提取设备列表的名称切片
func deviceNames(devices []*models.DevicesModel) []string {
	names := make([]string, 0, len(devices))
	for _, value := range devices {
		names = append(names, value.Name)
	}
	return names
}

// lvglRuntimeDevice LVGL 运行时设备条目
type lvglRuntimeDevice struct {
	Name string `json:"name"`
	Path string `json:"path"`
}

// discoverLVGLRuntimeDevices 扫描 data/lvgl 目录发现 LVGL 运行时设备配置
func discoverLVGLRuntimeDevices() []lvglRuntimeDevice {
	dir := filepath.Join("data", "lvgl")
	entries, err := os.ReadDir(dir)
	if err != nil {
		return nil
	}
	devices := make([]lvglRuntimeDevice, 0, len(entries))
	for _, value := range entries {
		if value.IsDir() || !strings.HasSuffix(value.Name(), ".json") {
			continue
		}
		devices = append(devices, lvglRuntimeDevice{
			Name: strings.TrimSuffix(value.Name(), ".json"),
			Path: filepath.ToSlash(filepath.Join(dir, value.Name())),
		})
	}
	return devices
}

// lvglRuntimeDevice 按名称在 data/lvgl 中查找单个 LVGL 运行时设备配置
func lvglRuntimeDeviceByName(name string) (lvglRuntimeDevice, bool) {
	for _, value := range discoverLVGLRuntimeDevices() {
		if value.Name == name {
			return value, true
		}
	}
	return lvglRuntimeDevice{}, false
}

// filterDeviceHistoryByPermission 按设备权限过滤历史记录数据的设备归属
func filterDeviceHistoryByPermission(rows []map[string]interface{}, devicePermission string) []map[string]interface{} {
	out := make([]map[string]interface{}, 0, len(rows))
	for _, row := range rows {
		uuid, _ := row["device_uuid"].(string)
		if deviceAllowed(uuid, devicePermission) {
			out = append(out, row)
		}
	}
	return out
}

// filterDeviceCHHistoryByPermission 按设备权限过滤通道（CH）历史数据
func filterDeviceCHHistoryByPermission(rows []map[string]interface{}, devicePermission string) []map[string]interface{} {
	return filterDeviceHistoryByPermission(rows, devicePermission)
}

// filterDeviceRealDataByPermission 按设备权限过滤实时数据
func filterDeviceRealDataByPermission(rows []*models.DeviceRealData, devicePermission string) []*models.DeviceRealData {
	out := make([]*models.DeviceRealData, 0, len(rows))
	for _, value := range rows {
		if deviceAllowed(value.DeviceUuid, devicePermission) {
			out = append(out, value)
		}
	}
	return out
}

// restartDeviceProtocolGather 重启指定设备的协议采集：置 monitor_list 采集开关翻转触发重连
func restartDeviceProtocolGather(deviceUuid string) error {
	if deviceUuid == "" {
		return errDeviceUuidEmpty
	}
	var count int64
	models.EnsureDB().Model(&models.MonitorList{}).Where("uuid = ?", deviceUuid).Count(&count)
	if count == 0 {
		return errDeviceNotFound
	}
	// 先停后启，触发协议层重连
	_ = models.SetDeviceEnable(deviceUuid, false)
	return models.SetDeviceEnable(deviceUuid, true)
}

// errDeviceUuidEmpty 设备 uuid 为空错误
var errDeviceUuidEmpty = errors.New("device_uuid 不能为空")

// errDeviceNotFound 设备不存在错误
var errDeviceNotFound = errors.New("设备不存在")
