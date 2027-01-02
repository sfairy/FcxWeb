package license

import (
	"crypto/ed25519"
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

// EncryptSignedActiveCode 生成带 Ed25519 签名信封的授权码字符串。
func EncryptSignedActiveCode(license ActiveLicense, privateKey ed25519.PrivateKey, keyID string) (string, error) {
	inner, err := EncryptActiveCode(license)
	if err != nil {
		return "", err
	}
	return SignEnvelope(KindActive, inner, privateKey, keyID)
}

// DecryptSignedActiveBytes 严格校验签名信封后解密 active.dat 内容。
func DecryptSignedActiveBytes(data []byte, keys map[string]ed25519.PublicKey) (ActiveLicense, error) {
	payload, err := VerifyEnvelope(KindActive, string(data), keys)
	if err != nil {
		return ActiveLicense{}, err
	}
	return DecryptActiveBytesLegacy([]byte(payload))
}

// DecryptSignedActiveCode 严格校验签名信封后解密授权码字符串。
func DecryptSignedActiveCode(code string, keys map[string]ed25519.PublicKey) (ActiveLicense, error) {
	return DecryptSignedActiveBytes([]byte(code), keys)
}

// DecryptActiveBytesCompat 兼容读取 active.dat / 授权码：
// 带签名信封时按 Ed25519 验签，旧版无签名 SM4-CBC(Hex) 内容直接解密。
func DecryptActiveBytesCompat(data []byte, keys map[string]ed25519.PublicKey) (ActiveLicense, error) {
	if strings.HasPrefix(strings.TrimSpace(string(data)), EnvelopePrefix+".") {
		return DecryptSignedActiveBytes(data, keys)
	}
	return DecryptActiveBytesLegacy(data)
}

// DecryptActiveCodeCompat 兼容读取授权码字符串（签名信封或无签名 Hex）。
func DecryptActiveCodeCompat(code string, keys map[string]ed25519.PublicKey) (ActiveLicense, error) {
	return DecryptActiveBytesCompat([]byte(code), keys)
}

// DecryptActiveBytesLegacy 解密旧版内层 active.dat 字节（Hex 或二进制密文），不验签。
func DecryptActiveBytesLegacy(data []byte) (ActiveLicense, error) {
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

// DecryptActiveCodeLegacy 解密旧版内层授权码字符串，不验签。
func DecryptActiveCodeLegacy(code string) (ActiveLicense, error) {
	return DecryptActiveBytesLegacy([]byte(code))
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
