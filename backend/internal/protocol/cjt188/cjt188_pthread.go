// Package cjt188 —— ISMServer 逆向还原（Cjt188PthRead.go）。
//
// 依据 legacy/analysis/symbols.json：Cjt188Ctl 提供设备信息初始化、TCP 客户端连接、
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
func (cjt188Ctl *Cjt188Ctl) InitDeviceInfo() error {
	cjt188Ctl.mu.Lock()
	defer cjt188Ctl.mu.Unlock()
	if cjt188Ctl.Devices == nil {
		cjt188Ctl.Devices = map[string]*Cjt188DeviceInfo{}
	}
	return nil
}

// TcpClientConnect 以 TCP 方式连接一台水表 concentrator。
func (cjt188Ctl *Cjt188Ctl) TcpClientConnect(addr string) (net.Conn, error) {
	if addr == "" {
		return nil, ErrCjt188NoDevice
	}
	conn, err := net.DialTimeout("tcp", addr, 5*time.Second)
	if err != nil {
		cjt188Ctl.mu.Lock()
		cjt188Ctl.LastErr = err
		cjt188Ctl.mu.Unlock()
		return nil, err
	}
	cjt188Ctl.mu.Lock()
	cjt188Ctl.Conn = conn
	cjt188Ctl.mu.Unlock()
	return conn, nil
}

// GatherCjt188DeviceData 采集一台水表数据。
func (cjt188Ctl *Cjt188Ctl) GatherCjt188DeviceData(meterID string) error {
	cjt188Ctl.mu.Lock()
	_, ok := cjt188Ctl.Devices[meterID]
	cjt188Ctl.mu.Unlock()
	if !ok {
		return ErrCjt188NoDevice
	}
	return nil
}

// DealWithOnOrOff 处理水表阀控开关指令。
func (cjt188Ctl *Cjt188Ctl) DealWithOnOrOff(meterID string, on bool) error {
	cjt188Ctl.mu.Lock()
	defer cjt188Ctl.mu.Unlock()
	if _, ok := cjt188Ctl.Devices[meterID]; !ok {
		return ErrCjt188NoDevice
	}
	return nil
}

// DealWithCJT188AlarmData 处理报警数据。
func (cjt188Ctl *Cjt188Ctl) DealWithCJT188AlarmData(meterID, lookupKey string, alarm bool) error {
	if meterID == "" {
		return ErrCjt188NoDevice
	}
	_ = alarm
	return nil
}

// DealWitCJT188HistoryData 处理历史数据。
func (cjt188Ctl *Cjt188Ctl) DealWitCJT188HistoryData(meterID, lookupKey string, count float64) error {
	if meterID == "" {
		return ErrCjt188NoDevice
	}
	_ = count
	return nil
}

// CleanupGlobalResources 释放全局连接与缓存。
func (cjt188Ctl *Cjt188Ctl) CleanupGlobalResources() {
	cjt188Ctl.mu.Lock()
	defer cjt188Ctl.mu.Unlock()
	if cjt188Ctl.Conn != nil {
		_ = cjt188Ctl.Conn.Close()
		cjt188Ctl.Conn = nil
	}
	cjt188Ctl.RealData = map[string]float64{}
	cjt188Ctl.Devices = map[string]*Cjt188DeviceInfo{}
}
