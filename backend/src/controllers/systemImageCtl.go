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
func CleanFileName(name string) string {
	name = filepath.Base(strings.ReplaceAll(name, "\\", "/"))
	name = strings.TrimSpace(name)
	var sb strings.Builder
	for _, value := range name {
		if value < 0x20 || value == 0x7f {
			continue
		}
		sb.WriteRune(value)
	}
	name = sb.String()
	if len(name) > 180 {
		name = name[:180]
	}
	return name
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
