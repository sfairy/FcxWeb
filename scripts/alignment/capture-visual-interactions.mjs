#!/usr/bin/env bun
// Capture interaction-state screenshots (dropdown/modal/panel/tab/drawer) for demo and local,
// write docs/alignment/visual-interactions.json with element-level comparison results.
// Usage: bun scripts/alignment/capture-visual-interactions.mjs
import { chromium } from "playwright-core";
import { readFile, writeFile, mkdir } from "node:fs/promises";
import { existsSync } from "node:fs";
import path from "node:path";
import { PNG } from "pngjs";
import pixelmatch from "pixelmatch";

const defs = JSON.parse(await readFile("docs/alignment/visual-interactions.defs.json", "utf8"));
const outDir = path.resolve("docs/alignment/visual-baseline/interactions");
await mkdir(outDir, { recursive: true });

const targets = {
  demo: { base: "http://demo.ismctl.cn:8081", hash: true, auth: "docs/alignment/visual/demo/auth-state.json" },
  local: { base: "http://127.0.0.1:8082", hash: false, auth: "docs/alignment/visual/local/auth-state.json" }
};

function parseViewport(vp) {
  const [w, h] = String(vp || "1440x900").split("x").map(Number);
  return { width: w || 1440, height: h || 900 };
}

async function pixelDiff(aPath, bPath) {
  try {
    const a = PNG.sync.read(await readFile(aPath));
    const b = PNG.sync.read(await readFile(bPath));
    if (a.width !== b.width || a.height !== b.height) return { ratio: 1, sizeDelta: true };
    const diff = new PNG({ width: a.width, height: a.height });
    const mismatched = pixelmatch(a.data, b.data, diff.data, a.width, a.height, { threshold: 0.12, includeAA: false });
    return { ratio: Number((mismatched / (a.width * a.height)).toFixed(5)), width: a.width, height: a.height };
  } catch (error) {
    return { ratio: null, error: String(error?.message || error) };
  }
}

let browser;
const result = { generatedAt: new Date().toISOString(), scenarios: [], summary: { total: 0, pass: 0, visualDiff: 0, demoDifference: 0, sourceOnly: 0, fail: 0 } };

async function withPage(targetName, viewport, fn) {
  const target = targets[targetName];
  const viewportSize = parseViewport(viewport);
  browser = await chromium.launch({ headless: true, channel: "msedge", args: ["--no-sandbox", "--disable-dev-shm-usage"] });
  const context = await browser.newContext({
    viewport: viewportSize,
    locale: "zh-CN",
    deviceScaleFactor: 1,
    storageState: existsSync(target.auth) ? target.auth : undefined
  });
  const page = await context.newPage();
  page.setDefaultTimeout(12000);
  try {
    return await fn(page, target, viewportSize);
  } finally {
    await context.close().catch(() => {});
    await browser.close().catch(() => {});
  }
}

for (const scenario of defs.scenarios) {
  const item = {
    id: scenario.id,
    route: scenario.route,
    viewport: scenario.viewport,
    reason: scenario.reason || "",
    compareMode: scenario.compareMode || "shared",
    targets: {},
    expect: scenario.expect,
    status: "fail"
  };
  for (const targetName of scenario.targets) {
    const target = targets[targetName];
    if (!target) continue;
    const url = target.hash ? `${target.base}/#${scenario.route}` : `${target.base}${scenario.route}`;
    const targetResult = { url };
    try {
      await withPage(targetName, scenario.viewport, async (page, t) => {
        await page.goto(url, { waitUntil: "domcontentloaded", timeout: 30000 });
        await page.waitForTimeout(1100);
        for (const step of scenario.steps || []) {
          try {
            const loc = page.locator(step.selector).first();
            await loc.waitFor({ state: "visible", timeout: 5000 });
            await loc.click({ timeout: 5000 });
            await page.waitForTimeout(Number(step.wait || scenario.wait || 500));
          } catch (error) {
            targetResult.stepError = `${step.action} ${step.selector}: ${String(error?.message || error).slice(0, 160)}`;
          }
        }
        await page.waitForTimeout(250);
        const dir = path.join(outDir, targetName);
        await mkdir(dir, { recursive: true });
        const shot = path.join(dir, `${scenario.id}.png`);
        await page.screenshot({ path: shot });
        targetResult.screenshot = path.relative(process.cwd(), shot);
        targetResult.urlFinal = page.url();
        if (scenario.expect) {
          const expectLoc = page.locator(scenario.expect).first();
          const found = await expectLoc.count();
          targetResult.expectFound = found > 0 && (await expectLoc.isVisible().catch(() => false));
          if (targetResult.expectFound) {
            const rect = await expectLoc.boundingBox();
            targetResult.expectRect = rect ? { x: Math.round(rect.x), y: Math.round(rect.y), w: Math.round(rect.width), h: Math.round(rect.height) } : null;
            const elementPath = path.join(dir, `${scenario.id}_element.png`);
            await expectLoc.screenshot({ path: elementPath }).catch(() => {});
            if (existsSync(elementPath)) targetResult.elementScreenshot = path.relative(process.cwd(), elementPath);
          }
        }
      });
    } catch (error) {
      targetResult.fatalError = String(error?.message || error).slice(0, 300);
    }
    item.targets[targetName] = targetResult;
  }

  if (scenario.compareMode === "local-only") {
    const local = item.targets.local || {};
    item.status = local.expectFound ? (scenario.status || "demo-difference") : "fail";
    if (scenario.status === "source-only") item.compareMode = "source-only";
  } else {
    const d = item.targets.demo || {};
    const l = item.targets.local || {};
    if (!d.expectFound || !l.expectFound) {
      item.status = "fail";
    } else if (d.elementScreenshot && l.elementScreenshot) {
      const pixel = await pixelDiff(d.elementScreenshot, l.elementScreenshot);
      item.elementPixelRatio = pixel.ratio;
      item.status = pixel.ratio !== null && pixel.ratio <= 0.02 ? "pass" : "visual-diff";
    } else {
      const pixel = await pixelDiff(d.screenshot, l.screenshot);
      item.pixelRatio = pixel.ratio;
      item.status = pixel.ratio !== null && pixel.ratio <= 0.02 ? "pass" : "visual-diff";
    }
  }
  result.scenarios.push(item);
  result.summary.total++;
  if (item.status === "pass") result.summary.pass++;
  else if (item.status === "visual-diff") result.summary.visualDiff++;
  else if (item.status === "demo-difference") result.summary.demoDifference++;
  else if (item.status === "source-only") result.summary.sourceOnly++;
  else result.summary.fail++;
  console.log(`[interaction] ${scenario.id}: ${item.status}${item.elementPixelRatio !== undefined ? ` (pixel=${item.elementPixelRatio})` : ""}`);
}

await writeFile("docs/alignment/visual-interactions.json", JSON.stringify(result, null, 2));
console.log(JSON.stringify(result.summary));
if (result.summary.visualDiff > 0 || result.summary.fail > 0) process.exit(1);
