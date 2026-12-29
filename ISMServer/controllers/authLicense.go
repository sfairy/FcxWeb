// Package controllers —— ISMServer 逆向还原。
// 依据: analysis/symbols.json（pclntab 符号）、analysis/schema.sql（ism.db）
package controllers

import (
	"encoding/json"
	"os"
	"path/filepath"
	"strings"

	"github.com/beego/beego/v2/server/web"

	"ISMServer/license"
)

type AuthLicenseController struct {
	web.Controller
}

// licenseFile 授权文件路径
const licenseFile = "conf/ism.lic"

// GetLicense 读取并校验授权文件
func (c *AuthLicenseController) GetLicense() {
	b, err := os.ReadFile(licenseFile)
	if err != nil {
		if os.IsNotExist(err) {
			c.Data["json"] = map[string]interface{}{"code": 0, "msg": "ok", "data": map[string]interface{}{
				"license": "",
				"machine": license.GetPhysicalID(),
				"valid":   false,
				"message": "未导入授权文件",
			}}
			c.ServeJSON()
			return
		}
		c.Data["json"] = map[string]interface{}{"code": 1, "msg": err.Error()}
		c.ServeJSON()
		return
	}
	lic := strings.TrimSpace(string(b))
	info := license.CheckLicense(lic)
	c.Data["json"] = map[string]interface{}{"code": 0, "msg": "ok", "data": map[string]interface{}{
		"license":    lic,
		"machine":    license.GetPhysicalID(),
		"product":    info.ProductName,
		"to":         info.LicenseTo,
		"valid":      info.Valid,
		"message":    info.Message,
		"expires_at": info.ExpiresAt,
	}}
	c.ServeJSON()
}

// SaveLicense 保存授权文件并回显校验结果
func (c *AuthLicenseController) SaveLicense() {
	var params struct {
		License string `json:"license"`
	}
	if err := json.Unmarshal(c.Ctx.Input.RequestBody, &params); err != nil {
		c.Data["json"] = map[string]interface{}{"code": 1, "msg": err.Error()}
		c.ServeJSON()
		return
	}
	lic := strings.TrimSpace(params.License)
	if lic == "" {
		c.Data["json"] = map[string]interface{}{"code": 1, "msg": "授权串不能为空"}
		c.ServeJSON()
		return
	}
	info := license.CheckLicense(lic)
	if !info.Valid {
		c.Data["json"] = map[string]interface{}{"code": 1, "msg": info.Message}
		c.ServeJSON()
		return
	}
	if err := os.MkdirAll(filepath.Dir(licenseFile), 0o755); err != nil {
		c.Data["json"] = map[string]interface{}{"code": 1, "msg": err.Error()}
		c.ServeJSON()
		return
	}
	if err := os.WriteFile(licenseFile, []byte(lic), 0o644); err != nil {
		c.Data["json"] = map[string]interface{}{"code": 1, "msg": err.Error()}
		c.ServeJSON()
		return
	}
	c.Data["json"] = map[string]interface{}{"code": 0, "msg": "ok", "data": info}
	c.ServeJSON()
}
