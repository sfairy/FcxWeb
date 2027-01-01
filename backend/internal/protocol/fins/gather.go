// Package fins —— ISMServer 逆向还原（Gather.go）。
package fins

import (
	"sync"
	"time"

	"fcxweb/backend/internal/models"
)

// finsGatherOnce 保证采集循环只启动一次。
var finsGatherOnce sync.Once

// FinsGatherStart 启动 FINS 采集：拉起逐设备采集线程。
func FinsGatherStart() {
	finsGatherOnce.Do(func() {
		go runFinsGather()
	})
}

// runFinsGather 采集主循环：加载启用设备并逐台拉起采集线程。
func runFinsGather() {
	interval := finsPollingInterval()
	if interval <= 0 {
		interval = finsGatherInterval
	}
	ticker := time.NewTicker(interval)
	defer ticker.Stop()
	for {
		select {
		case <-finsCloseSignal:
			closeFinsChan()
			return
		case <-ticker.C:
			startEnabledFinsDevices()
		}
	}
}

// startEnabledFinsDevices 加载启用的 FINS 设备并逐台拉起采集线程。
func startEnabledFinsDevices() {
	db := models.DB
	if db == nil {
		return
	}
	var points []models.FinsDevicesDataModel
	if err := db.Find(&points).Error; err != nil || len(points) == 0 {
		return
	}
	// 按设备分组拉起采集线程（无设备地址列时按 uuid 分组，走本机回环）。
	groups := map[string][]finsPoint{}
	for _, devicesValue := range points {
		groups[devicesValue.Uuid] = append(groups[devicesValue.Uuid], finsPoint{
			DeviceUUID: devicesValue.Uuid,
			PointUUID:  devicesValue.Uuid,
			Area:       finsAreaDM,
			Offset:     devicesValue.Address,
			Words:      maxInt(devicesValue.WordCount, 1),
		})
	}
	for devicesKey, pts := range groups {
		finsClientMu.Lock()
		_, running := finsClients[devicesKey]
		finsClients[devicesKey] = NewClient()
		finsClientMu.Unlock()
		if running {
			continue
		}
		go runFinsDevice(devicesKey, finsDefaultPLCAddr, pts, finsCloseSignal)
	}
}

// maxInt 返回较大值。
func maxInt(count, currentCount int) int {
	if count > currentCount {
		return count
	}
	return currentCount
}
