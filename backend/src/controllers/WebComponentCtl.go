// Package controllers —— ISMServer 逆向还原（WebComponentCtl.go）。
// Web 组件包辅助：组件包解析、图标校验、组件目录管理。
package controllers

import (
	"bytes"
	"encoding/json"
	"errors"
	"image"
	_ "image/gif"
	_ "image/jpeg"
	"os"
	"strings"
)

// webComponentDir Web 组件存放根目录
const webComponentDir = "data/web_components"

// webComponentDirectory 返回组件目录（懒创建）
func webComponentDirectory() (string, error) {
	if err := os.MkdirAll(webComponentDir, 0o755); err != nil {
		return "", err
	}
	return webComponentDir, nil
}

// parseWebComponentPackage 解析 Web 组件包清单（component.json）
func parseWebComponentPackage(payloadBuffer []byte) (map[string]interface{}, error) {
	var manifest map[string]interface{}
	if err := json.Unmarshal(payloadBuffer, &manifest); err != nil {
		return nil, err
	}
	packageName, _ := manifest["name"].(string)
	version, _ := manifest["version"].(string)
	if packageName == "" || version == "" {
		return nil, errors.New("组件清单缺少 name/version")
	}
	return manifest, nil
}

// validateWebComponentIcon 校验图标文件：必须是 png/jpeg/gif 且可解码
func validateWebComponentIcon(payloadBuffer []byte) error {
	if len(payloadBuffer) == 0 {
		return errors.New("图标为空")
	}
	_, format, err := image.DecodeConfig(bytes.NewReader(payloadBuffer))
	if err != nil {
		return errors.New("图标格式非法: " + err.Error())
	}
	switch format {
	case "png", "jpeg", "gif":
		return nil
	default:
		return errors.New("不支持的图标格式: " + format)
	}
}

// webComponentIconDimensions 解码图标并返回宽高（失败返回 0,0）
func webComponentIconDimensions(payloadBuffer []byte) (int, int) {
	cfg, _, err := image.DecodeConfig(bytes.NewReader(payloadBuffer))
	if err != nil {
		return 0, 0
	}
	return cfg.Width, cfg.Height
}

// webComponentResponse 组装 Web 组件接口响应
func webComponentResponse(code int, messageText string, payloadData interface{}) map[string]interface{} {
	resp := map[string]interface{}{"code": code, "msg": messageText}
	if payloadData != nil {
		resp["data"] = payloadData
	}
	return resp
}

// webComponentSafeName 校验组件名安全（仅字母数字、-、_）
func webComponentSafeName(itemName string) bool {
	itemName = strings.TrimSpace(itemName)
	if itemName == "" || itemName == "." || itemName == ".." {
		return false
	}
	for _, safeValue := range itemName {
		if !(safeValue >= 'a' && safeValue <= 'z' || safeValue >= 'A' && safeValue <= 'Z' || safeValue >= '0' && safeValue <= '9' || safeValue == '-' || safeValue == '_' || safeValue == '.') {
			return false
		}
	}
	return true
}
