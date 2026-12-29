package server

import (
	"net"
	"time"
)

// AudioSender 语音对讲（G711A）音频发送器。
type AudioSender struct {
	conn      net.PacketConn
	peer      net.Addr
	ssrc      uint32
	timestamp uint32
	transport string
	stopCh    chan struct{}
	closed    bool
}

// NewAudioSenderWithTransport 基于已连接的本端端口创建对讲发送器。
func NewAudioSenderWithTransport(conn net.PacketConn, peer net.Addr, ssrc uint32, transport string) *AudioSender {
	return &AudioSender{
		conn:      conn,
		peer:      peer,
		ssrc:      ssrc,
		timestamp: rtpTimestampSeed(),
		transport: transport,
		stopCh:    make(chan struct{}),
	}
}

// SendG711 将 PCM/G711 载荷以 RTP 封装发送至设备。
func (a *AudioSender) SendG711(pcm []byte) {
	if a == nil || a.conn == nil || a.peer == nil || a.closed {
		return
	}
	pkt := make([]byte, 12+len(pcm))
	pkt[0] = 0x80 // V=2 P=0
	pkt[1] = 8    // PT=PCMA
	pkt[2] = byte(a.timestamp >> 8)
	pkt[3] = byte(a.timestamp >> 16)
	pkt[4] = byte(a.timestamp >> 24)
	pkt[6] = byte(a.ssrc >> 8)
	pkt[7] = byte(a.ssrc >> 16)
	pkt[8] = byte(a.ssrc >> 24)
	copy(pkt[12:], pcm)
	_, _ = a.conn.WriteTo(pkt, a.peer)
	a.timestamp += uint32(len(pcm))
}

// Stop 关闭发送器。
func (a *AudioSender) Stop() {
	if a == nil || a.closed {
		return
	}
	a.closed = true
	close(a.stopCh)
	if a.conn != nil {
		a.conn.Close()
	}
}

var _ = time.Second
