// Package cjt188pack —— ISMServer 逆向还原（log.go）。
//
// 依据 analysis/symbols.json：logger 提供 Debug / Error / LogMode / SetLogProvider。
package cjt188pack

import (
	"fmt"
	"io"
	"os"
	"sync"
)

// 日志级别
const (
	logModeOff  = 0
	logModeInfo = 1
	logModeFull = 2
)

// LogProvider 为日志输出后端。
type LogProvider interface {
	Log(level byte, format string, args ...interface{})
}

// stdLogProvider 将日志写入 io.Writer。
type stdLogProvider struct {
	w io.Writer
}

// Log 输出一行日志。
func (stdLogProvider2 *stdLogProvider) Log(level byte, format string, args ...interface{}) {
	_, _ = io.WriteString(stdLogProvider2.w, prefixFor(level)+fmt.Sprintf(format, args...)+"\n")
}

// prefixFor 返回级别前缀。
func prefixFor(level byte) string {
	switch level {
	case logModeOff:
		return "[off] "
	case logModeInfo:
		return "[info] "
	default:
		return "[dbg] "
	}
}

// logger 为包级日志器。
type logger struct {
	mu       sync.Mutex
	mode     byte
	provider LogProvider
}

// LogMode 返回当前日志级别。
func (logger2 *logger) LogMode() byte {
	logger2.mu.Lock()
	defer logger2.mu.Unlock()
	return logger2.mode
}

// SetLogProvider 更换日志后端并生效级别。
func (logger2 *logger) SetLogProvider(logProvider LogProvider, mode byte) {
	logger2.mu.Lock()
	defer logger2.mu.Unlock()
	logger2.provider = logProvider
	logger2.mode = mode
}

// Debug 输出调试日志（级别 full 时生效）。
func (logger2 *logger) Debug(format string, args ...interface{}) {
	logger2.mu.Lock()
	provider2, mode := logger2.provider, logger2.mode
	logger2.mu.Unlock()
	if provider2 == nil || mode < logModeFull {
		return
	}
	provider2.Log(logModeOff, format, args...)
}

// Error 输出错误日志（级别 info 及以上生效）。
func (logger2 *logger) Error(format string, args ...interface{}) {
	logger2.mu.Lock()
	provider2, mode := logger2.provider, logger2.mode
	logger2.mu.Unlock()
	if provider2 == nil || mode < logModeInfo {
		return
	}
	provider2.Log(logModeInfo, format, args...)
}

// globalLogger 为包默认日志器。
var globalLogger = &logger{provider: &stdLogProvider{w: os.Stderr}, mode: logModeOff}
