// Package comli —— ISMServer 逆向还原（transport_Serial.go）。
// COMLI 协议串口承载：串口以裸帧方式收发（无长度前缀，依赖读超时定界）。
package comli

import (
	"errors"
	"io"
	"time"

	goburrow "github.com/goburrow/serial"
	tarm "github.com/tarm/serial"
	"go.bug.st/serial"
)

const (
	// comliSerialDefaultTimeout 默认读超时。
	comliSerialDefaultTimeout = 500 * time.Millisecond
	// comliSerialMaxFrame 单帧上限。
	comliSerialMaxFrame = 512
	// comliSerialIdleGap 帧内字节间最大间隔。
	comliSerialIdleGap = 20 * time.Millisecond
)

// errCOMLISerialClosed 串口不可用。
var errCOMLISerialClosed = errors.New("comli: serial port unavailable")

// comliSerialConnHost 封装串口帧收发（使用 io.Reader/io.Writer 抽象）。
type comliSerialConnHost struct {
	reader io.Reader
	writer io.Writer
	mu     chan struct{}
}

// newCOMLISerialConnHost 包装串口读写端。
func newCOMLISerialConnHost(reader io.Reader, writer io.Writer) *comliSerialConnHost {
	if reader == nil || writer == nil {
		return nil
	}
	return &comliSerialConnHost{reader: reader, writer: writer, mu: make(chan struct{}, 1)}
}

// setDeadline 串口无显式截止时间，仅标记可用。
func (currentComliSerialConnHost *comliSerialConnHost) setDeadline(timestamp time.Time) error {
	if currentComliSerialConnHost == nil {
		return errCOMLISerialClosed
	}
	return nil
}

// readFrame 读取一帧：先读 1 字节定界，再读满一帧长度。
func (currentComliSerialConnHost *comliSerialConnHost) readFrame() ([]byte, error) {
	if currentComliSerialConnHost == nil || currentComliSerialConnHost.reader == nil {
		return nil, errCOMLISerialClosed
	}
	head := make([]byte, 1)
	if _, err := io.ReadFull(currentComliSerialConnHost.reader, head); err != nil {
		return nil, err
	}
	length := int(head[0])
	if length <= 0 || length > comliSerialMaxFrame {
		return nil, errors.New("comli: invalid serial frame length")
	}
	payload := make([]byte, length)
	if _, err := io.ReadFull(currentComliSerialConnHost.reader, payload); err != nil {
		return nil, err
	}
	return payload, nil
}

// writeFrame 写出 COMLI 串口帧（长度字节 + 载荷）。
func (currentComliSerialConnHost *comliSerialConnHost) writeFrame(payload []byte) error {
	if currentComliSerialConnHost == nil || currentComliSerialConnHost.writer == nil {
		return errCOMLISerialClosed
	}
	if len(payload) == 0 || len(payload) > comliSerialMaxFrame {
		return errors.New("comli: invalid serial frame size")
	}
	writeBuffer := make([]byte, 0, len(payload)+1)
	writeBuffer = append(writeBuffer, byte(len(payload)))
	writeBuffer = append(writeBuffer, payload...)
	written := 0
	for written < len(writeBuffer) {
		frameValue, err := currentComliSerialConnHost.writer.Write(writeBuffer[written:])
		written += frameValue
		if err != nil {
			return err
		}
		if frameValue == 0 {
			return io.ErrShortWrite
		}
	}
	return nil
}

// closeFrameConn 关闭串口资源：置空读写端，后续帧收发返回串口不可用。
func (currentComliSerialConnHost *comliSerialConnHost) closeFrameConn() error {
	if currentComliSerialConnHost == nil {
		return nil
	}
	var err error
	if closer, ok := currentComliSerialConnHost.reader.(io.Closer); ok {
		err = closer.Close()
	}
	currentComliSerialConnHost.reader = nil
	currentComliSerialConnHost.writer = nil
	return err
}

// openCOMLISerial 使用 go.bug.st/serial 打开真实串口承载。
func openCOMLISerial(device string, baud int) (*comliSerialConnHost, error) {
	if device == "" {
		return nil, errCOMLISerialClosed
	}
	if baud <= 0 {
		baud = 9600
	}
	serialValue, err := serial.Open(device, &serial.Mode{BaudRate: baud, DataBits: 8, Parity: serial.NoParity, StopBits: serial.OneStopBit})
	if err == nil {
		_ = serialValue.SetReadTimeout(comliSerialDefaultTimeout)
		return newCOMLISerialConnHost(serialValue, serialValue), nil
	}
	if gp, gerr := goburrow.Open(&goburrow.Config{Address: device, BaudRate: baud, DataBits: 8, StopBits: 1, Parity: "N", Timeout: comliSerialDefaultTimeout}); gerr == nil {
		return newCOMLISerialConnHost(gp, gp), nil
	}
	if tp, terr := tarm.OpenPort(&tarm.Config{Name: device, Baud: baud, Size: 8}); terr == nil {
		return newCOMLISerialConnHost(tp, tp), nil
	}
	return nil, err
}
