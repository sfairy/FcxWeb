// Package middleware 提供授权商店的服务端 Cookie 会话与 CSRF/Origin 防护工具。
// 商店不再使用 JWT / localStorage 令牌，所有会话都是数据库中的随机不透明令牌。
package middleware

import (
	"crypto/rand"
	"crypto/sha256"
	"crypto/subtle"
	"encoding/base64"
	"encoding/hex"
	"errors"
	"net/http"
	"net/url"
	"os"
	"strings"

	bctx "github.com/beego/beego/v2/server/web/context"
)

// ErrUnauthorized 表示缺少或无效的登录令牌。
var ErrUnauthorized = errors.New("未登录或登录已过期")

// GenerateSessionToken 生成 32 字节随机不透明令牌及其 SHA-256 十六进制哈希。
func GenerateSessionToken() (rawToken string, idHash string, err error) {
	buf := make([]byte, 32)
	if _, err := rand.Read(buf); err != nil {
		return "", "", err
	}
	rawToken = base64.RawURLEncoding.EncodeToString(buf)
	return rawToken, HashSessionToken(rawToken), nil
}

// HashSessionToken 计算 Cookie 原始令牌的 SHA-256（数据库只保存该哈希）。
func HashSessionToken(rawToken string) string {
	sum := sha256.Sum256([]byte(strings.TrimSpace(rawToken)))
	return hex.EncodeToString(sum[:])
}

// ExtractSessionToken 仅从指定 Cookie 提取会话令牌（不接受 Authorization/query 令牌）。
func ExtractSessionToken(r *http.Request, cookieName string) string {
	if r == nil || strings.TrimSpace(cookieName) == "" {
		return ""
	}
	cookie, err := r.Cookie(cookieName)
	if err != nil || cookie == nil {
		return ""
	}
	return strings.TrimSpace(cookie.Value)
}

// IsSecureRequest 判断请求是否来自 HTTPS（支持反向代理头），并按配置决定 Cookie Secure。
func IsSecureRequest(r *http.Request, mode string) bool {
	switch strings.ToLower(strings.TrimSpace(mode)) {
	case "true", "1", "yes", "on", "always":
		return true
	case "false", "0", "no", "off", "never":
		return false
	}
	if r == nil {
		return false
	}
	if r.TLS != nil {
		return true
	}
	if strings.EqualFold(strings.TrimSpace(r.Header.Get("X-Forwarded-Proto")), "https") {
		return true
	}
	return strings.EqualFold(strings.TrimSpace(r.Header.Get("X-Forwarded-Ssl")), "on")
}

// SetSessionCookie 下发 HttpOnly 会话 Cookie（SameSite=Lax，Path=/）。
func SetSessionCookie(ctx *bctx.Context, name, value string, maxAge int, secure bool) {
	if ctx == nil || strings.TrimSpace(name) == "" {
		return
	}
	http.SetCookie(ctx.ResponseWriter, &http.Cookie{
		Name:     name,
		Value:    value,
		Path:     "/",
		HttpOnly: true,
		Secure:   secure,
		SameSite: http.SameSiteLaxMode,
		MaxAge:   maxAge,
	})
}

// ClearSessionCookie 清除会话 Cookie。
func ClearSessionCookie(ctx *bctx.Context, name string, secure bool) {
	SetSessionCookie(ctx, name, "", -1, secure)
}

// GenerateCSRFToken 生成 32 字节随机 CSRF 令牌（十六进制）。
func GenerateCSRFToken() string {
	buf := make([]byte, 32)
	if _, err := rand.Read(buf); err != nil {
		return ""
	}
	return hex.EncodeToString(buf)
}

func csrfCookieValue(r *http.Request, cookieName string) string {
	if r == nil {
		return ""
	}
	cookie, err := r.Cookie(cookieName)
	if err != nil || cookie == nil {
		return ""
	}
	return strings.TrimSpace(cookie.Value)
}

// SetCSRFCookie 下发双提交 CSRF Cookie（前端 JS 可读）。
func SetCSRFCookie(ctx *bctx.Context, cookieName, token string, secure bool) {
	if ctx == nil || token == "" {
		return
	}
	http.SetCookie(ctx.ResponseWriter, &http.Cookie{
		Name:     cookieName,
		Value:    token,
		Path:     "/",
		HttpOnly: false,
		Secure:   secure,
		SameSite: http.SameSiteLaxMode,
	})
}

// EnsureCSRFCookie 在安全请求缺少 CSRF Cookie 时签发一个。
func EnsureCSRFCookie(ctx *bctx.Context, cookieName string, secure bool) string {
	if existing := csrfCookieValue(ctx.Request, cookieName); existing != "" {
		return existing
	}
	token := GenerateCSRFToken()
	SetCSRFCookie(ctx, cookieName, token, secure)
	return token
}

// RotateCSRFCookie 轮换 CSRF Cookie（登录、注销、改密后调用）。
func RotateCSRFCookie(ctx *bctx.Context, cookieName string, secure bool) string {
	token := GenerateCSRFToken()
	SetCSRFCookie(ctx, cookieName, token, secure)
	return token
}

func requestCSRFToken(r *http.Request) string {
	if r == nil {
		return ""
	}
	for _, header := range []string{"X-CSRF-Token", "X-XSRF-TOKEN", "X-CSRFToken"} {
		if token := strings.TrimSpace(r.Header.Get(header)); token != "" {
			return token
		}
	}
	if token := strings.TrimSpace(r.Header.Get("X-CSRF")); token != "" {
		return token
	}
	return ""
}

func allowedOrigins() map[string]bool {
	out := map[string]bool{}
	for _, item := range strings.Split(os.Getenv("STORE_ALLOWED_ORIGINS"), ",") {
		item = strings.TrimRight(strings.TrimSpace(item), "/")
		if item != "" {
			out[item] = true
		}
	}
	return out
}

// checkOrigin 校验写请求的 Origin/Referer 必须与当前 Host 同源或在允许列表中。
func checkOrigin(r *http.Request) bool {
	if r == nil {
		return false
	}
	candidates := []string{}
	if origin := strings.TrimSpace(r.Header.Get("Origin")); origin != "" {
		candidates = append(candidates, origin)
	}
	if referer := strings.TrimSpace(r.Header.Get("Referer")); referer != "" {
		if parsed, err := url.Parse(referer); err == nil {
			candidates = append(candidates, parsed.Scheme+"://"+parsed.Host)
		}
	}
	if len(candidates) == 0 {
		return false
	}
	host := strings.TrimSpace(r.Host)
	if host == "" {
		return false
	}
	allowed := allowedOrigins()
	for _, candidate := range candidates {
		trimmed := strings.TrimRight(candidate, "/")
		if allowed[trimmed] {
			return true
		}
		parsed, err := url.Parse(trimmed)
		if err != nil {
			continue
		}
		if strings.EqualFold(parsed.Host, host) {
			return true
		}
	}
	return false
}

// ValidateCSRF 校验写请求：Origin/Referer 同源 + 双提交 CSRF 令牌一致。
// 失败时写入 403 JSON 并返回 false。
func ValidateCSRF(ctx *bctx.Context, cookieName string, secure bool) bool {
	if ctx == nil || ctx.Request == nil {
		return true
	}
	path := ctx.Request.URL.Path
	// 公开的公开 license 拉取只支持 GET，其他方法统一校验。
	if strings.HasPrefix(path, "/static/") && ctx.Request.Method == http.MethodGet {
		return true
	}
	method := strings.ToUpper(ctx.Request.Method)
	if method == http.MethodGet || method == http.MethodHead || method == http.MethodOptions {
		EnsureCSRFCookie(ctx, cookieName, secure)
		return true
	}
	if !checkOrigin(ctx.Request) {
		ctx.Output.SetStatus(http.StatusForbidden)
		_ = ctx.Output.JSON(map[string]interface{}{"code": 403, "msg": "请求来源校验失败（Origin/Referer 不匹配）"}, false, false)
		return false
	}
	cookie := csrfCookieValue(ctx.Request, cookieName)
	header := requestCSRFToken(ctx.Request)
	if cookie == "" || header == "" || subtle.ConstantTimeCompare([]byte(cookie), []byte(header)) != 1 {
		ctx.Output.SetStatus(http.StatusForbidden)
		_ = ctx.Output.JSON(map[string]interface{}{"code": 403, "msg": "CSRF 校验失败：缺少或非法的 X-CSRF-Token"}, false, false)
		return false
	}
	return true
}
