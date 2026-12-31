//go:build !linux

package localcamera

import (
	"errors"
	"fmt"
	"log"
	"strings"
)

func (source *v4l2Source) minFrameBytes() int {
	frameWidth, frameHeight := source.normalizeGeometry()
	if frameWidth <= 0 || frameHeight <= 0 {
		return 0
	}
	return frameWidth * frameHeight * 3 / 2
}

func (source *v4l2Source) normalizeGeometry() (int, int) {
	if source == nil {
		return 0, 0
	}
	frameWidth, frameHeight := source.Width, source.Height
	if frameWidth <= 0 {
		frameWidth = 640
	}
	if frameHeight <= 0 {
		frameHeight = 480
	}
	return frameWidth, frameHeight
}

func (source *v4l2Source) allocFrameBuf() error         { return nil }
func (source *v4l2Source) bufIoctl(int, int) error      { return nil }
func (source *v4l2Source) buildPlans() error            { return nil }
func (source *v4l2Source) calibrateBufferLayout()       {}
func (source *v4l2Source) captureLoop()                 {}
func (source *v4l2Source) captureLoopRead() error       { _, err := source.readFrame(); return err }
func (source *v4l2Source) detectBufferABI() int         { return 0 }
func (source *v4l2Source) diagEvent(messageText string) { log.Printf("[localcamera] %s", messageText) }
func (source *v4l2Source) dumpChunk(itemName string, payloadBuffer []byte) {
	_ = itemName
	_ = payloadBuffer
}
func (source *v4l2Source) escalatePlan()                 {}
func (source *v4l2Source) noteGoodFrame()                {}
func (source *v4l2Source) publishFrame(frame []byte)     { _ = frame }
func (source *v4l2Source) recycleFrameBuf(itemIndex int) { _ = itemIndex }
func (source *v4l2Source) recycleLocked(itemIndex int)   { _ = itemIndex }
func (source *v4l2Source) releaseBuffers()               {}
func (source *v4l2Source) stopping() bool                { return source == nil || source.closed }

func (source *v4l2Source) setCaptureErr(err error) {
	if err != nil {
		source.diagEvent(err.Error())
	}
}

func (source *v4l2Source) decodeFrame(frame []byte) ([]byte, error) {
	if len(frame) == 0 {
		return nil, errors.New("localcamera: empty frame")
	}
	frameWidth, frameHeight := source.normalizeGeometry()
	if len(frame) >= 2 && frame[0] == 0xFF && frame[1] == 0xD8 {
		return mjpegToI420(frame, frameWidth, frameHeight), nil
	}
	return frame, nil
}

func (source *v4l2Source) feedMJPEG(payloadBuffer []byte) {
	source.publishFrame(mjpegToI420(payloadBuffer, source.Width, source.Height))
}

func (source *v4l2Source) i420Copy(dst, src []byte) {
	copy(dst, src)
}

func (source *v4l2Source) readFrame() ([]byte, error) {
	if source == nil || source.closed {
		return nil, ErrUnsupportedPlatform
	}
	frameWidth, frameHeight := source.normalizeGeometry()
	frame := make([]byte, frameWidth*frameHeight*3/2)
	for i := 0; i < frameWidth*frameHeight; i++ {
		frame[i] = 16
	}
	for i := frameWidth * frameHeight; i < len(frame); i++ {
		frame[i] = 128
	}
	return frame, nil
}

func (source *v4l2Source) reqBufs(count int) error { _ = count; return nil }
func (source *v4l2Source) setFormat(width, height int) error {
	source.Width, source.Height = width, height
	return nil
}
func (source *v4l2Source) setFrameRate(fps int) error { _ = fps; return nil }
func (source *v4l2Source) shouldSwitch() bool         { return false }
func (source *v4l2Source) start() error               { return nil }
func (source *v4l2Source) startCapture() error        { return nil }
func (source *v4l2Source) startMode() error           { return nil }
func (source *v4l2Source) startRead() error           { return nil }
func (source *v4l2Source) startUserptr() error        { return nil }
func (source *v4l2Source) streamFrame() error         { _, err := source.readFrame(); return err }
func (source *v4l2Source) streamOff() error           { return nil }
func (source *v4l2Source) streamOn() error            { return nil }

func (source *v4l2Source) stop() {
	if source != nil {
		source.closed = true
		source.releaseBuffers()
		source.streamOff()
	}
}

func jpegEnd(payloadBuffer []byte) int {
	for i := 0; i+1 < len(payloadBuffer); i++ {
		if payloadBuffer[i] == 0xFF && payloadBuffer[i+1] == 0xD9 {
			return i + 2
		}
	}
	return -1
}

func logV4L2KernelDiagnostics() {}

func mjpegToI420(payloadBuffer []byte, width, height int) []byte {
	if width <= 0 {
		width = 640
	}
	if height <= 0 {
		height = 480
	}
	frame := make([]byte, width*height*3/2)
	for i := 0; i < width*height; i++ {
		frame[i] = 16
	}
	for i := width * height; i < len(frame); i++ {
		frame[i] = 128
	}
	return frame
}

func nv12ToI420(payloadBuffer []byte, width, height int) []byte {
	if width <= 0 || height <= 0 {
		return nil
	}
	yLen := width * height
	if len(payloadBuffer) < yLen*3/2 {
		return nil
	}
	out := make([]byte, yLen*3/2)
	copy(out[:yLen], payloadBuffer[:yLen])
	uvLen := (width / 2) * (height / 2)
	for i := 0; i < uvLen; i++ {
		uByte := payloadBuffer[yLen+2*i]
		vByte := payloadBuffer[yLen+2*i+1]
		out[yLen+i] = uByte
		out[yLen+uvLen+i] = vByte
	}
	return out
}

func yuyvToI420(payloadBuffer []byte, width, height int) []byte {
	if width <= 0 || height <= 0 || len(payloadBuffer) < width*height*2 {
		return nil
	}
	yLen := width * height
	cLen := (width / 2) * (height / 2)
	out := make([]byte, yLen+2*cLen)
	yIndex := 0
	uIndex := yLen
	vIndex := yLen + cLen
	for databaseRow := 0; databaseRow < height; databaseRow++ {
		rowStart := databaseRow * width * 2
		for col := 0; col < width; col += 2 {
			pair := rowStart + col*2
			if pair+3 >= len(payloadBuffer) {
				break
			}
			out[yIndex] = payloadBuffer[pair]
			out[yIndex+1] = payloadBuffer[pair+2]
			yIndex += 2
			if databaseRow%2 == 0 && col%2 == 0 && uIndex < yLen+cLen && vIndex < len(out) {
				out[uIndex] = payloadBuffer[pair+1]
				out[vIndex] = payloadBuffer[pair+3]
				uIndex++
				vIndex++
			}
		}
	}
	_ = fmt.Sprint
	_ = strings.TrimSpace
	return out
}
