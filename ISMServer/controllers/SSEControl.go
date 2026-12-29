// Package controllers —— ISMServer 逆向还原（SSEControl.go）。
// SSE 推送与 LVGL 运行时资产/画布构建辅助。
package controllers

import (
	"encoding/json"
	"net/http"
	"net/url"
	"path/filepath"
	"regexp"
	"strings"
)

// addAssetPath 向资产路径清单追加路径（去重、统一斜杠）
func addAssetPath(paths *[]string, p string) {
	p = strings.TrimSpace(filepath.ToSlash(p))
	if p == "" {
		return
	}
	for _, exist := range *paths {
		if exist == p {
			return
		}
	}
	*paths = append(*paths, p)
}

// buildCanvasSection 构建 LVGL 运行时画布段：{width,height,bg_color,objects:[...]}
func buildCanvasSection(canvas map[string]interface{}) map[string]interface{} {
	section := map[string]interface{}{
		"width":  canvas["width"],
		"height": canvas["height"],
	}
	if bg, ok := canvas["bg_color"]; ok {
		section["bg_color"] = bg
	}
	objects, _ := canvas["objects"].([]interface{})
	section["objects"] = objects
	return section
}

// buildShapesSection 构建 LVGL 运行时形状段：按 type 分组统计图形对象
func buildShapesSection(objects []interface{}) map[string]int {
	section := make(map[string]int)
	for _, o := range objects {
		m, ok := o.(map[string]interface{})
		if !ok {
			continue
		}
		t, _ := m["type"].(string)
		if t == "" {
			t = "unknown"
		}
		section[t]++
	}
	return section
}

// collectAssetPathsFromText 从任意文本中收集资产路径（assets/、static/、/static/ 前缀）
func collectAssetPathsFromText(text string) []string {
	re := regexp.MustCompile(`(?:/)?(?:assets|static)/[A-Za-z0-9_./\u4e00-\u9fa5-]+`)
	hits := re.FindAllString(text, -1)
	paths := make([]string, 0, len(hits))
	for _, h := range hits {
		addAssetPath(&paths, h)
	}
	return paths
}

// collectLVGLRuntimeAssetsFromJSONText 从 LVGL 运行时 JSON 文本中收集图片/字体资产引用
func collectLVGLRuntimeAssetsFromJSONText(text string) []string {
	var doc interface{}
	if err := json.Unmarshal([]byte(text), &doc); err != nil {
		return collectAssetPathsFromText(text)
	}
	b, _ := json.Marshal(doc)
	return collectAssetPathsFromText(string(b))
}

// redirectToCasServer 重定向到 CAS 单点登录服务器（service 为回调地址）
func redirectToCasServer(w http.ResponseWriter, r *http.Request, casServer, service string) {
	u, err := url.Parse(strings.TrimSuffix(casServer, "/") + "/login")
	if err != nil {
		http.Error(w, "CAS 服务地址非法", http.StatusBadRequest)
		return
	}
	q := u.Query()
	q.Set("service", service)
	u.RawQuery = q.Encode()
	http.Redirect(w, r, u.String(), http.StatusFound)
}
