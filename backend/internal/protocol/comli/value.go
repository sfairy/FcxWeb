// Package comli —— ISMServer 逆向还原（Value.go）。
package comli

import (
	"encoding/binary"
	"strconv"
	"strings"
)

// DecodeValue 按类型把寄存器字节序列解码为字符串值。
func DecodeValue(payloadBuffer []byte, dataType, endian string) string {
	payloadBuffer = bytePermutation(payloadBuffer, endian)
	switch strings.ToLower(strings.TrimSpace(dataType)) {
	case "string":
		return strings.TrimRight(string(payloadBuffer), "\x00")
	case "bool":
		if len(payloadBuffer) > 0 && payloadBuffer[0] != 0 {
			return "1"
		}
		return "0"
	}
	if len(payloadBuffer) >= 4 {
		return strconv.FormatInt(int64(int32(binary.BigEndian.Uint32(payloadBuffer))), 10)
	}
	if len(payloadBuffer) >= 2 {
		return strconv.Itoa(int(int16(binary.BigEndian.Uint16(payloadBuffer))))
	}
	if len(payloadBuffer) == 1 {
		return strconv.Itoa(int(int8(payloadBuffer[0])))
	}
	return ""
}

// EncodeValue 按类型把值编码为寄存器字节序列。
func EncodeValue(textValue, dataType, endian string) []byte {
	number, _ := strconv.ParseFloat(strings.TrimSpace(textValue), 64)
	var writeBuffer []byte
	switch strings.ToLower(strings.TrimSpace(dataType)) {
	case "string":
		writeBuffer = []byte(strings.TrimSpace(textValue))
		if len(writeBuffer)%2 != 0 {
			writeBuffer = append(writeBuffer, 0)
		}
		return bytePermutation(writeBuffer, endian)
	case "bool":
		if number != 0 {
			writeBuffer = []byte{1}
		} else {
			writeBuffer = []byte{0}
		}
		return writeBuffer
	}
	writeBuffer = make([]byte, 4)
	binary.BigEndian.PutUint32(writeBuffer, uint32(int32(number)))
	return bytePermutation(writeBuffer, endian)
}
