// Package controllers —— ISMServer 逆向还原（webComponentCtl.go）。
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
func parseWebComponentPackage(data []byte) (map[string]interface{}, error) {
	var manifest map[string]interface{}
	if err := json.Unmarshal(data, &manifest); err != nil {
		return nil, err
	}
	name, _ := manifest["name"].(string)
	version, _ := manifest["version"].(string)
	if name == "" || version == "" {
		return nil, errors.New("组件清单缺少 name/version")
	}
	return manifest, nil
}

// validateWebComponentIcon 校验图标文件：必须是 png/jpeg/gif 且可解码
func validateWebComponentIcon(data []byte) error {
	if len(data) == 0 {
		return errors.New("图标为空")
	}
	_, format, err := image.DecodeConfig(bytes.NewReader(data))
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
func webComponentIconDimensions(data []byte) (int, int) {
	cfg, _, err := image.DecodeConfig(bytes.NewReader(data))
	if err != nil {
		return 0, 0
	}
	return cfg.Width, cfg.Height
}

// webComponentResponse 组装 Web 组件接口响应
func webComponentResponse(code int, msg string, data interface{}) map[string]interface{} {
	resp := map[string]interface{}{"code": code, "msg": msg}
	if data != nil {
		resp["data"] = data
	}
	return resp
}

// webComponentSafeName 校验组件名安全（仅字母数字、-、_）
func webComponentSafeName(name string) bool {
	name = strings.TrimSpace(name)
	if name == "" || name == "." || name == ".." {
		return false
	}
	for _, value := range name {
		if !(value >= 'a' && value <= 'z' || value >= 'A' && value <= 'Z' || value >= '0' && value <= '9' || value == '-' || value == '_' || value == '.') {
			return false
		}
	}
	return true
}
