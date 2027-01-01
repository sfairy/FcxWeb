// Package plugs —— ISMServer 逆向还原（Gather.go）。
package plugs

import (
	"sync"

	"fcxweb/backend/internal/protocol/common"
)

// plugsGatherOnce 保证采集循环只启动一次。
var plugsGatherOnce sync.Once

// PlugsGatherStart 启动插件采集：拉起运行主循环。
func PlugsGatherStart() {
	plugsGatherOnce.Do(func() {
		GetManager().StartAll()
		go plugsRun()
	})
}

// pushStaticPlugsDeviceOffline 推送静态插件设备离线状态。
func pushStaticPlugsDeviceOffline(deviceUUID string) {
	common.SetDeviceStatus(deviceUUID, false, "plugs: unavailable")
}

// pushStaticPlugsDeviceOnline 推送静态插件设备在线状态。
func pushStaticPlugsDeviceOnline(deviceUUID string) {
	common.SetDeviceStatus(deviceUUID, true, "")
}

// resetPlugsChan 复位插件关闭通道。
func resetPlugsChan() {
	plugsResetChan()
}

// staticPlugsDeviceUUID 静态插件设备标识：优先 UUID，回退插件 ID。
func staticPlugsDeviceUUID(uuid, pluginID string) string {
	if uuid != "" {
		return uuid
	}
	return pluginID
}
