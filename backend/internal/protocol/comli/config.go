// Package comli —— ISMServer 逆向还原（Config.go）。
package comli

import (
	"errors"
	"strings"

	"fcxweb/backend/internal/models"
)

// ValidateDeviceConfig 校验 COMLI 设备点位配置：站号与地址合法。
func ValidateDeviceConfig(point models.ComliDevicesDataModel) error {
	if point.Station < 0 || point.Station > 255 {
		return errors.New("comli: station out of range")
	}
	if point.Address < 0 {
		return errors.New("comli: negative address")
	}
	return nil
}

// parseConfig 解析 COMLI 设备配置：站号/校验网络地址/规整字节序。
func parseConfig(station int, endian, addr string) (int, string, error) {
	if err := validateNetworkAddress(addr); err != nil {
		return 0, "", err
	}
	order := strings.ToLower(strings.TrimSpace(endian))
	if order != "low" && order != "big" && order != "little" {
		order = "big"
	}
	return station, order, nil
}
