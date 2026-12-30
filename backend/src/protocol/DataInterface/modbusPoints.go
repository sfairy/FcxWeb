package DataInterface

import (
	"encoding/binary"
	"fmt"
	"math"
	"strconv"
	"strings"
	"time"

	"ISMServer/models"
	"ISMServer/protocol/common"
)

func modbusModelByteSize(m models.ModbusTcpDataPushModel) int {
	t := strings.ToLower(strings.TrimSpace(m.Type))
	switch t {
	case "bool", "boolean", "bit", "coil", "discrete":
		return 1
	case "int16", "uint16", "short", "ushort", "word":
		return 2
	case "int32", "uint32", "float32", "float", "real", "dword":
		return 4
	case "int64", "uint64", "float64", "double", "lreal":
		return 8
	default:
		return 2
	}
}

func modbusModelWordCount(m models.ModbusTcpDataPushModel) uint16 {
	if m.FunctionCode == modbusFCReadCoils || m.FunctionCode == modbusFCReadDiscreteInputs ||
		m.FunctionCode == modbusFCWriteSingleCoil && (strings.EqualFold(m.Type, "bool") || strings.EqualFold(m.Type, "bit") || strings.EqualFold(m.Type, "coil")) {
		if m.FunctionCode == modbusFCReadCoils || m.FunctionCode == modbusFCReadDiscreteInputs {
			return 1
		}
	}
	b := modbusModelByteSize(m)
	n := (b + 1) / 2
	if n < 1 {
		n = 1
	}
	return uint16(n)
}

func modbusByteOrder(m models.ModbusTcpDataPushModel) string {
	s := strings.ToUpper(strings.ReplaceAll(strings.TrimSpace(m.ByteOrder), " ", ""))
	if s == "" {
		return "ABCD"
	}
	return s
}

// reorderBytes 按字节序（ABCD/CDAB/BADC/DCBA）把规范大端字节序转换为目标顺序。
func reorderBytes(src []byte, order string) []byte {
	n := len(src)
	out := make([]byte, n)
	switch order {
	case "CDAB":
		if n == 4 {
			out[0], out[1], out[2], out[3] = src[2], src[3], src[0], src[1]
		} else if n == 8 {
			out[0], out[1], out[2], out[3] = src[4], src[5], src[6], src[7]
			out[4], out[5], out[6], out[7] = src[0], src[1], src[2], src[3]
		} else {
			copy(out, src)
		}
	case "BADC":
		for i := 0; i+1 < n; i += 2 {
			out[i], out[i+1] = src[i+1], src[i]
		}
		if n%2 != 0 {
			out[n-1] = src[n-1]
		}
	case "DCBA":
		for i := range src {
			out[n-1-i] = src[i]
		}
	default: // ABCD
		copy(out, src)
	}
	return out
}

func encodeModbusWords(m models.ModbusTcpDataPushModel, value float64) []uint16 {
	size := modbusModelByteSize(m)
	raw := make([]byte, size)
	t := strings.ToLower(strings.TrimSpace(m.Type))
	switch t {
	case "bool", "boolean", "bit", "coil", "discrete":
		if value != 0 {
			raw[0] = 1
		}
	case "int16":
		binary.BigEndian.PutUint16(raw, uint16(int16(value)))
	case "uint16", "short", "ushort", "word", "":
		binary.BigEndian.PutUint16(raw, uint16(value))
	case "int32":
		binary.BigEndian.PutUint32(raw, uint32(int32(value)))
	case "uint32", "dword":
		binary.BigEndian.PutUint32(raw, uint32(value))
	case "float32", "float", "real":
		binary.BigEndian.PutUint32(raw, math.Float32bits(float32(value)))
	case "int64":
		binary.BigEndian.PutUint64(raw, uint64(int64(value)))
	case "uint64":
		binary.BigEndian.PutUint64(raw, math.Float64bits(value))
	case "double", "float64", "lreal":
		binary.BigEndian.PutUint64(raw, math.Float64bits(value))
	default:
		if size == 4 {
			binary.BigEndian.PutUint32(raw, math.Float32bits(float32(value)))
		} else if size == 8 {
			binary.BigEndian.PutUint64(raw, math.Float64bits(value))
		} else {
			binary.BigEndian.PutUint16(raw, uint16(value))
		}
	}
	ordered := reorderBytes(raw, modbusByteOrder(m))
	n := (len(ordered) + 1) / 2
	words := make([]uint16, n)
	for i := 0; i < n; i++ {
		hi := ordered[i*2]
		lo := byte(0)
		if i*2+1 < len(ordered) {
			lo = ordered[i*2+1]
		}
		words[i] = uint16(hi)<<8 | uint16(lo)
	}
	return words
}

func decodeModbusWords(m models.ModbusTcpDataPushModel, words []uint16) float64 {
	size := modbusModelByteSize(m)
	raw := make([]byte, 0, len(words)*2)
	for _, w := range words {
		raw = append(raw, byte(w>>8), byte(w))
	}
	raw = reorderBytes(raw[:min(len(raw), size)], modbusByteOrder(m))
	t := strings.ToLower(strings.TrimSpace(m.Type))
	switch t {
	case "bool", "boolean", "bit", "coil", "discrete":
		if len(raw) > 0 && raw[0] != 0 {
			return 1
		}
		return 0
	case "int16":
		if len(raw) >= 2 {
			return float64(int16(binary.BigEndian.Uint16(raw)))
		}
	case "uint16", "short", "ushort", "word", "":
		if len(raw) >= 2 {
			return float64(binary.BigEndian.Uint16(raw))
		}
	case "int32":
		if len(raw) >= 4 {
			return float64(int32(binary.BigEndian.Uint32(raw)))
		}
	case "uint32", "dword":
		if len(raw) >= 4 {
			return float64(binary.BigEndian.Uint32(raw))
		}
	case "float32", "float", "real":
		if len(raw) >= 4 {
			return float64(math.Float32frombits(binary.BigEndian.Uint32(raw)))
		}
	case "int64":
		if len(raw) >= 8 {
			return float64(int64(binary.BigEndian.Uint64(raw)))
		}
	case "uint64":
		if len(raw) >= 8 {
			return float64(binary.BigEndian.Uint64(raw))
		}
	case "double", "float64", "lreal":
		if len(raw) >= 8 {
			return math.Float64frombits(binary.BigEndian.Uint64(raw))
		}
	default:
		if size == 4 && len(raw) >= 4 {
			return float64(math.Float32frombits(binary.BigEndian.Uint32(raw)))
		}
		if size == 8 && len(raw) >= 8 {
			return math.Float64frombits(binary.BigEndian.Uint64(raw))
		}
		if len(raw) >= 2 {
			return float64(binary.BigEndian.Uint16(raw))
		}
	}
	return 0
}

func min(a, b int) int {
	if a < b {
		return a
	}
	return b
}

func modbusModelPointValue(m models.ModbusTcpDataPushModel) float64 {
	if m.FunctionCode == modbusFCReadCoils || m.FunctionCode == modbusFCReadDiscreteInputs {
		if pointBool(m.BandData) {
			return 1
		}
		return 0
	}
	return pointFloat(m.BandData)
}

func modbusModelToReadPoint(m models.ModbusTcpDataPushModel) readRegisterPoint {
	return readRegisterPoint{
		Address: uint16(m.RegisterAddress),
		Count:   modbusModelWordCount(m),
		Bytes:   uint16(modbusModelByteSize(m)),
		Swap:    modbusByteOrder(m) == "CDAB",
	}
}

func modbusFCGroup(fc byte) byte {
	switch fc {
	case modbusFCReadCoils, modbusFCWriteSingleCoil, 0x0F:
		return modbusFCReadCoils
	case modbusFCReadDiscreteInputs:
		return modbusFCReadDiscreteInputs
	case modbusFCReadHoldingRegisters, modbusFCWriteSingleRegister, modbusFCWriteMultipleRegisters:
		return modbusFCReadHoldingRegisters
	case modbusFCReadInputRegisters:
		return modbusFCReadInputRegisters
	default:
		return fc
	}
}

func modbusModelMatchesFC(m models.ModbusTcpDataPushModel, fc byte) bool {
	return modbusFCGroup(byte(m.FunctionCode)) == modbusFCGroup(fc)
}

func modbusFindModel(points []models.ModbusTcpDataPushModel, fc byte, addr uint16) (models.ModbusTcpDataPushModel, int, bool) {
	group := modbusFCGroup(fc)
	for _, m := range points {
		if byte(m.FunctionCode) != group && modbusFCGroup(byte(m.FunctionCode)) != group {
			continue
		}
		base := uint16(m.RegisterAddress)
		wc := modbusModelWordCount(m)
		if group == modbusFCReadCoils || group == modbusFCReadDiscreteInputs {
			total := wc * 16
			if wc == 1 && modbusModelByteSize(m) >= 2 {
				total = 16
			}
			if addr >= base && addr < base+total {
				return m, int(addr - base), true
			}
			continue
		}
		if addr >= base && addr < base+wc {
			return m, int(addr - base), true
		}
	}
	return models.ModbusTcpDataPushModel{}, 0, false
}

func modbusSetBoolPoint(key string, v bool) {
	if key == "" {
		return
	}
	val := "0"
	num := float64(0)
	if v {
		val = "1"
		num = 1
	}
	common.SetRealPoint("", key, val, num, common.QualityGood, time.Now(), false, 0)
}

func modbusSetNumericPoint(key string, v float64, isBool bool) {
	if key == "" {
		return
	}
	if isBool {
		modbusSetBoolPoint(key, v != 0)
		return
	}
	common.SetRealPoint("", key, strconv.FormatFloat(v, 'f', -1, 64), v, common.QualityGood, time.Now(), false, 0)
}

func modbusFormatValueForLog(v float64) string { return fmt.Sprintf("%g", v) }
