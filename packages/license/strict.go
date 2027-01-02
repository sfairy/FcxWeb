package license

import (
	"crypto/ed25519"
	"os"
	"strings"
)

// AllowLegacyUnsigned 兼容开关：仅在升级期显式设置 FCXWEB_LICENSE_ALLOW_LEGACY_UNSIGNED=1/true
// 时才允许读取旧版无签名格式的 active.dat / license.lic。
// 默认严格模式：必须带受信 Ed25519 签名信封。
func AllowLegacyUnsigned() bool {
	value := strings.ToLower(strings.TrimSpace(os.Getenv("FCXWEB_LICENSE_ALLOW_LEGACY_UNSIGNED")))
	switch value {
	case "1", "true", "yes", "on":
		return true
	}
	return false
}

// StrictSigningEnabled 返回当前是否处于严格签名模式（默认开启）。
func StrictSigningEnabled() bool { return !AllowLegacyUnsigned() }

// DecryptActiveBytesPolicy 按当前签名策略读取 active.dat / 授权码：
// 带签名信封时强制 Ed25519 验签；无签名旧格式仅在显式开启兼容开关时允许。
func DecryptActiveBytesPolicy(data []byte, keys map[string]ed25519.PublicKey) (ActiveLicense, error) {
	trimmed := strings.TrimSpace(string(data))
	if strings.HasPrefix(trimmed, EnvelopePrefix+".") {
		return DecryptSignedActiveBytes(data, keys)
	}
	if AllowLegacyUnsigned() {
		return DecryptActiveBytesLegacy(data)
	}
	return ActiveLicense{}, ErrUnsignedEnvelope
}

// DecryptActiveCodePolicy 按当前签名策略读取授权码字符串。
func DecryptActiveCodePolicy(code string, keys map[string]ed25519.PublicKey) (ActiveLicense, error) {
	return DecryptActiveBytesPolicy([]byte(code), keys)
}

// DecryptOEMLicenseBytesPolicy 按当前签名策略读取 license.lic：
// 带签名信封时强制 Ed25519 验签；无签名旧格式仅在显式开启兼容开关时允许。
func DecryptOEMLicenseBytesPolicy(data []byte, keys map[string]ed25519.PublicKey) (OEMLicense, error) {
	trimmed := strings.TrimSpace(string(data))
	if strings.HasPrefix(trimmed, EnvelopePrefix+".") {
		return DecryptSignedOEMLicenseBytes(data, keys)
	}
	if AllowLegacyUnsigned() {
		return DecryptOEMLicenseBytesLegacy(data)
	}
	return OEMLicense{}, ErrUnsignedEnvelope
}
