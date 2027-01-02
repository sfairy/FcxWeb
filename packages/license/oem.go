package license

import (
	"crypto/aes"
	"crypto/ed25519"
	"encoding/base64"
	"encoding/json"
	"errors"
	"fmt"
	"regexp"
	"strings"
)

// OEMLicense 对应 license.lic 解密后的 OEM 品牌与授权 JSON。
type OEMLicense struct {
	AuthSecretContent string `json:"AuthSecretContent"`
	AuthSecretKey     string `json:"AuthSecretKey"`
	AuthCode          string `json:"AuthCode"`
	SystemName        string `json:"systemName"`
	SystemUrl         string `json:"systemUrl"`
	SystemDynamicUrl  string `json:"SystemDynamicUrl"`
	SystemAPPName     string `json:"SystemAPPName"`
	SystemCompany     string `json:"systemCompany"`
	Copyright         string `json:"copyright"`
	SystemLogo        string `json:"SystemLogo"`
	SystemLoginBg     string `json:"systemLoginBg"`
	SystemBg          string `json:"systemBg"`
}

// EncryptOEMLicense 生成 Base64(AES-128-ECB(PKCS7(JSON))) 的 license.lic 文本。
func EncryptOEMLicense(license OEMLicense) (string, error) {
	raw, err := json.Marshal(license)
	if err != nil {
		return "", err
	}
	encrypted, err := AESECBEncrypt(raw, OEMKey)
	if err != nil {
		return "", err
	}
	return base64.StdEncoding.EncodeToString(encrypted), nil
}

// EncryptSignedOEMLicense 生成带 Ed25519 签名信封的 license.lic 文本。
func EncryptSignedOEMLicense(license OEMLicense, privateKey ed25519.PrivateKey, keyID string) (string, error) {
	inner, err := EncryptOEMLicense(license)
	if err != nil {
		return "", err
	}
	return SignEnvelope(KindOEM, inner, privateKey, keyID)
}

// DecryptSignedOEMLicenseBytes 严格校验签名信封后解密 license.lic 内容。
func DecryptSignedOEMLicenseBytes(data []byte, keys map[string]ed25519.PublicKey) (OEMLicense, error) {
	payload, err := VerifyEnvelope(KindOEM, string(data), keys)
	if err != nil {
		return OEMLicense{}, err
	}
	return DecryptOEMLicenseBytesLegacy([]byte(payload))
}

// DecryptOEMLicenseBytesCompat 兼容读取 license.lic：
// 带签名信封时按 Ed25519 验签，旧版无签名加密格式（Base64 AES-128-ECB 或 JSON）直接解密。
func DecryptOEMLicenseBytesCompat(data []byte, keys map[string]ed25519.PublicKey) (OEMLicense, error) {
	if strings.HasPrefix(strings.TrimSpace(string(data)), EnvelopePrefix+".") {
		return DecryptSignedOEMLicenseBytes(data, keys)
	}
	return DecryptOEMLicenseBytesLegacy(data)
}

// DecryptSignedOEMLicense 严格校验签名信封后解密 license.lic 文本。
func DecryptSignedOEMLicense(text string, keys map[string]ed25519.PublicKey) (OEMLicense, error) {
	return DecryptSignedOEMLicenseBytes([]byte(text), keys)
}

// decryptLegacyCipherBytes 解密原始 AES-128-ECB 密文字节并解析为 OEMLicense。
func decryptLegacyCipherBytes(raw []byte) (OEMLicense, error) {
	var license OEMLicense
	plain, err := AESECBDecrypt(raw, OEMKey)
	if err != nil {
		return license, wrapCipherErr("解密 license.lic 失败", err)
	}
	if err := json.Unmarshal(plain, &license); err != nil {
		return license, wrapCipherErr("解析 license.lic 失败", err)
	}
	return license, nil
}

// DecryptOEMLicenseBytesLegacy 解密旧版内层 license.lic 内容，不验签。
// 支持 Base64 文本、JSON 文本，以及已经 Base64 解码后的原始密文字节。
func DecryptOEMLicenseBytesLegacy(data []byte) (OEMLicense, error) {
	var license OEMLicense
	// 直接传入原始密文字节（如上传接口先做 Base64 解码）时按二进制解密，
	// 不能先做空白裁剪，否则可能破坏密文。
	if len(data) > 0 && len(data)%aes.BlockSize == 0 {
		if parsed, err := decryptLegacyCipherBytes(data); err == nil {
			return parsed, nil
		}
	}
	text := strings.TrimSpace(string(data))
	text = strings.TrimPrefix(text, "\ufeff")
	text = strings.ReplaceAll(text, "\n", "")
	text = strings.ReplaceAll(text, "\r", "")
	text = strings.ReplaceAll(text, " ", "")
	if text == "" {
		return license, ErrInvalidCipherText
	}
	if strings.HasPrefix(text, "{") {
		if err := json.Unmarshal([]byte(text), &license); err != nil {
			return license, err
		}
		return license, nil
	}
	raw, err := base64.StdEncoding.DecodeString(text)
	if err != nil {
		if rawURL, urlErr := base64.RawStdEncoding.DecodeString(text); urlErr == nil {
			raw = rawURL
		} else {
			return license, ErrInvalidCipherText
		}
	}
	return decryptLegacyCipherBytes(raw)
}

// DecryptOEMLicenseLegacy 解密旧版内层 license.lic 文本，不验签。
func DecryptOEMLicenseLegacy(text string) (OEMLicense, error) {
	return DecryptOEMLicenseBytesLegacy([]byte(text))
}

const (
	// OEM 字段长度与图片体积上限，防止超大载荷写入数据库或签名文件。
	maxOEMSecretContentBytes = 4 << 20
	maxOEMSecretKeyBytes     = 256 << 10
	maxOEMAuthCodeBytes      = 64 << 10
	maxOEMShortFieldBytes    = 512
	maxOEMURLBytes           = 2048
	maxOEMCopyrightBytes     = 16 << 10
	maxOEMLogoBytes          = 2 << 20
	maxOEMBackgroundBytes    = 4 << 20
	maxOEMTotalBytes         = 12 << 20
)

var oemImageDataURLPattern = regexp.MustCompile(`(?i)^data:image/(png|jpe?g|webp|gif|svg\+xml);base64,`)

func validateOEMImageField(name, value string, maxBytes int) error {
	if len(value) > maxBytes {
		return fmt.Errorf("%s 超过大小限制（最大 %d KB）", name, maxBytes/1024)
	}
	trimmed := strings.TrimSpace(value)
	if trimmed == "" {
		return nil
	}
	lower := strings.ToLower(trimmed)
	if strings.HasPrefix(lower, "data:") && !oemImageDataURLPattern.MatchString(trimmed) {
		return fmt.Errorf("%s 仅支持 base64 图片 Data URL", name)
	}
	if strings.HasPrefix(lower, "javascript:") || strings.HasPrefix(lower, "vbscript:") {
		return fmt.Errorf("%s 包含非法链接协议", name)
	}
	return nil
}

// Validate 校验 OEM 授权文件的基本字段与大小上限，防止接受空壳/超大或恶意载荷。
func (o OEMLicense) Validate() error {
	if strings.TrimSpace(o.AuthCode) == "" &&
		strings.TrimSpace(o.AuthSecretContent) == "" &&
		strings.TrimSpace(o.AuthSecretKey) == "" &&
		strings.TrimSpace(o.SystemName) == "" {
		return errors.New("license.lic 缺少有效授权字段")
	}
	fields := []struct {
		name     string
		value    string
		maxBytes int
	}{
		{"AuthSecretContent", o.AuthSecretContent, maxOEMSecretContentBytes},
		{"AuthSecretKey", o.AuthSecretKey, maxOEMSecretKeyBytes},
		{"AuthCode", o.AuthCode, maxOEMAuthCodeBytes},
		{"SystemName", o.SystemName, maxOEMShortFieldBytes},
		{"SystemAPPName", o.SystemAPPName, maxOEMShortFieldBytes},
		{"SystemCompany", o.SystemCompany, maxOEMShortFieldBytes},
		{"systemUrl", o.SystemUrl, maxOEMURLBytes},
		{"SystemDynamicUrl", o.SystemDynamicUrl, maxOEMURLBytes},
		{"copyright", o.Copyright, maxOEMCopyrightBytes},
	}
	for _, field := range fields {
		if len(field.value) > field.maxBytes {
			return fmt.Errorf("%s 超过大小限制（最大 %d KB）", field.name, field.maxBytes/1024)
		}
	}
	if err := validateOEMImageField("SystemLogo", o.SystemLogo, maxOEMLogoBytes); err != nil {
		return err
	}
	if err := validateOEMImageField("systemLoginBg", o.SystemLoginBg, maxOEMBackgroundBytes); err != nil {
		return err
	}
	if err := validateOEMImageField("systemBg", o.SystemBg, maxOEMBackgroundBytes); err != nil {
		return err
	}
	total := len(o.AuthSecretContent) + len(o.AuthSecretKey) + len(o.AuthCode) +
		len(o.SystemName) + len(o.SystemUrl) + len(o.SystemDynamicUrl) + len(o.SystemAPPName) +
		len(o.SystemCompany) + len(o.Copyright) + len(o.SystemLogo) + len(o.SystemLoginBg) + len(o.SystemBg)
	if total > maxOEMTotalBytes {
		return fmt.Errorf("OEM 配置总大小超过限制（最大 %d MB）", maxOEMTotalBytes/(1<<20))
	}
	return nil
}
