// Package cjt188pack —— ISMServer 逆向还原（tcpClient.go）。
//
// 依据 legacy/analysis/symbols.json：CJT188TCPClientProvider 在 client 基础上增加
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
func (cJT188TCPClientProvider *CJT188TCPClientProvider) SetConnect(callbackFunc func() (net.Conn, error)) {
	cJT188TCPClientProvider.mu.Lock()
	defer cJT188TCPClientProvider.mu.Unlock()
	cJT188TCPClientProvider.setConn = callbackFunc != nil
	cJT188TCPClientProvider.inner.SetConnect(callbackFunc)
}

// SetAutoReconnect 开启/关闭断线自动重连。
func (cJT188TCPClientProvider *CJT188TCPClientProvider) SetAutoReconnect(on bool) {
	cJT188TCPClientProvider.mu.Lock()
	defer cJT188TCPClientProvider.mu.Unlock()
	cJT188TCPClientProvider.auto = on
}

// SetBeforeCode 设置发送前导码。
func (cJT188TCPClientProvider *CJT188TCPClientProvider) SetBeforeCode(payloadData byte) {
	cJT188TCPClientProvider.inner.SetBeforeCode(payloadData)
}

// SetTCPTimeout 设置 TCP 读写超时。
func (cJT188TCPClientProvider *CJT188TCPClientProvider) SetTCPTimeout(duration time.Duration) {
	cJT188TCPClientProvider.mu.Lock()
	cJT188TCPClientProvider.tcpTO = duration
	cJT188TCPClientProvider.mu.Unlock()
	cJT188TCPClientProvider.inner.SetTCPTimeout(duration, duration)
}

// SetSerialConfig TCP 模式下忽略串口配置。
func (cJT188TCPClientProvider *CJT188TCPClientProvider) SetSerialConfig(cfg *serialConfig) {
	cJT188TCPClientProvider.inner.setSerialConfig(cfg)
}

// setSerialConfig 内部串口配置入口。
func (cJT188TCPClientProvider *CJT188TCPClientProvider) setSerialConfig(cfg *serialConfig) {
	cJT188TCPClientProvider.inner.setSerialConfig(cfg)
}

// SetLogProvider 设置日志后端。
func (cJT188TCPClientProvider *CJT188TCPClientProvider) SetLogProvider(lp LogProvider, mode byte) {
	cJT188TCPClientProvider.inner.SetLogProvider(lp, mode)
}

// LogMode 返回日志级别。
func (cJT188TCPClientProvider *CJT188TCPClientProvider) LogMode() byte {
	return cJT188TCPClientProvider.inner.LogMode()
}

// Debug 输出调试日志。
func (cJT188TCPClientProvider *CJT188TCPClientProvider) Debug(format string, args ...interface{}) {
	globalLogger.Debug(format, args...)
}

// Error 输出错误日志。
func (cJT188TCPClientProvider *CJT188TCPClientProvider) Error(format string, args ...interface{}) {
	globalLogger.Error(format, args...)
}

// connect 建立 TCP 连接。
func (cJT188TCPClientProvider *CJT188TCPClientProvider) connect() error {
	cJT188TCPClientProvider.mu.Lock()
	addr := cJT188TCPClientProvider.addr
	custom := cJT188TCPClientProvider.setConn
	cJT188TCPClientProvider.mu.Unlock()
	if custom {
		return cJT188TCPClientProvider.inner.Connect()
	}
	if addr == "" {
		return errNotConnected
	}
	conn, err := net.DialTimeout("tcp", addr, defaultDialTimeout)
	if err != nil {
		return err
	}
	cJT188TCPClientProvider.mu.Lock()
	cJT188TCPClientProvider.inner.conn = conn
	cJT188TCPClientProvider.mu.Unlock()
	return nil
}

// Connect 建立连接。
func (cJT188TCPClientProvider *CJT188TCPClientProvider) Connect() error {
	if err := cJT188TCPClientProvider.connect(); err != nil {
		cJT188TCPClientProvider.mu.Lock()
		auto := cJT188TCPClientProvider.auto
		cJT188TCPClientProvider.mu.Unlock()
		if auto {
			go cJT188TCPClientProvider.reconnectLoop()
		}
		return err
	}
	return nil
}

// reconnectLoop 断线重连循环。
func (cJT188TCPClientProvider *CJT188TCPClientProvider) reconnectLoop() {
	for {
		if cJT188TCPClientProvider.IsConnected() {
			return
		}
		if err := cJT188TCPClientProvider.connect(); err == nil {
			return
		}
		time.Sleep(time.Second)
	}
}

// close 关闭连接。
func (cJT188TCPClientProvider *CJT188TCPClientProvider) close() error {
	return cJT188TCPClientProvider.inner.close()
}

// Close 关闭客户端。
func (cJT188TCPClientProvider *CJT188TCPClientProvider) Close() error {
	return cJT188TCPClientProvider.inner.Close()
}

// isConnected 内部连接状态。
func (cJT188TCPClientProvider *CJT188TCPClientProvider) isConnected() bool {
	return cJT188TCPClientProvider.inner.isConnected()
}

// IsConnected 返回连接状态。
func (cJT188TCPClientProvider *CJT188TCPClientProvider) IsConnected() bool {
	return cJT188TCPClientProvider.isConnected()
}

// EncodePrefix 以前缀封装一帧。
func (cJT188TCPClientProvider *CJT188TCPClientProvider) EncodePrefix(payload []byte) []byte {
	return DefaultPrefix{}.EncodePrefix(payload)
}

// DecodePrefix 解出前缀封装内的帧内容。
func (cJT188TCPClientProvider *CJT188TCPClientProvider) DecodePrefix(payload []byte) ([]byte, error) {
	return DefaultPrefix{}.DecodePrefix(payload)
}

// Send 发送协议帧。
func (cJT188TCPClientProvider *CJT188TCPClientProvider) Send(pr *Protocol) (int, error) {
	return cJT188TCPClientProvider.inner.Send(pr)
}

// SendRawFrame 发送原始帧。
func (cJT188TCPClientProvider *CJT188TCPClientProvider) SendRawFrame(payload []byte) (int, error) {
	return cJT188TCPClientProvider.inner.SendRawFrame(payload)
}

// SendAndRead 发送并等待响应。
func (cJT188TCPClientProvider *CJT188TCPClientProvider) SendAndRead(pr *Protocol) ([]byte, error) {
	return cJT188TCPClientProvider.inner.SendAndRead(pr)
}

// SendRawFrameAndRead 发送原始帧并等待响应。
func (cJT188TCPClientProvider *CJT188TCPClientProvider) SendRawFrameAndRead(payload []byte) ([]byte, error) {
	return cJT188TCPClientProvider.inner.SendRawFrameAndRead(payload)
}

// ReadRawFrame 读取原始帧。
func (cJT188TCPClientProvider *CJT188TCPClientProvider) ReadRawFrame() ([]byte, error) {
	return cJT188TCPClientProvider.inner.ReadRawFrame()
}
