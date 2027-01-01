package service

import (
	"encoding/json"
	"io"
	"net"
	"net/http"
	"os"
	"path/filepath"
	"strings"
	"time"
)

// monibucaListenAddr 从 conf/MonibucaServer.yaml 读取 HTTP 网关监听地址。
func monibucaListenAddr() string {
	content, err := os.ReadFile(filepath.Join("conf", "MonibucaServer.yaml"))
	if err != nil {
		return ":18080"
	}
	for _, line := range strings.Split(string(content), "\n") {
		trimmed := strings.TrimSpace(line)
		if strings.HasPrefix(trimmed, "listenaddr:") {
			value := strings.TrimSpace(strings.TrimPrefix(trimmed, "listenaddr:"))
			value = strings.Trim(value, `"'`)
			if idx := strings.Index(value, "#"); idx >= 0 {
				value = strings.TrimSpace(value[:idx])
			}
			if value != "" {
				return value
			}
		}
	}
	return ":18080"
}

// MonibucaServerBase 根据请求 Host 与配置推导 Monibuca 网关基地址。
func MonibucaServerBase(requestHost string) string {
	listen := monibucaListenAddr()
	if strings.HasPrefix(listen, "http://") || strings.HasPrefix(listen, "https://") {
		return strings.TrimRight(listen, "/")
	}
	if strings.HasPrefix(listen, ":") {
		hostname := requestHost
		if h, _, err := net.SplitHostPort(requestHost); err == nil {
			hostname = h
		}
		hostname = strings.Trim(hostname, "[]")
		if hostname == "" || hostname == "0.0.0.0" || hostname == "::" {
			hostname = "127.0.0.1"
		}
		return "http://" + hostname + listen
	}
	return "http://" + strings.TrimRight(listen, "/")
}

// MonibucaVideoList 查询 Monibuca 网关的 GB28181 设备/通道列表。
// 网关不可用时安全返回空列表字符串，不向上抛错。
func MonibucaVideoList(requestHost string) (server string, dataJSON string) {
	server = MonibucaServerBase(requestHost)
	client := &http.Client{Timeout: 800 * time.Millisecond}
	endpoints := []string{
		"/api/gb28181/devices",
		"/api/gb28181/list",
		"/api/list",
	}
	for _, endpoint := range endpoints {
		resp, err := client.Get(server + endpoint)
		if err != nil {
			continue
		}
		body, readErr := io.ReadAll(io.LimitReader(resp.Body, 4<<20))
		_ = resp.Body.Close()
		if readErr != nil || resp.StatusCode < 200 || resp.StatusCode >= 300 {
			continue
		}
		if devices, ok := extractMonibucaDevices(body); ok {
			payload, err := json.Marshal(devices)
			if err == nil {
				return server, string(payload)
			}
		}
	}
	return server, "[]"
}

func extractMonibucaDevices(body []byte) ([]interface{}, bool) {
	var decoded interface{}
	if err := json.Unmarshal(body, &decoded); err != nil {
		return nil, false
	}
	switch value := decoded.(type) {
	case []interface{}:
		return value, true
	case map[string]interface{}:
		if code, ok := value["code"]; ok {
			if number, ok := code.(float64); ok && number != 0 && number != 1000 {
				return nil, false
			}
		}
		for _, key := range []string{"devices", "list", "items", "channels"} {
			if list, ok := value[key].([]interface{}); ok {
				return list, true
			}
		}
		if data, ok := value["data"]; ok {
			switch inner := data.(type) {
			case []interface{}:
				return inner, true
			case map[string]interface{}:
				for _, key := range []string{"devices", "list", "items", "channels"} {
					if list, ok := inner[key].([]interface{}); ok {
						return list, true
					}
				}
			}
		}
	}
	return nil, false
}
