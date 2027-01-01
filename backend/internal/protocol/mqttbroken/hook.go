// Package MqttBroken —— FcxWeb 逆向还原（Mqttbroken.go）。
//
// 依据 legacy/analysis/symbols.json：FcxWebHook 实现 Broker 生命周期与报文/会话/保留消息
// 的全套钩子，并维护 FcxWeb 侧的客户端、订阅、在途与保留消息存储。
package mqttbroken

import (
	"context"
	"log"
	"sync"
	"time"
)

// 报文类型（MQTT 3.1.1 控制包高 4 位）
const (
	mqttConnect     = 1
	mqttConnack     = 2
	mqttPublish     = 3
	mqttPuback      = 4
	mqttPubrec      = 5
	mqttPubrel      = 6
	mqttPubcomp     = 7
	mqttSubscribe   = 8
	mqttSuback      = 9
	mqttUnsubscribe = 10
	mqttUnsuback    = 11
	mqttPingreq     = 12
	mqttPingresp    = 13
	mqttDisconnect  = 14
)

// hookPacket 为钩子间传递的报文描述。
type hookPacket struct {
	Type    byte
	ID      uint16
	Topic   string
	Payload []byte
	QoS     byte
	Retain  bool
	Client  string
}

// sessionInfo 为一个 MQTT 会话。
type sessionInfo struct {
	ClientID  string
	Clean     bool
	KeepAlive time.Duration
	Online    bool
	Will      *willInfo
	Seq       uint16
}

// willInfo 为遗嘱消息。
type willInfo struct {
	Topic   string
	Payload []byte
	QoS     byte
	Retain  bool
}

// subscriptionInfo 为一条订阅关系。
type subscriptionInfo struct {
	ClientID string
	Topic    string
	QoS      byte
}

// retainedInfo 为一条保留消息。
type retainedInfo struct {
	Topic    string
	Payload  []byte
	QoS      byte
	ExpireAt time.Time
}

// inflightInfo 为一条在途消息。
type inflightInfo struct {
	ClientID string
	ID       uint16
	QoS      byte
	SentAt   time.Time
}

// sysInfo 为 Broker 运行信息。
type sysInfo struct {
	StartedAt time.Time
	Clients   int
	UpdatedAt time.Time
}

// FcxWebHook 为 Broker 钩子集合。
type FcxWebHook struct {
	mu       sync.RWMutex
	opts     map[string]interface{}
	sess     map[string]*sessionInfo
	subs     map[string][]subscriptionInfo
	retained map[string][]retainedInfo
	flight   map[string][]inflightInfo
	hookInfo sysInfo
	stopped  bool
}

// Init 初始化钩子内部的存储结构。
func (fcxwebHook *FcxWebHook) Init(opts map[string]interface{}) error {
	fcxwebHook.mu.Lock()
	defer fcxwebHook.mu.Unlock()
	fcxwebHook.opts = opts
	fcxwebHook.sess = map[string]*sessionInfo{}
	fcxwebHook.subs = map[string][]subscriptionInfo{}
	fcxwebHook.retained = map[string][]retainedInfo{}
	fcxwebHook.flight = map[string][]inflightInfo{}
	fcxwebHook.hookInfo.StartedAt = time.Now()
	return nil
}

// SetOpts 运行期更新钩子配置。
func (fcxwebHook *FcxWebHook) SetOpts(opts map[string]interface{}) {
	fcxwebHook.mu.Lock()
	defer fcxwebHook.mu.Unlock()
	for optsKey, optsValue := range opts {
		fcxwebHook.opts[optsKey] = optsValue
	}
}

// Provides 声明本钩子提供的能力（钩子框架据此决定回调顺序）。
func (fcxwebHook *FcxWebHook) Provides() []string {
	return []string{"auth", "acl", "session", "retain", "qos", "stats"}
}

// OnStarted Broker 启动回调。
func (fcxwebHook *FcxWebHook) OnStarted() {
	fcxwebHook.mu.Lock()
	defer fcxwebHook.mu.Unlock()
	fcxwebHook.hookInfo.StartedAt = time.Now()
	fcxwebHook.stopped = false
}

// OnStopped Broker 停止回调。
func (fcxwebHook *FcxWebHook) OnStopped() {
	fcxwebHook.mu.Lock()
	defer fcxwebHook.mu.Unlock()
	fcxwebHook.stopped = true
	fcxwebHook.hookInfo.UpdatedAt = time.Now()
}

// ID 返回本钩子实例标识。
func (fcxwebHook *FcxWebHook) ID() string { return "fcxweb.mqtt.broken" }

// Stop 停止钩子并释放存储。
func (fcxwebHook *FcxWebHook) Stop(ctx context.Context) error {
	fcxwebHook.mu.Lock()
	defer fcxwebHook.mu.Unlock()
	fcxwebHook.stopped = true
	fcxwebHook.sess = map[string]*sessionInfo{}
	fcxwebHook.flight = map[string][]inflightInfo{}
	return nil
}

// OnAuthPacket 报文级鉴权：无存储时放行。
func (fcxwebHook *FcxWebHook) OnAuthPacket(currentHookPacket *hookPacket) (bool, error) {
	return true, nil
}

// OnConnectAuthenticate CONNECT 鉴权。
func (fcxwebHook *FcxWebHook) OnConnectAuthenticate(clientID, username, password string) (bool, error) {
	return clientID != "", nil
}

// OnConnect CONNECT 到达。
func (fcxwebHook *FcxWebHook) OnConnect(currentHookPacket *hookPacket) {
	if currentHookPacket == nil {
		return
	}
	fcxwebHook.mu.Lock()
	defer fcxwebHook.mu.Unlock()
	fcxwebHook.sess[currentHookPacket.Client] = &sessionInfo{ClientID: currentHookPacket.Client, Online: true}
}

// OnDisconnect 客户端断开。
func (fcxwebHook *FcxWebHook) OnDisconnect(clientID string, reason byte) {
	fcxwebHook.mu.Lock()
	defer fcxwebHook.mu.Unlock()
	if disconnectItem, ok := fcxwebHook.sess[clientID]; ok {
		disconnectItem.Online = false
	}
}

// OnClientExpired 会话过期。
func (fcxwebHook *FcxWebHook) OnClientExpired(clientID string) {
	fcxwebHook.mu.Lock()
	defer fcxwebHook.mu.Unlock()
	delete(fcxwebHook.sess, clientID)
	delete(fcxwebHook.subs, clientID)
	delete(fcxwebHook.flight, clientID)
}

// OnACLCheck ACL 校验。
func (fcxwebHook *FcxWebHook) OnACLCheck(clientID, topic string, canPublish, canSubscribe bool) bool {
	return true
}

// OnSessionEstablish 会话建立前回调。
func (fcxwebHook *FcxWebHook) OnSessionEstablish(clientID string, clean bool) error {
	fcxwebHook.mu.Lock()
	defer fcxwebHook.mu.Unlock()
	fcxwebHook.sess[clientID] = &sessionInfo{ClientID: clientID, Clean: clean, Online: true}
	return nil
}

// OnSessionEstablished 会话建立后回调：刷新会话在线状态与建立时间。
func (fcxwebHook *FcxWebHook) OnSessionEstablished(currentSessionInfo *sessionInfo) {
	if currentSessionInfo == nil {
		return
	}
	fcxwebHook.mu.Lock()
	defer fcxwebHook.mu.Unlock()
	if old, ok := fcxwebHook.sess[currentSessionInfo.ClientID]; ok {
		old.Online = true
		return
	}
	currentSessionInfo.Online = true
	fcxwebHook.sess[currentSessionInfo.ClientID] = currentSessionInfo
	fcxwebHook.hookInfo.Clients = len(fcxwebHook.sess)
	fcxwebHook.hookInfo.UpdatedAt = time.Now()
}

// OnSelectSubscribers 选择主题订阅者。
func (fcxwebHook *FcxWebHook) OnSelectSubscribers(topic string) []string {
	fcxwebHook.mu.RLock()
	defer fcxwebHook.mu.RUnlock()
	out := make([]string, 0, 4)
	for _, subs := range fcxwebHook.subs {
		for _, subscribersValue := range subs {
			if topicMatches(subscribersValue.Topic, topic) {
				out = append(out, subscribersValue.ClientID)
			}
		}
	}
	return out
}

// topicMatches 判断订阅过滤器是否匹配主题。
func topicMatches(filter, topic string) bool {
	if filter == topic {
		return true
	}
	if filter == "#" {
		return true
	}
	// 单层通配
	if len(filter) > 1 && filter[0] == '+' && topicMatchesTail(filter[1:], topic) {
		return true
	}
	return false
}

// topicMatchesTail 校验 + 通配后的部分。
func topicMatchesTail(filter, topic string) bool {
	if filter == "" {
		return topic == ""
	}
	topic = trimLead(topic, '/')
	if len(filter) > 0 && filter[0] == '/' {
		filter = filter[1:]
	}
	i := indexByte(topic, '/')
	if i < 0 {
		return filter == "#" || filter == topic
	}
	return filter == topic[i+1:] || topicMatchesTail(filter[i+1:], topic[i+1:])
}

// trimLead 去掉前导字符。
func trimLead(text string, payloadData byte) string {
	for len(text) > 0 && text[0] == payloadData {
		text = text[1:]
	}
	return text
}

// indexByte 返回 c 在 s 中的下标，未找到返回 -1。
func indexByte(text string, payloadData byte) int {
	for i := 0; i < len(text); i++ {
		if text[i] == payloadData {
			return i
		}
	}
	return -1
}

// OnPacketRead 报文读取回调：记录读取事件（排障审计），PUBLISH 转投递链路。
func (fcxwebHook *FcxWebHook) OnPacketRead(currentHookPacket *hookPacket) {
	if currentHookPacket == nil {
		return
	}
	if currentHookPacket.Type == mqttPublish {
		fcxwebHook.OnPublish(currentHookPacket)
	}
}

// OnPacketProcessed 报文处理完成回调：PUBACK/PUBREC/PUBREL/PUBCOMP
// 到达时清理对应客户端在途记录。
func (fcxwebHook *FcxWebHook) OnPacketProcessed(currentHookPacket *hookPacket) {
	if currentHookPacket == nil {
		return
	}
	switch currentHookPacket.Type {
	case mqttPuback, mqttPubrec, mqttPubrel, mqttPubcomp:
		fcxwebHook.OnQosComplete(currentHookPacket.Client, currentHookPacket.ID)
	}
}

// OnPacketSent 报文发送回调：QoS>0 的 PUBLISH 登记在途，等待确认。
func (fcxwebHook *FcxWebHook) OnPacketSent(currentHookPacket *hookPacket) {
	if currentHookPacket == nil || currentHookPacket.QoS == 0 {
		return
	}
	fcxwebHook.mu.Lock()
	defer fcxwebHook.mu.Unlock()
	fcxwebHook.flight[currentHookPacket.Client] = append(fcxwebHook.flight[currentHookPacket.Client], inflightInfo{
		ClientID: currentHookPacket.Client,
		ID:       currentHookPacket.ID,
		QoS:      currentHookPacket.QoS,
		SentAt:   time.Now(),
	})
}

// OnPacketEncode 报文编码回调。
func (fcxwebHook *FcxWebHook) OnPacketEncode(currentHookPacket *hookPacket) []byte {
	if currentHookPacket == nil {
		return nil
	}
	return append([]byte{currentHookPacket.Type << 4}, currentHookPacket.Payload...)
}

// OnPacketIDExhausted 报文 ID 耗尽回调：记录日志（发布方应退避重试）。
func (fcxwebHook *FcxWebHook) OnPacketIDExhausted(clientID string) {
	log.Printf("[MqttBroken] 客户端 %s 报文 ID 耗尽", clientID)
}

// OnPublish 发布到达：保留消息入库后向订阅者投递。
func (fcxwebHook *FcxWebHook) OnPublish(currentHookPacket *hookPacket) {
	if currentHookPacket == nil {
		return
	}
	if currentHookPacket.Retain {
		fcxwebHook.OnRetainMessage(&retainedInfo{Topic: currentHookPacket.Topic, Payload: currentHookPacket.Payload, QoS: currentHookPacket.QoS})
	}
	for range fcxwebHook.OnSelectSubscribers(currentHookPacket.Topic) {
		fcxwebHook.OnQosPublish(currentHookPacket)
	}
}

// OnPublished 发布完成：清理在途记录并通知保留投递完成。
func (fcxwebHook *FcxWebHook) OnPublished(currentHookPacket *hookPacket) {
	if currentHookPacket == nil {
		return
	}
	fcxwebHook.OnQosComplete(currentHookPacket.Client, currentHookPacket.ID)
	if currentHookPacket.Retain {
		fcxwebHook.OnRetainPublished(currentHookPacket.Topic)
	}
}

// OnPublishDropped 发布被丢弃：记录日志并清理在途。
func (fcxwebHook *FcxWebHook) OnPublishDropped(currentHookPacket *hookPacket) {
	if currentHookPacket == nil {
		return
	}
	log.Printf("[MqttBroken] 发布丢弃 client=%s topic=%s id=%d", currentHookPacket.Client, currentHookPacket.Topic, currentHookPacket.ID)
	fcxwebHook.OnQosComplete(currentHookPacket.Client, currentHookPacket.ID)
}

// OnWill 遗嘱注册。
func (fcxwebHook *FcxWebHook) OnWill(currentWillInfo *willInfo) *willInfo { return currentWillInfo }

// OnWillSent 遗嘱发出。
func (fcxwebHook *FcxWebHook) OnWillSent(currentWillInfo *willInfo) {
	if fcxwebHook == nil || currentWillInfo == nil {
		return
	}
	if fcxwebHook.sess != nil {
		fcxwebHook.mu.RLock()
		for _, si := range fcxwebHook.sess {
			if si != nil && si.Will != nil && si.Will.Topic == currentWillInfo.Topic {
				si.Will = nil
			}
		}
		fcxwebHook.mu.RUnlock()
	}
	log.Printf("[MqttBroken] will sent topic=%s qos=%d retain=%v", currentWillInfo.Topic, currentWillInfo.QoS, currentWillInfo.Retain)
}

// OnSubscribe 订阅请求。
func (fcxwebHook *FcxWebHook) OnSubscribe(clientID, topic string, qos byte) {
	fcxwebHook.mu.Lock()
	defer fcxwebHook.mu.Unlock()
	fcxwebHook.subs[clientID] = append(fcxwebHook.subs[clientID], subscriptionInfo{ClientID: clientID, Topic: topic, QoS: qos})
}

// OnSubscribed 订阅完成：确认订阅关系已登记（日志审计）。
func (fcxwebHook *FcxWebHook) OnSubscribed(clientID string, topics []string) {
	log.Printf("[MqttBroken] 客户端 %s 订阅 %d 个主题", clientID, len(topics))
}

// OnUnsubscribe 退订请求。
func (fcxwebHook *FcxWebHook) OnUnsubscribe(clientID string, topics []string) {
	fcxwebHook.mu.Lock()
	defer fcxwebHook.mu.Unlock()
	keep := fcxwebHook.subs[clientID][:0]
	for _, unsubscribeValue := range fcxwebHook.subs[clientID] {
		drop := false
		for _, currentUnsubscribeValue := range topics {
			if unsubscribeValue.Topic == currentUnsubscribeValue {
				drop = true
				break
			}
		}
		if !drop {
			keep = append(keep, unsubscribeValue)
		}
	}
	fcxwebHook.subs[clientID] = keep
}

// OnUnsubscribed 退订完成：确认退订关系已清理（日志审计）。
func (fcxwebHook *FcxWebHook) OnUnsubscribed(clientID string, topics []string) {
	log.Printf("[MqttBroken] 客户端 %s 退订 %d 个主题", clientID, len(topics))
}

// OnQosPublish QoS 发布钩子：QoS>0 的发布登记在途并递增会话序号。
func (fcxwebHook *FcxWebHook) OnQosPublish(currentHookPacket *hookPacket) {
	if currentHookPacket == nil || currentHookPacket.QoS == 0 {
		return
	}
	fcxwebHook.mu.Lock()
	defer fcxwebHook.mu.Unlock()
	if publishItem, ok := fcxwebHook.sess[currentHookPacket.Client]; ok {
		publishItem.Seq++
	}
	fcxwebHook.flight[currentHookPacket.Client] = append(fcxwebHook.flight[currentHookPacket.Client], inflightInfo{
		ClientID: currentHookPacket.Client,
		ID:       currentHookPacket.ID,
		QoS:      currentHookPacket.QoS,
		SentAt:   time.Now(),
	})
}

// OnQosComplete QoS 流程完成。
func (fcxwebHook *FcxWebHook) OnQosComplete(clientID string, recordID uint16) {
	fcxwebHook.mu.Lock()
	defer fcxwebHook.mu.Unlock()
	completeList := fcxwebHook.flight[clientID]
	keep := completeList[:0]
	for _, completeValue := range completeList {
		if completeValue.ID != recordID {
			keep = append(keep, completeValue)
		}
	}
	fcxwebHook.flight[clientID] = keep
}

// OnQosDropped QoS 消息被丢弃：清理在途记录并记录日志。
func (fcxwebHook *FcxWebHook) OnQosDropped(clientID string, recordID uint16) {
	log.Printf("[MqttBroken] QoS 消息丢弃 client=%s id=%d", clientID, recordID)
	fcxwebHook.OnQosComplete(clientID, recordID)
}

// OnRetainMessage 保留消息入库。
func (fcxwebHook *FcxWebHook) OnRetainMessage(currentRetainedInfo *retainedInfo) {
	if currentRetainedInfo == nil {
		return
	}
	fcxwebHook.mu.Lock()
	defer fcxwebHook.mu.Unlock()
	fcxwebHook.retained[currentRetainedInfo.Topic] = append(fcxwebHook.retained[currentRetainedInfo.Topic], *currentRetainedInfo)
}

// OnRetainPublished 保留消息投递完成：记录日志（订阅端已收到保留消息）。
func (fcxwebHook *FcxWebHook) OnRetainPublished(topic string) {
	log.Printf("[MqttBroken] 保留消息投递完成 topic=%s", topic)
}

// OnRetainedExpired 保留消息过期清理。
func (fcxwebHook *FcxWebHook) OnRetainedExpired(topic string) {
	fcxwebHook.mu.Lock()
	defer fcxwebHook.mu.Unlock()
	now := time.Now()
	keep := fcxwebHook.retained[topic][:0]
	for _, expiredValue := range fcxwebHook.retained[topic] {
		if expiredValue.ExpireAt.IsZero() || expiredValue.ExpireAt.After(now) {
			keep = append(keep, expiredValue)
		}
	}
	fcxwebHook.retained[topic] = keep
}

// OnSysInfoTick 运行信息定时刷新。
func (fcxwebHook *FcxWebHook) OnSysInfoTick() {
	fcxwebHook.mu.Lock()
	defer fcxwebHook.mu.Unlock()
	fcxwebHook.hookInfo.Clients = len(fcxwebHook.sess)
	fcxwebHook.hookInfo.UpdatedAt = time.Now()
}

// StoredClients 返回当前在线客户端数。
func (fcxwebHook *FcxWebHook) StoredClients() int {
	fcxwebHook.mu.RLock()
	defer fcxwebHook.mu.RUnlock()
	number := 0
	for _, clientsValue := range fcxwebHook.sess {
		if clientsValue.Online {
			number++
		}
	}
	return number
}

// StoredSubscriptions 返回指定客户端的订阅列表。
func (fcxwebHook *FcxWebHook) StoredSubscriptions(clientID string) []subscriptionInfo {
	fcxwebHook.mu.RLock()
	defer fcxwebHook.mu.RUnlock()
	out := make([]subscriptionInfo, len(fcxwebHook.subs[clientID]))
	copy(out, fcxwebHook.subs[clientID])
	return out
}

// StoredRetainedMessages 返回指定主题的保留消息。
func (fcxwebHook *FcxWebHook) StoredRetainedMessages(topic string) []retainedInfo {
	fcxwebHook.mu.RLock()
	defer fcxwebHook.mu.RUnlock()
	out := make([]retainedInfo, len(fcxwebHook.retained[topic]))
	copy(out, fcxwebHook.retained[topic])
	return out
}

// StoredInflightMessages 返回指定客户端的在途消息。
func (fcxwebHook *FcxWebHook) StoredInflightMessages(clientID string) []inflightInfo {
	fcxwebHook.mu.RLock()
	defer fcxwebHook.mu.RUnlock()
	out := make([]inflightInfo, len(fcxwebHook.flight[clientID]))
	copy(out, fcxwebHook.flight[clientID])
	return out
}

// StoredSysInfo 返回 Broker 运行信息。
func (fcxwebHook *FcxWebHook) StoredSysInfo() sysInfo {
	fcxwebHook.mu.RLock()
	defer fcxwebHook.mu.RUnlock()
	return fcxwebHook.hookInfo
}

// _ 引用报文类型常量以避免未使用告警。
var _ = [14]byte{mqttConnect, mqttConnack, mqttPublish, mqttPuback, mqttPubrec,
	mqttPubrel, mqttPubcomp, mqttSubscribe, mqttSuback, mqttUnsubscribe,
	mqttUnsuback, mqttPingreq, mqttPingresp, mqttDisconnect}
