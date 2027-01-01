// Package transcode —— ISMServer 逆向还原（Transcoder.go）。
//
// H.264 转码器封装：Linux+cgo 构建委托 native 包中的 libx264 桥接，
// 其他平台返回明确的不可用错误，不再透传伪转码结果。
package transcode

import (
	"errors"
	"sync"

	"fcxweb/backend/internal/native"
)

// transcoderHandle 为底层转码器句柄标识。
type transcoderHandle uintptr

type Transcoder struct {
	// handle 底层转码器句柄（为 0 表示未创建/已释放）
	handle transcoderHandle
	// native 底层 libx264 桥接实例
	native *native.H264Transcoder
	// width 输出宽度（像素）
	width int
	// height 输出高度（像素）
	height int
	// fps 输出帧率
	fps int
}

var (
	transcodeHandleMu sync.Mutex
	transcodeHandles  = map[transcoderHandle]*Transcoder{}
	nextTranscodeID   transcoderHandle
)

// NewTranscoder 创建 H.264 转码器：优先通过 native 桥接分配真实句柄；
// 平台不支持时返回带参数的对象，Transcode 将返回明确的错误。
func NewTranscoder(width, height, fps int) *Transcoder {
	if width <= 0 || height <= 0 {
		return nil
	}
	transcoder := &Transcoder{width: width, height: height, fps: fps}
	if nt, err := native.NewH264Transcoder(width, height, fps); err == nil {
		transcoder.native = nt
	}
	transcodeHandleMu.Lock()
	nextTranscodeID++
	transcoder.handle = nextTranscodeID
	transcodeHandles[transcoder.handle] = transcoder
	transcodeHandleMu.Unlock()
	return transcoder
}

// Transcode 转码入口：委托底层 H.264 转码器将一帧 I420 输入转码为 Annex-B 输出；
// 句柄未创建或平台不支持时返回错误。
func (transcoder *Transcoder) Transcode(input []byte) ([]byte, error) {
	if transcoder == nil || transcoder.handle == 0 {
		return nil, errors.New("transcode: transcoder not created")
	}
	if len(input) == 0 {
		return nil, nil
	}
	if transcoder.native == nil {
		return nil, errors.New("transcode: native h264 transcoder unavailable on this platform/build (requires linux + cgo and x264)")
	}
	return transcoder.native.Transcode(input)
}

// Close 释放转码器及其原生句柄（幂等）。
func (transcoder *Transcoder) Close() {
	if transcoder == nil {
		return
	}
	transcodeHandleMu.Lock()
	if transcoder.native != nil {
		transcoder.native.Close()
		transcoder.native = nil
	}
	delete(transcodeHandles, transcoder.handle)
	transcoder.handle = 0
	transcodeHandleMu.Unlock()
}

// _Cfunc_ism_h264_transcoder_new 创建转码器并返回句柄标识。
func _Cfunc_ism_h264_transcoder_new(width, height, fps int) uintptr {
	transcoderValue := NewTranscoder(width, height, fps)
	if transcoderValue == nil {
		return 0
	}
	return uintptr(transcoderValue.handle)
}

// _Cfunc_ism_h264_transcoder_transcode 按句柄执行单帧转码。
func _Cfunc_ism_h264_transcoder_transcode(handle uintptr, input []byte) ([]byte, error) {
	transcodeHandleMu.Lock()
	transcodeItem := transcodeHandles[transcoderHandle(handle)]
	transcodeHandleMu.Unlock()
	if transcodeItem == nil {
		return nil, errors.New("transcode: invalid transcoder handle")
	}
	return transcodeItem.Transcode(input)
}

// _Cfunc_ism_h264_transcoder_free 释放指定句柄的转码器。
func _Cfunc_ism_h264_transcoder_free(handle uintptr) {
	transcodeHandleMu.Lock()
	freeItem := transcodeHandles[transcoderHandle(handle)]
	delete(transcodeHandles, transcoderHandle(handle))
	transcodeHandleMu.Unlock()
	if freeItem != nil && freeItem.native != nil {
		freeItem.native.Close()
		freeItem.native = nil
	}
}
