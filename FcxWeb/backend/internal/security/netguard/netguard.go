// Package netguard 提供出站请求的 SSRF 防护：解析并拒绝回环/私网/link-local/元数据地址。
package netguard

import (
	"context"
	"errors"
	"fmt"
	"net"
	"net/http"
	"net/url"
	"os"
	"strings"
	"time"
)

// ErrBlockedAddress 目标地址命中禁止范围。
var ErrBlockedAddress = errors.New("目标地址被 SSRF 策略拒绝")

// Allowlist 从环境变量解析白名单（逗号分隔，支持主机名、IP 或 CIDR）。
func AllowlistFromEnv(envName string) []string {
	raw := strings.TrimSpace(os.Getenv(envName))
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

// ValidateURL 校验 URL 格式并确认解析得到的全部 IP 均为公网地址（显式 allowlist 放行）。
func ValidateURL(ctx context.Context, raw string, allowlist []string) (*url.URL, error) {
	parsed, err := url.Parse(strings.TrimSpace(raw))
	if err != nil || parsed == nil || parsed.Host == "" {
		return nil, errors.New("非法 URL")
	}
	if parsed.Scheme != "http" && parsed.Scheme != "https" {
		return nil, fmt.Errorf("不支持的协议 %q", parsed.Scheme)
	}
	host := parsed.Hostname()
	if host == "" {
		return nil, errors.New("非法 URL 主机")
	}
	if allowedHost(host, parsed.Port(), allowlist) {
		return parsed, nil
	}
	ips, err := resolveHost(ctx, host)
	if err != nil {
		return nil, err
	}
	for _, ip := range ips {
		if IsBlockedIP(ip) {
			return nil, fmt.Errorf("%w: %s", ErrBlockedAddress, ip.String())
		}
	}
	return parsed, nil
}

func resolveHost(ctx context.Context, host string) ([]net.IP, error) {
	if literal := net.ParseIP(host); literal != nil {
		return []net.IP{literal}, nil
	}
	resolveCtx, cancel := context.WithTimeout(ctx, 3*time.Second)
	defer cancel()
	addrs, err := net.DefaultResolver.LookupIPAddr(resolveCtx, host)
	if err != nil {
		return nil, fmt.Errorf("解析主机失败: %w", err)
	}
	if len(addrs) == 0 {
		return nil, errors.New("主机无可用地址")
	}
	ips := make([]net.IP, 0, len(addrs))
	for _, addr := range addrs {
		ips = append(ips, addr.IP)
	}
	return ips, nil
}

func allowedHost(host, port string, allowlist []string) bool {
	host = strings.ToLower(strings.TrimSpace(host))
	hostPort := host
	if port != "" {
		hostPort = host + ":" + port
	}
	for _, entry := range allowlist {
		entry = strings.ToLower(strings.TrimSpace(entry))
		if entry == "" {
			continue
		}
		if strings.Contains(entry, "/") {
			if _, network, err := net.ParseCIDR(entry); err == nil {
				if ip := net.ParseIP(host); ip != nil && network.Contains(ip) {
					return true
				}
			}
			continue
		}
		if entry == host || entry == hostPort {
			return true
		}
		if entryIP := net.ParseIP(entry); entryIP != nil {
			if ip := net.ParseIP(host); ip != nil && ip.Equal(entryIP) {
				return true
			}
		}
	}
	return false
}

// IsBlockedIP 判断 IP 是否属于禁止出站范围（回环/私网/link-local/多播/未指定/IPv6 ULA）。
func IsBlockedIP(ip net.IP) bool {
	if ip == nil {
		return true
	}
	if v4 := ip.To4(); v4 != nil {
		ip = v4
	}
	if ip.IsLoopback() || ip.IsPrivate() || ip.IsLinkLocalUnicast() || ip.IsLinkLocalMulticast() ||
		ip.IsInterfaceLocalMulticast() || ip.IsMulticast() || ip.IsUnspecified() {
		return true
	}
	// 保留/特殊网段：0.0.0.0/8、100.64.0.0/10、192.0.0.0/24、192.0.2.0/24、198.18.0.0/15、
	// 198.51.100.0/24、203.0.113.0/24、240.0.0.0/4、169.254.0.0/16（元数据常见）。
	blockedCIDRs := []string{
		"0.0.0.0/8", "100.64.0.0/10", "169.254.0.0/16", "192.0.0.0/24", "192.0.2.0/24",
		"198.18.0.0/15", "198.51.100.0/24", "203.0.113.0/24", "240.0.0.0/4",
		"::/128", "::1/128", "fc00::/7", "fe80::/10", "ff00::/8", "2001:db8::/32",
	}
	for _, cidr := range blockedCIDRs {
		_, network, err := net.ParseCIDR(cidr)
		if err == nil && network.Contains(ip) {
			return true
		}
	}
	return false
}

// NewSafeClient 构造带 SSRF 防护与重定向限制的 HTTP 客户端。
func NewSafeClient(timeout time.Duration, allowlist []string) *http.Client {
	dialer := &net.Dialer{Timeout: 5 * time.Second}
	transport := &http.Transport{
		Proxy: nil,
		DialContext: func(ctx context.Context, network, address string) (net.Conn, error) {
			host, port, err := net.SplitHostPort(address)
			if err != nil {
				return nil, err
			}
			if allowedHost(host, port, allowlist) {
				return dialer.DialContext(ctx, network, address)
			}
			ips, err := resolveHost(ctx, host)
			if err != nil {
				return nil, err
			}
			var lastErr error
			for _, ip := range ips {
				if IsBlockedIP(ip) {
					lastErr = fmt.Errorf("%w: %s", ErrBlockedAddress, ip.String())
					continue
				}
				conn, dialErr := dialer.DialContext(ctx, network, net.JoinHostPort(ip.String(), port))
				if dialErr == nil {
					return conn, nil
				}
				lastErr = dialErr
			}
			if lastErr == nil {
				lastErr = ErrBlockedAddress
			}
			return nil, lastErr
		},
	}
	return &http.Client{
		Timeout:   timeout,
		Transport: transport,
		CheckRedirect: func(req *http.Request, via []*http.Request) error {
			// 禁止自动跟随重定向（跨域/内网探测均拒绝）。
			return http.ErrUseLastResponse
		},
	}
}
