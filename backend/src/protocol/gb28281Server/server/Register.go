package server

import (
	"crypto/rand"
	"fmt"
	"net"
	"strings"
	"time"
)

// handleMessage 处理 MESSAGE 信令（心跳/目录/告警/位置等）。
func (server *Server) handleMessage(alarmMessage *sipMessage, peer net.Addr) {
	switch envXMLRoot(alarmMessage.Body) {
	case "Notify":
		if strings.Contains(alarmMessage.Body, "<CmdType>Keepalive</CmdType>") {
			server.handleKeepalive(alarmMessage, peer)
			return
		}
		server.processCatalogNotify(alarmMessage, peer)
	case "Query":
		server.sendCatalogResponse(alarmMessage, peer)
	case "RecordInfo":
		server.sendRecordInfoResponse(alarmMessage, peer)
	case "DeviceInfo":
		server.sendDeviceInfoResponse(alarmMessage, peer, &DeviceInfo{ID: sipUser(alarmMessage.get("From")), Name: "device"})
	case "DeviceStatus", "Alarm":
		server.handleAlarmEvent(alarmMessage, peer)
	case "MobilePosition":
		if server.hooks != nil && server.hooks.Position != nil {
			server.hooks.Position(sipUser(alarmMessage.get("From")), alarmMessage.Body)
		}
	default:
		server.reply(alarmMessage, peer, 200, "OK")
	}
}

// handleNotify 处理上级 NOTIFY。
func (server *Server) handleNotify(alarmMessage *sipMessage, peer net.Addr) {
	server.reply(alarmMessage, peer, 200, "OK")
}

// handleRegister 处理 REGISTER：无鉴权头返回 401 Challenge，重发则校验并注册设备。
func (server *Server) handleRegister(alarmMessage *sipMessage, peer net.Addr) {
	from := alarmMessage.get("From")
	username := sipUser(from)
	if alarmMessage.get("Authorization") == "" {
		server.replyEx(alarmMessage, peer, 401, "Unauthorized", map[string]string{"WWW-Authenticate": challengeHeader(server.getChallenge())})
		return
	}
	server.mu.RLock()
	expected := buildAuth(username, server.cfg.Password, server.nonce)
	server.mu.RUnlock()
	if !strings.Contains(alarmMessage.get("Authorization"), expected) {
		server.replyEx(alarmMessage, peer, 401, "Unauthorized", map[string]string{"WWW-Authenticate": challengeHeader(newChallenge())})
		return
	}
	server.mu.Lock()
	registerItem, ok := server.devices[username]
	wasOnline := ok && registerItem.Online
	if !ok {
		registerItem = &DeviceInfo{ID: username, Name: username, Account: username,
			Addr: hostFor(peer.String()), Registered: true, Channels: map[string]*ChannelInfo{}}
		server.devices[username] = registerItem
	}
	registerItem.Registered = true
	registerItem.LastKeepalive = time.Now()
	registerItem.Online = true
	registerItem.Addr = hostFor(peer.String())
	hooks := server.hooks
	server.mu.Unlock()
	server.reply(alarmMessage, peer, 200, "OK")
	server.hub.Publish("register:"+username, []byte("1"))
	if hooks != nil && hooks.DeviceOnline != nil && !wasOnline {
		hooks.DeviceOnline(username, true)
	}
}

// handleSubscribe 处理 SUBSCRIBE 订阅请求。
func (server *Server) handleSubscribe(alarmMessage *sipMessage, peer net.Addr) {
	kind := "Catalog"
	if subscribeValue := alarmMessage.get("Event"); subscribeValue != "" {
		kind = subscribeValue
	}
	sub := &Subscription{
		ID:        alarmMessage.get("Call-ID"),
		DeviceID:  sipUser(alarmMessage.get("From")),
		Kind:      kind,
		CallID:    alarmMessage.get("Call-ID"),
		FromTag:   alarmMessage.fromTag,
		ToTag:     newTag(),
		ExpiresAt: time.Now().Add(time.Hour),
	}
	server.mu.Lock()
	server.subs[sub.ID] = sub
	server.mu.Unlock()
	server.replyEx(alarmMessage, peer, 200, "OK", map[string]string{"Subscription-State": "active"})
}

// processCatalogNotify 处理目录通知/订阅推送：解析 DeviceList 更新设备通道表。
func (server *Server) processCatalogNotify(alarmMessage *sipMessage, peer net.Addr) {
	server.reply(alarmMessage, peer, 200, "OK")
	deviceID, chans, err := parseCatalogXML(alarmMessage.Body)
	if err != nil {
		return
	}
	from := sipUser(alarmMessage.get("From"))
	if deviceID == "" {
		deviceID = from
	}
	if deviceID == "" {
		return
	}
	server.mu.Lock()
	notifyItem, ok := server.devices[deviceID]
	wasOnline := ok && notifyItem.Online
	if !ok {
		notifyItem = &DeviceInfo{ID: deviceID, Name: deviceID, Addr: hostFor(peer.String()), Channels: map[string]*ChannelInfo{}}
		server.devices[deviceID] = notifyItem
	}
	if notifyItem.Channels == nil {
		notifyItem.Channels = map[string]*ChannelInfo{}
	}
	for _, ch := range chans {
		if ch == nil || ch.ID == "" {
			continue
		}
		if ch.DeviceID == "" {
			ch.DeviceID = deviceID
		}
		notifyItem.Channels[ch.ID] = ch
	}
	notifyItem.Registered = true
	notifyItem.Online = true
	notifyItem.LastKeepalive = time.Now()
	hooks := server.hooks
	server.mu.Unlock()
	if hooks != nil && hooks.DeviceOnline != nil && !wasOnline {
		hooks.DeviceOnline(deviceID, true)
	}
	payload := []byte(deviceID)
	server.hub.Publish("catalog:"+deviceID, payload)
	for _, notifyValue := range server.cascadeClients() {
		if notifyValue != nil && notifyValue.deviceID == deviceID {
			_ = notifyValue.pushCatalogIfChanged(deviceID + ":" + itoa(len(chans)))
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
	challengeList := make([]byte, 12)
	if _, err := rand.Read(challengeList); err != nil {
		return "5a5a5a5a5a5a5a5a5a5a5a5a"
	}
	return fmt.Sprintf("%x", challengeList)
}
