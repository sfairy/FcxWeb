// Package controllers —— ISMServer 逆向还原（gb28181ChannelAnalysisCtl.go）。
// GB28181 通道分析辅助：编号校验、配置原子写、SIP 应答组包。
package controllers

import (
	"strings"
)

// gb28181Digits 校验字符串是否为指定位数的数字编号（国标编号 20 位）
func gb28181Digits(s string, digits int) bool {
	if len(s) != digits {
		return false
	}
	for _, r := range s {
		if r < '0' || r > '9' {
			return false
		}
	}
	return true
}

// gb28181TrimID 去除编号首尾空白
func gb28181TrimID(id string) string { return strings.TrimSpace(id) }
