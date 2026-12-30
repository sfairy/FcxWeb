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
func (w *diagFileWriter) open() error {
	w.mu.Lock()
	defer w.mu.Unlock()
	if w.f != nil {
		return nil
	}
	if w.path == "" {
		w.path = filepath.Join(diagLogDir, "sip-diag.log")
	}
	if err := os.MkdirAll(filepath.Dir(w.path), 0o750); err != nil {
		return err
	}
	f, err := os.OpenFile(w.path, os.O_CREATE|os.O_WRONLY|os.O_APPEND, 0o640)
	if err != nil {
		return err
	}
	w.f = f
	return nil
}

// Write 追加写入诊断日志：线程安全，首次写入时自动打开文件。
func (w *diagFileWriter) Write(p []byte) (int, error) {
	if w == nil {
		return 0, os.ErrInvalid
	}
	if err := w.open(); err != nil {
		return 0, err
	}
	w.mu.Lock()
	defer w.mu.Unlock()
	if w.f == nil {
		return 0, os.ErrClosed
	}
	return w.f.Write(p)
}

// Close 关闭诊断日志文件句柄。
func (w *diagFileWriter) Close() error {
	if w == nil {
		return nil
	}
	w.mu.Lock()
	defer w.mu.Unlock()
	if w.f == nil {
		return nil
	}
	err := w.f.Close()
	w.f = nil
	return err
}
