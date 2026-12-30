// Package diag —— ISMServer 逆向还原（diag.go）。
package diag

import (
	"encoding/hex"
	"fmt"
	"net"
	"os"
	"strconv"
	"strings"
	"sync"
)

type diagFileWriter struct {
	// mu 保护 f 的并发写
	mu sync.Mutex
	// path 诊断日志文件路径
	path string
	// f 已打开的日志文件句柄
	f *os.File
}

// Enabled 判断 SIP 诊断是否开启（环境变量 ISM_GB28181_DIAG=1/true）。
func Enabled() bool {
	v := strings.ToLower(strings.TrimSpace(os.Getenv("ISM_GB28181_DIAG")))
	return v == "1" || v == "true" || v == "yes" || v == "on"
}

// Hex 输出报文的十六进制摘要（最多 maxBytes 字节）。
func Hex(p []byte, maxBytes int) string {
	if maxBytes <= 0 || maxBytes > len(p) {
		maxBytes = len(p)
	}
	if maxBytes == 0 {
		return ""
	}
	s := hex.EncodeToString(p[:maxBytes])
	if maxBytes < len(p) {
		s += fmt.Sprintf("...(+%d)", len(p)-maxBytes)
	}
	return s
}

// IsKeepalive 判断 SIP 报文是否为 GB28181 Keepalive 心跳。
func IsKeepalive(msg string) bool {
	return strings.Contains(msg, "Keepalive") || strings.Contains(msg, "MESSAGE") && strings.Contains(msg, "Keepalive")
}

// SIPBrief 提取 SIP 报文首行与关键头部用于单行日志。
func SIPBrief(msg string) string {
	msg = strings.TrimSpace(msg)
	if msg == "" {
		return ""
	}
	lines := strings.Split(msg, "\n")
	first := strings.TrimSpace(lines[0])
	for _, l := range lines[1:] {
		lu := strings.ToLower(strings.TrimSpace(l))
		if strings.HasPrefix(lu, "call-id:") || strings.HasPrefix(lu, "cseq:") {
			first += " | " + strings.TrimSpace(l)
		}
	}
	if len(first) > 256 {
		first = first[:256] + "..."
	}
	return first
}

// addrBrief 格式化网络地址为 host:port 字符串。
func addrBrief(addr net.Addr) string {
	if addr == nil {
		return "<nil>"
	}
	return addr.String()
}

// itoa 整数转十进制字符串。
func itoa(n int) string { return strconv.Itoa(n) }

// diagLogDir 诊断日志目录（相对运行目录）。
const diagLogDir = "data/logs/gb28281"
