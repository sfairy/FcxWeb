// Package cjt188pack —— CJT188 异常应答（Exception.go）。
package cjt188pack

// Exception 异常应答控制码（bit7=1 表示异常）。
type Exception struct {
	// Code 异常编码
	Code byte
}

// Error 实现 error，便于上层直接返回异常。
func (exception *Exception) Error() string { return "cjt188: exception 0x" + hex2(exception.Code) }

// GetLen 异常控制码固定 1 字节。
func (exception *Exception) GetLen() int { return 1 }

// Encode 编码异常控制码。
func (exception *Exception) Encode() []byte {
	return []byte{0x80 | cjt188CtrlException | exception.Code}
}

// hex2 输出两位十六进制。
func hex2(payloadData byte) string {
	const digits = "0123456789ABCDEF"
	return string([]byte{digits[payloadData>>4], digits[payloadData&0xF]})
}
