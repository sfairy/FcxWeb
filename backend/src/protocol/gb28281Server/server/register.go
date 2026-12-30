package server

import (
	"crypto/rand"
	"fmt"
	"net"
	"strings"
	"time"
)

// handleMessage 处理 MESSAGE 信令（心跳/目录/告警/位置等）。
func (server *Server) handleMessage(msg *sipMessage, peer net.Addr) {
	switch envXMLRoot(msg.Body) {
	case "Notify":
		if strings.Contains(msg.Body, "<CmdType>Keepalive</CmdType>") {
			server.handleKeepalive(msg, peer)
			return
		}
		server.processCatalogNotify(msg, peer)
	case "Query":
		server.sendCatalogResponse(msg, peer)
	case "RecordInfo":
		server.sendRecordInfoResponse(msg, peer)
	case "DeviceInfo":
		server.sendDeviceInfoResponse(msg, peer, &DeviceInfo{ID: sipUser(msg.get("From")), Name: "device"})
	case "DeviceStatus", "Alarm":
		server.handleAlarmEvent(msg, peer)
	case "MobilePosition":
		if server.hooks != nil && server.hooks.Position != nil {
			server.hooks.Position(sipUser(msg.get("From")), msg.Body)
		}
	default:
		server.reply(msg, peer, 200, "OK")
	}
}

// handleNotify 处理上级 NOTIFY。
func (server *Server) handleNotify(msg *sipMessage, peer net.Addr) {
	server.reply(msg, peer, 200, "OK")
}

// handleRegister 处理 REGISTER：无鉴权头返回 401 Challenge，重发则校验并注册设备。
func (server *Server) handleRegister(msg *sipMessage, peer net.Addr) {
	from := msg.get("From")
	username := sipUser(from)
	if msg.get("Authorization") == "" {
		server.replyEx(msg, peer, 401, "Unauthorized", map[string]string{"WWW-Authenticate": challengeHeader(server.getChallenge())})
		return
	}
	server.mu.RLock()
	expected := buildAuth(username, server.cfg.Password, server.nonce)
	server.mu.RUnlock()
	if !strings.Contains(msg.get("Authorization"), expected) {
		server.replyEx(msg, peer, 401, "Unauthorized", map[string]string{"WWW-Authenticate": challengeHeader(newChallenge())})
		return
	}
	server.mu.Lock()
	item, ok := server.devices[username]
	wasOnline := ok && item.Online
	if !ok {
		item = &DeviceInfo{ID: username, Name: username, Account: username,
			Addr: hostFor(peer.String()), Registered: true, Channels: map[string]*ChannelInfo{}}
		server.devices[username] = item
	}
	item.Registered = true
	item.LastKeepalive = time.Now()
	item.Online = true
	item.Addr = hostFor(peer.String())
	hooks := server.hooks
	server.mu.Unlock()
	server.reply(msg, peer, 200, "OK")
	server.hub.Publish("register:"+username, []byte("1"))
	if hooks != nil && hooks.DeviceOnline != nil && !wasOnline {
		hooks.DeviceOnline(username, true)
	}
}

// handleSubscribe 处理 SUBSCRIBE 订阅请求。
func (server *Server) handleSubscribe(msg *sipMessage, peer net.Addr) {
	kind := "Catalog"
	if value := msg.get("Event"); value != "" {
		kind = value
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
	server.mu.Lock()
	server.subs[sub.ID] = sub
	server.mu.Unlock()
	server.replyEx(msg, peer, 200, "OK", map[string]string{"Subscription-State": "active"})
}

// processCatalogNotify 处理目录通知/订阅推送：解析 DeviceList 更新设备通道表。
func (server *Server) processCatalogNotify(msg *sipMessage, peer net.Addr) {
	server.reply(msg, peer, 200, "OK")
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
	server.mu.Lock()
	item, ok := server.devices[deviceID]
	wasOnline := ok && item.Online
	if !ok {
		item = &DeviceInfo{ID: deviceID, Name: deviceID, Addr: hostFor(peer.String()), Channels: map[string]*ChannelInfo{}}
		server.devices[deviceID] = item
	}
	if item.Channels == nil {
		item.Channels = map[string]*ChannelInfo{}
	}
	for _, ch := range chans {
		if ch == nil || ch.ID == "" {
			continue
		}
		if ch.DeviceID == "" {
			ch.DeviceID = deviceID
		}
		item.Channels[ch.ID] = ch
	}
	item.Registered = true
	item.Online = true
	item.LastKeepalive = time.Now()
	hooks := server.hooks
	server.mu.Unlock()
	if hooks != nil && hooks.DeviceOnline != nil && !wasOnline {
		hooks.DeviceOnline(deviceID, true)
	}
	payload := []byte(deviceID)
	server.hub.Publish("catalog:"+deviceID, payload)
	for _, value := range server.cascadeClients() {
		if value != nil && value.deviceID == deviceID {
			_ = value.pushCatalogIfChanged(deviceID + ":" + itoa(len(chans)))
		}
	}
}

// getChallenge 返回当前有效的 Digest Challenge nonce，超时则重新生成。
func (server *Server) getChallenge() string {
	server.mu.Lock()
	defer server.mu.Unlock()
	if server.nonce == "" || time.Since(server.nonceAt) > 10*time.Minute {
		server.nonce = newChallenge()
		server.nonceAt = time.Now()
	}
	return server.nonce
}

// challengeHeader 构造 401 Digest Challenge 所需头部。
func challengeHeader(nonce string) string {
	return fmt.Sprintf(`Digest realm="ISMServer", nonce="%s", algorithm=MD5`, nonce)
}

// newChallenge 生成一次性随机 nonce。
func newChallenge() string {
	items := make([]byte, 12)
	if _, err := rand.Read(items); err != nil {
		return "5a5a5a5a5a5a5a5a5a5a5a5a"
	}
	return fmt.Sprintf("%x", items)
}
