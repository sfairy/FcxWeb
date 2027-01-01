#!/usr/bin/env node
// AST-level deobfuscation for recovered Vue SFCs and JS modules.
const fs = require('fs');
const path = require('path');
const parser = require('../../frontend/node_modules/@babel/parser');
const traverse = require('../../frontend/node_modules/@babel/traverse').default;
const generate = require('../../frontend/node_modules/@babel/generator').default;
const t = require('../../frontend/node_modules/@babel/types');

const ROOT = path.resolve(__dirname, '../..');
const SRC = path.join(ROOT, 'frontend/src');
const OBF_RE = /^(?:arg|v)_(\d+)$/;

function sanitize(s) { return String(s).replace(/[^0-9a-zA-Z_$]/g, '_'); }

function loadSourceForImport(binding) {
  try {
    const p = binding.path;
    if (p.isImportNamespaceSpecifier() || p.isImportDefaultSpecifier() || p.isImportSpecifier()) {
      return p.parentPath.parent.source.value;
    }
    if (p.parentPath && p.parentPath.isImportDeclaration && p.parentPath.isImportDeclaration()) return p.parentPath.node.source.value;
  } catch {}
  return null;
}

function semanticName(name, binding, used) {
  const m = name.match(OBF_RE);
  if (!m) return name;
  const n = m[1];
  let base;
  if (binding && binding.kind === 'module') {
    const src = loadSourceForImport(binding) || '';
    const mm = src.match(/modules?\/([A-Za-z0-9_]+)$/) || src.match(/\/([A-Za-z0-9_]+)$/);
    base = mm ? `module_${sanitize(mm[1])}` : `module_${n}`;
  } else if (binding && binding.kind === 'param') {
    base = `param${n}`;
  } else if (binding && binding.kind === 'catchClause') {
    base = `error${n}`;
  } else if (binding) {
    const p = binding.path;
    let init = null;
    if (p.isVariableDeclarator && p.isVariableDeclarator()) init = p.node.init;
    if (p.isFunctionDeclaration && p.isFunctionDeclaration()) base = `fn${n}`;
    else if (init && init.type === 'ThisExpression') base = `vm${n}`;
    else if (init && init.type === 'ObjectExpression') base = `record${n}`;
    else if (init && init.type === 'ArrayExpression') base = `list${n}`;
    else if (init && init.type === 'NewExpression') base = `instance${n}`;
    else if (init && (init.type === 'FunctionExpression' || init.type === 'ArrowFunctionExpression')) base = `handler${n}`;
    else if (p.isFunction && p.isFunction()) base = `fn${n}`;
    else base = `local${n}`;
  } else base = `value${n}`;
  let out = base, i = 2;
  while (used.has(out)) out = base + '_' + (i++);
  used.add(out);
  return out;
}

function cleanScript(code, label) {
  let ast;
  try {
    ast = parser.parse(code, { sourceType: 'module', errorRecovery: false, plugins: ['objectRestSpread', 'optionalChaining', 'nullishCoalescingOperator'] });
  } catch (e) {
    console.warn('parse failed', label, e.message);
    return code;
  }
  // Basic syntax cleanup first
  traverse(ast, {
    UnaryExpression(p) {
      if (p.node.operator === '!' && p.node.argument.type === 'NumericLiteral' && (p.node.argument.value === 0 || p.node.argument.value === 1)) {
        p.replaceWith(t.booleanLiteral(p.node.argument.value === 0));
      }
    },
    BinaryExpression(p) {
      const { left, right, operator } = p.node;
      if (['==', '===', '!=', '!=='].includes(operator) && left.type === 'NumericLiteral' && right.type !== 'NumericLiteral') {
        p.node.left = right;
        p.node.right = left;
      }
    },
    CallExpression(p) {
      // Object(module.member)(...) -> module.member(...)
      const callee = p.node.callee;
      if (callee && callee.type === 'CallExpression' && callee.callee.type === 'Identifier' && callee.callee.name === 'Object' && callee.arguments.length === 1 && callee.arguments[0].type === 'MemberExpression') {
        p.node.callee = callee.arguments[0];
      }
    },
    ExpressionStatement(p) {
      if (p.node.expression.type === 'SequenceExpression') {
        const exprs = p.node.expression.expressions;
        const stmts = exprs.map(e => t.expressionStatement(e));
        p.replaceWithMultiple(stmts);
      }
    }
  });

  // Rename all obfuscated bindings
  const scopes = [];
  const seen = new Set();
  traverse(ast, {
    enter(p) {
      if (p.scope && !seen.has(p.scope)) { seen.add(p.scope); scopes.push(p.scope); }
    }
  });
  const used = new Set();
  traverse(ast, { Identifier(p) { if (!OBF_RE.test(p.node.name)) used.add(p.node.name); } });
  const renamePlan = [];
  for (const scope of scopes) {
    for (const key of Object.keys(scope.bindings)) {
      if (!OBF_RE.test(key)) continue;
      const binding = scope.bindings[key];
      renamePlan.push({ scope, key, binding });
    }
  }
  // rename outer scopes first
  renamePlan.sort((a, b) => (a.scope.path === ast.program ? -1 : 0) - (b.scope.path === ast.program ? -1 : 0));
  for (const item of renamePlan) {
    let oldName = item.key;
    // if already renamed via parent rename, find binding current name? path.scope.rename handles all refs
    if (!item.scope.bindings[oldName] && !item.scope.hasBinding(oldName)) continue;
    const nn = semanticName(oldName, item.binding, used);
    if (nn === oldName) continue;
    try { item.scope.rename(oldName, nn); } catch (e) { /* skip unsupported binding */ }
  }

  // Remove any remaining short obfuscated identifiers by textual fallback is not done here.
  return generate(ast, { comments: true, jsescOption: { minimal: true } }).code;
}

function cleanTemplate(html) {
  let out = html.replace(/!0\b/g, 'true').replace(/!1\b/g, 'false');
  // Normalize slot scope binders with multiple parameters.
  const tokenMap = new Map();
  out = out.replace(/<(template|div|span)\b([^>]*?)(\s#([A-Za-z0-9_-]+)="([^"]*)"|\sv-slot:([A-Za-z0-9_-]+)="([^"]*)")([^>]*)>/g,
    (m, tag, pre, full, hashName, hashVal, slotName, slotVal, post) => {
      const raw = hashVal !== undefined ? hashVal : slotVal;
      const name = hashName !== undefined ? hashName : slotName;
      if (!raw || !raw.includes(',')) return m;
      const parts = raw.split(',').map(x => x.trim()).filter(Boolean);
      const names = ['slotProps', 'slotIndex', 'slotItem', 'slotMeta'];
      parts.forEach((part, i) => {
        if (/^(?:arg|v)_\d+$/.test(part)) tokenMap.set(part, names[i] || `slotArg${i}`);
      });
      const nv = names[0];
      if (hashName !== undefined) return `<${tag}${pre} #${name}="${nv}"${post}>`;
      return `<${tag}${pre} v-slot:${name}="${nv}"${post}>`;
    });
  // Also handle single-arg slot-scope / v-slot with arg_N
  out = out.replace(/(\s#([A-Za-z0-9_-]+)=")((?:arg|v)_[\d]+)(")/g, (m, pre, name, tok, end) => {
    if (!tokenMap.has(tok)) tokenMap.set(tok, 'slotProps');
    return pre + tokenMap.get(tok) + end;
  });
  out = out.replace(/(\sv-slot(?::[A-Za-z0-9_-]+)?=")((?:arg|v)_[\d]+)(")/g, (m, pre, tok, end) => {
    if (!tokenMap.has(tok)) tokenMap.set(tok, 'slotProps');
    return pre + tokenMap.get(tok) + end;
  });
  // All remaining obfuscated tokens: event arrow params / interpolation locals.
  out = out.replace(/\b((?:arg|v)_\d+)\b/g, (m) => {
    if (tokenMap.has(m)) return tokenMap.get(m);
    let nv;
    if (m.startsWith('arg_')) nv = 'event' + m.slice(4);
    else nv = 'value' + m.slice(2);
    tokenMap.set(m, nv);
    return nv;
  });
  return out;
}

function splitSfc(src) {
  const m = src.match(/^([\s\S]*?)<script\b[^>]*>([\s\S]*?)<\/script>([\s\S]*)$/);
  if (!m) return null;
  let before = m[1], script = m[2], after = m[3];
  // transform template portion inside before
  before = before.replace(/<template\b[^>]*>[\s\S]*<\/template>/, tm => cleanTemplate(tm));
  return { before, script, after };
}

function processVue(file) {
  let src = fs.readFileSync(file, 'utf8');
  const parts = splitSfc(src);
  if (!parts) return false;
  let script = cleanScript(parts.script, file);
  // inject chunk css if available and not already present
  const mf = path.join(ROOT, 'docs/analysis/recovered-components.json');
  let chunkCss = null;
  if (fs.existsSync(mf)) {
    const manifest = JSON.parse(fs.readFileSync(mf, 'utf8'));
    const base = path.basename(file, '.vue');
    const rec = manifest.components.find(c => c.fileBase === base || path.basename(c.out) === path.basename(file));
    if (rec) {
      const cssDir = path.join(ROOT, 'frontend/src/styles/pages');
      if (fs.existsSync(cssDir)) {
        const semanticMap = {
          'chunk-029ab3e5': 'flow-render-base.css',
          'chunk-227a247f': 'digital-twin-scene-editor.css',
          'chunk-31279d4a': 'gb28181-device-detail-base.css',
          'chunk-3f39f833': 'preview-toolbar-base.css',
          'chunk-4673553b': 'share-preview-base.css',
          'chunk-589c9238': 'scene-template-ai-editor.css',
          'chunk-6ba85786': 'shared-page-base.css',
          'chunk-15063817': 'real-time-alarm-base.css',
          'chunk-45eff2f4': 'opcua-model-base.css',
          'chunk-5b3be599': 'virtual-device-data-base.css',
          'chunk-5ec96e96': 'restful-data-base.css',
          'chunk-6b2ec940': 'ops-dashboard-base.css',
          'chunk-6f18a6cb': 'siemens-s7-model-base.css',
          'chunk-7ba2c7b0': 'reporting-database-base.css',
          'chunk-9688f356': 'iec104-model-base.css',
          'chunk-a077461a': 'dlt645-model-add-base.css',
          'chunk-ecd906dc': 'modbus-register-base.css',
          'chunk-f30b4c2c': 'custom-report-dialog.css',
          'chunk-f5ca547c': 'modbus-data-template-base.css',
        };
        const cssFile = fs.readdirSync(cssDir).find(f => f === (semanticMap[rec.chunk] || rec.chunk + '.css'));
        if (cssFile) chunkCss = cssFile;
      }
    }
  }
  let after = parts.after;
  if (chunkCss && !/styles\/chunks\//.test(after)) {
    after = after.replace(/<\/style>\s*$/, '') + (after.trim() ? '\n' : '') + `<style src="@/styles/pages/${chunkCss}"></style>\n`;
  }
  fs.writeFileSync(file, parts.before + '<script>' + script + '</script>' + after);
  return true;
}

function processJs(file) {
  const src = fs.readFileSync(file, 'utf8');
  if (!/arg_\d+|v_\d+|!0|!1|Object\(/.test(src)) return false;
  const code = cleanScript(src, file);
  if (code && code !== src) fs.writeFileSync(file, code + '\n');
  return true;
}

function walk(dir, out) {
  for (const ent of fs.readdirSync(dir, { withFileTypes: true })) {
    if (['node_modules', 'dist', 'styles'].includes(ent.name)) continue;
    const p = path.join(dir, ent.name);
    if (ent.isDirectory()) walk(p, out);
    else if (/\.(vue|js)$/.test(ent.name)) out.push(p);
  }
  return out;
}

function main() {
  const files = walk(SRC, []);
  let v = 0, j = 0;
  for (const f of files) {
    try {
      if (f.endsWith('.vue')) { if (processVue(f)) v++; }
      else { if (processJs(f)) j++; }
    } catch (e) { console.error('FAIL', f, e.message); }
  }
  console.log('processed vue:', v, 'js:', j);
}
if (require.main === module) main();
module.exports = { cleanScript, cleanTemplate };
