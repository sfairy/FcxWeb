#!/usr/bin/env bash
# 全量验收脚本：后端 gofmt/build/vet/test + 前端架构门禁/type-check/单测/E2E + 全链路构建 + 启动冒烟。
# 用法：./scripts/verify.sh [--skip-e2e] [--skip-backend]
set -euo pipefail
ROOT="$(cd "$(dirname "$0")/.." && pwd)"
SKIP_E2E=0
SKIP_BACKEND=0
for arg in "$@"; do
  case "$arg" in
    --skip-e2e) SKIP_E2E=1 ;;
    --skip-backend) SKIP_BACKEND=1 ;;
    *) echo "unknown arg: $arg" >&2; exit 2 ;;
  esac
done

if [ -d "${HOME}/go/pkg/mod" ]; then
  export GOMODCACHE="${ISM_GOMODCACHE:-${HOME}/go/pkg/mod}"
fi
export GOPROXY="${ISM_GOPROXY:-${GOPROXY:-https://goproxy.cn,direct}}"

if [ "$SKIP_BACKEND" = "0" ]; then
  echo "==> backend gofmt"
  unformatted=$(cd "$ROOT/backend" && gofmt -l .)
  if [ -n "$unformatted" ]; then echo "$unformatted"; exit 1; fi
  echo "==> backend go build/vet/test (CGO_ENABLED=1)"
  (cd "$ROOT/backend" && CGO_ENABLED=1 go build ./... && CGO_ENABLED=1 go vet ./... && CGO_ENABLED=1 go test ./...)
fi

echo "==> zero-omission ledger + fail-closed gate"
python3 "$ROOT/scripts/alignment/build_zero_omission_ledger.py" >/dev/null
python3 "$ROOT/scripts/alignment/verify_zero_omission.py"

echo "==> frontend architecture gate"
(cd "$ROOT/frontend" && bun scripts/check-architecture.ts)
echo "==> frontend type-check"
(cd "$ROOT/frontend" && bun run type-check)
echo "==> frontend unit tests"
(cd "$ROOT/frontend" && bun run test:unit)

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
  ./ismserver > "$SMOKE_DIR/ismserver.log" 2>&1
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
  tail -60 "$SMOKE_DIR/ismserver.log" >&2 || true
  exit 1
fi
curl -fsS "http://127.0.0.1:8081/login" | grep -q "<div id=\"app\"" || { echo "login page not served" >&2; exit 1; }
echo "backend smoke ok: /login served on 8081"
cleanup
SMOKE_PID=""

if [ "$SKIP_E2E" = "0" ]; then
  echo "==> frontend Playwright route smoke + visual baseline"
  (cd "$ROOT/frontend" && bun run test:e2e)
fi

echo "ALL VERIFICATIONS PASSED"
