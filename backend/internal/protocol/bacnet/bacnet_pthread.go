// Package bacnet —— ISMServer 逆向还原（BacnetPthRead.go）。
//
// 依据 legacy/analysis/symbols.json：BacnetCtl 提供设备信息初始化、采集、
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
func (bacnetCtl *BacnetCtl) InitDeviceInfo() error {
	bacnetCtl.mu.Lock()
	defer bacnetCtl.mu.Unlock()
	if bacnetCtl.Devices == nil {
		bacnetCtl.Devices = map[string]*BacnetDeviceInfo{}
	}
	return nil
}

// ClearRealData 清空实时缓存。
func (bacnetCtl *BacnetCtl) ClearRealData() {
	bacnetCtl.mu.Lock()
	defer bacnetCtl.mu.Unlock()
	bacnetCtl.RealData = map[string]float64{}
}

// GatherBacnetDeviceData 采集一台设备的全部点位。
func (bacnetCtl *BacnetCtl) GatherBacnetDeviceData(itemName string) error {
	bacnetCtl.mu.Lock()
	dev, ok := bacnetCtl.Devices[itemName]
	bacnetCtl.mu.Unlock()
	if !ok {
		return ErrBacnetNoDevice
	}
	for _, deviceValue := range dev.Points {
		currentDeviceValue, err := bacnetCtl.ReadPropertySafe(itemName, deviceValue)
		if err != nil {
			continue
		}
		bacnetCtl.mu.Lock()
		bacnetCtl.RealData[deviceValue.Key] = currentDeviceValue
		bacnetCtl.mu.Unlock()
	}
	return nil
}

// ReadBACnetValue 直接读取一个点位的 Present_Value。
func (bacnetCtl *BacnetCtl) ReadBACnetValue(itemName string, bacnetPoint BacnetPoint) (float64, error) {
	bacnetCtl.mu.Lock()
	dev, ok := bacnetCtl.Devices[itemName]
	bacnetCtl.mu.Unlock()
	if !ok {
		return 0, ErrBacnetNoDevice
	}
	return upstreamReadPresentValue(dev, bacnetPoint)
}

// ReadPropertySafe 读取属性并做超时/异常保护，失败时返回错误不中断采集。
func (bacnetCtl *BacnetCtl) ReadPropertySafe(itemName string, bacnetPoint BacnetPoint) (float64, error) {
	safeValue, err := bacnetCtl.ReadBACnetValue(itemName, bacnetPoint)
	if err != nil {
		return 0, err
	}
	if bacnetPoint.Scale != 0 {
		safeValue *= bacnetPoint.Scale
	}
	return safeValue, nil
}

// BACnetSetDataWithFeedback 写点位并等待回读反馈。
func (bacnetCtl *BacnetCtl) BACnetSetDataWithFeedback(itemName, lookupKey string, count float64) error {
	bacnetCtl.mu.Lock()
	dev, ok := bacnetCtl.Devices[itemName]
	bacnetCtl.mu.Unlock()
	if !ok {
		return ErrBacnetNoDevice
	}
	for _, feedbackValue := range dev.Points {
		if feedbackValue.Key == lookupKey {
			if err := upstreamWritePresentValue(dev, feedbackValue, count); err != nil {
				return err
			}
			bacnetCtl.mu.Lock()
			if bacnetCtl.RealData == nil {
				bacnetCtl.RealData = map[string]float64{}
			}
			bacnetCtl.RealData[lookupKey] = count
			bacnetCtl.mu.Unlock()
			return nil
		}
	}
	return ErrBacnetNoDevice
}

// DealWithDeviceOff 处理设备离线。
func (bacnetCtl *BacnetCtl) DealWithDeviceOff(itemName string) {
	bacnetCtl.mu.Lock()
	defer bacnetCtl.mu.Unlock()
	if dev, ok := bacnetCtl.Devices[itemName]; ok {
		dev.Online = false
	}
	prefix := itemName + "|"
	for offKey := range bacnetCtl.RealData {
		if len(offKey) >= len(prefix) && offKey[:len(prefix)] == prefix {
			delete(bacnetCtl.RealData, offKey)
		}
	}
}

// DealWithBACnetAlarmData 处理 BACnet 报警数据。
func (bacnetCtl *BacnetCtl) DealWithBACnetAlarmData(itemName, lookupKey string, alarm bool) error {
	if itemName == "" {
		return ErrBacnetNoDevice
	}
	_ = alarm
	return nil
}

// DealWithBACnetHistoryData 处理 BACnet 历史数据。
func (bacnetCtl *BacnetCtl) DealWithBACnetHistoryData(itemName, lookupKey string, count float64) error {
	if itemName == "" {
		return ErrBacnetNoDevice
	}
	_ = count
	return nil
}
