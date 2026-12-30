//go:build linux && cgo

// Package native holds the cgo bridges recovered from the original ELF's DWARF
// information: plugin_bridge.c, h264_transcoder.c, vp8_encoder.c and the Linux
// V4L2 camera source.  See csrc/ for the C implementations.
package native

/*
#cgo CFLAGS: -I${SRCDIR}/csrc
#cgo LDFLAGS: -ldl
#include <stdlib.h>
#include "csrc/plugin_bridge.h"
#include "csrc/plugin_bridge.c"
#include "csrc/h264_transcoder.c"
#include "csrc/vp8_encoder.c"

typedef struct ism_h264_transcoder ism_h264_transcoder;
ism_h264_transcoder *ism_h264_transcoder_new(int width, int height, int fps);
int ism_h264_transcoder_transcode(ism_h264_transcoder *t, const uint8_t *in, int in_len, uint8_t **out, int *out_len);
void ism_h264_transcoder_free(ism_h264_transcoder *t);

typedef struct ism_vp8_encoder ism_vp8_encoder;
ism_vp8_encoder *ism_vp8_encoder_new(int width, int height, int fps);
int ism_vp8_encoder_encode(ism_vp8_encoder *e, const uint8_t *i420, int len, uint8_t **out, int *out_len);
void ism_vp8_encoder_free(ism_vp8_encoder *e);
*/
import "C"

import (
	"errors"
	"sync"
	"syscall"
	"unsafe"
)

// PluginHost is the Go handle for an opened C plugin shared library.
type PluginHost struct {
	mu sync.Mutex
	h  *C.ism_plug_host
}

// PlugOpen loads a plugin shared object.
func PlugOpen(path, id, config string) (*PluginHost, error) {
	cp := C.CString(path)
	ci := C.CString(id)
	cc := C.CString(config)
	defer C.free(unsafe.Pointer(cp))
	defer C.free(unsafe.Pointer(ci))
	defer C.free(unsafe.Pointer(cc))
	h := C.plug_open(cp, ci, cc)
	if h == nil {
		return nil, errors.New("native: plug_open failed: " + path)
	}
	return &PluginHost{h: h}, nil
}

func (p *PluginHost) ID() string {
	if p == nil || p.h == nil {
		return ""
	}
	return C.GoString(C.plug_id_host(p.h))
}

func (p *PluginHost) Describe() string {
	if p == nil || p.h == nil {
		return ""
	}
	return C.GoString(C.plug_describe_host(p.h))
}

func (p *PluginHost) Init(config []byte) error {
	if p == nil || p.h == nil {
		return errors.New("native: plugin host closed")
	}
	var ptr *C.uint8_t
	if len(config) > 0 {
		ptr = (*C.uint8_t)(C.CBytes(config))
		defer C.free(unsafe.Pointer(ptr))
	}
	if C.plug_init_host(p.h, ptr, C.int(len(config))) == nil {
		return errors.New("native: plug_init failed")
	}
	return nil
}

func (p *PluginHost) Step(in []byte) ([]byte, error) {
	if p == nil || p.h == nil {
		return nil, errors.New("native: plugin host closed")
	}
	capn := len(in) * 4
	if capn < 4096 {
		capn = 4096
	}
	out := make([]byte, capn)
	var inPtr *C.uint8_t
	if len(in) > 0 {
		inPtr = (*C.uint8_t)(C.CBytes(in))
		defer C.free(unsafe.Pointer(inPtr))
	}
	var n C.int
	rc := C.plug_step_host(p.h, inPtr, C.int(len(in)), (*C.uint8_t)(unsafe.Pointer(&out[0])), C.int(capn), &n)
	if rc != 0 {
		return nil, errors.New("native: plug_step failed")
	}
	return out[:n], nil
}

func (p *PluginHost) Notify(event, payload string) error {
	if p == nil || p.h == nil {
		return errors.New("native: plugin host closed")
	}
	ce := C.CString(event)
	cp := C.CString(payload)
	defer C.free(unsafe.Pointer(ce))
	defer C.free(unsafe.Pointer(cp))
	if C.plug_notify_host(p.h, ce, cp) != 0 {
		return errors.New("native: plug_notify failed")
	}
	return nil
}

func (p *PluginHost) Close() error {
	p.mu.Lock()
	defer p.mu.Unlock()
	if p.h == nil {
		return nil
	}
	C.plug_close(p.h)
	p.h = nil
	return nil
}

// H264Transcoder wraps the x264/libvpx C bridge.
type H264Transcoder struct {
	mu sync.Mutex
	t  *C.ism_h264_transcoder
}

func NewH264Transcoder(width, height, fps int) (*H264Transcoder, error) {
	t := C.ism_h264_transcoder_new(C.int(width), C.int(height), C.int(fps))
	if t == nil {
		return nil, errors.New("native: invalid h264 transcoder parameters")
	}
	return &H264Transcoder{t: t}, nil
}

func (t *H264Transcoder) Transcode(in []byte) ([]byte, error) {
	t.mu.Lock()
	defer t.mu.Unlock()
	if t.t == nil {
		return nil, errors.New("native: transcoder closed")
	}
	if len(in) == 0 {
		return nil, nil
	}
	var inPtr *C.uint8_t
	inPtr = (*C.uint8_t)(C.CBytes(in))
	defer C.free(unsafe.Pointer(inPtr))
	var outPtr *C.uint8_t
	var outLen C.int
	if C.ism_h264_transcoder_transcode(t.t, inPtr, C.int(len(in)), &outPtr, &outLen) != 0 {
		return nil, errors.New("native: transcode failed")
	}
	if outPtr == nil || outLen <= 0 {
		return nil, nil
	}
	defer C.free(unsafe.Pointer(outPtr))
	return C.GoBytes(unsafe.Pointer(outPtr), outLen), nil
}

func (t *H264Transcoder) Close() {
	t.mu.Lock()
	defer t.mu.Unlock()
	if t.t != nil {
		C.ism_h264_transcoder_free(t.t)
		t.t = nil
	}
}

// VP8Encoder wraps the libvpx C bridge.
type VP8Encoder struct {
	mu sync.Mutex
	e  *C.ism_vp8_encoder
}

func NewVP8Encoder(width, height, fps int) (*VP8Encoder, error) {
	e := C.ism_vp8_encoder_new(C.int(width), C.int(height), C.int(fps))
	if e == nil {
		return nil, errors.New("native: invalid vp8 encoder parameters")
	}
	return &VP8Encoder{e: e}, nil
}

func (e *VP8Encoder) Encode(i420 []byte) ([]byte, error) {
	e.mu.Lock()
	defer e.mu.Unlock()
	if e.e == nil {
		return nil, errors.New("native: encoder closed")
	}
	if len(i420) == 0 {
		return nil, nil
	}
	inPtr := (*C.uint8_t)(C.CBytes(i420))
	defer C.free(unsafe.Pointer(inPtr))
	var outPtr *C.uint8_t
	var outLen C.int
	if C.ism_vp8_encoder_encode(e.e, inPtr, C.int(len(i420)), &outPtr, &outLen) != 0 {
		return nil, errors.New("native: vp8 encode failed")
	}
	if outPtr == nil || outLen <= 0 {
		return nil, nil
	}
	defer C.free(unsafe.Pointer(outPtr))
	return C.GoBytes(unsafe.Pointer(outPtr), outLen), nil
}

func (e *VP8Encoder) Close() {
	e.mu.Lock()
	defer e.mu.Unlock()
	if e.e != nil {
		C.ism_vp8_encoder_free(e.e)
		e.e = nil
	}
}

// ErrNotSupportedOnPlatform is returned by stubbed native bridges.
var ErrNotSupportedOnPlatform = syscall.ENOSYS
