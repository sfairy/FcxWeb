// Package cjt188pack —— ISMServer 逆向还原（Protocol.go / Prefix.go / Control.go）。
//
// 依据 legacy/analysis/symbols.json：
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
func (protocol *Protocol) GetLen() int {
	return 1 + cjt188AddrLen + 1 + 1 + len(protocol.Data) + 1 + 1
}

// Encode 编码整帧（含起始符、结束符与校验和）。
func (protocol *Protocol) Encode() []byte {
	out := make([]byte, 0, protocol.GetLen())
	out = append(out, cjt188Start)
	out = append(out, protocol.Addr[:]...)
	out = append(out, protocol.Ctrl)
	out = append(out, byte(len(protocol.Data)))
	out = append(out, protocol.Data...)
	sum := byte(0)
	for _, protocolValue := range out {
		sum += protocolValue
	}
	out = append(out, sum)
	out = append(out, cjt188End)
	return out
}

// NullData 表示无数据域（读数据应答的空数据）。
type NullData struct{}

// GetLen 无数据域长度为 0。
func (nullData *NullData) GetLen() int { return 0 }

// Encode 编码空数据域。
func (nullData *NullData) Encode() []byte { return nil }
