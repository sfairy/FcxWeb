package license

import (
	"crypto/ed25519"
	"crypto/rand"
	"errors"
	"os"
	"path/filepath"
	"testing"
)

func TestStrictSigningPolicy(t *testing.T) {
	t.Setenv("FCXWEB_LICENSE_ALLOW_LEGACY_UNSIGNED", "")
	_, priv, err := ed25519.GenerateKey(rand.Reader)
	if err != nil {
		t.Fatal(err)
	}
	keyID := KeyID(priv.Public().(ed25519.PublicKey))
	keys := map[string]ed25519.PublicKey{keyID: priv.Public().(ed25519.PublicKey)}

	active := ActiveLicense{ISMProtectedID: "ABCDEF0123456789", CreateDate: "2026-01-01", AuthorizationDays: 30, IsAuthLimit: 1}
	unsigned, err := EncryptActiveCode(active)
	if err != nil {
		t.Fatal(err)
	}
	if _, err := DecryptActiveCodePolicy(unsigned, keys); !errors.Is(err, ErrUnsignedEnvelope) {
		t.Fatalf("unsigned active code must be rejected in strict mode, got %v", err)
	}
	t.Setenv("FCXWEB_LICENSE_ALLOW_LEGACY_UNSIGNED", "1")
	decoded, err := DecryptActiveCodePolicy(unsigned, keys)
	if err != nil || decoded.ISMProtectedID != active.ISMProtectedID {
		t.Fatalf("legacy opt-in must decode unsigned code: %+v %v", decoded, err)
	}
	t.Setenv("FCXWEB_LICENSE_ALLOW_LEGACY_UNSIGNED", "")

	signed, err := EncryptSignedActiveCode(active, priv, keyID)
	if err != nil {
		t.Fatal(err)
	}
	if _, err := DecryptActiveCodePolicy(signed, keys); err != nil {
		t.Fatalf("signed active code rejected: %v", err)
	}
	tampered := signed[:len(signed)-1] + "x"
	if _, err := DecryptActiveCodePolicy(tampered, nil); err == nil {
		t.Fatal("tampered signed code without keys must fail")
	}

	oem := OEMLicense{AuthSecretContent: "c", AuthSecretKey: "k", AuthCode: "a", SystemName: "S", SystemCompany: "C", SystemAPPName: "A"}
	unsignedOEM, err := EncryptOEMLicense(oem)
	if err != nil {
		t.Fatal(err)
	}
	if _, err := DecryptOEMLicenseBytesPolicy([]byte(unsignedOEM), keys); !errors.Is(err, ErrUnsignedEnvelope) {
		t.Fatalf("unsigned license must be rejected in strict mode, got %v", err)
	}
	signedOEM, err := EncryptSignedOEMLicense(oem, priv, keyID)
	if err != nil {
		t.Fatal(err)
	}
	decodedOEM, err := DecryptOEMLicenseBytesPolicy([]byte(signedOEM), keys)
	if err != nil || decodedOEM.SystemName != oem.SystemName {
		t.Fatalf("signed license rejected: %+v %v", decodedOEM, err)
	}
}

func TestLoadOrCreateSigningKeyAndRotation(t *testing.T) {
	path := filepath.Join(t.TempDir(), "keys", "signing.pem")
	priv1, id1, err := LoadOrCreateSigningKey(path)
	if err != nil {
		t.Fatal(err)
	}
	if id1 == "" {
		t.Fatal("empty key id")
	}
	info, err := os.Stat(path)
	if err != nil {
		t.Fatal(err)
	}
	if info.Mode().Perm()&0o077 != 0 {
		t.Fatalf("private key permissions too open: %v", info.Mode().Perm())
	}
	priv2, id2, err := LoadOrCreateSigningKey(path)
	if err != nil || id1 != id2 || !priv1.Equal(priv2) {
		t.Fatalf("reload must reuse existing key: %v %s %s", err, id1, id2)
	}
	pub1 := priv1.Public().(ed25519.PublicKey)
	_, idNew, err := LoadOrCreateSigningKey(filepath.Join(t.TempDir(), "new.pem"))
	if err != nil {
		t.Fatal(err)
	}
	keys := map[string]ed25519.PublicKey{id1: pub1}
	code, err := EncryptSignedActiveCode(ActiveLicense{ISMProtectedID: "ABCDEF0123456789", CreateDate: "2026-01-01", AuthorizationDays: 30}, priv1, id1)
	if err != nil {
		t.Fatal(err)
	}
	// 密钥轮换后新密钥签发的授权不可被旧公钥验签，旧公钥仍可验旧授权。
	_, privNew, _ := ed25519.GenerateKey(rand.Reader)
	newCode, _ := EncryptSignedActiveCode(ActiveLicense{ISMProtectedID: "ABCDEF0123456789", CreateDate: "2026-01-01", AuthorizationDays: 30}, privNew, idNew)
	if _, err := DecryptActiveCodePolicy(newCode, keys); err == nil {
		t.Fatal("new key auth must not verify with old key only")
	}
	if _, err := DecryptActiveCodePolicy(code, keys); err != nil {
		t.Fatalf("old auth must still verify during rotation: %v", err)
	}
}
