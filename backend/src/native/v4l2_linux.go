//go:build linux && cgo

package native

/*
#include <stdint.h>
#include <stdlib.h>
#include "csrc/v4l2_source.c"
typedef struct ism_v4l2_source ism_v4l2_source;
ism_v4l2_source *ism_v4l2_open(const char *dev, int width, int height, int fps);
int ism_v4l2_read_frame(ism_v4l2_source *s, uint8_t *out, int cap);
void ism_v4l2_close(ism_v4l2_source *s);
*/
import "C"

import (
	"errors"
	"unsafe"
)

// V4L2Source is a Linux V4L2 capture handle (source_linux.go + v4l2_format_64.go).
type V4L2Source struct {
	s      *C.ism_v4l2_source
	Width  int
	Height int
}

func OpenV4L2(dev string, width, height, fps int) (*V4L2Source, error) {
	cd := C.CString(dev)
	defer C.free(unsafe.Pointer(cd))
	value := C.ism_v4l2_open(cd, C.int(width), C.int(height), C.int(fps))
	if value == nil {
		return nil, errors.New("native: v4l2 open failed: " + dev)
	}
	return &V4L2Source{s: value, Width: width, Height: height}, nil
}

func (v4L2Source *V4L2Source) ReadFrame(buf []byte) (int, error) {
	if v4L2Source == nil || v4L2Source.s == nil || len(buf) == 0 {
		return 0, errors.New("native: v4l2 source closed")
	}
	value := C.ism_v4l2_read_frame(v4L2Source.s, (*C.uint8_t)(unsafe.Pointer(&buf[0])), C.int(len(buf)))
	if value < 0 {
		return 0, errors.New("native: v4l2 read failed")
	}
	return int(value), nil
}

func (v4L2Source *V4L2Source) Close() {
	if v4L2Source != nil && v4L2Source.s != nil {
		C.ism_v4l2_close(v4L2Source.s)
		v4L2Source.s = nil
	}
}
