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

func (v4L2Source *V4L2Source) ReadFrame(payloadBuffer []byte) (int, error) {
	return 0, errors.New("native: v4l2 source closed")
}

func (v4L2Source *V4L2Source) Close() {
	if v4L2Source == nil {
		return
	}
	v4L2Source.Width = 0
	v4L2Source.Height = 0
}
