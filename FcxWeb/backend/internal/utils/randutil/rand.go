// Package randutil 提供安全随机字符串工具。
package randutil

import (
	"crypto/rand"
	"math/big"
	"strings"
)

// RandString 生成指定长度的随机小写字母数字串（用于生成 uuid 等）。
func RandString(count int) string {
	const charset = "abcdefghijklmnopqrstuvwxyz0123456789"
	var sb strings.Builder
	for i := 0; i < count; i++ {
		randIndex, err := rand.Int(rand.Reader, big.NewInt(int64(len(charset))))
		if err != nil {
			sb.WriteByte(charset[i%len(charset)])
			continue
		}
		sb.WriteByte(charset[randIndex.Int64()])
	}
	return sb.String()
}
