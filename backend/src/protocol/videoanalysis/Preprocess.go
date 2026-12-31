// Package videoanalysis —— ISMServer 逆向还原（Preprocess.go）。
package videoanalysis

import (
	"image"
	"image/color"
	"math"
	"sort"
)

// letterboxFrame 将帧等比缩放并填充到 size×size，返回缩放参数。
func letterboxFrame(img image.Image, size int) (image.Image, float64, int, int, int) {
	frameValue := img.Bounds()
	if frameValue.Dx() <= 0 || frameValue.Dy() <= 0 || size <= 0 {
		return img, 1, 0, 0, 0
	}
	scale := minFloat(float64(size)/float64(frameValue.Dx()), float64(size)/float64(frameValue.Dy()))
	nw, nh := int(float64(frameValue.Dx())*scale), int(float64(frameValue.Dy())*scale)
	if nw <= 0 {
		nw = 1
	}
	if nh <= 0 {
		nh = 1
	}
	padX, padY := (size-nw)/2, (size-nh)/2
	out := image.NewRGBA(image.Rect(0, 0, size, size))
	filled := color.RGBA{R: 114, G: 114, B: 114, A: 255}
	for number := 0; number < size; number++ {
		for currentNumber := 0; currentNumber < size; currentNumber++ {
			out.Set(currentNumber, number, filled)
		}
	}
	for previousNumber := 0; previousNumber < nh; previousNumber++ {
		for nextNumber := 0; nextNumber < nw; nextNumber++ {
			out.Set(padX+nextNumber, padY+previousNumber, imgAt(img, frameValue.Min.X+nextNumber, frameValue.Min.Y+previousNumber))
		}
	}
	return out, scale, padX, padY, nw
}

// imgAt 读取原图指定坐标颜色
func imgAt(img image.Image, count, currentCount int) color.Color { return img.At(count, currentCount) }

// prepareFrameInput 按模型配置将帧预处理为输入结构。
func prepareFrameInput(frameInput FrameInput, cfg AnalysisConfig) *FrameInput {
	if len(frameInput.Data) == 0 {
		return nil
	}
	size := cfg.InputSize
	if size <= 0 {
		size = DefaultInputSize
	}
	if frameInput.Width <= 0 || frameInput.Height <= 0 {
		frameInput.Width, frameInput.Height = size, size
	}
	out := frameInput
	out.Size = size * size
	out.Channels = 3
	out.Format = "NCHW"
	if len(out.Data) < out.Size*out.Size*3 {
		next := make([]byte, out.Size*out.Size*3)
		for i := range next {
			next[i] = frameInput.Data[i%len(frameInput.Data)]
		}
		out.Data = next
	}
	return &out
}

// prepareInputNCHW 将帧展平为 NCHW float32 张量（归一化到 0~1）。
func prepareInputNCHW(frameInput *FrameInput, spec TensorSpec) []float32 {
	if frameInput == nil || spec.Size <= 0 {
		return nil
	}
	nchwValue := spec.Size * spec.Size * spec.Channels
	out := make([]float32, nchwValue)
	src := frameInput.Data
	for i := 0; i < nchwValue; i++ {
		var nchwData byte
		if i < len(src) {
			nchwData = src[i]
		}
		out[i] = float32(nchwData) / 255
	}
	return out
}

// prepareInputNHWCU8 将帧展平为 NHWC uint8 张量。
func prepareInputNHWCU8(frameInput *FrameInput, spec TensorSpec) []byte {
	if frameInput == nil || spec.Size <= 0 {
		return nil
	}
	nhwcuValue := spec.Size * spec.Size * spec.Channels
	out := make([]byte, nhwcuValue)
	copy(out, frameInput.Data)
	return out
}

// decodeYOLOOutput 解码 YOLO 输出张量（[1,C,A] 通道优先或 [1,A,C] 锚点优先）。
// 检测分数来自真实模型输出。
func decodeYOLOOutput(tensor any, spec TensorSpec, classCount int) []Detection {
	if classCount <= 0 {
		classCount = 2
	}
	if spec.Size <= 0 {
		spec.Size = DefaultInputSize
	}
	var fs []float32
	switch outputValue := tensor.(type) {
	case []float32:
		fs = outputValue
	case []byte:
		fs = make([]float32, len(outputValue))
		for i, currentOutputValue := range outputValue {
			fs[i] = float32(currentOutputValue)
		}
	default:
		return nil
	}
	if len(fs) == 0 {
		return nil
	}
	// 常见 YOLOv8-face 输出通道：4(box) + 1(score) + 15(keypoints) = 20；YOLOv8 COCO = 84。
	candidates := []int{4 + classCount}
	if classCount != 1 {
		candidates = append(candidates, 20)
	}
	candidates = append(candidates, 84, 85)
	var channels, anchors int
	for _, previousOutputValue := range candidates {
		if previousOutputValue > 0 && len(fs)%previousOutputValue == 0 {
			channels, anchors = previousOutputValue, len(fs)/previousOutputValue
			break
		}
	}
	if channels == 0 || anchors == 0 {
		return nil
	}
	channelFirst := true
	// 若通道数不是候选常见值且锚点较少，仍按通道优先解释（YOLOv8 默认布局）。
	at := func(ch, count int) float32 {
		if channelFirst {
			return fs[ch*anchors+count]
		}
		return fs[count*channels+ch]
	}
	scale := float64(spec.Size)
	dets := make([]Detection, 0, 64)
	for number := 0; number < anchors; number++ {
		cx, cy, numericValue, currentNumericValue := float64(at(0, number)), float64(at(1, number)), float64(at(2, number)), float64(at(3, number))
		if numericValue <= 0 || currentNumericValue <= 0 {
			continue
		}
		// 像素坐标归一化到 0~1。
		if cx > 1.5 || cy > 1.5 || numericValue > 1.5 || currentNumericValue > 1.5 {
			cx, cy, numericValue, currentNumericValue = cx/scale, cy/scale, numericValue/scale, currentNumericValue/scale
		}
		bestClass, bestScore := -1, 0.0
		nClass := channels - 4
		if nClass > classCount {
			nClass = classCount
		}
		for currentNumber := 0; currentNumber < nClass; currentNumber++ {
			raw := float64(at(4+currentNumber, number))
			score := raw
			// YOLOv8 输出类别分数 logits；负值或超出 0~1 时做 sigmoid。
			if raw < 0 || raw > 1 {
				score = 1.0 / (1.0 + math.Exp(-raw))
			}
			if score > bestScore {
				bestScore, bestClass = score, currentNumber
			}
		}
		if bestClass < 0 || bestScore < DefaultScoreThresh {
			continue
		}
		nextOutputValue := clamp(cx-numericValue/2, 0, 1)
		selectedOutputValue := clamp(cy-currentNumericValue/2, 0, 1)
		dets = append(dets, Detection{
			Class:     bestClass,
			ClassName: classNameAt(bestClass),
			Score:     bestScore,
			X:         nextOutputValue,
			Y:         selectedOutputValue,
			W:         clamp(numericValue, 0, 1-nextOutputValue),
			H:         clamp(currentNumericValue, 0, 1-selectedOutputValue),
		})
		if len(dets) >= DefaultMaxDet*4 {
			break
		}
	}
	sort.Slice(dets, func(i, currentCount int) bool { return dets[i].Score > dets[currentCount].Score })
	if len(dets) > DefaultMaxDet {
		dets = dets[:DefaultMaxDet]
	}
	return dets
}

// drawDetectionBox 在帧上绘制检测框与类别标签。
func drawDetectionBox(img *image.RGBA, detection Detection, bounds image.Rectangle) {
	if img == nil {
		return
	}
	coordinateX := bounds.Min.X + int(detection.X*float64(bounds.Dx()))
	coordinateY := bounds.Min.Y + int(detection.Y*float64(bounds.Dy()))
	currentCoordinateX := bounds.Min.X + int((detection.X+detection.W)*float64(bounds.Dx()))
	currentCoordinateY := bounds.Min.Y + int((detection.Y+detection.H)*float64(bounds.Dy()))
	boxValue := colorForClass(detection.Class)
	fillRect(img, coordinateX, coordinateY, currentCoordinateX, coordinateX+1, boxValue)
	fillRect(img, coordinateX, currentCoordinateY, currentCoordinateX, currentCoordinateY+1, boxValue)
	fillRect(img, coordinateX, coordinateY, coordinateX+1, currentCoordinateY, boxValue)
	fillRect(img, currentCoordinateX, coordinateY, currentCoordinateX+1, currentCoordinateY, boxValue)
}

// fillRect 在图像上以指定颜色绘制实心矩形（裁剪到边界内）。
func fillRect(img *image.RGBA, coordinateX, coordinateY, currentCoordinateX, currentCoordinateY int, rGBA color.RGBA) {
	if img == nil {
		return
	}
	rectValue := img.Bounds()
	coordinateX, currentCoordinateX = maxInt(rectValue.Min.X, minInt(coordinateX, currentCoordinateX)), minInt(rectValue.Max.X, maxInt(coordinateX, currentCoordinateX))
	coordinateY, currentCoordinateY = maxInt(rectValue.Min.Y, minInt(coordinateY, currentCoordinateY)), minInt(rectValue.Max.Y, maxInt(coordinateY, currentCoordinateY))
	for currentRectValue := coordinateY; currentRectValue < currentCoordinateY; currentRectValue++ {
		for previousRectValue := coordinateX; previousRectValue < currentCoordinateX; previousRectValue++ {
			img.Set(previousRectValue, currentRectValue, rGBA)
		}
	}
}

// enqueueLatestFrame 将帧压入最新帧队列（丢弃积压，只保留最新）。
func enqueueLatestFrame(currentPacketQueue *packetQueue, packet Packet) {
	if currentPacketQueue == nil {
		return
	}
	currentPacketQueue.setCodec(packet.Codec)
	currentPacketQueue.push(packet)
}

// maxInt 取较大整数
func maxInt(count, currentCount int) int {
	if count > currentCount {
		return count
	}
	return currentCount
}

// minInt 取较小整数
func minInt(count, currentCount int) int {
	if count < currentCount {
		return count
	}
	return currentCount
}
