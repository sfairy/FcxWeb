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
	sipMessage2 := &sipMessage{Headers: map[string]string{}}
	first := lines[0]
	if strings.HasPrefix(first, "SIP/") {
		parts := strings.Fields(first)
		if len(parts) < 2 {
			return nil, ErrSDPBrief
		}
		code, err := strconv.Atoi(parts[1])
		if err != nil {
			return nil, ErrSDPBrief
		}
		sipMessage2.StatusCode = code
	} else {
		parts2 := strings.Fields(first)
		if len(parts2) < 2 {
			return nil, ErrSDPBrief
		}
		sipMessage2.Method = strings.ToUpper(parts2[0])
	}
	for _, value := range lines[1:] {
		i := strings.IndexByte(value, ':')
		if i <= 0 {
			continue
		}
		sipMessage2.Headers[strings.ToLower(strings.TrimSpace(value[:i]))] = strings.TrimSpace(value[i+1:])
	}
	sipMessage2.Body = body
	return sipMessage2, nil
}

// splitSIPLines 按 CRLF 或 LF 切分。
func splitSIPLines(text string) []string {
	text = strings.ReplaceAll(text, "\r\n", "\n")
	var out []string
	for _, value := range strings.Split(text, "\n") {
		value = strings.TrimSpace(value)
		if value != "" {
			out = append(out, value)
		}
	}
	return out
}

// tag 取 From/To 头中的 tag 参数。
func sipTag(text string) string {
	for _, part := range strings.Split(text, ";") {
		part = strings.TrimSpace(part)
		if strings.HasPrefix(part, "tag=") {
			return part[4:]
		}
	}
	return ""
}

// sipCallID 取 Call-ID。
func sipCallID(sipMessage2 *sipMessage) string { return sipMessage2.Headers["call-id"] }

// sipCSeq 取 CSeq 数字部分。
func sipCSeq(sipMessage2 *sipMessage) int {
	item := sipMessage2.Headers["cseq"]
	if i := strings.IndexByte(item, ' '); i > 0 {
		item = item[:i]
	}
	number, _ := strconv.Atoi(strings.TrimSpace(item))
	return number
}

// parseSDPTracks 解析 SDP 媒体行。
func parseSDPTracks(sdp string) []sdpTrack {
	var out []sdpTrack
	for _, value := range strings.Split(sdp, "\n") {
		value = strings.TrimRight(strings.TrimSpace(value), "\r")
		if !strings.HasPrefix(value, "m=") {
			continue
		}
		parts := strings.Fields(value[2:])
		sdpTrack2 := sdpTrack{}
		if len(parts) >= 2 {
			sdpTrack2.Media = parts[0]
			sdpTrack2.Port, _ = strconv.Atoi(parts[1])
			if len(parts) >= 3 {
				sdpTrack2.RTPMap = byte(mustAtoi(parts[2]))
			}
		}
		out = append(out, sdpTrack2)
	}
	return out
}

// mustAtoi 将字符串解析为非负整数，失败返回 0。
func mustAtoi(text string) int {
	number, _ := strconv.Atoi(text)
	if number < 0 {
		return 0
	}
	return number
}

// sdpAttr 查找 a= 行取值。
func sdpAttr(sdp, name string) (string, bool) {
	for _, value := range strings.Split(sdp, "\n") {
		value = strings.TrimSpace(strings.TrimRight(value, "\r"))
		if strings.HasPrefix(value, "a="+name+"=") {
			return strings.TrimSpace(value[len(name)+2:]), true
		}
	}
	return "", false
}

// parseSDPTime 解析 t= 行起止（秒级 unix 时间戳）。
func parseSDPTime(sdp string) sipTime {
	var sipTime2 sipTime
	for _, value := range strings.Split(sdp, "\n") {
		value = strings.TrimSpace(strings.TrimRight(value, "\r"))
		if !strings.HasPrefix(value, "t=") {
			continue
		}
		parts := strings.Fields(value[2:])
		if len(parts) < 2 {
			break
		}
		start, err1 := strconv.ParseInt(parts[0], 10, 64)
		stop, err2 := strconv.ParseInt(parts[1], 10, 64)
		if err1 == nil && start > 0 {
			sipTime2.Start = time.Unix(start, 0)
		}
		if err2 == nil && stop > 0 && stop != 0xFFFFFFFFFFFFFF {
			sipTime2.Stop = time.Unix(stop, 0)
		}
		break
	}
	return sipTime2
}

// parseSDPY 解析 y= 国标信道码（10 位）。
func parseSDPY(sdp string) string {
	value, _ := sdpAttr(sdp, "y")
	if len(value) > 10 {
		value = value[:10]
	}
	return value
}

// parseSDPDirection 解析收发方向。
func parseSDPDirection(sdp string) string {
	for _, value := range []string{"sendonly", "recvonly", "sendrecv", "playback", "inactive"} {
		if strings.Contains(sdp, "a="+value) {
			return value
		}
	}
	return "recvonly"
}

// buildSDP 构造一路视频的 SDP（国标格式）。
func buildSDP(localIP, port, channel string, dir string, start, stop time.Time) string {
	var builder strings.Builder
	builder.WriteString("v=0\r\n")
	builder.WriteString("o=" + channel + " 0 0\r\n")
	builder.WriteString("s=Play\r\n")
	builder.WriteString("i=" + channel + "\r\n")
	builder.WriteString("c=IN IP4 " + localIP + "\r\n")
	if !start.IsZero() {
		builder.WriteString("t=" + strconv.FormatInt(start.Unix(), 10) + " " + strconv.FormatInt(stop.Unix(), 10) + "\r\n")
	} else {
		builder.WriteString("t=0 0\r\n")
	}
	builder.WriteString("m=video " + port + " RTP/AVP 96\r\n")
	builder.WriteString("a=recvonly\r\n")
	builder.WriteString("y=" + channel + "\r\n")
	builder.WriteString("a=" + dir + "\r\n")
	return builder.String()
}

// buildSIPRequest 组装一条 SIP 请求/响应报文。
func buildSIPRequest(firstLine string, headers []string, body string) string {
	var builder strings.Builder
	builder.WriteString(firstLine + "\r\n")
	for _, value := range headers {
		builder.WriteString(value + "\r\n")
	}
	builder.WriteString("\r\n")
	if body != "" {
		builder.WriteString(body)
	}
	return builder.String()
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
