// Package videoanalysis —— ISMServer 逆向还原（rknn_offline.go）。
package videoanalysis

import (
	"bytes"
	"strings"
)

// inspectRknnHeaderOffline 离线解析 RKNN 模型头部，推断输入尺寸。
func inspectRknnHeaderOffline(b []byte) (int, bool) {
	if !checkRKNNFileMagic(b) {
		return 0, false
	}
	size, ok := rknnInputSizeFromHeader(b)
	if !ok {
		return 0, false
	}
	return size, true
}

// rknnInputSizeFromHeader 从 RKNN 头部字段中读取输入边长。
func rknnInputSizeFromHeader(b []byte) (int, bool) {
	// RKNN 头部：magic(4) version(4) ... 输入张量宽高位于固定偏移
	for _, off := range []int{16, 20, 24, 28} {
		if off+4 > len(b) {
			continue
		}
		v := int(b[off]) | int(b[off+1])<<8 | int(b[off+2])<<16 | int(b[off+3])<<24
		if v >= 32 && v <= 4096 && v&(v-1) == 0 {
			return v, true
		}
	}
	return 0, false
}

// offlineRknnInputSize 按文件名中的尺寸标识推断 RKNN 输入边长。
func offlineRknnInputSize(path string) int {
	name := lower(path)
	for _, s := range []int{640, 512, 416, 320, 224} {
		if contains(name, itoa(s)) {
			return s
		}
	}
	return DefaultInputSize
}

// lower 转小写
func lower(s string) string { return strings.ToLower(s) }

// contains 判断子串
func contains(s, sub string) bool { return strings.Contains(s, sub) }

// inferInputSizeFromBytes 从模型字节流中推断输入边长（ONNX / RKNN 通用）。
func inferInputSizeFromBytes(b []byte) int {
	if size, ok := rknnInputSizeFromHeader(b); ok {
		return size
	}
	for _, v := range []int{640, 512, 416, 320, 224} {
		if bytes.Contains(b, []byte(itoa(v))) {
			return v
		}
	}
	return DefaultInputSize
}
