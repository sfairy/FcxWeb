// Package comli —— FcxWeb 逆向还原（Gather.go）。
package comli

import (
	"sync"
	"time"

	"fcxweb/backend/internal/models"
)

// comliGatherLifecycle 保护 COMLI 采集循环的可重入启停。
var comliGatherLifecycle = struct {
	sync.Mutex
	running bool
	wg      sync.WaitGroup
}{}

// COMLIGatherStart 启动 COMLI 采集：拉起逐设备采集线程（可重入）。
func COMLIGatherStart() {
	comliGatherLifecycle.Lock()
	if comliGatherLifecycle.running {
		comliGatherLifecycle.Unlock()
		return
	}
	comliCloseMu.Lock()
	select {
	case <-comliCloseSignal:
		comliCloseSignal = make(chan struct{})
	default:
	}
	comliCloseMu.Unlock()
	comliGatherLifecycle.running = true
	comliGatherLifecycle.wg.Add(1)
	comliGatherLifecycle.Unlock()
	go func() {
		defer comliGatherLifecycle.wg.Done()
		defer func() {
			comliGatherLifecycle.Lock()
			comliGatherLifecycle.running = false
			comliGatherLifecycle.Unlock()
		}()
		runCOMLIGather()
	}()
}

// runCOMLIGather 采集主循环。
func runCOMLIGather() {
	ticker := time.NewTicker(comliGatherInterval)
	defer ticker.Stop()
	for {
		select {
		case <-comliCloseSignal:
			comliClientMu.Lock()
			clients := make([]*Client, 0, len(comliClients))
			for _, gatherValue := range comliClients {
				clients = append(clients, gatherValue)
			}
			comliClients = map[string]*Client{}
			comliClientMu.Unlock()
			for _, currentGatherValue := range clients {
				_ = currentGatherValue.Close()
			}
			return
		case <-ticker.C:
			startEnabledCOMLIDevices()
		}
	}
}

// startEnabledCOMLIDevices 加载 COMLI 设备并逐台拉起采集线程（无地址列时跳过该设备）。
func startEnabledCOMLIDevices() {
	db := models.DB
	if db == nil {
		return
	}
	var points []models.ComliDevicesDataModel
	if err := db.Find(&points).Error; err != nil || len(points) == 0 {
		return
	}
	groups := map[int][]COMLINode{}
	for _, devicesValue := range points {
		groups[devicesValue.Station] = append(groups[devicesValue.Station], COMLINode{
			Station: devicesValue.Station,
			Table:   "comli",
			Offset:  devicesValue.Address,
			Count:   comliNodeCount(devicesValue),
		})
	}
	for station, nodes := range groups {
		devicesKey := itoaSigned(int16(station))
		comliClientMu.Lock()
		_, running := comliClients[devicesKey]
		comliClients[devicesKey] = NewClient("127.0.0.1:502")
		comliClientMu.Unlock()
		if running {
			continue
		}
		go runCOMLIDevice(devicesKey, "127.0.0.1:502", nodes, comliCloseSignal)
	}
}

// comliNodeCount 节点寄存器数量：按字符串长度折算字数，缺省 1。
func comliNodeCount(comliDevicesDataModel models.ComliDevicesDataModel) int {
	if comliDevicesDataModel.StringLength > 0 {
		return (comliDevicesDataModel.StringLength + 1) / 2
	}
	return 1
}
