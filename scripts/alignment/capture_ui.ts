#!/usr/bin/env bun
/**
 * Read-only UI baseline capture for the demo site (hash router) or the local
 * build (history router). Captures shell geometry, page text, controls, API
 * catalog entries and screenshots. Credentials are read only from env vars.
 *
 * Usage:
 *   ISM_DEMO_URL=... ISM_DEMO_USER=... ISM_DEMO_PASSWORD=... \
 *     bun ../scripts/alignment/capture_ui.ts demo [routeLimit]
 *   bun ../scripts/alignment/capture_ui.ts current [baseUrl] [routeLimit]
 */
import fs from "node:fs";
import path from "node:path";
import { createHash } from "node:crypto";
import { chromium } from "@playwright/test";

const ROOT = path.resolve(import.meta.dir, "../..");
const mode = process.argv[2] === "current" ? "current" : "demo";
const limit = Number(mode === "current" ? process.argv[4] || process.env.UI_ROUTE_LIMIT || 0 : process.argv[3] || process.env.UI_ROUTE_LIMIT || 0);
const OUT = path.join(ROOT, "docs/alignment/ui", mode);
const SHOTS = path.join(OUT, "screenshots");
const ROUTE_DIR = path.join(OUT, "routes");
fs.mkdirSync(SHOTS, { recursive: true });
fs.mkdirSync(ROUTE_DIR, { recursive: true });

const executablePath =
  process.env.PLAYWRIGHT_CHROMIUM_EXECUTABLE ||
  path.join(process.env.HOME || "", "Library/Caches/ms-playwright/chromium-1260/chrome-mac-arm64/Google Chrome for Testing.app/Contents/MacOS/Google Chrome for Testing");

function flattenMenu(nodes: any[], parent = ""): any[] {
  const out: any[] = [];
  for (const n of nodes || []) {
    const r = n.router || n.path || n.key || "";
    if (n.children && n.children.length) out.push(...flattenMenu(n.children, r));
    else if (r) out.push({ router: r, parent, meta: n.meta || {} });
  }
  return out;
}

function routeList(): string[] {
  const extracted = JSON.parse(fs.readFileSync(path.join(ROOT, "docs/alignment/baseline/demo/extracted/routes.json"), "utf8"));
  const paths: string[] = extracted.uniquePaths || [];
  return paths
    .filter((p: string) => p !== "/login" && p !== "/loginPhone")
    .map((p: string) => p.replace(/:[A-Za-z0-9_]+/g, "1"));
}

function safeName(route: string): string {
  return route.replace(/^\//, "").replace(/[^A-Za-z0-9]+/g, "_") || "root";
}

async function captureShell(page: any) {
  return page.evaluate(() => {
    const q = (sel: string) => document.querySelector(sel) as HTMLElement | null;
    const pick = (...sels: string[]) => {
      for (const s of sels) {
        const el = q(s);
        if (el) return el;
      }
      return null;
    };
    const rect = (el: Element | null) => {
      if (!el) return null;
      const r = el.getBoundingClientRect();
      return { x: Math.round(r.x), y: Math.round(r.y), w: Math.round(r.width), h: Math.round(r.height) };
    };
    const cs = (el: Element | null) => (el ? getComputedStyle(el) : null);
    const sider = pick(".ant-layout-sider.side-menu", ".ant-layout-sider", "aside");
    const header = pick(".ant-layout-header.admin-header", ".admin-header", ".ant-layout-header", "header");
    const content = pick(".admin-layout-content", ".ant-layout-content", "main");
    const body = document.body;
    const footer = [...document.querySelectorAll("footer,.ant-layout-footer")].map((e) => (e as HTMLElement).innerText).join("\n");
    const menuEls = [...document.querySelectorAll(".ant-menu")].filter((e) => (e as HTMLElement).innerText.trim().length > 0);
    const menuEl = menuEls.sort((a, b) => (b as HTMLElement).innerText.length - (a as HTMLElement).innerText.length)[0] || null;
    const menuItems = [...document.querySelectorAll(".ant-menu-item, .ant-menu-submenu-title")]
      .filter((el) => {
        const r = el.getBoundingClientRect();
        return r.width > 0 && r.height > 0;
      })
      .map((el) => {
        const icon = el.querySelector("[aria-label], .anticon, svg");
        return {
          text: ((el as HTMLElement).innerText || "").trim(),
          router: el.getAttribute("data-menu-id") || el.getAttribute("data-submenu-id") || "",
          level: ((el.getAttribute("style") || "").match(/padding-left:\s*(\d+)/) || [])[1] || "",
          icon: icon ? (icon.getAttribute("aria-label") || icon.getAttribute("class") || icon.tagName) : ""
        };
      })
      .filter((x) => x.text);
    return {
      url: location.href,
      title: document.title,
      scrollY: window.scrollY,
      bodyBg: cs(body)?.backgroundColor,
      bodyFontSize: cs(body)?.fontSize,
      bodyColor: cs(body)?.color,
      sider: rect(sider),
      siderBg: cs(sider)?.backgroundColor,
      header: rect(header),
      headerBg: cs(header)?.backgroundColor,
      headerText: header?.innerText || "",
      content: rect(content),
      contentBg: cs(content)?.backgroundColor,
      footer,
      menuText: menuItems.map((item) => item.text).join("\n"),
      menuItems,
      menuHtml: (menuEl?.outerHTML || "").slice(0, 20000),
      brandTitle: q(".ism-logo")?.innerText || q(".logo")?.innerText || (sider?.innerText || "").split("\n")[0] || "",
      hasAssistant: Boolean(q(".ai-help-chat") || q(".ism-assistant")),
      assistantText: (q(".ai-help-chat")?.innerText || "").slice(0, 1000)
    };
  });
}

async function capturePage(page: any) {
  return page.evaluate(() => {
    const txt = (el: Element | null) => (el ? ((el as HTMLElement).innerText || "").trim() : "");
    const root =
      document.querySelector(".admin-layout-content") ||
      document.querySelector(".ant-layout-content") ||
      document.querySelector(".ism-content") ||
      document.body;
    const isVisible = (el: Element) => {
      const h = el as HTMLElement;
      const s = getComputedStyle(h);
      if (s.display === "none" || s.visibility === "hidden" || parseFloat(s.opacity || "1") === 0) return false;
      if (h.offsetParent === null && s.position !== "fixed") return false;
      const r = h.getBoundingClientRect();
      return r.width > 0 && r.height > 0;
    };
    const all = (sel: string) => [...root.querySelectorAll(sel)].filter(isVisible);
    const controls = {
      buttons: all("button").map((e) => txt(e)).filter(Boolean),
      inputs: all("input,textarea").map((e) => {
        const el = e as HTMLInputElement;
        return { placeholder: el.placeholder || "", type: el.type || "", label: el.getAttribute("aria-label") || "" };
      }),
      labels: all("label,.ant-form-item-label").map((e) => txt(e)).filter(Boolean),
      tableHeaders: all("th").map((e) => txt(e)).filter(Boolean),
      tabs: all(".ant-tabs-tab,.ant-segmented-item").map((e) => txt(e)).filter(Boolean),
      selects: all(".ant-select-selection-placeholder").map((e) => txt(e)).filter(Boolean),
      emptyText: all(".ant-empty-description").map((e) => txt(e)).filter(Boolean)
    };
    return {
      visibleText: txt(root).slice(0, 12000),
      controls,
      keyDomClasses: [...new Set([...root.querySelectorAll("*")].slice(0, 800).map((e) => e.className).filter((c) => typeof c === "string" && c))].slice(0, 120),
      styleTokens: (() => {
        const out: Record<string, string | undefined> = {};
        for (const sel of ["body", ".ant-btn-primary", ".ant-table-thead > tr > th", ".ant-input", ".ant-card"]) {
          const el =
            sel === "body"
              ? document.body
              : [...document.querySelectorAll(sel)].find((candidate) => isVisible(candidate));
          if (!el) continue;
          const s = getComputedStyle(el);
          out[sel] = [s.color, s.backgroundColor, s.fontSize, s.borderRadius, s.height].join(" | ");
        }
        return out;
      })()
    };
  });
}

async function main() {
  if (mode === "demo") {
    if (!process.env.ISM_DEMO_URL || !process.env.ISM_DEMO_USER || !process.env.ISM_DEMO_PASSWORD) {
      throw new Error("ISM_DEMO_URL, ISM_DEMO_USER and ISM_DEMO_PASSWORD are required for demo capture");
    }
  }
  const base = mode === "demo" ? process.env.ISM_DEMO_URL!.replace(/\/$/, "") : (process.argv[3] || process.env.ISM_CURRENT_URL || "http://127.0.0.1:4173").replace(/\/$/, "");
  const browser = await chromium.launch({ headless: true, executablePath, args: ["--no-sandbox"] });
  const context = await browser.newContext({ viewport: { width: 1440, height: 900 } });
  const page = await context.newPage();
  const curToken = process.env.ISM_CURRENT_TOKEN || "";
  if (mode === "current" && curToken) {
    await page.addInitScript((t: string) => {
      try {
        localStorage.setItem("ism-token", t);
        localStorage.setItem("ism-project", localStorage.getItem("ism-project") || "");
      } catch {}
    }, curToken);
  }
  const apiCatalog: Record<string, any> = {};
  const attachApiCatalog = (targetPage: any) => {
    targetPage.on("response", async (res: any) => {
      try {
        const req = res.request();
        if (req.resourceType() !== "xhr" && req.resourceType() !== "fetch") return;
        const url = new URL(res.url());
        if (url.pathname.startsWith("/static/") || url.pathname.includes("sockjs")) return;
        const key = `${req.method()} ${url.pathname}`;
        if (!apiCatalog[key]) {
          let fields: string[] = [];
          try {
            const body = req.postDataJSON();
            if (body && typeof body === "object") fields = Object.keys(body);
          } catch {}
          let responseKeys: string[] = [];
          try {
            const json = await res.json();
            if (json && typeof json === "object") responseKeys = Object.keys(json).slice(0, 20);
          } catch {}
          apiCatalog[key] = { method: req.method(), path: url.pathname, fields, responseKeys, sampleStatus: res.status() };
        }
      } catch {}
    });
  };
  attachApiCatalog(page);

  await page.goto(base + "/", { waitUntil: "domcontentloaded", timeout: 60000 });
  await page.waitForTimeout(4000);
  if (mode === "demo") {
    const inputs = page.locator("input");
    await inputs.nth(0).fill(process.env.ISM_DEMO_USER!);
    await inputs.nth(1).fill(process.env.ISM_DEMO_PASSWORD!);
    await page.getByText("登 录", { exact: true }).click().catch(async () => page.locator("button").first().click());
    await page.waitForTimeout(4500);
    // Select the first project card so project-scoped pages load with real baseline data.
    const project = page.locator(".project-card, .project-list-item, .project-item").first();
    if (await project.count()) {
      await project.click().catch(() => {});
      await page.waitForTimeout(3000);
    }
    await page.evaluate(() => window.scrollTo(0, 0));
  } else {
    let token = process.env.ISM_CURRENT_TOKEN || "";
    let user: any = null;
    let roles: any[] = [];
    let permissions: any[] = [];
    if (process.env.ISM_CURRENT_USER && process.env.ISM_CURRENT_PASSWORD) {
      const md5Password = createHash("md5").update(process.env.ISM_CURRENT_PASSWORD).digest("hex");
      const login = await page.request.post(base + "/login", {
        data: { Username: process.env.ISM_CURRENT_USER, password: md5Password, appid: "" }
      });
      const payload = await login.json().catch(() => ({}));
      const auth = payload?.data || payload || {};
      token = auth.token || token;
      user = auth.user || null;
      roles = Array.isArray(auth.roles) ? auth.roles : [];
      permissions = Array.isArray(auth.permissions) ? auth.permissions : [];
    }
    if (token) {
      await page.evaluate((auth: any) => {
        localStorage.setItem("ism-token", auth.token);
        if (auth.user) localStorage.setItem("ism-user", JSON.stringify(auth.user));
        localStorage.setItem("ism-roles", JSON.stringify(auth.roles || []));
        localStorage.setItem("ism-permissions", JSON.stringify(auth.permissions || []));
        if (auth.user?.ProjectUUID) localStorage.setItem("ism-project", auth.user.ProjectUUID);
      }, { token, user, roles, permissions });
      await page.goto(base + "/dashboard", { waitUntil: "domcontentloaded", timeout: 60000 }).catch(() => {});
      await page.waitForTimeout(2500);
    }
  }
  if (mode === "current") {
    await page.goto(base + "/dashboard", { waitUntil: "domcontentloaded", timeout: 60000 }).catch(() => {});
    await page.waitForTimeout(2000);
    const project = page.locator(".project-card, .project-list-item, .project-item").first();
    if (await project.count()) {
      await project.click().catch(() => {});
      await page.waitForTimeout(2000);
    }
  }
  await page.evaluate(() => window.scrollTo(0, 0));
  await page.waitForTimeout(1000);
  const shell = await captureShell(page);
  fs.writeFileSync(path.join(OUT, "shell.json"), JSON.stringify(shell, null, 2));

  const routes = routeList();
  const selected = limit > 0 ? routes.slice(0, limit) : routes;
  const index: any[] = [];
  const waitMs = Number(process.env.UI_WAIT_MS || 700);
  async function captureOne(workerPage: any, route: string, i: number) {
    try {
      if (mode === "demo") {
        // Navigate inside the running SPA so the selected project & session stay alive.
        const pushed = await page.evaluate(async (target: string) => {
          let root: any = null;
          for (const el of Array.from(document.querySelectorAll("*"))) {
            if ((el as any).__vue__) {
              root = (el as any).__vue__;
              break;
            }
          }
          const router = root && root.$router;
          if (!router) return { ok: false, reason: "router-missing" };
          try {
            const nav = router.push(target).catch(() => undefined);
            await Promise.race([nav, new Promise((resolve) => setTimeout(resolve, 1500))]);
            return { ok: true };
          } catch (err) {
            return { ok: false, reason: String((err as any)?.message || err) };
          }
        }, route);
        if (!pushed.ok) {
          await workerPage.goto(`${base}/#${route}`, { waitUntil: "domcontentloaded", timeout: 60000 });
        }
        await workerPage.waitForTimeout(1800);
        await workerPage.evaluate(() => window.scrollTo(0, 0));
        await workerPage.waitForTimeout(200);
      } else {
        await workerPage.goto(`${base}${route}`, { waitUntil: "domcontentloaded", timeout: 60000 });
        await workerPage.waitForTimeout(waitMs);
        await workerPage.evaluate(() => window.scrollTo(0, 0));
      }
      const data = {
        route,
        url: workerPage.url(),
        title: await workerPage.title(),
        capturedAt: new Date().toISOString(),
        page: await capturePage(workerPage)
      };
      fs.writeFileSync(path.join(ROUTE_DIR, `${safeName(route)}.json`), JSON.stringify(data, null, 2));
      await workerPage.screenshot({ path: path.join(SHOTS, `${safeName(route)}.png`), fullPage: false }).catch(() => {});
      index[i] = { route, title: data.title, textLength: data.page.visibleText.length, buttonCount: data.page.controls.buttons.length };
    } catch (err) {
      const message = err instanceof Error ? err.message : String(err);
      index[i] = { route, error: message.slice(0, 300) };
      fs.writeFileSync(path.join(ROUTE_DIR, `${safeName(route)}.json`), JSON.stringify({ route, error: message }, null, 2));
    }
    if ((i + 1) % 10 === 0) console.log(`[capture:${mode}] ${i + 1}/${selected.length} ${route}`);
  }
  if (mode === "current") {
    const concurrency = Math.max(1, Number(process.env.UI_CONCURRENCY || 4));
    const workerPages = [];
    for (let w = 0; w < concurrency; w++) {
      const wp = await context.newPage();
      attachApiCatalog(wp);
      workerPages.push(wp);
    }
    let nextIndex = 0;
    await Promise.all(workerPages.map(async (wp: any) => {
      for (;;) {
        const i = nextIndex++;
        if (i >= selected.length) break;
        await captureOne(wp, selected[i], i);
      }
    }));
    await Promise.all(workerPages.map((wp: any) => wp.close().catch(() => {})));
  } else {
    for (let i = 0; i < selected.length; i++) {
      await captureOne(page, selected[i], i);
    }
  }
  fs.writeFileSync(path.join(OUT, "index.json"), JSON.stringify({ mode, base, capturedAt: new Date().toISOString(), shell, routes: index }, null, 2));
  fs.writeFileSync(path.join(OUT, "api-catalog.json"), JSON.stringify(apiCatalog, null, 2));
  console.log(`[capture:${mode}] done ${index.length} routes, ${Object.keys(apiCatalog).length} API endpoints`);
  await browser.close();
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
