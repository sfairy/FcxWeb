#!/usr/bin/env bun
// Capture visual / computed-style / DOM-signature baseline per route for demo or local dev.
// Usage:
//   VISUAL_DEMO_USER=admin VISUAL_DEMO_PASS=... bun scripts/alignment/capture-demo-visual.mjs --target demo
//   VISUAL_LOGIN_USER=sfairy VISUAL_LOGIN_PASS=... bun scripts/alignment/capture-demo-visual.mjs --target local
// Options:
//   --target demo|local   Select preset base/project/out (default: demo)
//   --base <url>          Target web origin
//   --routes all|a,b,c    Route paths to capture (default: all unique routes in route-matrix)
//   --route /path         Repeatable route path
//   --viewports 1440x900,1280x800,768x1024
//   --wait <ms>           Settle wait after navigation (default 1100)
//   --limit N             Limit route count (debug)
//   --no-screenshots      Skip PNG capture (signature only)
import { chromium } from "playwright-core";
import { mkdir, writeFile, readFile } from "node:fs/promises";
import path from "node:path";

function parseArgs(argv) {
  const args = { viewports: ["1440x900", "1280x800", "768x1024"], routes: [] };
  for (let i = 2; i < argv.length; i++) {
    const key = argv[i];
    const next = argv[i + 1];
    if (key === "--route") { args.routes.push(next); i++; continue; }
    if (key === "--routes") {
      if (next === undefined || next.startsWith("--")) { args.routesAll = true; continue; }
      if (next === "all") args.routesAll = true;
      else args.routes.push(...String(next).split(",").map((v) => v.trim()).filter(Boolean));
      i++;
      continue;
    }
    if (key.startsWith("--")) {
      const name = key.slice(2);
      if (next === undefined || next.startsWith("--")) { args[name] = true; continue; }
      if (name === "viewports") args.viewports = next.split(",").map((v) => v.trim()).filter(Boolean);
      else args[name] = next;
      i++;
    }
  }
  return args;
}

const args = parseArgs(process.argv);
const target = String(args.target || "demo").toLowerCase();
const env = process.env;
const presets = {
  demo: {
    base: "http://demo.ismctl.cn:8081",
    user: env.VISUAL_DEMO_USER || "",
    pass: env.VISUAL_DEMO_PASS || "",
    project: "zjwTest"
  },
  local: {
    base: "http://127.0.0.1:8082",
    user: env.VISUAL_LOGIN_USER || "",
    pass: env.VISUAL_LOGIN_PASS || "",
    project: ""
  }
};
const preset = presets[target] || presets.demo;
const base = String(args.base || preset.base).replace(/\/+$/, "");
const label = String(args.label || target);
const outDir = path.resolve(String(args.out || `docs/alignment/visual/${label}`));
const baselineRoot = path.resolve(String(args.baselineRoot || "docs/alignment/visual-baseline"));
const matrixPath = path.resolve(String(args.matrix || "docs/alignment/route-matrix.json"));
const user = String(args.user || preset.user || "");
const pass = String(args.pass || preset.pass || "");
const projectName = String(args.project !== undefined ? args.project : preset.project || "");
const limit = args.limit ? Number(args.limit) : 0;
const timeout = Number(args.timeout || 12000);
const headless = args.headed ? false : true;
const settleWait = Number(args.wait || 1100);

const STYLE_SELECTORS = [
  ".admin-layout", ".side-menu", ".admin-header", ".page-header", ".admin-layout-content",
  ".footer", ".ant-menu-item", ".ant-menu-item-selected", ".ant-card", ".ant-table",
  ".ant-form", ".ant-btn", ".ant-btn-primary", ".ant-pagination",
  ".alarm-workbench", ".aw-head", ".aw-stats", ".ds-page", ".ds-head", ".ds-kpis",
  ".ds-card", ".tpl-dialog", ".preview-panel", ".ism-pageview", ".view-real-time-alarm"
];

function slugOf(route) {
  return route.replace(/[^a-zA-Z0-9]+/g, "_").replace(/^_+|_+$/g, "") || "root";
}

function viewportList() {
  return args.viewports.map((item) => {
    const [w, h] = String(item).toLowerCase().split("x").map(Number);
    return { width: w || 1440, height: h || 900, name: `${w || 1440}x${h || 900}` };
  });
}

async function extractSignature(page) {
  return page.evaluate((selectors) => {
    const round = (v) => String(v || "").replace(/\s+/g, " ").trim();
    const pick = (el) => {
      if (!el) return null;
      const cs = getComputedStyle(el);
      const rect = el.getBoundingClientRect();
      return {
        tag: el.tagName.toLowerCase(),
        cls: typeof el.className === "string" ? el.className.replace(/\s+/g, " ").trim() : "",
        rect: { x: Math.round(rect.x), y: Math.round(rect.y), w: Math.round(rect.width), h: Math.round(rect.height) },
        display: cs.display, position: cs.position, color: cs.color, background: cs.backgroundColor,
        backgroundImage: cs.backgroundImage === "none" ? "" : cs.backgroundImage,
        fontSize: cs.fontSize, fontWeight: cs.fontWeight, lineHeight: cs.lineHeight,
        padding: cs.padding, margin: cs.margin, border: cs.border, borderRadius: cs.borderRadius,
        boxShadow: cs.boxShadow === "none" ? "" : cs.boxShadow, overflow: cs.overflow,
        gap: cs.gap, flexDirection: cs.flexDirection, gridTemplateColumns: cs.gridTemplateColumns,
        width: Math.round(rect.width), height: Math.round(rect.height), zIndex: cs.zIndex,
        text: round(el.innerText).slice(0, 120)
      };
    };
    const counts = {};
    for (const el of document.querySelectorAll("*")) {
      const tag = el.tagName.toLowerCase();
      counts[tag] = (counts[tag] || 0) + 1;
    }
    const styles = {};
    for (const sel of selectors) {
      const el = document.querySelector(sel);
      styles[sel] = pick(el);
    }
    const root = document.querySelector(".admin-layout-content, main, #app") || document.body;
    const outline = [];
    const walk = (el, depth) => {
      if (!el || depth > 5 || outline.length >= 400) return;
      const cls = typeof el.className === "string" ? el.className.replace(/\s+/g, " ").trim().split(" ").filter(Boolean).slice(0, 3).join(".") : "";
      outline.push(`${"  ".repeat(depth)}${el.tagName.toLowerCase()}${cls ? "." + cls : ""}`);
      for (const child of el.children) walk(child, depth + 1);
    };
    walk(root, 0);
    return {
      title: document.title,
      url: location.href,
      bodyClass: document.body.className,
      counts,
      styles,
      domOutline: outline,
      textSample: round(document.body.innerText).slice(0, 600)
    };
  }, STYLE_SELECTORS);
}

async function login(page) {
  await page.goto(`${base}/`, { waitUntil: "domcontentloaded", timeout: 30000 });
  await page.waitForTimeout(700);
  const loginPath = page.url().includes("#/login") || /\/login(\?|$)/.test(page.url());
  if (loginPath || (await page.locator("#name, input[type='text']:visible").count())) {
    const nameInput = page.locator("#name, input[type='text']:visible").first();
    const passInput = page.locator("#password, input[type='password']:visible").first();
    await nameInput.waitFor({ state: "visible", timeout: 20000 }).catch(() => {});
    await nameInput.fill(user).catch(() => {});
    await passInput.fill(pass).catch(() => {});
    const submit = page.locator("button.login, button[type='submit'], button.ant-btn-primary").first();
    if (await submit.count()) await submit.click({ timeout: 5000 }).catch(() => {});
    else await page.keyboard.press("Enter");
    await page.waitForTimeout(2500);
    await page.waitForFunction(() => !location.href.includes("/login"), null, { timeout: 12000 }).catch(() => {});
    await page.waitForTimeout(800);
  }
  if (projectName) {
    const projectOption = page.locator(`text=${projectName}`).first();
    if (await projectOption.count()) {
      await projectOption.click({ timeout: 4000 }).catch(() => {});
      await page.waitForTimeout(900);
      const confirm = page.locator("button:has-text('确定'), button:has-text('进入'), button:has-text('Confirm'), button:has-text('OK'), button.ant-btn-primary").last();
      if (await confirm.count()) await confirm.click({ timeout: 3000 }).catch(() => {});
      await page.waitForTimeout(1500);
    }
  }
  await page.waitForTimeout(800);
  const isHash = page.url().includes("#/");
  return { isHash };
}

const matrix = JSON.parse(await readFile(matrixPath, "utf8"));
const routeSet = new Set();
for (const entry of matrix.routes || []) {
  const p = entry.routePath;
  if (!p || typeof p !== "string" || !p.startsWith("/")) continue;
  if (entry.registered === false) continue;
  routeSet.add(p.split("?")[0]);
}
if (args.routesAll) {
  // keep all unique paths
} else if (args.routes?.length) {
  for (const r of args.routes) routeSet.add(r);
}
let routes = [...routeSet].sort();
if (limit > 0) routes = routes.slice(0, limit);

await mkdir(path.join(outDir, "screenshots"), { recursive: true });
await mkdir(path.join(baselineRoot, label), { recursive: true });
let browser, context, page;
let isHash = false;
let authState;
let isClosedError = (error) => /closed|crashed|Target page/i.test(String(error?.message || error));

async function launchPage(useAuth) {
  if (browser) await browser.close().catch(() => {});
  browser = await chromium.launch({ headless, channel: args.channel ? String(args.channel) : "msedge", args: ["--no-sandbox", "--disable-dev-shm-usage"] });
  context = await browser.newContext({ viewport: { width: 1440, height: 900 }, locale: "zh-CN", deviceScaleFactor: 1, storageState: useAuth && authState ? authState : undefined });
  page = await context.newPage();
  page.setDefaultTimeout(timeout);
  return page;
}

const result = { generatedAt: new Date().toISOString(), label, target, base, projectName, viewports: args.viewports, routes: {} };
try {
  await launchPage(false);
  const loginInfo = await login(page);
  isHash = loginInfo.isHash;
  result.hashRouter = isHash;
  const buildUrl = (route) => (isHash ? `${base}/#${route}` : `${base}${route}`);
  authState = await context.storageState();
  await writeFile(path.join(outDir, "auth-state.json"), JSON.stringify(authState, null, 2));
  let capturedSinceLaunch = 0;
  for (const viewport of viewportList()) {
    await page.setViewportSize({ width: viewport.width, height: viewport.height });
    for (const route of routes) {
      if (capturedSinceLaunch >= 35) {
        await launchPage(true);
        await page.setViewportSize({ width: viewport.width, height: viewport.height });
        capturedSinceLaunch = 0;
      }
      const entry = result.routes[route] || (result.routes[route] = { viewports: {} });
      const slug = slugOf(route);
      const shotDir = path.join(baselineRoot, label, slug);
      const shot = path.join(shotDir, `${viewport.name}.png`);
      const legacyShot = path.join(outDir, "screenshots", `${slug}_${viewport.name}.png`);
      for (let attempt = 0; attempt < 2; attempt++) {
        try {
          await page.goto(buildUrl(route), { waitUntil: "domcontentloaded", timeout });
          await page.waitForTimeout(settleWait);
          if (!args["no-screenshots"]) {
            await mkdir(shotDir, { recursive: true });
            await page.screenshot({ path: shot, fullPage: false });
            await page.screenshot({ path: legacyShot, fullPage: false });
          }
          entry.url = page.url();
          entry.ok = true;
          entry.screenshots = entry.screenshots || {};
          entry.screenshots[viewport.name] = path.relative(process.cwd(), shot);
          entry.screenshot = path.relative(process.cwd(), shot);
          entry.viewports[viewport.name] = await extractSignature(page);
          break;
        } catch (error) {
          entry.ok = false;
          entry.error = String(error?.message || error);
          if (attempt === 0 && isClosedError(error)) {
            await launchPage(true);
            await page.setViewportSize({ width: viewport.width, height: viewport.height });
            capturedSinceLaunch = 0;
            continue;
          }
        }
      }
      capturedSinceLaunch++;
      console.log(`[${label}] ${viewport.name} ${route} ${entry.ok ? "ok" : "fail"}`);
    }
  }
} finally {
  if (browser) await browser.close().catch(() => {});
}

await writeFile(path.join(outDir, "matrix.json"), JSON.stringify(result, null, 2));
const canonicalMatrix = path.resolve(`docs/alignment/${label}-visual-matrix.json`);
await writeFile(canonicalMatrix, JSON.stringify(result, null, 2));
console.log(`Saved ${path.relative(process.cwd(), path.join(outDir, "matrix.json"))} and ${path.relative(process.cwd(), canonicalMatrix)} (${Object.keys(result.routes).length} routes)`);
