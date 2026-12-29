// Package media —— ISMServer 逆向还原（webrtc.go）。
//
// WebRTC 会话管理（RFC7587 RTP/AVP 近似）：WebRTCManager 维护 SDP offer/answer
// 交换与媒体泵（pump），WebRTCSession 生命周期与 Close/CloseAll。
// 同时提供 RTPDepacketizer：H264/H265 NALU 提取与帧聚合（FU 分片重组）。
package media

import (
	"bytes"
	"encoding/binary"
	"errors"
	"sync"
	"time"
)

// WebRTCSession 一路 WebRTC 媒体会话。
type WebRTCSession struct {
	mu        sync.Mutex
	ID        string
	in        chan []byte
	pending   [][]byte
	offer     string
	answer    string
	ready     chan struct{}
	readyOnce sync.Once
	closed    chan struct{}
	closeOnce sync.Once
	started   time.Time
}

func (s *WebRTCSession) inFrames() <-chan []byte {
	s.mu.Lock()
	defer s.mu.Unlock()
	if s.in == nil {
		s.in = make(chan []byte, 64)
	}
	return s.in
}

func (s *WebRTCSession) enqueue(frame []byte) {
	s.mu.Lock()
	defer s.mu.Unlock()
	s.pending = append(s.pending, frame)
	if len(s.pending) > 256 {
		s.pending = s.pending[1:]
	}
}

// RTPDepacketizer RTP H264/H265 去封装器（FU 分片重组、AP 聚合拆分）。
type RTPDepacketizer struct {
	mu       sync.Mutex
	fragment []byte
	fragTS   uint32
	fragKey  bool
	lastNalu []byte
	frames   uint64
	nalus    uint64
	drops    uint64
}

// NewRTPDepacketizer 创建去封装器。
func NewRTPDepacketizer() *RTPDepacketizer { return &RTPDepacketizer{} }

// Depacketized 去封装输出。
type Depacketized struct {
	IsKeyFrame bool
	Data       []byte
}

// Push 输入一个 H264 RTP payload（FU-A 重组），返回聚合完成的帧（可为 nil）。
func (d *RTPDepacketizer) Push(payload []byte) *Depacketized {
	if len(payload) < 2 {
		return nil
	}
	naluHead := payload[0]
	fuIndicator := payload[1]
	d.mu.Lock()
	defer d.mu.Unlock()
	d.nalus++
	// FU-A：bit S/E/R 位于 FU indicator 低 5 位中的 S(0x80) E(0x40)
	if fuIndicator&0x80 != 0 || fuIndicator&0x40 != 0 {
		naluType := fuIndicator & 0x1F
		start := fuIndicator&0x80 != 0
		end := fuIndicator&0x40 != 0
		if start {
			d.fragment = d.fragment[:0]
			d.fragKey = naluType == 5
			d.fragTS = binary.BigEndian.Uint32(payload[len(payload)-4:])
		}
		d.fragment = append(d.fragment, naluHead&0x60|naluType)
		d.fragment = append(d.fragment, payload[2:]...)
		if end {
			d.frames++
			out := &Depacketized{IsKeyFrame: d.fragKey, Data: append([]byte(nil), d.fragment...)}
			d.fragment = nil
			return out
		}
		return nil
	}
	// 单 NALU
	d.frames++
	return &Depacketized{IsKeyFrame: naluHead&0x1F == 5, Data: payload}
}

// Stats 返回（帧数，NALU 数，丢弃数）。
func (d *RTPDepacketizer) Stats() (uint64, uint64, uint64) {
	d.mu.Lock()
	defer d.mu.Unlock()
	return d.frames, d.nalus, d.drops
}

// WebRTCManager WebRTC 会话中心。
type WebRTCManager struct {
	mu   sync.Mutex
	sess map[string]*WebRTCSession
	done chan struct{}
	once sync.Once
}

// NewWebRTCManager 创建 WebRTC 管理器。
func NewWebRTCManager() *WebRTCManager {
	return &WebRTCManager{sess: map[string]*WebRTCSession{}, done: make(chan struct{})}
}

// Create 创建会话并生成 offer（返回会话与 SDP offer 文本）。
func (m *WebRTCManager) Create(id string) (*WebRTCSession, string, error) {
	s := &WebRTCSession{
		ID:      id,
		ready:   make(chan struct{}),
		closed:  make(chan struct{}),
		started: time.Now(),
	}
	offer := buildSDPOffer(id)
	s.offer = offer
	m.mu.Lock()
	m.sess[id] = s
	m.mu.Unlock()
	return s, offer, nil
}

// SetAnswer 提交远端 answer，唤醒等待方。
func (m *WebRTCManager) SetAnswer(id, answer string) error {
	m.mu.Lock()
	s, ok := m.sess[id]
	m.mu.Unlock()
	if !ok {
		return errors.New("media: no such webrtc session")
	}
	s.mu.Lock()
	s.answer = answer
	s.mu.Unlock()
	s.readyOnce.Do(func() { close(s.ready) })
	return nil
}

// Close 关闭单会话。
func (m *WebRTCManager) Close(id string) {
	m.mu.Lock()
	s, ok := m.sess[id]
	delete(m.sess, id)
	m.mu.Unlock()
	if ok {
		s.Close()
	}
}

// CloseAll 关闭全部会话并停止管理器。
func (m *WebRTCManager) CloseAll() {
	m.once.Do(func() { close(m.done) })
	m.mu.Lock()
	sess := m.sess
	m.sess = map[string]*WebRTCSession{}
	m.mu.Unlock()
	for _, s := range sess {
		s.Close()
	}
}

// Close 关闭会话本体。
func (s *WebRTCSession) Close() {
	s.closeOnce.Do(func() {
		close(s.closed)
		s.readyOnce.Do(func() { close(s.ready) })
	})
}

// pump 会话媒体泵：从源队列搬运帧到远端（以内部 channel 模拟）。
func (m *WebRTCManager) pump(s *WebRTCSession) {
	for {
		select {
		case <-s.closed:
			return
		case <-m.done:
			return
		case f, ok := <-s.inFrames():
			if !ok {
				return
			}
			s.enqueue(f)
		}
	}
}

// WaitReady 等待 answer 就绪或会话关闭。
func (s *WebRTCSession) WaitReady(timeout time.Duration) error {
	t := time.NewTimer(timeout)
	defer t.Stop()
	select {
	case <-s.ready:
		s.mu.Lock()
		has := s.answer != ""
		s.mu.Unlock()
		if !has {
			return errors.New("media: session closed before answer")
		}
		return nil
	case <-s.closed:
		return errors.New("media: session closed")
	case <-t.C:
		return errors.New("media: wait answer timeout")
	}
}

// buildSDPOffer 生成最简 SDP offer（单视频 m-line）。
func buildSDPOffer(id string) string {
	var b bytes.Buffer
	b.WriteString("v=0\r\n")
	b.WriteString("o=- " + time.Now().Format("20060102150405") + " " + id + " IN IP4 0.0.0.0\r\n")
	b.WriteString("s=ISMServer\r\n")
	b.WriteString("t=0 0\r\n")
	b.WriteString("a=group:BUNDLE 0\r\n")
	b.WriteString("m=video 9 UDP/TLS/RTP/SAVPF 96\r\n")
	b.WriteString("c=IN IP4 0.0.0.0\r\n")
	b.WriteString("a=rtcp:9 IN IP4 0.0.0.0\r\n")
	b.WriteString("a=ice-ufrag:" + id[:min(4, len(id))] + "\r\n")
	b.WriteString("a=setup:actpass\r\n")
	b.WriteString("a=mid:0\r\n")
	b.WriteString("a=sendrecv\r\n")
	return b.String()
}

func min(a, b int) int {
	if a < b {
		return a
	}
	return b
}
