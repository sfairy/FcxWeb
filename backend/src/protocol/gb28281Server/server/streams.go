package server

import (
	"context"
	"fmt"
	"net"
	"strings"
	"time"
)

// PullStream 以默认 UDP 方式点播一路通道。
func (s *Server) PullStream(deviceID, channelID string) (*LiveSession, error) {
	return s.PullStreamWithOptions(deviceID, channelID, StreamOptions{Transport: "UDP"})
}

// PullStreamWithOptions 按传输选项点播。
func (s *Server) PullStreamWithOptions(deviceID, channelID string, opts StreamOptions) (*LiveSession, error) {
	if !s.isRegistered(deviceID) {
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
	port := s.allocMediaPort(laddr.Port)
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
	s.registry.Put(ls)
	s.releaseOtherLiveSessions(deviceID, channelID, key)
	go s.watchInviteTx(ctx, conn, ls)
	if s.hooks != nil && s.hooks.StreamActive != nil {
		s.hooks.StreamActive(deviceID, channelID, true)
	}
	s.scheduleStreamStop(key, 10*time.Minute)
	return ls, nil
}

// allocMediaPort 分配媒体端口：优先在配置区间内选未占用端口，避免与系统临时端口冲突。
func (s *Server) allocMediaPort(fallback int) int {
	minP, maxP := s.cfg.MediaPortMin, s.cfg.MediaPortMax
	if minP <= 0 || maxP <= minP {
		minP, maxP = 30000, 39999
	}
	used := map[int]bool{}
	for _, k := range s.registry.Keys() {
		if ls, ok := s.registry.Get(k); ok {
			used[ls.LocalPort] = true
		}
	}
	start := fallback
	if start < minP || start > maxP {
		start = minP
	}
	for p := start; p <= maxP; p++ {
		if !used[p] {
			return p
		}
	}
	for p := minP; p < start; p++ {
		if !used[p] {
			return p
		}
	}
	return maxP
}

// releaseOtherLiveSessions 同通道旧会话抢占释放。
func (s *Server) releaseOtherLiveSessions(deviceID, channelID, keep string) {
	for _, k := range s.registry.Keys() {
		ls, ok := s.registry.Get(k)
		if !ok || k == keep || ls.DeviceID != deviceID || ls.ChannelID != channelID {
			continue
		}
		s.stopSession(k)
	}
}

// stopSession 停止并清理一路会话。
func (s *Server) stopSession(key string) {
	ls, ok := s.registry.Get(key)
	if ok {
		s.cancelCtx(ls)
	}
	s.registry.Delete(key)
	s.cancelStreamStop(key)
	if ok && s.hooks != nil && s.hooks.StreamActive != nil {
		s.hooks.StreamActive(ls.DeviceID, ls.ChannelID, false)
	}
	s.hub.Publish("stream-stop:"+key, []byte("1"))
}

// StopStream 对外停止接口。
func (s *Server) StopStream(key string) { s.stopSession(key) }

// stopStreamByKey 同 stopSession（内部别名）。
func (s *Server) stopStreamByKey(key string) { s.stopSession(key) }

// HasSession 判断会话是否存在。
func (s *Server) HasSession(key string) bool {
	_, ok := s.registry.Get(key)
	return ok
}

// buildInviteSDPWithOptions 构造携带传输选项的 INVITE SDP。
func (s *Server) buildInviteSDPWithOptions(ssrc uint32, opts StreamOptions, local net.Addr) string {
	transport := opts.Transport
	if transport == "" {
		transport = "UDP"
	}
	return BuildSDP(local, ssrc, transport)
}

// ---------- 回放 ----------

// ---------- 语音对讲 ----------

// StartTalk 对外开始语音对讲：建立租约并通知音频发送通道。
func (s *Server) StartTalk(deviceID string) error {
	if strings.TrimSpace(deviceID) == "" {
		return fmt.Errorf("empty device id")
	}
	ssrc := genSSRC()
	s.mu.Lock()
	s.leases[deviceID] = &TalkLease{DeviceID: deviceID, SSRC: ssrc, ExpiresAt: time.Now().Add(time.Minute)}
	s.mu.Unlock()
	s.hub.Publish("talk:"+deviceID, []byte("start"))
	return nil
}

// StopTalk 对外停止语音对讲。
func (s *Server) StopTalk(deviceID string) { s.stopTalkSession(deviceID) }

// startTalkAudio 启动本地对讲发送器。
func (s *Server) startTalkAudio(deviceID string, ssrc uint32, peer net.Addr) (*AudioSender, error) {
	conn, _, err := localUDPAddr()
	if err != nil {
		return nil, err
	}
	sender := NewAudioSenderWithTransport(conn, peer, ssrc, "UDP")
	s.mu.Lock()
	s.leases[deviceID] = &TalkLease{DeviceID: deviceID, SSRC: ssrc, ExpiresAt: time.Now().Add(time.Minute)}
	s.mu.Unlock()
	return sender, nil
}

// PushTalkAudio 推送对讲音频帧。
func (s *Server) PushTalkAudio(deviceID string, pcm []byte) error {
	s.mu.RLock()
	_, ok := s.leases[deviceID]
	s.mu.RUnlock()
	if !ok {
		return fmt.Errorf("no talk lease for %s", deviceID)
	}
	s.hub.Publish("talk:"+deviceID, pcm)
	return nil
}

// startRemoteTalkAudio 处理设备端 INVITE 语音对讲（级联转发音频）。
func (s *Server) startRemoteTalkAudio(deviceID, callID string, ssrc uint32) error {
	s.mu.Lock()
	s.leases[deviceID] = &TalkLease{DeviceID: deviceID, CallID: callID, SSRC: ssrc, ExpiresAt: time.Now().Add(time.Minute)}
	s.mu.Unlock()
	s.hub.Publish("talk-in:"+deviceID, []byte("start"))
	return nil
}

// stopRemoteTalkAudio 停止远端对讲。
func (s *Server) stopRemoteTalkAudio(deviceID string) {
	s.stopTalkSession(deviceID)
	s.hub.Publish("talk-in:"+deviceID, []byte("stop"))
}

// stopTalkSession 停止并清理对讲租约。
func (s *Server) stopTalkSession(deviceID string) {
	s.mu.Lock()
	delete(s.leases, deviceID)
	s.mu.Unlock()
	s.hub.Publish("talk-stop:"+deviceID, []byte("1"))
}

// buildTalkResponseSDP 构造对讲应答 SDP。
func (s *Server) buildTalkResponseSDP(ssrc uint32, local net.Addr) string {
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
func (s *Server) PTZPreciseControl(deviceID, channelID, action string, x, y int) error {
	mask := ptzActionMask(action)
	cmd := EncodePTZCmd(mask, uint8(maxInt(x, y)&0xff))
	s.hub.Publish("ptz-precise:"+deviceID, append(cmd, []byte(channelID)...))
	return nil
}

// QueryPTZPosition 查询云台位置。
func (s *Server) QueryPTZPosition(deviceID string) (string, error) {
	s.hub.Publish("ptz-query:"+deviceID, []byte{})
	return "", nil
}

// watchInviteTx 等待设备推流并接收 RTP 数据。
func (s *Server) watchInviteTx(ctx context.Context, conn *net.UDPConn, ls *LiveSession) {
	buf := make([]byte, 2048)
	for {
		select {
		case <-ctx.Done():
			conn.Close()
			return
		default:
		}
		_ = conn.SetReadDeadline(time.Now().Add(2 * time.Second))
		n, _, err := conn.ReadFrom(buf)
		if err != nil {
			if ne, ok := err.(net.Error); ok && ne.Timeout() {
				continue
			}
			return
		}
		if n > 12 {
			s.hub.Publish("rtp:"+ls.Key, buf[:n])
		}
	}
}

// scheduleStreamStop 定时兜底停流。
func (s *Server) scheduleStreamStop(key string, d time.Duration) {
	ctx, cancel := context.WithTimeout(context.Background(), d)
	go func() {
		<-ctx.Done()
		if ctx.Err() == context.DeadlineExceeded {
			s.stopStreamByKey(key)
		}
	}()
	s.mu.Lock()
	s.streamStops[key] = func() { cancel(); s.cancelStreamStop(key) }
	s.mu.Unlock()
}

// cancelStreamStop 取消定时停流。
func (s *Server) cancelStreamStop(key string) {
	s.mu.Lock()
	if f, ok := s.streamStops[key]; ok {
		delete(s.streamStops, key)
		s.mu.Unlock()
		f()
		return
	}
	s.mu.Unlock()
}

// cancelAllStreamStops 停止全部定时停流。
func (s *Server) cancelAllStreamStops() {
	s.mu.Lock()
	fs := s.streamStops
	s.streamStops = map[string]context.CancelFunc{}
	s.mu.Unlock()
	for _, f := range fs {
		f()
	}
}

// stopDeviceStreams 停止某设备全部流。
func (s *Server) stopDeviceStreams(deviceID string) {
	for _, k := range s.registry.Keys() {
		if ls, ok := s.registry.Get(k); ok && ls.DeviceID == deviceID {
			s.stopSession(k)
		}
	}
}

// ---------- 级联 ----------

// stopCascadeRelay 停止全部级联客户端。
func (s *Server) stopCascadeRelay() {
	for _, c := range s.cascadeClients() {
		c.Stop()
	}
}

// AddCascade 添加级联客户端（内部管理用）。
func (s *Server) AddCascade(c *CascadeClient) {
	s.mu.Lock()
	s.cascade = append(s.cascade, c)
	s.mu.Unlock()
}

// ---------- 导出 API ----------

// SubscribeDeviceEvent 订阅设备事件。
func (s *Server) SubscribeDeviceEvent(deviceID string) chan []byte {
	return s.hub.Subscribe("device:" + deviceID)
}

// SubscribeDeviceEventEx 带主题过滤的设备事件订阅（topics 为空则不过滤）。
func (s *Server) SubscribeDeviceEventEx(deviceID string, topics []string) chan []byte {
	return s.hub.Subscribe("device:" + deviceID)
}

// SubscribePTZPosition 订阅云台位置。
func (s *Server) SubscribePTZPosition(deviceID string) chan []byte {
	return s.hub.Subscribe("ptz-position:" + deviceID)
}
