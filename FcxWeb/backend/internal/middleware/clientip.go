package middleware

import (
	"net"
	"net/http"
	"os"
	"strings"
)

// DirectIP 返回 TCP 直连对端地址（不读取任何转发头）。
// 本地初始化判定等安全敏感场景必须使用该函数。
func DirectIP(r *http.Request) string {
	if r == nil {
		return ""
	}
	host, _, err := net.SplitHostPort(strings.TrimSpace(r.RemoteAddr))
	if err == nil && host != "" {
		return host
	}
	return strings.TrimSpace(r.RemoteAddr)
}

// TrustedProxies 返回可信代理列表（FCXWEB_TRUSTED_PROXIES，逗号分隔，支持 IP/CIDR）。
func TrustedProxies() []string {
	raw := strings.TrimSpace(os.Getenv("FCXWEB_TRUSTED_PROXIES"))
	if raw == "" {
		raw = strings.TrimSpace(os.Getenv("TRUSTED_PROXIES"))
	}
	if raw == "" {
		return nil
	}
	parts := strings.Split(raw, ",")
	out := make([]string, 0, len(parts))
	for _, part := range parts {
		if trimmed := strings.TrimSpace(part); trimmed != "" {
			out = append(out, trimmed)
		}
	}
	return out
}

// ClientIP 解析客户端 IP：默认忽略 X-Forwarded-For / X-Real-IP，直接取 TCP 源地址；
// 仅当直连对端属于可信代理配置时，才从右向左剥离可信代理并返回第一个不可信地址。
func ClientIP(r *http.Request) string {
	return ClientIPWithTrustedProxies(r, TrustedProxies())
}

// ClientIPWithTrustedProxies 允许调用方显式传入可信代理列表（测试/复用）。
func ClientIPWithTrustedProxies(r *http.Request, trusted []string) string {
	if r == nil {
		return ""
	}
	remote := DirectIP(r)
	if len(trusted) == 0 || !ipMatchesAny(remote, trusted) {
		return remote
	}
	forwarded := strings.Split(r.Header.Get("X-Forwarded-For"), ",")
	// 去掉空项后从右向左扫描：跳过可信代理，遇到第一个不可信地址即返回。
	for i := len(forwarded) - 1; i >= 0; i-- {
		candidate := strings.TrimSpace(forwarded[i])
		if candidate == "" {
			continue
		}
		if host, _, err := net.SplitHostPort(candidate); err == nil && host != "" {
			candidate = host
		}
		if !ipMatchesAny(candidate, trusted) {
			return candidate
		}
	}
	if realIP := strings.TrimSpace(r.Header.Get("X-Real-IP")); realIP != "" {
		if host, _, err := net.SplitHostPort(realIP); err == nil && host != "" {
			realIP = host
		}
		if !ipMatchesAny(realIP, trusted) {
			return realIP
		}
	}
	return remote
}

// ipMatchesAny 判断 IP 是否命中可信代理列表（支持单个 IP 与 CIDR）。
func ipMatchesAny(ipText string, trusted []string) bool {
	ip := net.ParseIP(strings.TrimSpace(ipText))
	if ip == nil {
		return false
	}
	for _, entry := range trusted {
		entry = strings.TrimSpace(entry)
		if entry == "" || entry == "*" {
			return entry == "*"
		}
		if strings.Contains(entry, "/") {
			if _, network, err := net.ParseCIDR(entry); err == nil && network.Contains(ip) {
				return true
			}
			continue
		}
		if parsed := net.ParseIP(entry); parsed != nil && parsed.Equal(ip) {
			return true
		}
	}
	return false
}
