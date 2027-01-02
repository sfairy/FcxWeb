// SetupController 处理首次初始化 /store/v1/setup/* 与旧扁平接口下线提示。
package controllers

import (
	"net/http"
	"strings"

	"github.com/beego/beego/v2/server/web"
)

// SetupController 提供首次初始化状态与创建首个管理员。
type SetupController struct {
	baseController
}

// Status GET /store/v1/setup/status
func (c *SetupController) Status() {
	initialized, err := Svc.HasAdmin()
	if err != nil {
		c.respondError(http.StatusInternalServerError, "查询初始化状态失败")
		return
	}
	// 确保 GET 请求下发 CSRF Cookie。
	c.rotateCSRFIfMissing()
	c.respondOK(map[string]interface{}{
		"initialized":        initialized,
		"needsSetup":         !initialized,
		"setupTokenRequired": Svc.Config.SetupToken != "",
		"allowLocalSetup":    Svc.Config.AllowLocalSetup,
	})
}

func (c *SetupController) rotateCSRFIfMissing() {
	if Svc == nil || c.Ctx == nil || c.Ctx.Request == nil {
		return
	}
	if cookie, err := c.Ctx.Request.Cookie(Svc.Config.CSRFCookieName); err == nil && cookie != nil && strings.TrimSpace(cookie.Value) != "" {
		return
	}
	c.rotateCSRF()
}

func isLoopbackIP(ip string) bool {
	ip = strings.TrimSpace(ip)
	return ip == "127.0.0.1" || ip == "::1" || ip == "localhost"
}

// Admin POST /store/v1/setup/admin
func (c *SetupController) Admin() {
	body, err := c.bodyMap()
	if err != nil {
		c.respondError(http.StatusBadRequest, err.Error())
		return
	}
	usernameVal, _ := lookupCI(body, "username", "name", "user")
	emailVal, _ := lookupCI(body, "email", "Email")
	passwordVal, _ := lookupCI(body, "password", "passwd", "pwd")
	tokenVal, _ := lookupCI(body, "setupToken", "setup_token", "token")
	setupToken := strings.TrimSpace(asString(tokenVal))
	ip := c.clientIP()
	// 本地初始化仅按 TCP 直连源地址判定，不信任任何转发头。
	if setupToken == "" && Svc.Config.AllowLocalSetup && isLoopbackIP(c.directClientIP()) {
		setupToken = Svc.Config.SetupToken
	}
	admin, rawToken, err := Svc.SetupAdmin(setupToken, asString(usernameVal), asString(emailVal), asString(passwordVal), ip, c.userAgent())
	if err != nil {
		c.respondServiceError(err)
		return
	}
	c.setSessionCookie(rawToken)
	c.rotateCSRF()
	c.respondOK(map[string]interface{}{"user": admin}, "初始化完成")
}

// GoneController 返回旧扁平接口迁移提示（HTTP 410）。
type GoneController struct {
	web.Controller
}

func (c *GoneController) Gone() {
	c.Ctx.Output.SetStatus(http.StatusGone)
	c.Ctx.Output.Header("Content-Type", "application/json; charset=utf-8")
	_ = c.Ctx.Output.Body([]byte(`{"code":410,"msg":"该旧接口已下线，用户接口请使用 /store/v1/*，管理员接口请使用 /store-admin/v1/*"}`))
}

// LegacyAuthPageController 将旧 /login、/register 书签跳转到新用户认证路由，写方法继续返回 410。
type LegacyAuthPageController struct {
	baseController
}

func (c *LegacyAuthPageController) Login() {
	c.Ctx.Redirect(http.StatusFound, "/user/authentication/login")
}

func (c *LegacyAuthPageController) Register() {
	c.Ctx.Redirect(http.StatusFound, "/user/authentication/register")
}

func (c *LegacyAuthPageController) Gone() {
	c.Ctx.Output.SetStatus(http.StatusGone)
	c.Ctx.Output.Header("Content-Type", "application/json; charset=utf-8")
	_ = c.Ctx.Output.Body([]byte(`{"code":410,"msg":"该旧接口已下线，用户接口请使用 /store/v1/auth/*，管理员接口请使用 /store-admin/v1/*"}`))
}
