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
func (l *defaultLogger) Flags() int {
	return l.logger.Flags()
}

// SetFlags 设置日志标志位。
func (l *defaultLogger) SetFlags(flag int) {
	l.logger.SetFlags(flag)
}

// Prefix 返回日志前缀。
func (l *defaultLogger) Prefix() string {
	return l.logger.Prefix()
}

// SetPrefix 设置日志前缀。
func (l *defaultLogger) SetPrefix(prefix string) {
	l.logger.SetPrefix(prefix)
}

// SetOutput 设置日志输出目标。
func (l *defaultLogger) SetOutput(out io.Writer) {
	l.logger.SetOutput(out)
}

// Writer 返回日志写入器。
func (l *defaultLogger) Writer() io.Writer {
	return l.logger.Writer()
}

// Output 按调用方给定的调用深度输出日志。
func (l *defaultLogger) Output(calldepth int, s string) error {
	return l.logger.Output(calldepth+1, s)
}

// Print 输出日志。
func (l *defaultLogger) Print(v ...interface{}) {
	l.logger.Print(v...)
}

// Printf 输出格式化日志。
func (l *defaultLogger) Printf(format string, v ...interface{}) {
	l.logger.Printf(format, v...)
}

// Println 输出带换行的日志。
func (l *defaultLogger) Println(v ...interface{}) {
	l.logger.Println(v...)
}

// Debug 输出调试日志。
func (l *defaultLogger) Debug(v ...interface{}) {
	l.logger.Println(append([]interface{}{"[DEBUG]"}, v...)...)
}

// Error 输出错误日志。
func (l *defaultLogger) Error(v ...interface{}) {
	l.logger.Println(append([]interface{}{"[ERROR]"}, v...)...)
}

// Fatal 输出日志后退出进程。
func (l *defaultLogger) Fatal(v ...interface{}) {
	l.logger.Fatal(v...)
}

// Fatalf 输出格式化日志后退出进程。
func (l *defaultLogger) Fatalf(format string, v ...interface{}) {
	l.logger.Fatalf(format, v...)
}

// Fatalln 输出带换行的日志后退出进程。
func (l *defaultLogger) Fatalln(v ...interface{}) {
	l.logger.Fatalln(v...)
}

// Panic 输出日志后 panic。
func (l *defaultLogger) Panic(v ...interface{}) {
	l.logger.Panic(v...)
}

// Panicf 输出格式化日志后 panic。
func (l *defaultLogger) Panicf(format string, v ...interface{}) {
	l.logger.Panicf(format, v...)
}

// Panicln 输出带换行的日志后 panic。
func (l *defaultLogger) Panicln(v ...interface{}) {
	l.logger.Panicln(v...)
}
