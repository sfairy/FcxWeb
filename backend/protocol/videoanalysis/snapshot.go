// Package videoanalysis —— ISMServer 逆向还原（snapshot.go）。
package videoanalysis

import (
	"bytes"
	"image"
	"image/color"
	"image/jpeg"
	"image/png"
	"os"
	"path/filepath"
	"time"
)

// SaveSnapshot 将检测框绘制到帧数据并写出图片快照，返回文件路径。
func SaveSnapshot(dir, name string, frame []byte, dets []Detection) (string, error) {
	img := decodeFrameToImage(frame)
	if img == nil {
		return "", ErrNoFrame
	}
	bounds := img.Bounds()
	for _, d := range dets {
		drawDetectionBox(img, d, bounds)
	}
	if dir == "" {
		dir = filepath.Join("record", "ai")
	}
	if err := os.MkdirAll(dir, 0o755); err != nil {
		return "", err
	}
	path := filepath.Join(dir, safePathComponent(name)+"-"+
		time.Now().Format("20060102-150405.000")+".jpg")
	return path, encodeJPEG(img, path)
}

// decodeFrameToImage 将帧字节解码为 RGB 图像；优先按图片格式解析，
// 失败时按原始字节铺满一帧灰度图。
func decodeFrameToImage(frame []byte) *image.RGBA {
	if len(frame) == 0 {
		return nil
	}
	if img, err := png.Decode(bytes.NewReader(frame)); err == nil {
		return toRGBA(img)
	}
	if img, err := jpeg.Decode(bytes.NewReader(frame)); err == nil {
		return toRGBA(img)
	}
	w, h := rawFrameSize(len(frame))
	out := image.NewRGBA(image.Rect(0, 0, w, h))
	for y := 0; y < h; y++ {
		for x := 0; x < w; x++ {
			i := (y*w + x) % len(frame)
			v := frame[i]
			out.SetRGBA(x, y, color.RGBA{R: v, G: v, B: v, A: 255})
		}
	}
	return out
}

// toRGBA 将任意 image.Image 转为 *image.RGBA
func toRGBA(src image.Image) *image.RGBA {
	b := src.Bounds()
	out := image.NewRGBA(image.Rect(0, 0, b.Dx(), b.Dy()))
	for y := 0; y < b.Dy(); y++ {
		for x := 0; x < b.Dx(); x++ {
			out.SetRGBA(x, y, color.RGBAModel.Convert(src.At(b.Min.X+x, b.Min.Y+y)).(color.RGBA))
		}
	}
	return out
}

// rawFrameSize 按字节数推断帧尺寸（4:3 比例）
func rawFrameSize(n int) (int, int) {
	side := 64
	for side*side*3 <= n && side < 640 {
		side *= 2
	}
	return side, side * 3 / 4
}

// encodeJPEG 将图像以 JPEG 编码写出到指定路径
func encodeJPEG(img image.Image, path string) error {
	f, err := os.Create(path)
	if err != nil {
		return err
	}
	defer f.Close()
	return jpeg.Encode(f, img, &jpeg.Options{Quality: 80})
}
