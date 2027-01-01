#!/usr/bin/env node
/**
 * Extract demo frontend baseline metadata from deobfuscated app + 149 chunks:
 * routes, menu tree, CN/US/EN labels, chunk map, page/chunk mapping, APIs, i18n keys.
 */
const fs = require("fs");
const path = require("path");
const vm = require("vm");
const crypto = require("crypto");

const ROOT = path.resolve(__dirname, "../..");
const DEMO = path.join(ROOT, "docs/alignment/baseline/demo");
const DEOBF = path.join(DEMO, "deobf");
const OUT = path.join(DEMO, "extracted");
fs.mkdirSync(OUT, { recursive: true });

const appPath = path.join(DEOBF, "app.0f330524.js");
const app = fs.readFileSync(appPath, "utf8");
const parser = require(path.join(ROOT, "frontend/node_modules/@babel/parser"));
const traverse = require(path.join(ROOT, "frontend/node_modules/@babel/traverse")).default;

const ast = parser.parse(app, { sourceType: "script", errorRecovery: true, allowReturnOutsideFunction: true });

function str(node) {
  if (!node) return undefined;
  if (node.type === "StringLiteral") return node.value;
  if (node.type === "NumericLiteral") return node.value;
  if (node.type === "BooleanLiteral") return node.value;
  return undefined;
}

function prop(obj, name) {
  return (obj.properties || []).find((p) => p.type === "ObjectProperty" && (str(p.key) === name || p.key.name === name));
}

function valueOf(node) {
  if (!node) return undefined;
  if (node.type === "StringLiteral" || node.type === "NumericLiteral" || node.type === "BooleanLiteral") return node.value;
  if (node.type === "NullLiteral") return null;
  if (node.type === "ArrayExpression") return node.elements.map(valueOf);
  if (node.type === "ObjectExpression") {
    const out = {};
    for (const p of node.properties || []) {
      const k = p.key && (p.key.name || p.key.value);
      if (k) out[k] = valueOf(p.value);
    }
    return out;
  }
  if (node.type === "UnaryExpression" && node.operator === "!") return !valueOf(node.argument);
  return undefined;
}

function unescapeStr(v) {
  if (typeof v !== "string") return v;
  return v.replace(/\\x([0-9a-fA-F]{2})/g, (_, h) => String.fromCharCode(parseInt(h, 16)))
    .replace(/\\u([0-9a-fA-F]{4})/g, (_, h) => String.fromCharCode(parseInt(h, 16)));
}

// 1. Find routes array (object with routes: [ ... ])
let routesArrayNode = null;
traverse(ast, {
  ObjectExpression(p) {
    if (!routesArrayNode) {
      const r = prop(p.node, "routes");
      if (r && r.value && r.value.type === "ArrayExpression") routesArrayNode = r.value;
    }
  }
});
if (!routesArrayNode) throw new Error("routes array not found");

const routeEntries = [];
function walkRouteNode(node, parentPath) {
  if (!node || node.type !== "ObjectExpression") return;
  const p = (name) => prop(node, name);
  const pathProp = p("path");
  const nameProp = p("name");
  const metaProp = p("meta");
  const redirectProp = p("redirect");
  const compProp = p("component");
  const pathValue = pathProp ? unescapeStr(valueOf(pathProp.value)) : undefined;
  if (pathValue === undefined) return;
  const fullPath = pathValue.startsWith("/")
    ? pathValue
    : (parentPath.replace(/\/$/, "") + "/" + pathValue).replace(/\/+/g, "/");
  const nameValue = nameProp ? unescapeStr(valueOf(nameProp.value)) : undefined;
  const meta = metaProp ? valueOf(metaProp.value) || {} : {};
  const chunks = [];
  if (compProp) {
    const src = app.slice(compProp.value.start, compProp.value.end);
    for (const m of src.matchAll(/\.e\("(chunk-[0-9a-f]{8})"\)/g)) if (!chunks.includes(m[1])) chunks.push(m[1]);
    for (const m of src.matchAll(/\.e\("vendor"\)/g)) if (!chunks.includes("vendor")) chunks.push("vendor");
  }
  routeEntries.push({
    path: pathValue.startsWith("/") ? pathValue : undefined,
    fullPath,
    name: nameValue,
    parentPath: parentPath || null,
    meta,
    icon: meta.icon || undefined,
    invisible: meta.invisible === true,
    authority: meta.authority || undefined,
    redirect: redirectProp ? unescapeStr(valueOf(redirectProp.value)) || (redirectProp.value && app.slice(redirectProp.value.start, redirectProp.value.end)) : undefined,
    chunks
  });
  const children = p("children");
  if (children && children.value && children.value.type === "ArrayExpression") {
    for (const child of children.value.elements) walkRouteNode(child, fullPath);
  }
}
for (const el of routesArrayNode.elements) walkRouteNode(el, "");

// Augment with module route map entries absent from the explicit route array
// (v3616 map: DisPlay3DRunApp and Setting/AIConfig are referenced by runtime module config).
const moduleMapStart = app.indexOf("v_3616 = {");
if (moduleMapStart >= 0) {
  const moduleMapRegion = app.slice(moduleMapStart, moduleMapStart + 52000);
  const existingKeys = new Set(routeEntries.map((r) => (r.fullPath.split("/").filter((s) => s && !s.startsWith(":") && s !== "*").pop() || "")));
  const keyRe = /(?:^|\n)\s*(\w+): \{\s*\n\s*path: "([^"]+)",\s*\n\s*name: "([^"]+)"/g;
  for (const km of moduleMapRegion.matchAll(keyRe)) {
    const key = km[1], relPath = km[2], title = unescapeStr(km[3]);
    if (existingKeys.has(key)) continue;
    if (!["AIConfig", "DisPlay3DRunApp"].includes(key)) continue;
    const blockStart = km.index + km[0].indexOf(key);
    const blockChunkMatch = moduleMapRegion.slice(km.index, km.index + 900).match(/\.e\("(chunk-[0-9a-f]{8})"\)/);
    const chunks2 = blockChunkMatch ? [blockChunkMatch[1]] : [];
    const metaMatch = moduleMapRegion.slice(km.index, km.index + 600).match(/meta: (\{[\s\S]*?\n\s*\})/);
    let meta2 = {};
    try { meta2 = metaMatch ? vm.runInNewContext("(" + metaMatch[1].replace(/([,{]\s*)([A-Za-z_$][A-Za-z0-9_$-]*)\s*:/g, '$1"$2":')) : {}; } catch {}
    const fullPath = key === "AIConfig" ? "/Setting/AIConfig" : "/DisPlay3DRunApp/:uid";
    routeEntries.push({
      path: undefined,
      fullPath,
      name: title,
      parentPath: key === "AIConfig" ? "/Setting" : null,
      meta: meta2,
      icon: meta2.icon || undefined,
      invisible: meta2.invisible === true,
      authority: meta2.authority || undefined,
      redirect: undefined,
      chunks: chunks2
    });
  }
}
const rawPathLiteralCount = [...app.matchAll(/path:\s*["']([^"']+)["']/g)].length;
const uniquePaths = [...new Set(routeEntries.map((r) => r.path || r.fullPath))].sort();
const routesOut = { entries: routeEntries, uniquePaths, count: routeEntries.length, uniquePathCount: uniquePaths.length, rawPathLiteralCount };
fs.writeFileSync(path.join(OUT, "routes.json"), JSON.stringify(routesOut, null, 2));

// 2. Labels messages CN/US/HK (balanced-brace literal extraction)
function balancedObject(text, openIndex) {
  let depth = 0, quote = null;
  for (let i = openIndex; i < text.length; i++) {
    const ch = text[i];
    if (quote) {
      if (ch === "\\") { i++; continue; }
      if (ch === quote) quote = null;
      continue;
    }
    if (ch === '"' || ch === "'" || ch === "`") { quote = ch; continue; }
    if (ch === "{") depth++;
    else if (ch === "}") { depth--; if (depth === 0) return text.slice(openIndex, i + 1); }
  }
  return "";
}
const labels = {};
const messagesIndex = app.indexOf("messages: {");
if (messagesIndex >= 0) {
  const messagesStart = app.indexOf("{", messagesIndex);
  const raw = balancedObject(app, messagesStart);
  const quoted = raw.replace(/([,{]\s*)([A-Za-z_$][A-Za-z0-9_$-]*)\s*:/g, '$1"$2":');
  let messagesTree = null;
  try { messagesTree = vm.runInNewContext("(" + quoted + ")"); } catch (err) { messagesTree = null; }
  for (const [locale, tree] of Object.entries(messagesTree || {})) {
    const flat = {};
    const walk = (node, prefix) => {
      for (const [k, v] of Object.entries(node || {})) {
        if (v && typeof v === "object") {
          const key = prefix ? prefix + "/" + k : k;
          if (typeof v.name === "string") flat[key] = unescapeStr(v.name);
          walk(v, key);
        }
      }
    };
    walk(tree, "");
    labels[locale] = flat;
  }
}
fs.writeFileSync(path.join(OUT, "labels.json"), JSON.stringify(labels, null, 2));

// 3. chunk map (js map + css map)
const maps = [...app.matchAll(/\{\s*(?:"chunk-[0-9a-f]{8}"\s*:\s*"[0-9a-f]{8}"\s*,?\s*)+\}/g)]
  .map((m) => Object.fromEntries([...m[0].matchAll(/"(chunk-[0-9a-f]{8})"\s*:\s*"([0-9a-f]{8})"/g)].map((x) => [x[1], x[2]])))
  .filter((o) => Object.keys(o).length > 100);
fs.writeFileSync(path.join(OUT, "chunk-map.json"), JSON.stringify({ css: maps[0] || {}, js: maps[1] || maps[0] || {} }, null, 2));

// 4. chunk feature extraction (plain chunks, app chunks)
const JS_DIR = path.join(DEMO, "assets/static/js");
const CSS_DIR = path.join(DEMO, "assets/static/css");
const chunkIds = Object.keys(maps[1] || maps[0] || {});
const chunkReports = [];
for (const id of chunkIds) {
  const jsHash = (maps[1] || maps[0] || {})[id];
  const cssHash = (maps[0] || {})[id];
  const jsRel = `static/js/${id}.${jsHash}.js`;
  const cssRel = `static/css/${id}.${cssHash}.css`;
  const jsAbs = path.join(DEMO, "assets", jsRel);
  const cssAbs = path.join(DEMO, "assets", cssRel);
  const text = fs.existsSync(jsAbs) ? fs.readFileSync(jsAbs, "utf8") : "";
  const modules = new Set();
  for (const m of text.matchAll(/\/\*\*\*\/\s*"?([0-9a-zA-Z_$-]+)"?\s*:/g)) modules.add(m[1]);
  for (const m of text.matchAll(/^([0-9a-zA-Z_$-]+):\s*function/gm)) modules.add(m[1]);
  const apis = [...new Set([...text.matchAll(/["'`](\/[A-Z][A-Za-z0-9_/{}:-]*)["'`]/g)].map((m) => m[1]))].sort();
  const routeRefs = [...new Set([...text.matchAll(/["'`](\/[A-Za-z][A-Za-z0-9_/{}:-]*)["'`]/g)].map((m) => m[1]))].sort();
  const cjk = [...new Set([...text.matchAll(/[\u4e00-\u9fff][\u4e00-\u9fff0-9A-Za-z\s、，。：/（）()\-—+%.]{1,60}/g)].map((m) => m[0].trim()))];
  const i18nKeys = [...new Set([...text.matchAll(/\$?t\(\s*["']([A-Za-z][A-Za-z0-9_]*(?:\.[A-Za-z0-9_]+)+)["']/g)].map((m) => m[1]))].sort();
  const buttons = [...new Set([...text.matchAll(/(?:title|label|placeholder|content):\s*["']([^"'\n]{1,60})["']/g)].map((m) => unescapeStr(m[1])))];
  chunkReports.push({
    id,
    js: jsRel,
    jsExists: fs.existsSync(jsAbs),
    jsSha256: fs.existsSync(jsAbs) ? crypto.createHash("sha256").update(fs.readFileSync(jsAbs)).digest("hex") : null,
    css: cssRel,
    cssExists: fs.existsSync(cssAbs),
    cssSha256: fs.existsSync(cssAbs) ? crypto.createHash("sha256").update(fs.readFileSync(cssAbs)).digest("hex") : null,
    modules: [...modules].sort(),
    apis,
    routeRefs,
    cjkCount: cjk.length,
    i18nKeys,
    strings: buttons,
    size: text.length
  });
}
fs.writeFileSync(path.join(OUT, "chunks.json"), JSON.stringify({ count: chunkReports.length, chunks: chunkReports }, null, 2));

// 5. index summary
const menu = JSON.parse(fs.readFileSync(path.join(DEMO, "login-menu.json"), "utf8"));
const menuNodes = [];
const walkMenu = (nodes, parent, depth) => {
  for (const n of nodes || []) {
    const hasChildren = Array.isArray(n.children) && n.children.length > 0;
    menuNodes.push({ router: n.router, parent, depth, hasChildren });
    walkMenu(n.children, n.router, depth + 1);
  }
};
walkMenu(menu, null, 0);
fs.writeFileSync(path.join(OUT, "index.json"), JSON.stringify({
  routeEntries: routeEntries.length,
  uniquePaths: uniquePaths.length,
  menuNodes: menuNodes.length,
  menuLeaves: menuNodes.filter((n) => !n.hasChildren).length,
  labelsLocales: Object.keys(labels),
  labelCountCN: Object.keys(labels.CN || {}).length,
  chunks: chunkReports.length,
  jsChunksPresent: chunkReports.filter((c) => c.jsExists).length,
  cssChunksPresent: chunkReports.filter((c) => c.cssExists).length
}, null, 2));
console.log(fs.readFileSync(path.join(OUT, "index.json"), "utf8"));
