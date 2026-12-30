// Package transport —— ISMServer 逆向还原（transport.go）。
package transport

import (
	"context"
	"errors"
	"fmt"
	"net"
	"os"
	"strings"
	"sync"
	"time"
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

// StartSip 创建客户端 SIP 传输层：按 network（udp/tcp）监听 localAddr 并连接 serverAddr。
func StartSip(network, localAddr, serverAddr string) (*Transport, error) {
	if strings.TrimSpace(network) == "" {
		network = "udp"
	}
	if serverAddr == "" {
		return nil, errors.New("transport: server address required")
	}
	conn, err := net.DialTimeout(network, serverAddr, 5*time.Second)
	if err != nil {
		return nil, err
	}
	return &Transport{conn: conn, serverAddr: serverAddr, localAddr: localAddr}, nil
}

// logSIP 将 SIP 报文收发摘要写入诊断输出。
func logSIP(dir, msg string) {
	if !strings.EqualFold(os.Getenv("ISM_GB28181_DIAG"), "1") && !strings.EqualFold(os.Getenv("ISM_GB28181_DIAG"), "true") {
		return
	}
	if len(msg) > 1024 {
		msg = msg[:1024] + "..."
	}
	fmt.Fprintf(os.Stderr, "[sip:%s] %s\n", dir, strings.TrimSpace(msg))
}

// recv 从连接读取一条 SIP 报文（受 timeout 限制）。
func recv(t *Transport, timeout time.Duration) (string, error) {
	if t == nil {
		return "", errors.New("transport: not started")
	}
	t.mu.Lock()
	conn := t.conn
	closed := t.closed
	t.mu.Unlock()
	if closed || conn == nil {
		return "", errors.New("transport: closed")
	}
	if timeout <= 0 {
		timeout = 5 * time.Second
	}
	_ = conn.SetReadDeadline(time.Now().Add(timeout))
	buf := make([]byte, 64*1024)
	n, err := conn.Read(buf)
	if err != nil {
		return "", err
	}
	msg := string(buf[:n])
	logSIP("recv", msg)
	return msg, nil
}

// send 将 SIP 报文写入当前连接。
func send(t *Transport, msg string) error {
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
	logSIP("send", msg)
	return nil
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
