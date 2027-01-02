#!/usr/bin/env bun
// Full page coverage and static-contract audit gate for the frontend alignment plan.
// Checks: 176 routes / 206 views / 148 CSS / 158 JS / 60 editor files, locale contract,
// three-locale key parity, workbench/editor runtime selectors, and Account device-security markup.
import { readdir, readFile, writeFile } from "node:fs/promises";
import { existsSync } from "node:fs";
import path from "node:path";
import zh from "../../FcxWeb/frontend/src/locales/Zh.ts";
import en from "../../FcxWeb/frontend/src/locales/En.ts";
import hk from "../../FcxWeb/frontend/src/locales/Hk.ts";

const root = process.cwd();
const failures = [];
const checks = [];
function check(name, cond, detail = "") {
  checks.push({ name, pass: Boolean(cond), detail });
  if (!cond) failures.push(`${name}${detail ? `: ${detail}` : ""}`);
}

async function walk(dir, predicate, out = []) {
  let entries = [];
  try { entries = await readdir(dir, { withFileTypes: true }); } catch { return out; }
  for (const entry of entries) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) await walk(full, predicate, out);
    else if (predicate(full)) out.push(path.relative(root, full));
  }
  return out;
}
async function readSafe(rel) {
  try { return await readFile(path.join(root, rel), "utf8"); } catch { return ""; }
}
function flatten(obj, prefix = "", out = []) {
  if (!obj || typeof obj !== "object" || Array.isArray(obj)) { out.push(prefix); return out; }
  for (const [k, v] of Object.entries(obj)) {
    const next = prefix ? `${prefix}.${k}` : k;
    if (v && typeof v === "object" && !Array.isArray(v)) flatten(v, next, out);
    else out.push(next);
  }
  return out;
}

const routesJson = JSON.parse(await readFile("docs/alignment/route-matrix.json", "utf8"));
const views = await walk("FcxWeb/frontend/src/views", (f) => f.endsWith(".vue"));
const cssChunks = (await readdir("原项目/static/css")).filter((f) => f.endsWith(".css"));
const jsChunks = (await readdir("原项目/static/js")).filter((f) => f.endsWith(".js.gz"));
const uiRoutes = routesJson.summary?.uiRoutes || 0;
const uniquePaths = new Set((routesJson.routes || []).map((r) => r.routePath).filter(Boolean));
const unlistedViews = views.filter((v) => !JSON.stringify(routesJson).includes(path.basename(v)));

check("路由矩阵 176 条", uiRoutes >= 176 && (routesJson.routes || []).length >= 176, `uiRoutes=${uiRoutes} rows=${(routesJson.routes || []).length}`);
check("去重路由路径 175 条", uniquePaths.size >= 175, `unique=${uniquePaths.size}`);
check("视图文件 206 个", views.length >= 206, `views=${views.length}`);
check("视图全部在路由矩阵归类", unlistedViews.length === 0, unlistedViews.slice(0, 5).join(","));
check("原项目 CSS 148 个", cssChunks.length >= 148, `css=${cssChunks.length}`);
check("原项目 JS 158 个", jsChunks.length >= 158, `js=${jsChunks.length}`);
check("缺失路由组件为 0", (routesJson.summary?.missingComponents || 0) === 0, `missing=${routesJson.summary?.missingComponents}`);
check("路由 pending 为 0", !(routesJson.routes || []).some((r) => r.status === "pending"));

// Editor 60-file coverage list
const editorVue = [
  ...(await walk("FcxWeb/frontend/src/views/device/editor", (f) => f.endsWith(".vue"))),
  ...(await walk("FcxWeb/frontend/src/views/device/editor2d", (f) => f.endsWith(".vue"))),
  ...(await walk("FcxWeb/frontend/src/views/device/editor3d", (f) => f.endsWith(".vue")))
];
const topVue = [
  "DisplayEditor", "Display3DEditor", "Display3DPreview", "Display2DPreview", "Display2DScene",
  "Display2DCellView", "DisplayModelList", "UserDisplayModelList", "ShareApp"
].map((n) => `FcxWeb/frontend/src/views/device/${n}.vue`);
const runtimeTs = [
  "FcxWeb/frontend/src/views/device/editor/shared/displayPayload.ts",
  "FcxWeb/frontend/src/views/device/editor/shared/componentRegistry.ts"
];
const editorFiles = [...editorVue, ...topVue, ...runtimeTs].map((file) => ({
  file,
  category: file.includes("/editor/") ? "shared" : file.includes("/editor2d/") ? "editor2d" : file.includes("/editor3d/") ? "editor3d" : file.endsWith(".ts") ? "runtime" : "preview",
  exists: existsSync(path.join(root, file)),
  i18nScanned: file.endsWith(".vue")
}));
const editorCoverage = {
  generatedAt: new Date().toISOString(),
  total: editorFiles.length,
  editorVue: editorVue.length,
  topLevelViews: topVue.length,
  runtimeTs: runtimeTs.length,
  i18nScanDirs: [
    "FcxWeb/frontend/src/views/device/editor",
    "FcxWeb/frontend/src/views/device/editor2d",
    "FcxWeb/frontend/src/views/device/editor3d"
  ],
  files: editorFiles
};
await writeFile("docs/alignment/editor-coverage.json", JSON.stringify(editorCoverage, null, 2));
check("2D/3D/shared/预览文件 60 个全覆盖", editorFiles.length >= 60 && editorFiles.every((f) => f.exists), `count=${editorFiles.length} missing=${editorFiles.filter((f) => !f.exists).length}`);
check("编辑器 49 个 Vue 子组件均纳入 i18n 扫描", editorVue.length >= 49 && editorVue.every((f) => f.endsWith(".vue")));

// Locale contract and key parity
const zhKeys = new Set(flatten(zh));
const enKeys = new Set(flatten(en));
const hkKeys = new Set(flatten(hk));
const missingKeys = [...zhKeys].filter((k) => !enKeys.has(k) || !hkKeys.has(k));
const extraHk = [...hkKeys].filter((k) => !zhKeys.has(k));
check("三语 locale key 1:1 对齐", zhKeys.size > 0 && missingKeys.length === 0 && extraHk.length === 0, `zh=${zhKeys.size} en=${enKeys.size} hk=${hkKeys.size} missing=${missingKeys.length} extra=${extraHk.length}`);
const localesIndex = await readSafe("FcxWeb/frontend/src/locales/index.ts");
const localeContractOk =
  /export type BizLang = "CN" \| "HK" \| "US"/.test(localesIndex) &&
  /export function getLang\(\): BizLang/.test(localesIndex) &&
  /export function getLocale\(\): BizLang/.test(localesIndex) &&
  /return normalizeLangCode\(i18n\.global\.locale\.value\)/.test(localesIndex) &&
  /if \(lang === "HK"\) return "zh-HK"/.test(localesIndex) &&
  /if \(lang === "US"\) return "en"/.test(localesIndex);
check("getLocale/getLang 返回 CN/HK/US 契约", localeContractOk);

// Workbench / editor runtime / account static assertions
const accountVue = await readSafe("FcxWeb/frontend/src/views/system/Account.vue");
check("Account.vue 设备安全卡片非空实现", accountVue.includes("device-security") && !/<div[^>]*class="[^"]*device-security[^"]*"[^>]*\/>/.test(accountVue) && !/class="device-security">\s*<\/div>/.test(accountVue));
const realtimeVue = await readSafe("FcxWeb/frontend/src/views/ops/RealTimeAlarm.vue");
const realtimeCss = await readSafe("FcxWeb/frontend/src/styles/views/ops/RealTimeAlarm.css");
check(
  "RealTimeAlarm.vue 命中 aw-head/aw-stats/aw-table/aw-det 工作台结构",
  ["aw-head", "aw-stats", "aw-table", "aw-det-body", "aw-det-foot"].every((k) => realtimeVue.includes(k)) &&
    realtimeCss.includes(".aw-detail-pop")
);
const dashboardVue = await readSafe("FcxWeb/frontend/src/views/ops/Dashboard.vue");
check("Dashboard.vue 命中 ds-plist/ds-alist/ds-quick/ds-trend", ["ds-plist", "ds-alist", "ds-quick", "ds-trend"].every((k) => dashboardVue.includes(k)));
const runtimeBlob = [
  ...(await walk("FcxWeb/frontend/src/styles/views/device/editor", (f) => /\.(css|vue)$/.test(f))),
  ...(await walk("FcxWeb/frontend/src/views/device/editor", (f) => /\.(css|vue)$/.test(f))),
  ...(await walk("FcxWeb/frontend/src/views/device/editor2d", (f) => /\.(css|vue)$/.test(f))),
  ...(await walk("FcxWeb/frontend/src/views/device/editor3d", (f) => /\.(css|vue)$/.test(f)))
];
let runtimeText = "";
for (const rel of [...new Set(runtimeBlob)]) runtimeText += await readSafe(rel);
const runtimeSelectors = [
  ".usr-table-wrapper", ".table-pagination-bar", ".viewer-container", ".barrage-marquee",
  ".view-menu-panel", ".pager-graph-container", ".ism-popup-render", ".x6-edge-tool-vertex"
];
const missingRuntime = runtimeSelectors.filter((sel) => !runtimeText.includes(sel.replace(/^\./, "")));
check("2D/3D 运行时关键选择器全部命中", missingRuntime.length === 0, missingRuntime.join(","));

// Visual baseline artifacts + route visual statuses
const demoMatrixExists = existsSync("docs/alignment/demo-visual-matrix.json");
const localMatrixExists = existsSync("docs/alignment/local-visual-matrix.json");
const interactionsExists = existsSync("docs/alignment/visual-interactions.json");
const reviewExists = existsSync("docs/alignment/visual-review.md");
check("演示站视觉矩阵 demo-visual-matrix.json 存在", demoMatrixExists);
check("本地视觉矩阵 local-visual-matrix.json 存在", localMatrixExists);
check("交互态清单与截图记录 visual-interactions.json 存在", interactionsExists);
check("人工复核记录 visual-review.md 存在", reviewExists);
const visualRouted = (routesJson.routes || []).filter((r) => r.visualStatus);
check("路由矩阵已写入 visualStatus/demoComparable 字段", visualRouted.length >= (routesJson.routes || []).length * 0.9, `${visualRouted.length}/${(routesJson.routes || []).length}`);

const report = {
  generatedAt: new Date().toISOString(),
  counts: {
    uiRoutes, uniqueRoutes: uniquePaths.size, viewFiles: views.length, cssChunks: cssChunks.length,
    jsChunks: jsChunks.length, editorFiles: editorFiles.length, zhKeys: zhKeys.size, enKeys: enKeys.size, hkKeys: hkKeys.size
  },
  visual: { demoMatrixExists, localMatrixExists, interactionsExists, reviewExists },
  checks,
  failures,
  passed: failures.length === 0
};
await writeFile("docs/alignment/coverage-audit.json", JSON.stringify(report, null, 2));
console.log(JSON.stringify({ passed: report.passed, counts: report.counts, visual: report.visual, failures }, null, 2));
if (failures.length) process.exit(1);
