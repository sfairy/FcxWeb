// Package dlt645 —— ISMServer 逆向还原（Dlt645Protocol.go）。
//
// 依据 legacy/analysis/symbols.json：DLT645Ctl 提供设备初始化、TCP 客户端连接、
// 分组设备状态、点表采集与报警/历史数据处理。
//
// DL/T 645-2007 协议要点（详见 Dlt645pack.go）：
//
//	帧: 68H + 地址(6 字节反序 BCD) + 68H + 控制码 + 数据长度 + 数据(加 0x33) + CS + 16H
//	控制码: 0x11 读、0x14 写、0x01/0x02 广播校时/冻结等
//	数据标识 DI: 3 字节，低在前
package dlt645

import (
	"errors"
	"sync"
	"time"
)

// DLT645Ctl 为 DL/T645 协议控制器。
type DLT645Ctl struct {
	mu       sync.Mutex
	Devices  map[string]*DLT645DeviceInfo
	Groups   map[string]*dlt645GroupStatus
	RealData map[string]float64
	Clients  map[string]*dlt645Client
}

// DLT645DeviceInfo 为一个电表信息。
type DLT645DeviceInfo struct {
	Name      string
	Addr      string // 12 位 BCD 表号
	Baud      int
	Group     string
	Points    []dlt645Point
	LastAt    time.Time
	Online    bool
	Direction byte
}

// dlt645Point 为一个数据项。
type dlt645Point struct {
	DI    [3]byte // 数据标识，按低字节在前顺序存储
	Key   string
	Scale float64
	Type  byte
}

// dlt645GroupStatus 为一个 TCP 分组（多台表共用一条链路）状态。
type dlt645GroupStatus struct {
	Name     string
	Conn     string
	Devices  []string
	Online   bool
	LastAt   time.Time
	Selected string
}

// dlt645Client 为一个到电表的会话客户端。
type dlt645Client struct {
	mu     sync.Mutex
	Addr   string
	Conn   string
	LastAt time.Time
	Fail   int
}

// 数据类型标识
const (
	dlt645TypeFloat = 1
	dlt645TypeInt   = 2
	dlt645TypeBCD   = 3
)

// ErrDLT645NoDevice 表示未找到设备。
var ErrDLT645NoDevice = errors.New("dlt645: device not found")

// InitDeviceInfo 装载 DL/T645 设备与点表。
func (dLT645Ctl *DLT645Ctl) InitDeviceInfo() error {
	dLT645Ctl.mu.Lock()
	defer dLT645Ctl.mu.Unlock()
	if dLT645Ctl.Devices == nil {
		dLT645Ctl.Devices = map[string]*DLT645DeviceInfo{}
	}
	if dLT645Ctl.Groups == nil {
		dLT645Ctl.Groups = map[string]*dlt645GroupStatus{}
	}
	if dLT645Ctl.Clients == nil {
		dLT645Ctl.Clients = map[string]*dlt645Client{}
	}
	return nil
}

// CleanupGlobalResources 释放控制器持有的全局资源（会话、缓存、分组状态）。
func (dLT645Ctl *DLT645Ctl) CleanupGlobalResources() {
	dLT645Ctl.mu.Lock()
	defer dLT645Ctl.mu.Unlock()
	dLT645Ctl.Clients = map[string]*dlt645Client{}
	dLT645Ctl.RealData = map[string]float64{}
	for _, resourcesValue := range dLT645Ctl.Groups {
		resourcesValue.Online = false
		resourcesValue.Conn = ""
		resourcesValue.LastAt = time.Time{}
	}
	cleanupDlt645Global()
}

// DLT645TcpClientConnect 连接一台 DL/T645 设备（复用其所在分组的 TCP 链路）。
func (dLT645Ctl *DLT645Ctl) DLT645TcpClientConnect(itemName string) error {
	dLT645Ctl.mu.Lock()
	dev, ok := dLT645Ctl.Devices[itemName]
	var group string
	client, has := dLT645Ctl.Clients[itemName]
	dLT645Ctl.mu.Unlock()
	if !ok {
		return ErrDLT645NoDevice
	}
	if dev.Addr == "" {
		return errors.New("dlt645: empty address")
	}
	group = dev.Group
	if !has {
		client = &dlt645Client{Addr: dev.Addr, Conn: group}
		dLT645Ctl.mu.Lock()
		if dLT645Ctl.Clients == nil {
			dLT645Ctl.Clients = map[string]*dlt645Client{}
		}
		dLT645Ctl.Clients[itemName] = client
		dLT645Ctl.mu.Unlock()
	}
	if err := dlt645OpenConn(client); err != nil {
		return err
	}
	dLT645Ctl.mu.Lock()
	dev.Online = true
	dev.LastAt = time.Now()
	client.mu.Lock()
	client.Fail = 0
	client.LastAt = time.Now()
	client.mu.Unlock()
	dLT645Ctl.mu.Unlock()
	return nil
}

// FindGroupDeviceStatus 查询分组设备在线状态。
func (dLT645Ctl *DLT645Ctl) FindGroupDeviceStatus(group string) ([]string, bool) {
	dLT645Ctl.mu.Lock()
	defer dLT645Ctl.mu.Unlock()
	deviceItem, ok := dLT645Ctl.Groups[group]
	if !ok {
		return nil, false
	}
	return append([]string(nil), deviceItem.Devices...), deviceItem.Online
}

// SetTcpClientGroupDeviceStatus 更新分组设备在线状态。
func (dLT645Ctl *DLT645Ctl) SetTcpClientGroupDeviceStatus(group, device string, online bool) {
	dLT645Ctl.mu.Lock()
	defer dLT645Ctl.mu.Unlock()
	if dLT645Ctl.Groups == nil {
		dLT645Ctl.Groups = map[string]*dlt645GroupStatus{}
	}
	deviceItem, ok := dLT645Ctl.Groups[group]
	if !ok {
		deviceItem = &dlt645GroupStatus{Name: group}
		dLT645Ctl.Groups[group] = deviceItem
	}
	deviceItem.Online = online
	deviceItem.LastAt = time.Now()
	if online {
		deviceItem.Selected = device
	}
	if device != "" {
		found := false
		for _, deviceValue := range deviceItem.Devices {
			if deviceValue == device {
				found = true
				break
			}
		}
		if !found {
			deviceItem.Devices = append(deviceItem.Devices, device)
		}
	}
	if dev, ok := dLT645Ctl.Devices[device]; ok && device != "" {
		dev.Online = online
		if online {
			dev.LastAt = time.Now()
		}
	}
}

// GatherDlt645DeviceData 采集一台设备的全部数据标识并刷新实时缓存。
func (dLT645Ctl *DLT645Ctl) GatherDlt645DeviceData(itemName string) error {
	dLT645Ctl.mu.Lock()
	dev, ok := dLT645Ctl.Devices[itemName]
	client := dLT645Ctl.Clients[itemName]
	dLT645Ctl.mu.Unlock()
	if !ok {
		return ErrDLT645NoDevice
	}
	if client == nil || len(dev.Points) == 0 {
		return nil
	}
	for _, deviceValue := range dev.Points {
		currentDeviceValue, err := dlt645ReadDI(client, deviceValue.DI)
		if err != nil {
			if isDlt645PacketError(err) {
				continue
			}
			dLT645Ctl.markOffline(itemName)
			return err
		}
		storeDlt645Real(itemName+"|"+deviceValue.Key, currentDeviceValue*deviceValue.Scale)
	}
	dLT645Ctl.mu.Lock()
	dev.Online = true
	dev.LastAt = time.Now()
	dLT645Ctl.mu.Unlock()
	return nil
}

// markOffline 标记设备离线并清理实时数据。
func (dLT645Ctl *DLT645Ctl) markOffline(itemName string) {
	dLT645Ctl.mu.Lock()
	defer dLT645Ctl.mu.Unlock()
	if dev, ok := dLT645Ctl.Devices[itemName]; ok {
		dev.Online = false
	}
	prefix := itemName + "|"
	for offlineKey := range dLT645Ctl.RealData {
		if len(offlineKey) >= len(prefix) && offlineKey[:len(prefix)] == prefix {
			delete(dLT645Ctl.RealData, offlineKey)
		}
	}
}

// DealWithOnOrOff 处理开关量（遥控/遥信）点位。
func (dLT645Ctl *DLT645Ctl) DealWithOnOrOff(itemName, lookupKey string, on bool) error {
	dLT645Ctl.mu.Lock()
	dev, ok := dLT645Ctl.Devices[itemName]
	client := dLT645Ctl.Clients[itemName]
	dLT645Ctl.mu.Unlock()
	if !ok {
		return ErrDLT645NoDevice
	}
	number := 0.0
	if on {
		number = 1
	}
	storeDlt645Real(itemName+"|"+lookupKey, number)
	if client != nil {
		for _, offValue := range dev.Points {
			if offValue.Key == lookupKey {
				_ = dlt645WriteDI(client, offValue.DI, number)
				return nil
			}
		}
	}
	return nil
}

// DealWithDlt645AlarmData 处理设备报警数据，并异步落库/推送。
func (dLT645Ctl *DLT645Ctl) DealWithDlt645AlarmData(itemName, lookupKey string, active bool, numericValue float64) error {
	if itemName == "" || lookupKey == "" {
		return ErrDLT645NoDevice
	}
	// 报警变化沿产生事件，交给异步通道处理
	for i := 0; i < 6; i++ {
		go func(dev, text string, act bool, count float64) {
			dlt645AlarmEvent(dev, text, act, count)
		}(itemName, lookupKey, active, numericValue)
	}
	return nil
}

// DealWithDLT645HistoryData 处理一条历史数据。
func (dLT645Ctl *DLT645Ctl) DealWithDLT645HistoryData(itemName, lookupKey string, timestamp time.Time, count float64) error {
	if itemName == "" {
		return ErrDLT645NoDevice
	}
	appendDlt645History(itemName, lookupKey, timestamp, count)
	return nil
}

// dealWithTimedDLT645HistoryData 按定时周期批量刷写历史数据。
func (dLT645Ctl *DLT645Ctl) dealWithTimedDLT645HistoryData(itemName string) error {
	historyValue := getDLT645TimedRecordDuration()
	dLT645Ctl.mu.Lock()
	dev, ok := dLT645Ctl.Devices[itemName]
	dLT645Ctl.mu.Unlock()
	if !ok {
		return ErrDLT645NoDevice
	}
	deadline := time.Now().Add(historyValue)
	for {
		if time.Now().After(deadline) {
			return nil
		}
		if !waitForGather(historyValue) {
			continue
		}
		if err := dLT645Ctl.GatherDlt645DeviceData(itemName); err != nil {
			return err
		}
		_ = dev
	}
}
