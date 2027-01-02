package opcuapub

import (
	"os"
	"path/filepath"
	"testing"
)

func TestGenerateServerCertificateCreatesFiles(t *testing.T) {
	dir := t.TempDir()
	cert, key, err := generateServerCertificate(dir)
	if err != nil {
		t.Fatalf("generate cert failed: %v", err)
	}
	if cert == "" || key == "" {
		t.Fatal("cert/key paths must not be empty")
	}
	if _, err := os.Stat(cert); err != nil {
		t.Fatalf("cert file not created: %v", err)
	}
	if _, err := os.Stat(key); err != nil {
		t.Fatalf("key file not created: %v", err)
	}
	if filepath.Base(cert) != "own.cer" || filepath.Base(key) != "own.key" {
		t.Fatalf("unexpected cert names: %s %s", cert, key)
	}
}
