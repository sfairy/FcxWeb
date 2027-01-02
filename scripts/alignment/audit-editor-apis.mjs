#!/usr/bin/env node
/**
 * 组态编辑器接口缺口审计：
 *  - 从演示站 app.js 路由常量模块（0x1d00）解码原始接口常量 -> 路径；
 *  - 逐项核对本地 frontend/src/constants/routes/*.ts（含 inline 调用路径）与 backend 路由表 / handler；
 *  - 输出 docs/alignment/editor-api-audit.json，--check 时存在缺口返回非 0。
 *
 * 用法：node scripts/alignment/audit-editor-apis.mjs [--check]
 */
import fs from "node:fs";
import path from "node:path";
import vm from "node:vm";
import { fileURLToPath } from "node:url";

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "../..");
const FRONTEND = path.join(ROOT, "FcxWeb/frontend");
const BACKEND = path.join(ROOT, "FcxWeb/backend");
const CACHE_DIR = path.join(ROOT, ".cache/alignment");
const APP_JS = path.join(CACHE_DIR, "app.0f330524.js");
const ROUTES_CACHE = path.join(CACHE_DIR, "original-routes.json");
const OUT_FILE = path.join(ROOT, "docs/alignment/editor-api-audit.json");
const CHECK_MODE = process.argv.includes("--check");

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

function loadOriginalRoutes() {
  if (fs.existsSync(ROUTES_CACHE) && !process.env.REFRESH_EDITOR_ROUTES) {
    const cached = JSON.parse(fs.readFileSync(ROUTES_CACHE, "utf8"));
    if (cached && Object.keys(cached).length) return cached;
  }
  if (!fs.existsSync(APP_JS)) return {};
  const source = fs.readFileSync(APP_JS, "utf8");
  if (!source.startsWith("function a0_0x14f9")) return {};
  const rotate = source.match(/\}\(a0_0x47b1,(0x[0-9a-f]+)\)/i);
  if (!rotate) return {};
  const iifeStart = source.indexOf("(function(");
  const endMark = `}(a0_0x47b1,${rotate[1]})`;
  const iifeEnd = source.indexOf(endMark, iifeStart) + endMark.length;
  const ctx = { console, Object };
  vm.createContext(ctx);
  vm.runInContext("var window=globalThis; var self=globalThis;\n" + source.slice(0, iifeEnd) + ")\n;globalThis.__dec=a0_0x14f9;", ctx);
  const marker = "0x1d00:function";
  const start = source.indexOf(marker);
  if (start < 0) return {};
  const funcStart = source.indexOf("function", start);
  const braceStart = source.indexOf("{", source.indexOf(")", start));
  const body = matchBalanced(source, braceStart, "{", "}");
  const wrapped = vm.runInContext(`(${source.slice(funcStart, braceStart)}${body})`, ctx);
  const moduleObj = {};
  wrapped(moduleObj, {});
  const routes = moduleObj.exports || {};
  fs.writeFileSync(ROUTES_CACHE, JSON.stringify(routes, null, 2));
  return routes;
}

function walk(dir, ext, out = []) {
  if (!fs.existsSync(dir)) return out;
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const p = path.join(dir, entry.name);
    if (entry.isDirectory()) walk(p, ext, out);
    else if (entry.name.endsWith(ext)) out.push(p);
  }
  return out;
}

function normalize(endpoint) {
  return String(endpoint || "")
    .split("?")[0]
    .replace(/\/+$/, "")
    .replace(/^([^/])/, "/$1");
}

function loadLocalEndpoints() {
  const map = new Map();
  const tsFiles = walk(path.join(FRONTEND, "src"), ".ts");
  for (const file of tsFiles.filter((f) => f.includes(`${path.sep}constants${path.sep}routes${path.sep}`) || f.endsWith(`${path.sep}Routes.ts`))) {
    const text = fs.readFileSync(file, "utf8");
    for (const m of text.matchAll(/export\s+const\s+([A-Za-z0-9_]+)[^=]*=\s*["'`]([^"'`]+)["'`]/g)) {
      const endpoint = normalize(m[2]);
      if (!map.has(endpoint)) map.set(endpoint, []);
      map.get(endpoint).push({ source: "route-constant", constant: m[1], file: path.relative(ROOT, file) });
    }
  }
  const interestingDirs = [path.join(FRONTEND, "src/api"), path.join(FRONTEND, "src/views/device/editor/shared")];
  for (const dir of interestingDirs) {
    for (const file of walk(dir, ".ts").concat(walk(dir, ".vue"))) {
      const text = fs.readFileSync(file, "utf8");
      for (const m of text.matchAll(/["'`](\/[A-Za-z][A-Za-z0-9_/-]{2,})["'`]/g)) {
        const raw = m[1];
        if (/^\/(static|models|assets|api\/mock)/i.test(raw)) continue;
        if (/\$\{/.test(raw)) continue;
        const endpoint = normalize(raw);
        if (!map.has(endpoint)) map.set(endpoint, []);
        const list = map.get(endpoint);
        if (!list.some((it) => it.file === path.relative(ROOT, file))) {
          list.push({ source: "inline", file: path.relative(ROOT, file) });
        }
      }
    }
  }
  return map;
}

function loadBackendInfo() {
  const goFiles = walk(path.join(BACKEND, "internal"), ".go");
  const routeFiles = goFiles.filter((f) => /route|router/.test(path.basename(f)));
  const routeText = routeFiles.map((f) => fs.readFileSync(f, "utf8")).join("\n");
  const allText = goFiles.map((f) => fs.readFileSync(f, "utf8")).join("\n");
  const endpoints = new Set();
  for (const m of routeText.matchAll(/["'](\/[A-Za-z][A-Za-z0-9_/-]*)["']/g)) endpoints.add(normalize(m[1]));
  for (const m of routeText.matchAll(/Path:\s*["'](\/[A-Za-z][A-Za-z0-9_/:-]*)["']/g)) {
    const base = normalize(m[1].replace(/\/:[A-Za-z0-9_]+.*$/, ""));
    endpoints.add(base);
  }
  for (const m of allText.matchAll(/["'](\/(?:SSE|WebComponents|models|static)[A-Za-z0-9_/-]*)["']/g)) endpoints.add(normalize(m[1]));
  return { endpoints, allText, goFileCount: goFiles.length };
}

const EDITOR_API_CONSTANTS = [
  "DISPLAYMODELADD",
  "DISPLAYMODELLIST",
  "DISPLAYMODELDELETE",
  "DISPLAYMODELEDIT",
  "DISPLAYMODELSINGLE",
  "DISPLAYLOGINPAGE",
  "GETDISPLAYMODELLAYERDATA",
  "GETDISPLAYMODELPAGERLAYERDATA",
  "GETDISPLAYMODELLAYERDATABYTOKEN",
  "SAVEDISPLAYMODELLAYERDATA",
  "DISPLAYMODELPAGEADD",
  "DISPLAYMODELPAGEDEL",
  "DISPLAYMODELPAGEEDIT",
  "DISPLAYMODELPAGESORT",
  "DISPLAYMODELPAGESETHOME",
  "DISPLAYMODELPAGECOPY",
  "DISPLAYMODELDOWNLOADRUNTIME",
  "DISCOVERLVGLRUNTIMEDEVICES",
  "DISPLAYTEMPLETELIST",
  "DISPLAYTEMPLETEGET",
  "DISPLAYIMAGEUPLOAD",
  "GETUSERDISPLAYLIST",
  "MODELADDUSER",
  "MODELDELUSER",
  "GETMODELUSERS",
  "SYSTEMIMAGEUPLOAD",
  "SYSTEMIMAGELIST",
  "SYSTEMIMAGEDEL",
  "DIYPICUPLOAD",
  "AUTHUPLOAD",
  "SQLUPLOAD",
  "API_WEB_COMPONENTS",
  "API_WEB_COMPONENT_UPLOAD",
  "API_WEB_COMPONENT_ASSET",
  "GETSTATICDATALIST",
  "ADDSTATICDATA",
  "EDITSTATICDATA",
  "DELSTATICDATA",
  "GETSYSTEMDATAMODEL",
  "GETDATAMODELDATA",
  "GETDEVICEMODELDATALIST",
  "MODELDATAEDIT",
  "MONITORTREE",
  "GETDEVICEINFO",
  "SUPPORTDEVICELIST",
  "GETMEMDATA",
  "SETMEMDATA",
  "SAVESYSTEMPARAMS",
  "SCRIPTLIST",
  "ADDSCRIPT",
  "EDITSCRIPT",
  "DELSCRIPT",
  "CHECKSCRIPT",
  "EXECSYSTEMSCRIPT",
  "ADDSQLREPORTTEMPLETE",
  "EDITSQLREPORTTEMPLETE",
  "DelSQLREPORTTEMPLETE",
  "GETSQLREPORTTEMPLETE",
  "EXPORTSQLREPORTTEMPLETE",
  "VIEWSQLREPORTTEMPLETE",
  "GETHISTORYDATALIST",
  "GETHISTORYALARMLIST",
  "GETCHARTHISTORYDATALIST",
  "GETCHARTHISTORYTRENDDATALIST",
  "GETCHARTHISTORYTRENDDATABYDATE",
  "GETDIYHISTORYDATALIST",
  "HISTORYVIDEOLIST",
  "HISTORYIMAGESLIST",
  "SNAPHISTORYIMAGESLIST",
  "VIDEOANALYSISMODELLIST",
  "VIDEOANALYSISMODELUPLOAD",
  "VIDEOANALYSISMODELENABLE",
  "VIDEOANALYSISMODELSETTINGS",
  "VIDEOANALYSISMODELDELETE",
  "VIDEOANALYSISCHANNELMODELS",
  "SYSTEMROLESLIST",
  "SYSTEMDISPLAYUSERLIST",
  "AI2DGENERATEIMAGE",
  "AI3DGENERATEIMAGE",
  "AIFLOWGENERATE",
  "AISCRIPTGENERATE",
  "AISCRIPTRUN",
  "AISCRIPTDATASOURCES",
  "GETAICONFIG",
  "GETAIMODELS",
  "SAVEAICONFIG",
  "AIHELPCHAT",
  "AIREPORTGENERATE"
];

const LOCAL_ROUTE_ALIASES = {
  "/GetMonibucaHistoryVideoList": "/GetGB28181HistoryVideoList",
  "/MonibucaVideoList": "/GetGB28181VideoList"
};

const EDITOR_INLINE_ENDPOINTS = [
  { endpoint: "/SSEPushData", note: "实时推送 SSE（共享运行时）" },
  { endpoint: "/setData", note: "设备点位写值（共享运行时）" },
  { endpoint: "/webrtcstream/", note: "WebRTC 视频流地址（视频组件）" },
  { endpoint: "/getDataModelData", note: "数据点模型实时值" },
  { endpoint: "/GetDeviceModelDataList", note: "设备数据点列表" },
  { endpoint: "/models/", note: "模型静态资源/清单（演示站可 404）" },
  { endpoint: "/static/materials/ambientcg/", note: "材质静态资源（保持空列表降级）" }
];

function main() {
  const originalRoutes = loadOriginalRoutes();
  const localEndpoints = loadLocalEndpoints();
  const backend = loadBackendInfo();

  const items = [];
  const missingLocal = [];
  const missingBackend = [];

  for (const constant of EDITOR_API_CONSTANTS) {
    const endpoint = originalRoutes[constant];
    if (!endpoint) {
      items.push({ constant, endpoint: null, status: "route-not-decoded", note: "原始路由常量未在 app.js 中解码到" });
      continue;
    }
    const norm = normalize(endpoint);
    const local = localEndpoints.get(norm) || [];
    const inLocal = local.length > 0 || !!LOCAL_ROUTE_ALIASES[norm] && localEndpoints.has(LOCAL_ROUTE_ALIASES[norm]);
    const alias = LOCAL_ROUTE_ALIASES[norm];
    const backendTarget = alias || norm;
    const inBackend = [...backend.endpoints].some((be) => backendTarget === be || backendTarget.startsWith(be + "/"));
    const item = { constant, endpoint: norm, inLocal, localMatches: local, inBackend, ...(alias ? { note: `本地路由别名 ${alias}` } : {}) };
    if (!inLocal) {
      item.status = "missing-local";
      missingLocal.push(item);
    } else if (!inBackend) {
      item.status = "missing-backend";
      missingBackend.push(item);
    } else {
      item.status = "ok";
    }
    items.push(item);
  }

  for (const entry of EDITOR_INLINE_ENDPOINTS) {
    const norm = normalize(entry.endpoint);
    const local = localEndpoints.get(norm) || [];
    const inLocal = local.length > 0 || !!LOCAL_ROUTE_ALIASES[norm] && localEndpoints.has(LOCAL_ROUTE_ALIASES[norm]);
    const inBackend =
      backend.endpoints.has(norm) ||
      backend.allText.includes(`"${norm}`) ||
      backend.allText.includes(`'${norm}`) ||
      backend.allText.includes(`"${entry.endpoint}`) ||
      backend.allText.includes(`/${entry.endpoint.replace(/^\//, "")}`);
    const item = {
      constant: "(inline)",
      endpoint: norm,
      note: entry.note,
      inLocal,
      localMatches: local,
      inBackend
    };
    if (/^\/(models|static\/materials\/ambientcg)/.test(norm)) {
      item.status = "external-asset";
    } else if (!inLocal) {
      item.status = "missing-local";
      missingLocal.push(item);
    } else if (!inBackend) {
      item.status = "missing-backend";
      missingBackend.push(item);
    } else {
      item.status = "ok";
    }
    items.push(item);
  }

  const report = {
    generatedAt: new Date().toISOString(),
    summary: {
      total: items.length,
      ok: items.filter((it) => it.status === "ok").length,
      missingLocal: missingLocal.length,
      missingBackend: missingBackend.length,
      routeNotDecoded: items.filter((it) => it.status === "route-not-decoded").length,
      externalAsset: items.filter((it) => it.status === "external-asset").length
    },
    missingLocal,
    missingBackend,
    items
  };
  fs.mkdirSync(path.dirname(OUT_FILE), { recursive: true });
  fs.writeFileSync(OUT_FILE, JSON.stringify(report, null, 2));
  console.log(JSON.stringify(report.summary, null, 2));
  if (missingLocal.length) console.log("missingLocal:\n  " + missingLocal.map((it) => `${it.constant || it.endpoint} (${it.endpoint})`).join("\n  "));
  if (missingBackend.length) console.log("missingBackend:\n  " + missingBackend.map((it) => `${it.constant || it.endpoint} (${it.endpoint})`).join("\n  "));
  if (CHECK_MODE && (missingLocal.length || missingBackend.length)) process.exit(1);
}

main();
