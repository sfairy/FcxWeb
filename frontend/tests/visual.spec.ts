// Computed-style and visual baseline gate for key pages in the Vue 3 / antd v4 app.
// Guards that migrated external CSS loads without legacy Vue 2 scoped selectors and
// that core layout styles (body, header, sidebar, content) resolve to real values.
import { test, expect, type BrowserContext, type Page } from "@playwright/test";
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const TEST_DIR = path.dirname(fileURLToPath(import.meta.url));
const KEY_PAGES = [
  "/dashboard",
  "/DeviceModel/OPCUAModel",
  "/DeviceModel/ModbusModel",
  "/DeviceModel/OpcuaNodeid",
  "/FlowManager"
];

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

async function prepare(context: BrowserContext): Promise<Page> {
  await context.route("**/*", async (route) => {
    const req = route.request();
    const url = new URL(req.url());
    const rt = req.resourceType();
    if (
      url.pathname.startsWith("/assets/") ||
      url.pathname.startsWith("/static/") ||
      ["document", "script", "stylesheet", "image", "font", "media"].includes(rt) ||
      /\.(js|css|png|jpg|svg|woff2?|ttf|ico|json)$/.test(url.pathname)
    ) {
      return route.continue();
    }
    return route.fulfill({
      status: 200,
      contentType: "application/json; charset=utf-8",
      body: JSON.stringify(MOCK_RESPONSE)
    });
  });
  const page = await context.newPage();
  await page.addInitScript(() => {
    try {
      localStorage.setItem("ism-token", "visual-test-token");
      localStorage.setItem("ism-project", "visual-test-project");
      localStorage.setItem("ism-locale", "zh");
    } catch {
      // ignore storage errors
    }
    document.cookie = "Authorization=visual-test-token; path=/";
  });
  return page;
}

test.describe("upgraded frontend visual baseline", () => {
  test("key pages computed styles + legacy scoped CSS cleared + snapshots", async ({ context }, testInfo) => {
    test.setTimeout(180000);
    const page = await prepare(context);
    const errors: string[] = [];
    page.on("pageerror", (e) => errors.push(e.message));
    const outDir = testInfo.outputPath("visual");
    fs.mkdirSync(outDir, { recursive: true });

    for (const routePath of KEY_PAGES) {
      const response = await page.goto(routePath, { waitUntil: "networkidle", timeout: 30000 });
      expect(response && response.ok(), `${routePath} HTTP status`).toBeTruthy();
      await page.waitForFunction(
        () => {
          const app = document.querySelector("#app");
          return Boolean(app && app instanceof HTMLElement && app.innerText && app.innerText.trim().length > 0);
        },
        { timeout: 15000 }
      );
      await page.waitForTimeout(250);

      const metrics = await page.evaluate(() => {
        const body = getComputedStyle(document.body);
        const headerEl = document.querySelector(".ant-layout-header");
        const menuEl = document.querySelector(".ant-menu");
        const appEl = document.querySelector("#app");
        let legacyScoped = 0;
        let rules = 0;
        for (const sheet of Array.from(document.styleSheets)) {
          try {
            const cssRules = sheet.cssRules || [];
            rules += cssRules.length;
            for (const r of Array.from(cssRules)) {
              if ((r.cssText || "").includes("data-v-")) legacyScoped += 1;
            }
          } catch {
            // cross-origin stylesheet access can fail
          }
        }
        return {
          rules,
          legacyScoped,
          bodyBg: body.backgroundColor,
          bodyColor: body.color,
          fontSize: body.fontSize,
          headerH: headerEl ? headerEl.getBoundingClientRect().height : 0,
          menuW: menuEl ? menuEl.getBoundingClientRect().width : 0,
          menuDisplay: menuEl ? getComputedStyle(menuEl).display : "",
          appH: appEl ? appEl.getBoundingClientRect().height : 0,
          contentH: (document.querySelector(".ant-layout-content") || menuEl)?.getBoundingClientRect().height || 0
        };
      });

      expect(metrics.rules, `${routePath} CSS rules`).toBeGreaterThan(100);
      expect(metrics.legacyScoped, `${routePath} legacy scoped selectors`).toBe(0);
      expect(metrics.bodyBg).toBe("rgb(240, 242, 245)");
      expect(metrics.fontSize).toBe("14px");
      expect(metrics.appH).toBeGreaterThan(500);
      if (routePath !== "/login") {
        expect(metrics.headerH, `${routePath} header height`).toBeGreaterThanOrEqual(48);
        expect(metrics.headerH, `${routePath} header height`).toBeLessThanOrEqual(72);
        expect(metrics.menuW, `${routePath} sidebar width`).toBeGreaterThanOrEqual(180);
        expect(metrics.menuW, `${routePath} sidebar width`).toBeLessThanOrEqual(260);
        expect(metrics.menuDisplay).not.toBe("none");
        expect(metrics.contentH, `${routePath} content height`).toBeGreaterThan(100);
      }

      const safeName = routePath.replace(/[^A-Za-z0-9]+/g, "_").replace(/^_+|_+$/g, "");
      await page.screenshot({ path: path.join(outDir, `${safeName}.png`) });
      await expect(page).toHaveScreenshot(`${safeName}.png`, {
        animations: "disabled",
        maxDiffPixelRatio: 0.08
      });
    }
    expect(errors, errors.join("\n")).toEqual([]);
  });
});
