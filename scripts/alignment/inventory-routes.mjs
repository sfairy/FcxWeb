#!/usr/bin/env node
/**
 * Route / menu / view alignment inventory.
 * Outputs docs/alignment/route-matrix.json and prints a compact summary.
 */
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "../..");
const FRONTEND = path.join(ROOT, "FcxWeb/frontend");
const SRC = path.join(FRONTEND, "src");
const OUT_DIR = path.join(ROOT, "docs/alignment");
fs.mkdirSync(OUT_DIR, { recursive: true });

function readJson(rel) {
  return JSON.parse(fs.readFileSync(path.join(SRC, rel), "utf8"));
}
function walk(dir, ext) {
  if (!fs.existsSync(dir)) return [];
  const out = [];
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) out.push(...walk(full, ext));
    else if (entry.name.endsWith(ext)) out.push(full);
  }
  return out;
}
function rel(file) {
  return path.relative(ROOT, file).split(path.sep).join("/");
}

const uiRoutes = readJson("config/UiRoutes.json");
const menuVariants = {
  MenuConfig: readJson("config/MenuConfig.json"),
  OptMenuConfig: readJson("config/OptMenuConfig.json"),
  UserMenuConfig: readJson("config/UserMenuConfig.json")
};
const menuTitles = readJson("config/MenuTitles.json");

const menuNodes = new Set();
function collectMenu(nodes) {
  for (const node of nodes || []) {
    if (node?.router) menuNodes.add(node.router);
    collectMenu(node?.children);
  }
}
for (const variant of Object.values(menuVariants)) collectMenu(variant);

// Parse route declarations from TS modules.
const routeFiles = walk(path.join(SRC, "router/routes"), ".ts");
const routeEntries = [];
for (const file of routeFiles) {
  const text = fs.readFileSync(file, "utf8");
  const pathRe = /\bpath:\s*["'`]([^"'`]+)["'`]/g;
  let match;
  const positions = [];
  while ((match = pathRe.exec(text))) positions.push({ index: match.index, path: match[1] });
  for (let i = 0; i < positions.length; i++) {
    const start = positions[i].index;
    const end = i + 1 < positions.length ? positions[i + 1].index : Math.min(text.length, start + 1200);
    const block = text.slice(start, end);
    const nameMatch = block.match(/\bname:\s*["'`]([^"'`]+)["'`]/);
    const titleMatch = block.match(/["']?title["']?:\s*["'`]([^"'`]+)["'`]/);
    const compMatch = block.match(/component:\s*(?:\(\)\s*=>\s*)?(?:import\(\s*)?["'`]([^"'`]+\.vue)["'`]/);
    const authorityMatch = block.match(/authority:\s*\{([\s\S]*?)\}/);
    routeEntries.push({
      file: rel(file),
      path: positions[i].path,
      name: nameMatch ? nameMatch[1] : null,
      title: titleMatch ? titleMatch[1] : null,
      component: compMatch ? compMatch[1].replace(/^@\//, "src/") : null,
      authority: authorityMatch ? authorityMatch[1].replace(/\s+/g, " ").trim() : null
    });
  }
}

const viewFiles = walk(path.join(SRC, "views"), ".vue").map(rel);
const styleFiles = walk(path.join(SRC, "styles/views"), ".css").map(rel);
const styleStems = new Map(styleFiles.map((f) => [path.basename(f, ".css"), f]));

const referencedComponents = new Set();
for (const entry of routeEntries) {
  if (entry.component) referencedComponents.add("FcxWeb/frontend/" + entry.component);
}

function wrapperInfo(file) {
  const text = fs.readFileSync(path.join(ROOT, file), "utf8");
  const importMatch = text.match(/import\s+\w+\s+from\s+["']([^"']+\.vue)["']/);
  const shared = /\bSharedView\b/.test(text) && !file.endsWith("SharedView.vue");
  const styleTag = /<style\b/.test(text);
  const lines = text.split("\n").length;
  return {
    sharedView: shared || (lines < 30 && Boolean(importMatch)),
    wrapperTarget: importMatch ? importMatch[1] : null,
    styleTag,
    lineCount: lines
  };
}

const routeByRoutePath = new Map();
for (const r of uiRoutes) routeByRoutePath.set(r.routePath, r);

// Preserve manual alignment statuses across re-runs keyed by routePath.
const matrixFile = path.join(OUT_DIR, "route-matrix.json");
const previousByPath = new Map();
if (fs.existsSync(matrixFile)) {
  try {
    const previous = JSON.parse(fs.readFileSync(matrixFile, "utf8"));
    for (const item of previous.routes || []) {
      if (item?.routePath) previousByPath.set(item.routePath, item);
    }
  } catch {
    // ignore malformed previous matrix
  }
}

const matrix = uiRoutes.map((route) => {
  const prev = previousByPath.get(route.routePath) || {};
  const exact = routeEntries.find((e) => e.path === route.routePath);
  const byName = routeEntries.find((e) => e.name === route.router || e.title === route.title);
  const entry = exact || byName || null;
  const componentFile = entry?.component ? "FcxWeb/frontend/" + entry.component : null;
  const exists = componentFile ? fs.existsSync(path.join(ROOT, componentFile)) : false;
  const stem = componentFile ? path.basename(componentFile, ".vue") : "";
  const styleFile = stem ? styleStems.get(stem) || null : null;
  const wrap = componentFile && exists ? wrapperInfo(componentFile) : null;
  return {
    router: route.router,
    title: route.title,
    routePath: route.routePath,
    path: route.path,
    parent: route.parent ?? null,
    depth: route.depth ?? null,
    icon: route.icon ?? null,
    authority: route.authority ?? null,
    invisible: Boolean(route.invisible),
    menuVariants: route.menu_variants || [],
    inMenu: menuNodes.has(route.router),
    menuTitle: menuTitles[route.router] || null,
    routeModuleFile: entry?.file || null,
    routeDeclaredPath: entry?.path || null,
    routeName: entry?.name || null,
    registered: Boolean(entry && (entry.path === route.routePath || entry.name === route.router)),
    componentFile,
    componentExists: exists,
    wrapperTarget: wrap?.wrapperTarget || null,
    isWrapper: Boolean(wrap?.sharedView),
    styleFile,
    hasInlineStyle: Boolean(wrap?.styleTag),
    lineCount: wrap?.lineCount ?? null,
    usage: componentFile
      ? referencedComponents.has(componentFile)
        ? "route"
        : wrap?.sharedView
          ? "alias-or-subcomponent"
          : "unreferenced"
      : "missing",
    baselineCaptured: Boolean(prev.baselineCaptured),
    demoTitle: prev.demoTitle ?? null,
    status: prev.status || "pending",
    owner: prev.owner ?? null,
    notes: prev.notes || ""
  };
});

const unroutedViews = viewFiles.filter((v) => !referencedComponents.has(v));
const missingComponents = matrix.filter((m) => m.componentFile && !m.componentExists);
const wrapperRoutes = matrix.filter((m) => m.isWrapper);
const untrackedRouteDecls = routeEntries.filter(
  (e) => !uiRoutes.some((r) => r.routePath === e.path || r.router === e.name)
);

const output = {
  generatedAt: new Date().toISOString(),
  summary: {
    uiRoutes: uiRoutes.length,
    uniqueRoutePaths: new Set(uiRoutes.map((r) => r.routePath)).size,
    routeDeclarations: routeEntries.length,
    viewFiles: viewFiles.length,
    routeReferencedViews: referencedComponents.size,
    missingComponents: missingComponents.length,
    wrapperRoutes: wrapperRoutes.length,
    unroutedViews: unroutedViews.length,
    menuNodesPerVariant: Object.fromEntries(
      Object.entries(menuVariants).map(([k, v]) => {
        const set = new Set();
        collect2(v, set);
        return [k, set.size];
      })
    ),
    invisibleRoutes: uiRoutes.filter((r) => r.invisible).length,
    authorityRoutes: uiRoutes.filter((r) => r.authority).length,
    statusCounts: matrix.reduce((acc, r) => {
      acc[r.status] = (acc[r.status] || 0) + 1;
      return acc;
    }, {})
  },
  unroutedViews,
  wrapperRoutes: wrapperRoutes.map((r) => ({
    router: r.router,
    title: r.title,
    component: r.componentFile,
    wrapperTarget: r.wrapperTarget
  })),
  untrackedRouteDeclarations: untrackedRouteDecls,
  routes: matrix
};
function collect2(nodes, set) {
  for (const n of nodes || []) {
    if (n?.router) set.add(n.router);
    collect2(n?.children, set);
  }
}
fs.writeFileSync(path.join(OUT_DIR, "route-matrix.json"), JSON.stringify(output, null, 2));
console.log(JSON.stringify(output.summary, null, 2));
console.log("wrote docs/alignment/route-matrix.json");
