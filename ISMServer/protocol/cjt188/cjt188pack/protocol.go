// Package cjt188pack —— ISMServer 逆向还原（protocol.go / prefix.go / control.go）。
//
// 依据 analysis/symbols.json：
//
//	Protocol      Encode / GetLen
//	DefaultPrefix EncodePrefix / DecodePrefix
//	Control       Encode / Reset / SetState / SetStates / IsState / IsStates
//
// CJT188（CJ/T 188-2004）户用计量仪表数据传输规约要点：
//
//	帧: 10(起始符) + 地址(7字节BCD) + 控制码(1) + 数据长度(1) + 数据 + 校验(1) + 16(结束符)
//	控制码: bit7=方向(0=表->中心,1=中心->表), bit6=启动标志, bit5..0=功能
//	  0x01 读数据, 0x03 写数据(命令), 0x02 写数据(应答), 0x04 参量设置 ...
//	控制位 bit: 状态字节 CS 按位定义 0=阀控(1关/0开) 等
package cjt188pack

import (
	"errors"
)

// 帧定界符
const (
	cjt188Start = 0x10
	cjt188End   = 0x16
	// cjt188AddrLen 为地址域长度（BCD，6 字节表号 + 1 字节仪表类型）
	cjt188AddrLen = 7
)

// 控制码功能位
const (
	cjt188CtrlRead      = 0x01 // 读出数据
	cjt188CtrlWriteAck  = 0x02 // 写数据应答
	cjt188CtrlWrite     = 0x03 // 写数据
	cjt188CtrlRaisePrio = 0x04 // 更改抄读等级
	cjt188CtrlParam     = 0x08 // 参数设置
	cjt188CtrlReset     = 0x09 // 复位
	cjt188CtrlException = 0x7F // 异常应答
)

// 方向与启动标志
const (
	cjt188DirToCenter = 0x00
	cjt188DirToMeter  = 0x80
	cjt188StartFlag   = 0x40
)

// Exception 异常应答控制码（bit7=1 表示异常）。
type Exception struct {
	// Code 异常编码
	Code byte
}

// Error 实现 error，便于上层直接返回异常。
func (e *Exception) Error() string { return "cjt188: exception 0x" + hex2(e.Code) }

// GetLen 异常控制码固定 1 字节。
func (e *Exception) GetLen() int { return 1 }

// Encode 编码异常控制码。
func (e *Exception) Encode() []byte { return []byte{0x80 | cjt188CtrlException | e.Code} }

// hex2 输出两位十六进制。
func hex2(v byte) string {
	const digits = "0123456789ABCDEF"
	return string([]byte{digits[v>>4], digits[v&0xF]})
}

// Protocol 为 CJT188 报文帧。
type Protocol struct {
	// Addr 地址域（7 字节 BCD）
	Addr [cjt188AddrLen]byte
	// Ctrl 控制码
	Ctrl byte
	// Data 数据域
	Data []byte
	// Check 校验和（自起始符至数据域末字节逐字节累加，取低 8 位）
	Check byte
}

// GetLen 返回整帧长度：1 + 地址 + 控制 + 长度 + 数据 + 校验 + 1。
func (p *Protocol) GetLen() int {
	return 1 + cjt188AddrLen + 1 + 1 + len(p.Data) + 1 + 1
}

// Encode 编码整帧（含起始符、结束符与校验和）。
func (p *Protocol) Encode() []byte {
	out := make([]byte, 0, p.GetLen())
	out = append(out, cjt188Start)
	out = append(out, p.Addr[:]...)
	out = append(out, p.Ctrl)
	out = append(out, byte(len(p.Data)))
	out = append(out, p.Data...)
	sum := byte(0)
	for _, b := range out {
		sum += b
	}
	out = append(out, sum)
	out = append(out, cjt188End)
	return out
}

// NullData 表示无数据域（读数据应答的空数据）。
type NullData struct{}

// GetLen 无数据域长度为 0。
func (n *NullData) GetLen() int { return 0 }

// Encode 编码空数据域。
func (n *NullData) Encode() []byte { return nil }

// Control 为 CJT188 控制码与状态字节。
type Control struct {
	// Code 功能码（低 6 位）
	Code byte
	// Dir 方向位
	Dir byte
	// Started 启动标志
	Started bool
	// CS 状态字节，按位记录设备状态
	CS uint8
}

// NewControl 以功能码构造控制码。
func NewControl(code byte) *Control {
	return &Control{Code: code & 0x3F, Dir: cjt188DirToMeter, Started: true}
}

// Encode 编码 1 字节控制码。
func (c *Control) Encode() []byte {
	v := c.Code & 0x3F
	if c.Dir != 0 {
		v |= 0x80
	}
	if c.Started {
		v |= cjt188StartFlag
	}
	return []byte{v}
}

// Reset 复位控制码（复位功能 + 清除状态字节）。
func (c *Control) Reset() {
	c.Code = cjt188CtrlReset
	c.CS = 0
	c.Started = true
}

// SetState 置位状态字节的第 idx 位。
func (c *Control) SetState(idx uint, on bool) {
	if idx > 7 {
		return
	}
	if on {
		c.CS |= 1 << idx
		return
	}
	c.CS &^= 1 << idx
}

// SetStates 一次性写入完整状态字节。
func (c *Control) SetStates(cs uint8) { c.CS = cs }

// IsState 判断状态字节第 idx 位。
func (c *Control) IsState(idx uint) bool {
	if idx > 7 {
		return false
	}
	return c.CS&(1<<idx) != 0
}

// IsStates 判断状态字节是否命中给定掩码的全部位。
func (c *Control) IsStates(mask uint8) bool { return c.CS&mask == mask }

// Prefix 前缀编解码接口：TCP 透传时无前缀，串口模式需处理 68 起始/结束。
type Prefix interface {
	EncodePrefix(b []byte) []byte
	DecodePrefix(b []byte) ([]byte, error)
}

// DefaultPrefix 为默认前缀：CJT188 以 0x10 起始、0x16 结束，无需额外封装。
type DefaultPrefix struct{}

// EncodePrefix 原样返回（CJT188 自带定界符）。
func (DefaultPrefix) EncodePrefix(b []byte) []byte { return b }

// DecodePrefix 校验首尾定界符后去掉定界符返回中间内容。
func (DefaultPrefix) DecodePrefix(b []byte) ([]byte, error) {
	if len(b) < 2 {
		return nil, errors.New("cjt188: short prefix frame")
	}
	if b[0] != cjt188Start || b[len(b)-1] != cjt188End {
		return nil, errors.New("cjt188: invalid frame delimiter")
	}
	return b[1 : len(b)-1], nil
}
