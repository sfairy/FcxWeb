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
func (audioSender *AudioSender) SendG711(pcm []byte) {
	if audioSender == nil || audioSender.conn == nil || audioSender.peer == nil || audioSender.closed {
		return
	}
	pkt := make([]byte, 12+len(pcm))
	pkt[0] = 0x80 // V=2 P=0
	pkt[1] = 8    // PT=PCMA
	pkt[2] = byte(audioSender.timestamp >> 8)
	pkt[3] = byte(audioSender.timestamp >> 16)
	pkt[4] = byte(audioSender.timestamp >> 24)
	pkt[6] = byte(audioSender.ssrc >> 8)
	pkt[7] = byte(audioSender.ssrc >> 16)
	pkt[8] = byte(audioSender.ssrc >> 24)
	copy(pkt[12:], pcm)
	_, _ = audioSender.conn.WriteTo(pkt, audioSender.peer)
	audioSender.timestamp += uint32(len(pcm))
}

// Stop 关闭发送器。
func (audioSender *AudioSender) Stop() {
	if audioSender == nil || audioSender.closed {
		return
	}
	audioSender.closed = true
	close(audioSender.stopCh)
	if audioSender.conn != nil {
		audioSender.conn.Close()
	}
}

var _ = time.Second
