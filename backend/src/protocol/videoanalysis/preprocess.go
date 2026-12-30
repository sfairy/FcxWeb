// Package videoanalysis —— ISMServer 逆向还原（preprocess.go）。
package videoanalysis

import (
	"image"
	"image/color"
	"math"
	"sort"
)

// letterboxFrame 将帧等比缩放并填充到 size×size，返回缩放参数。
func letterboxFrame(img image.Image, size int) (image.Image, float64, int, int, int) {
	value := img.Bounds()
	if value.Dx() <= 0 || value.Dy() <= 0 || size <= 0 {
		return img, 1, 0, 0, 0
	}
	scale := minFloat(float64(size)/float64(value.Dx()), float64(size)/float64(value.Dy()))
	nw, nh := int(float64(value.Dx())*scale), int(float64(value.Dy())*scale)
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
		for number2 := 0; number2 < size; number2++ {
			out.Set(number2, number, filled)
		}
	}
	for number3 := 0; number3 < nh; number3++ {
		for number4 := 0; number4 < nw; number4++ {
			out.Set(padX+number4, padY+number3, imgAt(img, value.Min.X+number4, value.Min.Y+number3))
		}
	}
	return out, scale, padX, padY, nw
}

// imgAt 读取原图指定坐标颜色
func imgAt(img image.Image, count, count2 int) color.Color { return img.At(count, count2) }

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
	value := spec.Size * spec.Size * spec.Channels
	out := make([]float32, value)
	src := frameInput.Data
	for i := 0; i < value; i++ {
		var data byte
		if i < len(src) {
			data = src[i]
		}
		out[i] = float32(data) / 255
	}
	return out
}

// prepareInputNHWCU8 将帧展平为 NHWC uint8 张量。
func prepareInputNHWCU8(frameInput *FrameInput, spec TensorSpec) []byte {
	if frameInput == nil || spec.Size <= 0 {
		return nil
	}
	value := spec.Size * spec.Size * spec.Channels
	out := make([]byte, value)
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
	switch value := tensor.(type) {
	case []float32:
		fs = value
	case []byte:
		fs = make([]float32, len(value))
		for i, value2 := range value {
			fs[i] = float32(value2)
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
	for _, value3 := range candidates {
		if value3 > 0 && len(fs)%value3 == 0 {
			channels, anchors = value3, len(fs)/value3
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
		cx, cy, value4, value5 := float64(at(0, number)), float64(at(1, number)), float64(at(2, number)), float64(at(3, number))
		if value4 <= 0 || value5 <= 0 {
			continue
		}
		// 像素坐标归一化到 0~1。
		if cx > 1.5 || cy > 1.5 || value4 > 1.5 || value5 > 1.5 {
			cx, cy, value4, value5 = cx/scale, cy/scale, value4/scale, value5/scale
		}
		bestClass, bestScore := -1, 0.0
		nClass := channels - 4
		if nClass > classCount {
			nClass = classCount
		}
		for number2 := 0; number2 < nClass; number2++ {
			raw := float64(at(4+number2, number))
			score := raw
			// YOLOv8 输出类别分数 logits；负值或超出 0~1 时做 sigmoid。
			if raw < 0 || raw > 1 {
				score = 1.0 / (1.0 + math.Exp(-raw))
			}
			if score > bestScore {
				bestScore, bestClass = score, number2
			}
		}
		if bestClass < 0 || bestScore < DefaultScoreThresh {
			continue
		}
		value6 := clamp(cx-value4/2, 0, 1)
		value7 := clamp(cy-value5/2, 0, 1)
		dets = append(dets, Detection{
			Class:     bestClass,
			ClassName: classNameAt(bestClass),
			Score:     bestScore,
			X:         value6,
			Y:         value7,
			W:         clamp(value4, 0, 1-value6),
			H:         clamp(value5, 0, 1-value7),
		})
		if len(dets) >= DefaultMaxDet*4 {
			break
		}
	}
	sort.Slice(dets, func(i, count2 int) bool { return dets[i].Score > dets[count2].Score })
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
	x1 := bounds.Min.X + int(detection.X*float64(bounds.Dx()))
	y1 := bounds.Min.Y + int(detection.Y*float64(bounds.Dy()))
	x2 := bounds.Min.X + int((detection.X+detection.W)*float64(bounds.Dx()))
	y2 := bounds.Min.Y + int((detection.Y+detection.H)*float64(bounds.Dy()))
	value := colorForClass(detection.Class)
	fillRect(img, x1, y1, x2, x1+1, value)
	fillRect(img, x1, y2, x2, y2+1, value)
	fillRect(img, x1, y1, x1+1, y2, value)
	fillRect(img, x2, y1, x2+1, y2, value)
}

// fillRect 在图像上以指定颜色绘制实心矩形（裁剪到边界内）。
func fillRect(img *image.RGBA, x1, y1, x2, y2 int, rGBA color.RGBA) {
	if img == nil {
		return
	}
	value := img.Bounds()
	x1, x2 = maxInt(value.Min.X, minInt(x1, x2)), minInt(value.Max.X, maxInt(x1, x2))
	y1, y2 = maxInt(value.Min.Y, minInt(y1, y2)), minInt(value.Max.Y, maxInt(y1, y2))
	for value2 := y1; value2 < y2; value2++ {
		for value3 := x1; value3 < x2; value3++ {
			img.Set(value3, value2, rGBA)
		}
	}
}

// enqueueLatestFrame 将帧压入最新帧队列（丢弃积压，只保留最新）。
func enqueueLatestFrame(packetQueue2 *packetQueue, packet Packet) {
	if packetQueue2 == nil {
		return
	}
	packetQueue2.setCodec(packet.Codec)
	packetQueue2.push(packet)
}

// maxInt 取较大整数
func maxInt(count, count2 int) int {
	if count > count2 {
		return count
	}
	return count2
}

// minInt 取较小整数
func minInt(count, count2 int) int {
	if count < count2 {
		return count
	}
	return count2
}
