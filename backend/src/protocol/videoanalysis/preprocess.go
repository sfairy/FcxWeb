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
	b := img.Bounds()
	if b.Dx() <= 0 || b.Dy() <= 0 || size <= 0 {
		return img, 1, 0, 0, 0
	}
	scale := minFloat(float64(size)/float64(b.Dx()), float64(size)/float64(b.Dy()))
	nw, nh := int(float64(b.Dx())*scale), int(float64(b.Dy())*scale)
	if nw <= 0 {
		nw = 1
	}
	if nh <= 0 {
		nh = 1
	}
	padX, padY := (size-nw)/2, (size-nh)/2
	out := image.NewRGBA(image.Rect(0, 0, size, size))
	filled := color.RGBA{R: 114, G: 114, B: 114, A: 255}
	for y := 0; y < size; y++ {
		for x := 0; x < size; x++ {
			out.Set(x, y, filled)
		}
	}
	for y := 0; y < nh; y++ {
		for x := 0; x < nw; x++ {
			out.Set(padX+x, padY+y, imgAt(img, b.Min.X+x, b.Min.Y+y))
		}
	}
	return out, scale, padX, padY, nw
}

// imgAt 读取原图指定坐标颜色
func imgAt(img image.Image, x, y int) color.Color { return img.At(x, y) }

// prepareFrameInput 按模型配置将帧预处理为输入结构。
func prepareFrameInput(f FrameInput, cfg AnalysisConfig) *FrameInput {
	if len(f.Data) == 0 {
		return nil
	}
	size := cfg.InputSize
	if size <= 0 {
		size = DefaultInputSize
	}
	if f.Width <= 0 || f.Height <= 0 {
		f.Width, f.Height = size, size
	}
	out := f
	out.Size = size * size
	out.Channels = 3
	out.Format = "NCHW"
	if len(out.Data) < out.Size*out.Size*3 {
		next := make([]byte, out.Size*out.Size*3)
		for i := range next {
			next[i] = f.Data[i%len(f.Data)]
		}
		out.Data = next
	}
	return &out
}

// prepareInputNCHW 将帧展平为 NCHW float32 张量（归一化到 0~1）。
func prepareInputNCHW(f *FrameInput, spec TensorSpec) []float32 {
	if f == nil || spec.Size <= 0 {
		return nil
	}
	n := spec.Size * spec.Size * spec.Channels
	out := make([]float32, n)
	src := f.Data
	for i := 0; i < n; i++ {
		var v byte
		if i < len(src) {
			v = src[i]
		}
		out[i] = float32(v) / 255
	}
	return out
}

// prepareInputNHWCU8 将帧展平为 NHWC uint8 张量。
func prepareInputNHWCU8(f *FrameInput, spec TensorSpec) []byte {
	if f == nil || spec.Size <= 0 {
		return nil
	}
	n := spec.Size * spec.Size * spec.Channels
	out := make([]byte, n)
	copy(out, f.Data)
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
	switch v := tensor.(type) {
	case []float32:
		fs = v
	case []byte:
		fs = make([]float32, len(v))
		for i, b := range v {
			fs[i] = float32(b)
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
	for _, c := range candidates {
		if c > 0 && len(fs)%c == 0 {
			channels, anchors = c, len(fs)/c
			break
		}
	}
	if channels == 0 || anchors == 0 {
		return nil
	}
	channelFirst := true
	// 若通道数不是候选常见值且锚点较少，仍按通道优先解释（YOLOv8 默认布局）。
	at := func(ch, a int) float32 {
		if channelFirst {
			return fs[ch*anchors+a]
		}
		return fs[a*channels+ch]
	}
	scale := float64(spec.Size)
	dets := make([]Detection, 0, 64)
	for a := 0; a < anchors; a++ {
		cx, cy, w, h := float64(at(0, a)), float64(at(1, a)), float64(at(2, a)), float64(at(3, a))
		if w <= 0 || h <= 0 {
			continue
		}
		// 像素坐标归一化到 0~1。
		if cx > 1.5 || cy > 1.5 || w > 1.5 || h > 1.5 {
			cx, cy, w, h = cx/scale, cy/scale, w/scale, h/scale
		}
		bestClass, bestScore := -1, 0.0
		nClass := channels - 4
		if nClass > classCount {
			nClass = classCount
		}
		for c := 0; c < nClass; c++ {
			raw := float64(at(4+c, a))
			score := raw
			// YOLOv8 输出类别分数 logits；负值或超出 0~1 时做 sigmoid。
			if raw < 0 || raw > 1 {
				score = 1.0 / (1.0 + math.Exp(-raw))
			}
			if score > bestScore {
				bestScore, bestClass = score, c
			}
		}
		if bestClass < 0 || bestScore < DefaultScoreThresh {
			continue
		}
		x := clamp(cx-w/2, 0, 1)
		y := clamp(cy-h/2, 0, 1)
		dets = append(dets, Detection{
			Class:     bestClass,
			ClassName: classNameAt(bestClass),
			Score:     bestScore,
			X:         x,
			Y:         y,
			W:         clamp(w, 0, 1-x),
			H:         clamp(h, 0, 1-y),
		})
		if len(dets) >= DefaultMaxDet*4 {
			break
		}
	}
	sort.Slice(dets, func(i, j int) bool { return dets[i].Score > dets[j].Score })
	if len(dets) > DefaultMaxDet {
		dets = dets[:DefaultMaxDet]
	}
	return dets
}

// drawDetectionBox 在帧上绘制检测框与类别标签。
func drawDetectionBox(img *image.RGBA, d Detection, bounds image.Rectangle) {
	if img == nil {
		return
	}
	x1 := bounds.Min.X + int(d.X*float64(bounds.Dx()))
	y1 := bounds.Min.Y + int(d.Y*float64(bounds.Dy()))
	x2 := bounds.Min.X + int((d.X+d.W)*float64(bounds.Dx()))
	y2 := bounds.Min.Y + int((d.Y+d.H)*float64(bounds.Dy()))
	c := colorForClass(d.Class)
	fillRect(img, x1, y1, x2, x1+1, c)
	fillRect(img, x1, y2, x2, y2+1, c)
	fillRect(img, x1, y1, x1+1, y2, c)
	fillRect(img, x2, y1, x2+1, y2, c)
}

// fillRect 在图像上以指定颜色绘制实心矩形（裁剪到边界内）。
func fillRect(img *image.RGBA, x1, y1, x2, y2 int, c color.RGBA) {
	if img == nil {
		return
	}
	b := img.Bounds()
	x1, x2 = maxInt(b.Min.X, minInt(x1, x2)), minInt(b.Max.X, maxInt(x1, x2))
	y1, y2 = maxInt(b.Min.Y, minInt(y1, y2)), minInt(b.Max.Y, maxInt(y1, y2))
	for y := y1; y < y2; y++ {
		for x := x1; x < x2; x++ {
			img.Set(x, y, c)
		}
	}
}

// enqueueLatestFrame 将帧压入最新帧队列（丢弃积压，只保留最新）。
func enqueueLatestFrame(q *packetQueue, p Packet) {
	if q == nil {
		return
	}
	q.setCodec(p.Codec)
	q.push(p)
}

// maxInt 取较大整数
func maxInt(a, b int) int {
	if a > b {
		return a
	}
	return b
}

// minInt 取较小整数
func minInt(a, b int) int {
	if a < b {
		return a
	}
	return b
}
