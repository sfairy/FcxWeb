package controllers

import (
	"encoding/base64"
	"strings"
	"testing"

	shared "fcxweb/license"
)

func TestNormalizeLicensePayloadFormats(t *testing.T) {
	envelope := shared.EnvelopePrefix + ".oem.keyid.payload.signature"
	encoded := base64.StdEncoding.EncodeToString([]byte(envelope))

	cases := []struct {
		name string
		raw  string
	}{
		{"raw envelope", "  " + envelope + "\n"},
		{"json base64 payload", encoded},
		{"data url base64", "data:application/octet-stream;base64," + encoded},
		{"wrapped base64", encoded[:10] + "\n" + encoded[10:]},
	}
	for _, tc := range cases {
		got, err := normalizeLicensePayload([]byte(tc.raw))
		if err != nil {
			t.Fatalf("%s: unexpected error: %v", tc.name, err)
		}
		if strings.TrimSpace(string(got)) != envelope {
			t.Fatalf("%s: got %q want %q", tc.name, string(got), envelope)
		}
	}

	if _, err := normalizeLicensePayload([]byte("not a valid license payload !!!")); err == nil {
		t.Fatal("garbage payload must be rejected")
	}
	if _, err := normalizeLicensePayload([]byte("data:text/html;base64,PHNjcmlwdD4=")); err != nil {
		t.Fatalf("base64 data URL should decode before signature verification: %v", err)
	}
	if _, err := normalizeLicensePayload([]byte("data:text/plain,abc")); err == nil {
		t.Fatal("data URL without base64 marker must be rejected")
	}
	if _, err := normalizeLicensePayload([]byte("   ")); err == nil {
		t.Fatal("empty payload must be rejected")
	}
}

// 下载得到的旧版 license.lic（Base64 文本）经上传归一化后应能通过校验解密。
func TestNormalizeLegacyLicensePayloadDecrypts(t *testing.T) {
	want := shared.OEMLicense{AuthCode: "AUTH", SystemName: "FcxWeb", SystemCompany: "Fcx"}
	legacy, err := shared.EncryptOEMLicense(want)
	if err != nil {
		t.Fatalf("encrypt legacy license: %v", err)
	}
	data, err := normalizeLicensePayload([]byte(legacy))
	if err != nil {
		t.Fatalf("normalize legacy license: %v", err)
	}
	got, err := shared.DecryptOEMLicenseBytesCompat(data, nil)
	if err != nil {
		t.Fatalf("decrypt normalized legacy license: %v", err)
	}
	if got != want {
		t.Fatalf("decrypted mismatch: got %+v want %+v", got, want)
	}
}
