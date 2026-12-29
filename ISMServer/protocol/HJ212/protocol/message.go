// Package protocol —— ISMServer 逆向还原（HJ212 报文帧编解码）。
//
// 依据 analysis/symbols.json：Header/Message/HJ212_2011/HJ212_2031/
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

// 报文分隔符
const (
	hj212FieldSep = ";"
	hj212SegSep   = '\n'
	hj212CRCStart = '['
	hj212CRCEnd   = ']'
	hj212TailSep  = '\r'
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
func Fields(s string) []HJ212Field {
	out := make([]HJ212Field, 0, 8)
	for _, seg := range strings.Split(s, hj212FieldSep) {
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
	var b bytes.Buffer
	for i, f := range fs {
		if i > 0 {
			b.WriteString(hj212FieldSep)
		}
		b.WriteString(f.Key)
		b.WriteByte('=')
		b.WriteString(f.Value)
	}
	return b.String()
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

// Encode 编码报文头行（DataLen 行 + 字段行）。
func (h *Header) Encode() []byte {
	var b bytes.Buffer
	fmt.Fprintf(&b, "%04d\n", h.DataLen)
	b.WriteString(h.Raw)
	b.WriteByte(hj212SegSep)
	return b.Bytes()
}

// Decode 从缓冲区解析报文头，返回消耗的字节数。
func (h *Header) Decode(buf []byte) (int, error) {
	i := bytes.IndexByte(buf, hj212SegSep)
	if i < 0 {
		return 0, ErrHJ212ShortFrame
	}
	n := 0
	if _, err := fmt.Sscanf(string(buf[:i]), "%d", &n); err != nil {
		return 0, err
	}
	j := bytes.IndexByte(buf[i+1:], hj212SegSep)
	if j < 0 {
		return 0, ErrHJ212ShortFrame
	}
	h.DataLen = n
	h.Raw = string(buf[i+1 : i+1+j])
	for _, f := range Fields(h.Raw) {
		switch f.Key {
		case "QN":
			h.QN = f.Value
		case "ST":
			h.ST = f.Value
		case "CN":
			h.CN = f.Value
		case "PW":
			h.PW = f.Value
		case "MN":
			h.MN = f.Value
		case "Flag":
			h.Flag = f.Value
		case "Time":
			h.Time = f.Value
		}
	}
	return i + 1 + j + 1, nil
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
func (m *Message) Decode(buf []byte) (int, error) {
	n, err := m.Header.Decode(buf)
	if err != nil {
		return 0, err
	}
	rest := buf[n:]
	// 数据区以 [CRC]\r\n 结束
	li := bytes.IndexByte(rest, hj212CRCEnd)
	if li < 0 {
		return 0, ErrHJ212ShortFrame
	}
	ri := bytes.LastIndexByte(rest[:li], hj212CRCStart)
	if ri < 0 {
		return 0, ErrHJ212ShortFrame
	}
	m.Data = string(rest[:ri])
	m.CRC = strings.TrimRight(string(rest[ri+1:li]), "\r\n")
	return li + 1 + 2, nil
}

// decode 解析数据区为字段列表（供 Encode 复用）。
func (m *Message) decode() {
	m.Items = Fields(m.Data)
}

// Encode 编码完整报文，并自动补齐数据长度与 CRC。
func (m *Message) Encode() []byte {
	if len(m.Items) > 0 {
		m.Data = JoinFields(m.Items)
	}
	m.Header.DataLen = len(m.Data)
	crc := CRCCheckout([]byte(m.Header.Raw + hj212FieldSep + m.Data))
	var b bytes.Buffer
	b.Write(m.Header.Encode())
	b.WriteString(m.Data)
	b.WriteString(hj212FieldSep)
	b.WriteString(strings.ToUpper(fmt.Sprintf("%04X", crc)))
	b.WriteString(string(hj212CRCEnd))
	b.WriteString("\r\n")
	return b.Bytes()
}

// CRCCheckout 计算 HJ212 校验码：逐字节累加后对 65536 取模。
func CRCCheckout(b []byte) uint16 {
	var sum uint32
	for _, c := range b {
		sum += uint32(c)
	}
	return uint16(sum & 0xFFFF)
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
func (p *CPayload) PayloadFields() []HJ212Field {
	return []HJ212Field{
		{Key: "CP", Value: p.CP},
		{Key: "PW", Value: p.PW},
		{Key: "MN", Value: p.MN},
		{Key: "Flag", Value: p.Flag},
		{Key: "Data", Value: strings.Join(p.Items, hj212FieldSep)},
	}
}

// parseRtdatum 解析单条数据项。
func parseRtdatum(s string) Rtdatum {
	var d Rtdatum
	parts := strings.Split(s, ",")
	f := strings.Split(parts[0], "-")
	if len(f) > 0 {
		d.PolluteCode = f[0]
	}
	if len(f) > 1 {
		d.Value = f[1]
	}
	if len(f) > 2 {
		d.DataFlag = f[2]
	}
	if len(f) > 3 {
		d.RtdFlag = f[3]
	}
	if len(parts) > 1 {
		d.CP2Flag = parts[1]
	}
	if len(parts) > 2 {
		d.DataType = parts[2]
	}
	if len(parts) > 3 {
		d.MinVal = parts[3]
	}
	if len(parts) > 4 {
		d.MaxVal = parts[4]
	}
	return d
}

// parseCP 从数据区字符串解析负载。
func parseCP(data string) *CPayload {
	p := &CPayload{}
	for _, f := range Fields(data) {
		switch f.Key {
		case "CP":
			p.CP = f.Value
		case "PW":
			p.PW = f.Value
		case "MN":
			p.MN = f.Value
		case "Flag":
			p.Flag = f.Value
		case "Data":
			p.Items = strings.Split(f.Value, hj212FieldSep)
		}
	}
	return p
}

// HJ212_2011 为 QN=2011 通讯协议版本号报文。
type HJ212_2011 struct {
	// Version 协议版本号，形如 HJ212-2017
	Version string
	CPayload
}

// Decode 解析 QN=2011 报文。
func (m *HJ212_2011) Decode(buf []byte) (int, error) {
	var msg Message
	n, err := msg.Decode(buf)
	if err != nil {
		return 0, err
	}
	m.Version = msg.Data
	return n, nil
}

// Encode 编码 QN=2011 报文。
func (m *HJ212_2011) Encode() []byte {
	msg := &Message{Data: m.Version}
	msg.Header = Header{QN: "2011", Raw: JoinFields([]HJ212Field{
		{Key: "QN", Value: "2011"},
		{Key: "PW", Value: m.PW},
		{Key: "MN", Value: m.MN},
		{Key: "Flag", Value: m.Flag},
	})}
	return msg.Encode()
}

// HJ212_2031 为 QN=2031 通讯协议报文（数据请求应答格式）。
type HJ212_2031 struct {
	CPayload
}

// Decode 解析 QN=2031 报文。
func (m *HJ212_2031) Decode(buf []byte) (int, error) {
	var msg Message
	n, err := msg.Decode(buf)
	if err != nil {
		return 0, err
	}
	*m = HJ212_2031{CPayload: *parseCP(msg.Data)}
	return n, nil
}

// Encode 编码 QN=2031 报文。
func (m *HJ212_2031) Encode() []byte {
	msg := &Message{Data: JoinFields(m.PayloadFields())}
	msg.Header = Header{QN: "2031", Raw: JoinFields([]HJ212Field{
		{Key: "QN", Value: "2031"},
		{Key: "PW", Value: m.PW},
		{Key: "MN", Value: m.MN},
		{Key: "Flag", Value: m.Flag},
	})}
	return msg.Encode()
}

// HJ212_2051 为 QN=2051 实时数据报文。
type HJ212_2051 struct {
	CPayload
}

// Decode 解析 QN=2051 报文。
func (m *HJ212_2051) Decode(buf []byte) (int, error) {
	var msg Message
	n, err := msg.Decode(buf)
	if err != nil {
		return 0, err
	}
	*m = HJ212_2051{CPayload: *parseCP(msg.Data)}
	for _, it := range m.Items {
		m.Rtdata = append(m.Rtdata, parseRtdatum(it))
	}
	return n, nil
}

// Encode 编码 QN=2051 报文。
func (m *HJ212_2051) Encode() []byte {
	msg := &Message{Data: JoinFields(m.PayloadFields())}
	msg.Header = Header{QN: "2051", Raw: JoinFields([]HJ212Field{
		{Key: "QN", Value: "2051"},
		{Key: "PW", Value: m.PW},
		{Key: "MN", Value: m.MN},
		{Key: "Flag", Value: m.Flag},
	})}
	return msg.Encode()
}

// HJ212_2061 为 QN=2061 历史数据报文。
type HJ212_2061 struct {
	CPayload
}

// Decode 解析 QN=2061 报文。
func (m *HJ212_2061) Decode(buf []byte) (int, error) {
	var msg Message
	n, err := msg.Decode(buf)
	if err != nil {
		return 0, err
	}
	*m = HJ212_2061{CPayload: *parseCP(msg.Data)}
	for _, it := range m.Items {
		m.Rtdata = append(m.Rtdata, parseRtdatum(it))
	}
	return n, nil
}

// Encode 编码 QN=2061 报文。
func (m *HJ212_2061) Encode() []byte {
	msg := &Message{Data: JoinFields(m.PayloadFields())}
	msg.Header = Header{QN: "2061", Raw: JoinFields([]HJ212Field{
		{Key: "QN", Value: "2061"},
		{Key: "PW", Value: m.PW},
		{Key: "MN", Value: m.MN},
		{Key: "Flag", Value: m.Flag},
	})}
	return msg.Encode()
}

// HJ212_9014 为 QN=9014 数据请求报文。
type HJ212_9014 struct {
	// Rtdata 请求的数据项列表
	Rtdata []Rtdatum
	CPayload
}

// Decode 解析 QN=9014 报文。
func (m *HJ212_9014) Decode(buf []byte) (int, error) {
	var msg Message
	n, err := msg.Decode(buf)
	if err != nil {
		return 0, err
	}
	*m = HJ212_9014{CPayload: *parseCP(msg.Data)}
	for _, it := range m.Items {
		m.Rtdata = append(m.Rtdata, parseRtdatum(it))
	}
	return n, nil
}

// Encode 编码 QN=9014 报文。
func (m *HJ212_9014) Encode() []byte {
	msg := &Message{Data: JoinFields(m.PayloadFields())}
	msg.Header = Header{QN: "9014", Raw: JoinFields([]HJ212Field{
		{Key: "QN", Value: "9014"},
		{Key: "PW", Value: m.PW},
		{Key: "MN", Value: m.MN},
		{Key: "Flag", Value: m.Flag},
	})}
	return msg.Encode()
}

// _ 保证 binary 依赖在需要 32 位计数扩展时可用。
var _ = binary.LittleEndian.Uint32
