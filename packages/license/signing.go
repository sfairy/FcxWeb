package license

import (
	"crypto/ed25519"
	"crypto/rand"
	"crypto/sha256"
	"crypto/x509"
	"encoding/base64"
	"encoding/hex"
	"encoding/pem"
	"errors"
	"fmt"
	"os"
	"path/filepath"
	"strings"
)

// EnvelopePrefix 是版本化签名信封的固定前缀。
const EnvelopePrefix = "FCXLSIG1"

// EnvelopeAlgEd25519 是当前唯一支持的签名算法标识。
const EnvelopeAlgEd25519 = "ed25519"

// 签名信封承载的业务类型。
const (
	KindActive = "active"
	KindOEM    = "oem"
)

var (
	// ErrUnsignedEnvelope 表示提供的授权内容不是严格模式的签名信封。
	ErrUnsignedEnvelope = errors.New("授权文件缺少签名信封（旧版无签名格式已拒绝）")
	// ErrBadSignature 表示签名校验失败。
	ErrBadSignature = errors.New("授权签名校验失败")
	// ErrUnknownKey 表示信封中的 key_id 不在受信任公钥集合中。
	ErrUnknownKey = errors.New("授权签名密钥不受信任")
	// ErrWrongKind 表示信封业务类型不匹配（active/oem 混用）。
	ErrWrongKind = errors.New("授权信封类型不匹配")
)

// KeyID 计算 Ed25519 公钥的短 key_id（SHA-256 前 16 位十六进制）。
func KeyID(publicKey ed25519.PublicKey) string {
	sum := sha256.Sum256(publicKey)
	return hex.EncodeToString(sum[:8])
}

// LoadPrivateKey 从 PEM 文件加载 Ed25519 私钥。
func LoadPrivateKey(path string) (ed25519.PrivateKey, string, error) {
	raw, err := os.ReadFile(path)
	if err != nil {
		return nil, "", err
	}
	block, _ := pem.Decode(raw)
	if block == nil {
		return nil, "", errors.New("私钥文件不是合法 PEM")
	}
	var parsed interface{}
	if key, err := x509.ParsePKCS8PrivateKey(block.Bytes); err == nil {
		parsed = key
	} else if key2, err2 := x509.ParsePKCS1PrivateKey(block.Bytes); err2 == nil {
		parsed = key2
	} else {
		return nil, "", fmt.Errorf("解析私钥失败: %w", err)
	}
	privateKey, ok := parsed.(ed25519.PrivateKey)
	if !ok {
		return nil, "", errors.New("私钥不是 Ed25519 类型")
	}
	publicKey := privateKey.Public().(ed25519.PublicKey)
	return privateKey, KeyID(publicKey), nil
}

// LoadPublicKey 从 PEM 文件加载 Ed25519 公钥。
func LoadPublicKey(path string) (ed25519.PublicKey, string, error) {
	raw, err := os.ReadFile(path)
	if err != nil {
		return nil, "", err
	}
	block, _ := pem.Decode(raw)
	if block == nil {
		return nil, "", errors.New("公钥文件不是合法 PEM")
	}
	publicKey, err := ParsePublicKeyDER(block.Bytes)
	if err != nil {
		return nil, "", err
	}
	return publicKey, KeyID(publicKey), nil
}

// ParsePublicKeyPEM 解析 PEM 文本中的 Ed25519 公钥。
func ParsePublicKeyPEM(text string) (ed25519.PublicKey, string, error) {
	block, _ := pem.Decode([]byte(text))
	if block == nil {
		return nil, "", errors.New("公钥内容不是合法 PEM")
	}
	key, err := ParsePublicKeyDER(block.Bytes)
	if err != nil {
		return nil, "", err
	}
	return key, KeyID(key), nil
}

// ParsePublicKeyDER 解析 PKIX DER 编码的 Ed25519 公钥。
func ParsePublicKeyDER(der []byte) (ed25519.PublicKey, error) {
	parsed, err := x509.ParsePKIXPublicKey(der)
	if err != nil {
		return nil, err
	}
	publicKey, ok := parsed.(ed25519.PublicKey)
	if !ok {
		return nil, errors.New("公钥不是 Ed25519 类型")
	}
	return publicKey, nil
}

// EncodePublicKeyPEM 输出标准 PKIX PEM 文本。
func EncodePublicKeyPEM(publicKey ed25519.PublicKey) (string, error) {
	der, err := x509.MarshalPKIXPublicKey(publicKey)
	if err != nil {
		return "", err
	}
	return string(pem.EncodeToMemory(&pem.Block{Type: "PUBLIC KEY", Bytes: der})), nil
}

// EncodePrivateKeyPEM 输出 PKCS#8 PEM 文本。
func EncodePrivateKeyPEM(privateKey ed25519.PrivateKey) (string, error) {
	der, err := x509.MarshalPKCS8PrivateKey(privateKey)
	if err != nil {
		return "", err
	}
	return string(pem.EncodeToMemory(&pem.Block{Type: "PRIVATE KEY", Bytes: der})), nil
}

// LoadOrCreateSigningKey 读取签名私钥文件，不存在时创建新的 Ed25519 密钥对。
// 私钥文件以 0600 写入，同目录下的 <base>.pub.pem 保存公钥便于分发。
func LoadOrCreateSigningKey(keyPath string) (ed25519.PrivateKey, string, error) {
	if privateKey, keyID, err := LoadPrivateKey(keyPath); err == nil {
		return privateKey, keyID, nil
	} else if !os.IsNotExist(err) {
		return nil, "", err
	}
	publicKey, privateKey, err := ed25519.GenerateKey(rand.Reader)
	if err != nil {
		return nil, "", err
	}
	if err := os.MkdirAll(filepath.Dir(keyPath), 0o700); err != nil {
		return nil, "", err
	}
	privatePEM, err := EncodePrivateKeyPEM(privateKey)
	if err != nil {
		return nil, "", err
	}
	if err := os.WriteFile(keyPath, []byte(privatePEM), 0o600); err != nil {
		return nil, "", err
	}
	publicPEM, err := EncodePublicKeyPEM(publicKey)
	if err != nil {
		return nil, "", err
	}
	publicPath := strings.TrimSuffix(keyPath, filepath.Ext(keyPath)) + ".pub.pem"
	_ = os.WriteFile(publicPath, []byte(publicPEM), 0o644)
	return privateKey, KeyID(publicKey), nil
}

// SignEnvelope 生成签名信封文本：FCXLSIG1.<kind>.<key_id>.<payload_b64>.<sig_b64>。
func SignEnvelope(kind, payload string, privateKey ed25519.PrivateKey, keyID string) (string, error) {
	if kind != KindActive && kind != KindOEM {
		return "", fmt.Errorf("未知授权信封类型: %s", kind)
	}
	if len(privateKey) != ed25519.PrivateKeySize {
		return "", errors.New("私钥无效")
	}
	if keyID == "" {
		keyID = KeyID(privateKey.Public().(ed25519.PublicKey))
	}
	payloadB64 := base64.RawURLEncoding.EncodeToString([]byte(payload))
	message := envelopeSigningMessage(kind, keyID, payloadB64)
	signature := ed25519.Sign(privateKey, []byte(message))
	return strings.Join([]string{EnvelopePrefix, kind, keyID, payloadB64, base64.RawURLEncoding.EncodeToString(signature)}, "."), nil
}

// VerifyEnvelope 校验签名信封并返回内层载荷文本；keys 为 key_id → 公钥。
func VerifyEnvelope(expectedKind, text string, keys map[string]ed25519.PublicKey) (string, error) {
	text = strings.TrimSpace(text)
	if !strings.HasPrefix(text, EnvelopePrefix+".") {
		return "", ErrUnsignedEnvelope
	}
	parts := strings.Split(text, ".")
	if len(parts) != 5 || parts[0] != EnvelopePrefix {
		return "", ErrUnsignedEnvelope
	}
	kind, keyID, payloadB64, sigB64 := parts[1], parts[2], parts[3], parts[4]
	if expectedKind != "" && kind != expectedKind {
		return "", ErrWrongKind
	}
	publicKey, ok := keys[keyID]
	if !ok || len(publicKey) != ed25519.PublicKeySize {
		return "", ErrUnknownKey
	}
	signature, err := base64.RawURLEncoding.DecodeString(sigB64)
	if err != nil || len(signature) != ed25519.SignatureSize {
		return "", ErrBadSignature
	}
	message := envelopeSigningMessage(kind, keyID, payloadB64)
	if !ed25519.Verify(publicKey, []byte(message), signature) {
		return "", ErrBadSignature
	}
	payload, err := base64.RawURLEncoding.DecodeString(payloadB64)
	if err != nil {
		return "", ErrUnsignedEnvelope
	}
	return string(payload), nil
}

func envelopeSigningMessage(kind, keyID, payloadB64 string) string {
	return EnvelopePrefix + "\n" + EnvelopeAlgEd25519 + "\n" + kind + "\n" + keyID + "\n" + payloadB64
}

// KeysFromPEM 将多份 PEM 公钥整理为 key_id → 公钥映射。
func KeysFromPEM(pems ...string) (map[string]ed25519.PublicKey, error) {
	keys := map[string]ed25519.PublicKey{}
	for _, item := range pems {
		item = strings.TrimSpace(item)
		if item == "" {
			continue
		}
		publicKey, keyID, err := ParsePublicKeyPEM(item)
		if err != nil {
			return nil, err
		}
		keys[keyID] = publicKey
	}
	return keys, nil
}

// LoadPublicKeys 从若干 PEM 文件路径加载公钥集合（不存在的文件跳过）。
func LoadPublicKeys(paths ...string) (map[string]ed25519.PublicKey, error) {
	keys := map[string]ed25519.PublicKey{}
	for _, path := range paths {
		path = strings.TrimSpace(path)
		if path == "" {
			continue
		}
		publicKey, keyID, err := LoadPublicKey(path)
		if err != nil {
			if os.IsNotExist(err) {
				continue
			}
			return nil, err
		}
		keys[keyID] = publicKey
	}
	return keys, nil
}
