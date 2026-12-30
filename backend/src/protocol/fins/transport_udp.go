// Package fins —— ISMServer 逆向还原（transport_udp.go）。
// 欧姆龙 FINS over UDP：FINS UDP 头(4 字节保留) + FINS 报文。
package fins

import (
	"errors"
	"net"
	"sync"
	"time"
)

const (
	// finsUDPHeaderLen UDP 头保留长度。
	finsUDPHeaderLen = 4
	// finsUDPMaxPayload UDP 单包最大载荷。
	finsUDPMaxPayload = 2002
	// finsUDPDefaultTimeout 默认超时。
	finsUDPDefaultTimeout = 2 * time.Second
)

// errFinsUDPClosed 连接已关闭。
var errFinsUDPClosed = errors.New("fins: udp connection closed")

// finsUDPConnHost 封装 FINS UDP 连接与对端地址。
type finsUDPConnHost struct {
	conn *net.UDPConn
	peer *net.UDPAddr
	mu   sync.Mutex
}

// newFinsUDPConnHost 包装 UDP 连接与已解析的对端。
func newFinsUDPConnHost(addr string) (*finsUDPConnHost, error) {
	peer, err := net.ResolveUDPAddr("udp", addr)
	if err != nil {
		return nil, err
	}
	conn, err := net.DialUDP("udp", nil, peer)
	if err != nil {
		return nil, err
	}
	return &finsUDPConnHost{conn: conn, peer: peer}, nil
}

// setDeadline 设置读写截止时间。
func (finsUDPConnHost2 *finsUDPConnHost) setDeadline(timestamp time.Time) error {
	if finsUDPConnHost2 == nil || finsUDPConnHost2.conn == nil {
		return errFinsUDPClosed
	}
	return finsUDPConnHost2.conn.SetDeadline(timestamp)
}

// exchange 收发一帧 FINS UDP 报文。
func (finsUDPConnHost2 *finsUDPConnHost) exchange(payload []byte) ([]byte, error) {
	if finsUDPConnHost2 == nil || finsUDPConnHost2.conn == nil {
		return nil, errFinsUDPClosed
	}
	finsUDPConnHost2.mu.Lock()
	defer finsUDPConnHost2.mu.Unlock()
	return udpExchange(finsUDPConnHost2.conn, finsUDPConnHost2.peer, payload, finsUDPDefaultTimeout)
}

// closeFrameConn 关闭底层连接。
func (finsUDPConnHost2 *finsUDPConnHost) closeFrameConn() error {
	if finsUDPConnHost2 == nil || finsUDPConnHost2.conn == nil {
		return nil
	}
	return finsUDPConnHost2.conn.Close()
}

// udpExchange 通过 UDP 发送一帧并等待应答。
func udpExchange(conn *net.UDPConn, peer *net.UDPAddr, payload []byte, timeout time.Duration) ([]byte, error) {
	if conn == nil || peer == nil {
		return nil, errFinsUDPClosed
	}
	if timeout <= 0 {
		timeout = finsUDPDefaultTimeout
	}
	buf := make([]byte, finsUDPHeaderLen+len(payload))
	copy(buf[finsUDPHeaderLen:], payload)
	if err := conn.SetWriteDeadline(time.Now().Add(timeout)); err != nil {
		return nil, err
	}
	if _, err := conn.WriteToUDP(buf, peer); err != nil {
		return nil, err
	}
	inbound := make([]byte, finsUDPMaxPayload)
	if err := conn.SetReadDeadline(time.Now().Add(timeout)); err != nil {
		return nil, err
	}
	value, _, err := conn.ReadFromUDP(inbound)
	if err != nil {
		return nil, err
	}
	if value <= finsUDPHeaderLen {
		return nil, errFinsShortRead
	}
	return inbound[finsUDPHeaderLen:value], nil
}
