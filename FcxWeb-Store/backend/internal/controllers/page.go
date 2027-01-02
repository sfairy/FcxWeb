package controllers

import (
	"mime"
	"net/http"
	"os"
	"path/filepath"
	"strings"

	"github.com/beego/beego/v2/server/web"
)

// HealthController 提供 /healthz。
type HealthController struct {
	web.Controller
}

// Healthz 返回健康状态。
func (c *HealthController) Healthz() {
	c.Ctx.Output.SetStatus(http.StatusOK)
	c.Ctx.Output.Header("Content-Type", "application/json; charset=utf-8")
	_ = c.Ctx.Output.Body([]byte(`{"status":"ok"}`))
}

// PageController 托管 FcxWeb-Store 前端构建产物并支持 SPA 路由回退。
type PageController struct {
	baseController
}

// Index 返回前端静态文件或 index.html。
func (c *PageController) Index() {
	if Svc == nil || Svc.Config.FrontendDir == "" {
		c.Ctx.Output.SetStatus(http.StatusServiceUnavailable)
		c.Ctx.Output.Header("Content-Type", "text/html; charset=utf-8")
		_ = c.Ctx.Output.Body([]byte("<h1>FcxWeb-Store</h1><p>前端尚未构建，请设置 STORE_FRONTEND_DIR 或先执行前端构建。</p>"))
		return
	}
	frontendDir := Svc.Config.FrontendDir
	urlPath := "/"
	if c.Ctx.Request != nil && c.Ctx.Request.URL != nil {
		urlPath = c.Ctx.Request.URL.Path
	}
	// 首次部署引导：无启用管理员时强制进入 /setup；已初始化时 /setup 跳转管理员后台。
	if isSPANavigation(urlPath) {
		initialized, _ := Svc.HasAdmin()
		if !initialized && (urlPath == "/" || urlPath == "/admin" || strings.HasPrefix(urlPath, "/admin/") || urlPath == "/user" || strings.HasPrefix(urlPath, "/user/") || urlPath == "/profile" || urlPath == "/authcode") {
			c.Ctx.Redirect(http.StatusFound, "/setup")
			return
		}
		if initialized && (urlPath == "/setup" || strings.HasPrefix(urlPath, "/setup/")) {
			c.Ctx.Redirect(http.StatusFound, "/admin")
			return
		}
	}
	cleaned := strings.TrimPrefix(filepath.Clean("/"+urlPath), "/")
	if cleaned != "" && cleaned != "." && !strings.HasPrefix(cleaned, "..") {
		candidate := filepath.Join(frontendDir, cleaned)
		if info, err := os.Stat(candidate); err == nil && !info.IsDir() {
			c.serveFile(candidate)
			return
		}
	}
	indexPath := filepath.Join(frontendDir, "index.html")
	if _, err := os.Stat(indexPath); err != nil {
		c.Ctx.Output.SetStatus(http.StatusNotFound)
		c.Ctx.Output.Header("Content-Type", "text/plain; charset=utf-8")
		_ = c.Ctx.Output.Body([]byte("FcxWeb-Store frontend index.html not found"))
		return
	}
	c.Ctx.Output.Header("Cache-Control", "no-cache")
	c.serveFile(indexPath)
}

func (c *PageController) serveFile(path string) {
	data, err := os.ReadFile(path)
	if err != nil {
		c.Ctx.Output.SetStatus(http.StatusInternalServerError)
		_ = c.Ctx.Output.Body([]byte("读取静态文件失败"))
		return
	}
	contentType := staticContentType(path, data)
	c.Ctx.Output.SetStatus(http.StatusOK)
	c.Ctx.Output.Header("Content-Type", contentType)
	_ = c.Ctx.Output.Body(data)
}

// staticContentType 为前端构建产物返回正确的 MIME；避免系统 mime 表把 .ts
// 识别成 video/mp2t 导致浏览器拒绝加载 ES 模块。
func staticContentType(path string, data []byte) string {
	ext := strings.ToLower(filepath.Ext(path))
	switch ext {
	case ".js", ".mjs", ".ts":
		return "text/javascript; charset=utf-8"
	case ".css":
		return "text/css; charset=utf-8"
	case ".html", ".htm":
		return "text/html; charset=utf-8"
	case ".json", ".map":
		return "application/json; charset=utf-8"
	case ".svg":
		return "image/svg+xml"
	case ".wasm":
		return "application/wasm"
	case ".ico":
		return "image/x-icon"
	}
	if contentType := mime.TypeByExtension(ext); contentType != "" {
		return contentType
	}
	return http.DetectContentType(data)
}

func isSPANavigation(urlPath string) bool {
	if urlPath == "" || urlPath == "/" {
		return true
	}
	if strings.HasPrefix(urlPath, "/assets/") || strings.HasPrefix(urlPath, "/static/") {
		return false
	}
	ext := strings.ToLower(filepath.Ext(urlPath))
	return ext == "" || ext == ".html"
}
