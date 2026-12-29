// Package transport —— ISMServer 逆向还原（transport.go）。
package transport

import (
	"context"
	"errors"
	"net"
	"sync"
)

// Transport GB28181 客户端 SIP 传输层：
// 维护到上级平台的 UDP/TCP 连接，负责 SIP 报文收发与诊断日志。
type Transport struct {
	// mu 保护 conn 的并发访问
	mu sync.Mutex
	// conn 底层连接（UDP conn 或 TCP 对端连接）
	conn net.Conn
	// serverAddr 上级平台地址（host:port）
	serverAddr string
	// localAddr 本地监听地址
	localAddr string
	// closed 关闭标记
	closed bool
}

func StartSip() {
	// 逆向还原
}

func logSIP() {
	// 逆向还原
}

func recv() {
	// 逆向还原
}

func send() {
	// send
	// 通过对应通道发送数据
	return
}

// SendMsg 发送 SIP 消息：
// 报文序列化为字节流经当前连接写出（按平台地址选择 UDP/TCP），
// 未连接时按需建连；关闭后拒绝发送。
func (t *Transport) SendMsg(ctx context.Context, msg string) error {
	if t == nil {
		return errors.New("transport: not started")
	}
	if msg == "" {
		return errors.New("transport: empty message")
	}
	t.mu.Lock()
	defer t.mu.Unlock()
	if t.closed {
		return errors.New("transport: closed")
	}
	if t.conn == nil {
		conn, err := net.Dial("udp", t.serverAddr)
		if err != nil {
			return err
		}
		t.conn = conn
	}
	if _, err := t.conn.Write([]byte(msg)); err != nil {
		return err
	}
	return nil
}

// Close 关闭传输层连接并置关闭标记。
func (t *Transport) Close() error {
	if t == nil {
		return nil
	}
	t.mu.Lock()
	defer t.mu.Unlock()
	t.closed = true
	if t.conn != nil {
		err := t.conn.Close()
		t.conn = nil
		return err
	}
	return nil
}
