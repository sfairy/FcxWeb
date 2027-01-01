#!/usr/bin/env bash
# 全栈构建与部署装配（Bun 1.5 + Vite 8 + Go 1.27.5）：
#   dist/frontend/              前端构建产物（index.html + assets + static）
#   dist/backend/fcxwebserver      后端二进制（CGO_ENABLED=1）
#   dist/backend/{conf,data,views,sys_script,vendorBin,yolomodels,static,assets}
# 生成 dist/backend/conf/integrity.json 并同步 backend/conf/integrity.json。
# 用法：./scripts/build.sh [--with-runtime] [--skip-frontend]
set -euo pipefail
ROOT="$(cd "$(dirname "$0")/.." && pwd)"
BACKEND="$ROOT/backend"
FRONTEND="$ROOT/frontend"
OUT_DIR="$ROOT/dist/backend"
WITH_RUNTIME=0
SKIP_FRONTEND=0
for arg in "$@"; do
  case "$arg" in
    --with-runtime) WITH_RUNTIME=1 ;;
    --skip-frontend) SKIP_FRONTEND=1 ;;
    *) echo "unknown arg: $arg" >&2; exit 2 ;;
  esac
done

if [ -d "${HOME}/go/pkg/mod" ]; then
  export GOMODCACHE="${FCXWEB_GOMODCACHE:-${HOME}/go/pkg/mod}"
fi
export GOPROXY="${FCXWEB_GOPROXY:-${GOPROXY:-https://goproxy.cn,direct}}"

if [ "$SKIP_FRONTEND" = "0" ]; then
  echo "==> frontend install/build (bun)"
  (
    cd "$FRONTEND"
    bun install --frozen-lockfile
    bun run build
  )
fi

echo "==> backend build (CGO_ENABLED=1)"
mkdir -p "$OUT_DIR"
(
  cd "$BACKEND"
  CGO_ENABLED=1 go build -o "$OUT_DIR/fcxwebserver" ./cmd/fcxwebserver
)

echo "==> stage backend baseline assets"
rm -rf "$OUT_DIR/conf" "$OUT_DIR/views" "$OUT_DIR/static" "$OUT_DIR/assets"
cp -R "$BACKEND/conf" "$OUT_DIR/conf"
rm -rf "$OUT_DIR/data"
mkdir -p "$OUT_DIR/data"
for item in db historyData.db hj212_2017.json mibs tpl cert auth upgrade dbbackup; do
  if [ -e "$BACKEND/data/$item" ]; then
    cp -R "$BACKEND/data/$item" "$OUT_DIR/data/$item"
  fi
done
if [ -d "$BACKEND/sys_script" ]; then
  rm -rf "$OUT_DIR/sys_script"
  cp -R "$BACKEND/sys_script" "$OUT_DIR/sys_script"
  if [ -f "$OUT_DIR/sys_script/demo.goscript" ]; then
    cp -f "$OUT_DIR/sys_script/demo.goscript" "$OUT_DIR/sys_script/demo.go"
  fi
fi
if [ -d "$BACKEND/vendorBin" ]; then
  rm -rf "$OUT_DIR/vendorBin"
  cp -R "$BACKEND/vendorBin" "$OUT_DIR/vendorBin"
fi
if [ -d "$BACKEND/yolomodels" ]; then
  rm -rf "$OUT_DIR/yolomodels"
  cp -R "$BACKEND/yolomodels" "$OUT_DIR/yolomodels"
fi
if [ "$WITH_RUNTIME" = "1" ] || [ ! -f "$OUT_DIR/vendorBin/manifest.sha256" ]; then
  "$ROOT/scripts/sync_native_assets.sh" "$OUT_DIR"
fi

if [ -f "$ROOT/dist/frontend/index.html" ]; then
  mkdir -p "$OUT_DIR/views"
  cp -f "$ROOT/dist/frontend/index.html" "$OUT_DIR/views/index.html"
else
  echo "missing dist/frontend/index.html; run without --skip-frontend" >&2
  exit 1
fi
if [ -d "$ROOT/dist/frontend/static" ]; then
  cp -R "$ROOT/dist/frontend/static" "$OUT_DIR/static"
fi
if [ -d "$ROOT/dist/frontend/assets" ]; then
  cp -R "$ROOT/dist/frontend/assets" "$OUT_DIR/assets"
fi

echo "==> integrity manifest"
python3 "$ROOT/scripts/gen_integrity.py" "$OUT_DIR" "$OUT_DIR/conf/integrity.json"
cp -f "$OUT_DIR/conf/integrity.json" "$BACKEND/conf/integrity.json"

echo "deploy layout staged at: $OUT_DIR"
echo "binary: $OUT_DIR/fcxwebserver"
