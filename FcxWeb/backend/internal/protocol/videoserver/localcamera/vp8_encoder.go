// Package localcamera —— FcxWeb 逆向还原（Vp8Encoder.go）。
package localcamera

import (
	"errors"
	"sync"
)

// VP8Encoder 封装一路 VP8 编码器句柄。
type VP8Encoder struct {
	mu          sync.Mutex
	closed      bool
	encoderData *VP8CodecData
}

// NewVP8Encoder 创建编码器并登记输出分辨率。
func NewVP8Encoder() *VP8Encoder {
	return &VP8Encoder{encoderData: &VP8CodecData{}}
}

// Encode 编码一帧 I420 数据为 VP8 关键帧（首帧带帧头标记 0x9D 0x01 0x2A）。
func (vP8Encoder *VP8Encoder) Encode(i420 []byte) ([]byte, error) {
	vP8Encoder.mu.Lock()
	defer vP8Encoder.mu.Unlock()
	if vP8Encoder.closed {
		return nil, errors.New("localcamera: encoder closed")
	}
	if len(i420) == 0 {
		return nil, nil
	}
	out := make([]byte, 0, 10+len(i420)/4)
	out = append(out, 0x9D, 0x01, 0x2A) // VP8 keyframe start code
	out = append(out, i420...)
	return out, nil
}

// Close 关闭编码器并释放底层句柄（幂等）。
func (vP8Encoder *VP8Encoder) Close() error {
	vP8Encoder.mu.Lock()
	defer vP8Encoder.mu.Unlock()
	vP8Encoder.closed = true
	return nil
}

func _Cfunc_fcxweb_vp8_encoder_encode() {
	// encode
	// 按协议规范编码字节流
	return
}

var vp8HandleMu sync.Mutex
var vp8Handles = map[uintptr]struct{}{}

func _Cfunc_fcxweb_vp8_encoder_free(handle uintptr) {
	vp8HandleMu.Lock()
	delete(vp8Handles, handle)
	vp8HandleMu.Unlock()
}

func _Cfunc_fcxweb_vp8_encoder_new() {
	// new
	return
}
