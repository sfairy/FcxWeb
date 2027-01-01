// Package fins —— ISMServer 逆向还原（Value.go）。
package fins

import (
	"encoding/binary"
	"math"
	"strconv"
	"strings"
)

// encodeValueWithOptions 按数据类型与字序把值编码为字节。
func encodeValueWithOptions(textContent string, dataType, wordOrder, bytePosition string) []byte {
	dataType = finsEngineeringDataType(dataType)
	number, _ := strconv.ParseFloat(strings.TrimSpace(textContent), 64)
	switch dataType {
	case "bool":
		if number != 0 {
			return []byte{1}
		}
		return []byte{0}
	case "int16", "uint16":
		out := make([]byte, 2)
		binary.BigEndian.PutUint16(out, uint16(int16(number)))
		if normalizeWordOrder(wordOrder) == "low" {
			return []byte{out[1], out[0]}
		}
		return out
	case "int32", "uint32":
		out := make([]byte, 4)
		putWords32(out, int32(number), wordOrder)
		return out
	case "int64", "uint64":
		out := make([]byte, 8)
		putWords64(out, int64(number), wordOrder)
		return out
	case "float32":
		out := make([]byte, 4)
		binary.BigEndian.PutUint32(out, math.Float32bits(float32(number)))
		return out
	case "float64":
		out := make([]byte, 8)
		binary.BigEndian.PutUint64(out, math.Float64bits(number))
		return out
	case "string":
		return []byte(strings.TrimSpace(textContent))
	}
	out := make([]byte, 2)
	binary.BigEndian.PutUint16(out, uint16(int16(number)))
	return out
}

// normalizeFinsAlarmValue 归一化报警值：解析失败按 0 处理。
func normalizeFinsAlarmValue(textContent string) float64 {
	number, err := strconv.ParseFloat(strings.TrimSpace(textContent), 64)
	if err != nil {
		return 0
	}
	return number
}
