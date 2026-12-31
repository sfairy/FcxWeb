#!/usr/bin/env node
/**
 * Extract real Vue single-file components from deobfuscated webpack chunks.
 * - reconstructs templates from compiled render functions
 * - recovers component options (data/methods/computed/...) with readable formatting
 * - generates API helper modules for recovered webpack modules
 */
const fs = require('fs');
const path = require('path');
const parser = require(path.resolve(__dirname, '../../frontend/node_modules/@babel/parser'));
const traverse = require(path.resolve(__dirname, '../../frontend/node_modules/@babel/traverse')).default;
const generate = require(path.resolve(__dirname, '../../frontend/node_modules/@babel/generator')).default;
const t = require(path.resolve(__dirname, '../../frontend/node_modules/@babel/types'));
const { createRenderConverter: createLosslessConverter } = require('./render_to_template');

const ROOT = path.resolve(__dirname, '../..');
const DEOBF = path.join(ROOT, 'docs/analysis/chunks/deobf');
const OUT_COMP = process.env.GEN_OUT_COMP || path.join(ROOT, 'frontend/src/components/recovered');
const OUT_API = process.env.GEN_OUT_API || path.join(ROOT, 'frontend/src/api/deobf');
const MANIFEST = process.env.GEN_MANIFEST || path.join(ROOT, 'docs/analysis/recovered-components.json');

const routeText = fs.readFileSync(path.join(ROOT, 'backend/src/routers/routes_table.go'), 'utf8');
const ROUTES = {};
for (const m of routeText.matchAll(/Path:\s*"([^"]+)",\s*Controller:\s*"([^"]+)",\s*Mapping:\s*"([^"]+)"/g)) {
  ROUTES[m[1].toLowerCase().replace(/^\//, '')] = { path: m[1], controller: m[2], mapping: m[3] };
}
const ROUTE_KEYS = Object.keys(ROUTES);

function constToRoute(name) {
  if (!name || name === 'POST' || name === 'GET' || name === 'PUT' || name === 'DELETE') return null;
  let low = name.toLowerCase();
  if (ROUTES[low]) return ROUTES[low].path;
  const parts = name.split('_').filter(Boolean);
  if (parts.length > 1) {
    const verbs = ['ADD', 'EDIT', 'DEL', 'DELETE', 'LIST', 'GET', 'SET', 'SAVE', 'UPDATE', 'CREATE'];
    const last = parts[parts.length - 1].toUpperCase();
    const rest = parts.slice(0, -1);
    const candidates = [];
    if (verbs.includes(last)) {
      const verb = last === 'DELETE' ? 'Del' : last.charAt(0) + last.slice(1).toLowerCase();
      candidates.push((verb + rest.map(w => w.charAt(0) + w.slice(1).toLowerCase()).join('')).toLowerCase());
      candidates.push((verb + rest.join('')).toLowerCase());
      candidates.push((rest.join('') + last).toLowerCase());
    }
    candidates.push(parts.join('').toLowerCase());
    for (const c of candidates) if (ROUTES[c]) return ROUTES[c].path;
  }
  // fuzzy normalized match
  const norm = low.replace(/[^a-z0-9]/g, '');
  for (const k of ROUTE_KEYS) {
    const kn = k.replace(/[^a-z0-9]/g, '');
    if (kn === norm) return ROUTES[k].path;
  }
  // heuristic aliases
  const aliases = {
    SNMPMODELSINGLE: '/snmpmodelget', SNMPMODELDELETE: '/snmpmodeldel',
    SAVEMIB: '/snmpmodelsavemib', GETMIBS: '/snmpmodelgetmibs', DELETEMIBS: '/snmpmodeldeletemibs',
    GETMIBSXML: '/snmpmodelimportxml', GET_HISTORY_MIBS: '/snmpmodelgethistorymibs',
  };
  if (aliases[name]) return aliases[name];
  return null;
}

function loadChunks() {
  const files = fs.readdirSync(DEOBF).filter(f => f.endsWith('.js'));
  const chunks = {};
  const modules = {};
  for (const file of files) {
    const src = fs.readFileSync(path.join(DEOBF, file), 'utf8');
    let ast;
    try { ast = parser.parse(src, { sourceType: 'script', errorRecovery: true }); } catch (e) { continue; }
    let mods;
    try { mods = ast.program.body[0].expression.arguments[0].elements[1]; } catch (e) { continue; }
    if (!mods || mods.type !== 'ObjectExpression') continue;
    const cid = file.split('.')[0];
    chunks[cid] = { file, src, ast, modules: {} };
    for (const prop of mods.properties) {
      if (!prop.value || prop.value.type !== 'FunctionExpression') continue;
      const id = String(prop.key.value || prop.key.name);
      const rec = { id, chunk: cid, file, node: prop.value, src };
      chunks[cid].modules[id] = rec;
      modules[id] = rec;
    }
  }
  return { chunks, modules };
}

function collectModuleVars(modNode) {
  // returns Map varName -> moduleId (last required module)
  const map = Object.create(null);
  const stmts = modNode.body.body;
  const visit = (node) => {
    if (!node || typeof node !== 'object') return;
    if (Array.isArray(node)) { node.forEach(visit); return; }
    if (node.type === 'VariableDeclarator' && t.isIdentifier(node.id) && node.init) {
      const calls = [];
      const findCalls = (n) => {
        if (!n || typeof n !== 'object') return;
        if (n.type === 'CallExpression' && t.isIdentifier(n.callee) && n.callee.name.startsWith('arg_') && n.arguments.length >= 1 && t.isStringLiteral(n.arguments[0])) calls.push(n.arguments[0].value);
        for (const k of Object.keys(n)) {
          if (['loc','start','end'].includes(k)) continue;
          const v = n[k];
          if (Array.isArray(v)) v.forEach(findCalls); else if (v && typeof v === 'object' && v.type) findCalls(v);
        }
      };
      if (node.init.type === 'CallExpression' || node.init.type === 'SequenceExpression') findCalls(node.init);
      if (calls.length) map[node.id.name] = calls[calls.length - 1];
    }
    for (const k of Object.keys(node)) {
      if (['loc','start','end'].includes(k)) continue;
      const v = node[k];
      if (Array.isArray(v)) v.forEach(visit); else if (v && typeof v === 'object' && v.type) visit(v);
    }
  };
  for (const st of stmts) {
    if (st.type === 'VariableDeclaration') {
      for (const d of st.declarations) visit(d);
    }
  }
  return map;
}

function collectInteropVars(modNode) {
  const map = Object.create(null);
  const stmts = modNode.body.body;
  for (const st of stmts) {
    if (st.type !== 'VariableDeclaration') continue;
    for (const d of st.declarations) {
      if (!t.isIdentifier(d.id) || !d.init) continue;
      const init = d.init;
      if (init.type === 'CallExpression' && init.callee.type === 'MemberExpression'
        && t.isIdentifier(init.callee.property) && init.callee.property.name === 'n'
        && init.arguments.length === 1 && t.isIdentifier(init.arguments[0])) {
        map[d.id.name] = init.arguments[0].name;
      }
    }
  }
  return map;
}

function findExports(modNode) {
  // returns map exportKey -> {fnName, fnNode}
  const exported = {};
  const declared = {};
  const stmts = modNode.body.body;
  for (const st of stmts) {
    if (st.type === 'VariableDeclaration') {
      for (const d of st.declarations) if (t.isIdentifier(d.id) && d.init) declared[d.id.name] = d.init;
    }
    if (st.type === 'FunctionDeclaration' && st.id) declared[st.id.name] = st;
  }
  // find arg_X.d(arg_Y, "key", function(){ return v_Z })
  const walk = (n) => {
    if (!n || typeof n !== 'object') return;
    if (n.type === 'CallExpression' && n.callee.type === 'MemberExpression' && t.isIdentifier(n.callee.property) && n.callee.property.name === 'd' && n.arguments.length >= 3 && t.isStringLiteral(n.arguments[1])) {
      const key = n.arguments[1].value;
      const fn = n.arguments[2];
      let target = null;
      if (fn.type === 'FunctionExpression') {
        for (const s of fn.body.body) if (s.type === 'ReturnStatement' && t.isIdentifier(s.argument)) target = s.argument.name;
      }
      exported[key] = target;
    }
    for (const k of Object.keys(n)) {
      if (['loc','start','end'].includes(k)) continue;
      const v = n[k];
      if (Array.isArray(v)) v.forEach(walk); else if (v && typeof v === 'object' && v.type) walk(v);
    }
  };
  stmts.forEach(walk);
  return { exported, declared };
}

function analyzeApiModule(mod) {
  // detect exported API wrappers: function returns wrapper promise that calls Object(v.g)(CONST, v.b.METHOD, data, opts)
  const { exported, declared } = findExports(mod.node);
  const result = {};
  let apiCount = 0;
  const findInNode = (root) => {
    let found = null;
    const walk = (n) => {
      if (found || !n || typeof n !== 'object') return;
      if (n.type === 'CallExpression') {
        const a = n.arguments;
        if (a.length >= 2 && a[0].type === 'MemberExpression' && a[0].property && a[0].property.type === 'Identifier' && /^[A-Z][A-Z0-9_]+$/.test(a[0].property.name)) {
          const methodNode = a[1];
          let method = null;
          if (methodNode.type === 'MemberExpression' && methodNode.property && methodNode.property.type === 'Identifier') method = methodNode.property.name;
          if (method && ['POST','GET','PUT','DELETE'].includes(method)) {
            found = { constant: a[0].property.name, method: method.toLowerCase(), dataArgs: a.slice(2) };
            return;
          }
        }
      }
      for (const k of Object.keys(n)) {
        if (['loc','start','end'].includes(k)) continue;
        const v = n[k];
        if (Array.isArray(v)) v.forEach(walk); else if (v && typeof v === 'object' && v.type) walk(v);
      }
    };
    walk(root);
    return found;
  };
  for (const [key, fnName] of Object.entries(exported)) {
    if (!fnName) continue;
    let fn = declared[fnName];
    if (!fn) continue;
    let found = findInNode(fn);
    // follow one or more indirections: function v_20(){ return v_21.apply(this, arguments) } / return v_21(...)
    if (!found) {
      const seen = new Set();
      let cur = fn;
      while (!found && cur) {
        let nextName = null;
        const walkCalls = (n) => {
          if (nextName || !n || typeof n !== 'object') return;
          if (n.type === 'CallExpression') {
            // v_21.apply(this, arguments) or v_21(...)
            let cand = null;
            if (n.callee.type === 'MemberExpression' && n.callee.object.type === 'Identifier' && n.callee.object.name !== 'Object') cand = n.callee.object.name;
            if (n.callee.type === 'Identifier' && declared[n.callee.name] && n.callee.name !== fnName) cand = n.callee.name;
            if (cand && declared[cand] && !seen.has(cand)) { nextName = cand; return; }
          }
          for (const k of Object.keys(n)) { if (['loc','start','end'].includes(k)) continue; const v = n[k]; if (Array.isArray(v)) v.forEach(walkCalls); else if (v && typeof v === 'object' && v.type) walkCalls(v); }
        };
        walkCalls(cur);
        if (!nextName) break;
        seen.add(nextName);
        cur = declared[nextName];
        found = findInNode(cur);
      }
    }
    if (found) { result[key] = found; apiCount++; }
  }
  return apiCount ? result : null;
}

// ------------------------------------------------------------------ render -> template
function q(s) { return JSON.stringify(s); }
function wrapExpr(e) { return e; }

function createRenderConverter(renderFn, modNodeVar) {
  const body = renderFn.body.body;
  let selfAlias = 'this';
  let createAlias = null;
  const aliasThis = new Set(['this']);
  // parse var declarations at top
  for (const st of body) {
    if (st.type === 'VariableDeclaration') {
      for (const d of st.declarations) {
        if (d.init && d.init.type === 'ThisExpression') aliasThis.add(d.id.name);
        if (d.init && d.init.type === 'MemberExpression' && d.init.property && d.init.property.name === '_c') createAlias = d.id.name;
        if (d.init && d.init.type === 'MemberExpression' && d.init.property && d.init.property.name === '$createElement') createAlias = d.id.name;
      }
    }
  }
  // fallback find `_self._c` maybe directly this._c; detect createElement identifier assigned elsewhere
  const walkFind = (n) => {
    if (!n || typeof n !== 'object') return;
    if (n.type === 'VariableDeclarator' && n.init && n.init.type === 'MemberExpression' && n.init.property && n.init.property.name === '_c') createAlias = n.id.name;
    for (const k of Object.keys(n)) {
      if (['loc','start','end'].includes(k)) continue;
      const v = n[k];
      if (Array.isArray(v)) v.forEach(walkFind); else if (v && typeof v === 'object' && v.type) walkFind(v);
    }
  };
  if (!createAlias) walkFind(renderFn);

  function isAliasThis(name) { return aliasThis.has(name); }

  // rewrite an expression AST to template text, replacing instance alias access
  function exprToText(node) {
    // clone via generate after transformation
    const clone = t.cloneNode(node, true);
    function transform(n, parent) {
      if (!n || typeof n !== 'object') return n;
      if (Array.isArray(n)) { n.forEach(x => transform(x)); return n; }
      if (n.type === 'MemberExpression' && n.object.type === 'Identifier' && isAliasThis(n.object.name)) {
        // v_165.prop -> prop ; v_165.$t -> $t
        n.object = t.thisExpression(); // then cleanup below
      }
      if (n.type === 'CallExpression' && n.callee.type === 'MemberExpression' && n.arguments.length === 1) {
        const prop = n.callee.property;
        const obj = n.callee.object;
        const isThis = obj.type === 'ThisExpression' || (obj.type === 'Identifier' && isAliasThis(obj.name));
        if (isThis && prop.type === 'Identifier' && prop.name === '_s') {
          return transform(n.arguments[0]);
        }
      }
      for (const k of Object.keys(n)) {
        if (['loc','start','end'].includes(k)) continue;
        if (k === 'object' || k === 'callee' || k === 'arguments' || k === 'properties' || k === 'value' || k === 'key') {
          // generic recursion below
        }
        const v = n[k];
        if (Array.isArray(v)) { for (let i = 0; i < v.length; i++) { const r = transform(v[i]); if (r !== v[i]) v[i] = r; } }
        else if (v && typeof v === 'object' && v.type) { const r = transform(v); if (r !== v) n[k] = r; }
      }
      return n;
    }
    transform(clone);
    // Clean `this.` prefixes: in templates, this.foo -> foo. Replace ThisExpression member roots by identifier directly.
    function stripThis(n, parent) {
      if (!n || typeof n !== 'object') return n;
      if (Array.isArray(n)) { n.forEach(x => stripThis(x)); return n; }
      if (n.type === 'MemberExpression' && n.object.type === 'ThisExpression') {
        const prop = n.property;
        if (prop.type === 'Identifier') {
          // return a member with dummy then fix: simplest replace whole with identifier when no computed chain?
        }
      }
      return n;
    }
    let code = generate(clone, { compact: true, jsescOption: { minimal: true } }).code;
    // remove `this.` member prefixes (safe for simple property refs in template scope)
    code = code.replace(/\bthis\./g, '');
    return code;
  }

  function unwrapExpr(n) {
    if (!n || typeof n !== 'object') return '';
    // if this._s(x) -> x; _v etc
    if (n.type === 'CallExpression' && n.callee.type === 'MemberExpression' && n.callee.property && n.callee.property.name === '_s' && n.arguments.length === 1) return exprToText(n.arguments[0]);
    return exprToText(n);
  }

  function literalOrExpr(node) {
    if (node.type === 'StringLiteral') return { literal: node.value };
    if (node.type === 'NumericLiteral' || node.type === 'BooleanLiteral') return { literal: String(node.value) };
    if (node.type === 'NullLiteral') return { literal: '' };
    return { expr: exprToText(node) };
  }

  function attrString(name, node) {
    const r = literalOrExpr(node);
    if (r.literal !== undefined) return ` ${name}="${String(r.literal).replace(/"/g, '&quot;')}"`;
    return ` :${name}="${escapeAttr(r.expr)}"`;
  }

  function escapeAttr(s) {
    // template attribute cannot contain raw double quotes inside expression; Vue allows &quot;?
    return String(s).replace(/"/g, '&quot;');
  }

  function directiveString(d) {
    if (!d) return '';
    let dir = d.name;
    let arg = '';
    if (d.arg) arg = ':' + (d.arg.type === 'StringLiteral' ? d.arg.value : exprToText(d.arg));
    let mods = '';
    if (d.modifiers) {
      mods = '.' + d.modifiers.map(m => m.type === 'Identifier' ? m.name : m.value).join('.');
    }
    let val = '';
    if (d.value !== undefined && d.value !== null) {
      if (t.isNode(d.value)) {
        // v-show value expression etc
        let e = d.expression ? d.expression : exprToText(d.value);
        if (typeof e === 'string') e = e.replace(/^\[|\]$/g, '');
        val = `="${escapeAttr(e)}"`;
      }
    }
    return ` v-${dir}${arg}${mods}${val}`;
  }

  function renderVNode(node) {
    // returns array of strings (template fragments)
    if (!node) return [];
    if (node.type === 'StringLiteral') return [node.value];
    if (node.type === 'FunctionExpression') return [];
    if (node.type === 'ConditionalExpression') {
      return [`<template v-if="${escapeAttr(exprToText(node.test))}">`, ...renderChildren([node.consequent]), `</template><template v-else>`, ...renderChildren([node.alternate]), `</template>`];
    }
    if (node.type !== 'CallExpression') {
      // array literal children?
      if (node.type === 'ArrayExpression') return renderChildren(node.elements);
      return [];
    }
    const callee = node.callee;
    const args = node.arguments;
    // helper calls on this alias: v_165._v(...) etc
    if (callee.type === 'MemberExpression' && callee.object.type === 'Identifier' && isAliasThis(callee.object.name) && callee.property.type === 'Identifier') {
      const h = callee.property.name;
      if (h === '_v') return [renderText(args[0])];
      if (h === '_e') return [];
      if (h === '_l') return renderList(args[0], args[1], args[2]);
      if (h === '_t') return [`<slot name="${args[0] && args[0].type === 'StringLiteral' ? args[0].value : exprToText(args[0])}"/>`];
      if (h === '_u') return renderScopedSlots(args[0]);
      if (h === '_m') return [];
      if (h === '_k') return [];
      if (h === '_b') return [];
      if (h === '_g') return [];
      if (h === '_f') return [];
      if (h === '$createElement' || h === '_c') return renderElement(args);
    }
    // createElement alias (identifier)
    if (callee.type === 'Identifier' && (callee.name === createAlias || /^v_\d+$/.test(callee.name))) {
      return renderElement(args);
    }
    // SequenceExpression callee (0, this._self._c)
    if (callee.type === 'SequenceExpression') {
      const last = callee.expressions[callee.expressions.length - 1];
      if (last.type === 'MemberExpression' && last.property.type === 'Identifier' && last.property.name === '_c') return renderElement(args);
    }
    if (callee.type === 'MemberExpression' && callee.property.type === 'Identifier' && callee.property.name === '_c') {
      return renderElement(args);
    }
    // $createElement alias
    if (callee.type === 'Identifier' && createAlias && callee.name === createAlias) return renderElement(args);
    return [];
  }

  function renderText(node) {
    if (!node) return '';
    if (node.type === 'StringLiteral') return node.value;
    // _s(expr)
    if (node.type === 'CallExpression' && node.callee.type === 'MemberExpression' && node.callee.property && node.callee.property.name === '_s' && node.arguments.length === 1) {
      return `{{ ${stripThisText(unwrapExpr(node))} }}`;
    }
    if (node.type === 'CallExpression' && node.callee.type === 'MemberExpression' && node.callee.property && /^_/.test(node.callee.property.name)) {
      // nested vnode helper
      return renderVNode(node).join('');
    }
    return `{{ ${stripThisText(exprToText(node))} }}`;
  }

  function stripThisText(s) { return String(s).replace(/\bthis\./g, ''); }

  function renderChildren(arr) {
    if (!arr) return [];
    const out = [];
    const list = Array.isArray(arr) ? arr : [arr];
    for (const child of list) out.push(...renderVNode(child));
    return out;
  }

  function renderList(listExpr, fnExpr, aliasIdx) {
    // render fn like function(arg_179, arg_180){ return v_166("template", {...}, [...]) }
    if (!fnExpr || fnExpr.type !== 'FunctionExpression') return [];
    const params = fnExpr.params.map(p => t.isIdentifier(p) ? p.name : 'item');
    const pText = params.length >= 2 ? `(${params[0]}, ${params[1]})` : (params[0] || 'item');
    let bodyNode = fnExpr.body;
    // arrow/body: find return expression
    let ret = null;
    if (bodyNode.type === 'BlockStatement') {
      const r = bodyNode.body.filter(s => s.type === 'ReturnStatement');
      if (r.length) ret = r[r.length - 1].argument;
    } else ret = bodyNode;
    const inner = ret ? renderVNode(ret) : [];
    // attach v-for to global tag wrapper (template)
    return [`<template v-for="${pText} in ${escapeAttr(exprToText(listExpr))}">`, ...inner, `</template>`];
  }

  function renderScopedSlots(arrNode) {
    if (!arrNode || arrNode.type !== 'ArrayExpression') return [];
    const out = [];
    for (const el of arrNode.elements) {
      if (!el || el.type !== 'ObjectExpression') continue;
      let key = null, fn = null;
      for (const p of el.properties) {
        const k = p.key && (p.key.name || p.key.value);
        if (k === 'key' && p.value.type === 'StringLiteral') key = p.value.value;
        if (k === 'fn' && p.value.type === 'FunctionExpression') fn = p.value;
      }
      if (key == null || !fn) continue;
      const params = fn.params.map(p => t.isIdentifier(p) ? p.name : 'scope');
      const paramText = params.length ? params.join(', ') : '';
      const rets = fn.body.body.filter(s => s.type === 'ReturnStatement');
      const inner = rets.length ? renderVNode(rets[rets.length - 1].argument) : [];
      out.push(`<template #${key}${paramText ? '="' + paramText + '"' : ''}>`, ...inner, `</template>`);
    }
    return out;
  }

  function renderElement(args) {
    if (!args || !args.length) return [];
    const tagNode = args[0];
    let tag = null;
    if (tagNode.type === 'StringLiteral') tag = tagNode.value;
    else if (tagNode.type === 'Identifier') {
      // local component variable: look up in components mapping later; keep identifier
      tag = tagNode.name;
    } else return [];
    if (tag === 'template' && args.length === 1) return renderChildren(args[0]);
    let attrs = {};
    let children = [];
    let dataNode = null;
    if (args.length >= 2) {
      if (args[1].type === 'ObjectExpression') { dataNode = args[1]; }
      if (args.length >= 3) {
        if (args[2].type === 'ArrayExpression') children = args[2].elements;
        else if (args[1].type === 'ArrayExpression') { children = args[1].elements; dataNode = null; }
      }
      if (args.length === 2 && args[1].type === 'ArrayExpression') { children = args[1].elements; dataNode = null; }
    }
    let outAttrs = [];
    let directives = [];
    let scopedSlots = [];
    let events = [];
    let styleStr = [];
    let classStr = [];
    let vShow = null;
    let ref = null;
    if (dataNode) {
      for (const p of dataNode.properties) {
        if (!p.key || p.type !== 'ObjectProperty') continue;
        const k = p.key.name || p.key.value;
        const v = p.value;
        if (k === 'staticClass') {
          if (v.type === 'StringLiteral') classStr.push(v.value);
        } else if (k === 'class') {
          outAttrs.push(` :class="${escapeAttr(exprToText(v))}"`);
        } else if (k === 'staticStyle') {
          if (v.type === 'ObjectExpression') {
            const parts = [];
            for (const sp of v.properties) {
              if (sp.type === 'ObjectProperty') {
                const sk = sp.key.value || sp.key.name;
                let sv = '';
                if (sp.value.type === 'StringLiteral') sv = sp.value.value;
                else if (sp.value.type === 'NumericLiteral') sv = String(sp.value.value);
                else sv = exprToText(sp.value);
                parts.push(`${sk}: ${sv}`);
              }
            }
            if (parts.length) styleStr.push(parts.join('; '));
          } else if (v.type === 'StringLiteral') styleStr.push(v.value);
        } else if (k === 'style') {
          outAttrs.push(` :style="${escapeAttr(exprToText(v))}"`);
        } else if (k === 'attrs') {
          if (v.type === 'ObjectExpression') {
            for (const ap of v.properties) {
              if (ap.type !== 'ObjectProperty') continue;
              const ak = ap.key.value || ap.key.name;
              const av = ap.value;
              if (ak === 'slot' && av.type === 'StringLiteral') { outAttrs.push(` slot="${av.value}"`); continue; }
              if (ak === 'key' || ak.startsWith('data-v-')) continue;
              outAttrs.push(attrString(ak, av));
            }
          }
        } else if (k === 'on') {
          if (v.type === 'ObjectExpression') {
            for (const ep of v.properties) {
              if (ep.type !== 'ObjectProperty') continue;
              const evt = ep.key.value || ep.key.name;
              events.push(` @${evt}="${escapeAttr(handlerToText(ep.value))}"`);
            }
          }
        } else if (k === 'directives') {
          if (v.type === 'ArrayExpression') {
            for (const de of v.elements) {
              if (!de || de.type !== 'ObjectExpression') continue;
              const obj = {};
              for (const dp of de.properties) {
                if (dp.type !== 'ObjectProperty') continue;
                const dk = dp.key.value || dp.key.name;
                if (dk === 'name' && dp.value.type === 'StringLiteral') obj.name = dp.value.value;
                else if (dk === 'value') {
                  if (dp.value.type === 'StringLiteral') obj.expression = dp.value.value;
                  else obj.value = dp.value;
                } else if (dk === 'expression' && dp.value.type === 'StringLiteral') obj.rawExpression = dp.value.value;
                else if (dk === 'arg' && dp.value.type === 'StringLiteral') obj.arg = dp.value;
                else if (dk === 'modifiers' && dp.value.type === 'ArrayExpression') obj.modifiers = dp.value.elements;
              }
              if (obj.name) directives.push(obj);
            }
          }
        } else if (k === 'model') {
          if (v.type === 'ObjectExpression') {
            let exprText = null;
            for (const mp of v.properties) {
              if (mp.type !== 'ObjectProperty') continue;
              const mk = mp.key.name || mp.key.value;
              if (mk === 'expression' && mp.value.type === 'StringLiteral') exprText = mp.value.value;
              if (mk === 'value' && exprText == null) exprText = exprToText(mp.value);
            }
            if (exprText != null) outAttrs.push(` v-model="${escapeAttr(stripThisText(exprText))}"`);
          }
        } else if (k === 'scopedSlots') {
          // v_165._u([...]) or direct array
          if (v.type === 'CallExpression' && v.arguments.length && v.arguments[0].type === 'ArrayExpression') {
            scopedSlots.push(...renderScopedSlots(v.arguments[0]));
          } else if (v.type === 'ArrayExpression') scopedSlots.push(...renderScopedSlots(v));
        } else if (k === 'ref') {
          ref = exprToText(v);
        } else if (k === 'key') {
          outAttrs.push(attrString('key', v));
        } else if (k === 'nativeOn') {
          if (v.type === 'ObjectExpression') {
            for (const ep of v.properties) {
              if (ep.type !== 'ObjectProperty') continue;
              const evt = ep.key.value || ep.key.name;
              events.push(` @${evt}.native="${escapeAttr(handlerToText(ep.value))}"`);
            }
          }
        }
      }
    }
    // directives
    for (const d of directives) {
      if (d.name === 'show') {
        let e = d.value ? exprToText(d.value) : (d.rawExpression || d.expression || '');
        if (e === null || e === undefined) e = '';
        if (typeof e === 'string' && e.startsWith('[') && e.endsWith(']')) e = e.slice(1, -1);
        outAttrs.push(` v-show="${escapeAttr(stripThisText(e))}"`);
      } else if (d.name === 'decorator') {
        let e = d.value ? exprToText(d.value) : (d.rawExpression || d.expression || '');
        outAttrs.push(` v-decorator="${escapeAttr(stripThisText(e))}"`);
      } else if (d.name === 'model') {
        const val = d.value ? unwrapExpr(d.value) : (d.rawExpression || d.expression || '');
        outAttrs.push(` v-model="${escapeAttr(stripThisText(val))}"`);
      } else if (d.name) {
        let e = d.value ? exprToText(d.value) : (d.rawExpression || d.expression || '');
        if (typeof e === 'string' && e.startsWith('[') && e.endsWith(']')) e = e.slice(1, -1);
        outAttrs.push(` v-${d.name}="${escapeAttr(stripThisText(e))}"`);
      }
    }
    if (ref) outAttrs.push(attrString('ref', { type: 'StringLiteral', value: ref }));
    if (classStr.length) outAttrs.push(` class="${classStr.join(' ').replace(/"/g, '&quot;')}"`);
    if (styleStr.length) outAttrs.push(` style="${styleStr.join('; ').replace(/"/g, '&quot;')}"`);
    // children render
    let childStr = '';
    if (children && children.length) {
      const parts = renderChildren(children);
      childStr = parts.join('');
      // remove empty comments
    }
    childStr = childStr.replace(/<!---->/g, '');
    // normalize component tag names: imported local component identifiers stay (components mapping resolves)
    let tagOut = tag;
    if (/^v_\d+$/.test(tagOut)) {
      // local component variable; components map will translate. Keep marker placeholder? We'll map via rename later.
    }
    const selfClosingTags = new Set(['img','input','br','hr','meta','link']);
    const attrAll = outAttrs.join('') + events.join('');
    const slots = scopedSlots.join('');
    let inner = childStr + slots;
    if (selfClosingTags.has(tag) && !inner) return [`<${tagOut}${attrAll}/>`];
    if (!inner) return [`<${tagOut}${attrAll}></${tagOut}>`];
    return [`<${tagOut}${attrAll}>`, inner, `</${tagOut}>`];
  }

  function handlerToText(node) {
    // event handler in render data: on: { click: v_221.showAddModal } or function(arg){ return v_221.foo(arg) }
    if (node.type === 'FunctionExpression') {
      const params = node.params.map(p => t.isIdentifier(p) ? p.name : 'e');
      const body = node.body.body;
      if (body.length === 1 && body[0].type === 'ReturnStatement' && body[0].argument) {
        const ret = body[0].argument;
        // function($event){ return foo($event) } -> foo
        if (ret.type === 'CallExpression' && ret.callee.type === 'MemberExpression' && ret.callee.object.type === 'Identifier' && isAliasThis(ret.callee.object.name) && ret.arguments.length === params.length) {
          const same = ret.arguments.every((a, i) => a.type === 'Identifier' && a.name === params[i]);
          if (same) return exprToText(ret.callee).replace(/^this\./, '');
        }
      }
      // inline arrow: convert function body to expression with params
      const p = params.join(', ');
      let code = generate(node, { compact: true }).code;
      code = code.replace(/\bthis\./g, '').replace(/\bv_\d+\./g, '');
      // if body single expression statement call
      if (body.length === 1 && body[0].type === 'ReturnStatement') {
        return `(${p}) => (${stripThisText(exprToText(body[0].argument)).replace(/\bv_\d+\./g, '')})`;
      }
      const bodyCode = stripThisText(exprToTextFunctionBody(node)).replace(/\bv_(\d+)\./g, '');
      if (bodyCode.length < 180) return `(${p}) => { ${bodyCode} }`;
      // fallback: reference a method if call-only
      return `(${p}) => { ${bodyCode} }`;
    }
    let e = exprToText(node);
    e = e.replace(/\bthis\./g, '').replace(/\bv_\d+\./g, '');
    return e;
  }

  function exprToTextFunctionBody(fn) {
    // render sequential statements into compact code without braces
    try {
      return fn.body.body.map(st => generate(st, { compact: true }).code).join(' ').replace(/\bthis\./g, '');
    } catch (e) {
      return '';
    }
  }

  function convertRoot() {
    const rets = body.filter(s => s.type === 'ReturnStatement');
    if (!rets.length) return '';
    const ret = rets[rets.length - 1].argument;
    let html = renderVNode(ret).join('');
    html = html.replace(/<!---->/g, '');
    if (ret && ret.type === 'ConditionalExpression') {
      html = '<div class="recovered-conditional-root">' + html + '</div>';
    }
    return html;
  }
  return { convertRoot };
}

module.exports = { loadChunks, analyzeApiModule, collectModuleVars, createRenderConverter };

// ------------------------------------------------------------------ generation main
function main() {
  fs.mkdirSync(OUT_COMP, { recursive: true });
  fs.mkdirSync(OUT_API, { recursive: true });
  const { chunks, modules } = loadChunks();

  // analyze all modules for API info / component options / exports
  const modMeta = {};
  const components = [];
  for (const [cid, chunk] of Object.entries(chunks)) {
    for (const [mid, mod] of Object.entries(chunk.modules)) {
      const exportsInfo = findExports(mod.node);
      const apiInfo = analyzeApiModule(mod);
      let comp = null;
      const optionsByVar = {};
      const aliasOf = {};
      const stmts = mod.node.body.body;
      for (const st of stmts) {
        if (st.type !== 'VariableDeclaration') continue;
        for (const d of st.declarations) {
          if (!t.isIdentifier(d.id) || !d.init) continue;
          let objNode = null;
          if (d.init.type === 'ObjectExpression') objNode = d.init;
          else if (d.init.type === 'SequenceExpression') {
            const last = d.init.expressions[d.init.expressions.length - 1];
            if (last && last.type === 'ObjectExpression') objNode = last;
          } else if (d.init.type === 'Identifier') {
            aliasOf[d.id.name] = d.init.name;
          }
          if (objNode) {
            const np = objNode.properties.find(x => x.key && (x.key.name === 'name' || x.key.value === 'name'));
            const explicitName = np && np.value.type === 'StringLiteral' ? np.value.value : null;
            const hasCompKey = objNode.properties.some(x => x.key && ['data', 'methods', 'render', 'computed', 'props', 'mixins', 'mounted', 'watch', 'authorize'].includes(x.key.name || x.key.value));
            if (hasCompKey) optionsByVar[d.id.name] = { objNode, name: explicitName };
          }
        }
      }
      let optionsVar = null, optionsNode = null, renderFn = null, compName = null;
      let chosenWrapperVar = null, chosenExportKey = null, wrapperNameMap = {}, staticFnsByVar = {};
      if (Object.keys(optionsByVar).length) {
        // resolve alias chain
        const aliasTarget = (name) => { let cur = name, seen = new Set(); while (aliasOf[cur] && !seen.has(cur)) { seen.add(cur); cur = aliasOf[cur]; } return cur; };
        const wrapperByVar = Object.create(null);
        // pass 1: collect top-level wrapper variable declarations (normalizeComponent call)
        for (const st of stmts) {
          if (st.type !== 'VariableDeclaration') continue;
          for (const d of st.declarations) {
            if (!t.isIdentifier(d.id) || !d.init) continue;
            let expr = d.init;
            if (expr.type === 'SequenceExpression') expr = expr.expressions[expr.expressions.length - 1];
            if (expr && expr.type === 'MemberExpression' && t.isIdentifier(expr.property) && expr.property.name === 'exports'
              && expr.object && expr.object.type === 'CallExpression') expr = expr.object;
            if (expr && expr.type === 'CallExpression' && expr.arguments.length >= 2 && t.isIdentifier(expr.arguments[0]) && expr.arguments[1].type === 'FunctionExpression') {
              const target = aliasTarget(expr.arguments[0].name);
              const renderCode = generate(expr.arguments[1], { comments: false }).code;
              const looksLikeRender = /\b_c\b|\$createElement|\._c\b|\._v\b/.test(renderCode);
              if (optionsByVar[target] && looksLikeRender) {
                const staticArg = expr.arguments[2];
                const staticRenderFns = staticArg && staticArg.type === 'ArrayExpression'
                  ? staticArg.elements.filter((e) => e && e.type === 'FunctionExpression')
                  : [];
                wrapperByVar[d.id.name] = { target, renderFn: expr.arguments[1], staticRenderFns, argVar: expr.arguments[0].name, varName: d.id.name };
                staticFnsByVar[d.id.name] = staticRenderFns;
                wrapperNameMap[d.id.name] = optionsByVar[target].name || ('Module_' + mid);
              }
            }
          }
        }
        // find wrapper vars referenced by export assignments / export d calls
        const findWrapperRef = (n) => {
          if (!n || typeof n !== 'object') return null;
          if (Array.isArray(n)) { for (const x of n) { const r = findWrapperRef(x); if (r) return r; } return null; }
          if (n.type === 'Identifier' && Object.prototype.hasOwnProperty.call(wrapperByVar, n.name)) return n.name;
          if (n.type === 'MemberExpression' && n.object && n.object.type === 'Identifier' && Object.prototype.hasOwnProperty.call(wrapperByVar, n.object.name)) return n.object.name;
          for (const k of Object.keys(n)) {
            if (['loc','start','end'].includes(k)) continue;
            const v = n[k];
            const r = findWrapperRef(v);
            if (r) return r;
          }
          return null;
        };
        const exportRefs = {};
        const scanExport = (n) => {
          if (!n || typeof n !== 'object') return;
          if (Array.isArray(n)) { n.forEach(scanExport); return; }
          if (n.type === 'FunctionExpression' || n.type === 'ArrowFunctionExpression') {
            // still allow scanning function body for export d return? skip nested fn bodies except export registration fn
            const r = findWrapperRef(n.body);
            if (r) exportRefs['__fn__' + (n.start || '')] = r;
            return;
          }
          if (n.type === 'AssignmentExpression' && n.left.type === 'MemberExpression' && n.left.object.type === 'Identifier' && /^arg_\d+$/.test(n.left.object.name)) {
            const key = n.left.property && (n.left.property.name || n.left.property.value);
            if (key === 'default' || key === 'a' || key === 'exports') {
              const r = findWrapperRef(n.right);
              if (r) exportRefs[key] = r;
            }
          }
          if (n.type === 'CallExpression' && n.callee.type === 'MemberExpression' && t.isIdentifier(n.callee.property) && n.callee.property.name === 'd' && n.arguments.length >= 3 && t.isStringLiteral(n.arguments[1])) {
            const key = n.arguments[1].value;
            const fn = n.arguments[2];
            if (fn && (fn.type === 'FunctionExpression' || fn.type === 'ArrowFunctionExpression')) {
              for (const s of fn.body.body || []) if (s.type === 'ReturnStatement') {
                const r = findWrapperRef(s.argument);
                if (r) exportRefs[key] = r;
              }
            }
          }
          for (const k of Object.keys(n)) {
            if (['loc','start','end'].includes(k)) continue;
            const v = n[k];
            if (Array.isArray(v)) v.forEach(scanExport); else if (v && typeof v === 'object' && v.type) scanExport(v);
          }
        };
        stmts.forEach(scanExport);
        // choose wrapper referenced by module export (prefer default, then exports, then a/named export)
        const pickOrder = ['default', 'exports', ...Object.keys(exportRefs).filter(k => k !== 'default' && k !== 'exports')];
        for (const key of pickOrder) {
          if (exportRefs[key] && wrapperByVar[exportRefs[key]]) {
            chosenExportKey = key;
            chosenWrapperVar = exportRefs[key];
            break;
          }
        }
        // fallback: first wrapper found (previous behavior)
        if (!chosenWrapperVar) {
          for (const [wn, w] of Object.entries(wrapperByVar)) { chosenWrapperVar = wn; break; }
        }
        if (chosenWrapperVar && wrapperByVar[chosenWrapperVar]) {
          const wi = wrapperByVar[chosenWrapperVar];
          if (!wi || !optionsByVar[wi.target]) { console.error('BAD_WRAPPER', mid, chosenWrapperVar, JSON.stringify(wi), Object.keys(optionsByVar)); process.exit(1); }
          optionsVar = wi.target; optionsNode = optionsByVar[optionsVar].objNode; renderFn = wi.renderFn;
          compName = optionsByVar[optionsVar].name || ('Module_' + mid);
        } else {
          // component with render option property
          for (const [vn, info] of Object.entries(optionsByVar)) {
            const rp = info.objNode.properties.find(x => x.key && (x.key.name === 'render' || x.key.value === 'render'));
            if (rp && rp.value.type === 'FunctionExpression') { optionsVar = vn; optionsNode = info.objNode; renderFn = rp.value; compName = info.name || ('Module_' + mid); break; }
          }
        }
      }
      if (optionsVar && renderFn) {
        comp = { chunk: cid, file: chunk.file, moduleId: mid, module: mod, optionsVar, optionsNode, renderFn, staticRenderFns: (chosenWrapperVar && staticFnsByVar[chosenWrapperVar]) || [], name: compName, wrapperVar: chosenWrapperVar, defaultExportKey: chosenExportKey };
        components.push(comp);
      }
      modMeta[mid] = { cid, mod, exportsInfo, apiInfo, comp, wrapperNameMap };
    }
  }
  if (process.env.GEN_ONLY_IDS) {
    const wanted = new Set(process.env.GEN_ONLY_IDS.split(',').map(x => x.trim()).filter(Boolean));
    const filtered = components.filter(c => wanted.has(c.name) || wanted.has(c.moduleId) || wanted.has(c.name + '@' + c.chunk) || wanted.has(c.chunk + ':' + c.moduleId));
    components.length = 0;
    for (const c of filtered) components.push(c);
  }
  // assign unique output file base names
  const nameCount = {};
  for (const c of components) nameCount[c.name] = (nameCount[c.name] || 0) + 1;
  for (const c of components) c.fileBase = nameCount[c.name] > 1 ? (c.name + '__' + c.chunk) : c.name;

  // determine default export key per component module (fallback for components without explicit export assignment)
  for (const c of components) {
    if (c.wrapperVar && c.defaultExportKey) continue;
    const stmts = c.module.node.body.body;
    const aliasTo = {};
    for (const st of stmts) if (st.type === 'VariableDeclaration') for (const d of st.declarations) {
      if (t.isIdentifier(d.id) && d.init && d.init.type === 'Identifier') aliasTo[d.id.name] = d.init.name;
    }
    const resolve = (n) => { let cur = n, seen = new Set(); while (aliasTo[cur] && !seen.has(cur)) { seen.add(cur); cur = aliasTo[cur]; } return cur; };
    let wrapperVar = c.wrapperVar || null;
    if (!wrapperVar) {
      for (const st of stmts) if (st.type === 'VariableDeclaration') for (const d of st.declarations) {
        if (!t.isIdentifier(d.id) || !d.init) continue;
        let expr = d.init;
        if (expr.type === 'SequenceExpression') expr = expr.expressions[expr.expressions.length - 1];
        if (expr && expr.type === 'MemberExpression' && t.isIdentifier(expr.property) && expr.property.name === 'exports' && expr.object && expr.object.type === 'CallExpression') expr = expr.object;
        if (expr && expr.type === 'CallExpression' && expr.arguments.length >= 2 && t.isIdentifier(expr.arguments[0]) && resolve(expr.arguments[0].name) === c.optionsVar) wrapperVar = d.id.name;
      }
    }
    const ex = findExports(c.module.node);
    c.defaultExportKey = Object.keys(ex.exported).find(k => ex.exported[k] === wrapperVar) || 'a';
    c.wrapperVar = wrapperVar;
  }

  // API modules: synthesize files
  const apiGenerated = new Set();
  function ensureApiFile(mid, meta) {
    if (apiGenerated.has(mid)) return true;
    if (fs.existsSync(path.join(OUT_API, mid + '.js'))) { apiGenerated.add(mid); return true; }
    const info = meta.apiInfo;
    const lines = ['// Recovered API wrapper module ' + mid, 'import request from "@/utils/request"', ''];
    for (const [key, f] of Object.entries(info)) {
      const url = constToRoute(f.constant);
      const urlExpr = url ? JSON.stringify(url) : JSON.stringify('/' + f.constant.toLowerCase());
      const method = f.method;
      // determine extra args: data args count from function body params? just accept (data, config)
      const argNames = ['data', 'extra'];
      if (method === 'get' || method === 'delete') {
        lines.push(`export function ${key}(data, extra) { return request(Object.assign({ url: ${urlExpr}, method: ${JSON.stringify(method)}, params: data }, extra || {})) }`);
      } else {
        lines.push(`export function ${key}(data, extra) { return request(Object.assign({ url: ${urlExpr}, method: ${JSON.stringify(method)}, data }, extra || {})) }`);
      }
    }
    fs.writeFileSync(path.join(OUT_API, mid + '.js'), lines.join('\n') + '\n');
    apiGenerated.add(mid);
    return true;
  }

  // helper modules for async runtime etc
  const helperModules = {
    c7eb: 'import runtime from "regenerator-runtime/runtime-module"\nexport default function regenerator() { return runtime }\n',
    '1da1': 'import asyncToGenerator from "@babel/runtime/helpers/asyncToGenerator"\nexport default asyncToGenerator\n',
  };
  for (const [mid, src] of Object.entries(helperModules)) {
    fs.writeFileSync(path.join(OUT_API, 'helper_' + mid + '.js'), src);
  }

  // component module wrapper files: componentsExports[mid] = {key, name}
  const compModuleWrapper = {};
  // write component SFCs
  const written = [];
  const failed = [];
  for (const c of components) {
    try {
      // local component tag placeholders: if template tag uses v_123 identifier, map to component name from moduleVars
      const moduleVars = collectModuleVars(c.module.node);
      const interopVars = collectInteropVars(c.module.node);
      // Map local component var (v_xx) -> component name if its module has a component
      const localCompMap = {};
      for (const st of c.module.node.body.body) {
        if (st.type !== 'VariableDeclaration') continue;
        for (const d of st.declarations) {
          if (!t.isIdentifier(d.id)) continue;
          const mid = moduleVars[d.id.name];
          const meta = mid && modMeta[mid];
          if (meta && meta.comp) localCompMap[d.id.name] = meta.comp.name;
        }
      }
      // internal wrappers declared in this same module map to their component name
      const selfWrapperNames = (modMeta[c.moduleId] && modMeta[c.moduleId].wrapperNameMap) || {};
      for (const [wn, nm] of Object.entries(selfWrapperNames)) {
        if (!localCompMap[wn]) localCompMap[wn] = nm;
      }
      const conv = createLosslessConverter(c.renderFn, {
        staticRenderFns: c.staticRenderFns || [],
        tagResolver: (name) => {
          if (localCompMap[name]) return localCompMap[name];
          if (/^v_\d+$/.test(name)) return name;
          return name;
        },
      });
      let template = conv.convertRoot();
      template = template.replace(new RegExp('</' + Object.keys(localCompMap).join('>|</') + '>', 'g'), (m) => m); // noop

      // build script
      const optsClone = t.cloneNode(c.optionsNode, true);
      // Inline webpack module requires inside component options/helpers: arg_N("mid")
      const topParamNames = new Set((c.module.node.params || []).filter(p => t.isIdentifier(p)).map(p => p.name));
      const inlineMidents = new Map();
      const collectInline = (n) => {
        if (!n || typeof n !== 'object') return;
        if (Array.isArray(n)) { n.forEach(collectInline); return; }
        if (n.type === 'CallExpression' && t.isIdentifier(n.callee) && topParamNames.has(n.callee.name)
          && n.arguments.length >= 1 && t.isStringLiteral(n.arguments[0])) {
          const mid = n.arguments[0].value;
          if (/^[0-9a-f]{4,5}$/i.test(mid) && (modules[mid] || ['7e79','7664','89fe'].includes(mid))) {
            if (!inlineMidents.has(mid)) inlineMidents.set(mid, '__inline_' + mid);
          }
        }
        for (const k of Object.keys(n)) {
          if (['loc','start','end'].includes(k)) continue;
          const v = n[k];
          if (Array.isArray(v)) collectInline(v); else if (v && typeof v === 'object' && v.type) collectInline(v);
        }
      };
      collectInline(c.module.node.body);
      const replaceInline = (n) => {
        if (!n || typeof n !== 'object') return n;
        if (Array.isArray(n)) { for (let i = 0; i < n.length; i++) n[i] = replaceInline(n[i]); return n; }
        if (n.type === 'CallExpression' && t.isIdentifier(n.callee) && topParamNames.has(n.callee.name)
          && n.arguments.length >= 1 && t.isStringLiteral(n.arguments[0])) {
          const mid = n.arguments[0].value;
          if (inlineMidents.has(mid)) return t.identifier(inlineMidents.get(mid));
        }
        for (const k of Object.keys(n)) {
          if (['loc','start','end'].includes(k)) continue;
          const v = n[k];
          if (Array.isArray(v)) n[k] = replaceInline(v); else if (v && typeof v === 'object' && v.type) n[k] = replaceInline(v);
        }
        return n;
      };
      replaceInline(optsClone);
      optsClone.properties = optsClone.properties.filter(p => {
        if (!p.key) return true;
        const k = p.key.name || p.key.value;
        return !['i18n', 'render'].includes(k);
      });
      // Import all top-level webpack module references, plus interop bases
      const usedVars = new Set(Object.keys(moduleVars));
      const imports = [];
      const constObjects = {};
      const handledVars = new Set();
      const interopDecls = [];
      let needsInteropHelper = false;
      for (const v of usedVars) {
        const mid = moduleVars[v];
        if (!mid) continue;
        const meta = modMeta[mid];
        if (meta && meta.comp) {
          const targetName = meta.comp.fileBase;
          const wrapperPath = path.join(OUT_API, 'comp_' + mid + '.js');
          compModuleWrapper[mid] = { name: targetName, key: meta.comp.defaultExportKey };
          const exportLines = [`export { default } from "@/components/recovered/${targetName}.vue"`, `export { default as a } from "@/components/recovered/${targetName}.vue"`];
          if (meta.comp.defaultExportKey !== 'a' && meta.comp.defaultExportKey !== 'default') exportLines.push(`export { default as ${meta.comp.defaultExportKey} } from "@/components/recovered/${targetName}.vue"`);
          fs.writeFileSync(wrapperPath, exportLines.join('\n') + '\n');
          imports.push(`import * as ${v} from "@/api/deobf/comp_${mid}"`);
          handledVars.add(v);
        } else {
          if (meta && meta.apiInfo) ensureApiFile(mid, meta);
          const targetPath = path.join(OUT_API, mid + '.js');
          if (!fs.existsSync(targetPath)) {
            fs.writeFileSync(targetPath, `// Fallback module ${mid}\nexport default {};\n`);
          }
          imports.push(`import * as ${v} from "@/api/deobf/${mid}"`);
          handledVars.add(v);
        }
      }
      for (const [iv, base] of Object.entries(interopVars)) {
        const baseMid = moduleVars[base];
        if (!baseMid) continue;
        if (!handledVars.has(base)) {
          const meta = modMeta[baseMid];
          if (meta && meta.comp) {
            imports.push(`import * as ${base} from "@/api/deobf/comp_${baseMid}"`);
          } else {
            if (meta && meta.apiInfo) ensureApiFile(baseMid, meta);
            const targetPath = path.join(OUT_API, baseMid + '.js');
            if (!fs.existsSync(targetPath)) fs.writeFileSync(targetPath, `export default {};\n`);
            imports.push(`import * as ${base} from "@/api/deobf/${baseMid}"`);
          }
          handledVars.add(base);
        }
        needsInteropHelper = true;
        interopDecls.push(`const ${iv} = __interopDefault(${base});`);
      }
      if (needsInteropHelper) imports.unshift(`import { interopDefault as __interopDefault } from "@/api/deobf/_runtime";`);
      for (const [mid, ident] of inlineMidents) {
        const targetPath = path.join(OUT_API, mid + '.js');
        if (!fs.existsSync(targetPath)) {
          fs.writeFileSync(targetPath, `export default {};\n`);
        }
        imports.push(`import * as ${ident} from "@/api/deobf/${mid}"`);
      }
      // Replace constant accesses on unhandled vars: var.CONST -> path string
      const replaceConstants = (n, parent, key) => {
        if (!n || typeof n !== 'object') return n;
        if (Array.isArray(n)) { for (let i = 0; i < n.length; i++) n[i] = replaceConstants(n[i]); return n; }
        if (n.type === 'MemberExpression' && n.object.type === 'Identifier' && moduleVars[n.object.name] && !handledVars.has(n.object.name) && n.property.type === 'Identifier' && /^[A-Z][A-Z0-9_]*$/.test(n.property.name)) {
          const pathStr = constToRoute(n.property.name) || ('/' + n.property.name.toLowerCase());
          return t.stringLiteral(pathStr);
        }
        for (const k of Object.keys(n)) {
          if (['loc', 'start', 'end'].includes(k)) continue;
          const v = n[k];
          if (Array.isArray(v)) n[k] = replaceConstants(v); else if (v && typeof v === 'object' && v.type) n[k] = replaceConstants(v);
        }
        return n;
      };
      replaceConstants(optsClone);
      // after replacement check unhandled still referenced
      const stillUsed = new Set();
      const scan2 = (n) => {
        if (!n || typeof n !== 'object') return;
        if (n.type === 'Identifier' && moduleVars[n.name] && !handledVars.has(n.name)) stillUsed.add(n.name + ':' + moduleVars[n.name]);
        for (const k of Object.keys(n)) { if (['loc','start','end'].includes(k)) continue; const v = n[k]; if (Array.isArray(v)) v.forEach(scan2); else if (v && typeof v === 'object' && v.type) scan2(v); }
      };
      scan2(optsClone);
      // Provide fallback constants proxy for any unresolved module vars? declare `const v_X = __constants` if still used and only member access; else leave
      const fallbackConsts = new Set();
      for (const item of stillUsed) {
        const [vn, mid] = item.split(':');
        if (moduleVars[vn]) {
          // generate fallback module file exporting a Proxy for constant lookups
          const wpath = path.join(OUT_API, 'fallback_' + mid + '.js');
          if (!fs.existsSync(wpath)) fs.writeFileSync(wpath, `export default new Proxy({}, { get: (_, k) => "/" + String(k).toLowerCase() })\n`);
          // We need .a / .b exports? unknown; use Proxy impossible via namespace. leave unresolved declaration
          fallbackConsts.add(vn + ':' + mid);
        }
      }
      // Helper statements before options? Preserve any module-level var declarations not imports/options/wrapper.
      const skipVars = new Set([c.optionsVar, c.wrapperVar]);
      // Also drop aliases whose initializer points at a skipped (exported) variable.
      let grew = true;
      while (grew) {
        grew = false;
        for (const st of c.module.node.body.body) {
          if (st.type !== 'VariableDeclaration') continue;
          for (const d of st.declarations) {
            if (!t.isIdentifier(d.id) || skipVars.has(d.id.name)) continue;
            if (d.init && d.init.type === 'Identifier' && skipVars.has(d.init.name)) {
              skipVars.add(d.id.name); grew = true;
            }
          }
        }
      }
      const helperStmts = [];
      for (const st of c.module.node.body.body) {
        if (st.type === 'VariableDeclaration') {
          const keepDecls = st.declarations.filter(d => {
            if (!t.isIdentifier(d.id)) return true;
            if (skipVars.has(d.id.name)) return false;
            if (moduleVars[d.id.name] || interopVars[d.id.name]) return false; // handled as import
            return true;
          });
          if (keepDecls.length) {
            const cloneSt = t.cloneNode(st, true);
            cloneSt.declarations = keepDecls;
            replaceInline(cloneSt);
            helperStmts.push(generate(cloneSt, { compact: false, jsescOption: { minimal: true } }).code);
          }
        } else if (st.type === 'FunctionDeclaration' && st.id) {
          const cloneFn = t.cloneNode(st, true);
          replaceInline(cloneFn);
          helperStmts.push(generate(cloneFn, { compact: false, jsescOption: { minimal: true } }).code);
        }
      }
      const optionsCode = generate(t.expressionStatement(optsClone), { compact: false, jsescOption: { minimal: true } }).code.replace(/;\s*$/, '');
      // declarations for any unresolved module vars (will surface build errors, better than silent)
      const unresolvedDecls = [...stillUsed].map(x => x.split(':')[0]).filter(v => !imports.some(i => i.includes(' as ' + v + ' '))).map(v => `// UNRESOLVED module ${v} (${moduleVars[v]})`);
      const scriptLines = [];
      if (imports.length) scriptLines.push(imports.join('\n'));
      if (interopDecls.length) scriptLines.push(interopDecls.join('\n'));
      if (helperStmts.length) scriptLines.push(helperStmts.join('\n'));
      scriptLines.push('export default ' + optionsCode);
      const script = scriptLines.join('\n\n');
      // template formatting: basic indent pretty printer
      const pretty = prettyTemplate(template);
      const vue = `<template>\n${pretty}\n</template>\n\n<script>\n${script}\n</script>\n`;
      const outFile = path.join(OUT_COMP, c.fileBase + '.vue');
      fs.writeFileSync(outFile, vue);
      written.push({ name: c.name, fileBase: c.fileBase, chunk: c.chunk, file: c.file, moduleId: c.moduleId, out: outFile, unresolved: unresolvedDecls });
    } catch (e) {
      failed.push({ name: c.name, chunk: c.chunk, error: String(e && e.stack || e) });
    }
  }
  fs.writeFileSync(MANIFEST, JSON.stringify({ components: written, failed }, null, 1));
  console.log('components extracted:', written.length, 'failed:', failed.length);
  if (failed.length) console.log('failed first:', failed.slice(0, 5));
  console.log('unresolved sample:', written.filter(w => w.unresolved.length).slice(0, 10).map(w => [w.name, w.unresolved]));
}
function prettyTemplate(html) {
  if (!html) return '';
  // tokenize tags respecting quoted attribute values (arrow functions contain '>')
  const tokens = [];
  let i = 0;
  while (i < html.length) {
    if (html[i] === '<') {
      let j = i + 1, quote = null;
      while (j < html.length) {
        const ch = html[j];
        if (quote) { if (ch === quote) quote = null; }
        else if (ch === '"' || ch === "'") quote = ch;
        else if (ch === '>') { j++; break; }
        j++;
      }
      tokens.push(html.slice(i, j));
      i = j;
    } else {
      let j = html.indexOf('<', i);
      if (j === -1) j = html.length;
      tokens.push(html.slice(i, j));
      i = j;
    }
  }
  const voidTags = new Set(['img','input','br','hr','meta','link']);
  const lines = [];
  let indent = 0;
  let inline = '';
  const flush = () => {
    if (inline.trim()) lines.push('  '.repeat(indent) + inline.trim());
    inline = '';
  };
  for (const tok of tokens) {
    if (!tok.trim()) continue;
    if (tok[0] !== '<') {
      // text / interpolation
      if (inline) { inline += tok.trim(); }
      else if (tok.trim().length <= 60) { inline = tok.trim(); }
      else { lines.push('  '.repeat(indent) + tok.trim()); }
      continue;
    }
    const isClose = /^<\//.test(tok);
    const isComment = /^<!--/.test(tok);
    const isDecl = /^<!/.test(tok);
    if (isClose) {
      // if inline pending, append closing inline if it's immediately closing single tag and short
      if (inline && inline.length + tok.length < 100 && !inline.includes('<')) {
        lines.push('  '.repeat(indent) + inline + tok);
        inline = '';
      } else {
        flush();
        indent = Math.max(0, indent - 1);
        lines.push('  '.repeat(indent) + tok);
      }
      continue;
    }
    if (isComment || isDecl) { flush(); lines.push('  '.repeat(indent) + tok); continue; }
    const m = tok.match(/^<([a-zA-Z][\w-]*)/);
    const tag = m ? m[1] : '';
    const selfClose = /\/>$/.test(tok) || voidTags.has(tag);
    flush();
    lines.push('  '.repeat(indent) + tok);
    if (!selfClose) indent++;
  }
  flush();
  return lines.join('\n');
}

if (require.main === module) main();
