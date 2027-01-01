// Package protocol —— ISMServer 逆向还原（HJ212 报文帧编解码）。
//
// 依据 legacy/analysis/symbols.json：Header/Message/HJ212_2011/HJ212_2031/
// HJ212_2051/HJ212_2061/HJ212_9014 各提供 Encode/Decode，Message 另有内部 decode。
//
// HJ212-2017 数据格式：
//
//	QN=2011  唯一识别码
//	QN=2041  实时数据（含状态码 F- 等）
//	QN=2051  历史数据
//	QN=2061  设备工况（报警）
//	QN=9014  数据请求（应答/命令）
//	完整报文: DataLen \n QN=xxxx;ST=..;CN=....;PW=.....;MN=...;Flag=..;Time=...; \n DataArea \n CRC \r\n
package protocol

import (
	"bytes"
	"encoding/binary"
	"errors"
	"fmt"
	"strings"
)

// ErrHJ212ShortFrame 表示帧长度不足。
var ErrHJ212ShortFrame = errors.New("hj212: short frame")

// ErrHJ212CRCMismatch 表示 CRC 校验失败。
var ErrHJ212CRCMismatch = errors.New("hj212: crc mismatch")

// HJ212Field 为一个 key=value 字段。
type HJ212Field struct {
	Key   string
	Value string
}

// Fields 将分号分隔的字段串解析为键值对。
func Fields(text string) []HJ212Field {
	out := make([]HJ212Field, 0, 8)
	for _, seg := range strings.Split(text, hj212FieldSep) {
		if seg == "" {
			continue
		}
		if i := strings.IndexByte(seg, '='); i > 0 {
			out = append(out, HJ212Field{Key: seg[:i], Value: seg[i+1:]})
		}
	}
	return out
}

// JoinFields 将键值对编码为分号分隔串（末尾不带分号）。
func JoinFields(fs []HJ212Field) string {
	var buffer bytes.Buffer
	for i, fieldsValue := range fs {
		if i > 0 {
			buffer.WriteString(hj212FieldSep)
		}
		buffer.WriteString(fieldsValue.Key)
		buffer.WriteByte('=')
		buffer.WriteString(fieldsValue.Value)
	}
	return buffer.String()
}

// Header 为 HJ212 报文头（长度行 + 字段行）。
type Header struct {
	// DataLen 为数据区字节数
	DataLen int
	// QN 数据类型
	QN string
	// ST 系统编号
	ST string
	// CN 命令编号
	CN string
	// PW 访问密码
	PW string
	// MN 设备唯一标识
	MN string
	// Flag 标志位
	Flag string
	// Time 请求时间
	Time string
	// Raw 原始字段行（不含结尾换行）
	Raw string
}

// Message 为一条完整 HJ212 报文。
type Message struct {
	Header Header
	// Data 数据区（已去 CRC）
	Data string
	// Items 数据区解析出的字段
	Items []HJ212Field
	// CRC 校验码（16 进制大写）
	CRC string
}

// Decode 解析完整报文：头行 + 数据区 + [CRC] + \r\n。
func (message *Message) Decode(payloadBytes []byte) (int, error) {
	rawFieldValue, err := message.Header.Decode(payloadBytes)
	if err != nil {
		return 0, err
	}
	rest := payloadBytes[rawFieldValue:]
	// 数据区以 [CRC]\r\n 结束
	li := bytes.IndexByte(rest, hj212CRCEnd)
	if li < 0 {
		return 0, ErrHJ212ShortFrame
	}
	ri := bytes.LastIndexByte(rest[:li], hj212CRCStart)
	if ri < 0 {
		return 0, ErrHJ212ShortFrame
	}
	message.Data = string(rest[:ri])
	message.CRC = strings.TrimRight(string(rest[ri+1:li]), "\r\n")
	return li + 1 + 2, nil
}

// decode 解析数据区为字段列表（供 Encode 复用）。
func (message *Message) decode() {
	message.Items = Fields(message.Data)
}

// Encode 编码完整报文，并自动补齐数据长度与 CRC。
func (message *Message) Encode() []byte {
	if len(message.Items) > 0 {
		message.Data = JoinFields(message.Items)
	}
	message.Header.DataLen = len(message.Data)
	crc := CRCCheckout([]byte(message.Header.Raw + hj212FieldSep + message.Data))
	var buffer bytes.Buffer
	buffer.Write(message.Header.Encode())
	buffer.WriteString(message.Data)
	buffer.WriteString(hj212FieldSep)
	buffer.WriteString(strings.ToUpper(fmt.Sprintf("%04X", crc)))
	buffer.WriteString(string(hj212CRCEnd))
	buffer.WriteString("\r\n")
	return buffer.Bytes()
}

// CPayload 为数据区通用负载（QN=2011/2041/2051/2061/9014 共用字段集）。
type CPayload struct {
	// CP 序号，从 0001 开始递增
	CP string
	// PW 访问密码
	PW string
	// MN 设备标识
	MN string
	// Flag 标志位
	Flag string
	// Data 数据项，形如 R001-RealgValue-R001-R001,21020
	Items []string
	// Rtdata 实时/历史数据行（QN=2041/2051）
	Rtdata []Rtdatum
}

// Rtdatum 为一条数据项：PolluteCode-Value-Flag-RtdFlag,CP2Flag,DataType,MinVal,MaxVal
type Rtdatum struct {
	PolluteCode string
	Value       string
	DataFlag    string
	RtdFlag     string
	CP2Flag     string
	DataType    string
	MinVal      string
	MaxVal      string
}

// PayloadFields 将负载编码为数据区分号串。
func (cPayload *CPayload) PayloadFields() []HJ212Field {
	return []HJ212Field{
		{Key: "CP", Value: cPayload.CP},
		{Key: "PW", Value: cPayload.PW},
		{Key: "MN", Value: cPayload.MN},
		{Key: "Flag", Value: cPayload.Flag},
		{Key: "Data", Value: strings.Join(cPayload.Items, hj212FieldSep)},
	}
}

// parseRtdatum 解析单条数据项。
func parseRtdatum(text string) Rtdatum {
	var rtdatum Rtdatum
	parts := strings.Split(text, ",")
	currentParts := strings.Split(parts[0], "-")
	if len(currentParts) > 0 {
		rtdatum.PolluteCode = currentParts[0]
	}
	if len(currentParts) > 1 {
		rtdatum.Value = currentParts[1]
	}
	if len(currentParts) > 2 {
		rtdatum.DataFlag = currentParts[2]
	}
	if len(currentParts) > 3 {
		rtdatum.RtdFlag = currentParts[3]
	}
	if len(parts) > 1 {
		rtdatum.CP2Flag = parts[1]
	}
	if len(parts) > 2 {
		rtdatum.DataType = parts[2]
	}
	if len(parts) > 3 {
		rtdatum.MinVal = parts[3]
	}
	if len(parts) > 4 {
		rtdatum.MaxVal = parts[4]
	}
	return rtdatum
}

// parseCP 从数据区字符串解析负载。
func parseCP(payloadText string) *CPayload {
	cPayload := &CPayload{}
	for _, cpValue := range Fields(payloadText) {
		switch cpValue.Key {
		case "CP":
			cPayload.CP = cpValue.Value
		case "PW":
			cPayload.PW = cpValue.Value
		case "MN":
			cPayload.MN = cpValue.Value
		case "Flag":
			cPayload.Flag = cpValue.Value
		case "Data":
			cPayload.Items = strings.Split(cpValue.Value, hj212FieldSep)
		}
	}
	return cPayload
}

// HJ212_2011 为 QN=2011 通讯协议版本号报文。
type HJ212_2011 struct {
	// Version 协议版本号，形如 HJ212-2017
	Version string
	CPayload
}

// HJ212_2031 为 QN=2031 通讯协议报文（数据请求应答格式）。
type HJ212_2031 struct {
	CPayload
}

// HJ212_2051 为 QN=2051 实时数据报文。
type HJ212_2051 struct {
	CPayload
}

// HJ212_2061 为 QN=2061 历史数据报文。
type HJ212_2061 struct {
	CPayload
}

// HJ212_9014 为 QN=9014 数据请求报文。
type HJ212_9014 struct {
	// Rtdata 请求的数据项列表
	Rtdata []Rtdatum
	CPayload
}

// _ 保证 binary 依赖在需要 32 位计数扩展时可用。
var _ = binary.LittleEndian.Uint32
