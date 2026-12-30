// Package localcamera —— ISMServer 逆向还原（selector.go）。
package localcamera

import (
	"os"
	"path/filepath"
	"strings"
	"unsafe"
)

// VP8CodecData 描述一路 VP8 编码帧的尺寸信息（供推流管线读取分辨率）。
type VP8CodecData struct {
	w, h   int
	typ    string
	closed bool
}

// Width 返回帧宽度（像素）。
func (c *VP8CodecData) Width() int {
	if c == nil {
		return 0
	}
	return c.w
}

// Height 返回帧高度（像素）。
func (c *VP8CodecData) Height() int {
	if c == nil {
		return 0
	}
	return c.h
}

// Type 返回该编码数据对应的编码类型标识。
func (c *VP8CodecData) Type() string {
	if c == nil {
		return ""
	}
	if c.typ == "" {
		return "vp8"
	}
	return c.typ
}

// setDims 设置编码数据的分辨率与类型。
func (c *VP8CodecData) setDims(w, h int, typ string) {
	c.w, c.h, c.typ = w, h, typ
}

// DeviceInfo 描述一个本地摄像头设备。
type DeviceInfo struct {
	Path string
	Name string
}

// ListDevices 枚举当前平台可用的本地采集设备。
func ListDevices() []DeviceInfo {
	paths := platformListDevicesImpl()
	out := make([]DeviceInfo, 0, len(paths))
	for _, p := range paths {
		name := p
		if b, err := os.ReadFile(filepath.Join("/sys/class/video4linux", filepath.Base(p), "name")); err == nil {
			if n := strings.TrimSpace(string(b)); n != "" {
				name = n
			}
		}
		out = append(out, DeviceInfo{Path: p, Name: name})
	}
	return out
}

// LookupDevice 按设备路径或名称查找设备。
func LookupDevice(selector string) (DeviceInfo, bool) {
	for _, d := range ListDevices() {
		if d.Path == selector || d.Name == selector || filepath.Base(d.Path) == selector {
			return d, true
		}
	}
	return DeviceInfo{}, false
}

// OpenDevice 打开指定设备，返回可读取帧的采集源。
func OpenDevice(selector string, width, height, fps int) (*v4l2Source, error) {
	path := selector
	if !strings.HasPrefix(path, "/dev/") {
		if d, ok := LookupDevice(selector); ok {
			path = d.Path
		}
	}
	return platformOpenDevice(path, width, height, fps)
}

// ResolveSelector 将 selector 归一化为设备节点路径（找不到时原样返回）。
func ResolveSelector(selector string) string {
	if d, ok := LookupDevice(selector); ok {
		return d.Path
	}
	return selector
}

// SelectorFor 按稳定设备标识挑选设备节点。
func SelectorFor(id string) string {
	for _, d := range ListDevices() {
		if stableID(d.Path) == id || filepath.Base(d.Path) == id {
			return d.Path
		}
	}
	return ""
}

// C 字符串互操作辅助（纯 Go 实现，避免本地摄像头链路引入 cgo）。
func goString(p *byte) string {
	if p == nil {
		return ""
	}
	var out []byte
	for i := 0; i < 1<<20; i++ {
		c := *(*byte)(unsafe.Add(unsafe.Pointer(p), i))
		if c == 0 {
			break
		}
		out = append(out, c)
	}
	return string(out)
}

func goStringN(p *byte, n int) string {
	if p == nil || n <= 0 {
		return ""
	}
	return string(unsafe.Slice(p, n))
}

func cMalloc(n int) unsafe.Pointer {
	if n <= 0 {
		n = 1
	}
	b := make([]byte, n)
	return unsafe.Pointer(&b[0])
}

func cFree(p unsafe.Pointer) { _ = p }

// stableID 将设备路径归一化为稳定设备标识（去掉 /dev/ 前缀并将分隔符转为下划线）。
func stableID(path string) string {
	out := make([]byte, 0, len(path))
	for i := 0; i < len(path); i++ {
		c := path[i]
		if c == '/' {
			if len(out) > 0 && out[len(out)-1] != '_' {
				out = append(out, '_')
			}
			continue
		}
		out = append(out, c)
	}
	return string(out)
}
