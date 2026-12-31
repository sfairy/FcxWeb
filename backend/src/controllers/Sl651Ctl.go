// Package controllers —— ISMServer 逆向还原（Sl651Ctl.go）。
// SL651（水文规约）协议设备导入辅助。
package controllers

import (
	"fmt"
)

// sl651Message 返回 SL651 协议导入结果消息
func sl651Message(imported int, warnings []string) string {
	messageText := fmt.Sprintf("导入完成，成功 %d 条", imported)
	if len(warnings) > 0 {
		messageText += fmt.Sprintf("，告警 %d 条", len(warnings))
	}
	return messageText
}
