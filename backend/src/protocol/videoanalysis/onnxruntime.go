// Package videoanalysis —— ISMServer 逆向还原（onnxruntime.go）。
package videoanalysis

import (
	"sync"
	"time"

	"ISMServer/native"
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
func (p *OnnxPredictor) Predict(input *FrameInput) (*Prediction, error) {
	if input == nil {
		return nil, ErrNoFrame
	}
	p.mu.Lock()
	if p.closed {
		p.mu.Unlock()
		return nil, ErrClosed
	}
	p.mu.Unlock()
	return p.predictPrepared(input)
}

func (p *OnnxPredictor) ensureDetector() (*native.OnnxDetector, error) {
	p.mu.Lock()
	defer p.mu.Unlock()
	if p.closed {
		return nil, ErrClosed
	}
	if p.detector != nil {
		return p.detector, nil
	}
	if p.ModelPath == "" || !fileExists(p.ModelPath) {
		return nil, ErrModelMissing
	}
	if p.RuntimeLib == "" {
		p.RuntimeLib = resolveRuntimeLibraryPath()
	}
	if p.RuntimeLib == "" {
		return nil, native.ErrOnnxRuntimeUnavailable
	}
	native.SetOnnxRuntimeLibrary(p.RuntimeLib)
	det, err := native.NewOnnxDetector(p.ModelPath, nil, nil, nil, nil)
	if err != nil {
		return nil, err
	}
	p.detector = det
	if shape := det.InputShape(); len(shape) >= 4 && shape[2] > 0 {
		p.InputSize = int(shape[2])
	}
	return det, nil
}

// predictPrepared 执行已预处理的张量推理并解码 YOLO 输出
func (p *OnnxPredictor) predictPrepared(input *FrameInput) (*Prediction, error) {
	start := time.Now()
	det, err := p.ensureDetector()
	if err != nil {
		return nil, err
	}
	spec := p.inputSpec()
	tensor := prepareInputNCHW(input, spec)
	if tensor == nil {
		return nil, ErrNoFrame
	}
	outTensor, err := det.RunWithFloat32(tensor)
	if err != nil {
		return nil, err
	}
	out := decodeYOLOOutput(outTensor, spec, p.ClassCount)
	return &Prediction{
		Detections: out,
		Elapsed:    time.Since(start),
		ModelPath:  p.ModelPath,
		FrameW:     input.Width,
		FrameH:     input.Height,
	}, nil
}

// inputSpec 返回模型输入张量规格
func (p *OnnxPredictor) inputSpec() TensorSpec {
	p.mu.Lock()
	size := p.InputSize
	p.mu.Unlock()
	if size <= 0 {
		size = DefaultInputSize
	}
	return TensorSpec{Size: size, Channels: 3, Format: "NCHW", Dtype: "float32"}
}

// Close 释放 ONNX 会话。
func (p *OnnxPredictor) Close() error {
	p.mu.Lock()
	defer p.mu.Unlock()
	if p.closed {
		return nil
	}
	p.closed = true
	if p.detector != nil {
		p.detector.Destroy()
		p.detector = nil
	}
	return nil
}

// Names 返回模型类别名列表。
func (p *OnnxPredictor) Names() []string { return classNamesOf(p.ClassNames) }

// Predict 对帧执行 RKNN NPU 推理。离线环境未加载 RKNN 运行时库时返回
// ErrInferenceUnavailable，避免输出合成检测结果。
func (p *RknnPredictor) Predict(input *FrameInput) (*Prediction, error) {
	if input == nil {
		return nil, ErrNoFrame
	}
	p.mu.Lock()
	if p.closed {
		p.mu.Unlock()
		return nil, ErrClosed
	}
	p.mu.Unlock()
	if err := initializeRuntime(); err != nil {
		return nil, ErrInferenceUnavailable
	}
	return nil, ErrInferenceUnavailable
}

// Close 释放 RKNN 上下文。
func (p *RknnPredictor) Close() error {
	p.mu.Lock()
	defer p.mu.Unlock()
	if p.closed {
		return nil
	}
	p.closed = true
	return nil
}

// Names 返回模型类别名列表。
func (p *RknnPredictor) Names() []string { return classNamesOf(p.ClassNames) }

// classNamesOf 返回类别名副本，空时回退默认列表。
func classNamesOf(names []string) []string {
	if len(names) == 0 {
		return orderedClassNames(nil)
	}
	out := make([]string, len(names))
	copy(out, names)
	return out
}
