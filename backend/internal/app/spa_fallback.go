package app

import (
	"net/http"
	"os"
	"strings"
	"sync"

	bctx "github.com/beego/beego/v2/server/web/context"

	"fcxweb/backend/internal/middleware"
	"fcxweb/backend/internal/routers"
)

// spaIndexCache 缓存 SPA 入口 HTML，避免每个前端路由请求重复读盘。
var spaIndexCache struct {
	once sync.Once
	path string
	data []byte
	ok   bool
}

func loadSPAIndex(itemIndex string) ([]byte, bool) {
	if itemIndex == "" {
		return nil, false
	}
	spaIndexCache.once.Do(func() {
		spaIndexCache.path = itemIndex
		data, err := os.ReadFile(itemIndex)
		if err == nil {
			spaIndexCache.data = data
			spaIndexCache.ok = true
		}
	})
	if spaIndexCache.path != itemIndex {
		// 多次测试或重配置时回退为直接读取，避免缓存错误入口。
		data, err := os.ReadFile(itemIndex)
		return data, err == nil
	}
	return spaIndexCache.data, spaIndexCache.ok
}

// spaFallback SPA 单页应用路由兜底：仅对 GET 且非 API/静态/健康/指标路径生效，
// 返回显式配置的前端入口 HTML；未配置时放行给 beego 默认 404（前后端分离）。
func spaFallback(ctx *bctx.Context, itemIndex string) {
	if itemIndex == "" {
		return
	}
	if ctx.Input.Method() != http.MethodGet {
		return
	}
	fallbackValue := ctx.Input.URI()
	for _, prefix := range []string{"/v1/", "/static/", "/assets/", "/health", "/metrics", "/debug/"} {
		if strings.HasPrefix(fallbackValue, prefix) {
			return
		}
	}
	if routers.IsAPIRoute(fallbackValue, http.MethodGet) {
		return
	}
	middleware.EnsureXSRFCookie(ctx)
	fallbackData, ok := loadSPAIndex(itemIndex)
	if !ok {
		return
	}
	ctx.Output.SetStatus(http.StatusOK)
	ctx.Output.Header("Content-Type", "text/html; charset=utf-8")
	ctx.ResponseWriter.Write(fallbackData)
	// 标记已响应，阻止 beego 继续走 404 路由
	ctx.ResponseWriter.Started = true
}
