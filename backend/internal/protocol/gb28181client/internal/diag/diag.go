// Package diag —— ISMServer 逆向还原（Diag.go）。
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
	flagValue *os.File
}

// Enabled 判断 SIP 诊断是否开启（环境变量 ISM_GB28181_DIAG=1/true）。
func Enabled() bool {
	text := strings.ToLower(strings.TrimSpace(os.Getenv("ISM_GB28181_DIAG")))
	return text == "1" || text == "true" || text == "yes" || text == "on"
}

// Hex 输出报文的十六进制摘要（最多 maxBytes 字节）。
func Hex(payload []byte, maxBytes int) string {
	if maxBytes <= 0 || maxBytes > len(payload) {
		maxBytes = len(payload)
	}
	if maxBytes == 0 {
		return ""
	}
	textValue := hex.EncodeToString(payload[:maxBytes])
	if maxBytes < len(payload) {
		textValue += fmt.Sprintf("...(+%d)", len(payload)-maxBytes)
	}
	return textValue
}

// IsKeepalive 判断 SIP 报文是否为 GB28181 Keepalive 心跳。
func IsKeepalive(messageText string) bool {
	return strings.Contains(messageText, "Keepalive") || strings.Contains(messageText, "MESSAGE") && strings.Contains(messageText, "Keepalive")
}

// SIPBrief 提取 SIP 报文首行与关键头部用于单行日志。
func SIPBrief(messageText string) string {
	messageText = strings.TrimSpace(messageText)
	if messageText == "" {
		return ""
	}
	lines := strings.Split(messageText, "\n")
	first := strings.TrimSpace(lines[0])
	for _, briefValue := range lines[1:] {
		lu := strings.ToLower(strings.TrimSpace(briefValue))
		if strings.HasPrefix(lu, "call-id:") || strings.HasPrefix(lu, "cseq:") {
			first += " | " + strings.TrimSpace(briefValue)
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
func itoa(count int) string { return strconv.Itoa(count) }

// diagLogDir 诊断日志目录（相对运行目录）。
const diagLogDir = "data/logs/gb28281"
