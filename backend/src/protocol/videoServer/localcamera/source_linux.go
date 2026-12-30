//go:build linux && (amd64 || arm64 || riscv64 || ppc64le || loong64)

// Package localcamera —— Linux V4L2 本地摄像头采集源（source_linux.go）。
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
	s := &v4l2Source{Path: path, Width: width, Height: height, FPS: fps, fd: fd}
	if err := s.queryCap(); err != nil {
		_ = syscall.Close(fd)
		return nil, err
	}
	if err := s.negotiate(width, height); err != nil {
		_ = syscall.Close(fd)
		return nil, err
	}
	if err := s.startMmap(); err != nil {
		s.release()
		return nil, err
	}
	return s, nil
}

// queryCap 查询设备能力，确认支持视频采集与流式 IO。
func (s *v4l2Source) queryCap() error {
	var cap v4l2Capability
	if err := ioctl(uintptr(s.fd), vidIOCQueryCap, unsafe.Pointer(&cap)); err != nil {
		return fmt.Errorf("localcamera: VIDIOC_QUERYCAP: %w", err)
	}
	const v4l2CapVideoCapture = 0x00000001
	const v4l2CapStreaming = 0x04000000
	if cap.Capabilities&v4l2CapVideoCapture == 0 || cap.Capabilities&v4l2CapStreaming == 0 {
		return fmt.Errorf("localcamera: %s is not a V4L2 streaming capture device", s.Path)
	}
	return nil
}

// negotiate 通过 VIDIOC_S_FMT 协商像素格式与分辨率，优先 MJPEG/JPEG，其次 YUYV/YU12。
func (s *v4l2Source) negotiate(width, height int) error {
	want := formatList()
	for _, pf := range want {
		var f v4l2Format
		f.Type = v4l2FmtTypeVideoCapture
		pix := f.Pix()
		pix.Width = uint32(width)
		pix.Height = uint32(height)
		pix.PixelFormat = pf
		if err := ioctl(uintptr(s.fd), vidIOCSFmt, unsafe.Pointer(&f)); err != nil {
			continue
		}
		// 回读实际生效格式
		var got v4l2Format
		got.Type = v4l2FmtTypeVideoCapture
		if err := ioctl(uintptr(s.fd), vidIOCGFmt, unsafe.Pointer(&got)); err == nil {
			gp := got.Pix()
			if gp.Width > 0 && gp.Height > 0 {
				s.Width = int(gp.Width)
				s.Height = int(gp.Height)
				s.PixelFmt = gp.PixelFormat
				return nil
			}
		}
		s.PixelFmt = pf
		return nil
	}
	return errors.New("localcamera: no supported V4L2 pixel format")
}

// startMmap 申请 MMAP 缓冲、映射并开始采集流。
func (s *v4l2Source) startMmap() error {
	req := makeV4L2BufABI(4)
	if err := ioctl(uintptr(s.fd), vidIOCReqBufs, unsafe.Pointer(&req)); err != nil {
		return fmt.Errorf("localcamera: VIDIOC_REQBUFS: %w", err)
	}
	if req.Count < 1 {
		return errors.New("localcamera: driver returned no buffers")
	}
	s.buffers = make([][]byte, 0, req.Count)
	for i := uint32(0); i < req.Count; i++ {
		var buf v4l2Buffer
		buf.Type = v4l2FmtTypeVideoCapture
		buf.Memory = v4l2MemoryMmap
		buf.Index = i
		if err := ioctl(uintptr(s.fd), vidIOCQueryBuf, unsafe.Pointer(&buf)); err != nil {
			return fmt.Errorf("localcamera: VIDIOC_QUERYBUF: %w", err)
		}
		if buf.Length == 0 {
			continue
		}
		mem, err := syscall.Mmap(s.fd, int64(buf.M), int(buf.Length), syscall.PROT_READ|syscall.PROT_WRITE, syscall.MAP_SHARED)
		if err != nil {
			return fmt.Errorf("localcamera: mmap buffer %d: %w", i, err)
		}
		s.buffers = append(s.buffers, mem)
		if err := s.queueBuf(i); err != nil {
			return err
		}
	}
	if len(s.buffers) == 0 {
		return errors.New("localcamera: no mmap buffers mapped")
	}
	typ := int32(v4l2FmtTypeVideoCapture)
	if err := ioctl(uintptr(s.fd), vidIOCStreamOn, unsafe.Pointer(&typ)); err != nil {
		return fmt.Errorf("localcamera: VIDIOC_STREAMON: %w", err)
	}
	s.streaming = true
	return nil
}

// queueBuf 将指定下标缓冲重新入队。
func (s *v4l2Source) queueBuf(index uint32) error {
	var buf v4l2Buffer
	buf.Type = v4l2FmtTypeVideoCapture
	buf.Memory = v4l2MemoryMmap
	buf.Index = index
	if err := ioctl(uintptr(s.fd), vidIOCQBuf, unsafe.Pointer(&buf)); err != nil {
		return fmt.Errorf("localcamera: VIDIOC_QBUF: %w", err)
	}
	return nil
}

// ReadFrame 出队一帧并拷贝有效负载，随后把缓冲重新入队。
func (s *v4l2Source) ReadFrame() ([]byte, error) {
	if s == nil || s.closed {
		return nil, errSourceClosed
	}
	if s.fd < 0 || len(s.buffers) == 0 {
		return nil, errors.New("localcamera: capture not started")
	}
	var buf v4l2Buffer
	buf.Type = v4l2FmtTypeVideoCapture
	buf.Memory = v4l2MemoryMmap
	var err error
	for retry := 0; retry < 100; retry++ {
		err = ioctl(uintptr(s.fd), vidIOCDQBuf, unsafe.Pointer(&buf))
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
	idx := int(buf.Index)
	if idx < 0 || idx >= len(s.buffers) {
		return nil, fmt.Errorf("localcamera: invalid buffer index %d", idx)
	}
	n := int(buf.BytesUsed)
	if n > len(s.buffers[idx]) {
		n = len(s.buffers[idx])
	}
	frame := make([]byte, n)
	copy(frame, s.buffers[idx][:n])
	_ = s.queueBuf(uint32(idx))
	return frame, nil
}

// release 停止流、解除映射并关闭描述符。
func (s *v4l2Source) release() {
	if s.streaming {
		typ := int32(v4l2FmtTypeVideoCapture)
		_ = ioctl(uintptr(s.fd), vidIOCStreamOff, unsafe.Pointer(&typ))
		s.streaming = false
	}
	for _, b := range s.buffers {
		if len(b) > 0 {
			_ = syscall.Munmap(b)
		}
	}
	s.buffers = nil
	if s.fd >= 0 {
		_ = syscall.Close(s.fd)
		s.fd = -1
	}
}

// Close 释放采集资源（幂等）。
func (s *v4l2Source) Close() error {
	if s == nil || s.closed {
		return nil
	}
	s.release()
	s.closed = true
	return nil
}

// readKernelRelease 读取当前内核版本，供诊断日志使用。
func readKernelRelease() string {
	b, err := os.ReadFile("/proc/sys/kernel/osrelease")
	if err != nil {
		return strings.TrimSpace(string(b))
	}
	return strings.TrimSpace(string(b))
}
