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
func (c *client) SetConnect(fn func() (net.Conn, error)) {
	c.mu.Lock()
	defer c.mu.Unlock()
	c.connectFn = fn
}

// SetBeforeCode 设置在发送前插入的前导码（0 表示不插入）。
func (c *client) SetBeforeCode(b byte) {
	c.mu.Lock()
	defer c.mu.Unlock()
	c.before = b
}

// SetTCPTimeout 设置读写超时。
func (c *client) SetTCPTimeout(read, write time.Duration) {
	c.mu.Lock()
	defer c.mu.Unlock()
	c.readTO = read
	c.writeTO = write
}

// SetLogProvider 设置日志后端与级别。
func (c *client) SetLogProvider(p LogProvider, mode byte) {
	if c.log == nil {
		c.log = globalLogger
	}
	c.log.SetLogProvider(p, mode)
}

// LogMode 返回当前日志级别。
func (c *client) LogMode() byte {
	if c.log == nil {
		return logModeOff
	}
	return c.log.LogMode()
}

// setSerialConfig 应用串口配置（RTU 模式）。
func (c *client) setSerialConfig(cfg *serialConfig) {
	c.mu.Lock()
	defer c.mu.Unlock()
	c.serial = newSerialPort(cfg)
}

// Connect 建立连接。
func (c *client) Connect() error {
	c.mu.Lock()
	fn := c.connectFn
	c.mu.Unlock()
	if fn == nil {
		return errNotConnected
	}
	conn, err := fn()
	if err != nil {
		return err
	}
	c.mu.Lock()
	c.conn = conn
	c.closed = false
	c.mu.Unlock()
	return nil
}

// close 关闭底层连接并标记。
func (c *client) close() error {
	c.mu.Lock()
	defer c.mu.Unlock()
	if c.conn == nil {
		return nil
	}
	err := c.conn.Close()
	c.conn = nil
	c.closed = true
	return err
}

// Close 关闭客户端。
func (c *client) Close() error { return c.close() }

// isConnected 返回连接是否可用（内部使用）。
func (c *client) isConnected() bool {
	c.mu.Lock()
	defer c.mu.Unlock()
	return c.conn != nil && !c.closed
}

// IsConnected 返回连接是否可用。
func (c *client) IsConnected() bool { return c.isConnected() }

// SendRawFrame 原样写出帧（不做前缀封装）。
func (c *client) SendRawFrame(b []byte) (int, error) {
	c.mu.Lock()
	conn, to := c.conn, c.writeTO
	c.mu.Unlock()
	if conn == nil {
		return 0, errNotConnected
	}
	_ = to
	return conn.Write(b)
}

// Send 写出经前缀封装后的帧。
func (c *client) Send(p *Protocol) (int, error) {
	c.mu.Lock()
	pre, before := c.prefix, c.before
	c.mu.Unlock()
	frame := p.Encode()
	if before != 0 {
		frame = append([]byte{before}, frame...)
	}
	return c.SendRawFrame(pre.EncodePrefix(frame))
}

// SendAndRead 发送请求并等待一帧响应。
func (c *client) SendAndRead(p *Protocol) ([]byte, error) {
	if _, err := c.Send(p); err != nil {
		return nil, err
	}
	return c.ReadRawFrame()
}

// SendRawFrameAndRead 发送原始帧并等待响应帧。
func (c *client) SendRawFrameAndRead(b []byte) ([]byte, error) {
	if _, err := c.SendRawFrame(b); err != nil {
		return nil, err
	}
	return c.ReadRawFrame()
}

// ReadRawFrame 读取一个完整原始帧。
func (c *client) ReadRawFrame() ([]byte, error) {
	c.mu.Lock()
	conn := c.conn
	c.mu.Unlock()
	if conn == nil {
		return nil, errNotConnected
	}
	buf := make([]byte, 256)
	n, err := conn.Read(buf)
	if err != nil {
		return nil, err
	}
	frame, _, ok := findCjt188Frame(buf[:n])
	if !ok {
		return nil, errors.New("cjt188: incomplete frame")
	}
	return frame, nil
}

// Read 读取并解析一帧为协议对象。
func (c *client) Read() (*Protocol, error) {
	raw, err := c.ReadRawFrame()
	if err != nil {
		return nil, err
	}
	return decodeProtocolFrame(raw)
}

// ReadWithBlock 阻塞读取直到收到完整帧或出错。
func (c *client) ReadWithBlock(ctxDeadline time.Time) (*Protocol, error) {
	for time.Now().Before(ctxDeadline) {
		if c.isConnected() {
			p, err := c.Read()
			if err == nil {
				return p, nil
			}
		}
		time.Sleep(10 * time.Millisecond)
	}
	return nil, errNotConnected
}

// Broadcast 向所有已注册对端广播一帧（TCP 侧逐连接写出）。
func (c *client) Broadcast(conns []net.Conn, p *Protocol) error {
	frame := p.Encode()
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
	p := &Protocol{}
	copy(p.Addr[:], raw[1:1+cjt188AddrLen])
	p.Ctrl = raw[1+cjt188AddrLen]
	dlen := int(raw[2+cjt188AddrLen])
	p.Data = raw[3+cjt188AddrLen : 3+cjt188AddrLen+dlen]
	p.Check = raw[3+cjt188AddrLen+dlen]
	return p, nil
}

// _ 保证 io 依赖用于流式实现兼容。
var _ io.ReadWriteCloser = (*net.TCPConn)(nil)
