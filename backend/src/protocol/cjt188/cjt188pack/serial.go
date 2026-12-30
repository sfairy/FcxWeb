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

func (serialNetConn2 *serialNetConn) Read(payload []byte) (int, error) {
	return serialNetConn2.port.Read(payload)
}
func (serialNetConn2 *serialNetConn) Write(payload []byte) (int, error) {
	return serialNetConn2.port.Write(payload)
}
func (serialNetConn2 *serialNetConn) Close() error {
	serialNetConn2.mu.Lock()
	defer serialNetConn2.mu.Unlock()
	if serialNetConn2.closed {
		return nil
	}
	serialNetConn2.closed = true
	return serialNetConn2.port.Close()
}
func (serialNetConn2 *serialNetConn) LocalAddr() net.Addr  { return nil }
func (serialNetConn2 *serialNetConn) RemoteAddr() net.Addr { return nil }
func (serialNetConn2 *serialNetConn) SetDeadline(timestamp time.Time) error {
	_ = serialNetConn2.port.SetReadTimeout(time.Until(timestamp))
	return nil
}
func (serialNetConn2 *serialNetConn) SetReadDeadline(timestamp time.Time) error {
	return serialNetConn2.port.SetReadTimeout(time.Until(timestamp))
}
func (serialNetConn2 *serialNetConn) SetWriteDeadline(timestamp time.Time) error {
	return nil
}

// genericNetConn 将通用 io.ReadWriteCloser 适配为 net.Conn（goburrow/tarm 备用串口实现）。
type genericNetConn struct {
	rwc io.ReadWriteCloser
}

func (genericNetConn2 *genericNetConn) Read(payload []byte) (int, error) {
	return genericNetConn2.rwc.Read(payload)
}
func (genericNetConn2 *genericNetConn) Write(payload []byte) (int, error) {
	return genericNetConn2.rwc.Write(payload)
}
func (genericNetConn2 *genericNetConn) Close() error                     { return genericNetConn2.rwc.Close() }
func (genericNetConn2 *genericNetConn) LocalAddr() net.Addr              { return nil }
func (genericNetConn2 *genericNetConn) RemoteAddr() net.Addr             { return nil }
func (genericNetConn2 *genericNetConn) SetDeadline(time.Time) error      { return nil }
func (genericNetConn2 *genericNetConn) SetReadDeadline(time.Time) error  { return nil }
func (genericNetConn2 *genericNetConn) SetWriteDeadline(time.Time) error { return nil }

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
func (serialPort2 *serialPort) setSerialConfig(cfg *serialConfig) {
	serialPort2.mu.Lock()
	defer serialPort2.mu.Unlock()
	if cfg != nil {
		serialPort2.cfg = cfg
	}
}

// Connect 打开串口。
func (serialPort2 *serialPort) Connect() error { return serialPort2.connect() }

// connect 内部连接实现：使用 go.bug.st/serial 打开真实串口。
func (serialPort2 *serialPort) connect() error {
	serialPort2.mu.Lock()
	defer serialPort2.mu.Unlock()
	if serialPort2.cfg == nil || serialPort2.cfg.Device == "" {
		return errors.New("cjt188: serial device not configured")
	}
	if serialPort2.devConn != nil && !serialPort2.closed {
		return nil
	}
	baud := int(serialPort2.cfg.Baud)
	if baud <= 0 {
		baud = 2400
	}
	dataBits := serialPort2.cfg.DataBits
	if dataBits <= 0 {
		dataBits = 8
	}
	stopBits := serial.OneStopBit
	switch serialPort2.cfg.StopBits {
	case 2:
		stopBits = serial.TwoStopBits
	}
	parity := serial.NoParity
	switch serialPort2.cfg.Parity {
	case 1:
		parity = serial.OddParity
	case 2:
		parity = serial.EvenParity
	}
	value, err := serial.Open(serialPort2.cfg.Device, &serial.Mode{BaudRate: baud, DataBits: dataBits, Parity: parity, StopBits: stopBits})
	if err == nil {
		timeout := serialPort2.cfg.Timeout
		if timeout <= 0 {
			timeout = defaultSerial.Timeout
		}
		_ = value.SetReadTimeout(timeout)
		conn := &serialNetConn{port: value}
		serialPort2.devConn = conn
		serialPort2.conn = conn
		serialPort2.closed = false
		return nil
	}
	timeout := serialPort2.cfg.Timeout
	if timeout <= 0 {
		timeout = defaultSerial.Timeout
	}
	// 备用 1：goburrow/serial
	gp, gerr := goburrow.Open(&goburrow.Config{
		Address:  serialPort2.cfg.Device,
		BaudRate: baud,
		DataBits: dataBits,
		StopBits: 1,
		Parity:   "N",
		Timeout:  timeout,
	})
	if gerr == nil {
		conn := &genericNetConn{rwc: gp}
		serialPort2.devConn = conn
		serialPort2.conn = conn
		serialPort2.closed = false
		return nil
	}
	// 备用 2：tarm/serial
	tp, terr := tarm.OpenPort(&tarm.Config{Name: serialPort2.cfg.Device, Baud: baud, Size: byte(dataBits)})
	if terr == nil {
		conn := &genericNetConn{rwc: tp}
		serialPort2.devConn = conn
		serialPort2.conn = conn
		serialPort2.closed = false
		return nil
	}
	return err
}

// close 关闭串口。
func (serialPort2 *serialPort) close() error {
	serialPort2.mu.Lock()
	defer serialPort2.mu.Unlock()
	if serialPort2.devConn == nil {
		return nil
	}
	err := serialPort2.devConn.Close()
	serialPort2.devConn = nil
	serialPort2.conn = nil
	serialPort2.closed = true
	return err
}

// IsConnected 返回串口是否已打开。
func (serialPort2 *serialPort) IsConnected() bool {
	serialPort2.mu.Lock()
	defer serialPort2.mu.Unlock()
	return serialPort2.devConn != nil && !serialPort2.closed
}
