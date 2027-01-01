// Package packet —— ISMServer 逆向还原（Rtprecv.go）。
//
// 依据 legacy/analysis/symbols.json：RtpReceiver 提供 UDP/RTP 收流：Start 绑定端口、
// readLoop 收包重组、Stop 释放资源、LocalPort 返回本地端口。
// RFC 3550 RTP 头解析 + GB28181 PS 流去重组。
package packet

import (
	"encoding/binary"
	"errors"
	"net"
	"sync"
	"time"
)

// RtpReceiver 为一路 RTP 收流器。
type RtpReceiver struct {
	mu       sync.Mutex
	port     int
	Listener net.PacketConn
	running  bool
	stopCh   chan struct{}
	doneCh   chan struct{}
	Out      chan []byte
	lastSeq  uint32
	hasSeq   bool
	pkts     uint64
	bytes    uint64
	errs     uint64
	bufSize  int
	timeout  time.Duration
}

// NewRtpReceiver 创建一个 RTP 收流器。
func NewRtpReceiver(port int) *RtpReceiver {
	return &RtpReceiver{
		port:    port,
		Out:     make(chan []byte, 512),
		bufSize: 65536,
		timeout: 30 * time.Second,
	}
}

// ErrRtpBadHeader 表示 RTP 头非法。
var ErrRtpBadHeader = errors.New("packet: bad rtp header")

// LocalPort 返回实际绑定的本地端口。
func (rtpReceiver *RtpReceiver) LocalPort() int {
	rtpReceiver.mu.Lock()
	defer rtpReceiver.mu.Unlock()
	if rtpReceiver.Listener == nil {
		return rtpReceiver.port
	}
	if addr, ok := rtpReceiver.Listener.LocalAddr().(*net.UDPAddr); ok {
		return addr.Port
	}
	return rtpReceiver.port
}

// Start 绑定端口并开始收包。
func (rtpReceiver *RtpReceiver) Start() error {
	rtpReceiver.mu.Lock()
	if rtpReceiver.running {
		rtpReceiver.mu.Unlock()
		return errors.New("packet: receiver already running")
	}
	pc, err := net.ListenPacket("udp", net.JoinHostPort("", itoa(rtpReceiver.port)))
	if err != nil {
		rtpReceiver.mu.Unlock()
		return err
	}
	rtpReceiver.Listener = pc
	rtpReceiver.running = true
	rtpReceiver.stopCh = make(chan struct{})
	rtpReceiver.doneCh = make(chan struct{})
	rtpReceiver.mu.Unlock()
	go rtpReceiver.readLoop(pc)
	return nil
}

// itoa 将端口号转为字符串。
func itoa(port int) string {
	if port <= 0 {
		return "0"
	}
	digits := []byte{}
	for port > 0 {
		digits = append([]byte{byte('0' + port%10)}, digits...)
		port /= 10
	}
	return string(digits)
}

// readLoop 循环收包并解析 RTP 头。
func (rtpReceiver *RtpReceiver) readLoop(pc net.PacketConn) {
	defer func() {
		rtpReceiver.mu.Lock()
		rtpReceiver.running = false
		rtpReceiver.Listener = nil
		rtpReceiver.mu.Unlock()
		close(rtpReceiver.doneCh)
	}()
	readBuffer := make([]byte, 65535)
	for {
		select {
		case <-rtpReceiver.stopCh:
			return
		default:
		}
		_ = pc.SetReadDeadline(time.Now().Add(rtpReceiver.timeout))
		loopValue, _, err := pc.ReadFrom(readBuffer)
		if err != nil {
			return
		}
		payload, err := parseRTP(readBuffer[:loopValue])
		if err != nil {
			rtpReceiver.mu.Lock()
			rtpReceiver.errs++
			rtpReceiver.mu.Unlock()
			continue
		}
		rtpReceiver.mu.Lock()
		rtpReceiver.pkts++
		rtpReceiver.bytes += uint64(loopValue)
		rtpReceiver.mu.Unlock()
		select {
		case rtpReceiver.Out <- payload:
		case <-rtpReceiver.stopCh:
			return
		default:
		}
	}
}

// parseRTP 解析 RTP 头，返回负载；同时校验版本与 CC 长度。
func parseRTP(payload []byte) ([]byte, error) {
	if len(payload) < 12 {
		return nil, ErrRtpBadHeader
	}
	if payload[0]>>6 != 2 {
		return nil, ErrRtpBadHeader
	}
	cc := int(payload[0] & 0x0F)
	off := 12 + 4*cc
	if len(payload) <= off {
		return nil, ErrRtpBadHeader
	}
	return payload[off:], nil
}

// rtpSSRC 解析 RTP 头中的 SSRC。
func rtpSSRC(payload []byte) (uint32, error) {
	if len(payload) < 12 {
		return 0, ErrRtpBadHeader
	}
	cc := int(payload[0] & 0x0F)
	if len(payload) < 12+4*cc+4 {
		return 0, ErrRtpBadHeader
	}
	return binary.BigEndian.Uint32(payload[8 : 12+4*cc]), nil
}

// Stop 停止收包并释放端口。
func (rtpReceiver *RtpReceiver) Stop() {
	rtpReceiver.mu.Lock()
	if !rtpReceiver.running {
		pc := rtpReceiver.Listener
		rtpReceiver.mu.Unlock()
		if pc != nil {
			_ = pc.Close()
		}
		return
	}
	pc := rtpReceiver.Listener
	rtpReceiver.Listener = nil
	rtpReceiver.running = false
	stop := rtpReceiver.stopCh
	done := rtpReceiver.doneCh
	rtpReceiver.stopCh = nil
	rtpReceiver.mu.Unlock()
	close(stop)
	_ = pc.Close()
	<-done
}
