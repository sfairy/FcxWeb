package iec61850

import (
	"time"
)

// GatherOPcuaDeviceData 采集 IEC61850 设备数据（兼容旧 OPcua 命名入口）。
func (iEC61850Ctl *IEC61850Ctl) GatherOPcuaDeviceData(deviceAddr string) error {
	if iEC61850Ctl == nil {
		return nil
	}
	if deviceAddr != "" {
		iEC61850Ctl.mu.Lock()
		iEC61850Ctl.DeviceAddress = deviceAddr
		iEC61850Ctl.mu.Unlock()
	}
	return nil
}

// DealWithOpcuaCtlAlarmData 处理 IEC61850 点位报警（兼容旧 OPcua 命名入口）。
func (iEC61850Ctl *IEC61850Ctl) DealWithOpcuaCtlAlarmData(itemName, lookupKey string, active bool, numericValue float64) error {
	if iEC61850Ctl == nil || itemName == "" || lookupKey == "" {
		return nil
	}
	iec61850RuntimeEvent("alarm device=%s key=%s active=%v value=%v", itemName, lookupKey, active, numericValue)
	return nil
}

// DealWithOPcuaHistoryData 处理 IEC61850 点位历史数据（兼容旧 OPcua 命名入口）。
func (iEC61850Ctl *IEC61850Ctl) DealWithOPcuaHistoryData(itemName, lookupKey string, timestamp time.Time, count float64) error {
	if iEC61850Ctl == nil || itemName == "" || lookupKey == "" {
		return nil
	}
	iec61850RuntimeEvent("history device=%s key=%s at=%s value=%v", itemName, lookupKey, timestamp.Format(time.RFC3339), count)
	return nil
}

// IEC61850DeviceSetData 写入指定节点值。
func (iEC61850Ctl *IEC61850Ctl) IEC61850DeviceSetData(nodeID, textContent string) error {
	return iEC61850Ctl.IEC61850DeviceSetDataWithFeedback(nodeID, textContent)
}

// str2bytes 将字符串转换为字节切片（空串返回 nil）。
func (iEC61850Ctl *IEC61850Ctl) str2bytes(text string) []byte {
	if text == "" {
		return nil
	}
	return []byte(text)
}
