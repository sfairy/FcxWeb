// Deep static quality gate for the restored frontend.
// Usage: node scripts/check-quality.js
const fs = require("fs")
const path = require("path")

const SRC = path.join(__dirname, "../src")
const PARITY = path.join(__dirname, "../parity")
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
const parityStyleFiles = fs.existsSync(path.join(PARITY, "styles/pages")) ? walk(path.join(PARITY, "styles/pages")).filter((f) => f.endsWith(".css")) : []
const codeFiles = allFiles.filter((f) => /\.(vue|ts)$/.test(f))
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
const zh = parseLocale(path.join(SRC, "locales/Zh.ts"))
const en = parseLocale(path.join(SRC, "locales/En.ts"))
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

// 4. Module ledger: all current-baseline (651) webpack module definitions accounted for, recovered files exist.
const modulesPath = path.join(ROOT, "../docs/analysis/frontend-modules.json")
let moduleStats = {}
if (!fs.existsSync(modulesPath)) {
  fail("missing docs/analysis/frontend-modules.json")
} else {
  const manifest = JSON.parse(read(modulesPath))
  const removedShims = manifest.modules.filter((m) => m.status === "shim_removed")
  const archived = manifest.modules.filter((m) => m.status === "archived")
  const unrecovered = manifest.modules.filter((m) => m.status !== "recovered" && m.status !== "shim_removed" && m.status !== "archived")
  const missingFiles = manifest.modules.filter((m) => {
    if (m.status === "shim_removed" || m.status === "archived") return false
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
    removedShims: removedShims.length,
    archivedModules: archived.length,
    missingFiles: missingFiles.map((m) => m.moduleId).slice(0, 10),
    unresolvedExternal: unresolved.length
  }
  if (manifest.definition_count !== manifest.modules.length || manifest.modules.length !== 651)
    fail(`frontend modules count expected 651 active entries, got listed=${manifest.modules.length} definition=${manifest.definition_count}`)
  if (unrecovered.length) fail(`unrecovered modules: ${unrecovered.length}`)
  if (missingFiles.length) fail(`module recoveredPath missing: ${missingFiles.slice(0, 5).map((m) => m.moduleId).join(", ")}`)
  if (unresolved.length) fail(`unresolved modules: ${unresolved.length}`)
}
stats.modules = moduleStats

// 5. Router pages and separated styles: every route view is an SFC file that references
//    external CSS sheets (`<style src="...">`); inline CSS bodies are forbidden in views.
const routerText = read(path.join(SRC, "router/Index.ts"))
const routeLines = routerText.split("\n")
const aliasLedgerPath = path.join(ROOT, "../docs/analysis/parity/route-view-aliases.json")
const aliasLedger = new Map()
if (fs.existsSync(aliasLedgerPath)) {
  for (const entry of JSON.parse(read(aliasLedgerPath)).aliases || []) aliasLedger.set(entry.view, entry.target)
}
// 视图按业务域分子目录后按 basename 递归索引；返回相对 SRC/views 的路径。
function findViewFile(viewRel) {
  const direct = path.join(SRC, "views", viewRel + ".vue")
  if (fs.existsSync(direct)) return direct
  const root = path.join(SRC, "views")
  const stack = [root]
  const base = viewRel.split("/").pop()
  while (stack.length) {
    const dir = stack.pop()
    for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
      const p = path.join(dir, entry.name)
      if (entry.isDirectory()) stack.push(p)
      else if (entry.isFile() && entry.name === base + ".vue") return p
    }
  }
  return null
}
function parseStyleTags(text) {
  return [...text.matchAll(/<style\b([^>]*)>([\s\S]*?)<\/style>/g)].map((m) => {
    const srcMatch = m[1].match(/\bsrc=["']([^"']+)["']/)
    return { src: srcMatch ? srcMatch[1] : "", body: m[2].trim() }
  })
}
function externalStyleRefs(text) {
  return parseStyleTags(text).filter((tag) => tag.src)
}
function resolveLocalSpec(fromFile, spec) {
  if (spec.startsWith("@/")) return path.join(SRC, spec.slice(2))
  if (spec.startsWith(".")) return path.resolve(path.dirname(fromFile), spec)
  return null
}
let inlineViewStyleHits = 0
for (const f of allFiles) {
  const rel = path.relative(SRC, f).split(path.sep).join("/")
  if (!rel.startsWith("views/") || !f.endsWith(".vue")) continue
  for (const tag of parseStyleTags(read(f))) {
    if (tag.body) {
      fail(`inline <style> CSS body remains in view SFC: ${rel}`)
      inlineViewStyleHits++
    }
  }
}
let routeCount = 0
let styledRouteCount = 0
for (const line of routeLines) {
  const imp = line.match(/import\("@\/views\/([^"]+)\.vue"\)/)
  if (!imp) continue
  routeCount++
  const viewRel = imp[1]
  const viewFile = findViewFile(viewRel)
  if (!viewFile) {
    fail(`router view missing: ${viewRel}`)
    continue
  }
  const text = read(viewFile)
  const aliasTarget = aliasLedger.get(viewRel.split("/").pop())
  if (aliasTarget) {
    // Route-path alias wrapper must reuse the canonical recovered view instead of cloning it.
    const aliasTargetFile = findViewFile(aliasTarget)
    if (!new RegExp(`from "(\\.\\./)?[^"]*${aliasTarget}\\.vue"`).test(text)) {
      fail(`route view alias does not import ${aliasTarget}.vue: ${viewRel}`)
      continue
    }
    if (!aliasTargetFile) {
      fail(`route view alias target missing: ${viewRel} -> ${aliasTarget}`)
      continue
    }
    const targetStyles = externalStyleRefs(read(aliasTargetFile))
    if (!targetStyles.length) {
      fail(`route view alias target has no external style sheet: ${aliasTarget}`)
      continue
    }
    for (const style of targetStyles) {
      const resolved = resolveLocalSpec(aliasTargetFile, style.src)
      if (!resolved || !fs.existsSync(resolved)) {
        fail(`route view alias target style src missing: ${aliasTarget} -> ${style.src}`)
      }
    }
    styledRouteCount++
    continue
  }
  const styleRefs = externalStyleRefs(text)
  if (!styleRefs.length) {
    fail(`route view has no external style sheet: ${viewRel}`)
    continue
  }
  for (const style of styleRefs) {
    const resolved = resolveLocalSpec(viewFile, style.src)
    if (!resolved || !fs.existsSync(resolved)) {
      fail(`route view style src missing: ${viewRel} -> ${style.src}`)
    }
  }
  styledRouteCount++
}
// No view/component may reference compiled chunk styles from dist/legacy.
let legacyStyleRefs = 0
for (const f of codeFiles) {
  const text = read(f)
  if (/@legacy-styles\/|@\/styles\/chunks\//.test(text)) {
    fail(`compiled chunk style reference remains in ${path.relative(SRC, f)}`)
    legacyStyleRefs++
  }
}
stats.routes = { routeCount, styledRouteCount, legacyStyleRefs, inlineViewStyleHits }

// 6. UI<->API contract parity: every page->API edge in contracts/ui_routes.json must resolve to a
//    backend route in contracts/routes.json, and every backend route it resolves to must carry the
//    page back in routes[].frontend_chunks (the reverse edge). Built by tools/reverse/gen_ui_api_map.py.
const contracts = JSON.parse(read(path.join(ROOT, "../contracts/routes.json")))
const uiContracts = JSON.parse(read(path.join(ROOT, "../contracts/ui_routes.json")))
const contractByPath = new Map(contracts.routes.map((r) => [r.path || r.pattern, r]))
const contractPaths = new Set(contractByPath.keys())

// 6.1 forward edge: pages[].apis are backend route paths, every one must exist in the backend table.
const missingApiEdges = []
let apiEdges = 0
const pagesWithoutApi = []
for (const page of uiContracts.pages) {
  const apis = page.apis || []
  if (!apis.length) pagesWithoutApi.push(page.path)
  for (const api of apis) {
    apiEdges++
    if (!contractPaths.has(api)) missingApiEdges.push(`${page.path} -> ${api}`)
  }
}

// 6.2 reverse edge: each route referenced by a page must list that page back in frontend_chunks.
//     frontend_chunks stores the router path (may carry :param? segments), while pages[].path is
//     the parameter-stripped menu path, so compare against the router path recorded by the mapper.
const chunkDrift = []
for (const page of uiContracts.pages) {
  for (const api of page.apis || []) {
    const route = contractByPath.get(api)
    const chunks = (route && route.frontend_chunks) || []
    const owners = new Set(chunks)
    if (owners.has(page.path) || owners.has((page.api_match || {}).router_path)) continue
    chunkDrift.push(`${api} !< ${page.path}`)
  }
}
const routesWithChunks = contracts.routes.filter((r) => (r.frontend_chunks || []).length).length

// 6.3 const parity: every referenced route constant must still resolve to a backend route.
const routeConstDefs = [...read(path.join(SRC, "constants/Routes.ts"))
  .matchAll(/export const (\w+)\s*=\s*["'`]([^"'`]+)["'`]/g)].map((m) => ({ name: m[1], value: m[2] }))
const matchRoute = (url) => {
  const cleanUrl = String(url).split("?")[0].split("#")[0]
  if (contractPaths.has(cleanUrl)) return true
  return contracts.routes.some((r) => {
    const clean = (r.path || r.pattern).split("?")[0]
    return new RegExp("^" + clean.replace(/[.*+?^${}()|[\]\\]/g, "\\$&").replace(/:[A-Za-z0-9_]+/g, "[^/]+") + "$")
      .test(cleanUrl)
  })
}
const nonRouteCode = codeFiles
  .filter((f) => !f.endsWith(`${path.sep}constants${path.sep}Routes.ts`) && !f.includes(`${path.sep}locales${path.sep}`))
  .map((f) => read(f))
  .join("\n")
const referencedConstNames = new Set(
  routeConstDefs.map((c) => c.name).filter((name) => new RegExp(`\\b${name}\\b`).test(nonRouteCode)))
const matchedAsPrefix = (url) => {
  const cleanUrl = String(url).split("?")[0].split("#")[0].replace(/\/+$/, "")
  return contracts.routes.some((r) => {
    const raw = (r.path || r.pattern).split("?")[0]
    const idx = raw.indexOf("/:")
    return idx > 0 && raw.slice(0, idx) === cleanUrl
  })
}
// Declared in the contract as not present in the backend route table; kept as an explicit allow-list
// so a genuinely dead constant stays visible instead of silently widening the gate.
const knownUnmatchedConsts = new Set(JSON.parse(read(path.join(ROOT, "../contracts/ui_routes.json")).unmatched_route_constants || "[]"))
const unmatchedConsts = routeConstDefs
  .filter((c) => referencedConstNames.has(c.name))
  .filter((c) => !matchRoute(c.value) && !matchedAsPrefix(c.value) && !knownUnmatchedConsts.has(c.name))
  .map((c) => `${c.name}=${c.value}`)
let literalApis = 0
const unmatchedLiterals = []
for (const f of codeFiles) {
  const rel = path.relative(SRC, f)
  if (rel.startsWith("locales/") || rel === "constants/Routes.ts") continue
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
stats.api = {
  routeConstants: routeConstDefs.length,
  referencedConstants: referencedConstNames.size,
  unmatchedConstants: unmatchedConsts.length,
  literalApis,
  unmatchedLiterals: unmatchedLiterals.length,
  pageApiEdges: apiEdges,
  pagesWithApi: uiContracts.pages.length - pagesWithoutApi.length,
  pagesWithoutApi: pagesWithoutApi.length,
  routesWithFrontendChunks: routesWithChunks,
  missingApiEdges: missingApiEdges.length,
  chunkDrift: chunkDrift.length,
}
if (missingApiEdges.length) fail(`page apis missing from backend routes: ${missingApiEdges.slice(0, 10).join(", ")}`)
if (chunkDrift.length) fail(`backend routes missing reverse frontend_chunks: ${chunkDrift.slice(0, 10).join(", ")}`)
if (apiEdges < 500) fail(`ui<->api mapping regressed: only ${apiEdges} page->api edges (expected >= 500)`)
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
    const candidates = [base, base + ".ts", base + ".tsx", base + ".vue", base + ".css", base + ".json", path.join(base, "index.ts"), path.join(base, "index.vue")]
    if (!candidates.some((c) => fs.existsSync(c))) {
      fail(`unresolved import ${spec} in ${rel}`)
      brokenImports++
    }
  }
  // Vue external stylesheets: `<style src="@/styles/...">` must resolve as well.
  const styleSrcRe = /<style\b[^>]*\bsrc=["']([^"']+)["'][^>]*>/g
  let styleMatch
  while ((styleMatch = styleSrcRe.exec(text))) {
    const spec = styleMatch[1]
    if (!spec.startsWith("@/") && !spec.startsWith(".")) continue
    const base = resolveLocalSpec(f, spec)
    const candidates = [base, base + ".css", base + ".scss"]
    if (!base || !candidates.some((c) => fs.existsSync(c))) {
      fail(`unresolved style src ${spec} in ${rel}`)
      brokenImports++
    }
  }
}
stats.imports = { broken: brokenImports }

// 8. No unreferenced components (component tree imported or registered anywhere in src).
const compDir = path.join(SRC, "components")
const compFiles = walk(compDir).filter((f) => f.endsWith(".vue"))
const referenceBlob = codeFiles.filter((f) => !f.startsWith(compDir)).map((f) => read(f)).join("\n")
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

// 9. Anti-obfuscation residue + shim registry integrity + dist CSS reference integrity (Task 14 gate).
// 9.1 ref="&quot;NAME&quot;" — compiles to ref:"\"NAME\"", $refs.NAME always undefined. Must be 0.
// 9.2 v-if="N==slotProps" — deobf artifact; must be 0. Legit `v-slot="slotProps"` destructuring is untouched.
// 9.3 Template-region `&quot;` residue (template = text before first `<script`), split dynamic/static.
//     Dynamic-bound attrs must be 0; static-attr hits must be in the exact file:line whitelist below.
const QUOT_ENTITY_WHITELIST = new Set([
  "views/ai/AiConfig.vue:94", // 4x static placeholder: literal text {&quot;key&quot;:&quot;value&quot;} decoded by compiler
  "views/reporting/CustomReportPreview.vue:297" // script region: replace(/"/g, "&quot;") HTML-escape helper
])
let refEntityCount = 0
let slotPropsIfCount = 0
let slotItemIdentCount = 0
let entityTotal = 0
let entityDynamic = 0
let entityWhitelisted = 0
let entityUnexpected = 0
const entityExamples = []
for (const f of codeFiles) {
  const rel = path.relative(SRC, f).split(path.sep).join("/")
  if (rel.startsWith("locales/")) continue
  const text = read(f)
  const lines = text.split("\n")
  const refEntity = text.match(/ref="&quot;[A-Za-z0-9_$]+&quot;"/g)
  if (refEntity) {
    refEntityCount += refEntity.length
    fail(`ref=&quot; residue in ${rel} (${refEntity.length}x)`)
  }
  const slotPropsIf = text.match(/\bv-if="\d+==slotProps"/g)
  if (slotPropsIf) {
    slotPropsIfCount += slotPropsIf.length
    fail(`v-if="N==slotProps" residue in ${rel} (${slotPropsIf.length}x)`)
  }
  const slotItem = text.match(/\bslotItem\b/g)
  if (slotItem) {
    slotItemIdentCount += slotItem.length
    fail(`undeclared slotItem identifier in ${rel} (${slotItem.length}x)`)
  }
  // &quot; by template/script region (region boundary = first `<script` occurrence), exact file:line whitelist
  const scriptIdx = text.search(/<script/)
  const lineStarts = []
  let acc = 0
  for (const line of lines) { lineStarts.push(acc); acc += line.length + 1 }
  for (let i = 0; i < lines.length; i++) {
    const line = lines[i]
    const n = (line.match(/&quot;/g) || []).length
    if (!n) continue
    entityTotal += n
    const inTemplate = scriptIdx < 0 ? true : lineStarts[i] < scriptIdx
    const key = `${rel}:${i + 1}`
    if (QUOT_ENTITY_WHITELIST.has(key)) {
      entityWhitelisted += n
    } else if (inTemplate && /=\s*"&quot;/.test(line)) {
      entityDynamic += n
      entityUnexpected += n
      if (entityExamples.length < 10) entityExamples.push(`${key} (dynamic, ${n}x)`)
    } else {
      entityUnexpected += n
      if (entityExamples.length < 10) entityExamples.push(`${key} (static non-whitelisted, ${n}x)`)
    }
  }
}
if (entityUnexpected) fail(`unexpected template &quot; residue: ${entityExamples.join(", ")}`)
// 9.5 Compatibility shims must be completely removed: active allow-list must be empty and
// no source file may declare itself a compatibility module / shim.
const whitelistPath = path.join(ROOT, "../docs/analysis/shim-whitelist.json")
let shimStats = { shimFiles: 0, activeWhitelistEntries: 0, removedArchived: 0 }
if (!fs.existsSync(whitelistPath)) {
  fail("missing docs/analysis/shim-whitelist.json")
} else {
  const whitelist = JSON.parse(read(whitelistPath))
  const activeEntries = [...(whitelist.constants || []), ...(whitelist.utils || [])]
  const shimHits = []
  for (const f of codeFiles) {
    const rel = path.relative(SRC, f)
    if (rel.startsWith("locales/")) continue
    const text = read(f)
    if (text.includes("isCompatibilityModule") || /compatibility shim/i.test(text)) shimHits.push(rel)
  }
  shimStats = {
    shimFiles: shimHits.length,
    shimFilesSample: shimHits.slice(0, 10),
    activeWhitelistEntries: activeEntries.length,
    removedArchived: (whitelist.removedCount != null ? whitelist.removedCount : 0)
  }
  if (shimHits.length) fail(`compatibility shim files remain: ${shimHits.slice(0, 10).join(", ")}`)
  if (activeEntries.length) fail(`active shim-whitelist entries remain: ${activeEntries.length}`)
}

// 9.7 Semantic refactor gate:
//  - no hex-named module files, no chunk/Recovered duplicate component suffixes, no comp_* aliases;
//  - view directories are canonical lowerCamelCase;
//  - no synthetic identifiers (paramN/localN/vmN/module_N/recordN/handlerN/fnN/eventN/listN/
//    instanceN/valueN/errorN/slotProps*/slotIndex*), __inline_/__req_/__cjs_export_/__interopDefault.
const syntheticRE = /^(?:param|local|vm|module|record|handler|fn|event|list|instance|value|error|slotProps|slotIndex)\d+$/
const legacyFilenameHits = []
const singleLineCssHits = []
const fragmentedCssHits = []
let semanticFileCount = 0
let semanticCssPages = 0
let semanticCssViews = 0
for (const f of allFiles) {
  const base = path.basename(f)
  const rel = path.relative(SRC, f).split(path.sep).join("/")
  if (/^[0-9a-f]{4,5}\.js$/.test(base)) legacyFilenameHits.push(rel)
  if (/__chunk_/.test(base) || /^Recovered_daf8_/.test(base) || /^comp_[0-9a-f]+/.test(base)) legacyFilenameHits.push(rel)
  if (false && rel.startsWith("styles/pages/") && base.endsWith(".css")) {
    semanticCssPages++
    if (/^(?:chunk-|[0-9a-f]{6,})/i.test(base)) legacyFilenameHits.push(rel)
    const content = read(f)
    if (content.trim() && content.split("\n").length < 2) singleLineCssHits.push(rel)
    // Single-rule fragments belong inline in their owning SFC <style>, not as standalone files.
    if (content.trim() && (content.match(/\{/g) || []).length <= 1) fragmentedCssHits.push(rel)
  }
  if (rel.startsWith("styles/views/") && base.endsWith(".css")) {
    semanticCssViews++
    if (!/^[A-Z][A-Za-z0-9]*\.css$/.test(base)) legacyFilenameHits.push(rel)
    if (/^(?:chunk-|[0-9a-f]{6,})/i.test(base)) legacyFilenameHits.push(rel)
    const content = read(f)
    if (content.trim() && content.split("\n").length < 2) singleLineCssHits.push(rel)
    const viewRel = rel.slice("styles/views/".length, -4)
    if (!fs.existsSync(path.join(SRC, "views", viewRel + ".vue"))) {
      fail(`view stylesheet has no matching SFC: ${rel}`)
    }
  }
  semanticFileCount++
}
for (const f of parityStyleFiles) {
  const base = path.basename(f)
  semanticCssPages++
  if (/^(?:chunk-|[0-9a-f]{6,})/i.test(base)) legacyFilenameHits.push("parity/styles/pages/" + base)
  const content = read(f)
  if (content.trim() && content.split("\n").length < 2) singleLineCssHits.push("parity/styles/pages/" + base)
  if (content.trim() && (content.match(/\{/g) || []).length <= 1) fragmentedCssHits.push("parity/styles/pages/" + base)
}
// TS closeout gate: no JS source, every SFC script is lang="ts", no @ts-nocheck, no unmarked any.
const tsGateErrors = []
const jsSourceFiles = walk(SRC).filter((f) => f.endsWith(".js"))
if (jsSourceFiles.length) tsGateErrors.push(`source .js files remain: ${jsSourceFiles.slice(0, 5).map((f) => path.relative(SRC, f)).join(", ")}`)
for (const f of walk(SRC).filter((f) => f.endsWith(".vue"))) {
  const text = read(f)
  const rel = path.relative(SRC, f)
  const scriptTags = [...text.matchAll(/<script\b([^>]*)>/g)]
  for (const tag of scriptTags) {
    if (!/\blang=["']tsx?["']/.test(tag[1])) tsGateErrors.push(`SFC script missing lang="ts": ${rel}`)
  }
  if (/@ts-nocheck/.test(text)) tsGateErrors.push(`@ts-nocheck is forbidden: ${rel}`)
}
for (const f of walk(SRC).filter((f) => /\.(ts|vue)$/.test(f))) {
  const rel = path.relative(SRC, f).split(path.sep).join("/")
  if (rel.startsWith("locales/") || rel.startsWith("types/")) continue
  const text = read(f)
  if (/^\/\/ any-boundary:/m.test(text)) continue
  const lines = text.split("\n")
  for (let i = 0; i < lines.length; i++) {
    const line = lines[i]
    if (!/\bany\b/.test(line)) continue
    if (rel === "utils/modules/ComponentNormalizer.ts") continue
    if (line.includes("any-boundary:")) continue
    // ignore string/comment mentions of the word any
    const code = line.replace(/\/\/.*$/, "").replace(/["'`][^"'`]*["'`]/g, "")
    if (/\bany\b/.test(code)) tsGateErrors.push(`unmarked any: ${rel}:${i + 1}`)
  }
}
for (const e of tsGateErrors.slice(0, 20)) fail(e)
stats.tsGate = { ok: tsGateErrors.length === 0, errors: tsGateErrors.length }

if (legacyFilenameHits.length) fail(`legacy filenames remain: ${legacyFilenameHits.slice(0, 10).join(", ")}`)
if (singleLineCssHits.length) fail(`single-line CSS remains: ${singleLineCssHits.slice(0, 10).join(", ")}`)
if (fragmentedCssHits.length) fail(`single-rule CSS fragments must be inlined into SFC: ${fragmentedCssHits.slice(0, 10).join(", ")}`)
const nonCanonicalViewDirs = fs.readdirSync(path.join(SRC, "views"), { withFileTypes: true })
  .filter((entry) => entry.isDirectory() && !/^[a-z][a-zA-Z0-9]*$/.test(entry.name))
  .map((entry) => entry.name)
if (nonCanonicalViewDirs.length) fail(`non-canonical view directories: ${nonCanonicalViewDirs.join(", ")}`)

const babelParser = require("@babel/parser")
const syntheticHits = []
let parsedScripts = 0
function scanIdentifiers(node, visit) {
  if (!node || typeof node !== "object") return
  if (Array.isArray(node)) { for (const item of node) scanIdentifiers(item, visit); return }
  if (node.type === "Identifier" && typeof node.name === "string") visit(node.name)
  for (const key of Object.keys(node)) {
    if (key === "loc" || key === "start" || key === "end" || key === "leadingComments" || key === "trailingComments") continue
    const value = node[key]
    if (value && typeof value === "object") scanIdentifiers(value, visit)
  }
}
function checkIdentifierName(name, rel) {
  if (syntheticRE.test(name) || name.startsWith("__inline_") || name.startsWith("__req_") ||
      name.startsWith("__cjs_export_") || name === "__interopDefault") {
    syntheticHits.push(`${rel}:${name}`)
  }
}
for (const f of codeFiles) {
  const rel = path.relative(SRC, f).split(path.sep).join("/")
  if (rel.startsWith("locales/")) continue
  const text = read(f)
  const scripts = []
  if (f.endsWith(".vue")) {
    const re = /<script[^>]*>([\s\S]*?)<\/script>/g
    let m
    while ((m = re.exec(text))) scripts.push(m[1])
    const template = text.split(/<script/)[0]
    const templateHits = template.match(/\b(?:event\d+|slotProps\d*|slotIndex\d*)\b/g)
    if (templateHits) syntheticHits.push(`${rel}:template:${templateHits[0]}`)
  } else {
    scripts.push(text)
  }
  for (const script of scripts) {
    try {
      const ast = babelParser.parse(script, {
        sourceType: "module",
        allowReturnOutsideFunction: true,
        plugins: ["typescript", "dynamicImport", "optionalChaining", "nullishCoalescingOperator", "classProperties", "objectRestSpread", "jsx"]
      })
      parsedScripts++
      scanIdentifiers(ast, (name) => checkIdentifierName(name, rel))
    } catch (e) {
      fail(`semantic gate parse error ${rel}: ${e.message}`)
    }
  }
}
if (syntheticHits.length) fail(`synthetic identifiers remain: ${syntheticHits.slice(0, 10).join(", ")}`)
stats.semantic = {
  filesScanned: semanticFileCount,
  parsedScripts,
  legacyFilenames: legacyFilenameHits.length,
  cssPages: semanticCssPages,
  cssViews: semanticCssViews,
  singleLineCss: singleLineCssHits.length,
  fragmentedCss: fragmentedCssHits.length,
  nonCanonicalViewDirs: nonCanonicalViewDirs.length,
  syntheticIdentifiers: syntheticHits.length
}
// 9.6 Dist CSS reference integrity: every CSS href in dist/index.html must exist on disk (replaces the flaky "≥152 chunk CSS files" heuristic).
const distIndex = path.resolve(ROOT, "../dist/frontend/index.html")
let cssStats = { referenced: 0, missing: 0, totalBytes: 0 }
if (!fs.existsSync(distIndex)) {
  console.log("note: dist/index.html not found — skipped dist CSS reference integrity check")
} else {
  const html = read(distIndex)
  const hrefs = [...new Set([...html.matchAll(/href="([^"]+\.css)"/g)].map((m) => m[1]))]
  let cssMissing = 0
  let totalBytes = 0
  for (const href of hrefs) {
    const file = path.join(ROOT, "../dist/frontend", href.replace(/^\//, ""))
    if (!fs.existsSync(file)) { cssMissing++; fail(`dist/index.html references missing CSS: ${href}`) }
    else totalBytes += fs.statSync(file).size
  }
  cssStats = { referenced: hrefs.length, missing: cssMissing, totalBytes }
}
stats.deobfResidue = {
  refEntity: refEntityCount,
  slotPropsIf: slotPropsIfCount,
  slotItem: slotItemIdentCount,
  entityQuot: { total: entityTotal, dynamic: entityDynamic, whitelisted: entityWhitelisted, unexpected: entityUnexpected, whitelistEntries: QUOT_ENTITY_WHITELIST.size }
}
stats.shimRegistry = shimStats
stats.distCss = cssStats

console.log(JSON.stringify({ ok: errors.length === 0, errors: errors.slice(0, 30), errorCount: errors.length, stats }, null, 2))
process.exit(errors.length ? 1 : 0)
