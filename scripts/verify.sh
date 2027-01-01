#!/usr/bin/env bash
# 全量验收脚本：后端 gofmt/build/vet + 协议/商店单测 + 两个前端 type-check + 全量构建
# + FcxWeb-Store(5566) / FcxWeb(8081) 端到端授权与 OEM 冒烟。
# 用法：./scripts/verify.sh [--skip-backend] [--skip-build]
set -euo pipefail
ROOT="$(cd "$(dirname "$0")/.." && pwd)"
SKIP_BACKEND=0
SKIP_BUILD=0
for arg in "$@"; do
  case "$arg" in
    --skip-backend) SKIP_BACKEND=1 ;;
    --skip-build) SKIP_BUILD=1 ;;
    *) echo "unknown arg: $arg" >&2; exit 2 ;;
  esac
done

if [ -z "${GOMODCACHE:-}" ] && [ -d "${HOME}/go/pkg/mod" ]; then
  export GOMODCACHE="${FCXWEB_GOMODCACHE:-${HOME}/go/pkg/mod}"
fi
export GOPROXY="${FCXWEB_GOPROXY:-${GOPROXY:-https://goproxy.cn,direct}}"

if [ "$SKIP_BACKEND" = "0" ]; then
  echo "==> backend gofmt (FcxWeb / FcxWeb-Store / packages/license)"
  for dir in "$ROOT/FcxWeb/backend" "$ROOT/FcxWeb-Store/backend" "$ROOT/packages/license"; do
    unformatted=$(cd "$dir" && gofmt -l .)
    if [ -n "$unformatted" ]; then
      echo "[$dir] unformatted files:" >&2
      echo "$unformatted" >&2
      exit 1
    fi
  done

  echo "==> backend go build/vet (FcxWeb, CGO_ENABLED=1)"
  (cd "$ROOT/FcxWeb/backend" && CGO_ENABLED=1 go build ./... && CGO_ENABLED=1 go vet ./...)

  echo "==> backend go build/vet (FcxWeb-Store, CGO_ENABLED=1)"
  (cd "$ROOT/FcxWeb-Store/backend" && CGO_ENABLED=1 go build ./... && CGO_ENABLED=1 go vet ./...)

  echo "==> unit tests (packages/license)"
  (cd "$ROOT/packages/license" && go test ./...)

  echo "==> unit tests (FcxWeb-Store)"
  (cd "$ROOT/FcxWeb-Store/backend" && go test ./...)
fi

echo "==> frontend install/type-check (FcxWeb / FcxWeb-Store)"
(
  cd "$ROOT"
  bun install --frozen-lockfile
  bun run type-check
)

if [ "$SKIP_BUILD" = "0" ]; then
  echo "==> full build (frontend + backend dist layout)"
  "$ROOT/scripts/build.sh"
fi

PLATFORM="$(go env GOOS)-$(go env GOARCH)"
STORE_DIST="$ROOT/dist/FcxWeb-Store/backend/$PLATFORM"
APP_DIST="$ROOT/dist/FcxWeb/backend/$PLATFORM"
STORE_FRONTEND="$ROOT/dist/FcxWeb-Store/frontend"
APP_FRONTEND="$ROOT/dist/FcxWeb/frontend"
for path in \
  "$STORE_DIST/fcxwebstoreserver" \
  "$APP_DIST/fcxwebserver" \
  "$STORE_FRONTEND/index.html" \
  "$APP_FRONTEND/index.html";
do
  if [ ! -e "$path" ]; then
    echo "missing build artifact: $path（先执行 ./scripts/build.sh）" >&2
    exit 1
  fi
done

echo "==> end-to-end license smoke (dist/$PLATFORM)"
SMOKE_DIR="$(mktemp -d "${TMPDIR:-/tmp}/fcxweb-smoke.XXXXXX")"
STORE_DIR="$SMOKE_DIR/store"
APP_DIR="$SMOKE_DIR/fcxweb"
STORE_PID=""
APP_PID=""

cleanup() {
  set +e
  if [ -n "${APP_PID:-}" ] && kill -0 "$APP_PID" 2>/dev/null; then
    kill "$APP_PID" 2>/dev/null || true
    wait "$APP_PID" 2>/dev/null || true
  fi
  if [ -n "${STORE_PID:-}" ] && kill -0 "$STORE_PID" 2>/dev/null; then
    kill "$STORE_PID" 2>/dev/null || true
    wait "$STORE_PID" 2>/dev/null || true
  fi
  rm -rf "$SMOKE_DIR"
}
trap cleanup EXIT INT TERM

cp -R "$STORE_DIST" "$STORE_DIR"
cp -R "$APP_DIST" "$APP_DIR"
mkdir -p "$STORE_DIR/data" "$APP_DIR/data/auth"
# 以干净未授权状态开始冒烟：移除基线中可能来自其它设备的授权文件。
rm -f "$APP_DIR/data/auth/active.dat" "$APP_DIR/data/auth/license.lic" "$APP_DIR/data/auth/machine-id"

json_assert() {
  local payload="$1"
  local expr="$2"
  python3 -c '
import json, sys
raw = sys.argv[1]
expr = sys.argv[2]
try:
    data = json.loads(raw)
except Exception:
    print("invalid JSON payload:", raw[:500], file=sys.stderr)
    sys.exit(1)
safe_builtins = {
    "any": any,
    "all": all,
    "bool": bool,
    "len": len,
    "str": str,
    "int": int,
    "float": float,
    "isinstance": isinstance,
}
ns = {"data": data, "json": json}
try:
    ok = eval(expr, {"__builtins__": safe_builtins}, ns)
except Exception as exc:
    print("assert expression failed:", expr, "payload:", raw[:800], exc, file=sys.stderr)
    sys.exit(1)
if not ok:
    print("assertion failed:", expr, "payload:", raw[:800], file=sys.stderr)
    sys.exit(1)
' "$payload" "$expr"
}

json_get() {
  local payload="$1"
  local expr="$2"
  python3 -c '
import json, sys
data = json.loads(sys.argv[1])
ns = {"data": data, "json": json}
value = eval(sys.argv[2], {"__builtins__": {"any": any, "all": all, "bool": bool, "len": len, "str": str, "int": int, "float": float}}, ns)
if isinstance(value, (dict, list)):
    print(json.dumps(value, ensure_ascii=False))
else:
    print(value)
' "$payload" "$expr"
}

wait_http() {
  local url="$1"
  local label="$2"
  local log_file="$3"
  for _ in $(seq 1 80); do
    if curl -fsS -o /dev/null "$url" 2>/dev/null; then
      return 0
    fi
    sleep 0.5
  done
  echo "$label failed to become ready at $url; log:" >&2
  tail -80 "$log_file" >&2 || true
  return 1
}

echo "==> start FcxWeb-Store on http://127.0.0.1:5566"
(
  cd "$STORE_DIR"
  exec env \
    STORE_HOST=127.0.0.1 \
    STORE_PORT=5566 \
    STORE_DATA_DIR="$STORE_DIR/data" \
    STORE_FRONTEND_DIR="$STORE_FRONTEND" \
    STORE_ADMIN_USERNAME=sfairy \
    STORE_ADMIN_PASSWORD=fcx6041246 \
    STORE_WELCOME_CODE=fcxweb \
    ./fcxwebstoreserver
) > "$SMOKE_DIR/store.log" 2>&1 &
STORE_PID=$!
wait_http "http://127.0.0.1:5566/healthz" "FcxWeb-Store" "$SMOKE_DIR/store.log"

echo "==> start FcxWeb on http://127.0.0.1:8081"
(
  cd "$APP_DIR"
  exec env \
    FCXWEB_DATA_DIR="$APP_DIR/data" \
    FCXWEB_CONF_DIR="$APP_DIR/conf" \
    FCXWEB_STATIC_DIR="$APP_DIR/static" \
    FCXWEB_ASSETS_DIR="$APP_DIR/assets" \
    FCXWEB_FRONTEND_INDEX="$APP_DIR/views/index.html" \
    FCXWEB_LICENSE_SERVER_URL="http://127.0.0.1:5566" \
    FCXWEB_STORE_URL="http://127.0.0.1:5566" \
    ./fcxwebserver
) > "$SMOKE_DIR/fcxweb.log" 2>&1 &
APP_PID=$!
wait_http "http://127.0.0.1:8081/healthz" "FcxWeb" "$SMOKE_DIR/fcxweb.log"

echo "==> check store frontend and default admin login"
STORE_PAGE="$(curl -fsS "http://127.0.0.1:5566/login")"
printf '%s' "$STORE_PAGE" | grep -q '<div id="app"' || { echo "store /login page not served" >&2; exit 1; }

LOGIN_RESP="$(curl -fsS -X POST "http://127.0.0.1:5566/login" \
  -H 'Content-Type: application/json' \
  -d '{"name":"sfairy","password":"fcx6041246"}')"
json_assert "$LOGIN_RESP" 'data.get("code") == 1000'
TOKEN="$(json_get "$LOGIN_RESP" 'data["data"]["token"]')"
[ -n "$TOKEN" ] || { echo "store login returned empty token" >&2; exit 1; }

echo "==> check main app unlicensed state, machine code and license gate"
PHYS_RESP="$(curl -fsS -X POST "http://127.0.0.1:8081/GetPhysicalIDCheck" \
  -H 'Content-Type: application/json' -d '{}')"
json_assert "$PHYS_RESP" 'data.get("code") == -1'
MACHINE_CODE="$(json_get "$PHYS_RESP" 'data.get("ProtectedID") or data.get("id")')"
printf '%s' "$MACHINE_CODE" | grep -Eq '^[0-9A-F]{16}$' || { echo "unexpected machine code: $MACHINE_CODE" >&2; exit 1; }
echo "machine code: $MACHINE_CODE"

CHECK_RESP="$(curl -fsS "http://127.0.0.1:8081/checkLicense")"
json_assert "$CHECK_RESP" 'data.get("islicense") is False'

GATE_RESP="$(curl -sS -X POST "http://127.0.0.1:8081/supportDevice" \
  -H 'Content-Type: application/json' -d '{}')"
json_assert "$GATE_RESP" 'data.get("code") == 4030'

echo "==> create auth code in store and activate main app"
ADD_RESP="$(curl -fsS -X POST "http://127.0.0.1:5566/AddSystemAuthCode" \
  -H "Authorization: Bearer $TOKEN" \
  -H 'Content-Type: application/json' \
  -d "{\"Code\":\"$MACHINE_CODE\",\"Project\":\"FcxWeb\",\"IsAuthLimit\":1,\"AuthorizationDays\":365}")"
json_assert "$ADD_RESP" 'data.get("code") == 0'
AUTH_CODE="$(json_get "$ADD_RESP" 'data.get("AuthCode") or data["data"]["AuthCode"]')"
[ "${#AUTH_CODE}" -eq 256 ] || { echo "unexpected auth code length: ${#AUTH_CODE}" >&2; exit 1; }

LIST_RESP="$(curl -fsS -X POST "http://127.0.0.1:5566/GetSystemAuthCode" \
  -H "Authorization: Bearer $TOKEN" \
  -H 'Content-Type: application/json' -d '{}')"
json_assert "$LIST_RESP" "data.get('code') == 0 and any(item.get('AuthCode') == '$AUTH_CODE' for item in (data.get('List') or data.get('list') or []))"

WRITE_RESP="$(curl -fsS -X POST "http://127.0.0.1:8081/WitePhysicalID" \
  -H 'Content-Type: application/json' \
  -d "{\"authCode\":\"$AUTH_CODE\"}")"
json_assert "$WRITE_RESP" 'data.get("code") == 0'
[ -f "$APP_DIR/data/auth/active.dat" ] || { echo "active.dat was not written" >&2; exit 1; }
ACTIVE_LEN="$(wc -c < "$APP_DIR/data/auth/active.dat" | tr -d '[:space:]')"
[ "$ACTIVE_LEN" = "256" ] || { echo "unexpected active.dat length: $ACTIVE_LEN" >&2; exit 1; }

PHYS_OK="$(curl -fsS -X POST "http://127.0.0.1:8081/GetPhysicalIDCheck" \
  -H 'Content-Type: application/json' -d '{}')"
json_assert "$PHYS_OK" 'data.get("code") == 0 and data.get("IsLicense") is True'
CHECK_OK="$(curl -fsS "http://127.0.0.1:8081/checkLicense")"
json_assert "$CHECK_OK" 'data.get("islicense") is True'

INFO_OK="$(curl -fsS -X POST "http://127.0.0.1:8081/GetAuthLicenseInfo" \
  -H 'Content-Type: application/json' -d '{}')"
json_assert "$INFO_OK" 'data.get("Code") == 0 and data["list"].get("IsLicense") is True and data["list"].get("IsAuthLimit") is True and data["list"].get("AuthRemainingTimeDays", -1) >= 0'
GATE_OK="$(curl -sS -X POST "http://127.0.0.1:8081/supportDevice" \
  -H 'Content-Type: application/json' -d '{}')"
if printf '%s' "$GATE_OK" | grep -q '"code":4030'; then
  echo "license gate still blocks API after activation: $GATE_OK" >&2
  exit 1
fi

echo "==> invalid / mismatched auth code must not overwrite active license"
BEFORE_ACTIVE="$(cat "$APP_DIR/data/auth/active.dat")"
BAD_WRITE="$(curl -fsS -X POST "http://127.0.0.1:8081/WitePhysicalID" \
  -H 'Content-Type: application/json' -d '{"authCode":"not-a-valid-license-code"}')"
json_assert "$BAD_WRITE" 'data.get("code") == -1'
WRONG_MACHINE_RESP="$(curl -fsS -X POST "http://127.0.0.1:5566/AddSystemAuthCode" \
  -H "Authorization: Bearer $TOKEN" \
  -H 'Content-Type: application/json' \
  -d '{"Code":"0000000000000000","Project":"FcxWeb","IsAuthLimit":1,"AuthorizationDays":30}')"
json_assert "$WRONG_MACHINE_RESP" 'data.get("code") == 0'
WRONG_CODE="$(json_get "$WRONG_MACHINE_RESP" 'data.get("AuthCode") or data["data"]["AuthCode"]')"
WRONG_WRITE="$(curl -fsS -X POST "http://127.0.0.1:8081/WitePhysicalID" \
  -H 'Content-Type: application/json' \
  -d "{\"authCode\":\"$WRONG_CODE\"}")"
json_assert "$WRONG_WRITE" 'data.get("code") == -1'
AFTER_ACTIVE="$(cat "$APP_DIR/data/auth/active.dat")"
[ "$BEFORE_ACTIVE" = "$AFTER_ACTIVE" ] || { echo "invalid auth code overwrote active.dat" >&2; exit 1; }

echo "==> OEM license.lic from store and upload to main app"
curl -fsS "http://127.0.0.1:5566/static/company/license.lic" -o "$SMOKE_DIR/license.lic"
[ -s "$SMOKE_DIR/license.lic" ] || { echo "store license.lic is empty" >&2; exit 1; }

printf 'invalid-license-file' > "$SMOKE_DIR/bad.lic"
BAD_LIC="$(curl -fsS -X POST "http://127.0.0.1:8081/AuthUpload" -F "file=@$SMOKE_DIR/bad.lic")"
json_assert "$BAD_LIC" 'data.get("Code") == -2 and data.get("Oem") is False'

UPLOAD_RESP="$(curl -fsS -X POST "http://127.0.0.1:8081/AuthUpload" -F "file=@$SMOKE_DIR/license.lic")"
json_assert "$UPLOAD_RESP" 'data.get("Code") == 0 and data.get("Oem") is True'

INFO_OEM="$(curl -fsS -X POST "http://127.0.0.1:8081/GetAuthLicenseInfo" \
  -H 'Content-Type: application/json' -d '{}')"
json_assert "$INFO_OEM" 'data.get("Code") == 0 and data["list"].get("IsOEM") is True and bool(data["list"].get("SystemName"))'

echo "==> check main app /license page"
APP_PAGE="$(curl -fsS "http://127.0.0.1:8081/license")"
printf '%s' "$APP_PAGE" | grep -q '<div id="app"' || { echo "main app /license page not served" >&2; exit 1; }

cleanup
STORE_PID=""
APP_PID=""

echo "ALL VERIFICATIONS PASSED"
