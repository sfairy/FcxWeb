// Package invite —— ISMServer 逆向还原（sdp.go）。
//
// 依据 analysis/symbols.json 与 GB/T 28181-2016 / RFC 3261 / RFC 4566：
//
//	信令: SIP INVITE / ACK / BYE / INFO / MESSAGE，Via/From/To/Call-ID/CSeq/Contact
//	SDP:  m=video 0 RTP/AVP 96/98、y=<10 位国标码>、a=recvonly/sendonly/playback、
//	      u=<行号>:<文件名>、t=<起> <止>、f= 与 s= 行
//	点播: 回放 SDP 含 t= 时间段与 u= 下载速度；下载为 t 起止 + 速度控制（INFO）
package invite

import (
	"errors"
	"strconv"
	"strings"
	"sync"
	"time"
)

// SIP 方法与响应码。
const (
	sipInvite      = "INVITE"
	sipAck         = "ACK"
	sipBye         = "BYE"
	sipInfo        = "INFO"
	sipCancel      = "CANCEL"
	sipOK200       = 200
	sipRing180     = 180
	sipBusy486     = 486
	sipNotFound404 = 404
	sipInternal500 = 500
)

// sipMessage 为一条已解析的 SIP 报文。
type sipMessage struct {
	Method     string
	StatusCode int
	Headers    map[string]string
	Body       string
}

// sipTime 为 SDP 时间描述。
type sipTime struct {
	Start time.Time
	Stop  time.Time
}

// sdpTrack 为一个媒体描述行。
type sdpTrack struct {
	Media     string
	Port      int
	RTPMap    byte
	Direction string
	Owner     string
}

// ErrSDPBrief 表示 SDP 不完整。
var ErrSDPBrief = errors.New("invite: incomplete sdp")

// parseSIPMessage 解析 SIP 报文（状态行或请求行 + 头域 + 空行 + 消息体）。
func parseSIPMessage(raw string) (*sipMessage, error) {
	if raw == "" {
		return nil, ErrSDPBrief
	}
	// 头部与消息体分离
	head := raw
	body := ""
	if idx := strings.Index(raw, "\r\n\r\n"); idx >= 0 {
		head = raw[:idx]
		body = raw[idx+4:]
	} else if idx := strings.Index(raw, "\n\n"); idx >= 0 {
		head = raw[:idx]
		body = raw[idx+2:]
	}
	lines := splitSIPLines(head)
	if len(lines) == 0 {
		return nil, ErrSDPBrief
	}
	m := &sipMessage{Headers: map[string]string{}}
	first := lines[0]
	if strings.HasPrefix(first, "SIP/") {
		f := strings.Fields(first)
		if len(f) < 2 {
			return nil, ErrSDPBrief
		}
		code, err := strconv.Atoi(f[1])
		if err != nil {
			return nil, ErrSDPBrief
		}
		m.StatusCode = code
	} else {
		f := strings.Fields(first)
		if len(f) < 2 {
			return nil, ErrSDPBrief
		}
		m.Method = strings.ToUpper(f[0])
	}
	for _, l := range lines[1:] {
		i := strings.IndexByte(l, ':')
		if i <= 0 {
			continue
		}
		m.Headers[strings.ToLower(strings.TrimSpace(l[:i]))] = strings.TrimSpace(l[i+1:])
	}
	m.Body = body
	return m, nil
}

// splitSIPLines 按 CRLF 或 LF 切分。
func splitSIPLines(s string) []string {
	s = strings.ReplaceAll(s, "\r\n", "\n")
	var out []string
	for _, l := range strings.Split(s, "\n") {
		l = strings.TrimSpace(l)
		if l != "" {
			out = append(out, l)
		}
	}
	return out
}

// tag 取 From/To 头中的 tag 参数。
func sipTag(h string) string {
	for _, part := range strings.Split(h, ";") {
		part = strings.TrimSpace(part)
		if strings.HasPrefix(part, "tag=") {
			return part[4:]
		}
	}
	return ""
}

// sipCallID 取 Call-ID。
func sipCallID(m *sipMessage) string { return m.Headers["call-id"] }

// sipCSeq 取 CSeq 数字部分。
func sipCSeq(m *sipMessage) int {
	v := m.Headers["cseq"]
	if i := strings.IndexByte(v, ' '); i > 0 {
		v = v[:i]
	}
	n, _ := strconv.Atoi(strings.TrimSpace(v))
	return n
}

// parseSDPTracks 解析 SDP 媒体行。
func parseSDPTracks(sdp string) []sdpTrack {
	var out []sdpTrack
	for _, l := range strings.Split(sdp, "\n") {
		l = strings.TrimRight(strings.TrimSpace(l), "\r")
		if !strings.HasPrefix(l, "m=") {
			continue
		}
		f := strings.Fields(l[2:])
		t := sdpTrack{}
		if len(f) >= 2 {
			t.Media = f[0]
			t.Port, _ = strconv.Atoi(f[1])
			if len(f) >= 3 {
				t.RTPMap = byte(mustAtoi(f[2]))
			}
		}
		out = append(out, t)
	}
	return out
}

// mustAtoi 将字符串解析为非负整数，失败返回 0。
func mustAtoi(s string) int {
	n, _ := strconv.Atoi(s)
	if n < 0 {
		return 0
	}
	return n
}

// sdpAttr 查找 a= 行取值。
func sdpAttr(sdp, name string) (string, bool) {
	for _, l := range strings.Split(sdp, "\n") {
		l = strings.TrimSpace(strings.TrimRight(l, "\r"))
		if strings.HasPrefix(l, "a="+name+"=") {
			return strings.TrimSpace(l[len(name)+2:]), true
		}
	}
	return "", false
}

// parseSDPTime 解析 t= 行起止（秒级 unix 时间戳）。
func parseSDPTime(sdp string) sipTime {
	var t sipTime
	for _, l := range strings.Split(sdp, "\n") {
		l = strings.TrimSpace(strings.TrimRight(l, "\r"))
		if !strings.HasPrefix(l, "t=") {
			continue
		}
		f := strings.Fields(l[2:])
		if len(f) < 2 {
			break
		}
		start, err1 := strconv.ParseInt(f[0], 10, 64)
		stop, err2 := strconv.ParseInt(f[1], 10, 64)
		if err1 == nil && start > 0 {
			t.Start = time.Unix(start, 0)
		}
		if err2 == nil && stop > 0 && stop != 0xFFFFFFFFFFFFFF {
			t.Stop = time.Unix(stop, 0)
		}
		break
	}
	return t
}

// parseSDPY 解析 y= 国标信道码（10 位）。
func parseSDPY(sdp string) string {
	v, _ := sdpAttr(sdp, "y")
	if len(v) > 10 {
		v = v[:10]
	}
	return v
}

// parseSDPDirection 解析收发方向。
func parseSDPDirection(sdp string) string {
	for _, d := range []string{"sendonly", "recvonly", "sendrecv", "playback", "inactive"} {
		if strings.Contains(sdp, "a="+d) {
			return d
		}
	}
	return "recvonly"
}

// buildSDP 构造一路视频的 SDP（国标格式）。
func buildSDP(localIP, port, channel string, dir string, start, stop time.Time) string {
	var b strings.Builder
	b.WriteString("v=0\r\n")
	b.WriteString("o=" + channel + " 0 0\r\n")
	b.WriteString("s=Play\r\n")
	b.WriteString("i=" + channel + "\r\n")
	b.WriteString("c=IN IP4 " + localIP + "\r\n")
	if !start.IsZero() {
		b.WriteString("t=" + strconv.FormatInt(start.Unix(), 10) + " " + strconv.FormatInt(stop.Unix(), 10) + "\r\n")
	} else {
		b.WriteString("t=0 0\r\n")
	}
	b.WriteString("m=video " + port + " RTP/AVP 96\r\n")
	b.WriteString("a=recvonly\r\n")
	b.WriteString("y=" + channel + "\r\n")
	b.WriteString("a=" + dir + "\r\n")
	return b.String()
}

// buildSIPRequest 组装一条 SIP 请求/响应报文。
func buildSIPRequest(firstLine string, headers []string, body string) string {
	var b strings.Builder
	b.WriteString(firstLine + "\r\n")
	for _, h := range headers {
		b.WriteString(h + "\r\n")
	}
	b.WriteString("\r\n")
	if body != "" {
		b.WriteString(body)
	}
	return b.String()
}

// sipReasonPhrase 返回响应码对应的原因短语。
func sipReasonPhrase(code int) string {
	switch code {
	case sipOK200:
		return "OK"
	case sipRing180:
		return "Ringing"
	case sipBusy486:
		return "Busy Here"
	case sipNotFound404:
		return "Not Found Here"
	default:
		return "Server Error"
	}
}

// inviteSinks 为报文发送后端（由 useragent/transport 注入）。
type inviteSinks struct {
	mu sync.RWMutex
	w  func(raw string)
}

// globalSinks 为包级发送后端。
var globalSinks inviteSinks

// SetInviteSendFunc 注入报文发送函数。
func SetInviteSendFunc(fn func(raw string)) {
	globalSinks.mu.Lock()
	globalSinks.w = fn
	globalSinks.mu.Unlock()
}

// writeInviteRaw 通过已注入的后端发送报文；未注入时丢弃（离线态）。
func writeInviteRaw(deviceID, raw string) {
	globalSinks.mu.RLock()
	fn := globalSinks.w
	globalSinks.mu.RUnlock()
	if fn == nil {
		return
	}
	fn(raw)
	_ = deviceID
}
