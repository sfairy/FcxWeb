// Package media —— ISMServer 逆向还原（receiver.go）。
//
// RTP 接收器：支持 UDP 单播/组播、TCP passive（RFC4145 passive/active 近似 GB28181
// TCP 被动收流）、TCP active（主动连设备）。RFC3550 头解析、按 SSRC 建流、
// PS 解封装后发布到 Hub。
package media

import (
	"encoding/binary"
	"errors"
	"io"
	"net"
	"strconv"
	"sync"
	"time"
)

// ReceiverStats 接收统计。
type ReceiverStats struct {
	Packets    uint64
	Bytes      uint64
	Frames     uint64
	RTPPackets uint64
	Lost       uint64
	Errors     uint64
	StartTime  time.Time
}

// Receiver 一路接收会话：绑定 SSRC、远端地址与发布目标。
type Receiver struct {
	mu       sync.Mutex
	ID       string // SSRC 或会话 ID
	hub      *Hub
	streamID string

	localPort int
	remote    *net.UDPAddr
	conn      net.PacketConn
	tcpConn   net.Conn
	mode      string // udp / tcp-passive / tcp-active
	listener  net.Listener
	demux     *PSDemuxer
	jitter    *rtpJitterBuffer

	stats   ReceiverStats
	lastSeq uint16
	hasSeq  bool

	done     chan struct{}
	doneOnce sync.Once
	stopWG   sync.WaitGroup

	// RTCP
	rtcpReportAt time.Time
}

// NewReceiver 创建接收器。
func NewReceiver(hub *Hub, id string) *Receiver {
	r := &Receiver{
		ID:       id,
		hub:      hub,
		streamID: id,
		jitter:   newRTPJitterBuffer(),
		done:     make(chan struct{}),
	}
	r.demux = NewPSDemuxer(func(f PSFrame) { r.publishFrames(f) })
	r.stats.StartTime = time.Now()
	return r
}

func (r *Receiver) publishFrames(f PSFrame) {
	s := r.hub.GetOrCreate(r.streamID)
	s.Publish(f)
	r.mu.Lock()
	r.stats.Frames++
	r.mu.Unlock()
}

// Start 启动接收：按 mode 建立传输并进入收包循环。
func (r *Receiver) Start(mode string, localPort, remotePort int, remoteIP string) error {
	r.mu.Lock()
	r.mode = mode
	r.mu.Unlock()
	switch mode {
	case "tcp-active":
		return r.startTCPActive(remoteIP, remotePort)
	case "tcp-passive":
		return r.startTCPPassive(localPort)
	default:
		return r.startUDP(localPort, remoteIP, remotePort)
	}
}

func (r *Receiver) startUDP(localPort int, remoteIP string, remotePort int) error {
	addr := &net.UDPAddr{Port: localPort}
	if remoteIP != "" {
		ra, err := net.ResolveUDPAddr("udp", net.JoinHostPort(remoteIP, itoa(remotePort)))
		if err != nil {
			return err
		}
		r.mu.Lock()
		r.remote = ra
		r.mu.Unlock()
	}
	conn, err := net.ListenPacket("udp", addr.String())
	if err != nil {
		return err
	}
	r.mu.Lock()
	r.conn = conn
	if ua, ok := conn.LocalAddr().(*net.UDPAddr); ok {
		r.localPort = ua.Port
	}
	r.mu.Unlock()
	r.stopWG.Add(1)
	go func() {
		defer r.stopWG.Done()
		buf := make([]byte, 65536)
		for {
			select {
			case <-r.done:
				return
			default:
			}
			n, _, err := conn.ReadFrom(buf)
			if err != nil {
				if errors.Is(err, net.ErrClosed) {
					return
				}
				r.stats.Errors++
				continue
			}
			r.handleRTP(buf[:n])
		}
	}()
	// RTCP 发送周期任务
	r.stopWG.Add(1)
	go func() {
		defer r.stopWG.Done()
		r.rtcpLoop()
	}()
	return nil
}

// handleRTP 解析 RTP 头（RFC3550）并分发 PS 负载。
func (r *Receiver) handleRTP(pkt []byte) {
	if len(pkt) < 12 {
		r.stats.Errors++
		return
	}
	cc := int(pkt[0] & 0x0F)
	pt := pkt[1] & 0x7F
	seq := binary.BigEndian.Uint16(pkt[2:4])
	_ = pt
	headerLen := 12 + cc*4
	if len(pkt) <= headerLen {
		r.stats.Errors++
		return
	}
	payload := pkt[headerLen:]
	r.mu.Lock()
	r.stats.RTPPackets++
	r.stats.Packets++
	r.stats.Bytes += uint64(len(pkt))
	if r.hasSeq && int16(seq-r.lastSeq) > 1 {
		r.stats.Lost += uint64(int16(seq-r.lastSeq) - 1)
	}
	r.lastSeq = seq
	r.hasSeq = true
	r.mu.Unlock()
	// PS 流按 RTP 顺序整体解析
	r.demux.Push(payload)
}

// handleOrderedRTP 抖动缓冲重排后的顺序输入（保序场景）。
func (r *Receiver) handleOrderedRTP(seq uint16, payload []byte) {
	r.jitter.Push(seq, payload)
	for _, f := range r.jitter.Drain() {
		r.demux.Push(f)
	}
}

// handleAudioRTP 音频 RTP 专用入口（PT 静态判定后直通 PS/裸流）。
func (r *Receiver) handleAudioRTP(pkt []byte) {
	if len(pkt) < 12 {
		return
	}
	r.demux.Push(pkt[12:])
}

// readTCPStream 从 TCP 连接读取 GB28181 TCP 封装帧（2 字节大端长度前缀）。
func (r *Receiver) readTCPStream() {
	conn := r.tcpConn
	if conn == nil {
		return
	}
	r.stopWG.Add(1)
	go func() {
		defer r.stopWG.Done()
		hdr := make([]byte, 2)
		buf := make([]byte, 65536)
		for {
			select {
			case <-r.done:
				return
			default:
			}
			if _, err := io.ReadFull(conn, hdr); err != nil {
				return
			}
			n := int(binary.BigEndian.Uint16(hdr))
			if n <= 0 || n > 65535 {
				r.stats.Errors++
				continue
			}
			if _, err := io.ReadFull(conn, buf[:n]); err != nil {
				return
			}
			r.handleRTP(buf[:n])
		}
	}()
}

func (r *Receiver) rtcpLoop() {
	t := time.NewTicker(5 * time.Second)
	defer t.Stop()
	for {
		select {
		case <-r.done:
			return
		case <-t.C:
			r.sendRTCPSR()
		}
	}
}

func (r *Receiver) sendRTCPSR() {
	r.mu.Lock()
	conn := r.conn
	remote := r.remote
	r.mu.Unlock()
	if conn == nil || remote == nil {
		return
	}
	// Sender Report：PT=200, length 在末尾以 32bit 字计
	msg := make([]byte, 28)
	msg[0] = 0x80 | 200
	msg[1] = 6 // (28/4)-1
	binary.BigEndian.PutUint32(msg[4:8], uint32(time.Now().Unix()))
	_, _ = conn.WriteTo(msg, remote)
}

func (r *Receiver) sendRTCPNACK(missingSeq []uint16) {
	r.mu.Lock()
	conn := r.conn
	remote := r.remote
	r.mu.Unlock()
	if conn == nil || remote == nil {
		return
	}
	n := len(missingSeq)
	if n == 0 {
		return
	}
	msg := make([]byte, 12+8*n)
	msg[0] = 0x80 | 205 // generic NACK
	msg[1] = byte(3 + 2*n)
	srcSSRC, err := strconv.ParseUint(r.ID, 10, 32)
	if err != nil || srcSSRC == 0 {
		srcSSRC = 1
	}
	binary.BigEndian.PutUint32(msg[8:12], uint32(srcSSRC))
	for i, seq := range missingSeq {
		off := 12 + 8*i
		binary.BigEndian.PutUint16(msg[off:off+2], seq)
		binary.BigEndian.PutUint16(msg[off+2:off+4], 0xFFFF)
	}
	_, _ = conn.WriteTo(msg, remote)
}

// startTCPPassive 监听本地端口等待设备以 TCP 主动连接（GB28181 TCP passive）。
func (r *Receiver) startTCPPassive(localPort int) error {
	ln, err := net.Listen("tcp", net.JoinHostPort("", itoa(localPort)))
	if err != nil {
		return err
	}
	r.mu.Lock()
	r.listener = ln
	r.localPort = ln.Addr().(*net.TCPAddr).Port
	r.mu.Unlock()
	r.stopWG.Add(1)
	go func() {
		defer r.stopWG.Done()
		for {
			c, err := ln.Accept()
			if err != nil {
				select {
				case <-r.done:
					return
				default:
					continue
				}
			}
			r.mu.Lock()
			if r.tcpConn != nil {
				r.mu.Unlock()
				c.Close()
				continue
			}
			r.tcpConn = c
			r.mu.Unlock()
			go func() {
				defer r.stopWG.Done()
				r.readTCPStream()
			}()
			return
		}
	}()
	return nil
}

// startTCPActive 主动连接设备 RTP/TCP 端口（GB28181 TCP active）。
func (r *Receiver) startTCPActive(ip string, port int) error {
	c, err := net.DialTimeout("tcp", net.JoinHostPort(ip, itoa(port)), 5*time.Second)
	if err != nil {
		return err
	}
	r.mu.Lock()
	r.tcpConn = c
	r.mu.Unlock()
	r.readTCPStream()
	return nil
}

// Stop 停止接收并释放资源。
func (r *Receiver) Stop() {
	r.doneOnce.Do(func() { close(r.done) })
	r.mu.Lock()
	if r.conn != nil {
		r.conn.Close()
	}
	if r.listener != nil {
		r.listener.Close()
	}
	if r.tcpConn != nil {
		r.tcpConn.Close()
	}
	r.mu.Unlock()
	r.stopWG.Wait()
}

// Stats 返回接收统计快照。
func (r *Receiver) Stats() ReceiverStats {
	r.mu.Lock()
	defer r.mu.Unlock()
	return r.stats
}

// LocalPort 返回实际监听端口。
func (r *Receiver) LocalPort() int {
	r.mu.Lock()
	defer r.mu.Unlock()
	return r.localPort
}

func itoa(i int) string { return strconv.Itoa(i) }
