#!/usr/bin/env node
/**
 * Generate demo-aligned frontend config & router:
 *  - MenuConfig/OptMenuConfig/UserMenuConfig (frontend + backend)
 *  - MenuTitles.json / UiRoutes.json / RouteMeta.json
 *  - router/routes/index.ts (demo paths/names/icons/authority, plus hidden extensions)
 */
const fs = require("fs");
const path = require("path");
const parser = require(path.join(__dirname, "../../frontend/node_modules/@babel/parser"));
const traverse = require(path.join(__dirname, "../../frontend/node_modules/@babel/traverse")).default;

const ROOT = path.resolve(__dirname, "../..");
const DEMO = path.join(ROOT, "docs/alignment/baseline/demo");
const FE = path.join(ROOT, "frontend/src");
const routesDemo = JSON.parse(fs.readFileSync(path.join(DEMO, "extracted/routes.json"), "utf8"));
const labels = JSON.parse(fs.readFileSync(path.join(DEMO, "extracted/labels.json"), "utf8"));
const loginMenu = JSON.parse(fs.readFileSync(path.join(DEMO, "login-menu.json"), "utf8"));

// ---------- parse current routes for component mapping ----------
const routeSrc = fs.readFileSync(path.join(FE, "router/routes/index.ts"), "utf8");
const routeAst = parser.parse(routeSrc, { sourceType: "module", plugins: ["typescript"] });
const currentRoutes = [];
function lit(n) {
  if (!n) return undefined;
  if (n.type === "StringLiteral") return n.value;
  if (n.type === "BooleanLiteral") return n.value;
  if (n.type === "ObjectExpression") { const o = {}; for (const p of n.properties) if (p.type === "ObjectProperty") o[p.key.name || p.key.value] = lit(p.value); return o; }
  if (n.type === "ArrayExpression") return n.elements.map(lit);
  return undefined;
}
traverse(routeAst, {
  ObjectExpression(p) {
    const props = Object.fromEntries(p.node.properties.filter((x) => x.type === "ObjectProperty").map((x) => [x.key.name || x.key.value, x.value]));
    if (props.path && props.path.type === "StringLiteral" && props.component && props.component.type === "ArrowFunctionExpression") {
      const csrc = routeSrc.slice(props.component.start, props.component.end);
      const cm = csrc.match(/import\("([^"]+)"\)/);
      if (cm) currentRoutes.push({ path: props.path.value, name: props.name ? lit(props.name) : undefined, meta: props.meta ? lit(props.meta) : {}, component: cm[1] });
    }
  }
});
const currentByKey = {};
const currentByBase = {};
const normalizeBase = (p) => p.replace(/\/:[A-Za-z0-9_]+[?]?/g, "");
for (const r of currentRoutes) {
  const key = r.meta?.name || r.name;
  if (key) currentByKey[key] = r;
  currentByBase[normalizeBase(r.path)] = r;
}

// ---------- demo menu config ----------
const menuRoot = loginMenu[0];
for (const target of [
  path.join(FE, "config/MenuConfig.json"),
  path.join(FE, "config/OptMenuConfig.json"),
  path.join(FE, "config/UserMenuConfig.json"),
  path.join(ROOT, "backend/conf/MenuConfig.json"),
  path.join(ROOT, "backend/conf/router/OptMenuConfig.json"),
  path.join(ROOT, "backend/conf/router/UserMenuConfig.json")
]) {
  fs.mkdirSync(path.dirname(target), { recursive: true });
  fs.writeFileSync(target, JSON.stringify(loginMenu, null, 2) + "\n");
}

// ---------- derive route key for every demo route ----------
const demoEntries = routesDemo.entries.map((e) => ({ ...e }));
const entryByFull = {};
for (const e of demoEntries) entryByFull[e.fullPath] = e;
const keyForEntry = (e) => {
  if (e.fullPath === "/") return "root";
  if (e.fullPath === "/*") return "NotFound";
  const segs = e.fullPath.split("/").filter((s) => s && !s.startsWith(":") && s !== "*");
  return segs.length ? segs[segs.length - 1] : "home";
};
for (const e of demoEntries) e.router = keyForEntry(e);
// resolve collisions with meaningful suffix
const seenKeys = {};
for (const e of demoEntries) {
  if (seenKeys[e.router] && seenKeys[e.router] !== e.fullPath) e.router = e.router + "_" + (e.parentPath ? keyForEntry({ fullPath: e.parentPath }) : "x");
  seenKeys[e.router] = e.fullPath;
}

// menu traversal gives visible keys and parent links
const menuNodeKeys = new Set();
const menuParent = {};
const menuDepth = {};
const menuOrder = [];
function walkMenu(nodes, parent, depth) {
  for (const n of nodes || []) {
    menuNodeKeys.add(n.router);
    menuParent[n.router] = parent;
    menuDepth[n.router] = depth;
    menuOrder.push(n.router);
    walkMenu(n.children, n.router, depth + 1);
  }
}
walkMenu(menuRoot.children, "root", 1);
menuNodeKeys.add("root");

// Map menu keys to demo route entries. Prefer path base match from existing UiRoutes path info.
const oldUiRoutes = JSON.parse(fs.readFileSync(path.join(FE, "config/UiRoutes.json"), "utf8"));
const oldPathByRouter = {};
for (const u of oldUiRoutes) oldPathByRouter[u.router] = u.path;
const demoByBase = {};
for (const e of demoEntries) {
  const base = normalizeBase(e.fullPath);
  if (!demoByBase[base]) demoByBase[base] = e;
}
const entryByRouter = {};
for (const e of demoEntries) if (!entryByRouter[e.router]) entryByRouter[e.router] = e;
for (const key of menuNodeKeys) {
  if (key === "root") { entryByRouter.root = entryByFull["/"]; continue; }
  const oldBase = oldPathByRouter[key] ? normalizeBase(oldPathByRouter[key]) : null;
  const candidate = oldBase && demoByBase[oldBase];
  if (candidate) entryByRouter[key] = candidate;
  else if (key === "GB28281List") entryByRouter[key] = entryByFull["/VideoManager/GB28281List"];
  else if (key === "RealTimeAlarm") entryByRouter[key] = entryByFull["/Real-timeAlarm"];
}
// normalize RealTimeAlarm old path alias
if (entryByRouter.RealTimeAlarm === undefined) entryByRouter.RealTimeAlarm = entryByFull["/Real-timeAlarm"];

// menu labels: CN route names, runtime DOM override for videoAlarms
const menuTitles = {};
for (const key of menuOrder) {
  const e = entryByRouter[key];
  menuTitles[key] = key === "root" ? "首页" : key === "videoAlarms" ? "视频告警" : (e?.name || labels.CN?.[key] || oldPathByRouter[key] || key);
}
// add all demo route keys + extension titles from existing MenuTitles
const oldTitles = JSON.parse(fs.readFileSync(path.join(FE, "config/MenuTitles.json"), "utf8"));
for (const e of demoEntries) {
  const key = e.router;
  if (!menuTitles[key]) menuTitles[key] = e.fullPath === "/VideoManager/videoAlarms" ? "视频告警" : (e.name || key);
}
// label dictionary entries (CN keys with slash) for all route-key lookups
for (const [k, v] of Object.entries(labels.CN || {})) {
  const short = k.includes("/") ? k.split("/").pop() : k;
  if (!menuTitles[short]) menuTitles[short] = v;
  menuTitles[k] = v;
}
for (const [k, v] of Object.entries(oldTitles)) if (!menuTitles[k]) menuTitles[k] = v;
// extensions/defaults
menuTitles["root"] = "首页";
menuTitles["home"] = "首页";
menuTitles["videoAlarms"] = "视频告警";
fs.writeFileSync(path.join(FE, "config/MenuTitles.json"), JSON.stringify(menuTitles, null, 2) + "\n");

// ---------- UiRoutes ----------
const uiRoutes = [];
const usedRouters = new Set();
function pushUi(router, pathValue, parent, depth, invisible, e, variants) {
  if (usedRouters.has(router)) router = router + "_" + (e?.router || "route");
  usedRouters.add(router);
  uiRoutes.push({
    router,
    title: menuTitles[router] || e?.name || router,
    path: pathValue,
    routePath: e?.fullPath || pathValue,
    depth,
    parent,
    invisible,
    icon: e?.icon || null,
    authority: e?.authority || null,
    menu_variants: variants
  });
}
pushUi("root", "/root", null, 0, false, entryByFull["/"], ["MenuConfig", "OptMenuConfig", "UserMenuConfig"]);
function emitMenu(nodes, parent, depth) {
  for (const n of nodes || []) {
    const e = entryByRouter[n.router] || entryByRouter[n.router === "GB28281List" ? "GB28281List" : n.router];
    let p;
    if (n.router === "RealTimeAlarm") p = "/Real-timeAlarm";
    else if (n.router === "GB28281List") p = "/VideoManager/GB28281List";
    else if (oldPathByRouter[n.router]) p = oldPathByRouter[n.router];
    else if (e) p = normalizeBase(e.fullPath);
    else p = "/" + n.router;
    pushUi(n.router, p, parent, depth, false, e, ["MenuConfig", "OptMenuConfig", "UserMenuConfig"]);
    emitMenu(n.children, n.router, depth + 1);
  }
}
emitMenu(menuRoot.children, "root", 1);
// Append hidden/non-menu demo routes
for (const e of demoEntries) {
  if (e.fullPath === "/") continue;
  if (menuNodeKeys.has(e.router)) continue;
  const routeKey = e.router === "NotFound" ? "NotFound" : e.router;
  pushUi(routeKey, normalizeBase(e.fullPath) || e.fullPath, e.parentPath && e.parentPath !== "/" ? (entryByFull[e.parentPath]?.router || "root") : "root", 1, true, e, ["hidden"]);
}
// Append extensions present in current routes but not demo (hidden)
const demoPathsNormalized = new Set(demoEntries.map((e) => normalizeBase(e.fullPath)));
const extensions = [];
for (const r of currentRoutes) {
  if (r.meta?.public) continue;
  const base = normalizeBase(r.path);
  if (demoPathsNormalized.has(base)) continue;
  const key = r.meta?.name || r.name || base.split("/").filter(Boolean).pop();
  if (usedRouters.has(key)) continue;
  extensions.push({ ...r, key, base });
  pushUi(key, base || r.path, "root", 1, true, { fullPath: r.path, name: r.meta?.title || key, icon: null, authority: null }, ["extension"]);
}
fs.writeFileSync(path.join(FE, "config/UiRoutes.json"), JSON.stringify(uiRoutes, null, 2) + "\n");

// ---------- RouteMeta.json ----------
const routeMeta = {};
for (const e of demoEntries) {
  routeMeta[e.router] = {
    title: e.fullPath === "/VideoManager/videoAlarms" ? "视频告警" : e.name,
    path: e.fullPath,
    icon: e.icon || null,
    invisible: !!e.invisible,
    authority: e.authority || null,
    redirect: e.redirect || null,
    chunks: e.chunks || []
  };
}
for (const ext of extensions) {
  routeMeta[ext.key] = { title: ext.meta?.title || ext.key, path: ext.path, icon: ext.meta?.icon || null, invisible: true, authority: null, redirect: null, chunks: [], extension: true };
}
fs.writeFileSync(path.join(FE, "config/RouteMeta.json"), JSON.stringify(routeMeta, null, 2) + "\n");

// ---------- router/routes/index.ts ----------
const missingComponents = [];
function componentFor(e) {
  const key = e.router;
  const base = normalizeBase(e.fullPath);
  const cur = currentByKey[key] || currentByBase[base];
  if (e.fullPath === "/VideoManager/GB28281List") return { component: "@/views/video/Gb28281List.vue", created: true };
  if (e.fullPath === "/*") {
    const nf = currentByKey.NotFound || currentByKey["404"] || currentRoutes.find((r) => /Error404|NotFound/i.test(r.component));
    if (nf) return { component: nf.component };
  }
  if (e.fullPath === "/403") {
    const f = currentByKey["403"] || currentRoutes.find((r) => /403/i.test(r.component));
    if (f) return { component: f.component };
  }
  if (cur) return { component: cur.component };
  if (key === "root") return null;
  if (key === "dashboard") return { component: "@/views/ops/Dashboard.vue" };
  if (key === "RealTimeAlarm") return { component: "@/views/ops/RealTimeAlarm.vue" };
  if (key === "report") return { component: "@/views/reporting/ReportTemplateContent.vue" };
  if (key === "FlowHelp") return { component: "@/views/ops/FlowHelp.vue" };
  if (key === "AIConfig") return { component: "@/views/ai/AiConfig.vue" };
  if (key === "Project") return { component: "@/views/project/Project.vue" };
  if (key === "Help") return { component: "@/views/ops/Help.vue" };
  return { component: null };
}

function metaObject(e, isLayoutChild) {
  const parentRouter = e.parentPath && e.parentPath !== "/" ? (entryByRouter[entryByFull[e.parentPath]?.router || ""]?.router || entryByFull[e.parentPath]?.router || "root") : (isLayoutChild ? "root" : null);
  const hidden = !menuNodeKeys.has(e.router) && e.fullPath !== "/";
  const meta = { name: e.router, title: e.fullPath === "/VideoManager/videoAlarms" ? "视频告警" : e.name };
  if (parentRouter) meta.parent = parentRouter;
  meta.hidden = hidden;
  if (e.icon) meta.icon = e.icon;
  if (e.invisible) meta.invisible = true;
  if (e.authority) meta.authority = e.authority;
  if (e.chunks && e.chunks.length) meta.chunks = e.chunks;
  if (!isLayoutChild && ["/login", "/auth", "/loginPhone", "/403", "/500", "/license"].includes(e.fullPath)) meta.public = true;
  return meta;
}

function routeLiteral(e, indent, isLayoutChild) {
  const comp = componentFor(e);
  if (!comp?.component) { missingComponents.push(e.fullPath); return null; }
  const pad = " ".repeat(indent);
  const meta = metaObject(e, isLayoutChild);
  return `${pad}{\n${pad}  path: "${e.fullPath}",\n${pad}  name: ${JSON.stringify(e.name)},\n${pad}  component: () => import("${comp.component}"),\n${pad}  meta: ${JSON.stringify(meta, null, 2).split("\n").map((l) => pad + l).join("\n")}\n${pad}}`;
}

const topLevel = demoEntries.filter((e) => e.parentPath === null && e.fullPath !== "/");
const layoutChildren = demoEntries.filter((e) => e.parentPath !== null);
const parts = [];
parts.push(`import type { RouteRecordRaw } from "vue-router";\nimport BasicLayout from "@/layouts/BasicLayout.vue";\n`);
parts.push("export const routes: RouteRecordRaw[] = [");
// keep license extension public route
parts.push(`  {\n    path: "/license",\n    name: "license",\n    component: () => import("@/views/auth/AuthPage.vue"),\n    meta: {\n      public: true,\n      title: "授权"\n    }\n  },`);
for (const e of topLevel) {
  if (e.fullPath === "/*") continue;
  const lit = routeLiteral(e, 2, false);
  if (lit) parts.push(lit + ",");
}
// root layout
parts.push(`  {\n    path: "/",\n    component: BasicLayout,\n    redirect: "/login",\n    children: [`);
for (const e of layoutChildren) {
  const lit = routeLiteral(e, 4, true);
  if (lit) parts.push(lit + ",");
}
// hidden extensions
for (const ext of extensions) {
  if (ext.path === "/") continue;
  const meta = { name: ext.key, title: ext.meta?.title || ext.key, parent: "root", hidden: true, extension: true };
  parts.push(`    {\n      path: ${JSON.stringify(ext.path)},\n      name: ${JSON.stringify("ext_" + ext.key)},\n      component: () => import(${JSON.stringify(ext.component)}),\n      meta: ${JSON.stringify(meta)}\n    },`);
}
parts.push(`  ]\n  },`);
// wildcard 404 (demo "/*")
const nf = componentFor(entryByFull["/*"]);
parts.push(`  {\n    path: "/:pathMatch(.*)*",\n    name: "404",\n    component: () => import(${JSON.stringify(nf?.component || "@/views/ops/Error404.vue")}),\n    meta: {\n      title: "404",\n      hidden: true\n    }\n  }\n];\n`);
if (missingComponents.length) console.error("MISSING COMPONENTS:", missingComponents);
fs.writeFileSync(path.join(FE, "router/routes/index.ts"), parts.join("\n") + "\n");

console.log(JSON.stringify({
  menuRootChildren: menuRoot.children.length,
  uiRoutes: uiRoutes.length,
  demoEntries: demoEntries.length,
  topLevel: topLevel.length,
  layoutChildren: layoutChildren.length,
  extensions: extensions.length,
  missingComponents
}, null, 2));
