// Package cjt188pack —— ISMServer 逆向还原（Serial.go）。
//
// 依据 legacy/analysis/symbols.json：serialPort 提供 Connect / close / connect /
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

func (currentSerialNetConn *serialNetConn) Read(payload []byte) (int, error) {
	return currentSerialNetConn.port.Read(payload)
}
func (currentSerialNetConn *serialNetConn) Write(payload []byte) (int, error) {
	return currentSerialNetConn.port.Write(payload)
}
func (currentSerialNetConn *serialNetConn) Close() error {
	currentSerialNetConn.mu.Lock()
	defer currentSerialNetConn.mu.Unlock()
	if currentSerialNetConn.closed {
		return nil
	}
	currentSerialNetConn.closed = true
	return currentSerialNetConn.port.Close()
}
func (currentSerialNetConn *serialNetConn) LocalAddr() net.Addr  { return nil }
func (currentSerialNetConn *serialNetConn) RemoteAddr() net.Addr { return nil }
func (currentSerialNetConn *serialNetConn) SetDeadline(timestamp time.Time) error {
	_ = currentSerialNetConn.port.SetReadTimeout(time.Until(timestamp))
	return nil
}
func (currentSerialNetConn *serialNetConn) SetReadDeadline(timestamp time.Time) error {
	return currentSerialNetConn.port.SetReadTimeout(time.Until(timestamp))
}
func (currentSerialNetConn *serialNetConn) SetWriteDeadline(timestamp time.Time) error {
	return nil
}

// genericNetConn 将通用 io.ReadWriteCloser 适配为 net.Conn（goburrow/tarm 备用串口实现）。
type genericNetConn struct {
	rwc io.ReadWriteCloser
}

func (currentGenericNetConn *genericNetConn) Read(payload []byte) (int, error) {
	return currentGenericNetConn.rwc.Read(payload)
}
func (currentGenericNetConn *genericNetConn) Write(payload []byte) (int, error) {
	return currentGenericNetConn.rwc.Write(payload)
}
func (currentGenericNetConn *genericNetConn) Close() error                     { return currentGenericNetConn.rwc.Close() }
func (currentGenericNetConn *genericNetConn) LocalAddr() net.Addr              { return nil }
func (currentGenericNetConn *genericNetConn) RemoteAddr() net.Addr             { return nil }
func (currentGenericNetConn *genericNetConn) SetDeadline(time.Time) error      { return nil }
func (currentGenericNetConn *genericNetConn) SetReadDeadline(time.Time) error  { return nil }
func (currentGenericNetConn *genericNetConn) SetWriteDeadline(time.Time) error { return nil }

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
func (currentSerialPort *serialPort) setSerialConfig(cfg *serialConfig) {
	currentSerialPort.mu.Lock()
	defer currentSerialPort.mu.Unlock()
	if cfg != nil {
		currentSerialPort.cfg = cfg
	}
}

// Connect 打开串口。
func (currentSerialPort *serialPort) Connect() error { return currentSerialPort.connect() }

// connect 内部连接实现：使用 go.bug.st/serial 打开真实串口。
func (currentSerialPort *serialPort) connect() error {
	currentSerialPort.mu.Lock()
	defer currentSerialPort.mu.Unlock()
	if currentSerialPort.cfg == nil || currentSerialPort.cfg.Device == "" {
		return errors.New("cjt188: serial device not configured")
	}
	if currentSerialPort.devConn != nil && !currentSerialPort.closed {
		return nil
	}
	baud := int(currentSerialPort.cfg.Baud)
	if baud <= 0 {
		baud = 2400
	}
	dataBits := currentSerialPort.cfg.DataBits
	if dataBits <= 0 {
		dataBits = 8
	}
	stopBits := serial.OneStopBit
	switch currentSerialPort.cfg.StopBits {
	case 2:
		stopBits = serial.TwoStopBits
	}
	parity := serial.NoParity
	switch currentSerialPort.cfg.Parity {
	case 1:
		parity = serial.OddParity
	case 2:
		parity = serial.EvenParity
	}
	connectValue, err := serial.Open(currentSerialPort.cfg.Device, &serial.Mode{BaudRate: baud, DataBits: dataBits, Parity: parity, StopBits: stopBits})
	if err == nil {
		timeout := currentSerialPort.cfg.Timeout
		if timeout <= 0 {
			timeout = defaultSerial.Timeout
		}
		_ = connectValue.SetReadTimeout(timeout)
		conn := &serialNetConn{port: connectValue}
		currentSerialPort.devConn = conn
		currentSerialPort.conn = conn
		currentSerialPort.closed = false
		return nil
	}
	timeout := currentSerialPort.cfg.Timeout
	if timeout <= 0 {
		timeout = defaultSerial.Timeout
	}
	// 备用 1：goburrow/serial
	gp, gerr := goburrow.Open(&goburrow.Config{
		Address:  currentSerialPort.cfg.Device,
		BaudRate: baud,
		DataBits: dataBits,
		StopBits: 1,
		Parity:   "N",
		Timeout:  timeout,
	})
	if gerr == nil {
		conn := &genericNetConn{rwc: gp}
		currentSerialPort.devConn = conn
		currentSerialPort.conn = conn
		currentSerialPort.closed = false
		return nil
	}
	// 备用 2：tarm/serial
	tp, terr := tarm.OpenPort(&tarm.Config{Name: currentSerialPort.cfg.Device, Baud: baud, Size: byte(dataBits)})
	if terr == nil {
		conn := &genericNetConn{rwc: tp}
		currentSerialPort.devConn = conn
		currentSerialPort.conn = conn
		currentSerialPort.closed = false
		return nil
	}
	return err
}

// close 关闭串口。
func (currentSerialPort *serialPort) close() error {
	currentSerialPort.mu.Lock()
	defer currentSerialPort.mu.Unlock()
	if currentSerialPort.devConn == nil {
		return nil
	}
	err := currentSerialPort.devConn.Close()
	currentSerialPort.devConn = nil
	currentSerialPort.conn = nil
	currentSerialPort.closed = true
	return err
}

// IsConnected 返回串口是否已打开。
func (currentSerialPort *serialPort) IsConnected() bool {
	currentSerialPort.mu.Lock()
	defer currentSerialPort.mu.Unlock()
	return currentSerialPort.devConn != nil && !currentSerialPort.closed
}
