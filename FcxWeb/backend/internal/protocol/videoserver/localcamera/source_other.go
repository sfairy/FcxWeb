//go:build !linux

// Package localcamera —— 非 Linux 平台的本地摄像头后端。
package localcamera

import "errors"

// ErrUnsupportedPlatform 表示当前平台没有可用的本地 V4L2 采集实现。
var ErrUnsupportedPlatform = errors.New("localcamera: local camera capture is only supported on Linux V4L2")

// v4l2Source 在非 Linux 平台提供不可用错误实现，保留统一接口。
type v4l2Source struct {
	Width  int
	Height int
	closed bool
}

// platformListDevicesImpl 在非 Linux 平台返回空设备列表。
func platformListDevicesImpl() []string { return nil }

// platformOpenDevice 在非 Linux 平台返回不支持错误。
func platformOpenDevice(path string, width, height, fps int) (*v4l2Source, error) {
	return nil, ErrUnsupportedPlatform
}

// ReadFrame 返回不支持错误。
func (v4l2Source2 *v4l2Source) ReadFrame() ([]byte, error) { return nil, ErrUnsupportedPlatform }

// Close 幂等关闭。
func (v4l2Source2 *v4l2Source) Close() error {
	if v4l2Source2 != nil {
		v4l2Source2.closed = true
	}
	return nil
}
