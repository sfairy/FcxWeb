// Package cjt188pack —— ISMServer 逆向还原（Client.go）。
//
// 依据 legacy/analysis/symbols.json：client 为 CJT188 传输客户端基类，提供
// 连接/发送/接收/原始帧读写/阻塞读/广播与可选项设置。
package cjt188pack

import (
	"errors"
	"io"
	"net"
	"sync"
	"time"
)

// 默认超时
const (
	defaultDialTimeout  = 5 * time.Second
	defaultReadTimeout  = 3 * time.Second
	defaultWriteTimeout = 3 * time.Second
)

// errNotConnected 表示连接未建立。
var errNotConnected = errors.New("cjt188: not connected")

// connCloser 抽象底层传输（net.Conn 与串口均满足）。
type connCloser interface {
	net.Conn
}

// client 为 CJT188 传输客户端。
type client struct {
	mu        sync.Mutex
	conn      net.Conn
	addr      string
	auto      bool
	readTO    time.Duration
	writeTO   time.Duration
	before    byte
	connectFn func() (net.Conn, error)
	serial    *serialPort
	log       *logger
	prefix    Prefix
	closed    bool
}

// NewClient 创建一个空客户端（需先 SetConnect 设置连接建立方式）。
func NewClient() *client {
	return &client{
		readTO:  defaultReadTimeout,
		writeTO: defaultWriteTimeout,
		log:     globalLogger,
		prefix:  DefaultPrefix{},
	}
}

// SetConnect 设置连接建立方式。
func (currentClient *client) SetConnect(callbackFunc func() (net.Conn, error)) {
	currentClient.mu.Lock()
	defer currentClient.mu.Unlock()
	currentClient.connectFn = callbackFunc
}

// SetBeforeCode 设置在发送前插入的前导码（0 表示不插入）。
func (currentClient *client) SetBeforeCode(payloadData byte) {
	currentClient.mu.Lock()
	defer currentClient.mu.Unlock()
	currentClient.before = payloadData
}

// SetTCPTimeout 设置读写超时。
func (currentClient *client) SetTCPTimeout(read, write time.Duration) {
	currentClient.mu.Lock()
	defer currentClient.mu.Unlock()
	currentClient.readTO = read
	currentClient.writeTO = write
}

// SetLogProvider 设置日志后端与级别。
func (currentClient *client) SetLogProvider(logProvider LogProvider, mode byte) {
	if currentClient.log == nil {
		currentClient.log = globalLogger
	}
	currentClient.log.SetLogProvider(logProvider, mode)
}

// LogMode 返回当前日志级别。
func (currentClient *client) LogMode() byte {
	if currentClient.log == nil {
		return logModeOff
	}
	return currentClient.log.LogMode()
}

// setSerialConfig 应用串口配置（RTU 模式）。
func (currentClient *client) setSerialConfig(cfg *serialConfig) {
	currentClient.mu.Lock()
	defer currentClient.mu.Unlock()
	currentClient.serial = newSerialPort(cfg)
}

// Connect 建立连接。
func (currentClient *client) Connect() error {
	currentClient.mu.Lock()
	connectHandler := currentClient.connectFn
	currentClient.mu.Unlock()
	if connectHandler == nil {
		return errNotConnected
	}
	conn, err := connectHandler()
	if err != nil {
		return err
	}
	currentClient.mu.Lock()
	currentClient.conn = conn
	currentClient.closed = false
	currentClient.mu.Unlock()
	return nil
}

// close 关闭底层连接并标记。
func (currentClient *client) close() error {
	currentClient.mu.Lock()
	defer currentClient.mu.Unlock()
	if currentClient.conn == nil {
		return nil
	}
	err := currentClient.conn.Close()
	currentClient.conn = nil
	currentClient.closed = true
	return err
}

// Close 关闭客户端。
func (currentClient *client) Close() error { return currentClient.close() }

// isConnected 返回连接是否可用（内部使用）。
func (currentClient *client) isConnected() bool {
	currentClient.mu.Lock()
	defer currentClient.mu.Unlock()
	return currentClient.conn != nil && !currentClient.closed
}

// IsConnected 返回连接是否可用。
func (currentClient *client) IsConnected() bool { return currentClient.isConnected() }

// SendRawFrame 原样写出帧（不做前缀封装）。
func (currentClient *client) SendRawFrame(payload []byte) (int, error) {
	currentClient.mu.Lock()
	conn, to := currentClient.conn, currentClient.writeTO
	currentClient.mu.Unlock()
	if conn == nil {
		return 0, errNotConnected
	}
	_ = to
	return conn.Write(payload)
}

// Send 写出经前缀封装后的帧。
func (currentClient *client) Send(protocol *Protocol) (int, error) {
	currentClient.mu.Lock()
	pre, before := currentClient.prefix, currentClient.before
	currentClient.mu.Unlock()
	frame := protocol.Encode()
	if before != 0 {
		frame = append([]byte{before}, frame...)
	}
	return currentClient.SendRawFrame(pre.EncodePrefix(frame))
}

// SendAndRead 发送请求并等待一帧响应。
func (currentClient *client) SendAndRead(protocol *Protocol) ([]byte, error) {
	if _, err := currentClient.Send(protocol); err != nil {
		return nil, err
	}
	return currentClient.ReadRawFrame()
}

// SendRawFrameAndRead 发送原始帧并等待响应帧。
func (currentClient *client) SendRawFrameAndRead(payload []byte) ([]byte, error) {
	if _, err := currentClient.SendRawFrame(payload); err != nil {
		return nil, err
	}
	return currentClient.ReadRawFrame()
}

// ReadRawFrame 读取一个完整原始帧。
func (currentClient *client) ReadRawFrame() ([]byte, error) {
	currentClient.mu.Lock()
	conn := currentClient.conn
	currentClient.mu.Unlock()
	if conn == nil {
		return nil, errNotConnected
	}
	readBuffer := make([]byte, 256)
	frameValue, err := conn.Read(readBuffer)
	if err != nil {
		return nil, err
	}
	frame, _, operationSucceeded := findCjt188Frame(readBuffer[:frameValue])
	if !operationSucceeded {
		return nil, errors.New("cjt188: incomplete frame")
	}
	return frame, nil
}

// Read 读取并解析一帧为协议对象。
func (currentClient *client) Read() (*Protocol, error) {
	raw, err := currentClient.ReadRawFrame()
	if err != nil {
		return nil, err
	}
	return decodeProtocolFrame(raw)
}

// ReadWithBlock 阻塞读取直到收到完整帧或出错。
func (currentClient *client) ReadWithBlock(ctxDeadline time.Time) (*Protocol, error) {
	for time.Now().Before(ctxDeadline) {
		if currentClient.isConnected() {
			blockValue, err := currentClient.Read()
			if err == nil {
				return blockValue, nil
			}
		}
		time.Sleep(10 * time.Millisecond)
	}
	return nil, errNotConnected
}

// Broadcast 向所有已注册对端广播一帧（TCP 侧逐连接写出）。
func (currentClient *client) Broadcast(conns []net.Conn, protocol *Protocol) error {
	frame := protocol.Encode()
	for _, conn := range conns {
		if conn == nil {
			continue
		}
		if _, err := conn.Write(frame); err != nil {
			globalLogger.Error("cjt188: broadcast write: %v", err)
		}
	}
	return nil
}

// decodeProtocolFrame 解析原始帧为 Protocol。
func decodeProtocolFrame(raw []byte) (*Protocol, error) {
	if err := validateCjt188Request(raw); err != nil {
		return nil, err
	}
	protocol := &Protocol{}
	copy(protocol.Addr[:], raw[1:1+cjt188AddrLen])
	protocol.Ctrl = raw[1+cjt188AddrLen]
	dlen := int(raw[2+cjt188AddrLen])
	protocol.Data = raw[3+cjt188AddrLen : 3+cjt188AddrLen+dlen]
	protocol.Check = raw[3+cjt188AddrLen+dlen]
	return protocol, nil
}

// _ 保证 io 依赖用于流式实现兼容。
var _ io.ReadWriteCloser = (*net.TCPConn)(nil)
