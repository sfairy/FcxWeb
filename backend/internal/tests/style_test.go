package tests

import (
	"os"
	"path/filepath"
	"regexp"
	"strings"
	"testing"
)

// TestBackendStyleGate enforces the refactored backend conventions:
//   - all Go files use lowercase snake_case names;
//   - module path is fcxweb/backend and Go >= 1.27.5;
//   - no legacy ISMServer module imports or backend/src paths remain.
func TestBackendStyleGate(t *testing.T) {
	root, err := filepath.Abs("../..")
	if err != nil {
		t.Fatal(err)
	}
	lowerSnake := regexp.MustCompile(`^[a-z][a-z0-9_]*\.go$`)
	var bad []string
	err = filepath.Walk(root, func(path string, info os.FileInfo, walkErr error) error {
		if walkErr != nil {
			return walkErr
		}
		if info.IsDir() {
			if info.Name() == "vendorBin" || info.Name() == "node_modules" || info.Name() == "sys_script" {
				return filepath.SkipDir
			}
			return nil
		}
		if strings.HasSuffix(path, ".go") && !lowerSnake.MatchString(info.Name()) {
			rel, _ := filepath.Rel(root, path)
			bad = append(bad, rel)
		}
		return nil
	})
	if err != nil {
		t.Fatal(err)
	}
	if len(bad) > 0 {
		t.Fatalf("non snake_case Go files: %v", bad)
	}
	modBytes, err := os.ReadFile(filepath.Join(root, "go.mod"))
	if err != nil {
		t.Fatal(err)
	}
	mod := string(modBytes)
	if !strings.Contains(mod, "module fcxweb/backend") {
		t.Fatalf("go.mod module must be fcxweb/backend")
	}
	if !strings.Contains(mod, "go 1.27.5") {
		t.Fatalf("go.mod must target go 1.27.5")
	}
	if strings.Contains(mod, "ISMServer") {
		t.Fatalf("go.mod still references ISMServer")
	}
	for _, dir := range []string{"cmd", "internal"} {
		if _, err := os.Stat(filepath.Join(root, dir)); err != nil {
			t.Fatalf("standard layout dir %s missing: %v", dir, err)
		}
	}
	if _, err := os.Stat(filepath.Join(root, "src")); err == nil {
		t.Fatalf("legacy backend/src layout must be removed")
	}
	err = filepath.Walk(filepath.Join(root, "internal"), func(path string, info os.FileInfo, walkErr error) error {
		if walkErr != nil || info.IsDir() || !strings.HasSuffix(path, ".go") {
			return walkErr
		}
		if filepath.Base(path) == "style_test.go" {
			return nil
		}
		src, rerr := os.ReadFile(path)
		if rerr != nil {
			return rerr
		}
		text := string(src)
		if strings.Contains(text, `"ISMServer/`) || strings.Contains(text, "backend/src/") {
			rel, _ := filepath.Rel(root, path)
			t.Errorf("legacy module/path reference in %s", rel)
		}
		return nil
	})
	if err != nil {
		t.Fatal(err)
	}
}
