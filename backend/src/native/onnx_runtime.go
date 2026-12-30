//go:build !no_onnxruntime && cgo

// ONNX Runtime integration using the upstream yalue/onnxruntime_go binding.
// Build with `-tags onnxruntime` and place libonnxruntime.so next to the binary
// (原项目/vendorBin/libonnxruntime.so.1.30.0).
package native

import (
	"errors"
	"fmt"
	"sync"

	ort "github.com/yalue/onnxruntime_go"
)

// ErrOnnxRuntimeUnavailable is returned when ONNX Runtime cannot be loaded.
var ErrOnnxRuntimeUnavailable = errors.New("onnxruntime: runtime unavailable")

var ortInitOnce sync.Once
var ortInitErr error

type OnnxDetector struct {
	mu      sync.Mutex
	session *ort.DynamicAdvancedSession
	input   *ort.Tensor[float32]
	inName  []string
	outName []string
	closed  bool
}

func SetOnnxRuntimeLibrary(path string) { ort.SetSharedLibraryPath(path) }

func InitializeOnnxRuntime() error {
	ortInitOnce.Do(func() {
		ortInitErr = ort.InitializeEnvironment()
	})
	return ortInitErr
}

// NewOnnxDetector creates an ONNX Runtime session. The model input/output
// names and shapes are read from the ONNX file itself; the arguments are kept
// for backwards compatibility with the original signature.
func NewOnnxDetector(modelPath string, inputNames, outputNames []string, inputShapes [][]int64, outputShapes [][]int64) (*OnnxDetector, error) {
	if err := InitializeOnnxRuntime(); err != nil {
		return nil, fmt.Errorf("onnxruntime init: %w", err)
	}
	ins, outs, err := ort.GetInputOutputInfo(modelPath)
	if err != nil {
		return nil, fmt.Errorf("onnxruntime model info: %w", err)
	}
	if len(ins) == 0 || len(outs) == 0 {
		return nil, errors.New("onnxruntime model has no inputs or outputs")
	}
	shape := make(ort.Shape, 0, len(ins[0].Dimensions))
	for _, d := range ins[0].Dimensions {
		if d <= 0 {
			d = 1
		}
		shape = append(shape, d)
	}
	inName := []string{ins[0].Name}
	if len(inputNames) > 0 {
		inName = inputNames
	}
	outName := make([]string, 0, len(outs))
	for _, o := range outs {
		outName = append(outName, o.Name)
	}
	if len(outputNames) > 0 {
		outName = outputNames
	}
	input, err := ort.NewEmptyTensor[float32](shape)
	if err != nil {
		return nil, err
	}
	sess, err := ort.NewDynamicAdvancedSession(modelPath, inName, outName, nil)
	if err != nil {
		_ = input.Destroy()
		return nil, err
	}
	return &OnnxDetector{session: sess, input: input, inName: inName, outName: outName}, nil
}

// InputShape returns the tensor shape configured for the model input.
func (d *OnnxDetector) InputShape() []int64 {
	if d == nil || d.input == nil {
		return nil
	}
	return append([]int64(nil), d.input.GetShape()...)
}

// RunWithFloat32 copies normalized data into the model input tensor, runs the
// session and returns the flattened first output tensor.
func (d *OnnxDetector) RunWithFloat32(input []float32) ([]float32, error) {
	d.mu.Lock()
	defer d.mu.Unlock()
	if d == nil || d.session == nil || d.closed {
		return nil, errors.New("onnx: session closed")
	}
	dst := d.input.GetData()
	if len(input) != len(dst) {
		return nil, fmt.Errorf("onnx: input size mismatch: got %d want %d", len(input), len(dst))
	}
	copy(dst, input)
	outputs := make([]ort.Value, len(d.outName))
	if err := d.session.Run([]ort.Value{d.input}, outputs); err != nil {
		return nil, fmt.Errorf("onnx: run: %w", err)
	}
	defer func() {
		for _, v := range outputs {
			if v != nil {
				_ = v.Destroy()
			}
		}
	}()
	if len(outputs) == 0 || outputs[0] == nil {
		return nil, errors.New("onnx: empty output")
	}
	t, ok := outputs[0].(*ort.Tensor[float32])
	if !ok {
		return nil, fmt.Errorf("onnx: unexpected output tensor type %T", outputs[0])
	}
	return append([]float32(nil), t.GetData()...), nil
}

// Run preserves the legacy helper: runs the model with the current input data.
func (d *OnnxDetector) Run() error {
	if d == nil {
		return errors.New("onnx: nil detector")
	}
	_, err := d.RunWithFloat32(d.input.GetData())
	return err
}

func (d *OnnxDetector) Destroy() {
	if d == nil {
		return
	}
	d.mu.Lock()
	defer d.mu.Unlock()
	if d.closed {
		return
	}
	d.closed = true
	if d.session != nil {
		_ = d.session.Destroy()
		d.session = nil
	}
	if d.input != nil {
		_ = d.input.Destroy()
		d.input = nil
	}
}
