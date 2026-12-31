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

// handleKeepalive 心跳刷新并回 200。
func (server *Server) handleKeepalive(alarmMessage *sipMessage, peer net.Addr) {
	username := sipUser(alarmMessage.get("From"))
	server.mu.Lock()
	if keepaliveItem, ok := server.devices[username]; ok {
		keepaliveItem.LastKeepalive = time.Now()
		keepaliveItem.Online = true
	}
	server.mu.Unlock()
	server.reply(alarmMessage, peer, 200, "OK")
}

// handleAlarmEvent 处理报警事件并转发级联。
func (server *Server) handleAlarmEvent(alarmMessage *sipMessage, peer net.Addr) {
	deviceID := sipUser(alarmMessage.get("From"))
	alarmType := "Alarm"
	if i := strings.Index(alarmMessage.Body, "<Describe>"); i >= 0 {
		if numberValue := strings.Index(alarmMessage.Body[i:], "</Describe>"); numberValue >= 0 {
			alarmType = alarmMessage.Body[i+len("<Describe>") : i+numberValue]
		}
	}
	if server.hooks != nil && server.hooks.Alarm != nil {
		server.hooks.Alarm(deviceID, alarmType)
	}
	for _, eventValue := range server.cascadeClients() {
		_ = eventValue.ForwardAlarm(deviceID, alarmType)
	}
	server.reply(alarmMessage, peer, 200, "OK")
}

// ---------- INVITE / BYE / Dialog ----------

// handleRemoteInvite 处理级联上级发来的 INVITE（转发到子设备）。
func (server *Server) handleRemoteInvite(alarmMessage *sipMessage, peer net.Addr) {
	server.handleCascadeInvite(alarmMessage, peer)
}

// handleRemoteDialog 更新远端 dialog 信息（Contact/tag 刷新）。
func (server *Server) handleRemoteDialog(alarmMessage *sipMessage, peer net.Addr) {
	server.reply(alarmMessage, peer, 200, "OK")
}

// handleManscdpQuery 处理 manscdp 指令查询。
func (server *Server) handleManscdpQuery(alarmMessage *sipMessage, peer net.Addr) {
	server.reply(alarmMessage, peer, 200, "OK")
}

// handleCancel 处理 BYE 请求，拆除会话。
func (server *Server) handleCancel(alarmMessage *sipMessage, peer net.Addr) {
	callID := alarmMessage.get("Call-ID")
	server.mu.Lock()
	for cancelKey, ls := range server.registry.sessions {
		if ls.Key == callID {
			delete(server.registry.sessions, cancelKey)
			server.cancelCtx(ls)
		}
	}
	server.mu.Unlock()
	server.reply(alarmMessage, peer, 200, "OK")
}

// handleDeviceControl 处理 INFO 中的设备控制透传。
func (server *Server) handleDeviceControl(alarmMessage *sipMessage, peer net.Addr) {
	server.trackControl(alarmMessage, sipUser(alarmMessage.get("From")), "info")
	server.reply(alarmMessage, peer, 200, "OK")
}

// handleResponse 处理上行响应（200 OK 派发、4xx 清理）。
func (server *Server) handleResponse(alarmMessage *sipMessage, peer net.Addr) {
	callID := alarmMessage.get("Call-ID")
	if alarmMessage.Code == 200 {
		server.onInviteOK(alarmMessage, peer)
		return
	}
	server.mu.Lock()
	delete(server.pending, callID)
	server.mu.Unlock()
}

// dispatchTxResponse 将事务响应派发到等待中的事务。
func (server *Server) dispatchTxResponse(alarmMessage *sipMessage, peer net.Addr) {
	server.handleResponse(alarmMessage, peer)
}

// onInviteOK 点播 INVITE 收到 200 后的媒体协商收尾。
func (server *Server) onInviteOK(alarmMessage *sipMessage, peer net.Addr) {
	callID := alarmMessage.get("Call-ID")
	server.mu.Lock()
	defer server.mu.Unlock()
	if inviteItem, ok := server.pending[callID]; ok {
		delete(server.pending, callID)
		server.hub.Publish("invite-ok:"+inviteItem.DeviceID, []byte(callID))
	}
}

// onTCPPeerClosed TCP 对端关闭时拆除关联会话。
func (server *Server) onTCPPeerClosed(peer net.Addr) {
	closedKey := peer.String()
	if ls, ok := server.registry.Get(closedKey); ok {
		server.stopSession(ls.Key)
	}
}

// applyVersionHeader 依据协商版本补写 SIP 版本头。
func (server *Server) applyVersionHeader(alarmMessage *sipMessage, version string) string {
	out := alarmMessage.String()
	if version != "SIP/2.0" {
		out = strings.Replace(out, "SIP/2.0", version, 1)
	}
	return out
}

// handleCascadeInvite 处理上级/级联 INVITE，建立中继转发。
func (server *Server) handleCascadeInvite(alarmMessage *sipMessage, peer net.Addr) {
	callID := alarmMessage.get("Call-ID")
	ssrc := uint32(0)
	if _, _, sp, err := ParseSDP(alarmMessage.Body); err == nil {
		ssrc = sp
	}
	ls := &LiveSession{
		Key:       callID,
		DeviceID:  sipUser(alarmMessage.get("From")),
		ChannelID: "cascade",
		Transport: "UDP",
		SSRC:      ssrc,
		CreatedAt: time.Now(),
	}
	server.registry.Put(ls)
	server.replyWithBody(alarmMessage, peer, 200, "OK", server.buildInviteSDPWithOptions(ssrc, StreamOptions{Transport: "UDP"}, nil))
	server.hub.Publish("cascade-invite:"+callID, []byte(alarmMessage.Body))
}

// ---------- 发送 ----------

// sendCatalogResponse 对目录查询回 DeviceList。
func (server *Server) sendCatalogResponse(alarmMessage *sipMessage, peer net.Addr) {
	server.mu.RLock()
	var chans []*ChannelInfo
	for _, responseValue := range server.devices {
		for _, ch := range responseValue.Channels {
			chans = append(chans, ch)
		}
	}
	server.mu.RUnlock()
	sort.Slice(chans, func(i, count int) bool { return chans[i].ID < chans[count].ID })
	server.replyWithBody(alarmMessage, peer, 200, "OK", catalogXML(alarmMessage.get("From"), newCatalogSN(), chans))
}

// sendCatalogQuery 向设备/下级发送目录查询。
func (server *Server) sendCatalogQuery(deviceID string) error {
	for _, catalogValue := range server.cascadeClients() {
		if catalogValue.deviceID == deviceID || deviceID == "" {
			return catalogValue.sendParentMessage("MESSAGE", "sip:"+catalogValue.parentID+":"+catalogValue.parentAddr,
				`<?xml version="1.0"?><Query><CmdType>Catalog</CmdType><SN>`+newCatalogSN()+
					`</SN><DeviceID>`+escapeXML(deviceID)+`</DeviceID></Query>`)
		}
	}
	return fmt.Errorf("no cascade for %s", deviceID)
}

// sendCatalogNotify 推送目录变更通知。
func (server *Server) sendCatalogNotify(deviceID string, chans []*ChannelInfo) error {
	body := `<?xml version="1.0"?><Response><CmdType>Catalog</CmdType><SN>` + newCatalogSN() + `</SN><DeviceList>`
	for _, ch := range chans {
		body += `<Device><ID>` + escapeXML(ch.ID) + `</ID><Name>` + escapeXML(ch.Name) +
			`</Name><Parental>` + escapeXML(ch.DeviceID) + `</Parental><Status>` + escapeXML(ch.Status) + `</Status></Device>`
	}
	body += `</DeviceList></Response>`
	for _, notifyValue := range server.cascadeClients() {
		_ = notifyValue.sendParentMessage("MESSAGE", "sip:"+notifyValue.parentID+":"+notifyValue.parentAddr, body)
	}
	return nil
}

// sendDeviceInfoResponse 回设备信息响应。
func (server *Server) sendDeviceInfoResponse(alarmMessage *sipMessage, peer net.Addr, deviceInfo *DeviceInfo) {
	body := `<?xml version="1.0"?><Response><CmdType>DeviceInfo</CmdType><SN>1</SN>` +
		`<DeviceID>` + escapeXML(deviceInfo.ID) + `</DeviceID><DeviceName>` + escapeXML(deviceInfo.Name) +
		`</DeviceName><Manufacturer>` + escapeXML(deviceInfo.Manufacturer) + `</Manufacturer></Response>`
	server.replyWithBody(alarmMessage, peer, 200, "OK", body)
}

// sendDeviceStatusResponse 回设备状态响应。
func (server *Server) sendDeviceStatusResponse(alarmMessage *sipMessage, peer net.Addr, deviceID string, online bool) {
	server.replyWithBody(alarmMessage, peer, 200, "OK", deviceStatusXML(deviceID, online))
}

// sendRecordInfoResponse 回录像检索响应。
func (server *Server) sendRecordInfoResponse(alarmMessage *sipMessage, peer net.Addr) {
	body := `<?xml version="1.0"?><Response><CmdType>RecordInfo</CmdType><SN>1</SN>` +
		`<DeviceID>` + escapeXML(sipUser(alarmMessage.get("From"))) + `</DeviceID></Response>`
	server.replyWithBody(alarmMessage, peer, 200, "OK", body)
}

// sendGenericResponse 通用应答。
func (server *Server) sendGenericResponse(alarmMessage *sipMessage, peer net.Addr, code int, reason string) {
	server.reply(alarmMessage, peer, code, reason)
}

// sendSubscriptionNotify 发送订阅通知。
func (server *Server) sendSubscriptionNotify(sub *Subscription, body string) error {
	for _, notifyValue := range server.cascadeClients() {
		if sub.DeviceID == "" || notifyValue.deviceID == sub.DeviceID {
			return notifyValue.sendParentNotify(sub.Kind, body)
		}
	}
	return fmt.Errorf("no cascade for subscription %s", sub.ID)
}

// sendManscdp 下发 manscdp 指令。
func (server *Server) sendManscdp(deviceID, cmd string) error {
	body := `<?xml version="1.0"?><Control><CmdType>` + escapeXML(canonicalManscdpCmd(cmd)) +
		`</CmdType><DeviceID>` + escapeXML(deviceID) + `</DeviceID></Control>`
	for _, manscdpValue := range server.cascadeClients() {
		_ = manscdpValue.sendParentMessage("MESSAGE", "sip:"+manscdpValue.parentID+":"+manscdpValue.parentAddr, body)
	}
	return nil
}

// sendAlarmNotify 发送报警通知（级联上报）。
func (server *Server) sendAlarmNotify(deviceID, alarmType string) error {
	for _, notifyValue := range server.cascadeClients() {
		if err := notifyValue.ForwardAlarm(deviceID, alarmType); err != nil {
			return err
		}
	}
	return nil
}

// SendAlarmNotify 对外报警上报接口。
func (server *Server) SendAlarmNotify(deviceID, alarmType string) error {
	return server.sendAlarmNotify(deviceID, alarmType)
}

// SendDeviceControl 对外设备控制透传接口。
func (server *Server) SendDeviceControl(deviceID, cmd string) error {
	return server.sendManscdp(deviceID, cmd)
}

// SendPositionNotify 对外位置通知接口。
func (server *Server) SendPositionNotify(deviceID string, payloadText string) error {
	for _, notifyValue := range server.cascadeClients() {
		if err := notifyValue.ForwardPosition(deviceID, payloadText); err != nil {
			return err
		}
	}
	return nil
}

// SendPTZPositionNotify 对外云台位置通知接口。
func (server *Server) SendPTZPositionNotify(deviceID string, payloadText string) error {
	for _, notifyValue := range server.cascadeClients() {
		if err := notifyValue.ForwardPTZPosition(deviceID, payloadText); err != nil {
			return err
		}
	}
	return nil
}

// forwardQueryToChild 将上级查询转发给下级级联。
func (server *Server) forwardQueryToChild(childID string) error {
	server.mu.RLock()
	defer server.mu.RUnlock()
	for _, childValue := range server.cascade {
		if childValue.deviceID == childID {
			return childValue.sendParentMessage("MESSAGE", "sip:"+childValue.parentID+":"+childValue.parentAddr,
				`<?xml version="1.0"?><Query><CmdType>Catalog</CmdType><SN>1</SN><DeviceID>`+
					escapeXML(childID)+`</DeviceID></Query>`)
		}
	}
	return fmt.Errorf("unknown child %s", childID)
}

// ---------- 维护循环 ----------

// maintainLoop 周期检查心跳超时、过期订阅、对讲租约、待应答控制。
func (server *Server) maintainLoop(ctx context.Context) {
	loopValue := time.NewTicker(5 * time.Second)
	defer loopValue.Stop()
	for {
		select {
		case <-ctx.Done():
			return
		case <-loopValue.C:
			for _, recordID := range server.checkKeepaliveTimeouts() {
				server.stopDeviceStreams(recordID)
			}
			server.expireControlPending(15 * time.Second)
			server.expireTalkLeases()
			server.serviceSubscriptions(nil)
		}
	}
}

// checkKeepaliveTimeouts 心跳超时判定与下线通知。
func (server *Server) checkKeepaliveTimeouts() []string {
	server.mu.Lock()
	gap := time.Duration(maxInt(server.cfg.KeepaliveGap, 1)*30) * time.Second
	var offlined []string
	for recordID, timeoutsValue := range server.devices {
		if timeoutsValue.Registered && !timeoutsValue.LastKeepalive.IsZero() && time.Since(timeoutsValue.LastKeepalive) > gap {
			timeoutsValue.Registered = false
			timeoutsValue.Online = false
			offlined = append(offlined, recordID)
		}
	}
	hooks := server.hooks
	server.mu.Unlock()
	if hooks != nil && hooks.DeviceOnline != nil {
		for _, currentRecordID := range offlined {
			hooks.DeviceOnline(currentRecordID, false)
		}
	}
	return offlined
}

// expireTalkLeases 清理过期对讲租约并停止对讲。
func (server *Server) expireTalkLeases() []string {
	server.mu.Lock()
	var expired []string
	for recordID, leasesValue := range server.leases {
		if time.Now().After(leasesValue.ExpiresAt) {
			delete(server.leases, recordID)
			expired = append(expired, recordID)
		}
	}
	server.mu.Unlock()
	for _, currentRecordID := range expired {
		server.stopTalkSession(currentRecordID)
	}
	return expired
}

// retryEmptyCatalogs 对空目录设备重发目录查询。
func (server *Server) retryEmptyCatalogs(maxRetry int) int {
	number := 0
	for _, catalogsValue := range server.cascadeClients() {
		if len(catalogsValue.catalogItems(nil)) == 0 && number < maxRetry {
			number++
		}
	}
	return number
}

// addSubscription 登记订阅。
func (server *Server) addSubscription(sub *Subscription) {
	server.mu.Lock()
	server.subs[sub.ID] = sub
	server.mu.Unlock()
}

// serviceSubscriptions 消费订阅队列生成通知（当前仅清理过期订阅）。
func (server *Server) serviceSubscriptions(sig chan interface{}) {
	select {
	case subscriptionsValue := <-sig:
		_ = subscriptionsValue
	default:
	}
	now := time.Now()
	server.mu.Lock()
	for recordID, sub := range server.subs {
		if now.After(sub.ExpiresAt) {
			delete(server.subs, recordID)
		}
	}
	server.mu.Unlock()
}

// snapshotSessions 返回会话快照。
func (server *Server) snapshotSessions() []LiveSession {
	keys := server.registry.Keys()
	out := make([]LiveSession, 0, len(keys))
	for _, sessionsValue := range keys {
		if ls, ok := server.registry.Get(sessionsValue); ok {
			out = append(out, *ls)
		}
	}
	return out
}

// isRegistered 判断设备是否在线注册。
func (server *Server) isRegistered(deviceID string) bool {
	server.mu.RLock()
	defer server.mu.RUnlock()
	registeredItem, ok := server.devices[deviceID]
	return ok && registeredItem.Registered
}

// cascadeClients 返回级联客户端快照。
func (server *Server) cascadeClients() []*CascadeClient {
	server.mu.RLock()
	defer server.mu.RUnlock()
	out := make([]*CascadeClient, len(server.cascade))
	copy(out, server.cascade)
	return out
}

func maxInt(count, currentCount int) int {
	if count > currentCount {
		return count
	}
	return currentCount
}

var _ = net.SplitHostPort
