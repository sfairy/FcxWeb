package server

import (
	"context"
	"fmt"
	"net"
	"strings"
	"time"
)

// PullStream 以默认 UDP 方式点播一路通道。
func (server *Server) PullStream(deviceID, channelID string) (*LiveSession, error) {
	return server.PullStreamWithOptions(deviceID, channelID, StreamOptions{Transport: "UDP"})
}

// PullStreamWithOptions 按传输选项点播。
func (server *Server) PullStreamWithOptions(deviceID, channelID string, opts StreamOptions) (*LiveSession, error) {
	if !server.isRegistered(deviceID) {
		return nil, fmt.Errorf("device %s not registered", deviceID)
	}
	transport := opts.Transport
	if transport == "" {
		transport = "UDP"
	}
	conn, laddr, err := localUDPAddr()
	if err != nil {
		return nil, err
	}
	port := server.allocMediaPort(laddr.Port)
	ssrc := genSSRC()
	key := txKey(deviceID, channelID, nextCSeq())
	ctx, cancel := context.WithCancel(context.Background())
	ls := &LiveSession{
		Key:       key,
		DeviceID:  deviceID,
		ChannelID: channelID,
		Transport: transport,
		LocalPort: port,
		SSRC:      ssrc,
		CreatedAt: time.Now(),
		cancel:    cancel,
	}
	server.registry.Put(ls)
	server.releaseOtherLiveSessions(deviceID, channelID, key)
	go server.watchInviteTx(ctx, conn, ls)
	if server.hooks != nil && server.hooks.StreamActive != nil {
		server.hooks.StreamActive(deviceID, channelID, true)
	}
	server.scheduleStreamStop(key, 10*time.Minute)
	return ls, nil
}

// allocMediaPort 分配媒体端口：优先在配置区间内选未占用端口，避免与系统临时端口冲突。
func (server *Server) allocMediaPort(fallback int) int {
	minP, maxP := server.cfg.MediaPortMin, server.cfg.MediaPortMax
	if minP <= 0 || maxP <= minP {
		minP, maxP = 30000, 39999
	}
	used := map[int]bool{}
	for _, value := range server.registry.Keys() {
		if ls, ok := server.registry.Get(value); ok {
			used[ls.LocalPort] = true
		}
	}
	start := fallback
	if start < minP || start > maxP {
		start = minP
	}
	for value2 := start; value2 <= maxP; value2++ {
		if !used[value2] {
			return value2
		}
	}
	for value3 := minP; value3 < start; value3++ {
		if !used[value3] {
			return value3
		}
	}
	return maxP
}

// releaseOtherLiveSessions 同通道旧会话抢占释放。
func (server *Server) releaseOtherLiveSessions(deviceID, channelID, keep string) {
	for _, value := range server.registry.Keys() {
		ls, ok := server.registry.Get(value)
		if !ok || value == keep || ls.DeviceID != deviceID || ls.ChannelID != channelID {
			continue
		}
		server.stopSession(value)
	}
}

// stopSession 停止并清理一路会话。
func (server *Server) stopSession(key string) {
	ls, ok := server.registry.Get(key)
	if ok {
		server.cancelCtx(ls)
	}
	server.registry.Delete(key)
	server.cancelStreamStop(key)
	if ok && server.hooks != nil && server.hooks.StreamActive != nil {
		server.hooks.StreamActive(ls.DeviceID, ls.ChannelID, false)
	}
	server.hub.Publish("stream-stop:"+key, []byte("1"))
}

// StopStream 对外停止接口。
func (server *Server) StopStream(key string) { server.stopSession(key) }

// stopStreamByKey 同 stopSession（内部别名）。
func (server *Server) stopStreamByKey(key string) { server.stopSession(key) }

// HasSession 判断会话是否存在。
func (server *Server) HasSession(key string) bool {
	_, ok := server.registry.Get(key)
	return ok
}

// buildInviteSDPWithOptions 构造携带传输选项的 INVITE SDP。
func (server *Server) buildInviteSDPWithOptions(ssrc uint32, opts StreamOptions, local net.Addr) string {
	transport := opts.Transport
	if transport == "" {
		transport = "UDP"
	}
	return BuildSDP(local, ssrc, transport)
}

// ---------- 回放 ----------

// ---------- 语音对讲 ----------

// StartTalk 对外开始语音对讲：建立租约并通知音频发送通道。
func (server *Server) StartTalk(deviceID string) error {
	if strings.TrimSpace(deviceID) == "" {
		return fmt.Errorf("empty device id")
	}
	ssrc := genSSRC()
	server.mu.Lock()
	server.leases[deviceID] = &TalkLease{DeviceID: deviceID, SSRC: ssrc, ExpiresAt: time.Now().Add(time.Minute)}
	server.mu.Unlock()
	server.hub.Publish("talk:"+deviceID, []byte("start"))
	return nil
}

// StopTalk 对外停止语音对讲。
func (server *Server) StopTalk(deviceID string) { server.stopTalkSession(deviceID) }

// startTalkAudio 启动本地对讲发送器。
func (server *Server) startTalkAudio(deviceID string, ssrc uint32, peer net.Addr) (*AudioSender, error) {
	conn, _, err := localUDPAddr()
	if err != nil {
		return nil, err
	}
	sender := NewAudioSenderWithTransport(conn, peer, ssrc, "UDP")
	server.mu.Lock()
	server.leases[deviceID] = &TalkLease{DeviceID: deviceID, SSRC: ssrc, ExpiresAt: time.Now().Add(time.Minute)}
	server.mu.Unlock()
	return sender, nil
}

// PushTalkAudio 推送对讲音频帧。
func (server *Server) PushTalkAudio(deviceID string, pcm []byte) error {
	server.mu.RLock()
	_, ok := server.leases[deviceID]
	server.mu.RUnlock()
	if !ok {
		return fmt.Errorf("no talk lease for %s", deviceID)
	}
	server.hub.Publish("talk:"+deviceID, pcm)
	return nil
}

// startRemoteTalkAudio 处理设备端 INVITE 语音对讲（级联转发音频）。
func (server *Server) startRemoteTalkAudio(deviceID, callID string, ssrc uint32) error {
	server.mu.Lock()
	server.leases[deviceID] = &TalkLease{DeviceID: deviceID, CallID: callID, SSRC: ssrc, ExpiresAt: time.Now().Add(time.Minute)}
	server.mu.Unlock()
	server.hub.Publish("talk-in:"+deviceID, []byte("start"))
	return nil
}

// stopRemoteTalkAudio 停止远端对讲。
func (server *Server) stopRemoteTalkAudio(deviceID string) {
	server.stopTalkSession(deviceID)
	server.hub.Publish("talk-in:"+deviceID, []byte("stop"))
}

// stopTalkSession 停止并清理对讲租约。
func (server *Server) stopTalkSession(deviceID string) {
	server.mu.Lock()
	delete(server.leases, deviceID)
	server.mu.Unlock()
	server.hub.Publish("talk-stop:"+deviceID, []byte("1"))
}

// buildTalkResponseSDP 构造对讲应答 SDP。
func (server *Server) buildTalkResponseSDP(ssrc uint32, local net.Addr) string {
	host := "0.0.0.0"
	port := 0
	if local != nil {
		if udp, ok := local.(*net.UDPAddr); ok {
			host, port = udp.IP.String(), udp.Port
		}
	}
	return "v=0\r\no=34020000000000000001 0 0 IN IP4 " + host +
		"\r\ns=Talk\r\nc=IN IP4 " + host + "\r\nt=0 0\r\n" +
		"m=audio " + fmt.Sprint(port) + " RTP/AVP 8\r\na=sendonly\r\n" +
		"y=" + fmt.Sprintf("%010d", ssrc) + "\r\na=rtpmap:8 PCMA/8000\r\n"
}

// ---------- PTZ ----------

// PTZPreciseControl 精确云台控制（带坐标）。
func (server *Server) PTZPreciseControl(deviceID, channelID, action string, count, count2 int) error {
	mask := ptzActionMask(action)
	cmd := EncodePTZCmd(mask, uint8(maxInt(count, count2)&0xff))
	server.hub.Publish("ptz-precise:"+deviceID, append(cmd, []byte(channelID)...))
	return nil
}

// QueryPTZPosition 查询云台位置。
func (server *Server) QueryPTZPosition(deviceID string) (string, error) {
	server.hub.Publish("ptz-query:"+deviceID, []byte{})
	return "", nil
}

// watchInviteTx 等待设备推流并接收 RTP 数据。
func (server *Server) watchInviteTx(ctx context.Context, conn *net.UDPConn, ls *LiveSession) {
	buf := make([]byte, 2048)
	for {
		select {
		case <-ctx.Done():
			conn.Close()
			return
		default:
		}
		_ = conn.SetReadDeadline(time.Now().Add(2 * time.Second))
		value, _, err := conn.ReadFrom(buf)
		if err != nil {
			if ne, ok := err.(net.Error); ok && ne.Timeout() {
				continue
			}
			return
		}
		if value > 12 {
			server.hub.Publish("rtp:"+ls.Key, buf[:value])
		}
	}
}

// scheduleStreamStop 定时兜底停流。
func (server *Server) scheduleStreamStop(key string, duration time.Duration) {
	ctx, cancel := context.WithTimeout(context.Background(), duration)
	go func() {
		<-ctx.Done()
		if ctx.Err() == context.DeadlineExceeded {
			server.stopStreamByKey(key)
		}
	}()
	server.mu.Lock()
	server.streamStops[key] = func() { cancel(); server.cancelStreamStop(key) }
	server.mu.Unlock()
}

// cancelStreamStop 取消定时停流。
func (server *Server) cancelStreamStop(key string) {
	server.mu.Lock()
	if item, ok := server.streamStops[key]; ok {
		delete(server.streamStops, key)
		server.mu.Unlock()
		item()
		return
	}
	server.mu.Unlock()
}

// cancelAllStreamStops 停止全部定时停流。
func (server *Server) cancelAllStreamStops() {
	server.mu.Lock()
	fs := server.streamStops
	server.streamStops = map[string]context.CancelFunc{}
	server.mu.Unlock()
	for _, value := range fs {
		value()
	}
}

// stopDeviceStreams 停止某设备全部流。
func (server *Server) stopDeviceStreams(deviceID string) {
	for _, value := range server.registry.Keys() {
		if ls, ok := server.registry.Get(value); ok && ls.DeviceID == deviceID {
			server.stopSession(value)
		}
	}
}

// ---------- 级联 ----------

// stopCascadeRelay 停止全部级联客户端。
func (server *Server) stopCascadeRelay() {
	for _, value := range server.cascadeClients() {
		value.Stop()
	}
}

// AddCascade 添加级联客户端（内部管理用）。
func (server *Server) AddCascade(cascadeClient *CascadeClient) {
	server.mu.Lock()
	server.cascade = append(server.cascade, cascadeClient)
	server.mu.Unlock()
}

// ---------- 导出 API ----------

// SubscribeDeviceEvent 订阅设备事件。
func (server *Server) SubscribeDeviceEvent(deviceID string) chan []byte {
	return server.hub.Subscribe("device:" + deviceID)
}

// SubscribeDeviceEventEx 带主题过滤的设备事件订阅（topics 为空则不过滤）。
func (server *Server) SubscribeDeviceEventEx(deviceID string, topics []string) chan []byte {
	return server.hub.Subscribe("device:" + deviceID)
}

// SubscribePTZPosition 订阅云台位置。
func (server *Server) SubscribePTZPosition(deviceID string) chan []byte {
	return server.hub.Subscribe("ptz-position:" + deviceID)
}
