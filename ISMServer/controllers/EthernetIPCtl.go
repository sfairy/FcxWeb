// Package controllers —— ISMServer 逆向还原（EthernetIPCtl.go）。
// Ethernet/IP（AB）协议设备导入辅助。
package controllers

import (
	"errors"
	"fmt"
	"strings"

	"ISMServer/models"
)

// ethernetIPMessage 返回 Ethernet/IP 协议导入结果消息
func ethernetIPMessage(imported int, warnings []string) string {
	msg := fmt.Sprintf("导入完成，成功 %d 条", imported)
	if len(warnings) > 0 {
		msg += fmt.Sprintf("，告警 %d 条", len(warnings))
	}
	return msg
}

// validateEthernetIPPackageRealData 校验 Ethernet/IP 实时数据行：Tag 名/类型合法性
func validateEthernetIPPackageRealData(m *models.EthernetipDevicesDataModel) error {
	if m == nil {
		return errors.New("点位为空")
	}
	if m.Name == "" {
		return errors.New("名称为空")
	}
	if strings.TrimSpace(m.TagName) == "" {
		return errors.New("Tag 名为空")
	}
	switch strings.ToLower(m.Type) {
	case "bool", "int", "dint", "real", "float", "string":
	default:
		return errors.New("未知数据类型: " + m.Type)
	}
	return nil
}
