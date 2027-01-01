package controllers

import (
	"path/filepath"
	"strings"

	"github.com/beego/beego/v2/server/web"
)

type SystemImageController struct {
	web.Controller
}

// CleanFileName 清洗文件名：去路径分隔符与控制字符，限制长度。
func CleanFileName(itemName string) string {
	itemName = filepath.Base(strings.ReplaceAll(itemName, "\\", "/"))
	itemName = strings.TrimSpace(itemName)
	var sb strings.Builder
	for _, fileValue := range itemName {
		if fileValue < 0x20 || fileValue == 0x7f {
			continue
		}
		sb.WriteRune(fileValue)
	}
	itemName = sb.String()
	if len(itemName) > 180 {
		itemName = itemName[:180]
	}
	return itemName
}

func (SystemImageController *SystemImageController) ImageDel() {
	dispatchControllerAction(&SystemImageController.Controller, "SystemImage", "ImageDel")
}

func (SystemImageController *SystemImageController) ImageList() {
	dispatchControllerAction(&SystemImageController.Controller, "SystemImage", "ImageList")
}

func (SystemImageController *SystemImageController) ImageUpload() {
	dispatchControllerAction(&SystemImageController.Controller, "SystemImage", "ImageUpload")
}
