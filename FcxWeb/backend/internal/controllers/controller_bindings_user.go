// Package controllers —— 按领域拆分的控制器路由绑定。
package controllers

import (
	"encoding/json"
	"fcxweb/backend/internal/service"
	"net"
	"net/http"
	"path/filepath"
	"strings"
	"time"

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

// Login 用户登录：校验用户名口令 → 创建服务端会话 → 写 HttpOnly Cookie 并按角色返回过滤菜单/权限。
func (UserController *UserController) Login() {
	var body map[string]interface{}
	if err := json.Unmarshal(UserController.Ctx.Input.RequestBody, &body); err != nil {
		UserController.Ctx.Output.SetStatus(400)
		UserController.Data["json"] = map[string]interface{}{"code": 400, "msg": "请求参数解析失败"}
		UserController.ServeJSON()
		return
	}
	username := firstString(body, "Username", "username", "userName")
	password := firstString(body, "password", "Password", "pwd")
	ip := clientIP(UserController.Ctx.Request)
	result, err := service.Login(username, password, ip, UserController.Ctx.Request.UserAgent())
	if err != nil {
		service.WriteAuthAudit("", "auth.login.failure", "", "username="+strings.ToLower(strings.TrimSpace(username)), ip)
		UserController.Ctx.Output.SetStatus(401)
		UserController.Data["json"] = map[string]interface{}{"code": 401, "msg": "用户名或密码错误"}
		UserController.ServeJSON()
		return
	}
	middleware.SetSessionCookie(UserController.Ctx, result.Token, time.Until(result.ExpiresAt))
	middleware.RotateXSRFCookie(UserController.Ctx)
	menuNodes, operations, devicePerms := buildUserAuthz(result.Admin, result.Role)
	userObj := map[string]interface{}{
		"Username":             result.User.Username,
		"name":                 result.User.Name,
		"Job":                  result.User.Job,
		"avatar":               result.User.Avatar,
		"Role":                 result.User.Role,
		"role":                 result.User.Role,
		"admin":                result.Admin,
		"uuid":                 result.User.Uuid,
		"Uuid":                 result.User.Uuid,
		"mustChangePassword":   result.User.MustChangePassword,
		"must_change_password": result.User.MustChangePassword,
		"credential_version":   result.User.CredentialVersion,
	}
	UserController.Data["json"] = map[string]interface{}{
		"code": 1000,
		"msg":  "ok",
		"data": map[string]interface{}{
			"user":               userObj,
			"info":               userObj,
			"expireAt":           result.ExpiresAt.Unix(),
			"permissions":        operations,
			"roles":              operations,
			"devicePermissions":  devicePerms,
			"Menu":               menuNodes,
			"menu":               menuNodes,
			"mustChangePassword": result.User.MustChangePassword,
		},
	}
	UserController.ServeJSON()
}

// Logout 注销当前会话：吊销 user_sessions、清 Cookie 并轮换 XSRF。
func (UserController *UserController) Logout() {
	claims := middleware.Authenticate(UserController.Ctx)
	if claims != nil {
		_ = service.Logout(claims, clientIP(UserController.Ctx.Request))
	}
	middleware.ClearSessionCookie(UserController.Ctx)
	middleware.RotateXSRFCookie(UserController.Ctx)
	UserController.Data["json"] = map[string]interface{}{"code": 200, "msg": "已退出登录"}
	UserController.ServeJSON()
}

// Routes 当前用户可访问菜单：按角色 menu_permission 实时过滤，不再返回硬编码字符串。
func (UserController *UserController) Routes() {
	claims := middleware.Authenticate(UserController.Ctx)
	if claims == nil {
		rejectAuth(UserController)
		return
	}
	catalog := readMenuCatalog()
	if !claims.Admin {
		role, _ := service.FindRoleByName(claims.Role)
		allowed := map[string]bool{}
		if role != nil {
			for _, k := range maintenanceJSONList(role.MenuPermission) {
				allowed[k] = true
			}
		}
		catalog = filterRoleMenu(catalog, allowed)
	}
	UserController.Data["json"] = map[string]interface{}{
		"code": 1,
		"msg":  "ok",
		"data": loginMenuCatalog(catalog),
		"menu": loginMenuCatalog(catalog),
	}
	UserController.ServeJSON()
}

// GetUserInfo 返回当前用户资料与过滤后的菜单/操作/设备权限（Cookie 会话探针）。
func (UserController *UserController) GetUserInfo() {
	claims := middleware.Authenticate(UserController.Ctx)
	if claims == nil {
		rejectAuth(UserController)
		return
	}
	user, err := service.RefreshClaimsUser(claims)
	if err != nil {
		rejectAuth(UserController)
		return
	}
	role, _ := service.FindRoleByName(user.Role)
	admin := claims.Admin
	menuNodes, operations, devicePerms := buildUserAuthz(admin, role)
	userObj := map[string]interface{}{
		"ID": user.ID, "Username": user.Username, "username": user.Username,
		"name": user.Name, "avatar": user.Avatar, "phone": user.Phone, "email": user.Email,
		"job": user.Job, "role": user.Role, "Role": user.Role, "profile": user.Profile,
		"uuid": user.Uuid, "Uuid": user.Uuid, "admin": admin,
		"device_bind_enabled": user.DeviceBindEnabled,
		"mustChangePassword":  user.MustChangePassword, "must_change_password": user.MustChangePassword,
	}
	UserController.Data["json"] = map[string]interface{}{
		"code": 200, "msg": "ok", "info": userObj, "user": userObj,
		"Menu": menuNodes, "menu": menuNodes,
		"permissions": operations, "devicePermissions": devicePerms,
	}
	UserController.ServeJSON()
}

func rejectAuth(c *UserController) {
	c.Ctx.Output.SetStatus(401)
	c.Data["json"] = map[string]interface{}{"code": 401, "msg": "未登录或会话已失效"}
	c.ServeJSON()
}

func firstString(body map[string]interface{}, keys ...string) string {
	for _, k := range keys {
		if v, ok := body[k]; ok {
			if s, ok := v.(string); ok {
				return s
			}
		}
	}
	return ""
}

func clientIP(r *http.Request) string {
	if r == nil {
		return ""
	}
	if xff := strings.TrimSpace(r.Header.Get("X-Forwarded-For")); xff != "" {
		return strings.TrimSpace(strings.Split(xff, ",")[0])
	}
	host, _, err := net.SplitHostPort(r.RemoteAddr)
	if err == nil {
		return host
	}
	return r.RemoteAddr
}

// buildUserAuthz 按数据库角色实时构建菜单/操作/设备权限；管理员返回全量。
func buildUserAuthz(admin bool, role *models.RolesList) ([]map[string]interface{}, []map[string]interface{}, []string) {
	catalog := readMenuCatalog()
	ops := []map[string]interface{}{}
	devicePerms := []string{}
	if admin {
		all := []string{"view", "add", "edit", "delete", "export", "import", "execute"}
		ops = append(ops, map[string]interface{}{"id": "*", "operation": all})
		return loginMenuCatalog(catalog), ops, devicePerms
	}
	if role == nil {
		return []map[string]interface{}{}, ops, devicePerms
	}
	allowed := map[string]bool{}
	for _, k := range maintenanceJSONList(role.MenuPermission) {
		allowed[k] = true
	}
	catalog = filterRoleMenu(catalog, allowed)
	devicePerms = maintenanceJSONList(role.DevicePermission)
	var mapping map[string][]string
	if json.Unmarshal([]byte(strings.TrimSpace(role.Permission)), &mapping) == nil {
		for ctrl, actions := range mapping {
			ops = append(ops, map[string]interface{}{"id": ctrl, "operation": actions})
		}
	} else {
		raw := maintenanceJSONList(role.Permission)
		if len(raw) > 0 {
			ops = append(ops, map[string]interface{}{"id": role.RoleId, "operation": raw})
		}
	}
	return loginMenuCatalog(catalog), ops, devicePerms
}

func (UserController *UserController) SetUserInfo() {
	dispatchControllerAction(&UserController.Controller, "User", "SetUserInfo")
}

func (UserController *UserController) SetUserPassword() {
	dispatchControllerAction(&UserController.Controller, "User", "SetUserPassword")
}

func (UserController *UserController) AdminResetPassword() {
	dispatchControllerAction(&UserController.Controller, "User", "AdminResetPassword")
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
