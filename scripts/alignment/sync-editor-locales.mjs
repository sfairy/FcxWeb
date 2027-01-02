#!/usr/bin/env node
/**
 * 同步 2D / 3D 组态编辑器 i18n key 到本地 Zh.ts / En.ts：
 *  - 从演示站编辑器 chunk（.cache/alignment/chunk-*.js）提取全部 $t("...") 静态 key；
 *  - 从演示站 app.0f330524.js 的 i18n 模块（89fe / d3be）解码 CN / US 文案（缓存在 .cache/alignment/editor-locales-demo.json）；
 *  - 缺失 key 写入 src/locales/Zh.ts（CN）与 src/locales/En.ts（US），保持中英文 key 集合一致；
 *  - 无法从演示站解码的 key 报 warning 并跳过，不伪造文案。
 *
 * 用法：node scripts/alignment/sync-editor-locales.mjs [--check]
 */
import fs from "node:fs";
import path from "node:path";
import vm from "node:vm";
import { execFileSync } from "node:child_process";
import { fileURLToPath } from "node:url";

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "../..");
const FRONTEND = path.join(ROOT, "FcxWeb/frontend");
const CACHE_DIR = path.join(ROOT, ".cache/alignment");
const DEMO_LOCALE_CACHE = path.join(CACHE_DIR, "editor-locales-demo.json");
const ZH_FILE = path.join(FRONTEND, "src/locales/Zh.ts");
const EN_FILE = path.join(FRONTEND, "src/locales/En.ts");
const DEMO = process.env.DEMO_BASE || "http://demo.ismctl.cn:8081";
const DEMO_APP_JS = "app.0f330524.js";
const CHECK_MODE = process.argv.includes("--check");

for (const dir of [CACHE_DIR]) fs.mkdirSync(dir, { recursive: true });

function fetchDemo(url, dest, timeout = 40) {
  const proxy = process.env.DEMO_PROXY || "http://127.0.0.1:33211";
  for (const args of [
    ["-s", "-m", String(timeout), "-f", "-o", dest, url],
    ["-s", "-m", String(timeout), "-f", "-x", proxy, "-o", dest, url]
  ]) {
    try {
      execFileSync("curl", args, { stdio: "ignore" });
      if (fs.existsSync(dest) && fs.statSync(dest).size > 100) return true;
    } catch {
      /* try next transport */
    }
  }
  return false;
}

function loadChunk(name) {
  const cached = path.join(CACHE_DIR, name);
  if (fs.existsSync(cached) && fs.statSync(cached).size > 0) return fs.readFileSync(cached, "utf8");
  for (const url of [`${DEMO}/static/js/${name}`]) {
    if (fetchDemo(url, cached)) return fs.readFileSync(cached, "utf8");
  }
  return "";
}

function matchBalanced(text, openIndex, open, close) {
  let depth = 0;
  let quote = null;
  let escaped = false;
  for (let i = openIndex; i < text.length; i++) {
    const ch = text[i];
    if (quote) {
      if (escaped) escaped = false;
      else if (ch === "\\") escaped = true;
      else if (ch === quote) quote = null;
      continue;
    }
    if (ch === '"' || ch === "'" || ch === "`") {
      quote = ch;
      continue;
    }
    if (ch === open) depth++;
    else if (ch === close) {
      depth--;
      if (depth === 0) return text.slice(openIndex, i + 1);
    }
  }
  return "";
}

function mergeDeep(target, src) {
  for (const key of Object.keys(src || {})) {
    const value = src[key];
    if (value && typeof value === "object" && !Array.isArray(value)) {
      if (!target[key] || typeof target[key] !== "object") target[key] = {};
      mergeDeep(target[key], value);
    } else if (value !== undefined) {
      target[key] = value;
    }
  }
  return target;
}

/* ------------------------------ 1. 提取编辑器 $t key ------------------------------ */

const EDITOR_CHUNKS = ["chunk-e65136da.js", "chunk-7bfa97bb.js", "chunk-72e8c9a2.js"];

function extractEditorKeys() {
  const keys = new Set();
  for (const name of EDITOR_CHUNKS) {
    const source = loadChunk(name);
    if (!source) {
      console.warn(`[warn] 缺少 chunk 缓存：${name}`);
      continue;
    }
    for (const match of source.matchAll(/\$t\(\s*["'`]([^"'`$]+)["'`]/g)) {
      keys.add(match[1]);
    }
  }
  const valid = /^[A-Za-z][\w-]*(\.[A-Za-z0-9_]+)+$/;
  return [...keys].filter((key) => valid.test(key) && !key.endsWith(".")).sort();
}

/* ------------------------------ 2. 解码演示站 i18n ------------------------------ */

function extractDemoLocales() {
  const appPath = path.join(CACHE_DIR, DEMO_APP_JS);
  if (!fs.existsSync(appPath)) fetchDemo(`${DEMO}/static/js/${DEMO_APP_JS}`, appPath);
  if (!fs.existsSync(appPath)) {
    if (fs.existsSync(DEMO_LOCALE_CACHE)) return JSON.parse(fs.readFileSync(DEMO_LOCALE_CACHE, "utf8"));
    throw new Error("无法获取演示站 app.js 或本地 locale 缓存");
  }
  const source = fs.readFileSync(appPath, "utf8");
  if (!source.startsWith("function a0_0x14f9")) {
    if (fs.existsSync(DEMO_LOCALE_CACHE)) return JSON.parse(fs.readFileSync(DEMO_LOCALE_CACHE, "utf8"));
    throw new Error("演示站 app.js 结构变化，无法定位混淆解码器");
  }
  // 解码器字符串表旋转 IIFE：!(...)(a0_0x47b1, 常量)
  const iifeStart = source.indexOf("(function(");
  const rotateMatch = source.match(/\}\(a0_0x47b1,(0x[0-9a-f]+)\)/i);
  if (iifeStart < 0 || !rotateMatch) {
    if (fs.existsSync(DEMO_LOCALE_CACHE)) return JSON.parse(fs.readFileSync(DEMO_LOCALE_CACHE, "utf8"));
    throw new Error("无法定位解码器轮转调用");
  }
  const endMark = `}(a0_0x47b1,${rotateMatch[1]})`;
  const iifeEnd = source.indexOf(endMark, iifeStart) + endMark.length;
  const ctx = { console, Object };
  vm.createContext(ctx);
  vm.runInContext("var window=globalThis; var self=globalThis;\n" + source.slice(0, iifeEnd) + ")\n;globalThis.__dec=a0_0x14f9;", ctx);

  const moduleIds = ["89fe", "d3be"];
  const merged = {};
  for (const id of moduleIds) {
    const marker = `'${id}':function`;
    const start = source.indexOf(marker);
    if (start < 0) continue;
    const funcStart = source.indexOf("function", start);
    const braceStart = source.indexOf("{", source.indexOf(")", start));
    const body = matchBalanced(source, braceStart, "{", "}");
    const fnSource = `(${source.slice(funcStart, braceStart)}${body})`;
    let wrapped;
    try {
      wrapped = vm.runInContext(fnSource, ctx);
    } catch (error) {
      console.warn(`[warn] 解析 i18n 模块 ${id} 失败：${error.message}`);
      continue;
    }
    const moduleObj = {};
    const requireStub = () => ({ __esModule: true, default: Object.assign });
    try {
      wrapped(moduleObj, {}, requireStub);
    } catch (error) {
      console.warn(`[warn] 执行 i18n 模块 ${id} 失败：${error.message}`);
    }
    if (!moduleObj.exports || !moduleObj.exports.messages) continue;
    for (const locale of Object.keys(moduleObj.exports.messages)) {
      merged[locale] = merged[locale] || {};
      mergeDeep(merged[locale], moduleObj.exports.messages[locale]);
    }
  }
  if (!merged.CN || !merged.US) {
    if (fs.existsSync(DEMO_LOCALE_CACHE)) return JSON.parse(fs.readFileSync(DEMO_LOCALE_CACHE, "utf8"));
    throw new Error("未能从 app.js 解码 CN/US 文案");
  }
  fs.writeFileSync(DEMO_LOCALE_CACHE, JSON.stringify(merged, null, 2));
  return merged;
}

/* ------------------------------ 3. 读取 / 回写本地 locale ------------------------------ */

function readLocaleFile(file) {
  const text = fs.readFileSync(file, "utf8");
  const header = text.match(/^\/\/.*\n/)?.[0] || "";
  const body = text.replace(/^\/\/.*\n/, "").replace(/export default\s*/, "").trim().replace(/;\s*$/, "");
  return { obj: new Function(`return (${body})`)(), header };
}

function writeLocaleFile(file, obj, header) {
  const content = `${header || "// Auto-generated by tools/reverse/gen_locales.py\n"}export default ${JSON.stringify(obj, null, 2)};\n`;
  fs.writeFileSync(file, content);
}

function getPath(obj, keyPath) {
  let cur = obj;
  for (const part of keyPath.split(".")) {
    if (cur && typeof cur === "object" && part in cur) cur = cur[part];
    else return undefined;
  }
  return cur;
}

function hasPath(obj, keyPath) {
  return getPath(obj, keyPath) !== undefined;
}

function setPath(obj, keyPath, value) {
  const parts = keyPath.split(".");
  let cur = obj;
  for (let i = 0; i < parts.length - 1; i++) {
    const part = parts[i];
    if (!cur[part] || typeof cur[part] !== "object") cur[part] = {};
    cur = cur[part];
  }
  cur[parts[parts.length - 1]] = value;
}

/* ------------------------------ 主流程 ------------------------------ */

const editorKeys = extractEditorKeys();
const demo = extractDemoLocales();
const zh = readLocaleFile(ZH_FILE);
const en = readLocaleFile(EN_FILE);

const missingZh = editorKeys.filter((key) => !hasPath(zh.obj, key));
const missingEn = editorKeys.filter((key) => !hasPath(en.obj, key));
const unresolved = [];
let addedZh = 0;
let addedEn = 0;

for (const key of editorKeys) {
  const cnValue = getPath(demo.CN, key);
  const usValue = getPath(demo.US, key);
  if (cnValue === undefined && usValue === undefined) {
    if (!hasPath(zh.obj, key) || !hasPath(en.obj, key)) unresolved.push(key);
    continue;
  }
  if (!hasPath(zh.obj, key)) {
    setPath(zh.obj, key, cnValue !== undefined ? cnValue : key);
    addedZh++;
  }
  if (!hasPath(en.obj, key)) {
    setPath(en.obj, key, usValue !== undefined ? usValue : key);
    addedEn++;
  }
}

// 保证 Zh / En key 集合一致：已有 key 缺失另一侧时用演示文案或已有侧补齐
function collectLeaves(obj, prefix = "", out = []) {
  for (const key of Object.keys(obj)) {
    const value = obj[key];
    const full = prefix ? `${prefix}.${key}` : key;
    if (value && typeof value === "object" && !Array.isArray(value)) collectLeaves(value, full, out);
    else out.push([full, value]);
  }
  return out;
}
let mirrored = 0;
for (const [key, value] of collectLeaves(zh.obj)) {
  if (!hasPath(en.obj, key)) {
    const usValue = getPath(demo.US, key);
    setPath(en.obj, key, usValue !== undefined ? usValue : value);
    mirrored++;
  }
}
for (const [key, value] of collectLeaves(en.obj)) {
  if (!hasPath(zh.obj, key)) {
    const cnValue = getPath(demo.CN, key);
    setPath(zh.obj, key, cnValue !== undefined ? cnValue : value);
    mirrored++;
  }
}

console.log(
  JSON.stringify(
    {
      editorKeys: editorKeys.length,
      missingZhBefore: missingZh.length,
      missingEnBefore: missingEn.length,
      addedZh,
      addedEn,
      mirrored,
      unresolved: unresolved.slice(0, 20),
      unresolvedCount: unresolved.length,
      checkMode: CHECK_MODE
    },
    null,
    2
  )
);

if (CHECK_MODE) {
  if (addedZh || addedEn || mirrored) {
    console.error("editor i18n key 尚未同步，请执行 node scripts/alignment/sync-editor-locales.mjs");
    process.exit(1);
  }
} else if (addedZh || addedEn || mirrored) {
  writeLocaleFile(ZH_FILE, zh.obj, zh.header);
  writeLocaleFile(EN_FILE, en.obj, en.header);
  console.log(`已写入 ${path.relative(ROOT, ZH_FILE)} 与 ${path.relative(ROOT, EN_FILE)}`);
} else {
  console.log("i18n key 已是最新，无需写入");
}
