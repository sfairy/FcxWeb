#!/usr/bin/env bun
/**
 * FcxWeb 本地一键开发启动器（参考 HomeOS-3D ops/dev/dev.mjs）。
 *
 * 一条命令同时拉起两个项目的开发环境：
 *   - FcxWeb-Store 后端 Go（5566） + 前端 Vite HMR（5567）
 *   - FcxWeb       后端 Go（8081，调试端口 6060） + 前端 Vite HMR（8082）
 *
 * 额外能力：
 *   - 首次启动自动初始化主项目 SQLite（migrations/schema.sql + seed.sql）；
 *   - 首次启动自动通过本地 FcxWeb-Store 签发并激活主项目开发授权（不限期）；
 *   - Go 后端源码改动自动重新编译并重启（--no-watch 可关闭）；
 *   - Ctrl-C / SIGTERM 优雅停止全部子进程。
 *
 * 用法：
 *   bun run dev                  # 两个项目完整开发模式
 *   bun run dev --lan            # 绑定 0.0.0.0，局域网可访问
 *   bun run dev --backend-only   # 只启动两个后端（不启 Vite）
 *   bun run dev --no-watch       # 关闭 Go 后端源码变更自动重启
 *   bun run dev --no-activate    # 跳过开发授权自动激活
 */
import { Database } from "bun:sqlite";
import { spawn, spawnSync } from "node:child_process";
import fs from "node:fs";
import net from "node:net";
import os from "node:os";
import path from "node:path";
import { fileURLToPath } from "node:url";

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const APP_BACKEND = path.join(ROOT, "FcxWeb", "backend");
const APP_FRONTEND = path.join(ROOT, "FcxWeb", "frontend");
const STORE_BACKEND = path.join(ROOT, "FcxWeb-Store", "backend");
const STORE_FRONTEND = path.join(ROOT, "FcxWeb-Store", "frontend");
const LICENSE_PKG = path.join(ROOT, "packages", "license");

const RUNTIME_DIR = path.join(ROOT, ".runtime", "dev");
const BIN_DIR = path.join(RUNTIME_DIR, "bin");
// 主项目运行期数据目录与生产默认布局保持一致（FcxWeb/backend/data），
// 授权激活后写入的 data/auth/active.dat 即位于 FcxWeb/backend/data/auth/active.dat。
const APP_STATE_DIR = path.join(APP_BACKEND, "data");
const APP_DB_PATH = path.join(RUNTIME_DIR, "fcxweb.db");
const STORE_DATA_DIR = path.join(RUNTIME_DIR, "store-data");
const VITE_BIN = path.join(ROOT, "node_modules", "vite", "bin", "vite.js");

const HOST = "127.0.0.1";
const LAN_HOST = "0.0.0.0";

const LAN_FLAG = "--lan";
const BACKEND_ONLY_FLAG = "--backend-only";
const NO_WATCH_FLAG = "--no-watch";
const NO_ACTIVATE_FLAG = "--no-activate";
const KNOWN_FLAGS = new Set([LAN_FLAG, BACKEND_ONLY_FLAG, NO_WATCH_FLAG, NO_ACTIVATE_FLAG]);

const PORTS = {
  appApi: 8081,
  storeApi: 5566,
  viteApp: 8082,
  viteStore: 5567,
  appDebug: Number(process.env.FCXWEB_DEBUG_PORT || 6060),
};

const ADMIN_USERNAME = (process.env.STORE_ADMIN_USERNAME || "admin").trim();
const STORE_SETUP_TOKEN = (process.env.STORE_SETUP_TOKEN || "fcxweb-local-dev-setup-token").trim();
const DEV_CRED_FILE = path.join(RUNTIME_DIR, "store-admin-dev.json");
const DEV_JWT_FILE = path.join(RUNTIME_DIR, "jwt.key");

function randomDevPassword() {
  const letters = "ABCDEFGHJKLMNPQRSTUVWXYZabcdefghijkmnpqrstuvwxyz";
  const digits = "23456789";
  const bytes = new Uint8Array(16);
  crypto.getRandomValues(bytes);
  let out = "";
  for (let i = 0; i < 16; i++) {
    const source = i % 2 === 0 ? letters : letters + digits;
    out += source[bytes[i] % source.length];
  }
  return "Dev" + out + "9";
}

function resolveDevJwtKey() {
  const fromEnv = String(process.env.JWT_KEY || process.env.JWT_SECRET || "").trim();
  if (fromEnv) return fromEnv;
  try {
    if (fs.existsSync(DEV_JWT_FILE)) {
      const saved = fs.readFileSync(DEV_JWT_FILE, "utf8").trim();
      if (saved.length >= 16) return saved;
    }
  } catch {
    // 重新生成
  }
  const bytes = new Uint8Array(32);
  crypto.getRandomValues(bytes);
  const key = Array.from(bytes, (b) => b.toString(16).padStart(2, "0")).join("");
  fs.mkdirSync(RUNTIME_DIR, { recursive: true });
  fs.writeFileSync(DEV_JWT_FILE, key, { mode: 0o600 });
  return key;
}

function resolveDevAdminCredentials() {
  if (process.env.STORE_ADMIN_PASSWORD) {
    return { username: ADMIN_USERNAME, password: process.env.STORE_ADMIN_PASSWORD.trim(), generated: false };
  }
  try {
    if (fs.existsSync(DEV_CRED_FILE)) {
      const saved = JSON.parse(fs.readFileSync(DEV_CRED_FILE, "utf8"));
      if (saved?.username && saved?.password) return { ...saved, generated: false };
    }
  } catch {
    // 重新生成
  }
  const password = randomDevPassword();
  fs.mkdirSync(RUNTIME_DIR, { recursive: true });
  fs.writeFileSync(DEV_CRED_FILE, JSON.stringify({ username: ADMIN_USERNAME, password }, null, 2), { mode: 0o600 });
  return { username: ADMIN_USERNAME, password, generated: true };
}

function existingStoreUsernames() {
  const dbPath = path.join(STORE_DATA_DIR, "fcxweb-store.db");
  if (!fs.existsSync(dbPath)) return [];
  try {
    const db = new Database(dbPath, { readonly: true });
    const rows = db.query("SELECT name FROM users").all();
    db.close();
    return rows.map((row) => String(row.name || "").trim()).filter(Boolean);
  } catch {
    return [];
  }
}

function createCookieJar() {
  const cookies = new Map();
  return {
    absorb(response) {
      const list = typeof response.headers.getSetCookie === "function" ? response.headers.getSetCookie() : [];
      for (const raw of list) {
        const first = String(raw).split(";")[0];
        const idx = first.indexOf("=");
        if (idx <= 0) continue;
        const name = first.slice(0, idx).trim();
        const value = first.slice(idx + 1).trim();
        if (/expires=Thu, 01 Jan 1970/i.test(raw) || value === "") cookies.delete(name);
        else cookies.set(name, value);
      }
    },
    header() {
      return [...cookies.entries()].map(([k, v]) => `${k}=${v}`).join("; ");
    },
    get(name) {
      return cookies.get(name) || "";
    },
  };
}

const IS_WINDOWS = process.platform === "win32";
const sleep = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

function log(message) {
  console.log(`[dev] ${message}`);
}

function fail(message) {
  console.error(`[dev] ⚠ ${message}`);
}

function parseOptions(argv) {
  const unknown = argv.filter((item) => !KNOWN_FLAGS.has(item));
  if (unknown.length > 0) {
    log(`忽略了无法识别的参数：${unknown.join(" ")}（支持 ${[...KNOWN_FLAGS].join(" / ")}）`);
  }
  return {
    lan: argv.includes(LAN_FLAG),
    backendOnly: argv.includes(BACKEND_ONLY_FLAG),
    noWatch: argv.includes(NO_WATCH_FLAG),
    noActivate: argv.includes(NO_ACTIVATE_FLAG),
  };
}

function primaryLanAddress() {
  let interfaces;
  try {
    interfaces = os.networkInterfaces();
  } catch {
    return "";
  }
  const candidates = [];
  for (const entries of Object.values(interfaces ?? {})) {
    for (const entry of entries ?? []) {
      if (entry.family !== "IPv4" && entry.family !== 4) continue;
      if (entry.internal) continue;
      if (entry.address.startsWith("169.254.")) continue;
      candidates.push(entry.address);
    }
  }
  const isPrivate = (address) =>
    address.startsWith("192.168.") || address.startsWith("10.") || /^172\.(1[6-9]|2\d|3[01])\./.test(address);
  return candidates.find(isPrivate) ?? candidates[0] ?? "";
}

function isPortListening(port, host = HOST) {
  return new Promise((resolve) => {
    const socket = net.connect({ port, host });
    let settled = false;
    const finish = (value) => {
      if (settled) return;
      settled = true;
      socket.destroy();
      resolve(value);
    };
    socket.setTimeout(500);
    socket.once("connect", () => finish(true));
    socket.once("timeout", () => finish(false));
    socket.once("error", () => finish(false));
  });
}

async function waitForPort(port, timeoutMs, shouldStop) {
  const deadline = Date.now() + timeoutMs;
  while (Date.now() < deadline && !shouldStop()) {
    if (await isPortListening(port)) return true;
    await sleep(250);
  }
  return isPortListening(port);
}

async function ensurePortsAvailable(options) {
  const expected = [
    [PORTS.storeApi, "授权商店 API"],
    [PORTS.appApi, "FcxWeb API"],
    [PORTS.appDebug, "FcxWeb 调试端口"],
  ];
  if (!options.backendOnly) {
    expected.push([PORTS.viteApp, "FcxWeb Vite"], [PORTS.viteStore, "授权商店 Vite"]);
  }
  const results = await Promise.all(
    expected.map(async ([port, name]) => [port, name, await isPortListening(port)]),
  );
  const occupied = results.filter(([, , listening]) => listening);
  if (occupied.length === 0) return;
  console.error("⚠ 检测到端口已被占用，本次启动已中止（未拉起任何进程）：");
  for (const [port, name] of occupied) console.error(`  - ${port}（${name}）已有服务在监听`);
  console.error("  最常见的原因是上一份开发实例未退出，或已有终端在跑 Vite / 后端。");
  console.error("  请先停止已有实例：关闭对应终端，或执行 `pkill -f scripts/dev.mjs`。");
  process.exit(1);
}

function ensureFrontendDependencies() {
  if (fs.existsSync(VITE_BIN)) return;
  log("未找到前端依赖，执行 bun install --frozen-lockfile …");
  const result = spawnSync(process.execPath, ["install", "--frozen-lockfile"], {
    cwd: ROOT,
    env: process.env,
    stdio: "inherit",
  });
  if (result.error) throw result.error;
  if (result.status !== 0) throw new Error(`bun install 失败（退出码 ${result.status}）`);
  if (!fs.existsSync(VITE_BIN)) throw new Error("安装后仍未找到 node_modules/vite，请检查工作区依赖。");
}

function ensureDirectories() {
  fs.mkdirSync(BIN_DIR, { recursive: true });
  fs.mkdirSync(path.join(APP_STATE_DIR, "auth"), { recursive: true });
  fs.mkdirSync(STORE_DATA_DIR, { recursive: true });
}

/**
 * 主项目开发库：首次启动导入 schema + seed；之后每次启动重放幂等的 schema.sql，
 * 自动补齐后续版本新增的表/索引（不覆盖已有数据，免 sqlite3 CLI）。
 */
function ensureMainDatabase() {
  let freshInit = !fs.existsSync(APP_DB_PATH);
  if (!freshInit) {
    try {
      const db = new Database(APP_DB_PATH, { readonly: true });
      const row = db.query("SELECT count(*) AS count FROM sqlite_master WHERE type = 'table'").get();
      db.close();
      freshInit = !row || Number(row.count) === 0;
    } catch {
      freshInit = true;
    }
  }
  if (freshInit) {
    for (const suffix of ["", "-wal", "-shm"]) {
      fs.rmSync(`${APP_DB_PATH}${suffix}`, { force: true });
    }
  }
  const schemaPath = path.join(APP_BACKEND, "migrations", "schema.sql");
  const seedPath = path.join(APP_BACKEND, "migrations", "seed.sql");
  const db = new Database(APP_DB_PATH);
  let addedTables = 0;
  try {
    const before = db.query("SELECT count(*) AS count FROM sqlite_master WHERE type = 'table'").get();
    const beforeCount = Number(before?.count ?? 0);
    db.exec(fs.readFileSync(schemaPath, "utf8"));
    const after = db.query("SELECT count(*) AS count FROM sqlite_master WHERE type = 'table'").get();
    addedTables = Math.max(0, Number(after?.count ?? 0) - beforeCount);
    if (freshInit && fs.existsSync(seedPath)) db.exec(fs.readFileSync(seedPath, "utf8"));
  } finally {
    db.close();
  }
  for (const suffix of ["-wal", "-shm"]) {
    fs.rmSync(`${APP_DB_PATH}${suffix}`, { force: true });
  }
  if (freshInit) {
    log(`已初始化主项目开发数据库：${path.relative(ROOT, APP_DB_PATH)}（schema + seed）`);
  } else if (addedTables > 0) {
    log(`已补齐主项目开发数据库缺失表：${path.relative(ROOT, APP_DB_PATH)}（新增 ${addedTables} 张表）`);
  }
}

const goEnv = { ...process.env, CGO_ENABLED: "1" };
if (!goEnv.GOMODCACHE && fs.existsSync(path.join(os.homedir(), "go", "pkg", "mod"))) {
  goEnv.GOMODCACHE = process.env.FCXWEB_GOMODCACHE || path.join(os.homedir(), "go", "pkg", "mod");
}
goEnv.GOPROXY = process.env.FCXWEB_GOPROXY || process.env.GOPROXY || "https://goproxy.cn,direct";

function buildGoBinary(name, cwd, target, label) {
  fs.mkdirSync(BIN_DIR, { recursive: true });
  const destination = path.join(BIN_DIR, name);
  const temporary = path.join(BIN_DIR, `${name}.building`);
  fs.rmSync(temporary, { force: true });
  log(`编译 ${label}…`);
  const result = spawnSync("go", ["build", "-o", temporary, target], {
    cwd,
    env: goEnv,
    stdio: "inherit",
  });
  if (result.error) {
    fail(`无法执行 go build：${result.error.message}`);
    return false;
  }
  if (result.status !== 0) {
    fs.rmSync(temporary, { force: true });
    fail(`${label} 编译失败（退出码 ${result.status}）`);
    return false;
  }
  fs.renameSync(temporary, destination);
  return true;
}

// ---------------------------------------------------------------------------
// 进程管理
// ---------------------------------------------------------------------------
const processes = new Map();
const intentionalStops = new Set();
const watchers = [];
let shuttingDown = false;
let exitCode = 0;
let resolveShutdown;
const shutdownPromise = new Promise((resolve) => {
  resolveShutdown = resolve;
});

function requestShutdown(code = 0) {
  if (shuttingDown) return;
  shuttingDown = true;
  if (typeof code === "number" && code !== 0) exitCode = code;
  resolveShutdown?.();
}

function childAlive(child) {
  return Boolean(child) && child.exitCode === null && child.signalCode === null;
}

function trackChild(label, child) {
  child.on("error", (error) => {
    if (shuttingDown || intentionalStops.has(child)) return;
    fail(`${label} 启动失败：${error.message}`);
    requestShutdown(1);
  });
  child.on("exit", (code, signal) => {
    if (shuttingDown || intentionalStops.has(child)) return;
    const reason = signal ? `signal=${signal}` : `exit=${code ?? "null"}`;
    fail(`${label} 进程已退出（${reason}），正在停止其余服务…`);
    requestShutdown(typeof code === "number" && code !== 0 ? code : 1);
  });
  return child;
}

function spawnTracked(name, label, command, args, options) {
  const child = spawn(command, args, {
    cwd: options.cwd,
    env: options.env,
    stdio: "inherit",
  });
  processes.set(name, child);
  return trackChild(label, child);
}

async function terminateChild(child) {
  if (!childAlive(child)) return;
  if (IS_WINDOWS) {
    spawnSync("taskkill", ["/pid", String(child.pid), "/T", "/F"], { stdio: "ignore" });
    return;
  }
  try {
    child.kill("SIGTERM");
  } catch {
    return;
  }
  const deadline = Date.now() + 5000;
  while (childAlive(child) && Date.now() < deadline) await sleep(100);
  if (childAlive(child)) {
    try {
      child.kill("SIGKILL");
    } catch {
      // 已退出
    }
  }
  const killDeadline = Date.now() + 1500;
  while (childAlive(child) && Date.now() < killDeadline) await sleep(50);
}

// ---------------------------------------------------------------------------
// 后端源码变更：自动重新编译 + 重启
// ---------------------------------------------------------------------------
function createBackendService({ name, label, binaryName, cwd, env, buildTarget }) {
  return {
    name,
    label,
    binaryName,
    binary: path.join(BIN_DIR, binaryName),
    cwd,
    env,
    buildTarget,
    child: null,
    rebuild() {
      return buildGoBinary(this.binaryName, this.cwd, this.buildTarget, this.label);
    },
  };
}

function spawnBackend(service) {
  service.child = spawnTracked(service.name, service.label, service.binary, [], {
    cwd: service.cwd,
    env: service.env,
  });
  return service.child;
}

function startBackendWatcher(service, sourceDirs) {
  let debounceTimer = null;
  let running = false;
  let pending = false;

  const run = async () => {
    if (running || shuttingDown) return;
    running = true;
    try {
      log(`[${service.label}] 检测到 Go 源码变更，重新编译…`);
      const built = service.rebuild();
      if (!built) {
        pending = false;
        log(`[${service.label}] 编译失败，保留旧进程继续运行；修复并保存后会自动重试。`);
        return;
      }
      if (shuttingDown) return;
      const old = service.child;
      if (old) {
        intentionalStops.add(old);
        service.child = null;
        processes.delete(service.name);
        await terminateChild(old);
      }
      if (shuttingDown) return;
      spawnBackend(service);
      log(`[${service.label}] 已重新编译并重启。`);
    } finally {
      running = false;
    }
    if (pending && !shuttingDown) {
      pending = false;
      trigger();
    }
  };

  const trigger = () => {
    if (shuttingDown) return;
    if (running) {
      pending = true;
      return;
    }
    if (debounceTimer) clearTimeout(debounceTimer);
    debounceTimer = setTimeout(() => {
      debounceTimer = null;
      void run();
    }, 400);
  };

  // Bun 1.5 在部分 macOS 版本上的递归 fs.watch 不会投递事件（监听启动后无任何回调），
  // 因此改用轻量快照轮询：只 stat 参与编译的 .go / go.mod / go.sum，按 mtime + size 判断变化。
  // Go 源码树规模在数百文件量级，每 600ms 一轮的开销可以忽略。
  const ignoredDirs = new Set([".git", "node_modules", "vendor", "dist", ".runtime", "logs", "data"]);
  const sourceFiles = (dirs) => {
    const files = [];
    const walk = (dir) => {
      let entries;
      try {
        entries = fs.readdirSync(dir, { withFileTypes: true });
      } catch {
        return;
      }
      for (const entry of entries) {
        if (entry.isDirectory()) {
          if (ignoredDirs.has(entry.name)) continue;
          walk(path.join(dir, entry.name));
        } else if (entry.isFile()) {
          if (
            entry.name.endsWith(".go") ||
            entry.name === "go.mod" ||
            entry.name === "go.sum"
          ) {
            files.push(path.join(dir, entry.name));
          }
        }
      }
    };
    for (const dir of dirs) {
      if (fs.existsSync(dir)) walk(dir);
    }
    return files;
  };

  const snapshot = () => {
    const signatures = new Map();
    for (const file of sourceFiles(sourceDirs)) {
      try {
        const stat = fs.statSync(file, { throwIfNoEntry: false });
        if (stat) signatures.set(file, `${stat.mtimeMs}:${stat.size}`);
      } catch {
        // 文件在扫描时被删除/替换，下一轮自然收敛
      }
    }
    return signatures;
  };

  const diffSnapshots = (previous, current) => {
    if (!previous) return false;
    if (previous.size !== current.size) return true;
    for (const [file, signature] of current) {
      if (previous.get(file) !== signature) return true;
    }
    return false;
  };

  let previous = snapshot();
  const pollMs = 600;
  const timer = setInterval(() => {
    if (shuttingDown) return;
    const current = snapshot();
    const changed = diffSnapshots(previous, current);
    previous = current;
    if (changed) trigger();
  }, pollMs);
  timer.unref?.();
  watchers.push({
    close() {
      clearInterval(timer);
    },
  });
  log(
    `[${service.label}] Go 源码监听已开启（${previous.size} 个文件；--no-watch 可关闭）。`,
  );
}

// ---------------------------------------------------------------------------
// 开发授权自动激活（仅开发环境；走真实 Store 签发 + 主项目激活接口）
// ---------------------------------------------------------------------------
async function ensureDevLicense({ storeBaseUrl, appBaseUrl, devCreds, timeoutMs = 8000 }) {
  const requestJson = async (jar, method, url, body) => {
    const headers = {
      Accept: "application/json",
      Origin: new URL(url).origin,
      Cookie: jar.header(),
    };
    if (body !== undefined) headers["Content-Type"] = "application/json";
    const csrf = jar.get("store_csrf") || jar.get("XSRF-TOKEN");
    if (method !== "GET" && csrf) headers["X-CSRF-Token"] = csrf;
    if (method !== "GET" && jar.get("XSRF-TOKEN")) headers["X-XSRF-TOKEN"] = jar.get("XSRF-TOKEN");
    const response = await fetch(url, {
      method,
      headers,
      body: body === undefined ? undefined : JSON.stringify(body),
      signal: AbortSignal.timeout(timeoutMs),
    });
    jar.absorb(response);
    const text = await response.text();
    try {
      return JSON.parse(text);
    } catch {
      throw new Error(`响应不是 JSON（HTTP ${response.status}）：${text.slice(0, 160)}`);
    }
  };

  const appJar = createCookieJar();
  let check;
  try {
    // 主项目写请求需要双提交 XSRF Cookie，先用公开只读接口触发安全 GET 下发。
    const appPage = await fetch(`${appBaseUrl}/checkLicense`, {
      headers: { Accept: "application/json", Origin: new URL(appBaseUrl).origin },
      signal: AbortSignal.timeout(timeoutMs),
    });
    appJar.absorb(appPage);
    check = await requestJson(appJar, "POST", `${appBaseUrl}/GetPhysicalIDCheck`, {});
  } catch (error) {
    fail(`跳过开发授权自动激活：主项目 API 未响应（${error?.message ?? error}）`);
    return;
  }
  const machineCode = String(check?.ProtectedID || check?.id || "").trim();
  if (check?.code === 0 || check?.IsLicense === true) {
    log(`主项目开发授权有效（机器码=${machineCode || "未知"}）。`);
    return;
  }
  if (!machineCode) {
    fail("跳过开发授权自动激活：未获取到机器码。");
    return;
  }

  const storeJar = createCookieJar();
  try {
    // GET SPA 入口签发 store_csrf 双提交 Cookie。
    const page = await fetch(`${storeBaseUrl}/login`, { signal: AbortSignal.timeout(timeoutMs) });
    storeJar.absorb(page);
    // 若页面响应未写入 Set-Cookie，则调用显式 CSRF 接口获取。
    if (!storeJar.get("store_csrf")) {
      await requestJson(storeJar, "GET", `${storeBaseUrl}/store/v1/auth/csrf`);
    }
    const status = await requestJson(storeJar, "GET", `${storeBaseUrl}/store/v1/setup/status`);
    const creds = devCreds ?? resolveDevAdminCredentials();
    const wasInitialized = Boolean(status?.data?.initialized);
    if (!wasInitialized) {
      const setup = await requestJson(storeJar, "POST", `${storeBaseUrl}/store/v1/setup/admin`, {
        setupToken: STORE_SETUP_TOKEN,
        username: creds.username,
        email: `${creds.username}@dev.local`,
        password: creds.password,
      });
      if (setup?.code !== 0) {
        fail(
          `商店首次初始化失败：${setup?.msg || `code=${setup?.code}`}。` +
            `请设置 STORE_SETUP_TOKEN 与 STORE_ADMIN_PASSWORD 后重试。`,
        );
        return;
      }
      log(
        `已初始化授权商店管理员：${creds.username} / ${creds.password}` +
          (creds.generated ? `（已写入 ${path.relative(ROOT, DEV_CRED_FILE)}，仅本地开发使用）` : "（来自环境变量）"),
      );
    }
    const login = await requestJson(storeJar, "POST", `${storeBaseUrl}/store/v1/auth/login`, {
      name: creds.username,
      password: creds.password,
    });
    if (login?.code !== 0 || !login?.data?.user?.isAdminSession) {
      const hint = wasInitialized
        ? `授权商店已有历史数据，请使用原管理员账号登录；或停止服务并删除 ${path.relative(ROOT, STORE_DATA_DIR)} 后重启以重新初始化开发商店。`
        : `请确认商店管理员 ${creds.username} 的口令，或打开商店页面手动初始化/登录。`;
      fail(`跳过开发授权自动激活：授权商店登录失败（${login?.msg || `code=${login?.code}`}）。${hint}`);
      return;
    }
    const added = await requestJson(storeJar, "POST", `${storeBaseUrl}/store/v1/auth-codes`, {
      machineCode,
      project: "FcxWeb",
      isAuthLimit: 0,
      authorizationDays: 0,
    });
    const authCode = added?.data?.authCode?.authCode;
    if (added?.code !== 0 || !authCode) {
      fail(`开发授权签发失败：${added?.msg || `code=${added?.code}`}`);
      return;
    }
    // 主项目激活接口需要同源 XSRF 双提交 Cookie（若尚未获取则补齐）。
    if (!appJar.get("XSRF-TOKEN")) {
      const appPage = await fetch(`${appBaseUrl}/checkLicense`, {
        headers: { Accept: "application/json", Origin: new URL(appBaseUrl).origin },
        signal: AbortSignal.timeout(timeoutMs),
      });
      appJar.absorb(appPage);
    }
    const activated = await requestJson(appJar, "POST", `${appBaseUrl}/WritePhysicalID`, { authCode });
    if (activated?.code !== 0) {
      fail(`主项目开发授权激活失败：${activated?.msg || `code=${activated?.code}`}`);
      return;
    }
    log(`已自动激活主项目开发授权（机器码=${machineCode}，不限期；数据目录 ${path.relative(ROOT, APP_STATE_DIR)}）。`);
  } catch (error) {
    fail(`开发授权自动激活失败：${error?.message ?? error}`);
  }
}

// ---------------------------------------------------------------------------
// 主流程
// ---------------------------------------------------------------------------
async function main() {
  const options = parseOptions(process.argv.slice(2));
  await ensurePortsAvailable(options);

  ensureFrontendDependencies();
  ensureDirectories();
  ensureMainDatabase();
  const devAdminCreds = resolveDevAdminCredentials();

  const bindHost = options.lan ? LAN_HOST : HOST;
  const lanAddress = options.lan ? primaryLanAddress() : "";
  const publicHost = options.lan ? lanAddress || HOST : HOST;
  // 浏览器访问商店前端走 Vite HMR 端口（5567），不是只提供 API 的后端端口（5566）。
  const storeBrowserUrl = (process.env.VITE_STORE_URL || `http://${publicHost}:${PORTS.viteStore}`).trim().replace(/\/+$/, "");
  const appInternalUrl = `http://${HOST}:${PORTS.appApi}`;
  const storeInternalUrl = `http://${HOST}:${PORTS.storeApi}`;

  const appService = createBackendService({
    name: "app-backend",
    label: "FcxWeb 后端",
    binaryName: "fcxwebserver",
    cwd: APP_BACKEND,
    buildTarget: "./cmd/fcxwebserver",
    env: {
      ...process.env,
      FCXWEB_DATA_DIR: APP_STATE_DIR,
      FCXWEB_DB_PATH: APP_DB_PATH,
      FCXWEB_DEBUG_PORT: String(PORTS.appDebug),
      JWT_KEY: resolveDevJwtKey(),
      // 开发模式默认从本地授权商店后端同步 static/company/license.lic（主项目轮询拉取），
      // 商店保存 OEM 配置后主项目登录页/授权页自动生效；如需指向其它商店可用环境变量覆盖。
      FCXWEB_LICENSE_SERVER_URL: process.env.FCXWEB_LICENSE_SERVER_URL || storeInternalUrl,
      FCXWEB_STORE_URL: storeBrowserUrl,
      // 开发模式默认信任本地授权商店的 Ed25519 签名公钥（与 store-data/keys 下的私钥配对），
      // 否则主项目会因“授权签名密钥不受信任”拒绝商店签发的授权码 / license.lic。
      ...(process.env.FCXWEB_LICENSE_PUBLIC_KEY ||
      process.env.FCXWEB_LICENSE_PUBLIC_KEYS ||
      process.env.FCXWEB_LICENSE_PUBLIC_KEY_PATH ||
      process.env.FCXWEB_LICENSE_PUBLIC_KEYS_PATH
        ? {}
        : {
            FCXWEB_LICENSE_PUBLIC_KEY_PATH: path.join(STORE_DATA_DIR, "keys", "license-private.pub.pem"),
          }),
    },
  });
  const storeService = createBackendService({
    name: "store-backend",
    label: "授权商店后端",
    binaryName: "store",
    cwd: STORE_BACKEND,
    buildTarget: "./cmd/store",
    env: {
      ...process.env,
      STORE_HOST: bindHost,
      STORE_PORT: String(PORTS.storeApi),
      STORE_DATA_DIR: STORE_DATA_DIR,
      STORE_DB_PATH: path.join(STORE_DATA_DIR, "fcxweb-store.db"),
      STORE_SETUP_TOKEN: STORE_SETUP_TOKEN,
      STORE_ADMIN_USERNAME: ADMIN_USERNAME,
    },
  });

  if (!buildGoBinary(appService.binaryName, appService.cwd, appService.buildTarget, appService.label)) {
    throw new Error("FcxWeb 后端初始编译失败，未启动任何服务。");
  }
  if (
    !buildGoBinary(storeService.binaryName, storeService.cwd, storeService.buildTarget, storeService.label)
  ) {
    throw new Error("授权商店后端初始编译失败，未启动任何服务。");
  }

  log(`启动本地开发环境（${options.backendOnly ? "backend-only" : "dev"}）…`);
  storeService.child = spawnBackend(storeService);
  appService.child = spawnBackend(appService);

  if (!options.backendOnly) {
    const viteArgs = [VITE_BIN, "--host", bindHost, "--strictPort"];
    spawnTracked("app-frontend", "FcxWeb 前端(Vite)", process.execPath, viteArgs, {
      cwd: APP_FRONTEND,
      env: {
        ...process.env,
        VITE_STORE_URL: storeBrowserUrl,
      },
    });
    spawnTracked("store-frontend", "授权商店前端(Vite)", process.execPath, viteArgs, {
      cwd: STORE_FRONTEND,
      env: { ...process.env },
    });
  }

  if (!options.noWatch) {
    startBackendWatcher(appService, [
      path.join(APP_BACKEND, "cmd"),
      path.join(APP_BACKEND, "internal"),
      LICENSE_PKG,
    ]);
    startBackendWatcher(storeService, [
      path.join(STORE_BACKEND, "cmd"),
      path.join(STORE_BACKEND, "internal"),
      LICENSE_PKG,
    ]);
  }

  const onSignal = () => {
    if (shuttingDown) return;
    log("收到退出信号，正在停止全部服务…");
    requestShutdown(0);
  };
  process.on("SIGINT", onSignal);
  process.on("SIGTERM", onSignal);

  console.log("");
  console.log("FcxWeb 本地开发地址：");
  if (!options.backendOnly) {
    console.log(`  前端 HMR  FcxWeb       http://${HOST}:${PORTS.viteApp}/`);
    console.log(`            授权商店    http://${HOST}:${PORTS.viteStore}/`);
  }
  console.log(`  后端 API  FcxWeb       http://${HOST}:${PORTS.appApi}/`);
  console.log(`            授权商店    http://${HOST}:${PORTS.storeApi}/`);
  console.log(`  调试健康  FcxWeb       http://${HOST}:${PORTS.appDebug}/debug/healthz`);
  const existingStoreUsers = existingStoreUsernames();
  const hasDevAdminAccount = existingStoreUsers.some(
    (name) => name.toLowerCase() === devAdminCreds.username.toLowerCase(),
  );
  if (existingStoreUsers.length > 0 && !hasDevAdminAccount) {
    console.log(`  授权商店管理员：已存在历史账号（${existingStoreUsers.join("、")}），请使用原口令登录`);
  } else {
    console.log(`  授权商店默认管理员：${devAdminCreds.username} / ${devAdminCreds.password}`);
  }
  console.log("");

  const expected = [
    [PORTS.storeApi, "授权商店 API"],
    [PORTS.appApi, "FcxWeb API"],
    [PORTS.appDebug, "FcxWeb 调试端口"],
  ];
  if (!options.backendOnly) {
    expected.push([PORTS.viteApp, "FcxWeb Vite"], [PORTS.viteStore, "授权商店 Vite"]);
  }
  const ready = await Promise.all(
    expected.map(async ([port, name]) => [
      port,
      name,
      await waitForPort(port, 60_000, () => shuttingDown),
    ]),
  );
  if (shuttingDown) return;

  const notReady = ready.filter(([, , ok]) => !ok);
  if (notReady.length > 0) {
    fail(`60 秒内未进入监听态：${notReady.map(([port, name]) => `${port}（${name}）`).join("、")}`);
    fail("请查看上方子进程日志（常见原因：端口冲突、依赖缺失或后端启动报错）。");
    requestShutdown(1);
    return;
  }

  if (!options.noActivate) {
    await ensureDevLicense({
      storeBaseUrl: storeInternalUrl,
      appBaseUrl: appInternalUrl,
      devCreds: devAdminCreds,
    });
  }
  if (shuttingDown) return;

  log("✓ 服务已就绪。前端改动走 HMR；Go 后端改动会自动重编译并重启。");

  if (options.lan && lanAddress) {
    console.log("");
    console.log("已绑定 0.0.0.0，同网段设备可用以下地址访问：");
    if (!options.backendOnly) {
      console.log(`  局域网 HMR  FcxWeb       http://${lanAddress}:${PORTS.viteApp}/`);
      console.log(`              授权商店    http://${lanAddress}:${PORTS.viteStore}/`);
    }
    console.log(`  局域网 API  FcxWeb       http://${lanAddress}:${PORTS.appApi}/`);
    console.log(`              授权商店    http://${lanAddress}:${PORTS.storeApi}/`);
  }

  await shutdownPromise;
}

let finished = false;
main()
  .then(
    () => {
      finished = true;
    },
    (error) => {
      finished = true;
      fail(error instanceof Error ? error.message : String(error));
      exitCode = 1;
    },
  )
  .finally(async () => {
    requestShutdown(exitCode);
    for (const watcher of watchers) {
      try {
        watcher.close();
      } catch {
        // ignore
      }
    }
    for (const child of processes.values()) {
      try {
        if (childAlive(child)) child.kill("SIGTERM");
      } catch {
        // ignore
      }
    }
    const deadline = Date.now() + 5000;
    while ([...processes.values()].some(childAlive) && Date.now() < deadline) {
      await sleep(100);
    }
    for (const child of processes.values()) {
      if (!childAlive(child)) continue;
      try {
        child.kill("SIGKILL");
      } catch {
        // ignore
      }
    }
    process.exit(finished ? exitCode : 1);
  });
