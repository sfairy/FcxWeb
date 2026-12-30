// Package cjt188pack —— ISMServer 逆向还原（client_option.go）。
//
// 依据 analysis/symbols.json：
//
//	Address Encode / GetLen / GetStrAddress
//	NullData（见 protocol.go）
//	logger（见 log.go）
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
	a := &Address{MeterType: meterType}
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
		a.BCD[i] = byte(hi<<4) | byte(lo)
	}
	return a, nil
}

// GetLen 地址域固定 7 字节。
func (a *Address) GetLen() int { return 7 }

// Encode 编码地址域。
func (a *Address) Encode() []byte {
	out := make([]byte, 0, 7)
	out = append(out, a.BCD[:]...)
	out = append(out, a.MeterType)
	return out
}

// GetStrAddress 返回 12 位十进制表号字符串。
func (a *Address) GetStrAddress() string {
	const digits = "0123456789"
	buf := make([]byte, 0, 12)
	for _, b := range a.BCD {
		buf = append(buf, digits[b>>4], digits[b&0x0F])
	}
	return string(buf)
}

// Number2bcd 将无符号整数编码为定长 BCD（高位在前，宽度 width）。
func Number2bcd(v uint64, width int) []byte {
	out := make([]byte, width)
	for i := width - 1; i >= 0; i-- {
		out[i] = byte(v % 10)
		v /= 10
		out[i] |= byte(v%10) << 4
		v /= 10
	}
	return out
}

// Bcd2Number 将 BCD 字节串解码为无符号整数。
func Bcd2Number(b []byte) uint64 {
	var v uint64
	for _, c := range b {
		v = v*10 + uint64(c>>4)
		v = v*10 + uint64(c&0x0F)
	}
	return v
}

// validateBCD 校验字节是否为合法 BCD（每半字节 <= 9）。
func validateBCD(b []byte) bool {
	for _, c := range b {
		if c>>4 > 9 || c&0x0F > 9 {
			return false
		}
	}
	return true
}

// Bytes2Int 将大端字节串解码为无符号整数。
func Bytes2Int(b []byte) uint64 {
	var v uint64
	for _, c := range b {
		v = v<<8 | uint64(c)
	}
	return v
}

// Int2bytes 将无符号整数编码为 width 字节大端字节串。
func Int2bytes(v uint64, width int) []byte {
	out := make([]byte, width)
	for i := width - 1; i >= 0; i-- {
		out[i] = byte(v)
		v >>= 8
	}
	return out
}

// ToBigEndian 将 16/32/64 位无符号整数转为大端字节串。
func ToBigEndian(v uint64, width int) []byte {
	out := make([]byte, width)
	for i := width - 1; i >= 0; i-- {
		out[i] = byte(v)
		v >>= 8
	}
	return out
}

// Hex2Byte 将两位十六进制字符解析为一个字节，失败返回错误。
func Hex2Byte(s string) (byte, error) {
	if len(s) != 2 {
		return 0, errors.New("cjt188: hex must be 2 chars")
	}
	var v byte
	for i := 0; i < 2; i++ {
		c := s[i]
		var d byte
		switch {
		case c >= '0' && c <= '9':
			d = c - '0'
		case c >= 'a' && c <= 'f':
			d = c - 'a' + 10
		case c >= 'A' && c <= 'F':
			d = c - 'A' + 10
		default:
			return 0, errors.New("cjt188: invalid hex char")
		}
		v = v<<4 | d
	}
	return v, nil
}

// checksumCjt188 计算校验和：逐字节累加取低 8 位。
func checksumCjt188(b []byte) byte {
	var sum byte
	for _, c := range b {
		sum += c
	}
	return sum
}
