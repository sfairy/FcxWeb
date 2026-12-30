// Package localcamera —— ISMServer 逆向还原（selector.go）。
package localcamera

import (
	"os"
	"path/filepath"
	"strings"
)

// VP8CodecData 描述一路 VP8 编码帧的尺寸信息（供推流管线读取分辨率）。
type VP8CodecData struct {
	w, h   int
	typ    string
	closed bool
}

// Width 返回帧宽度（像素）。
func (vP8CodecData *VP8CodecData) Width() int {
	if vP8CodecData == nil {
		return 0
	}
	return vP8CodecData.w
}

// Height 返回帧高度（像素）。
func (vP8CodecData *VP8CodecData) Height() int {
	if vP8CodecData == nil {
		return 0
	}
	return vP8CodecData.h
}

// Type 返回该编码数据对应的编码类型标识。
func (vP8CodecData *VP8CodecData) Type() string {
	if vP8CodecData == nil {
		return ""
	}
	if vP8CodecData.typ == "" {
		return "vp8"
	}
	return vP8CodecData.typ
}

// setDims 设置编码数据的分辨率与类型。
func (vP8CodecData *VP8CodecData) setDims(count, count2 int, typ string) {
	vP8CodecData.w, vP8CodecData.h, vP8CodecData.typ = count, count2, typ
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
	for _, value := range paths {
		name := value
		if content, err := os.ReadFile(filepath.Join("/sys/class/video4linux", filepath.Base(value), "name")); err == nil {
			if text := strings.TrimSpace(string(content)); text != "" {
				name = text
			}
		}
		out = append(out, DeviceInfo{Path: value, Name: name})
	}
	return out
}

// LookupDevice 按设备路径或名称查找设备。
func LookupDevice(selector string) (DeviceInfo, bool) {
	for _, value := range ListDevices() {
		if value.Path == selector || value.Name == selector || filepath.Base(value.Path) == selector {
			return value, true
		}
	}
	return DeviceInfo{}, false
}

// OpenDevice 打开指定设备，返回可读取帧的采集源。
func OpenDevice(selector string, width, height, fps int) (*v4l2Source, error) {
	path := selector
	if !strings.HasPrefix(path, "/dev/") {
		if value, ok := LookupDevice(selector); ok {
			path = value.Path
		}
	}
	return platformOpenDevice(path, width, height, fps)
}

// ResolveSelector 将 selector 归一化为设备节点路径（找不到时原样返回）。
func ResolveSelector(selector string) string {
	if value, ok := LookupDevice(selector); ok {
		return value.Path
	}
	return selector
}

// SelectorFor 按稳定设备标识挑选设备节点。
func SelectorFor(id string) string {
	for _, value := range ListDevices() {
		if stableID(value.Path) == id || filepath.Base(value.Path) == id {
			return value.Path
		}
	}
	return ""
}

// stableID 将设备路径归一化为稳定设备标识（去掉 /dev/ 前缀并将分隔符转为下划线）。
func stableID(path string) string {
	out := make([]byte, 0, len(path))
	for i := 0; i < len(path); i++ {
		item := path[i]
		if item == '/' {
			if len(out) > 0 && out[len(out)-1] != '_' {
				out = append(out, '_')
			}
			continue
		}
		out = append(out, item)
	}
	return string(out)
}
