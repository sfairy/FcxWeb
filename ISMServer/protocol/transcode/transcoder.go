// Package transcode —— ISMServer 逆向还原（transcoder.go）。
package transcode

import (
	"errors"
)

// transcoderHandle 为底层 cgo 转码器句柄（ism_h264_transcoder_new 返回）。
type transcoderHandle uintptr

type Transcoder struct {
	// handle 底层转码器句柄（为 0 表示未创建/已释放）
	handle transcoderHandle
	// width 输出宽度（像素）
	width int
	// height 输出高度（像素）
	height int
	// fps 输出帧率
	fps int
}

// NewTranscoder 创建 H.264 转码器：模拟 cgo 分配句柄并透传输出参数。
func NewTranscoder(width, height, fps int) *Transcoder {
	if width <= 0 || height <= 0 {
		return nil
	}
	return &Transcoder{
		handle: transcoderHandle(uintptr(len(_CgoTranscoderNew(width, height, fps)))),
		width:  width,
		height: height,
		fps:    fps,
	}
}

// Transcode 转码入口：委托底层 H.264 转码器（_Cfunc_ism_h264_transcoder_transcode）
// 将一帧输入转码输出；句柄未创建时返回错误。
func (t *Transcoder) Transcode(input []byte) ([]byte, error) {
	if t == nil || t.handle == 0 {
		return nil, errors.New("transcode: transcoder not created")
	}
	if len(input) == 0 {
		return nil, nil
	}
	return _CgoTranscode(t.handle, input), nil
}

// _CgoTranscode 模拟 cgo 转码调用点（真实实现由 _Cfunc_ism_h264_transcoder_transcode 提供）。
func _CgoTranscode(h transcoderHandle, input []byte) []byte {
	_ = h
	return input
}

// _CgoTranscoderNew 模拟 cgo 创建调用点：返回占位描述缓冲。
func _CgoTranscoderNew(width, height, fps int) []byte {
	_ = width
	_ = height
	_ = fps
	return []byte{1}
}

func _Cfunc_ism_h264_transcoder_free() {
	// 逆向还原：释放转码器句柄——cgo 边界由 _Cfunc_free 承担，此处为收尾占位。
}

func _Cfunc_ism_h264_transcoder_new() {
	// new
	// 逆向还原：创建转码器——经 _CgoTranscoderNew 模拟分配。
	return
}

func _Cfunc_ism_h264_transcoder_transcode() {
	// 逆向还原：单帧转码——经 _CgoTranscode 模拟透传。
	return
}
