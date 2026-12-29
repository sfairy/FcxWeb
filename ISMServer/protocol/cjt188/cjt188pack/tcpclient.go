// Package cjt188pack —— ISMServer 逆向还原（tcpclient.go）。
//
// 依据 analysis/symbols.json：CJT188TCPClientProvider 在 client 基础上增加
// 自动重连与 TCP 语义（Debug/Error 转发、原始帧读写）。
package cjt188pack

import (
	"net"
	"sync"
	"time"
)

// CJT188TCPClientProvider 为 CJT188 over TCP 的客户端提供者。
type CJT188TCPClientProvider struct {
	mu      sync.Mutex
	inner   *client
	addr    string
	auto    bool
	tcpTO   time.Duration
	setConn bool
}

// NewCjt188TCPClientProvider 创建 TCP 客户端提供者。
func NewCjt188TCPClientProvider() *CJT188TCPClientProvider {
	return &CJT188TCPClientProvider{inner: NewClient()}
}

// SetConnect 设置自定义连接建立函数。
func (p *CJT188TCPClientProvider) SetConnect(fn func() (net.Conn, error)) {
	p.mu.Lock()
	defer p.mu.Unlock()
	p.setConn = fn != nil
	p.inner.SetConnect(fn)
}

// SetAutoReconnect 开启/关闭断线自动重连。
func (p *CJT188TCPClientProvider) SetAutoReconnect(on bool) {
	p.mu.Lock()
	defer p.mu.Unlock()
	p.auto = on
}

// SetBeforeCode 设置发送前导码。
func (p *CJT188TCPClientProvider) SetBeforeCode(b byte) { p.inner.SetBeforeCode(b) }

// SetTCPTimeout 设置 TCP 读写超时。
func (p *CJT188TCPClientProvider) SetTCPTimeout(d time.Duration) {
	p.mu.Lock()
	p.tcpTO = d
	p.mu.Unlock()
	p.inner.SetTCPTimeout(d, d)
}

// SetSerialConfig TCP 模式下忽略串口配置。
func (p *CJT188TCPClientProvider) SetSerialConfig(cfg *serialConfig) {
	p.inner.setSerialConfig(cfg)
}

// setSerialConfig 内部串口配置入口。
func (p *CJT188TCPClientProvider) setSerialConfig(cfg *serialConfig) {
	p.inner.setSerialConfig(cfg)
}

// SetLogProvider 设置日志后端。
func (p *CJT188TCPClientProvider) SetLogProvider(lp LogProvider, mode byte) {
	p.inner.SetLogProvider(lp, mode)
}

// LogMode 返回日志级别。
func (p *CJT188TCPClientProvider) LogMode() byte { return p.inner.LogMode() }

// Debug 输出调试日志。
func (p *CJT188TCPClientProvider) Debug(format string, args ...interface{}) {
	globalLogger.Debug(format, args...)
}

// Error 输出错误日志。
func (p *CJT188TCPClientProvider) Error(format string, args ...interface{}) {
	globalLogger.Error(format, args...)
}

// connect 建立 TCP 连接。
func (p *CJT188TCPClientProvider) connect() error {
	p.mu.Lock()
	addr := p.addr
	custom := p.setConn
	p.mu.Unlock()
	if custom {
		return p.inner.Connect()
	}
	if addr == "" {
		return errNotConnected
	}
	conn, err := net.DialTimeout("tcp", addr, defaultDialTimeout)
	if err != nil {
		return err
	}
	p.mu.Lock()
	p.inner.conn = conn
	p.mu.Unlock()
	return nil
}

// Connect 建立连接。
func (p *CJT188TCPClientProvider) Connect() error {
	if err := p.connect(); err != nil {
		p.mu.Lock()
		auto := p.auto
		p.mu.Unlock()
		if auto {
			go p.reconnectLoop()
		}
		return err
	}
	return nil
}

// reconnectLoop 断线重连循环。
func (p *CJT188TCPClientProvider) reconnectLoop() {
	for {
		if p.IsConnected() {
			return
		}
		if err := p.connect(); err == nil {
			return
		}
		time.Sleep(time.Second)
	}
}

// close 关闭连接。
func (p *CJT188TCPClientProvider) close() error { return p.inner.close() }

// Close 关闭客户端。
func (p *CJT188TCPClientProvider) Close() error { return p.inner.Close() }

// isConnected 内部连接状态。
func (p *CJT188TCPClientProvider) isConnected() bool { return p.inner.isConnected() }

// IsConnected 返回连接状态。
func (p *CJT188TCPClientProvider) IsConnected() bool { return p.isConnected() }

// EncodePrefix 以前缀封装一帧。
func (p *CJT188TCPClientProvider) EncodePrefix(b []byte) []byte {
	return DefaultPrefix{}.EncodePrefix(b)
}

// DecodePrefix 解出前缀封装内的帧内容。
func (p *CJT188TCPClientProvider) DecodePrefix(b []byte) ([]byte, error) {
	return DefaultPrefix{}.DecodePrefix(b)
}

// Send 发送协议帧。
func (p *CJT188TCPClientProvider) Send(pr *Protocol) (int, error) { return p.inner.Send(pr) }

// SendRawFrame 发送原始帧。
func (p *CJT188TCPClientProvider) SendRawFrame(b []byte) (int, error) { return p.inner.SendRawFrame(b) }

// SendAndRead 发送并等待响应。
func (p *CJT188TCPClientProvider) SendAndRead(pr *Protocol) ([]byte, error) {
	return p.inner.SendAndRead(pr)
}

// SendRawFrameAndRead 发送原始帧并等待响应。
func (p *CJT188TCPClientProvider) SendRawFrameAndRead(b []byte) ([]byte, error) {
	return p.inner.SendRawFrameAndRead(b)
}

// ReadRawFrame 读取原始帧。
func (p *CJT188TCPClientProvider) ReadRawFrame() ([]byte, error) { return p.inner.ReadRawFrame() }
