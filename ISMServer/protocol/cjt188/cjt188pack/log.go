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
func (p *stdLogProvider) Log(level byte, format string, args ...interface{}) {
	_, _ = io.WriteString(p.w, prefixFor(level)+fmt.Sprintf(format, args...)+"\n")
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
func (l *logger) LogMode() byte {
	l.mu.Lock()
	defer l.mu.Unlock()
	return l.mode
}

// SetLogProvider 更换日志后端并生效级别。
func (l *logger) SetLogProvider(p LogProvider, mode byte) {
	l.mu.Lock()
	defer l.mu.Unlock()
	l.provider = p
	l.mode = mode
}

// Debug 输出调试日志（级别 full 时生效）。
func (l *logger) Debug(format string, args ...interface{}) {
	l.mu.Lock()
	p, mode := l.provider, l.mode
	l.mu.Unlock()
	if p == nil || mode < logModeFull {
		return
	}
	p.Log(logModeOff, format, args...)
}

// Error 输出错误日志（级别 info 及以上生效）。
func (l *logger) Error(format string, args ...interface{}) {
	l.mu.Lock()
	p, mode := l.provider, l.mode
	l.mu.Unlock()
	if p == nil || mode < logModeInfo {
		return
	}
	p.Log(logModeInfo, format, args...)
}

// globalLogger 为包默认日志器。
var globalLogger = &logger{provider: &stdLogProvider{w: os.Stderr}, mode: logModeOff}
