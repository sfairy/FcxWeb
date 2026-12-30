#!/usr/bin/env bash
# Linux+CGO 生产构建校验：本机为非 Linux 时，优先使用 Docker + linux/arm64 Go 工具链。
# 依赖：docker（可拉取 debian:bookworm-slim 或使用本地镜像）、/tmp/golinux/go Linux 工具链。
set -euo pipefail
ROOT="$(cd "$(dirname "$0")/../.." && pwd)"
SRC="$ROOT/backend/src"
if [ "$(uname -s)" = "Linux" ]; then
  cd "$SRC"
  CGO_ENABLED=1 go build ./...
  CGO_ENABLED=1 go test ./native ./protocol/transcode
  echo "linux+cgo build/test OK (native host)"
  exit 0
fi
GO_ROOT="${GO_LINUX_ROOT:-/tmp/golinux/go}"
if [ ! -x "$GO_ROOT/bin/go" ]; then
  echo "Linux Go toolchain not found at $GO_ROOT" >&2
  echo "Set GO_LINUX_ROOT or download go1.27.5.linux-<arch>.tar.gz into /tmp/golinux/go" >&2
  exit 1
fi
if ! docker image inspect debian:bookworm-slim >/dev/null 2>&1; then
  docker pull --platform linux/arm64 debian:bookworm-slim
fi
docker run --rm --platform linux/arm64 \
  -v "$GO_ROOT:/usr/local/go:ro" \
  -v "$SRC:/src" \
  -v "${HOME}/go/pkg/mod:/go/pkg/mod:ro" \
  -e CGO_ENABLED=1 -e GOOS=linux -e GOMODCACHE=/go/pkg/mod -e GOPROXY=off -e CGO_CFLAGS=-O2 \
  debian:bookworm-slim bash -lc '
    set -euo pipefail
    apt-get update -qq >/dev/null && apt-get install -y -qq --no-install-recommends gcc libc6-dev >/dev/null
    cd /src
    export PATH=/usr/local/go/bin:$PATH
    go version
    go build ./...
    go test ./native ./protocol/transcode ./protocol/videoServer
    echo "linux+cgo build/test OK (docker linux/arm64)"
  '
