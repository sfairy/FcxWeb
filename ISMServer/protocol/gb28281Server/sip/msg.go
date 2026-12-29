// Package sip —— ISMServer 逆向还原（msg.go）。
//
// RFC3261 SIP 消息解析与构造：请求行/状态行、Via/From/To/Call-ID/CSeq/
// Contact/Expires/Max-Forwards 等头域、SDP body 处理、branch/参数工具。
package sip

import (
	"crypto/rand"
	"encoding/hex"
	"fmt"
	"net"
	"strconv"
	"strings"
)

// Message SIP 消息（请求或响应）。
type Message struct {
	IsRequest  bool
	Method     string // 请求方法（INVITE/REGISTER...）
	StatusCode int    // 响应状态码
	Reason     string // 响应 reason phrase
	URI        string // Request-URI 或 SIP URI
	Version    string // SIP/2.0
	Headers    [][2]string
	Body       []byte
}

// header 返回第一个同名头域值（大小写不敏感）。
func (m *Message) header(name string) string {
	for _, h := range m.Headers {
		if strings.EqualFold(h[0], name) {
			return h[1]
		}
	}
	return ""
}

// CallID 取 Call-ID。
func (m *Message) CallID() string { return m.header("Call-ID") }

// CSeq 取 CSeq 数字。
func (m *Message) CSeq() int {
	v := m.header("CSeq")
	if i := strings.Fields(v); len(i) > 0 {
		n, _ := strconv.Atoi(i[0])
		return n
	}
	return 0
}

// Branch 取 Via branch 参数。
func (m *Message) Branch() string { return ViaBranch(m.header("Via")) }

// ViaTransport 取最顶 Via 的 transport。
func (m *Message) ViaTransport() string { return GetViaParam(m.header("Via"), "transport") }

// ViaHost 取最顶 Via 的 host:port（已应用 rport/received）。
func (m *Message) ViaHost() string {
	via := m.header("Via")
	if i := strings.Index(via, ";"); i >= 0 {
		via = via[:i]
	}
	via = strings.TrimPrefix(strings.TrimPrefix(via, "SIP/2.0/"), "UDP")
	via = strings.TrimPrefix(via, "TCP")
	via = strings.TrimPrefix(via, "TLS")
	return strings.TrimSpace(via)
}

// TextPayload 返回文本 body（去掉 Content-Length 截断）。
func (m *Message) TextPayload() string { return string(m.bodyBytes()) }

func (m *Message) bodyBytes() []byte {
	body := m.Body
	if n, err := strconv.Atoi(m.header("Content-Length")); err == nil && n >= 0 && n < len(body) {
		body = body[:n]
	}
	return body
}

// TextPayload returns the payload as text (alias used by callers).
func PayloadText(body []byte, contentLength string) string {
	if n, err := strconv.Atoi(strings.TrimSpace(contentLength)); err == nil && n >= 0 && n < len(body) {
		body = body[:n]
	}
	return string(body)
}

// Encode 序列化消息为 SIP 字节流（CRLF 行结束，body 原样附加）。
func Encode(m *Message) []byte {
	var b strings.Builder
	if m.IsRequest {
		b.WriteString(m.Method + " " + m.URI + " " + m.Version + "\r\n")
	} else {
		b.WriteString(m.Version + " " + itoa(m.StatusCode) + " " + m.Reason + "\r\n")
	}
	for _, h := range m.Headers {
		b.WriteString(h[0] + ": " + h[1] + "\r\n")
	}
	body := m.Body
	b.WriteString("Content-Length: " + itoa(len(body)) + "\r\n")
	b.WriteString("\r\n")
	out := append([]byte(nil), b.String()...)
	return append(out, body...)
}

// Parse 解析 SIP 消息字节流。
func Parse(data []byte) (*Message, error) {
	s := string(data)
	sep := strings.Index(s, "\r\n\r\n")
	head := s
	body := []byte(nil)
	if sep >= 0 {
		head = s[:sep]
		body = []byte(s[sep+4:])
	}
	lines := strings.Split(head, "\r\n")
	if len(lines) == 0 || lines[0] == "" {
		return nil, fmt.Errorf("sip: empty message")
	}
	m := &Message{Body: body}
	first := lines[0]
	parts := strings.SplitN(first, " ", 3)
	if len(parts) < 2 {
		return nil, fmt.Errorf("sip: bad start line")
	}
	if strings.HasPrefix(parts[0], "SIP/") {
		m.IsRequest = false
		m.Version = parts[0]
		code, err := strconv.Atoi(parts[1])
		if err != nil {
			return nil, fmt.Errorf("sip: bad status code")
		}
		m.StatusCode = code
		if len(parts) > 2 {
			m.Reason = parts[2]
		}
	} else {
		m.IsRequest = true
		m.Method = parts[0]
		m.URI = parts[1]
		if len(parts) > 2 {
			m.Version = parts[2]
		} else {
			m.Version = "SIP/2.0"
		}
	}
	for _, ln := range lines[1:] {
		i := strings.Index(ln, ":")
		if i <= 0 {
			continue
		}
		m.Headers = append(m.Headers, [2]string{strings.TrimSpace(ln[:i]), strings.TrimSpace(ln[i+1:])})
	}
	return m, nil
}

// BuildRequest 构造请求消息。
func BuildRequest(method, uri string, headers [][2]string, body []byte) *Message {
	return &Message{IsRequest: true, Method: method, URI: uri, Version: "SIP/2.0", Headers: headers, Body: body}
}

// BuildResponse 由请求构造响应（复制 branch/tag/CSeq），可覆盖头域。
func BuildResponse(req *Message, code int, reason string, extra [][2]string, body []byte) *Message {
	headers := make([][2]string, 0, len(req.Headers)+len(extra)+2)
	headers = append(headers, [2]string{"Via", req.header("Via")})
	headers = append(headers, [2]string{"From", req.header("From")})
	headers = append(headers, [2]string{"To", req.header("To")})
	to := req.header("To")
	if !strings.Contains(to, ";tag=") {
		to += ";tag=" + NewNonce()
	}
	headers[len(headers)-1][1] = to
	headers = append(headers, [2]string{"Call-ID", req.header("Call-ID")})
	headers = append(headers, [2]string{"CSeq", fmt.Sprintf("%d %s", req.CSeq(), req.Method)})
	headers = append(headers, extra...)
	return &Message{IsRequest: false, StatusCode: code, Reason: reason, Version: "SIP/2.0", Headers: headers, Body: body}
}

// ViaBranch 从 Via 头提取 branch 参数。
func ViaBranch(via string) string { return GetViaParam(via, "branch") }

// GetViaParam 从 Via 头提取指定参数值。
func GetViaParam(via, param string) string {
	for _, seg := range strings.Split(via, ";") {
		seg = strings.TrimSpace(seg)
		if k, v, ok := strings.Cut(seg, "="); ok && strings.EqualFold(strings.TrimSpace(k), param) {
			return strings.Trim(v, "<>")
		}
	}
	return ""
}

// HasViaParam 判断 Via 是否含指定参数。
func HasViaParam(via, param string) bool {
	for _, seg := range strings.Split(via, ";") {
		if k, _, ok := strings.Cut(strings.TrimSpace(seg), "="); ok && strings.EqualFold(strings.TrimSpace(k), param) {
			return true
		}
	}
	return false
}

// SetViaParam 设置/替换 Via 头中的参数，返回新 Via。
func SetViaParam(via, param, value string) string {
	if GetViaParam(via, param) != "" {
		segs := strings.Split(via, ";")
		out := make([]string, 0, len(segs))
		for _, s := range segs {
			if k, _, ok := strings.Cut(strings.TrimSpace(s), "="); ok && strings.EqualFold(strings.TrimSpace(k), param) {
				continue
			}
			out = append(out, s)
		}
		via = strings.Join(out, ";") + ";"
	}
	return via + ";" + param + "=" + value
}

// SetViaTransport 设置 Via transport 参数。
func SetViaTransport(via, transport string) string { return SetViaParam(via, "transport", transport) }

// SetXHeader 添加 X- 扩展头（去重覆盖）。
func SetXHeader(m *Message, name, value string) {
	for i := range m.Headers {
		if strings.EqualFold(m.Headers[i][0], name) {
			m.Headers[i][1] = value
			return
		}
	}
	m.Headers = append(m.Headers, [2]string{name, value})
}

// GetXHeader 读取 X- 扩展头。
func GetXHeader(m *Message, name string) string { return m.header(name) }

// AddrTag 从地址（sip:/mailto:）提取 host 部分作为标签。
func AddrTag(uri string) string {
	if i := strings.Index(uri, "@"); i >= 0 {
		uri = uri[i+1:]
	}
	if i := strings.Index(uri, ">"); i >= 0 {
		uri = uri[:i]
	}
	if i := strings.Index(uri, ":"); i >= 0 {
		return uri[:i]
	}
	return uri
}

// peerAddr 归一化对端地址为 host:port（含 received/rport 应用）。
func peerAddr(remote *net.UDPAddr, m *Message) string {
	host := m.ViaHost()
	if host == "" {
		return remote.String()
	}
	h, p, err := net.SplitHostPort(host)
	if err != nil {
		return remote.String()
	}
	if GetViaParam(m.header("Via"), "rport") == "" {
		return net.JoinHostPort(h, p)
	}
	return remote.String()
}

// NewNonce 生成 16 字节随机 hex（鉴权 nonce/branch 通用）。
func NewNonce() string {
	b := make([]byte, 16)
	_, _ = rand.Read(b)
	return hex.EncodeToString(b)
}

// NewOpaque 生成 digest 认证 opaque 值。
func NewOpaque() string { return NewNonce() }

func itoa(i int) string { return strconv.Itoa(i) }
