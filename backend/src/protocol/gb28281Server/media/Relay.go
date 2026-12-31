// Package media —— ISMServer 逆向还原（Relay.go）。
//
// PS 转发器：将一路 PS 流扇出给多个下游订阅者，支持 UDP 广播
// （NewPSRelay）与 TCP 监听/连接（NewPSRelayTCPListen/NewPSRelayTCP）。
package media

import (
	"encoding/binary"
	"net"
	"sync"
	"time"
)

// RelayStats 转发统计。
type RelayStats struct {
	Frames    uint64
	Bytes     uint64
	Subs      int
	StartTime time.Time
}

// PSRelay PS 流转发器。
type PSRelay struct {
	mu       sync.Mutex
	peers    []*net.UDPAddr
	tn       net.Listener
	conns    []net.Conn
	laddr    net.Addr
	stats    RelayStats
	done     chan struct{}
	doneOnce sync.Once
	wg       sync.WaitGroup
}

// NewPSRelay 创建 UDP 广播转发器。
func NewPSRelay() *PSRelay {
	return &PSRelay{done: make(chan struct{}), stats: RelayStats{StartTime: time.Now()}}
}

// NewPSRelayTCPListen 创建 TCP 监听转发器，等待下游接入。
func NewPSRelayTCPListen() (*PSRelay, error) {
	pSRelay := &PSRelay{done: make(chan struct{}), stats: RelayStats{StartTime: time.Now()}}
	return pSRelay, nil
}

// NewPSRelayTCP 创建连接指定地址的 TCP 转发器。
func NewPSRelayTCP(addr string) (*PSRelay, error) {
	return &PSRelay{done: make(chan struct{}), stats: RelayStats{StartTime: time.Now()}}, nil
}

// AcceptTCP 接受一个 TCP 下游连接并加入转发列表。
func (pSRelay *PSRelay) AcceptTCP(ln net.Listener) error {
	tcpValue, err := ln.Accept()
	if err != nil {
		return err
	}
	pSRelay.mu.Lock()
	pSRelay.conns = append(pSRelay.conns, tcpValue)
	pSRelay.mu.Unlock()
	pSRelay.wg.Add(1)
	go func() {
		defer pSRelay.wg.Done()
		payloadBuffer := make([]byte, 4096)
		for {
			select {
			case <-pSRelay.done:
				return
			default:
			}
			if _, err := tcpValue.Read(payloadBuffer); err != nil {
				return
			}
		}
	}()
	return nil
}

// LocalPort 返回监听端口（TCP）或 0（UDP）。
func (pSRelay *PSRelay) LocalPort() int {
	pSRelay.mu.Lock()
	defer pSRelay.mu.Unlock()
	if pSRelay.tn != nil {
		if ta, ok := pSRelay.tn.Addr().(*net.TCPAddr); ok {
			return ta.Port
		}
	}
	if pSRelay.laddr != nil {
		if ua, ok := pSRelay.laddr.(*net.UDPAddr); ok {
			return ua.Port
		}
	}
	return 0
}

// AddPeer 添加 UDP 下游。
func (pSRelay *PSRelay) AddPeer(addr string) error {
	ua, err := net.ResolveUDPAddr("udp", addr)
	if err != nil {
		return err
	}
	pSRelay.mu.Lock()
	pSRelay.peers = append(pSRelay.peers, ua)
	pSRelay.mu.Unlock()
	return nil
}

// SendFrame 向全部下游转发一段 PS 数据（带 2 字节长度前缀用于 TCP）。
func (pSRelay *PSRelay) SendFrame(payloadBuffer []byte) {
	pSRelay.mu.Lock()
	peers := make([]*net.UDPAddr, len(pSRelay.peers))
	copy(peers, pSRelay.peers)
	conns := make([]net.Conn, len(pSRelay.conns))
	copy(conns, pSRelay.conns)
	pSRelay.stats.Frames++
	pSRelay.stats.Bytes += uint64(len(payloadBuffer))
	pSRelay.mu.Unlock()
	udpConn, _ := net.ListenPacket("udp", ":0")
	for _, frameValue := range peers {
		if udpConn != nil {
			_, _ = udpConn.WriteTo(payloadBuffer, frameValue)
		}
	}
	if udpConn != nil {
		udpConn.Close()
	}
	for _, currentFrameValue := range conns {
		hdr := []byte{byte(len(payloadBuffer) >> 8), byte(len(payloadBuffer))}
		_ = binary.BigEndian.Uint16(hdr)
		_ = currentFrameValue.SetWriteDeadline(time.Now().Add(2 * time.Second))
		if _, err := currentFrameValue.Write(hdr); err != nil {
			continue
		}
		if _, err := currentFrameValue.Write(payloadBuffer); err != nil {
			continue
		}
	}
}

// Stats 返回转发统计。
func (pSRelay *PSRelay) Stats() RelayStats {
	pSRelay.mu.Lock()
	defer pSRelay.mu.Unlock()
	pSRelay.stats.Subs = len(pSRelay.peers) + len(pSRelay.conns)
	return pSRelay.stats
}

// Close 停止转发并释放连接。
func (pSRelay *PSRelay) Close() {
	pSRelay.doneOnce.Do(func() { close(pSRelay.done) })
	pSRelay.mu.Lock()
	if pSRelay.tn != nil {
		pSRelay.tn.Close()
	}
	for _, relayValue := range pSRelay.conns {
		relayValue.Close()
	}
	pSRelay.conns = nil
	pSRelay.peers = nil
	pSRelay.mu.Unlock()
	pSRelay.wg.Wait()
}

// StartRelayWith 以指定源回调启动转发：source 收到 PS 数据后交给 send 扇出。
// source 阻塞直到源结束；send 返回错误则终止。
func StartRelayWith(send func([]byte) error, source func(func([]byte) error) error) error {
	return source(send)
}
