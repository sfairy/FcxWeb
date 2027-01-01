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
func (currentDefaultLogger *defaultLogger) Flags() int {
	return currentDefaultLogger.logger.Flags()
}

// SetFlags 设置日志标志位。
func (currentDefaultLogger *defaultLogger) SetFlags(statusFlag int) {
	currentDefaultLogger.logger.SetFlags(statusFlag)
}

// Prefix 返回日志前缀。
func (currentDefaultLogger *defaultLogger) Prefix() string {
	return currentDefaultLogger.logger.Prefix()
}

// SetPrefix 设置日志前缀。
func (currentDefaultLogger *defaultLogger) SetPrefix(prefix string) {
	currentDefaultLogger.logger.SetPrefix(prefix)
}

// SetOutput 设置日志输出目标。
func (currentDefaultLogger *defaultLogger) SetOutput(out io.Writer) {
	currentDefaultLogger.logger.SetOutput(out)
}

// Writer 返回日志写入器。
func (currentDefaultLogger *defaultLogger) Writer() io.Writer {
	return currentDefaultLogger.logger.Writer()
}

// Output 按调用方给定的调用深度输出日志。
func (currentDefaultLogger *defaultLogger) Output(calldepth int, text string) error {
	return currentDefaultLogger.logger.Output(calldepth+1, text)
}

// Print 输出日志。
func (currentDefaultLogger *defaultLogger) Print(itemList ...interface{}) {
	currentDefaultLogger.logger.Print(itemList...)
}

// Printf 输出格式化日志。
func (currentDefaultLogger *defaultLogger) Printf(format string, itemList ...interface{}) {
	currentDefaultLogger.logger.Printf(format, itemList...)
}

// Println 输出带换行的日志。
func (currentDefaultLogger *defaultLogger) Println(itemList ...interface{}) {
	currentDefaultLogger.logger.Println(itemList...)
}

// Debug 输出调试日志。
func (currentDefaultLogger *defaultLogger) Debug(itemList ...interface{}) {
	currentDefaultLogger.logger.Println(append([]interface{}{"[DEBUG]"}, itemList...)...)
}

// Error 输出错误日志。
func (currentDefaultLogger *defaultLogger) Error(itemList ...interface{}) {
	currentDefaultLogger.logger.Println(append([]interface{}{"[ERROR]"}, itemList...)...)
}

// Fatal 输出日志后退出进程。
func (currentDefaultLogger *defaultLogger) Fatal(itemList ...interface{}) {
	currentDefaultLogger.logger.Fatal(itemList...)
}

// Fatalf 输出格式化日志后退出进程。
func (currentDefaultLogger *defaultLogger) Fatalf(format string, itemList ...interface{}) {
	currentDefaultLogger.logger.Fatalf(format, itemList...)
}

// Fatalln 输出带换行的日志后退出进程。
func (currentDefaultLogger *defaultLogger) Fatalln(itemList ...interface{}) {
	currentDefaultLogger.logger.Fatalln(itemList...)
}

// Panic 输出日志后 panic。
func (currentDefaultLogger *defaultLogger) Panic(itemList ...interface{}) {
	currentDefaultLogger.logger.Panic(itemList...)
}

// Panicf 输出格式化日志后 panic。
func (currentDefaultLogger *defaultLogger) Panicf(format string, itemList ...interface{}) {
	currentDefaultLogger.logger.Panicf(format, itemList...)
}

// Panicln 输出带换行的日志后 panic。
func (currentDefaultLogger *defaultLogger) Panicln(itemList ...interface{}) {
	currentDefaultLogger.logger.Panicln(itemList...)
}
