// Package iec104 —— FcxWeb 逆向还原（Iec104Wire.go）。
//
// 依据 legacy/analysis/symbols.json（pclntab 符号）与 legacy/analysis/schema.sql（iec104_devices_data_model）。
//
// IEC 60870-5-104 报文结构（全部多字节字段小端）：
//
//	APDU = APCI(6 字节) + ASDU(变长)
//	APCI: 起始字节 0x68 | 长度 APDU(L) | 控制域 4 字节
//	控制域:
//	  I 格式  bit0 = 0，N(S)/N(R) 各 15 bit（>>1 置于 3 字节中）
//	  S 格式  bit0..1 = 01，携带 N(R)
//	  U 格式  bit0..1 = 11，STARTDT act/con、STOPDT act/con、TESTFR act/con、DTM 保留位
//	ASDU: 类型标识(1) 可变结构限定词(1) 传送原因(2，高字节为 OriginatorAddress)
//	      公共地址(2) 信息体地址(3) 信息体(变长)
//
// 品质描述词（QDS）：bit0 IV 怀疑、bit1 NT 非当前值、bit2 SB 溢出、
// bit3..4 OE/FR 杂散/粗调、bit6 BL 局部相关、bit7 SB 阻塞。
package iec104

import (
	"encoding/binary"
	"errors"
	"fmt"
	"math"
	"time"
)

// 链路层常量。
const (
	// startByte 为 APDU 起始字节。
	startByte = 0x68
	// apcuLen 为控制域长度（4 字节）。
	apcuLen = 4
	// apduLenField 为长度字段自身占用的字节数（起始字节 + 长度）。
	apduLenField = 2
	// maxAPDULen 为 104 标准允许的最大 APDU 长度（不含起始字节与长度字段）。
	maxAPDULen = 253
	// maxSeq 为序号上限（15 bit）。
	maxSeq = 0x7FFF
)

// 类型标识（TI，IEC 60870-5-101/104 表 2）。
const (
	tiMSPNA1   uint8 = 1   // M_SP_NA_1  单点信息（遥信）
	tiMMDNA1   uint8 = 9   // M_ME_NA_1  测量值，归一化数据
	tiMDPNA1   uint8 = 11  // M_DP_NA_1  双点信息
	tiMMEUNA1  uint8 = 13  // M_ME_NB_1  测量值，标度化值
	tiMMEXNA1  uint8 = 30  // M_ME_TB_1  测量值，短浮点（带时标 CP56Time2a）
	tiCICNA1   uint8 = 37  // C_IC_NA_1  一般计数器请求（总召）
	tiCISNB1   uint8 = 38  // C_CI_NB_1  计数器请求
	tiCSNDA1   uint8 = 45  // C_SC_NA_1  单点命令（遥控）
	tiCDCNA1   uint8 = 46  // C_DC_NA_1  双点命令
	tiRCMNA1   uint8 = 50  // C_RC_NA_1  升降命令
	tiCSCNA1   uint8 = 100 // C_IC_NA_1（归一化数据）
	tiCDSCNA1  uint8 = 101 // C_DC_NA_1（归一化数据）
	tiClockSyn uint8 = 103 // C_CS_NA_1  时钟同步
	tiCRNA1    uint8 = 105 // C_RD_NA_1  读命令
)

// 传送原因（COT）。
const (
	cotPeriodic       uint8 = 1  // 周期循环
	cotBackground     uint8 = 2  // 背景扫描
	cotStationInit    uint8 = 3  // 站点初始化
	cotRequest        uint8 = 5  // 请求标志（总召/计数器请求）
	cotActivation     uint8 = 6  // 激活
	cotActivationTerm uint8 = 7  // 激活终止
	cotIntrusion      uint8 = 37 // 突发（由事件启动）
	cotResponse       uint8 = 20 // 响应站请求
	cotInRevoc        uint8 = 38 // 停止激活
	cotInDependent    uint8 = 39 // _activation 本地启动
)

// U 格式功能位。
const (
	uStartDtAct byte = 0x07 // STARTDT act
	uStartDtCon byte = 0x0B // STARTDT con
	uStopDtAct  byte = 0x13 // STOPDT act
	uStopDtCon  byte = 0x23 // STOPDT con
	uTestFrAct  byte = 0x43 // TESTFR act
	uTestFrCon  byte = 0x83 // TESTFR con
	uFormatMask byte = 0x03 // U 格式固定位掩码
)

// 品质描述词位掩码。
const (
	qdsIV byte = 0x01 // 怀疑
	qdsNT byte = 0x02 // 非当前值
	qdsSB byte = 0x04 // 溢出
	qdsBL byte = 0x40 // 阻塞
)

// 链路状态。
type linkState byte

const (
	// linkStopped 未启动数据传输（仅允许 U/S 帧）。
	linkStopped linkState = iota
	// linkStarted 已 STARTDT，可收发 I 帧。
	linkStarted
	// linkTestPending 已发出 TESTFR act，等待 TESTFR con。
	linkTestPending
)

// APDU 为一条解析后的 104 报文。
type APDU struct {
	Len   uint16 // 长度字段值（APDU 后续字节数）
	Kind  byte   // 'I' / 'S' / 'U'
	Snd   uint16 // 发送序号 N(S)，I 格式有效
	Rcv   uint16 // 接收序号 N(R)，I/S 格式有效
	UFunc byte   // U 格式功能位（含固定位 0x03）
	ASDU  *ASDU  // I 格式的应用服务数据单元
}

// ASDU 为应用服务数据单元。
type ASDU struct {
	TypeID     uint8  // 类型标识
	VS         uint8  // 可变结构限定词：低 7 位为数目，bit7 为 SQ
	COT        uint16 // 传送原因 + 起源站（高字节）
	Cause      uint8  // 传送原因（低 6 位）
	Originator uint8  // 起源站（bit6..7）
	Positive   bool   // P/N 位（bit7 of COT）
	COMAddress uint16 // 公共地址
	IOA        uint32 // 信息体地址（3 字节）
	Body       []byte // 信息体
}

// Point 为点表中的一个信息体（对应 iec104_devices_data_model 一行）。
type Point struct {
	IOA      uint32 // 信息体地址
	Key      string // FcxWeb 侧点标识（uuid）
	TypeID   uint8  // 类型标识
	Auth     uint8  // 读写权限
	QDS      byte   // 品质描述词
	Scale    float64
	YaoKong  int // 遥控类型
	YaoTiao  int // 遥调类型
	NormEdit int // 遥调归一化系数
}

// Value 为一次带品质与时间的信息体解析结果。
type Value struct {
	Value float64
	QDS   byte
	At    time.Time
}

// 错误。
var (
	// ErrShortAPDU 表示缓冲区不足一个完整 APDU。
	ErrShortAPDU = errors.New("iec104: short APDU")
	// ErrStartByte 表示起始字节校验失败。
	ErrStartByte = errors.New("iec104: invalid start byte")
	// ErrLenRange 表示长度字段越界。
	ErrLenRange = errors.New("iec104: invalid APDU length")
	// ErrASDUShort 表示 ASDU 长度不足。
	ErrASDUShort = errors.New("iec104: short ASDU")
	// ErrSeqMismatch 表示序号校验（k/w 窗口）失败。
	ErrSeqMismatch = errors.New("iec104: sequence number mismatch")
	// ErrDataNotStarted 表示未 STARTDT 就发送 I 帧。
	ErrDataNotStarted = errors.New("iec104: data transfer not started")
)

// EncodeControl 按 I/S/U 格式编码 4 字节控制域。
func EncodeControl(kind byte, snd, rcv uint16, ufunc byte) []byte {
	controlList := make([]byte, apcuLen)
	switch kind {
	case 'I':
		controlValue := uint32(snd&maxSeq)<<17 | uint32(rcv&maxSeq)<<1
		controlList[0], controlList[1], controlList[2] = byte(controlValue), byte(controlValue>>8), byte(controlValue>>16)
	case 'S':
		currentControlValue := uint32(rcv&maxSeq) << 1
		controlList[0], controlList[1], controlList[2] = byte(currentControlValue), byte(currentControlValue>>8), byte(currentControlValue>>16)
		controlList[3] = 0x01
	default:
		controlList[0] = ufunc | uFormatMask
	}
	return controlList
}

// EncodeASDU 编码 ASDU（6 字节头 + 信息体）。
func EncodeASDU(typeID, vs, cause, originator uint8, comAddr uint16, ioa uint32, body []byte) []byte {
	out := make([]byte, 0, 6+len(body))
	out = append(out, typeID, vs)
	out = binary.LittleEndian.AppendUint16(out, uint16(cause)|uint16(originator)<<8)
	out = binary.LittleEndian.AppendUint16(out, comAddr)
	out = append(out, byte(ioa), byte(ioa>>8), byte(ioa>>16))
	return append(out, body...)
}

// EncodeAPDU 组装完整 APDU。
func EncodeAPDU(kind byte, snd, rcv uint16, ufunc byte, asdu []byte) []byte {
	total := apduLenField + apcuLen + len(asdu)
	out := make([]byte, 0, total)
	out = append(out, startByte, byte(total-apduLenField))
	out = append(out, EncodeControl(kind, snd, rcv, ufunc)...)
	return append(out, asdu...)
}

// EncodeUFrame 编码一条 U 格式报文（6 字节）。
func EncodeUFrame(ufunc byte) []byte {
	return EncodeAPDU('U', 0, 0, ufunc, nil)
}

// EncodeSFrame 编码一条 S 格式报文（10 字节，确认到 rcv-1）。
func EncodeSFrame(rcv uint16) []byte {
	return EncodeAPDU('S', 0, rcv, 0, nil)
}

// DecodeAPDU 从缓冲区解析一条 APDU，返回消耗字节数。
func DecodeAPDU(payloadBytes []byte) (APDU, int, error) {
	var aPDU APDU
	if len(payloadBytes) < 2 {
		return aPDU, 0, ErrShortAPDU
	}
	if payloadBytes[0] != startByte {
		return aPDU, 0, ErrStartByte
	}
	numberValue := uint16(payloadBytes[1])
	if numberValue < apcuLen || numberValue > maxAPDULen {
		return aPDU, 0, ErrLenRange
	}
	if int(apduLenField+numberValue) > len(payloadBytes) {
		return aPDU, 0, ErrShortAPDU
	}
	aPDU.Len = numberValue
	if err := validateUpstreamIEC104Frame(payloadBytes[apduLenField : apduLenField+int(numberValue)]); err != nil {
		return aPDU, 0, err
	}
	ctrl := payloadBytes[apduLenField : apduLenField+apcuLen]
	currentFieldValue := binary.LittleEndian.Uint32(ctrl)
	switch {
	case ctrl[0]&0x01 == 0:
		aPDU.Kind = 'I'
		aPDU.Snd = uint16((currentFieldValue >> 17) & maxSeq)
		aPDU.Rcv = uint16((currentFieldValue >> 1) & maxSeq)
		rest := payloadBytes[apduLenField+apcuLen : apduLenField+int(numberValue)]
		if len(rest) < 6 {
			return aPDU, 0, ErrASDUShort
		}
		asdu, err := DecodeASDU(rest)
		if err != nil {
			return aPDU, 0, err
		}
		aPDU.ASDU = asdu
	case ctrl[0]&0x03 == 0x01:
		aPDU.Kind = 'S'
		aPDU.Rcv = uint16((currentFieldValue >> 1) & maxSeq)
	default:
		aPDU.Kind = 'U'
		aPDU.UFunc = ctrl[0]
	}
	return aPDU, apduLenField + int(numberValue), nil
}

// DecodeASDU 解析 ASDU 头部与信息体。
func DecodeASDU(payload []byte) (*ASDU, error) {
	if len(payload) < 6 {
		return nil, ErrASDUShort
	}
	aSDU := &ASDU{
		TypeID:     payload[0],
		VS:         payload[1],
		COT:        binary.LittleEndian.Uint16(payload[2:4]),
		COMAddress: binary.LittleEndian.Uint16(payload[4:6]),
	}
	aSDU.Cause = payload[2] & 0x3F
	aSDU.Originator = payload[3] & 0xC0
	aSDU.Positive = payload[3]&0x40 != 0
	if len(payload) >= 9 {
		aSDU.IOA = uint32(payload[6]) | uint32(payload[7])<<8 | uint32(payload[8])<<16
	} else {
		return nil, ErrASDUShort
	}
	if len(payload) > 9 {
		aSDU.Body = payload[9:]
	}
	return aSDU, nil
}

// SequenceCount 返回可变结构限定词中的信息体数目。
func SequenceCount(vs uint8) int { return int(vs & 0x7F) }

// IsSequenceSet 判断 SQ（连续信息体地址引用）。
func IsSequenceSet(vs uint8) bool { return vs&0x80 != 0 }

// InfoSize 返回某类型标识单个信息体的字节数（不含 IOA）；未知类型返回 0。
func InfoSize(typeID uint8) int {
	switch typeID {
	case tiMSPNA1:
		return 2 // SIQ
	case tiMMDNA1:
		return 5 // 归一化值 4 字节 + QDS
	case tiMDPNA1:
		return 2 // DIQ
	case tiMMEUNA1:
		return 5 // 标度化值 4 字节 + QDS
	case tiMMEXNA1:
		return 13 // 短浮点 + 7 字节三维时标 + QDS
	case tiCICNA1, tiCISNB1:
		return 5 // COI 3 字节 + QOI
	case tiCSNDA1, tiCDCNA1, tiCDSCNA1:
		return 2 // SEC + QOS
	case tiRCMNA1:
		return 3 // SEC + QOS + RL
	case tiCRNA1:
		return 1 // RDA
	default:
		return 0
	}
}

// InfoStride 返回一个信息体在信息体域中的步进（IOA 3 字节 + 信息体）。
// SQ=1 时连续地址，步进仍按 3+size 计算；未知类型按 IOA 自身步进（3 字节）。
func InfoStride(typeID uint8, sq bool) int {
	numberValue := InfoSize(typeID)
	if sq && numberValue > 0 {
		return numberValue
	}
	if numberValue > 0 {
		return 3 + numberValue
	}
	return 3
}

// EncodeQuality 组装品质描述词：有效测点为 0，按 IV/NT/SB/BL 置位。
func EncodeQuality(valid, invalid, notTopical, overflow, blocked bool) byte {
	var qualityData byte
	if invalid {
		qualityData |= qdsIV
	}
	if notTopical {
		qualityData |= qdsNT
	}
	if overflow {
		qualityData |= qdsSB
	}
	if blocked {
		qualityData |= qdsBL
	}
	return qualityData
}

// QualityValid 判断品质是否可信：IV 与 NT 均为 0 时有效。
func QualityValid(qds byte) bool {
	return qds&qdsIV == 0 && qds&qdsNT == 0
}

// DecodeSinglePoint 解析 M_SP_NA_1 / M_DP_NA_1 的 SIQ/DIQ。
// SIQ: bit0 SPI 开关量，bit4..7 ST 过渡/溢出等状态位。
func DecodeSinglePoint(payload []byte) (on bool, st byte, err error) {
	if len(payload) < 1 {
		return false, 0, ErrASDUShort
	}
	return payload[0]&0x01 != 0, payload[0] & 0xF0, nil
}

// EncodeSinglePoint 编码 SIQ。
func EncodeSinglePoint(on bool) []byte {
	if on {
		return []byte{0x01}
	}
	return []byte{0x00}
}

// DecodeDoublePoint 解析 M_DP_NA_1 的 DIQ：bit0..1 DPI，bit2..3 SBA。
func DecodeDoublePoint(payload []byte) (dpi byte, err error) {
	if len(payload) < 1 {
		return 0, ErrASDUShort
	}
	return payload[0] & 0x03, nil
}

// EncodeDoublePoint 编码 DIQ（dpi 0..3）。
func EncodeDoublePoint(dpi byte) []byte {
	return []byte{dpi & 0x03}
}

// DecodeMeasured 解析测量值信息体（归一化/标度化 4 字节整型 + QDS，或带时标短浮点）。
func DecodeMeasured(typeID uint8, payload []byte) (Value, error) {
	var rawFieldValue Value
	switch typeID {
	case tiMMDNA1:
		if len(payload) < 5 {
			return rawFieldValue, ErrASDUShort
		}
		rawFieldValue.Value = float64(int32(binary.LittleEndian.Uint32(payload[:4])))
		rawFieldValue.QDS = payload[4]
	case tiMMEUNA1:
		if len(payload) < 5 {
			return rawFieldValue, ErrASDUShort
		}
		rawFieldValue.Value = float64(int16(binary.LittleEndian.Uint16(payload[:2])))
		rawFieldValue.QDS = payload[2]
	case tiMMEXNA1:
		if len(payload) < 13 {
			return rawFieldValue, ErrASDUShort
		}
		rawFieldValue.Value = float64(math.Float32frombits(binary.LittleEndian.Uint32(payload[:4])))
		rawFieldValue.At = decodeCP56Time(payload[4:11])
		rawFieldValue.QDS = payload[11]
	default:
		return rawFieldValue, fmt.Errorf("iec104: 类型标识 %d 不含测量值信息体", typeID)
	}
	return rawFieldValue, nil
}

// EncodeMeasured 编码测量值信息体：默认按 M_ME_TB_1 短浮点 + 7 字节三维时标 + QDS。
func EncodeMeasured(typeID uint8, numericValue float64, at time.Time, qds byte) ([]byte, error) {
	switch typeID {
	case tiMMDNA1, tiMMEUNA1:
		raw := int32(math.Round(numericValue))
		measuredList := make([]byte, 5)
		binary.LittleEndian.PutUint32(measuredList[:4], uint32(raw))
		measuredList[4] = qds
		return measuredList, nil
	case tiMMEXNA1:
		currentMeasuredList := make([]byte, 12)
		binary.LittleEndian.PutUint32(currentMeasuredList[:4], math.Float32bits(float32(numericValue)))
		copy(currentMeasuredList[4:11], encodeCP56Time(at))
		currentMeasuredList[11] = qds
		return currentMeasuredList, nil
	default:
		return nil, fmt.Errorf("iec104: 类型标识 %d 不含测量值信息体", typeID)
	}
}

// decodeCP56Time 解析 7 字节三维时标（CP56Time2a，省略秒的小数与时区）。
func decodeCP56Time(payload []byte) time.Time {
	if len(payload) < 7 {
		return time.Time{}
	}
	ms := int(payload[0]) | int(payload[1])<<8
	minute := int(payload[2]) & 0x3F
	hour := int(payload[3]) & 0x1F
	day := int(payload[4]) & 0x1F
	mon := int(payload[5]) & 0x0F
	year := int(payload[6])&0x7F + 2000
	if mon < 1 || mon > 12 {
		mon = 1
	}
	if day < 1 {
		day = 1
	}
	return time.Date(year, time.Month(mon), day, hour, minute, 0, ms*int(time.Millisecond), time.Local)
}

// encodeCP56Time 编码 7 字节三维时标。
func encodeCP56Time(timestamp time.Time) []byte {
	if timestamp.IsZero() {
		timestamp = time.Now()
	}
	timestamp = timestamp.In(time.Local)
	timeList := make([]byte, 7)
	binary.LittleEndian.PutUint16(timeList, uint16(timestamp.Nanosecond()/int(time.Millisecond)))
	timeList[2] = byte(timestamp.Minute())
	timeList[3] = byte(timestamp.Hour())
	timeList[4] = byte(timestamp.Day())
	timeList[5] = byte(int(timestamp.Month()))
	timeList[6] = byte(timestamp.Year() - 2000)
	return timeList
}

// EncodeClockSync 编码 C_CS_NA_1 时钟同步信息体（7 字节 CP56Time2a，IOA=0）。
func EncodeClockSync(timestamp time.Time) []byte { return encodeCP56Time(timestamp) }

// DecodeClockSync 解析时钟同步信息体为时间。
func DecodeClockSync(payload []byte) time.Time { return decodeCP56Time(payload) }

// EncodeCommand 编码遥控/遥调命令信息体（SEC 2 字节 + QOS 1 字节）。
// SCS: bit0 SCS 命令值、bit1..2 SQB 选择、bit3 QU Qualifier（脉冲/电平）。
func EncodeCommand(digital bool, selectBeforeOperate, pulse bool, numericValue float64) []byte {
	if digital {
		sec := uint16(0)
		if numericValue != 0 {
			sec = 1
		}
		if selectBeforeOperate {
			sec |= 0x02
		}
		if pulse {
			sec |= 0x08
		}
		commandList := make([]byte, 3)
		binary.LittleEndian.PutUint16(commandList, sec)
		return commandList
	}
	currentCommandList := make([]byte, 3)
	binary.LittleEndian.PutUint16(currentCommandList, uint16(math.Round(numericValue)))
	if selectBeforeOperate {
		currentCommandList[0] |= 0x02
	}
	return currentCommandList
}

// DecodeCommand 解析命令信息体，返回状态值与选择/脉冲标志。
func DecodeCommand(payload []byte) (numericValue float64, selectBeforeOperate, pulse bool, err error) {
	if len(payload) < 3 {
		return 0, false, false, ErrASDUShort
	}
	sec := binary.LittleEndian.Uint16(payload)
	selectBeforeOperate = sec&0x02 != 0
	pulse = sec&0x08 != 0
	numericValue = float64(int16(sec))
	return numericValue, selectBeforeOperate, pulse, nil
}

// BuildSequence 解析信息体序列，返回 (信息体地址步进后的 IOA, 信息体切片)。
func BuildSequence(asdu *ASDU) ([]uint32, error) {
	if asdu == nil {
		return nil, ErrASDUShort
	}
	if IsSequenceSet(asdu.VS) {
		numberValue := SequenceCount(asdu.VS)
		stride := InfoStride(asdu.TypeID, true)
		if stride <= 0 {
			stride = 1
		}
		if len(asdu.Body) < stride*numberValue {
			return nil, ErrASDUShort
		}
		out := make([]uint32, numberValue)
		for i := 0; i < numberValue; i++ {
			out[i] = asdu.IOA + uint32(i*stride)
		}
		return out, nil
	}
	currentNumberValue := SequenceCount(asdu.VS)
	stride := InfoStride(asdu.TypeID, false)
	if stride <= 0 {
		stride = 3
	}
	need := stride * currentNumberValue
	if need <= 0 {
		need = len(asdu.Body)
	}
	if len(asdu.Body) < need {
		return nil, ErrASDUShort
	}
	out := make([]uint32, 0, currentNumberValue)
	for i := 0; i < currentNumberValue && (i+1)*stride <= len(asdu.Body); i++ {
		base := i * stride
		ioa := uint32(asdu.Body[base]) | uint32(asdu.Body[base+1])<<8 | uint32(asdu.Body[base+2])<<16
		out = append(out, ioa)
	}
	return out, nil
}

// SeqNext 返回下一个序号（模 32768）。
func SeqNext(seq uint16) uint16 { return (seq + 1) & maxSeq }

// SeqAcked 判断对端确认序号 ack 是否已覆盖 seq（模 32768 环形比较）。
func SeqAcked(seq, ack uint16) bool {
	diff := int(ack - seq)
	if diff < 0 {
		diff += int(maxSeq) + 1
	}
	return diff > 0
}
