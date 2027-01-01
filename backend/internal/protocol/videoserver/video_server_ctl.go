// Package videoServer —— ISMServer 逆向还原。
// 依据: legacy/analysis/symbols.json（pclntab 符号）、legacy/analysis/schema.sql（ism.db）
package videoserver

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
func putInt32(payload []byte, count int32) { binary.LittleEndian.PutUint32(payload, uint32(count)) }

// putInt64 小端写入 64 位整数
func putInt64(payload []byte, count int64) { binary.LittleEndian.PutUint64(payload, uint64(count)) }

// getInt32 小端读取 32 位整数
func getInt32(payload []byte) int32 { return int32(binary.LittleEndian.Uint32(payload)) }

// getInt64 小端读取 64 位整数
func getInt64(payload []byte) int64 { return int64(binary.LittleEndian.Uint64(payload)) }

// boolToInt 布尔转 0/1
func boolToInt(operationSucceeded bool) int {
	if operationSucceeded {
		return 1
	}
	return 0
}

// atomicLoad 原子读取 uint64
func atomicLoad(count *uint64) uint64 { return atomic.LoadUint64(count) }

var _ = time.Second
