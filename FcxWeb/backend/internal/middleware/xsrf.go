// Package middleware —— XSRF 防护（cookie 双提交方案）。
// 逆向还原依据：
//   - legacy/analysis/symbols.json：controllers 包 104 个控制器 × {CheckXSRFCookie,
//     XSRFFormHTML, XSRFToken} 共 312 个 beego 内建 XSRF 符号（beego 的
//     Controller 基类为每个控制器导出这三个方法）；
//   - conf/app.conf：sessionon/sessionname/sessionprovider；
//   - 前端 axios 约定（static/amis/sdk/sdk.js）：xsrfCookieName="XSRF-TOKEN"、
//     xsrfHeaderName="X-XSRF-TOKEN"，即标准双提交（double-submit）方案。
//
// 实现：beego 自身不带 XSRF 过滤器（内建符号仅体现在控制器基类方法上），
// 故此处自研 cookie+form/header 校验，由 routers 挂到 BeforeRouter 过滤器：
// 无会话 cookie 的 GET 请求惰性下发 XSRF-TOKEN cookie；写方法请求校验
// cookie 与 header/表单值一致（非常量时间比较，与 beego 内建语义等价）。
package middleware

import (
	"crypto/rand"
	"crypto/subtle"
	"encoding/hex"
	"net/http"
	"strings"

	bctx "github.com/beego/beego/v2/server/web/context"

	"fcxweb/backend/internal/config"
)

const (
	// xsrfCookieName XSRF cookie 名（与前端 axios xsrfCookieName 约定一致）
	xsrfCookieName = "XSRF-TOKEN"
	// xsrfHeaderName XSRF 请求头名（与前端 axios xsrfHeaderName 约定一致）
	xsrfHeaderName = "X-XSRF-TOKEN"
	// xsrfFormName 表单提交时的 XSRF 字段名
	xsrfFormName = "_xsrf"
	// xsrfTokenLen XSRF 令牌随机字节数
	xsrfTokenLen = 16
)

// genXSRFToken 生成随机 XSRF 令牌（32 位十六进制）。
func genXSRFToken() string {
	tokenList := make([]byte, xsrfTokenLen)
	if _, err := rand.Read(tokenList); err != nil {
		return ""
	}
	return hex.EncodeToString(tokenList)
}

// requestXSRFToken 从请求提取 XSRF 令牌：请求头优先，其次表单字段。
func requestXSRFToken(request *http.Request) string {
	if text := strings.TrimSpace(request.Header.Get(xsrfHeaderName)); text != "" {
		return text
	}
	if observedText := strings.TrimSpace(request.FormValue(xsrfFormName)); observedText != "" {
		return observedText
	}
	return ""
}

// cookieXSRFToken 从请求 cookie 提取 XSRF 令牌。
func cookieXSRFToken(request *http.Request) string {
	tokenValue, err := request.Cookie(xsrfCookieName)
	if err != nil {
		return ""
	}
	return strings.TrimSpace(tokenValue.Value)
}

// SessionName 会话 cookie 名（app.conf sessionname，缺省 FcxWebSession）。
// 与 beego session 中间件共用同一 cookie 名。
func SessionName() string {
	if text := strings.TrimSpace(config.AppString("sessionname", "")); text != "" {
		return text
	}
	return "FcxWebSession"
}

// XSRFCheck beego BeforeRouter 过滤器：XSRF 双提交校验。
// 规则（与 beego 内建 XSRF 语义一致）：
//   - 安全方法（GET/HEAD/OPTIONS）：无 cookie 时惰性下发新令牌，直接放行；
//   - 写方法（POST/PUT/DELETE/PATCH）：cookie 与 header/表单令牌必须一致，
//     缺失或不一致写 403；
//   - 白名单（登录/健康检查/指标）不做 XSRF 校验（与权限过滤器白名单一致）。
func XSRFCheck(ctx *bctx.Context) {
	path := ctx.Input.URI()
	if xsrfExempt(path) {
		return
	}
	cookie := cookieXSRFToken(ctx.Request)
	switch ctx.Input.Method() {
	case http.MethodGet, http.MethodHead, http.MethodOptions:
		if cookie == "" {
			setXSRFCookie(ctx, genXSRFToken())
		}
		return
	default:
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
	if cookieXSRFToken(ctx.Request) == "" {
		setXSRFCookie(ctx, genXSRFToken())
	}
}

// setXSRFCookie 下发 XSRF-TOKEN cookie（前端 axios 自动回传请求头）。
func setXSRFCookie(ctx *bctx.Context, token string) {
	if token == "" {
		return
	}
	http.SetCookie(ctx.ResponseWriter, &http.Cookie{
		Name:     xsrfCookieName,
		Value:    token,
		Path:     "/",
		HttpOnly: false, // 前端 JS 需可读以回填请求头
		SameSite: http.SameSiteLaxMode,
	})
}

// xsrfExempt XSRF 白名单：与 routers.publicAPIs 口径一致。
func xsrfExempt(path string) bool {
	for _, textContent := range []string{"/v1/user/login", "/login", "/User/Login", "/routes", "/health", "/metrics", "/static/"} {
		if strings.HasPrefix(path, textContent) {
			return true
		}
	}
	return false
}
