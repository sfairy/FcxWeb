// 前端架构与迁移质量门禁（Bun 原生 TS 执行）。
// 检查项：SFC 全量 script setup、无 any/旧反编译 helper、无 babel/regenerator、
// axios 唯一出口、无 Vue 2 API、无旧 chunk/static 编译产物引用、路由视图存在、
// i18n key 完整、样式无旧 scoped 属性与 Vue 2 transition/antd v1 选择器。
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const SRC = path.join(ROOT, "src");
const errors: string[] = [];
const fail = (msg: string) => errors.push(msg);

function walk(dir: string, out: string[] = []): string[] {
  if (!fs.existsSync(dir)) return out;
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const abs = path.join(dir, entry.name);
    if (entry.isDirectory()) walk(abs, out);
    else out.push(abs);
  }
  return out;
}
const read = (file: string) => fs.readFileSync(file, "utf8");
const rel = (file: string) => path.relative(ROOT, file).split(path.sep).join("/");

// 屏蔽注释与字符串字面量，避免示例字符串/文档注释误报。
function stripCommentsAndStrings(source: string): string {
  let out = "";
  let i = 0;
  const n = source.length;
  while (i < n) {
    const ch = source[i];
    const next = source[i + 1];
    if (ch === "/" && next === "/") {
      while (i < n && source[i] !== "\n") { out += " "; i++; }
      continue;
    }
    if (ch === "/" && next === "*") {
      out += "  "; i += 2;
      while (i < n && !(source[i] === "*" && source[i + 1] === "/")) {
        out += source[i] === "\n" ? "\n" : " ";
        i++;
      }
      if (i < n) { out += "  "; i += 2; }
      continue;
    }
    if (ch === '"' || ch === "'" || ch === "`") {
      const quote = ch;
      out += " ";
      i++;
      while (i < n) {
        if (source[i] === "\\") { out += "  "; i += 2; continue; }
        if (source[i] === quote) { out += " "; i++; break; }
        out += source[i] === "\n" ? "\n" : " ";
        i++;
      }
      continue;
    }
    out += ch;
    i++;
  }
  return out;
}

const srcFiles = walk(SRC);
const codeFiles = srcFiles.filter((f) => /\.(ts|vue)$/.test(f));
const vueFiles = srcFiles.filter((f) => f.endsWith(".vue"));
const cssFiles = [...walk(path.join(SRC, "styles")).filter((f) => /\.(css|scss)$/.test(f))];

// 1. 全部 SFC 使用 <script setup lang="ts">
for (const file of vueFiles) {
  const text = read(file);
  if (!/<script\s+setup\s+lang="ts">/.test(text)) {
    fail(`SFC missing <script setup lang="ts">: ${rel(file)}`);
  }
  if (/\bthis:\s*any\b/.test(text)) fail(`this: any remains: ${rel(file)}`);
}

// 2. 禁止类型 any / 反编译 helper / babel/regenerator 残留
const FORBIDDEN_CODE: Array<[string, RegExp]> = [
  ["any type", /(?::\s*any\b|\bas\s+any\b|<any>|Array<any>|Record<string,\s*any>|:\s*DynamicValue\s*=\s*\{\s*\}\s*as\s+any)/],
  ["defineLooseComponent", /\bdefineLooseComponent\b|ComponentFactory/],
  ["babel/regenerator", /@babel\/runtime|regenerator-runtime|utils\/legacy|legacy\/reverse/],
  ["old chunk/static css ref", /\/static\/css\/|chunk-[0-9a-f]{6,}\.[0-9a-f]+\.js/],
  ["meta.chunk", /["']chunk["']\s*:\s*["']chunk-/]
];
for (const file of codeFiles) {
  const text = read(file);
  const code = stripCommentsAndStrings(text);
  for (const [label, re] of FORBIDDEN_CODE) {
    if (re.test(code)) fail(`${label} in ${rel(file)}`);
  }
  if (/@legacy-styles\//.test(text) || /@\/styles\/chunks\//.test(text)) fail(`legacy style import in ${rel(file)}`);
}

// 3. axios 只允许出现在 api/client.ts
for (const file of codeFiles) {
  if (/from\s+["']axios["']/.test(read(file)) && rel(file) !== "src/api/client.ts") {
    fail(`axios used outside src/api/client.ts: ${rel(file)}`);
  }
}
if (!fs.existsSync(path.join(SRC, "api/client.ts"))) fail("src/api/client.ts missing");

// 4. Vue 2 API / Vuex 残留（event-bus 兼容包装除外）
const VUE2_PATTERNS: Array<[string, RegExp]> = [
  ["beforeDestroy", /\bbeforeDestroy\b/],
  ["destroyed hook", /\bdestroyed\s*\(/],
  ["$listeners", /\$listeners\b/],
  ["$set/$delete", /\$(?:set|delete)\s*\(/],
  ["mapState/mapActions", /\b(?:mapState|mapGetters|mapActions)\b/],
  ["native modifier", /\.native\b/]
];
for (const file of codeFiles) {
  if (rel(file).startsWith("src/utils/event-bus.ts")) continue;
  const text = read(file);
  const code = stripCommentsAndStrings(text);
  for (const [label, re] of VUE2_PATTERNS) {
    if (re.test(code)) fail(`${label} remains in ${rel(file)}`);
  }
}
for (const legacyDir of ["src/utils/legacy", "src/mixins", "src/store"]) {
  if (fs.existsSync(path.join(ROOT, legacyDir))) fail(`legacy directory remains: ${legacyDir}`);
}
for (const removedFile of ["vue.config.js", "babel.config.js", "package-lock.json", "src/utils/ComponentFactory.ts"]) {
  if (fs.existsSync(path.join(ROOT, removedFile))) fail(`legacy file remains: ${removedFile}`);
}

// 5. 路由视图存在性与路由数量
const routerRoutesDir = path.join(SRC, "router/routes");
const routerText = walk(routerRoutesDir)
  .filter((file) => file.endsWith(".ts"))
  .map((file) => read(file))
  .join("\n");
const viewImports = [...routerText.matchAll(/import\("@\/views\/([^"]+)\.vue"\)/g)].map((m) => m[1]);
for (const viewRel of viewImports) {
  if (!fs.existsSync(path.join(SRC, "views", `${viewRel}.vue`))) {
    fail(`router view missing: src/views/${viewRel}.vue`);
  }
}
const routePaths = [...routerText.matchAll(/^\s*path:\s*"([^"]+)"/gm)].map((m) => m[1]);
if (routePaths.length < 138) fail(`router path count too small: ${routePaths.length}`);
const uiRoutesText = read(path.join(SRC, "config/UiRoutes.json"));
for (const legacyKey of ["chunk", "chunk_candidates", "matched_elf_routes", "evidence_level", "verification", "moduleId", "componentView"]) {
  if (new RegExp(`"${legacyKey}"\\s*:`).test(uiRoutesText)) {
    fail(`legacy reverse-audit metadata remains in src/config/UiRoutes.json: ${legacyKey}`);
  }
}

// 6. i18n key 完整性（静态 $t / t 调用，忽略动态前缀 key）
type JsonMap = Record<string, unknown>;
function parseLocale(file: string): JsonMap {
  const text = read(file);
  const start = text.indexOf("{");
  const end = text.lastIndexOf("}");
  return JSON.parse(text.slice(start, end + 1)) as JsonMap;
}
function flatten(obj: JsonMap, prefix = "", out = new Set<string>()): Set<string> {
  for (const [k, v] of Object.entries(obj)) {
    const key = prefix ? `${prefix}.${k}` : k;
    if (v && typeof v === "object" && !Array.isArray(v)) flatten(v as JsonMap, key, out);
    else out.add(key);
  }
  return out;
}
const zhKeys = flatten(parseLocale(path.join(SRC, "locales/Zh.ts")));
const enKeys = flatten(parseLocale(path.join(SRC, "locales/En.ts")));
if (zhKeys.size !== enKeys.size) fail(`locale key count mismatch zh=${zhKeys.size} en=${enKeys.size}`);
const usedKeys = new Set<string>();
for (const file of codeFiles) {
  if (rel(file).startsWith("src/locales/")) continue;
  const text = read(file).replace(/&quot;/g, '"').replace(/&#39;/g, "'");
  for (const re of [/\$t\(\s*["']([^"']+)["']/g, /\bt\(\s*["']([^"']+)["']/g]) {
    let m: RegExpExecArray | null;
    while ((m = re.exec(text))) {
      const key = m[1];
      if (!key || key.endsWith(".") || key.includes("${")) continue;
      usedKeys.add(key);
    }
  }
}
for (const key of usedKeys) {
  if (!zhKeys.has(key)) fail(`i18n key missing in zh: ${key}`);
  if (!enKeys.has(key)) fail(`i18n key missing in en: ${key}`);
}

// 7. 样式迁移检查：无 Vue 2 scoped 属性、无旧 transition 类名、无 antd v1 选择器
const OLD_STYLE_PATTERNS: Array<[string, RegExp]> = [
  ["data-v scoped attribute", /\[data-v-[0-9a-fA-F]+\]/],
  ["Vue2 transition class", /\.[A-Za-z0-9_-]+-(?:enter|leave)(?![-A-Za-z0-9_])/],
  ["antd v1 select dropdown selector", /\.ant-select-dropdown-menu\b/],
  ["antd v1 calendar selector", /\.ant-calendar\b/],
  ["antd v1 timepicker selector", /\.ant-time-picker\b/],
  ["antd v1 select selection selector", /\.ant-select-selection\b/]
];
for (const file of cssFiles) {
  const text = read(file);
  for (const [label, re] of OLD_STYLE_PATTERNS) {
    if (re.test(text)) fail(`${label} in ${rel(file)}`);
  }
}

// 8. 架构债务 ratchet 基线：存量只减不增（新增违规或超基线即失败）。
interface ArchitectureBaseline {
  tsNocheck: string[];
  asyncRuntime: string[];
  sfcVm: Record<string, number>;
  dynamicValue: Record<string, number>;
  moment: string[];
  staticInlineStyle: Record<string, number>;
  dynamicStyle: Record<string, number>;
  apiIndexImporters: string[];
  apiIndexBarrel: boolean;
  largeFiles: Record<string, number>;
}
const baselinePath = path.join(ROOT, "scripts/architecture-baseline.json");
const baseline = JSON.parse(read(baselinePath)) as ArchitectureBaseline;
const baselineSet = (values: string[]) => new Set(values);
const tsNocheckBaseline = baselineSet(baseline.tsNocheck);
const asyncRuntimeBaseline = baselineSet(baseline.asyncRuntime);
const momentBaseline = baselineSet(baseline.moment);
const apiIndexImporterBaseline = baselineSet(baseline.apiIndexImporters);
const countMatches = (source: string, pattern: RegExp) => (source.match(pattern) || []).length;
const lineCount = (text: string) => (text.endsWith("\n") ? text.split("\n").length - 1 : text.split("\n").length);

// 动态内联样式白名单：仅允许绑定 CSS 自定义属性（对象字面量键均以 -- 开头），
// 或已确认只返回 CSS 自定义属性的计算属性/辅助函数。
const STYLE_VAR_BINDINGS = new Set([
  "styleVar",
  "headerStyle",
  "sheetStyle",
  "designerPaneStyle",
  "nodeActionStyle"
]);
function isAllowedStyleExpression(raw: string): boolean {
  const expr = raw.trim();
  if (STYLE_VAR_BINDINGS.has(expr)) return true;
  if (/^cellStyle\([^)]*\)$/.test(expr)) return true;
  if (!expr.startsWith("{") || !expr.endsWith("}")) return false;
  const inner = expr.slice(1, -1).trim();
  if (!inner) return true;
  const keys = [...inner.matchAll(/(?:^|,)\s*(['"]?)([A-Za-z0-9_-]+)\1\s*:/g)];
  if (!keys.length) return false;
  return keys.every((match) => match[2].startsWith("--"));
}
const checkRatchetCount = (file: string, category: string, current: number, allowed: number | undefined, defaultAllowed: number) => {
  const limit = allowed === undefined ? defaultAllowed : allowed;
  if (current > limit) fail(`ratchet ${category} increased in ${file}: ${current} > ${limit}`);
};
for (const file of codeFiles) {
  const relative = rel(file);
  const text = read(file);
  if (/@ts-nocheck/.test(text) && !tsNocheckBaseline.has(relative)) fail(`ratchet @ts-nocheck added: ${relative}`);
  if (/getAsyncRuntime|async-state|async-runner/.test(text) && !asyncRuntimeBaseline.has(relative)) {
    fail(`ratchet async runtime added: ${relative}`);
  }
  checkRatchetCount(relative, "sfcVm", countMatches(text, /\bsfcVm\b/g), baseline.sfcVm[relative], 0);
  checkRatchetCount(relative, "DynamicValue", countMatches(text, /\bDynamicValue\b/g), baseline.dynamicValue[relative], 0);
  if (/from\s+["']moment/.test(text) && !momentBaseline.has(relative)) fail(`ratchet moment import added: ${relative}`);
  if (/from\s+["']@\/api\/Index["']/.test(text) && !apiIndexImporterBaseline.has(relative)) {
    fail(`ratchet api/Index barrel import added: ${relative}`);
  }
  if (file.endsWith(".vue")) {
    checkRatchetCount(relative, "static inline style", countMatches(text, /(?<!:)style="/g), baseline.staticInlineStyle[relative], 0);
    for (const match of text.matchAll(/:style="([^"]*)"/g)) {
      if (!isAllowedStyleExpression(match[1])) {
        fail(`dynamic inline style must only bind CSS custom properties: ${relative}: ${match[1]}`);
      }
    }
  }
  if (file.endsWith(".vue") || file.endsWith(".ts")) {
    const lines = lineCount(text);
    const allowedLines = baseline.largeFiles[relative] ?? 1000;
    if (lines > allowedLines) fail(`ratchet giant frontend file grew: ${relative} (${lines} > ${allowedLines})`);
  }
}
if (fs.existsSync(path.join(SRC, "api/Index.ts")) && !baseline.apiIndexBarrel) {
  fail("ratchet api/Index barrel recreated");
}
const backendGoFiles = walk(path.join(ROOT, "..", "backend", "internal")).filter(
  (file) => file.endsWith(".go") && !file.endsWith("_test.go")
);
const backendBaseline = JSON.parse(
  read(path.join(ROOT, "scripts/architecture-baseline-backend.json"))
) as { largeFiles: Record<string, number> };
const repoRoot = path.join(ROOT, "..");
for (const file of backendGoFiles) {
  const relative = path.relative(repoRoot, file).split(path.sep).join("/");
  const lines = lineCount(read(file));
  const allowedLines = backendBaseline.largeFiles[relative] ?? 800;
  if (lines > allowedLines) fail(`ratchet giant backend file grew: ${relative} (${lines} > ${allowedLines})`);
}

if (errors.length) {
  for (const err of errors) console.error(`[check-architecture] ${err}`);
  process.exit(1);
}
console.log(
  `[check-architecture] ok svc=${vueFiles.length} ts=${codeFiles.length - vueFiles.length} ` +
  `routes=${routePaths.length} i18nZh=${zhKeys.size} i18nEn=${enKeys.size} css=${cssFiles.length}`
);
