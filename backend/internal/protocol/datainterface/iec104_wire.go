// Package DataInterface —— IEC 60870-5-104 报文编解码原语。
//
// 逆向还原依据: legacy/analysis/symbols.json（pclntab 符号）。
// 协议规范（IEC 60870-5-104 / 等同 IEC 60870-5-101 应用层）：
//
//	APDU = APCI(6 字节) + ASDU(变长)
//	APCI: 起始字节 0x68 | 长度(1 字节，后续字节数) | 控制域 4 字节
//	控制域: 4 字节
//	  I 格式: bit0=0, 发送序号 15bit, 接收序号 15bit（小端，序号右移 1 位）
//	  S 格式: bit01 = 1, 接收序号
//	  U 格式: bit00/01 = 11
//	ASDU 头: 类型标识(1) 可变结构限定词(1) 传送原因(2, 含OriginatorAddress高字节)
//	         应用服务数据单元公共地址(2) 信息体地址(3)
//
// 全部多字节字段均为小端（LSB 在前），与 101/104 标准一致。
package datainterface

import (
	"encoding/binary"
	"errors"
	"math"
	"time"
)

// IEC104 起始字节与 APCI 长度
const (
	iec104StartByte = 0x68
	iec104APCILen   = 6
	iec104MaxAPDU   = 253 // 104 标准允许的最大 APDU（含 APCI）
)

// 类型标识（TI）
const (
	iec104TIMSingle   = 1   // M_SP_NA_1  单点信息
	iec104TIMDouble   = 3   // M_DP_NA_1  双点信息
	iec104TICommand   = 45  // C_SMNA_1  步位置命令
	iec104TICounter   = 37  // C_ICNA_1  读计数器命令
	iec104TIMeasured  = 13  // M_ME_NC_1  短浮点测量值
	iec104TIBitstring = 15  // M_PS_NA_1  成组单点信息
	iec104TIClockSync = 103 // C_CS_NA_1 时钟同步
	iec104TIRdtField  = 105 // C_RD_NA_1 读命令
)

// 传送原因（COT）
const (
	iec104COTPeriodic       = 1  // 周期循环
	iec104COTBackground     = 2  // 背景扫描
	iec104COTStationInit    = 3  // 站点初始化
	iec104COTRequest        = 5  // 请求标志（总召/计数器请求）
	iec104COTActivation     = 6  // 激活
	iec104COTActivationTerm = 7  // 激活终止
	iec104COTResponse       = 20 // 响应站请求
	iec104COTIntrusion      = 37 // 遗留/突发
)

// iec104Point 描述一个 104 信息体地址对应的工程点。
type iec104Point struct {
	IOA      uint32 // 信息体地址（3 字节）
	PointKey string // FcxWeb 侧点标识
	TypeIdx  uint8  // 期望的类型标识
}

// iec104TypeInfo 描述一个点的值类型（用于调试通道与写入编解码）。
type iec104TypeInfo struct {
	Kind  uint8 // 0=bool 1=int16 2=int32 3=float32 4=float64
	Scale float64
}

// iec104ASDU 为解码后的应用服务数据单元。
type iec104ASDU struct {
	TypeID     uint8
	VS         uint8 // 可变结构限定词：bit0-6 信息体数目，bit7 SQ
	COT        uint16
	Cause      uint8
	Originator uint8
	COMA       uint16
	IOA        uint32
	Body       []byte
}

// errIEC104ShortAPDU 表示报文长度不足一个完整 APDU。
var errIEC104ShortAPDU = errors.New("iec104: short APDU")

// errIEC104StartByte 表示起始字节校验失败。
var errIEC104StartByte = errors.New("iec104: invalid start byte")

// iec104APDU 为一条完整 104 报文。
type iec104APDU struct {
	Len  uint16
	Snd  uint16
	Rcv  uint16
	Kind uint8 // 'I' / 'S' / 'U'
	U    byte  // U 格式功能位
	ASDU *iec104ASDU
}

// iec104EncodeControl 按 I/S/U 格式编码 4 字节控制域。
func iec104EncodeControl(kind byte, snd, rcv uint16, ufmt byte) []byte {
	var controlList [4]byte
	switch kind {
	case 'I':
		controlValue := uint32(snd&0x7FFF) << 17 // 序号 15bit 左移 1 位后占 3 字节
		controlValue |= uint32(rcv&0x7FFF) << 1
		controlValue |= 0 // bit0 = 0
		controlList[0] = byte(controlValue)
		controlList[1] = byte(controlValue >> 8)
		controlList[2] = byte(controlValue >> 16)
		controlList[3] = 0
	case 'S':
		currentControlValue := uint32(rcv&0x7FFF) << 1
		controlList[0] = byte(currentControlValue)
		controlList[1] = byte(currentControlValue >> 8)
		controlList[2] = byte(currentControlValue >> 16)
		controlList[3] = 0x01 // S 格式标识
	case 'U':
		controlList[0] = ufmt | 0x03 // STARTDT/STOPDT/TESTFR 置位 + 固定 bit0/1
		controlList[1], controlList[2], controlList[3] = 0, 0, 0
	}
	return controlList[:]
}

// iec104EncodeASDU 编码 ASDU（头部 6 字节 + 信息体）。
func iec104EncodeASDU(typeID, vs, cause, originator uint8, coma uint16, ioa uint32, body []byte) []byte {
	out := make([]byte, 0, 6+len(body))
	out = append(out, typeID, vs)
	cot := uint16(cause) | uint16(originator)<<8
	out = binary.LittleEndian.AppendUint16(out, cot)
	out = binary.LittleEndian.AppendUint16(out, coma)
	out = append(out, byte(ioa), byte(ioa>>8), byte(ioa>>16))
	out = append(out, body...)
	return out
}

// iec104EncodeAPDU 组装完整 APDU。
func iec104EncodeAPDU(kind byte, snd, rcv uint16, ufmt byte, asdu []byte) []byte {
	total := iec104APCILen + len(asdu)
	out := make([]byte, 0, total)
	out = append(out, iec104StartByte, byte(total-2))
	out = append(out, iec104EncodeControl(kind, snd, rcv, ufmt)...)
	out = append(out, asdu...)
	return out
}

// iec104APCU 从缓冲区解析一条 APCI（不解析 ASDU）。
func iec104APCU(payloadBytes []byte) (iec104APDU, int, error) {
	if len(payloadBytes) < 2 {
		return iec104APDU{}, 0, errIEC104ShortAPDU
	}
	if payloadBytes[0] != iec104StartByte {
		return iec104APDU{}, 0, errIEC104StartByte
	}
	numberValue := uint16(payloadBytes[1])
	if int(2+numberValue) > len(payloadBytes) {
		return iec104APDU{}, 0, errIEC104ShortAPDU
	}
	ctrl := payloadBytes[2:6]
	currentFieldValue := uint32(ctrl[0]) | uint32(ctrl[1])<<8 | uint32(ctrl[2])<<16 | uint32(ctrl[3])<<24
	var iec104APDU2 iec104APDU
	iec104APDU2.Len = numberValue
	switch {
	case ctrl[0]&0x01 == 0: // I 格式
		iec104APDU2.Kind = 'I'
		iec104APDU2.Snd = uint16((currentFieldValue >> 17) & 0x7FFF)
		iec104APDU2.Rcv = uint16((currentFieldValue >> 1) & 0x7FFF)
	case ctrl[0]&0x03 == 0x01: // S 格式
		iec104APDU2.Kind = 'S'
		iec104APDU2.Rcv = uint16((currentFieldValue >> 1) & 0x7FFF)
	default: // U 格式
		iec104APDU2.Kind = 'U'
		iec104APDU2.U = ctrl[0]
	}
	return iec104APDU2, 2 + int(numberValue), nil
}

// iec104DecodeASDU 解析 ASDU 头部与信息体。
func iec104DecodeASDU(payload []byte) (*iec104ASDU, error) {
	if len(payload) < 6 {
		return nil, errIEC104ShortAPDU
	}
	iec104ASDU2 := &iec104ASDU{
		TypeID:     payload[0],
		VS:         payload[1],
		COT:        binary.LittleEndian.Uint16(payload[2:4]),
		COMA:       binary.LittleEndian.Uint16(payload[4:6]),
		Originator: payload[3] >> 6, // 高 2 位
	}
	iec104ASDU2.Cause = payload[2] & 0x3F
	if len(payload) >= 9 {
		iec104ASDU2.IOA = uint32(payload[6]) | uint32(payload[7])<<8 | uint32(payload[8])<<16
	}
	if len(payload) > 9 {
		iec104ASDU2.Body = payload[9:]
	}
	return iec104ASDU2, nil
}

// iec104SequenceCount 返回可变结构限定词中的信息体数目。
func iec104SequenceCount(vs uint8) int { return int(vs & 0x7F) }

// iec104IsSequenceSet 判断 SQ 位（连续引用）。
func iec104IsSequenceSet(vs uint8) bool { return vs&0x80 != 0 }

// iec104DecodeValue 按类型信息把信息体原始字节解码为 float64（调试通道展示用）。
func iec104DecodeValue(payload []byte, ti iec104TypeInfo) float64 {
	if len(payload) == 0 {
		return 0
	}
	var count float64
	switch ti.Kind {
	case 0:
		if payload[0] != 0 {
			count = 1
		}
	case 1:
		if len(payload) >= 2 {
			count = float64(int16(binary.LittleEndian.Uint16(payload)))
		}
	case 2:
		if len(payload) >= 4 {
			count = float64(int32(binary.LittleEndian.Uint32(payload)))
		}
	case 3:
		if len(payload) >= 4 {
			count = float64(math.Float32frombits(binary.LittleEndian.Uint32(payload)))
		}
	default:
		if len(payload) >= 8 {
			count = math.Float64frombits(binary.LittleEndian.Uint64(payload))
		} else if len(payload) >= 4 {
			count = float64(math.Float32frombits(binary.LittleEndian.Uint32(payload)))
		}
	}
	return count * func() float64 {
		if ti.Scale == 0 {
			return 1
		}
		return ti.Scale
	}()
}

// iec104EncodeValue 按类型信息把 float64 编码为信息体原始字节。
func iec104EncodeValue(count float64, ti iec104TypeInfo) []byte {
	if ti.Scale != 0 {
		count = count / ti.Scale
	}
	switch ti.Kind {
	case 0:
		if count != 0 {
			return []byte{1}
		}
		return []byte{0}
	case 1:
		itemList := make([]byte, 2)
		binary.LittleEndian.PutUint16(itemList, uint16(int16(count)))
		return itemList
	case 2:
		currentItemList := make([]byte, 4)
		binary.LittleEndian.PutUint32(currentItemList, uint32(int32(count)))
		return currentItemList
	case 3:
		previousItemList := make([]byte, 4)
		binary.LittleEndian.PutUint32(previousItemList, math.Float32bits(float32(count)))
		return previousItemList
	default:
		nextItemList := make([]byte, 8)
		binary.LittleEndian.PutUint64(nextItemList, math.Float64bits(count))
		return nextItemList
	}
}

// iec104DeadlineAfter 返回一次读写等待的截止时间（连接侧超时用）。
func iec104DeadlineAfter(duration time.Duration) time.Time { return time.Now().Add(duration) }
