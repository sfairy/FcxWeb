#!/usr/bin/env node
// Extract shared (non-component) webpack modules from deobfuscated chunks into ESM helpers.
const fs = require('fs');
const path = require('path');
const parser = require('../../frontend/node_modules/@babel/parser');
const traverse = require('../../frontend/node_modules/@babel/traverse').default;
const generate = require('../../frontend/node_modules/@babel/generator').default;
const t = require('../../frontend/node_modules/@babel/types');

const ROOT = path.resolve(__dirname, '../..');
const DEOBF = path.join(ROOT, 'docs/analysis/chunks/deobf');
const OUT = path.join(ROOT, 'frontend/src/api/deobf');
fs.mkdirSync(OUT, { recursive: true });

function loadModules() {
  const modules = {};
  for (const f of fs.readdirSync(DEOBF).filter(f => f.endsWith('.js'))) {
    const src = fs.readFileSync(path.join(DEOBF, f), 'utf8');
    let ast;
    try { ast = parser.parse(src, { sourceType: 'script', errorRecovery: true }); } catch { continue; }
    let mods;
    try { mods = ast.program.body[0].expression.arguments[0].elements[1]; } catch { continue; }
    if (!mods || mods.type !== 'ObjectExpression') continue;
    const cid = f.split('.')[0];
    for (const prop of mods.properties) {
      if (!prop.value || prop.value.type !== 'FunctionExpression') continue;
      const id = String(prop.key.value || prop.key.name);
      modules[id] = { id, chunk: cid, file: f, node: prop.value, src };
    }
  }
  return modules;
}

const SPEC = id => `@/api/deobf/${id}`;

function isArgRequire(node) {
  return node && node.type === 'CallExpression' && node.callee.type === 'Identifier' && /^arg_\d+$/.test(node.callee.name)
    && node.arguments.length >= 1 && node.arguments[0].type === 'StringLiteral';
}
function isInteropCall(node) {
  return node && node.type === 'CallExpression' && node.callee.type === 'MemberExpression'
    && node.callee.object.type === 'Identifier' && /^arg_\d+$/.test(node.callee.object.name)
    && node.callee.property.type === 'Identifier' && node.callee.property.name === 'n'
    && node.arguments.length === 1;
}
function unwrapSeq(node) {
  let exprs = [];
  if (node && node.type === 'SequenceExpression') exprs = node.expressions.slice();
  else if (node) exprs = [node];
  return exprs;
}
function requireIdOf(node) {
  if (isArgRequire(node)) return node.arguments[0].value;
  return null;
}

function transformModule(mod, modules, extracted) {
  const outId = mod.id;
  // Special JSON module (arg_1.exports = JSON.parse("..."))
  const stmts = mod.node.body.body;
  const jsonStmt = stmts.find(st => st.type === 'ExpressionStatement'
      && st.expression.type === 'AssignmentExpression'
      && st.expression.left.type === 'MemberExpression'
      && st.expression.left.property && st.expression.left.property.name === 'exports'
      && st.expression.right.type === 'CallExpression'
      && st.expression.right.callee.type === 'MemberExpression'
      && st.expression.right.callee.object && st.expression.right.callee.object.name === 'JSON');
  if (jsonStmt) {
    const arg = jsonStmt.expression.right.arguments[0];
    if (arg && arg.type === 'StringLiteral') {
      const data = JSON.parse(arg.value);
      const lines = [`// Extracted shared module ${outId}`];
      for (const k of Object.keys(data)) {
        if (k === 'messages') continue;
        lines.push(`export const ${k} = ${JSON.stringify(data[k])};`);
      }
      if (data.messages) lines.push(`export const messages = ${JSON.stringify(data.messages)};`);
      lines.push(`export default ${JSON.stringify(data)};`);
      return { code: lines.join('\n') + '\n', deps: [] };
    }
  }

  // Clone body statements
  const body = t.cloneNode(mod.node.body, true);
  body.body = body.body.filter(s => !(s.type === 'ExpressionStatement' && s.expression.type === 'StringLiteral' && s.expression.value === 'use strict'));

  const depVars = new Map(); // local var name -> module id (namespace)
  const interopVars = new Map(); // local var name -> base var name
  const exportKeys = [];
  let hasExportR = false;
  const extraDeps = new Map(); // synthetic name -> module id

  // Convert CJS-style assignments to exports argument (arg_N.exports / arg_N.a = expr)
  {
    const cjsDecls = [];
    const rebuilt = [];
    let cjsIdx = 0;
    for (const stmt of body.body) {
      if (stmt.type === 'ExpressionStatement') {
        const exprs = stmt.expression.type === 'SequenceExpression' ? stmt.expression.expressions : [stmt.expression];
        const kept = [];
        for (const e of exprs) {
          if (e.type === 'AssignmentExpression' && e.left.type === 'MemberExpression'
            && e.left.object.type === 'Identifier' && /^arg_\d+$/.test(e.left.object.name)
            && e.left.property && (e.left.property.type === 'Identifier' || e.left.property.type === 'StringLiteral')) {
            const rawKey = e.left.property.type === 'Identifier' ? e.left.property.name : e.left.property.value;
            if (rawKey === 'exports' || rawKey === 'default' || /^[A-Za-z_$][\w$]*$/.test(rawKey)) {
              const key = rawKey === 'exports' ? 'default' : rawKey;
              const target = '__cjs_export_' + (cjsIdx++);
              cjsDecls.push(t.variableDeclaration('var', [t.variableDeclarator(t.identifier(target), e.right)]));
              exportKeys.push({ key, target });
              continue;
            }
          }
          kept.push(e);
        }
        if (!kept.length) continue;
        stmt.expression = kept.length === 1 ? kept[0] : t.sequenceExpression(kept);
      }
      rebuilt.push(stmt);
    }
    if (cjsDecls.length) body.body = cjsDecls.concat(rebuilt);
    else body.body = rebuilt;
  }

  // Remove webpack export registration header: arg_3.d(arg_2, "key", function () { return v_X; }), arg_3.r(arg_2), ...
  body.body = body.body.filter(stmt => {
    if (stmt.type !== 'ExpressionStatement') return true;
    let exprs = stmt.expression.type === 'SequenceExpression' ? stmt.expression.expressions : [stmt.expression];
    const kept = [];
    let allWebpack = true;
    for (const e of exprs) {
      if (e.type === 'CallExpression' && e.callee.type === 'MemberExpression' && e.callee.object.type === 'Identifier' && /^arg_\d+$/.test(e.callee.object.name)) {
        const prop = e.callee.property.name;
        if (prop === 'd' && e.arguments.length >= 3 && e.arguments[1].type === 'StringLiteral') {
          const key = e.arguments[1].value;
          let target = null;
          const fn = e.arguments[2];
          if (fn && fn.type === 'FunctionExpression') {
            for (const s of fn.body.body) if (s.type === 'ReturnStatement' && s.argument && s.argument.type === 'Identifier') target = s.argument.name;
          }
          if (target) exportKeys.push({ key, target });
          continue;
        }
        if (prop === 'r' && e.arguments.length >= 1) { hasExportR = true; continue; }
        if (prop === 'd' && e.arguments.length >= 1) { continue; }
      }
      // side-effect require call e.g. arg_3("99af") directly in header
      if (isArgRequire(e) && e.arguments.length === 1) continue;
      allWebpack = false;
      kept.push(e);
    }
    if (!kept.length) return false;
    stmt.expression = kept.length === 1 ? kept[0] : t.sequenceExpression(kept);
    return true;
  });

  // Process top-level VariableDeclarations sequentially
  const newStatements = [];
  for (const stmt of body.body) {
    if (stmt.type !== 'VariableDeclaration') { newStatements.push(stmt); continue; }
    const keepDecls = [];
    for (const decl of stmt.declarations) {
      if (decl.id.type !== 'Identifier' || !decl.init) { keepDecls.push(decl); continue; }
      const name = decl.id.name;
      let init = decl.init;
      // unwrap sequence: if last expr is a require -> dependency; else strip side-effect requires from sequence
      if (init.type === 'SequenceExpression') {
        const exprs = init.expressions;
        const last = exprs[exprs.length - 1];
        const rid = requireIdOf(last);
        if (rid) { depVars.set(name, rid); continue; }
        // keep non-require exprs; if none -> local undefined; keep last
        const kept = exprs.filter(e => !(isArgRequire(e) && e.arguments.length === 1));
        if (kept.length === 1) init = kept[0];
        else if (kept.length > 1) { init = t.sequenceExpression(kept); }
        else { continue; }
      }
      const rid = requireIdOf(init);
      if (rid) { depVars.set(name, rid); continue; }
      if (isInteropCall(init) && init.arguments[0].type === 'Identifier') {
        interopVars.set(name, init.arguments[0].name);
        continue;
      }
      decl.init = init;
      keepDecls.push(decl);
    }
    if (keepDecls.length) {
      stmt.declarations = keepDecls;
      newStatements.push(stmt);
    }
  }
  body.body = newStatements;

  // Remove export registration statements if any left
  body.body = body.body.filter(stmt => !(stmt.type === 'ExpressionStatement' && stmt.expression.type === 'AssignmentExpression' && stmt.expression.left.type === 'MemberExpression' && stmt.expression.left.property && stmt.expression.left.property.name === 'exports'));

  // Handle remaining arg_N("id") calls anywhere (e.g. inline in IIFE call)
  const prog = t.program(body.body);
  traverse(t.file(prog), {
    CallExpression(p) {
      const node = p.node;
      if (node.callee && node.callee.type === 'MemberExpression' && !node.callee.computed && node.callee.property && node.callee.property.name === 'bind') {
        const obj = node.callee.object;
        let baseId = null;
        if (obj.type === 'Identifier' && /^arg_\d+$/.test(obj.name)) baseId = obj.name;
        else if (obj.type === 'MemberExpression' && obj.object && obj.object.type === 'Identifier' && /^arg_\d+$/.test(obj.object.name)) baseId = obj.object.name;
        const strArg = baseId ? node.arguments.find(a => a && a.type === 'StringLiteral') : null;
        if (strArg) {
          const id = strArg.value;
          const synth = `__req_${id.replace(/[^0-9a-zA-Z_$]/g, '_')}`;
          extraDeps.set(synth, id);
          p.replaceWith(t.functionExpression(null, [], t.blockStatement([t.returnStatement(t.identifier(synth))])));
          p.skip();
        }
        return;
      }
      if (isArgRequire(node)) {
        const id = node.arguments[0].value;
        const synth = `__req_${id.replace(/[^0-9a-zA-Z_$]/g, '_')}`;
        extraDeps.set(synth, id);
        const parent = p.parentPath && p.parentPath.node;
        if (parent && parent.type === 'SequenceExpression') {
          const idx = parent.expressions.indexOf(node);
          if (parent.expressions.length > 1) {
            parent.expressions.splice(idx, 1);
            return;
          }
        }
        p.replaceWith(t.identifier(synth));
      }
    }
  });
  body.body = prog.body;

  // Build import lines
  const importLines = [`// Extracted shared module ${outId}`];
  const importNames = new Map(); // id -> imported identifier
  function ensureImport(id) {
    if (depVars.size === 0 && extraDeps.size === 0) {}
    // always import under a stable local identifier based on existing var if possible
    if (importNames.has(id)) return importNames.get(id);
    const local = '__mod_' + id.replace(/[^0-9a-zA-Z_$]/g, '_');
    importNames.set(id, local);
    return local;
  }
  // For top-level dep vars, import directly as same name to preserve local references
  for (const [vname, id] of depVars) {
    if (id === 'c1df' && false) {}
    importLines.push(`import * as ${vname} from ${JSON.stringify(SPEC(id))};`);
  }
  for (const [synth, id] of extraDeps) {
    importLines.push(`import * as ${synth} from ${JSON.stringify(SPEC(id))};`);
  }
  // Interop vars: base var may be depVar or interop target
  for (const [vname, baseName] of interopVars) {
    if (!depVars.has(baseName)) {
      // base may be another dep var not extracted? if base var absent, try find original source? skip
      // base could be an alias that itself was interop? leave unresolved marker
      importLines.push(`// unresolved interop base for ${vname} -> ${baseName}`);
      continue;
    }
    importLines.push(`const ${vname} = __interopDefault(${baseName}.a !== undefined ? ${baseName}.a : (${baseName}.default !== undefined ? ${baseName}.default : ${baseName}));`);
  }
  const needsInterop = interopVars.size > 0;
  if (needsInterop) {
    importLines.unshift(`import { interopDefault as __interopDefault } from "@/api/deobf/_runtime";`);
  }

  // Exports
  const exportLines = [];
  const emitted = new Set();
  for (const { key, target } of exportKeys) {
    if (emitted.has(key)) continue;
    emitted.add(key);
    if (key === 'default') exportLines.push(`export default ${target};`);
    else exportLines.push(`export { ${target} as ${key} };`);
  }
  if (!exportKeys.length && hasExportR) {
    // fallback: nothing
  }
  // Body code (after imports/exports declarations; ensure declarations remain before exports? ESM hoists functions/let? wrap body in normal statements then exports at end)
  const outProg = t.program(body.body);
  const bodyCode = generate(outProg, { compact: false, jsescOption: { minimal: true } }).code;
  const code = [...importLines, '', bodyCode, '', ...exportLines].join('\n') + '\n';
  return { code, deps: [...new Set([...depVars.values(), ...extraDeps.values()])] };
}

function main() {
  const modules = loadModules();
  const roots = process.argv.slice(2);
  const list = roots.length ? roots : [
    '7278','d27a','6aea','8999','9374','b369','03400','18df','1b23','1f00','28e6','2a66','3354','6e8c','7fce','ce9d','d4d9','dd2d','df9b','8cea','2e97','ff68','12a53'
  ];
  const done = new Set();
  const queue = [...list];
  while (queue.length) {
    const id = queue.shift();
    if (done.has(id)) continue;
    const mod = modules[id];
    if (!mod) { console.log('skip external', id); continue; }
    let res;
    try { res = transformModule(mod, modules, done); } catch (e) { console.error('FAIL', id, e); continue; }
    const file = path.join(OUT, id + '.js');
    fs.writeFileSync(file, res.code);
    done.add(id);
    console.log('extracted', id, res.code.length, 'bytes', 'deps:', res.deps.join(','));
    for (const d of res.deps) {
      if (!done.has(d) && modules[d]) queue.push(d);
      else if (!modules[d]) { /* library dep handled manually */ }
    }
  }
}
if (require.main === module) main();
module.exports = { loadModules, transformModule };
