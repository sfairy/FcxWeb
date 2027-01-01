#!/usr/bin/env bash
# FcxWeb / FcxWeb-Store 统一构建与装配入口（Bun 1.5 + Vite 8 + Go 1.27.5）。
#
# 产物布局（统一写入仓库根 dist/）：
#   dist/FcxWeb/frontend/                    FcxWeb 前端（Vite 8）
#   dist/FcxWeb/backend/<platform>/          FcxWeb 后端二进制 + conf/data/views/static/assets/...
#   dist/FcxWeb-Store/frontend/              FcxWeb-Store 前端（Vue 3 + Ant Design Vue）
#   dist/FcxWeb-Store/backend/<platform>/    FcxWeb-Store 后端二进制 + conf/data
#
# 用法：
#   ./scripts/build.sh                 # 宿主机平台完整构建
#   ./scripts/build.sh --skip-frontend # 仅构建后端
#   ./scripts/build.sh --skip-backend  # 仅构建前端
#   ./scripts/build.sh --host          # 显式宿主机平台（默认）
#   ./scripts/build.sh --docker        # 通过 Dockerfile backend-export 产出 linux-amd64 后端
#   ./scripts/build.sh --with-runtime  # 强制同步原生运行时资产（vendorBin/yolomodels）
set -euo pipefail

ROOT="$(cd "$(dirname "$0")/.." && pwd)"
FCXWEB_BACKEND="$ROOT/FcxWeb/backend"
STORE_BACKEND="$ROOT/FcxWeb-Store/backend"
DIST_ROOT="$ROOT/dist"

SKIP_FRONTEND=0
SKIP_BACKEND=0
WITH_RUNTIME=0
TARGET_DOCKER=0
TARGET_HOST=0

for arg in "$@"; do
  case "$arg" in
    --skip-frontend) SKIP_FRONTEND=1 ;;
    --skip-backend) SKIP_BACKEND=1 ;;
    --with-runtime) WITH_RUNTIME=1 ;;
    --docker) TARGET_DOCKER=1 ;;
    --host) TARGET_HOST=1 ;;
    -h|--help)
      sed -n '1,22p' "$0"
      exit 0
      ;;
    *) echo "unknown arg: $arg" >&2; exit 2 ;;
  esac
done

if [ "$TARGET_DOCKER" = "1" ] && [ "$TARGET_HOST" = "1" ]; then
  echo "--docker 与 --host 不能同时指定" >&2
  exit 2
fi
if [ "$TARGET_DOCKER" = "0" ] && [ "$TARGET_HOST" = "0" ]; then
  TARGET_HOST=1
fi

if [ -z "${GOMODCACHE:-}" ] && [ -d "${HOME}/go/pkg/mod" ]; then
  export GOMODCACHE="${FCXWEB_GOMODCACHE:-${HOME}/go/pkg/mod}"
fi
export GOPROXY="${FCXWEB_GOPROXY:-${GOPROXY:-https://goproxy.cn,direct}}"

PLATFORM="$(go env GOOS)-$(go env GOARCH)"
if [ "$TARGET_DOCKER" = "1" ]; then
  PLATFORM="linux-amd64"
fi

# ---------------------------------------------------------------------------
# 1. 前端构建（根工作区统一安装，两个前端分别输出到 dist/<Project>/frontend）
# ---------------------------------------------------------------------------
if [ "$SKIP_FRONTEND" = "0" ]; then
  echo "==> frontend install (root Bun workspaces)"
  (
    cd "$ROOT"
    bun install --frozen-lockfile
  )
  echo "==> frontend build: FcxWeb"
  (
    cd "$ROOT"
    bun run --cwd FcxWeb/frontend build
  )
  echo "==> frontend build: FcxWeb-Store"
  (
    cd "$ROOT"
    bun run --cwd FcxWeb-Store/frontend build
  )
fi

# ---------------------------------------------------------------------------
# 2. 后端构建与装配
# ---------------------------------------------------------------------------
stage_fcxweb_host() {
  local platform="$1"
  local out_dir="$DIST_ROOT/FcxWeb/backend/$platform"
  echo "==> backend build: FcxWeb ($platform, CGO_ENABLED=1)"
  rm -rf "$out_dir"
  mkdir -p "$out_dir"
  (
    cd "$FCXWEB_BACKEND"
    CGO_ENABLED=1 go build -o "$out_dir/fcxwebserver" ./cmd/fcxwebserver
  )

  echo "==> stage FcxWeb backend assets"
  cp -R "$FCXWEB_BACKEND/conf" "$out_dir/conf"
  rm -rf "$out_dir/data"
  mkdir -p "$out_dir/data"
  for item in db historyData.db hj212_2017.json mibs tpl cert auth upgrade dbbackup; do
    if [ -e "$FCXWEB_BACKEND/data/$item" ]; then
      cp -R "$FCXWEB_BACKEND/data/$item" "$out_dir/data/$item"
    fi
  done
  for item in sys_script vendorBin yolomodels; do
    if [ -d "$FCXWEB_BACKEND/$item" ]; then
      rm -rf "${out_dir:?}/$item"
      cp -R "$FCXWEB_BACKEND/$item" "$out_dir/$item"
    fi
  done
  if [ -f "$out_dir/sys_script/demo.goscript" ]; then
    cp -f "$out_dir/sys_script/demo.goscript" "$out_dir/sys_script/demo.go"
  fi
  if [ "$WITH_RUNTIME" = "1" ] || [ ! -f "$out_dir/vendorBin/manifest.sha256" ]; then
    "$ROOT/scripts/sync_native_assets.sh" "$out_dir"
  fi

  local frontend_dist="$DIST_ROOT/FcxWeb/frontend"
  if [ -f "$frontend_dist/index.html" ]; then
    mkdir -p "$out_dir/views"
    cp -f "$frontend_dist/index.html" "$out_dir/views/index.html"
  else
    echo "missing $frontend_dist/index.html; run without --skip-frontend" >&2
    exit 1
  fi
  if [ -d "$frontend_dist/static" ]; then
    rm -rf "$out_dir/static"
    cp -R "$frontend_dist/static" "$out_dir/static"
  fi
  if [ -d "$frontend_dist/assets" ]; then
    rm -rf "$out_dir/assets"
    cp -R "$frontend_dist/assets" "$out_dir/assets"
  fi

  echo "==> integrity manifest (FcxWeb)"
  python3 "$ROOT/scripts/gen_integrity.py" "$out_dir" "$out_dir/conf/integrity.json"
  cp -f "$out_dir/conf/integrity.json" "$FCXWEB_BACKEND/conf/integrity.json"

  echo "FcxWeb backend staged at: $out_dir"
  echo "binary: $out_dir/fcxwebserver"
}

stage_store_host() {
  local platform="$1"
  local out_dir="$DIST_ROOT/FcxWeb-Store/backend/$platform"
  echo "==> backend build: FcxWeb-Store ($platform, CGO_ENABLED=1)"
  rm -rf "$out_dir"
  mkdir -p "$out_dir"
  (
    cd "$STORE_BACKEND"
    CGO_ENABLED=1 go build -o "$out_dir/fcxwebstoreserver" ./cmd/store
  )
  cp -R "$STORE_BACKEND/conf" "$out_dir/conf"
  mkdir -p "$out_dir/data"
  if [ -d "$STORE_BACKEND/data" ]; then
    cp -R "$STORE_BACKEND/data/." "$out_dir/data/" 2>/dev/null || true
    rm -f "$out_dir/data/"*.db "$out_dir/data/"*.db-shm "$out_dir/data/"*.db-wal
  fi
  echo "FcxWeb-Store backend staged at: $out_dir"
  echo "binary: $out_dir/fcxwebstoreserver"
}

stage_docker_export() {
  local project="$1"
  local target_dir="$DIST_ROOT/$project/backend/linux-amd64"
  echo "==> backend docker export: $project ($PLATFORM)"
  rm -rf "$target_dir"
  mkdir -p "$target_dir"
  docker buildx build \
    --platform linux/amd64 \
    --build-arg PROJECT="$project" \
    --target backend-export \
    --output "type=local,dest=$target_dir" \
    "$ROOT"
  if [ "$project" = "FcxWeb" ]; then
    local frontend_dist="$DIST_ROOT/FcxWeb/frontend"
    if [ -f "$frontend_dist/index.html" ]; then
      echo "==> integrity manifest (FcxWeb linux-amd64)"
      python3 "$ROOT/scripts/gen_integrity.py" "$frontend_dist" "$target_dir/conf/integrity.json"
      cp -f "$target_dir/conf/integrity.json" "$FCXWEB_BACKEND/conf/integrity.json"
    fi
  fi
  echo "$project backend exported at: $target_dir"
}

if [ "$SKIP_BACKEND" = "0" ]; then
  if [ "$TARGET_DOCKER" = "1" ]; then
    stage_docker_export FcxWeb
    stage_docker_export FcxWeb-Store
  else
    stage_fcxweb_host "$PLATFORM"
    stage_store_host "$PLATFORM"
  fi
  if [ "$TARGET_HOST" = "1" ] && [ "$SKIP_FRONTEND" = "0" ]; then
    # 清理旧布局遗留产物，避免与新的 dist/<Project> 布局混淆。
    rm -rf "$DIST_ROOT/frontend" "$DIST_ROOT/backend"
  fi
fi

echo "done: dist/FcxWeb and dist/FcxWeb-Store"
