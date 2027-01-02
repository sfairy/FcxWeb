package safepath

import (
	"os"
	"path/filepath"
	"testing"
)

func TestResolveRejectsTraversalAndSymlinkEscape(t *testing.T) {
	root := t.TempDir()
	outside := t.TempDir()
	if _, err := Resolve(root, "../outside.txt"); err == nil {
		t.Fatal("traversal must fail")
	}
	if _, err := Resolve(root, "/etc/passwd"); err == nil {
		t.Fatal("absolute path must fail")
	}
	if _, err := Resolve(root, "a/../../b"); err == nil {
		t.Fatal("nested traversal must fail")
	}
	if got, err := Resolve(root, "reports/2026/a.csv"); err != nil || got != filepath.Join(root, "reports", "2026", "a.csv") {
		t.Fatalf("safe path failed: %q %v", got, err)
	}
	if err := os.Symlink(outside, filepath.Join(root, "link")); err != nil {
		t.Skipf("symlink unavailable: %v", err)
	}
	if _, err := Resolve(root, "link/secret.txt"); err == nil {
		t.Fatal("symlink escape must fail")
	}
	secret := filepath.Join(outside, "secret.txt")
	if err := os.WriteFile(secret, []byte("x"), 0o600); err != nil {
		t.Fatal(err)
	}
	if _, err := ResolveExisting(root, "link/secret.txt"); err == nil {
		t.Fatal("existing symlink escape must fail")
	}
}
