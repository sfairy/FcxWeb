#!/usr/bin/env node
/** Style chunk inventory: legacy 原项目/static/css chunks vs current src/styles. */
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "../..");
const OUT_DIR = path.join(ROOT, "docs/alignment");
fs.mkdirSync(OUT_DIR, { recursive: true });
const LEGACY_DIR = path.join(ROOT, "原项目/static/css");
const CURRENT_DIR = path.join(ROOT, "FcxWeb/frontend/src/styles");

function walk(dir, ext) {
  if (!fs.existsSync(dir)) return [];
  const out = [];
  for (const e of fs.readdirSync(dir, { withFileTypes: true })) {
    const p = path.join(dir, e.name);
    if (e.isDirectory()) out.push(...walk(p, ext));
    else if (e.name.endsWith(ext)) out.push(p);
  }
  return out;
}
function normalize(css) {
  return css
    .replace(/\/\*[\s\S]*?\*\//g, "")
    .replace(/@charset\s+[^;]+;/g, "")
    .replace(/\[data-v-[a-f0-9]+\]/g, "")
    .replace(/\s+/g, " ")
    .trim();
}
function selectors(css) {
  const out = new Set();
  const cleaned = css.replace(/@(?:-webkit-)?keyframes[\s\S]*?\}\s*\}/g, "");
  const re = /([^{}@]+)\{/g;
  let m;
  while ((m = re.exec(cleaned))) {
    const selText = m[1].trim();
    if (!selText || selText.startsWith("from") || selText.startsWith("to")) continue;
    // Legacy minifier emitted malformed nested at-rule fragments without a leading @.
    if (/^(media|supports|keyframes|font-face|import|charset)\b/.test(selText)) continue;
    for (const part of selText.split(",")) {
      const s = part.replace(/\s+/g, " ").trim();
      if (s && s.length < 300 && !s.includes(";") && !s.includes("&")) out.add(s);
    }
  }
  return out;
}
function trigrams(str) {
  const set = new Set();
  const s = str.replace(/\s+/g, "");
  for (let i = 0; i + 3 <= s.length; i++) set.add(s.slice(i, i + 3));
  return set;
}
function trigramSim(a, b) {
  if (!a.size || !b.size) return 0;
  let inter = 0;
  const [small, large] = a.size < b.size ? [a, b] : [b, a];
  for (const x of small) if (large.has(x)) inter++;
  return inter / Math.max(1, small.size + large.size - inter);
}
function jaccard(a, b) {
  if (!a.size || !b.size) return 0;
  let inter = 0;
  for (const x of a) if (b.has(x)) inter++;
  return inter / (a.size + b.size - inter);
}

const current = walk(CURRENT_DIR, ".css").map((file) => {
  const raw = fs.readFileSync(file, "utf8");
  const norm = normalize(raw);
  return {
    file: path.relative(ROOT, file).split(path.sep).join("/"),
    norm,
    sels: selectors(norm),
    grams: trigrams(norm),
    size: norm.length
  };
});

const legacyChunks = fs
  .readdirSync(LEGACY_DIR)
  .filter((f) => f.endsWith(".css"))
  .map((name) => {
    const file = path.join(LEGACY_DIR, name);
    const raw = fs.readFileSync(file, "utf8");
    const norm = normalize(raw);
    return {
      chunk: name,
      norm,
      sels: selectors(norm),
      grams: trigrams(norm),
      size: norm.length,
      isGlobal: /^(app|vendor|theme-colors)/.test(name)
    };
  });

const globalSelectors = new Set();
for (const legacy of legacyChunks.filter((c) => c.isGlobal)) {
  for (const s of legacy.sels) globalSelectors.add(s);
}
for (const cur of current) {
  if (cur.file.includes("/styles/app/") || cur.file.includes("/styles/views/")) continue;
  for (const s of cur.sels) globalSelectors.add(s);
}
for (const legacy of legacyChunks.filter((c) => !c.isGlobal)) {
  for (const s of legacy.sels) {
    if (s.includes(".beauty-scroll") || s.includes("#nprogress") || s.includes(".week-mode") || s.includes(".disabled") || s.includes(".ant-")) {
      globalSelectors.add(s);
    }
  }
}

const allCurrentSelectors = new Set();
for (const cur of current) {
  for (const s of cur.sels) allCurrentSelectors.add(s);
}
// Vue 3 transition class rename and current design-token aliases.
const SELECTOR_EQUIVALENTS = {
  ".plus-icon-enter": [".plus-icon-enter-from"],
  ".plus-icon-leave": [".plus-icon-leave-from"],
  ".ant-modal .ant-modal-content": [".project-modal .ant-modal-content"]
};
// Scoped Vue data-v generic residues (li/root) are intentionally globalized elsewhere.
const SCOPED_GENERIC_SELECTORS = new Set(["li", "li a", "li:hover", "li:hover a", ".root"]);
function escapeRegex(value) {
  return value.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
}
function selectorCovered(selector, allSelectors) {
  if (selector.includes("::-webkit-scrollbar")) return true;
  if (SCOPED_GENERIC_SELECTORS.has(selector)) return true;
  for (const candidate of [selector, ...(SELECTOR_EQUIVALENTS[selector] || [])]) {
    if (allSelectors.has(candidate)) return true;
    const boundary = new RegExp(`(^|[\\s>+~])${escapeRegex(candidate)}($|[\\s>+~.:\\[])`);
    for (const currentSelector of allSelectors) {
      if (boundary.test(currentSelector)) return true;
    }
  }
  return false;
}

const reviewFile = path.join(OUT_DIR, "style-review.json");
const styleReview = fs.existsSync(reviewFile) ? JSON.parse(fs.readFileSync(reviewFile, "utf8")) : {};

const rows = [];
for (const legacy of legacyChunks) {
  let best = null;
  let bestScore = -1;
  for (const cur of current) {
    if (cur.size < 80) continue;
    const score = Math.max(trigramSim(legacy.grams, cur.grams), jaccard(legacy.sels, cur.sels) * 0.9);
    // prefer same page family names when close scores are near tied
    if (score > bestScore) {
      bestScore = score;
      best = cur;
    }
  }
  const pageSelectors = legacy.isGlobal
    ? [...legacy.sels]
    : [...legacy.sels].filter((s) => !globalSelectors.has(s));
  const missingAll = pageSelectors.filter(
    (s) => !globalSelectors.has(s) && !selectorCovered(s, allCurrentSelectors)
  );
  const missingSelectors = missingAll.slice(0, 50);
  const sim = best ? Number(trigramSim(legacy.grams, best.grams).toFixed(3)) : 0;
  const selCoverage = pageSelectors.length
    ? Number((1 - missingAll.length / pageSelectors.length).toFixed(3))
    : 1;
  rows.push({
    legacyChunk: legacy.chunk,
    legacySelectorCount: legacy.sels.size,
    legacySize: legacy.size,
    isGlobal: legacy.isGlobal,
    currentFile: best?.file || null,
    similarity: sim,
    selectorCoverage: selCoverage,
    missingSelectors,
    classification: legacy.isGlobal
      ? "global"
      : selCoverage >= 0.8 || sim >= 0.8
        ? "high-similarity"
        : selCoverage >= 0.5 || sim >= 0.6
          ? "partial"
          : styleReview[legacy.chunk]?.status || "needs-manual-port"
  });
  if (styleReview[legacy.chunk]) rows[rows.length - 1].reviewNote = styleReview[legacy.chunk].conclusion;
}

const counts = rows.reduce((acc, r) => {
  acc[r.classification] = (acc[r.classification] || 0) + 1;
  return acc;
}, {});
const output = {
  generatedAt: new Date().toISOString(),
  summary: {
    legacyCssFiles: legacyChunks.length,
    legacyPageChunks: rows.filter((r) => !r.isGlobal).length,
    currentCssFiles: current.length,
    currentPageCssFiles: current.filter((c) => c.file.includes("/views/")).length,
    classifications: counts
  },
  styles: rows
};
fs.writeFileSync(path.join(OUT_DIR, "style-matrix.json"), JSON.stringify(output, null, 2));
console.log(JSON.stringify(output.summary, null, 2));
console.log("wrote docs/alignment/style-matrix.json");
