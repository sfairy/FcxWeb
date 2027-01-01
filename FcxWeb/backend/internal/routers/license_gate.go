package routers

import (
	"net/http"
	"strings"

	bctx "github.com/beego/beego/v2/server/web/context"

	"fcxweb/backend/internal/license"
)

// licenseGate 授权门禁：未授权/授权过期时仅放行授权激活、登录、静态资源与 SPA 页面，
// 其余业务 API 返回统一未授权错误。授权成功后无需重启立即解除限制。
func licenseGate(ctx *bctx.Context) {
	path := ctx.Input.URI()
	method := ctx.Input.Method()

	// 静态资源、健康检查、SPA 入口直接放行。
	if path == "/" || path == "/health" || path == "/healthz" ||
		strings.HasPrefix(path, "/static/") || strings.HasPrefix(path, "/assets/") ||
		path == "/favicon.ico" || strings.HasPrefix(path, "/ws/") ||
		strings.HasPrefix(path, "/whepstream/") || strings.HasPrefix(path, "/webrtcstream/") {
		return
	}
	if license.State().Licensed {
		return
	}
	// 方法不匹配或非 API 路由交给路由层/SPA 兜底。
	if routeMethodStatus(path, method) != routeMatched && path != "/login" && path != "/User/Login" {
		return
	}
	// 非 API 的 GET 页面（如 /dashboard、/license）属于 SPA 入口，允许加载页面。
	if strings.EqualFold(method, http.MethodGet) && !IsAPIRoute(path, method) && path != "/healthz" {
		return
	}
	if isLicenseExemptAPI(path) {
		return
	}
	ctx.Output.SetStatus(http.StatusForbidden)
	_ = ctx.Output.JSON(map[string]interface{}{
		"code":        4030,
		"msg":         "系统未授权或授权已过期",
		"isLicense":   false,
		"ProtectedID": license.MachineCode(),
	}, false, false)
}

// isLicenseExemptAPI 未授权时仍需可访问的接口白名单。
func isLicenseExemptAPI(path string) bool {
	for _, item := range []string{
		"/login",
		"/User/Login",
		"/GetPhysicalIDCheck",
		"/WitePhysicalID",
		"/GetAuthLicenseInfo",
		"/AuthUpload",
		"/checkLicense",
		"/saveLicense",
		"/GetSystemParams",
		"/GetSystemParamsList",
		"/GetSystemDeviceInfo",
		"/GetSystemNetworkInfo",
		"/GetCustomPel",
		"/DisplayLoginPage",
		"/health",
		"/healthz",
	} {
		if path == item {
			return true
		}
	}
	return false
}
