// Package videoanalysis —— ISMServer 逆向还原（OnnxRuntime.go）。
package videoanalysis

import (
	"sync"
	"time"

	"fcxweb/backend/internal/native"
)

// OnnxPredictor ONNX Runtime 推理后端
type OnnxPredictor struct {
	mu         sync.Mutex
	ModelPath  string
	ClassNames []string
	ClassCount int
	InputSize  int
	RuntimeLib string
	detector   *native.OnnxDetector
	closed     bool
}

// RknnPredictor Rockchip NPU 推理后端
type RknnPredictor struct {
	mu         sync.Mutex
	ModelPath  string
	ClassNames []string
	ClassCount int
	InputSize  int
	Chip       string
	closed     bool
}

// TensorSpec 输入张量规格
type TensorSpec struct {
	Size     int
	Channels int
	Format   string
	Dtype    string
}

// Predict 对帧执行 ONNX 推理（通过 onnxruntime 动态库；未启用时返回明确错误）。
func (onnxPredictor *OnnxPredictor) Predict(input *FrameInput) (*Prediction, error) {
	if input == nil {
		return nil, ErrNoFrame
	}
	onnxPredictor.mu.Lock()
	if onnxPredictor.closed {
		onnxPredictor.mu.Unlock()
		return nil, ErrClosed
	}
	onnxPredictor.mu.Unlock()
	return onnxPredictor.predictPrepared(input)
}

func (onnxPredictor *OnnxPredictor) ensureDetector() (*native.OnnxDetector, error) {
	onnxPredictor.mu.Lock()
	defer onnxPredictor.mu.Unlock()
	if onnxPredictor.closed {
		return nil, ErrClosed
	}
	if onnxPredictor.detector != nil {
		return onnxPredictor.detector, nil
	}
	if onnxPredictor.ModelPath == "" || !fileExists(onnxPredictor.ModelPath) {
		return nil, ErrModelMissing
	}
	if onnxPredictor.RuntimeLib == "" {
		onnxPredictor.RuntimeLib = resolveRuntimeLibraryPath()
	}
	if onnxPredictor.RuntimeLib == "" {
		return nil, native.ErrOnnxRuntimeUnavailable
	}
	native.SetOnnxRuntimeLibrary(onnxPredictor.RuntimeLib)
	det, err := native.NewOnnxDetector(onnxPredictor.ModelPath, nil, nil, nil, nil)
	if err != nil {
		return nil, err
	}
	onnxPredictor.detector = det
	if shape := det.InputShape(); len(shape) >= 4 && shape[2] > 0 {
		onnxPredictor.InputSize = int(shape[2])
	}
	return det, nil
}

// predictPrepared 执行已预处理的张量推理并解码 YOLO 输出
func (onnxPredictor *OnnxPredictor) predictPrepared(input *FrameInput) (*Prediction, error) {
	start := time.Now()
	det, err := onnxPredictor.ensureDetector()
	if err != nil {
		return nil, err
	}
	spec := onnxPredictor.inputSpec()
	tensor := prepareInputNCHW(input, spec)
	if tensor == nil {
		return nil, ErrNoFrame
	}
	outTensor, err := det.RunWithFloat32(tensor)
	if err != nil {
		return nil, err
	}
	out := decodeYOLOOutput(outTensor, spec, onnxPredictor.ClassCount)
	return &Prediction{
		Detections: out,
		Elapsed:    time.Since(start),
		ModelPath:  onnxPredictor.ModelPath,
		FrameW:     input.Width,
		FrameH:     input.Height,
	}, nil
}

// inputSpec 返回模型输入张量规格
func (onnxPredictor *OnnxPredictor) inputSpec() TensorSpec {
	onnxPredictor.mu.Lock()
	size := onnxPredictor.InputSize
	onnxPredictor.mu.Unlock()
	if size <= 0 {
		size = DefaultInputSize
	}
	return TensorSpec{Size: size, Channels: 3, Format: "NCHW", Dtype: "float32"}
}

// Close 释放 ONNX 会话。
func (onnxPredictor *OnnxPredictor) Close() error {
	onnxPredictor.mu.Lock()
	defer onnxPredictor.mu.Unlock()
	if onnxPredictor.closed {
		return nil
	}
	onnxPredictor.closed = true
	if onnxPredictor.detector != nil {
		onnxPredictor.detector.Destroy()
		onnxPredictor.detector = nil
	}
	return nil
}

// Names 返回模型类别名列表。
func (onnxPredictor *OnnxPredictor) Names() []string { return classNamesOf(onnxPredictor.ClassNames) }

// Predict 对帧执行 RKNN NPU 推理。离线环境未加载 RKNN 运行时库时返回
// ErrInferenceUnavailable，避免输出合成检测结果。
func (rknnPredictor *RknnPredictor) Predict(input *FrameInput) (*Prediction, error) {
	if input == nil {
		return nil, ErrNoFrame
	}
	rknnPredictor.mu.Lock()
	if rknnPredictor.closed {
		rknnPredictor.mu.Unlock()
		return nil, ErrClosed
	}
	rknnPredictor.mu.Unlock()
	if err := initializeRuntime(); err != nil {
		return nil, ErrInferenceUnavailable
	}
	return nil, ErrInferenceUnavailable
}

// Close 释放 RKNN 上下文。
func (rknnPredictor *RknnPredictor) Close() error {
	rknnPredictor.mu.Lock()
	defer rknnPredictor.mu.Unlock()
	if rknnPredictor.closed {
		return nil
	}
	rknnPredictor.closed = true
	return nil
}

// Names 返回模型类别名列表。
func (rknnPredictor *RknnPredictor) Names() []string { return classNamesOf(rknnPredictor.ClassNames) }

// classNamesOf 返回类别名副本，空时回退默认列表。
func classNamesOf(names []string) []string {
	if len(names) == 0 {
		return orderedClassNames(nil)
	}
	out := make([]string, len(names))
	copy(out, names)
	return out
}
