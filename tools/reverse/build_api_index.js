#!/usr/bin/env node
/**
 * API 层聚合入口生成器：把 frontend/src/api/services/*.js 的具名导出聚合到
 * frontend/src/api/Index.js，使调用方只需 `import { x } from "@/api"`。
 *
 * 说明：
 *  - request.js 是 HTTP 出口（axios 唯一落点之一），flowComponentCatalog/Meta 是纯数据模块，
 *    三者不聚合为业务函数命名空间，仅 re-export 供需要底层能力的调用方使用。
 *  - 聚合保持每个符号原名导出，不改动任何 service 文件。
 *
 * Usage: node tools/reverse/build_api_index.js [--check]
 */
'use strict';
const fs = require('fs');
const path = require('path');

const ROOT = path.resolve(__dirname, '../..');
const SERVICES = path.join(ROOT, 'frontend/src/api/services');
const OUT = path.join(ROOT, 'frontend/src/api/Index.js');
const EXCLUDED = new Set(['request.js', 'flowComponentCatalog.js', 'flowComponentMeta.js']);
const CHECK = process.argv.includes('--check');

function namedExports(src) {
  const names = new Set();
  for (const m of src.matchAll(/^export\s*\{([^}]+)\}\s*;?$/gm)) {
    for (const part of m[1].split(',')) {
      const t = part.trim();
      if (!t) continue;
      const as = t.split(/\s+as\s+/);
      names.add((as[1] || as[0]).trim());
    }
  }
  for (const m of src.matchAll(/^export\s+(?:function|const|let|var|class)\s+([A-Za-z0-9_$]+)/gm)) names.add(m[1]);
  return [...names].sort();
}

function main() {
  const files = fs.readdirSync(SERVICES).filter((f) => f.endsWith('.js') && !EXCLUDED.has(f)).sort();
  const namespaces = [];
  const allNames = new Map();
  for (const file of files) {
    const ns = file.replace(/\.js$/, '');
    const names = namedExports(fs.readFileSync(path.join(SERVICES, file), 'utf8'));
    namespaces.push({ ns, names });
    for (const n of names) {
      if (allNames.has(n) && allNames.get(n) !== ns) {
        console.error(`[api-index] duplicate export "${n}" in ${allNames.get(n)} and ${ns}`);
        process.exit(1);
      }
      allNames.set(n, ns);
    }
  }
  const lines = [
    '// API 聚合入口：按业务域命名空间聚合 services/* 的全部具名导出。',
    '// 调用方优先 `import { xxx } from "@/api"`；需要底层 HTTP 能力时使用 request。',
    ...namespaces.map(({ ns }) => `import * as ${ns} from "./services/${ns}"`),
    'export * as request from "./services/request"',
    'export * as flowComponentCatalog from "./services/flowComponentCatalog"',
    'export * as flowComponentMeta from "./services/flowComponentMeta"',
    '',
    `export const apiServices = {`,
    ...namespaces.map(({ ns }) => `  ${ns},`),
    '};',
    '',
  ];
  const text = lines.join('\n');
  if (CHECK) {
    const current = fs.existsSync(OUT) ? fs.readFileSync(OUT, 'utf8') : '';
    if (current !== text) {
      console.error('[api-index] frontend/src/api/Index.js out of sync; run node tools/reverse/build_api_index.js');
      process.exit(1);
    }
    console.log(`[api-index] ok services=${files.length} symbols=${allNames.size}`);
    return;
  }
  fs.writeFileSync(OUT, text);
  console.log(`[api-index] wrote ${path.relative(ROOT, OUT)} services=${files.length} symbols=${allNames.size}`);
}

main();