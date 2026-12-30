//go:build no_onnxruntime || !cgo

package native

import "errors"

// ErrOnnxRuntimeUnavailable is returned when the binary was built without the
// onnxruntime build tag. Build with `-tags onnxruntime` and provide
// libonnxruntime.so to enable ONNX inference.
var ErrOnnxRuntimeUnavailable = errors.New("onnxruntime: build with -tags onnxruntime to enable inference")

type OnnxDetector struct{}

func SetOnnxRuntimeLibrary(path string) {}

func InitializeOnnxRuntime() error { return ErrOnnxRuntimeUnavailable }

func NewOnnxDetector(modelPath string, inputNames, outputNames []string, inputShapes [][]int64, outputShapes [][]int64) (*OnnxDetector, error) {
	return nil, ErrOnnxRuntimeUnavailable
}

func (onnxDetector *OnnxDetector) InputShape() []int64 { return nil }

func (onnxDetector *OnnxDetector) RunWithFloat32(input []float32) ([]float32, error) {
	return nil, ErrOnnxRuntimeUnavailable
}

func (onnxDetector *OnnxDetector) Run() error { return ErrOnnxRuntimeUnavailable }

func (onnxDetector *OnnxDetector) Destroy() {}
