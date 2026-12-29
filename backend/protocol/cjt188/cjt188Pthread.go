// Package cjt188 —— ISMServer 逆向还原（cjt188Pthread.go）。
//
// 依据 analysis/symbols.json：Cjt188Ctl 提供设备信息初始化、TCP 客户端连接、
// 采集与报警/历史数据处理、上下线切换处理。
package cjt188

import (
	"errors"
	"net"
	"sync"
	"time"
)

// Cjt188DeviceInfo 为一个 CJT188 水表。
type Cjt188DeviceInfo struct {
	Addr    string
	MeterID string
	Baud    uint32
	Points  []string
	LastAt  time.Time
	Online  bool
	Retry   int
}

// Cjt188Ctl 为 CJT188 协议控制器。
type Cjt188Ctl struct {
	mu       sync.Mutex
	Devices  map[string]*Cjt188DeviceInfo
	RealData map[string]float64
	Conn     net.Conn
	LastErr  error
}

// ErrCjt188NoDevice 表示未找到设备。
var ErrCjt188NoDevice = errors.New("cjt188: device not found")

// InitDeviceInfo 装载水表点表。
func (c *Cjt188Ctl) InitDeviceInfo() error {
	c.mu.Lock()
	defer c.mu.Unlock()
	if c.Devices == nil {
		c.Devices = map[string]*Cjt188DeviceInfo{}
	}
	return nil
}

// TcpClientConnect 以 TCP 方式连接一台水表 concentrator。
func (c *Cjt188Ctl) TcpClientConnect(addr string) (net.Conn, error) {
	if addr == "" {
		return nil, ErrCjt188NoDevice
	}
	conn, err := net.DialTimeout("tcp", addr, 5*time.Second)
	if err != nil {
		c.mu.Lock()
		c.LastErr = err
		c.mu.Unlock()
		return nil, err
	}
	c.mu.Lock()
	c.Conn = conn
	c.mu.Unlock()
	return conn, nil
}

// GatherCjt188DeviceData 采集一台水表数据。
func (c *Cjt188Ctl) GatherCjt188DeviceData(meterID string) error {
	c.mu.Lock()
	_, ok := c.Devices[meterID]
	c.mu.Unlock()
	if !ok {
		return ErrCjt188NoDevice
	}
	return nil
}

// DealWithOnOrOff 处理水表阀控开关指令。
func (c *Cjt188Ctl) DealWithOnOrOff(meterID string, on bool) error {
	c.mu.Lock()
	defer c.mu.Unlock()
	if _, ok := c.Devices[meterID]; !ok {
		return ErrCjt188NoDevice
	}
	return nil
}

// DealWithCJT188AlarmData 处理报警数据。
func (c *Cjt188Ctl) DealWithCJT188AlarmData(meterID, key string, alarm bool) error {
	if meterID == "" {
		return ErrCjt188NoDevice
	}
	_ = alarm
	return nil
}

// DealWitCJT188HistoryData 处理历史数据。
func (c *Cjt188Ctl) DealWitCJT188HistoryData(meterID, key string, v float64) error {
	if meterID == "" {
		return ErrCjt188NoDevice
	}
	_ = v
	return nil
}

// CleanupGlobalResources 释放全局连接与缓存。
func (c *Cjt188Ctl) CleanupGlobalResources() {
	c.mu.Lock()
	defer c.mu.Unlock()
	if c.Conn != nil {
		_ = c.Conn.Close()
		c.Conn = nil
	}
	c.RealData = map[string]float64{}
	c.Devices = map[string]*Cjt188DeviceInfo{}
}
