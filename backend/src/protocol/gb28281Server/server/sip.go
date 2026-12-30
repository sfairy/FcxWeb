package server

import (
	"crypto/rand"
	"encoding/binary"
	"fmt"
	"net"
	"strconv"
	"strings"
	"time"
)

// sipMessage SIP 请求/响应报文结构。
type sipMessage struct {
	Method  string // 请求时有效：REGISTER/MESSAGE/...；响应为空
	Code    int    // 响应状态码，请求为 0
	Headers map[string]string
	Extra   []string // Via 等可重复头
	Body    string
	uri     string // 请求行 URI
	branch  string // 顶层 Via branch
	fromTag string
	toTag   string
	cseq    string
}

func newSIPMessage() *sipMessage {
	return &sipMessage{Headers: map[string]string{}}
}

func (sipMessage2 *sipMessage) get(text string) string {
	if item, ok := sipMessage2.Headers[text]; ok {
		return item
	}
	for _, value := range sipMessage2.Extra {
		idx := strings.Index(value, ":")
		if idx > 0 && strings.EqualFold(strings.TrimSpace(value[:idx]), text) {
			return strings.TrimSpace(value[idx+1:])
		}
	}
	return ""
}

// branchOf 提取顶层 Via 的 branch 参数。
func (sipMessage2 *sipMessage) branchOf() string {
	if sipMessage2.branch != "" {
		return sipMessage2.branch
	}
	via := sipMessage2.get("Via")
	idx := strings.Index(via, "branch=")
	if idx < 0 {
		return ""
	}
	rest := via[idx+7:]
	if sp := strings.IndexAny(rest, " ;,"); sp >= 0 {
		rest = rest[:sp]
	}
	sipMessage2.branch = rest
	return rest
}

// tagOf 提取头部中的 tag 参数。
func tagOf(header string) string {
	idx := strings.Index(header, ";tag=")
	if idx < 0 {
		return ""
	}
	rest := header[idx+5:]
	if sp := strings.IndexAny(rest, " ;,"); sp >= 0 {
		rest = rest[:sp]
	}
	return rest
}

func (sipMessage2 *sipMessage) from() string {
	if sipMessage2.fromTag == "" {
		sipMessage2.fromTag = tagOf(sipMessage2.get("From"))
	}
	return fmt.Sprintf("%s;tag=%s", sipMessage2.get("From"), sipMessage2.fromTag)
}

func (sipMessage2 *sipMessage) to() string {
	if sipMessage2.toTag == "" {
		sipMessage2.toTag = tagOf(sipMessage2.get("To"))
	}
	return fmt.Sprintf("%s;tag=%s", sipMessage2.get("To"), sipMessage2.toTag)
}

// parseSIPMessage 解析 SIP 报文（UDP 数据报，CRLF 分隔）。
func parseSIPMessage(data []byte) (*sipMessage, error) {
	lines := strings.Split(string(data), "\r\n")
	if len(lines) == 0 || lines[0] == "" {
		return nil, fmt.Errorf("empty sip message")
	}
	value := newSIPMessage()
	first := lines[0]
	idx := strings.Index(first, " ")
	if idx <= 0 {
		return nil, fmt.Errorf("bad sip start line: %q", first)
	}
	rest := strings.TrimSpace(first[idx+1:])
	if strings.HasPrefix(first, "SIP/2.0") {
		sp := strings.Index(rest, " ")
		if sp < 0 {
			return nil, fmt.Errorf("bad status line: %q", first)
		}
		code, err := strconv.Atoi(rest[:sp])
		if err != nil {
			return nil, fmt.Errorf("bad status code: %q", first)
		}
		value.Code = code
	} else {
		value.Method = first[:idx]
		value.uri = rest
	}
	// headers
	bodyStart := -1
	for i, ln := range lines[1:] {
		if ln == "" {
			bodyStart = i + 1
			break
		}
		hi := strings.Index(ln, ":")
		if hi <= 0 {
			continue
		}
		key := strings.TrimSpace(ln[:hi])
		val := strings.TrimSpace(ln[hi+1:])
		if strings.EqualFold(key, "Via") {
			value.Extra = append(value.Extra, ln)
		} else {
			value.Headers[key] = val
		}
	}
	if bodyStart >= 0 {
		value.Body = strings.Join(lines[bodyStart:], "\r\n")
	}
	value.fromTag = tagOf(value.get("From"))
	value.toTag = tagOf(value.get("To"))
	value.cseq = value.get("CSeq")
	value.branch = value.branchOf()
	return value, nil
}

func (sipMessage2 *sipMessage) String() string {
	var builder strings.Builder
	if sipMessage2.Code > 0 {
		builder.WriteString("SIP/2.0 ")
		builder.WriteString(strconv.Itoa(sipMessage2.Code))
		builder.WriteString(" OK\r\n")
	} else {
		builder.WriteString(sipMessage2.Method)
		builder.WriteString(" ")
		builder.WriteString(sipMessage2.uri)
		builder.WriteString(" SIP/2.0\r\n")
	}
	for _, value := range sipMessage2.Extra {
		builder.WriteString(value)
		builder.WriteString("\r\n")
	}
	keys := make([]string, 0, len(sipMessage2.Headers))
	for key := range sipMessage2.Headers {
		keys = append(keys, key)
	}
	for _, value2 := range keys {
		builder.WriteString(value2)
		builder.WriteString(": ")
		builder.WriteString(sipMessage2.Headers[value2])
		builder.WriteString("\r\n")
	}
	builder.WriteString("\r\n")
	if sipMessage2.Body != "" {
		builder.WriteString(sipMessage2.Body)
	}
	return builder.String()
}

// buildRequest 构造 SIP 请求报文。
func buildRequest(method, uri, from, to, callID, cseq, src string, extra map[string]string, body string) []byte {
	value := newSIPMessage()
	value.Method = method
	value.uri = uri
	value.Extra = append(value.Extra, "Via: SIP/2.0/UDP "+src+";branch="+branchParam())
	value.Headers["From"] = from
	value.Headers["To"] = to
	value.Headers["Call-ID"] = callID
	value.Headers["CSeq"] = cseq + " " + method
	for key, value2 := range extra {
		value.Headers[key] = value2
	}
	value.Body = body
	return []byte(value.String())
}

// branchParam 生成 Via branch（ RFC3261 要求以 z 开头）。
func branchParam() string {
	items := make([]byte, 15)
	if _, err := rand.Read(items); err != nil {
		return "z9e6c7d8a1b2c3d4e5"
	}
	return "z" + fmt.Sprintf("%x", items)
}

// buildAuth 计算鉴权摘要 response = md5(username:realm:password) 按 GB28181 约定为 md5(username:password:nonce)。
func buildAuth(username, password, nonce string) string {
	return md5HexStr(username + ":" + password + ":" + nonce)
}

// ParseSDP 解析 SDP，提取连接地址、媒体端口、SSRC。
func ParseSDP(sdp string) (string, int, uint32, error) {
	var addr string
	var port int
	var ssrc uint64
	for _, ln := range strings.Split(sdp, "\r\n") {
		ln = strings.TrimSpace(ln)
		switch {
		case strings.HasPrefix(ln, "c="):
			parts := strings.Split(ln, " ")
			if len(parts) >= 3 {
				host := parts[len(parts)-1]
				// 可能为 IN IP4 1.2.3.4
				if idx := strings.LastIndex(host, " "); idx >= 0 {
					host = host[idx+1:]
				}
				addr = strings.TrimSpace(host)
			}
		case strings.HasPrefix(ln, "m="):
			parts := strings.Split(ln, " ")
			if len(parts) >= 2 {
				port, _ = strconv.Atoi(strings.Split(parts[1], "/")[0])
			}
		case strings.HasPrefix(ln, "y="):
			ssrc, _ = strconv.ParseUint(strings.TrimSpace(ln[2:]), 10, 32)
		case strings.HasPrefix(ln, "a=ssrc:"):
			sp := strings.Index(ln, " ")
			val := ln[len("a=ssrc:"):]
			if sp > 0 {
				val = val[:sp]
			}
			if ssrc == 0 {
				ssrc, _ = strconv.ParseUint(val, 10, 32)
			}
		}
	}
	if addr == "" {
		return addr, port, uint32(ssrc), fmt.Errorf("sdp missing connection address")
	}
	return addr, port, uint32(ssrc), nil
}

// BuildSDP 构造点播 INVITE 的 SDP（含 GB28181 y 域 SSRC）。
func BuildSDP(local net.Addr, ssrc uint32, transport string) string {
	host := "0.0.0.0"
	port := 0
	if local != nil {
		if udp, ok := local.(*net.UDPAddr); ok {
			host, port = udp.IP.String(), udp.Port
		} else if tcp, ok := local.(*net.TCPAddr); ok {
			host, port = tcp.IP.String(), tcp.Port
		} else {
			value, value2, value3 := net.SplitHostPort(local.String())
			if value3 == nil {
				host = value
				if pn, pe := strconv.Atoi(value2); pe == nil {
					port = pn
				}
			}
		}
	}
	var builder strings.Builder
	builder.WriteString("v=0\r\n")
	builder.WriteString("o=34020000000000000001 0 0 IN IP4 " + host + "\r\n")
	builder.WriteString("s=Play\r\n")
	builder.WriteString("u=" + fmt.Sprintf("%d:0", ssrc) + "\r\n")
	builder.WriteString("c=IN IP4 " + host + "\r\n")
	if transport == "TCP" {
		builder.WriteString("t=0 0\r\n")
		builder.WriteString("m=video " + strconv.Itoa(port) + " TCP RTP/AVP 96\r\n")
		builder.WriteString("a=recvonly\r\n")
		builder.WriteString("a=setup:passive\r\n")
	} else {
		builder.WriteString("t=0 0\r\n")
		builder.WriteString("m=video " + strconv.Itoa(port) + " RTP/AVP 96\r\n")
		builder.WriteString("a=recvonly\r\n")
	}
	builder.WriteString(fmt.Sprintf("y=%010d\r\n", ssrc))
	builder.WriteString("a=rtpmap:96 PS/90000\r\n")
	return builder.String()
}

// talkTransportFromSDP 从对讲 INVITE SDP 判定传输方式与端口。
func talkTransportFromSDP(sdp string) (transport string, port int) {
	for _, ln := range strings.Split(sdp, "\r\n") {
		if strings.HasPrefix(ln, "m=audio ") {
			if strings.Contains(ln, "TCP") {
				transport = "TCP"
			} else {
				transport = "UDP"
			}
			parts := strings.Split(ln, " ")
			if len(parts) >= 2 {
				port, _ = strconv.Atoi(strings.Split(parts[1], "/")[0])
			}
			return
		}
	}
	return "UDP", 0
}

// negotiateMediaTransport 依据设备上行报文（OPTIONS 能力集/SDP）协商传输。
func negotiateMediaTransport(devices []byte, want string) string {
	if want == "TCP" {
		return "TCP"
	}
	if len(devices) > 0 && strings.Contains(strings.ToUpper(string(devices)), "TCP") &&
		!strings.Contains(strings.ToUpper(string(devices)), "UDP") {
		return "TCP"
	}
	return "UDP"
}

// negotiateVersion 协商 SIP 协议版本（GB28181-2016 强制 2.0）。
func negotiateVersion(peer string) string {
	if peer != "" && !strings.Contains(peer, "SIP/2.0") {
		return "SIP/1.0"
	}
	return "SIP/2.0"
}

// outboundHost 返回信令对外地址。
func outboundHost(conn net.PacketConn) string {
	if conn == nil {
		return ""
	}
	host, _, err := net.SplitHostPort(conn.LocalAddr().String())
	if err != nil || host == "" {
		return conn.LocalAddr().String()
	}
	return host
}

// hostFor 从 From/To/Contact 头中提炼设备信令 host。
func hostFor(addr string) string {
	if value, _, err := net.SplitHostPort(addr); err == nil {
		return value
	}
	return addr
}

// rtpTimestampSeed 基于当前时间生成 RTP 时间戳基数（90kHz）。
func rtpTimestampSeed() uint32 {
	var items [4]byte
	binary.BigEndian.PutUint32(items[:], uint32(time.Now().UnixNano()))
	return binary.BigEndian.Uint32(items[:]) ^ 0x52545000
}
