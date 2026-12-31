package models

// 原二进制中存在的协议设备模型别名（大小写差异兼容）。
type COMLIDevicesDataModel = ComliDevicesDataModel

// EthernetIPDevicesDataModel Ethernet/IP 设备数据模型别名。
type EthernetIPDevicesDataModel = EthernetipDevicesDataModel

// SL651DevicesDataModel SL651 设备数据模型别名。
type SL651DevicesDataModel = Sl651DevicesDataModel

// DecimalValue 高精度十进制数值类型（报表/配方计算用）。
type DecimalValue float64

// Format 显示/导出格式描述。
type Format string

// ValueFormatter 值格式化回调类型。
type ValueFormatter func(Value) string

// Value 模型层通用值别名。
type Value = any
