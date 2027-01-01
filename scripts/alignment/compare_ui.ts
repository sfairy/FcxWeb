#!/usr/bin/env bun
/**
 * Compare captured demo and current UI baselines per route.
 *
 * Static labels/controls/table headers/tabs and shell geometry/tokens are
 * compared strictly. Dynamic data-row values (dates, timestamps, numeric
 * counters, masked secrets) are normalised away per the alignment plan.
 */
import fs from "node:fs";
import path from "node:path";

const ROOT = path.resolve(import.meta.dir, "../..");
const base = path.join(ROOT, "docs/alignment");
const demoDir = path.join(base, "ui/demo/routes");
const curDir = path.join(base, "ui/current/routes");
const outJson = path.join(base, "ui-diff.json");
const outMd = path.join(base, "ui-diff.md");

type RouteData = { route: string; title?: string; error?: string; page?: any };

function readRoutes(dir: string): Map<string, RouteData> {
  const map = new Map<string, RouteData>();
  if (!fs.existsSync(dir)) return map;
  for (const name of fs.readdirSync(dir)) {
    if (!name.endsWith(".json")) continue;
    try {
      const data = JSON.parse(fs.readFileSync(path.join(dir, name), "utf8")) as RouteData;
      if (data.route) map.set(data.route, data);
    } catch {}
  }
  return map;
}

function normalizeText(value = ""): string {
  return value
    .replace(/\u00a0/g, " ")
    .replace(/[\u200b-\u200f\u2060\ufeff]/g, "")
    .replace(/\r\n?/g, "\n")
    .replace(/[ \t]+/g, " ")
    .trim();
}

/** Antd renders two-Chinese-character buttons as "查 询" (space inserted by auto-insert-space). */
function tightenCjk(value = ""): string {
  let prev = "";
  let cur = value;
  while (prev !== cur) {
    prev = cur;
    cur = cur.replace(/([\u3400-\u9fff])\s+(?=[\u3400-\u9fff])/g, "$1");
  }
  return cur;
}

function normLabel(value = ""): string {
  return tightenCjk(normalizeText(value)).replace(/\s+/g, " ").trim();
}

function tokenizeStaticText(text = ""): Set<string> {
  const tokens = new Set<string>();
  const cleaned = normalizeText(text)
    .split("\n")
    .filter((line) => {
      const t = line.trim();
      if (!t) return false;
      if (/^(版本:|Copyright|Operated by)/i.test(t)) return false;
      if (/^(保存配置|重置配置|发送)$/.test(t)) return false;
      return true;
    })
    .join("\n")
    .replace(/\d{4}[-/]\d{1,2}[-/]\d{1,2}(?:[ T]\d{1,2}:\d{2}(?::\d{2})?)?/g, " ")
    .replace(/\b\d{1,2}:\d{2}(?::\d{2})?\b/g, " ")
    .replace(/\b\d{1,3}(?:\.\d{1,3}){3}\b/g, " ")
    .replace(/\b(?:[0-9a-fA-F]{2}[:-]){5}[0-9a-fA-F]{2}\b/g, " ")
    .replace(/创建时间:\s?/g, "创建时间: ")
    .replace(/创建人:\s?/g, "创建人: ")
    .replace(/发布日期:\s?/g, "发布日期: ");
  for (const line of cleaned.split("\n")) {
    // Merge only two single-CJK-character tokens ("查 询" -> "查询") produced by antd
    // auto-insert-space, without collapsing distinct CJK column headers.
    const joined = line.trim().replace(/(^|\s)([\u3400-\u9fff])\s+([\u3400-\u9fff])(?=\s|$)/g, "$1$2$3");
    const rawTokens = joined.split(/\s+/).filter(Boolean);
    for (const raw of rawTokens) {
      const stripped = raw.replace(/^[，。；：、（）()\[\]【】·•|]+|[，。；：、（）()\[\]【】·•|]+$/g, "");
      if (!stripped) continue;
      if (/^[\d.,:;~%+\-\/\\()[\]{}]+$/.test(stripped)) continue;
      if (/^[*•]+[\w]*$/.test(stripped)) continue;
      if (/^(创建时间:|创建人:|更新时间:|发布日期:)$/.test(stripped)) {
        tokens.add(stripped);
        continue;
      }
      if (/^[A-Za-z0-9_\-+/=]{20,}$/.test(stripped)) continue;
      tokens.add(stripped);
    }
  }
  return tokens;
}

function diffText(a = "", b = ""): { missing: string[]; added: string[] } {
  const aTokens = tokenizeStaticText(a);
  const bTokens = tokenizeStaticText(b);
  return {
    missing: [...aTokens].filter((t) => !bTokens.has(t)).slice(0, 60),
    added: [...bTokens].filter((t) => !aTokens.has(t)).slice(0, 60)
  };
}

function normalizeControl(value: unknown): string {
  if (typeof value === "string") return normLabel(value);
  if (value && typeof value === "object") {
    const obj = value as Record<string, unknown>;
    if ("placeholder" in obj && "type" in obj) {
      return `${normLabel(String(obj.placeholder || ""))}|${String(obj.type || "")}`;
    }
    return JSON.stringify(
      Object.fromEntries(Object.entries(obj).map(([k, v]) => [k, typeof v === "string" ? normLabel(v) : v]))
    );
  }
  return String(value);
}

function uniqueNormalized(values: unknown[]): string[] {
  const out: string[] = [];
  const seen = new Set<string>();
  for (const value of values) {
    const norm = normalizeControl(value);
    if (!norm || seen.has(norm)) continue;
    seen.add(norm);
    out.push(norm);
  }
  return out;
}

function diffControls(a: any = {}, b: any = {}) {
  const missing: string[] = [];
  const extra: string[] = [];
  const keys = new Set([...Object.keys(a || {}), ...Object.keys(b || {})]);
  for (const key of keys) {
    const aList = uniqueNormalized(Array.isArray(a?.[key]) ? a[key] : a?.[key] != null ? [a[key]] : []);
    const bList = uniqueNormalized(Array.isArray(b?.[key]) ? b[key] : b?.[key] != null ? [b[key]] : []);
    const bSet = new Set(bList);
    const aSet = new Set(aList);
    for (const item of aList) {
      if (!bSet.has(item)) missing.push(`${key}: ${item}`);
    }
    for (const item of bList) {
      if (!aSet.has(item)) extra.push(`${key}: ${item}`);
    }
  }
  return { missing: missing.slice(0, 60), extra: extra.slice(0, 60) };
}

function parseStyleToken(value = "") {
  const parts = String(value).split("|").map((s) => s.trim());
  return { color: parts[0] || "", bg: parts[1] || "", fontSize: parts[2] || "", radius: parts[3] || "", height: parts[4] || "" };
}

function diffStyles(a: any = {}, b: any = {}) {
  const diffs: string[] = [];
  const keys = new Set([...Object.keys(a || {}), ...Object.keys(b || {})]);
  for (const key of keys) {
    if (!a?.[key]) continue;
    if (!b?.[key]) {
      diffs.push(`${key}: missing in current`);
      continue;
    }
    const av = parseStyleToken(a[key]);
    const bv = parseStyleToken(b[key]);
    const props = ["color", "bg", "fontSize", "radius"];
    if (key === "body" || key === ".ant-btn-primary" || key === ".ant-input" || key === ".ant-table-thead > tr > th") {
      props.push("height");
    }
    for (const prop of props) {
      if (av[prop] !== bv[prop]) diffs.push(`${key} ${prop}: demo=${av[prop]} current=${bv[prop]}`);
    }
  }
  return diffs.slice(0, 24);
}

function normalizeIcon(value = ""): string {
  return String(value || "").replace(/^图标[:：]\s*/, "").trim();
}

function menuShape(shell: any): { text: string; icon: string; level: string }[] {
  return (shell?.menuItems || []).map((item: any) => ({
    text: normLabel(String(item.text || "")),
    icon: normalizeIcon(String(item.icon || "")),
    level: String(item.level || "")
  }));
}

function shellDiff(demoShell: any, curShell: any) {
  const diff: Record<string, any> = {};
  if (!demoShell || !curShell) return diff;
  const fields = ["title", "scrollY", "bodyBg", "bodyFontSize", "bodyColor", "siderBg", "headerBg", "contentBg", "footer", "brandTitle", "hasAssistant"];
  for (const key of fields) {
    if (key === "title") continue;
    if (JSON.stringify(demoShell[key]) !== JSON.stringify(curShell[key])) {
      diff[key] = { demo: demoShell[key], current: curShell[key] };
    }
  }
  for (const box of ["sider", "header", "content"]) {
    const d = demoShell[box] || {};
    const c = curShell[box] || {};
    const mismatch = box === "content" ? d.x !== c.x || d.y !== c.y || d.w !== c.w : d.x !== c.x || d.y !== c.y || d.w !== c.w || d.h !== c.h;
    if (mismatch) diff[box] = { demo: d, current: c };
  }
  const dm = menuShape(demoShell);
  const cm = menuShape(curShell);
  const dmText = dm.map((i) => i.text).join("\n");
  const cmText = cm.map((i) => i.text).join("\n");
  if (dmText !== cmText) diff.menuText = { demo: dmText, current: cmText };
  const dmIcons = dm.map((i) => i.icon);
  const cmIcons = cm.map((i) => i.icon);
  if (JSON.stringify(dmIcons) !== JSON.stringify(cmIcons)) diff.menuIcons = { demo: dmIcons, current: cmIcons };
  return diff;
}

function main() {
  const demoRoutes = readRoutes(demoDir);
  const curRoutes = readRoutes(curDir);
  const demoShellPath = path.join(base, "ui/demo/shell.json");
  const curShellPath = path.join(base, "ui/current/shell.json");
  const demoShell = fs.existsSync(demoShellPath) ? JSON.parse(fs.readFileSync(demoShellPath, "utf8")) : null;
  const curShell = fs.existsSync(curShellPath) ? JSON.parse(fs.readFileSync(curShellPath, "utf8")) : null;
  const rows: any[] = [];

  for (const [route, demo] of demoRoutes) {
    const cur = curRoutes.get(route);
    if (!cur) {
      rows.push({ route, status: "missing-current", demoTitle: demo.title || "", missing: ["current capture absent"], added: [], controlDiff: [], extraControls: [], styleDiff: [] });
      continue;
    }
    const text = diffText(demo.page?.visibleText, cur.page?.visibleText);
    const controls = diffControls(demo.page?.controls, cur.page?.controls);
    const styles = diffStyles(demo.page?.styleTokens, cur.page?.styleTokens);
    const titleDiff = (demo.title || "") !== (cur.title || "");
    const status = !titleDiff && !text.missing.length && !controls.missing.length && !styles.length ? "aligned" : "inconsistent";
    rows.push({
      route,
      status,
      demoTitle: demo.title || "",
      currentTitle: cur.title || "",
      titleDiff,
      missing: text.missing,
      added: text.added,
      controlDiff: controls.missing,
      extraControls: controls.extra,
      styleDiff: styles,
      screenshot: `docs/alignment/ui/demo/screenshots/${String(route).replace(/^\//, "").replace(/[^A-Za-z0-9]+/g, "_") || "root"}.png`,
      currentScreenshot: `docs/alignment/ui/current/screenshots/${String(route).replace(/^\//, "").replace(/[^A-Za-z0-9]+/g, "_") || "root"}.png`
    });
  }
  for (const [route] of curRoutes) {
    if (!demoRoutes.has(route)) rows.push({ route, status: "extra-current" });
  }
  const summary = rows.reduce((acc: Record<string, number>, row) => {
    acc[row.status] = (acc[row.status] || 0) + 1;
    return acc;
  }, {});
  const shell = shellDiff(demoShell, curShell);
  const result = {
    generatedAt: new Date().toISOString(),
    demoRoutes: demoRoutes.size,
    currentRoutes: curRoutes.size,
    summary,
    shellDiff: shell,
    rows
  };
  fs.writeFileSync(outJson, JSON.stringify(result, null, 2));
  const md = [
    "# UI 逐路由差异清单",
    "",
    `- 演示路由: ${demoRoutes.size}`,
    `- 当前路由: ${curRoutes.size}`,
    `- 汇总: ${JSON.stringify(summary)}`,
    "",
    "## 壳层差异",
    "",
    "```json",
    JSON.stringify(shell, null, 2),
    "```",
    "",
    "## 路由差异",
    ""
  ];
  for (const row of rows.slice(0, 400)) {
    md.push(`### ${row.route} (${row.status})`);
    if (row.titleDiff) md.push(`- 标题: demo=${row.demoTitle} current=${row.currentTitle}`);
    if (row.missing?.length) md.push(`- 缺失文本: ${row.missing.slice(0, 12).join("; ")}`);
    if (row.controlDiff?.length) md.push(`- 缺失控件: ${row.controlDiff.slice(0, 12).join("; ")}`);
    if (row.styleDiff?.length) md.push(`- 样式差异: ${row.styleDiff.slice(0, 6).join("; ")}`);
    md.push("");
  }
  fs.writeFileSync(outMd, md.join("\n"));
  console.log(JSON.stringify({ summary, shellDiff: shell }, null, 2));
}

main();
