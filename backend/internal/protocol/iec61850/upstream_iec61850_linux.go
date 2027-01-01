//go:build linux && cgo

package iec61850

import (
	"fmt"
	"io"
	"net"
	"strconv"
	"time"

	lib "github.com/jifanchn/go-libiec61850/iec61850"
)

// upstream61850Connect 在 Linux cgo 构建下使用 go-libiec61850 建立真实 MMS 连接。
func upstream61850Connect(addr string, timeout time.Duration) (io.Closer, bool, error) {
	host, portStr, err := net.SplitHostPort(addr)
	if err != nil {
		return nil, false, err
	}
	port, err := strconv.Atoi(portStr)
	if err != nil {
		return nil, false, err
	}
	if timeout <= 0 {
		timeout = 5 * time.Second
	}
	connectValue := lib.NewIedClient(lib.ConnectTimeout(timeout), lib.RequestTimeout(timeout))
	if err := connectValue.Connect(host, port); err != nil {
		return nil, false, fmt.Errorf("iec61850: libiec61850 connect %s: %w", addr, err)
	}
	return closerFunc(func() error { connectValue.Close(); return nil }), true, nil
}

type closerFunc func() error

func (currentCloserFunc closerFunc) Close() error { return currentCloserFunc() }
