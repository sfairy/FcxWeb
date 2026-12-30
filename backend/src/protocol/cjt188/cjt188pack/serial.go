// Package cjt188pack —— ISMServer 逆向还原（serial.go）。
//
// 依据 analysis/symbols.json：serialPort 提供 Connect / close / connect /
// IsConnected / setSerialConfig。底层使用 go.bug.st/serial 打开真实串口。
package cjt188pack

import (
	"errors"
	"io"
	"net"
	"sync"
	"time"

	goburrow "github.com/goburrow/serial"
	tarm "github.com/tarm/serial"
	"go.bug.st/serial"
)

// serialConfig 为串口参数。
type serialConfig struct {
	Device   string
	Baud     uint32
	DataBits int
	Parity   byte
	StopBits int
	Timeout  time.Duration
}

// 默认串口参数
var defaultSerial = &serialConfig{Baud: 2400, DataBits: 8, StopBits: 1, Timeout: 3 * time.Second}

// serialNetConn 将 go.bug.st/serial.Port 适配为 net.Conn。
type serialNetConn struct {
	port   serial.Port
	mu     sync.Mutex
	closed bool
}

func (c *serialNetConn) Read(p []byte) (int, error)  { return c.port.Read(p) }
func (c *serialNetConn) Write(p []byte) (int, error) { return c.port.Write(p) }
func (c *serialNetConn) Close() error {
	c.mu.Lock()
	defer c.mu.Unlock()
	if c.closed {
		return nil
	}
	c.closed = true
	return c.port.Close()
}
func (c *serialNetConn) LocalAddr() net.Addr  { return nil }
func (c *serialNetConn) RemoteAddr() net.Addr { return nil }
func (c *serialNetConn) SetDeadline(t time.Time) error {
	_ = c.port.SetReadTimeout(time.Until(t))
	return nil
}
func (c *serialNetConn) SetReadDeadline(t time.Time) error {
	return c.port.SetReadTimeout(time.Until(t))
}
func (c *serialNetConn) SetWriteDeadline(t time.Time) error {
	return nil
}

// genericNetConn 将通用 io.ReadWriteCloser 适配为 net.Conn（goburrow/tarm 备用串口实现）。
type genericNetConn struct {
	rwc io.ReadWriteCloser
}

func (c *genericNetConn) Read(p []byte) (int, error)       { return c.rwc.Read(p) }
func (c *genericNetConn) Write(p []byte) (int, error)      { return c.rwc.Write(p) }
func (c *genericNetConn) Close() error                     { return c.rwc.Close() }
func (c *genericNetConn) LocalAddr() net.Addr              { return nil }
func (c *genericNetConn) RemoteAddr() net.Addr             { return nil }
func (c *genericNetConn) SetDeadline(time.Time) error      { return nil }
func (c *genericNetConn) SetReadDeadline(time.Time) error  { return nil }
func (c *genericNetConn) SetWriteDeadline(time.Time) error { return nil }

// serialPort 为串口传输封装。
type serialPort struct {
	mu      sync.Mutex
	cfg     *serialConfig
	conn    net.Conn
	closed  bool
	devConn net.Conn
}

// newSerialPort 以给定配置创建串口对象。
func newSerialPort(cfg *serialConfig) *serialPort {
	if cfg == nil {
		cfg = defaultSerial
	}
	return &serialPort{cfg: cfg}
}

// setSerialConfig 更新串口参数。
func (s *serialPort) setSerialConfig(cfg *serialConfig) {
	s.mu.Lock()
	defer s.mu.Unlock()
	if cfg != nil {
		s.cfg = cfg
	}
}

// Connect 打开串口。
func (s *serialPort) Connect() error { return s.connect() }

// connect 内部连接实现：使用 go.bug.st/serial 打开真实串口。
func (s *serialPort) connect() error {
	s.mu.Lock()
	defer s.mu.Unlock()
	if s.cfg == nil || s.cfg.Device == "" {
		return errors.New("cjt188: serial device not configured")
	}
	if s.devConn != nil && !s.closed {
		return nil
	}
	baud := int(s.cfg.Baud)
	if baud <= 0 {
		baud = 2400
	}
	dataBits := s.cfg.DataBits
	if dataBits <= 0 {
		dataBits = 8
	}
	stopBits := serial.OneStopBit
	switch s.cfg.StopBits {
	case 2:
		stopBits = serial.TwoStopBits
	}
	parity := serial.NoParity
	switch s.cfg.Parity {
	case 1:
		parity = serial.OddParity
	case 2:
		parity = serial.EvenParity
	}
	p, err := serial.Open(s.cfg.Device, &serial.Mode{BaudRate: baud, DataBits: dataBits, Parity: parity, StopBits: stopBits})
	if err == nil {
		timeout := s.cfg.Timeout
		if timeout <= 0 {
			timeout = defaultSerial.Timeout
		}
		_ = p.SetReadTimeout(timeout)
		conn := &serialNetConn{port: p}
		s.devConn = conn
		s.conn = conn
		s.closed = false
		return nil
	}
	timeout := s.cfg.Timeout
	if timeout <= 0 {
		timeout = defaultSerial.Timeout
	}
	// 备用 1：goburrow/serial
	gp, gerr := goburrow.Open(&goburrow.Config{
		Address:  s.cfg.Device,
		BaudRate: baud,
		DataBits: dataBits,
		StopBits: 1,
		Parity:   "N",
		Timeout:  timeout,
	})
	if gerr == nil {
		conn := &genericNetConn{rwc: gp}
		s.devConn = conn
		s.conn = conn
		s.closed = false
		return nil
	}
	// 备用 2：tarm/serial
	tp, terr := tarm.OpenPort(&tarm.Config{Name: s.cfg.Device, Baud: baud, Size: byte(dataBits)})
	if terr == nil {
		conn := &genericNetConn{rwc: tp}
		s.devConn = conn
		s.conn = conn
		s.closed = false
		return nil
	}
	return err
}

// close 关闭串口。
func (s *serialPort) close() error {
	s.mu.Lock()
	defer s.mu.Unlock()
	if s.devConn == nil {
		return nil
	}
	err := s.devConn.Close()
	s.devConn = nil
	s.conn = nil
	s.closed = true
	return err
}

// IsConnected 返回串口是否已打开。
func (s *serialPort) IsConnected() bool {
	s.mu.Lock()
	defer s.mu.Unlock()
	return s.devConn != nil && !s.closed
}
