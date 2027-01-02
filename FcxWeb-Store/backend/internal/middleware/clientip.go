package middleware

import (
	"net"
	"net/http"
	"strings"
)

// DirectIP 返回 TCP 直连对端地址（不读取任何转发头）。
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

// ClientIP 解析客户端 IP：默认忽略转发头；仅当直连对端属于可信代理配置时，
// 才从右向左剥离可信代理并返回第一个不可信地址。
func ClientIP(r *http.Request, trustedProxies string) string {
	if r == nil {
		return ""
	}
	trusted := splitTrusted(trustedProxies)
	return ClientIPWithTrustedProxies(r, trusted)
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

func splitTrusted(raw string) []string {
	raw = strings.TrimSpace(raw)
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

func ipMatchesAny(ipText string, trusted []string) bool {
	ip := net.ParseIP(strings.TrimSpace(ipText))
	if ip == nil {
		return false
	}
	for _, entry := range trusted {
		entry = strings.TrimSpace(entry)
		if entry == "" {
			continue
		}
		if entry == "*" {
			return true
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
