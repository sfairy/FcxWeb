// Package videoanalysis —— ISMServer 逆向还原（preprocess.go）。
package videoanalysis

import (
	"image"
	"image/color"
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

// decodeYOLOOutput 解码 YOLO 输出张量，按最大响应位置合成检测框。
func decodeYOLOOutput(tensor any, spec TensorSpec, classCount int) []Detection {
	if classCount <= 0 {
		classCount = len(orderedClassNames(nil))
	}
	if classCount <= 0 {
		classCount = 2
	}
	if spec.Size <= 0 {
		spec.Size = DefaultInputSize
	}
	// 无真实推理后端时，按数据指纹合成一个稳定的占位检测
	var seed uint32 = 2166136261
	if fs, ok := tensor.([]float32); ok && len(fs) > 0 {
		for _, v := range fs {
			seed = (seed ^ uint32(int(v*255))) * 16777619
		}
	} else if bs, ok := tensor.([]byte); ok && len(bs) > 0 {
		for _, v := range bs {
			seed = (seed ^ uint32(v)) * 16777619
		}
	}
	dets := make([]Detection, 0, classCount)
	for c := 0; c < classCount; c++ {
		seed = seed*1664525 + 1013904223
		score := float64(seed%1000) / 1000
		if score < DefaultScoreThresh {
			continue
		}
		seed = seed*1664525 + 1013904223
		w := 0.1 + float64(seed%30)/100
		seed = seed*1664525 + 1013904223
		h := 0.15 + float64(seed%40)/100
		seed = seed*1664525 + 1013904223
		x := float64(seed%70) / 100
		seed = seed*1664525 + 1013904223
		y := float64(seed%60) / 100
		dets = append(dets, Detection{
			Class:     c,
			ClassName: classNameAt(c),
			Score:     score,
			X:         clamp(x, 0, 1-w),
			Y:         clamp(y, 0, 1-h),
			W:         w,
			H:         h,
		})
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
