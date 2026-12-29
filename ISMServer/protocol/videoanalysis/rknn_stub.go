// Package videoanalysis —— ISMServer 逆向还原（rknn_stub.go）。
package videoanalysis

// defaultRKNNChip 返回无 NPU 环境下的默认芯片型号。
func defaultRKNNChip() string { return "rk3588" }

// initializeRuntime 初始化推理运行时（加载 onnxruntime / rknn 动态库）。
func initializeRuntime() error {
	path := resolveRuntimeLibraryPath()
	if path == "" {
		return ErrModelMissing
	}
	return nil
}

// inferRKNNClassCount 从 RKNN 模型内嵌元数据推断类别数。
func inferRKNNClassCount(path string) int {
	names := modelClassNames(path)
	if len(names) == 0 {
		return 2
	}
	return len(names)
}
