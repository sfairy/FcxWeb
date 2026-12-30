package native

import (
	"encoding/binary"
	"errors"
	"math"
	"os"
)

// OnnxModel describes a YOLO/face ONNX model consumed by videoanalysis.
type OnnxModel struct {
	Path string
}

// LoadOnnxModel verifies the model file exists and returns a handle usable by
// the video analysis worker.  Detection algorithms are implemented in
// protocol/videoanalysis; this package checks the bundled model assets.
func LoadOnnxModel(path string) (*OnnxModel, error) {
	if path == "" {
		path = ResolveYoloModel(".")
	}
	st, err := os.Stat(path)
	if err != nil {
		return nil, err
	}
	if st.IsDir() || st.Size() < 8 {
		return nil, errors.New("onnx: invalid model file: " + path)
	}
	return &OnnxModel{Path: path}, nil
}

// ResolveYoloModel looks up yolomodels/yolov8n-face.onnx under baseDir.
func ResolveYoloModel(baseDir string) string {
	return ResolveYoloModelPath(baseDir, "yolov8n-face.onnx")
}

// LetterboxI420 converts an I420 frame into a normalized NCHW float tensor.
func LetterboxI420(i420 []byte, w, h, dstW, dstH int) []float32 {
	if len(i420) < w*h || w <= 0 || h <= 0 || dstW <= 0 || dstH <= 0 {
		return nil
	}
	out := make([]float32, 3*dstW*dstH)
	for y := 0; y < dstH; y++ {
		sy := y * h / dstH
		for x := 0; x < dstW; x++ {
			sx := x * w / dstW
			luma := i420[sy*w+sx]
			uvIdx := w*h + (sy/2)*(w/2) + sx/2
			u, v := byte(128), byte(128)
			if uvIdx < len(i420) {
				u = i420[uvIdx]
			}
			if uvIdx+(w/2)*(h/2) < len(i420) {
				v = i420[uvIdx+(w/2)*(h/2)]
			}
			rf := clamp01((float32(luma) + 1.402*(float32(v)-128)) / 255.0)
			gf := clamp01((float32(luma) - 0.344136*(float32(u)-128) - 0.714136*(float32(v)-128)) / 255.0)
			bf := clamp01((float32(luma) + 1.772*(float32(u)-128)) / 255.0)
			idx := y*dstW + x
			out[idx] = rf
			out[dstW*dstH+idx] = gf
			out[2*dstW*dstH+idx] = bf
		}
	}
	return out
}

func clamp01(v float32) float32 {
	return float32(math.Max(0, math.Min(1, float64(v))))
}

// QuantizeInt8Tensor is a helper used when exporting normalized tensors.
func QuantizeInt8Tensor(t []float32) []byte {
	b := make([]byte, len(t))
	for i, v := range t {
		b[i] = byte(int8(math.Round(float64(v * 127))))
	}
	return b
}

// DecodeFloat32Tensor reads little-endian float32 values from ORT output bytes.
func DecodeFloat32Tensor(b []byte) []float32 {
	n := len(b) / 4
	out := make([]float32, n)
	for i := 0; i < n; i++ {
		out[i] = math.Float32frombits(binary.LittleEndian.Uint32(b[i*4:]))
	}
	return out
}
