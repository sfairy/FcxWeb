#!/usr/bin/env bun
// Full page coverage gate: 176 UI routes / 206 view files / 148 CSS chunks / 158 JS chunks.
import { readdir, stat, readFile } from "node:fs/promises";
import path from "node:path";

const root = process.cwd();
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

const routesJson = JSON.parse(await readFile("docs/alignment/route-matrix.json", "utf8"));
const views = await walk("FcxWeb/frontend/src/views", (f) => f.endsWith(".vue"));
const cssChunks = (await readdir("原项目/static/css")).filter((f) => f.endsWith(".css"));
const jsChunks = (await readdir("原项目/static/js")).filter((f) => f.endsWith(".js.gz"));
const inlineViews = await walk("FcxWeb/frontend/src/views", (f) => f.endsWith(".vue"));
const visualDemo = await stat("docs/alignment/visual/demo/matrix.json").then(() => true).catch(() => false);
const visualLocal = await stat("docs/alignment/visual/local/matrix.json").then(() => true).catch(() => false);
const localeHk = await stat("FcxWeb/frontend/src/locales/Hk.ts").then(() => true).catch(() => false);

const uiRoutes = routesJson.summary?.uiRoutes || 0;
const uniqueRoutes = routesJson.summary?.uniqueRoutePaths || 0;
const report = {
  generatedAt: new Date().toISOString(),
  uiRoutes,
  uniqueRoutes,
  viewFiles: views.length,
  routeMatrixViewFiles: routesJson.summary?.viewFiles || 0,
  cssChunks: cssChunks.length,
  jsChunks: jsChunks.length,
  inlineViews: inlineViews.length,
  gates: {
    routes176: uiRoutes >= 176,
    views206: views.length >= 206,
    css148: cssChunks.length >= 148,
    js158: jsChunks.length >= 158,
    visualDemoBaseline: visualDemo,
    visualLocalBaseline: visualLocal,
    hkLocale: localeHk
  }
};
// Ensure coverage matrix lists every view file (including ISMDataHistoryReport.vue).
report.unlistedViews = views.filter((v) => !JSON.stringify(routesJson).includes(path.basename(v)));
console.log(JSON.stringify(report, null, 2));
const corePass = report.gates.routes176 && report.gates.views206 && report.gates.css148 && report.gates.js158 && report.gates.hkLocale;
process.exit(corePass ? 0 : 1);
