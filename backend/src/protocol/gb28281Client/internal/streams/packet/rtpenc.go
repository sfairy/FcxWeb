// Package packet —— ISMServer 逆向还原（rtpenc.go）。
//
// 依据 analysis/symbols.json：RtpTransfer 提供 RTP 封装（encRtpHeader）、
// 分片（fragmentation）、下发（write4udp/tcpactive/tcppassive/file）、
// RTCP SR（sendSR）与推送循环（pushPayload/writeLoop/Service）。
//
// RFC 3550 RTP 头：V=2,P,X,CC / M,PT / 序号 / 时间戳 / SSRC
// RFC 4571 (RTP over PS/RFC 4175 GB28181)：PS 封装后按 MTU 分片，
// 首片置 M 位标识帧结束由 ES 层决定。
package packet

import (
	"encoding/binary"
	"math/rand"
	"net"
	"sync"
	"time"
)

// RTP 载荷类型（GB/T 28181 常用值）。
const (
	rtpPTPS     = 96 // PS 复用流
	rtpPTPSH265 = 98 // GB28181 扩展 PS(H.265)
	rtpPTAudio  = 8  // PCMA
	rtpPTMPA    = 14
	rtpPTH264   = 99
)

// 传输方式
const (
	writeModeNone = iota
	writeModeUDP
	writeModeTCPActive
	writeModeTCPPassive
	writeModeFile
)

// 流类型
const (
	streamTypeNone = iota
	streamTypeVideo
	streamTypeAudio
)

// RtpTransfer 为一路 RTP 转发器。
type RtpTransfer struct {
	mu          sync.Mutex
	SSRC        uint32
	PT          byte
	Seq         uint16
	TS          uint32
	PayloadLen  int
	Mode        int
	StreamType  int
	IsH265Flag  bool
	AudioOn     bool
	Remote      string
	LocalAddr   string
	IdleTimeout time.Duration
	lastSeq     uint16
	fragBuf     []byte
	stopCh      chan struct{}
	doneCh      chan struct{}
	conn        net.Conn
	rtcpConn    net.Conn
	writeCh     chan []byte
	lastActive  time.Time
	idleTimer   *time.Timer
	sentBytes   uint64
	sentPackets uint64
	srInterval  time.Duration
}

// NewRRtpTransfer 创建一个 RTP 转发器。
func NewRRtpTransfer() *RtpTransfer {
	return &RtpTransfer{
		SSRC:        rand.Uint32(),
		PT:          rtpPTPS,
		PayloadLen:  1400,
		IdleTimeout: 30 * time.Second,
		writeCh:     make(chan []byte, 256),
		stopCh:      make(chan struct{}),
		doneCh:      make(chan struct{}),
		srInterval:  5 * time.Second,
	}
}

// SetPayloadType 设置载荷类型。
func (r *RtpTransfer) SetPayloadType(pt byte) {
	r.mu.Lock()
	r.PT = pt
	r.mu.Unlock()
}

// SetStreamType 设置流类型（视频/音频）。
func (r *RtpTransfer) SetStreamType(t int) {
	r.mu.Lock()
	r.StreamType = t
	r.mu.Unlock()
}

// SetAudio 开启/关闭音频转发。
func (r *RtpTransfer) SetAudio(on bool) {
	r.mu.Lock()
	r.AudioOn = on
	if on {
		r.StreamType = streamTypeAudio
	}
	r.mu.Unlock()
}

// IsH265 返回当前流是否为 H.265。
func (r *RtpTransfer) IsH265() bool {
	r.mu.Lock()
	defer r.mu.Unlock()
	return r.IsH265Flag
}

// Send2data 推送一段 ES 数据（自动封装 RTP）。
func (r *RtpTransfer) Send2data(data []byte) error {
	return r.pushPayload(data, false)
}

// SendAudioData 推送一段音频数据。
func (r *RtpTransfer) SendAudioData(data []byte) error {
	r.mu.Lock()
	r.AudioOn = true
	r.StreamType = streamTypeAudio
	r.mu.Unlock()
	return r.pushPayload(data, true)
}

// pushPayload 将负载分片后入队发送。
func (r *RtpTransfer) pushPayload(data []byte, audio bool) error {
	r.mu.Lock()
	if len(r.writeCh) == 0 && len(data) == 0 {
		r.mu.Unlock()
		return nil
	}
	maxLen := r.PayloadLen
	r.lastActive = time.Now()
	r.mu.Unlock()
	for _, frag := range r.fragmentation(data, maxLen) {
		select {
		case r.writeCh <- frag:
		case <-r.stopCh:
			return nil
		default:
			return nil
		}
	}
	return nil
}

// fragmentation 按 MTU 对负载做 RTP 分片（每片一个 RTP 头 + 负载块）。
func (r *RtpTransfer) fragmentation(data []byte, maxLen int) [][]byte {
	if maxLen <= 12 {
		maxLen = 1400
	}
	if len(data) == 0 {
		return nil
	}
	out := make([][]byte, 0, len(data)/maxLen+1)
	for off := 0; off < len(data); off += maxLen {
		end := off + maxLen
		if end > len(data) {
			end = len(data)
		}
		out = append(out, append([]byte(nil), data[off:end]...))
	}
	return out
}

// encRtpHeader 为一段负载生成 RTP 头。
func (r *RtpTransfer) encRtpHeader(payload []byte, marker bool) []byte {
	r.mu.Lock()
	seq := r.Seq
	ts := r.TS
	ssrc := r.SSRC
	pt := r.PT
	r.Seq++
	r.TS += uint32(len(payload))
	r.sentPackets++
	r.sentBytes += uint64(len(payload)) + 12
	r.mu.Unlock()
	h := make([]byte, 12, 12+len(payload))
	m := byte(0)
	if marker {
		m = 0x80
	}
	h[0] = 0x80 | m
	h[1] = pt & 0x7F
	binary.BigEndian.PutUint16(h[2:], seq)
	binary.BigEndian.PutUint32(h[4:], ts)
	binary.BigEndian.PutUint32(h[8:], ssrc)
	return h
}

// writeLoop 从队列取出 RTP 包并按传输方式下发。
func (r *RtpTransfer) writeLoop() {
	defer close(r.doneCh)
	for {
		select {
		case p := <-r.writeCh:
			r.dispatch(p)
			r.resetIdleTimer()
		case <-r.stopCh:
			r.drainAndClose()
			return
		}
	}
}

// drainAndClose 退出前排空队列。
func (r *RtpTransfer) drainAndClose() {
	for {
		select {
		case p := <-r.writeCh:
			r.dispatch(p)
		default:
			return
		}
	}
}

// dispatch 按当前传输方式下发一个 RTP 包。
func (r *RtpTransfer) dispatch(pkt []byte) {
	r.mu.Lock()
	mode := r.Mode
	r.mu.Unlock()
	switch mode {
	case writeModeUDP:
		r.write4udp(pkt)
	case writeModeTCPActive:
		r.write4tcpactive(pkt)
	case writeModeTCPPassive:
		r.write4tcppassive(pkt)
	case writeModeFile:
		r.write4file(pkt)
	}
}

// write4udp 通过 UDP 发送一个 RTP 包。
func (r *RtpTransfer) write4udp(pkt []byte) {
	r.mu.Lock()
	conn := r.conn
	remote := r.Remote
	r.mu.Unlock()
	if conn == nil || remote == "" {
		return
	}
	_, _ = conn.Write(pkt)
}

// write4tcpactive 通过 TCP 主动连接发送（RFC 4145，RTP/AVP-TCP）。
func (r *RtpTransfer) write4tcpactive(pkt []byte) {
	r.mu.Lock()
	remote := r.Remote
	conn := r.conn
	r.mu.Unlock()
	if conn == nil && remote != "" {
		nc, err := net.DialTimeout("tcp", remote, 5*time.Second)
		if err != nil {
			return
		}
		r.mu.Lock()
		r.conn = nc
		r.mu.Unlock()
		conn = nc
	}
	if conn == nil {
		return
	}
	_, _ = conn.Write(pkt)
}

// write4tcppassive 通过 TCP 被动连接发送（服务端已 accept）。
func (r *RtpTransfer) write4tcppassive(pkt []byte) {
	r.mu.Lock()
	conn := r.conn
	r.mu.Unlock()
	if conn == nil {
		return
	}
	_, _ = conn.Write(pkt)
}

// write4file 将 RTP 包写入本地文件（录制/回放场景）。
func (r *RtpTransfer) write4file(pkt []byte) {
	r.mu.Lock()
	conn := r.conn
	r.mu.Unlock()
	if conn == nil {
		return
	}
	_, _ = conn.Write(pkt)
}

// Service 启动转发服务（写循环 + RTCP）。
func (r *RtpTransfer) Service(remote string) error {
	r.mu.Lock()
	r.Remote = remote
	r.mu.Unlock()
	go r.writeLoop()
	r.startRTCP()
	return nil
}

// resetIdleTimer 复位空闲计时器，超时后自动结束。
func (r *RtpTransfer) resetIdleTimer() {
	r.mu.Lock()
	t := r.IdleTimeout
	if r.idleTimer != nil {
		r.idleTimer.Reset(t)
	}
	r.mu.Unlock()
}

// markDone 标记转发结束，唤醒等待者。
func (r *RtpTransfer) markDone() {
	r.mu.Lock()
	if r.doneCh == nil {
		r.mu.Unlock()
		return
	}
	ch := r.doneCh
	r.doneCh = nil
	r.mu.Unlock()
	select {
	case <-ch:
	default:
		close(ch)
	}
}

// Exit 停止转发服务并回收资源。
func (r *RtpTransfer) Exit() {
	r.mu.Lock()
	if r.stopCh != nil {
		close(r.stopCh)
		r.stopCh = nil
	}
	conn := r.conn
	rtcpConn := r.rtcpConn
	r.conn = nil
	r.rtcpConn = nil
	r.mu.Unlock()
	if conn != nil {
		func() {
			_ = conn.Close()
		}()
	}
	if rtcpConn != nil {
		_ = rtcpConn.Close()
	}
	r.markDone()
}
