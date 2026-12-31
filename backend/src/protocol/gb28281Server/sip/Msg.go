// Package sip —— ISMServer 逆向还原（Msg.go）。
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
func (message *Message) header(itemName string) string {
	for _, headerValue := range message.Headers {
		if strings.EqualFold(headerValue[0], itemName) {
			return headerValue[1]
		}
	}
	return ""
}

// CallID 取 Call-ID。
func (message *Message) CallID() string { return message.header("Call-ID") }

// CSeq 取 CSeq 数字。
func (message *Message) CSeq() int {
	seqValue := message.header("CSeq")
	if i := strings.Fields(seqValue); len(i) > 0 {
		number, _ := strconv.Atoi(i[0])
		return number
	}
	return 0
}

// Branch 取 Via branch 参数。
func (message *Message) Branch() string { return ViaBranch(message.header("Via")) }

// ViaTransport 取最顶 Via 的 transport。
func (message *Message) ViaTransport() string { return GetViaParam(message.header("Via"), "transport") }

// ViaHost 取最顶 Via 的 host:port（已应用 rport/received）。
func (message *Message) ViaHost() string {
	via := message.header("Via")
	if i := strings.Index(via, ";"); i >= 0 {
		via = via[:i]
	}
	via = strings.TrimPrefix(strings.TrimPrefix(via, "SIP/2.0/"), "UDP")
	via = strings.TrimPrefix(via, "TCP")
	via = strings.TrimPrefix(via, "TLS")
	return strings.TrimSpace(via)
}

// TextPayload 返回文本 body（去掉 Content-Length 截断）。
func (message *Message) TextPayload() string { return string(message.bodyBytes()) }

func (message *Message) bodyBytes() []byte {
	body := message.Body
	if number, err := strconv.Atoi(message.header("Content-Length")); err == nil && number >= 0 && number < len(body) {
		body = body[:number]
	}
	return body
}

// TextPayload returns the payload as text (alias used by callers).
func PayloadText(body []byte, contentLength string) string {
	if number, err := strconv.Atoi(strings.TrimSpace(contentLength)); err == nil && number >= 0 && number < len(body) {
		body = body[:number]
	}
	return string(body)
}

// Encode 序列化消息为 SIP 字节流（CRLF 行结束，body 原样附加）。
func Encode(message *Message) []byte {
	var builder strings.Builder
	if message.IsRequest {
		builder.WriteString(message.Method + " " + message.URI + " " + message.Version + "\r\n")
	} else {
		builder.WriteString(message.Version + " " + itoa(message.StatusCode) + " " + message.Reason + "\r\n")
	}
	for _, valueItem := range message.Headers {
		builder.WriteString(valueItem[0] + ": " + valueItem[1] + "\r\n")
	}
	body := message.Body
	builder.WriteString("Content-Length: " + itoa(len(body)) + "\r\n")
	builder.WriteString("\r\n")
	out := append([]byte(nil), builder.String()...)
	return append(out, body...)
}

// Parse 解析 SIP 消息字节流。
func Parse(payloadBuffer []byte) (*Message, error) {
	text := string(payloadBuffer)
	sep := strings.Index(text, "\r\n\r\n")
	head := text
	body := []byte(nil)
	if sep >= 0 {
		head = text[:sep]
		body = []byte(text[sep+4:])
	}
	lines := strings.Split(head, "\r\n")
	if len(lines) == 0 || lines[0] == "" {
		return nil, fmt.Errorf("sip: empty message")
	}
	message := &Message{Body: body}
	first := lines[0]
	parts := strings.SplitN(first, " ", 3)
	if len(parts) < 2 {
		return nil, fmt.Errorf("sip: bad start line")
	}
	if strings.HasPrefix(parts[0], "SIP/") {
		message.IsRequest = false
		message.Version = parts[0]
		code, err := strconv.Atoi(parts[1])
		if err != nil {
			return nil, fmt.Errorf("sip: bad status code")
		}
		message.StatusCode = code
		if len(parts) > 2 {
			message.Reason = parts[2]
		}
	} else {
		message.IsRequest = true
		message.Method = parts[0]
		message.URI = parts[1]
		if len(parts) > 2 {
			message.Version = parts[2]
		} else {
			message.Version = "SIP/2.0"
		}
	}
	for _, ln := range lines[1:] {
		i := strings.Index(ln, ":")
		if i <= 0 {
			continue
		}
		message.Headers = append(message.Headers, [2]string{strings.TrimSpace(ln[:i]), strings.TrimSpace(ln[i+1:])})
	}
	return message, nil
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
		if paramValue, currentParamValue, operationSucceeded := strings.Cut(seg, "="); operationSucceeded && strings.EqualFold(strings.TrimSpace(paramValue), param) {
			return strings.Trim(currentParamValue, "<>")
		}
	}
	return ""
}

// HasViaParam 判断 Via 是否含指定参数。
func HasViaParam(via, param string) bool {
	for _, seg := range strings.Split(via, ";") {
		if paramValue, _, operationSucceeded := strings.Cut(strings.TrimSpace(seg), "="); operationSucceeded && strings.EqualFold(strings.TrimSpace(paramValue), param) {
			return true
		}
	}
	return false
}

// SetViaParam 设置/替换 Via 头中的参数，返回新 Via。
func SetViaParam(via, param, textValue string) string {
	if GetViaParam(via, param) != "" {
		segs := strings.Split(via, ";")
		out := make([]string, 0, len(segs))
		for _, paramValue := range segs {
			if currentParamValue, _, operationSucceeded := strings.Cut(strings.TrimSpace(paramValue), "="); operationSucceeded && strings.EqualFold(strings.TrimSpace(currentParamValue), param) {
				continue
			}
			out = append(out, paramValue)
		}
		via = strings.Join(out, ";") + ";"
	}
	return via + ";" + param + "=" + textValue
}

// SetViaTransport 设置 Via transport 参数。
func SetViaTransport(via, transport string) string { return SetViaParam(via, "transport", transport) }

// SetXHeader 添加 X- 扩展头（去重覆盖）。
func SetXHeader(message *Message, itemName, textValue string) {
	for i := range message.Headers {
		if strings.EqualFold(message.Headers[i][0], itemName) {
			message.Headers[i][1] = textValue
			return
		}
	}
	message.Headers = append(message.Headers, [2]string{itemName, textValue})
}

// GetXHeader 读取 X- 扩展头。
func GetXHeader(message *Message, itemName string) string { return message.header(itemName) }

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
func peerAddr(remote *net.UDPAddr, message *Message) string {
	host := message.ViaHost()
	if host == "" {
		return remote.String()
	}
	addrValue, currentAddrValue, err := net.SplitHostPort(host)
	if err != nil {
		return remote.String()
	}
	if GetViaParam(message.header("Via"), "rport") == "" {
		return net.JoinHostPort(addrValue, currentAddrValue)
	}
	return remote.String()
}

// NewNonce 生成 16 字节随机 hex（鉴权 nonce/branch 通用）。
func NewNonce() string {
	nonceList := make([]byte, 16)
	_, _ = rand.Read(nonceList)
	return hex.EncodeToString(nonceList)
}

// NewOpaque 生成 digest 认证 opaque 值。
func NewOpaque() string { return NewNonce() }

func itoa(i int) string { return strconv.Itoa(i) }
