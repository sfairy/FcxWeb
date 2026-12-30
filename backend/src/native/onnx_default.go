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
func LetterboxI420(i420 []byte, count, count2, dstW, dstH int) []float32 {
	if len(i420) < count*count2 || count <= 0 || count2 <= 0 || dstW <= 0 || dstH <= 0 {
		return nil
	}
	out := make([]float32, 3*dstW*dstH)
	for number := 0; number < dstH; number++ {
		sy := number * count2 / dstH
		for number2 := 0; number2 < dstW; number2++ {
			sx := number2 * count / dstW
			luma := i420[sy*count+sx]
			uvIdx := count*count2 + (sy/2)*(count/2) + sx/2
			value, value2 := byte(128), byte(128)
			if uvIdx < len(i420) {
				value = i420[uvIdx]
			}
			if uvIdx+(count/2)*(count2/2) < len(i420) {
				value2 = i420[uvIdx+(count/2)*(count2/2)]
			}
			rf := clamp01((float32(luma) + 1.402*(float32(value2)-128)) / 255.0)
			gf := clamp01((float32(luma) - 0.344136*(float32(value)-128) - 0.714136*(float32(value2)-128)) / 255.0)
			bf := clamp01((float32(luma) + 1.772*(float32(value)-128)) / 255.0)
			idx := number*dstW + number2
			out[idx] = rf
			out[dstW*dstH+idx] = gf
			out[2*dstW*dstH+idx] = bf
		}
	}
	return out
}

func clamp01(count float32) float32 {
	return float32(math.Max(0, math.Min(1, float64(count))))
}

// QuantizeInt8Tensor is a helper used when exporting normalized tensors.
func QuantizeInt8Tensor(items []float32) []byte {
	items2 := make([]byte, len(items))
	for i, value := range items {
		items2[i] = byte(int8(math.Round(float64(value * 127))))
	}
	return items2
}

// DecodeFloat32Tensor reads little-endian float32 values from ORT output bytes.
func DecodeFloat32Tensor(payload []byte) []float32 {
	value := len(payload) / 4
	out := make([]float32, value)
	for i := 0; i < value; i++ {
		out[i] = math.Float32frombits(binary.LittleEndian.Uint32(payload[i*4:]))
	}
	return out
}
