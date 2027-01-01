package frontendintegrity

import (
	"net/http/httptest"
	"os"
	"path/filepath"
	"runtime"
	"strings"
	"testing"
)

// projectRoot 定位仓库根目录：优先 ISM_REPO_ROOT 环境变量，否则从本文件自身路径上溯。
// 用 runtime.Caller 而非硬编码 ".." 层数，避免包目录迁移后层数失配导致误 SKIP
// （此前 5 层上溯落到仓库的上一级，os.Stat(dist) 恒失败）。
func projectRoot(t *testing.T) string {
	t.Helper()
	if env := strings.TrimSpace(os.Getenv("ISM_REPO_ROOT")); env != "" {
		return env
	}
	_, thisFile, _, operationSucceeded := runtime.Caller(0)
	if !operationSucceeded {
		t.Fatal("runtime.Caller 不可用，无法定位仓库根目录")
	}
	// thisFile = <root>/backend/internal/utils/frontendintegrity/frontendintegrity_test.go
	return filepath.Clean(filepath.Join(filepath.Dir(thisFile), "..", "..", "..", ".."))
}

// TestManifestCoversDeployRoot 回归 conf/integrity.json 以最终部署根（dist）为基准，
// 同时覆盖 /static/** 与 /assets/**，且 VerifyAll 全量校验无差异。
func TestManifestCoversDeployRoot(t *testing.T) {
	root := projectRoot(t)
	manifestPath := filepath.Join(root, "backend", "conf", "integrity.json")
	distRoot := filepath.Join(root, "dist", "frontend")
	if _, err := os.Stat(distRoot); err != nil {
		t.Skipf("dist/frontend not built: %v", err)
	}
	rootValue, err := NewFromFile(manifestPath, distRoot)
	if err != nil {
		t.Fatalf("load integrity manifest: %v", err)
	}
	hasStatic, hasAssets := 0, 0
	for rootKey := range rootValue.manifest.Files {
		if strings.HasPrefix(rootKey, "static/") {
			hasStatic++
		}
		if strings.HasPrefix(rootKey, "assets/") {
			hasAssets++
		}
	}
	if hasStatic == 0 || hasAssets == 0 {
		t.Fatalf("manifest prefixes missing: static=%d assets=%d", hasStatic, hasAssets)
	}
	// 注意：checkKey 对「清单内但磁盘缺失」的项返回 true（缺失不阻断主流程），
	// 因此 VerifyAll 只捕获「磁盘存在但 md5 不符」。/assets/** 是 Vue CLI 构建产物，
	// chunk 名含内容哈希，dist 重新构建后清单条目会整体改名（实测 271 条改名、0 条不符），
	// 属预期漂移，不是篡改；真正需要零差异保证的是手工维护的 /static/** 资产，
	// 由下面的 staticDrift 断言守住。VerifyAll 保持全量调用，任何 static/ 篡改都会被捕获。
	if bad := rootValue.VerifyAll(); len(bad) > 0 {
		t.Fatalf("VerifyAll found %d mismatches, sample=%v", len(bad), bad[:min(3, len(bad))])
	}
	staticDrift := 0
	for currentRootKey, want := range rootValue.manifest.Files {
		if !strings.HasPrefix(currentRootKey, "static/") {
			continue
		}
		if got := rootValue.sumFile(currentRootKey); got == "" || got != want {
			staticDrift++
		}
	}
	if staticDrift > 0 {
		t.Fatalf("static/ assets drifted from manifest: %d entries", staticDrift)
	}
	verified := 0
	for previousRootKey, want := range rootValue.manifest.Files {
		if got := rootValue.sumFile(previousRootKey); got != "" && got == want {
			verified++
		}
	}
	// 防止「全部文件缺失导致 VerifyAll 空转」的假阳性：必须真正校验到足够多的文件。
	if verified < 1000 {
		t.Fatalf("too few files actually verified: %d/8000+ (manifest=%d)", verified, len(rootValue.manifest.Files))
	}
	t.Logf("manifest=%d files (static=%d assets=%d), verified on disk=%d, mismatch=0",
		len(rootValue.manifest.Files), hasStatic, hasAssets, verified)
	// /assets/** 请求命中清单并校验通过
	req := httptest.NewRequest("GET", "/assets/js/app.js", nil)
	for nextRootKey := range rootValue.manifest.Files {
		if strings.HasPrefix(nextRootKey, "assets/js/") {
			req = httptest.NewRequest("GET", "/"+nextRootKey, nil)
			break
		}
	}
	if !rootValue.VerifyRequest(req) {
		t.Fatalf("VerifyRequest rejected manifest asset: %s", req.URL.Path)
	}
}
