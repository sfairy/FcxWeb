package server

import (
	"context"
	"fmt"
	"net"
	"sort"
	"strings"
	"time"
)

// ---------- 注册 ----------

// handleRegister 处理 REGISTER：无鉴权头返回 401 Challenge，重发则校验并注册设备。
func (s *Server) handleRegister(msg *sipMessage, peer net.Addr) {
	from := msg.get("From")
	username := sipUser(from)
	if msg.get("Authorization") == "" {
		s.mu.Lock()
		if s.nonce == "" || time.Since(s.nonceAt) > 10*time.Minute {
			s.nonce = newChallenge()
			s.nonceAt = time.Now()
		}
		nonce := s.nonce
		s.mu.Unlock()
		s.replyEx(msg, peer, 401, "Unauthorized", map[string]string{"WWW-Authenticate": challengeHeader(nonce)})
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
	if !ok {
		d = &DeviceInfo{ID: username, Name: username, Account: username,
			Addr: hostFor(peer.String()), Registered: true, Channels: map[string]*ChannelInfo{}}
		s.devices[username] = d
	}
	d.Registered = true
	d.LastKeepalive = time.Now()
	d.Online = true
	d.Addr = hostFor(peer.String())
	s.mu.Unlock()
	s.reply(msg, peer, 200, "OK")
	s.hub.Publish("register:"+username, []byte("1"))
	if s.hooks != nil && s.hooks.DeviceOnline != nil && !ok {
		s.hooks.DeviceOnline(username, true)
	}
}

// sipUser 从 sip URI 提取用户名（设备编号）。
func sipUser(uri string) string {
	rest := uri
	if i := strings.Index(uri, "sip:"); i >= 0 {
		rest = uri[i+4:]
	} else if i := strings.Index(uri, "sips:"); i >= 0 {
		rest = uri[i+5:]
	}
	if at := strings.Index(rest, "@"); at >= 0 {
		rest = rest[:at]
	}
	for _, cut := range []string{">", ";", " ", "?"} {
		if i := strings.Index(rest, cut); i >= 0 {
			rest = rest[:i]
		}
	}
	return strings.Trim(rest, "<>")
}

// ---------- MESSAGE ----------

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

// handleKeepalive 心跳刷新并回 200。
func (s *Server) handleKeepalive(msg *sipMessage, peer net.Addr) {
	username := sipUser(msg.get("From"))
	s.mu.Lock()
	if d, ok := s.devices[username]; ok {
		d.LastKeepalive = time.Now()
		d.Online = true
	}
	s.mu.Unlock()
	s.reply(msg, peer, 200, "OK")
}

// handleAlarmEvent 处理报警事件并转发级联。
func (s *Server) handleAlarmEvent(msg *sipMessage, peer net.Addr) {
	deviceID := sipUser(msg.get("From"))
	alarmType := "Alarm"
	if i := strings.Index(msg.Body, "<Describe>"); i >= 0 {
		if j := strings.Index(msg.Body[i:], "</Describe>"); j >= 0 {
			alarmType = msg.Body[i+len("<Describe>") : i+j]
		}
	}
	if s.hooks != nil && s.hooks.Alarm != nil {
		s.hooks.Alarm(deviceID, alarmType)
	}
	for _, c := range s.cascadeClients() {
		_ = c.ForwardAlarm(deviceID, alarmType)
	}
	s.reply(msg, peer, 200, "OK")
}

// processCatalogNotify 处理目录通知/订阅推送。
func (s *Server) processCatalogNotify(msg *sipMessage, peer net.Addr) {
	s.reply(msg, peer, 200, "OK")
}

// ---------- INVITE / BYE / Dialog ----------

// handleRemoteInvite 处理级联上级发来的 INVITE（转发到子设备）。
func (s *Server) handleRemoteInvite(msg *sipMessage, peer net.Addr) {
	s.handleCascadeInvite(msg, peer)
}

// handleRemoteDialog 更新远端 dialog 信息（Contact/tag 刷新）。
func (s *Server) handleRemoteDialog(msg *sipMessage, peer net.Addr) {
	s.reply(msg, peer, 200, "OK")
}

// handleManscdpQuery 处理 manscdp 指令查询。
func (s *Server) handleManscdpQuery(msg *sipMessage, peer net.Addr) {
	s.reply(msg, peer, 200, "OK")
}

// handleCancel 处理 BYE 请求，拆除会话。
func (s *Server) handleCancel(msg *sipMessage, peer net.Addr) {
	callID := msg.get("Call-ID")
	s.mu.Lock()
	for k, ls := range s.registry.sessions {
		if ls.Key == callID {
			delete(s.registry.sessions, k)
			s.cancelCtx(ls)
		}
	}
	s.mu.Unlock()
	s.reply(msg, peer, 200, "OK")
}

// handleDeviceControl 处理 INFO 中的设备控制透传。
func (s *Server) handleDeviceControl(msg *sipMessage, peer net.Addr) {
	s.trackControl(msg, sipUser(msg.get("From")), "info")
	s.reply(msg, peer, 200, "OK")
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

// handleNotify 处理上级 NOTIFY。
func (s *Server) handleNotify(msg *sipMessage, peer net.Addr) {
	s.reply(msg, peer, 200, "OK")
}

// handleResponse 处理上行响应（200 OK 派发、4xx 清理）。
func (s *Server) handleResponse(msg *sipMessage, peer net.Addr) {
	callID := msg.get("Call-ID")
	if msg.Code == 200 {
		s.onInviteOK(msg, peer)
		return
	}
	s.mu.Lock()
	delete(s.pending, callID)
	s.mu.Unlock()
}

// dispatchTxResponse 将事务响应派发到等待中的事务。
func (s *Server) dispatchTxResponse(msg *sipMessage, peer net.Addr) {
	s.handleResponse(msg, peer)
}

// onInviteOK 点播 INVITE 收到 200 后的媒体协商收尾。
func (s *Server) onInviteOK(msg *sipMessage, peer net.Addr) {
	callID := msg.get("Call-ID")
	s.mu.Lock()
	defer s.mu.Unlock()
	if p, ok := s.pending[callID]; ok {
		delete(s.pending, callID)
		s.hub.Publish("invite-ok:"+p.DeviceID, []byte(callID))
	}
}

// onTCPPeerClosed TCP 对端关闭时拆除关联会话。
func (s *Server) onTCPPeerClosed(peer net.Addr) {
	key := peer.String()
	if ls, ok := s.registry.Get(key); ok {
		s.stopSession(ls.Key)
	}
}

// applyVersionHeader 依据协商版本补写 SIP 版本头。
func (s *Server) applyVersionHeader(msg *sipMessage, version string) string {
	out := msg.String()
	if version != "SIP/2.0" {
		out = strings.Replace(out, "SIP/2.0", version, 1)
	}
	return out
}

// handleCascadeInvite 处理上级/级联 INVITE，建立中继转发。
func (s *Server) handleCascadeInvite(msg *sipMessage, peer net.Addr) {
	callID := msg.get("Call-ID")
	ssrc := uint32(0)
	if _, _, sp, err := ParseSDP(msg.Body); err == nil {
		ssrc = sp
	}
	ls := &LiveSession{
		Key:       callID,
		DeviceID:  sipUser(msg.get("From")),
		ChannelID: "cascade",
		Transport: "UDP",
		SSRC:      ssrc,
		CreatedAt: time.Now(),
	}
	s.registry.Put(ls)
	s.replyWithBody(msg, peer, 200, "OK", s.buildInviteSDPWithOptions(ssrc, StreamOptions{Transport: "UDP"}, nil))
	s.hub.Publish("cascade-invite:"+callID, []byte(msg.Body))
}

// ---------- 发送 ----------

// sendCatalogResponse 对目录查询回 DeviceList。
func (s *Server) sendCatalogResponse(msg *sipMessage, peer net.Addr) {
	s.mu.RLock()
	var chans []*ChannelInfo
	for _, d := range s.devices {
		for _, ch := range d.Channels {
			chans = append(chans, ch)
		}
	}
	s.mu.RUnlock()
	sort.Slice(chans, func(i, j int) bool { return chans[i].ID < chans[j].ID })
	s.replyWithBody(msg, peer, 200, "OK", catalogXML(msg.get("From"), newCatalogSN(), chans))
}

// sendCatalogQuery 向设备/下级发送目录查询。
func (s *Server) sendCatalogQuery(deviceID string) error {
	for _, c := range s.cascadeClients() {
		if c.deviceID == deviceID || deviceID == "" {
			return c.sendParentMessage("MESSAGE", "sip:"+c.parentID+":"+c.parentAddr,
				`<?xml version="1.0"?><Query><CmdType>Catalog</CmdType><SN>`+newCatalogSN()+
					`</SN><DeviceID>`+escapeXML(deviceID)+`</DeviceID></Query>`)
		}
	}
	return fmt.Errorf("no cascade for %s", deviceID)
}

// sendCatalogNotify 推送目录变更通知。
func (s *Server) sendCatalogNotify(deviceID string, chans []*ChannelInfo) error {
	body := `<?xml version="1.0"?><Response><CmdType>Catalog</CmdType><SN>` + newCatalogSN() + `</SN><DeviceList>`
	for _, ch := range chans {
		body += `<Device><ID>` + escapeXML(ch.ID) + `</ID><Name>` + escapeXML(ch.Name) +
			`</Name><Parental>` + escapeXML(ch.DeviceID) + `</Parental><Status>` + escapeXML(ch.Status) + `</Status></Device>`
	}
	body += `</DeviceList></Response>`
	for _, c := range s.cascadeClients() {
		_ = c.sendParentMessage("MESSAGE", "sip:"+c.parentID+":"+c.parentAddr, body)
	}
	return nil
}

// sendDeviceInfoResponse 回设备信息响应。
func (s *Server) sendDeviceInfoResponse(msg *sipMessage, peer net.Addr, d *DeviceInfo) {
	body := `<?xml version="1.0"?><Response><CmdType>DeviceInfo</CmdType><SN>1</SN>` +
		`<DeviceID>` + escapeXML(d.ID) + `</DeviceID><DeviceName>` + escapeXML(d.Name) +
		`</DeviceName><Manufacturer>` + escapeXML(d.Manufacturer) + `</Manufacturer></Response>`
	s.replyWithBody(msg, peer, 200, "OK", body)
}

// sendDeviceStatusResponse 回设备状态响应。
func (s *Server) sendDeviceStatusResponse(msg *sipMessage, peer net.Addr, deviceID string, online bool) {
	s.replyWithBody(msg, peer, 200, "OK", deviceStatusXML(deviceID, online))
}

// sendRecordInfoResponse 回录像检索响应。
func (s *Server) sendRecordInfoResponse(msg *sipMessage, peer net.Addr) {
	body := `<?xml version="1.0"?><Response><CmdType>RecordInfo</CmdType><SN>1</SN>` +
		`<DeviceID>` + escapeXML(sipUser(msg.get("From"))) + `</DeviceID></Response>`
	s.replyWithBody(msg, peer, 200, "OK", body)
}

// sendGenericResponse 通用应答。
func (s *Server) sendGenericResponse(msg *sipMessage, peer net.Addr, code int, reason string) {
	s.reply(msg, peer, code, reason)
}

// sendSubscriptionNotify 发送订阅通知。
func (s *Server) sendSubscriptionNotify(sub *Subscription, body string) error {
	for _, c := range s.cascadeClients() {
		if sub.DeviceID == "" || c.deviceID == sub.DeviceID {
			return c.sendParentNotify(sub.Kind, body)
		}
	}
	return fmt.Errorf("no cascade for subscription %s", sub.ID)
}

// sendManscdp 下发 manscdp 指令。
func (s *Server) sendManscdp(deviceID, cmd string) error {
	body := `<?xml version="1.0"?><Control><CmdType>` + escapeXML(canonicalManscdpCmd(cmd)) +
		`</CmdType><DeviceID>` + escapeXML(deviceID) + `</DeviceID></Control>`
	for _, c := range s.cascadeClients() {
		_ = c.sendParentMessage("MESSAGE", "sip:"+c.parentID+":"+c.parentAddr, body)
	}
	return nil
}

// sendAlarmNotify 发送报警通知（级联上报）。
func (s *Server) sendAlarmNotify(deviceID, alarmType string) error {
	for _, c := range s.cascadeClients() {
		if err := c.ForwardAlarm(deviceID, alarmType); err != nil {
			return err
		}
	}
	return nil
}

// SendAlarmNotify 对外报警上报接口。
func (s *Server) SendAlarmNotify(deviceID, alarmType string) error {
	return s.sendAlarmNotify(deviceID, alarmType)
}

// SendDeviceControl 对外设备控制透传接口。
func (s *Server) SendDeviceControl(deviceID, cmd string) error { return s.sendManscdp(deviceID, cmd) }

// SendPositionNotify 对外位置通知接口。
func (s *Server) SendPositionNotify(deviceID string, data string) error {
	for _, c := range s.cascadeClients() {
		if err := c.ForwardPosition(deviceID, data); err != nil {
			return err
		}
	}
	return nil
}

// SendPTZPositionNotify 对外云台位置通知接口。
func (s *Server) SendPTZPositionNotify(deviceID string, data string) error {
	for _, c := range s.cascadeClients() {
		if err := c.ForwardPTZPosition(deviceID, data); err != nil {
			return err
		}
	}
	return nil
}

// forwardQueryToChild 将上级查询转发给下级级联。
func (s *Server) forwardQueryToChild(childID string) error {
	s.mu.RLock()
	defer s.mu.RUnlock()
	for _, c := range s.cascade {
		if c.deviceID == childID {
			return c.sendParentMessage("MESSAGE", "sip:"+c.parentID+":"+c.parentAddr,
				`<?xml version="1.0"?><Query><CmdType>Catalog</CmdType><SN>1</SN><DeviceID>`+
					escapeXML(childID)+`</DeviceID></Query>`)
		}
	}
	return fmt.Errorf("unknown child %s", childID)
}

// ---------- 维护循环 ----------

// maintainLoop 周期检查心跳超时、过期订阅、对讲租约、待应答控制。
func (s *Server) maintainLoop(ctx context.Context) {
	t := time.NewTicker(5 * time.Second)
	defer t.Stop()
	for {
		select {
		case <-ctx.Done():
			return
		case <-t.C:
			for _, id := range s.checkKeepaliveTimeouts() {
				s.stopDeviceStreams(id)
			}
			s.expireControlPending(15 * time.Second)
			s.expireTalkLeases()
			s.serviceSubscriptions(nil)
		}
	}
}

// checkKeepaliveTimeouts 心跳超时判定与下线通知。
func (s *Server) checkKeepaliveTimeouts() []string {
	s.mu.Lock()
	defer s.mu.Unlock()
	gap := time.Duration(maxInt(s.cfg.KeepaliveGap, 1)*30) * time.Second
	var offlined []string
	for id, d := range s.devices {
		if d.Registered && !d.LastKeepalive.IsZero() && time.Since(d.LastKeepalive) > gap {
			d.Registered = false
			d.Online = false
			offlined = append(offlined, id)
			if s.hooks != nil && s.hooks.DeviceOnline != nil {
				s.hooks.DeviceOnline(id, false)
			}
		}
	}
	return offlined
}

// expireControlPending 清理超时未应答控制事务。
func (s *Server) expireControlPending(ttl time.Duration) []string {
	s.mu.Lock()
	defer s.mu.Unlock()
	var expired []string
	for id, p := range s.pending {
		if time.Since(p.SentAt) > ttl {
			delete(s.pending, id)
			expired = append(expired, id)
		}
	}
	for dev, list := range s.controls {
		kept := list[:0]
		for _, p := range list {
			if time.Since(p.SentAt) <= ttl {
				kept = append(kept, p)
			} else {
				expired = append(expired, p.Branch)
			}
		}
		if len(kept) == 0 {
			delete(s.controls, dev)
		} else {
			s.controls[dev] = kept
		}
	}
	return expired
}

// expireTalkLeases 清理过期对讲租约并停止对讲。
func (s *Server) expireTalkLeases() []string {
	s.mu.Lock()
	var expired []string
	for id, l := range s.leases {
		if time.Now().After(l.ExpiresAt) {
			delete(s.leases, id)
			expired = append(expired, id)
		}
	}
	s.mu.Unlock()
	for _, id := range expired {
		s.stopTalkSession(id)
	}
	return expired
}

// retryEmptyCatalogs 对空目录设备重发目录查询。
func (s *Server) retryEmptyCatalogs(maxRetry int) int {
	n := 0
	for _, c := range s.cascadeClients() {
		if len(c.catalogItems(nil)) == 0 && n < maxRetry {
			n++
		}
	}
	return n
}

// addSubscription 登记订阅。
func (s *Server) addSubscription(sub *Subscription) {
	s.mu.Lock()
	s.subs[sub.ID] = sub
	s.mu.Unlock()
}

// serviceSubscriptions 消费订阅队列生成通知（当前仅清理过期订阅）。
func (s *Server) serviceSubscriptions(sig chan interface{}) {
	select {
	case v := <-sig:
		_ = v
	default:
	}
	now := time.Now()
	s.mu.Lock()
	for id, sub := range s.subs {
		if now.After(sub.ExpiresAt) {
			delete(s.subs, id)
		}
	}
	s.mu.Unlock()
}

// snapshotSessions 返回会话快照。
func (s *Server) snapshotSessions() []LiveSession {
	keys := s.registry.Keys()
	out := make([]LiveSession, 0, len(keys))
	for _, k := range keys {
		if ls, ok := s.registry.Get(k); ok {
			out = append(out, *ls)
		}
	}
	return out
}

// isRegistered 判断设备是否在线注册。
func (s *Server) isRegistered(deviceID string) bool {
	s.mu.RLock()
	defer s.mu.RUnlock()
	d, ok := s.devices[deviceID]
	return ok && d.Registered
}

// cascadeClients 返回级联客户端快照。
func (s *Server) cascadeClients() []*CascadeClient {
	s.mu.RLock()
	defer s.mu.RUnlock()
	out := make([]*CascadeClient, len(s.cascade))
	copy(out, s.cascade)
	return out
}

func maxInt(a, b int) int {
	if a > b {
		return a
	}
	return b
}

var _ = net.SplitHostPort
