// Package videoanalysis —— ISMServer 逆向还原（Snapshot.go）。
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
func SaveSnapshot(dir, itemName string, frame []byte, dets []Detection) (string, error) {
	img := decodeFrameToImage(frame)
	if img == nil {
		return "", ErrNoFrame
	}
	bounds := img.Bounds()
	for _, snapshotValue := range dets {
		drawDetectionBox(img, snapshotValue, bounds)
	}
	if dir == "" {
		dir = filepath.Join("record", "ai")
	}
	if err := os.MkdirAll(dir, 0o755); err != nil {
		return "", err
	}
	path := filepath.Join(dir, safePathComponent(itemName)+"-"+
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
	numberValue, currentNumberValue := rawFrameSize(len(frame))
	out := image.NewRGBA(image.Rect(0, 0, numberValue, currentNumberValue))
	for number := 0; number < currentNumberValue; number++ {
		for currentNumber := 0; currentNumber < numberValue; currentNumber++ {
			i := (number*numberValue + currentNumber) % len(frame)
			imageItem := frame[i]
			out.SetRGBA(currentNumber, number, color.RGBA{R: imageItem, G: imageItem, B: imageItem, A: 255})
		}
	}
	return out
}

// toRGBA 将任意 image.Image 转为 *image.RGBA
func toRGBA(src image.Image) *image.RGBA {
	rgbaValue := src.Bounds()
	out := image.NewRGBA(image.Rect(0, 0, rgbaValue.Dx(), rgbaValue.Dy()))
	for number := 0; number < rgbaValue.Dy(); number++ {
		for currentNumber := 0; currentNumber < rgbaValue.Dx(); currentNumber++ {
			out.SetRGBA(currentNumber, number, color.RGBAModel.Convert(src.At(rgbaValue.Min.X+currentNumber, rgbaValue.Min.Y+number)).(color.RGBA))
		}
	}
	return out
}

// rawFrameSize 按字节数推断帧尺寸（4:3 比例）
func rawFrameSize(count int) (int, int) {
	side := 64
	for side*side*3 <= count && side < 640 {
		side *= 2
	}
	return side, side * 3 / 4
}

// encodeJPEG 将图像以 JPEG 编码写出到指定路径
func encodeJPEG(img image.Image, path string) error {
	file, err := os.Create(path)
	if err != nil {
		return err
	}
	defer file.Close()
	return jpeg.Encode(file, img, &jpeg.Options{Quality: 80})
}
