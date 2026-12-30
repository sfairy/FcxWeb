#!/usr/bin/env bash
# 构建后端可执行文件，统一输出到仓库根 dist/backend/。
# 用法：backend/tools/build.sh
set -euo pipefail
ROOT="$(cd "$(dirname "$0")/../.." && pwd)"
SRC="$ROOT/backend/src"
OUT_DIR="$ROOT/dist/backend"
mkdir -p "$OUT_DIR"
(
  cd "$SRC"
  CGO_ENABLED=1 go build -o "$OUT_DIR/ismserver" ./cmd/ismserver
)
echo "backend build artifact: $OUT_DIR/ismserver"
