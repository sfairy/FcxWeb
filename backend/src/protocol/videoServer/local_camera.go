// Package videoServer —— ISMServer 逆向还原（local_camera.go）。
package videoServer

import (
	"fmt"
	"strconv"
	"strings"
)

// 本地摄像头流地址协议
const (
	localCameraScheme = "localcam"
	// 设备索引分隔符
	localCameraSep = ":"
)

// ListLocalCameras 枚举本机可用的摄像头，返回名称与本地流地址。
func ListLocalCameras() []LocalCamera {
	out := make([]LocalCamera, 0, 4)
	for i := 0; i < maxLocalCameraProbe; i++ {
		url := fmt.Sprintf("%s://%s%d", localCameraScheme, localCameraSep, i)
		cam, ok := parseLocalCameraURL(url)
		if !ok {
			continue
		}
		cam.Index = i
		out = append(out, cam)
	}
	return out
}

// LookupLocalCamera 按名称或索引查找本地摄像头；未命中返回 false。
func LookupLocalCamera(key string) (LocalCamera, bool) {
	if idx, err := strconv.Atoi(key); err == nil {
		cam, ok := parseLocalCameraURL(fmt.Sprintf("%s://%s%d", localCameraScheme, localCameraSep, idx))
		if ok {
			cam.Index = idx
			return cam, true
		}
		return LocalCamera{}, false
	}
	for _, cam := range ListLocalCameras() {
		if strings.EqualFold(cam.Name, key) {
			return cam, true
		}
	}
	return LocalCamera{}, false
}

// 探测的本地设备数量上限
const maxLocalCameraProbe = 4

// parseLocalCameraURL 解析 localcam:<index> 形式的本地摄像头地址。
func parseLocalCameraURL(url string) (LocalCamera, bool) {
	rest, ok := strings.CutPrefix(url, localCameraScheme+"://")
	if !ok {
		return LocalCamera{}, false
	}
	idxStr, _, ok := strings.Cut(rest, localCameraSep)
	if !ok {
		return LocalCamera{}, false
	}
	idx, err := strconv.Atoi(idxStr)
	if err != nil || idx < 0 {
		return LocalCamera{}, false
	}
	return LocalCamera{
		Name:  fmt.Sprintf("本地摄像头%d", idx),
		URL:   url,
		Index: idx,
	}, true
}
