// Package dlt645 —— ISMServer 逆向还原（dlt645Protocol.go）。
//
// 依据 analysis/symbols.json：DLT645Ctl 提供设备初始化、TCP 客户端连接、
// 分组设备状态、点表采集与报警/历史数据处理。
//
// DL/T 645-2007 协议要点（详见 dlt645pack.go）：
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
func (c *DLT645Ctl) InitDeviceInfo() error {
	c.mu.Lock()
	defer c.mu.Unlock()
	if c.Devices == nil {
		c.Devices = map[string]*DLT645DeviceInfo{}
	}
	if c.Groups == nil {
		c.Groups = map[string]*dlt645GroupStatus{}
	}
	if c.Clients == nil {
		c.Clients = map[string]*dlt645Client{}
	}
	return nil
}

// CleanupGlobalResources 释放控制器持有的全局资源（会话、缓存、分组状态）。
func (c *DLT645Ctl) CleanupGlobalResources() {
	c.mu.Lock()
	defer c.mu.Unlock()
	c.Clients = map[string]*dlt645Client{}
	c.RealData = map[string]float64{}
	for _, g := range c.Groups {
		g.Online = false
		g.Conn = ""
		g.LastAt = time.Time{}
	}
	cleanupDlt645Global()
}

// DLT645TcpClientConnect 连接一台 DL/T645 设备（复用其所在分组的 TCP 链路）。
func (c *DLT645Ctl) DLT645TcpClientConnect(name string) error {
	c.mu.Lock()
	dev, ok := c.Devices[name]
	var group string
	client, has := c.Clients[name]
	c.mu.Unlock()
	if !ok {
		return ErrDLT645NoDevice
	}
	if dev.Addr == "" {
		return errors.New("dlt645: empty address")
	}
	group = dev.Group
	if !has {
		client = &dlt645Client{Addr: dev.Addr, Conn: group}
		c.mu.Lock()
		if c.Clients == nil {
			c.Clients = map[string]*dlt645Client{}
		}
		c.Clients[name] = client
		c.mu.Unlock()
	}
	if err := dlt645OpenConn(client); err != nil {
		return err
	}
	c.mu.Lock()
	dev.Online = true
	dev.LastAt = time.Now()
	client.mu.Lock()
	client.Fail = 0
	client.LastAt = time.Now()
	client.mu.Unlock()
	c.mu.Unlock()
	return nil
}

// FindGroupDeviceStatus 查询分组设备在线状态。
func (c *DLT645Ctl) FindGroupDeviceStatus(group string) ([]string, bool) {
	c.mu.Lock()
	defer c.mu.Unlock()
	g, ok := c.Groups[group]
	if !ok {
		return nil, false
	}
	return append([]string(nil), g.Devices...), g.Online
}

// SetTcpClientGroupDeviceStatus 更新分组设备在线状态。
func (c *DLT645Ctl) SetTcpClientGroupDeviceStatus(group, device string, online bool) {
	c.mu.Lock()
	defer c.mu.Unlock()
	if c.Groups == nil {
		c.Groups = map[string]*dlt645GroupStatus{}
	}
	g, ok := c.Groups[group]
	if !ok {
		g = &dlt645GroupStatus{Name: group}
		c.Groups[group] = g
	}
	g.Online = online
	g.LastAt = time.Now()
	if online {
		g.Selected = device
	}
	if device != "" {
		found := false
		for _, d := range g.Devices {
			if d == device {
				found = true
				break
			}
		}
		if !found {
			g.Devices = append(g.Devices, device)
		}
	}
	if dev, ok := c.Devices[device]; ok && device != "" {
		dev.Online = online
		if online {
			dev.LastAt = time.Now()
		}
	}
}

// GatherDlt645DeviceData 采集一台设备的全部数据标识并刷新实时缓存。
func (c *DLT645Ctl) GatherDlt645DeviceData(name string) error {
	c.mu.Lock()
	dev, ok := c.Devices[name]
	client := c.Clients[name]
	c.mu.Unlock()
	if !ok {
		return ErrDLT645NoDevice
	}
	if client == nil || len(dev.Points) == 0 {
		return nil
	}
	for _, p := range dev.Points {
		v, err := dlt645ReadDI(client, p.DI)
		if err != nil {
			if isDlt645PacketError(err) {
				continue
			}
			c.markOffline(name)
			return err
		}
		storeDlt645Real(name+"|"+p.Key, v*p.Scale)
	}
	c.mu.Lock()
	dev.Online = true
	dev.LastAt = time.Now()
	c.mu.Unlock()
	return nil
}

// markOffline 标记设备离线并清理实时数据。
func (c *DLT645Ctl) markOffline(name string) {
	c.mu.Lock()
	defer c.mu.Unlock()
	if dev, ok := c.Devices[name]; ok {
		dev.Online = false
	}
	prefix := name + "|"
	for k := range c.RealData {
		if len(k) >= len(prefix) && k[:len(prefix)] == prefix {
			delete(c.RealData, k)
		}
	}
}

// DealWithOnOrOff 处理开关量（遥控/遥信）点位。
func (c *DLT645Ctl) DealWithOnOrOff(name, key string, on bool) error {
	c.mu.Lock()
	dev, ok := c.Devices[name]
	client := c.Clients[name]
	c.mu.Unlock()
	if !ok {
		return ErrDLT645NoDevice
	}
	v := 0.0
	if on {
		v = 1
	}
	storeDlt645Real(name+"|"+key, v)
	if client != nil {
		for _, p := range dev.Points {
			if p.Key == key {
				_ = dlt645WriteDI(client, p.DI, v)
				return nil
			}
		}
	}
	return nil
}

// DealWithDlt645AlarmData 处理设备报警数据，并异步落库/推送。
func (c *DLT645Ctl) DealWithDlt645AlarmData(name, key string, active bool, value float64) error {
	if name == "" || key == "" {
		return ErrDLT645NoDevice
	}
	// 报警变化沿产生事件，交给异步通道处理
	for i := 0; i < 6; i++ {
		go func(dev, k string, act bool, v float64) {
			dlt645AlarmEvent(dev, k, act, v)
		}(name, key, active, value)
	}
	return nil
}

// DealWithDLT645HistoryData 处理一条历史数据。
func (c *DLT645Ctl) DealWithDLT645HistoryData(name, key string, t time.Time, v float64) error {
	if name == "" {
		return ErrDLT645NoDevice
	}
	appendDlt645History(name, key, t, v)
	return nil
}

// dealWithTimedDLT645HistoryData 按定时周期批量刷写历史数据。
func (c *DLT645Ctl) dealWithTimedDLT645HistoryData(name string) error {
	d := getDLT645TimedRecordDuration()
	c.mu.Lock()
	dev, ok := c.Devices[name]
	c.mu.Unlock()
	if !ok {
		return ErrDLT645NoDevice
	}
	deadline := time.Now().Add(d)
	for {
		if time.Now().After(deadline) {
			return nil
		}
		if !waitForGather(d) {
			continue
		}
		if err := c.GatherDlt645DeviceData(name); err != nil {
			return err
		}
		_ = dev
	}
}
