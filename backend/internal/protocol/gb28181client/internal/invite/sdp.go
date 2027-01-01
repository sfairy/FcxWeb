// Package invite —— ISMServer 逆向还原（Sdp.go）。
//
// 依据 legacy/analysis/symbols.json 与 GB/T 28181-2016 / RFC 3261 / RFC 4566：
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
	if sipIndex := strings.Index(raw, "\r\n\r\n"); sipIndex >= 0 {
		head = raw[:sipIndex]
		body = raw[sipIndex+4:]
	} else if currentSipIndex := strings.Index(raw, "\n\n"); currentSipIndex >= 0 {
		head = raw[:currentSipIndex]
		body = raw[currentSipIndex+2:]
	}
	lines := splitSIPLines(head)
	if len(lines) == 0 {
		return nil, ErrSDPBrief
	}
	currentSipMessage := &sipMessage{Headers: map[string]string{}}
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
		currentSipMessage.StatusCode = code
	} else {
		currentParts := strings.Fields(first)
		if len(currentParts) < 2 {
			return nil, ErrSDPBrief
		}
		currentSipMessage.Method = strings.ToUpper(currentParts[0])
	}
	for _, sipValue := range lines[1:] {
		i := strings.IndexByte(sipValue, ':')
		if i <= 0 {
			continue
		}
		currentSipMessage.Headers[strings.ToLower(strings.TrimSpace(sipValue[:i]))] = strings.TrimSpace(sipValue[i+1:])
	}
	currentSipMessage.Body = body
	return currentSipMessage, nil
}

// splitSIPLines 按 CRLF 或 LF 切分。
func splitSIPLines(text string) []string {
	text = strings.ReplaceAll(text, "\r\n", "\n")
	var out []string
	for _, linesValue := range strings.Split(text, "\n") {
		linesValue = strings.TrimSpace(linesValue)
		if linesValue != "" {
			out = append(out, linesValue)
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
func sipCallID(currentSipMessage *sipMessage) string { return currentSipMessage.Headers["call-id"] }

// sipCSeq 取 CSeq 数字部分。
func sipCSeq(currentSipMessage *sipMessage) int {
	seqItem := currentSipMessage.Headers["cseq"]
	if i := strings.IndexByte(seqItem, ' '); i > 0 {
		seqItem = seqItem[:i]
	}
	number, _ := strconv.Atoi(strings.TrimSpace(seqItem))
	return number
}

// parseSDPTracks 解析 SDP 媒体行。
func parseSDPTracks(sdp string) []sdpTrack {
	var out []sdpTrack
	for _, tracksValue := range strings.Split(sdp, "\n") {
		tracksValue = strings.TrimRight(strings.TrimSpace(tracksValue), "\r")
		if !strings.HasPrefix(tracksValue, "m=") {
			continue
		}
		parts := strings.Fields(tracksValue[2:])
		currentSdpTrack := sdpTrack{}
		if len(parts) >= 2 {
			currentSdpTrack.Media = parts[0]
			currentSdpTrack.Port, _ = strconv.Atoi(parts[1])
			if len(parts) >= 3 {
				currentSdpTrack.RTPMap = byte(mustAtoi(parts[2]))
			}
		}
		out = append(out, currentSdpTrack)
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
func sdpAttr(sdp, itemName string) (string, bool) {
	for _, attrValue := range strings.Split(sdp, "\n") {
		attrValue = strings.TrimSpace(strings.TrimRight(attrValue, "\r"))
		if strings.HasPrefix(attrValue, "a="+itemName+"=") {
			return strings.TrimSpace(attrValue[len(itemName)+2:]), true
		}
	}
	return "", false
}

// parseSDPTime 解析 t= 行起止（秒级 unix 时间戳）。
func parseSDPTime(sdp string) sipTime {
	var currentSipTime sipTime
	for _, timeValue := range strings.Split(sdp, "\n") {
		timeValue = strings.TrimSpace(strings.TrimRight(timeValue, "\r"))
		if !strings.HasPrefix(timeValue, "t=") {
			continue
		}
		parts := strings.Fields(timeValue[2:])
		if len(parts) < 2 {
			break
		}
		start, timeError := strconv.ParseInt(parts[0], 10, 64)
		stop, currentTimeError := strconv.ParseInt(parts[1], 10, 64)
		if timeError == nil && start > 0 {
			currentSipTime.Start = time.Unix(start, 0)
		}
		if currentTimeError == nil && stop > 0 && stop != 0xFFFFFFFFFFFFFF {
			currentSipTime.Stop = time.Unix(stop, 0)
		}
		break
	}
	return currentSipTime
}

// parseSDPY 解析 y= 国标信道码（10 位）。
func parseSDPY(sdp string) string {
	sdpyValue, _ := sdpAttr(sdp, "y")
	if len(sdpyValue) > 10 {
		sdpyValue = sdpyValue[:10]
	}
	return sdpyValue
}

// parseSDPDirection 解析收发方向。
func parseSDPDirection(sdp string) string {
	for _, textValue := range []string{"sendonly", "recvonly", "sendrecv", "playback", "inactive"} {
		if strings.Contains(sdp, "a="+textValue) {
			return textValue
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
	for _, requestValue := range headers {
		builder.WriteString(requestValue + "\r\n")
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
	mu         sync.RWMutex
	widthValue func(raw string)
}

// globalSinks 为包级发送后端。
var globalSinks inviteSinks

// SetInviteSendFunc 注入报文发送函数。
func SetInviteSendFunc(callbackFunc func(raw string)) {
	globalSinks.mu.Lock()
	globalSinks.widthValue = callbackFunc
	globalSinks.mu.Unlock()
}

// writeInviteRaw 通过已注入的后端发送报文；未注入时丢弃（离线态）。
func writeInviteRaw(deviceID, raw string) {
	globalSinks.mu.RLock()
	rawHandler := globalSinks.widthValue
	globalSinks.mu.RUnlock()
	if rawHandler == nil {
		return
	}
	rawHandler(raw)
	_ = deviceID
}
