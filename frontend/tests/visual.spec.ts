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
  "/FlowManager",
  "/VideoManager/GB28281List",
  "/Real-timeAlarm"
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
    if (!["127.0.0.1", "localhost"].includes(url.hostname)) {
      return route.fulfill({
        status: 200,
        contentType: rt === "document" ? "text/html; charset=utf-8" : "text/plain; charset=utf-8",
        body: ""
      });
    }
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
          if (!app || !(app instanceof HTMLElement)) return false;
          const text = (app.innerText || "").trim();
          return text.length > 0 || app.querySelector("iframe, canvas, video") !== null;
        },
        undefined,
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
          contentTop: (document.querySelector(".ant-layout-content") || menuEl)?.getBoundingClientRect().top || 0,
          contentH: (document.querySelector(".ant-layout-content") || menuEl)?.getBoundingClientRect().height || 0,
          title: document.title,
          footer: [...document.querySelectorAll("footer,.ant-layout-footer")].map((e) => (e as HTMLElement).innerText).join(""),
          hasAssistant: Boolean(document.querySelector(".ism-assistant")),
          hasSettingTrigger: Boolean(document.querySelector(".ism-header__action")),
          menuText: menuEl ? (menuEl as HTMLElement).innerText : ""
        };
      });

      expect(metrics.rules, `${routePath} CSS rules`).toBeGreaterThan(100);
      expect(metrics.legacyScoped, `${routePath} legacy scoped selectors`).toBe(0);
      expect(metrics.bodyBg).toBe("rgb(255, 255, 255)");
      expect(metrics.fontSize).toBe("14px");
      expect(metrics.appH).toBeGreaterThan(500);
      if (routePath !== "/login") {
        expect(metrics.headerH, `${routePath} header height`).toBe(50);
        expect(metrics.menuW, `${routePath} sidebar width`).toBe(256);
        expect(metrics.menuDisplay).not.toBe("none");
        expect(metrics.contentTop, `${routePath} content top`).toBe(109);
        expect(metrics.contentH, `${routePath} content height`).toBeGreaterThan(100);
        expect(metrics.title, `${routePath} title prefix`).toMatch(/^ISM 组态监控软件(?: \| .+)?$/);
        expect(metrics.footer, `${routePath} footer`).toContain("阜阳宏连科技有限公司");
        expect(metrics.hasAssistant, `${routePath} assistant widget`).toBeTruthy();
        expect(metrics.hasSettingTrigger, `${routePath} setting trigger`).toBeTruthy();
        expect(metrics.menuText, `${routePath} menu content`).toContain("资源统计");
      }

      const safeName = routePath.replace(/[^A-Za-z0-9]+/g, "_").replace(/^_+|_+$/g, "");
      await page.screenshot({ path: path.join(outDir, `${safeName}.png`) });
      await expect(page).toHaveScreenshot(`${safeName}.png`, {
        animations: "disabled",
        maxDiffPixelRatio: 0.02
      });
    }
    expect(errors, errors.join("\n")).toEqual([]);
  });
});
