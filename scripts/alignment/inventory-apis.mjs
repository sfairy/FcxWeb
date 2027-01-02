#!/usr/bin/env node
/** API contract inventory: frontend route constants/services vs backend routes_table.go. */
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "../..");
const FRONTEND = path.join(ROOT, "FcxWeb/frontend");
const BACKEND = path.join(ROOT, "FcxWeb/backend");
const OUT_DIR = path.join(ROOT, "docs/alignment");
fs.mkdirSync(OUT_DIR, { recursive: true });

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
function rel(f) {
  return path.relative(ROOT, f).split(path.sep).join("/");
}
function normalizePath(p) {
  let out = p.replace(/\/{2,}/g, "/");
  if (!out.startsWith("/")) out = "/" + out;
  if (out.length > 1) out = out.replace(/\/+$/, "");
  return out;
}

// 1. Frontend constants
const constants = [];
for (const file of walk(path.join(FRONTEND, "src/constants/routes"), ".ts")) {
  const text = fs.readFileSync(file, "utf8");
  const re = /export\s+const\s+([A-Za-z0-9_]+)[^=]*=\s*["'`]([^"'`]+)["'`]/g;
  let m;
  while ((m = re.exec(text))) {
    constants.push({ constant: m[1], path: m[2], file: rel(file) });
  }
}
const constMap = new Map(constants.map((c) => [c.constant, c.path]));

// 2. Extract request.request(...) path expressions from service functions
function extractCallArgs(text, openParenIndex) {
  // openParenIndex points at '('
  let depth = 0;
  let quote = null;
  let escaped = false;
  const start = openParenIndex + 1;
  for (let i = openParenIndex; i < text.length; i++) {
    const ch = text[i];
    if (quote) {
      if (escaped) escaped = false;
      else if (ch === "\\") escaped = true;
      else if (ch === quote) quote = null;
      continue;
    }
    if (ch === '"' || ch === "'" || ch === "`") {
      quote = ch;
      continue;
    }
    if (ch === "(") depth++;
    else if (ch === ")") {
      depth--;
      if (depth === 0) return text.slice(start, i);
    }
  }
  return null;
}
function splitTopLevel(expr, sep) {
  const parts = [];
  let depth = 0;
  let quote = null;
  let escaped = false;
  let current = "";
  for (let i = 0; i < expr.length; i++) {
    const ch = expr[i];
    if (quote) {
      current += ch;
      if (escaped) escaped = false;
      else if (ch === "\\") escaped = true;
      else if (ch === quote) quote = null;
      continue;
    }
    if (ch === '"' || ch === "'" || ch === "`") {
      quote = ch;
      current += ch;
      continue;
    }
    if (ch === "(" || ch === "{" || ch === "[") depth++;
    else if (ch === ")" || ch === "}" || ch === "]") depth--;
    if (depth === 0 && ch === sep) {
      parts.push(current);
      current = "";
      continue;
    }
    current += ch;
  }
  parts.push(current);
  return parts.map((p) => p.trim()).filter(Boolean);
}
function findTopLevelCall(expr, needle) {
  // returns index of needle occurrence where parens depth is 0 relative to expr
  let depth = 0;
  let quote = null;
  let escaped = false;
  for (let i = 0; i < expr.length; i++) {
    const ch = expr[i];
    if (quote) {
      if (escaped) escaped = false;
      else if (ch === "\\") escaped = true;
      else if (ch === quote) quote = null;
      continue;
    }
    if (ch === '"' || ch === "'" || ch === "`") {
      quote = ch;
      continue;
    }
    if (ch === "(") depth++;
    else if (ch === ")") depth--;
    if (depth === 0 && expr.startsWith(needle, i)) return i;
  }
  return -1;
}
function resolveExpr(raw) {
  const expr = (raw || "").trim();
  if (!expr) return null;
  // Template literal
  if (/^`[\s\S]*`$/.test(expr)) {
    const inner = expr.slice(1, -1).replace(/\$\{[\s\S]*?\}/g, ":param");
    return inner;
  }
  // Quoted string literal (simple)
  if (/^"(?:[^"\\]|\\.)*"$/.test(expr) || /^'(?:[^'\\]|\\.)*'$/.test(expr)) {
    return expr.slice(1, -1);
  }
  // Route constants
  const constHit = expr.match(/^(?:routes|ROUTES)\.([A-Za-z0-9_]+)$/);
  if (constHit) {
    return constMap.has(constHit[1]) ? constMap.get(constHit[1]) : null;
  }
  // encodeURIComponent(arg) -> dynamic segment
  if (/^encodeURIComponent\s*\(/.test(expr)) return ":param";
  // query string builders
  if (/\.toString\s*\(\s*\)$/i.test(expr) && !expr.includes("/")) return "?";
  // routes.X.replace(/a$/, "b")
  const replaceHit = expr.match(/^(?:routes|ROUTES)\.([A-Za-z0-9_]+)\.replace\(\s*\/([^/]+)\/([a-z]*)\s*,\s*["']([^"']*)["']\s*\)$/);
  if (replaceHit) {
    const base = constMap.get(replaceHit[1]);
    if (base == null) return null;
    try {
      return base.replace(new RegExp(replaceHit[2], replaceHit[3]), replaceHit[4]);
    } catch {
      return null;
    }
  }
  // Top-level binary '+' concatenation
  const plusParts = splitTopLevel(expr, "+");
  if (plusParts.length > 1) {
    let out = "";
    for (const p of plusParts) {
      const r = resolveExpr(p);
      if (r == null) return null;
      out += r;
    }
    return out;
  }
  // .concat(...) chain: resolve prefix + each arg
  const concatIdx = findTopLevelCall(expr, ".concat(");
  if (concatIdx !== -1) {
    const prefixExpr = expr.slice(0, concatIdx).trim();
    const argsRaw = extractCallArgs(expr, concatIdx + ".concat".length);
    if (argsRaw == null) return null;
    const prefix = resolveExpr(prefixExpr);
    if (prefix == null) return null;
    let out = prefix;
    for (const arg of splitTopLevel(argsRaw, ",")) {
      const r = resolveExpr(arg);
      if (r == null) return null;
      out += r;
    }
    const rest = expr.slice(concatIdx + ".concat".length + (argsRaw.length + 2)).trim();
    if (rest.startsWith(".concat(")) {
      const tail = resolveExpr("''" + rest);
      if (tail == null) return null;
      out += tail;
    } else if (rest.length > 0) {
      return null;
    }
    return out;
  }
  // Bare variable / member expression used as a path segment or whole path
  if (/^[A-Za-z_$][\w$]*(?:\.[A-Za-z_$][\w$]*)*$/.test(expr)) {
    return ":param";
  }
  return null;
}

const endpoints = [];
const unresolvedCalls = [];
const serviceFiles = walk(path.join(FRONTEND, "src/api/services"), ".ts");
for (const file of serviceFiles) {
  const text = fs.readFileSync(file, "utf8");
  const fnStarts = [];
  for (const m of text.matchAll(/function\s+(\w+)\s*\(/g)) {
    fnStarts.push({ name: m[1], index: m.index ?? 0 });
  }
  for (let i = 0; i < fnStarts.length; i++) {
    const start = fnStarts[i].index;
    const end = i + 1 < fnStarts.length ? fnStarts[i + 1].index : text.length;
    const body = text.slice(start, end);
    const callRe = /request\.request\s*\(/g;
    let cm;
    while ((cm = callRe.exec(body))) {
      const openParen = cm.index + body.slice(cm.index).indexOf("(");
      const argsRaw = extractCallArgs(body, openParen);
      if (!argsRaw) continue;
      const args = splitTopLevel(argsRaw, ",");
      if (!args.length) continue;
      let pathExpr = args[0];
      let methodHint = args.slice(1).join(",");
      if (/^\s*\{/.test(pathExpr)) {
        const urlHit = pathExpr.match(/url\s*:\s*([^,}]+)/);
        const methodHit = pathExpr.match(/method\s*:\s*["'](\w+)["']/i);
        if (!urlHit) continue;
        pathExpr = urlHit[1].trim();
        methodHint = methodHit ? `httpMethods.${methodHit[1].toUpperCase()}` : methodHint;
      }
      const resolved = resolveExpr(pathExpr);
      if (resolved == null || !resolved.startsWith("/")) {
        unresolvedCalls.push({ service: fnStarts[i].name, serviceFile: rel(file), rawExpr: pathExpr });
        continue;
      }
      const pathPattern = normalizePath(resolved.split("?")[0]);
      const restArgs = methodHint;
      const methods = new Set();
      if (/httpMethods\.GET/.test(restArgs)) methods.add("GET");
      if (/httpMethods\.POST|httpMethods\.PUT|httpMethods\.DELETE|httpMethods\.PATCH/.test(restArgs)) methods.add("POST");
      if (!methods.size) methods.add("POST");
      const constName = pathExpr.match(/(?:routes|ROUTES)\.([A-Z0-9_]+)/)?.[1] || null;
      endpoints.push({
        constant: constName,
        path: pathPattern,
        rawExpr: pathExpr,
        methods,
        service: fnStarts[i].name,
        serviceFile: rel(file),
        usedIn: new Set(),
      });
    }
  }
}

// 2b. Direct request.request(...) calls from views/features/composables
const directFiles = [
  ...walk(path.join(FRONTEND, "src/views"), ".vue"),
  ...walk(path.join(FRONTEND, "src/features"), ".ts"),
  ...walk(path.join(FRONTEND, "src/composables"), ".ts"),
  ...walk(path.join(FRONTEND, "src/components"), ".vue"),
].filter((f) => f.endsWith(".vue") || f.endsWith(".ts"));
for (const file of directFiles) {
  if (file.startsWith(path.join(FRONTEND, "src/api/services"))) continue;
  const text = fs.readFileSync(file, "utf8");
  if (!text.includes("request.request(")) continue;
  const callRe = /request\.request\s*\(/g;
  let cm;
  while ((cm = callRe.exec(text))) {
    const openParen = cm.index + text.slice(cm.index).indexOf("(");
    const argsRaw = extractCallArgs(text, openParen);
    if (!argsRaw) continue;
    const args = splitTopLevel(argsRaw, ",");
    if (!args.length) continue;
    let pathExpr = args[0];
    let methodHint = args.slice(1).join(",");
    if (/^\s*\{/.test(pathExpr)) {
      const urlHit = pathExpr.match(/url\s*:\s*([^,}]+)/);
      const methodHit = pathExpr.match(/method\s*:\s*["'](\w+)["']/i);
      if (!urlHit) continue;
      pathExpr = urlHit[1].trim();
      methodHint = methodHit ? `httpMethods.${methodHit[1].toUpperCase()}` : methodHint;
    }
    const resolved = resolveExpr(pathExpr);
    if (resolved == null || !resolved.startsWith("/")) {
      unresolvedCalls.push({ service: "<direct>", serviceFile: rel(file), rawExpr: pathExpr });
      continue;
    }
    const pathPattern = normalizePath(resolved.split("?")[0]);
    const methods = new Set();
    if (/httpMethods\.GET|method\s*:\s*["']get["']/i.test(methodHint)) methods.add("GET");
    if (/httpMethods\.POST|httpMethods\.PUT|httpMethods\.DELETE|httpMethods\.PATCH|method\s*:\s*["'](post|put|delete|patch)["']/i.test(methodHint)) methods.add("POST");
    if (!methods.size) methods.add("POST");
    const constName = pathExpr.match(/(?:routes|ROUTES)\.([A-Za-z0-9_]+)/)?.[1] || null;
    endpoints.push({
      constant: constName,
      path: pathPattern,
      rawExpr: pathExpr,
      methods,
      service: "<direct>",
      serviceFile: rel(file),
      usedIn: new Set([rel(file)]),
    });
  }
}

// 3. Usage of service functions in views/features
const sourceFiles = [...walk(path.join(FRONTEND, "src/views"), ".vue"), ...walk(path.join(FRONTEND, "src/features"), ".ts")];
for (const file of sourceFiles) {
  const text = fs.readFileSync(file, "utf8");
  for (const ep of endpoints) {
    if (ep.service !== "<direct>" && new RegExp(`\\b${ep.service}\\s*\\(`).test(text)) ep.usedIn.add(rel(file));
  }
}

// 4. Backend route patterns
const backendRoutes = [];
const routesTable = fs.readFileSync(path.join(BACKEND, "internal/routers/routes_table.go"), "utf8");
for (const m of routesTable.matchAll(/\{\s*Path:\s*"([^"]+)",\s*Controller:\s*"([^"]+)",\s*Mapping:\s*"([^"]+)"\s*\}/g)) {
  const methods = new Set();
  const mapping = m[3];
  if (mapping.startsWith("get:") || mapping.startsWith("*:")) methods.add("GET");
  if (mapping.startsWith("post:") || mapping.startsWith("*:")) methods.add("POST");
  if (!methods.size) methods.add("POST");
  backendRoutes.push({ path: normalizePath(m[1]), controller: m[2], mapping, methods, source: "routes_table.go" });
}
const routerGo = fs.readFileSync(path.join(BACKEND, "internal/routers/router.go"), "utf8");
for (const m of routerGo.matchAll(/web\.Router\(\s*"([^"]+)"/g)) {
  backendRoutes.push({ path: normalizePath(m[1]), controller: "router.go", mapping: "*", methods: new Set(["GET", "POST"]), source: "router.go" });
}
const routeMatchGo = fs.readFileSync(path.join(BACKEND, "internal/routers/route_match.go"), "utf8");
for (const m of routeMatchGo.matchAll(/path\s*==\s*"([^"]+)"/g)) {
  if (!backendRoutes.some((r) => r.path === normalizePath(m[1]))) {
    backendRoutes.push({ path: normalizePath(m[1]), controller: "route_match.go", mapping: "*", methods: new Set(["GET", "POST"]), source: "route_match.go" });
  }
}

function patternMatches(frontPattern, backendPattern) {
  const fp = frontPattern.split("/").filter(Boolean);
  const bp = backendPattern.split("/").filter(Boolean);
  if (fp.length !== bp.length) return false;
  for (let i = 0; i < fp.length; i++) {
    const f = fp[i];
    const b = bp[i];
    const fDyn = f.startsWith(":") || f.includes(":param");
    if (b.startsWith("*")) return true;
    if (b.startsWith(":")) continue;
    if (fDyn) continue;
    if (f !== b) return false;
  }
  return true;
}

function findBackend(ep) {
  return backendRoutes.find((r) => patternMatches(ep.path, r.path) && [...ep.methods].some((m) => r.methods.has(m)))
    || backendRoutes.find((r) => patternMatches(ep.path, r.path));
}

const apiRows = endpoints.map((ep) => {
  const be = findBackend(ep);
  return {
    constant: ep.constant,
    path: ep.path,
    rawExpr: ep.rawExpr,
    methods: [...ep.methods],
    service: ep.service,
    serviceFile: ep.serviceFile,
    usedIn: [...ep.usedIn],
    backendRegistered: Boolean(be),
    backendPath: be?.path || null,
    backendController: be?.controller || null,
    backendMapping: be?.mapping || null,
  };
});

const missing = apiRows.filter((r) => !r.backendRegistered);
const missingUsed = missing.filter((r) => r.usedIn.length > 0);

const output = {
  generatedAt: new Date().toISOString(),
  summary: {
    frontendConstants: constants.length,
    frontendServiceFiles: serviceFiles.length,
    resolvedEndpoints: apiRows.length,
    endpointCallsUsedByViews: apiRows.filter((r) => r.usedIn.length > 0).length,
    backendRouteEntries: backendRoutes.length,
    missingInBackend: missing.length,
    missingInBackendUsed: missingUsed.length,
    unresolvedRequestCalls: unresolvedCalls.length,
  },
  missingInBackend: missing,
  unresolvedRequestCalls: unresolvedCalls,
  routes: apiRows,
};
fs.writeFileSync(path.join(OUT_DIR, "api-matrix.json"), JSON.stringify(output, null, 2));
console.log(JSON.stringify(output.summary, null, 2));
if (missingUsed.length) {
  console.log("--- missing endpoints used by views ---");
  for (const r of missingUsed) console.log(`${[...r.methods].join("/")} ${r.path} <- ${r.service} (${r.serviceFile}) used: ${r.usedIn.join(", ")}`);
}
if (missing.length) {
  console.log("--- all missing endpoints ---");
  for (const r of missing) console.log(`${[...r.methods].join("/")} ${r.path} <- ${r.service}`);
}
if (unresolvedCalls.length) {
  console.log("--- unresolved request path expressions ---");
  for (const r of unresolvedCalls) console.log(`${r.serviceFile}::${r.service} -> ${r.rawExpr}`);
}
console.log("wrote docs/alignment/api-matrix.json");
