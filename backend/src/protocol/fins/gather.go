// Package fins —— ISMServer 逆向还原（gather.go）。
package fins

import (
	"sync"
	"time"

	"ISMServer/models"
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
	for _, value := range points {
		groups[value.Uuid] = append(groups[value.Uuid], finsPoint{
			DeviceUUID: value.Uuid,
			PointUUID:  value.Uuid,
			Area:       finsAreaDM,
			Offset:     value.Address,
			Words:      maxInt(value.WordCount, 1),
		})
	}
	for key, pts := range groups {
		finsClientMu.Lock()
		_, running := finsClients[key]
		finsClients[key] = NewClient()
		finsClientMu.Unlock()
		if running {
			continue
		}
		go runFinsDevice(key, finsDefaultPLCAddr, pts, finsCloseSignal)
	}
}

// maxInt 返回较大值。
func maxInt(count, count2 int) int {
	if count > count2 {
		return count
	}
	return count2
}
