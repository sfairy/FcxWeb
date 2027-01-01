#!/usr/bin/env bash
# 构建并推送 FcxWeb / FcxWeb-Store 的 GitHub Container Registry（ghcr.io）镜像。
#
# 用法：
#   ./scripts/docker-publish.sh                       # 构建 app + store 并推送到 ghcr.io/<owner>/...
#   ./scripts/docker-publish.sh --target app          # 只构建 / 推送主应用镜像
#   ./scripts/docker-publish.sh --target store        # 只构建 / 推送授权商店镜像
#   ./scripts/docker-publish.sh --tag v1.0.0          # 指定标签（同时附加 latest）
#   ./scripts/docker-publish.sh --no-push             # 仅本地构建（--load，不推送）
#   ./scripts/docker-publish.sh --skip-dist           # 复用已有 linux-amd64 dist 产物
#   ./scripts/docker-publish.sh --login               # 用 GHCR_TOKEN/GITHUB_TOKEN/CR_PAT 登录 ghcr.io
#   ./scripts/docker-publish.sh --dry-run             # 只打印将执行的命令
#
# 默认镜像名：
#   ghcr.io/<owner>/fcxweb:<tag>        （Dockerfile target: app）
#   ghcr.io/<owner>/fcxweb-store:<tag>  （Dockerfile target: store）
#
# 可用环境变量覆盖：
#   GHCR_REGISTRY            默认 ghcr.io
#   GHCR_OWNER               默认取 GITHUB_REPOSITORY_OWNER 或 origin 远程的 owner（小写）
#   GHCR_USERNAME            登录用户名，默认取 OWNER
#   GHCR_TOKEN/GITHUB_TOKEN/CR_PAT  配合 --login 使用的 PAT / token（需 write:packages）
#   FCXWEB_IMAGE_NAME        默认 fcxweb
#   FCXWEB_STORE_IMAGE_NAME  默认 fcxweb-store
#   PLATFORMS                默认 linux/amd64（后端二进制按 linux/amd64 预构建）
set -euo pipefail

ROOT="$(cd "$(dirname "$0")/.." && pwd)"

TARGET="all"
TAG=""
PUSH=1
DO_LOGIN=0
NO_LATEST=0
SKIP_DIST=0
DRY_RUN=0
PLATFORMS="${PLATFORMS:-linux/amd64}"
REGISTRY="${GHCR_REGISTRY:-ghcr.io}"
OWNER="${GHCR_OWNER:-${GITHUB_REPOSITORY_OWNER:-}}"
APP_IMAGE_NAME="${FCXWEB_IMAGE_NAME:-fcxweb}"
STORE_IMAGE_NAME="${FCXWEB_STORE_IMAGE_NAME:-fcxweb-store}"

while [ "$#" -gt 0 ]; do
  case "$1" in
    --target)
      [ "$#" -ge 2 ] || { echo "--target 需要 app|store|all" >&2; exit 2; }
      TARGET="$2"
      shift 2
      ;;
    --target=*) TARGET="${1#*=}"; shift ;;
    --tag)
      [ "$#" -ge 2 ] || { echo "--tag 需要一个标签值" >&2; exit 2; }
      TAG="$2"
      shift 2
      ;;
    --tag=*) TAG="${1#*=}"; shift ;;
    --owner)
      [ "$#" -ge 2 ] || { echo "--owner 需要一个参数" >&2; exit 2; }
      OWNER="$2"
      shift 2
      ;;
    --owner=*) OWNER="${1#*=}"; shift ;;
    --platform)
      [ "$#" -ge 2 ] || { echo "--platform 需要一个参数" >&2; exit 2; }
      PLATFORMS="$2"
      shift 2
      ;;
    --platform=*) PLATFORMS="${1#*=}"; shift ;;
    --push) PUSH=1; shift ;;
    --no-push) PUSH=0; shift ;;
    --login) DO_LOGIN=1; shift ;;
    --skip-dist) SKIP_DIST=1; shift ;;
    --no-latest) NO_LATEST=1; shift ;;
    --dry-run) DRY_RUN=1; shift ;;
    -h|--help)
      sed -n '1,25p' "$0"
      exit 0
      ;;
    *) echo "unknown arg: $1" >&2; exit 2 ;;
  esac
done

case "$TARGET" in
  app|store|all) ;;
  *) echo "无效 --target='$TARGET'：只支持 app / store / all" >&2; exit 2 ;;
esac

# ---------------------------------------------------------------------------
# 推导仓库 owner 与默认标签
# ---------------------------------------------------------------------------
if [ -z "$OWNER" ]; then
  remote="$(git -C "$ROOT" remote get-url origin 2>/dev/null || true)"
  case "$remote" in
    https://github.com/*/*)
      OWNER="${remote#https://github.com/}"
      OWNER="${OWNER%%/*}"
      ;;
    git@github.com:*/*)
      OWNER="${remote#git@github.com:}"
      OWNER="${OWNER%%/*}"
      ;;
    ssh://git@github.com/*/*)
      OWNER="${remote#ssh://git@github.com/}"
      OWNER="${OWNER%%/*}"
      ;;
  esac
fi
OWNER="$(printf '%s' "$OWNER" | tr '[:upper:]' '[:lower:]')"
if [ -z "$OWNER" ]; then
  echo "无法推导 GHCR owner：请传 --owner 或设置 GHCR_OWNER / GITHUB_REPOSITORY_OWNER" >&2
  exit 1
fi

if [ -z "$TAG" ]; then
  if exact_tag="$(git -C "$ROOT" describe --tags --exact-match 2>/dev/null)"; then
    TAG="${exact_tag#v}"
  else
    TAG="sha-$(git -C "$ROOT" rev-parse --short HEAD)"
  fi
fi
if [ -z "$TAG" ] || printf '%s' "$TAG" | grep -Eq '[^A-Za-z0-9._-]'; then
  echo "无效镜像标签：'$TAG'（仅允许字母/数字/._-）" >&2
  exit 2
fi

# ---------------------------------------------------------------------------
# 检查 linux-amd64 构建产物（缺失时自动执行 ./scripts/build.sh --docker）
# ---------------------------------------------------------------------------
need_app=0
need_store=0
case "$TARGET" in
  app) need_app=1 ;;
  store) need_store=1 ;;
  all) need_app=1; need_store=1 ;;
esac

dist_missing=0
if [ "$need_app" = "1" ]; then
  [ -x "$ROOT/dist/FcxWeb/backend/linux-amd64/fcxwebserver" ] || dist_missing=1
  [ -f "$ROOT/dist/FcxWeb/frontend/index.html" ] || dist_missing=1
fi
if [ "$need_store" = "1" ]; then
  [ -x "$ROOT/dist/FcxWeb-Store/backend/linux-amd64/fcxwebstoreserver" ] || dist_missing=1
  [ -f "$ROOT/dist/FcxWeb-Store/frontend/index.html" ] || dist_missing=1
fi

if [ "$dist_missing" = "1" ] && [ "$SKIP_DIST" = "0" ]; then
  echo "==> 缺少 linux-amd64 dist 产物，先执行 ./scripts/build.sh --docker"
  if [ "$DRY_RUN" = "1" ]; then
    echo "[dry-run] $ROOT/scripts/build.sh --docker"
  else
    "$ROOT/scripts/build.sh" --docker
  fi
elif [ "$dist_missing" = "1" ] && [ "$SKIP_DIST" = "1" ]; then
  echo "缺少 linux-amd64 dist 产物：请先执行 ./scripts/build.sh --docker，或去掉 --skip-dist" >&2
  exit 1
fi

# ---------------------------------------------------------------------------
# 登录 ghcr.io（--login 或显式提供 token 时）
# ---------------------------------------------------------------------------
if [ "$PUSH" = "1" ] && [ "$DO_LOGIN" = "1" ]; then
  login_token="${GHCR_TOKEN:-${GITHUB_TOKEN:-${CR_PAT:-}}}"
  if [ -z "$login_token" ]; then
    echo "--login 需要环境变量 GHCR_TOKEN / GITHUB_TOKEN / CR_PAT（需 write:packages 权限）" >&2
    exit 1
  fi
  login_user="${GHCR_USERNAME:-$OWNER}"
  if [ "$DRY_RUN" = "1" ]; then
    echo "[dry-run] docker login $REGISTRY -u $login_user --password-stdin"
  else
    printf '%s' "$login_token" | docker login "$REGISTRY" -u "$login_user" --password-stdin
  fi
fi

# ---------------------------------------------------------------------------
# 构建（并推送）镜像
# ---------------------------------------------------------------------------
build_image() {
  local target="$1"
  local project="$2"
  local image_name="$3"
  local image="$REGISTRY/$OWNER/$image_name"
  local -a cmd=(docker buildx build)
  cmd+=(--platform "$PLATFORMS")
  cmd+=(--target "$target")
  cmd+=(--build-arg "PROJECT=$project")
  cmd+=(-f "$ROOT/Dockerfile")
  cmd+=(-t "$image:$TAG")
  if [ "$NO_LATEST" = "0" ] && [ "$TAG" != "latest" ]; then
    cmd+=(-t "$image:latest")
  fi
  if [ "$PUSH" = "1" ]; then
    cmd+=(--push)
  else
    if [[ "$PLATFORMS" == *","* ]]; then
      echo "--no-push 只支持单平台；多平台请使用 --push" >&2
      exit 2
    fi
    cmd+=(--load)
  fi
  cmd+=("$ROOT")

  echo "==> build image: $image:$TAG (target=$target, PROJECT=$project, platform=$PLATFORMS)"
  if [ "$DRY_RUN" = "1" ]; then
    printf '[dry-run]'
    for part in "${cmd[@]}"; do printf ' %q' "$part"; done
    printf '\n'
  else
    "${cmd[@]}"
  fi
  if [ "$PUSH" = "1" ]; then
    if [ "$NO_LATEST" = "0" ] && [ "$TAG" != "latest" ]; then
      echo "pushed: $image:$TAG, $image:latest"
    else
      echo "pushed: $image:$TAG"
    fi
  else
    echo "loaded: $image:$TAG (本地构建，未推送)"
  fi
}

if [ "$need_app" = "1" ]; then
  build_image app FcxWeb "$APP_IMAGE_NAME"
fi
if [ "$need_store" = "1" ]; then
  build_image store FcxWeb-Store "$STORE_IMAGE_NAME"
fi

echo "done: $REGISTRY/$OWNER ($TAG)"
