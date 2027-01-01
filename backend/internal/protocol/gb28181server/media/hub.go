// Package media —— ISMServer 逆向还原（Hub.go）。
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

func (subscriber *Subscriber) close() { subscriber.once.Do(func() { close(subscriber.closed) }) }

// Done 订阅关闭信号。
func (subscriber *Subscriber) Done() <-chan struct{} { return subscriber.closed }

// Frames 帧输出通道。
func (subscriber *Subscriber) Frames() <-chan PSFrame { return subscriber.ch }

// Stream 一路媒体流：维护关键帧 GOP、订阅者列表与统计。
type Stream struct {
	mu         sync.RWMutex
	ID         string
	streamInfo map[string]string
	gop        []PSFrame // 当前 GOP 缓存（以 I 帧为起点）
	subs       map[uint64]*Subscriber
	subSeq     uint64
	bytesIn    uint64
	framesIn   uint64
	keyframes  uint64
	lastAct    time.Time
	createdAt  time.Time
	closed     chan struct{}
}

// NewStream 创建流（ID 形如 deviceID 或 channelID）。
func NewStream(recordID string) *Stream {
	now := time.Now()
	return &Stream{
		ID:         recordID,
		streamInfo: map[string]string{},
		subs:       map[uint64]*Subscriber{},
		lastAct:    now,
		createdAt:  now,
		closed:     make(chan struct{}),
	}
}

// Publish 推送一帧到流：缓存 GOP 并广播给全部订阅者。
func (stream *Stream) Publish(pSFrame PSFrame) {
	stream.mu.Lock()
	stream.lastAct = time.Now()
	stream.bytesIn += uint64(len(pSFrame.Data))
	stream.framesIn++
	if pSFrame.IsVideo {
		if isKeyFrame(pSFrame.Data) {
			stream.keyframes++
			stream.gop = stream.gop[:0]
			stream.gop = append(stream.gop, pSFrame)
		} else if len(stream.gop) > 0 && len(stream.gop) < gopMaxFrames {
			stream.gop = append(stream.gop, pSFrame)
		}
	} else if len(stream.gop) > 0 && len(stream.gop) < gopMaxFrames {
		stream.gop = append(stream.gop, pSFrame)
	}
	subs := make([]*Subscriber, 0, len(stream.subs))
	for _, sub := range stream.subs {
		subs = append(subs, sub)
	}
	stream.mu.Unlock()
	for _, sub := range subs {
		select {
		case sub.ch <- pSFrame:
		default: // 慢订阅者丢帧
		}
	}
}

// Subscribe 注册订阅者；若已有 GOP 缓存则先发缓存帧实现快速起播。
func (stream *Stream) Subscribe() *Subscriber {
	stream.mu.Lock()
	stream.subSeq++
	sub := &Subscriber{ID: stream.subSeq, ch: make(chan PSFrame, 256), closed: make(chan struct{})}
	gop := make([]PSFrame, len(stream.gop))
	copy(gop, stream.gop)
	stream.subs[sub.ID] = sub
	stream.mu.Unlock()
	for _, subscribeValue := range gop {
		select {
		case sub.ch <- subscribeValue:
		default:
		}
	}
	return sub
}

// Unsubscribe 注销订阅者。
func (stream *Stream) Unsubscribe(sub *Subscriber) {
	if sub == nil {
		return
	}
	stream.mu.Lock()
	delete(stream.subs, sub.ID)
	stream.mu.Unlock()
	sub.close()
}

// SubscriberCount 当前订阅者数。
func (stream *Stream) SubscriberCount() int {
	stream.mu.RLock()
	defer stream.mu.RUnlock()
	return len(stream.subs)
}

// GOP 返回当前关键帧组副本。
func (stream *Stream) GOP() []PSFrame {
	stream.mu.RLock()
	defer stream.mu.RUnlock()
	out := make([]PSFrame, len(stream.gop))
	copy(out, stream.gop)
	return out
}

// Info 返回流元信息（分辨率、编码等）。
func (stream *Stream) Info() map[string]string {
	stream.mu.RLock()
	defer stream.mu.RUnlock()
	out := make(map[string]string, len(stream.streamInfo))
	for streamKey, streamValue := range stream.streamInfo {
		out[streamKey] = streamValue
	}
	return out
}

// SetInfo 更新流元信息。
func (stream *Stream) SetInfo(text, observedText string) {
	stream.mu.Lock()
	stream.streamInfo[text] = observedText
	stream.mu.Unlock()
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
func (hub *Hub) Get(recordID string) *Stream {
	hub.mu.RLock()
	defer hub.mu.RUnlock()
	return hub.streams[recordID]
}

// GetOrCreate 按 ID 取流或创建。
func (hub *Hub) GetOrCreate(recordID string) *Stream {
	hub.mu.Lock()
	defer hub.mu.Unlock()
	if hubItem, ok := hub.streams[recordID]; ok {
		return hubItem
	}
	hubValue := NewStream(recordID)
	hub.streams[recordID] = hubValue
	return hubValue
}

// Remove 移除流。
func (hub *Hub) Remove(recordID string) {
	hub.mu.Lock()
	delete(hub.streams, recordID)
	hub.mu.Unlock()
}

// List 返回全部流 ID（排序）。
func (hub *Hub) List() []string {
	hub.mu.RLock()
	defer hub.mu.RUnlock()
	ids := make([]string, 0, len(hub.streams))
	for recordID := range hub.streams {
		ids = append(ids, recordID)
	}
	sort.Strings(ids)
	return ids
}

// ServeFLV HTTP-FLV 分发：GET /flv/{id}，从关键帧开始持续输出。
func (hub *Hub) ServeFLV(writer http.ResponseWriter, request *http.Request) {
	flvID := strings.TrimPrefix(request.URL.Path, "/flv/")
	if flvID == "" {
		http.Error(writer, "stream id required", http.StatusBadRequest)
		return
	}
	flvValue := hub.Get(flvID)
	if flvValue == nil {
		http.Error(writer, "no such stream", http.StatusNotFound)
		return
	}
	fl, ok := writer.(http.Flusher)
	if !ok {
		http.Error(writer, "streaming unsupported", http.StatusInternalServerError)
		return
	}
	writer.Header().Set("Content-Type", "video/x-flv")
	writer.Header().Set("Cache-Control", "no-cache")
	writer.WriteHeader(http.StatusOK)
	sub := flvValue.Subscribe()
	defer flvValue.Unsubscribe(sub)
	fw := NewFLVWriter(writer)
	_ = fw.WriteHeader()
	for {
		select {
		case <-request.Context().Done():
			return
		case ch, ok := <-sub.ch:
			if !ok {
				return
			}
			if err := fw.WriteFrame(ch.IsVideo, ch.Codec, ch.Data, ch.PTS); err != nil {
				return
			}
			fl.Flush()
		}
	}
}

// ServeWSFLV WebSocket-FLV 分发：GET /wsflv/{id}，升级为 WebSocket 后写二进制帧。
func (hub *Hub) ServeWSFLV(writer http.ResponseWriter, request *http.Request) {
	wsflvID := strings.TrimPrefix(request.URL.Path, "/wsflv/")
	if wsflvID == "" {
		http.Error(writer, "stream id required", http.StatusBadRequest)
		return
	}
	wsflvValue := hub.Get(wsflvID)
	if wsflvValue == nil {
		http.Error(writer, "no such stream", http.StatusNotFound)
		return
	}
	conn, err := wsUpgrade(writer, request)
	if err != nil {
		http.Error(writer, err.Error(), http.StatusBadRequest)
		return
	}
	defer conn.Close()
	sub := wsflvValue.Subscribe()
	defer wsflvValue.Unsubscribe(sub)
	for {
		select {
		case <-request.Context().Done():
			return
		case ch, ok := <-sub.ch:
			if !ok {
				return
			}
			if err := wsWriteFrame(conn, ch.Data); err != nil {
				return
			}
		}
	}
}
