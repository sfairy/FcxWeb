// Package cjt188pack —— ISMServer 逆向还原（client.go）。
//
// 依据 analysis/symbols.json：client 为 CJT188 传输客户端基类，提供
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
func (client2 *client) SetConnect(fn func() (net.Conn, error)) {
	client2.mu.Lock()
	defer client2.mu.Unlock()
	client2.connectFn = fn
}

// SetBeforeCode 设置在发送前插入的前导码（0 表示不插入）。
func (client2 *client) SetBeforeCode(data byte) {
	client2.mu.Lock()
	defer client2.mu.Unlock()
	client2.before = data
}

// SetTCPTimeout 设置读写超时。
func (client2 *client) SetTCPTimeout(read, write time.Duration) {
	client2.mu.Lock()
	defer client2.mu.Unlock()
	client2.readTO = read
	client2.writeTO = write
}

// SetLogProvider 设置日志后端与级别。
func (client2 *client) SetLogProvider(logProvider LogProvider, mode byte) {
	if client2.log == nil {
		client2.log = globalLogger
	}
	client2.log.SetLogProvider(logProvider, mode)
}

// LogMode 返回当前日志级别。
func (client2 *client) LogMode() byte {
	if client2.log == nil {
		return logModeOff
	}
	return client2.log.LogMode()
}

// setSerialConfig 应用串口配置（RTU 模式）。
func (client2 *client) setSerialConfig(cfg *serialConfig) {
	client2.mu.Lock()
	defer client2.mu.Unlock()
	client2.serial = newSerialPort(cfg)
}

// Connect 建立连接。
func (client2 *client) Connect() error {
	client2.mu.Lock()
	fn := client2.connectFn
	client2.mu.Unlock()
	if fn == nil {
		return errNotConnected
	}
	conn, err := fn()
	if err != nil {
		return err
	}
	client2.mu.Lock()
	client2.conn = conn
	client2.closed = false
	client2.mu.Unlock()
	return nil
}

// close 关闭底层连接并标记。
func (client2 *client) close() error {
	client2.mu.Lock()
	defer client2.mu.Unlock()
	if client2.conn == nil {
		return nil
	}
	err := client2.conn.Close()
	client2.conn = nil
	client2.closed = true
	return err
}

// Close 关闭客户端。
func (client2 *client) Close() error { return client2.close() }

// isConnected 返回连接是否可用（内部使用）。
func (client2 *client) isConnected() bool {
	client2.mu.Lock()
	defer client2.mu.Unlock()
	return client2.conn != nil && !client2.closed
}

// IsConnected 返回连接是否可用。
func (client2 *client) IsConnected() bool { return client2.isConnected() }

// SendRawFrame 原样写出帧（不做前缀封装）。
func (client2 *client) SendRawFrame(payload []byte) (int, error) {
	client2.mu.Lock()
	conn, to := client2.conn, client2.writeTO
	client2.mu.Unlock()
	if conn == nil {
		return 0, errNotConnected
	}
	_ = to
	return conn.Write(payload)
}

// Send 写出经前缀封装后的帧。
func (client2 *client) Send(protocol *Protocol) (int, error) {
	client2.mu.Lock()
	pre, before := client2.prefix, client2.before
	client2.mu.Unlock()
	frame := protocol.Encode()
	if before != 0 {
		frame = append([]byte{before}, frame...)
	}
	return client2.SendRawFrame(pre.EncodePrefix(frame))
}

// SendAndRead 发送请求并等待一帧响应。
func (client2 *client) SendAndRead(protocol *Protocol) ([]byte, error) {
	if _, err := client2.Send(protocol); err != nil {
		return nil, err
	}
	return client2.ReadRawFrame()
}

// SendRawFrameAndRead 发送原始帧并等待响应帧。
func (client2 *client) SendRawFrameAndRead(payload []byte) ([]byte, error) {
	if _, err := client2.SendRawFrame(payload); err != nil {
		return nil, err
	}
	return client2.ReadRawFrame()
}

// ReadRawFrame 读取一个完整原始帧。
func (client2 *client) ReadRawFrame() ([]byte, error) {
	client2.mu.Lock()
	conn := client2.conn
	client2.mu.Unlock()
	if conn == nil {
		return nil, errNotConnected
	}
	buf := make([]byte, 256)
	value, err := conn.Read(buf)
	if err != nil {
		return nil, err
	}
	frame, _, ok := findCjt188Frame(buf[:value])
	if !ok {
		return nil, errors.New("cjt188: incomplete frame")
	}
	return frame, nil
}

// Read 读取并解析一帧为协议对象。
func (client2 *client) Read() (*Protocol, error) {
	raw, err := client2.ReadRawFrame()
	if err != nil {
		return nil, err
	}
	return decodeProtocolFrame(raw)
}

// ReadWithBlock 阻塞读取直到收到完整帧或出错。
func (client2 *client) ReadWithBlock(ctxDeadline time.Time) (*Protocol, error) {
	for time.Now().Before(ctxDeadline) {
		if client2.isConnected() {
			value, err := client2.Read()
			if err == nil {
				return value, nil
			}
		}
		time.Sleep(10 * time.Millisecond)
	}
	return nil, errNotConnected
}

// Broadcast 向所有已注册对端广播一帧（TCP 侧逐连接写出）。
func (client2 *client) Broadcast(conns []net.Conn, protocol *Protocol) error {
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
