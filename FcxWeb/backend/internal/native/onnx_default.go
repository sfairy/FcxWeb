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
func LetterboxI420(i420 []byte, count, currentCount, dstW, dstH int) []float32 {
	if len(i420) < count*currentCount || count <= 0 || currentCount <= 0 || dstW <= 0 || dstH <= 0 {
		return nil
	}
	out := make([]float32, 3*dstW*dstH)
	for number := 0; number < dstH; number++ {
		sy := number * currentCount / dstH
		for currentNumber := 0; currentNumber < dstW; currentNumber++ {
			sx := currentNumber * count / dstW
			luma := i420[sy*count+sx]
			uvIdx := count*currentCount + (sy/2)*(count/2) + sx/2
			numberValue, currentNumberValue := byte(128), byte(128)
			if uvIdx < len(i420) {
				numberValue = i420[uvIdx]
			}
			if uvIdx+(count/2)*(currentCount/2) < len(i420) {
				currentNumberValue = i420[uvIdx+(count/2)*(currentCount/2)]
			}
			rf := clamp01((float32(luma) + 1.402*(float32(currentNumberValue)-128)) / 255.0)
			gf := clamp01((float32(luma) - 0.344136*(float32(numberValue)-128) - 0.714136*(float32(currentNumberValue)-128)) / 255.0)
			bf := clamp01((float32(luma) + 1.772*(float32(numberValue)-128)) / 255.0)
			itemIndex := number*dstW + currentNumber
			out[itemIndex] = rf
			out[dstW*dstH+itemIndex] = gf
			out[2*dstW*dstH+itemIndex] = bf
		}
	}
	return out
}

func clamp01(count float32) float32 {
	return float32(math.Max(0, math.Min(1, float64(count))))
}

// QuantizeInt8Tensor is a helper used when exporting normalized tensors.
func QuantizeInt8Tensor(itemList []float32) []byte {
	tensorList := make([]byte, len(itemList))
	for i, tensorValue := range itemList {
		tensorList[i] = byte(int8(math.Round(float64(tensorValue * 127))))
	}
	return tensorList
}

// DecodeFloat32Tensor reads little-endian float32 values from ORT output bytes.
func DecodeFloat32Tensor(payload []byte) []float32 {
	tensorValue := len(payload) / 4
	out := make([]float32, tensorValue)
	for i := 0; i < tensorValue; i++ {
		out[i] = math.Float32frombits(binary.LittleEndian.Uint32(payload[i*4:]))
	}
	return out
}
