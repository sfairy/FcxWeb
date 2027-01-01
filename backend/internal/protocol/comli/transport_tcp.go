// Package comli —— ISMServer 逆向还原（TransportTcp.go）。
// COMLI 协议 TCP 承载：长度前缀帧的收发。
package comli

import (
	"encoding/binary"
	"errors"
	"io"
	"net"
	"time"
)

const (
	// comliTCPDefaultTimeout 默认收发超时。
	comliTCPDefaultTimeout = 3 * time.Second
	// comliTCPMaxFrame 单帧上限。
	comliTCPMaxFrame = 1024
)

// errCOMLIShortRead 收到不完整的 COMLI 帧。
var errCOMLIShortRead = errors.New("comli: short read")

// comliTCPConnHost 封装 COMLI TCP 连接的帧收发。
type comliTCPConnHost struct {
	conn net.Conn
}

// newCOMLITCPConnHost 包装已建立的 TCP 连接。
func newCOMLITCPConnHost(conn net.Conn) *comliTCPConnHost {
	if conn == nil {
		return nil
	}
	if tc, ok := conn.(*net.TCPConn); ok {
		_ = tc.SetNoDelay(true)
	}
	return &comliTCPConnHost{conn: conn}
}

// readFrame 读取一帧 COMLI 数据（4 字节大端长度前缀）。
func (currentComliTCPConnHost *comliTCPConnHost) readFrame() ([]byte, error) {
	if currentComliTCPConnHost == nil || currentComliTCPConnHost.conn == nil {
		return nil, errCOMLIShortRead
	}
	head := make([]byte, 4)
	if _, err := io.ReadFull(currentComliTCPConnHost.conn, head); err != nil {
		return nil, err
	}
	length := int(binary.BigEndian.Uint32(head))
	if length <= 0 || length > comliTCPMaxFrame {
		return nil, errors.New("comli: invalid frame length")
	}
	payload := make([]byte, length)
	if _, err := io.ReadFull(currentComliTCPConnHost.conn, payload); err != nil {
		return nil, err
	}
	return payload, nil
}

// writeFrame 写出 COMLI 帧。
func (currentComliTCPConnHost *comliTCPConnHost) writeFrame(payload []byte) error {
	if currentComliTCPConnHost == nil || currentComliTCPConnHost.conn == nil {
		return errCOMLIShortRead
	}
	if len(payload) > comliTCPMaxFrame {
		return errors.New("comli: frame too large")
	}
	writeBuffer := make([]byte, 4+len(payload))
	binary.BigEndian.PutUint32(writeBuffer, uint32(len(payload)))
	copy(writeBuffer[4:], payload)
	written := 0
	for written < len(writeBuffer) {
		frameValue, err := currentComliTCPConnHost.conn.Write(writeBuffer[written:])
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

// setDeadline 设置读写截止时间。
func (currentComliTCPConnHost *comliTCPConnHost) setDeadline(timestamp time.Time) error {
	if currentComliTCPConnHost == nil || currentComliTCPConnHost.conn == nil {
		return errCOMLIShortRead
	}
	_ = currentComliTCPConnHost.conn.SetDeadline(timestamp)
	return nil
}

// closeFrameConn 关闭底层连接。
func (currentComliTCPConnHost *comliTCPConnHost) closeFrameConn() error {
	if currentComliTCPConnHost == nil || currentComliTCPConnHost.conn == nil {
		return nil
	}
	return currentComliTCPConnHost.conn.Close()
}

// connectCOMLITCP 建立 COMLI TCP 连接。
func connectCOMLITCP(addr string, timeout time.Duration) (*comliTCPConnHost, error) {
	if timeout <= 0 {
		timeout = comliTCPDefaultTimeout
	}
	conn, err := net.DialTimeout("tcp", addr, timeout)
	if err != nil {
		return nil, err
	}
	return newCOMLITCPConnHost(conn), nil
}
