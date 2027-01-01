#!/usr/bin/env bash
# Linux+CGO 生产构建校验：本机为非 Linux 时，优先使用 Docker + 与基线一致的
# linux/amd64 Go 工具链（go-libiec61850 仅内置 linux/amd64 静态库）。
# 依赖：docker（可拉取 debian:bookworm-slim 或使用本地镜像）、Linux 工具链（可用 GO_LINUX_ARCH/GO_LINUX_ROOT/DEBIAN_MIRROR 覆盖）。
set -euo pipefail
ROOT="$(cd "$(dirname "$0")/.." && pwd)"
SRC="$ROOT/backend"
GO_LINUX_ARCH="${GO_LINUX_ARCH:-amd64}"
if [ "$(uname -s)" = "Linux" ] && [ "$(uname -m)" = "x86_64" ]; then
  cd "$SRC"
  CGO_ENABLED=1 go build ./...
  CGO_ENABLED=1 go test ./internal/native ./internal/protocol/transcode ./internal/protocol/videoserver
  echo "linux+cgo build/test OK (native host)"
  exit 0
fi
DEFAULT_GO_ROOT="/tmp/golinux-${GO_LINUX_ARCH}/go"
if [ "$GO_LINUX_ARCH" = "arm64" ]; then DEFAULT_GO_ROOT="${GO_LINUX_ROOT:-/tmp/golinux/go}"; fi
GO_ROOT="${GO_LINUX_ROOT:-$DEFAULT_GO_ROOT}"
if [ ! -x "$GO_ROOT/bin/go" ]; then
  echo "Linux Go toolchain not found at $GO_ROOT" >&2
  echo "Set GO_LINUX_ROOT or download go1.27.5.linux-${GO_LINUX_ARCH}.tar.gz into $DEFAULT_GO_ROOT" >&2
  exit 1
fi
if ! docker image inspect debian:bookworm-slim >/dev/null 2>&1; then
  docker pull --platform "linux/${GO_LINUX_ARCH}" debian:bookworm-slim
fi
DOCKER_ENV_ARGS=()
for name in http_proxy https_proxy HTTP_PROXY HTTPS_PROXY no_proxy NO_PROXY; do
  val="${!name:-}"
  if [ -n "$val" ]; then
    val="${val//127.0.0.1/host.docker.internal}"
    val="${val//localhost/host.docker.internal}"
    DOCKER_ENV_ARGS+=(-e "$name=$val")
  fi
done
docker run --rm --platform "linux/${GO_LINUX_ARCH}" --add-host=host.docker.internal:host-gateway \
  -v "$GO_ROOT:/usr/local/go:ro" \
  -v "$SRC:/src" \
  -v "${HOME}/go/pkg/mod:/go/pkg/mod:ro" \
  -e CGO_ENABLED=1 -e GOOS=linux -e GOMODCACHE=/go/pkg/mod -e GOPROXY=off -e CGO_CFLAGS=-O2 \
  -e DEBIAN_MIRROR="${DEBIAN_MIRROR:-}" -e GO_LINUX_ARCH="${GO_LINUX_ARCH}" \
  "${DOCKER_ENV_ARGS[@]}" \
  debian:bookworm-slim bash -lc '
    set -euo pipefail
    if [ -n "${DEBIAN_MIRROR:-}" ]; then
      sed -i "s|http://deb.debian.org|${DEBIAN_MIRROR}|g; s|http://security.debian.org|${DEBIAN_MIRROR}|g" /etc/apt/sources.list.d/debian.sources
    fi
    if ! command -v gcc >/dev/null 2>&1 || [ ! -f /usr/include/stdio.h ]; then
      apt-get update -qq >/dev/null && DEBIAN_FRONTEND=noninteractive apt-get install -y -qq --no-install-recommends gcc libc6-dev >/dev/null
    fi
    # upstream go-libiec61850 linux64 static archive is non-PIC; Go external linking
    # forces -Wl,-z,nocopyreloc, so strip that single hardened flag for the C linker.
    cat >/usr/local/bin/gcc-nocopyreloc <<"WRAPPER"
#!/bin/bash
args=()
for arg in "$@"; do
  if [ "$arg" != "-Wl,-z,nocopyreloc" ]; then args+=("$arg"); fi
done
exec /usr/bin/gcc "${args[@]}"
WRAPPER
    chmod +x /usr/local/bin/gcc-nocopyreloc
    cd /src
    export PATH=/usr/local/go/bin:$PATH CC=/usr/local/bin/gcc-nocopyreloc
    go version
    go build ./...
    go test ./internal/native ./internal/protocol/transcode ./internal/protocol/videoserver
    echo "linux+cgo build/test OK (docker linux/${GO_LINUX_ARCH})"
  '
