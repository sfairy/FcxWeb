package server

import (
	"context"
	"sync"
	"time"
)

// ServerConfig GB28181 服务端配置（SIP 信令 + 媒体端口段）。
type ServerConfig struct {
	SIPPort         int
	SIPID           string // 本级 SIP 国标编号
	SIPDomain       string
	Password        string // 注册鉴权密码
	MediaPortMin    int
	MediaPortMax    int
	KeepaliveGap    int // 心跳超时次数（默认 3）
	OfflineSeconds  int
	PersistPath     string
	TraceDir        string
	AutoPull        bool
	RecordServePort int
}

// ServerHooks 设备事件回调，供上层（流媒体/告警）挂载。
type ServerHooks struct {
	Alarm        func(deviceID string, alarmType string)
	Position     func(deviceID string, data string)
	StreamActive func(deviceID, channelID string, active bool)
	DeviceOnline func(deviceID string, online bool)
}

// DeviceInfo GB28181 前端设备或级联下级平台信息。
type DeviceInfo struct {
	ID            string
	Name          string
	Account       string
	Password      string
	Manufacturer  string
	Model         string
	Addr          string // 信令地址 ip:port
	Online        bool
	Registered    bool
	LastKeepalive time.Time
	Channels      map[string]*ChannelInfo
}

// ChannelInfo 视频通道。
type ChannelInfo struct {
	ID       string
	Name     string
	DeviceID string
	Status   string // OK/OFF
}

// LiveSession 一路点播/语音对讲会话。
type LiveSession struct {
	Key       string
	DeviceID  string
	ChannelID string
	Transport string // UDP/TCP
	LocalPort int
	PeerAddr  string
	SSRC      uint32
	CreatedAt time.Time
	cancel    context.CancelFunc
}

// Subscription 订阅（目录/移动位置/报警等）。
type Subscription struct {
	ID        string
	DeviceID  string
	Kind      string // Catalog/MobilePosition/MobileStatus/Alarm
	CallID    string
	FromTag   string
	ToTag     string
	ExpiresAt time.Time
}

// ControlPending 已下发未应答的控制信令（PTZ/设备控制）。
type ControlPending struct {
	Branch   string
	DeviceID string
	Kind     string
	SentAt   time.Time
}

// TalkLease 语音对讲租约。
type TalkLease struct {
	DeviceID  string
	CallID    string
	SSRC      uint32
	ExpiresAt time.Time
}

// StreamOptions 点播传输选项。
type StreamOptions struct {
	Transport string // UDP/TCP
	TCPMode   string // active/passive
}

// ServerHub 向内部订阅者广播设备/会话事件。
type ServerHub struct {
	mu   sync.Mutex
	subs map[string][]chan []byte
}

func newHub() *ServerHub {
	return &ServerHub{subs: map[string][]chan []byte{}}
}

// Publish 向 topic 的全部订阅者尽力投递。
func (h *ServerHub) Publish(topic string, data []byte) {
	h.mu.Lock()
	defer h.mu.Unlock()
	for _, ch := range h.subs[topic] {
		select {
		case ch <- data:
		default:
		}
	}
}

// Subscribe 订阅事件主题。
func (h *ServerHub) Subscribe(topic string) chan []byte {
	ch := make(chan []byte, 16)
	h.mu.Lock()
	h.subs[topic] = append(h.subs[topic], ch)
	h.mu.Unlock()
	return ch
}

// StreamRegistry 会话注册表。
type StreamRegistry struct {
	mu       sync.RWMutex
	sessions map[string]*LiveSession
}

func newRegistry() *StreamRegistry {
	return &StreamRegistry{sessions: map[string]*LiveSession{}}
}

// Put 登记会话。
func (r *StreamRegistry) Put(ls *LiveSession) {
	r.mu.Lock()
	r.sessions[ls.Key] = ls
	r.mu.Unlock()
}

// Get 查询会话。
func (r *StreamRegistry) Get(key string) (*LiveSession, bool) {
	r.mu.RLock()
	ls, ok := r.sessions[key]
	r.mu.RUnlock()
	return ls, ok
}

// Delete 移除会话。
func (r *StreamRegistry) Delete(key string) {
	r.mu.Lock()
	delete(r.sessions, key)
	r.mu.Unlock()
}

// Keys 当前会话 key 快照。
func (r *StreamRegistry) Keys() []string {
	r.mu.RLock()
	defer r.mu.RUnlock()
	keys := make([]string, 0, len(r.sessions))
	for k := range r.sessions {
		keys = append(keys, k)
	}
	return keys
}

// HealthStatus 运行健康快照。
type HealthStatus struct {
	Running           bool
	DeviceCount       int
	SessionCount      int
	SubscriptionCount int
	Uptime            time.Duration
}
