// Deep static quality gate for the restored frontend.
// Usage: node scripts/check-quality.js
const fs = require("fs")
const path = require("path")

const SRC = path.join(__dirname, "../src")
const ROOT = path.join(__dirname, "..")
const errors = []
const stats = {}
const fail = (msg) => errors.push(msg)

function walk(dir, out = []) {
  for (const name of fs.readdirSync(dir)) {
    const p = path.join(dir, name)
    const st = fs.statSync(p)
    if (st.isDirectory()) walk(p, out)
    else out.push(p)
  }
  return out
}
const allFiles = walk(SRC)
const codeFiles = allFiles.filter((f) => /\.(vue|js)$/.test(f))
const read = (f) => fs.readFileSync(f, "utf8")

function parseLocale(file) {
  const text = read(file)
  const start = text.indexOf("{")
  const end = text.lastIndexOf("}")
  return JSON.parse(text.slice(start, end + 1))
}
function flatten(obj, prefix = "", out = new Set()) {
  for (const [k, v] of Object.entries(obj)) {
    const key = prefix ? `${prefix}.${k}` : k
    if (v && typeof v === "object" && !Array.isArray(v)) flatten(v, key, out)
    else out.add(key)
  }
  return out
}
const zh = parseLocale(path.join(SRC, "locales/zh.js"))
const en = parseLocale(path.join(SRC, "locales/en.js"))
const zhKeys = flatten(zh)
const enKeys = flatten(en)

// 1. i18n completeness: every static $t/$tc/$te key must exist in zh + en.
const usedKeys = new Set()
for (const f of codeFiles) {
  if (f.includes(`${path.sep}locales${path.sep}`)) continue
  const text = read(f).replace(/&quot;/g, '"').replace(/&#39;/g, "'")
  const re = /\$(?:tc|te|t)\(\s*["']([^"']+)["']/g
  let m
  while ((m = re.exec(text))) {
    const key = m[1]
    if (!key || key.endsWith(".") || key.includes("${")) continue
    usedKeys.add(key)
  }
}
const missingZh = [...usedKeys].filter((k) => !zhKeys.has(k))
const missingEn = [...usedKeys].filter((k) => !enKeys.has(k))
const missingBoth = [...usedKeys].filter((k) => !zhKeys.has(k) && !enKeys.has(k))
stats.i18n = { keysInZh: zhKeys.size, keysInEn: enKeys.size, staticKeysUsed: usedKeys.size, missingZh: missingZh.length, missingEn: missingEn.length }
if (missingBoth.length) fail(`i18n missing keys: ${missingBoth.slice(0, 10).join(", ")}`)
if (missingZh.length) fail(`i18n zh missing: ${missingZh.slice(0, 10).join(", ")}`)
if (missingEn.length) fail(`i18n en missing: ${missingEn.slice(0, 10).join(", ")}`)
if (zhKeys.size !== enKeys.size) fail(`locale key count mismatch zh=${zhKeys.size} en=${enKeys.size}`)

// 2. Residual obfuscation / placeholder markers in source (excluding generated dictionaries).
const obfPatterns = [
  ["arg_N", /\barg_\d+\b/],
  ["v_N", /\bv_\d+\b/],
  ["!0/!1", /!(?:0|1)\b/],
  ["_f(", /\b_f\(/],
  ["_0x", /_0x[0-9a-f]+/i],
  ["field_N", /\bfield_\d+\b/],
  ["placeholder-text", /反混淆元数据重建/],
  ["scaffold-page", /<recovered-page|recovered-page-placeholder/],
  ["TODO/FIXME", /\b(?:TODO|FIXME)\b/]
]
let obfHits = 0
for (const f of codeFiles) {
  const rel = path.relative(SRC, f)
  if (rel.startsWith("locales/")) continue
  const text = read(f)
  for (const [label, re] of obfPatterns) {
    if (re.test(text)) {
      fail(`residual marker ${label} in ${rel}`)
      obfHits++
    }
  }
}
stats.markers = { hits: obfHits }

// 3. Empty fallback modules / empty component shells.
let emptyModules = 0
for (const f of codeFiles) {
  const rel = path.relative(SRC, f)
  if (rel.startsWith("locales/")) continue
  const compact = read(f).replace(/\s+/g, "")
  if (/^exportdefault\{\};?$/.test(compact)) {
    fail(`empty fallback export in ${rel}`)
    emptyModules++
  }
}
const vueFiles = allFiles.filter((f) => f.endsWith(".vue"))
let emptyViews = 0
for (const f of vueFiles) {
  const text = read(f)
  const template = text.match(/<template>([\s\S]*?)<\/template>/)
  if (!template || template[1].replace(/\s+/g, "").length < 3) {
    fail(`empty component template: ${path.relative(SRC, f)}`)
    emptyViews++
  }
}
stats.fallbacks = { emptyModules, emptyViews }

// 4. Module ledger: all 678 webpack module definitions accounted for, recovered files exist.
const modulesPath = path.join(ROOT, "../docs/analysis/frontend-modules.json")
let moduleStats = {}
if (!fs.existsSync(modulesPath)) {
  fail("missing docs/analysis/frontend-modules.json")
} else {
  const manifest = JSON.parse(read(modulesPath))
  const unrecovered = manifest.modules.filter((m) => m.status !== "recovered")
  const missingFiles = manifest.modules.filter((m) => {
    if (!m.recoveredPath) return true
    return !fs.existsSync(path.join(SRC, m.recoveredPath)) && !fs.existsSync(path.join(ROOT, "src", m.recoveredPath))
  })
  const unresolved = (manifest.external_modules ? Object.values(manifest.external_modules) : []).filter(
    (m) => typeof m === "string" ? m.includes("unresolved") || m.includes("missing") : m && (m.status === "unresolved" || m.resolved === false)
  )
  moduleStats = {
    definitionCount: manifest.definition_count,
    listed: manifest.modules.length,
    chunkCount: manifest.chunk_count,
    unrecovered: unrecovered.length,
    missingFiles: missingFiles.map((m) => m.moduleId).slice(0, 10),
    unresolvedExternal: unresolved.length
  }
  if (manifest.definition_count !== 678 || manifest.modules.length !== 678)
    fail(`frontend modules count expected 678, got listed=${manifest.modules.length} definition=${manifest.definition_count}`)
  if (unrecovered.length) fail(`unrecovered modules: ${unrecovered.length}`)
  if (missingFiles.length) fail(`module recoveredPath missing: ${missingFiles.slice(0, 5).map((m) => m.moduleId).join(", ")}`)
  if (unresolved.length) fail(`unresolved modules: ${unresolved.length}`)
}
stats.modules = moduleStats

// 5. Router pages and chunk CSS: every route page loads its chunk CSS; all referenced chunk CSS files exist.
const routerText = read(path.join(SRC, "router/index.js"))
const routeLines = routerText.split("\n")
let routeCount = 0
let chunkCssChecked = 0
let chunkCssMissing = 0
for (const line of routeLines) {
  const imp = line.match(/import\("@\/views\/([^"]+)\/index\.vue"\)/)
  if (!imp) continue
  routeCount++
  const viewRel = imp[1]
  const viewFile = path.join(SRC, "views", viewRel, "index.vue")
  if (!fs.existsSync(viewFile)) {
    fail(`router view missing: ${viewRel}`)
    continue
  }
  const text = read(viewFile)
  const styles = [...text.matchAll(/<style[^>]+src="@\/styles\/chunks\/([^"]+\.css)"/g)].map((m) => m[1])
  if (!styles.length) fail(`route view has no chunk CSS: ${viewRel}`)
  for (const css of styles) {
    if (!fs.existsSync(path.join(SRC, "styles/chunks", css))) {
      fail(`missing chunk CSS file ${css} referenced by ${viewRel}`)
      chunkCssMissing++
    }
  }
  const chunkMatch = line.match(/"chunk":\s*"([^"]+)"/)
  const nameMatch = line.match(/"name":\s*"([^"]+)"/) || line.match(/\bname:\s*"([^"]+)"/)
  if (chunkMatch && chunkMatch[1]) {
    const id = chunkMatch[1].replace(/\.js$/, "").split(".")[0]
    const expected = `${id}.css`
    chunkCssChecked++
    if (!styles.includes(expected)) fail(`route ${(nameMatch && nameMatch[1]) || viewRel} expects ${expected}, has [${styles.join(",")}]`)
  }
}
stats.routes = { routeCount, chunkCssChecked, chunkCssMissing }
const allChunkCss = fs.readdirSync(path.join(SRC, "styles/chunks")).filter((f) => f.endsWith(".css"))
stats.chunkCssFiles = allChunkCss.length

// 6. API URL parity against backend route contract.
const contracts = JSON.parse(read(path.join(ROOT, "../contracts/routes.json")))
const contractPatterns = contracts.routes.map((r) => {
  const p = r.path || r.pattern
  const clean = p.split("?")[0]
  const regex = new RegExp("^" + clean.replace(/[.*+?^${}()|[\]\\]/g, "\\$&").replace(/:[A-Za-z0-9_]+/g, "[^/]+") + "$")
  return { raw: clean, regex }
})
const matchRoute = (url) => {
  const cleanUrl = String(url).split("?")[0].split("#")[0]
  if (contractPatterns.some((c) => c.raw === cleanUrl || c.regex.test(cleanUrl))) return true
  return false
}
const routeConstPath = path.join(SRC, "constants/routes.js")
const routeConstText = read(routeConstPath)
const routeConstDefs = [...routeConstText.matchAll(/export const (\w+)\s*=\s*["'`]([^"'`]+)["'`]/g)].map((m) => ({ name: m[1], value: m[2] }))
const constValues = routeConstDefs.map((c) => c.value)
const nonRouteCode = codeFiles
  .filter((f) => !f.endsWith(`${path.sep}constants${path.sep}routes.js`) && !f.includes(`${path.sep}locales${path.sep}`))
  .map((f) => read(f))
  .join("\n")
const referencedConstNames = new Set(
  routeConstDefs
    .map((c) => c.name)
    .filter((name) => new RegExp(`\\b${name}\\b`).test(nonRouteCode))
)
const matchedAsPrefix = (url) => {
  const cleanUrl = String(url).split("?")[0].split("#")[0].replace(/\/+$/, "")
  return contractPatterns.some((c) => {
    const idx = c.raw.indexOf("/:")
    return idx > 0 && c.raw.slice(0, idx) === cleanUrl
  })
}
const unmatchedConsts = routeConstDefs
  .filter((c) => referencedConstNames.has(c.name))
  .filter((c) => !matchRoute(c.value) && !matchedAsPrefix(c.value))
  .map((c) => `${c.name}=${c.value}`)
let literalApis = 0
const unmatchedLiterals = []
for (const f of codeFiles) {
  const rel = path.relative(SRC, f)
  if (rel.startsWith("locales/") || rel === "constants/routes.js") continue
  const text = read(f)
  const re = /url:\s*["']([^"']+)["']/g
  let m
  while ((m = re.exec(text))) {
    const url = m[1]
    if (!url.startsWith("/")) continue
    if (url.startsWith("//")) continue
    literalApis++
    if (!matchRoute(url)) unmatchedLiterals.push(`${rel}: ${url}`)
  }
}
stats.api = { routeConstants: constValues.length, referencedConstants: referencedConstNames.size, unmatchedConstants: unmatchedConsts.length, literalApis, unmatchedLiterals: unmatchedLiterals.length }
if (unmatchedConsts.length) fail(`unmatched route constants: ${unmatchedConsts.slice(0, 10).join(", ")}`)
if (unmatchedLiterals.length) fail(`unmatched literal api urls: ${unmatchedLiterals.slice(0, 10).join(" | ")}`)

// 7. Vue imports resolve (no dangling @/ or relative script/style imports).
const importRe = /(?:from\s+|import\s*\(\s*)["']([^"']+)["']/g
let brokenImports = 0
for (const f of codeFiles) {
  const rel = path.relative(SRC, f)
  if (rel.startsWith("locales/")) continue
  let text = read(f)
  // Vue SFCs: include template src and script/style block imports only through content regex
  const re = new RegExp(importRe.source, "g")
  let m
  while ((m = re.exec(text))) {
    const spec = m[1]
    if (!spec.startsWith("@/") && !spec.startsWith(".")) continue
    let base
    if (spec.startsWith("@/")) base = path.join(SRC, spec.slice(2))
    else base = path.resolve(path.dirname(f), spec)
    const candidates = [base, base + ".js", base + ".vue", base + ".json", path.join(base, "index.js"), path.join(base, "index.vue")]
    if (!candidates.some((c) => fs.existsSync(c))) {
      fail(`unresolved import ${spec} in ${rel}`)
      brokenImports++
    }
  }
}
stats.imports = { broken: brokenImports }

// 8. No unreferenced components (component tree imported or registered anywhere in src).
const compDir = path.join(SRC, "components")
const compFiles = walk(compDir).filter((f) => f.endsWith(".vue"))
const referenceBlob = codeFiles.filter((f) => !f.startsWith(compDir)).map((f) => read(f)).join("\n") + "\n" + read(path.join(compDir, "registry.js"))
let deadComponents = 0
for (const f of compFiles) {
  const base = path.basename(f, ".vue")
  const rel = path.relative(SRC, f).replace(/\.vue$/, "")
  if (!referenceBlob.includes(base) && !referenceBlob.includes(rel)) {
    fail(`unreferenced component: ${path.relative(SRC, f)}`)
    deadComponents++
  }
}
stats.components = { total: compFiles.length, dead: deadComponents }

console.log(JSON.stringify({ ok: errors.length === 0, errors: errors.slice(0, 30), errorCount: errors.length, stats }, null, 2))
process.exit(errors.length ? 1 : 0)
