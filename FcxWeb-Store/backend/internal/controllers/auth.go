package controllers

import (
	"net/http"
	"strings"

	"github.com/beego/beego/v2/server/web"

	"fcxweb/store/internal/middleware"
	"fcxweb/store/internal/models"
)

// StoreAuthController 处理用户后台认证：/store/v1/auth/*。
type StoreAuthController struct {
	baseController
}

// Login POST /store/v1/auth/login
func (c *StoreAuthController) Login() {
	body, err := c.bodyMap()
	if err != nil {
		c.respondError(http.StatusBadRequest, err.Error())
		return
	}
	nameVal, _ := lookupCI(body, "name", "username", "user", "account")
	passwordVal, _ := lookupCI(body, "password", "passwd", "pwd")
	user, rawToken, err := Svc.Login(asString(nameVal), asString(passwordVal), c.clientIP(), c.userAgent())
	if err != nil {
		c.respondServiceError(err)
		return
	}
	c.setSessionCookie(rawToken)
	c.rotateCSRF()
	c.respondOK(map[string]interface{}{"user": user}, "登录成功")
}

// Register POST /store/v1/auth/register
func (c *StoreAuthController) Register() {
	body, err := c.bodyMap()
	if err != nil {
		c.respondError(http.StatusBadRequest, err.Error())
		return
	}
	usernameVal, _ := lookupCI(body, "username", "name", "user")
	passwordVal, _ := lookupCI(body, "password", "passwd", "pwd")
	emailVal, _ := lookupCI(body, "email", "Email")
	welcomeVal, _ := lookupCI(body, "welcomeCode", "WelcomeCode", "welcome_code", "welcome")
	user, err := Svc.Register(asString(usernameVal), asString(passwordVal), asString(emailVal), asString(welcomeVal), c.clientIP())
	if err != nil {
		c.respondServiceError(err)
		return
	}
	c.respondOK(map[string]interface{}{"user": user}, "注册成功")
}

// Logout POST /store/v1/auth/logout
func (c *StoreAuthController) Logout() {
	_ = Svc.Logout(c.rawSessionToken(), c.clientIP())
	c.clearSessionCookie()
	c.rotateCSRF()
	c.respondOK(map[string]interface{}{"loggedOut": true}, "已退出登录")
}

// Me GET /store/v1/auth/me
func (c *StoreAuthController) Me() {
	user, _, ok := c.currentUser()
	if !ok {
		return
	}
	c.respondOK(map[string]interface{}{"user": user})
}

// ChangePassword POST /store/v1/auth/change-password
func (c *StoreAuthController) ChangePassword() {
	user, _, ok := c.currentUser()
	if !ok {
		return
	}
	body, err := c.bodyMap()
	if err != nil {
		c.respondError(http.StatusBadRequest, err.Error())
		return
	}
	oldVal, _ := lookupCI(body, "oldPassword", "old_password", "currentPassword", "oldPwd")
	newVal, _ := lookupCI(body, "newPassword", "new_password", "password", "newPwd")
	updated, rawToken, err := Svc.ChangePassword(user.Uuid, c.rawSessionToken(), asString(oldVal), asString(newVal), c.clientIP(), c.userAgent())
	if err != nil {
		c.respondServiceError(err)
		return
	}
	c.setSessionCookie(rawToken)
	c.rotateCSRF()
	c.respondOK(map[string]interface{}{"user": updated}, "密码修改成功")
}

// UpdateProfile PATCH /store/v1/auth/profile
func (c *StoreAuthController) UpdateProfile() {
	user, session, ok := c.currentUser()
	if !ok {
		return
	}
	body, err := c.bodyMap()
	if err != nil {
		c.respondError(http.StatusBadRequest, err.Error())
		return
	}
	nameVal, _ := lookupCI(body, "name", "username")
	emailVal, _ := lookupCI(body, "email", "Email")
	updated, err := Svc.UpdateProfile(user.Uuid, asString(nameVal), asString(emailVal), c.clientIP())
	if err != nil {
		c.respondServiceError(err)
		return
	}
	updated.IsAdminSession = session != nil && session.IsAdminSession
	c.respondOK(map[string]interface{}{"user": updated}, "资料已更新")
}

// CSRF GET /store/v1/auth/csrf 返回当前 CSRF 令牌（供前端/脚本显式获取）。
func (c *StoreAuthController) CSRF() {
	token := middleware.EnsureCSRFCookie(c.Ctx, Svc.Config.CSRFCookieName, c.secureCookie())
	c.respondOK(map[string]interface{}{"csrfToken": token})
}

// currentUserFromService 辅助：直接按原始令牌查询用户（供其他控制器复用）。
func currentUserFromService(rawToken, ip, ua string) (*models.User, bool, error) {
	if Svc == nil {
		return nil, false, nil
	}
	user, _, err := Svc.SessionUser(rawToken, ip, ua)
	if err != nil {
		return nil, false, err
	}
	return user, true, nil
}

// stripBearer 保留给脚本/兼容字段使用（新流程不再使用 Bearer）。
func stripBearer(value string) string {
	return strings.TrimSpace(strings.TrimPrefix(strings.TrimSpace(value), "Bearer "))
}

var _ = web.BConfig
