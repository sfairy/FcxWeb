#!/usr/bin/env node
/**
 * Route-view alias synchronizer.
 *
 * Original route tables reuse a single recovered page component for several
 * route paths (menu parent pages, hidden aliases, /Maintenance/* modes, ...).
 * Earlier restoration left stale cloned copies for those aliases which drifted
 * from the losslessly recovered canonical SFC.
 *
 * This tool keeps the path-named route view files required by the router, but
 * turns them into thin wrappers that reuse the canonical recovered component
 * (no cloned template/script/style). It also audits that every view file is
 * either a canonical recovered output or a declared alias wrapper, and that no
 * two view files contain the same cloned SFC body.
 *
 * Usage: node tools/reverse/sync_route_aliases.js [--check]
 */
'use strict';
const fs = require('fs');
const path = require('path');
const crypto = require('crypto');

const ROOT = path.resolve(__dirname, '../..');
const VIEWS = path.join(ROOT, 'frontend/src/views');
const RECOVERED = path.join(ROOT, 'docs/analysis/recovered-components.json');
const LEDGER = path.join(ROOT, 'docs/analysis/parity/route-view-aliases.json');
const CHECK = process.argv.includes('--check');

// route-view basename -> canonical recovered view basename
const ALIASES = {
  application: 'menuManager',
  dataPush: 'dataTemplate',
  dataWarehouse: 'dataHistory',
  deviceModel: 'modbusModel',
  network: 'ismNetwork',
  videoManager: 'videoList',
  journal: 'runtimeJournal',
  diyReport: 'diyReportTemplate',
  reporting: 'reportTemplateContent',
  setting: 'systemParams',
  alarmRestoreMask: 'alarmTipsSetting',
  customReport: 'customReportDesigner',
  iec104ModelData: 'iec104TemplateData',
  maintenancePlan: 'maintenance',
  maintenanceRepair: 'maintenance',
  maintenanceWorkOrder: 'maintenance',
  maintenanceMyWorkOrder: 'maintenance',
  maintenanceDeviceArchive: 'maintenance',
};

// route-path view wrappers that delegate to recovered common components (not views).
const COMPONENT_WRAPPERS = {
  authPage: { targetComponent: 'LoginPage', targetFile: 'components/common/LoginPage.vue' },
  error500: { targetComponent: 'Exp500', targetFile: 'components/common/Exp500.vue' },
  flowHelp: { targetComponent: 'FlowHelp', targetFile: 'components/common/FlowHelp.vue' },
  amisEditor: { targetComponent: 'AmisEditor', targetFile: 'components/common/AmisEditor.vue' },
};

let VIEW_INDEX = null;
function viewIndex() {
  if (!VIEW_INDEX) VIEW_INDEX = scanViewBasenames();
  return VIEW_INDEX;
}

function canonicalViews() {
  const components = JSON.parse(fs.readFileSync(RECOVERED, 'utf8')).components || [];
  const set = new Set();
  for (const comp of components) {
    const out = String(comp.out || '');
    let match = out.match(/[/\\]views[/\\](?:.+[/\\])?([^/\\]+)[/\\]index\.vue$/);
    if (!match) match = out.match(/[/\\]views[/\\](?:.+[/\\])?([^/\\]+)\.vue$/);
    if (match) set.add(match[1]);
  }
  return set;
}

// 视图按业务域分子目录后，仍按 basename 归一化索引；返回 basename -> 相对路径。
function scanViewBasenames() {
  const map = new Map();
  const walk = (dir) => {
    for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
      const abs = path.join(dir, entry.name);
      if (entry.isDirectory()) walk(abs);
      else if (entry.isFile() && entry.name.endsWith('.vue')) map.set(entry.name.replace(/\.vue$/, ''), abs);
    }
  };
  walk(VIEWS);
  return map;
}

function componentName(file) {
  const abs = viewIndex().get(file);
  if (!abs) return null;
  const text = fs.readFileSync(abs, 'utf8');
  const idx = text.search(/export\s+default\s*\{/);
  if (idx < 0) return null;
  const m = text.slice(idx).match(/name:\s*["']([^"']+)["']/);
  return m ? m[1] : null;
}

function routeRouteName(alias) {
  const head = alias.charAt(0).toUpperCase() + alias.slice(1);
  return head + 'RouteView';
}

// 视图按业务域分子目录后，别名包装需按域拼出可用的相对路径。
function relativeImport(alias, target) {
  const aliasDomain = path.basename(path.dirname(viewIndex().get(alias)));
  const targetDomain = path.basename(path.dirname(viewIndex().get(target)));
  if (aliasDomain === targetDomain) return `./${target}.vue`;
  return `../${targetDomain}/${target}.vue`;
}

function wrapperContent(alias, target) {
  const targetName = componentName(target) || target;
  return `<!-- 路由视图别名：/${alias} 复用 ${target}.vue（${targetName}）的还原组件，不克隆模板/逻辑。 -->\n` +
    `<template>\n  <SharedView />\n</template>\n\n` +
    `<script>\nimport SharedView from "${relativeImport(alias, target)}"\n\nexport default {\n  name: "${routeRouteName(alias)}",\n  components: { SharedView }\n}\n</script>\n`;
}

function sha(text) {
  return crypto.createHash('sha256').update(text).digest('hex');
}

function main() {
  const canonical = canonicalViews();
  const existing = [...viewIndex().keys()];
  const unknown = existing.filter((name) => !canonical.has(name) && !(name in ALIASES) && !(name in COMPONENT_WRAPPERS));
  if (unknown.length) {
    console.error('[route-aliases] view files neither canonical nor declared alias: ' + unknown.join(', '));
    process.exit(1);
  }
  for (const [alias, target] of Object.entries(ALIASES)) {
    if (canonical.has(alias)) {
      console.error(`[route-aliases] alias ${alias} shadows canonical recovered view`);
      process.exit(1);
    }
    if (!viewIndex().has(target)) {
      console.error(`[route-aliases] target ${target}.vue for ${alias} missing`);
      process.exit(1);
    }
    if (alias in ALIASES && Object.prototype.hasOwnProperty.call(ALIASES, target)) {
      console.error(`[route-aliases] chained alias ${alias} -> ${target}`);
      process.exit(1);
    }
  }

  const entries = [];
  let changed = 0;
  for (const [alias, target] of Object.entries(ALIASES)) {
    const file = viewIndex().get(alias) || path.join(VIEWS, alias + '.vue');
    const expected = wrapperContent(alias, target);
    const before = fs.existsSync(file) ? fs.readFileSync(file, 'utf8') : '';
    if (before !== expected) {
      if (CHECK) {
        console.error(`[route-aliases] stale alias wrapper: ${alias}.vue (expected reuse of ${target}.vue)`);
        process.exitCode = 1;
      } else {
        fs.writeFileSync(file, expected);
        changed++;
      }
    }
    entries.push({
      view: alias,
      target,
      targetComponent: componentName(target),
      routePaths: [],
      wrapperSha256: sha(expected),
    });
  }

  const componentWrappers = [];
  for (const [view, meta] of Object.entries(COMPONENT_WRAPPERS)) {
    const file = viewIndex().get(view);
    if (!file) {
      console.error(`[route-aliases] component wrapper view ${view}.vue missing`);
      process.exit(1);
    }
    const text = fs.readFileSync(file, 'utf8');
    if (!text.includes(`@/${meta.targetFile}`)) {
      console.error(`[route-aliases] component wrapper ${view}.vue does not import @/${meta.targetFile}`);
      process.exit(1);
    }
    if (!fs.existsSync(path.join(ROOT, 'frontend/src', meta.targetFile))) {
      console.error(`[route-aliases] wrapper target component missing: ${meta.targetFile}`);
      process.exit(1);
    }
    componentWrappers.push({
      view,
      targetComponent: meta.targetComponent,
      targetFile: meta.targetFile,
      wrapperSha256: sha(text),
    });
  }

  // duplicate-body audit across all view SFCs
  const byHash = new Map();
  for (const name of existing) {
    const text = fs.readFileSync(viewIndex().get(name), 'utf8');
    const hash = sha(text);
    if (!byHash.has(hash)) byHash.set(hash, []);
    byHash.get(hash).push(name);
  }
  const duplicates = [...byHash.values()].filter((names) => names.length > 1);

  const ledger = {
    source: ['原项目/static/js/chunk-*.js.gz', 'docs/analysis/recovered-components.json',
      'frontend/src/router/index.js', 'frontend/src/views/*.vue'],
    rule: 'Route-path view files are canonical recovered SFCs or thin wrappers reusing them; no clones.',
    aliases: entries,
    componentWrappers,
    duplicates,
  };
  fs.mkdirSync(path.dirname(LEDGER), { recursive: true });
  if (!CHECK) fs.writeFileSync(LEDGER, JSON.stringify(ledger, null, 2) + '\n');

  if (duplicates.length) {
    console.error('[route-aliases] duplicate view SFC bodies: ' + duplicates.map((d) => d.join('=')).join(', '));
    process.exit(1);
  }
  if (process.exitCode) process.exit(process.exitCode);
  if (CHECK) {
    console.log(`[route-aliases] ok aliases=${entries.length} componentWrappers=${componentWrappers.length} canonical=${canonical.size} duplicates=0`);
  } else {
    console.log(`[route-aliases] synced aliases=${entries.length} componentWrappers=${componentWrappers.length} changed=${changed} canonical=${canonical.size} duplicates=0`);
  }
}

main();
