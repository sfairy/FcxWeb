// Package fins —— ISMServer 逆向还原（Config.go）。
package fins

import (
	"errors"
	"strings"

	"fcxweb/backend/internal/models"
)

// ValidateDeviceConfig 校验 FINS 设备点位配置：区/地址/字数合法。
func ValidateDeviceConfig(point models.FinsDevicesDataModel) error {
	_, ok := finsAreaCodeForArea(strings.TrimSpace(point.Area))
	if !ok {
		return errors.New("fins: unknown memory area")
	}
	if point.Address < 0 {
		return errors.New("fins: negative address")
	}
	if point.WordCount <= 0 {
		return errors.New("fins: word count must be positive")
	}
	if finsAddressWord(point.Address)+point.WordCount > 0x250 {
		return errors.New("fins: address out of range")
	}
	return nil
}

// parseFinsConfig 解析 FINS 配置：区码/字序/字节位置归一化。
func parseFinsConfig(area, wordOrder, bytePosition string) (byte, string, string, error) {
	code, ok := finsAreaCodeForArea(strings.TrimSpace(area))
	if !ok {
		return 0, "", "", errors.New("fins: unknown memory area")
	}
	return code, normalizeWordOrder(wordOrder), normalizeBytePosition(bytePosition), nil
}
