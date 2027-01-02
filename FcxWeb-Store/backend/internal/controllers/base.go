// Package controllers 实现 FcxWeb-Store 的用户后台（/store/v1）与管理员后台（/store-admin/v1）接口。
package controllers

import (
	"encoding/json"
	"errors"
	"io"
	"net"
	"net/http"
	"strconv"
	"strings"

	"github.com/beego/beego/v2/server/web"

	"fcxweb/store/internal/middleware"
	"fcxweb/store/internal/models"
	"fcxweb/store/internal/service"
)

var (
	// Svc 由 app.Main 初始化后注入控制器。
	Svc *service.Service
)

// Init 注入全局业务服务。
func Init(svc *service.Service) { Svc = svc }

type baseController struct {
	web.Controller
}

func (c *baseController) writeJSON(status int, payload interface{}) {
	raw, err := json.Marshal(payload)
	if err != nil {
		raw = []byte(`{"code":-500,"msg":"响应序列化失败"}`)
		status = http.StatusInternalServerError
	}
	c.Ctx.Output.SetStatus(status)
	c.Ctx.Output.Header("Content-Type", "application/json; charset=utf-8")
	c.Ctx.Output.Header("Cache-Control", "no-store")
	_ = c.Ctx.Output.Body(raw)
}

func (c *baseController) respondOK(data interface{}, msgs ...string) {
	msg := "ok"
	for _, m := range msgs {
		if m != "" {
			msg = m
			break
		}
	}
	c.writeJSON(http.StatusOK, map[string]interface{}{"code": 0, "msg": msg, "data": data})
}

func (c *baseController) respondError(status int, msg string) {
	c.writeJSON(status, map[string]interface{}{"code": status, "msg": msg})
}

func (c *baseController) respondServiceError(err error) {
	status := http.StatusBadRequest
	switch {
	case err == nil:
		status = http.StatusOK
	case errors.Is(err, service.ErrUnauthorized):
		status = http.StatusUnauthorized
	case errors.Is(err, service.ErrForbidden):
		status = http.StatusForbidden
	case errors.Is(err, service.ErrNotFound):
		status = http.StatusNotFound
	case errors.Is(err, service.ErrUserExists), errors.Is(err, service.ErrAlreadyInitialized),
		errors.Is(err, service.ErrLastAdmin), errors.Is(err, service.ErrSelfOperation),
		errors.Is(err, service.ErrAccountHasData):
		status = http.StatusConflict
	case errors.Is(err, service.ErrTooManyAttempts):
		status = http.StatusTooManyRequests
	case errors.Is(err, service.ErrInvalidSetupToken):
		status = http.StatusForbidden
	}
	message := err.Error()
	if errors.Is(err, service.ErrTooManyAttempts) {
		// 锁定与限流统一文案，避免暴露账号状态细节。
		message = "操作过于频繁或账号已临时锁定，请稍后再试"
	}
	c.writeJSON(status, map[string]interface{}{"code": status, "msg": message})
}

func (c *baseController) rawBody() []byte {
	if c.Ctx.Input != nil && len(c.Ctx.Input.RequestBody) > 0 {
		return c.Ctx.Input.RequestBody
	}
	if c.Ctx.Request == nil || c.Ctx.Request.Body == nil {
		return nil
	}
	raw, err := io.ReadAll(io.LimitReader(c.Ctx.Request.Body, maxOEMBodyBytes))
	if err != nil {
		return nil
	}
	c.Ctx.Input.RequestBody = raw
	return raw
}

func (c *baseController) bodyMap() (map[string]interface{}, error) {
	raw := strings.TrimSpace(string(c.rawBody()))
	if raw == "" {
		return map[string]interface{}{}, nil
	}
	var out map[string]interface{}
	if err := json.Unmarshal([]byte(raw), &out); err != nil {
		return nil, errors.New("请求体不是合法 JSON 对象")
	}
	if out == nil {
		out = map[string]interface{}{}
	}
	return out, nil
}

func (c *baseController) clientIP() string {
	if c.Ctx != nil && c.Ctx.Request != nil {
		if forwarded := strings.TrimSpace(c.Ctx.Request.Header.Get("X-Forwarded-For")); forwarded != "" {
			if idx := strings.IndexByte(forwarded, ','); idx >= 0 {
				forwarded = forwarded[:idx]
			}
			if forwarded = strings.TrimSpace(forwarded); forwarded != "" {
				return forwarded
			}
		}
		host, _, err := net.SplitHostPort(strings.TrimSpace(c.Ctx.Request.RemoteAddr))
		if err == nil && host != "" {
			return host
		}
		return strings.TrimSpace(c.Ctx.Request.RemoteAddr)
	}
	return ""
}

func (c *baseController) userAgent() string {
	if c.Ctx != nil && c.Ctx.Request != nil {
		ua := strings.TrimSpace(c.Ctx.Request.UserAgent())
		if len(ua) > 500 {
			ua = ua[:500]
		}
		return ua
	}
	return ""
}

func (c *baseController) rawSessionToken() string {
	if Svc == nil || c.Ctx == nil || c.Ctx.Request == nil {
		return ""
	}
	return middleware.ExtractSessionToken(c.Ctx.Request, Svc.Config.SessionCookieName)
}

func (c *baseController) secureCookie() bool {
	if Svc == nil || c.Ctx == nil {
		return false
	}
	return middleware.IsSecureRequest(c.Ctx.Request, Svc.Config.CookieSecure)
}

func (c *baseController) setSessionCookie(rawToken string) {
	if Svc == nil || rawToken == "" {
		return
	}
	maxAge := int((Svc.Config.SessionTTLHours) * 3600)
	if maxAge <= 0 {
		maxAge = 7 * 24 * 3600
	}
	middleware.SetSessionCookie(c.Ctx, Svc.Config.SessionCookieName, rawToken, maxAge, c.secureCookie())
}

func (c *baseController) clearSessionCookie() {
	if Svc == nil {
		return
	}
	middleware.ClearSessionCookie(c.Ctx, Svc.Config.SessionCookieName, c.secureCookie())
}

func (c *baseController) rotateCSRF() string {
	if Svc == nil {
		return ""
	}
	return middleware.RotateCSRFCookie(c.Ctx, Svc.Config.CSRFCookieName, c.secureCookie())
}

// currentUser 校验用户后台会话（要求有效 Cookie 会话与启用账号）。
func (c *baseController) currentUser() (*models.User, *models.UserSession, bool) {
	if Svc == nil {
		c.respondError(http.StatusInternalServerError, "服务未初始化")
		return nil, nil, false
	}
	raw := c.rawSessionToken()
	user, session, err := Svc.SessionUser(raw, c.clientIP(), c.userAgent())
	if err != nil {
		if errors.Is(err, service.ErrForbidden) {
			c.respondError(http.StatusForbidden, "无权限访问")
		} else {
			c.respondError(http.StatusUnauthorized, "未登录或登录已过期")
		}
		return nil, nil, false
	}
	user.IsAdminSession = session != nil && session.IsAdminSession
	if user.MustChangePassword && !mustChangeAllowedPath(c.Ctx.Request.URL.Path) {
		c.respondError(http.StatusForbidden, "请先修改初始/重置密码")
		return nil, nil, false
	}
	return user, session, true
}

// mustChangeAllowedPath 强制改密期间仅允许访问自身身份、资料与改密接口。
func mustChangeAllowedPath(path string) bool {
	switch strings.TrimSpace(path) {
	case "/store/v1/auth/me", "/store/v1/auth/change-password", "/store/v1/auth/logout", "/store/v1/auth/profile", "/store/v1/auth/csrf":
		return true
	default:
		return false
	}
}

// adminUser 校验管理员后台会话（is_admin && is_admin_session 双重要求）。
func (c *baseController) adminUser() (*models.User, *models.UserSession, bool) {
	if Svc == nil {
		c.respondError(http.StatusInternalServerError, "服务未初始化")
		return nil, nil, false
	}
	raw := c.rawSessionToken()
	user, session, err := Svc.AdminSessionUser(raw, c.clientIP(), c.userAgent())
	if err != nil {
		if errors.Is(err, service.ErrForbidden) {
			c.respondError(http.StatusForbidden, "需要管理员权限")
		} else {
			c.respondError(http.StatusUnauthorized, "未登录或登录已过期")
		}
		return nil, nil, false
	}
	user.IsAdminSession = session != nil && session.IsAdminSession
	if user.MustChangePassword {
		c.respondError(http.StatusForbidden, "请先在用户后台修改初始/重置密码")
		return nil, nil, false
	}
	return user, session, true
}

func (c *baseController) paramUint(name string) (uint, bool) {
	raw := ""
	if c.Ctx.Input != nil {
		// Beego 路由参数需要带冒号前缀（:id）；同时兼容无冒号写法。
		for _, key := range []string{":" + name, name} {
			if value := strings.TrimSpace(c.Ctx.Input.Param(key)); value != "" {
				raw = value
				break
			}
		}
	}
	if raw == "" && c.Ctx.Request != nil {
		raw = strings.TrimSpace(c.Ctx.Request.URL.Query().Get(name))
	}
	value, err := strconv.ParseUint(raw, 10, 64)
	if err != nil || value == 0 {
		return 0, false
	}
	return uint(value), true
}

func lookupCI(values map[string]interface{}, keys ...string) (interface{}, bool) {
	if values == nil {
		return nil, false
	}
	for _, key := range keys {
		if v, ok := values[key]; ok {
			return v, true
		}
	}
	for existing, v := range values {
		for _, key := range keys {
			if strings.EqualFold(existing, key) {
				return v, true
			}
		}
	}
	return nil, false
}

func asString(value interface{}) string {
	switch typed := value.(type) {
	case nil:
		return ""
	case string:
		return typed
	case float64:
		if typed == float64(int64(typed)) {
			return strconv.FormatInt(int64(typed), 10)
		}
		return strconv.FormatFloat(typed, 'f', -1, 64)
	case bool:
		if typed {
			return "true"
		}
		return "false"
	default:
		raw, _ := json.Marshal(typed)
		return string(raw)
	}
}

func asInt(value interface{}, fallback int) int {
	switch typed := value.(type) {
	case nil:
		return fallback
	case bool:
		if typed {
			return 1
		}
		return 0
	case float64:
		return int(typed)
	case int:
		return typed
	case int64:
		return int(typed)
	case json.Number:
		if parsed, err := typed.Int64(); err == nil {
			return int(parsed)
		}
	case string:
		text := strings.TrimSpace(typed)
		if strings.EqualFold(text, "true") {
			return 1
		}
		if strings.EqualFold(text, "false") || text == "" {
			return 0
		}
		if parsed, err := strconv.Atoi(text); err == nil {
			return parsed
		}
	}
	return fallback
}

func asBool(value interface{}, fallback bool) bool {
	switch typed := value.(type) {
	case nil:
		return fallback
	case bool:
		return typed
	case float64:
		return typed != 0
	case string:
		text := strings.ToLower(strings.TrimSpace(typed))
		switch text {
		case "1", "true", "yes", "on":
			return true
		case "0", "false", "no", "off":
			return false
		}
	}
	return fallback
}

func nestedMap(values map[string]interface{}, keys ...string) map[string]interface{} {
	value, ok := lookupCI(values, keys...)
	if !ok {
		return nil
	}
	if m, ok := value.(map[string]interface{}); ok {
		return m
	}
	return nil
}
