// Package plugs —— FcxWeb 逆向还原（Gather.go）。
package plugs

import (
	"sync"

	"fcxweb/backend/internal/protocol/common"
)

// plugsGatherLifecycle 保护插件采集循环的可重入启停。
var plugsGatherLifecycle = struct {
	sync.Mutex
	running bool
	wg      sync.WaitGroup
}{}

// PlugsGatherStart 启动插件采集：拉起运行主循环（可重入）。
func PlugsGatherStart() {
	plugsGatherLifecycle.Lock()
	if plugsGatherLifecycle.running {
		plugsGatherLifecycle.Unlock()
		return
	}
	resetPlugsChan()
	plugsGatherLifecycle.running = true
	plugsGatherLifecycle.wg.Add(1)
	plugsGatherLifecycle.Unlock()
	GetManager().StartAll()
	go func() {
		defer plugsGatherLifecycle.wg.Done()
		defer func() {
			plugsGatherLifecycle.Lock()
			plugsGatherLifecycle.running = false
			plugsGatherLifecycle.Unlock()
		}()
		plugsRun()
	}()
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
