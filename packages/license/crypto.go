// Package license 集中实现 FcxWeb 主项目与 FcxWeb-Store 共用的授权协议。
//
// 协议来自原 FcxWebServer 二进制还原：
//   - active.dat / AuthCode: Hex(SM4-CBC(PKCS7(JSON)))
//   - license.lic: Base64(AES-128-ECB(PKCS7(JSON)))
package license

import (
	"bytes"
	"crypto/aes"
	"crypto/cipher"
	"crypto/md5"
	"encoding/base64"
	"encoding/hex"
	"errors"
	"fmt"
	"strings"

	"github.com/tjfoc/gmsm/sm4"
)

const (
	// ActiveSM4Key / ActiveSM4IV 与 active.dat 真实样本一致。
	ActiveSM4Key = "eJ#fw@8ezaayeC#b"
	ActiveSM4IV  = "rewf*kNT2jh^5Gx8"

	// AuthSM4Key / AuthSM4IV 为旧版授权串回退密钥。
	AuthSM4Key = "cT5VN*9=G5V=C8z5"
	AuthSM4IV  = "pGLqPB*TGhC7R3j7"

	// AuthKeySM4IV 为授权密钥字段解密时使用的 IV。
	AuthKeySM4IV = "astafmq%deP49!uE"

	// OEMKey 为 license.lic 的 AES-128 密钥。
	OEMKey = "abcdsxyzhkj12345"
)

var (
	ErrInvalidCipherText = errors.New("授权密文格式错误")
	ErrInvalidPadding    = errors.New("授权密文填充非法")
)

// PKCS7Pad 使用 blockSize 对数据进行 PKCS#7 填充。
func PKCS7Pad(data []byte, blockSize int) []byte {
	if blockSize <= 0 {
		blockSize = aes.BlockSize
	}
	padding := blockSize - len(data)%blockSize
	return append(append([]byte(nil), data...), bytes.Repeat([]byte{byte(padding)}, padding)...)
}

// PKCS7Unpad 去除 PKCS#7 填充并校验填充合法性。
func PKCS7Unpad(data []byte, blockSize int) ([]byte, error) {
	if blockSize <= 0 {
		blockSize = aes.BlockSize
	}
	if len(data) == 0 || len(data)%blockSize != 0 {
		return nil, ErrInvalidPadding
	}
	pad := int(data[len(data)-1])
	if pad == 0 || pad > blockSize || pad > len(data) {
		return nil, ErrInvalidPadding
	}
	for _, b := range data[len(data)-pad:] {
		if int(b) != pad {
			return nil, ErrInvalidPadding
		}
	}
	return data[:len(data)-pad], nil
}

// SM4CBCEncrypt 对明文做 PKCS#7 填充后以 SM4-CBC 加密。
func SM4CBCEncrypt(plain []byte, key, iv string) ([]byte, error) {
	if len(key) != 16 || len(iv) != 16 {
		return nil, errors.New("SM4 密钥与 IV 必须为 16 字节")
	}
	block, err := sm4.NewCipher([]byte(key))
	if err != nil {
		return nil, err
	}
	padded := PKCS7Pad(plain, block.BlockSize())
	out := make([]byte, len(padded))
	cipher.NewCBCEncrypter(block, []byte(iv)).CryptBlocks(out, padded)
	return out, nil
}

// SM4CBCDecrypt 使用 SM4-CBC 解密并去除 PKCS#7 填充。
func SM4CBCDecrypt(payload []byte, key, iv string) ([]byte, error) {
	if len(key) != 16 || len(iv) != 16 {
		return nil, errors.New("SM4 密钥与 IV 必须为 16 字节")
	}
	if len(payload) == 0 || len(payload)%sm4.BlockSize != 0 {
		return nil, ErrInvalidCipherText
	}
	block, err := sm4.NewCipher([]byte(key))
	if err != nil {
		return nil, err
	}
	out := make([]byte, len(payload))
	cipher.NewCBCDecrypter(block, []byte(iv)).CryptBlocks(out, payload)
	return PKCS7Unpad(out, block.BlockSize())
}

// AESECBEncrypt 使用 AES-128-ECB + PKCS#7 加密。
func AESECBEncrypt(plain []byte, key string) ([]byte, error) {
	if len(key) != 16 {
		return nil, errors.New("AES-128 密钥必须为 16 字节")
	}
	block, err := aes.NewCipher([]byte(key))
	if err != nil {
		return nil, err
	}
	padded := PKCS7Pad(plain, block.BlockSize())
	out := make([]byte, len(padded))
	for offset := 0; offset < len(padded); offset += block.BlockSize() {
		block.Encrypt(out[offset:offset+block.BlockSize()], padded[offset:offset+block.BlockSize()])
	}
	return out, nil
}

// AESECBDecrypt 使用 AES-128-ECB 解密并去除 PKCS#7 填充。
func AESECBDecrypt(payload []byte, key string) ([]byte, error) {
	if len(key) != 16 {
		return nil, errors.New("AES-128 密钥必须为 16 字节")
	}
	if len(payload) == 0 || len(payload)%aes.BlockSize != 0 {
		return nil, ErrInvalidCipherText
	}
	block, err := aes.NewCipher([]byte(key))
	if err != nil {
		return nil, err
	}
	out := make([]byte, len(payload))
	for offset := 0; offset < len(payload); offset += block.BlockSize() {
		block.Decrypt(out[offset:offset+block.BlockSize()], payload[offset:offset+block.BlockSize()])
	}
	return PKCS7Unpad(out, block.BlockSize())
}

// DecodeActiveCipher 将 Hex/Base64 授权串解码为密文字节。
func DecodeActiveCipher(code string) ([]byte, error) {
	text := strings.TrimSpace(code)
	text = strings.Trim(text, `"`)
	text = strings.ReplaceAll(text, "\n", "")
	text = strings.ReplaceAll(text, "\r", "")
	text = strings.ReplaceAll(text, " ", "")
	if text == "" {
		return nil, ErrInvalidCipherText
	}
	if raw, err := hex.DecodeString(text); err == nil && len(raw) > 0 {
		return raw, nil
	}
	if raw, err := base64.StdEncoding.DecodeString(text); err == nil && len(raw) > 0 {
		return raw, nil
	}
	return nil, ErrInvalidCipherText
}

// DecryptLegacyAuthString 兼容旧版 AuthSM4 授权串（SM4-CBC）。
func DecryptLegacyAuthString(code string) (string, error) {
	raw, err := DecodeActiveCipher(code)
	if err != nil {
		return "", err
	}
	plain, err := SM4CBCDecrypt(raw, AuthSM4Key, AuthSM4IV)
	if err != nil {
		return "", err
	}
	return string(plain), nil
}

// MD5Upper 返回输入字符串 MD5 的大写十六进制表示。
func MD5Upper(text string) string {
	sum := md5.Sum([]byte(text))
	return strings.ToUpper(hex.EncodeToString(sum[:]))
}

// ShortMachineCode 按原 FcxWebServer 规则从 MD5 结果截取 [8:24]（16 位大写）。
func ShortMachineCode(md5Upper string) string {
	text := strings.ToUpper(strings.TrimSpace(md5Upper))
	if len(text) < 24 {
		return text
	}
	return text[8:24]
}

func wrapCipherErr(op string, err error) error {
	return fmt.Errorf("%s: %w", op, err)
}
