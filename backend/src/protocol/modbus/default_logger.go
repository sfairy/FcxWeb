// Package modbus —— ISMServer 逆向还原（defaultLogger 实现）。
// 标准库 log.Logger 的包装，满足 log.Logger 的输出接口。
package modbus

import (
	"io"
	"log"
	"os"
)

// defaultLogger 包装标准库 *log.Logger，供包内各协议模块复用。
type defaultLogger struct {
	logger *log.Logger
}

// newDefaultLogger 以默认输出（stderr）新建日志器。
func newDefaultLogger() *defaultLogger {
	return &defaultLogger{logger: log.New(os.Stderr, "", log.LstdFlags)}
}

// Flags 返回日志标志位。
func (defaultLogger2 *defaultLogger) Flags() int {
	return defaultLogger2.logger.Flags()
}

// SetFlags 设置日志标志位。
func (defaultLogger2 *defaultLogger) SetFlags(flag int) {
	defaultLogger2.logger.SetFlags(flag)
}

// Prefix 返回日志前缀。
func (defaultLogger2 *defaultLogger) Prefix() string {
	return defaultLogger2.logger.Prefix()
}

// SetPrefix 设置日志前缀。
func (defaultLogger2 *defaultLogger) SetPrefix(prefix string) {
	defaultLogger2.logger.SetPrefix(prefix)
}

// SetOutput 设置日志输出目标。
func (defaultLogger2 *defaultLogger) SetOutput(out io.Writer) {
	defaultLogger2.logger.SetOutput(out)
}

// Writer 返回日志写入器。
func (defaultLogger2 *defaultLogger) Writer() io.Writer {
	return defaultLogger2.logger.Writer()
}

// Output 按调用方给定的调用深度输出日志。
func (defaultLogger2 *defaultLogger) Output(calldepth int, text string) error {
	return defaultLogger2.logger.Output(calldepth+1, text)
}

// Print 输出日志。
func (defaultLogger2 *defaultLogger) Print(items ...interface{}) {
	defaultLogger2.logger.Print(items...)
}

// Printf 输出格式化日志。
func (defaultLogger2 *defaultLogger) Printf(format string, items ...interface{}) {
	defaultLogger2.logger.Printf(format, items...)
}

// Println 输出带换行的日志。
func (defaultLogger2 *defaultLogger) Println(items ...interface{}) {
	defaultLogger2.logger.Println(items...)
}

// Debug 输出调试日志。
func (defaultLogger2 *defaultLogger) Debug(items ...interface{}) {
	defaultLogger2.logger.Println(append([]interface{}{"[DEBUG]"}, items...)...)
}

// Error 输出错误日志。
func (defaultLogger2 *defaultLogger) Error(items ...interface{}) {
	defaultLogger2.logger.Println(append([]interface{}{"[ERROR]"}, items...)...)
}

// Fatal 输出日志后退出进程。
func (defaultLogger2 *defaultLogger) Fatal(items ...interface{}) {
	defaultLogger2.logger.Fatal(items...)
}

// Fatalf 输出格式化日志后退出进程。
func (defaultLogger2 *defaultLogger) Fatalf(format string, items ...interface{}) {
	defaultLogger2.logger.Fatalf(format, items...)
}

// Fatalln 输出带换行的日志后退出进程。
func (defaultLogger2 *defaultLogger) Fatalln(items ...interface{}) {
	defaultLogger2.logger.Fatalln(items...)
}

// Panic 输出日志后 panic。
func (defaultLogger2 *defaultLogger) Panic(items ...interface{}) {
	defaultLogger2.logger.Panic(items...)
}

// Panicf 输出格式化日志后 panic。
func (defaultLogger2 *defaultLogger) Panicf(format string, items ...interface{}) {
	defaultLogger2.logger.Panicf(format, items...)
}

// Panicln 输出带换行的日志后 panic。
func (defaultLogger2 *defaultLogger) Panicln(items ...interface{}) {
	defaultLogger2.logger.Panicln(items...)
}
