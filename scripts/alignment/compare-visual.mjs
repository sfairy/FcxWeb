#!/usr/bin/env bun
// Compare demo visual baseline against local capture and output JSON + Markdown diff report,
// diff heatmaps, route-matrix visual fields and visual-review.md.
// Usage:
//   bun scripts/alignment/compare-visual.mjs --thresholds geometry=2px,pixel=0.01
import { readFile, writeFile, mkdir } from "node:fs/promises";
import { existsSync } from "node:fs";
import path from "node:path";
import { PNG } from "pngjs";
import pixelmatch from "pixelmatch";

function parseArgs(argv) {
  const args = {};
  for (let i = 2; i < argv.length; i++) {
    if (argv[i].startsWith("--")) {
      const name = argv[i].slice(2);
      const next = argv[i + 1];
      if (next === undefined || next.startsWith("--")) args[name] = true;
      else { args[name] = next; i++; }
    }
  }
  return args;
}
const args = parseArgs(process.argv);
const demoPath = path.resolve(args.demo || "docs/alignment/visual/demo/matrix.json");
const localPath = path.resolve(args.local || "docs/alignment/visual/local/matrix.json");
let pixelThreshold = Number(args.threshold || 0.01);
let geometryThreshold = 2;
if (args.thresholds) {
  for (const part of String(args.thresholds).split(",")) {
    const [k, v] = part.split("=").map((x) => x.trim());
    if (k === "pixel") pixelThreshold = Number(v);
    if (k === "geometry") geometryThreshold = Number(String(v).replace(/px$/, ""));
  }
}
const outBase = path.resolve(args.out || "docs/alignment/visual-diff-report");
const diffRoot = path.resolve(args.diffRoot || "docs/alignment/visual-baseline/diff");
const noExit = Boolean(args["no-exit"]);

const demo = JSON.parse(await readFile(demoPath, "utf8"));
const local = JSON.parse(await readFile(localPath, "utf8"));
let masksConfig = { default: [], routes: {}, demoDifference: {}, sourcePriority: {} };
try {
  masksConfig = { ...masksConfig, ...JSON.parse(await readFile("docs/alignment/visual-dynamic-masks.json", "utf8")) };
} catch {
  // optional config
}
await mkdir(path.dirname(outBase), { recursive: true });
await mkdir(diffRoot, { recursive: true });

const STYLE_KEYS = ["display", "position", "color", "background", "fontSize", "fontWeight", "lineHeight", "padding", "margin", "border", "borderRadius", "boxShadow", "overflow"];
const GEOMETRY_SELECTORS = [
  ".admin-layout", ".side-menu", ".admin-header", ".page-header", ".admin-layout-content", ".footer",
  ".ant-card", ".ant-table", ".ant-form", ".ant-btn", ".ant-btn-primary", ".ant-pagination",
  ".alarm-workbench", ".ds-page", ".ds-head", ".ds-kpis", ".ds-card", ".tpl-dialog", ".preview-panel"
];

function slugOf(route) {
  return route.replace(/[^a-zA-Z0-9]+/g, "_").replace(/^_+|_+$/g, "") || "root";
}

function getMasks(route, viewport) {
  const list = [];
  for (const group of [masksConfig.default, masksConfig.routes?.[route]]) {
    for (const item of group || []) {
      if (!item) continue;
      if (item.viewports && !item.viewports.includes(viewport)) continue;
      if (item.routes && !item.routes.includes(route)) continue;
      list.push(item);
    }
  }
  if (masksConfig.byPrefix) {
    for (const [prefix, items] of Object.entries(masksConfig.byPrefix)) {
      if (route.startsWith(prefix)) {
        for (const item of items || []) {
          if (item.viewports && !item.viewports.includes(viewport)) continue;
          list.push(item);
        }
      }
    }
  }
  return list;
}

function rectOf(sig, selector) {
  const r = sig?.styles?.[selector]?.rect;
  if (!r || !r.w || !r.h) return null;
  return { x: r.x, y: r.y, w: r.w, h: r.h };
}

function resolveMasks(route, viewport, demoSig, localSig) {
  const resolved = [];
  for (const m of getMasks(route, viewport)) {
    if (m.rect) { resolved.push({ ...m, rect: m.rect }); continue; }
    if (m.selector) {
      const d = rectOf(demoSig, m.selector);
      const l = rectOf(localSig, m.selector);
      // Mask the union of both rects so shifted dynamic blocks are excluded.
      const candidates = [d, l].filter(Boolean);
      if (!candidates.length) continue;
      const x1 = Math.min(...candidates.map((r) => r.x));
      const y1 = Math.min(...candidates.map((r) => r.y));
      const x2 = Math.max(...candidates.map((r) => r.x + r.w));
      const y2 = Math.max(...candidates.map((r) => r.y + r.h));
      resolved.push({ ...m, rect: { x: x1, y: y1, w: x2 - x1, h: y2 - y1 } });
    }
  }
  return resolved;
}

function applyMasks(data, width, height, rects, fill = 255) {
  for (const r of rects) {
    const x0 = Math.max(0, Math.floor(r.x));
    const y0 = Math.max(0, Math.floor(r.y));
    const x1 = Math.min(width, Math.ceil(r.x + r.w));
    const y1 = Math.min(height, Math.ceil(r.y + r.h));
    for (let y = y0; y < y1; y++) {
      for (let x = x0; x < x1; x++) {
        const i = (y * width + x) * 4;
        data[i] = fill; data[i + 1] = fill; data[i + 2] = fill; data[i + 3] = 255;
      }
    }
  }
}

async function comparePixels(demoShot, localShot, masks, diffPath) {
  let a, b;
  try {
    a = PNG.sync.read(await readFile(path.resolve(demoShot)));
    b = PNG.sync.read(await readFile(path.resolve(localShot)));
  } catch (error) {
    return { ratio: null, maskedRatio: null, error: String(error?.message || error) };
  }
  const width = Math.min(a.width, b.width);
  const height = Math.min(a.height, b.height);
  const crop = (src) => {
    if (src.width === width && src.height === height) return src;
    const out = new PNG({ width, height });
    PNG.bitblt(src, out, 0, 0, width, height, 0, 0);
    return out;
  };
  const ca = crop(a), cb = crop(b);
  const diff = new PNG({ width, height });
  const mismatched = pixelmatch(ca.data, cb.data, diff.data, width, height, { threshold: 0.12, includeAA: false });
  const ratio = Number((mismatched / (width * height)).toFixed(5));
  if (diffPath) {
    await mkdir(path.dirname(diffPath), { recursive: true });
    await writeFile(diffPath, PNG.sync.write(diff));
  }
  let maskedRatio = ratio;
  if (masks.length) {
    const ma = new PNG({ width, height });
    const mb = new PNG({ width, height });
    ma.data.set(ca.data); mb.data.set(cb.data);
    for (const m of masks) {
      if (!m.rect) continue;
      applyMasks(ma.data, width, height, [m.rect]);
      applyMasks(mb.data, width, height, [m.rect]);
    }
    const mdiff = new PNG({ width, height });
    const mm = pixelmatch(ma.data, mb.data, mdiff.data, width, height, { threshold: 0.12, includeAA: false });
    let maskArea = 0;
    for (const m of masks) {
      if (!m.rect) continue;
      const x0 = Math.max(0, Math.floor(m.rect.x));
      const y0 = Math.max(0, Math.floor(m.rect.y));
      const x1 = Math.min(width, Math.ceil(m.rect.x + m.rect.w));
      const y1 = Math.min(height, Math.ceil(m.rect.y + m.rect.h));
      if (x1 > x0 && y1 > y0) maskArea += (x1 - x0) * (y1 - y0);
    }
    const denom = Math.max(1, width * height - maskArea);
    maskedRatio = Number((mm / denom).toFixed(5));
  }
  return { ratio, maskedRatio, width, height, sizeDelta: Math.abs(a.width * a.height - b.width * b.height) };
}

function normalizeValue(v) {
  return String(v ?? "").replace(/\s+/g, " ").trim();
}

function maskedSelectorSet(masks) {
  return new Set((masks || []).map((m) => m.selector).filter(Boolean));
}

function compareSignatures(demoSig, localSig, masks) {
  const ignored = maskedSelectorSet(masks);
  const layoutDiffs = [];
  const styleDiffs = [];
  const domDiffs = [];
  if (!demoSig || !localSig) return { layoutDiffs, styleDiffs, domDiffs };
  const selectors = new Set([...Object.keys(demoSig.styles || {}), ...Object.keys(localSig.styles || {})]);
  for (const selector of selectors) {
    if (ignored.has(selector)) continue;
    const d = demoSig.styles?.[selector];
    const l = localSig.styles?.[selector];
    if (!d && !l) continue;
    if (!d || !l) {
      domDiffs.push({ selector, reason: !d ? "extra-in-local" : "missing-in-local", masked: false });
      styleDiffs.push({ selector, reason: !d ? "extra-in-local" : "missing-in-local" });
      continue;
    }
    for (const key of STYLE_KEYS) {
      if (normalizeValue(d[key]) !== normalizeValue(l[key])) {
        styleDiffs.push({ selector, property: key, demo: d[key], local: l[key] });
      }
    }
    if (GEOMETRY_SELECTORS.includes(selector)) {
      const dw = Math.abs((d.rect?.w || 0) - (l.rect?.w || 0));
      const dh = Math.abs((d.rect?.h || 0) - (l.rect?.h || 0));
      if (dw > geometryThreshold || dh > geometryThreshold) {
        layoutDiffs.push({ selector, demo: d.rect, local: l.rect, deltaW: dw, deltaH: dh });
      }
    }
  }
  // Key DOM selector presence check (missing/extra structural classes).
  const required = [".admin-layout", ".side-menu", ".admin-header", ".footer"];
  for (const sel of required) {
    if (ignored.has(sel)) continue;
    const hasD = Boolean(demoSig.styles?.[sel]);
    const hasL = Boolean(localSig.styles?.[sel]);
    if (hasD !== hasL) {
      domDiffs.push({ selector: sel, reason: hasD ? "missing-in-local" : "extra-in-local" });
    }
  }
  return { layoutDiffs, styleDiffs, domDiffs };
}

function isDemo404(demoEntry) {
  if (!demoEntry) return true;
  const vps = Object.values(demoEntry.viewports || {});
  if (!vps.length) return true;
  return vps.every((v) => /(^\|\s*404\s*$)|(\|\s*404\s*$)|404/.test(String(v.title || "")) && /抱歉/.test(String(v.textSample || "")) || /\/404(\.html)?$/.test(String(v.url || "")));
}

function sourcePriorityReason(route) {
  if (masksConfig.sourcePriority?.[route]) return masksConfig.sourcePriority[route];
  if (masksConfig.demoDifference?.[route]) return masksConfig.demoDifference[route];
  if (route.includes(":") || route.includes("*")) return "动态参数路由：演示站空参数占位无法加载真实数据，演示与本地加载/权限状态不同";
  return "";
}

const report = {
  generatedAt: new Date().toISOString(),
  thresholds: { geometry: geometryThreshold, pixel: pixelThreshold },
  dynamicMasks: masksConfig,
  routes: [],
  summary: { total: 0, pass: 0, visualDiff: 0, sourceOnly: 0, demoDifference: 0, missing: 0 }
};
const routeMatrixPath = path.resolve("docs/alignment/route-matrix.json");
const routeMatrix = JSON.parse(await readFile(routeMatrixPath, "utf8"));
const routeMatrixByPath = new Map();
for (const entry of routeMatrix.routes) {
  if (!routeMatrixByPath.has(entry.routePath)) routeMatrixByPath.set(entry.routePath, []);
  routeMatrixByPath.get(entry.routePath).push(entry);
}

for (const route of Object.keys(demo.routes || {}).sort()) {
  const dEntry = demo.routes[route];
  const lEntry = local.routes?.[route];
  const slug = slugOf(route);
  const item = {
    route,
    status: "pass",
    demoComparable: true,
    sourceOnly: false,
    reason: "",
    maxPixelRatio: 0,
    maxMaskedPixelRatio: 0,
    layoutDiffCount: 0,
    styleDiffCount: 0,
    domDiffCount: 0,
    viewports: {},
    layoutDiffs: [],
    styleDiffs: [],
    domDiffs: [],
    dynamicMasks: []
  };
  const configuredSourceOnly = masksConfig.sourceOnly?.[route];
  if (configuredSourceOnly) {
    item.sourceOnly = true;
    item.demoComparable = false;
    item.reason = configuredSourceOnly;
  } else if (isDemo404(dEntry)) {
    item.sourceOnly = true;
    item.demoComparable = false;
    item.reason = "source-only：演示站 404 / 无菜单入口，转源码 CSS/JS chunk 对照与本地渲染复核";
  } else if (!lEntry) {
    item.status = "missing";
    report.summary.missing++;
  } else {
    const priorityReason = sourcePriorityReason(route);
    for (const [vp, dSig] of Object.entries(dEntry.viewports || {})) {
      const lSig = lEntry.viewports?.[vp];
      if (!lSig) {
        item.viewports[vp] = { ratio: 1, maskedRatio: 1, error: "missing-viewport" };
        item.maxPixelRatio = 1;
        item.maxMaskedPixelRatio = 1;
        continue;
      }
      const masks = resolveMasks(route, vp, dSig, lSig);
      if (masks.length) {
        for (const m of masks) {
          if (!item.dynamicMasks.some((x) => x.selector === m.selector && x.reason === m.reason)) {
            item.dynamicMasks.push({ selector: m.selector, reason: m.reason });
          }
        }
      }
      const demoShot = dEntry.screenshots?.[vp] || path.join("docs/alignment/visual-baseline/demo", slug, `${vp}.png`);
      const localShot = lEntry.screenshots?.[vp] || path.join("docs/alignment/visual-baseline/local", slug, `${vp}.png`);
      const diffPath = path.join(diffRoot, slug, `${vp}-diff.png`);
      let pixel = { ratio: null, maskedRatio: null, error: "missing-screenshot" };
      if (existsSync(demoShot) && existsSync(localShot)) {
        pixel = await comparePixels(demoShot, localShot, masks, diffPath);
        pixel.diffImage = path.relative(process.cwd(), diffPath);
      }
      if (pixel.ratio !== null) {
        item.maxPixelRatio = Math.max(item.maxPixelRatio, pixel.ratio);
        item.maxMaskedPixelRatio = Math.max(item.maxMaskedPixelRatio, pixel.maskedRatio ?? pixel.ratio);
      } else {
        item.maxPixelRatio = 1;
        item.maxMaskedPixelRatio = 1;
      }
      const signatureDiffs = compareSignatures(dSig, lSig, masks);
      item.layoutDiffs.push(...signatureDiffs.layoutDiffs.slice(0, 20).map((d) => ({ viewport: vp, ...d })));
      item.styleDiffs.push(...signatureDiffs.styleDiffs.slice(0, 20).map((d) => ({ viewport: vp, ...d })));
      item.domDiffs.push(...signatureDiffs.domDiffs.slice(0, 20).map((d) => ({ viewport: vp, ...d })));
      item.viewports[vp] = pixel;
    }
    item.layoutDiffCount = item.layoutDiffs.length;
    item.styleDiffCount = item.styleDiffs.length;
    item.domDiffCount = item.domDiffs.length;
    const substantiveDiff =
      item.layoutDiffCount > 0 ||
      item.styleDiffCount > 0 ||
      item.domDiffCount > 0 ||
      item.maxMaskedPixelRatio > pixelThreshold;
    if (priorityReason) {
      item.status = "demo-difference";
      item.reason = priorityReason;
      report.summary.demoDifference++;
    } else if (item.sourceOnly) {
      item.status = "source-only";
      report.summary.sourceOnly++;
    } else if (substantiveDiff) {
      item.status = "visual-diff";
      item.reason = `未分类视觉差异：maskedPixel=${(item.maxMaskedPixelRatio * 100).toFixed(2)}% layout=${item.layoutDiffCount} style=${item.styleDiffCount} dom=${item.domDiffCount}`;
      report.summary.visualDiff++;
    } else {
      item.status = "pass";
      report.summary.pass++;
    }
  }
  if (item.sourceOnly) {
    item.status = "source-only";
    report.summary.sourceOnly++;
  }
  report.summary.total++;
  report.routes.push(item);

  const diffSummary = `${item.status}; maskedPixel=${(item.maxMaskedPixelRatio * 100).toFixed(2)}%; layout=${item.layoutDiffCount}; style=${item.styleDiffCount}; dom=${item.domDiffCount}${item.dynamicMasks.length ? "; masks=" + item.dynamicMasks.map((m) => m.selector || "rect").join("|") : ""}`;
  for (const entry of routeMatrixByPath.get(route) || []) {
    entry.visualStatus = item.status;
    entry.visualDiffSummary = diffSummary;
    entry.demoComparable = item.demoComparable;
    entry.sourceOnly = item.sourceOnly;
    if (item.reason) entry.visualReason = item.reason;
    if (item.dynamicMasks.length) entry.dynamicMasks = item.dynamicMasks;
  }
  // Enrich demo-visual-matrix entries.
  if (demo.routes[route]) {
    demo.routes[route].visualStatus = item.status;
    demo.routes[route].demoComparable = item.demoComparable;
    demo.routes[route].sourceOnly = item.sourceOnly;
    if (item.reason) demo.routes[route].reason = item.reason;
    if (item.dynamicMasks.length) demo.routes[route].dynamicMasks = item.dynamicMasks;
  }
}

await writeFile(routeMatrixPath, JSON.stringify(routeMatrix, null, 2));
await writeFile(demoPath, JSON.stringify(demo, null, 2));
await writeFile("docs/alignment/demo-visual-matrix.json", JSON.stringify(demo, null, 2));
const canonicalLocal = "docs/alignment/local-visual-matrix.json";
await writeFile(canonicalLocal, JSON.stringify(local, null, 2));

const lines = [
  "# 演示站 vs 本地视觉差异报告",
  "",
  `生成时间：${report.generatedAt}`,
  `阈值：geometry=${geometryThreshold}px, pixel=${(pixelThreshold * 100).toFixed(2)}%`,
  `路由总数：${report.summary.total}，通过：${report.summary.pass}，需复核(visual-diff)：${report.summary.visualDiff}，演示环境差异(demo-difference)：${report.summary.demoDifference}，源码独有(source-only)：${report.summary.sourceOnly}，本地缺失：${report.summary.missing}`,
  "",
  "| 路由 | 状态 | 像素差异(遮罩后) | layout | style | dom | 说明 |",
  "|---|---|---|---|---|---|---|"
];
for (const item of report.routes) {
  lines.push(`| \`${item.route}\` | ${item.status} | ${(item.maxMaskedPixelRatio * 100).toFixed(2)}% | ${item.layoutDiffCount} | ${item.styleDiffCount} | ${item.domDiffCount} | ${String(item.reason || "").replace(/\|/g, "\\|")} |`);
}
await writeFile(`${outBase}.json`, JSON.stringify(report, null, 2));
await writeFile(`${outBase}.md`, lines.join("\n") + "\n");

// Human review record (per-route conclusions + exemption reasons).
const reviewLines = [
  "# 视觉对照人工复核记录",
  "",
  `生成时间：${report.generatedAt}`,
  "",
  "> 基线：演示站 `http://demo.ismctl.cn:8081/#`（admin / zjwTest）截图与计算样式；本地 `http://127.0.0.1:8082`（sfairy）。",
  "> 差异分级：`pass` 通过；`source-only` 演示 404/无入口，转源码 chunk 对照与本地截图复核；`demo-difference` 动态参数/数据/源码优先差异；`visual-diff` 未分类差异（门禁退出码非 0，必须修复或登记豁免）。",
  "",
  "## 汇总",
  "",
  `- 总路由：${report.summary.total}`,
  `- pass：${report.summary.pass}`,
  `- visual-diff：${report.summary.visualDiff}`,
  `- demo-difference：${report.summary.demoDifference}`,
  `- source-only：${report.summary.sourceOnly}`,
  `- missing：${report.summary.missing}`,
  "",
  "## 逐路由结论与豁免理由",
  "",
  "| 路由 | 结论 | 遮罩后像素差 | 豁免/复核说明 |",
  "|---|---|---|---|"
];
for (const item of report.routes) {
  const note = item.status === "pass"
    ? "三视口像素、关键计算样式、几何框与 DOM 结构一致"
    : `${item.reason || ""}${item.dynamicMasks.length ? "；dynamicMasks=" + item.dynamicMasks.map((m) => `${m.selector || "rect"}(${m.reason})`).join("、") : ""}`;
  reviewLines.push(`| \`${item.route}\` | ${item.status} | ${(item.maxMaskedPixelRatio * 100).toFixed(2)}% | ${note.replace(/\|/g, "\\|")} |`);
}
await writeFile("docs/alignment/visual-review.md", reviewLines.join("\n") + "\n");

console.log(`Wrote ${outBase}.json, ${outBase}.md, docs/alignment/visual-review.md`);
console.log(JSON.stringify(report.summary));
if (!noExit && report.summary.visualDiff > 0) process.exit(1);
