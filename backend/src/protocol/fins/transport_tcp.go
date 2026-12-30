// Package fins —— ISMServer 逆向还原（transport_tcp.go）。
// 欧姆龙 FINS over TCP（Host Node 格式，8 字节头 + 载荷）。
package fins

import (
	"encoding/binary"
	"errors"
	"io"
	"net"
	"time"
)

const (
	// finsTCPHeaderLen Host Node 头长度：数据长(4) + 命令(1) + 错误码(1) + 保留(2)。
	finsTCPHeaderLen = 8
	// finsTCPMaxFrame FINS TCP 单帧上限。
	finsTCPMaxFrame = 2048
	// finsTCPDefaultTimeout 默认收发超时。
	finsTCPDefaultTimeout = 3 * time.Second
)

// errFinsShortRead 收到不完整的 FINS 帧。
var errFinsShortRead = errors.New("fins: short read")

// finsTCPConnHost 记录 TCP 连接的帧收发状态。
type finsTCPConnHost struct {
	conn net.Conn
}

// newFinsTCPConnHost 包装已建立的 TCP 连接。
func newFinsTCPConnHost(conn net.Conn) *finsTCPConnHost {
	if conn == nil {
		return nil
	}
	if tc, ok := conn.(*net.TCPConn); ok {
		_ = tc.SetNoDelay(true)
	}
	return &finsTCPConnHost{conn: conn}
}

// readFrame 读取一帧带 Host Node 头的 FINS 数据。
func (h *finsTCPConnHost) readFrame() ([]byte, error) {
	if h == nil || h.conn == nil {
		return nil, errFinsShortRead
	}
	head := make([]byte, finsTCPHeaderLen)
	if _, err := io.ReadFull(h.conn, head); err != nil {
		return nil, err
	}
	length := int(binary.BigEndian.Uint32(head[0:4]))
	if length <= 0 || length > finsTCPMaxFrame-finsTCPHeaderLen {
		return nil, errors.New("fins: invalid frame length")
	}
	payload := make([]byte, length)
	if _, err := io.ReadFull(h.conn, payload); err != nil {
		return nil, err
	}
	return payload, nil
}

// writeFrame 追加 Host Node 头后写出。
func (h *finsTCPConnHost) writeFrame(payload []byte) error {
	if h == nil || h.conn == nil {
		return errFinsShortRead
	}
	if len(payload) > finsTCPMaxFrame-finsTCPHeaderLen {
		return errors.New("fins: frame too large")
	}
	head := make([]byte, finsTCPHeaderLen)
	binary.BigEndian.PutUint32(head[0:4], uint32(len(payload)))
	buf := make([]byte, 0, finsTCPHeaderLen+len(payload))
	buf = append(buf, head...)
	buf = append(buf, payload...)
	written := 0
	for written < len(buf) {
		n, err := h.conn.Write(buf[written:])
		written += n
		if err != nil {
			return err
		}
		if n == 0 {
			return io.ErrShortWrite
		}
	}
	return nil
}

// setDeadline 设置读写截止时间。
func (h *finsTCPConnHost) setDeadline(t time.Time) error {
	if h == nil || h.conn == nil {
		return errFinsShortRead
	}
	_ = h.conn.SetDeadline(t)
	return nil
}

// closeFrameConn 关闭底层连接。
func (h *finsTCPConnHost) closeFrameConn() error {
	if h == nil || h.conn == nil {
		return nil
	}
	return h.conn.Close()
}

// connectFinsTCP 建立 FINS TCP 连接。
func connectFinsTCP(addr string, timeout time.Duration) (*finsTCPConnHost, error) {
	if timeout <= 0 {
		timeout = finsTCPDefaultTimeout
	}
	conn, err := net.DialTimeout("tcp", addr, timeout)
	if err != nil {
		return nil, err
	}
	return newFinsTCPConnHost(conn), nil
}
