#!/usr/bin/env node
/**
 * Port missing legacy page rules (from 原项目/static/css/chunk-*.css) that are still
 * referenced by current Vue/TS sources into src/styles/legacy-port.css.
 * Idempotent: regenerates the output file every run.
 */
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "../..");
const LEGACY_DIR = path.join(ROOT, "原项目/static/css");
const SRC_DIR = path.join(ROOT, "FcxWeb/frontend/src");
const OUT_FILE = path.join(SRC_DIR, "styles/legacy-port.css");

function walk(dir, exts, skipDirs = []) {
  if (!fs.existsSync(dir)) return [];
  const out = [];
  for (const e of fs.readdirSync(dir, { withFileTypes: true })) {
    const p = path.join(dir, e.name);
    if (e.isDirectory()) {
      if (skipDirs.includes(e.name)) continue;
      out.push(...walk(p, exts, skipDirs));
    } else if (exts.some((ext) => e.name.endsWith(ext))) out.push(p);
  }
  return out;
}

function normalize(css) {
  return css
    .replace(/\/\*[\s\S]*?\*\//g, "")
    .replace(/@charset\s+[^;]+;/g, "")
    .replace(/([>+~])\s*\[data-v-[a-f0-9]+\]/g, "$1*")
    .replace(/\[data-v-[a-f0-9]+\]/g, "")
    .replace(/\s+/g, " ")
    .trim();
}

function splitSelectors(prelude) {
  return prelude
    .split(",")
    .map((s) => s.replace(/\s+/g, " ").trim())
    .filter((s) => s && s.length < 240);
}

function collectSelectors(css) {
  const out = new Set();
  for (const block of parseBlocks(css)) {
    if (block.type === "rule") for (const s of splitSelectors(block.prelude)) out.add(s);
    else if (block.children) for (const s of collectSelectors(block.children)) out.add(s);
  }
  return out;
}

/** Parse a minified CSS string into { type: 'rule'|'atrule'|'keyframes', prelude, body|children } */
function parseBlocks(css) {
  const blocks = [];
  let i = 0;
  const n = css.length;
  while (i < n) {
    const open = css.indexOf("{", i);
    if (open < 0) break;
    const prelude = css.slice(i, open).trim();
    // find matching close brace
    let depth = 1;
    let j = open + 1;
    while (j < n && depth > 0) {
      const ch = css[j];
      if (ch === "{") depth++;
      else if (ch === "}") depth--;
      j++;
    }
    const body = css.slice(open + 1, j - 1);
    if (prelude.startsWith("@keyframes") || prelude.startsWith("@-webkit-keyframes")) {
      blocks.push({ type: "keyframes", prelude, body });
    } else if (prelude.startsWith("@media") || prelude.startsWith("@supports") || prelude.startsWith("@layer")) {
      blocks.push({ type: "atrule", prelude, children: parseBlocks(body) });
    } else if (prelude.startsWith("@")) {
      // @font-face, @page etc. – ignore (handled globally elsewhere)
    } else if (prelude) {
      blocks.push({ type: "rule", prelude, body });
    }
    i = j;
  }
  return blocks;
}

function classTokens(selector) {
  return [...new Set((selector.match(/\.[a-zA-Z_][a-zA-Z0-9_-]*/g) || []).map((t) => t.slice(1)))];
}

function main() {
  // 1. Collect current CSS selectors
  const currentSels = new Set();
  for (const f of walk(path.join(SRC_DIR, "styles"), [".css"])) {
    if (path.resolve(f) === path.resolve(OUT_FILE)) continue;
    for (const s of collectSelectors(normalize(fs.readFileSync(f, "utf8")))) currentSels.add(s);
  }

  // 2. Collect class tokens actually referenced by Vue/TS sources
  const usedClassTokens = new Set();
  const sourceText = walk(SRC_DIR, [".vue", ".ts", ".js"], ["styles"])
    .map((f) => fs.readFileSync(f, "utf8"))
    .join("\n");
  // class="a b", class='a b', :class="..." strings
  const classAttrRe = /(?:\bclass|:class|v-bind:class)\s*=\s*"([^"]*)"/g;
  let m;
  while ((m = classAttrRe.exec(sourceText))) {
    for (const part of m[1].split(/[^a-zA-Z0-9_-]+/)) {
      if (part && /^[a-zA-Z_][a-zA-Z0-9_-]*$/.test(part)) usedClassTokens.add(part);
    }
  }
  // vue script/render string literals with class-like keys e.g. { active: true }
  const tokenRe = /['"`]([a-zA-Z_][a-zA-Z0-9_-]{2,})['"`]/g;
  while ((m = tokenRe.exec(sourceText))) usedClassTokens.add(m[1]);

  // 3. Load all legacy chunks (dedup normalized content)
  const legacyChunks = fs
    .readdirSync(LEGACY_DIR)
    .filter((f) => f.startsWith("chunk-") && f.endsWith(".css"))
    .sort();
  const blocks = [];
  const seenChunk = new Set();
  const keyframes = new Map();
  for (const name of legacyChunks) {
    const raw = normalize(fs.readFileSync(path.join(LEGACY_DIR, name), "utf8"));
    if (!raw || seenChunk.has(raw)) continue;
    seenChunk.add(raw);
    for (const b of parseBlocks(raw)) {
      if (b.type === "keyframes") keyframes.set(b.prelude, b);
      else blocks.push(b);
    }
  }

  const GENERIC = new Set([
    "root", "active", "disabled", "visible", "hidden", "open", "show", "on", "off",
    "error", "success", "warning", "info", "selected", "checked", "loading", "empty",
    "left", "right", "top", "bottom", "center", "middle", "header", "footer", "content",
    "main", "body", "wrapper", "inner", "outer", "title", "text", "icon", "label", "value",
    "container", "panel", "list", "item", "items", "row", "col", "cell", "table", "form",
    "dialog", "modal", "drawer", "toolbar", "button", "btn", "input", "menu", "submenu",
    "tab", "tabs", "card", "grid", "box", "section", "group", "line", "bar", "chart"
  ]);

  function selectorNeeded(selector) {
    if (currentSels.has(selector)) return false;
    const tokens = classTokens(selector).filter((t) => !t.startsWith("ant-"));
    if (!tokens.length) return false;
    return tokens.some((t) => !GENERIC.has(t) && usedClassTokens.has(t));
  }

  const usedAnimations = new Set();
  function serializeBlock(block, indent = "") {
    if (block.type === "rule") {
      const parts = splitSelectors(block.prelude).filter(selectorNeeded);
      if (!parts.length) return "";
      if (/\banimation/i.test(block.body)) {
        const names = block.body.match(/animation(?:-name)?\s*:\s*([^;}]+)/g) || [];
        for (const decl of names) {
          for (const nm of decl.split(/[:,]/).slice(1).join(",").match(/[a-zA-Z_][\w-]*/g) || []) {
            usedAnimations.add(nm);
          }
        }
      }
      return `${indent}${parts.join(",")}{${block.body}}\n`;
    }
    if (block.type === "atrule" && block.children) {
      const inner = block.children.map((c) => serializeBlock(c, indent)).filter(Boolean).join("");
      if (!inner) return "";
      return `${block.prelude}{\n${inner}}\n`;
    }
    return "";
  }

  let out =
    "/* 由原项目 static/css/chunk-* 自动补齐的页面规则（仅包含当前源码仍在使用的类） */\n" +
    "/* generated by scripts/alignment/port-legacy-styles.mjs – do not edit manually */\n";
  const serialized = blocks.map((b) => serializeBlock(b)).filter(Boolean).join("");
  out += serialized;

  // append keyframes referenced by ported rules (if not present in current CSS)
  const currentText = walk(path.join(SRC_DIR, "styles"), [".css"])
    .filter((f) => !f.endsWith("legacy-port.css"))
    .map((f) => fs.readFileSync(f, "utf8"))
    .join("\n");
  for (const [prelude, kf] of keyframes) {
    const name = prelude.replace(/^@(?:-webkit-)?keyframes\s*/, "").trim();
    if (!usedAnimations.has(name)) continue;
    if (new RegExp(`@(?:-webkit-)?keyframes\\s+${name}\\b`).test(currentText)) continue;
    out += `${prelude}{${kf.body}}\n`;
  }

  fs.writeFileSync(OUT_FILE, out);
  const keptRules = (out.match(/\{/g) || []).length;
  console.log(
    `wrote ${path.relative(ROOT, OUT_FILE)} (${(out.length / 1024).toFixed(1)} KB, ~${keptRules} rules)`
  );
}

main();
