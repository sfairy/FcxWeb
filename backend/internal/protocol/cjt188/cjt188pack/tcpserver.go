// Package cjt188pack —— ISMServer 逆向还原（TcpServer.go）。
//
// 依据 legacy/analysis/symbols.json：Dlt645TCPServerProvider 复用客户端提供者的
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
func (dlt645TCPServerProvider *Dlt645TCPServerProvider) SetConnect(callbackFunc func() (net.Conn, error)) {
	dlt645TCPServerProvider.mu.Lock()
	dlt645TCPServerProvider.setConn = callbackFunc != nil
	dlt645TCPServerProvider.mu.Unlock()
	dlt645TCPServerProvider.inner.SetConnect(callbackFunc)
}

// SetAutoReconnect 开启/关闭自动重连。
func (dlt645TCPServerProvider *Dlt645TCPServerProvider) SetAutoReconnect(on bool) {
	dlt645TCPServerProvider.mu.Lock()
	dlt645TCPServerProvider.auto = on
	dlt645TCPServerProvider.mu.Unlock()
}

// SetBeforeCode 设置发送前导码。
func (dlt645TCPServerProvider *Dlt645TCPServerProvider) SetBeforeCode(payloadData byte) {
	dlt645TCPServerProvider.inner.SetBeforeCode(payloadData)
}

// SetTCPTimeout 设置读写超时。
func (dlt645TCPServerProvider *Dlt645TCPServerProvider) SetTCPTimeout(duration time.Duration) {
	dlt645TCPServerProvider.mu.Lock()
	dlt645TCPServerProvider.tcpTO = duration
	dlt645TCPServerProvider.mu.Unlock()
	dlt645TCPServerProvider.inner.SetTCPTimeout(duration, duration)
}

// SetSerialConfig 设置串口配置。
func (dlt645TCPServerProvider *Dlt645TCPServerProvider) SetSerialConfig(cfg *serialConfig) {
	dlt645TCPServerProvider.inner.setSerialConfig(cfg)
}

// setSerialConfig 内部入口。
func (dlt645TCPServerProvider *Dlt645TCPServerProvider) setSerialConfig(cfg *serialConfig) {
	dlt645TCPServerProvider.mu.Lock()
	dlt645TCPServerProvider.serial = newSerialPort(cfg)
	dlt645TCPServerProvider.mu.Unlock()
	dlt645TCPServerProvider.inner.setSerialConfig(cfg)
}

// SetLogProvider 设置日志后端。
func (dlt645TCPServerProvider *Dlt645TCPServerProvider) SetLogProvider(lp LogProvider, mode byte) {
	dlt645TCPServerProvider.inner.SetLogProvider(lp, mode)
}

// LogMode 返回日志级别。
func (dlt645TCPServerProvider *Dlt645TCPServerProvider) LogMode() byte {
	return dlt645TCPServerProvider.inner.LogMode()
}

// Debug 输出调试日志。
func (dlt645TCPServerProvider *Dlt645TCPServerProvider) Debug(format string, args ...interface{}) {
	globalLogger.Debug(format, args...)
}

// Error 输出错误日志。
func (dlt645TCPServerProvider *Dlt645TCPServerProvider) Error(format string, args ...interface{}) {
	globalLogger.Error(format, args...)
}

// connect 建立连接。
func (dlt645TCPServerProvider *Dlt645TCPServerProvider) connect() error {
	dlt645TCPServerProvider.mu.Lock()
	custom := dlt645TCPServerProvider.setConn
	addr := dlt645TCPServerProvider.addr
	dlt645TCPServerProvider.mu.Unlock()
	if custom {
		return dlt645TCPServerProvider.inner.Connect()
	}
	if addr == "" {
		return errNotConnected
	}
	conn, err := net.DialTimeout("tcp", addr, defaultDialTimeout)
	if err != nil {
		return err
	}
	dlt645TCPServerProvider.mu.Lock()
	dlt645TCPServerProvider.inner.conn = conn
	dlt645TCPServerProvider.mu.Unlock()
	return nil
}

// Connect 建立连接。
func (dlt645TCPServerProvider *Dlt645TCPServerProvider) Connect() error {
	return dlt645TCPServerProvider.connect()
}

// close 关闭连接。
func (dlt645TCPServerProvider *Dlt645TCPServerProvider) close() error {
	return dlt645TCPServerProvider.inner.close()
}

// Close 关闭连接。
func (dlt645TCPServerProvider *Dlt645TCPServerProvider) Close() error {
	return dlt645TCPServerProvider.inner.Close()
}

// isConnected 内部连接状态。
func (dlt645TCPServerProvider *Dlt645TCPServerProvider) isConnected() bool {
	return dlt645TCPServerProvider.inner.isConnected()
}

// IsConnected 返回连接状态。
func (dlt645TCPServerProvider *Dlt645TCPServerProvider) IsConnected() bool {
	return dlt645TCPServerProvider.isConnected()
}

// EncodePrefix 封装前缀。
func (dlt645TCPServerProvider *Dlt645TCPServerProvider) EncodePrefix(payload []byte) []byte {
	return DefaultPrefix{}.EncodePrefix(payload)
}

// DecodePrefix 解出前缀内内容。
func (dlt645TCPServerProvider *Dlt645TCPServerProvider) DecodePrefix(payload []byte) ([]byte, error) {
	return DefaultPrefix{}.DecodePrefix(payload)
}

// Send 发送协议帧。
func (dlt645TCPServerProvider *Dlt645TCPServerProvider) Send(pr *Protocol) (int, error) {
	return dlt645TCPServerProvider.inner.Send(pr)
}

// SendRawFrame 发送原始帧。
func (dlt645TCPServerProvider *Dlt645TCPServerProvider) SendRawFrame(payload []byte) (int, error) {
	return dlt645TCPServerProvider.inner.SendRawFrame(payload)
}

// SendAndRead 发送并等待响应。
func (dlt645TCPServerProvider *Dlt645TCPServerProvider) SendAndRead(pr *Protocol) ([]byte, error) {
	return dlt645TCPServerProvider.inner.SendAndRead(pr)
}

// SendRawFrameAndRead 发送原始帧并等待响应。
func (dlt645TCPServerProvider *Dlt645TCPServerProvider) SendRawFrameAndRead(payload []byte) ([]byte, error) {
	return dlt645TCPServerProvider.inner.SendRawFrameAndRead(payload)
}

// ReadRawFrame 读取原始帧。
func (dlt645TCPServerProvider *Dlt645TCPServerProvider) ReadRawFrame() ([]byte, error) {
	return dlt645TCPServerProvider.inner.ReadRawFrame()
}
