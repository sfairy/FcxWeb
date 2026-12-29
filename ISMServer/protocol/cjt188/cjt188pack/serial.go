// Package cjt188pack —— ISMServer 逆向还原（serial.go）。
//
// 依据 analysis/symbols.json：serialPort 提供 Connect / close / connect /
// IsConnected / setSerialConfig。
package cjt188pack

import (
	"errors"
	"net"
	"sync"
	"time"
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

// serialPort 为串口传输封装（以 net.Pipe 兼容 net.Conn 接口）。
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

// connect 内部连接实现：无串口设备时返回错误。
func (s *serialPort) connect() error {
	s.mu.Lock()
	defer s.mu.Unlock()
	if s.cfg == nil || s.cfg.Device == "" {
		return errors.New("cjt188: serial device not configured")
	}
	return errors.New("cjt188: serial port unavailable")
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
	s.closed = true
	return err
}

// IsConnected 返回串口是否已打开。
func (s *serialPort) IsConnected() bool {
	s.mu.Lock()
	defer s.mu.Unlock()
	return s.devConn != nil && !s.closed
}
