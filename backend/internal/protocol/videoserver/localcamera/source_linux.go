//go:build linux && (amd64 || arm64 || riscv64 || ppc64le || loong64)

// Package localcamera —— Linux V4L2 本地摄像头采集源（Source_linux.go）。
package localcamera

import (
	"errors"
	"fmt"
	"os"
	"path/filepath"
	"sort"
	"strings"
	"syscall"
	"unsafe"
)

// v4l2Source 为 Linux V4L2 采集源实现（MMAP 流式采集）。
type v4l2Source struct {
	Path      string
	Width     int
	Height    int
	FPS       int
	PixelFmt  uint32
	fd        int
	buffers   [][]byte
	streaming bool
	closed    bool
}

// platformListDevices 枚举 /dev/video* 与 sysfs 名称，返回设备节点路径列表。
func platformListDevicesImpl() []string {
	entries, err := filepath.Glob("/dev/video*")
	if err != nil || len(entries) == 0 {
		return nil
	}
	sort.Strings(entries)
	return entries
}

// platformOpenDevice 打开 V4L2 设备，设置采集格式与 MMAP 缓冲并启动流。
func platformOpenDevice(path string, width, height, fps int) (*v4l2Source, error) {
	if path == "" {
		return nil, errors.New("localcamera: empty device path")
	}
	fd, err := syscall.Open(path, syscall.O_RDWR|syscall.O_NONBLOCK, 0)
	if err != nil {
		return nil, fmt.Errorf("localcamera: open %s: %w", path, err)
	}
	v4l2Source2 := &v4l2Source{Path: path, Width: width, Height: height, FPS: fps, fd: fd}
	if err := v4l2Source2.queryCap(); err != nil {
		_ = syscall.Close(fd)
		return nil, err
	}
	if err := v4l2Source2.negotiate(width, height); err != nil {
		_ = syscall.Close(fd)
		return nil, err
	}
	if err := v4l2Source2.startMmap(); err != nil {
		v4l2Source2.release()
		return nil, err
	}
	return v4l2Source2, nil
}

// queryCap 查询设备能力，确认支持视频采集与流式 IO。
func (v4l2Source2 *v4l2Source) queryCap() error {
	var cap v4l2Capability
	if err := ioctl(uintptr(v4l2Source2.fd), vidIOCQueryCap, unsafe.Pointer(&cap)); err != nil {
		return fmt.Errorf("localcamera: VIDIOC_QUERYCAP: %w", err)
	}
	const v4l2CapVideoCapture = 0x00000001
	const v4l2CapStreaming = 0x04000000
	if cap.Capabilities&v4l2CapVideoCapture == 0 || cap.Capabilities&v4l2CapStreaming == 0 {
		return fmt.Errorf("localcamera: %s is not a V4L2 streaming capture device", v4l2Source2.Path)
	}
	return nil
}

// negotiate 通过 VIDIOC_S_FMT 协商像素格式与分辨率，优先 MJPEG/JPEG，其次 YUYV/YU12。
func (v4l2Source2 *v4l2Source) negotiate(width, height int) error {
	want := formatList()
	for _, pf := range want {
		var v4l2Format2 v4l2Format
		v4l2Format2.Type = v4l2FmtTypeVideoCapture
		pix := v4l2Format2.Pix()
		pix.Width = uint32(width)
		pix.Height = uint32(height)
		pix.PixelFormat = pf
		if err := ioctl(uintptr(v4l2Source2.fd), vidIOCSFmt, unsafe.Pointer(&v4l2Format2)); err != nil {
			continue
		}
		// 回读实际生效格式
		var got v4l2Format
		got.Type = v4l2FmtTypeVideoCapture
		if err := ioctl(uintptr(v4l2Source2.fd), vidIOCGFmt, unsafe.Pointer(&got)); err == nil {
			gp := got.Pix()
			if gp.Width > 0 && gp.Height > 0 {
				v4l2Source2.Width = int(gp.Width)
				v4l2Source2.Height = int(gp.Height)
				v4l2Source2.PixelFmt = gp.PixelFormat
				return nil
			}
		}
		v4l2Source2.PixelFmt = pf
		return nil
	}
	return errors.New("localcamera: no supported V4L2 pixel format")
}

// startMmap 申请 MMAP 缓冲、映射并开始采集流。
func (v4l2Source2 *v4l2Source) startMmap() error {
	req := makeV4L2BufABI(4)
	if err := ioctl(uintptr(v4l2Source2.fd), vidIOCReqBufs, unsafe.Pointer(&req)); err != nil {
		return fmt.Errorf("localcamera: VIDIOC_REQBUFS: %w", err)
	}
	if req.Count < 1 {
		return errors.New("localcamera: driver returned no buffers")
	}
	v4l2Source2.buffers = make([][]byte, 0, req.Count)
	for i := uint32(0); i < req.Count; i++ {
		var payloadBuffer v4l2Buffer
		payloadBuffer.Type = v4l2FmtTypeVideoCapture
		payloadBuffer.Memory = v4l2MemoryMmap
		payloadBuffer.Index = i
		if err := ioctl(uintptr(v4l2Source2.fd), vidIOCQueryBuf, unsafe.Pointer(&payloadBuffer)); err != nil {
			return fmt.Errorf("localcamera: VIDIOC_QUERYBUF: %w", err)
		}
		if payloadBuffer.Length == 0 {
			continue
		}
		mem, err := syscall.Mmap(v4l2Source2.fd, int64(payloadBuffer.M), int(payloadBuffer.Length), syscall.PROT_READ|syscall.PROT_WRITE, syscall.MAP_SHARED)
		if err != nil {
			return fmt.Errorf("localcamera: mmap buffer %d: %w", i, err)
		}
		v4l2Source2.buffers = append(v4l2Source2.buffers, mem)
		if err := v4l2Source2.queueBuf(i); err != nil {
			return err
		}
	}
	if len(v4l2Source2.buffers) == 0 {
		return errors.New("localcamera: no mmap buffers mapped")
	}
	typ := int32(v4l2FmtTypeVideoCapture)
	if err := ioctl(uintptr(v4l2Source2.fd), vidIOCStreamOn, unsafe.Pointer(&typ)); err != nil {
		return fmt.Errorf("localcamera: VIDIOC_STREAMON: %w", err)
	}
	v4l2Source2.streaming = true
	return nil
}

// queueBuf 将指定下标缓冲重新入队。
func (v4l2Source2 *v4l2Source) queueBuf(itemIndex uint32) error {
	var payloadBuffer v4l2Buffer
	payloadBuffer.Type = v4l2FmtTypeVideoCapture
	payloadBuffer.Memory = v4l2MemoryMmap
	payloadBuffer.Index = itemIndex
	if err := ioctl(uintptr(v4l2Source2.fd), vidIOCQBuf, unsafe.Pointer(&payloadBuffer)); err != nil {
		return fmt.Errorf("localcamera: VIDIOC_QBUF: %w", err)
	}
	return nil
}

// ReadFrame 出队一帧并拷贝有效负载，随后把缓冲重新入队。
func (v4l2Source2 *v4l2Source) ReadFrame() ([]byte, error) {
	if v4l2Source2 == nil || v4l2Source2.closed {
		return nil, errSourceClosed
	}
	if v4l2Source2.fd < 0 || len(v4l2Source2.buffers) == 0 {
		return nil, errors.New("localcamera: capture not started")
	}
	var readBuffer v4l2Buffer
	readBuffer.Type = v4l2FmtTypeVideoCapture
	readBuffer.Memory = v4l2MemoryMmap
	var err error
	for retry := 0; retry < 100; retry++ {
		err = ioctl(uintptr(v4l2Source2.fd), vidIOCDQBuf, unsafe.Pointer(&readBuffer))
		if err == nil {
			break
		}
		if errors.Is(err, syscall.EAGAIN) {
			continue
		}
		return nil, fmt.Errorf("localcamera: VIDIOC_DQBUF: %w", err)
	}
	if err != nil {
		return nil, errors.New("localcamera: capture timeout")
	}
	frameIndex := int(readBuffer.Index)
	if frameIndex < 0 || frameIndex >= len(v4l2Source2.buffers) {
		return nil, fmt.Errorf("localcamera: invalid buffer index %d", frameIndex)
	}
	numberValue := int(readBuffer.BytesUsed)
	if numberValue > len(v4l2Source2.buffers[frameIndex]) {
		numberValue = len(v4l2Source2.buffers[frameIndex])
	}
	frame := make([]byte, numberValue)
	copy(frame, v4l2Source2.buffers[frameIndex][:numberValue])
	_ = v4l2Source2.queueBuf(uint32(frameIndex))
	return frame, nil
}

// release 停止流、解除映射并关闭描述符。
func (v4l2Source2 *v4l2Source) release() {
	if v4l2Source2.streaming {
		typ := int32(v4l2FmtTypeVideoCapture)
		_ = ioctl(uintptr(v4l2Source2.fd), vidIOCStreamOff, unsafe.Pointer(&typ))
		v4l2Source2.streaming = false
	}
	for _, releaseValue := range v4l2Source2.buffers {
		if len(releaseValue) > 0 {
			_ = syscall.Munmap(releaseValue)
		}
	}
	v4l2Source2.buffers = nil
	if v4l2Source2.fd >= 0 {
		_ = syscall.Close(v4l2Source2.fd)
		v4l2Source2.fd = -1
	}
}

// Close 释放采集资源（幂等）。
func (v4l2Source2 *v4l2Source) Close() error {
	if v4l2Source2 == nil || v4l2Source2.closed {
		return nil
	}
	v4l2Source2.release()
	v4l2Source2.closed = true
	return nil
}

// readKernelRelease 读取当前内核版本，供诊断日志使用。
func readKernelRelease() string {
	content, err := os.ReadFile("/proc/sys/kernel/osrelease")
	if err != nil {
		return strings.TrimSpace(string(content))
	}
	return strings.TrimSpace(string(content))
}
