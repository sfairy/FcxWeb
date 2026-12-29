#!/usr/bin/env node
/**
 * Frontend chunk deobfuscator (Babel AST).
 * Recovers javascript-obfuscator string arrays (rotated + indexed), replaces
 * decoder calls with literal strings, strips decoder/rotation scaffolding and
 * writes readable JS modules + an extraction summary.
 */
const fs = require('fs');
const path = require('path');
const zlib = require('zlib');
const vm = require('vm');

const ROOT = path.resolve(__dirname, '../..');
const NM = path.join(ROOT, 'frontend/node_modules');
const parser = require(path.join(NM, '@babel/parser'));
const traverse = require(path.join(NM, '@babel/traverse')).default;
const generate = require(path.join(NM, '@babel/generator')).default;
const t = require(path.join(NM, '@babel/types'));

const IN_DIR = path.join(ROOT, '原项目/static/js');
const OUT_DIR = path.join(ROOT, 'frontend/analysis/deobf');

function getSource(file) {
  const buf = fs.readFileSync(file);
  if (file.endsWith('.gz')) return zlib.gunzipSync(buf).toString('utf8');
  return buf.toString('utf8');
}

function analyzeScaffold(ast, src) {
  let providerName = null, decoderName = null;
  let arrayCount = 0;
  for (const node of ast.program.body) {
    if (node.type === 'FunctionDeclaration' && node.id) {
      let arrs = [];
      traverse(node, { noScope: true, ArrayExpression(p) {
        if (p.node.elements.length > 3 && p.node.elements.every(e => e && e.type === 'StringLiteral')) arrs.push(p.node);
      }});
      if (arrs.length) {
        const biggest = arrs.sort((a,b)=>b.elements.length-a.elements.length)[0];
        if (biggest.elements.length > arrayCount) {
          arrayCount = biggest.elements.length;
          providerName = node.id.name;
        }
      }
    }
  }
  if (!providerName) return null;
  // decoder: function whose body references providerName
  for (const node of ast.program.body) {
    if (node.type === 'FunctionDeclaration' && node.id && node.id.name !== providerName) {
      let refsProvider = false;
      traverse(node, { noScope: true, Identifier(p) { if (p.node.name === providerName) refsProvider = true; }});
      if (refsProvider) { decoderName = node.id.name; break; }
    }
  }
  if (!decoderName) {
    // fallback: first function referencing provider
    for (const node of ast.program.body) {
      if (node.type === 'FunctionDeclaration' && node.id && node.id.name !== providerName) {
        let s = src.slice(node.start, node.end);
        if (s.includes(providerName)) { decoderName = node.id.name; break; }
      }
    }
  }
  // rotation statement: ExpressionStatement CallExpression args [providerName, num]
  let rotNode = null;
  for (const node of ast.program.body) {
    if (node.type === 'ExpressionStatement' && node.expression.type === 'CallExpression') {
      const c = node.expression;
      const args = c.arguments;
      if (args.length >= 2 && args[0].type === 'Identifier' && args[0].name === providerName &&
          args[1].type === 'NumericLiteral' && /function/i.test(src.slice(c.callee.start, c.callee.end))) {
        rotNode = node; break;
      }
    }
  }
  // Execute only the scaffolding prefix (through rotation) in a clean VM sandbox.
  let prefixEnd = Math.max(
    ...ast.program.body.filter(n => (n.type === 'FunctionDeclaration' && (n.id?.name === providerName || n.id?.name === decoderName)) || n === rotNode)
      .map(n => n.end || 0)
  );
  // include any var alias declarations before rotation that point at decoder/provider
  for (const node of ast.program.body) {
    if (node.start > prefixEnd) break;
    prefixEnd = Math.max(prefixEnd, node.end || 0);
  }
  const prefix = src.slice(0, prefixEnd);
  let offset = 0, table = [];
  try {
    const ctx = { console: { log(){}, error(){}, warn(){}, info(){} }, window: {}, self: {}, globalThis: {} };
    vm.createContext(ctx);
    vm.runInContext(prefix, ctx, { timeout: 5000 });
    if (ctx[providerName]) table = ctx[providerName]();
    const defn = ast.program.body.find(n => n.type === 'FunctionDeclaration' && n.id?.name === decoderName);
    if (defn) {
      const s = src.slice(defn.start, defn.end);
      const m = s.match(/-\s*(0x[0-9a-fA-F]+|\d+)/);
      if (m) offset = parseInt(m[1], 16);
    }
  } catch (e) {
    // fallback: directly evaluate array literal and ignore rotation
    const defn = ast.program.body.find(n => n.type === 'FunctionDeclaration' && n.id?.name === providerName);
    const m = src.slice(defn.start, defn.end).match(/\[([\s\S]*)\]/);
    if (m) {
      try { table = vm.runInNewContext('[' + m[1] + ']'); } catch (_) {}
    }
  }
  return { providerName, decoderName, prefixEnd, rotNode, table, offset };
}

function deobfuscate(file, outFile) {
  const src = getSource(file);
  let ast;
  try {
    ast = parser.parse(src, { sourceType: 'script', errorRecovery: true, allowReturnOutsideFunction: true, plugins: [] });
  } catch (e) {
    return { file: path.basename(file), error: String(e) };
  }
  const scaf = analyzeScaffold(ast, src);
  if (!scaf) {
    return { file: path.basename(file), error: 'no-string-array-scaffold', plainLen: src.length };
  }
  const { providerName, decoderName, table, offset } = scaf;
  const cache = new Map();
  function decode(idx) {
    if (cache.has(idx)) return cache.get(idx);
    const j = idx - offset;
    const v = (table && table[j] !== undefined) ? table[j] : undefined;
    cache.set(idx, v);
    return v;
  }
  let replacements = 0, unresolved = 0;
  const decoderNames = new Set([decoderName]);
  // collect aliases iteratively: var x = decoderName (and local aliases)
  traverse(ast, {
    VariableDeclarator(p) {
      if (p.node.id.type === 'Identifier' && p.node.init && p.node.init.type === 'Identifier' &&
          decoderNames.has(p.node.init.name)) {
        decoderNames.add(p.node.id.name);
      }
    }
  });
  // repeat passes for chained aliases
  let changed = true;
  while (changed) {
    changed = false;
    traverse(ast, {
      VariableDeclarator(p) {
        if (p.node.id.type === 'Identifier' && p.node.init && p.node.init.type === 'Identifier' &&
            decoderNames.has(p.node.init.name) && !decoderNames.has(p.node.id.name)) {
          decoderNames.add(p.node.id.name); changed = true;
        }
      }
    });
  }
  traverse(ast, {
    CallExpression: {
      exit(p) {
        const callee = p.node.callee;
        if (callee.type !== 'Identifier' || !decoderNames.has(callee.name)) return;
        if (p.node.arguments.length !== 1) return;
        const a = p.node.arguments[0];
        let idx;
        if (a.type === 'NumericLiteral') idx = a.value;
        else if (a.type === 'StringLiteral' && /^\d+$/.test(a.value)) idx = Number(a.value);
        else return;
        const v = decode(idx);
        if (typeof v !== 'string') { unresolved++; return; }
        p.replaceWith(t.stringLiteral(v));
        replacements++;
      }
    }
  });
  // Drop scaffolding: decoder/provider declarations, alias declarations, rotation stmt.
  ast.program.body = ast.program.body.filter(node => {
    if (node.type === 'FunctionDeclaration' && node.id && (node.id.name === providerName || node.id.name === decoderName)) return false;
    if (node.type === 'ExpressionStatement' && node.expression && node.expression.type === 'CallExpression') {
      const s = src.slice(node.start, node.end);
      if ((node.start === scaf.rotNode?.start) || (s.includes(providerName) && /while\s*\(\s*!!\[\]\s*\)/.test(s))) return false;
    }
    if (node.type === 'VariableDeclaration' && node.declarations.every(d =>
      d.init && d.init.type === 'Identifier' && decoderNames.has(d.init.name))) return false;
    return true;
  });
  // Cleanup self-defending anti-debug blocks: variables initialized from IIFE containing 'constructor'/'debugger'
  // Keep code safe: only drop top-level IIFEs containing anti-debug signatures.
  ast.program.body = ast.program.body.filter(node => {
    if (node.type === 'VariableDeclaration') {
      const s = src.slice(node.start, node.end);
      if (s.length > 200 && /constructor|debugger/.test(s) && !/function\s*\(/.test(s.replace(/return function/g,''))) return false;
    }
    if (node.type === 'ExpressionStatement') {
      const s = src.slice(node.start, node.end);
      if (/debugger/.test(s) && s.length < 2000) return false;
    }
    return true;
  });
  // Normalize StringLiteral raw escapes (\xNN etc.) to readable UTF-8 strings.
  traverse(ast, {
    StringLiteral(p) { if (p.node.extra) { delete p.node.extra.raw; delete p.node.extra.rawValue; } }
  });
  let code;
  try {
    code = generate(ast, { comments: true, jsescOption: { minimal: true } }, src).code;
  } catch (e) {
    return { file: path.basename(file), error: 'generate:' + String(e) };
  }
  fs.mkdirSync(path.dirname(outFile), { recursive: true });
  fs.writeFileSync(outFile, code);
  // quick semantic extraction from deobfuscated code
  const apiMatches = new Set();
  for (const m of code.matchAll(/["'`](\/[A-Za-z][A-Za-z0-9_\/:-]*)["'`]/g)) apiMatches.add(m[1]);
  const pascal = new Set();
  for (const m of code.matchAll(/["'`](\/[A-Z][A-Za-z0-9_]+\/[A-Za-z0-9_\/]*)["'`]/g)) pascal.add(m[1]);
  return {
    file: path.basename(file),
    out: path.relative(ROOT, outFile),
    plainLen: src.length,
    codeLen: code.length,
    tableSize: table.length,
    offset,
    replacements,
    unresolved,
    apis: [...apiMatches].sort(),
    pascalRoutes: [...pascal].sort(),
  };
}

function main() {
  const limit = process.argv[2] ? Number(process.argv[2]) : 0;
  const files = fs.readdirSync(IN_DIR).filter(f => f.endsWith('.js.gz')).sort();
  fs.mkdirSync(OUT_DIR, { recursive: true });
  const summaries = [];
  let i = 0;
  for (const f of files) {
    if (limit && i >= limit) break;
    i++;
    const base = f.replace(/\.js\.gz$/, '');
    const res = deobfuscate(path.join(IN_DIR, f), path.join(OUT_DIR, base + '.js'));
    summaries.push(res);
    if (i % 20 === 0 || i === files.length) console.log(`[${i}/${files.length}] ${f} -> ${res.error || (res.replacements + ' strings, ' + res.tableSize + ' table, ' + res.unresolved + ' unresolved')}`);
  }
  fs.writeFileSync(path.join(OUT_DIR, 'index.json'), JSON.stringify({
    source: '原项目/static/js/*.js.gz',
    count: summaries.length,
    totalReplacements: summaries.reduce((a,b)=>a+(b.replacements||0),0),
    totalUnresolved: summaries.reduce((a,b)=>a+(b.unresolved||0),0),
    chunks: summaries,
  }, null, 1));
  console.log('done', summaries.length, 'errors', summaries.filter(x=>x.error).length);
}
main();
