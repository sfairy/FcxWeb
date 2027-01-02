// Package routers —— 原始路由表的方法匹配辅助。
// 原程序 includedMethods=get;post：路径命中但方法不匹配时由路由层返回 404（先于会话/XSRF），
// 未匹配路径则继续交给静态/SPA 或路由层默认 404。
package routers

import (
	"net/http"
	"strings"

	bctx "github.com/beego/beego/v2/server/web/context"

	"fcxweb/backend/internal/middleware"
)

const (
	routeNoMatch = iota
	routeMatched
	routeMethodMismatch
)

// routePathSegments 将 URL 路径按 '/' 分割（忽略首尾斜杠）。
func routePathSegments(path string) []string {
	path = strings.Trim(path, "/")
	if path == "" {
		return nil
	}
	return strings.Split(path, "/")
}

// routePathMatch 判断请求路径是否匹配路由模板（支持 :param 与 ?:param 可选段）。
func routePathMatch(pattern, path string) bool {
	patternSegments := routePathSegments(pattern)
	requestSegments := routePathSegments(path)
	patternIndex, requestIndex := 0, 0
	for patternIndex < len(patternSegments) && requestIndex < len(requestSegments) {
		segment := patternSegments[patternIndex]
		if strings.HasPrefix(segment, "?:") {
			// 可选尾段：剩余均可缺省
			return true
		}
		if strings.HasPrefix(segment, ":") {
			if requestSegments[requestIndex] == "" {
				return false
			}
			patternIndex++
			requestIndex++
			continue
		}
		if segment != requestSegments[requestIndex] {
			return false
		}
		patternIndex++
		requestIndex++
	}
	for ; patternIndex < len(patternSegments); patternIndex++ {
		if !strings.HasPrefix(patternSegments[patternIndex], "?:") {
			return false
		}
	}
	return requestIndex == len(requestSegments)
}

// routeMappingAllowsMethod 判断 Mapping（如 "*:Action"、"get:A"、"get,post:A"、"get:A;post:B"）
// 是否允许该 HTTP 方法（受 app.conf includedMethods=get;post 限制）。
func routeMappingAllowsMethod(mapping, method string) bool {
	method = strings.ToLower(strings.TrimSpace(method))
	if method == "" {
		return false
	}
	for _, entry := range strings.Split(mapping, ";") {
		entry = strings.TrimSpace(entry)
		if entry == "" {
			continue
		}
		colon := strings.IndexByte(entry, ':')
		if colon < 0 {
			continue
		}
		spec := strings.ToLower(strings.TrimSpace(entry[:colon]))
		for _, methodItem := range strings.Split(spec, ",") {
			methodItem = strings.TrimSpace(methodItem)
			switch methodItem {
			case "*":
				if method == "get" || method == "post" {
					return true
				}
			case method:
				return true
			}
		}
	}
	return false
}

// IsAPIRoute reports whether path+method is served by the backend API table
// (including the extension video route). SPA fallback must not swallow these GETs.
func IsAPIRoute(path, method string) bool {
	// The SPA entry point owns GET "/" (the demo redirects it to /login); the
	// backend MainController.Index compatibility route stays reachable via
	// non-GET methods only.
	if path == "/" || path == "" {
		return false
	}
	// GET /login is the SPA history entry point; POST /login remains the API action.
	if path == "/login" && strings.EqualFold(method, http.MethodGet) {
		return false
	}
	if path == "/GetMonibucaVideoList" {
		return true
	}
	return routeMethodStatus(path, method) == routeMatched
}

// routeMethodStatus 返回路径/方法在原始路由表中的匹配状态。
func routeMethodStatus(path, method string) int {
	if path == "/" || path == "/health" {
		return routeMatched
	}
	if path == "/WritePhysicalID" {
		return routeMatched
	}
	found := false
	for _, route := range originalRoutes {
		if !routePathMatch(route.Path, path) {
			continue
		}
		found = true
		if routeMappingAllowsMethod(route.Mapping, method) {
			return routeMatched
		}
	}
	if found {
		return routeMethodMismatch
	}
	return routeNoMatch
}

// xsrfGuard 权限/XSRF 过滤器链的第二段：方法不匹配的请求跳过 XSRF 校验，
// 交给 beego 路由层按原程序返回 404；权限过滤器已拒绝（302/403）时不再重复处理。
func xsrfGuard(ctx *bctx.Context) {
	if ctx.ResponseWriter.Started {
		return
	}
	path := ctx.Input.URI()
	if routeMethodStatus(path, ctx.Input.Method()) != routeMatched {
		return
	}
	if isPublicAPI(path) || isAnonymousAPI(path) {
		return
	}
	middleware.XSRFCheck(ctx)
}
