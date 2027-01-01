// Package controllers —— AiConfig 按职责拆分的辅助实现。
package controllers

import (
	"crypto/md5"
	"crypto/rand"
	b64 "encoding/base64"
	"encoding/hex"
	"encoding/json"
	"fmt"
	"net"
	"os"
	"os/exec"
	"runtime"
	"sort"
	"strings"
	"time"

	"github.com/tjfoc/gmsm/sm4"
)

// CheckSum 计算文件 MD5（os.ReadFile + md5）。
func CheckSum(path string) (string, error) {
	content, err := os.ReadFile(path)
	if err != nil {
		return "", err
	}
	return md5Hex(content), nil
}

// IsAuthentication 检查授权是否有效（委托 license 包）。
func IsAuthentication() bool {
	return !licenseExpired()
}

// licenseExpired 读取授权文件并判断是否过期（复用 license.CheckLicense 语义）。
func licenseExpired() bool {
	content, err := os.ReadFile("conf/license.json")
	if err != nil {
		return true
	}
	var mapping map[string]interface{}
	if json.Unmarshal(content, &mapping) != nil {
		return true
	}
	exp, _ := mapping["expire"].(string)
	if exp == "" {
		return true
	}
	timestamp, err := time.Parse(time.RFC3339, exp)
	if err != nil {
		return true
	}
	return isExpired(timestamp)
}

// isExpired 判断时间是否已过期（保留当天）。
func isExpired(timestamp time.Time) bool {
	return time.Now().After(timestamp.Add(24*time.Hour - time.Second))
}

// SM4Decrypt SM4-ECB 解密（gmsm 实现；PKCS7 去填充由 unPaddingLastGroup 处理）。
func SM4Decrypt(lookupKey, payloadBuffer []byte) ([]byte, error) {
	if len(lookupKey) != 16 {
		return nil, fmt.Errorf("SM4 密钥长度必须为 16 字节")
	}
	decryptValue, err := sm4.NewCipher(lookupKey)
	if err != nil {
		return nil, err
	}
	if len(payloadBuffer) == 0 || len(payloadBuffer)%sm4.BlockSize != 0 {
		return nil, fmt.Errorf("SM4 密文长度非法")
	}
	out := make([]byte, len(payloadBuffer))
	bs := sm4.BlockSize
	for i := 0; i < len(payloadBuffer); i += bs {
		decryptValue.Decrypt(out[i:i+bs], payloadBuffer[i:i+bs])
	}
	return out, nil
}

// unPaddingLastGroup PKCS7 去填充（末组长度字节校验）。
func unPaddingLastGroup(payloadBuffer []byte) []byte {
	if len(payloadBuffer) == 0 {
		return payloadBuffer
	}
	numberValue := int(payloadBuffer[len(payloadBuffer)-1])
	if numberValue <= 0 || numberValue > sm4.BlockSize || numberValue > len(payloadBuffer) {
		return payloadBuffer
	}
	return payloadBuffer[:len(payloadBuffer)-numberValue]
}

// getMd5String 计算字符串 MD5 十六进制。
func getMd5String(text string) string { return md5Hex([]byte(text)) }

// md5Hex 计算字节切片 MD5 十六进制。
func md5Hex(payload []byte) string {
	hexValue := md5.Sum(payload)
	return hex.EncodeToString(hexValue[:])
}

// generateCpuMachineCode 基于 CPU 信息生成机器码（Linux /proc/cpuinfo Serial，回退 hostid）。
func generateCpuMachineCode() (string, error) {
	if runtime.GOOS == "linux" {
		if codeValue, err := exec.Command("sh", "-c", "cat /proc/cpuinfo | grep -i serial | head -1").Output(); err == nil {
			if text := strings.TrimSpace(string(codeValue)); text != "" {
				return getMd5String(text), nil
			}
		}
	}
	if currentCodeValue, err := exec.Command("sh", "-c", "hostid").Output(); err == nil {
		return getMd5String(strings.TrimSpace(string(currentCodeValue))), nil
	}
	return "", fmt.Errorf("无法获取 CPU 机器码")
}

// generateNetMachineCode 基于第一块非回环网卡 MAC 生成机器码。
func generateNetMachineCode() (string, error) {
	ifaces, err := net.Interfaces()
	if err != nil {
		return "", err
	}
	var macs []string
	for _, i := range ifaces {
		if i.Flags&net.FlagLoopback != 0 || len(i.HardwareAddr) == 0 {
			continue
		}
		macs = append(macs, i.HardwareAddr.String())
	}
	if len(macs) == 0 {
		return "", fmt.Errorf("未找到网卡地址")
	}
	sort.Strings(macs)
	return getMd5String(macs[0]), nil
}

// createBatch 生成批次号（时间戳 + 4 位随机）。
func createBatch() string {
	return fmt.Sprintf("B%s%04d", time.Now().Format("20060102150405"), time.Now().Nanosecond()%10000)
}

// decodeBase64Lenient 宽容 base64 解码（自动补 padding）。
func decodeBase64Lenient(text string) ([]byte, error) {
	text = strings.TrimSpace(text)
	if lenientValue := len(text) % 4; lenientValue != 0 {
		text += strings.Repeat("=", 4-lenientValue)
	}
	return b64.StdEncoding.DecodeString(text)
}

// encodeBase64Strict 标准 base64 编码。
func encodeBase64Strict(payload []byte) string { return b64.StdEncoding.EncodeToString(payload) }

// cryptoRandRead 读取加密随机字节（crypto/rand 包装）。
func cryptoRandRead(payload []byte) (int, error) { return rand.Read(payload) }
