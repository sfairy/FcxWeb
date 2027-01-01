package datainterface

import (
	"encoding/binary"
	"fmt"
	"math"
	"strconv"
	"strings"
	"time"

	"fcxweb/backend/internal/models"
	"fcxweb/backend/internal/protocol/common"
)

func modbusModelByteSize(modbusTcpDataPushModel models.ModbusTcpDataPushModel) int {
	text := strings.ToLower(strings.TrimSpace(modbusTcpDataPushModel.Type))
	switch text {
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

func modbusModelWordCount(modbusTcpDataPushModel models.ModbusTcpDataPushModel) uint16 {
	if modbusTcpDataPushModel.FunctionCode == modbusFCReadCoils || modbusTcpDataPushModel.FunctionCode == modbusFCReadDiscreteInputs ||
		modbusTcpDataPushModel.FunctionCode == modbusFCWriteSingleCoil && (strings.EqualFold(modbusTcpDataPushModel.Type, "bool") || strings.EqualFold(modbusTcpDataPushModel.Type, "bit") || strings.EqualFold(modbusTcpDataPushModel.Type, "coil")) {
		if modbusTcpDataPushModel.FunctionCode == modbusFCReadCoils || modbusTcpDataPushModel.FunctionCode == modbusFCReadDiscreteInputs {
			return 1
		}
	}
	payloadBuffer := modbusModelByteSize(modbusTcpDataPushModel)
	countValue := (payloadBuffer + 1) / 2
	if countValue < 1 {
		countValue = 1
	}
	return uint16(countValue)
}

func modbusByteOrder(modbusTcpDataPushModel models.ModbusTcpDataPushModel) string {
	text := strings.ToUpper(strings.ReplaceAll(strings.TrimSpace(modbusTcpDataPushModel.ByteOrder), " ", ""))
	if text == "" {
		return "ABCD"
	}
	return text
}

// reorderBytes 按字节序（ABCD/CDAB/BADC/DCBA）把规范大端字节序转换为目标顺序。
func reorderBytes(src []byte, order string) []byte {
	count := len(src)
	out := make([]byte, count)
	switch order {
	case "CDAB":
		if count == 4 {
			out[0], out[1], out[2], out[3] = src[2], src[3], src[0], src[1]
		} else if count == 8 {
			out[0], out[1], out[2], out[3] = src[4], src[5], src[6], src[7]
			out[4], out[5], out[6], out[7] = src[0], src[1], src[2], src[3]
		} else {
			copy(out, src)
		}
	case "BADC":
		for i := 0; i+1 < count; i += 2 {
			out[i], out[i+1] = src[i+1], src[i]
		}
		if count%2 != 0 {
			out[count-1] = src[count-1]
		}
	case "DCBA":
		for i := range src {
			out[count-1-i] = src[i]
		}
	default: // ABCD
		copy(out, src)
	}
	return out
}

func encodeModbusWords(modbusTcpDataPushModel models.ModbusTcpDataPushModel, numericValue float64) []uint16 {
	size := modbusModelByteSize(modbusTcpDataPushModel)
	raw := make([]byte, size)
	text := strings.ToLower(strings.TrimSpace(modbusTcpDataPushModel.Type))
	switch text {
	case "bool", "boolean", "bit", "coil", "discrete":
		if numericValue != 0 {
			raw[0] = 1
		}
	case "int16":
		binary.BigEndian.PutUint16(raw, uint16(int16(numericValue)))
	case "uint16", "short", "ushort", "word", "":
		binary.BigEndian.PutUint16(raw, uint16(numericValue))
	case "int32":
		binary.BigEndian.PutUint32(raw, uint32(int32(numericValue)))
	case "uint32", "dword":
		binary.BigEndian.PutUint32(raw, uint32(numericValue))
	case "float32", "float", "real":
		binary.BigEndian.PutUint32(raw, math.Float32bits(float32(numericValue)))
	case "int64":
		binary.BigEndian.PutUint64(raw, uint64(int64(numericValue)))
	case "uint64":
		binary.BigEndian.PutUint64(raw, math.Float64bits(numericValue))
	case "double", "float64", "lreal":
		binary.BigEndian.PutUint64(raw, math.Float64bits(numericValue))
	default:
		if size == 4 {
			binary.BigEndian.PutUint32(raw, math.Float32bits(float32(numericValue)))
		} else if size == 8 {
			binary.BigEndian.PutUint64(raw, math.Float64bits(numericValue))
		} else {
			binary.BigEndian.PutUint16(raw, uint16(numericValue))
		}
	}
	ordered := reorderBytes(raw, modbusByteOrder(modbusTcpDataPushModel))
	wordsValue := (len(ordered) + 1) / 2
	words := make([]uint16, wordsValue)
	for i := 0; i < wordsValue; i++ {
		hi := ordered[i*2]
		lo := byte(0)
		if i*2+1 < len(ordered) {
			lo = ordered[i*2+1]
		}
		words[i] = uint16(hi)<<8 | uint16(lo)
	}
	return words
}

func decodeModbusWords(modbusTcpDataPushModel models.ModbusTcpDataPushModel, words []uint16) float64 {
	size := modbusModelByteSize(modbusTcpDataPushModel)
	raw := make([]byte, 0, len(words)*2)
	for _, wordsValue := range words {
		raw = append(raw, byte(wordsValue>>8), byte(wordsValue))
	}
	raw = reorderBytes(raw[:min(len(raw), size)], modbusByteOrder(modbusTcpDataPushModel))
	text := strings.ToLower(strings.TrimSpace(modbusTcpDataPushModel.Type))
	switch text {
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

func min(count, currentCount int) int {
	if count < currentCount {
		return count
	}
	return currentCount
}

func modbusModelPointValue(modbusTcpDataPushModel models.ModbusTcpDataPushModel) float64 {
	if modbusTcpDataPushModel.FunctionCode == modbusFCReadCoils || modbusTcpDataPushModel.FunctionCode == modbusFCReadDiscreteInputs {
		if pointBool(modbusTcpDataPushModel.BandData) {
			return 1
		}
		return 0
	}
	return pointFloat(modbusTcpDataPushModel.BandData)
}

func modbusModelToReadPoint(modbusTcpDataPushModel models.ModbusTcpDataPushModel) readRegisterPoint {
	return readRegisterPoint{
		Address: uint16(modbusTcpDataPushModel.RegisterAddress),
		Count:   modbusModelWordCount(modbusTcpDataPushModel),
		Bytes:   uint16(modbusModelByteSize(modbusTcpDataPushModel)),
		Swap:    modbusByteOrder(modbusTcpDataPushModel) == "CDAB",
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

func modbusModelMatchesFC(modbusTcpDataPushModel models.ModbusTcpDataPushModel, fc byte) bool {
	return modbusFCGroup(byte(modbusTcpDataPushModel.FunctionCode)) == modbusFCGroup(fc)
}

func modbusFindModel(points []models.ModbusTcpDataPushModel, fc byte, addr uint16) (models.ModbusTcpDataPushModel, int, bool) {
	group := modbusFCGroup(fc)
	for _, modelValue := range points {
		if byte(modelValue.FunctionCode) != group && modbusFCGroup(byte(modelValue.FunctionCode)) != group {
			continue
		}
		base := uint16(modelValue.RegisterAddress)
		wc := modbusModelWordCount(modelValue)
		if group == modbusFCReadCoils || group == modbusFCReadDiscreteInputs {
			total := wc * 16
			if wc == 1 && modbusModelByteSize(modelValue) >= 2 {
				total = 16
			}
			if addr >= base && addr < base+total {
				return modelValue, int(addr - base), true
			}
			continue
		}
		if addr >= base && addr < base+wc {
			return modelValue, int(addr - base), true
		}
	}
	return models.ModbusTcpDataPushModel{}, 0, false
}

func modbusSetBoolPoint(lookupKey string, operationSucceeded bool) {
	if lookupKey == "" {
		return
	}
	textValue := "0"
	numberValue := float64(0)
	if operationSucceeded {
		textValue = "1"
		numberValue = 1
	}
	common.SetRealPoint("", lookupKey, textValue, numberValue, common.QualityGood, time.Now(), false, 0)
}

func modbusSetNumericPoint(lookupKey string, count float64, isBool bool) {
	if lookupKey == "" {
		return
	}
	if isBool {
		modbusSetBoolPoint(lookupKey, count != 0)
		return
	}
	common.SetRealPoint("", lookupKey, strconv.FormatFloat(count, 'f', -1, 64), count, common.QualityGood, time.Now(), false, 0)
}

func modbusFormatValueForLog(count float64) string { return fmt.Sprintf("%g", count) }
