#!/usr/bin/env bash
# 全量验收脚本：后端 gofmt/build/vet + 前端类型检查 + 全链路构建 + 启动冒烟。
# 用法：./scripts/verify.sh [--skip-backend]
set -euo pipefail
ROOT="$(cd "$(dirname "$0")/.." && pwd)"
SKIP_BACKEND=0
for arg in "$@"; do
  case "$arg" in
    --skip-backend) SKIP_BACKEND=1 ;;
    *) echo "unknown arg: $arg" >&2; exit 2 ;;
  esac
done

if [ -d "${HOME}/go/pkg/mod" ]; then
  export GOMODCACHE="${FCXWEB_GOMODCACHE:-${HOME}/go/pkg/mod}"
fi
export GOPROXY="${FCXWEB_GOPROXY:-${GOPROXY:-https://goproxy.cn,direct}}"

if [ "$SKIP_BACKEND" = "0" ]; then
  echo "==> backend gofmt"
  unformatted=$(cd "$ROOT/backend" && gofmt -l .)
  if [ -n "$unformatted" ]; then echo "$unformatted"; exit 1; fi
  echo "==> backend go build/vet (CGO_ENABLED=1)"
  (cd "$ROOT/backend" && CGO_ENABLED=1 go build ./... && CGO_ENABLED=1 go vet ./...)
fi

echo "==> frontend type-check"
(cd "$ROOT/frontend" && bun run type-check)

echo "==> full build (frontend + backend deploy layout)"
"$ROOT/scripts/build.sh"

echo "==> startup smoke (dist/backend)"
SMOKE_DIR="$(mktemp -d "${TMPDIR:-/tmp}/fcxweb-smoke.XXXXXX")"
cleanup() {
  if [ -n "${SMOKE_PID:-}" ] && kill -0 "$SMOKE_PID" 2>/dev/null; then
    kill "$SMOKE_PID" 2>/dev/null || true
    wait "$SMOKE_PID" 2>/dev/null || true
  fi
  rm -rf "$SMOKE_DIR"
}
trap cleanup EXIT
# 运行目录只读隔离：使用部署目录中的 conf/data 副本，避免污染工作区。
cp -R "$ROOT/dist/backend/." "$SMOKE_DIR/"
(
  cd "$SMOKE_DIR"
  ./fcxwebserver > "$SMOKE_DIR/fcxwebserver.log" 2>&1
) &
SMOKE_PID=$!
SMOKE_OK=0
for _ in $(seq 1 40); do
  if curl -fsS -o /dev/null "http://127.0.0.1:8081/login"; then
    SMOKE_OK=1
    break
  fi
  sleep 0.5
done
if [ "$SMOKE_OK" != "1" ]; then
  echo "backend startup smoke failed; log:" >&2
  tail -60 "$SMOKE_DIR/fcxwebserver.log" >&2 || true
  exit 1
fi
curl -fsS "http://127.0.0.1:8081/login" | grep -q "<div id=\"app\"" || { echo "login page not served" >&2; exit 1; }
echo "backend smoke ok: /login served on 8081"
cleanup
SMOKE_PID=""

echo "ALL VERIFICATIONS PASSED"
