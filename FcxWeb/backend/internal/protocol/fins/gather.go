// Package fins —— FcxWeb 逆向还原（Gather.go）。
package fins

import (
	"sync"
	"time"

	"fcxweb/backend/internal/models"
)

// finsGatherLifecycle 保护 FINS 采集循环的可重入启停。
var finsGatherLifecycle = struct {
	sync.Mutex
	running bool
	wg      sync.WaitGroup
}{}

// FinsGatherStart 启动 FINS 采集：拉起逐设备采集线程（可重入）。
func FinsGatherStart() {
	finsGatherLifecycle.Lock()
	if finsGatherLifecycle.running {
		finsGatherLifecycle.Unlock()
		return
	}
	finsCloseMu.Lock()
	select {
	case <-finsCloseSignal:
		finsCloseSignal = make(chan struct{})
	default:
	}
	finsCloseMu.Unlock()
	finsGatherLifecycle.running = true
	finsGatherLifecycle.wg.Add(1)
	finsGatherLifecycle.Unlock()
	go func() {
		defer finsGatherLifecycle.wg.Done()
		defer func() {
			finsGatherLifecycle.Lock()
			finsGatherLifecycle.running = false
			finsGatherLifecycle.Unlock()
		}()
		runFinsGather()
	}()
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
