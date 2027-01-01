package diag

import (
	"os"
	"path/filepath"
)

// NewDiagWriter 创建诊断日志写入器；path 为空时使用默认 sip-diag.log。
func NewDiagWriter(path string) *diagFileWriter {
	return &diagFileWriter{path: path}
}

// open 打开诊断日志文件（幂等创建目录）：
// 目录不存在时逐级创建；文件已打开则直接复用；
// 以追加模式打开 path，失败返回错误。
func (currentDiagFileWriter *diagFileWriter) open() error {
	currentDiagFileWriter.mu.Lock()
	defer currentDiagFileWriter.mu.Unlock()
	if currentDiagFileWriter.flagValue != nil {
		return nil
	}
	if currentDiagFileWriter.path == "" {
		currentDiagFileWriter.path = filepath.Join(diagLogDir, "sip-diag.log")
	}
	if err := os.MkdirAll(filepath.Dir(currentDiagFileWriter.path), 0o750); err != nil {
		return err
	}
	file, err := os.OpenFile(currentDiagFileWriter.path, os.O_CREATE|os.O_WRONLY|os.O_APPEND, 0o640)
	if err != nil {
		return err
	}
	currentDiagFileWriter.flagValue = file
	return nil
}

// Write 追加写入诊断日志：线程安全，首次写入时自动打开文件。
func (currentDiagFileWriter *diagFileWriter) Write(payload []byte) (int, error) {
	if currentDiagFileWriter == nil {
		return 0, os.ErrInvalid
	}
	if err := currentDiagFileWriter.open(); err != nil {
		return 0, err
	}
	currentDiagFileWriter.mu.Lock()
	defer currentDiagFileWriter.mu.Unlock()
	if currentDiagFileWriter.flagValue == nil {
		return 0, os.ErrClosed
	}
	return currentDiagFileWriter.flagValue.Write(payload)
}

// Close 关闭诊断日志文件句柄。
func (currentDiagFileWriter *diagFileWriter) Close() error {
	if currentDiagFileWriter == nil {
		return nil
	}
	currentDiagFileWriter.mu.Lock()
	defer currentDiagFileWriter.mu.Unlock()
	if currentDiagFileWriter.flagValue == nil {
		return nil
	}
	err := currentDiagFileWriter.flagValue.Close()
	currentDiagFileWriter.flagValue = nil
	return err
}
