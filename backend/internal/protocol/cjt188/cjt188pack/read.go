// Package cjt188pack —— ISMServer 逆向还原（Read.go）。
//
// 依据 legacy/analysis/symbols.json：
//
//	ReadData          Encode / GetLen / GetValue / GetDataType / GetDataTypeStr /
//	                  GetFloat64Value / GetFloat64ValueUnsigned / GetFloat64ValueWithTime
//	ReadDataWithTime  同上（附带年月日时分秒）
//	ReadRequestData   Encode / GetLen
//
// CJT188 数据标识 DI 为 4 字节 BCD（低 2 字节为数据项，高 2 字节为组合/类型），
// 数据宽度由 DI 高位字节决定：0x00=单字节 BCD，0x01=双字节，0x02=三字节，
// 0x03=四字节，0x05=4字节有符号，0x06=单精度浮点，0x07=双精度浮点。
package cjt188pack

import (
	"encoding/binary"
	"errors"
	"math"
)

// 数据宽度类型
const (
	cjt188DTBCD1  byte = 0x00
	cjt188DTBCD2  byte = 0x01
	cjt188DTBCD3  byte = 0x02
	cjt188DTBCD4  byte = 0x03
	cjt188DTInt4  byte = 0x05
	cjt188DTFloat byte = 0x06
)

// errCjt188ShortData 表示数据域长度不足。
var errCjt188ShortData = errors.New("cjt188: short data field")

// dataTypeSize 返回数据类型对应的字节宽度。
func dataTypeSize(dt byte) int {
	switch dt {
	case cjt188DTBCD1:
		return 1
	case cjt188DTBCD2:
		return 2
	case cjt188DTBCD3:
		return 3
	case cjt188DTBCD4:
		return 4
	case cjt188DTInt4, cjt188DTFloat:
		return 4
	}
	return 1
}

// decodeBCD 将 BCD 字节串转为无符号整数。
func decodeBCD(payload []byte) uint64 {
	var count uint64
	for _, bcdValue := range payload {
		count = count*10 + uint64(bcdValue>>4)
		count = count*10 + uint64(bcdValue&0x0F)
	}
	return count
}

// encodeBCD 将无符号整数编码为定长 BCD（宽度 width 字节）。
func encodeBCD(count uint64, width int) []byte {
	out := make([]byte, width)
	for i := width - 1; i >= 0; i-- {
		out[i] = byte(count % 10)
		count /= 10
		out[i] |= byte(count%10) << 4
		count /= 10
	}
	return out
}

// DataIdentifier 为 4 字节数据标识 DI。
type DataIdentifier struct {
	// DI 数据标识（小端存放：低字节在前）
	DI [4]byte
}

// NewDataIdentifier 由 uint32 构造 DI（低字节在前）。
func NewDataIdentifier(di uint32) DataIdentifier {
	var recordID DataIdentifier
	recordID.DI[0] = byte(di)
	recordID.DI[1] = byte(di >> 8)
	recordID.DI[2] = byte(di >> 16)
	recordID.DI[3] = byte(di >> 24)
	return recordID
}

// DataType 返回 DI 指示的数据类型字节。
func (dataIdentifier DataIdentifier) DataType() byte { return dataIdentifier.DI[2] }

// ValueOffset 返回 DI 对应的数据宽度。
func (dataIdentifier DataIdentifier) ValueOffset() int {
	return dataTypeSize(dataIdentifier.DataType())
}

// ReadData 为一条不带时间戳的读数据。
type ReadData struct {
	DI    DataIdentifier
	Value []byte
}

// GetDataType 返回数据类型字节。
func (readData *ReadData) GetDataType() byte { return readData.DI.DataType() }

// GetDataTypeStr 返回数据类型的可读描述。
func (readData *ReadData) GetDataTypeStr() string { return dataTypeStr(readData.GetDataType()) }

// dataTypeStr 类型描述。
func dataTypeStr(dt byte) string {
	switch dt {
	case cjt188DTBCD1:
		return "BCD1"
	case cjt188DTBCD2:
		return "BCD2"
	case cjt188DTBCD3:
		return "BCD3"
	case cjt188DTBCD4:
		return "BCD4"
	case cjt188DTInt4:
		return "INT32"
	case cjt188DTFloat:
		return "FLOAT32"
	}
	return "UNKNOWN"
}

// GetLen 返回本条数据的总长度（DI 4 字节 + 值宽）。
func (readData *ReadData) GetLen() int { return 4 + len(readData.Value) }

// Encode 编码 DI + 数据。
func (readData *ReadData) Encode() []byte {
	out := make([]byte, 0, readData.GetLen())
	out = append(out, readData.DI.DI[:]...)
	out = append(out, readData.Value...)
	return out
}

// GetValue 返回原始值字节。
func (readData *ReadData) GetValue() []byte { return readData.Value }

// GetFloat64Value 按类型解码为有符号 float64。
func (readData *ReadData) GetFloat64Value() float64 {
	return decodeValueToFloat64(readData.Value, readData.GetDataType(), false)
}

// GetFloat64ValueUnsigned 按类型解码为无符号 float64。
func (readData *ReadData) GetFloat64ValueUnsigned() float64 {
	return decodeValueToFloat64(readData.Value, readData.GetDataType(), true)
}

// GetFloat64ValueWithTime 带时间戳的读法对无时间数据类型等价于 GetFloat64Value。
func (readData *ReadData) GetFloat64ValueWithTime() float64 { return readData.GetFloat64Value() }

// decodeValueToFloat64 按类型解码，unsigned 控制符号解释。
func decodeValueToFloat64(payload []byte, dt byte, unsigned bool) float64 {
	switch dt {
	case cjt188DTBCD1, cjt188DTBCD2, cjt188DTBCD3, cjt188DTBCD4:
		return float64(decodeBCD(payload))
	case cjt188DTFloat:
		if len(payload) >= 4 {
			return float64(math.Float32frombits(binary.LittleEndian.Uint32(payload)))
		}
		return 0
	default:
		if len(payload) < 4 {
			return float64(decodeBCD(payload))
		}
		numberValue := binary.LittleEndian.Uint32(payload)
		if unsigned {
			return float64(numberValue)
		}
		return float64(int32(numberValue))
	}
}

// ReadDataWithTime 为一条带时间戳的读数据（时间在前，4 字节 年/月/日/时）。
type ReadDataWithTime struct {
	Time  [4]byte
	DI    DataIdentifier
	Value []byte
}

// GetDataType 返回数据类型字节。
func (readDataWithTime *ReadDataWithTime) GetDataType() byte { return readDataWithTime.DI.DataType() }

// GetDataTypeStr 返回数据类型描述。
func (readDataWithTime *ReadDataWithTime) GetDataTypeStr() string {
	return dataTypeStr(readDataWithTime.GetDataType())
}

// GetLen 返回本条数据总长度（时间 4 + DI 4 + 值宽）。
func (readDataWithTime *ReadDataWithTime) GetLen() int { return 4 + 4 + len(readDataWithTime.Value) }

// Encode 编码 时间 + DI + 值。
func (readDataWithTime *ReadDataWithTime) Encode() []byte {
	out := make([]byte, 0, readDataWithTime.GetLen())
	out = append(out, readDataWithTime.Time[:]...)
	out = append(out, readDataWithTime.DI.DI[:]...)
	out = append(out, readDataWithTime.Value...)
	return out
}

// GetValue 返回原始值字节。
func (readDataWithTime *ReadDataWithTime) GetValue() []byte { return readDataWithTime.Value }

// GetFloat64Value 解码为有符号 float64。
func (readDataWithTime *ReadDataWithTime) GetFloat64Value() float64 {
	return decodeValueToFloat64(readDataWithTime.Value, readDataWithTime.GetDataType(), false)
}

// GetFloat64ValueUnsigned 解码为无符号 float64。
func (readDataWithTime *ReadDataWithTime) GetFloat64ValueUnsigned() float64 {
	return decodeValueToFloat64(readDataWithTime.Value, readDataWithTime.GetDataType(), true)
}

// GetFloat64ValueWithTime 解码值，并保留时间戳信息（值语义相同）。
func (readDataWithTime *ReadDataWithTime) GetFloat64ValueWithTime() float64 {
	return readDataWithTime.GetFloat64Value()
}

// ReadRequestData 为读请求的数据标识列表。
type ReadRequestData struct {
	// IDs 请求的数据标识
	IDs []DataIdentifier
}

// GetLen 返回数据域长度（每个 DI 4 字节）。
func (readRequestData *ReadRequestData) GetLen() int { return len(readRequestData.IDs) * 4 }

// Encode 编码为数据域。
func (readRequestData *ReadRequestData) Encode() []byte {
	out := make([]byte, 0, readRequestData.GetLen())
	for _, recordID := range readRequestData.IDs {
		out = append(out, recordID.DI[:]...)
	}
	return out
}
