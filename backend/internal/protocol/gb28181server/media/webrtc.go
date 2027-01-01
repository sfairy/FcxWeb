// Package media —— ISMServer 逆向还原（Webrtc.go）。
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

func (webRTCSession *WebRTCSession) inFrames() <-chan []byte {
	webRTCSession.mu.Lock()
	defer webRTCSession.mu.Unlock()
	if webRTCSession.in == nil {
		webRTCSession.in = make(chan []byte, 64)
	}
	return webRTCSession.in
}

func (webRTCSession *WebRTCSession) enqueue(frame []byte) {
	webRTCSession.mu.Lock()
	defer webRTCSession.mu.Unlock()
	webRTCSession.pending = append(webRTCSession.pending, frame)
	if len(webRTCSession.pending) > 256 {
		webRTCSession.pending = webRTCSession.pending[1:]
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
func (rTPDepacketizer *RTPDepacketizer) Push(payload []byte) *Depacketized {
	if len(payload) < 2 {
		return nil
	}
	naluHead := payload[0]
	fuIndicator := payload[1]
	rTPDepacketizer.mu.Lock()
	defer rTPDepacketizer.mu.Unlock()
	rTPDepacketizer.nalus++
	// FU-A：bit S/E/R 位于 FU indicator 低 5 位中的 S(0x80) E(0x40)
	if fuIndicator&0x80 != 0 || fuIndicator&0x40 != 0 {
		naluType := fuIndicator & 0x1F
		start := fuIndicator&0x80 != 0
		end := fuIndicator&0x40 != 0
		if start {
			rTPDepacketizer.fragment = rTPDepacketizer.fragment[:0]
			rTPDepacketizer.fragKey = naluType == 5
			rTPDepacketizer.fragTS = binary.BigEndian.Uint32(payload[len(payload)-4:])
		}
		rTPDepacketizer.fragment = append(rTPDepacketizer.fragment, naluHead&0x60|naluType)
		rTPDepacketizer.fragment = append(rTPDepacketizer.fragment, payload[2:]...)
		if end {
			rTPDepacketizer.frames++
			out := &Depacketized{IsKeyFrame: rTPDepacketizer.fragKey, Data: append([]byte(nil), rTPDepacketizer.fragment...)}
			rTPDepacketizer.fragment = nil
			return out
		}
		return nil
	}
	// 单 NALU
	rTPDepacketizer.frames++
	return &Depacketized{IsKeyFrame: naluHead&0x1F == 5, Data: payload}
}

// Stats 返回（帧数，NALU 数，丢弃数）。
func (rTPDepacketizer *RTPDepacketizer) Stats() (uint64, uint64, uint64) {
	rTPDepacketizer.mu.Lock()
	defer rTPDepacketizer.mu.Unlock()
	return rTPDepacketizer.frames, rTPDepacketizer.nalus, rTPDepacketizer.drops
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
func (webRTCManager *WebRTCManager) Create(recordID string) (*WebRTCSession, string, error) {
	webRTCSession := &WebRTCSession{
		ID:      recordID,
		ready:   make(chan struct{}),
		closed:  make(chan struct{}),
		started: time.Now(),
	}
	offer := buildSDPOffer(recordID)
	webRTCSession.offer = offer
	webRTCManager.mu.Lock()
	webRTCManager.sess[recordID] = webRTCSession
	webRTCManager.mu.Unlock()
	return webRTCSession, offer, nil
}

// SetAnswer 提交远端 answer，唤醒等待方。
func (webRTCManager *WebRTCManager) SetAnswer(recordID, answer string) error {
	webRTCManager.mu.Lock()
	answerItem, ok := webRTCManager.sess[recordID]
	webRTCManager.mu.Unlock()
	if !ok {
		return errors.New("media: no such webrtc session")
	}
	answerItem.mu.Lock()
	answerItem.answer = answer
	answerItem.mu.Unlock()
	answerItem.readyOnce.Do(func() { close(answerItem.ready) })
	return nil
}

// Close 关闭单会话。
func (webRTCManager *WebRTCManager) Close(recordID string) {
	webRTCManager.mu.Lock()
	managerItem, ok := webRTCManager.sess[recordID]
	delete(webRTCManager.sess, recordID)
	webRTCManager.mu.Unlock()
	if ok {
		managerItem.Close()
	}
}

// CloseAll 关闭全部会话并停止管理器。
func (webRTCManager *WebRTCManager) CloseAll() {
	webRTCManager.once.Do(func() { close(webRTCManager.done) })
	webRTCManager.mu.Lock()
	sess := webRTCManager.sess
	webRTCManager.sess = map[string]*WebRTCSession{}
	webRTCManager.mu.Unlock()
	for _, allValue := range sess {
		allValue.Close()
	}
}

// Close 关闭会话本体。
func (webRTCSession *WebRTCSession) Close() {
	webRTCSession.closeOnce.Do(func() {
		close(webRTCSession.closed)
		webRTCSession.readyOnce.Do(func() { close(webRTCSession.ready) })
	})
}

// pump 会话媒体泵：从源队列搬运帧到会话发送队列。
func (webRTCManager *WebRTCManager) pump(webRTCSession *WebRTCSession) {
	for {
		select {
		case <-webRTCSession.closed:
			return
		case <-webRTCManager.done:
			return
		case pumpValue, ok := <-webRTCSession.inFrames():
			if !ok {
				return
			}
			webRTCSession.enqueue(pumpValue)
		}
	}
}

// WaitReady 等待 answer 就绪或会话关闭。
func (webRTCSession *WebRTCSession) WaitReady(timeout time.Duration) error {
	readyValue := time.NewTimer(timeout)
	defer readyValue.Stop()
	select {
	case <-webRTCSession.ready:
		webRTCSession.mu.Lock()
		has := webRTCSession.answer != ""
		webRTCSession.mu.Unlock()
		if !has {
			return errors.New("media: session closed before answer")
		}
		return nil
	case <-webRTCSession.closed:
		return errors.New("media: session closed")
	case <-readyValue.C:
		return errors.New("media: wait answer timeout")
	}
}

// buildSDPOffer 生成最简 SDP offer（单视频 m-line）。
func buildSDPOffer(recordID string) string {
	var buffer bytes.Buffer
	buffer.WriteString("v=0\r\n")
	buffer.WriteString("o=- " + time.Now().Format("20060102150405") + " " + recordID + " IN IP4 0.0.0.0\r\n")
	buffer.WriteString("s=ISMServer\r\n")
	buffer.WriteString("t=0 0\r\n")
	buffer.WriteString("a=group:BUNDLE 0\r\n")
	buffer.WriteString("m=video 9 UDP/TLS/RTP/SAVPF 96\r\n")
	buffer.WriteString("c=IN IP4 0.0.0.0\r\n")
	buffer.WriteString("a=rtcp:9 IN IP4 0.0.0.0\r\n")
	buffer.WriteString("a=ice-ufrag:" + recordID[:min(4, len(recordID))] + "\r\n")
	buffer.WriteString("a=setup:actpass\r\n")
	buffer.WriteString("a=mid:0\r\n")
	buffer.WriteString("a=sendrecv\r\n")
	return buffer.String()
}

func min(count, currentCount int) int {
	if count < currentCount {
		return count
	}
	return currentCount
}
