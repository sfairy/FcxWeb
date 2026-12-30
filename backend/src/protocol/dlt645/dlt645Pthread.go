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
func (defaultLogger2 *defaultLogger) SetOutput(writer io.Writer) {
	defaultLogger2.mu.Lock()
	defaultLogger2.out = writer
	defaultLogger2.mu.Unlock()
}

// Writer 返回当前输出目标。
func (defaultLogger2 *defaultLogger) Writer() io.Writer {
	defaultLogger2.mu.Lock()
	defer defaultLogger2.mu.Unlock()
	return defaultLogger2.out
}

// SetFlags 设置日志标志位（时间戳/短文件名等）。
func (defaultLogger2 *defaultLogger) SetFlags(count int) {
	defaultLogger2.mu.Lock()
	defaultLogger2.flags = count
	defaultLogger2.mu.Unlock()
}

// Flags 返回当前日志标志位。
func (defaultLogger2 *defaultLogger) Flags() int {
	defaultLogger2.mu.Lock()
	defer defaultLogger2.mu.Unlock()
	return defaultLogger2.flags
}

// SetPrefix 设置日志前缀。
func (defaultLogger2 *defaultLogger) SetPrefix(text string) {
	defaultLogger2.mu.Lock()
	defaultLogger2.prefix = text
	defaultLogger2.mu.Unlock()
}

// Prefix 返回当前日志前缀。
func (defaultLogger2 *defaultLogger) Prefix() string {
	defaultLogger2.mu.Lock()
	defer defaultLogger2.mu.Unlock()
	return defaultLogger2.prefix
}

// Output 输出一行带级别前缀的日志。
func (defaultLogger2 *defaultLogger) Output(level int, msg string) error {
	defaultLogger2.mu.Lock()
	out2, prefix := defaultLogger2.out, defaultLogger2.prefix
	defaultLogger2.mu.Unlock()
	if out2 == nil {
		return nil
	}
	if prefix != "" && !strings.HasSuffix(prefix, " ") {
		prefix += " "
	}
	_, err := io.WriteString(out2, prefix+logLevelName(level)+" "+msg+"\n")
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
func (defaultLogger2 *defaultLogger) Print(items ...interface{}) {
	_ = defaultLogger2.Output(lvlInfo, fmt.Sprint(items...))
}

// Printf 输出格式化日志。
func (defaultLogger2 *defaultLogger) Printf(format string, items ...interface{}) {
	_ = defaultLogger2.Output(lvlInfo, fmt.Sprintf(format, items...))
}

// Println 输出带空格的日志。
func (defaultLogger2 *defaultLogger) Println(items ...interface{}) {
	_ = defaultLogger2.Output(lvlInfo, fmt.Sprintln(items...))
}

// Debug 输出调试日志。
func (defaultLogger2 *defaultLogger) Debug(items ...interface{}) {
	_ = defaultLogger2.Output(lvlDebug, fmt.Sprint(items...))
}

// Error 输出错误日志。
func (defaultLogger2 *defaultLogger) Error(items ...interface{}) {
	_ = defaultLogger2.Output(lvlError, fmt.Sprint(items...))
}

// Fatal 输出致命日志并退出。
func (defaultLogger2 *defaultLogger) Fatal(items ...interface{}) {
	_ = defaultLogger2.Output(lvlFatal, fmt.Sprint(items...))
	os.Exit(1)
}

// Fatalf 输出致命格式化日志并退出。
func (defaultLogger2 *defaultLogger) Fatalf(format string, items ...interface{}) {
	_ = defaultLogger2.Output(lvlFatal, fmt.Sprintf(format, items...))
	os.Exit(1)
}

// Fatalln 输出带空格的致命日志并退出。
func (defaultLogger2 *defaultLogger) Fatalln(items ...interface{}) {
	_ = defaultLogger2.Output(lvlFatal, fmt.Sprintln(items...))
	os.Exit(1)
}

// Panic 输出 panic 日志并触发 panic。
func (defaultLogger2 *defaultLogger) Panic(items ...interface{}) {
	text := fmt.Sprint(items...)
	_ = defaultLogger2.Output(lvlPanic, text)
	panic(text)
}

// Panicf 输出 panic 格式化日志并触发 panic。
func (defaultLogger2 *defaultLogger) Panicf(format string, items ...interface{}) {
	text := fmt.Sprintf(format, items...)
	_ = defaultLogger2.Output(lvlPanic, text)
	panic(text)
}

// Panicln 输出带空格的 panic 日志并触发 panic。
func (defaultLogger2 *defaultLogger) Panicln(items ...interface{}) {
	value := fmt.Sprintln(items...)
	_ = defaultLogger2.Output(lvlPanic, value)
	panic(value)
}
