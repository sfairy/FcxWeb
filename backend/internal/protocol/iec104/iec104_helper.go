// Package iec104 —— ISMServer 逆向还原（Iec104Helper.go）。
//
// 依据 legacy/analysis/symbols.json（pclntab 符号）与 legacy/analysis/schema.sql。
// 本文件为 IEC1045Ctl 的包内私有工具：权限编码、归一化系数解析、
// 报警文案、信息体地址格式化。
package iec104

import (
	"fmt"
	"strconv"
	"strings"
)

// 认证（读写权限）编码，与 models 层 protoAuthCode 取值域一致：
// 0 未知 / 1 只读 / 2 只写 / 3 读写。
const (
	authUnknown = iota
	authReadOnly
	authWriteOnly
	authReadWrite
)

// pointAuthCode 把点表的 auth 列（字符串或整数）归一为权限编码。
func pointAuthCode(auth string) uint8 {
	text := strings.ToLower(strings.TrimSpace(auth))
	text = strings.NewReplacer("_", "", "-", "", " ", "").Replace(text)
	switch text {
	case "r", "read", "readonly", "ro", "1":
		return authReadOnly
	case "w", "write", "writeonly", "wo", "2":
		return authWriteOnly
	case "rw", "readwrite", "read_write", "r_w", "wr", "3":
		return authReadWrite
	}
	if number, err := strconv.Atoi(strings.TrimSpace(auth)); err == nil && number >= 0 && number <= 3 {
		return uint8(number)
	}
	return authUnknown
}

// pointWritable 判断点位是否允许被主站写入（遥控/遥调）。
func pointWritable(auth uint8) bool {
	return auth == authWriteOnly || auth == authReadWrite
}

// pointScale 解析归一化/转换系数：conversion_expression 为纯常量算式，
// 空值返回 1，解析失败返回 1（不做缩放）。
func pointScale(expr string) float64 {
	text := strings.TrimSpace(expr)
	if text == "" {
		return 1
	}
	number, err := strconv.ParseFloat(strings.ReplaceAll(text, "%", ""), 64)
	if err != nil || number == 0 {
		return 1
	}
	return number
}

// alarmMessage 组装报警文案：优先使用点位配置的报警信息，缺省按点位名与当前值生成。
func alarmMessage(configured, itemName string, numericValue float64) string {
	if strings.TrimSpace(configured) != "" {
		return configured
	}
	return fmt.Sprintf("%s 报警，当前值 %s", itemName, formatIEC104Value(numericValue))
}

// formatIOA 把信息体地址格式化为 6 位十六进制（IEC104 惯用写法 16#xxxxxx）。
func formatIOA(ioa uint32) string {
	return fmt.Sprintf("16#%06X", ioa)
}

// formatIEC104Value 按定点精度格式化浮点值（最多 6 位小数，去尾随 0）。
func formatIEC104Value(count float64) string {
	return strconv.FormatFloat(count, 'f', -1, 64)
}

// iec104PointAddress 组装信息体地址与类型标识：
// data_category 高字节决定 ASDU 类型标识，低字节与信息体地址（data_point）
// 组合为 3 字节 IOA 的低 16 位，与 models 层约定保持一致。
func iec104PointAddress(dataCategory, dataPoint int) (uint32, uint8, error) {
	if dataCategory < 0 || dataCategory > 0xFFFF {
		return 0, 0, fmt.Errorf("iec104: 公共地址越界 %d", dataCategory)
	}
	if dataPoint < 0 || dataPoint > 0xFFFF {
		return 0, 0, fmt.Errorf("iec104: 信息体地址越界 %d", dataPoint)
	}
	typeID := uint8(dataCategory >> 8)
	switch typeID {
	case tiMSPNA1, tiMMDNA1, tiMDPNA1, tiMMEUNA1, tiMMEXNA1,
		tiCICNA1, tiCISNB1, tiCSNDA1, tiCDCNA1, tiRCMNA1,
		tiCSCNA1, tiCDSCNA1, tiClockSyn, tiCRNA1:
	default:
		return 0, 0, fmt.Errorf("iec104: 不支持的 ASDU 类型标识 %d", typeID)
	}
	return uint32(dataCategory&0xFF)<<16 | uint32(dataPoint), typeID, nil
}
