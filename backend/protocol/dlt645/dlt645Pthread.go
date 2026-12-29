// Package dlt645 —— ISMServer 逆向还原（dlt645Pthread.go）。
//
// 依据 analysis/symbols.json：defaultLogger 提供 Print/Printf/Println、
// Debug、Error、Fatal 系列、Panic 系列、Flags/SetFlags、Output/SetOutput、
// Prefix/SetPrefix、Writer，与 logrus.Logger 的公开方法集合一致。
package dlt645

import (
	"fmt"
	"io"
	"os"
	"strings"
	"sync"
)

// 日志级别（与 logrus 常量集合保持同构）
const (
	lvlPanic = iota
	lvlFatal
	lvlError
	lvlWarn
	lvlInfo
	lvlDebug
	lvlTrace
)

// defaultLogger 为包级日志器。
type defaultLogger struct {
	mu     sync.Mutex
	out    io.Writer
	level  int
	flags  int
	prefix string
}

// newDefaultLogger 创建写入 stderr 的日志器。
func newDefaultLogger() *defaultLogger {
	return &defaultLogger{out: os.Stderr, level: lvlInfo, flags: 2}
}

// stdLogger 为包默认日志器实例。
var stdLogger = newDefaultLogger()

// SetOutput 设置输出目标。
func (l *defaultLogger) SetOutput(w io.Writer) {
	l.mu.Lock()
	l.out = w
	l.mu.Unlock()
}

// Writer 返回当前输出目标。
func (l *defaultLogger) Writer() io.Writer {
	l.mu.Lock()
	defer l.mu.Unlock()
	return l.out
}

// SetFlags 设置日志标志位（时间戳/短文件名等）。
func (l *defaultLogger) SetFlags(f int) {
	l.mu.Lock()
	l.flags = f
	l.mu.Unlock()
}

// Flags 返回当前日志标志位。
func (l *defaultLogger) Flags() int {
	l.mu.Lock()
	defer l.mu.Unlock()
	return l.flags
}

// SetPrefix 设置日志前缀。
func (l *defaultLogger) SetPrefix(p string) {
	l.mu.Lock()
	l.prefix = p
	l.mu.Unlock()
}

// Prefix 返回当前日志前缀。
func (l *defaultLogger) Prefix() string {
	l.mu.Lock()
	defer l.mu.Unlock()
	return l.prefix
}

// Output 输出一行带级别前缀的日志。
func (l *defaultLogger) Output(level int, msg string) error {
	l.mu.Lock()
	w, prefix := l.out, l.prefix
	l.mu.Unlock()
	if w == nil {
		return nil
	}
	if prefix != "" && !strings.HasSuffix(prefix, " ") {
		prefix += " "
	}
	_, err := io.WriteString(w, prefix+logLevelName(level)+" "+msg+"\n")
	return err
}

// logLevelName 返回级别名称。
func logLevelName(level int) string {
	switch level {
	case lvlPanic:
		return "[panic]"
	case lvlFatal:
		return "[fatal]"
	case lvlError:
		return "[error]"
	case lvlWarn:
		return "[warn]"
	case lvlInfo:
		return "[info]"
	case lvlDebug:
		return "[debug]"
	default:
		return "[trace]"
	}
}

// Print 输出日志。
func (l *defaultLogger) Print(v ...interface{}) {
	_ = l.Output(lvlInfo, fmt.Sprint(v...))
}

// Printf 输出格式化日志。
func (l *defaultLogger) Printf(format string, v ...interface{}) {
	_ = l.Output(lvlInfo, fmt.Sprintf(format, v...))
}

// Println 输出带空格的日志。
func (l *defaultLogger) Println(v ...interface{}) {
	_ = l.Output(lvlInfo, fmt.Sprintln(v...))
}

// Debug 输出调试日志。
func (l *defaultLogger) Debug(v ...interface{}) {
	_ = l.Output(lvlDebug, fmt.Sprint(v...))
}

// Error 输出错误日志。
func (l *defaultLogger) Error(v ...interface{}) {
	_ = l.Output(lvlError, fmt.Sprint(v...))
}

// Fatal 输出致命日志并退出。
func (l *defaultLogger) Fatal(v ...interface{}) {
	_ = l.Output(lvlFatal, fmt.Sprint(v...))
	os.Exit(1)
}

// Fatalf 输出致命格式化日志并退出。
func (l *defaultLogger) Fatalf(format string, v ...interface{}) {
	_ = l.Output(lvlFatal, fmt.Sprintf(format, v...))
	os.Exit(1)
}

// Fatalln 输出带空格的致命日志并退出。
func (l *defaultLogger) Fatalln(v ...interface{}) {
	_ = l.Output(lvlFatal, fmt.Sprintln(v...))
	os.Exit(1)
}

// Panic 输出 panic 日志并触发 panic。
func (l *defaultLogger) Panic(v ...interface{}) {
	s := fmt.Sprint(v...)
	_ = l.Output(lvlPanic, s)
	panic(s)
}

// Panicf 输出 panic 格式化日志并触发 panic。
func (l *defaultLogger) Panicf(format string, v ...interface{}) {
	s := fmt.Sprintf(format, v...)
	_ = l.Output(lvlPanic, s)
	panic(s)
}

// Panicln 输出带空格的 panic 日志并触发 panic。
func (l *defaultLogger) Panicln(v ...interface{}) {
	s := fmt.Sprintln(v...)
	_ = l.Output(lvlPanic, s)
	panic(s)
}
