// Package media —— ISMServer 逆向还原（Receiver.go）。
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
func NewReceiver(hub *Hub, recordID string) *Receiver {
	receiver := &Receiver{
		ID:       recordID,
		hub:      hub,
		streamID: recordID,
		jitter:   newRTPJitterBuffer(),
		done:     make(chan struct{}),
	}
	receiver.demux = NewPSDemuxer(func(pSFrame PSFrame) { receiver.publishFrames(pSFrame) })
	receiver.stats.StartTime = time.Now()
	return receiver
}

func (receiver *Receiver) publishFrames(pSFrame PSFrame) {
	framesValue := receiver.hub.GetOrCreate(receiver.streamID)
	framesValue.Publish(pSFrame)
	receiver.mu.Lock()
	receiver.stats.Frames++
	receiver.mu.Unlock()
}

// Start 启动接收：按 mode 建立传输并进入收包循环。
func (receiver *Receiver) Start(mode string, localPort, remotePort int, remoteIP string) error {
	receiver.mu.Lock()
	receiver.mode = mode
	receiver.mu.Unlock()
	switch mode {
	case "tcp-active":
		return receiver.startTCPActive(remoteIP, remotePort)
	case "tcp-passive":
		return receiver.startTCPPassive(localPort)
	default:
		return receiver.startUDP(localPort, remoteIP, remotePort)
	}
}

func (receiver *Receiver) startUDP(localPort int, remoteIP string, remotePort int) error {
	addr := &net.UDPAddr{Port: localPort}
	if remoteIP != "" {
		ra, err := net.ResolveUDPAddr("udp", net.JoinHostPort(remoteIP, itoa(remotePort)))
		if err != nil {
			return err
		}
		receiver.mu.Lock()
		receiver.remote = ra
		receiver.mu.Unlock()
	}
	conn, err := net.ListenPacket("udp", addr.String())
	if err != nil {
		return err
	}
	receiver.mu.Lock()
	receiver.conn = conn
	if ua, ok := conn.LocalAddr().(*net.UDPAddr); ok {
		receiver.localPort = ua.Port
	}
	receiver.mu.Unlock()
	receiver.stopWG.Add(1)
	go func() {
		defer receiver.stopWG.Done()
		payloadBuffer := make([]byte, 65536)
		for {
			select {
			case <-receiver.done:
				return
			default:
			}
			udpValue, _, err := conn.ReadFrom(payloadBuffer)
			if err != nil {
				if errors.Is(err, net.ErrClosed) {
					return
				}
				receiver.stats.Errors++
				continue
			}
			receiver.handleRTP(payloadBuffer[:udpValue])
		}
	}()
	// RTCP 发送周期任务
	receiver.stopWG.Add(1)
	go func() {
		defer receiver.stopWG.Done()
		receiver.rtcpLoop()
	}()
	return nil
}

// handleRTP 解析 RTP 头（RFC3550）并分发 PS 负载。
func (receiver *Receiver) handleRTP(pkt []byte) {
	if len(pkt) < 12 {
		receiver.stats.Errors++
		return
	}
	cc := int(pkt[0] & 0x0F)
	pt := pkt[1] & 0x7F
	seq := binary.BigEndian.Uint16(pkt[2:4])
	_ = pt
	headerLen := 12 + cc*4
	if len(pkt) <= headerLen {
		receiver.stats.Errors++
		return
	}
	payload := pkt[headerLen:]
	receiver.mu.Lock()
	receiver.stats.RTPPackets++
	receiver.stats.Packets++
	receiver.stats.Bytes += uint64(len(pkt))
	if receiver.hasSeq && int16(seq-receiver.lastSeq) > 1 {
		receiver.stats.Lost += uint64(int16(seq-receiver.lastSeq) - 1)
	}
	receiver.lastSeq = seq
	receiver.hasSeq = true
	receiver.mu.Unlock()
	// PS 流按 RTP 顺序整体解析
	receiver.demux.Push(payload)
}

// handleOrderedRTP 抖动缓冲重排后的顺序输入（保序场景）。
func (receiver *Receiver) handleOrderedRTP(seq uint16, payload []byte) {
	receiver.jitter.Push(seq, payload)
	for _, rtpValue := range receiver.jitter.Drain() {
		receiver.demux.Push(rtpValue)
	}
}

// handleAudioRTP 音频 RTP 专用入口（PT 静态判定后直通 PS/裸流）。
func (receiver *Receiver) handleAudioRTP(pkt []byte) {
	if len(pkt) < 12 {
		return
	}
	receiver.demux.Push(pkt[12:])
}

// readTCPStream 从 TCP 连接读取 GB28181 TCP 封装帧（2 字节大端长度前缀）。
func (receiver *Receiver) readTCPStream() {
	conn := receiver.tcpConn
	if conn == nil {
		return
	}
	receiver.stopWG.Add(1)
	go func() {
		defer receiver.stopWG.Done()
		hdr := make([]byte, 2)
		readBuffer := make([]byte, 65536)
		for {
			select {
			case <-receiver.done:
				return
			default:
			}
			if _, err := io.ReadFull(conn, hdr); err != nil {
				return
			}
			numberValue := int(binary.BigEndian.Uint16(hdr))
			if numberValue <= 0 || numberValue > 65535 {
				receiver.stats.Errors++
				continue
			}
			if _, err := io.ReadFull(conn, readBuffer[:numberValue]); err != nil {
				return
			}
			receiver.handleRTP(readBuffer[:numberValue])
		}
	}()
}

func (receiver *Receiver) rtcpLoop() {
	loopValue := time.NewTicker(5 * time.Second)
	defer loopValue.Stop()
	for {
		select {
		case <-receiver.done:
			return
		case <-loopValue.C:
			receiver.sendRTCPSR()
		}
	}
}

func (receiver *Receiver) sendRTCPSR() {
	receiver.mu.Lock()
	conn := receiver.conn
	remote := receiver.remote
	receiver.mu.Unlock()
	if conn == nil || remote == nil {
		return
	}
	// Sender Report：PT=200, length 在末尾以 32bit 字计
	rtcpsrMessage := make([]byte, 28)
	rtcpsrMessage[0] = 0x80 | 200
	rtcpsrMessage[1] = 6 // (28/4)-1
	binary.BigEndian.PutUint32(rtcpsrMessage[4:8], uint32(time.Now().Unix()))
	_, _ = conn.WriteTo(rtcpsrMessage, remote)
}

func (receiver *Receiver) sendRTCPNACK(missingSeq []uint16) {
	receiver.mu.Lock()
	conn := receiver.conn
	remote := receiver.remote
	receiver.mu.Unlock()
	if conn == nil || remote == nil {
		return
	}
	count := len(missingSeq)
	if count == 0 {
		return
	}
	rtcpnackMessage := make([]byte, 12+8*count)
	rtcpnackMessage[0] = 0x80 | 205 // generic NACK
	rtcpnackMessage[1] = byte(3 + 2*count)
	srcSSRC, err := strconv.ParseUint(receiver.ID, 10, 32)
	if err != nil || srcSSRC == 0 {
		srcSSRC = 1
	}
	binary.BigEndian.PutUint32(rtcpnackMessage[8:12], uint32(srcSSRC))
	for i, seq := range missingSeq {
		off := 12 + 8*i
		binary.BigEndian.PutUint16(rtcpnackMessage[off:off+2], seq)
		binary.BigEndian.PutUint16(rtcpnackMessage[off+2:off+4], 0xFFFF)
	}
	_, _ = conn.WriteTo(rtcpnackMessage, remote)
}

// startTCPPassive 监听本地端口等待设备以 TCP 主动连接（GB28181 TCP passive）。
func (receiver *Receiver) startTCPPassive(localPort int) error {
	ln, err := net.Listen("tcp", net.JoinHostPort("", itoa(localPort)))
	if err != nil {
		return err
	}
	receiver.mu.Lock()
	receiver.listener = ln
	receiver.localPort = ln.Addr().(*net.TCPAddr).Port
	receiver.mu.Unlock()
	receiver.stopWG.Add(1)
	go func() {
		defer receiver.stopWG.Done()
		for {
			passiveValue, err := ln.Accept()
			if err != nil {
				select {
				case <-receiver.done:
					return
				default:
					continue
				}
			}
			receiver.mu.Lock()
			if receiver.tcpConn != nil {
				receiver.mu.Unlock()
				passiveValue.Close()
				continue
			}
			receiver.tcpConn = passiveValue
			receiver.mu.Unlock()
			go func() {
				defer receiver.stopWG.Done()
				receiver.readTCPStream()
			}()
			return
		}
	}()
	return nil
}

// startTCPActive 主动连接设备 RTP/TCP 端口（GB28181 TCP active）。
func (receiver *Receiver) startTCPActive(ip string, port int) error {
	activeValue, err := net.DialTimeout("tcp", net.JoinHostPort(ip, itoa(port)), 5*time.Second)
	if err != nil {
		return err
	}
	receiver.mu.Lock()
	receiver.tcpConn = activeValue
	receiver.mu.Unlock()
	receiver.readTCPStream()
	return nil
}

// Stop 停止接收并释放资源。
func (receiver *Receiver) Stop() {
	receiver.doneOnce.Do(func() { close(receiver.done) })
	receiver.mu.Lock()
	if receiver.conn != nil {
		receiver.conn.Close()
	}
	if receiver.listener != nil {
		receiver.listener.Close()
	}
	if receiver.tcpConn != nil {
		receiver.tcpConn.Close()
	}
	receiver.mu.Unlock()
	receiver.stopWG.Wait()
}

// Stats 返回接收统计快照。
func (receiver *Receiver) Stats() ReceiverStats {
	receiver.mu.Lock()
	defer receiver.mu.Unlock()
	return receiver.stats
}

// LocalPort 返回实际监听端口。
func (receiver *Receiver) LocalPort() int {
	receiver.mu.Lock()
	defer receiver.mu.Unlock()
	return receiver.localPort
}

func itoa(i int) string { return strconv.Itoa(i) }
