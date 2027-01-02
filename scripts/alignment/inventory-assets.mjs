#!/usr/bin/env node
/** Static asset inventory: legacy 原项目/static vs frontend/public/static. */
import fs from "node:fs";
import path from "node:path";
import crypto from "node:crypto";
import { fileURLToPath } from "node:url";

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "../..");
const OUT_DIR = path.join(ROOT, "docs/alignment");
fs.mkdirSync(OUT_DIR, { recursive: true });
const ORIG = path.join(ROOT, "原项目/static");
const CUR = path.join(ROOT, "FcxWeb/frontend/public/static");
const SKIP = new Set(["js"]); // legacy webpack bundles are reference only

function walk(root) {
  const out = [];
  if (!fs.existsSync(root)) return out;
  const stack = [root];
  while (stack.length) {
    const dir = stack.pop();
    for (const e of fs.readdirSync(dir, { withFileTypes: true })) {
      const p = path.join(dir, e.name);
      if (e.isDirectory()) stack.push(p);
      else out.push(p);
    }
  }
  return out;
}
function md5(file) {
  const h = crypto.createHash("md5");
  const fd = fs.openSync(file, "r");
  const buf = Buffer.allocUnsafe(1024 * 1024);
  let n;
  try {
    while ((n = fs.readSync(fd, buf, 0, buf.length, null)) > 0) h.update(buf.subarray(0, n));
  } finally {
    fs.closeSync(fd);
  }
  return h.digest("hex");
}

const expectedDirs = ["images", "img", "ISM", "ism3d", "license", "amis", "fonts", "jessibuca", "luckysheet", "player", "company"];
const summary = {};
const details = {};
const byHash = new Map();
const duplicates = [];

for (const top of expectedDirs) {
  const origRoot = path.join(ORIG, top);
  const curRoot = path.join(CUR, top);
  const origFiles = walk(origRoot);
  const curFiles = walk(curRoot).filter((f) => !f.endsWith(".map"));
  const curSet = new Set(curFiles.map((f) => path.relative(curRoot, f).replaceAll("\\", "/")));
  const missing = [];
  const hashMatches = [];
  const curHashIndex = new Map();
  if (top === "images" || top === "img" || top === "ISM") {
    for (const f of curFiles) {
      if (fs.statSync(f).size > 30 * 1024 * 1024) continue;
      const h = md5(f);
      if (!curHashIndex.has(h)) curHashIndex.set(h, []);
      curHashIndex.get(h).push(path.relative(curRoot, f).replaceAll("\\", "/"));
    }
  }
  for (const f of origFiles) {
    const rel = path.relative(origRoot, f).replaceAll("\\", "/");
    if (curSet.has(rel)) continue;
    missing.push(rel);
    if (curHashIndex.size) {
      const h = md5(f);
      const matches = curHashIndex.get(h);
      if (matches) {
        hashMatches.push({ legacy: `${top}/${rel}`, current: matches.map((m) => `images/${m}`) });
        byHash.set(`${top}/${rel}`, matches.map((m) => `images/${m}`));
      }
    }
  }
  summary[top] = {
    legacyFiles: origFiles.length,
    currentFiles: curFiles.length,
    missingByLegacyPath: missing.length,
    hashRecoverable: hashMatches.length,
    missingSamples: missing.slice(0, 20)
  };
  details[top] = { missing, hashMatches };
}

const skipDirs = fs.readdirSync(ORIG, { withFileTypes: true }).filter((e) => e.isDirectory()).map((e) => e.name);
for (const dir of skipDirs) {
  if (expectedDirs.includes(dir)) continue;
  const origFiles = walk(path.join(ORIG, dir));
  const curFiles = walk(path.join(CUR, dir));
  summary[dir] = {
    legacyFiles: origFiles.length,
    currentFiles: curFiles.length,
    missingByLegacyPath: findMissing(path.join(ORIG, dir), path.join(CUR, dir)).length,
    skipped: SKIP.has(dir)
  };
}
function findMissing(origRoot, curRoot) {
  if (!fs.existsSync(origRoot)) return [];
  const curSet = new Set(walk(curRoot).map((f) => path.relative(curRoot, f).replaceAll("\\", "/")));
  return walk(origRoot)
    .map((f) => path.relative(origRoot, f).replaceAll("\\", "/"))
    .filter((rel) => !curSet.has(rel));
}

const out = { generatedAt: new Date().toISOString(), summary, byHash: Object.fromEntries(byHash), details };
fs.writeFileSync(path.join(OUT_DIR, "asset-map.json"), JSON.stringify(out, null, 2));
console.log(JSON.stringify(Object.fromEntries(Object.entries(summary).map(([k, v]) => [k, `${v.currentFiles}/${v.legacyFiles} missing=${v.missingByLegacyPath}${v.hashRecoverable ? ` recoverable=${v.hashRecoverable}` : ""}`])), null, 2));
console.log("wrote docs/alignment/asset-map.json");
