#!/usr/bin/env node
/** Merge docs/alignment/demo-baseline.json into docs/alignment/route-matrix.json. */
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "../..");
const matrixFile = path.join(ROOT, "docs/alignment/route-matrix.json");
const baselineFile = path.join(ROOT, "docs/alignment/demo-baseline.json");
const matrix = JSON.parse(fs.readFileSync(matrixFile, "utf8"));
const baseline = JSON.parse(fs.readFileSync(baselineFile, "utf8"));

const byPath = new Map();
for (const page of baseline.pages) {
  // demo route path may be hash with params; normalize
  const key = page.p;
  byPath.set(key, page);
}

const staticPaths = new Set(matrix.routes.map((r) => r.routePath));
let captured = 0;
for (const route of matrix.routes) {
  const page = byPath.get(route.routePath);
  if (!page) continue;
  const demo404 = page.t === "404";
  const demoNoHeader = !demo404 && !page.ph;
  route.baselineCaptured = true;
  route.demoTitle = page.t || null;
  route.demoPageHeader = page.ph || "";
  route.demoStatus = demo404 ? "demo-404" : demoNoHeader ? "captured-no-header" : "ok";
  route.demoRows = page.rows ?? 0;
  route.demoCards = page.cards ?? 0;
  route.demoTextSample = (page.txt || "").slice(0, 160);
  route.notes =
    demo404
      ? "演示地址返回 404（FcxWeb 新增路由/演示未开放），按原项目与本地实现核对"
      : demoNoHeader
        ? "已采集演示基线（项目 zjwTest 上下文；无 page-header，可能为纯跳转/特殊页面）"
        : "已采集演示基线（项目 zjwTest 上下文）";
  if (route.status === "pending") route.status = "pending";
  captured++;
}

const demoPaths = new Set(matrix.routes.map((r) => r.routePath));
const extraDemoPaths = baseline.pages.filter((p) => !demoPaths.has(p.p)).map((p) => p.p);

matrix.summary.baselineCaptured = captured;
matrix.summary.demo404Routes = matrix.routes.filter((r) => r.demoStatus === "demo-404").map((r) => r.routePath);
matrix.summary.uncapturedStaticRoutes = matrix.routes
  .filter((r) => !r.baselineCaptured && !r.routePath.includes(":"))
  .map((r) => r.routePath);
matrix.summary.extraDemoPaths = extraDemoPaths;
fs.writeFileSync(matrixFile, JSON.stringify(matrix, null, 2));
console.log(
  JSON.stringify(
    {
      baselineCaptured: captured,
      demo404Routes: matrix.summary.demo404Routes,
      uncapturedStaticRoutes: matrix.summary.uncapturedStaticRoutes.length,
      extraDemoPaths
    },
    null,
    2
  )
);
