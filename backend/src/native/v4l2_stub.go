//go:build !linux || !cgo

package native

import "errors"

type V4L2Source struct {
	Width  int
	Height int
}

func OpenV4L2(dev string, width, height, fps int) (*V4L2Source, error) {
	return nil, errors.New("native: v4l2 capture requires linux + cgo: " + dev)
}

func (v *V4L2Source) ReadFrame(buf []byte) (int, error) {
	return 0, errors.New("native: v4l2 source closed")
}

func (v *V4L2Source) Close() {
	if v == nil {
		return
	}
	v.Width = 0
	v.Height = 0
}
