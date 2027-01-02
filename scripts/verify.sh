#!/usr/bin/env bash
# 全量验收脚本：后端 gofmt/build/vet + 许可/商店/主项目单测 + 两个前端 type-check + 全量构建
# + 双后台 Store(5566) 与 FcxWeb(8081) 端到端：Setup、HttpOnly Cookie 会话、CSRF、授权码、
#   Ed25519 active.dat / license.lic 验签、static/company/license.lic 落盘与逐用户 OEM 配置隔离。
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

  echo "==> unit tests (packages/license / FcxWeb auth+password+route policy / FcxWeb-Store)"
  (cd "$ROOT/packages/license" && go test ./...)
  (cd "$ROOT/FcxWeb/backend" && go test ./internal/utils/passwordutil ./internal/routers)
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

echo "==> end-to-end dual-portal auth & signed license smoke (dist/$PLATFORM)"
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
rm -f "$APP_DIR/data/auth/active.dat" "$APP_DIR/data/auth/machine-id"

CAPTURE="$SMOKE_DIR/capture.txt"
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
safe_builtins = {"any": any, "all": all, "bool": bool, "len": len, "str": str, "int": int, "float": float, "isinstance": isinstance}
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

cookie_value() {
  local jar="$1"
  local name="$2"
  awk -v n="$name" '$6 == n { value = $7 } END { print value }' "$jar"
}

# 通过 Cookie jar + 双提交 CSRF 头访问 Store API；不携带任何持久化 Bearer token。
store_call() {
  local jar="$1"
  local method="$2"
  local path="$3"
  local body="${4:-}"
  local csrf
  csrf="$(cookie_value "$jar" store_csrf)"
  local args=(-sS -b "$jar" -c "$jar" -X "$method" "http://127.0.0.1:5566$path" -H "X-CSRF-Token: $csrf" -H "Origin: http://127.0.0.1:5566")
  if [ -n "$body" ]; then
    args+=(-H 'Content-Type: application/json' -d "$body")
  fi
  curl "${args[@]}"
}

# 通过 Cookie jar + XSRF 头访问 FcxWeb API。
app_call() {
  local jar="$1"
  local method="$2"
  local path="$3"
  local body="${4:-}"
  local csrf
  csrf="$(cookie_value "$jar" XSRF-TOKEN)"
  local args=(-sS -b "$jar" -c "$jar" -X "$method" "http://127.0.0.1:8081$path" -H "X-XSRF-TOKEN: $csrf" -H "Origin: http://127.0.0.1:8081")
  if [ -n "$body" ]; then
    args+=(-H 'Content-Type: application/json' -d "$body")
  fi
  curl "${args[@]}"
}

echo "==> start FcxWeb-Store on http://127.0.0.1:5566"
(
  cd "$STORE_DIR"
  exec env \
    STORE_HOST=127.0.0.1 \
    STORE_PORT=5566 \
    STORE_DATA_DIR="$STORE_DIR/data" \
    STORE_FRONTEND_DIR="$STORE_FRONTEND" \
    STORE_SETUP_TOKEN="verify-setup-token" \
    ./fcxwebstoreserver
) > "$SMOKE_DIR/store.log" 2>&1 &
STORE_PID=$!
wait_http "http://127.0.0.1:5566/healthz" "FcxWeb-Store" "$SMOKE_DIR/store.log"

echo "==> start FcxWeb on http://127.0.0.1:8081"
mkdir -p "$APP_DIR/data/db"
python3 - "$ROOT/FcxWeb/backend/migrations/schema.sql" "$ROOT/FcxWeb/backend/migrations/seed.sql" "$APP_DIR/data/db/fcxweb.db" <<'PYSEED'
import sqlite3, sys
schema, seed, db = sys.argv[1], sys.argv[2], sys.argv[3]
conn = sqlite3.connect(db)
for path in (schema, seed):
    with open(path, 'r', encoding='utf-8') as fh:
        conn.executescript(fh.read())
conn.commit()
conn.close()
PYSEED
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
    JWT_KEY="verify-jwt-signing-key-0123456789abcdef" \
    FCXWEB_DEBUG_TOKEN="verify-debug-token" \
    ./fcxwebserver
) > "$SMOKE_DIR/fcxweb.log" 2>&1 &
APP_PID=$!
wait_http "http://127.0.0.1:8081/healthz" "FcxWeb" "$SMOKE_DIR/fcxweb.log"

# 隔离 smoke 数据库：为已知管理员设置合规 v2 scrypt 口令，用于验证已授权后的管理员操作。
python3 - "$APP_DIR/data/db/fcxweb.db" "SmokeAdmin123" <<'PYADMIN'
import base64, hashlib, sqlite3, sys
db, password = sys.argv[1], sys.argv[2]
salt = b'smoke-admin-salt'
key = hashlib.scrypt(password.encode(), salt=salt, n=32768, r=8, p=1, dklen=32, maxmem=64*1024*1024)
h = "$scrypt$ln=15,r=8,p=1${}${}".format(
    base64.b64encode(salt).decode().rstrip('='),
    base64.b64encode(key).decode().rstrip('='),
)
conn = sqlite3.connect(db)
conn.execute("UPDATE user SET username='smokeadmin', password=?, disabled=0, must_change_password=0, failed_login_count=0, locked_until=NULL, credential_version=0, role='Admin' WHERE id=1", (h,))
conn.commit()
conn.close()
PYADMIN
ADMIN_JAR="$SMOKE_DIR/app-admin.cookies"
curl -fsS -c "$ADMIN_JAR" "http://127.0.0.1:8081/license" -o /dev/null
ADMIN_LOGIN="$(app_call "$ADMIN_JAR" POST /login '{"Username":"smokeadmin","password":"SmokeAdmin123"}')"
json_assert "$ADMIN_LOGIN" 'data.get("code") == 1000'

echo "==> store frontend routes and fail-closed setup"
PAGE_SETUP="$(curl -fsS "http://127.0.0.1:5566/setup")"
grep -q '<div id="app"' <<< "$PAGE_SETUP" || { echo "store /setup page not served" >&2; exit 1; }
for route in / /admin /user/authentication/login; do
  STATUS="$(curl -sS -o /dev/null -w '%{http_code} %{redirect_url}' "http://127.0.0.1:5566$route")"
  case "$STATUS" in
    302*"/setup") ;;
    *) echo "uninitialized $route must redirect to /setup, got: $STATUS" >&2; exit 1 ;;
  esac
done
for route in /login /register; do
  PAGE="$(curl -fsSL "http://127.0.0.1:5566$route")"
  grep -q '<div id="app"' <<< "$PAGE" || { echo "legacy store $route page not redirected to SPA" >&2; exit 1; }
done
STORE_JAR="$SMOKE_DIR/store.cookies"
# GET SPA 入口会签发 store_csrf 双提交 Cookie。
curl -fsS -c "$STORE_JAR" "http://127.0.0.1:5566/setup" -o /dev/null
STATUS_RESP="$(curl -fsS -b "$STORE_JAR" -c "$STORE_JAR" "http://127.0.0.1:5566/store/v1/setup/status")"
json_assert "$STATUS_RESP" 'data.get("code") == 0 and data["data"].get("initialized") is False'
SETUP_BAD="$(store_call "$STORE_JAR" POST /store/v1/setup/admin '{"setupToken":"wrong","username":"admin","email":"admin@example.com","password":"AdminPass123"}')"
json_assert "$SETUP_BAD" 'data.get("code") != 0'
SETUP_OK="$(store_call "$STORE_JAR" POST /store/v1/setup/admin '{"setupToken":"verify-setup-token","username":"admin","email":"admin@example.com","password":"AdminPass123"}')"
json_assert "$SETUP_OK" 'data.get("code") == 0 and data["data"]["user"].get("isAdmin") is True'
SETUP_AGAIN="$(store_call "$STORE_JAR" POST /store/v1/setup/admin '{"setupToken":"verify-setup-token","username":"admin2","email":"admin2@example.com","password":"AdminPass123"}')"
json_assert "$SETUP_AGAIN" 'data.get("code") != 0'
SETUP_REDIRECT="$(curl -sS -o /dev/null -w '%{http_code} %{redirect_url}' "http://127.0.0.1:5566/setup")"
[ "$SETUP_REDIRECT" = "302 http://127.0.0.1:5566/admin" ] || { echo "initialized /setup must redirect to /admin, got: $SETUP_REDIRECT" >&2; exit 1; }
for route in /user/authentication/login /user/authentication/register /admin /admin/overview; do
  PAGE="$(curl -fsS "http://127.0.0.1:5566$route")"
  grep -q '<div id="app"' <<< "$PAGE" || { echo "store $route page not served" >&2; exit 1; }
done

echo "==> store cookie login (no token in body) and admin session"
LOGIN_RESP="$(store_call "$STORE_JAR" POST /store/v1/auth/login '{"name":"admin","password":"AdminPass123"}')"
json_assert "$LOGIN_RESP" 'data.get("code") == 0 and data["data"]["user"].get("isAdminSession") is True and "token" not in data["data"]'
SESSION_TOKEN="$(cookie_value "$STORE_JAR" store_session)"
[ -n "$SESSION_TOKEN" ] || { echo "store login did not set store_session cookie" >&2; exit 1; }
ME_RESP="$(curl -fsS -b "$STORE_JAR" -c "$STORE_JAR" "http://127.0.0.1:5566/store/v1/auth/me")"
json_assert "$ME_RESP" 'data.get("code") == 0 and data["data"]["user"].get("name") == "admin"'
OVERVIEW_RESP="$(curl -fsS -b "$STORE_JAR" -c "$STORE_JAR" "http://127.0.0.1:5566/store-admin/v1/overview")"
json_assert "$OVERVIEW_RESP" 'data.get("code") == 0 and data["data"].get("users") == 1 and data["data"].get("admins") == 1'

echo "==> main app unlicensed state, machine code and license gate"
APP_JAR="$SMOKE_DIR/app.cookies"
curl -fsS -c "$APP_JAR" "http://127.0.0.1:8081/license" -o /dev/null
PHYS_RESP="$(app_call "$APP_JAR" POST /GetPhysicalIDCheck '{}')"
json_assert "$PHYS_RESP" 'data.get("code") == -1'
MACHINE_CODE="$(json_get "$PHYS_RESP" 'data.get("ProtectedID") or data.get("id")')"
grep -Eq '^[0-9A-F]{16}$' <<< "$MACHINE_CODE" || { echo "unexpected machine code: $MACHINE_CODE" >&2; exit 1; }
echo "machine code: $MACHINE_CODE"

CHECK_RESP="$(curl -fsS "http://127.0.0.1:8081/checkLicense")"
json_assert "$CHECK_RESP" 'data.get("islicense") is False'
GATE_RESP="$(app_call "$APP_JAR" POST /supportDevice '{}')"
json_assert "$GATE_RESP" 'data.get("code") == 4030'
OLD_WRITE="$(app_call "$APP_JAR" POST /WitePhysicalID '{"authCode":"x"}')"
json_assert "$OLD_WRITE" 'data.get("code") == 410'

echo "==> invalid auth code while unlicensed must fail without creating active.dat"
BAD_WRITE="$(app_call "$APP_JAR" POST /WritePhysicalID '{"authCode":"not-a-valid-license-code"}')"
json_assert "$BAD_WRITE" 'data.get("code") == -1'
[ ! -f "$APP_DIR/data/auth/active.dat" ] || { echo "invalid auth code unexpectedly created active.dat" >&2; exit 1; }

echo "==> create unsigned auth code in store and activate main app"
ADD_RESP="$(store_call "$STORE_JAR" POST /store/v1/auth-codes "{\"machineCode\":\"$MACHINE_CODE\",\"project\":\"FcxWeb\",\"isAuthLimit\":1,\"authorizationDays\":365}")"
json_assert "$ADD_RESP" 'data.get("code") == 0 and len(data["data"]["authCode"].get("authCode", "")) > 64 and not data["data"]["authCode"].get("authCode", "").startswith("FCXLSIG1.")'
AUTH_CODE="$(json_get "$ADD_RESP" 'data["data"]["authCode"]["authCode"]')"

WRITE_RESP="$(app_call "$APP_JAR" POST /WritePhysicalID "{\"authCode\":\"$AUTH_CODE\"}")"
json_assert "$WRITE_RESP" 'data.get("code") == 0'
[ -f "$APP_DIR/data/auth/active.dat" ] || { echo "active.dat was not written" >&2; exit 1; }
if grep -q '^FCXLSIG1\.' "$APP_DIR/data/auth/active.dat"; then echo "active.dat should not be a signed envelope" >&2; exit 1; fi
grep -Eq '^[0-9a-fA-F]+$' "$APP_DIR/data/auth/active.dat" || { echo "active.dat is not a hex auth code" >&2; exit 1; }
PHYS_OK="$(app_call "$APP_JAR" POST /GetPhysicalIDCheck '{}')"
json_assert "$PHYS_OK" 'data.get("code") == 0 and data.get("IsLicense") is True'
CHECK_OK="$(curl -fsS "http://127.0.0.1:8081/checkLicense")"
json_assert "$CHECK_OK" 'data.get("islicense") is True'
INFO_OK="$(app_call "$ADMIN_JAR" POST /GetAuthLicenseInfo '{}')"
json_assert "$INFO_OK" 'data.get("Code") == 0 and data["list"].get("IsLicense") is True and data["list"].get("AuthRemainingTimeDays", -1) >= 0'

echo "==> licensed activation requires admin session and must not overwrite active.dat"
BEFORE_ACTIVE="$(cat "$APP_DIR/data/auth/active.dat")"
ANON_WRITE="$(app_call "$APP_JAR" POST /WritePhysicalID '{"authCode":"not-a-valid-license-code"}')"
json_assert "$ANON_WRITE" 'data.get("code") == 401'
BAD_WRITE="$(app_call "$ADMIN_JAR" POST /WritePhysicalID '{"authCode":"not-a-valid-license-code"}')"
json_assert "$BAD_WRITE" 'data.get("code") == -1'
WRONG_MACHINE_RESP="$(store_call "$STORE_JAR" POST /store/v1/auth-codes '{"machineCode":"0000000000000000","project":"FcxWeb","isAuthLimit":1,"authorizationDays":30}')"
json_assert "$WRONG_MACHINE_RESP" 'data.get("code") == 0'
WRONG_CODE="$(json_get "$WRONG_MACHINE_RESP" 'data["data"]["authCode"]["authCode"]')"
WRONG_WRITE="$(app_call "$ADMIN_JAR" POST /WritePhysicalID "{\"authCode\":\"$WRONG_CODE\"}")"
json_assert "$WRONG_WRITE" 'data.get("code") == -1'
AFTER_ACTIVE="$(cat "$APP_DIR/data/auth/active.dat")"
[ "$BEFORE_ACTIVE" = "$AFTER_ACTIVE" ] || { echo "invalid activation overwrote active.dat" >&2; exit 1; }

echo "==> static signed license.lic and OEM upload to main app"
SAVE_OEM="$(store_call "$STORE_JAR" PUT /store/v1/company-license '{"oem":{"systemName":"验证系统","systemCompany":"验证公司","systemAPPName":"VerifyApp","authCode":"OEM-CODE","authSecretKey":"OEM-KEY","authSecretContent":"OEM-CONTENT"}}')"
json_assert "$SAVE_OEM" 'data.get("code") == 0'
LICENSE_URL="$(json_get "$SAVE_OEM" 'data["data"].get("licenseUrl")')"
[ "$LICENSE_URL" = "/static/company/license.lic" ] || { echo "unexpected licenseUrl: $LICENSE_URL" >&2; exit 1; }
[ -f "$STORE_DIR/data/static/company/license.lic" ] || { echo "license.lic was not written to static/company/" >&2; exit 1; }
curl -fsS "http://127.0.0.1:5566$LICENSE_URL" -o "$SMOKE_DIR/license.lic"
[ -s "$SMOKE_DIR/license.lic" ] || { echo "license.lic is empty" >&2; exit 1; }
if grep -q '^FCXLSIG1\.' "$SMOKE_DIR/license.lic"; then echo "license.lic should not be a signed envelope" >&2; exit 1; fi

printf 'invalid-license-file' > "$SMOKE_DIR/bad.lic"
APP_CSRF="$(cookie_value "$ADMIN_JAR" XSRF-TOKEN)"
BAD_LIC="$(curl -sS -b "$ADMIN_JAR" -c "$ADMIN_JAR" -X POST "http://127.0.0.1:8081/AuthUpload" -H "Origin: http://127.0.0.1:8081" -H "X-XSRF-TOKEN: $APP_CSRF" -F "file=@$SMOKE_DIR/bad.lic")"
json_assert "$BAD_LIC" 'data.get("Code") == -2 and data.get("Oem") is False'
UPLOAD_RESP="$(curl -sS -b "$ADMIN_JAR" -c "$ADMIN_JAR" -X POST "http://127.0.0.1:8081/AuthUpload" -H "Origin: http://127.0.0.1:8081" -H "X-XSRF-TOKEN: $APP_CSRF" -F "file=@$SMOKE_DIR/license.lic")"
json_assert "$UPLOAD_RESP" 'data.get("Code") == 0 and data.get("Oem") is True'
INFO_OEM="$(app_call "$ADMIN_JAR" POST /GetAuthLicenseInfo '{}')"
json_assert "$INFO_OEM" 'data.get("Code") == 0 and data["list"].get("IsOEM") is True and data["list"].get("SystemName") == "验证系统"'

echo "==> store user/admin portal isolation (registration fail-closed + non-admin denied admin APIs)"
REG_CLOSED="$(store_call "$STORE_JAR" POST /store/v1/auth/register '{"username":"alice","email":"alice@example.com","password":"AlicePass123","welcomeCode":"WELCOME-1"}')"
json_assert "$REG_CLOSED" 'data.get("code") != 0'
SETTINGS_SAVE="$(store_call "$STORE_JAR" PUT /store-admin/v1/settings '{"registrationOpen":true,"welcomeCode":""}')"
json_assert "$SETTINGS_SAVE" 'data.get("code") == 0'
REG_EMPTY="$(store_call "$STORE_JAR" POST /store/v1/auth/register '{"username":"alice","email":"alice@example.com","password":"AlicePass123","welcomeCode":""}')"
json_assert "$REG_EMPTY" 'data.get("code") != 0'
SETTINGS_SAVE="$(store_call "$STORE_JAR" PUT /store-admin/v1/settings '{"registrationOpen":true,"welcomeCode":"WELCOME-1"}')"
json_assert "$SETTINGS_SAVE" 'data.get("code") == 0'
REG_OK="$(store_call "$STORE_JAR" POST /store/v1/auth/register '{"username":"alice","email":"alice@example.com","password":"AlicePass123","welcomeCode":"welcome-1"}')"
json_assert "$REG_OK" 'data.get("code") == 0 and data["data"]["user"].get("isAdmin") is False'
ALICE_JAR="$SMOKE_DIR/alice.cookies"
curl -fsS -c "$ALICE_JAR" "http://127.0.0.1:5566/store/v1/auth/csrf" -o /dev/null
ALICE_LOGIN="$(store_call "$ALICE_JAR" POST /store/v1/auth/login '{"name":"alice","password":"AlicePass123"}')"
json_assert "$ALICE_LOGIN" 'data.get("code") == 0 and data["data"]["user"].get("isAdminSession") is False'
ADMIN_DENIED="$(curl -sS -b "$ALICE_JAR" -o "$SMOKE_DIR/denied.json" -w '%{http_code}' "http://127.0.0.1:5566/store-admin/v1/overview")"
[ "$ADMIN_DENIED" = "403" ] || { echo "non-admin must be denied admin overview, got $ADMIN_DENIED" >&2; exit 1; }
ALICE_LICENSE="$(curl -fsS -b "$ALICE_JAR" -c "$ALICE_JAR" "http://127.0.0.1:5566/store/v1/company-license")"
json_assert "$ALICE_LICENSE" 'data.get("code") == 0 and "验证系统" not in data["data"]["oem"].get("systemName") and "alice" in data["data"]["oem"].get("systemName") and data["data"]["licenseUrl"] == "/static/company/license.lic"'
ADMIN_LICENSE="$(curl -fsS -b "$STORE_JAR" -c "$STORE_JAR" "http://127.0.0.1:5566/store/v1/company-license")"
json_assert "$ADMIN_LICENSE" 'data.get("code") == 0 and data["data"]["oem"].get("systemName") == "验证系统"'
# 用户注销后会话 Cookie 立即失效。
store_call "$ALICE_JAR" POST /store/v1/auth/logout '{}' >/dev/null
ALICE_ME_STATUS="$(curl -sS -b "$ALICE_JAR" -o /dev/null -w '%{http_code}' "http://127.0.0.1:5566/store/v1/auth/me")"
[ "$ALICE_ME_STATUS" = "401" ] || { echo "logged out session must return 401, got $ALICE_ME_STATUS" >&2; exit 1; }

echo "==> check main app /license page"
APP_PAGE="$(curl -fsS "http://127.0.0.1:8081/license")"
grep -q '<div id="app"' <<< "$APP_PAGE" || { echo "main app /license page not served" >&2; exit 1; }

cleanup
STORE_PID=""
APP_PID=""

echo "ALL VERIFICATIONS PASSED"
