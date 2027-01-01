// Route-level Playwright smoke suite for the upgraded frontend.
// Covers all menu routes from UiRoutes.json + public/hidden routes:
// - page renders non-empty DOM under the real router (not redirected to login/404)
// - no naked i18n keys visible in rendered text
// - stylesheets loaded
// - no uncaught page errors or console errors; captures a screenshot per route.
import { test, expect, type BrowserContext, type Page } from "@playwright/test";
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const TEST_DIR = path.dirname(fileURLToPath(import.meta.url));
const uiRoutes = JSON.parse(
  fs.readFileSync(path.join(TEST_DIR, "../src/config/UiRoutes.json"), "utf8")
) as Array<{ path?: string }>;
const menuPaths = uiRoutes.map((r) => r.path).filter((p): p is string => Boolean(p));
const extraPaths = ["/login", "/license", "/403", "/404"];
const allPaths = Array.from(new Set([...menuPaths, ...extraPaths]));

function parseLocaleObject(text: string): Record<string, unknown> {
  const start = text.indexOf("{");
  const end = text.lastIndexOf("}");
  return JSON.parse(text.slice(start, end + 1)) as Record<string, unknown>;
}
const zhText = fs.readFileSync(path.join(TEST_DIR, "../src/locales/Zh.ts"), "utf8");
const enText = fs.readFileSync(path.join(TEST_DIR, "../src/locales/En.ts"), "utf8");
const namespaces = Array.from(
  new Set([
    ...Object.keys(parseLocaleObject(zhText)).filter((k) => {
      const value = parseLocaleObject(zhText)[k];
      return value && typeof value === "object";
    }),
    ...Object.keys(parseLocaleObject(enText)).filter((k) => {
      const value = parseLocaleObject(enText)[k];
      return value && typeof value === "object";
    })
  ])
);
const nakedKeyRe = new RegExp(`(?:^|[\\s>])((?:${namespaces.join("|")})\\.[A-Za-z0-9_]+(?:\\.[A-Za-z0-9_]+)*)`);

const MOCK_RESPONSE = {
  code: 0,
  Code: 0,
  status: 0,
  msg: "ok",
  message: "ok",
  data: { list: [], total: 0, count: 0, records: [], items: [], result: [], mibs: [], fields: [] },
  list: [],
  total: 0,
  count: 0,
  records: [],
  result: [],
  Result: [],
  rows: [],
  mibs: []
};

async function installApiMocks(context: BrowserContext): Promise<void> {
  await context.route("**/*", async (route) => {
    const req = route.request();
    const url = new URL(req.url());
    const rt = req.resourceType();
    if (
      url.pathname.startsWith("/assets/") ||
      url.pathname.startsWith("/static/") ||
      url.pathname.startsWith("/css/") ||
      url.pathname.startsWith("/js/") ||
      url.pathname.startsWith("/img/") ||
      url.pathname.startsWith("/fonts/") ||
      ["document", "script", "stylesheet", "image", "font", "media"].includes(rt)
    ) {
      return route.continue();
    }
    if (/\.(js|css|png|jpg|svg|woff2?|ttf|ico|json)$/.test(url.pathname)) {
      return route.continue();
    }
    return route.fulfill({
      status: 200,
      contentType: "application/json; charset=utf-8",
      body: JSON.stringify(MOCK_RESPONSE)
    });
  });
}

async function preparePage(context: BrowserContext): Promise<Page> {
  await installApiMocks(context);
  const page = await context.newPage();
  await page.addInitScript(() => {
    try {
      localStorage.setItem("ism-token", "playwright-test-token");
      localStorage.setItem("ism-project", "playwright-test-project");
      localStorage.setItem("ism-locale", "zh");
    } catch {
      // ignore storage errors
    }
    document.cookie = "Authorization=playwright-test-token; path=/";
  });
  return page;
}

test.describe("upgraded frontend routes", () => {
  test("all menu routes + hidden/public routes render cleanly", async ({ context }, testInfo) => {
    test.setTimeout(420000);
    testInfo.setTimeout(420000);
    const page = await preparePage(context);
    const failures: string[] = [];
    const consoleErrors: string[] = [];
    let activeRoute = "";
    page.on("pageerror", (err) => {
      failures.push(`${activeRoute}: pageerror ${err.message}`);
    });
    page.on("console", (msg) => {
      if (msg.type() === "error") consoleErrors.push(`${activeRoute}: ${msg.text()}`);
    });

    const screenDir = testInfo.outputPath("screens");
    fs.mkdirSync(screenDir, { recursive: true });

    for (const routePath of allPaths) {
      activeRoute = routePath;
      const expectedPublic = ["/login", "/license", "/403", "/404"].includes(routePath);
      try {
        const response = await page.goto(routePath, { waitUntil: "domcontentloaded", timeout: 30000 });
        expect(response && response.ok(), `${routePath} HTTP status`).toBeTruthy();
        await page.waitForFunction(
          () => {
            const app = document.querySelector("#app");
            return Boolean(app && app instanceof HTMLElement && app.innerText && app.innerText.trim().length > 0);
          },
          { timeout: 15000 }
        );
        await page.waitForTimeout(150);
        const currentUrl = new URL(page.url());
        if (!expectedPublic) {
          const expectedPath = routePath === "/root" ? "/dashboard" : routePath;
          expect(currentUrl.pathname, `${routePath} redirected unexpectedly to ${currentUrl.pathname}`).toBe(expectedPath);
        }
        if (!["/403", "/404", "/license"].includes(routePath)) {
          expect(currentUrl.pathname, `${routePath} hit 404`).not.toBe("/404");
        }
        const text = await page.evaluate(() => {
          const app = document.querySelector("#app");
          return app instanceof HTMLElement ? app.innerText || "" : "";
        });
        const naked = text.match(nakedKeyRe);
        expect(naked && naked[1], `${routePath} naked i18n key`).toBeFalsy();
        const cssStats = await page.evaluate(() => {
          const sheets = Array.from(document.styleSheets);
          let rules = 0;
          let links = 0;
          for (const s of sheets) {
            try {
              rules += (s.cssRules && s.cssRules.length) || 0;
            } catch {
              // cross-origin stylesheet access can fail
            }
            if (s.href) links += 1;
          }
          return { sheets: sheets.length, rules, links };
        });
        expect(cssStats.sheets, `${routePath} stylesheets`).toBeGreaterThan(0);
        expect(cssStats.rules, `${routePath} CSS rules`).toBeGreaterThan(0);
        const safeName =
          routePath === "/" ? "root" : routePath.replace(/[^A-Za-z0-9]+/g, "_").replace(/^_+|_+$/g, "");
        await page.screenshot({ path: path.join(screenDir, `${safeName}.png`) });
      } catch (err) {
        failures.push(`${routePath}: ${err instanceof Error ? err.message : String(err)}`);
      }
    }

    expect(consoleErrors, consoleErrors.slice(0, 20).join("\n")).toEqual([]);
    expect(failures, failures.join("\n")).toEqual([]);
  });
});
