// Package MqttBroken —— ISMServer 逆向还原（mqttbroken.go）。
//
// 依据 analysis/symbols.json：ISMHook 实现 Broker 生命周期与报文/会话/保留消息
// 的全套钩子，并维护 ISM 侧的客户端、订阅、在途与保留消息存储。
package MqttBroken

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

// ISMHook 为 Broker 钩子集合。
type ISMHook struct {
	mu       sync.RWMutex
	opts     map[string]interface{}
	sess     map[string]*sessionInfo
	subs     map[string][]subscriptionInfo
	retained map[string][]retainedInfo
	flight   map[string][]inflightInfo
	info     sysInfo
	stopped  bool
}

// Init 初始化钩子内部的存储结构。
func (iSMHook *ISMHook) Init(opts map[string]interface{}) error {
	iSMHook.mu.Lock()
	defer iSMHook.mu.Unlock()
	iSMHook.opts = opts
	iSMHook.sess = map[string]*sessionInfo{}
	iSMHook.subs = map[string][]subscriptionInfo{}
	iSMHook.retained = map[string][]retainedInfo{}
	iSMHook.flight = map[string][]inflightInfo{}
	iSMHook.info.StartedAt = time.Now()
	return nil
}

// SetOpts 运行期更新钩子配置。
func (iSMHook *ISMHook) SetOpts(opts map[string]interface{}) {
	iSMHook.mu.Lock()
	defer iSMHook.mu.Unlock()
	for key, value := range opts {
		iSMHook.opts[key] = value
	}
}

// Provides 声明本钩子提供的能力（钩子框架据此决定回调顺序）。
func (iSMHook *ISMHook) Provides() []string {
	return []string{"auth", "acl", "session", "retain", "qos", "stats"}
}

// OnStarted Broker 启动回调。
func (iSMHook *ISMHook) OnStarted() {
	iSMHook.mu.Lock()
	defer iSMHook.mu.Unlock()
	iSMHook.info.StartedAt = time.Now()
	iSMHook.stopped = false
}

// OnStopped Broker 停止回调。
func (iSMHook *ISMHook) OnStopped() {
	iSMHook.mu.Lock()
	defer iSMHook.mu.Unlock()
	iSMHook.stopped = true
	iSMHook.info.UpdatedAt = time.Now()
}

// ID 返回本钩子实例标识。
func (iSMHook *ISMHook) ID() string { return "ism.mqtt.broken" }

// Stop 停止钩子并释放存储。
func (iSMHook *ISMHook) Stop(ctx context.Context) error {
	iSMHook.mu.Lock()
	defer iSMHook.mu.Unlock()
	iSMHook.stopped = true
	iSMHook.sess = map[string]*sessionInfo{}
	iSMHook.flight = map[string][]inflightInfo{}
	return nil
}

// OnAuthPacket 报文级鉴权：无存储时放行。
func (iSMHook *ISMHook) OnAuthPacket(hookPacket2 *hookPacket) (bool, error) {
	return true, nil
}

// OnConnectAuthenticate CONNECT 鉴权。
func (iSMHook *ISMHook) OnConnectAuthenticate(clientID, username, password string) (bool, error) {
	return clientID != "", nil
}

// OnConnect CONNECT 到达。
func (iSMHook *ISMHook) OnConnect(hookPacket2 *hookPacket) {
	if hookPacket2 == nil {
		return
	}
	iSMHook.mu.Lock()
	defer iSMHook.mu.Unlock()
	iSMHook.sess[hookPacket2.Client] = &sessionInfo{ClientID: hookPacket2.Client, Online: true}
}

// OnDisconnect 客户端断开。
func (iSMHook *ISMHook) OnDisconnect(clientID string, reason byte) {
	iSMHook.mu.Lock()
	defer iSMHook.mu.Unlock()
	if item, ok := iSMHook.sess[clientID]; ok {
		item.Online = false
	}
}

// OnClientExpired 会话过期。
func (iSMHook *ISMHook) OnClientExpired(clientID string) {
	iSMHook.mu.Lock()
	defer iSMHook.mu.Unlock()
	delete(iSMHook.sess, clientID)
	delete(iSMHook.subs, clientID)
	delete(iSMHook.flight, clientID)
}

// OnACLCheck ACL 校验。
func (iSMHook *ISMHook) OnACLCheck(clientID, topic string, canPublish, canSubscribe bool) bool {
	return true
}

// OnSessionEstablish 会话建立前回调。
func (iSMHook *ISMHook) OnSessionEstablish(clientID string, clean bool) error {
	iSMHook.mu.Lock()
	defer iSMHook.mu.Unlock()
	iSMHook.sess[clientID] = &sessionInfo{ClientID: clientID, Clean: clean, Online: true}
	return nil
}

// OnSessionEstablished 会话建立后回调：刷新会话在线状态与建立时间。
func (iSMHook *ISMHook) OnSessionEstablished(sessionInfo2 *sessionInfo) {
	if sessionInfo2 == nil {
		return
	}
	iSMHook.mu.Lock()
	defer iSMHook.mu.Unlock()
	if old, ok := iSMHook.sess[sessionInfo2.ClientID]; ok {
		old.Online = true
		return
	}
	sessionInfo2.Online = true
	iSMHook.sess[sessionInfo2.ClientID] = sessionInfo2
	iSMHook.info.Clients = len(iSMHook.sess)
	iSMHook.info.UpdatedAt = time.Now()
}

// OnSelectSubscribers 选择主题订阅者。
func (iSMHook *ISMHook) OnSelectSubscribers(topic string) []string {
	iSMHook.mu.RLock()
	defer iSMHook.mu.RUnlock()
	out := make([]string, 0, 4)
	for _, subs := range iSMHook.subs {
		for _, value := range subs {
			if topicMatches(value.Topic, topic) {
				out = append(out, value.ClientID)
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
func trimLead(text string, data byte) string {
	for len(text) > 0 && text[0] == data {
		text = text[1:]
	}
	return text
}

// indexByte 返回 c 在 s 中的下标，未找到返回 -1。
func indexByte(text string, data byte) int {
	for i := 0; i < len(text); i++ {
		if text[i] == data {
			return i
		}
	}
	return -1
}

// OnPacketRead 报文读取回调：记录读取事件（排障审计），PUBLISH 转投递链路。
func (iSMHook *ISMHook) OnPacketRead(hookPacket2 *hookPacket) {
	if hookPacket2 == nil {
		return
	}
	if hookPacket2.Type == mqttPublish {
		iSMHook.OnPublish(hookPacket2)
	}
}

// OnPacketProcessed 报文处理完成回调：PUBACK/PUBREC/PUBREL/PUBCOMP
// 到达时清理对应客户端在途记录。
func (iSMHook *ISMHook) OnPacketProcessed(hookPacket2 *hookPacket) {
	if hookPacket2 == nil {
		return
	}
	switch hookPacket2.Type {
	case mqttPuback, mqttPubrec, mqttPubrel, mqttPubcomp:
		iSMHook.OnQosComplete(hookPacket2.Client, hookPacket2.ID)
	}
}

// OnPacketSent 报文发送回调：QoS>0 的 PUBLISH 登记在途，等待确认。
func (iSMHook *ISMHook) OnPacketSent(hookPacket2 *hookPacket) {
	if hookPacket2 == nil || hookPacket2.QoS == 0 {
		return
	}
	iSMHook.mu.Lock()
	defer iSMHook.mu.Unlock()
	iSMHook.flight[hookPacket2.Client] = append(iSMHook.flight[hookPacket2.Client], inflightInfo{
		ClientID: hookPacket2.Client,
		ID:       hookPacket2.ID,
		QoS:      hookPacket2.QoS,
		SentAt:   time.Now(),
	})
}

// OnPacketEncode 报文编码回调。
func (iSMHook *ISMHook) OnPacketEncode(hookPacket2 *hookPacket) []byte {
	if hookPacket2 == nil {
		return nil
	}
	return append([]byte{hookPacket2.Type << 4}, hookPacket2.Payload...)
}

// OnPacketIDExhausted 报文 ID 耗尽回调：记录日志（发布方应退避重试）。
func (iSMHook *ISMHook) OnPacketIDExhausted(clientID string) {
	log.Printf("[MqttBroken] 客户端 %s 报文 ID 耗尽", clientID)
}

// OnPublish 发布到达：保留消息入库后向订阅者投递。
func (iSMHook *ISMHook) OnPublish(hookPacket2 *hookPacket) {
	if hookPacket2 == nil {
		return
	}
	if hookPacket2.Retain {
		iSMHook.OnRetainMessage(&retainedInfo{Topic: hookPacket2.Topic, Payload: hookPacket2.Payload, QoS: hookPacket2.QoS})
	}
	for range iSMHook.OnSelectSubscribers(hookPacket2.Topic) {
		iSMHook.OnQosPublish(hookPacket2)
	}
}

// OnPublished 发布完成：清理在途记录并通知保留投递完成。
func (iSMHook *ISMHook) OnPublished(hookPacket2 *hookPacket) {
	if hookPacket2 == nil {
		return
	}
	iSMHook.OnQosComplete(hookPacket2.Client, hookPacket2.ID)
	if hookPacket2.Retain {
		iSMHook.OnRetainPublished(hookPacket2.Topic)
	}
}

// OnPublishDropped 发布被丢弃：记录日志并清理在途。
func (iSMHook *ISMHook) OnPublishDropped(hookPacket2 *hookPacket) {
	if hookPacket2 == nil {
		return
	}
	log.Printf("[MqttBroken] 发布丢弃 client=%s topic=%s id=%d", hookPacket2.Client, hookPacket2.Topic, hookPacket2.ID)
	iSMHook.OnQosComplete(hookPacket2.Client, hookPacket2.ID)
}

// OnWill 遗嘱注册。
func (iSMHook *ISMHook) OnWill(willInfo2 *willInfo) *willInfo { return willInfo2 }

// OnWillSent 遗嘱发出。
func (iSMHook *ISMHook) OnWillSent(willInfo2 *willInfo) {
	if iSMHook == nil || willInfo2 == nil {
		return
	}
	if iSMHook.sess != nil {
		iSMHook.mu.RLock()
		for _, si := range iSMHook.sess {
			if si != nil && si.Will != nil && si.Will.Topic == willInfo2.Topic {
				si.Will = nil
			}
		}
		iSMHook.mu.RUnlock()
	}
	log.Printf("[MqttBroken] will sent topic=%s qos=%d retain=%v", willInfo2.Topic, willInfo2.QoS, willInfo2.Retain)
}

// OnSubscribe 订阅请求。
func (iSMHook *ISMHook) OnSubscribe(clientID, topic string, qos byte) {
	iSMHook.mu.Lock()
	defer iSMHook.mu.Unlock()
	iSMHook.subs[clientID] = append(iSMHook.subs[clientID], subscriptionInfo{ClientID: clientID, Topic: topic, QoS: qos})
}

// OnSubscribed 订阅完成：确认订阅关系已登记（日志审计）。
func (iSMHook *ISMHook) OnSubscribed(clientID string, topics []string) {
	log.Printf("[MqttBroken] 客户端 %s 订阅 %d 个主题", clientID, len(topics))
}

// OnUnsubscribe 退订请求。
func (iSMHook *ISMHook) OnUnsubscribe(clientID string, topics []string) {
	iSMHook.mu.Lock()
	defer iSMHook.mu.Unlock()
	keep := iSMHook.subs[clientID][:0]
	for _, value := range iSMHook.subs[clientID] {
		drop := false
		for _, value2 := range topics {
			if value.Topic == value2 {
				drop = true
				break
			}
		}
		if !drop {
			keep = append(keep, value)
		}
	}
	iSMHook.subs[clientID] = keep
}

// OnUnsubscribed 退订完成：确认退订关系已清理（日志审计）。
func (iSMHook *ISMHook) OnUnsubscribed(clientID string, topics []string) {
	log.Printf("[MqttBroken] 客户端 %s 退订 %d 个主题", clientID, len(topics))
}

// OnQosPublish QoS 发布钩子：QoS>0 的发布登记在途并递增会话序号。
func (iSMHook *ISMHook) OnQosPublish(hookPacket2 *hookPacket) {
	if hookPacket2 == nil || hookPacket2.QoS == 0 {
		return
	}
	iSMHook.mu.Lock()
	defer iSMHook.mu.Unlock()
	if item, ok := iSMHook.sess[hookPacket2.Client]; ok {
		item.Seq++
	}
	iSMHook.flight[hookPacket2.Client] = append(iSMHook.flight[hookPacket2.Client], inflightInfo{
		ClientID: hookPacket2.Client,
		ID:       hookPacket2.ID,
		QoS:      hookPacket2.QoS,
		SentAt:   time.Now(),
	})
}

// OnQosComplete QoS 流程完成。
func (iSMHook *ISMHook) OnQosComplete(clientID string, id uint16) {
	iSMHook.mu.Lock()
	defer iSMHook.mu.Unlock()
	list := iSMHook.flight[clientID]
	keep := list[:0]
	for _, value := range list {
		if value.ID != id {
			keep = append(keep, value)
		}
	}
	iSMHook.flight[clientID] = keep
}

// OnQosDropped QoS 消息被丢弃：清理在途记录并记录日志。
func (iSMHook *ISMHook) OnQosDropped(clientID string, id uint16) {
	log.Printf("[MqttBroken] QoS 消息丢弃 client=%s id=%d", clientID, id)
	iSMHook.OnQosComplete(clientID, id)
}

// OnRetainMessage 保留消息入库。
func (iSMHook *ISMHook) OnRetainMessage(retainedInfo2 *retainedInfo) {
	if retainedInfo2 == nil {
		return
	}
	iSMHook.mu.Lock()
	defer iSMHook.mu.Unlock()
	iSMHook.retained[retainedInfo2.Topic] = append(iSMHook.retained[retainedInfo2.Topic], *retainedInfo2)
}

// OnRetainPublished 保留消息投递完成：记录日志（订阅端已收到保留消息）。
func (iSMHook *ISMHook) OnRetainPublished(topic string) {
	log.Printf("[MqttBroken] 保留消息投递完成 topic=%s", topic)
}

// OnRetainedExpired 保留消息过期清理。
func (iSMHook *ISMHook) OnRetainedExpired(topic string) {
	iSMHook.mu.Lock()
	defer iSMHook.mu.Unlock()
	now := time.Now()
	keep := iSMHook.retained[topic][:0]
	for _, value := range iSMHook.retained[topic] {
		if value.ExpireAt.IsZero() || value.ExpireAt.After(now) {
			keep = append(keep, value)
		}
	}
	iSMHook.retained[topic] = keep
}

// OnSysInfoTick 运行信息定时刷新。
func (iSMHook *ISMHook) OnSysInfoTick() {
	iSMHook.mu.Lock()
	defer iSMHook.mu.Unlock()
	iSMHook.info.Clients = len(iSMHook.sess)
	iSMHook.info.UpdatedAt = time.Now()
}

// StoredClients 返回当前在线客户端数。
func (iSMHook *ISMHook) StoredClients() int {
	iSMHook.mu.RLock()
	defer iSMHook.mu.RUnlock()
	number := 0
	for _, value := range iSMHook.sess {
		if value.Online {
			number++
		}
	}
	return number
}

// StoredSubscriptions 返回指定客户端的订阅列表。
func (iSMHook *ISMHook) StoredSubscriptions(clientID string) []subscriptionInfo {
	iSMHook.mu.RLock()
	defer iSMHook.mu.RUnlock()
	out := make([]subscriptionInfo, len(iSMHook.subs[clientID]))
	copy(out, iSMHook.subs[clientID])
	return out
}

// StoredRetainedMessages 返回指定主题的保留消息。
func (iSMHook *ISMHook) StoredRetainedMessages(topic string) []retainedInfo {
	iSMHook.mu.RLock()
	defer iSMHook.mu.RUnlock()
	out := make([]retainedInfo, len(iSMHook.retained[topic]))
	copy(out, iSMHook.retained[topic])
	return out
}

// StoredInflightMessages 返回指定客户端的在途消息。
func (iSMHook *ISMHook) StoredInflightMessages(clientID string) []inflightInfo {
	iSMHook.mu.RLock()
	defer iSMHook.mu.RUnlock()
	out := make([]inflightInfo, len(iSMHook.flight[clientID]))
	copy(out, iSMHook.flight[clientID])
	return out
}

// StoredSysInfo 返回 Broker 运行信息。
func (iSMHook *ISMHook) StoredSysInfo() sysInfo {
	iSMHook.mu.RLock()
	defer iSMHook.mu.RUnlock()
	return iSMHook.info
}

// _ 引用报文类型常量以避免未使用告警。
var _ = [14]byte{mqttConnect, mqttConnack, mqttPublish, mqttPuback, mqttPubrec,
	mqttPubrel, mqttPubcomp, mqttSubscribe, mqttSuback, mqttUnsubscribe,
	mqttUnsuback, mqttPingreq, mqttPingresp, mqttDisconnect}
