// Package controllers —— 按领域拆分的控制器路由绑定。
package controllers

import (
	"encoding/json"
	"fcxweb/backend/internal/service"
	"path/filepath"
	"strings"
	"time"

	"fcxweb/backend/internal/config"
	"fcxweb/backend/internal/middleware"
	"fcxweb/backend/internal/models"

	"github.com/beego/beego/v2/server/web"
)

type UserController struct {
	web.Controller
}

func (UserController *UserController) CreateAccessToken() {
	dispatchControllerAction(&UserController.Controller, "User", "CreateAccessToken")
}

func (UserController *UserController) DelAccessToken() {
	dispatchControllerAction(&UserController.Controller, "User", "DelAccessToken")
}

func (UserController *UserController) GetAccessTokenList() {
	dispatchControllerAction(&UserController.Controller, "User", "GetAccessTokenList")
}

func (UserController *UserController) GetUserInfo() {
	dispatchControllerAction(&UserController.Controller, "User", "GetUserInfo")
}

// Login 用户登录：校验用户名口令 → 签发 JWT（middleware.SetToken）。
// 请求体 {"username":"...","password":"..."}；成功返回 {code:0,token,user}。
func (UserController *UserController) Login() {
	// 原 ELF 登录体结构（运行时类型描述符 0x3517a40）：
	// { Username string `json:"Username"`; Password string `json:"password"`; Appid string `json:"appid"` }
	var loginParams struct {
		Username string `json:"Username"`
		Password string `json:"password"`
		Appid    string `json:"appid"`
	}
	var lower struct {
		Username string `json:"username"`
		Password string `json:"password"`
	}
	if err := json.Unmarshal(UserController.Ctx.Input.RequestBody, &loginParams); err != nil {
		UserController.Data["json"] = map[string]interface{}{"code": -1, "msg": "请求参数解析失败"}
		UserController.ServeJSON()
		return
	}
	if loginParams.Username == "" || loginParams.Password == "" {
		_ = json.Unmarshal(UserController.Ctx.Input.RequestBody, &lower)
		if loginParams.Username == "" {
			loginParams.Username = lower.Username
		}
		if loginParams.Password == "" {
			loginParams.Password = lower.Password
		}
	}
	loginValue, err := service.CheckPassword(strings.TrimSpace(loginParams.Username), loginParams.Password)
	if err != nil {
		UserController.Data["json"] = map[string]interface{}{"code": -1, "msg": "用户名或密码错误"}
		UserController.ServeJSON()
		return
	}
	admin := strings.EqualFold(loginValue.Role, "Admin") || strings.EqualFold(loginValue.Role, "admin")
	token, err := middleware.SetToken(loginValue.Username, loginValue.Uuid, loginValue.Role, "", admin)
	if err != nil {
		UserController.Data["json"] = map[string]interface{}{"code": -1, "msg": "令牌签发失败"}
		UserController.ServeJSON()
		return
	}
	menu := loginMenuCatalog(readMenuCatalog())
	ops := []string{"add", "edit", "delete", "view"}
	userObj := map[string]interface{}{
		"Username":    loginValue.Username,
		"name":        loginValue.Name,
		"Job":         loginValue.Job,
		"avatar":      loginValue.Avatar,
		"Role":        loginValue.Role,
		"admin":       admin,
		"adminUuid":   loginValue.Uuid,
		"uuid":        loginValue.Uuid,
		"Uuid":        loginValue.Uuid,
		"ProjectUUID": "",
		"Menu":        menu,
	}
	UserController.Data["json"] = map[string]interface{}{
		"code": 1000,
		"msg":  "ok",
		"data": map[string]interface{}{
			"token":             token,
			"user":              userObj,
			"expireAt":          time.Now().Add(time.Duration(config.AppInt("tokenexpirestime", 720)) * time.Minute).Unix(),
			"permissions":       []map[string]interface{}{{"id": "*", "operation": ops}},
			"roles":             []map[string]interface{}{{"id": loginValue.Role, "operation": ops}},
			"devicePermissions": nil,
			"Menu":              menu,
		},
	}
	UserController.ServeJSON()
}

// Routes 当前用户可访问菜单：全局目录按角色菜单权限过滤（免登录白名单接口，
// 未携带令牌时回退全局目录）。
func (UserController *UserController) Routes() {
	catalog := readMenuCatalog()
	if token := middleware.JwtToken(UserController.Ctx); token != "" {
		if claims, err := middleware.ParseToken(token); err == nil && claims.Role != "" && claims.Role != "admin" {
			var role models.RolesList
			if foundRole, err := service.FindRoleByName(claims.Role); err == nil && foundRole != nil {
				role = *foundRole
				allowed := make(map[string]bool)
				for _, routesValue := range maintenanceJSONList(role.MenuPermission) {
					allowed[routesValue] = true
				}
				catalog = filterRoleMenu(catalog, allowed)
			}
		}
	}
	_ = catalog
	// 原程序 /routes 返回 code=1 + 固定 dashboard 菜单字符串（与运行期前端配置保持一致）
	UserController.Data["json"] = map[string]interface{}{
		"code": 1,
		"data": "[{router: 'root',children: [{router: 'dashboard',children: ['workplace', 'analysis'],}]}]",
	}
	UserController.ServeJSON()
}

func (UserController *UserController) SetUserInfo() {
	dispatchControllerAction(&UserController.Controller, "User", "SetUserInfo")
}

func (UserController *UserController) SetUserPassword() {
	dispatchControllerAction(&UserController.Controller, "User", "SetUserPassword")
}

func (UserController *UserController) SystemDisplayUserList() {
	dispatchControllerAction(&UserController.Controller, "User", "SystemDisplayUserList")
}

func (UserController *UserController) SystemUserAdd() {
	dispatchControllerAction(&UserController.Controller, "User", "SystemUserAdd")
}

func (UserController *UserController) SystemUserDel() {
	dispatchControllerAction(&UserController.Controller, "User", "SystemUserDel")
}

func (UserController *UserController) SystemUserDeviceBinding() {
	dispatchControllerAction(&UserController.Controller, "User", "SystemUserDeviceBinding")
}

func (UserController *UserController) SystemUserList() {
	dispatchControllerAction(&UserController.Controller, "User", "SystemUserList")
}

func (UserController *UserController) UploadAvatar() {
	dispatchControllerAction(&UserController.Controller, "User", "UploadAvatar")
}

func (UserController *UserController) UserUnlock() {
	dispatchControllerAction(&UserController.Controller, "User", "UserUnlock")
}

// isBluetoothSerialDevice 排除蓝牙虚拟串口（Bluetooth-Incoming-Port 类节点）
func isBluetoothSerialDevice(path string) bool {
	base := filepath.Base(path)
	for _, kw := range []string{"Bluetooth", "DebugConsole"} {
		if strings.Contains(base, kw) {
			return true
		}
	}
	return false
}
