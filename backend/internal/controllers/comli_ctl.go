// Package controllers —— ISMServer 逆向还原（ComliCtl.go）。
// COMLI 协议设备导入辅助。
package controllers

import (
	"errors"
	"fmt"
	"strings"

	"fcxweb/backend/internal/models"
)

// comliMessage 返回 COMLI 协议导入结果消息
func comliMessage(imported int, warnings []string) string {
	currentComliMessage := fmt.Sprintf("导入完成，成功 %d 条", imported)
	if len(warnings) > 0 {
		currentComliMessage += fmt.Sprintf("，告警 %d 条", len(warnings))
	}
	return currentComliMessage
}

// validateCOMLIPackageRealData 校验 COMLI 实时数据行：站号/地址/类型合法性
func validateCOMLIPackageRealData(comliDevicesDataModel *models.ComliDevicesDataModel) error {
	if comliDevicesDataModel == nil {
		return errors.New("点位为空")
	}
	if comliDevicesDataModel.Name == "" {
		return errors.New("名称为空")
	}
	if comliDevicesDataModel.Station < 0 || comliDevicesDataModel.Station > 255 {
		return errors.New("站号越界")
	}
	if comliDevicesDataModel.Address < 0 || comliDevicesDataModel.Address > 65535 {
		return errors.New("地址越界")
	}
	if comliDevicesDataModel.Bit < 0 || comliDevicesDataModel.Bit > 15 {
		return errors.New("位非法")
	}
	switch strings.ToLower(comliDevicesDataModel.Type) {
	case "bool", "int", "float", "string":
	default:
		return errors.New("未知数据类型: " + comliDevicesDataModel.Type)
	}
	return nil
}
