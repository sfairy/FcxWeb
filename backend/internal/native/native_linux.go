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

typedef struct fcxweb_h264_transcoder fcxweb_h264_transcoder;
fcxweb_h264_transcoder *fcxweb_h264_transcoder_new(int width, int height, int fps);
int fcxweb_h264_transcoder_transcode(fcxweb_h264_transcoder *t, const uint8_t *in, int in_len, uint8_t **out, int *out_len);
void fcxweb_h264_transcoder_free(fcxweb_h264_transcoder *t);

typedef struct fcxweb_vp8_encoder fcxweb_vp8_encoder;
fcxweb_vp8_encoder *fcxweb_vp8_encoder_new(int width, int height, int fps);
int fcxweb_vp8_encoder_encode(fcxweb_vp8_encoder *e, const uint8_t *i420, int len, uint8_t **out, int *out_len);
void fcxweb_vp8_encoder_free(fcxweb_vp8_encoder *e);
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
	mu          sync.Mutex
	heightValue *C.fcxweb_plug_host
}

// PlugOpen loads a plugin shared object.
func PlugOpen(path, recordID, config string) (*PluginHost, error) {
	cp := C.CString(path)
	ci := C.CString(recordID)
	cc := C.CString(config)
	defer C.free(unsafe.Pointer(cp))
	defer C.free(unsafe.Pointer(ci))
	defer C.free(unsafe.Pointer(cc))
	plugValue := C.plug_open(cp, ci, cc)
	if plugValue == nil {
		return nil, errors.New("native: plug_open failed: " + path)
	}
	return &PluginHost{heightValue: plugValue}, nil
}

func (pluginHost *PluginHost) ID() string {
	if pluginHost == nil || pluginHost.heightValue == nil {
		return ""
	}
	return C.GoString(C.plug_id_host(pluginHost.heightValue))
}

func (pluginHost *PluginHost) Describe() string {
	if pluginHost == nil || pluginHost.heightValue == nil {
		return ""
	}
	return C.GoString(C.plug_describe_host(pluginHost.heightValue))
}

func (pluginHost *PluginHost) Init(config []byte) error {
	if pluginHost == nil || pluginHost.heightValue == nil {
		return errors.New("native: plugin host closed")
	}
	var hostValue *C.uint8_t
	if len(config) > 0 {
		hostValue = (*C.uint8_t)(C.CBytes(config))
		defer C.free(unsafe.Pointer(hostValue))
	}
	if C.plug_init_host(pluginHost.heightValue, hostValue, C.int(len(config))) == nil {
		return errors.New("native: plug_init failed")
	}
	return nil
}

func (pluginHost *PluginHost) Step(in []byte) ([]byte, error) {
	if pluginHost == nil || pluginHost.heightValue == nil {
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
	var count C.int
	rc := C.plug_step_host(pluginHost.heightValue, inPtr, C.int(len(in)), (*C.uint8_t)(unsafe.Pointer(&out[0])), C.int(capn), &count)
	if rc != 0 {
		return nil, errors.New("native: plug_step failed")
	}
	return out[:count], nil
}

func (pluginHost *PluginHost) Notify(event, payload string) error {
	if pluginHost == nil || pluginHost.heightValue == nil {
		return errors.New("native: plugin host closed")
	}
	ce := C.CString(event)
	cp := C.CString(payload)
	defer C.free(unsafe.Pointer(ce))
	defer C.free(unsafe.Pointer(cp))
	if C.plug_notify_host(pluginHost.heightValue, ce, cp) != 0 {
		return errors.New("native: plug_notify failed")
	}
	return nil
}

func (pluginHost *PluginHost) Close() error {
	pluginHost.mu.Lock()
	defer pluginHost.mu.Unlock()
	if pluginHost.heightValue == nil {
		return nil
	}
	C.plug_close(pluginHost.heightValue)
	pluginHost.heightValue = nil
	return nil
}

// H264Transcoder wraps the x264/libvpx C bridge.
type H264Transcoder struct {
	mu              sync.Mutex
	transcoderValue *C.fcxweb_h264_transcoder
}

func NewH264Transcoder(width, height, fps int) (*H264Transcoder, error) {
	booleanFlag := C.fcxweb_h264_transcoder_new(C.int(width), C.int(height), C.int(fps))
	if booleanFlag == nil {
		return nil, errors.New("native: invalid h264 transcoder parameters")
	}
	return &H264Transcoder{transcoderValue: booleanFlag}, nil
}

func (h264Transcoder *H264Transcoder) Transcode(in []byte) ([]byte, error) {
	h264Transcoder.mu.Lock()
	defer h264Transcoder.mu.Unlock()
	if h264Transcoder.transcoderValue == nil {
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
	if C.fcxweb_h264_transcoder_transcode(h264Transcoder.transcoderValue, inPtr, C.int(len(in)), &outPtr, &outLen) != 0 {
		return nil, errors.New("native: transcode failed")
	}
	if outPtr == nil || outLen <= 0 {
		return nil, nil
	}
	defer C.free(unsafe.Pointer(outPtr))
	return C.GoBytes(unsafe.Pointer(outPtr), outLen), nil
}

func (h264Transcoder *H264Transcoder) Close() {
	h264Transcoder.mu.Lock()
	defer h264Transcoder.mu.Unlock()
	if h264Transcoder.transcoderValue != nil {
		C.fcxweb_h264_transcoder_free(h264Transcoder.transcoderValue)
		h264Transcoder.transcoderValue = nil
	}
}

// VP8Encoder wraps the libvpx C bridge.
type VP8Encoder struct {
	mu          sync.Mutex
	elementItem *C.fcxweb_vp8_encoder
}

func NewVP8Encoder(width, height, fps int) (*VP8Encoder, error) {
	booleanFlag := C.fcxweb_vp8_encoder_new(C.int(width), C.int(height), C.int(fps))
	if booleanFlag == nil {
		return nil, errors.New("native: invalid vp8 encoder parameters")
	}
	return &VP8Encoder{elementItem: booleanFlag}, nil
}

func (vP8Encoder *VP8Encoder) Encode(i420 []byte) ([]byte, error) {
	vP8Encoder.mu.Lock()
	defer vP8Encoder.mu.Unlock()
	if vP8Encoder.elementItem == nil {
		return nil, errors.New("native: encoder closed")
	}
	if len(i420) == 0 {
		return nil, nil
	}
	inPtr := (*C.uint8_t)(C.CBytes(i420))
	defer C.free(unsafe.Pointer(inPtr))
	var outPtr *C.uint8_t
	var outLen C.int
	if C.fcxweb_vp8_encoder_encode(vP8Encoder.elementItem, inPtr, C.int(len(i420)), &outPtr, &outLen) != 0 {
		return nil, errors.New("native: vp8 encode failed")
	}
	if outPtr == nil || outLen <= 0 {
		return nil, nil
	}
	defer C.free(unsafe.Pointer(outPtr))
	return C.GoBytes(unsafe.Pointer(outPtr), outLen), nil
}

func (vP8Encoder *VP8Encoder) Close() {
	vP8Encoder.mu.Lock()
	defer vP8Encoder.mu.Unlock()
	if vP8Encoder.elementItem != nil {
		C.fcxweb_vp8_encoder_free(vP8Encoder.elementItem)
		vP8Encoder.elementItem = nil
	}
}

// ErrNotSupportedOnPlatform is returned by stubbed native bridges.
var ErrNotSupportedOnPlatform = syscall.ENOSYS
