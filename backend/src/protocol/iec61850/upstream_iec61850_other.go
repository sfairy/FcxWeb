//go:build !(linux && cgo)

package iec61850

import (
	"io"
	"time"
)

// upstream61850Connect 非 Linux cgo 平台不具备 libiec61850 原生库，回退纯 Go 报文实现。
func upstream61850Connect(addr string, timeout time.Duration) (io.Closer, bool, error) {
	return nil, false, nil
}
