#!/usr/bin/env bun
// Hardcoded-i18n extraction & gate for the 2D/3D editor, preview/share/login and shared runtime scope.
//
// Transform mode (default):
//   - Vue <template> text nodes / static display attributes -> {{ $t('editor.auto.<semanticKey>') }}
//   - Vue template expressions / bound display attrs -> literal '中文' -> $t('editor.auto.<semanticKey>')
//   - Vue <script> UI strings (messages / labels / dialogs / fallbacks) -> t('editor.auto.<semanticKey>')
//     object-literal property values become getters (`get label() { return t('...'); }`) so
//     three-language switching stays reactive during render.
//   - Template literals with interpolation -> t('key', { p0: expr0, p1: expr1 }) with {p0} placeholders.
//   - New zh strings are collected to .cache/alignment/editor-i18n-new.json for locale sync.
//
// Check mode (--check):
//   - Reports any remaining hardcoded Chinese UI copy (outside documented data exemptions).
//   - Exits non-zero when unexempted Chinese remains, so it can be used as a regression gate.
import { readdir, readFile, writeFile, mkdir } from "node:fs/promises";
import { existsSync } from "node:fs";
import path from "node:path";
import crypto from "node:crypto";
import { parse } from "@vue/compiler-sfc";

const ROOT = process.cwd();
const CHECK = process.argv.includes("--check");
const DRY = process.argv.includes("--dry");
const HAN = /[\u3400-\u9fff]/;
const KEY_RE = /editor\.auto\.([A-Za-z][A-Za-z0-9]*)/;

const SCOPE_DIRS = [
  "FcxWeb/frontend/src/views/device/editor",
  "FcxWeb/frontend/src/views/device/editor2d",
  "FcxWeb/frontend/src/views/device/editor3d"
];
const SCOPE_FILES = [
  "FcxWeb/frontend/src/views/device/DisplayEditor.vue",
  "FcxWeb/frontend/src/views/device/Display3DEditor.vue",
  "FcxWeb/frontend/src/views/device/Display2DPreview.vue",
  "FcxWeb/frontend/src/views/device/Display2DScene.vue",
  "FcxWeb/frontend/src/views/device/Display2DCellView.vue",
  "FcxWeb/frontend/src/views/device/Display3DPreview.vue",
  "FcxWeb/frontend/src/views/device/ShareApp.vue",
  "FcxWeb/frontend/src/views/device/DisplayModelList.vue",
  "FcxWeb/frontend/src/views/device/UserDisplayModelList.vue",
  "FcxWeb/frontend/src/views/device/AmisEditor.vue",
  "FcxWeb/frontend/src/views/auth/AppLogin.vue"
];
// Attribute names whose static Chinese literal is user-visible copy.
const ATTR_NAMES = new Set([
  "placeholder", "title", "label", "ok-text", "cancel-text", "message", "description",
  "tooltip", "help", "empty-text", "tip", "text", "aria-label", "alt", "tab",
  "empty-tip", "placeholder-text", "not-found-content"
]);
// Bind directives whose values are never translated via literal rewrite.
const SKIP_BIND_ARGS = new Set(["class", "style", "key", "value"]);
// Literals that are data keys / comparison values, not display copy.
const DATA_SKIP = new Set(["主页", "全部", "区间", "密码", "退出", "系统默认"]);
const DATA_CONTEXT_RE = /(===|!==|==|!=|\.includes\(|\.startsWith\(|\.endsWith\(|\.test\()\s*$/;

// Documented exemptions for --check (non-UI data dictionaries / upstream API payloads).
const CHECK_EXEMPT_LINES = [
  // 3D editor default data: sample labels, preset names, model library metadata stay data.
  { file: "views/device/editor/shared/componentRegistry.ts", all: true },
  { file: "views/device/editor/shared/configProviders.ts", all: true },
  { file: "views/device/editor3d/polyhavenDefaults.ts", all: true },
  { file: "views/device/editor3d/scene/materials.ts", all: true },
  { file: "views/device/editor3d/scene/sceneSettings.ts", all: true },
  { file: "views/device/editor3d/scene/cameraViews.ts", all: true },
  { file: "views/device/editor3d/scene/modelFactory.ts", all: true },
  { file: "views/device/editor3d/scene/flowPipe.ts", all: true },
  // Chart renderer demo datasets (axis labels / sample categories) are data.
  { file: "views/device/editor/shared/components/ISMChartRenderer.vue", patterns: [/const labels = \[/, /name: "指标"/, /阶段\$\{|区域\$\{|项\$\{|指标[A-E]/] },
  // Runtime data defaults: alarm sample rows, day names, fallback login labels derived from data names.
  { file: "views/device/editor/shared/components/ISM2DNode.vue", patterns: [/\[\"星期日\"/, /\{ time: "10:21:05"/, /includes\("密码"\)/, /includes\("退出"\)/] },
  // GIS / map demo marker names and sample coordinates are data.
  { file: "views/device/editor/shared/components/ISM2DMap.vue", patterns: [/name: "1# 水泵"/, /name: "配电柜"/, /name: "中控台"/, /name: "加药泵"/, /name: "泵站 A"/, /name: "水厂 B"/, /name: "监测点 03"/] },
  // Default page name / data category keys.
  { file: "views/device/DisplayEditor.vue", patterns: [/createEmpty2DPage\([^)]*"主页"/] },
  { file: "views/device/Display3DEditor.vue", patterns: [/createEmpty3DPage\([^)]*"主页"/] },
  { file: "views/device/Display3DPreview.vue", patterns: [/createEmpty3DPage\([^)]*"主页"/] },
  { file: "views/device/Display2DPreview.vue", patterns: [/createEmpty2DPage\([^)]*"主页"/] },
  { file: "views/device/editor2d/dialogs/AiSceneDialog.vue", patterns: [/const PROMPT_EXAMPLES/, /^\s*"智慧园区/, /^\s*"水处理工艺/, /^\s*"工厂产线/] },
  { file: "views/device/editor2d/dialogs/Template2DPicker.vue", patterns: [/activeCategory = ref\("全部"\)/, /locale\.value === "HK"/] },
  { file: "views/device/editor3d/SceneTemplatePicker.vue", patterns: [/activeCategory = ref\("全部"\)/, /activeCategory\.value !== "全部"/] },
  { file: "views/device/editor2d/tabs/AnimatePropertiesTab.vue", patterns: [/label: "(禁用动画|闪烁 blink|移动 animateMove|颜色渐变 millcolorGrad|缩放 Zoom|旋转 animateSpin|显隐 visible)"/] },
  { file: "views/device/editor2d/tabs/BehaviorPropertiesTab.vue", patterns: [/(click|dblclick|mousedown|mouseup|mouseenter|mouseleave|link|SetValue|visible|SysScript|DeviceView|RestApi):\s*"/] },
  { file: "views/device/editor3d/tabs/BehaviorPropertiesTab.vue", patterns: [/(click|dblclick|mousedown|mouseup|mouseenter|mouseleave|link|SetValue|visible|SysScript|DeviceView|RestApi):\s*"/] },
  { file: "views/device/editor2d/EditorCanvas.vue", patterns: [/^[A-Za-z]+:\s*"[^"]*",?$/] },
  { file: "views/device/editor2d/EditorToolbar.vue", patterns: [/^\s*([A-Za-z0-9_."'-]+):\s*"[^"]*",?$/] },
  { file: "views/device/editor2d/ToolboxPanel.vue", patterns: [/^\s*"[a-z0-9-]+": "[^"]*",?$/] },
  { file: "views/device/editor/shared/components/ISM2DTable.vue", patterns: [/^\s*\{ (key|time|device|content|level|status|order|line|product|progress|name|value|unit): /] },
  { file: "views/device/editor3d/tabs/StylePropertiesTab.vue", patterns: [/labelFontFamily \|\| "系统默认"/] },
  { file: "views/device/editor3d/scene/SceneCanvas.vue", patterns: [/!== "系统默认"/] },
  // Runtime status/name regex matching and default page/display labels are data matchers, not UI copy.
  { file: "views/device/editor/shared/components/ISM2DMap.vue", patterns: [/\/alarm\|告警/] },
  { file: "views/device/editor/shared/components/ISM2DNode.vue", patterns: [/\/密码\/\.test\(/, /\/退出\|out\/i\.test/, /\/按钮\|button\/i\.test/] },
  { file: "views/device/editor/shared/components/ISM2DTable.vue", patterns: [/return "is-(ok|warn|danger)"/] },
  { file: "views/device/editor/shared/displayPayload.ts", patterns: [/name = "主页"/, /"主页"\);/, /"系统默认"/] }
];

function sha1Key(text) {
  return crypto.createHash("sha1").update(text).digest("hex").slice(0, 10);
}
function cleanText(text) {
  return text.replace(/\s+/g, " ").trim();
}
async function walk(dir, predicate, out = []) {
  let entries = [];
  try { entries = await readdir(dir, { withFileTypes: true }); } catch { return out; }
  for (const entry of entries) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) await walk(full, predicate, out);
    else if (predicate(full)) out.push(full);
  }
  return out;
}

async function loadFiles() {
  const files = [];
  for (const dir of SCOPE_DIRS) files.push(...(await walk(path.join(ROOT, dir), (f) => f.endsWith(".vue"))));
  for (const rel of SCOPE_FILES) if (existsSync(path.join(ROOT, rel))) files.push(path.join(ROOT, rel));
  return [...new Set(files)].sort();
}

async function loadExistingAutoEntries() {
  const zhPath = path.join(ROOT, "FcxWeb/frontend/src/locales/Zh.ts");
  const raw = await readFile(zhPath, "utf8");
  const start = raw.indexOf('"auto": {');
  if (start < 0) return {};
  let depth = 0, i = raw.indexOf("{", start), end = -1;
  for (; i < raw.length; i++) {
    if (raw[i] === "{") depth++;
    else if (raw[i] === "}") { depth--; if (depth === 0) { end = i; break; } }
  }
  const body = raw.slice(raw.indexOf("{", start) + 1, end);
  const out = {};
  const re = /"([A-Za-z][A-Za-z0-9]*)":\s*"((?:[^"\\]|\\.)*)"/g;
  let m;
  while ((m = re.exec(body))) out[m[1]] = JSON.parse(`"${m[2]}"`);
  return out;
}

const existingAutoZh = await loadExistingAutoEntries();
const existingKeyByZh = new Map();
for (const [key, value] of Object.entries(existingAutoZh)) existingKeyByZh.set(cleanText(value), key);
const newEntries = new Map(); // semantic key -> zh text
const usedExisting = new Set();

function registerKey(zhRaw) {
  const clean = cleanText(zhRaw);
  if (!clean || !HAN.test(clean)) return null;
  const existingKey = existingKeyByZh.get(clean);
  if (existingKey) {
    usedExisting.add(existingKey);
    return `editor.auto.${existingKey}`;
  }
  const key = `autoText${sha1Key(clean)}`;
  if (!newEntries.has(key)) newEntries.set(key, clean);
  return `editor.auto.${key}`;
}

/** Parse a quoted string starting at `start`, return raw/content/end. */
function readQuoted(src, start) {
  const quote = src[start];
  let i = start + 1, content = "";
  while (i < src.length) {
    const ch = src[i];
    if (ch === "\\") { content += ch + (src[i + 1] ?? ""); i += 2; continue; }
    if (ch === quote) return { raw: src.slice(start, i + 1), content, end: i + 1 };
    content += ch; i++;
  }
  return { raw: src.slice(start), content, end: src.length };
}

/** Parse a template literal starting at `start`, return raw/chunks/end. */
function readTemplateLiteral(src, start) {
  let i = start + 1, chunks = [], buf = "", hadExpr = false;
  while (i < src.length) {
    const ch = src[i];
    if (ch === "\\") { buf += ch + (src[i + 1] ?? ""); i += 2; continue; }
    if (ch === "`") {
      if (buf) chunks.push({ type: "text", value: buf });
      return { raw: src.slice(start, i + 1), chunks, end: i + 1, hadExpr };
    }
    if (ch === "$" && src[i + 1] === "{") {
      if (buf) { chunks.push({ type: "text", value: buf }); buf = ""; }
      let depth = 1, j = i + 2, exprStart = j, quote = null;
      while (j < src.length && depth > 0) {
        const c = src[j];
        if (quote) {
          if (c === "\\") { j += 2; continue; }
          if (c === quote) quote = null;
          j++; continue;
        }
        if (c === "'" || c === '"' || c === "`") { quote = c; j++; continue; }
        if (c === "{") depth++;
        else if (c === "}") depth--;
        if (depth === 0) break;
        j++;
      }
      chunks.push({ type: "expr", value: src.slice(exprStart, j) });
      hadExpr = true;
      i = j + 1; continue;
    }
    buf += ch; i++;
  }
  if (buf) chunks.push({ type: "text", value: buf });
  return { raw: src.slice(start), chunks, end: src.length, hadExpr };
}

function isDataLiteralContext(prefix, content) {
  if (DATA_SKIP.has(content)) return true;
  if (DATA_CONTEXT_RE.test(prefix)) return true;
  // `.includes("...")` etc. handled above; regex literal comparison `=~ /.../` unaffected.
  return false;
}

/** Transform a JS/Vue expression: rewrite Chinese string literals to $t()/t() calls. */
function transformExpression(expr, callName) {
  let out = "", changed = false, i = 0;
  while (i < expr.length) {
    const ch = expr[i];
    if (ch === '"' || ch === "'") {
      const lit = readQuoted(expr, i);
      if (HAN.test(lit.content)) {
        const prefix = expr.slice(0, i).trimEnd();
        if (isDataLiteralContext(prefix, lit.content)) { out += lit.raw; i = lit.end; continue; }
        const key = registerKey(lit.content);
        if (key) { out += `${callName}('${key}')`; changed = true; i = lit.end; continue; }
      }
      out += lit.raw; i = lit.end; continue;
    }
    if (ch === "`") {
      const tpl = readTemplateLiteral(expr, i);
      const hasHanText = tpl.chunks.some((c) => c.type === "text" && HAN.test(c.value));
      let exprChanged = false;
      const exprs = [];
      for (const c of tpl.chunks) {
        if (c.type !== "expr") continue;
        const sub = transformExpression(c.value, callName);
        if (sub.changed) exprChanged = true;
        exprs.push(sub.text);
      }
      if (hasHanText) {
        if (!tpl.hadExpr) {
          const plain = tpl.chunks.map((c) => (c.type === "text" ? c.value : "")).join("");
          const key = registerKey(plain);
          if (key) { out += `${callName}('${key}')`; changed = true; i = tpl.end; continue; }
        }
        // Build placeholder pattern {p0}, {p1}...
        let pattern = "", exprIndex = 0;
        for (const c of tpl.chunks) {
          if (c.type === "text") pattern += c.value;
          else pattern += `{p${exprIndex++}}`;
        }
        const key = registerKey(pattern);
        const params = exprs.map((text, idx) => `p${idx}: ${text}`).join(", ");
        out += `${callName}('${key}', { ${params} })`;
        changed = true; i = tpl.end; continue;
      }
      if (exprChanged) {
        let rebuilt = "`";
        for (let idx = 0; idx < tpl.chunks.length; idx++) {
          const c = tpl.chunks[idx];
          const e = exprs.shift();
          rebuilt += c.type === "text" ? c.value : `\${${e}}`;
        }
        rebuilt += "`";
        out += rebuilt; changed = true; i = tpl.end; continue;
      }
      out += tpl.raw; i = tpl.end; continue;
    }
    out += ch; i++;
  }
  return { text: out, changed };
}

function buildTemplateEdits(descriptor, source) {
  const edits = [];
  const ast = descriptor.template?.ast;
  if (!ast) return edits;
  const NODE = { ELEMENT: 1, TEXT: 2, INTERPOLATION: 5, ATTRIBUTE: 6, DIRECTIVE: 7 };
  function walk(node) {
    if (!node || typeof node !== "object") return;
    if (node.type === NODE.TEXT) {
      const content = node.content || "";
      if (HAN.test(content)) {
        const clean = cleanText(content);
        if (clean) {
          const key = registerKey(clean);
          if (key) {
            const lead = content.match(/^\s*/)[0].length;
            const trail = content.match(/\s*$/)[0].length;
            const start = node.loc.start.offset + lead;
            const end = node.loc.end.offset - trail;
            edits.push({ start, end, text: `{{ $t('${key}') }}` });
          }
        }
      }
    } else if (node.type === NODE.INTERPOLATION) {
      const expr = node.content?.content;
      if (expr && HAN.test(expr)) {
        const res = transformExpression(expr, "$t");
        if (res.changed) {
          edits.push({ start: node.content.loc.start.offset, end: node.content.loc.end.offset, text: res.text });
        }
      }
    }
    if (Array.isArray(node.props)) {
      for (const prop of node.props) {
        if (prop.type === NODE.ATTRIBUTE && prop.value?.content && ATTR_NAMES.has(prop.name) && HAN.test(prop.value.content)) {
          const key = registerKey(prop.value.content);
          if (key) edits.push({ start: prop.loc.start.offset, end: prop.loc.end.offset, text: `:${prop.name}="$t('${key}')"` });
        } else if (prop.type === NODE.DIRECTIVE && prop.name === "bind" && prop.arg?.content && prop.exp?.content) {
          if (SKIP_BIND_ARGS.has(prop.arg.content)) continue;
          if (!HAN.test(prop.exp.content)) continue;
          const res = transformExpression(prop.exp.content, "$t");
          if (res.changed) edits.push({ start: prop.exp.loc.start.offset, end: prop.exp.loc.end.offset, text: res.text });
        }
      }
    }
    if (Array.isArray(node.children)) node.children.forEach(walk);
    if (Array.isArray(node.branches)) node.branches.forEach((b) => walk(b));
  }
  walk(ast);
  return edits;
}

function splitLineComment(line) {
  let quote = null;
  for (let i = 0; i < line.length; i++) {
    const c = line[i];
    if (quote) {
      if (c === "\\") { i++; continue; }
      if (c === quote) quote = null;
      continue;
    }
    if (c === "'" || c === '"' || c === "`") { quote = c; continue; }
    if (c === "/" && line[i + 1] === "/") return { code: line.slice(0, i), comment: line.slice(i) };
  }
  return { code: line, comment: "" };
}

const PROP_PREFIX_RE = /([{,]\s*)(?:(["'])([^"']+)\2|([A-Za-z_$][\w$]*))\s*:\s*$/;

/** Transform a line of script: UI Chinese literals -> t('...') (getters for object props). */
function transformScriptLine(line) {
  const { code, comment } = splitLineComment(line);
  if (!HAN.test(code)) return { line, changed: false };
  let out = "", changed = false, i = 0;
  while (i < code.length) {
    const ch = code[i];
    if (ch === '"' || ch === "'") {
      const lit = readQuoted(code, i);
      if (HAN.test(lit.content)) {
        const prefix = code.slice(0, i).trimEnd();
        if (!isDataLiteralContext(prefix, lit.content)) {
          const key = registerKey(lit.content);
          if (key) {
            const rawPrefix = code.slice(0, i);
            const pm = rawPrefix.match(PROP_PREFIX_RE);
            if (pm) {
              // Replace the entire property assignment seen so far is trickier; use inline getter form:
              // keep object shape but evaluate lazily on read -> getter.
              const propName = pm[3] ? JSON.stringify(pm[3]) : pm[4];
              // remove the matched `prop: ` from out and append getter
              const cutLen = pm[0].length;
              out = out.slice(0, out.length - cutLen);
              out += `${pm[1]}get ${propName}() { return t('${key}'); }`;
              changed = true; i = lit.end; continue;
            }
            out += `t('${key}')`; changed = true; i = lit.end; continue;
          }
        }
      }
      out += lit.raw; i = lit.end; continue;
    }
    if (ch === "`") {
      const tpl = readTemplateLiteral(code, i);
      const hasHanText = tpl.chunks.some((c) => c.type === "text" && HAN.test(c.value));
      let exprChanged = false;
      const exprs = [];
      for (const c of tpl.chunks) {
        if (c.type !== "expr") continue;
        const sub = transformExpression(c.value, "t");
        if (sub.changed) exprChanged = true;
        exprs.push(sub.text);
      }
      if (hasHanText) {
        if (!tpl.hadExpr) {
          const plain = tpl.chunks.map((c) => (c.type === "text" ? c.value : "")).join("");
          const key = registerKey(plain);
          if (key) {
            out += `t('${key}')`; changed = true; i = tpl.end; continue;
          }
        }
        let pattern = "", exprIndex = 0;
        for (const c of tpl.chunks) {
          if (c.type === "text") pattern += c.value;
          else pattern += `{p${exprIndex++}}`;
        }
        const key = registerKey(pattern);
        const params = exprs.map((text, idx) => `p${idx}: ${text}`).join(", ");
        out += `t('${key}', { ${params} })`;
        changed = true; i = tpl.end; continue;
      }
      if (exprChanged) {
        let rebuilt = "`";
        for (const c of tpl.chunks) {
          const e = exprs.shift();
          rebuilt += c.type === "text" ? c.value : `\${${e}}`;
        }
        rebuilt += "`";
        out += rebuilt; changed = true; i = tpl.end; continue;
      }
      out += tpl.raw; i = tpl.end; continue;
    }
    out += ch; i++;
  }
  return { line: out + comment, changed };
}

function ensureTTarget(scriptContent, hasScriptSetup) {
  const usesNewT = /\bt\('/.test(scriptContent);
  if (!usesNewT) return scriptContent;
  const hasT = /\bconst\s*\{[^}]*\bt\b[^}]*\}\s*=\s*(?:useI18n|useI18nLocale)\s*\(/.test(scriptContent) || /\bconst\s+t\s*=\s*(?:useI18n|useI18nLocale|translate)/.test(scriptContent);
  if (hasT) return scriptContent;
  if (/useI18nLocale\s*\(\s*\)/.test(scriptContent)) {
    // Add `t` to existing destructuring of useI18nLocale()
    return scriptContent.replace(/const\s*\{([^}]*)\}\s*=\s*useI18nLocale\s*\(\s*\)/, (m, inner) => {
      if (/\bt\b/.test(inner)) return m;
      return `const { t${inner.trim() ? ", " + inner.trim() : ""} } = useI18nLocale()`;
    });
  }
  const importLine = `import { useI18nLocale } from "@/composables/useI18nLocale";`;
  const callLine = `const { t } = useI18nLocale();`;
  if (scriptContent.includes("@/composables/useI18nLocale")) {
    // already imported elsewhere; insert const after imports
    const lines = scriptContent.split("\n");
    let insertAt = 1;
    for (let i = 0; i < lines.length; i++) {
      if (/^import\s/.test(lines[i]) || /^\s*\}\s*from\s+/.test(lines[i]) || /^import\s*\{$/.test(lines[i])) insertAt = i + 1;
    }
    lines.splice(insertAt, 0, callLine);
    return lines.join("\n");
  }
  const lines = scriptContent.split("\n");
  let insertAt = 0;
  for (let i = 0; i < lines.length; i++) {
    if (/^import\s/.test(lines[i]) || /^\s*\}\s*from\s+/.test(lines[i])) insertAt = i + 1;
  }
  lines.splice(insertAt, 0, importLine, callLine);
  return lines.join("\n");
}

async function transformVueFile(file) {
  const source = await readFile(file, "utf8");
  if (!HAN.test(source)) return { changed: false };
  let descriptor;
  try { descriptor = parse(source, { filename: file }).descriptor; } catch { return { changed: false }; }
  const edits = buildTemplateEdits(descriptor, source);
  // Script block
  let scriptReplace = null;
  const scriptBlock = descriptor.scriptSetup || descriptor.script;
  if (scriptBlock) {
    const lines = scriptBlock.content.split("\n");
    let inBlockComment = false, anyChanged = false;
    const outLines = lines.map((line) => {
      const trimmed = line.trim();
      if (inBlockComment) { if (trimmed.includes("*/")) inBlockComment = false; return line; }
      if (trimmed.startsWith("/*")) { if (!trimmed.includes("*/")) inBlockComment = true; return line; }
      if (trimmed.startsWith("//") || trimmed.startsWith("*")) return line;
      const res = transformScriptLine(line);
      if (res.changed) anyChanged = true;
      return res.line;
    });
    if (anyChanged) {
      let scriptContent = outLines.join("\n");
      scriptContent = ensureTTarget(scriptContent, Boolean(descriptor.scriptSetup));
      scriptReplace = { start: scriptBlock.loc.start.offset, end: scriptBlock.loc.end.offset, text: scriptContent };
    }
  }
  if (scriptReplace) edits.push(scriptReplace);
  if (!edits.length) return { changed: false };
  if (DRY) return { changed: true, edits: edits.length };
  edits.sort((a, b) => b.start - a.start);
  let output = source;
  for (const edit of edits) output = output.slice(0, edit.start) + edit.text + output.slice(edit.end);
  await writeFile(file, output);
  return { changed: true, edits: edits.length };
}

/* ------------------------------------------------------------------ */
/* Check mode                                                          */
/* ------------------------------------------------------------------ */
function isExempt(relFile, line) {
  for (const rule of CHECK_EXEMPT_LINES) {
    const f = relFile.replace(/^FcxWeb\/frontend\/src\//, "");
    if (rule.all && rule.file === f) return true;
    if (rule.file === f && rule.patterns?.some((re) => re.test(line))) return true;
  }
  return false;
}

function scanVueForRemaining(relFile, source) {
  const hits = [];
  let descriptor;
  try { descriptor = parse(source, { filename: relFile }).descriptor; } catch { return hits; }
  const ast = descriptor.template?.ast;
  if (ast) {
    function walk(node) {
      if (!node || typeof node !== "object") return;
      if (node.type === 2 && HAN.test(node.content || "")) hits.push({ where: "template", text: cleanText(node.content) });
      if (node.type === 5 && HAN.test(node.content?.content || "")) {
        const expr = node.content.content;
        // Ignore data-only comparisons/includes literals.
        const cleaned = expr.replace(/(['"])([^'"]*)\1/g, (m, q, content) => (isDataLiteralContext("", content) ? "" : m));
        if (HAN.test(cleaned)) hits.push({ where: "template-expr", text: cleanText(expr) });
      }
      if (Array.isArray(node.props)) {
        for (const prop of node.props) {
          if (prop.type === 6 && prop.value?.content && HAN.test(prop.value.content)) {
            if (!isExempt(relFile, prop.name + '="' + prop.value.content + '"')) hits.push({ where: "attr:" + prop.name, text: cleanText(prop.value.content) });
          }
          if (prop.type === 7 && prop.name === "bind" && prop.exp?.content && HAN.test(prop.exp.content)) {
            if (SKIP_BIND_ARGS.has(prop.arg?.content)) continue;
            const expr = prop.exp.content;
            const stripped = expr.replace(/(['"])([^'"]*)\1/g, (m, q, content, idx) => (isDataLiteralContext("", content) ? "" : m));
            if (HAN.test(stripped) && !isExempt(relFile, expr)) hits.push({ where: "bind:" + (prop.arg?.content || ""), text: cleanText(expr) });
          }
        }
      }
      if (Array.isArray(node.children)) node.children.forEach(walk);
      if (Array.isArray(node.branches)) node.branches.forEach((b) => walk(b));
    }
    walk(ast);
  }
  const scriptBlock = descriptor.scriptSetup || descriptor.script;
  if (scriptBlock) {
    let inBlockComment = false;
    scriptBlock.content.split("\n").forEach((line) => {
      const trimmed = line.trim();
      if (inBlockComment) { if (trimmed.includes("*/")) inBlockComment = false; return; }
      if (trimmed.startsWith("/*")) { if (!trimmed.includes("*/")) inBlockComment = true; return; }
      if (trimmed.startsWith("//") || trimmed.startsWith("*")) return;
      const { code } = splitLineComment(line);
      if (!HAN.test(code)) return;
      if (isExempt(relFile, line)) return;
      // Ignore data literals in comparisons / includes
      const stripped = code.replace(/(['"`])((?:\\.|(?!\1).)*)\1/g, (m, q, content) => (isDataLiteralContext("", content.replace(/\$\{[^}]*\}/g, "").replace(/\\/g, "")) ? "" : m));
      if (HAN.test(stripped)) hits.push({ where: "script", text: cleanText(code) });
    });
  }
  return hits;
}

async function runCheck() {
  const files = await loadFiles();
  const problems = [];
  for (const file of files) {
    const rel = path.relative(ROOT, file).split(path.sep).join("/");
    const source = await readFile(file, "utf8");
    if (!HAN.test(source)) continue;
    const hits = scanVueForRemaining(rel, source);
    for (const hit of hits) problems.push({ file: rel, ...hit });
  }
  // Shared TS runtime modules: UI messages must use translate(); data dictionaries exempt via rules.
  const tsFiles = [];
  for (const dir of SCOPE_DIRS) tsFiles.push(...(await walk(path.join(ROOT, dir), (f) => f.endsWith(".ts"))));
  for (const file of tsFiles) {
    const rel = path.relative(ROOT, file).split(path.sep).join("/");
    const short = rel.replace(/^FcxWeb\/frontend\/src\//, "");
    if (CHECK_EXEMPT_LINES.some((rule) => rule.all && rule.file === short)) continue;
    const source = await readFile(file, "utf8");
    if (!HAN.test(source)) continue;
    const lines = source.split("\n");
    let inBlock = false;
    lines.forEach((line) => {
      const trimmed = line.trim();
      if (inBlock) { if (trimmed.includes("*/")) inBlock = false; return; }
      if (trimmed.startsWith("/*")) { if (!trimmed.includes("*/")) inBlock = true; return; }
      if (trimmed.startsWith("//") || trimmed.startsWith("*")) return;
      const noComment = line.replace(/\/\/.*$/, "");
      if (!HAN.test(noComment)) return;
      if (isExempt(rel, noComment)) return;
      problems.push({ file: rel, where: "ts", text: cleanText(noComment) });
    });
  }
  const outPath = path.join(ROOT, ".cache/alignment/hardcoded-i18n-check.json");
  await mkdir(path.dirname(outPath), { recursive: true });
  await writeFile(outPath, JSON.stringify({ generatedAt: new Date().toISOString(), total: problems.length, problems }, null, 2));
  console.log(JSON.stringify({ remaining: problems.length, files: [...new Set(problems.map((p) => p.file))].length, sample: problems.slice(0, 20) }, null, 2));
  if (problems.length) process.exit(1);
}

async function runTransform() {
  const files = await loadFiles();
  let changedFiles = 0;
  const details = [];
  for (const file of files) {
    const rel = path.relative(ROOT, file).split(path.sep).join("/");
    const res = await transformVueFile(file);
    if (res.changed) { changedFiles++; details.push({ file: rel, edits: res.edits }); }
  }
  const outPath = path.join(ROOT, ".cache/alignment/editor-i18n-new.json");
  await mkdir(path.dirname(outPath), { recursive: true });
  const newObj = Object.fromEntries([...newEntries.entries()]);
  await writeFile(outPath, JSON.stringify(newObj, null, 2));
  console.log(JSON.stringify({
    dry: DRY,
    changedFiles,
    newKeys: newEntries.size,
    reusedKeys: usedExisting.size,
    outPath
  }, null, 2));
  if (DRY) console.log(JSON.stringify(details.slice(0, 40), null, 2));
}

if (CHECK) await runCheck();
else await runTransform();
