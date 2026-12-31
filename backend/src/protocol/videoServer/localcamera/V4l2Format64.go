//go:build linux && (amd64 || arm64 || riscv64 || ppc64le || loong64)

// Package localcamera —— 64 位 Linux V4L2 结构体布局与 ioctl 编解码。
package localcamera

import (
	"syscall"
	"unsafe"
)

// V4L2 四字符码构造：v4l2_fourcc(a,b,c,d)。
func v4l2FourCC(payloadData, currentPayloadData, previousPayloadData, nextPayloadData byte) uint32 {
	return uint32(payloadData) | uint32(currentPayloadData)<<8 | uint32(previousPayloadData)<<16 | uint32(nextPayloadData)<<24
}

const (
	v4l2PixFmtMjpeg         = uint32('M') | uint32('J')<<8 | uint32('P')<<16 | uint32('G')<<24
	v4l2PixFmtJpeg          = uint32('J') | uint32('P')<<8 | uint32('E')<<16 | uint32('G')<<24
	v4l2PixFmtYuyv          = uint32('Y') | uint32('U')<<8 | uint32('Y')<<16 | uint32('V')<<24
	v4l2PixFmtYu12          = uint32('Y') | uint32('U')<<8 | uint32('1')<<16 | uint32('2')<<24
	v4l2BufTypeVideoCapture = uint32(1)
	v4l2MemoryMmap          = uint32(1)
)

// v4l2PixFormat 对应 struct v4l2_pix_format。
type v4l2PixFormat struct {
	Width        uint32
	Height       uint32
	PixelFormat  uint32
	Field        uint32
	BytesPerLine uint32
	SizeImage    uint32
	Colorspace   uint32
	Priv         uint32
	Flags        uint32
	YcbcrEnc     uint32
	Quantization uint32
	XferFunc     uint32
}

// v4l2Format 对应 64 位 Linux 上的 struct v4l2_format（type + 200 字节联合体）。
type v4l2Format struct {
	Type uint32
	Fmt  [200]byte
}

// Pix 返回联合体中的 v4l2_pix_format 视图。
func (v4l2Format2 *v4l2Format) Pix() *v4l2PixFormat {
	return (*v4l2PixFormat)(unsafe.Pointer(&v4l2Format2.Fmt[0]))
}

// v4l2FmtTypeVideoCapture 为 V4L2_BUF_TYPE_VIDEO_CAPTURE。
const v4l2FmtTypeVideoCapture = 1

// v4l2RequestBuffers 对应 struct v4l2_requestbuffers。
type v4l2RequestBuffers struct {
	Count        uint32
	Type         uint32
	Memory       uint32
	Capabilities uint32
	Flags        uint32
}

// v4l2Buffer 对应 64 位 Linux 的 struct v4l2_buffer（含 timeval 与 union）。
type v4l2Buffer struct {
	Index     uint32
	Type      uint32
	BytesUsed uint32
	Flags     uint32
	Field     uint32
	Timestamp [16]byte // struct timeval
	Timecode  [16]byte
	Sequence  uint32
	Memory    uint32
	M         uint64 // union m (offset / userptr / planes / fd)
	Length    uint32
	Reserved2 uint32
	RequestFD uint32
}

// v4l2Capability 对应 struct v4l2_capability。
type v4l2Capability struct {
	Driver       [16]byte
	Card         [32]byte
	BusInfo      [32]byte
	Version      uint32
	Capabilities uint32
	DeviceCaps   uint32
	Reserved     [3]uint32
}

// ioc 按 Linux _IOC 宏计算 ioctl 号。
func ioc(dir, typ, nr, size uintptr) uintptr {
	return (dir << 30) | (typ << 8) | nr | (size << 16)
}

const (
	iocRead       = 2
	iocWrite      = 1
	iocRW         = 3
	v4l2IoctlBase = 'V'
)

var (
	vidIOCQueryCap  = ioc(iocRW, v4l2IoctlBase, 0, unsafe.Sizeof(v4l2Capability{}))
	vidIOCGFmt      = ioc(iocRW, v4l2IoctlBase, 4, unsafe.Sizeof(v4l2Format{}))
	vidIOCSFmt      = ioc(iocRW, v4l2IoctlBase, 5, unsafe.Sizeof(v4l2Format{}))
	vidIOCReqBufs   = ioc(iocRW, v4l2IoctlBase, 8, unsafe.Sizeof(v4l2RequestBuffers{}))
	vidIOCQueryBuf  = ioc(iocRW, v4l2IoctlBase, 9, unsafe.Sizeof(v4l2Buffer{}))
	vidIOCQBuf      = ioc(iocRW, v4l2IoctlBase, 15, unsafe.Sizeof(v4l2Buffer{}))
	vidIOCDQBuf     = ioc(iocRW, v4l2IoctlBase, 17, unsafe.Sizeof(v4l2Buffer{}))
	vidIOCStreamOn  = ioc(iocWrite, v4l2IoctlBase, 18, unsafe.Sizeof(int32(0)))
	vidIOCStreamOff = ioc(iocWrite, v4l2IoctlBase, 19, unsafe.Sizeof(int32(0)))
)

// ioctl 执行系统调用，EINTR 时重试。
func ioctl(fd uintptr, req uintptr, arg unsafe.Pointer) error {
	for {
		_, _, errno := syscall.Syscall(syscall.SYS_IOCTL, fd, req, uintptr(arg))
		if errno == syscall.EINTR {
			continue
		}
		if errno != 0 {
			return errno
		}
		return nil
	}
}

// makeV4L2BufABI 构造默认 MMAP 采集缓冲请求（4 缓冲）。
func makeV4L2BufABI(count uint32) v4l2RequestBuffers {
	if count == 0 {
		count = 4
	}
	return v4l2RequestBuffers{Count: count, Type: v4l2FmtTypeVideoCapture, Memory: v4l2MemoryMmap}
}

// cstr 读取固定长度 C 字符数组直到 NUL。
func cstr(payloadBuffer []byte) string {
	for i, cstrValue := range payloadBuffer {
		if cstrValue == 0 {
			return string(payloadBuffer[:i])
		}
	}
	return string(payloadBuffer)
}

// formatList 返回支持的像素格式列表。
func formatList() []uint32 {
	return []uint32{v4l2PixFmtMjpeg, v4l2PixFmtJpeg, v4l2PixFmtYuyv, v4l2PixFmtYu12}
}
