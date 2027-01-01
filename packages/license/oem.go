package license

import (
	"encoding/base64"
	"encoding/json"
	"errors"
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

// DecryptOEMLicenseBytes 解密 license.lic 原始内容，兼容带换行的 Base64 与裸 Base64。
func DecryptOEMLicenseBytes(data []byte) (OEMLicense, error) {
	var license OEMLicense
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
	plain, err := AESECBDecrypt(raw, OEMKey)
	if err != nil {
		return license, wrapCipherErr("解密 license.lic 失败", err)
	}
	if err := json.Unmarshal(plain, &license); err != nil {
		return license, wrapCipherErr("解析 license.lic 失败", err)
	}
	return license, nil
}

// DecryptOEMLicense 解密 license.lic 文本。
func DecryptOEMLicense(text string) (OEMLicense, error) {
	return DecryptOEMLicenseBytes([]byte(text))
}

// Validate 校验 OEM 授权文件的基本字段，防止接受空壳文件。
func (o OEMLicense) Validate() error {
	if strings.TrimSpace(o.AuthCode) == "" &&
		strings.TrimSpace(o.AuthSecretContent) == "" &&
		strings.TrimSpace(o.AuthSecretKey) == "" &&
		strings.TrimSpace(o.SystemName) == "" {
		return errors.New("license.lic 缺少有效授权字段")
	}
	return nil
}
