// Package controllers —— FcxWeb 逆向还原。
// 依据: legacy/analysis/symbols.json（pclntab 符号）、legacy/analysis/schema.sql（fcxweb.db）
package controllers

import (
	"encoding/json"
	"os"
	"path/filepath"
	"strings"

	"github.com/beego/beego/v2/server/web"

	"fcxweb/backend/internal/license"
)

type AuthLicenseController struct {
	web.Controller
}

// licenseFile 授权文件路径
const licenseFile = "conf/fcxweb.lic"

// GetLicense 校验授权文件：原 /checkLicense 契约返回 {"islicense":bool}。
func (authLicenseController *AuthLicenseController) GetLicense() {
	content, err := os.ReadFile(licenseFile)
	if err != nil {
		if os.IsNotExist(err) {
			authLicenseController.Data["json"] = map[string]interface{}{"islicense": false}
			authLicenseController.ServeJSON()
			return
		}
		authLicenseController.Data["json"] = map[string]interface{}{"code": 1, "msg": err.Error()}
		authLicenseController.ServeJSON()
		return
	}
	licenseInfo := license.CheckLicense(strings.TrimSpace(string(content)))
	authLicenseController.Data["json"] = map[string]interface{}{"islicense": licenseInfo.Valid}
	authLicenseController.ServeJSON()
}

// SaveLicense 保存授权文件并回显校验结果
func (authLicenseController *AuthLicenseController) SaveLicense() {
	var licenseParams struct {
		License string `json:"license"`
	}
	if err := json.Unmarshal(authLicenseController.Ctx.Input.RequestBody, &licenseParams); err != nil {
		authLicenseController.Data["json"] = map[string]interface{}{"code": 1, "msg": err.Error()}
		authLicenseController.ServeJSON()
		return
	}
	lic := strings.TrimSpace(licenseParams.License)
	if lic == "" {
		authLicenseController.Data["json"] = map[string]interface{}{"code": 1, "msg": "授权串不能为空"}
		authLicenseController.ServeJSON()
		return
	}
	licenseInfo := license.CheckLicense(lic)
	if !licenseInfo.Valid {
		authLicenseController.Data["json"] = map[string]interface{}{"code": 1, "msg": licenseInfo.Message}
		authLicenseController.ServeJSON()
		return
	}
	if err := os.MkdirAll(filepath.Dir(licenseFile), 0o755); err != nil {
		authLicenseController.Data["json"] = map[string]interface{}{"code": 1, "msg": err.Error()}
		authLicenseController.ServeJSON()
		return
	}
	if err := os.WriteFile(licenseFile, []byte(lic), 0o644); err != nil {
		authLicenseController.Data["json"] = map[string]interface{}{"code": 1, "msg": err.Error()}
		authLicenseController.ServeJSON()
		return
	}
	authLicenseController.Data["json"] = map[string]interface{}{"code": 0, "msg": "ok", "data": licenseInfo}
	authLicenseController.ServeJSON()
}
