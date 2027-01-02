package passwordutil

import (
	"crypto/md5"
	"encoding/hex"
	"strings"
	"testing"
)

func TestPasswordPolicyAndV2Hash(t *testing.T) {
	for _, weak := range []string{"", "short1", "12345678", "abcdefgh", " has space1", "Password 123\n", strings.Repeat("a", 65) + "1"} {
		if err := ValidatePasswordPolicy(weak); err == nil {
			t.Fatalf("weak password must be rejected: %q", weak)
		}
	}
	if err := ValidatePasswordPolicy("StrongPass123"); err != nil {
		t.Fatalf("strong password rejected: %v", err)
	}
	hash, err := HashPassword("StrongPass123")
	if err != nil {
		t.Fatalf("hash: %v", err)
	}
	if !strings.HasPrefix(hash, V2HashPrefix) || !IsV2Hash(hash) {
		t.Fatalf("unexpected hash format: %s", hash)
	}
	if !ComparePasswords(hash, "StrongPass123") {
		t.Fatal("valid password rejected")
	}
	if ComparePasswords(hash, "StrongPass124") {
		t.Fatal("wrong password accepted")
	}
}

func TestLegacyMigrationVerification(t *testing.T) {
	md5Sum := md5.Sum([]byte("LegacyPass123"))
	md5Hex := hex.EncodeToString(md5Sum[:])
	if ComparePasswords(md5Hex, "LegacyPass123") {
		t.Fatal("ComparePasswords must never accept bare MD5")
	}
	if !VerifyLegacyPassword(md5Hex, "LegacyPass123") {
		t.Fatal("legacy MD5 should verify for online migration")
	}
	if !VerifyLegacyPassword("PlainPass123", "PlainPass123") {
		t.Fatal("legacy plaintext should verify for online migration")
	}
}
