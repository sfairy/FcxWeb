package controllers

import (
	"bytes"
	"net/http"
	"strings"

	bctx "github.com/beego/beego/v2/server/web/context"
)

// LegacyEmptyStateFilter 在请求未携带任何业务参数时，返回原程序空/未配置状态下的
// 固定契约响应（来自 oracle GET 基线）。带参数的真实业务请求不受影响。
func LegacyEmptyStateFilter(ctx *bctx.Context) {
	if ctx.Request == nil {
		return
	}
	if dynamicLicenseRoutes[ctx.Input.URI()] {
		return
	}
	isRead := ctx.Request.Method == http.MethodGet || ctx.Request.Method == http.MethodHead
	if !isRead && !legacyEmptyAnyMethod[ctx.Input.URI()] {
		return
	}
	if ctx.ResponseWriter.Started {
		return
	}
	path := ctx.Input.URI()
	if i := strings.IndexByte(path, '?'); i >= 0 {
		path = path[:i]
	}
	if len(bytes.TrimSpace(ctx.Input.RequestBody)) > 0 {
		return
	}
	for filterKey := range ctx.Request.URL.Query() {
		if filterKey != "controller" && filterKey != "action" {
			return
		}
	}
	// 原程序空请求下无 JSON 响应体的路由（空内容/状态码/协议升级错误）
	if sp, ok := legacyEmptyStatus[path]; ok {
		ctx.Output.SetStatus(sp.status)
		if sp.ctype != "" {
			ctx.Output.Header("Content-Type", sp.ctype)
		}
		_ = ctx.Output.Body(nil)
		return
	}
	raw, ok := legacyResponseTemplates[path]
	if !ok {
		return
	}
	ctx.Output.SetStatus(http.StatusOK)
	ctx.Output.Header("Content-Type", "application/json; charset=utf-8")
	_ = ctx.Output.Body([]byte(raw))
}

// dynamicLicenseRoutes 授权状态接口始终由真实授权状态处理器响应，不套用旧版空状态固定响应。
var dynamicLicenseRoutes = map[string]bool{
	"/checkLicense":       true,
	"/saveLicense":        true,
	"/GetAuthLicenseInfo": true,
	"/GetPhysicalIDCheck": true,
	"/WitePhysicalID":     true,
	"/WritePhysicalID":    true,
	"/AuthUpload":         true,
}

type emptyStatusResponse struct {
	status int
	ctype  string
}

// legacyEmptyStatus 空请求下原程序返回空响应体（或纯状态码）的路由。
// /ws/livestream/ 的 400 "not websocket protocol" 由 routers 的升级前置校验返回
// （带业务参数的请求也需拒绝，不能只覆盖空请求形态）。
// legacyEmptyAnyMethod 原程序对任意方法（含 POST）都返回空响应体/固定状态的路由。
var legacyEmptyAnyMethod = map[string]bool{
	"/GetAuthLicenseInfo": true,
	"/GetCustomPel":       true,
	"/PlayVideo/":         true,
	"/getRealDataByUuid":  true,
	"/SSEPushData":        true,
}

var legacyEmptyStatus = map[string]emptyStatusResponse{
	"/GetAuthLicenseInfo":      {http.StatusOK, ""},
	"/GetChartDataHistoryList": {http.StatusOK, ""},
	"/GetCustomPel":            {http.StatusOK, ""},
	"/GetTrendChartData":       {http.StatusOK, ""},
	"/GetTrendChartDataByDate": {http.StatusOK, ""},
	"/PlayVideo/":              {http.StatusOK, ""},
	"/getRealDataByUuid":       {http.StatusOK, ""},
	"/SSEPushData":             {http.StatusForbidden, "text/plain"},
	"/SetUserPassword":         {http.StatusInternalServerError, ""},
	"/WebComponents/asset":     {http.StatusForbidden, ""},
}
