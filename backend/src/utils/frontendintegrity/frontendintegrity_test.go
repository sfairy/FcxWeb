package frontendintegrity

import (
	"net/http/httptest"
	"os"
	"path/filepath"
	"strings"
	"testing"
)

// TestManifestCoversDeployRoot 回归 conf/integrity.json 以最终部署根（dist）为基准，
// 同时覆盖 /static/** 与 /assets/**，且 VerifyAll 全量校验无差异。
func TestManifestCoversDeployRoot(t *testing.T) {
	root, err := filepath.Abs(filepath.Join("..", "..", "..", "..", ".."))
	if err != nil {
		t.Fatal(err)
	}
	manifestPath := filepath.Join(root, "backend", "conf", "integrity.json")
	distRoot := filepath.Join(root, "frontend", "dist")
	if _, err := os.Stat(distRoot); err != nil {
		t.Skipf("frontend/dist not built: %v", err)
	}
	c, err := NewFromFile(manifestPath, distRoot)
	if err != nil {
		t.Fatalf("load integrity manifest: %v", err)
	}
	hasStatic, hasAssets := false, false
	for p := range c.manifest.Files {
		if strings.HasPrefix(p, "static/") {
			hasStatic = true
		}
		if strings.HasPrefix(p, "assets/") {
			hasAssets = true
		}
	}
	if !hasStatic || !hasAssets {
		t.Fatalf("manifest prefixes missing: static=%v assets=%v", hasStatic, hasAssets)
	}
	if bad := c.VerifyAll(); len(bad) > 0 {
		t.Fatalf("VerifyAll found %d mismatches, sample=%v", len(bad), bad[:min(3, len(bad))])
	}
	// /assets/** 请求命中清单并校验通过
	req := httptest.NewRequest("GET", "/assets/js/app.js", nil)
	for p := range c.manifest.Files {
		if strings.HasPrefix(p, "assets/js/") {
			req = httptest.NewRequest("GET", "/"+p, nil)
			break
		}
	}
	if !c.VerifyRequest(req) {
		t.Fatalf("VerifyRequest rejected manifest asset: %s", req.URL.Path)
	}
}
