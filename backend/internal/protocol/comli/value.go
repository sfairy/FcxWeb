// Package comli —— ISMServer 逆向还原（Value.go）。
package comli

import (
	"encoding/binary"
	"strconv"
	"strings"
)

// DecodeValue 按类型把寄存器字节序列解码为字符串值。
func DecodeValue(payloadBytes []byte, dataType, endian string) string {
	payloadBytes = bytePermutation(payloadBytes, endian)
	switch strings.ToLower(strings.TrimSpace(dataType)) {
	case "string":
		return strings.TrimRight(string(payloadBytes), "\x00")
	case "bool":
		if len(payloadBytes) > 0 && payloadBytes[0] != 0 {
			return "1"
		}
		return "0"
	}
	if len(payloadBytes) >= 4 {
		return strconv.FormatInt(int64(int32(binary.BigEndian.Uint32(payloadBytes))), 10)
	}
	if len(payloadBytes) >= 2 {
		return strconv.Itoa(int(int16(binary.BigEndian.Uint16(payloadBytes))))
	}
	if len(payloadBytes) == 1 {
		return strconv.Itoa(int(int8(payloadBytes[0])))
	}
	return ""
}

// EncodeValue 按类型把值编码为寄存器字节序列。
func EncodeValue(textContent, dataType, endian string) []byte {
	number, _ := strconv.ParseFloat(strings.TrimSpace(textContent), 64)
	var writeBuffer []byte
	switch strings.ToLower(strings.TrimSpace(dataType)) {
	case "string":
		writeBuffer = []byte(strings.TrimSpace(textContent))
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
