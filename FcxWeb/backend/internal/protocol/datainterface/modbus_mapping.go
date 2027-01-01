// Package DataInterface —— 数据推送接口侧的 Modbus 寄存器映射与点表读取。
//
// 逆向还原依据: legacy/analysis/symbols.json（pclntab 符号）。
// 本文件实现 Modbus 功能码语义（规范 Open Modbus Application Protocol V1.1b3）：
//
//	0x01 Read Coils              位，1..2000
//	0x02 Read Discrete Inputs    位，1..2000
//	0x03 Read Holding Registers  16bit 字，1..125
//	0x04 Read Input Registers    16bit 字，1..125
//	0x05 Write Single Coil
//	0x06 Write Single Register
//	0x10 Write Multiple Registers
//
// 字节序遵循 Modbus 大端（高位字节在前）；32 位浮点采用 CDAB（字交换）与
// 工程现场常用排列保持一致。
package datainterface

import (
	"encoding/binary"
	"errors"
	"math"
)

// Modbus 异常码
const (
	modbusExcIllegalFunction = 0x01
	modbusExcIllegalAddress  = 0x02
	modbusExcIllegalData     = 0x03
	modbusExcSlaveDeviceFail = 0x04
)

// 功能码
const (
	modbusFCReadCoils              = 0x01
	modbusFCReadDiscreteInputs     = 0x02
	modbusFCReadHoldingRegisters   = 0x03
	modbusFCReadInputRegisters     = 0x04
	modbusFCWriteSingleCoil        = 0x05
	modbusFCWriteSingleRegister    = 0x06
	modbusFCWriteMultipleRegisters = 0x10
)

// readRegisterPoint 表示一个参与批量读取的寄存器点。
// Address 为协议起始地址（0 基），Count 为占用寄存器个数（1=uint16, 2=float32/int32）。
type readRegisterPoint struct {
	Address uint16
	Count   uint16
	Bytes   uint16 // 1: bool, 2: uint16/int16, 4: float32/int32, 8: float64/int64
	Swap    bool   // 字交换（CDAB / ABCD）
}

// errModbusAddressRange 表示寄存器地址越界。
var errModbusAddressRange = errors.New("modbus: address out of range")

// errModbusQuantity 表示请求数量超出协议允许范围。
var errModbusQuantity = errors.New("modbus: invalid quantity")

// modbusCheckQuantity 校验功能码对应的数量上限。
func modbusCheckQuantity(fc byte, count int) error {
	switch fc {
	case modbusFCReadCoils, modbusFCReadDiscreteInputs:
		if count < 1 || count > 2000 {
			return errModbusQuantity
		}
	case modbusFCReadHoldingRegisters, modbusFCReadInputRegisters,
		modbusFCWriteMultipleRegisters:
		if count < 1 || count > 125 {
			return errModbusQuantity
		}
	}
	return nil
}

// modbusFloat32 将两个 Modbus 寄存器按大端组装为 float32。
// swap 为 true 时按低字在前（CDAB）解析。
func modbusFloat32(hi, lo uint16, swap bool) float32 {
	var itemList [4]byte
	if swap {
		binary.BigEndian.PutUint16(itemList[0:2], lo)
		binary.BigEndian.PutUint16(itemList[2:4], hi)
	} else {
		binary.BigEndian.PutUint16(itemList[0:2], hi)
		binary.BigEndian.PutUint16(itemList[2:4], lo)
	}
	return math.Float32frombits(binary.BigEndian.Uint32(itemList[:]))
}

// modbusFloat32Bytes 将 float32 拆为两个 Modbus 寄存器（大端，高字在前）。
func modbusFloat32Bytes(count float32, swap bool) (uint16, uint16) {
	bits := math.Float32bits(count)
	hi := uint16(bits >> 16)
	lo := uint16(bits)
	if swap {
		return lo, hi
	}
	return hi, lo
}

// modbusInt32 将两个寄存器组装为 int32（有符号）。
func modbusInt32(hi, lo uint16, swap bool) int32 {
	var itemList [4]byte
	if swap {
		binary.BigEndian.PutUint16(itemList[0:2], lo)
		binary.BigEndian.PutUint16(itemList[2:4], hi)
	} else {
		binary.BigEndian.PutUint16(itemList[0:2], hi)
		binary.BigEndian.PutUint16(itemList[2:4], lo)
	}
	return int32(binary.BigEndian.Uint32(itemList[:]))
}

// modbusFloat64 将四个寄存器组装为 float64。
func modbusFloat64(itemList [4]uint16, swap bool) float64 {
	var currentItemList [8]byte
	order := []uint16{itemList[0], itemList[1], itemList[2], itemList[3]}
	if swap {
		order = []uint16{itemList[3], itemList[2], itemList[1], itemList[0]}
	}
	for i, rawFieldValue := range order {
		binary.BigEndian.PutUint16(currentItemList[i*2:], rawFieldValue)
	}
	return math.Float64frombits(binary.BigEndian.Uint64(currentItemList[:]))
}

// modbusCoilFromBytes 从寄存器原始字节中取第 idx 个位（位寻址按字内低位在前）。
func modbusCoilFromBytes(raw []byte, itemIndex int) bool {
	if itemIndex < 0 || itemIndex*2 >= len(raw) {
		return false
	}
	return raw[itemIndex/2]&(1<<(uint(itemIndex%2))) != 0
}

// modbusPackedCoils 将 []bool 打包为大端位域，每寄存器 16 位，低位在前。
func modbusPackedCoils(vals []bool) []byte {
	out := make([]byte, (len(vals)+15)/16*2)
	for i, coilsValue := range vals {
		if !coilsValue {
			continue
		}
		out[i/8] |= 1 << uint(i%8)
	}
	return out
}

// modbusBuildADU 组装一条 Modbus ADU：单元标识 + 功能码 + 数据域（CRC 由链路层补齐）。
func modbusBuildADU(unit byte, fc byte, body []byte) []byte {
	out := make([]byte, 0, len(body)+2)
	out = append(out, unit, fc)
	out = append(out, body...)
	return out
}

// modbusBuildException 构造异常响应 PDU：功能码最高位置 1 + 异常码。
func modbusBuildException(fc byte, exc byte) []byte {
	return []byte{fc | 0x80, exc}
}

// modbusParseRegisterValues 将连续寄存器字节流按点表解码为实时值。
// 返回长度与 pts 一致，值为 interface{}（bool / float64 / int64）。
func modbusParseRegisterValues(raw []byte, pts []readRegisterPoint) ([]interface{}, error) {
	if len(raw)%2 != 0 {
		return nil, errors.New("modbus: byte count not multiple of 2")
	}
	need := 0
	for _, registerValue := range pts {
		need += int(registerValue.Count) * 2
	}
	if len(raw) < need {
		return nil, errModbusAddressRange
	}
	out := make([]interface{}, 0, len(pts))
	off := 0
	for _, currentRegisterValue := range pts {
		seg := raw[off : off+int(currentRegisterValue.Count)*2]
		off += int(currentRegisterValue.Count) * 2
		switch {
		case currentRegisterValue.Count == 1 && currentRegisterValue.Bytes <= 1:
			out = append(out, seg[0] != 0)
		case currentRegisterValue.Count == 1:
			out = append(out, int64(binary.BigEndian.Uint16(seg)))
		case currentRegisterValue.Count == 2 && currentRegisterValue.Bytes >= 8:
			out = append(out, modbusFloat64([4]uint16{
				binary.BigEndian.Uint16(seg[0:2]), binary.BigEndian.Uint16(seg[2:4]),
				binary.BigEndian.Uint16(seg[4:6]), binary.BigEndian.Uint16(seg[6:8]),
			}, currentRegisterValue.Swap))
		case currentRegisterValue.Count == 2 && currentRegisterValue.Bytes == 4 && !currentRegisterValue.Swap && seg[3]&0x80 != 0:
			out = append(out, int64(modbusInt32(binary.BigEndian.Uint16(seg[0:2]),
				binary.BigEndian.Uint16(seg[2:4]), false)))
		default:
			hi := binary.BigEndian.Uint16(seg[0:2])
			lo := binary.BigEndian.Uint16(seg[2:4])
			if currentRegisterValue.Bytes >= 8 {
				out = append(out, modbusFloat64([4]uint16{hi, lo, 0, 0}, currentRegisterValue.Swap))
			} else {
				out = append(out, float64(modbusFloat32(hi, lo, currentRegisterValue.Swap)))
			}
		}
	}
	return out, nil
}
