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

// V4L2Source is a Linux V4L2 capture handle (Source_linux.go + V4l2Format64.go).
type V4L2Source struct {
	sourceValue *C.ism_v4l2_source
	Width       int
	Height      int
}

func OpenV4L2(dev string, width, height, fps int) (*V4L2Source, error) {
	cd := C.CString(dev)
	defer C.free(unsafe.Pointer(cd))
	booleanFlag := C.ism_v4l2_open(cd, C.int(width), C.int(height), C.int(fps))
	if booleanFlag == nil {
		return nil, errors.New("native: v4l2 open failed: " + dev)
	}
	return &V4L2Source{sourceValue: booleanFlag, Width: width, Height: height}, nil
}

func (v4L2Source *V4L2Source) ReadFrame(payloadBuffer []byte) (int, error) {
	if v4L2Source == nil || v4L2Source.sourceValue == nil || len(payloadBuffer) == 0 {
		return 0, errors.New("native: v4l2 source closed")
	}
	booleanFlag := C.ism_v4l2_read_frame(v4L2Source.sourceValue, (*C.uint8_t)(unsafe.Pointer(&payloadBuffer[0])), C.int(len(payloadBuffer)))
	if booleanFlag < 0 {
		return 0, errors.New("native: v4l2 read failed")
	}
	return int(booleanFlag), nil
}

func (v4L2Source *V4L2Source) Close() {
	if v4L2Source != nil && v4L2Source.sourceValue != nil {
		C.ism_v4l2_close(v4L2Source.sourceValue)
		v4L2Source.sourceValue = nil
	}
}
