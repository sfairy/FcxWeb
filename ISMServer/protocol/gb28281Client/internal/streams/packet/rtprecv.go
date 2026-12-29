// Package packet —— ISMServer 逆向还原（rtprecv.go）。
//
// 依据 analysis/symbols.json：RtpReceiver 提供 UDP/RTP 收流：Start 绑定端口、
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
func (r *RtpReceiver) LocalPort() int {
	r.mu.Lock()
	defer r.mu.Unlock()
	if r.Listener == nil {
		return r.port
	}
	if addr, ok := r.Listener.LocalAddr().(*net.UDPAddr); ok {
		return addr.Port
	}
	return r.port
}

// Start 绑定端口并开始收包。
func (r *RtpReceiver) Start() error {
	r.mu.Lock()
	if r.running {
		r.mu.Unlock()
		return errors.New("packet: receiver already running")
	}
	pc, err := net.ListenPacket("udp", net.JoinHostPort("", itoa(r.port)))
	if err != nil {
		r.mu.Unlock()
		return err
	}
	r.Listener = pc
	r.running = true
	r.stopCh = make(chan struct{})
	r.doneCh = make(chan struct{})
	r.mu.Unlock()
	go r.readLoop(pc)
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
func (r *RtpReceiver) readLoop(pc net.PacketConn) {
	defer func() {
		r.mu.Lock()
		r.running = false
		r.Listener = nil
		r.mu.Unlock()
		close(r.doneCh)
	}()
	buf := make([]byte, 65535)
	for {
		select {
		case <-r.stopCh:
			return
		default:
		}
		_ = pc.SetReadDeadline(time.Now().Add(r.timeout))
		n, _, err := pc.ReadFrom(buf)
		if err != nil {
			return
		}
		payload, err := parseRTP(buf[:n])
		if err != nil {
			r.mu.Lock()
			r.errs++
			r.mu.Unlock()
			continue
		}
		r.mu.Lock()
		r.pkts++
		r.bytes += uint64(n)
		r.mu.Unlock()
		select {
		case r.Out <- payload:
		case <-r.stopCh:
			return
		default:
		}
	}
}

// parseRTP 解析 RTP 头，返回负载；同时校验版本与 CC 长度。
func parseRTP(b []byte) ([]byte, error) {
	if len(b) < 12 {
		return nil, ErrRtpBadHeader
	}
	if b[0]>>6 != 2 {
		return nil, ErrRtpBadHeader
	}
	cc := int(b[0] & 0x0F)
	off := 12 + 4*cc
	if len(b) <= off {
		return nil, ErrRtpBadHeader
	}
	return b[off:], nil
}

// rtpSSRC 解析 RTP 头中的 SSRC。
func rtpSSRC(b []byte) (uint32, error) {
	if len(b) < 12 {
		return 0, ErrRtpBadHeader
	}
	cc := int(b[0] & 0x0F)
	if len(b) < 12+4*cc+4 {
		return 0, ErrRtpBadHeader
	}
	return binary.BigEndian.Uint32(b[8 : 12+4*cc]), nil
}

// Stop 停止收包并释放端口。
func (r *RtpReceiver) Stop() {
	r.mu.Lock()
	if !r.running {
		pc := r.Listener
		r.mu.Unlock()
		if pc != nil {
			_ = pc.Close()
		}
		return
	}
	pc := r.Listener
	r.Listener = nil
	r.running = false
	stop := r.stopCh
	done := r.doneCh
	r.stopCh = nil
	r.mu.Unlock()
	close(stop)
	_ = pc.Close()
	<-done
}
