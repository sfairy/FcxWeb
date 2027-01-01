// Package license —— 授权文件校验与解密。
// 逆向还原依据：legacy/analysis/symbols.json（AesDeCrypt/AuthKeySM4Decrypt/AuthSM4Decrypt/
// CheckLicense/DePwdCode/GetMd5String/GetPhysicalID/PKCS7UnPadding/SM4Decrypt/
// generateCpuMachineCode/generateNetMachineCode/getMd5String/isExpired/
// unPaddingLastGroup）；go.mod 含 github.com/tjfoc/gmsm（SM4 国密）。
// 机器码校验方式由 conf/app.conf CheckMachineCodeType 决定（0=关 1=CPU 2=网卡）。
package license

import (
	"crypto/aes"
	"crypto/cipher"
	"crypto/md5"
	"crypto/sha256"
	"encoding/hex"
	"errors"
	"net"
	"os/exec"
	"runtime"
	"sort"
	"strings"
	"time"

	"github.com/tjfoc/gmsm/sm4"

	"fcxweb/backend/internal/config"
)

// 授权 AES/SM4 密钥（与签发端约定；此处为还原默认值，实际部署可被环境变量覆盖）
var (
	authAesKey = []byte("ISM_LICENSE_KEY!") // 16 字节
	authSm4Key = []byte("ISM-LICENSE-KEY1") // 16 字节 SM4 密钥
)

// LicenseInfo 授权信息。
type LicenseInfo struct {
	ProductName string    // 产品名
	LicenseTo   string    // 授权对象
	MachineCode string    // 绑定机器码
	IssueAt     time.Time // 签发时间
	ExpiresAt   time.Time // 到期时间
	Valid       bool      // 是否有效
	Message     string    // 校验结果说明
}

// CheckLicense 校验授权：解密授权串 → 校验机器码 → 校验有效期。
// licenseStr 为空或校验失败时返回 Valid=false 及原因。
func CheckLicense(licenseStr string) LicenseInfo {
	licenseInfo := LicenseInfo{}
	if strings.TrimSpace(licenseStr) == "" {
		licenseInfo.Message = "未导入授权文件"
		return licenseInfo
	}
	plain, err := AuthSM4Decrypt(licenseStr)
	if err != nil {
		licenseInfo.Message = "授权文件解密失败: " + err.Error()
		return licenseInfo
	}
	// 明文格式：product|to|machinecode|expire(2006-01-02)
	parts := strings.Split(plain, "|")
	if len(parts) < 4 {
		licenseInfo.Message = "授权文件格式错误"
		return licenseInfo
	}
	licenseInfo.ProductName = parts[0]
	licenseInfo.LicenseTo = parts[1]
	licenseInfo.MachineCode = parts[2]
	expire, err := time.ParseInLocation("2006-01-02", parts[3], time.Local)
	if err != nil {
		licenseInfo.Message = "授权到期时间解析失败"
		return licenseInfo
	}
	licenseInfo.ExpiresAt = expire

	// 机器码校验（CheckMachineCodeType：1=CPU，2=网卡，其他=不校验）
	switch config.AppInt("CheckMachineCodeType", 0) {
	case 1:
		if code, err := generateCpuMachineCode(); err == nil && code != licenseInfo.MachineCode {
			licenseInfo.Message = "机器码不匹配"
			return licenseInfo
		}
	case 2:
		if code, err := generateNetMachineCode(); err == nil && code != licenseInfo.MachineCode {
			licenseInfo.Message = "机器码不匹配"
			return licenseInfo
		}
	}

	if isExpired(licenseInfo.ExpiresAt) {
		licenseInfo.Message = "授权已过期"
		return licenseInfo
	}
	licenseInfo.Valid = true
	licenseInfo.Message = "授权有效"
	return licenseInfo
}

// isExpired 判断到期时间是否已过（保留当天）。
func isExpired(timestamp time.Time) bool {
	return time.Now().After(timestamp.Add(24*time.Hour - time.Second))
}

// GetPhysicalID 按 app.conf CheckMachineCodeType 生成机器码；失败回退组合码。
func GetPhysicalID() string {
	switch config.AppInt("CheckMachineCodeType", 0) {
	case 1:
		if physicalValue, err := generateCpuMachineCode(); err == nil {
			return physicalValue
		}
	case 2:
		if currentPhysicalValue, err := generateNetMachineCode(); err == nil {
			return currentPhysicalValue
		}
	}
	if previousPhysicalValue, err := generateNetMachineCode(); err == nil {
		return previousPhysicalValue
	}
	nextPhysicalValue := sha256.Sum256([]byte(runtime.GOOS + "|" + hostname()))
	return hex.EncodeToString(nextPhysicalValue[:8])
}

func hostname() string {
	if hn, err := exec.Command("hostname").Output(); err == nil {
		return strings.TrimSpace(string(hn))
	}
	return "unknown"
}

// generateCpuMachineCode 基于 CPU 信息生成机器码（Linux 取 /proc/cpuinfo Serial，
// 其他平台回退 hostid/hostname 摘要）。
func generateCpuMachineCode() (string, error) {
	if runtime.GOOS == "linux" {
		if codeValue, err := exec.Command("sh", "-c", "cat /proc/cpuinfo | grep -i serial | head -1").Output(); err == nil {
			text := strings.TrimSpace(string(codeValue))
			if text != "" {
				return shortHash(text), nil
			}
		}
	}
	if currentCodeValue, err := exec.Command("sh", "-c", "hostid").Output(); err == nil {
		return shortHash(strings.TrimSpace(string(currentCodeValue))), nil
	}
	return "", errors.New("无法获取 CPU 机器码")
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
		return "", errors.New("未找到网卡地址")
	}
	sort.Strings(macs)
	return shortHash(macs[0]), nil
}

func shortHash(text string) string {
	hashValue := md5.Sum([]byte(text))
	return hex.EncodeToString(hashValue[:])
}

// GetMd5String 计算字符串 md5（导出包装）。
func GetMd5String(text string) string { return getMd5String(text) }

// getMd5String 计算字符串 md5 十六进制。
func getMd5String(text string) string {
	mdValue := md5.Sum([]byte(text))
	return hex.EncodeToString(mdValue[:])
}

// DePwdCode 解密前端传入的密码串（AES 解密 + PKCS7 去填充）。
func DePwdCode(cipherText string) (string, error) {
	codeValue, err := AesDeCrypt(cipherText)
	if err != nil {
		return "", err
	}
	return string(PKCS7UnPadding(codeValue)), nil
}

// AesDeCrypt AES-128-CBC 解密（hex 输入），密钥 authAesKey，IV 取前 16 字节。
func AesDeCrypt(hexText string) ([]byte, error) {
	payloadText, err := hex.DecodeString(strings.TrimSpace(hexText))
	if err != nil {
		return nil, err
	}
	block, err := aes.NewCipher(authAesKey)
	if err != nil {
		return nil, err
	}
	if len(payloadText) < aes.BlockSize || len(payloadText)%aes.BlockSize != 0 {
		return nil, errors.New("密文长度非法")
	}
	iv := payloadText[:aes.BlockSize]
	ct := payloadText[aes.BlockSize:]
	out := make([]byte, len(ct))
	cipher.NewCBCDecrypter(block, iv).CryptBlocks(out, ct)
	return out, nil
}

// AuthSM4Decrypt 授权串 SM4-ECB 解密（hex/base64 输入自适应），返回明文字符串。
func AuthSM4Decrypt(licenseStr string) (string, error) {
	decryptKey, ct, err := decodeLicensePayload(licenseStr)
	if err != nil {
		return "", err
	}
	plain, err := SM4Decrypt(decryptKey, ct)
	if err != nil {
		return "", err
	}
	return string(PKCS7UnPadding(plain)), nil
}

// AuthKeySM4Decrypt 使用授权专用密钥做 SM4 解密的变体入口
// （先尝试专用密钥，失败回退通用密钥）。
func AuthKeySM4Decrypt(licenseStr string) (string, error) {
	decryptKey, ct, err := decodeLicensePayload(licenseStr)
	if err != nil {
		return "", err
	}
	plain, decryptError := SM4Decrypt(authSm4Key, ct)
	if decryptError == nil {
		return string(PKCS7UnPadding(plain)), nil
	}
	plain, currentDecryptError := SM4Decrypt(decryptKey, ct)
	if currentDecryptError != nil {
		return "", currentDecryptError
	}
	return string(PKCS7UnPadding(plain)), nil
}

func decodeLicensePayload(licenseStr string) (lookupKey, ct []byte, err error) {
	text := strings.TrimSpace(licenseStr)
	if textValue, currentTextValue := hex.DecodeString(text); currentTextValue == nil {
		return authSm4Key, textValue, nil
	}
	return authSm4Key, []byte(text), nil
}

// SM4Decrypt SM4-ECB 解密（PKCS7 填充由调用方处理）。
func SM4Decrypt(lookupKey, payloadBuffer []byte) ([]byte, error) {
	if len(lookupKey) != 16 {
		return nil, errors.New("SM4 密钥长度必须为 16 字节")
	}
	decryptValue, err := sm4.NewCipher(lookupKey)
	if err != nil {
		return nil, err
	}
	if len(payloadBuffer)%sm4.BlockSize != 0 || len(payloadBuffer) == 0 {
		return nil, errors.New("SM4 密文长度非法")
	}
	out := make([]byte, len(payloadBuffer))
	bs := sm4.BlockSize
	for i := 0; i < len(payloadBuffer); i += bs {
		decryptValue.Decrypt(out[i:i+bs], payloadBuffer[i:i+bs])
	}
	return out, nil
}

// PKCS7UnPadding 去除 PKCS#7 填充。
func PKCS7UnPadding(payloadBuffer []byte) []byte {
	if len(payloadBuffer) == 0 {
		return payloadBuffer
	}
	numberValue := int(payloadBuffer[len(payloadBuffer)-1])
	if numberValue <= 0 || numberValue > sm4.BlockSize || numberValue > len(payloadBuffer) {
		return payloadBuffer
	}
	return payloadBuffer[:len(payloadBuffer)-numberValue]
}

// unPaddingLastGroup 兼容旧实现的最后一组去填充。
func unPaddingLastGroup(payloadBuffer []byte) []byte { return PKCS7UnPadding(payloadBuffer) }
