// Package videoanalysis —— ISMServer 逆向还原（RknnOffline.go）。
package videoanalysis

import (
	"bytes"
	"strings"
)

// inspectRknnHeaderOffline 离线解析 RKNN 模型头部，推断输入尺寸。
func inspectRknnHeaderOffline(payload []byte) (int, bool) {
	if !checkRKNNFileMagic(payload) {
		return 0, false
	}
	size, ok := rknnInputSizeFromHeader(payload)
	if !ok {
		return 0, false
	}
	return size, true
}

// rknnInputSizeFromHeader 从 RKNN 头部字段中读取输入边长。
func rknnInputSizeFromHeader(payload []byte) (int, bool) {
	// RKNN 头部：magic(4) version(4) ... 输入张量宽高位于固定偏移
	for _, off := range []int{16, 20, 24, 28} {
		if off+4 > len(payload) {
			continue
		}
		headerValue := int(payload[off]) | int(payload[off+1])<<8 | int(payload[off+2])<<16 | int(payload[off+3])<<24
		if headerValue >= 32 && headerValue <= 4096 && headerValue&(headerValue-1) == 0 {
			return headerValue, true
		}
	}
	return 0, false
}

// offlineRknnInputSize 按文件名中的尺寸标识推断 RKNN 输入边长。
func offlineRknnInputSize(path string) int {
	sizeName := lower(path)
	for _, sizeCount := range []int{640, 512, 416, 320, 224} {
		if contains(sizeName, itoa(sizeCount)) {
			return sizeCount
		}
	}
	return DefaultInputSize
}

// lower 转小写
func lower(text string) string { return strings.ToLower(text) }

// contains 判断子串
func contains(text, sub string) bool { return strings.Contains(text, sub) }

// inferInputSizeFromBytes 从模型字节流中推断输入边长（ONNX / RKNN 通用）。
func inferInputSizeFromBytes(payload []byte) int {
	if size, ok := rknnInputSizeFromHeader(payload); ok {
		return size
	}
	for _, bytesCount := range []int{640, 512, 416, 320, 224} {
		if bytes.Contains(payload, []byte(itoa(bytesCount))) {
			return bytesCount
		}
	}
	return DefaultInputSize
}
