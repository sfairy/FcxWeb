#!/usr/bin/env bun
/**
 * Download the live demo frontend assets (app/vendor/CSS/149 chunks/static files)
 * and capture the authenticated menu tree. Credentials come only from env vars.
 */
import fs from "node:fs";
import path from "node:path";
import crypto from "node:crypto";

const ROOT = path.resolve(import.meta.dir, "../..");
const OUT = path.join(ROOT, "docs/alignment/baseline/demo");
const ASSETS = path.join(OUT, "assets");
const BASE = (process.env.ISM_DEMO_URL || "http://demo.ismctl.cn:8081").replace(/\/$/, "");
const USER = process.env.ISM_DEMO_USER || "";
const PASSWORD = process.env.ISM_DEMO_PASSWORD || "";
if (!USER || !PASSWORD) throw new Error("ISM_DEMO_USER and ISM_DEMO_PASSWORD are required");

const sha256 = (buf: Buffer) => crypto.createHash("sha256").update(buf).digest("hex");

function parseMaps(appJs: string): { js: Record<string, string>; css: Record<string, string> } {
  const maps: Record<string, string>[] = [];
  const re = /\{\s*(?:"chunk-[0-9a-f]{8}"\s*:\s*"[0-9a-f]{8}"\s*,?\s*)+\}/g;
  for (const m of appJs.matchAll(re)) {
    const obj: Record<string, string> = {};
    for (const pair of m[0].matchAll(/"?(chunk-[0-9a-f]{8})"?\s*:\s*"([0-9a-f]{8})"/g)) obj[pair[1]] = pair[2];
    if (Object.keys(obj).length > 100) maps.push(obj);
  }
  // JS map is the one whose hashes match runtime loaded JS chunk URLs; detect by suffix order:
  // in the bundle the css map appears first and js map second (both size ~149).
  const css = maps[0] || {};
  const js = maps[1] || maps[0] || {};
  return { js, css };
}

async function main() {
  fs.mkdirSync(ASSETS, { recursive: true });

  // 1. Login to capture menu and token (read-only; no demo writes are performed).
  const passwordMd5 = crypto.createHash("md5").update(PASSWORD).digest("hex");
  const loginRes = await fetch(`${BASE}/login`, {
    method: "POST",
    headers: { "Content-Type": "application/json;charset=UTF-8" },
    body: JSON.stringify({ Username: USER, password: passwordMd5, appid: "" })
  });
  const loginJson = await loginRes.json();
  if (loginJson.code !== 1000) throw new Error(`demo login failed: ${JSON.stringify(loginJson).slice(0, 200)}`);
  fs.writeFileSync(path.join(OUT, "login-menu.json"), JSON.stringify(loginJson.data.user.Menu, null, 2));

  // 2. Entry assets
  const indexHtml = await (await fetch(`${BASE}/`)).text();
  fs.writeFileSync(path.join(ASSETS, "index.html"), indexHtml);
  const refs = [...indexHtml.matchAll(/(?:src|href)="([^"]+)"/g)].map((m) => m[1]);
  const staticRefs = [...new Set(refs.filter((r) => r.startsWith("static/") || r.startsWith("favicon")))];
  const manifestAssets: Array<Record<string, unknown>> = [];

  async function download(rel: string, source: string): Promise<boolean> {
    const url = `${BASE}/${rel.replace(/^\//, "")}`;
    try {
      const res = await fetch(url);
      if (!res.ok) return false;
      const buf = Buffer.from(await res.arrayBuffer());
      const target = path.join(ASSETS, rel.replace(/^\//, ""));
      fs.mkdirSync(path.dirname(target), { recursive: true });
      fs.writeFileSync(target, buf);
      manifestAssets.push({ path: rel, size: buf.length, sha256: sha256(buf), source });
      return true;
    } catch {
      return false;
    }
  }

  for (const rel of staticRefs) await download(rel, "index");
  // app/vendor known names from index
  const appRef = staticRefs.find((r) => /\/app\.[0-9a-f]+\.js$/.test(r)) || "static/js/app.0f330524.js";
  const appBuf = await (await fetch(`${BASE}/${appRef}`)).arrayBuffer();
  let appJs = Buffer.from(appBuf).toString("utf8");
  let maps = parseMaps(appJs);
  if (Object.keys(maps.js).length === 0) {
    const { spawnSync } = await import("node:child_process");
    spawnSync("node", [path.join(ROOT, "scripts/alignment/deobfuscate_demo.js")], { stdio: "inherit" });
    const deobfPath = path.join(ROOT, "docs/alignment/baseline/demo/deobf/app.0f330524.js");
    if (fs.existsSync(deobfPath)) {
      appJs = fs.readFileSync(deobfPath, "utf8");
      maps = parseMaps(appJs);
    }
  }
  const jsCount = Object.keys(maps.js).length;
  const cssCount = Object.keys(maps.css).length;

  // 3. Download all JS and CSS chunks using parsed runtime maps.
  const failed: string[] = [];
  for (const [id, hash] of Object.entries(maps.js)) {
    const rel = `static/js/${id}.${hash}.js`;
    if (!(await download(rel, "js-chunk-map"))) failed.push(rel);
  }
  for (const [id, hash] of Object.entries(maps.css)) {
    const rel = `static/css/${id}.${hash}.css`;
    if (!(await download(rel, "css-chunk-map"))) failed.push(rel);
  }

  // 4. Common runtime static files (iconfont/images/manifest etc.) discovered via page DOM/performance
  //    Full list is refreshed by capture_demo_ui.ts; record what index references now.
  const manifest = {
    generatedAt: new Date().toISOString(),
    base: BASE,
    loginMenuNodes: (() => {
      let count = 0;
      const walk = (nodes: any[]) => nodes.forEach((n) => { count += 1; walk(n.children || []); });
      walk(loginJson.data.user.Menu || []);
      return count;
    })(),
    jsChunkMapCount: jsCount,
    cssChunkMapCount: cssCount,
    failed,
    assets: manifestAssets
  };
  fs.writeFileSync(path.join(OUT, "manifest.json"), JSON.stringify(manifest, null, 2));
  console.log(JSON.stringify({ assets: manifestAssets.length, jsCount, cssCount, failed: failed.length, loginMenuNodes: manifest.loginMenuNodes }));
}

main().catch((err) => { console.error(err); process.exit(1); });
