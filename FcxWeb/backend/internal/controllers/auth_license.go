// Package controllers —— 授权文件保存/校验控制器。
package controllers

import (
	"encoding/json"
	"strings"

	"github.com/beego/beego/v2/server/web"

	"fcxweb/backend/internal/license"
)

type AuthLicenseController struct {
	web.Controller
}

// GetLicense /checkLicense 契约返回 {"islicense":bool}。
func (authLicenseController *AuthLicenseController) GetLicense() {
	state := license.State()
	authLicenseController.Data["json"] = map[string]interface{}{"islicense": state.Licensed}
	_ = authLicenseController.ServeJSON()
}

// SaveLicense 接收激活授权码并写入 data/auth/active.dat。
func (authLicenseController *AuthLicenseController) SaveLicense() {
	var params struct {
		License  string `json:"license"`
		AuthCode string `json:"authCode"`
	}
	if err := json.Unmarshal(authLicenseController.Ctx.Input.RequestBody, &params); err != nil {
		authLicenseController.Data["json"] = map[string]interface{}{"code": 1, "msg": err.Error()}
		_ = authLicenseController.ServeJSON()
		return
	}
	code := strings.TrimSpace(params.AuthCode)
	if code == "" {
		code = strings.TrimSpace(params.License)
	}
	if code == "" {
		authLicenseController.Data["json"] = map[string]interface{}{"code": 1, "msg": "授权码不能为空"}
		_ = authLicenseController.ServeJSON()
		return
	}
	resultCode, err := license.WriteActiveCode(code)
	if resultCode != 0 {
		authLicenseController.Data["json"] = map[string]interface{}{"code": resultCode, "msg": err.Error()}
		_ = authLicenseController.ServeJSON()
		return
	}
	state := license.State()
	authLicenseController.Data["json"] = map[string]interface{}{
		"code": 0, "msg": "ok", "islicense": state.Licensed,
		"data": license.AuthLicenseInfoView(),
	}
	_ = authLicenseController.ServeJSON()
}
