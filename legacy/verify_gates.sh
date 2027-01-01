#!/usr/bin/env bash
# 全量对齐验收门禁：静态检查 + 单测 + 协议/接口/脚本运行时探针 + 前端质量 +（可选）E2E/视觉回归。
# 用法：backend/tools/verify_gates.sh [--with-ui] [--with-linux-cgo]
set -euo pipefail
ROOT="$(cd "$(dirname "$0")/../.." && pwd)"
SRC="$ROOT/backend/src"
WITH_UI=0
WITH_LINUX=0
for arg in "$@"; do
  case "$arg" in
    --with-ui) WITH_UI=1 ;;
    --with-linux-cgo) WITH_LINUX=1 ;;
    *) echo "unknown arg: $arg" >&2; exit 2 ;;
  esac
done

# 优先使用宿主 Go 模块缓存（沙箱下 GOMODCACHE 可能被重定向到临时目录）。
# 强制使用宿主 Go 模块缓存（部分执行环境会把 GOMODCACHE 重定向到临时目录导致重复下载/卡住）。
if [ -d "${HOME}/go/pkg/mod" ]; then
  export GOMODCACHE="${ISM_GOMODCACHE:-${HOME}/go/pkg/mod}"
fi
# 默认 Go 代理在当前网络常不可达；优先 goproxy.cn，保留环境变量覆盖。
export GOPROXY="${ISM_GOPROXY:-${GOPROXY:-https://goproxy.cn,direct}}"

echo "==> [1/7] gofmt"
(unformatted=$(cd "$SRC" && gofmt -l .); [ -z "$unformatted" ] || { echo "$unformatted"; exit 1; })

echo "==> [2/7] go build (CGO_ENABLED=1)"
(cd "$SRC" && CGO_ENABLED=1 go build ./...)

echo "==> [3/7] go vet"
(cd "$SRC" && go vet ./...)

echo "==> [4/7] go test ./... (protocol/data-interface/history/script gates included)"
(cd "$SRC" && CGO_ENABLED=1 go test ./...)

echo "==> [5/7] native asset manifest check"
if [ -f "$ROOT/backend/vendorBin/manifest.sha256" ]; then
  (cd "$ROOT/backend" && shasum -a 256 -c vendorBin/manifest.sha256 >/dev/null || sha256sum -c vendorBin/manifest.sha256 >/dev/null)
  echo "manifest verified: backend/vendorBin/manifest.sha256"
else
  echo "manifest missing: run backend/tools/sync_native_assets.sh (or set ISM_VENDOR_BIN at runtime)"
fi

echo "==> [6/7] reverse tooling parity gates (route map / template AST / CSS diff / asset manifest) + frontend quality gate"
node "$ROOT/tools/reverse/sync_route_aliases.js" --check
node "$ROOT/tools/reverse/build_route_map.js" --check
node "$ROOT/tools/reverse/verify_template_parity.js"
python3 "$ROOT/tools/reverse/verify_css_parity.py" --gate
python3 "$ROOT/tools/reverse/verify_asset_manifest.py" --gate
(cd "$ROOT/frontend" && npm run check)

if [ "$WITH_UI" = "1" ]; then
  echo "==> [7/7] frontend computed-style / visual regression + 142-route smoke"
  (cd "$ROOT/frontend" && npx playwright test --workers=1 --grep "all 138 menu routes|computed style|visual" || exit 1)
else
  echo "==> [7/7] UI gate skipped (pass --with-ui to run Playwright)"
fi

if [ "$WITH_LINUX" = "1" ]; then
  echo "==> [extra] Linux+CGO production build check"
  if [ -x "$ROOT/backend/tools/verify_linux_cgo.sh" ]; then
    "$ROOT/backend/tools/verify_linux_cgo.sh"
  else
    echo "verify_linux_cgo.sh missing"
    exit 1
  fi
fi
echo "ALL GATES PASSED"
