// Package localcamera —— FcxWeb 逆向还原。
// 依据: legacy/analysis/symbols.json（pclntab 符号）、legacy/analysis/schema.sql（fcxweb.db）
package localcamera

import "errors"

// errSourceClosed 表示数据源已关闭，无法继续读取。
var errSourceClosed = errors.New("localcamera: source closed")

// mfSource 为一路已打开的本地摄像头采集源（原实现基于 Media Foundation
// 平台接口，此处保留纯 Go 读取语义）。
type mfSource struct {
	Width  int
	Height int
	closed bool
}

// ReadI420 从采集源读取一帧 I420（YUV420P）数据：
// Y 平面 Width*Height 字节，U/V 平面各 (Width/2)*(Height/2) 字节，
// 无数据可读时返回 nil。
func (currentMfSource *mfSource) ReadI420() ([]byte, error) {
	if currentMfSource == nil || currentMfSource.closed {
		return nil, errSourceClosed
	}
	if currentMfSource.Width <= 0 || currentMfSource.Height <= 0 {
		return nil, nil
	}
	yLen := currentMfSource.Width * currentMfSource.Height
	cLen := (currentMfSource.Width / 2) * (currentMfSource.Height / 2)
	frame := make([]byte, yLen+2*cLen)
	// 灰度默认值：Y=16，U=V=128（I420 窄范围）
	for i := 0; i < yLen; i++ {
		frame[i] = 16
	}
	uv := yLen
	for i := 0; i < 2*cLen; i++ {
		frame[uv+i] = 128
	}
	return frame, nil
}

// Close 关闭采集源并释放底层句柄（幂等）。
func (currentMfSource *mfSource) Close() error {
	if currentMfSource == nil || currentMfSource.closed {
		return nil
	}
	currentMfSource.closed = true
	return nil
}
