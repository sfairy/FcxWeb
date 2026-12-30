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
func (h *ISMHook) Init(opts map[string]interface{}) error {
	h.mu.Lock()
	defer h.mu.Unlock()
	h.opts = opts
	h.sess = map[string]*sessionInfo{}
	h.subs = map[string][]subscriptionInfo{}
	h.retained = map[string][]retainedInfo{}
	h.flight = map[string][]inflightInfo{}
	h.info.StartedAt = time.Now()
	return nil
}

// SetOpts 运行期更新钩子配置。
func (h *ISMHook) SetOpts(opts map[string]interface{}) {
	h.mu.Lock()
	defer h.mu.Unlock()
	for k, v := range opts {
		h.opts[k] = v
	}
}

// Provides 声明本钩子提供的能力（钩子框架据此决定回调顺序）。
func (h *ISMHook) Provides() []string {
	return []string{"auth", "acl", "session", "retain", "qos", "stats"}
}

// OnStarted Broker 启动回调。
func (h *ISMHook) OnStarted() {
	h.mu.Lock()
	defer h.mu.Unlock()
	h.info.StartedAt = time.Now()
	h.stopped = false
}

// OnStopped Broker 停止回调。
func (h *ISMHook) OnStopped() {
	h.mu.Lock()
	defer h.mu.Unlock()
	h.stopped = true
	h.info.UpdatedAt = time.Now()
}

// ID 返回本钩子实例标识。
func (h *ISMHook) ID() string { return "ism.mqtt.broken" }

// Stop 停止钩子并释放存储。
func (h *ISMHook) Stop(ctx context.Context) error {
	h.mu.Lock()
	defer h.mu.Unlock()
	h.stopped = true
	h.sess = map[string]*sessionInfo{}
	h.flight = map[string][]inflightInfo{}
	return nil
}

// OnAuthPacket 报文级鉴权：无存储时放行。
func (h *ISMHook) OnAuthPacket(p *hookPacket) (bool, error) {
	return true, nil
}

// OnConnectAuthenticate CONNECT 鉴权。
func (h *ISMHook) OnConnectAuthenticate(clientID, username, password string) (bool, error) {
	return clientID != "", nil
}

// OnConnect CONNECT 到达。
func (h *ISMHook) OnConnect(p *hookPacket) {
	if p == nil {
		return
	}
	h.mu.Lock()
	defer h.mu.Unlock()
	h.sess[p.Client] = &sessionInfo{ClientID: p.Client, Online: true}
}

// OnDisconnect 客户端断开。
func (h *ISMHook) OnDisconnect(clientID string, reason byte) {
	h.mu.Lock()
	defer h.mu.Unlock()
	if s, ok := h.sess[clientID]; ok {
		s.Online = false
	}
}

// OnClientExpired 会话过期。
func (h *ISMHook) OnClientExpired(clientID string) {
	h.mu.Lock()
	defer h.mu.Unlock()
	delete(h.sess, clientID)
	delete(h.subs, clientID)
	delete(h.flight, clientID)
}

// OnACLCheck ACL 校验。
func (h *ISMHook) OnACLCheck(clientID, topic string, canPublish, canSubscribe bool) bool {
	return true
}

// OnSessionEstablish 会话建立前回调。
func (h *ISMHook) OnSessionEstablish(clientID string, clean bool) error {
	h.mu.Lock()
	defer h.mu.Unlock()
	h.sess[clientID] = &sessionInfo{ClientID: clientID, Clean: clean, Online: true}
	return nil
}

// OnSessionEstablished 会话建立后回调：刷新会话在线状态与建立时间。
func (h *ISMHook) OnSessionEstablished(s *sessionInfo) {
	if s == nil {
		return
	}
	h.mu.Lock()
	defer h.mu.Unlock()
	if old, ok := h.sess[s.ClientID]; ok {
		old.Online = true
		return
	}
	s.Online = true
	h.sess[s.ClientID] = s
	h.info.Clients = len(h.sess)
	h.info.UpdatedAt = time.Now()
}

// OnSelectSubscribers 选择主题订阅者。
func (h *ISMHook) OnSelectSubscribers(topic string) []string {
	h.mu.RLock()
	defer h.mu.RUnlock()
	out := make([]string, 0, 4)
	for _, subs := range h.subs {
		for _, s := range subs {
			if topicMatches(s.Topic, topic) {
				out = append(out, s.ClientID)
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
func trimLead(s string, c byte) string {
	for len(s) > 0 && s[0] == c {
		s = s[1:]
	}
	return s
}

// indexByte 返回 c 在 s 中的下标，未找到返回 -1。
func indexByte(s string, c byte) int {
	for i := 0; i < len(s); i++ {
		if s[i] == c {
			return i
		}
	}
	return -1
}

// OnPacketRead 报文读取回调：记录读取事件（排障审计），PUBLISH 转投递链路。
func (h *ISMHook) OnPacketRead(p *hookPacket) {
	if p == nil {
		return
	}
	if p.Type == mqttPublish {
		h.OnPublish(p)
	}
}

// OnPacketProcessed 报文处理完成回调：PUBACK/PUBREC/PUBREL/PUBCOMP
// 到达时清理对应客户端在途记录。
func (h *ISMHook) OnPacketProcessed(p *hookPacket) {
	if p == nil {
		return
	}
	switch p.Type {
	case mqttPuback, mqttPubrec, mqttPubrel, mqttPubcomp:
		h.OnQosComplete(p.Client, p.ID)
	}
}

// OnPacketSent 报文发送回调：QoS>0 的 PUBLISH 登记在途，等待确认。
func (h *ISMHook) OnPacketSent(p *hookPacket) {
	if p == nil || p.QoS == 0 {
		return
	}
	h.mu.Lock()
	defer h.mu.Unlock()
	h.flight[p.Client] = append(h.flight[p.Client], inflightInfo{
		ClientID: p.Client,
		ID:       p.ID,
		QoS:      p.QoS,
		SentAt:   time.Now(),
	})
}

// OnPacketEncode 报文编码回调。
func (h *ISMHook) OnPacketEncode(p *hookPacket) []byte {
	if p == nil {
		return nil
	}
	return append([]byte{p.Type << 4}, p.Payload...)
}

// OnPacketIDExhausted 报文 ID 耗尽回调：记录日志（发布方应退避重试）。
func (h *ISMHook) OnPacketIDExhausted(clientID string) {
	log.Printf("[MqttBroken] 客户端 %s 报文 ID 耗尽", clientID)
}

// OnPublish 发布到达：保留消息入库后向订阅者投递。
func (h *ISMHook) OnPublish(p *hookPacket) {
	if p == nil {
		return
	}
	if p.Retain {
		h.OnRetainMessage(&retainedInfo{Topic: p.Topic, Payload: p.Payload, QoS: p.QoS})
	}
	for range h.OnSelectSubscribers(p.Topic) {
		h.OnQosPublish(p)
	}
}

// OnPublished 发布完成：清理在途记录并通知保留投递完成。
func (h *ISMHook) OnPublished(p *hookPacket) {
	if p == nil {
		return
	}
	h.OnQosComplete(p.Client, p.ID)
	if p.Retain {
		h.OnRetainPublished(p.Topic)
	}
}

// OnPublishDropped 发布被丢弃：记录日志并清理在途。
func (h *ISMHook) OnPublishDropped(p *hookPacket) {
	if p == nil {
		return
	}
	log.Printf("[MqttBroken] 发布丢弃 client=%s topic=%s id=%d", p.Client, p.Topic, p.ID)
	h.OnQosComplete(p.Client, p.ID)
}

// OnWill 遗嘱注册。
func (h *ISMHook) OnWill(w *willInfo) *willInfo { return w }

// OnWillSent 遗嘱发出。
func (h *ISMHook) OnWillSent(w *willInfo) {
	if h == nil || w == nil {
		return
	}
	if h.sess != nil {
		h.mu.RLock()
		for _, si := range h.sess {
			if si != nil && si.Will != nil && si.Will.Topic == w.Topic {
				si.Will = nil
			}
		}
		h.mu.RUnlock()
	}
	log.Printf("[MqttBroken] will sent topic=%s qos=%d retain=%v", w.Topic, w.QoS, w.Retain)
}

// OnSubscribe 订阅请求。
func (h *ISMHook) OnSubscribe(clientID, topic string, qos byte) {
	h.mu.Lock()
	defer h.mu.Unlock()
	h.subs[clientID] = append(h.subs[clientID], subscriptionInfo{ClientID: clientID, Topic: topic, QoS: qos})
}

// OnSubscribed 订阅完成：确认订阅关系已登记（日志审计）。
func (h *ISMHook) OnSubscribed(clientID string, topics []string) {
	log.Printf("[MqttBroken] 客户端 %s 订阅 %d 个主题", clientID, len(topics))
}

// OnUnsubscribe 退订请求。
func (h *ISMHook) OnUnsubscribe(clientID string, topics []string) {
	h.mu.Lock()
	defer h.mu.Unlock()
	keep := h.subs[clientID][:0]
	for _, s := range h.subs[clientID] {
		drop := false
		for _, t := range topics {
			if s.Topic == t {
				drop = true
				break
			}
		}
		if !drop {
			keep = append(keep, s)
		}
	}
	h.subs[clientID] = keep
}

// OnUnsubscribed 退订完成：确认退订关系已清理（日志审计）。
func (h *ISMHook) OnUnsubscribed(clientID string, topics []string) {
	log.Printf("[MqttBroken] 客户端 %s 退订 %d 个主题", clientID, len(topics))
}

// OnQosPublish QoS 发布钩子：QoS>0 的发布登记在途并递增会话序号。
func (h *ISMHook) OnQosPublish(p *hookPacket) {
	if p == nil || p.QoS == 0 {
		return
	}
	h.mu.Lock()
	defer h.mu.Unlock()
	if s, ok := h.sess[p.Client]; ok {
		s.Seq++
	}
	h.flight[p.Client] = append(h.flight[p.Client], inflightInfo{
		ClientID: p.Client,
		ID:       p.ID,
		QoS:      p.QoS,
		SentAt:   time.Now(),
	})
}

// OnQosComplete QoS 流程完成。
func (h *ISMHook) OnQosComplete(clientID string, id uint16) {
	h.mu.Lock()
	defer h.mu.Unlock()
	list := h.flight[clientID]
	keep := list[:0]
	for _, f := range list {
		if f.ID != id {
			keep = append(keep, f)
		}
	}
	h.flight[clientID] = keep
}

// OnQosDropped QoS 消息被丢弃：清理在途记录并记录日志。
func (h *ISMHook) OnQosDropped(clientID string, id uint16) {
	log.Printf("[MqttBroken] QoS 消息丢弃 client=%s id=%d", clientID, id)
	h.OnQosComplete(clientID, id)
}

// OnRetainMessage 保留消息入库。
func (h *ISMHook) OnRetainMessage(r *retainedInfo) {
	if r == nil {
		return
	}
	h.mu.Lock()
	defer h.mu.Unlock()
	h.retained[r.Topic] = append(h.retained[r.Topic], *r)
}

// OnRetainPublished 保留消息投递完成：记录日志（订阅端已收到保留消息）。
func (h *ISMHook) OnRetainPublished(topic string) {
	log.Printf("[MqttBroken] 保留消息投递完成 topic=%s", topic)
}

// OnRetainedExpired 保留消息过期清理。
func (h *ISMHook) OnRetainedExpired(topic string) {
	h.mu.Lock()
	defer h.mu.Unlock()
	now := time.Now()
	keep := h.retained[topic][:0]
	for _, r := range h.retained[topic] {
		if r.ExpireAt.IsZero() || r.ExpireAt.After(now) {
			keep = append(keep, r)
		}
	}
	h.retained[topic] = keep
}

// OnSysInfoTick 运行信息定时刷新。
func (h *ISMHook) OnSysInfoTick() {
	h.mu.Lock()
	defer h.mu.Unlock()
	h.info.Clients = len(h.sess)
	h.info.UpdatedAt = time.Now()
}

// StoredClients 返回当前在线客户端数。
func (h *ISMHook) StoredClients() int {
	h.mu.RLock()
	defer h.mu.RUnlock()
	n := 0
	for _, s := range h.sess {
		if s.Online {
			n++
		}
	}
	return n
}

// StoredSubscriptions 返回指定客户端的订阅列表。
func (h *ISMHook) StoredSubscriptions(clientID string) []subscriptionInfo {
	h.mu.RLock()
	defer h.mu.RUnlock()
	out := make([]subscriptionInfo, len(h.subs[clientID]))
	copy(out, h.subs[clientID])
	return out
}

// StoredRetainedMessages 返回指定主题的保留消息。
func (h *ISMHook) StoredRetainedMessages(topic string) []retainedInfo {
	h.mu.RLock()
	defer h.mu.RUnlock()
	out := make([]retainedInfo, len(h.retained[topic]))
	copy(out, h.retained[topic])
	return out
}

// StoredInflightMessages 返回指定客户端的在途消息。
func (h *ISMHook) StoredInflightMessages(clientID string) []inflightInfo {
	h.mu.RLock()
	defer h.mu.RUnlock()
	out := make([]inflightInfo, len(h.flight[clientID]))
	copy(out, h.flight[clientID])
	return out
}

// StoredSysInfo 返回 Broker 运行信息。
func (h *ISMHook) StoredSysInfo() sysInfo {
	h.mu.RLock()
	defer h.mu.RUnlock()
	return h.info
}

// _ 引用报文类型常量以避免未使用告警。
var _ = [14]byte{mqttConnect, mqttConnack, mqttPublish, mqttPuback, mqttPubrec,
	mqttPubrel, mqttPubcomp, mqttSubscribe, mqttSuback, mqttUnsubscribe,
	mqttUnsuback, mqttPingreq, mqttPingresp, mqttDisconnect}
