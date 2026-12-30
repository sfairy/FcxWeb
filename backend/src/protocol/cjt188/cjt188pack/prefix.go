// Package cjt188pack —— CJT188 帧前后缀（prefix.go）。
package cjt188pack

import "errors"

// Prefix 前缀编解码接口：TCP 透传时无前缀，串口模式需处理 68 起始/结束。
type Prefix interface {
	EncodePrefix(b []byte) []byte
	DecodePrefix(b []byte) ([]byte, error)
}

// DefaultPrefix 为默认前缀：CJT188 以 0x10 起始、0x16 结束，无需额外封装。
type DefaultPrefix struct{}

// EncodePrefix 原样返回（CJT188 自带定界符）。
func (DefaultPrefix) EncodePrefix(b []byte) []byte { return b }

// DecodePrefix 校验首尾定界符后去掉定界符返回中间内容。
func (DefaultPrefix) DecodePrefix(b []byte) ([]byte, error) {
	if len(b) < 2 {
		return nil, errors.New("cjt188: short prefix frame")
	}
	if b[0] != cjt188Start || b[len(b)-1] != cjt188End {
		return nil, errors.New("cjt188: invalid frame delimiter")
	}
	return b[1 : len(b)-1], nil
}
