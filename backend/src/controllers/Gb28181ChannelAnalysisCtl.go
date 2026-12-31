// Package controllers —— ISMServer 逆向还原（Gb28181ChannelAnalysisCtl.go）。
// GB28181 通道分析辅助：编号校验、配置原子写、SIP 应答组包。
package controllers

import (
	"strings"
)

// gb28181Digits 校验字符串是否为指定位数的数字编号（国标编号 20 位）
func gb28181Digits(text string, digits int) bool {
	if len(text) != digits {
		return false
	}
	for _, digitsValue := range text {
		if digitsValue < '0' || digitsValue > '9' {
			return false
		}
	}
	return true
}

// gb28181TrimID 去除编号首尾空白
func gb28181TrimID(recordID string) string { return strings.TrimSpace(recordID) }
