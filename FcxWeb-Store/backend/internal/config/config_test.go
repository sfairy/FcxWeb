package config

import (
	"os"
	"path/filepath"
	"testing"
)

func TestResolveFrontendDirSkipsViteSourceIndex(t *testing.T) {
	dir := t.TempDir()
	srcIndex := filepath.Join(dir, "index.html")
	if err := os.WriteFile(srcIndex, []byte(`<script type="module" src="/src/main.ts"></script>`), 0o644); err != nil {
		t.Fatal(err)
	}
	oldWD, err := os.Getwd()
	if err != nil {
		t.Fatal(err)
	}
	t.Cleanup(func() { _ = os.Chdir(oldWD) })
	if err := os.Chdir(dir); err != nil {
		t.Fatal(err)
	}
	if got := resolveFrontendDir(""); got != "" {
		t.Fatalf("resolveFrontendDir() = %q, want empty for Vite source index", got)
	}

	distDir := filepath.Join(dir, "dist")
	if err := os.MkdirAll(distDir, 0o755); err != nil {
		t.Fatal(err)
	}
	if err := os.WriteFile(filepath.Join(distDir, "index.html"), []byte(`<script type="module" src="/assets/app.js"></script>`), 0o644); err != nil {
		t.Fatal(err)
	}
	if got := resolveFrontendDir(""); got == "" {
		t.Fatal("resolveFrontendDir() should pick built dist directory")
	}
}
