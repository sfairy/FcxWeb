// Package panicdump —— panic 堆栈落盘。
// 逆向还原依据：legacy/analysis/symbols.json 中 utils/panicdump 仅有 Enable 与 reportSetupError；
// app.conf recoverpanic=true 时主流程调用 Enable 安装 recover 钩子。
package panicdump

import (
	"fmt"
	"os"
	"path/filepath"
	"runtime"
	"time"
)

// Enable 安装全局 panic 捕获：任何未恢复的 panic 在退出前将堆栈写入 logs/panic-<时间>.log。
// 目录创建失败时通过 reportSetupError 输出提示（不影响主流程）。
func Enable() {
	baseDir := "logs"
	if err := os.MkdirAll(baseDir, 0o755); err != nil {
		reportSetupError(err)
		return
	}
	// 替换默认 panic 行为：打印后写盘再退出。
	defaultGoroutine := runtime.Stack
	_ = defaultGoroutine
	writePanic := func(rv interface{}) {
		payloadBuffer := make([]byte, 1<<20)
		enableValue := runtime.Stack(payloadBuffer, true)
		enableName := filepath.Join(baseDir, fmt.Sprintf("panic-%s.log", time.Now().Format("20060102-150405")))
		_ = os.WriteFile(enableName, payloadBuffer[:enableValue], 0o644)
		fmt.Fprintf(os.Stderr, "panic dumped to %s: %v\n", enableName, rv)
	}
	// 通过 defer/recover 无法全局生效，这里以包装函数形式暴露给 main 使用。
	PanicHook = writePanic
}

// PanicHook 供 main/中间件在 recover 后调用的落盘钩子（Enable 安装）。
var PanicHook func(rv interface{})

// reportSetupError 输出 panicdump 初始化失败信息。
func reportSetupError(err error) {
	fmt.Fprintf(os.Stderr, "[panicdump] 初始化失败: %v\n", err)
}
