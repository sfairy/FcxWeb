// Package videoServer —— ISMServer 逆向还原（LocalCamera.go）。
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
func LookupLocalCamera(lookupKey string) (LocalCamera, bool) {
	if cameraIndex, err := strconv.Atoi(lookupKey); err == nil {
		cam, ok := parseLocalCameraURL(fmt.Sprintf("%s://%s%d", localCameraScheme, localCameraSep, cameraIndex))
		if ok {
			cam.Index = cameraIndex
			return cam, true
		}
		return LocalCamera{}, false
	}
	for _, cam := range ListLocalCameras() {
		if strings.EqualFold(cam.Name, lookupKey) {
			return cam, true
		}
	}
	return LocalCamera{}, false
}

// 探测的本地设备数量上限
const maxLocalCameraProbe = 4

// parseLocalCameraURL 解析 localcam:<index> 形式的本地摄像头地址。
func parseLocalCameraURL(url string) (LocalCamera, bool) {
	rest, parseSucceeded := strings.CutPrefix(url, localCameraScheme+"://")
	if !parseSucceeded {
		return LocalCamera{}, false
	}
	idxStr, _, parseSucceeded := strings.Cut(rest, localCameraSep)
	if !parseSucceeded {
		return LocalCamera{}, false
	}
	urlIndex, err := strconv.Atoi(idxStr)
	if err != nil || urlIndex < 0 {
		return LocalCamera{}, false
	}
	return LocalCamera{
		Name:  fmt.Sprintf("本地摄像头%d", urlIndex),
		URL:   url,
		Index: urlIndex,
	}, true
}
