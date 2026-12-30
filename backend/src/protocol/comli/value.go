// Package comli —— ISMServer 逆向还原（value.go）。
package comli

import (
	"encoding/binary"
	"strconv"
	"strings"
)

// DecodeValue 按类型把寄存器字节序列解码为字符串值。
func DecodeValue(data []byte, dataType, endian string) string {
	data = bytePermutation(data, endian)
	switch strings.ToLower(strings.TrimSpace(dataType)) {
	case "string":
		return strings.TrimRight(string(data), "\x00")
	case "bool":
		if len(data) > 0 && data[0] != 0 {
			return "1"
		}
		return "0"
	}
	if len(data) >= 4 {
		return strconv.FormatInt(int64(int32(binary.BigEndian.Uint32(data))), 10)
	}
	if len(data) >= 2 {
		return strconv.Itoa(int(int16(binary.BigEndian.Uint16(data))))
	}
	if len(data) == 1 {
		return strconv.Itoa(int(int8(data[0])))
	}
	return ""
}

// EncodeValue 按类型把值编码为寄存器字节序列。
func EncodeValue(value, dataType, endian string) []byte {
	number, _ := strconv.ParseFloat(strings.TrimSpace(value), 64)
	var data []byte
	switch strings.ToLower(strings.TrimSpace(dataType)) {
	case "string":
		data = []byte(strings.TrimSpace(value))
		if len(data)%2 != 0 {
			data = append(data, 0)
		}
		return bytePermutation(data, endian)
	case "bool":
		if number != 0 {
			data = []byte{1}
		} else {
			data = []byte{0}
		}
		return data
	}
	data = make([]byte, 4)
	binary.BigEndian.PutUint32(data, uint32(int32(number)))
	return bytePermutation(data, endian)
}
