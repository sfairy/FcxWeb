// Package middleware —— XSRF 防护（Cookie 双提交 + Origin/Referer 校验）。
package middleware

import (
	"crypto/rand"
	"crypto/subtle"
	"encoding/hex"
	"net/http"
	"net/url"
	"os"
	"strings"

	bctx "github.com/beego/beego/v2/server/web/context"
)

const (
	xsrfCookieName = "XSRF-TOKEN"
	xsrfHeaderName = "X-XSRF-TOKEN"
	xsrfFormName   = "_xsrf"
	xsrfTokenLen   = 32
)

func genXSRFToken() string {
	buf := make([]byte, xsrfTokenLen)
	if _, err := rand.Read(buf); err != nil {
		return ""
	}
	return hex.EncodeToString(buf)
}

func requestXSRFToken(request *http.Request) string {
	if request == nil {
		return ""
	}
	for _, header := range []string{xsrfHeaderName, "X-CSRF-Token", "X-CSRFToken"} {
		if text := strings.TrimSpace(request.Header.Get(header)); text != "" {
			return text
		}
	}
	if text := strings.TrimSpace(request.FormValue(xsrfFormName)); text != "" {
		return text
	}
	return ""
}

func cookieXSRFToken(request *http.Request) string {
	if request == nil {
		return ""
	}
	tokenValue, err := request.Cookie(xsrfCookieName)
	if err != nil {
		return ""
	}
	return strings.TrimSpace(tokenValue.Value)
}

// XSRFCookieValue 返回当前请求携带的 XSRF Cookie 值。
func XSRFCookieValue(request *http.Request) string { return cookieXSRFToken(request) }

// XSRFCheck beego BeforeRouter 过滤器：
//   - 安全方法（GET/HEAD/OPTIONS）：无 cookie 时惰性下发新令牌；
//   - 写方法：校验 Origin/Referer 同源 + Cookie 与请求头双提交一致；
//   - 豁免路径改为精确匹配，不再对匿名/公开写接口整体跳过。
func XSRFCheck(ctx *bctx.Context) {
	if ctx == nil || ctx.Request == nil {
		return
	}
	// API 令牌（非浏览器 Cookie 会话）通过自定义头鉴权，不参与 CSRF 双提交。
	if strings.TrimSpace(ctx.Request.Header.Get("X-API-Token")) != "" ||
		strings.HasPrefix(strings.TrimSpace(ctx.Request.Header.Get("Authorization")), "ApiKey ") {
		return
	}
	path := ctx.Request.URL.Path
	if xsrfExempt(path) {
		return
	}
	cookie := cookieXSRFToken(ctx.Request)
	switch ctx.Request.Method {
	case http.MethodGet, http.MethodHead, http.MethodOptions:
		if cookie == "" {
			setXSRFCookie(ctx, genXSRFToken())
		}
		return
	default:
		if !validOriginOrReferer(ctx.Request) {
			ctx.Output.SetStatus(http.StatusForbidden)
			_ = ctx.Output.JSON(map[string]interface{}{
				"status": 403,
				"msg":    "CSRF 校验失败：Origin/Referer 与当前站点不匹配",
			}, false, false)
			return
		}
		req := requestXSRFToken(ctx.Request)
		if cookie == "" || req == "" || subtle.ConstantTimeCompare([]byte(cookie), []byte(req)) != 1 {
			ctx.Output.SetStatus(http.StatusForbidden)
			_ = ctx.Output.JSON(map[string]interface{}{
				"status": 403,
				"msg":    "XSRF 校验失败：缺少或非法的 " + xsrfHeaderName,
			}, false, false)
			return
		}
	}
}

// EnsureXSRFCookie issues the double-submit cookie when a safe GET lacks it.
func EnsureXSRFCookie(ctx *bctx.Context) {
	if ctx == nil || ctx.Request == nil {
		return
	}
	if cookieXSRFToken(ctx.Request) == "" {
		setXSRFCookie(ctx, genXSRFToken())
	}
}

// RotateXSRFCookie 在登录、注销、改密后轮换 XSRF 令牌。
func RotateXSRFCookie(ctx *bctx.Context) string {
	token := genXSRFToken()
	setXSRFCookie(ctx, token)
	return token
}

// setXSRFCookie 下发 XSRF-TOKEN cookie（前端 JS 需可读以回填请求头）。
func setXSRFCookie(ctx *bctx.Context, token string) {
	if ctx == nil || token == "" {
		return
	}
	http.SetCookie(ctx.ResponseWriter, &http.Cookie{
		Name:     xsrfCookieName,
		Value:    token,
		Path:     "/",
		HttpOnly: false,
		Secure:   cookieSecure(ctx.Request),
		SameSite: http.SameSiteLaxMode,
	})
}

// xsrfExempt 仅豁免健康检查/指标等无状态安全端点；登录/激活/推送均需校验。
func xsrfExempt(path string) bool {
	for _, item := range []string{"/health", "/healthz", "/metrics", "/live", "/ready"} {
		if path == item {
			return true
		}
	}
	return false
}

func allowedCSRFOrigins() map[string]bool {
	out := map[string]bool{}
	for _, item := range strings.Split(os.Getenv("FCXWEB_ALLOWED_ORIGINS"), ",") {
		item = strings.TrimRight(strings.TrimSpace(item), "/")
		if item != "" {
			out[item] = true
		}
	}
	return out
}

// validOriginOrReferer 校验写请求 Origin/Referer：存在时必须与 Host 同源或在允许列表。
func validOriginOrReferer(r *http.Request) bool {
	if r == nil {
		return false
	}
	origin := strings.TrimSpace(r.Header.Get("Origin"))
	referer := strings.TrimSpace(r.Header.Get("Referer"))
	if origin == "" && referer == "" {
		// 非浏览器客户端由双提交 Cookie/Header 保护；浏览器跨站写请求会携带 Origin。
		return true
	}
	candidates := []string{}
	if origin != "" {
		candidates = append(candidates, origin)
	}
	if referer != "" {
		if parsed, err := url.Parse(referer); err == nil && parsed.Scheme != "" && parsed.Host != "" {
			candidates = append(candidates, parsed.Scheme+"://"+parsed.Host)
		}
	}
	if len(candidates) == 0 {
		return false
	}
	allowed := allowedCSRFOrigins()
	host := strings.TrimSpace(r.Host)
	if host == "" {
		return false
	}
	for _, candidate := range candidates {
		trimmed := strings.TrimRight(candidate, "/")
		if allowed[trimmed] {
			return true
		}
		parsed, err := url.Parse(trimmed)
		if err == nil && strings.EqualFold(parsed.Host, host) {
			return true
		}
	}
	return false
}

// HasValidOrigin 供测试与其他过滤器复用的 Origin/Referer 判定。
func HasValidOrigin(r *http.Request) bool { return validOriginOrReferer(r) }
