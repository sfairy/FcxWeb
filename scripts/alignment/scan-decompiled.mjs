#!/usr/bin/env node
/** Decompilation / slot / style debt scanner. */
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "../..");
const FRONTEND = path.join(ROOT, "FcxWeb/frontend");
const SRC = path.join(FRONTEND, "src");
const OUT_DIR = path.join(ROOT, "docs/alignment");
fs.mkdirSync(OUT_DIR, { recursive: true });

function walk(dir, exts) {
  if (!fs.existsSync(dir)) return [];
  const out = [];
  for (const e of fs.readdirSync(dir, { withFileTypes: true })) {
    const p = path.join(dir, e.name);
    if (e.isDirectory()) out.push(...walk(p, exts));
    else if (exts.some((x) => e.name.endsWith(x))) out.push(p);
  }
  return out;
}
function rel(f) {
  return path.relative(ROOT, f).split(path.sep).join("/");
}
const patterns = {
  state: /\b__state\b/g,
  refs: /\b__refs\b/g,
  componentInstance: /\bcomponentInstance\b/g,
  DynamicValue: /\bDynamicValue\b/g,
  DynamicRecord: /\bDynamicRecord\b/g,
  slotScope: /\bslotScope\b/g,
  SharedView: /\bSharedView\b/g,
  mockData: /\bmockData\b/g
};
const files = [...walk(path.join(SRC, "views"), [".vue"]), ...walk(path.join(SRC, "features"), [".ts"]), ...walk(path.join(SRC, "components"), [".vue", ".ts"])];
const rows = [];
const totals = Object.fromEntries(Object.keys(patterns).map((k) => [k, 0]));
for (const file of files) {
  const text = fs.readFileSync(file, "utf8");
  const counts = {};
  let dirty = false;
  for (const [key, re] of Object.entries(patterns)) {
    const n = (text.match(re) || []).length;
    counts[key] = n;
    totals[key] += n;
    if (n > 0) dirty = true;
  }
  const lines = text.split("\n");
  const styleStems = new Set(
    walk(path.join(SRC, "styles"), [".css"]).map((f) => path.basename(f, ".css").toLowerCase())
  );
  const stem = path.basename(file, ".vue").toLowerCase();
  if (file.endsWith(".vue")) {
    const styleTags = [...text.matchAll(/<style\b([^>]*)>/g)].map((m) => m[1] || "");
    const srcs = styleTags
      .map((attrs) => attrs.match(/\bsrc\s*=\s*["']([^"']+)["']/)?.[1])
      .filter(Boolean);
    const missingSrc = srcs.some((src) => {
      const resolved = src.startsWith("@/")
        ? path.join(SRC, src.slice(2))
        : path.resolve(path.dirname(file), src);
      return !fs.existsSync(resolved);
    });
    const hasInlineBlock = styleTags.some((attrs) => !/\bsrc\s*=/.test(attrs));
    const hasSameNameCss = styleStems.has(stem) || styleStems.has(`${stem}.scoped`);
    counts.inlineStyle = hasInlineBlock ? 1 : 0;
    counts.missingStyleFile = (styleTags.length > 0 && !hasSameNameCss && srcs.length === 0) || missingSrc ? 1 : 0;
    if (counts.missingStyleFile || hasInlineBlock) dirty = true;
  }
  if (dirty) rows.push({ file: rel(file), lineCount: lines.length, counts });
}
const inlineStyleViews = rows.filter((r) => r.counts.missingStyleFile).map((r) => r.file);
const output = {
  generatedAt: new Date().toISOString(),
  exemptions: {
    DynamicValue:
      "迁移期动态数据别名（src/types/dynamic.ts）。历史反编译业务逻辑与 API 响应层仍保留该别名；结构性合成壳（__state/__refs/componentInstance/slotScope）已全仓归零，页面业务逻辑不在此次类型收窄范围内。",
    SharedView:
      "路由包装/共享视图（见 route-matrix.json wrapperRoutes），为原项目同名路由的等价复用，保留并列出。"
  },
  summary: {
    scannedFiles: files.length,
    dirtyFiles: rows.length,
    totals,
    inlineStyleWithoutCss: inlineStyleViews
  },
  files: rows
};
fs.writeFileSync(path.join(OUT_DIR, "tech-debt.json"), JSON.stringify(output, null, 2));
console.log(JSON.stringify(output.summary, null, 2));
console.log("wrote docs/alignment/tech-debt.json");
