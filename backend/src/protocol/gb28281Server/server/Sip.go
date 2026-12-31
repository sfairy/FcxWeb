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

func (currentSipMessage *sipMessage) get(text string) string {
	if sipItem, ok := currentSipMessage.Headers[text]; ok {
		return sipItem
	}
	for _, sipValue := range currentSipMessage.Extra {
		sipIndex := strings.Index(sipValue, ":")
		if sipIndex > 0 && strings.EqualFold(strings.TrimSpace(sipValue[:sipIndex]), text) {
			return strings.TrimSpace(sipValue[sipIndex+1:])
		}
	}
	return ""
}

// branchOf 提取顶层 Via 的 branch 参数。
func (currentSipMessage *sipMessage) branchOf() string {
	if currentSipMessage.branch != "" {
		return currentSipMessage.branch
	}
	via := currentSipMessage.get("Via")
	branchIndex := strings.Index(via, "branch=")
	if branchIndex < 0 {
		return ""
	}
	rest := via[branchIndex+7:]
	if sp := strings.IndexAny(rest, " ;,"); sp >= 0 {
		rest = rest[:sp]
	}
	currentSipMessage.branch = rest
	return rest
}

// tagOf 提取头部中的 tag 参数。
func tagOf(header string) string {
	tagIndex := strings.Index(header, ";tag=")
	if tagIndex < 0 {
		return ""
	}
	rest := header[tagIndex+5:]
	if sp := strings.IndexAny(rest, " ;,"); sp >= 0 {
		rest = rest[:sp]
	}
	return rest
}

func (currentSipMessage *sipMessage) from() string {
	if currentSipMessage.fromTag == "" {
		currentSipMessage.fromTag = tagOf(currentSipMessage.get("From"))
	}
	return fmt.Sprintf("%s;tag=%s", currentSipMessage.get("From"), currentSipMessage.fromTag)
}

func (currentSipMessage *sipMessage) to() string {
	if currentSipMessage.toTag == "" {
		currentSipMessage.toTag = tagOf(currentSipMessage.get("To"))
	}
	return fmt.Sprintf("%s;tag=%s", currentSipMessage.get("To"), currentSipMessage.toTag)
}

// parseSIPMessage 解析 SIP 报文（UDP 数据报，CRLF 分隔）。
func parseSIPMessage(payloadBuffer []byte) (*sipMessage, error) {
	lines := strings.Split(string(payloadBuffer), "\r\n")
	if len(lines) == 0 || lines[0] == "" {
		return nil, fmt.Errorf("empty sip message")
	}
	sipValue := newSIPMessage()
	first := lines[0]
	sipIndex := strings.Index(first, " ")
	if sipIndex <= 0 {
		return nil, fmt.Errorf("bad sip start line: %q", first)
	}
	rest := strings.TrimSpace(first[sipIndex+1:])
	if strings.HasPrefix(first, "SIP/2.0") {
		sp := strings.Index(rest, " ")
		if sp < 0 {
			return nil, fmt.Errorf("bad status line: %q", first)
		}
		code, err := strconv.Atoi(rest[:sp])
		if err != nil {
			return nil, fmt.Errorf("bad status code: %q", first)
		}
		sipValue.Code = code
	} else {
		sipValue.Method = first[:sipIndex]
		sipValue.uri = rest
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
		sipKey := strings.TrimSpace(ln[:hi])
		currentSipMessage := strings.TrimSpace(ln[hi+1:])
		if strings.EqualFold(sipKey, "Via") {
			sipValue.Extra = append(sipValue.Extra, ln)
		} else {
			sipValue.Headers[sipKey] = currentSipMessage
		}
	}
	if bodyStart >= 0 {
		sipValue.Body = strings.Join(lines[bodyStart:], "\r\n")
	}
	sipValue.fromTag = tagOf(sipValue.get("From"))
	sipValue.toTag = tagOf(sipValue.get("To"))
	sipValue.cseq = sipValue.get("CSeq")
	sipValue.branch = sipValue.branchOf()
	return sipValue, nil
}

func (currentSipMessage *sipMessage) String() string {
	var builder strings.Builder
	if currentSipMessage.Code > 0 {
		builder.WriteString("SIP/2.0 ")
		builder.WriteString(strconv.Itoa(currentSipMessage.Code))
		builder.WriteString(" OK\r\n")
	} else {
		builder.WriteString(currentSipMessage.Method)
		builder.WriteString(" ")
		builder.WriteString(currentSipMessage.uri)
		builder.WriteString(" SIP/2.0\r\n")
	}
	for _, sipValue := range currentSipMessage.Extra {
		builder.WriteString(sipValue)
		builder.WriteString("\r\n")
	}
	keys := make([]string, 0, len(currentSipMessage.Headers))
	for sipKey := range currentSipMessage.Headers {
		keys = append(keys, sipKey)
	}
	for _, currentSipValue := range keys {
		builder.WriteString(currentSipValue)
		builder.WriteString(": ")
		builder.WriteString(currentSipMessage.Headers[currentSipValue])
		builder.WriteString("\r\n")
	}
	builder.WriteString("\r\n")
	if currentSipMessage.Body != "" {
		builder.WriteString(currentSipMessage.Body)
	}
	return builder.String()
}

// buildRequest 构造 SIP 请求报文。
func buildRequest(method, uri, from, to, callID, cseq, src string, extra map[string]string, body string) []byte {
	requestValue := newSIPMessage()
	requestValue.Method = method
	requestValue.uri = uri
	requestValue.Extra = append(requestValue.Extra, "Via: SIP/2.0/UDP "+src+";branch="+branchParam())
	requestValue.Headers["From"] = from
	requestValue.Headers["To"] = to
	requestValue.Headers["Call-ID"] = callID
	requestValue.Headers["CSeq"] = cseq + " " + method
	for requestKey, currentRequestValue := range extra {
		requestValue.Headers[requestKey] = currentRequestValue
	}
	requestValue.Body = body
	return []byte(requestValue.String())
}

// branchParam 生成 Via branch（ RFC3261 要求以 z 开头）。
func branchParam() string {
	paramList := make([]byte, 15)
	if _, err := rand.Read(paramList); err != nil {
		return "z9e6c7d8a1b2c3d4e5"
	}
	return "z" + fmt.Sprintf("%x", paramList)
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
				if sdpIndex := strings.LastIndex(host, " "); sdpIndex >= 0 {
					host = host[sdpIndex+1:]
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
			sdpValue := ln[len("a=ssrc:"):]
			if sp > 0 {
				sdpValue = sdpValue[:sp]
			}
			if ssrc == 0 {
				ssrc, _ = strconv.ParseUint(sdpValue, 10, 32)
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
			sdpValue, currentSdpValue, previousSdpValue := net.SplitHostPort(local.String())
			if previousSdpValue == nil {
				host = sdpValue
				if pn, pe := strconv.Atoi(currentSdpValue); pe == nil {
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
	if hostValue, _, err := net.SplitHostPort(addr); err == nil {
		return hostValue
	}
	return addr
}

// rtpTimestampSeed 基于当前时间生成 RTP 时间戳基数（90kHz）。
func rtpTimestampSeed() uint32 {
	var seedList [4]byte
	binary.BigEndian.PutUint32(seedList[:], uint32(time.Now().UnixNano()))
	return binary.BigEndian.Uint32(seedList[:]) ^ 0x52545000
}
