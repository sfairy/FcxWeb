package app

import (
	"log"
	"os"
	"path/filepath"
	"strings"

	"fcxweb/backend/internal/config"
)

// resolveAssetsDir 返回 Vue CLI 构建产物 assets 目录（默认与 static 同级）。
func resolveAssetsDir(staticDir string) string {
	dir := strings.TrimSpace(os.Getenv("FCXWEB_ASSETS_DIR"))
	if dir == "" {
		dir = config.AppString("assetsdir", "")
	}
	if dir == "" && staticDir != "" {
		candidate := filepath.Join(filepath.Dir(filepath.Clean(staticDir)), "assets")
		if st, err := os.Stat(candidate); err == nil && st.IsDir() {
			dir = candidate
		}
	}
	if dir == "" {
		return ""
	}
	if st, err := os.Stat(dir); err != nil || !st.IsDir() {
		log.Printf("[static] assets 目录不存在，跳过 /assets 托管: %s", dir)
		return ""
	}
	return dir
}

// resolveStaticDir 解析静态资源目录：优先环境变量/conf/app.conf，其次按部署布局
// 自动探测（dist/frontend/static、frontend/static、static 以及可执行文件同级的
// ../frontend/static、../dist/frontend/static）。找不到任何有效目录时返回空。
func resolveStaticDir() string {
	dir := strings.TrimSpace(os.Getenv("FCXWEB_STATIC_DIR"))
	if dir == "" {
		dir = config.AppString("staticdir", "")
	}
	if dir != "" {
		if st, err := os.Stat(dir); err != nil || !st.IsDir() {
			log.Printf("[static] 静态目录不存在，跳过挂载: %s", dir)
			return ""
		}
		return dir
	}
	candidates := []string{
		filepath.Join("dist", "frontend", "static"),
		filepath.Join("frontend", "public", "static"),
		filepath.Join("frontend", "static"),
		"static",
		filepath.Join("..", "frontend", "static"),
		filepath.Join("..", "dist", "frontend", "static"),
	}
	if exe, err := os.Executable(); err == nil {
		exeDir := filepath.Dir(exe)
		candidates = append(candidates,
			filepath.Join(exeDir, "..", "frontend", "static"),
			filepath.Join(exeDir, "..", "dist", "frontend", "static"),
			filepath.Join(exeDir, "static"),
		)
	}
	for _, candidate := range candidates {
		if st, err := os.Stat(candidate); err == nil && st.IsDir() {
			return candidate
		}
	}
	return ""
}

// resolveFrontendIndex 返回 SPA 入口 HTML：优先环境变量/conf/app.conf，其次由
// 静态目录反推同级 index.html，再探测 views/index.html 与 index.html。
func resolveFrontendIndex(staticDir string) string {
	frontendIndex := strings.TrimSpace(os.Getenv("FCXWEB_FRONTEND_INDEX"))
	if frontendIndex == "" {
		frontendIndex = config.AppString("frontendindex", "")
	}
	candidates := []string{}
	if frontendIndex != "" {
		candidates = append(candidates, frontendIndex)
	}
	if staticDir != "" {
		candidates = append(candidates, filepath.Join(filepath.Dir(filepath.Clean(staticDir)), "index.html"))
	}
	candidates = append(candidates,
		filepath.Join("views", "index.html"),
		"index.html",
		filepath.Join("frontend", "public", "index.html"),
		filepath.Join("dist", "frontend", "index.html"),
		filepath.Join("..", "frontend", "public", "index.html"),
		filepath.Join("..", "dist", "frontend", "index.html"),
	)
	if staticDir != "" {
		// dist/frontend/static -> dist/frontend/index.html
		parent := filepath.Dir(filepath.Clean(staticDir))
		if filepath.Base(parent) == "dist" || filepath.Base(parent) == "frontend" {
			candidates = append(candidates, filepath.Join(parent, "index.html"))
		}
	}
	for _, candidate := range candidates {
		if candidate == "" {
			continue
		}
		if st, err := os.Stat(candidate); err == nil && !st.IsDir() {
			return candidate
		}
	}
	return ""
}
