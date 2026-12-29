// Package videoServer —— ISMServer 逆向还原。
// 依据: analysis/symbols.json（pclntab 符号）、analysis/schema.sql（ism.db）
package videoServer

import (
	"encoding/binary"
	"errors"
	"sync/atomic"
	"time"
)

// 服务级错误
var (
	// ErrServerStopped 服务已收到停止信号
	ErrServerStopped = errors.New("video server stopped")
	// ErrNoStream 未配置可用流地址
	ErrNoStream = errors.New("no video stream url")
	// ErrNoRecorder 尚未开始录像
	ErrNoRecorder = errors.New("recorder not started")
)

// putInt32 小端写入 32 位整数
func putInt32(b []byte, v int32) { binary.LittleEndian.PutUint32(b, uint32(v)) }

// putInt64 小端写入 64 位整数
func putInt64(b []byte, v int64) { binary.LittleEndian.PutUint64(b, uint64(v)) }

// getInt32 小端读取 32 位整数
func getInt32(b []byte) int32 { return int32(binary.LittleEndian.Uint32(b)) }

// getInt64 小端读取 64 位整数
func getInt64(b []byte) int64 { return int64(binary.LittleEndian.Uint64(b)) }

// boolToInt 布尔转 0/1
func boolToInt(b bool) int {
	if b {
		return 1
	}
	return 0
}

// atomicLoad 原子读取 uint64
func atomicLoad(v *uint64) uint64 { return atomic.LoadUint64(v) }

var _ = time.Second
