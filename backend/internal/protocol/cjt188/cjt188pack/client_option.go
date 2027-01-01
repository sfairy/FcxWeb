// Package cjt188pack —— ISMServer 逆向还原（ClientOption.go）。
//
// 依据 legacy/analysis/symbols.json：
//
//	Address Encode / GetLen / GetStrAddress
//	NullData（见 Protocol.go）
//	logger（见 Log.go）
package cjt188pack

import (
	"errors"
	"strconv"
)

// Address 为 CJT188 地址域：6 字节 BCD 表号 + 1 字节仪表类型。
type Address struct {
	// BCD 6 字节表号（BCD，高位在前）
	BCD [6]byte
	// MeterType 仪表类型（0x10 冷水, 0x20 热水, 0x11 燃气 ...）
	MeterType byte
}

// NewAddress 由字符串表号与仪表类型构造地址。
func NewAddress(meterNo string, meterType byte) (*Address, error) {
	address := &Address{MeterType: meterType}
	if len(meterNo) != 12 {
		return nil, errors.New("cjt188: meter number must be 12 BCD digits")
	}
	for i := 0; i < 6; i++ {
		hi, err := strconv.Atoi(meterNo[i*2 : i*2+1])
		if err != nil {
			return nil, err
		}
		lo, err := strconv.Atoi(meterNo[i*2+1 : i*2+2])
		if err != nil {
			return nil, err
		}
		address.BCD[i] = byte(hi<<4) | byte(lo)
	}
	return address, nil
}

// GetLen 地址域固定 7 字节。
func (address *Address) GetLen() int { return 7 }

// Encode 编码地址域。
func (address *Address) Encode() []byte {
	out := make([]byte, 0, 7)
	out = append(out, address.BCD[:]...)
	out = append(out, address.MeterType)
	return out
}

// GetStrAddress 返回 12 位十进制表号字符串。
func (address *Address) GetStrAddress() string {
	const digits = "0123456789"
	payloadBytes := make([]byte, 0, 12)
	for _, addressValue := range address.BCD {
		payloadBytes = append(payloadBytes, digits[addressValue>>4], digits[addressValue&0x0F])
	}
	return string(payloadBytes)
}

// Number2bcd 将无符号整数编码为定长 BCD（高位在前，宽度 width）。
func Number2bcd(count uint64, width int) []byte {
	out := make([]byte, width)
	for i := width - 1; i >= 0; i-- {
		out[i] = byte(count % 10)
		count /= 10
		out[i] |= byte(count%10) << 4
		count /= 10
	}
	return out
}

// Bcd2Number 将 BCD 字节串解码为无符号整数。
func Bcd2Number(payload []byte) uint64 {
	var count uint64
	for _, numberValue := range payload {
		count = count*10 + uint64(numberValue>>4)
		count = count*10 + uint64(numberValue&0x0F)
	}
	return count
}

// validateBCD 校验字节是否为合法 BCD（每半字节 <= 9）。
func validateBCD(payload []byte) bool {
	for _, bcdValue := range payload {
		if bcdValue>>4 > 9 || bcdValue&0x0F > 9 {
			return false
		}
	}
	return true
}

// Bytes2Int 将大端字节串解码为无符号整数。
func Bytes2Int(payload []byte) uint64 {
	var count uint64
	for _, bytesValue := range payload {
		count = count<<8 | uint64(bytesValue)
	}
	return count
}

// Int2bytes 将无符号整数编码为 width 字节大端字节串。
func Int2bytes(count uint64, width int) []byte {
	out := make([]byte, width)
	for i := width - 1; i >= 0; i-- {
		out[i] = byte(count)
		count >>= 8
	}
	return out
}

// ToBigEndian 将 16/32/64 位无符号整数转为大端字节串。
func ToBigEndian(count uint64, width int) []byte {
	out := make([]byte, width)
	for i := width - 1; i >= 0; i-- {
		out[i] = byte(count)
		count >>= 8
	}
	return out
}

// Hex2Byte 将两位十六进制字符解析为一个字节，失败返回错误。
func Hex2Byte(text string) (byte, error) {
	if len(text) != 2 {
		return 0, errors.New("cjt188: hex must be 2 chars")
	}
	var hexData byte
	for i := 0; i < 2; i++ {
		hexItem := text[i]
		var currentHexData byte
		switch {
		case hexItem >= '0' && hexItem <= '9':
			currentHexData = hexItem - '0'
		case hexItem >= 'a' && hexItem <= 'f':
			currentHexData = hexItem - 'a' + 10
		case hexItem >= 'A' && hexItem <= 'F':
			currentHexData = hexItem - 'A' + 10
		default:
			return 0, errors.New("cjt188: invalid hex char")
		}
		hexData = hexData<<4 | currentHexData
	}
	return hexData, nil
}

// checksumCjt188 计算校验和：逐字节累加取低 8 位。
func checksumCjt188(payload []byte) byte {
	var sum byte
	for _, rawFieldValue := range payload {
		sum += rawFieldValue
	}
	return sum
}
