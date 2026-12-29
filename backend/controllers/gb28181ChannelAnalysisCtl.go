// Package controllers —— ISMServer 逆向还原（gb28181ChannelAnalysisCtl.go）。
// GB28181 通道分析辅助：编号校验、配置原子写、SIP 应答组包。
package controllers

import (
	"encoding/json"
	"errors"
	"os"
	"path/filepath"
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

// gb28181ReplyErr 组装 GB28181 错误应答消息（status 行 + 原因文本）
func gb28181ReplyErr(status, reason string) string {
	return "SIP/2.0 " + status + " " + reason + "\r\n"
}

// mergeGB28181JSON 合并两个 JSON 对象文本（src 覆盖 dst 中的同名键）
func mergeGB28181JSON(dstText, srcText string) string {
	var dst, src map[string]interface{}
	if err := json.Unmarshal([]byte(dstText), &dst); err != nil {
		return dstText
	}
	if err := json.Unmarshal([]byte(srcText), &src); err != nil {
		return dstText
	}
	for k, v := range src {
		dst[k] = v
	}
	b, err := json.MarshalIndent(dst, "", "  ")
	if err != nil {
		return dstText
	}
	return string(b)
}

// validateGB28181Params 校验国标通道分析参数：通道/设备编号格式
func validateGB28181Params(channelId, deviceId string) error {
	if channelId == "" {
		return errors.New("通道编号不能为空")
	}
	if !gb28181Digits(channelId, 20) {
		return errors.New("通道编号须为 20 位数字")
	}
	if deviceId != "" && !gb28181Digits(deviceId, 20) {
		return errors.New("设备编号须为 20 位数字")
	}
	return nil
}

// writeGB28181ConfigAtomic 原子写国标配置文件（tmp + rename）
func writeGB28181ConfigAtomic(path string, data []byte) error {
	if path == "" {
		return errors.New("配置路径为空")
	}
	if err := os.MkdirAll(filepath.Dir(path), 0o755); err != nil {
		return err
	}
	tmp := path + ".tmp"
	if err := os.WriteFile(tmp, data, 0o644); err != nil {
		return err
	}
	return os.Rename(tmp, path)
}

// gb28181TrimID 去除编号首尾空白
func gb28181TrimID(id string) string { return strings.TrimSpace(id) }
