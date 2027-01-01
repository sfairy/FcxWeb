package license

import (
	"encoding/hex"
	"encoding/json"
	"errors"
	"strings"
	"time"
)

// CreateDateLayout 为 active.dat 与 Store 授权码使用的创建时间格式。
const CreateDateLayout = "2006-01-02_15-04-05"

// ActiveLicense 对应 active.dat / AuthCode 解密后的 JSON 结构。
type ActiveLicense struct {
	ISMProtectedID    string `json:"ISMProtectedID"`
	CreateDate        string `json:"CreateDate"`
	IsBatch           int    `json:"IsBatch"`
	AuthorizationDays int    `json:"AuthorizationDays"`
	IsAuthLimit       int    `json:"IsAuthLimit"`
}

// EncryptActiveCode 把 ActiveLicense 序列化为 SM4-CBC(Hex) 授权串。
func EncryptActiveCode(license ActiveLicense) (string, error) {
	if strings.TrimSpace(license.ISMProtectedID) == "" {
		return "", errors.New("机器码不能为空")
	}
	if strings.TrimSpace(license.CreateDate) == "" {
		license.CreateDate = time.Now().Format(CreateDateLayout)
	}
	raw, err := json.Marshal(license)
	if err != nil {
		return "", err
	}
	encrypted, err := SM4CBCEncrypt(raw, ActiveSM4Key, ActiveSM4IV)
	if err != nil {
		return "", err
	}
	return hex.EncodeToString(encrypted), nil
}

// DecryptActiveBytes 解密 active.dat 的原始字节（Hex 文本或二进制密文）。
func DecryptActiveBytes(data []byte) (ActiveLicense, error) {
	var license ActiveLicense
	text := strings.TrimSpace(string(data))
	if text == "" {
		return license, ErrInvalidCipherText
	}
	cipherBytes, err := DecodeActiveCipher(text)
	if err != nil {
		// 兼容直接保存二进制密文的旧文件。
		cipherBytes = data
	}
	plain, err := SM4CBCDecrypt(cipherBytes, ActiveSM4Key, ActiveSM4IV)
	if err != nil {
		return license, wrapCipherErr("解密 active.dat 失败", err)
	}
	if err := json.Unmarshal(plain, &license); err != nil {
		return license, wrapCipherErr("解析 active.dat 失败", err)
	}
	license.ISMProtectedID = strings.TrimSpace(license.ISMProtectedID)
	if license.ISMProtectedID == "" {
		return license, errors.New("active.dat 缺少 ISMProtectedID")
	}
	return license, nil
}

// DecryptActiveCode 解密 Store 生成或 active.dat 保存的授权码字符串。
func DecryptActiveCode(code string) (ActiveLicense, error) {
	return DecryptActiveBytes([]byte(code))
}

// ParseCreateDate 解析授权创建时间。
func ParseCreateDate(text string) (time.Time, error) {
	text = strings.TrimSpace(text)
	if text == "" {
		return time.Time{}, errors.New("授权创建时间为空")
	}
	for _, layout := range []string{CreateDateLayout, "2006-01-02 15:04:05", time.RFC3339, "2006-01-02"} {
		if t, err := time.ParseInLocation(layout, text, time.Local); err == nil {
			return t, nil
		}
	}
	return time.Time{}, errors.New("授权创建时间格式错误: " + text)
}
