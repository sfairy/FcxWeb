// Package diag —— ISMServer 逆向还原（diag.go）。
package diag

import (
	"os"
	"path/filepath"
	"sync"
)

type diagFileWriter struct {
	// mu 保护 f 的并发写
	mu sync.Mutex
	// path 诊断日志文件路径
	path string
	// f 已打开的日志文件句柄
	f *os.File
}

func Enabled() {
	// 逆向还原
}

func Hex() {
	// 逆向还原
}

func IsKeepalive() {
	// 逆向还原
}

func NewDiagWriter() {
	// 逆向还原
}

func SIPBrief() {
	// 逆向还原
}

func addrBrief() {
	// 逆向还原
}

func itoa() {
	// 逆向还原
}

// diagLogDir 诊断日志目录（相对运行目录）。
const diagLogDir = "data/logs/gb28281"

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
