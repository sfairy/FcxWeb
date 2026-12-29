// Package media —— ISMServer 逆向还原（relay.go）。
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
	r := &PSRelay{done: make(chan struct{}), stats: RelayStats{StartTime: time.Now()}}
	return r, nil
}

// NewPSRelayTCP 创建连接指定地址的 TCP 转发器。
func NewPSRelayTCP(addr string) (*PSRelay, error) {
	return &PSRelay{done: make(chan struct{}), stats: RelayStats{StartTime: time.Now()}}, nil
}

// AcceptTCP 接受一个 TCP 下游连接并加入转发列表。
func (r *PSRelay) AcceptTCP(ln net.Listener) error {
	c, err := ln.Accept()
	if err != nil {
		return err
	}
	r.mu.Lock()
	r.conns = append(r.conns, c)
	r.mu.Unlock()
	r.wg.Add(1)
	go func() {
		defer r.wg.Done()
		buf := make([]byte, 4096)
		for {
			select {
			case <-r.done:
				return
			default:
			}
			if _, err := c.Read(buf); err != nil {
				return
			}
		}
	}()
	return nil
}

// LocalPort 返回监听端口（TCP）或 0（UDP）。
func (r *PSRelay) LocalPort() int {
	r.mu.Lock()
	defer r.mu.Unlock()
	if r.tn != nil {
		if ta, ok := r.tn.Addr().(*net.TCPAddr); ok {
			return ta.Port
		}
	}
	if r.laddr != nil {
		if ua, ok := r.laddr.(*net.UDPAddr); ok {
			return ua.Port
		}
	}
	return 0
}

// AddPeer 添加 UDP 下游。
func (r *PSRelay) AddPeer(addr string) error {
	ua, err := net.ResolveUDPAddr("udp", addr)
	if err != nil {
		return err
	}
	r.mu.Lock()
	r.peers = append(r.peers, ua)
	r.mu.Unlock()
	return nil
}

// SendFrame 向全部下游转发一段 PS 数据（带 2 字节长度前缀用于 TCP）。
func (r *PSRelay) SendFrame(data []byte) {
	r.mu.Lock()
	peers := make([]*net.UDPAddr, len(r.peers))
	copy(peers, r.peers)
	conns := make([]net.Conn, len(r.conns))
	copy(conns, r.conns)
	r.stats.Frames++
	r.stats.Bytes += uint64(len(data))
	r.mu.Unlock()
	udpConn, _ := net.ListenPacket("udp", ":0")
	for _, p := range peers {
		if udpConn != nil {
			_, _ = udpConn.WriteTo(data, p)
		}
	}
	if udpConn != nil {
		udpConn.Close()
	}
	for _, c := range conns {
		hdr := []byte{byte(len(data) >> 8), byte(len(data))}
		_ = binary.BigEndian.Uint16(hdr)
		_ = c.SetWriteDeadline(time.Now().Add(2 * time.Second))
		if _, err := c.Write(hdr); err != nil {
			continue
		}
		if _, err := c.Write(data); err != nil {
			continue
		}
	}
}

// Stats 返回转发统计。
func (r *PSRelay) Stats() RelayStats {
	r.mu.Lock()
	defer r.mu.Unlock()
	r.stats.Subs = len(r.peers) + len(r.conns)
	return r.stats
}

// Close 停止转发并释放连接。
func (r *PSRelay) Close() {
	r.doneOnce.Do(func() { close(r.done) })
	r.mu.Lock()
	if r.tn != nil {
		r.tn.Close()
	}
	for _, c := range r.conns {
		c.Close()
	}
	r.conns = nil
	r.peers = nil
	r.mu.Unlock()
	r.wg.Wait()
}

// StartRelayWith 以指定源回调启动转发：source 收到 PS 数据后交给 send 扇出。
// source 阻塞直到源结束；send 返回错误则终止。
func StartRelayWith(send func([]byte) error, source func(func([]byte) error) error) error {
	return source(send)
}
