// Package bacnet —— ISMServer 逆向还原（present_value.go）。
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
func bacnetEncodePresentValue(p BacnetPoint, v float64) []byte {
	switch p.Object {
	case bacnetObjBinaryInput, bacnetObjBinaryOut:
		if v != 0 {
			return []byte{1}
		}
		return []byte{0}
	case bacnetObjMultistateIn:
		n := uint16(v)
		return []byte{byte(n >> 8), byte(n)}
	case bacnetObjAnalogOut:
		b := float32ToBytes(float32(v))
		return b
	default:
		b := float32ToBytes(float32(v))
		return b
	}
}

// float32ToBytes IEEE754 单精度大端（BACnet REAL 网络字节序）。
func float32ToBytes(f float32) []byte {
	bits := math.Float32bits(f)
	return []byte{
		byte(bits >> 24), byte(bits >> 16), byte(bits >> 8), byte(bits),
	}
}

// bacnetReadPresentValue 从实时缓存读取点位 Present_Value：
// 缓存未命中返回错误（采集循环尚未填充）。
func bacnetReadPresentValue(c *BacnetCtl, p BacnetPoint) (float64, error) {
	if c == nil {
		return 0, errors.New("bacnet: controller nil")
	}
	c.mu.Lock()
	defer c.mu.Unlock()
	v, ok := c.RealData[p.Key]
	if !ok {
		return 0, errors.New("bacnet: present_value 未采集")
	}
	return v, nil
}

// parseBacnetFloat 解析报文载荷中的 REAL/INTEGER 值（大端）。
func parseBacnetFloat(b []byte) (float64, error) {
	if len(b) == 4 {
		bits := uint32(b[0])<<24 | uint32(b[1])<<16 | uint32(b[2])<<8 | uint32(b[3])
		return float64(math.Float32frombits(bits)), nil
	}
	if len(b) == 2 {
		n := uint16(b[0])<<8 | uint16(b[1])
		return float64(n), nil
	}
	if len(b) == 1 {
		return float64(b[0]), nil
	}
	f, err := strconv.ParseFloat(string(b), 64)
	if err != nil {
		return 0, err
	}
	return f, nil
}
