package server

import (
	"crypto/rand"
	"fmt"
	"net"
	"strings"
	"time"
)

// handleMessage 处理 MESSAGE 信令（心跳/目录/告警/位置等）。
func (s *Server) handleMessage(msg *sipMessage, peer net.Addr) {
	switch envXMLRoot(msg.Body) {
	case "Notify":
		if strings.Contains(msg.Body, "<CmdType>Keepalive</CmdType>") {
			s.handleKeepalive(msg, peer)
			return
		}
		s.processCatalogNotify(msg, peer)
	case "Query":
		s.sendCatalogResponse(msg, peer)
	case "RecordInfo":
		s.sendRecordInfoResponse(msg, peer)
	case "DeviceInfo":
		s.sendDeviceInfoResponse(msg, peer, &DeviceInfo{ID: sipUser(msg.get("From")), Name: "device"})
	case "DeviceStatus", "Alarm":
		s.handleAlarmEvent(msg, peer)
	case "MobilePosition":
		if s.hooks != nil && s.hooks.Position != nil {
			s.hooks.Position(sipUser(msg.get("From")), msg.Body)
		}
	default:
		s.reply(msg, peer, 200, "OK")
	}
}

// handleNotify 处理上级 NOTIFY。
func (s *Server) handleNotify(msg *sipMessage, peer net.Addr) {
	s.reply(msg, peer, 200, "OK")
}

// handleRegister 处理 REGISTER：无鉴权头返回 401 Challenge，重发则校验并注册设备。
func (s *Server) handleRegister(msg *sipMessage, peer net.Addr) {
	from := msg.get("From")
	username := sipUser(from)
	if msg.get("Authorization") == "" {
		s.replyEx(msg, peer, 401, "Unauthorized", map[string]string{"WWW-Authenticate": challengeHeader(s.getChallenge())})
		return
	}
	s.mu.RLock()
	expected := buildAuth(username, s.cfg.Password, s.nonce)
	s.mu.RUnlock()
	if !strings.Contains(msg.get("Authorization"), expected) {
		s.replyEx(msg, peer, 401, "Unauthorized", map[string]string{"WWW-Authenticate": challengeHeader(newChallenge())})
		return
	}
	s.mu.Lock()
	d, ok := s.devices[username]
	wasOnline := ok && d.Online
	if !ok {
		d = &DeviceInfo{ID: username, Name: username, Account: username,
			Addr: hostFor(peer.String()), Registered: true, Channels: map[string]*ChannelInfo{}}
		s.devices[username] = d
	}
	d.Registered = true
	d.LastKeepalive = time.Now()
	d.Online = true
	d.Addr = hostFor(peer.String())
	hooks := s.hooks
	s.mu.Unlock()
	s.reply(msg, peer, 200, "OK")
	s.hub.Publish("register:"+username, []byte("1"))
	if hooks != nil && hooks.DeviceOnline != nil && !wasOnline {
		hooks.DeviceOnline(username, true)
	}
}

// handleSubscribe 处理 SUBSCRIBE 订阅请求。
func (s *Server) handleSubscribe(msg *sipMessage, peer net.Addr) {
	kind := "Catalog"
	if e := msg.get("Event"); e != "" {
		kind = e
	}
	sub := &Subscription{
		ID:        msg.get("Call-ID"),
		DeviceID:  sipUser(msg.get("From")),
		Kind:      kind,
		CallID:    msg.get("Call-ID"),
		FromTag:   msg.fromTag,
		ToTag:     newTag(),
		ExpiresAt: time.Now().Add(time.Hour),
	}
	s.mu.Lock()
	s.subs[sub.ID] = sub
	s.mu.Unlock()
	s.replyEx(msg, peer, 200, "OK", map[string]string{"Subscription-State": "active"})
}

// processCatalogNotify 处理目录通知/订阅推送：解析 DeviceList 更新设备通道表。
func (s *Server) processCatalogNotify(msg *sipMessage, peer net.Addr) {
	s.reply(msg, peer, 200, "OK")
	deviceID, chans, err := parseCatalogXML(msg.Body)
	if err != nil {
		return
	}
	from := sipUser(msg.get("From"))
	if deviceID == "" {
		deviceID = from
	}
	if deviceID == "" {
		return
	}
	s.mu.Lock()
	d, ok := s.devices[deviceID]
	wasOnline := ok && d.Online
	if !ok {
		d = &DeviceInfo{ID: deviceID, Name: deviceID, Addr: hostFor(peer.String()), Channels: map[string]*ChannelInfo{}}
		s.devices[deviceID] = d
	}
	if d.Channels == nil {
		d.Channels = map[string]*ChannelInfo{}
	}
	for _, ch := range chans {
		if ch == nil || ch.ID == "" {
			continue
		}
		if ch.DeviceID == "" {
			ch.DeviceID = deviceID
		}
		d.Channels[ch.ID] = ch
	}
	d.Registered = true
	d.Online = true
	d.LastKeepalive = time.Now()
	hooks := s.hooks
	s.mu.Unlock()
	if hooks != nil && hooks.DeviceOnline != nil && !wasOnline {
		hooks.DeviceOnline(deviceID, true)
	}
	payload := []byte(deviceID)
	s.hub.Publish("catalog:"+deviceID, payload)
	for _, c := range s.cascadeClients() {
		if c != nil && c.deviceID == deviceID {
			_ = c.pushCatalogIfChanged(deviceID + ":" + itoa(len(chans)))
		}
	}
}

// getChallenge 返回当前有效的 Digest Challenge nonce，超时则重新生成。
func (s *Server) getChallenge() string {
	s.mu.Lock()
	defer s.mu.Unlock()
	if s.nonce == "" || time.Since(s.nonceAt) > 10*time.Minute {
		s.nonce = newChallenge()
		s.nonceAt = time.Now()
	}
	return s.nonce
}

// challengeHeader 构造 401 Digest Challenge 所需头部。
func challengeHeader(nonce string) string {
	return fmt.Sprintf(`Digest realm="ISMServer", nonce="%s", algorithm=MD5`, nonce)
}

// newChallenge 生成一次性随机 nonce。
func newChallenge() string {
	b := make([]byte, 12)
	if _, err := rand.Read(b); err != nil {
		return "5a5a5a5a5a5a5a5a5a5a5a5a"
	}
	return fmt.Sprintf("%x", b)
}
