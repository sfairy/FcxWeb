// Package cjt188pack —— ISMServer 逆向还原（tcpserver.go）。
//
// 依据 analysis/symbols.json：Dlt645TCPServerProvider 复用客户端提供者的
// 连接/读写语义，作为 TCP 服务端侧的对端连接句柄。
package cjt188pack

import (
	"net"
	"sync"
	"time"
)

// Dlt645TCPServerProvider 为 TCP 服务端侧的连接提供者。
type Dlt645TCPServerProvider struct {
	mu      sync.Mutex
	inner   *client
	addr    string
	auto    bool
	tcpTO   time.Duration
	serial  *serialPort
	setConn bool
}

// NewDlt645TCPServerProvider 创建服务端侧连接提供者。
func NewDlt645TCPServerProvider() *Dlt645TCPServerProvider {
	return &Dlt645TCPServerProvider{inner: NewClient()}
}

// SetConnect 设置自定义连接建立函数。
func (p *Dlt645TCPServerProvider) SetConnect(fn func() (net.Conn, error)) {
	p.mu.Lock()
	p.setConn = fn != nil
	p.mu.Unlock()
	p.inner.SetConnect(fn)
}

// SetAutoReconnect 开启/关闭自动重连。
func (p *Dlt645TCPServerProvider) SetAutoReconnect(on bool) {
	p.mu.Lock()
	p.auto = on
	p.mu.Unlock()
}

// SetBeforeCode 设置发送前导码。
func (p *Dlt645TCPServerProvider) SetBeforeCode(b byte) { p.inner.SetBeforeCode(b) }

// SetTCPTimeout 设置读写超时。
func (p *Dlt645TCPServerProvider) SetTCPTimeout(d time.Duration) {
	p.mu.Lock()
	p.tcpTO = d
	p.mu.Unlock()
	p.inner.SetTCPTimeout(d, d)
}

// SetSerialConfig 设置串口配置。
func (p *Dlt645TCPServerProvider) SetSerialConfig(cfg *serialConfig) {
	p.inner.setSerialConfig(cfg)
}

// setSerialConfig 内部入口。
func (p *Dlt645TCPServerProvider) setSerialConfig(cfg *serialConfig) {
	p.mu.Lock()
	p.serial = newSerialPort(cfg)
	p.mu.Unlock()
	p.inner.setSerialConfig(cfg)
}

// SetLogProvider 设置日志后端。
func (p *Dlt645TCPServerProvider) SetLogProvider(lp LogProvider, mode byte) {
	p.inner.SetLogProvider(lp, mode)
}

// LogMode 返回日志级别。
func (p *Dlt645TCPServerProvider) LogMode() byte { return p.inner.LogMode() }

// Debug 输出调试日志。
func (p *Dlt645TCPServerProvider) Debug(format string, args ...interface{}) {
	globalLogger.Debug(format, args...)
}

// Error 输出错误日志。
func (p *Dlt645TCPServerProvider) Error(format string, args ...interface{}) {
	globalLogger.Error(format, args...)
}

// connect 建立连接。
func (p *Dlt645TCPServerProvider) connect() error {
	p.mu.Lock()
	custom := p.setConn
	addr := p.addr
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
func (p *Dlt645TCPServerProvider) Connect() error { return p.connect() }

// close 关闭连接。
func (p *Dlt645TCPServerProvider) close() error { return p.inner.close() }

// Close 关闭连接。
func (p *Dlt645TCPServerProvider) Close() error { return p.inner.Close() }

// isConnected 内部连接状态。
func (p *Dlt645TCPServerProvider) isConnected() bool { return p.inner.isConnected() }

// IsConnected 返回连接状态。
func (p *Dlt645TCPServerProvider) IsConnected() bool { return p.isConnected() }

// EncodePrefix 封装前缀。
func (p *Dlt645TCPServerProvider) EncodePrefix(b []byte) []byte {
	return DefaultPrefix{}.EncodePrefix(b)
}

// DecodePrefix 解出前缀内内容。
func (p *Dlt645TCPServerProvider) DecodePrefix(b []byte) ([]byte, error) {
	return DefaultPrefix{}.DecodePrefix(b)
}

// Send 发送协议帧。
func (p *Dlt645TCPServerProvider) Send(pr *Protocol) (int, error) { return p.inner.Send(pr) }

// SendRawFrame 发送原始帧。
func (p *Dlt645TCPServerProvider) SendRawFrame(b []byte) (int, error) { return p.inner.SendRawFrame(b) }

// SendAndRead 发送并等待响应。
func (p *Dlt645TCPServerProvider) SendAndRead(pr *Protocol) ([]byte, error) {
	return p.inner.SendAndRead(pr)
}

// SendRawFrameAndRead 发送原始帧并等待响应。
func (p *Dlt645TCPServerProvider) SendRawFrameAndRead(b []byte) ([]byte, error) {
	return p.inner.SendRawFrameAndRead(b)
}

// ReadRawFrame 读取原始帧。
func (p *Dlt645TCPServerProvider) ReadRawFrame() ([]byte, error) { return p.inner.ReadRawFrame() }
