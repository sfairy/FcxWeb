package native

import (
	"os"
	"path/filepath"
	"runtime"
)

// ResolveVendorBin 按优先级探测 vendorBin 资产：环境变量 FCXWEB_VENDOR_BIN、
// 运行目录 vendorBin、仓库只读原项目 vendorBin（无软链耦合）。
func ResolveVendorBin(baseDir, itemName string) string {
	if baseDir == "" {
		baseDir = "."
	}
	var candidates []string
	if env := os.Getenv("FCXWEB_VENDOR_BIN"); env != "" {
		candidates = append(candidates, filepath.Join(env, itemName))
	}
	candidates = append(candidates,
		filepath.Join(baseDir, "vendorBin", itemName),
		filepath.Join(baseDir, "..", "原项目", "vendorBin", itemName),
		filepath.Join(baseDir, "..", "..", "原项目", "vendorBin", itemName),
	)
	for _, binValue := range candidates {
		if st, err := os.Stat(binValue); err == nil && !st.IsDir() {
			return binValue
		}
	}
	return candidates[len(candidates)-1]
}

// ResolveYoloModelPath 按环境变量 FCXWEB_YOLO_MODELS、运行目录 yolomodels 与
// 原项目 yolomodels 顺序解析模型文件。
func ResolveYoloModelPath(baseDir, itemName string) string {
	if baseDir == "" {
		baseDir = "."
	}
	var candidates []string
	if env := os.Getenv("FCXWEB_YOLO_MODELS"); env != "" {
		candidates = append(candidates, filepath.Join(env, itemName))
	}
	candidates = append(candidates,
		filepath.Join(baseDir, "yolomodels", itemName),
		filepath.Join(baseDir, "..", "原项目", "yolomodels", itemName),
		filepath.Join(baseDir, "..", "..", "原项目", "yolomodels", itemName),
	)
	for _, pathValue := range candidates {
		if st, err := os.Stat(pathValue); err == nil && !st.IsDir() {
			return pathValue
		}
	}
	return candidates[len(candidates)-1]
}

// CurrentOnnxLibraryName 返回当前平台/架构对应的 onnxruntime 库文件名。
func CurrentOnnxLibraryName() string {
	switch runtime.GOOS {
	case "windows":
		return "onnxruntime.dll"
	case "darwin":
		return "libonnxruntime.dylib"
	default:
		if runtime.GOARCH == "arm64" {
			return "libonnxruntime_aarch64.so.1.30.0"
		}
		return "libonnxruntime.so.1.30.0"
	}
}

// ResolveOnnxLibrary 探测 onnxruntime 动态库路径（环境变量 ONNXRUNTIME_LIBRARY_PATH 优先）。
func ResolveOnnxLibrary(baseDir string) string {
	if env := os.Getenv("ONNXRUNTIME_LIBRARY_PATH"); env != "" {
		if st, err := os.Stat(env); err == nil && !st.IsDir() {
			return env
		}
	}
	return ResolveVendorBin(baseDir, CurrentOnnxLibraryName())
}
