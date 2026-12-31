// Package bacnet —— ISMServer 逆向还原（PresentValue.go）。
// BACnet Present_Value 编解码：对象/属性引用组装、值编码、读取。
package bacnet

import (
	"errors"
	"math"
	"strconv"
)

// bacnetPresentValueObject 组装 Present_Value 对象引用描述
// （对象类型 + 实例号 + 属性号），用于 ReadProperty 请求定位。
func bacnetPresentValueObject(objectType uint16, instance uint32, prop uint16) (uint16, uint32, uint16) {
	if prop == 0 {
		prop = bacnetPropPresentValue
	}
	return objectType, instance, prop
}

// bacnetEncodePresentValue 把点位值编码为 Present_Value 报文载荷：
// REAL(4字节)/BOOLEAN(1字节)/ENUM(2字节)/INTEGER(4字节) 按对象类型分派。
func bacnetEncodePresentValue(bacnetPoint BacnetPoint, count float64) []byte {
	switch bacnetPoint.Object {
	case bacnetObjBinaryInput, bacnetObjBinaryOut:
		if count != 0 {
			return []byte{1}
		}
		return []byte{0}
	case bacnetObjMultistateIn:
		numberValue := uint16(count)
		return []byte{byte(numberValue >> 8), byte(numberValue)}
	case bacnetObjAnalogOut:
		writeBuffer := float32ToBytes(float32(count))
		return writeBuffer
	default:
		currentWriteBuffer := float32ToBytes(float32(count))
		return currentWriteBuffer
	}
}

// float32ToBytes IEEE754 单精度大端（BACnet REAL 网络字节序）。
func float32ToBytes(count float32) []byte {
	bits := math.Float32bits(count)
	return []byte{
		byte(bits >> 24), byte(bits >> 16), byte(bits >> 8), byte(bits),
	}
}

// bacnetReadPresentValue 从实时缓存读取点位 Present_Value：
// 缓存未命中返回错误（采集循环尚未填充）。
func bacnetReadPresentValue(bacnetCtl *BacnetCtl, bacnetPoint BacnetPoint) (float64, error) {
	if bacnetCtl == nil {
		return 0, errors.New("bacnet: controller nil")
	}
	bacnetCtl.mu.Lock()
	defer bacnetCtl.mu.Unlock()
	presentItem, ok := bacnetCtl.RealData[bacnetPoint.Key]
	if !ok {
		return 0, errors.New("bacnet: present_value 未采集")
	}
	return presentItem, nil
}

// parseBacnetFloat 解析报文载荷中的 REAL/INTEGER 值（大端）。
func parseBacnetFloat(payload []byte) (float64, error) {
	if len(payload) == 4 {
		bits := uint32(payload[0])<<24 | uint32(payload[1])<<16 | uint32(payload[2])<<8 | uint32(payload[3])
		return float64(math.Float32frombits(bits)), nil
	}
	if len(payload) == 2 {
		bacnetValue := uint16(payload[0])<<8 | uint16(payload[1])
		return float64(bacnetValue), nil
	}
	if len(payload) == 1 {
		return float64(payload[0]), nil
	}
	number, err := strconv.ParseFloat(string(payload), 64)
	if err != nil {
		return 0, err
	}
	return number, nil
}
