#!/usr/bin/env node
/**
 * Route -> component -> chunk -> moduleId mapping builder.
 *
 * Baselines:
 *   - docs/analysis/recovered-components.json (canonical component -> chunk/moduleId/output)
 *   - docs/analysis/parity/route-view-aliases.json (path-named route view -> canonical view)
 *   - frontend/src/views/*.vue (component name + inline CSS chunk evidence)
 *
 * Every route entry resolves to the exact recovered component that owns its
 * route view (directly or through a declared alias wrapper). meta.chunk in
 * frontend/src/router/Index.js, contracts/ui_routes.json and
 * frontend/src/config/UiRoutes.json are rewritten from that component's
 * canonical chunk file so mismatched contract inferences cannot linger.
 *
 * Usage: node tools/reverse/build_route_map.js [--check]
 */
'use strict';
const fs = require('fs');
const path = require('path');

const ROOT = path.resolve(__dirname, '../..');
const ROUTER = path.join(ROOT, 'frontend/src/router/Index.js');
const RECOVERED = path.join(ROOT, 'docs/analysis/recovered-components.json');
const ALIASES = path.join(ROOT, 'docs/analysis/parity/route-view-aliases.json');
const UI_ROUTES = path.join(ROOT, 'contracts/ui_routes.json');
const CONFIG_ROUTES = path.join(ROOT, 'frontend/src/config/UiRoutes.json');
const LEDGER = path.join(ROOT, 'docs/analysis/parity/route-component-map.json');
const CHECK = process.argv.includes('--check');

const read = (p) => fs.readFileSync(p, 'utf8');
const readJson = (p) => JSON.parse(read(p));

function canonicalViewOf(out) {
  const text = String(out || '');
  let match = text.match(/[/\\]views[/\\](?:.+[/\\])?([^/\\]+)[/\\]index\.vue$/);
  if (!match) match = text.match(/[/\\]views[/\\](?:.+[/\\])?([^/\\]+)\.vue$/);
  return match ? match[1] : null;
}

// recovered-components.json 记录的是视图分域迁移前的扁平路径；返回当前实际文件相对路径。
function actualComponentFile(out, viewName) {
  const abs = viewAbsPath(viewName);
  return abs ? path.relative(ROOT, abs) : path.relative(ROOT, String(out || ''));
}

function componentNameOf(sfcText) {
  const exportIndex = sfcText.search(/export\s+default\s*\{/);
  if (exportIndex < 0) return null;
  const head = sfcText.slice(exportIndex, exportIndex + 4000);
  const m = head.match(/name:\s*["']([^"']+)["']/);
  return m ? m[1] : null;
}

function inlineStyleChunks(sfcText) {
  return [...sfcText.matchAll(/chunk-([0-9a-f]+)\.css/g)].map((m) => 'chunk-' + m[1]);
}

// 视图按业务域分子目录后按 basename 递归索引；返回绝对路径或 null。
function viewAbsPath(view) {
  const root = path.join(ROOT, 'frontend/src/views');
  const stack = [root];
  while (stack.length) {
    const dir = stack.pop();
    for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
      const p = path.join(dir, entry.name);
      if (entry.isDirectory()) { stack.push(p); continue; }
      if (entry.isFile() && entry.name === view + '.vue') return p;
    }
  }
  return null;
}

function resolveViewFile(view) {
  const abs = viewAbsPath(view);
  return abs ? fs.readFileSync(abs, 'utf8') : null;
}

function main() {
  const recovered = readJson(RECOVERED).components || [];
  const canonical = new Map();
  for (const comp of recovered) {
    const view = canonicalViewOf(comp.out);
    if (view && !canonical.has(view)) canonical.set(view, comp);
  }

  const aliasMap = {};
  const componentWrapperMap = {};
  if (fs.existsSync(ALIASES)) {
    const aliasLedger = readJson(ALIASES);
    for (const entry of aliasLedger.aliases || []) aliasMap[entry.view] = entry.target;
    for (const entry of aliasLedger.componentWrappers || []) componentWrapperMap[entry.view] = entry;
  }
  const componentByFile = new Map();
  for (const comp of recovered) {
    const normalized = String(comp.out || '').replace(/\\/g, '/');
    componentByFile.set(normalized, comp);
  }
  const findComponentByRelative = (rel) => {
    const suffix = '/' + rel;
    for (const [out, comp] of componentByFile.entries()) {
      if (out.endsWith(suffix)) return comp;
    }
    return null;
  };

  const routerText = read(ROUTER);
  const routerRe = /\{\s*path:\s*"([^"]+)",\s*name:\s*"([^"]+)",\s*component:\s*\(\)\s*=>\s*import\("@\/views\/([^"]+?)(?:\.vue)?"\),\s*meta:\s*(\{[\s\S]*?\})\s*\}/g;
  const entries = [];
  let routerOut = routerText;
  let metaFixes = 0;
  let m;
  while ((m = routerRe.exec(routerText))) {
    const [full, routePath, routerName, view, metaRaw] = m;
    let meta = {};
    try { meta = JSON.parse(metaRaw); } catch (_) { meta = null; }
    const isHidden = meta === null || meta.hidden === true;
    const rawView = view.split('/').pop();
    const wrapper = componentWrapperMap[rawView];
    let targetView = aliasMap[rawView] || rawView;
    let comp = wrapper ? findComponentByRelative(wrapper.targetFile) : canonical.get(targetView);
    if (!comp) {
      console.error(`[route-map] no canonical recovered component for route ${routePath} view=${view}`);
      process.exit(1);
    }
    let componentRelFile = null;
    let sfc = '';
    if (wrapper) {
      componentRelFile = 'frontend/src/' + wrapper.targetFile;
      sfc = read(path.join(ROOT, componentRelFile));
    } else {
      sfc = resolveViewFile(targetView) || '';
    }
    const cssChunks = inlineStyleChunks(sfc);
    const chunkFile = comp.file;
    const chunk = chunkFile.split('.')[0];

    if (meta && !isHidden && meta.chunk !== chunkFile) {
      meta.chunk = chunkFile;
      const newMetaRaw = JSON.stringify(meta);
      routerOut = routerOut.replace(full, full.replace(metaRaw, newMetaRaw));
      metaFixes++;
    }

    entries.push({
      path: routePath,
      routerName,
      view: rawView,
      componentView: targetView,
      componentName: comp.name,
      componentFile: componentRelFile || actualComponentFile(comp.out, targetView),
      chunk,
      chunkFile,
      moduleId: comp.moduleId,
      css: cssChunks.length ? cssChunks[cssChunks.length - 1] + '.css' : null,
      parent: meta && meta.parent ? meta.parent : null,
      hidden: isHidden || Boolean(meta && meta.hidden),
      evidence: wrapper
        ? `route-view-aliases.json componentWrappers (${rawView}.vue wraps ${wrapper.targetFile}) + recovered-components.json`
        : aliasMap[rawView]
          ? `route-view-aliases.json (${rawView}.vue reuses ${targetView}.vue) + recovered-components.json`
          : 'recovered-components.json direct canonical output + inline CSS chunk',
      confidence: 'A',
    });
  }

  if (!entries.length) {
    console.error('[route-map] no router entries parsed');
    process.exit(1);
  }
  const unresolved = entries.filter((e) => !e.chunkFile || !e.moduleId || !e.componentName);

  // Sync contracts/ui_routes.json pages with the canonical owning component.
  const ui = readJson(UI_ROUTES);
  let contractFixes = 0;
  for (const page of ui.pages || []) {
    const entry = entries.find((e) => e.path === page.path);
    if (!entry) continue;
    if (page.chunk !== entry.chunkFile) {
      page.chunk = entry.chunkFile;
      contractFixes++;
    }
    if (!page.css && entry.css) page.css = entry.css;
    page.verification = 'route-component-map (' + entry.evidence + ')';
  }

  // Sync frontend/src/config/UiRoutes.json.
  const configRoutes = readJson(CONFIG_ROUTES);
  let configFixes = 0;
  for (const page of configRoutes) {
    const entry = entries.find((e) => e.router === page.router || e.path === page.path);
    if (!entry) continue;
    if (page.chunk !== entry.chunkFile) { page.chunk = entry.chunkFile; configFixes++; }
    if (page.moduleId !== entry.moduleId) { page.moduleId = entry.moduleId; configFixes++; }
    if (page.componentView !== entry.componentView) page.componentView = entry.componentView;
  }

  // Update route-view-aliases ledger with route paths.
  if (fs.existsSync(ALIASES)) {
    const aliasLedger = readJson(ALIASES);
    for (const alias of aliasLedger.aliases || []) {
      alias.routePaths = entries.filter((e) => e.view === alias.view).map((e) => e.path);
    }
    if (!CHECK) fs.writeFileSync(ALIASES, JSON.stringify(aliasLedger, null, 2) + '\n');
  }

  const ledger = {
    source: ['原项目/static/js/chunk-*.js.gz', 'docs/analysis/recovered-components.json',
      'docs/analysis/parity/route-view-aliases.json', 'frontend/src/router/Index.js',
      'contracts/ui_routes.json'],
    routerEntries: entries.length,
    menuPages: (ui.pages || []).length,
    metaChunkFixes: metaFixes,
    contractChunkFixes: contractFixes,
    configChunkFixes: configFixes,
    entries,
    unresolved: unresolved.map((e) => e.path),
  };

  if (CHECK) {
    if (entries.length !== 175) {
      console.error(`[route-map] expected 175 router entries, got ${entries.length}`);
      process.exitCode = 1;
    }
    if (unresolved.length) {
      console.error('[route-map] unresolved routes: ' + unresolved.map((e) => e.path).join(', '));
      process.exitCode = 1;
    }
    const routerNulls = (read(ROUTER).match(/"chunk": null/g) || []).length;
    if (routerNulls) {
      console.error(`[route-map] ${routerNulls} router entries still have null chunk`);
      process.exitCode = 1;
    }
    const diskRouter = read(ROUTER);
    if (diskRouter !== routerOut) {
      console.error('[route-map] router meta.chunk out of sync; run node tools/reverse/build_route_map.js');
      process.exitCode = 1;
    }
    const diskUi = readJson(UI_ROUTES);
    for (const page of diskUi.pages || []) {
      const entry = entries.find((e) => e.path === page.path);
      if (entry && page.chunk !== entry.chunkFile) {
        console.error(`[route-map] contract chunk mismatch for ${page.path}: ${page.chunk} != ${entry.chunkFile}`);
        process.exitCode = 1;
      }
    }
    if (process.exitCode) process.exit(1);
    console.log(`[route-map] ok routes=${entries.length} unresolved=0 nullChunk=0 metaChunkFixes=${metaFixes}`);
    return;
  }

  if (unresolved.length) {
    console.error('[route-map] unresolved routes: ' + unresolved.map((e) => e.path + ':' + e.view).join(', '));
    process.exit(1);
  }

  fs.writeFileSync(ROUTER, routerOut);
  fs.writeFileSync(UI_ROUTES, JSON.stringify(ui, null, 2) + '\n');
  fs.writeFileSync(CONFIG_ROUTES, JSON.stringify(configRoutes, null, 2) + '\n');
  fs.mkdirSync(path.dirname(LEDGER), { recursive: true });
  fs.writeFileSync(LEDGER, JSON.stringify(ledger, null, 2) + '\n');
  console.log(`[route-map] routes=${entries.length} metaChunkFixes=${metaFixes} contractFixes=${contractFixes} configFixes=${configFixes} unresolved=0`);
}

main();
