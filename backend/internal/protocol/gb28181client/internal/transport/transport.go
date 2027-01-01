// Package transport —— ISMServer 逆向还原（Transport.go）。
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
func logSIP(dir, messageText string) {
	if !strings.EqualFold(os.Getenv("ISM_GB28181_DIAG"), "1") && !strings.EqualFold(os.Getenv("ISM_GB28181_DIAG"), "true") {
		return
	}
	if len(messageText) > 1024 {
		messageText = messageText[:1024] + "..."
	}
	fmt.Fprintf(os.Stderr, "[sip:%s] %s\n", dir, strings.TrimSpace(messageText))
}

// recv 从连接读取一条 SIP 报文（受 timeout 限制）。
func recv(transport *Transport, timeout time.Duration) (string, error) {
	if transport == nil {
		return "", errors.New("transport: not started")
	}
	transport.mu.Lock()
	conn := transport.conn
	closed := transport.closed
	transport.mu.Unlock()
	if closed || conn == nil {
		return "", errors.New("transport: closed")
	}
	if timeout <= 0 {
		timeout = 5 * time.Second
	}
	_ = conn.SetReadDeadline(time.Now().Add(timeout))
	readBuffer := make([]byte, 64*1024)
	valueItem, err := conn.Read(readBuffer)
	if err != nil {
		return "", err
	}
	messageText := string(readBuffer[:valueItem])
	logSIP("recv", messageText)
	return messageText, nil
}

// send 将 SIP 报文写入当前连接。
func send(transport *Transport, messageText string) error {
	if transport == nil {
		return errors.New("transport: not started")
	}
	if messageText == "" {
		return errors.New("transport: empty message")
	}
	transport.mu.Lock()
	defer transport.mu.Unlock()
	if transport.closed {
		return errors.New("transport: closed")
	}
	if transport.conn == nil {
		conn, err := net.Dial("udp", transport.serverAddr)
		if err != nil {
			return err
		}
		transport.conn = conn
	}
	if _, err := transport.conn.Write([]byte(messageText)); err != nil {
		return err
	}
	logSIP("send", messageText)
	return nil
}

// SendMsg 发送 SIP 消息：
// 报文序列化为字节流经当前连接写出（按平台地址选择 UDP/TCP），
// 未连接时按需建连；关闭后拒绝发送。
func (transport *Transport) SendMsg(ctx context.Context, messageText string) error {
	if transport == nil {
		return errors.New("transport: not started")
	}
	if messageText == "" {
		return errors.New("transport: empty message")
	}
	transport.mu.Lock()
	defer transport.mu.Unlock()
	if transport.closed {
		return errors.New("transport: closed")
	}
	if transport.conn == nil {
		conn, err := net.Dial("udp", transport.serverAddr)
		if err != nil {
			return err
		}
		transport.conn = conn
	}
	if _, err := transport.conn.Write([]byte(messageText)); err != nil {
		return err
	}
	return nil
}

// Close 关闭传输层连接并置关闭标记。
func (transport *Transport) Close() error {
	if transport == nil {
		return nil
	}
	transport.mu.Lock()
	defer transport.mu.Unlock()
	transport.closed = true
	if transport.conn != nil {
		err := transport.conn.Close()
		transport.conn = nil
		return err
	}
	return nil
}
