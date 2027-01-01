// Package dlt645 —— ISMServer 逆向还原（dlt645PthRead.go）。
//
// 依据 legacy/analysis/symbols.json：defaultLogger 提供 Print/Printf/Println、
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
func (currentDefaultLogger *defaultLogger) SetOutput(writer io.Writer) {
	currentDefaultLogger.mu.Lock()
	currentDefaultLogger.out = writer
	currentDefaultLogger.mu.Unlock()
}

// Writer 返回当前输出目标。
func (currentDefaultLogger *defaultLogger) Writer() io.Writer {
	currentDefaultLogger.mu.Lock()
	defer currentDefaultLogger.mu.Unlock()
	return currentDefaultLogger.out
}

// SetFlags 设置日志标志位（时间戳/短文件名等）。
func (currentDefaultLogger *defaultLogger) SetFlags(count int) {
	currentDefaultLogger.mu.Lock()
	currentDefaultLogger.flags = count
	currentDefaultLogger.mu.Unlock()
}

// Flags 返回当前日志标志位。
func (currentDefaultLogger *defaultLogger) Flags() int {
	currentDefaultLogger.mu.Lock()
	defer currentDefaultLogger.mu.Unlock()
	return currentDefaultLogger.flags
}

// SetPrefix 设置日志前缀。
func (currentDefaultLogger *defaultLogger) SetPrefix(text string) {
	currentDefaultLogger.mu.Lock()
	currentDefaultLogger.prefix = text
	currentDefaultLogger.mu.Unlock()
}

// Prefix 返回当前日志前缀。
func (currentDefaultLogger *defaultLogger) Prefix() string {
	currentDefaultLogger.mu.Lock()
	defer currentDefaultLogger.mu.Unlock()
	return currentDefaultLogger.prefix
}

// Output 输出一行带级别前缀的日志。
func (currentDefaultLogger *defaultLogger) Output(level int, messageText string) error {
	currentDefaultLogger.mu.Lock()
	out, prefix := currentDefaultLogger.out, currentDefaultLogger.prefix
	currentDefaultLogger.mu.Unlock()
	if out == nil {
		return nil
	}
	if prefix != "" && !strings.HasSuffix(prefix, " ") {
		prefix += " "
	}
	_, err := io.WriteString(out, prefix+logLevelName(level)+" "+messageText+"\n")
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
func (currentDefaultLogger *defaultLogger) Print(itemList ...interface{}) {
	_ = currentDefaultLogger.Output(lvlInfo, fmt.Sprint(itemList...))
}

// Printf 输出格式化日志。
func (currentDefaultLogger *defaultLogger) Printf(format string, itemList ...interface{}) {
	_ = currentDefaultLogger.Output(lvlInfo, fmt.Sprintf(format, itemList...))
}

// Println 输出带空格的日志。
func (currentDefaultLogger *defaultLogger) Println(itemList ...interface{}) {
	_ = currentDefaultLogger.Output(lvlInfo, fmt.Sprintln(itemList...))
}

// Debug 输出调试日志。
func (currentDefaultLogger *defaultLogger) Debug(itemList ...interface{}) {
	_ = currentDefaultLogger.Output(lvlDebug, fmt.Sprint(itemList...))
}

// Error 输出错误日志。
func (currentDefaultLogger *defaultLogger) Error(itemList ...interface{}) {
	_ = currentDefaultLogger.Output(lvlError, fmt.Sprint(itemList...))
}

// Fatal 输出致命日志并退出。
func (currentDefaultLogger *defaultLogger) Fatal(itemList ...interface{}) {
	_ = currentDefaultLogger.Output(lvlFatal, fmt.Sprint(itemList...))
	os.Exit(1)
}

// Fatalf 输出致命格式化日志并退出。
func (currentDefaultLogger *defaultLogger) Fatalf(format string, itemList ...interface{}) {
	_ = currentDefaultLogger.Output(lvlFatal, fmt.Sprintf(format, itemList...))
	os.Exit(1)
}

// Fatalln 输出带空格的致命日志并退出。
func (currentDefaultLogger *defaultLogger) Fatalln(itemList ...interface{}) {
	_ = currentDefaultLogger.Output(lvlFatal, fmt.Sprintln(itemList...))
	os.Exit(1)
}

// Panic 输出 panic 日志并触发 panic。
func (currentDefaultLogger *defaultLogger) Panic(itemList ...interface{}) {
	text := fmt.Sprint(itemList...)
	_ = currentDefaultLogger.Output(lvlPanic, text)
	panic(text)
}

// Panicf 输出 panic 格式化日志并触发 panic。
func (currentDefaultLogger *defaultLogger) Panicf(format string, itemList ...interface{}) {
	text := fmt.Sprintf(format, itemList...)
	_ = currentDefaultLogger.Output(lvlPanic, text)
	panic(text)
}

// Panicln 输出带空格的 panic 日志并触发 panic。
func (currentDefaultLogger *defaultLogger) Panicln(itemList ...interface{}) {
	textContent := fmt.Sprintln(itemList...)
	_ = currentDefaultLogger.Output(lvlPanic, textContent)
	panic(textContent)
}
