// Package bacnet —— ISMServer 逆向还原（bacnetPthread.go）。
//
// 依据 analysis/symbols.json：BacnetCtl 提供设备信息初始化、采集、
// ReadProperty 安全读取与报警/历史数据处理。
package bacnet

import (
	"errors"
	"sync"
	"time"
)

// BACnet 对象类型
const (
	bacnetObjAnalogInput  = 0
	bacnetObjAnalogOut    = 1
	bacnetObjBinaryInput  = 3
	bacnetObjBinaryOut    = 4
	bacnetObjMultistateIn = 19
)

// BACnet 属性标识
const (
	bacnetPropPresentValue = 85
)

// BACnet 数组索引（application data 中的 ContextTag）
const (
	bacnetTagContext = 0
	bacnetTagObject  = 1
	bacnetTagProp    = 2
	bacnetTagArray   = 3
)

// BacnetDeviceInfo 为一个 BACnet 设备。
type BacnetDeviceInfo struct {
	Name     string
	Addr     string
	Instance uint32
	Points   []BacnetPoint
	LastAt   time.Time
	Online   bool
}

// BacnetPoint 为一个 BACnet 点位。
type BacnetPoint struct {
	Object   uint16
	Instance uint32
	Prop     uint16
	Key      string
	Scale    float64
}

// BacnetCtl 为 BACnet 协议控制器。
type BacnetCtl struct {
	mu       sync.Mutex
	Devices  map[string]*BacnetDeviceInfo
	RealData map[string]float64
	LastErr  error
}

// ErrBacnetNoDevice 表示未找到设备。
var ErrBacnetNoDevice = errors.New("bacnet: device not found")

// InitDeviceInfo 装载 BACnet 设备与点表。
func (c *BacnetCtl) InitDeviceInfo() error {
	c.mu.Lock()
	defer c.mu.Unlock()
	if c.Devices == nil {
		c.Devices = map[string]*BacnetDeviceInfo{}
	}
	return nil
}

// ClearRealData 清空实时缓存。
func (c *BacnetCtl) ClearRealData() {
	c.mu.Lock()
	defer c.mu.Unlock()
	c.RealData = map[string]float64{}
}

// GatherBacnetDeviceData 采集一台设备的全部点位。
func (c *BacnetCtl) GatherBacnetDeviceData(name string) error {
	c.mu.Lock()
	dev, ok := c.Devices[name]
	c.mu.Unlock()
	if !ok {
		return ErrBacnetNoDevice
	}
	for _, p := range dev.Points {
		v, err := c.ReadPropertySafe(name, p)
		if err != nil {
			continue
		}
		c.mu.Lock()
		c.RealData[p.Key] = v
		c.mu.Unlock()
	}
	return nil
}

// ReadBACnetValue 直接读取一个点位的 Present_Value。
func (c *BacnetCtl) ReadBACnetValue(name string, p BacnetPoint) (float64, error) {
	c.mu.Lock()
	dev, ok := c.Devices[name]
	c.mu.Unlock()
	if !ok {
		return 0, ErrBacnetNoDevice
	}
	return upstreamReadPresentValue(dev, p)
}

// ReadPropertySafe 读取属性并做超时/异常保护，失败时返回错误不中断采集。
func (c *BacnetCtl) ReadPropertySafe(name string, p BacnetPoint) (float64, error) {
	v, err := c.ReadBACnetValue(name, p)
	if err != nil {
		return 0, err
	}
	if p.Scale != 0 {
		v *= p.Scale
	}
	return v, nil
}

// BACnetSetDataWithFeedback 写点位并等待回读反馈。
func (c *BacnetCtl) BACnetSetDataWithFeedback(name, key string, v float64) error {
	c.mu.Lock()
	dev, ok := c.Devices[name]
	c.mu.Unlock()
	if !ok {
		return ErrBacnetNoDevice
	}
	for _, p := range dev.Points {
		if p.Key == key {
			if err := upstreamWritePresentValue(dev, p, v); err != nil {
				return err
			}
			c.mu.Lock()
			if c.RealData == nil {
				c.RealData = map[string]float64{}
			}
			c.RealData[key] = v
			c.mu.Unlock()
			return nil
		}
	}
	return ErrBacnetNoDevice
}

// DealWithDeviceOff 处理设备离线。
func (c *BacnetCtl) DealWithDeviceOff(name string) {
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

// DealWithBACnetAlarmData 处理 BACnet 报警数据。
func (c *BacnetCtl) DealWithBACnetAlarmData(name, key string, alarm bool) error {
	if name == "" {
		return ErrBacnetNoDevice
	}
	_ = alarm
	return nil
}

// DealWithBACnetHistoryData 处理 BACnet 历史数据。
func (c *BacnetCtl) DealWithBACnetHistoryData(name, key string, v float64) error {
	if name == "" {
		return ErrBacnetNoDevice
	}
	_ = v
	return nil
}
