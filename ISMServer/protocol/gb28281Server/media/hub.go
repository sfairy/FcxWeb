// Package media —— ISMServer 逆向还原（hub.go）。
//
// 流媒体中心：Stream 表示一路 GB28181 点播流（RTP 推入、FLV/WS 订阅），
// Hub 负责按设备/通道 ID 管理全部 Stream 生命周期与 HTTP 分发入口。
package media

import (
	"net/http"
	"sort"
	"strings"
	"sync"
	"time"
)

const gopMaxFrames = 512

// Subscriber 一个订阅者通道（缓冲帧队列，慢订阅者丢帧）。
type Subscriber struct {
	ID     uint64
	ch     chan PSFrame
	closed chan struct{}
	once   sync.Once
}

func (s *Subscriber) close() { s.once.Do(func() { close(s.closed) }) }

// Done 订阅关闭信号。
func (s *Subscriber) Done() <-chan struct{} { return s.closed }

// Frames 帧输出通道。
func (s *Subscriber) Frames() <-chan PSFrame { return s.ch }

// Stream 一路媒体流：维护关键帧 GOP、订阅者列表与统计。
type Stream struct {
	mu        sync.RWMutex
	ID        string
	info      map[string]string
	gop       []PSFrame // 当前 GOP 缓存（以 I 帧为起点）
	subs      map[uint64]*Subscriber
	subSeq    uint64
	bytesIn   uint64
	framesIn  uint64
	keyframes uint64
	lastAct   time.Time
	createdAt time.Time
	closed    chan struct{}
}

// NewStream 创建流（ID 形如 deviceID 或 channelID）。
func NewStream(id string) *Stream {
	now := time.Now()
	return &Stream{
		ID:        id,
		info:      map[string]string{},
		subs:      map[uint64]*Subscriber{},
		lastAct:   now,
		createdAt: now,
		closed:    make(chan struct{}),
	}
}

// Publish 推送一帧到流：缓存 GOP 并广播给全部订阅者。
func (s *Stream) Publish(f PSFrame) {
	s.mu.Lock()
	s.lastAct = time.Now()
	s.bytesIn += uint64(len(f.Data))
	s.framesIn++
	if f.IsVideo {
		if isKeyFrame(f.Data) {
			s.keyframes++
			s.gop = s.gop[:0]
			s.gop = append(s.gop, f)
		} else if len(s.gop) > 0 && len(s.gop) < gopMaxFrames {
			s.gop = append(s.gop, f)
		}
	} else if len(s.gop) > 0 && len(s.gop) < gopMaxFrames {
		s.gop = append(s.gop, f)
	}
	subs := make([]*Subscriber, 0, len(s.subs))
	for _, sub := range s.subs {
		subs = append(subs, sub)
	}
	s.mu.Unlock()
	for _, sub := range subs {
		select {
		case sub.ch <- f:
		default: // 慢订阅者丢帧
		}
	}
}

// Subscribe 注册订阅者；若已有 GOP 缓存则先发缓存帧实现快速起播。
func (s *Stream) Subscribe() *Subscriber {
	s.mu.Lock()
	s.subSeq++
	sub := &Subscriber{ID: s.subSeq, ch: make(chan PSFrame, 256), closed: make(chan struct{})}
	gop := make([]PSFrame, len(s.gop))
	copy(gop, s.gop)
	s.subs[sub.ID] = sub
	s.mu.Unlock()
	for _, f := range gop {
		select {
		case sub.ch <- f:
		default:
		}
	}
	return sub
}

// Unsubscribe 注销订阅者。
func (s *Stream) Unsubscribe(sub *Subscriber) {
	if sub == nil {
		return
	}
	s.mu.Lock()
	delete(s.subs, sub.ID)
	s.mu.Unlock()
	sub.close()
}

// SubscriberCount 当前订阅者数。
func (s *Stream) SubscriberCount() int {
	s.mu.RLock()
	defer s.mu.RUnlock()
	return len(s.subs)
}

// GOP 返回当前关键帧组副本。
func (s *Stream) GOP() []PSFrame {
	s.mu.RLock()
	defer s.mu.RUnlock()
	out := make([]PSFrame, len(s.gop))
	copy(out, s.gop)
	return out
}

// Info 返回流元信息（分辨率、编码等）。
func (s *Stream) Info() map[string]string {
	s.mu.RLock()
	defer s.mu.RUnlock()
	out := make(map[string]string, len(s.info))
	for k, v := range s.info {
		out[k] = v
	}
	return out
}

// SetInfo 更新流元信息。
func (s *Stream) SetInfo(k, v string) {
	s.mu.Lock()
	s.info[k] = v
	s.mu.Unlock()
}

// Hub 流中心。
type Hub struct {
	mu      sync.RWMutex
	streams map[string]*Stream
}

// NewHub 创建 Hub。
func NewHub() *Hub {
	return &Hub{streams: map[string]*Stream{}}
}

// Get 按 ID 取流，不存在返回 nil。
func (h *Hub) Get(id string) *Stream {
	h.mu.RLock()
	defer h.mu.RUnlock()
	return h.streams[id]
}

// GetOrCreate 按 ID 取流或创建。
func (h *Hub) GetOrCreate(id string) *Stream {
	h.mu.Lock()
	defer h.mu.Unlock()
	if s, ok := h.streams[id]; ok {
		return s
	}
	s := NewStream(id)
	h.streams[id] = s
	return s
}

// Remove 移除流。
func (h *Hub) Remove(id string) {
	h.mu.Lock()
	delete(h.streams, id)
	h.mu.Unlock()
}

// List 返回全部流 ID（排序）。
func (h *Hub) List() []string {
	h.mu.RLock()
	defer h.mu.RUnlock()
	ids := make([]string, 0, len(h.streams))
	for id := range h.streams {
		ids = append(ids, id)
	}
	sort.Strings(ids)
	return ids
}

// ServeFLV HTTP-FLV 分发：GET /flv/{id}，从关键帧开始持续输出。
func (h *Hub) ServeFLV(w http.ResponseWriter, r *http.Request) {
	id := strings.TrimPrefix(r.URL.Path, "/flv/")
	if id == "" {
		http.Error(w, "stream id required", http.StatusBadRequest)
		return
	}
	s := h.Get(id)
	if s == nil {
		http.Error(w, "no such stream", http.StatusNotFound)
		return
	}
	fl, ok := w.(http.Flusher)
	if !ok {
		http.Error(w, "streaming unsupported", http.StatusInternalServerError)
		return
	}
	w.Header().Set("Content-Type", "video/x-flv")
	w.Header().Set("Cache-Control", "no-cache")
	w.WriteHeader(http.StatusOK)
	sub := s.Subscribe()
	defer s.Unsubscribe(sub)
	fw := NewFLVWriter(w)
	_ = fw.WriteHeader()
	for {
		select {
		case <-r.Context().Done():
			return
		case f, ok := <-sub.ch:
			if !ok {
				return
			}
			if err := fw.WriteFrame(f.IsVideo, f.Codec, f.Data, f.PTS); err != nil {
				return
			}
			fl.Flush()
		}
	}
}

// ServeWSFLV WebSocket-FLV 分发：GET /wsflv/{id}，升级为 WebSocket 后写二进制帧。
func (h *Hub) ServeWSFLV(w http.ResponseWriter, r *http.Request) {
	id := strings.TrimPrefix(r.URL.Path, "/wsflv/")
	if id == "" {
		http.Error(w, "stream id required", http.StatusBadRequest)
		return
	}
	s := h.Get(id)
	if s == nil {
		http.Error(w, "no such stream", http.StatusNotFound)
		return
	}
	conn, err := wsUpgrade(w, r)
	if err != nil {
		http.Error(w, err.Error(), http.StatusBadRequest)
		return
	}
	defer conn.Close()
	sub := s.Subscribe()
	defer s.Unsubscribe(sub)
	for {
		select {
		case <-r.Context().Done():
			return
		case f, ok := <-sub.ch:
			if !ok {
				return
			}
			if err := wsWriteFrame(conn, f.Data); err != nil {
				return
			}
		}
	}
}
