#!/usr/bin/env node
/**
 * 从当前 app.*.js 反混淆产物提取壳层路由表（路径/名称/权限/隐藏/目标 chunk），
 * 输出 docs/analysis/current-baseline/app-routes.json。
 * 用法：node tools/reverse/extract_app_routes.js [--check]
 */
'use strict';
const fs = require('fs');
const path = require('path');
const parser = require(path.resolve(__dirname, '../../frontend/node_modules/@babel/parser'));
const ROOT = path.resolve(__dirname, '../..');
const DEOBF = path.join(ROOT, 'docs/analysis/chunks/deobf');
const appFile = fs.readdirSync(DEOBF).find((f) => /^app\.[0-9a-f]+\.js$/.test(f));
if (!appFile) { console.error('[app-routes] app bundle not found in docs/analysis/chunks/deobf'); process.exit(1); }
const code = fs.readFileSync(path.join(DEOBF, appFile), 'utf8');
const ast = parser.parse(code, { sourceType: 'script' });

function walk(node, visit, parent) {
  if (!node || typeof node !== 'object') return;
  if (Array.isArray(node)) { for (const n of node) walk(n, visit, parent); return; }
  if (visit(node, parent) === false) return;
  for (const k of Object.keys(node)) {
    if (k === 'loc' || k === 'start' || k === 'end' || k === 'leadingComments') continue;
    walk(node[k], visit, node);
  }
}
function keyName(prop) {
  if (!prop || prop.type !== 'ObjectProperty' && prop.type !== 'ObjectMethod') return null;
  if (prop.key.type === 'Identifier') return prop.key.name;
  if (prop.key.type === 'StringLiteral') return prop.key.value;
  return null;
}
function prop(obj, name) {
  if (!obj || obj.type !== 'ObjectExpression') return null;
  return obj.properties.find((p) => keyName(p) === name) || null;
}
function lit(node) {
  if (!node) return undefined;
  if (node.type === 'StringLiteral') return node.value;
  if (node.type === 'NumericLiteral') return node.value;
  if (node.type === 'BooleanLiteral') return node.value;
  if (node.type === 'UnaryExpression' && node.operator === '!') return false;
  return undefined;
}
function findRoutesArray() {
  let found = null;
  walk(ast, (n) => {
    if (found) return false;
    if (n.type === 'ObjectProperty' && keyName(n) === 'routes' && n.value.type === 'ArrayExpression') {
      if (n.value.elements.length > 10) { found = n.value; return false; }
    }
  });
  return found;
}
function findKeyedRoutes() {
  const out = [];
  walk(ast, (n, parent) => {
    if (n.type !== 'ObjectExpression' || !parent || parent.type !== 'ObjectProperty') return;
    const pathP = prop(n, 'path');
    if (!pathP || typeof lit(pathP.value) !== 'string') return;
    if (!prop(n, 'component') && !prop(n, 'children') && !prop(n, 'redirect')) return;
    const keyP = parent.key && parent.key.type === 'Identifier' ? parent.key.name : (parent.key && parent.key.value);
    out.push({ key: keyP, obj: n });
  });
  return out;
}
function findChunks(node) {
  const out = [];
  walk(node, (n) => {
    if (n.type === 'StringLiteral' && /^chunk-[0-9a-f]{8}$/.test(n.value)) out.push(n.value);
  });
  return [...new Set(out)];
}
function parseRoute(obj, parentPath, parentNames) {
  const p = prop(obj, 'path');
  const routePath = lit(p && p.value);
  if (typeof routePath !== 'string') return null;
  const name = lit((prop(obj, 'name') || {}).value);
  let fullPath = routePath;
  if (!fullPath.startsWith('/')) {
    const base = parentPath ? parentPath.replace(/\/$/, '') : '';
    fullPath = base + '/' + fullPath;
  }
  const metaProp = prop(obj, 'meta');
  let meta = {};
  let permissions = [];
  if (metaProp && metaProp.value.type === 'ObjectExpression') {
    for (const mp of metaProp.value.properties) {
      const k = keyName(mp);
      const v = lit(mp.value);
      if (k === 'invisible') meta.hidden = v === undefined ? true : Boolean(v);
      else if (k === 'hidden') meta.hidden = Boolean(v);
      else if (k === 'permission') permissions.push(String(v));
      else if (k === 'authority' && mp.value.type === 'ObjectExpression') {
        const permP = prop(mp.value, 'permission');
        if (permP) permissions.push(String(lit(permP.value)));
        const hiddenP = prop(mp.value, 'invisible');
        if (hiddenP) meta.hidden = lit(hiddenP.value) !== false;
      } else if (k && v !== undefined) meta[k] = v;
    }
  }
  const componentProp = prop(obj, 'component');
  const chunks = componentProp ? findChunks(componentProp.value) : [];
  const childrenProp = prop(obj, 'children');
  const children = [];
  if (childrenProp && childrenProp.value.type === 'ArrayExpression') {
    for (const el of childrenProp.value.elements) {
      if (el && el.type === 'ObjectExpression') {
        const c = parseRoute(el, fullPath, parentNames.concat(name || []));
        if (c) children.push(c);
      }
    }
  }
  const redirect = lit((prop(obj, 'redirect') || {}).value);
  return { path: fullPath, name: name || null, parent: parentNames.length ? parentNames[parentNames.length - 1] : null,
    meta, permissions, chunks, chunk: chunks[0] || null, redirect: redirect || null, children };
}
function flatten(routes, out = []) {
  for (const r of routes) { out.push(r); flatten(r.children, out); }
  return out;
}
const arr = findRoutesArray();
if (!arr) { console.error('[app-routes] routes array not found'); process.exit(1); }
const routes = arr.elements.filter((e) => e && e.type === 'ObjectExpression').map((e) => parseRoute(e, '', [])).filter(Boolean);
const flat = flatten(routes);
const named = new Set(flat.map((r) => r.name).filter(Boolean));
// 补充仅在路由键值映射中出现的新增路由（如 /Setting/AIConfig、/Setting/PluginManager、/DisPlay3DRunApp/:uid）
for (const entry of findKeyedRoutes()) {
  const parsed = parseRoute(entry.obj, '', []);
  if (!parsed) continue;
  if (flat.some((r) => r.path === parsed.path && r.name === parsed.name)) continue;
  if (flat.some((r) => entry.key && r.path.includes('/' + entry.key))) continue;
  if (flat.some((r) => r.name === parsed.name && r.path.replace(/:\w+\??/g, '') === parsed.path.replace(/:\w+\??/g, ''))) continue;
  parsed.key = entry.key;
  const rawPath = lit(prop(entry.obj, 'path').value);
  if (rawPath && !rawPath.startsWith('/')) parsed.relativePath = rawPath;
  flat.push(parsed);
}
const menuPath = path.join(ROOT, '原项目/conf/MenuConfig.json');
const menu = JSON.parse(fs.readFileSync(menuPath, 'utf8'));
const menuNames = [];
const menuPaths = [];
(function walkMenu(nodes, parent) { for (const n of nodes || []) {
  if (n.router) { menuNames.push(n.router); menuPaths.push((parent ? parent + '/' : '/') + n.router); }
  walkMenu(n.children, n.router ? (parent ? parent + '/' + n.router : '/' + n.router) : parent);
} })(menu, '');
// 为键值映射补充的路由解析完整路径：优先按 MenuConfig 层级，其次按权限前缀，最后按路由键。
for (const r of flat) {
  if (r.relativePath) {
    const key = r.key || r.relativePath.split('/')[0];
    const mi = menuNames.indexOf(key);
    const params = (r.relativePath.match(/\/:[\w?]+/g) || []).join('');
    if (mi >= 0) r.path = menuPaths[mi].replace(/^\/root(?=\/)/, '') + params;
    else r.path = (r.permissions[0] || '/' + key) + params;
  }
}
const appBase = new Set(flat.map((r) => r.path.replace(/\/:\w+\??/g, '').split('/').pop()));
const outPath = path.join(ROOT, 'docs/analysis/current-baseline/app-routes.json');
const report = {
  source: 'docs/analysis/chunks/deobf/' + appFile,
  routeCount: flat.length,
  topRoutes: routes.length,
  keyedRoutes: findKeyedRoutes().length,
  withChunk: flat.filter((r) => r.chunk).length,
  chunksReferenced: [...new Set(flat.flatMap((r) => r.chunks))].sort(),
  menuCount: menuNames.length,
  menuMissingInApp: menuNames.filter((n) => !appBase.has(n)),
  appNotInMenu: flat.filter((r) => { const leaf = r.path.replace(/\/:\w+\??/g, '').split('/').pop(); return leaf && !menuNames.includes(leaf); }).map((r) => ({ path: r.path, name: r.name, hidden: !!r.meta.hidden })),
  routes: flat,
};
fs.mkdirSync(path.dirname(outPath), { recursive: true });
fs.writeFileSync(outPath, JSON.stringify(report, null, 1) + '\n');
console.log(JSON.stringify({ routeCount: report.routeCount, withChunk: report.withChunk, chunksReferenced: report.chunksReferenced.length, menuCount: report.menuCount, menuMissingInApp: report.menuMissingInApp, appNotInMenu: report.appNotInMenu.length }, null, 1));
