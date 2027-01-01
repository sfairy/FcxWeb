#!/usr/bin/env node
/**
 * API 层 / 状态层收口门禁。
 *
 * 验收点：
 *  1. frontend/src/api/Index.ts 聚合全部 services/* 域文件（除 request 与纯数据模块）。
 *  2. frontend/src/store/Index.ts 显式导出 5 个状态模块清单。
 *  3. axios 仅在 request 封装模块中出现，业务代码无直接 axios 调用。
 *
 * Usage: node frontend/scripts/check-api-layer.js
 */
'use strict';
const fs = require('fs');
const path = require('path');

const ROOT = path.resolve(__dirname, '..');
const SRC = path.join(ROOT, 'src');
const errors = [];

function read(p) { return fs.readFileSync(p, 'utf8'); }

// 1. API 聚合入口
const apiIndex = path.join(SRC, 'api/Index.ts');
if (!fs.existsSync(apiIndex)) {
  errors.push('frontend/src/api/Index.ts missing (run node tools/reverse/build_api_index.js)');
} else {
  const text = read(apiIndex);
  const services = fs.readdirSync(path.join(SRC, 'api/services')).filter((f) => f.endsWith('.ts'));
  const skip = new Set(['Request.ts']);
  for (const f of services) {
    if (skip.has(f)) continue;
    const stem = f.replace(/\.ts$/, '');
    if (!text.includes(`from "./services/${stem}"`) && !text.includes(`from "./services/${stem}.ts"`)) {
      errors.push(`api/Index.ts does not aggregate services/${f}`);
    }
  }
  if (!text.includes('export * as request from "./services/Request"') && !text.includes('export * as request from "./services/Request.ts"')) {
    errors.push('api/Index.ts does not re-export request');
  }
}

// 2. 状态模块清单
const storeText = read(path.join(SRC, 'store/Index.ts'));
const modules = fs.readdirSync(path.join(SRC, 'store/modules')).filter((f) => f.endsWith('.ts'));
if (!/export const storeModules\s*(?::[^=]+)?=/.test(storeText)) {
  errors.push('store/Index.ts does not export storeModules');
}
for (const m of modules) {
  const name = m.replace(/\.ts$/, '');
  if (!new RegExp(`\\b${name}\\b`).test(storeText)) {
    errors.push(`store/Index.ts does not reference module ${name}`);
  }
}

// 3. axios 唯一出口
const axiosFiles = [];
(function walk(dir) {
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const p = path.join(dir, entry.name);
    if (entry.isDirectory()) { walk(p); continue; }
    if (!/\.(ts|vue)$/.test(entry.name)) continue;
    if (/from\s+["']axios["']|require\(\s*["']axios["']\s*\)/.test(read(p))) axiosFiles.push(path.relative(ROOT, p));
  }
})(SRC);
const allowed = new Set(['src/utils/Request.ts', 'src/api/services/Request.ts']);
for (const f of axiosFiles) {
  if (!allowed.has(f)) errors.push(`axios used outside request wrappers: ${f}`);
}

if (errors.length) {
  for (const e of errors) console.error('[check-api-layer] ' + e);
  process.exit(1);
}
console.log(`[check-api-layer] ok apiServices=${fs.readdirSync(path.join(SRC, 'api/services')).length} storeModules=${modules.length} axiosFiles=${axiosFiles.length}`);