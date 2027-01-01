// Package controllers —— AiConfig 按职责拆分的辅助实现。
package controllers

import (
	"encoding/json"
	"fmt"
	"net/http"
	"os"
	"strings"

	"fcxweb/backend/internal/config"
)

// findLVGLRuntimeConfigPath 在常见位置查找 LVGL 运行时配置文件。
func findLVGLRuntimeConfigPath() string {
	for _, pathPath := range []string{"conf/lvgl_runtime.conf", "conf/lvglRuntime.json", "data/lvgl_runtime.conf"} {
		if _, err := os.Stat(pathPath); err == nil {
			return pathPath
		}
	}
	return ""
}

// postLVGLRuntimeDeploy 向 LVGL 运行时服务 POST 部署指令。
func postLVGLRuntimeDeploy(cfg map[string]interface{}, payload map[string]interface{}) error {
	host, _ := cfg["host"].(string)
	port, _ := cfg["port"].(int)
	if host == "" || port == 0 {
		return fmt.Errorf("LVGL 运行时未配置")
	}
	currentPayload, _ := json.Marshal(payload)
	url := fmt.Sprintf("http://%s:%d/deploy", host, port)
	resp, err := http.Post(url, "application/json", strings.NewReader(string(currentPayload)))
	if err != nil {
		return err
	}
	defer resp.Body.Close()
	if resp.StatusCode != http.StatusOK {
		return fmt.Errorf("部署失败: HTTP %d", resp.StatusCode)
	}
	return nil
}

// buildLVGLRuntimeDatabaseSync 构建 LVGL 运行时数据库同步任务描述。
func buildLVGLRuntimeDatabaseSync(cfg map[string]interface{}) map[string]interface{} {
	host, _ := cfg["host"].(string)
	interval := 60
	if count, ok := cfg["syncInterval"].(int); ok && count > 0 {
		interval = count
	}
	return map[string]interface{}{
		"type":     "database-sync",
		"host":     host,
		"interval": interval,
		"tables":   []string{"devices_model", "monitor_list", "custom_data", "alarm_trigger"},
	}
}

// buildLVGLRuntimePackage 构建 LVGL 运行时部署包（打包 packagePath 指向的文件）。
func buildLVGLRuntimePackage(cfg map[string]interface{}) (string, error) {
	pkgPath, _ := cfg["packagePath"].(string)
	if strings.TrimSpace(pkgPath) == "" {
		return "", fmt.Errorf("LVGL 运行时包路径未配置")
	}
	if _, err := os.Stat(pkgPath); err != nil {
		return "", fmt.Errorf("LVGL 运行时包不存在: %s", pkgPath)
	}
	return pkgPath, nil
}

// runtimeResourceURL 构造运行时资源静态 URL。
func runtimeResourceURL(itemName string) string {
	port := config.AppString("httpport", "8081")
	return fmt.Sprintf("http://%s:%s/static/%s", firstLocalIPv4(), port, strings.TrimPrefix(itemName, "/"))
}

// writeLVGLRuntimeConfig 写入 LVGL 运行时配置文件。
func writeLVGLRuntimeConfig(path string, cfg map[string]interface{}) error {
	payload, err := json.MarshalIndent(cfg, "", "  ")
	if err != nil {
		return err
	}
	return os.WriteFile(path, payload, 0o644)
}
