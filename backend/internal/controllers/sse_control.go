// Package controllers —— ISMServer 逆向还原（SseControl.go）。
// SSE 推送与 LVGL 运行时资产/画布构建辅助。
package controllers

import (
	"encoding/json"
	"fmt"
	"net/http"
	"net/url"
	"path/filepath"
	"regexp"
	"strings"
)

// addAssetPath 向资产路径清单追加路径（去重、统一斜杠）
func addAssetPath(paths *[]string, text string) {
	text = strings.TrimSpace(filepath.ToSlash(text))
	if text == "" {
		return
	}
	for _, exist := range *paths {
		if exist == text {
			return
		}
	}
	*paths = append(*paths, text)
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
	for _, sectionValue := range objects {
		mapping, ok := sectionValue.(map[string]interface{})
		if !ok {
			continue
		}
		text, _ := mapping["type"].(string)
		if text == "" {
			text = "unknown"
		}
		section[text]++
	}
	return section
}

// collectAssetPathsFromText 从任意文本中收集资产路径（assets/、static/、/static/ 前缀）
func collectAssetPathsFromText(text string) []string {
	re := regexp.MustCompile(`(?:/)?(?:assets|static)/[A-Za-z0-9_./\u4e00-\u9fa5-]+`)
	hits := re.FindAllString(text, -1)
	paths := make([]string, 0, len(hits))
	for _, textContent := range hits {
		addAssetPath(&paths, textContent)
	}
	return paths
}

// collectLVGLRuntimeAssetsFromJSONText 从 LVGL 运行时 JSON 文本中收集图片/字体资产引用
func collectLVGLRuntimeAssetsFromJSONText(text string) []string {
	var doc interface{}
	if err := json.Unmarshal([]byte(text), &doc); err != nil {
		return collectAssetPathsFromText(text)
	}
	payload, _ := json.Marshal(doc)
	return collectAssetPathsFromText(string(payload))
}

// redirectToCasServer 重定向到 CAS 单点登录服务器（service 为回调地址）
func redirectToCasServer(writer http.ResponseWriter, request *http.Request, casServer, service string) {
	serverValue, err := url.Parse(strings.TrimSuffix(casServer, "/") + "/login")
	if err != nil {
		http.Error(writer, "CAS 服务地址非法", http.StatusBadRequest)
		return
	}
	currentServerValue := serverValue.Query()
	currentServerValue.Set("service", service)
	serverValue.RawQuery = currentServerValue.Encode()
	http.Redirect(writer, request, serverValue.String(), http.StatusFound)
}

// sendEvent 向 SSE 连接写出一条事件并立即刷新（payload 以 JSON 序列化）。
func (sSEController *SSEController) sendEvent(flusher http.Flusher, event string, payload any) error {
	writeBuffer, err := json.Marshal(payload)
	if err != nil {
		return err
	}
	if flusher == nil {
		return fmt.Errorf("SSE: flusher unavailable")
	}
	writer, ok := flusher.(interface{ Write([]byte) (int, error) })
	if !ok {
		return fmt.Errorf("SSE: flusher does not support writing")
	}
	if _, err := fmt.Fprintf(writer, "event: %s\ndata: %s\n\n", event, writeBuffer); err != nil {
		return err
	}
	flusher.Flush()
	return nil
}
