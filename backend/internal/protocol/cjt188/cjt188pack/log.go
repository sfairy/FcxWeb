// Package cjt188pack —— ISMServer 逆向还原（Log.go）。
//
// 依据 legacy/analysis/symbols.json：logger 提供 Debug / Error / LogMode / SetLogProvider。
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
	widthValue io.Writer
}

// Log 输出一行日志。
func (currentStdLogProvider *stdLogProvider) Log(level byte, format string, args ...interface{}) {
	_, _ = io.WriteString(currentStdLogProvider.widthValue, prefixFor(level)+fmt.Sprintf(format, args...)+"\n")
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
func (currentLogger *logger) LogMode() byte {
	currentLogger.mu.Lock()
	defer currentLogger.mu.Unlock()
	return currentLogger.mode
}

// SetLogProvider 更换日志后端并生效级别。
func (currentLogger *logger) SetLogProvider(logProvider LogProvider, mode byte) {
	currentLogger.mu.Lock()
	defer currentLogger.mu.Unlock()
	currentLogger.provider = logProvider
	currentLogger.mode = mode
}

// Debug 输出调试日志（级别 full 时生效）。
func (currentLogger *logger) Debug(format string, args ...interface{}) {
	currentLogger.mu.Lock()
	provider, mode := currentLogger.provider, currentLogger.mode
	currentLogger.mu.Unlock()
	if provider == nil || mode < logModeFull {
		return
	}
	provider.Log(logModeOff, format, args...)
}

// Error 输出错误日志（级别 info 及以上生效）。
func (currentLogger *logger) Error(format string, args ...interface{}) {
	currentLogger.mu.Lock()
	provider, mode := currentLogger.provider, currentLogger.mode
	currentLogger.mu.Unlock()
	if provider == nil || mode < logModeInfo {
		return
	}
	provider.Log(logModeInfo, format, args...)
}

// globalLogger 为包默认日志器。
var globalLogger = &logger{provider: &stdLogProvider{widthValue: os.Stderr}, mode: logModeOff}
