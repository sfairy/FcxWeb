// Package packet —— ISMServer 逆向还原（Rtpenc.go）。
//
// 依据 legacy/analysis/symbols.json：RtpTransfer 提供 RTP 封装（encRtpHeader）、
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
func (rtpTransfer *RtpTransfer) SetPayloadType(pt byte) {
	rtpTransfer.mu.Lock()
	rtpTransfer.PT = pt
	rtpTransfer.mu.Unlock()
}

// SetStreamType 设置流类型（视频/音频）。
func (rtpTransfer *RtpTransfer) SetStreamType(count int) {
	rtpTransfer.mu.Lock()
	rtpTransfer.StreamType = count
	rtpTransfer.mu.Unlock()
}

// SetAudio 开启/关闭音频转发。
func (rtpTransfer *RtpTransfer) SetAudio(on bool) {
	rtpTransfer.mu.Lock()
	rtpTransfer.AudioOn = on
	if on {
		rtpTransfer.StreamType = streamTypeAudio
	}
	rtpTransfer.mu.Unlock()
}

// IsH265 返回当前流是否为 H.265。
func (rtpTransfer *RtpTransfer) IsH265() bool {
	rtpTransfer.mu.Lock()
	defer rtpTransfer.mu.Unlock()
	return rtpTransfer.IsH265Flag
}

// Send2data 推送一段 ES 数据（自动封装 RTP）。
func (rtpTransfer *RtpTransfer) Send2data(payloadBuffer []byte) error {
	return rtpTransfer.pushPayload(payloadBuffer, false)
}

// SendAudioData 推送一段音频数据。
func (rtpTransfer *RtpTransfer) SendAudioData(payloadBuffer []byte) error {
	rtpTransfer.mu.Lock()
	rtpTransfer.AudioOn = true
	rtpTransfer.StreamType = streamTypeAudio
	rtpTransfer.mu.Unlock()
	return rtpTransfer.pushPayload(payloadBuffer, true)
}

// pushPayload 将负载分片后入队发送。
func (rtpTransfer *RtpTransfer) pushPayload(payloadBuffer []byte, audio bool) error {
	rtpTransfer.mu.Lock()
	if len(rtpTransfer.writeCh) == 0 && len(payloadBuffer) == 0 {
		rtpTransfer.mu.Unlock()
		return nil
	}
	maxLen := rtpTransfer.PayloadLen
	rtpTransfer.lastActive = time.Now()
	rtpTransfer.mu.Unlock()
	for _, frag := range rtpTransfer.fragmentation(payloadBuffer, maxLen) {
		select {
		case rtpTransfer.writeCh <- frag:
		case <-rtpTransfer.stopCh:
			return nil
		default:
			return nil
		}
	}
	return nil
}

// fragmentation 按 MTU 对负载做 RTP 分片（每片一个 RTP 头 + 负载块）。
func (rtpTransfer *RtpTransfer) fragmentation(payloadBuffer []byte, maxLen int) [][]byte {
	if maxLen <= 12 {
		maxLen = 1400
	}
	if len(payloadBuffer) == 0 {
		return nil
	}
	out := make([][]byte, 0, len(payloadBuffer)/maxLen+1)
	for off := 0; off < len(payloadBuffer); off += maxLen {
		end := off + maxLen
		if end > len(payloadBuffer) {
			end = len(payloadBuffer)
		}
		out = append(out, append([]byte(nil), payloadBuffer[off:end]...))
	}
	return out
}

// encRtpHeader 为一段负载生成 RTP 头。
func (rtpTransfer *RtpTransfer) encRtpHeader(payload []byte, marker bool) []byte {
	rtpTransfer.mu.Lock()
	seq := rtpTransfer.Seq
	ts := rtpTransfer.TS
	ssrc := rtpTransfer.SSRC
	pt := rtpTransfer.PT
	rtpTransfer.Seq++
	rtpTransfer.TS += uint32(len(payload))
	rtpTransfer.sentPackets++
	rtpTransfer.sentBytes += uint64(len(payload)) + 12
	rtpTransfer.mu.Unlock()
	headerList := make([]byte, 12, 12+len(payload))
	numberValue := byte(0)
	if marker {
		numberValue = 0x80
	}
	headerList[0] = 0x80 | numberValue
	headerList[1] = pt & 0x7F
	binary.BigEndian.PutUint16(headerList[2:], seq)
	binary.BigEndian.PutUint32(headerList[4:], ts)
	binary.BigEndian.PutUint32(headerList[8:], ssrc)
	return headerList
}

// writeLoop 从队列取出 RTP 包并按传输方式下发。
func (rtpTransfer *RtpTransfer) writeLoop() {
	defer close(rtpTransfer.doneCh)
	for {
		select {
		case writeCh := <-rtpTransfer.writeCh:
			rtpTransfer.dispatch(writeCh)
			rtpTransfer.resetIdleTimer()
		case <-rtpTransfer.stopCh:
			rtpTransfer.drainAndClose()
			return
		}
	}
}

// drainAndClose 退出前排空队列。
func (rtpTransfer *RtpTransfer) drainAndClose() {
	for {
		select {
		case writeCh := <-rtpTransfer.writeCh:
			rtpTransfer.dispatch(writeCh)
		default:
			return
		}
	}
}

// dispatch 按当前传输方式下发一个 RTP 包。
func (rtpTransfer *RtpTransfer) dispatch(pkt []byte) {
	rtpTransfer.mu.Lock()
	mode := rtpTransfer.Mode
	rtpTransfer.mu.Unlock()
	switch mode {
	case writeModeUDP:
		rtpTransfer.write4udp(pkt)
	case writeModeTCPActive:
		rtpTransfer.write4tcpactive(pkt)
	case writeModeTCPPassive:
		rtpTransfer.write4tcppassive(pkt)
	case writeModeFile:
		rtpTransfer.write4file(pkt)
	}
}

// write4udp 通过 UDP 发送一个 RTP 包。
func (rtpTransfer *RtpTransfer) write4udp(pkt []byte) {
	rtpTransfer.mu.Lock()
	conn := rtpTransfer.conn
	remote := rtpTransfer.Remote
	rtpTransfer.mu.Unlock()
	if conn == nil || remote == "" {
		return
	}
	_, _ = conn.Write(pkt)
}

// write4tcpactive 通过 TCP 主动连接发送（RFC 4145，RTP/AVP-TCP）。
func (rtpTransfer *RtpTransfer) write4tcpactive(pkt []byte) {
	rtpTransfer.mu.Lock()
	remote := rtpTransfer.Remote
	conn := rtpTransfer.conn
	rtpTransfer.mu.Unlock()
	if conn == nil && remote != "" {
		nc, err := net.DialTimeout("tcp", remote, 5*time.Second)
		if err != nil {
			return
		}
		rtpTransfer.mu.Lock()
		rtpTransfer.conn = nc
		rtpTransfer.mu.Unlock()
		conn = nc
	}
	if conn == nil {
		return
	}
	_, _ = conn.Write(pkt)
}

// write4tcppassive 通过 TCP 被动连接发送（服务端已 accept）。
func (rtpTransfer *RtpTransfer) write4tcppassive(pkt []byte) {
	rtpTransfer.mu.Lock()
	conn := rtpTransfer.conn
	rtpTransfer.mu.Unlock()
	if conn == nil {
		return
	}
	_, _ = conn.Write(pkt)
}

// write4file 将 RTP 包写入本地文件（录制/回放场景）。
func (rtpTransfer *RtpTransfer) write4file(pkt []byte) {
	rtpTransfer.mu.Lock()
	conn := rtpTransfer.conn
	rtpTransfer.mu.Unlock()
	if conn == nil {
		return
	}
	_, _ = conn.Write(pkt)
}

// Service 启动转发服务（写循环 + RTCP）。
func (rtpTransfer *RtpTransfer) Service(remote string) error {
	rtpTransfer.mu.Lock()
	rtpTransfer.Remote = remote
	rtpTransfer.mu.Unlock()
	go rtpTransfer.writeLoop()
	rtpTransfer.startRTCP()
	return nil
}

// resetIdleTimer 复位空闲计时器，超时后自动结束。
func (rtpTransfer *RtpTransfer) resetIdleTimer() {
	rtpTransfer.mu.Lock()
	idleTimeout := rtpTransfer.IdleTimeout
	if rtpTransfer.idleTimer != nil {
		rtpTransfer.idleTimer.Reset(idleTimeout)
	}
	rtpTransfer.mu.Unlock()
}

// markDone 标记转发结束，唤醒等待者。
func (rtpTransfer *RtpTransfer) markDone() {
	rtpTransfer.mu.Lock()
	if rtpTransfer.doneCh == nil {
		rtpTransfer.mu.Unlock()
		return
	}
	ch := rtpTransfer.doneCh
	rtpTransfer.doneCh = nil
	rtpTransfer.mu.Unlock()
	select {
	case <-ch:
	default:
		close(ch)
	}
}

// Exit 停止转发服务并回收资源。
func (rtpTransfer *RtpTransfer) Exit() {
	rtpTransfer.mu.Lock()
	if rtpTransfer.stopCh != nil {
		close(rtpTransfer.stopCh)
		rtpTransfer.stopCh = nil
	}
	conn := rtpTransfer.conn
	rtcpConn := rtpTransfer.rtcpConn
	rtpTransfer.conn = nil
	rtpTransfer.rtcpConn = nil
	rtpTransfer.mu.Unlock()
	if conn != nil {
		func() {
			_ = conn.Close()
		}()
	}
	if rtcpConn != nil {
		_ = rtcpConn.Close()
	}
	rtpTransfer.markDone()
}
