package server

import (
	"context"
	"errors"
	"fmt"
	"net"
	"os"
	"os/exec"
	"path/filepath"
	"strconv"
	"strings"
	"sync"
	"time"

	"fcxweb/backend/internal/protocol/gb28181server/media"
	"fcxweb/backend/internal/protocol/gb28181server/record"
)

// Video 判断 SDP 是否包含视频媒体描述。
func (sdpInfo SDPInfo) Video() bool { return sdpInfo.HasVideo }

// LocalPort 返回音频发送器本端端口。
func (audioSender *AudioSender) LocalPort() int {
	if audioSender == nil || audioSender.conn == nil {
		return 0
	}
	switch addr := audioSender.conn.LocalAddr().(type) {
	case *net.UDPAddr:
		return addr.Port
	case *net.TCPAddr:
		return addr.Port
	}
	if host, port, err := net.SplitHostPort(audioSender.conn.LocalAddr().String()); err == nil && host != "" {
		if portValue, err := strconv.Atoi(port); err == nil {
			return portValue
		}
	}
	return 0
}

// ForwardDeviceControl 向级联上级转发设备控制命令。
func (cascadeClient *CascadeClient) ForwardDeviceControl(deviceID, channelID, cmd string) error {
	if cascadeClient == nil || !cascadeClient.running {
		return errors.New("cascade client not running")
	}
	body := fmt.Sprintf(`<?xml version="1.0"?><Control><CmdType>DeviceControl</CmdType><DeviceID>%s</DeviceID><ChannelID>%s</ChannelID><Cmd>%s</Cmd></Control>`,
		escapeXML(deviceID), escapeXML(channelID), escapeXML(cmd))
	return cascadeClient.sendParentMessage("MESSAGE", "sip:"+cascadeClient.parentID+"@"+cascadeClient.parentAddr, body)
}

// ForwardDeviceControl 向级联上级或本机级联客户端转发设备控制。
func (server *Server) ForwardDeviceControl(deviceID, channelID, cmd string) error {
	for _, client := range server.cascadeClients() {
		if client != nil && client.running {
			if err := client.ForwardDeviceControl(deviceID, channelID, cmd); err == nil {
				return nil
			}
		}
	}
	return server.sendManscdp(deviceID, cmd)
}

// ActiveTalkSession 返回设备当前有效的对讲租约。
func (server *Server) ActiveTalkSession(deviceID string) *TalkLease {
	server.mu.RLock()
	defer server.mu.RUnlock()
	lease := server.leases[deviceID]
	if lease == nil || time.Now().After(lease.ExpiresAt) {
		return nil
	}
	cp := *lease
	return &cp
}

// HasActiveTalk 判断设备是否存在有效对讲租约。
func (server *Server) HasActiveTalk(deviceID string) bool {
	return server.ActiveTalkSession(deviceID) != nil
}

// Cascade 返回当前挂载的级联客户端快照。
func (server *Server) Cascade() []*CascadeClient {
	return server.cascadeClients()
}

var (
	serverExtMu      sync.RWMutex
	serverRecords    = map[*Server]*record.Store{}
	serverStreamErrs = map[*Server]map[string]string{}
	serverReceiver   = map[*Server]map[string]media.ReceiverStats{}
	serverChannelDir = map[*Server]map[string]string{}
	serverTraces     = map[*Server]*TraceLogger{}
)

// Records 返回该服务端实例关联的录像存储。
func (server *Server) Records() *record.Store {
	serverExtMu.Lock()
	defer serverExtMu.Unlock()
	if store := serverRecords[server]; store != nil {
		return store
	}
	dir := filepath.Join(os.TempDir(), "fcxwebserver-gb28181-record-"+strconv.Itoa(server.cfg.SIPPort))
	store, err := record.NewStore(dir, 7)
	if err != nil {
		return nil
	}
	serverRecords[server] = store
	return store
}

// Trace 返回该服务端实例的信令跟踪日志器。
func (server *Server) Trace() *TraceLogger {
	server.mu.RLock()
	tracer := server.tracer
	server.mu.RUnlock()
	if tracer != nil {
		return tracer
	}
	serverExtMu.RLock()
	tracer = serverTraces[server]
	serverExtMu.RUnlock()
	if tracer == nil {
		tracer, _ = NewTraceLogger(server.cfg.TraceDir)
		serverExtMu.Lock()
		serverTraces[server] = tracer
		serverExtMu.Unlock()
	}
	return tracer
}

// LastStreamError 返回指定会话最近一次流错误。
func (server *Server) LastStreamError(lookupKey string) string {
	serverExtMu.RLock()
	defer serverExtMu.RUnlock()
	return serverStreamErrs[server][lookupKey]
}

// clearStreamError 清除会话的流错误记录。
func (server *Server) clearStreamError(lookupKey string) {
	serverExtMu.Lock()
	delete(serverStreamErrs[server], lookupKey)
	serverExtMu.Unlock()
}

// recordStreamError 记录会话流错误并广播。
func (server *Server) recordStreamError(lookupKey string, err error) {
	if err == nil {
		return
	}
	serverExtMu.Lock()
	if serverStreamErrs[server] == nil {
		serverStreamErrs[server] = map[string]string{}
	}
	serverStreamErrs[server][lookupKey] = err.Error()
	serverExtMu.Unlock()
	server.hub.Publish("stream-error:"+lookupKey, []byte(err.Error()))
}

// ReceiverStats 返回指定会话接收统计。
func (server *Server) ReceiverStats(lookupKey string) media.ReceiverStats {
	serverExtMu.RLock()
	defer serverExtMu.RUnlock()
	return serverReceiver[server][lookupKey]
}

// ReceiverStatsSummary 返回全部会话的接收统计摘要。
func (server *Server) ReceiverStatsSummary() map[string]string {
	serverExtMu.RLock()
	defer serverExtMu.RUnlock()
	out := make(map[string]string)
	for summaryKey, stats := range serverReceiver[server] {
		out[summaryKey] = formatReceiverStats(stats)
	}
	return out
}

// SetAudioSink 为指定会话设置音频输出。
func (server *Server) SetAudioSink(lookupKey string, sink func([]byte)) {
	if server == nil {
		return
	}
	server.hub.Publish("audio-sink:"+lookupKey, []byte("1"))
	serverExtMu.Lock()
	if server.audioSinks == nil {
		server.audioSinks = map[string]func([]byte){}
	}
	server.audioSinks[lookupKey] = sink
	serverExtMu.Unlock()
}

func formatReceiverStats(stats media.ReceiverStats) string {
	return fmt.Sprintf("packets=%d loss=%d", stats.Packets, stats.Lost)
}

// watchReceiverStats 定期汇总接收统计并发布事件。
func (server *Server) watchReceiverStats(ctx context.Context, lookupKey string) {
	ticker := time.NewTicker(time.Second)
	defer ticker.Stop()
	for {
		select {
		case <-ctx.Done():
			return
		case <-ticker.C:
			stats := server.ReceiverStats(lookupKey)
			server.hub.Publish("receiver-stats:"+lookupKey, []byte(formatReceiverStats(stats)))
		}
	}
}

// AlternateMediaTransport 选择备用媒体传输方式。
func AlternateMediaTransport(current string) string {
	if strings.EqualFold(strings.TrimSpace(current), "TCP") {
		return "UDP"
	}
	return "TCP"
}

// EncodePTZRawCmd 编码带通道的原始 PTZ 指令。
func EncodePTZRawCmd(cmd, speed, channel uint8) []byte {
	return []byte{cmd, speed, channel}
}

// answerDirection 返回 SDP 应答方向（sendrecv/sendonly/recvonly）。
func answerDirection(sdp string) string {
	lower := strings.ToLower(sdp)
	switch {
	case strings.Contains(lower, "a=recvonly"):
		return "sendonly"
	case strings.Contains(lower, "a=sendonly"):
		return "recvonly"
	default:
		return "sendrecv"
	}
}

// contactExpires 解析 Contact 头中的 expires 参数。
func contactExpires(alarmMessage *sipMessage) int {
	contact := alarmMessage.get("Contact")
	expiresIndex := strings.Index(strings.ToLower(contact), ";expires=")
	if expiresIndex < 0 {
		return 0
	}
	expiresValue, err := strconv.Atoi(strings.TrimSpace(contact[expiresIndex+len(";expires="):]))
	if err != nil {
		return 0
	}
	return expiresValue
}

// effectiveRegisterExpires 计算有效注册时长。
func (server *Server) effectiveRegisterExpires(alarmMessage *sipMessage) int {
	expires := contactExpires(alarmMessage)
	if expires <= 0 {
		if expiresValue, err := strconv.Atoi(strings.TrimSpace(alarmMessage.get("Expires"))); err == nil {
			expires = expiresValue
		}
	}
	if expires <= 0 {
		expires = 3600
	}
	return expires
}

// touchKeepalive 更新设备心跳时间并刷新在线状态。
func (server *Server) touchKeepalive(deviceID string) {
	server.mu.Lock()
	if keepaliveItem, ok := server.devices[deviceID]; ok {
		keepaliveItem.LastKeepalive = time.Now()
		keepaliveItem.Online = true
		keepaliveItem.Registered = true
	}
	server.mu.Unlock()
}

// dialogTargetAddr 解析对话目标地址。
func dialogTargetAddr(peer net.Addr) string {
	if peer == nil {
		return ""
	}
	return peer.String()
}

// sipURIString 构造 SIP URI。
func sipURIString(user, host string) string {
	if host == "" {
		return "sip:" + user
	}
	return "sip:" + user + "@" + host
}

// responseRejectDetail 构造 SIP 拒绝响应原因描述。
func responseRejectDetail(code int) string {
	switch code {
	case 400:
		return "Bad Request"
	case 401:
		return "Unauthorized"
	case 403:
		return "Forbidden"
	case 404:
		return "Not Found"
	case 481:
		return "Call/Transaction Does Not Exist"
	case 488:
		return "Not Acceptable Here"
	default:
		return "Error"
	}
}

// summarizeSDP 输出 SDP 摘要（媒体行与方向）。
func summarizeSDP(sdp string) string {
	var parts []string
	for _, line := range strings.Split(sdp, "\n") {
		line = strings.TrimSpace(line)
		if strings.HasPrefix(line, "m=") || strings.HasPrefix(line, "a=send") || strings.HasPrefix(line, "a=recv") || strings.HasPrefix(line, "y=") {
			parts = append(parts, line)
		}
	}
	return strings.Join(parts, ";")
}

// parseTraceFields 解析 key=value; 形式的跟踪字段串。
func parseTraceFields(body string) map[string]string {
	out := map[string]string{}
	for _, fieldsItem := range strings.FieldsFunc(body, func(symbol rune) bool { return symbol == ';' || symbol == '\n' || symbol == '&' }) {
		fieldsKey, fieldsValue, parseSucceeded := strings.Cut(fieldsItem, "=")
		if !parseSucceeded {
			continue
		}
		out[strings.TrimSpace(fieldsKey)] = strings.TrimSpace(fieldsValue)
	}
	return out
}

// stringField 从字段集合中取字符串字段。
func stringField(fields map[string]string, lookupKey string) string {
	if fields == nil {
		return ""
	}
	return fields[lookupKey]
}

// emitTraceRuntimeEvent 将跟踪事件写入运行事件总线。
func emitTraceRuntimeEvent(server *Server, itemName string, fields map[string]string) {
	if server == nil {
		return
	}
	server.hub.Publish("trace:"+itemName, []byte(fmt.Sprint(fields)))
	if tracer := server.Trace(); tracer != nil {
		tracer.Event(itemName, fields)
	}
}

// responseDestination 解析 SIP 响应发送目标地址。
func (server *Server) responseDestination(peer net.Addr) net.Addr {
	if peer != nil {
		return peer
	}
	server.mu.RLock()
	defer server.mu.RUnlock()
	for _, addr := range server.outbox {
		if addr != nil {
			return addr
		}
	}
	return nil
}

// confirmTCPPeerOffline 确认 TCP 对端下线并清理关联设备。
func (server *Server) confirmTCPPeerOffline(peer net.Addr) {
	if peer == nil {
		return
	}
	server.onTCPPeerClosed(peer)
}

// resolveFFmpegPath 定位 ffmpeg 可执行文件路径。
func resolveFFmpegPath() string {
	if path, err := exec.LookPath("ffmpeg"); err == nil {
		return path
	}
	for _, candidate := range []string{"/usr/bin/ffmpeg", "/usr/local/bin/ffmpeg", "/opt/homebrew/bin/ffmpeg"} {
		if pathInfo, err := os.Stat(candidate); err == nil && !pathInfo.IsDir() {
			return candidate
		}
	}
	return "ffmpeg"
}

// buildInviteSDP 构造 INVITE 请求 SDP。
func (server *Server) buildInviteSDP(ssrc uint32, transport string, local net.Addr) string {
	return server.buildInviteSDPWithOptions(ssrc, StreamOptions{Transport: transport}, local)
}

// buildReinviteAnswerSDP 构造重邀请应答 SDP。
func (server *Server) buildReinviteAnswerSDP(ssrc uint32, local net.Addr) string {
	return server.buildInviteSDPWithOptions(ssrc, StreamOptions{Transport: "UDP"}, local)
}

// buildDialogRequest 构造带对话头的 SIP 请求。
func (server *Server) buildDialogRequest(method, uri, callID, fromTag, toTag, cseq, body string) []byte {
	headers := map[string]string{"Call-ID": callID, "CSeq": cseq}
	return buildRequest(method, uri, fromTag, toTag, callID, cseq, server.cfg.SIPID, headers, body)
}

// sendInviteAck 发送 INVITE 200 OK 对应的 ACK。
func (server *Server) sendInviteAck(alarmMessage *sipMessage, peer net.Addr) {
	ack := buildRequest("ACK", alarmMessage.get("Contact"), alarmMessage.get("From"), alarmMessage.get("To"), alarmMessage.get("Call-ID"), alarmMessage.get("CSeq"), server.cfg.SIPID, nil, "")
	if server.conn != nil && peer != nil {
		_, _ = server.conn.WriteTo(ack, peer)
	}
}

// updateDialogTarget 更新会话的对端地址。
func (server *Server) updateDialogTarget(lookupKey string, peer net.Addr) {
	if ls, ok := server.registry.Get(lookupKey); ok && peer != nil {
		ls.PeerAddr = peer.String()
	}
}

// retryAlternateTransport 在传输失败时尝试备选传输方式。
func (server *Server) retryAlternateTransport(deviceID, channelID, current string) (*LiveSession, error) {
	return server.PullStreamWithOptions(deviceID, channelID, StreamOptions{Transport: AlternateMediaTransport(current)})
}

// stopSessionWithReason 按原因停止会话并记录错误。
func (server *Server) stopSessionWithReason(lookupKey, reason string) {
	if reason != "" {
		server.recordStreamError(lookupKey, errors.New(reason))
	}
	server.stopSession(lookupKey)
}

var _ = context.Background
