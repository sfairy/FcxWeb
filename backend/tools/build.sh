#!/usr/bin/env bash
# 构建后端可执行文件并装配可直接部署的运行目录（对齐原项目目录语义）：
#   dist/backend/ismserver
#   dist/backend/conf/          （51 个基线配置；integrity.json 由 gen_integrity.py 生成）
#   dist/backend/data/          （业务数据：db/ism.db、historyData.db、mibs、tpl、cert、auth 等）
#   dist/backend/views/         （前端入口 HTML，来自 dist/frontend/index.html 或 public/index.html）
#   dist/backend/sys_script/    （脚本源码 demo.go）
#   dist/backend/vendorBin/     （第三方原生运行时，经 sync_native_assets.sh 同步并生成 manifest.sha256）
#   dist/backend/yolomodels/    （第三方模型资产）
# 用法：backend/tools/build.sh [--with-runtime] [--skip-frontend]
set -euo pipefail
ROOT="$(cd "$(dirname "$0")/../.." && pwd)"
SRC="$ROOT/backend/src"
BACKEND="$ROOT/backend"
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
  export GOMODCACHE="${ISM_GOMODCACHE:-${HOME}/go/pkg/mod}"
fi
export GOPROXY="${ISM_GOPROXY:-${GOPROXY:-https://goproxy.cn,direct}}"

mkdir -p "$OUT_DIR"
(
  cd "$SRC"
  CGO_ENABLED=1 go build -o "$OUT_DIR/ismserver" ./cmd/ismserver
)

# 配置：仅复制基线 51 个配置文件（运行时生成的 conf/*.conf 不在基线内）。
rm -rf "$OUT_DIR/conf"
cp -R "$BACKEND/conf" "$OUT_DIR/conf"
# 业务数据：仅复制基线业务数据；运行态 sessionon/logs 等不打包。
rm -rf "$OUT_DIR/data"
mkdir -p "$OUT_DIR/data"
if [ -d "$BACKEND/data" ]; then
  for item in db historyData.db hj212_2017.json mibs tpl cert auth upgrade dbbackup; do
    if [ -e "$BACKEND/data/$item" ]; then
      cp -R "$BACKEND/data/$item" "$OUT_DIR/data/$item"
    fi
  done
fi

# 脚本源码
if [ -d "$BACKEND/sys_script" ]; then
  rm -rf "$OUT_DIR/sys_script"
  cp -R "$BACKEND/sys_script" "$OUT_DIR/sys_script"
fi

# 前端入口壳：优先构建产物，其次原始基线 views/index.html；并放到 views/ 以对齐原项目布局。
mkdir -p "$OUT_DIR/views"
if [ -f "$ROOT/dist/frontend/index.html" ]; then
  cp -f "$ROOT/dist/frontend/index.html" "$OUT_DIR/views/index.html"
elif [ -f "$ROOT/frontend/public/index.html" ]; then
  cp -f "$ROOT/frontend/public/index.html" "$OUT_DIR/views/index.html"
fi

# 原生运行时与模型：按需同步（首次构建或显式 --with-runtime），并生成 manifest.sha256。
if [ "$WITH_RUNTIME" = "1" ] || [ ! -f "$OUT_DIR/vendorBin/manifest.sha256" ] || [ ! -f "$OUT_DIR/yolomodels/yolov8n-face.onnx" ]; then
  "$BACKEND/tools/sync_native_assets.sh" "$OUT_DIR"
fi

# 完整性清单：以前端最终产物根目录（含 static/ 与 assets/）重新生成，保持与部署一致。
if [ "$SKIP_FRONTEND" = "0" ] && [ -d "$ROOT/dist/frontend/static" ]; then
  python3 "$BACKEND/tools/gen_integrity.py" "$ROOT/dist/frontend" "$OUT_DIR/conf/integrity.json"
  cp -f "$OUT_DIR/conf/integrity.json" "$BACKEND/conf/integrity.json"
fi

echo "backend build artifact: $OUT_DIR/ismserver"
echo "deploy layout staged at: $OUT_DIR"
