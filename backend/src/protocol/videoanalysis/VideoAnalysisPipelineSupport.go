package videoanalysis

import (
	"math"
	"sync"
	"time"
)

// SampleInterval 返回配置的分析采样间隔。
func (analyzer *Analyzer) SampleInterval() time.Duration {
	if analyzer == nil {
		return 0
	}
	analyzer.mu.Lock()
	defer analyzer.mu.Unlock()
	for _, cfg := range analyzer.configs {
		if cfg.Interval > 0 {
			return time.Duration(cfg.Interval) * time.Second
		}
	}
	return 0
}

// SubmitFrame 直接提交一帧已解码图像进行推理分析。
func (analyzer *Analyzer) SubmitFrame(frame FrameInput) bool {
	if analyzer == nil {
		return false
	}
	analyzer.mu.Lock()
	if analyzer.closed {
		analyzer.mu.Unlock()
		return false
	}
	analyzer.subs++
	analyzer.mu.Unlock()
	analyzer.processFrame(frame)
	return true
}

func (onnxPredictor *OnnxPredictor) observeInputColor(input *FrameInput) (float64, float64, float64) {
	if input == nil {
		return 0, 0, 0
	}
	return frameMeanRGB(input.Data, input.Width, input.Height)
}

func (onnxPredictor *OnnxPredictor) predictCalibratingPrepared(input *FrameInput) (*Prediction, error) {
	return onnxPredictor.predictPrepared(input)
}

func (onnxPredictor *OnnxPredictor) recordEmptyDiagnostics(input *FrameInput) {
	if onnxPredictor == nil || input == nil {
		return
	}
	_, _, _ = onnxPredictor.observeInputColor(input)
}

func (onnxPredictor *OnnxPredictor) runPrepared(input *FrameInput, spec TensorSpec, tensor []float32) (*Prediction, error) {
	start := time.Now()
	det, err := onnxPredictor.ensureDetector()
	if err != nil {
		return nil, err
	}
	outTensor, err := det.RunWithFloat32(tensor)
	if err != nil {
		return nil, err
	}
	out := decodeYOLOOutput(outTensor, spec, onnxPredictor.ClassCount)
	if len(out) == 0 {
		onnxPredictor.recordEmptyDiagnostics(input)
	}
	return &Prediction{Detections: out, Elapsed: time.Since(start), ModelPath: onnxPredictor.ModelPath, FrameW: input.Width, FrameH: input.Height}, nil
}

// Observe 记录一批观测并返回各规则累计命中数。
func (stateTracker *StateTracker) Observe(observations []Observation) map[string]int {
	if stateTracker == nil {
		return nil
	}
	stateTracker.last = time.Now()
	return stateTracker.ObserveConfigured(observations)
}

func (currentFfmpegDecoder *ffmpegDecoder) nextFrame(packet Packet) (FrameInput, bool) {
	if currentFfmpegDecoder == nil {
		return FrameInput{}, false
	}
	frame, ok := decodePacketToFrame(packet, currentFfmpegDecoder.codec)
	if !ok {
		return FrameInput{}, false
	}
	return frame, true
}

// popReady 非阻塞取出一个就绪包。
func (currentPacketQueue *packetQueue) popReady() (Packet, bool) {
	if currentPacketQueue == nil {
		return Packet{}, false
	}
	currentPacketQueue.mu.Lock()
	defer currentPacketQueue.mu.Unlock()
	if len(currentPacketQueue.queueList) == 0 {
		return Packet{}, false
	}
	readyItem := currentPacketQueue.queueList[0]
	currentPacketQueue.queueList = currentPacketQueue.queueList[1:]
	return readyItem, true
}

// waitChan 返回队列就绪通知通道。
func (currentPacketQueue *packetQueue) waitChan() <-chan struct{} {
	if currentPacketQueue == nil {
		return nil
	}
	currentPacketQueue.chanMu.Lock()
	defer currentPacketQueue.chanMu.Unlock()
	if currentPacketQueue.waitCh == nil {
		currentPacketQueue.waitCh = make(chan struct{}, 1)
	}
	return currentPacketQueue.waitCh
}

// I420ToRGB 将 I420 帧转换为 RGB24 字节序列。
func I420ToRGB(frame []byte, width, height int) []byte {
	if width <= 0 || height <= 0 {
		return nil
	}
	yLen := width * height
	cLen := (width / 2) * (height / 2)
	if len(frame) < yLen+2*cLen {
		return nil
	}
	out := make([]byte, width*height*3)
	uvWidth := width / 2
	for rgbRow := 0; rgbRow < height; rgbRow++ {
		for col := 0; col < width; col++ {
			yi := rgbRow*width + col
			ci := (rgbRow/2)*uvWidth + col/2
			luma := float64(frame[yi])
			chromaU := float64(frame[yLen+ci]) - 128
			chromaV := float64(frame[yLen+cLen+ci]) - 128
			red := clampByte(luma + 1.402*chromaV)
			green := clampByte(luma - 0.344136*chromaU - 0.714136*chromaV)
			blue := clampByte(luma + 1.772*chromaU)
			outOffset := yi * 3
			out[outOffset] = red
			out[outOffset+1] = green
			out[outOffset+2] = blue
		}
	}
	return out
}

func clampByte(numericValue float64) byte {
	if numericValue < 0 {
		return 0
	}
	if numericValue > 255 {
		return 255
	}
	return byte(numericValue + 0.5)
}

// color 返回输入规格的颜色通道顺序。
func (spec InputSpec) color() string {
	return "RGB"
}

// frameMeanRGB 计算帧 RGB 通道均值。
func frameMeanRGB(frame []byte, width, height int) (float64, float64, float64) {
	if len(frame) == 0 {
		return 0, 0, 0
	}
	if width > 0 && height > 0 && len(frame) >= width*height*3 {
		var rs, gs, bs float64
		count := width * height
		for i := 0; i < count; i++ {
			rs += float64(frame[i*3])
			gs += float64(frame[i*3+1])
			bs += float64(frame[i*3+2])
		}
		return rs / float64(count), gs / float64(count), bs / float64(count)
	}
	var sum float64
	for _, byteValue := range frame {
		sum += float64(byteValue)
	}
	mean := sum / float64(len(frame))
	return mean, mean, mean
}

func topYOLOScore(tensor any, spec TensorSpec, classCount int) float64 {
	best := 0.0
	if values, ok := tensor.([]float32); ok {
		for _, valueNumber := range values {
			if math.IsNaN(float64(valueNumber)) || math.IsInf(float64(valueNumber), 0) {
				continue
			}
			if float64(valueNumber) > best {
				best = float64(valueNumber)
			}
		}
	}
	return best
}

var _ = sync.Mutex{}
