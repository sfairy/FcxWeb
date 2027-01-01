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
	contentType := mime.TypeByExtension(filepath.Ext(path))
	if contentType == "" {
		contentType = http.DetectContentType(data)
	}
	if filepath.Base(path) == "index.html" {
		contentType = "text/html; charset=utf-8"
	}
	c.Ctx.Output.SetStatus(http.StatusOK)
	c.Ctx.Output.Header("Content-Type", contentType)
	_ = c.Ctx.Output.Body(data)
}
