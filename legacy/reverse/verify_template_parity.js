#!/usr/bin/env node
/**
 * Normalized template-AST parity gate.
 *
 * Compares the original webpack chunk render function (plus staticRenderFns)
 * against the render output of the restored SFC compiled by vue-template-compiler.
 * Both sides are reduced to a canonical VNode tree: helper calls, element tags,
 * static/dynamic attrs, class/style, directives, models, events, slots, loops,
 * refs/keys and expressions are normalized (instance aliases / local binding
 * names / function shape / object property order / whitespace text).
 *
 * Any structural, binding, slot, directive or event difference fails the gate.
 */
'use strict';
const fs = require('fs');
const path = require('path');
const ROOT = path.resolve(__dirname, '../..');
const NM = path.join(ROOT, 'frontend/node_modules');
const parser = require(path.join(NM, '@babel/parser'));
const traverse = require(path.join(NM, '@babel/traverse')).default;
const generate = require(path.join(NM, '@babel/generator')).default;
const t = require(path.join(NM, '@babel/types'));
const vtc = require(path.join(NM, 'vue-template-compiler'));

const DEOBF = path.join(ROOT, 'docs/analysis/chunks/deobf');
const HELPERS = new Set(['_c', '_v', '_s', '_e', '_l', '_t', '_u', '_b', '_m', '_k', '_f', '_g', '_o', '_d', '_p']);

// 视图按业务域分子目录后按 basename 递归查找。
function findViewByBasename(basename) {
  const root = path.join(ROOT, 'frontend/src/views');
  const stack = [root];
  while (stack.length) {
    const dir = stack.pop();
    for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
      const p = path.join(dir, entry.name);
      if (entry.isDirectory()) { stack.push(p); continue; }
      if (entry.isFile() && entry.name === basename + '.vue') return p;
    }
  }
  return null;
}

function parseFile(src) {
  return parser.parse(src, { sourceType: 'script', errorRecovery: true, plugins: [] });
}
function decodeHtmlAttr(value) {
  return value
    .replace(/&quot;/g, '"')
    .replace(/&#39;/g, "'")
    .replace(/&lt;/g, '<')
    .replace(/&gt;/g, '>')
    .replace(/&amp;/g, '&');
}
function extractTemplate(sfc) {
  const startTag = sfc.indexOf('<template>');
  const endTag = sfc.lastIndexOf('</template>');
  if (startTag < 0 || endTag < 0) throw new Error('missing <template> block');
  return sfc.slice(startTag + '<template>'.length, endTag);
}
function compileTemplateToRender(template) {
  const res = vtc.compile(template, { whitespace: 'preserve' });
  if (res.errors && res.errors.length) {
    throw new Error('vue-template-compiler errors: ' + res.errors.map((e) => typeof e === 'string' ? e : (e.msg || JSON.stringify(e))).join('; '));
  }
  const ast = parser.parse(res.render, { sourceType: 'script', allowReturnOutsideFunction: true });
  const w = ast.program.body.find((s) => s.type === 'WithStatement');
  const block = w && w.body;
  const ret = block && block.body && block.body.find((s) => s.type === 'ReturnStatement');
  if (!ret || !ret.argument) throw new Error('compiled render has no return expression');
  const staticRenderFns = [];
  if (res.staticRenderFns && res.staticRenderFns.length) {
    for (const src of res.staticRenderFns) {
      const astS = parser.parse(src, { sourceType: 'script', allowReturnOutsideFunction: true });
      const ws = astS.program.body.find((s) => s.type === 'WithStatement');
      const bs = ws && ws.body;
      const rs = bs && bs.body && bs.body.find((s) => s.type === 'ReturnStatement');
      if (rs && rs.argument) {
        staticRenderFns.push(t.functionExpression(null, [], t.blockStatement([t.returnStatement(rs.argument)])));
      }
    }
  }
  return { renderExpr: ret.argument, staticRenderFns };
}

/** Find original component module and its render function in deobfuscated chunk. */
function loadOriginalComponent(chunk, moduleId, componentName) {
  const file = fs.readdirSync(DEOBF).find((f) => f.startsWith(chunk + '.') && f.endsWith('.js'));
  if (!file) throw new Error(`chunk file not found: ${chunk}`);
  const src = fs.readFileSync(path.join(DEOBF, file), 'utf8');
  const ast = parseFile(src);
  let mods;
  try { mods = ast.program.body[0].expression.arguments[0].elements[1]; } catch (_) {}
  if (!mods || mods.type !== 'ObjectExpression') throw new Error(`cannot parse chunk ${chunk}`);
  const prop = mods.properties.find((p) => p.value && p.value.type === 'FunctionExpression' && String(p.key.value || p.key.name) === String(moduleId));
  if (!prop) throw new Error(`module ${moduleId} not found in ${chunk}`);
  // Resolve target component options variable by explicit component name.
  const targetOptionsVars = new Set();
  if (componentName) {
    for (const st of prop.value.body.body) {
      if (st.type !== 'VariableDeclaration') continue;
      for (const d of st.declarations) {
        if (!t.isIdentifier(d.id) || !d.init) continue;
        let init = d.init;
        if (init.type === 'SequenceExpression') init = init.expressions[init.expressions.length - 1];
        if (init.type === 'ObjectExpression') {
          const np = init.properties.find((x) => x && x.key && (x.key.name === 'name' || x.key.value === 'name'));
          if (np && np.value && np.value.type === 'StringLiteral' && np.value.value === componentName) targetOptionsVars.add(d.id.name);
        }
      }
    }
  }
  const aliasOf = new Map();
  for (const st of prop.value.body.body) {
    if (st.type !== 'VariableDeclaration') continue;
    for (const d of st.declarations) if (t.isIdentifier(d.id) && d.init && d.init.type === 'Identifier') aliasOf.set(d.id.name, d.init.name);
  }
  const resolveVar = (n) => { let cur = n, seen = new Set(); while (aliasOf.has(cur) && !seen.has(cur)) { seen.add(cur); cur = aliasOf.get(cur); } return cur; };
  // If no options name match, resolve the module's default export wrapper variable.
  if (!targetOptionsVars.size) {
    let exportVar = null;
    (function scanExports(y) {
      if (!y || typeof y !== 'object') return;
      if (y.type === 'AssignmentExpression' && y.left && y.left.type === 'MemberExpression' && y.left.property && ((y.left.property.name === 'default') || (y.left.property.name === 'a')) && y.right && y.right.type === 'MemberExpression' && y.right.object && y.right.object.type === 'Identifier' && y.right.property && y.right.property.name === 'exports') {
        exportVar = y.right.object.name;
      }
      for (const k of Object.keys(y)) {
        if (['loc', 'start', 'end'].includes(k)) continue;
        const v = y[k];
        if (Array.isArray(v)) v.forEach(scanExports); else if (v && typeof v === 'object' && v.type) scanExports(v);
      }
    })(prop.value.body);
    if (exportVar) {
      // find wrapper var init call options arg
      for (const st of prop.value.body.body) {
        if (st.type !== 'VariableDeclaration') continue;
        for (const d of st.declarations) {
          if (!t.isIdentifier(d.id) || d.id.name !== exportVar || !d.init) continue;
          let init = d.init;
          if (init.type === 'SequenceExpression') init = init.expressions[init.expressions.length - 1];
          if (init.type === 'CallExpression' && init.arguments[0] && t.isIdentifier(init.arguments[0])) {
            targetOptionsVars.add(resolveVar(init.arguments[0].name));
          }
        }
      }
    }
  }
  const candidates = [];
  const probeFile = t.file(t.program([t.expressionStatement(t.cloneNode(prop.value, true))]));
  traverse(probeFile, {
    CallExpression(p) {
      const args = p.node.arguments;
      if (args.length >= 2 && args[1] && args[1].type === 'FunctionExpression') {
        const code = generate(args[1], { compact: true }).code;
        if (/\._c\b|\b_c\(|\._v\b|\b_v\(/.test(code)) candidates.push({ node: p.node, targetVar: args[0] && args[0].type === 'Identifier' ? resolveVar(args[0].name) : null });
      }
    },
  });
  if (!candidates.length) throw new Error(`render function not found in ${chunk}/${moduleId}`);
  let chosen = null;
  if (targetOptionsVars.size) chosen = candidates.find((c) => c.targetVar && targetOptionsVars.has(c.targetVar));
  if (!chosen) {
    candidates.sort((a, b) => generate(b.node.arguments[1], { compact: true }).code.length - generate(a.node.arguments[1], { compact: true }).code.length);
    chosen = candidates[0];
  }
  const call = chosen.node;
  const renderFn = call.arguments[1];
  const staticArg = call.arguments[2];
  const staticRenderFns = [];
  if (staticArg && staticArg.type === 'ArrayExpression') {
    for (const el of staticArg.elements) if (el && el.type === 'FunctionExpression') staticRenderFns.push(el);
  }
  return { renderExpr: renderFn, staticRenderFns, isFunction: true };
}

function callHelperName(callee, state) {
  if (!callee) return null;
  if (callee.type === 'SequenceExpression' && callee.expressions.length) {
    callee = callee.expressions[callee.expressions.length - 1];
  }
  if (callee.type === 'Identifier') {
    if (state.createAlias.has(callee.name)) return '_c';
    if (HELPERS.has(callee.name)) return callee.name;
    if (/^_?c$/.test(callee.name)) return '_c';
    return null;
  }
  if (callee.type === 'MemberExpression' && !callee.computed && callee.property && callee.property.type === 'Identifier') {
    const prop = callee.property.name;
    if (HELPERS.has(prop)) return prop;
    if (prop === '$createElement') return '_c';
  }
  return null;
}

function discoverRenderState(rootFn) {
  const createAlias = new Set(['_c', '$createElement']);
  const instanceAliases = new Set(['_vm']);
  if (rootFn && rootFn.type === 'FunctionExpression' && rootFn.body && rootFn.body.body) {
    const stmts = rootFn.body.body;
    let changed = true;
    while (changed) {
      changed = false;
      for (const st of stmts) {
        if (st.type !== 'VariableDeclaration') continue;
        for (const d of st.declarations) {
          if (!t.isIdentifier(d.id) || !d.init) continue;
          const init = d.init;
          if (init.type === 'ThisExpression' || (init.type === 'Identifier' && instanceAliases.has(init.name))) {
            if (!instanceAliases.has(d.id.name)) { instanceAliases.add(d.id.name); changed = true; }
            continue;
          }
          if ((init.type === 'MemberExpression' && init.object && ((init.object.type === 'ThisExpression') || (init.object.type === 'Identifier' && instanceAliases.has(init.object.name))))) {
            if ((t.isIdentifier(init.property) && init.property.name === '_self')) {
              if (!instanceAliases.has(d.id.name)) { instanceAliases.add(d.id.name); changed = true; }
              continue;
            }
          }
          if (init.type === 'MemberExpression') {
            // var c = this._self._c  or var c = inst._c
            const prop = init.property && init.property.type === 'Identifier' ? init.property.name : null;
            if (prop === '_c') {
              let obj = init.object;
              if (obj.type === 'MemberExpression' && obj.property && obj.property.name === '_self' && (obj.object.type === 'ThisExpression' || (obj.object.type === 'Identifier' && instanceAliases.has(obj.object.name)))) {
                if (!createAlias.has(d.id.name)) { createAlias.add(d.id.name); changed = true; }
              } else if (obj.type === 'Identifier' && instanceAliases.has(obj.name)) {
                if (!createAlias.has(d.id.name)) { createAlias.add(d.id.name); changed = true; }
              }
            }
          }
        }
      }
    }
  }
  return { createAlias, instanceAliases };
}

function stripInstanceAliases(node, state) {
  const clone = t.cloneNode(node, true);
  function visit(n) {
    if (!n || typeof n !== 'object') return n;
    if (Array.isArray(n)) return n.map(visit);
    if (t.isNode(n)) {
      if (n.type === 'MemberExpression' && n.object) {
        const isInst = n.object.type === 'ThisExpression' || (n.object.type === 'Identifier' && (state.instanceAliases.has(n.object.name) || n.object.name === '_self'));
        if (isInst) {
          if (!n.computed && n.property.type === 'Identifier') return t.identifier(n.property.name);
          if (n.computed) return t.memberExpression(t.thisExpression(), visit(n.property), true);
        }
        if (n.object.type === 'MemberExpression' && n.object.property && n.object.property.type === 'Identifier' && n.object.property.name === '_self' && (n.object.object.type === 'ThisExpression' || (n.object.object.type === 'Identifier' && state.instanceAliases.has(n.object.object.name)))) {
          if (!n.computed && n.property.type === 'Identifier') return t.identifier(n.property.name);
        }
      }
    }
    for (const k of Object.keys(n)) {
      if (['loc', 'start', 'end', 'leadingComments', 'trailingComments', 'innerComments'].includes(k)) continue;
      const v = n[k];
      if (Array.isArray(v)) n[k] = v.map(visit);
      else if (v && typeof v === 'object' && v.type) n[k] = visit(v);
    }
    return n;
  }
  return visit(clone);
}

function normalizeExprAst(node, state, env = new Map()) {
  if (!node) return null;
  let n = stripInstanceAliases(node, state);
  // Apply env substitutions (slot/loop/local aliases) before generic function normalization.
  function substitute(x, localShadow) {
    if (!x || typeof x !== 'object') return x;
    if (Array.isArray(x)) return x.map((v) => substitute(v, localShadow));
    if (!t.isNode(x)) return x;
    if (x.type === 'Identifier' && env.has(x.name) && !localShadow.has(x.name)) {
      const target = env.get(x.name);
      return t.cloneNode(target, true);
    }
    if (x.type === 'Identifier' && state.identAlias && state.identAlias.has(x.name) && !localShadow.has(x.name)) {
      return t.identifier(state.identAlias.get(x.name));
    }
    if (x.type === 'MemberExpression') {
      x.object = substitute(x.object, localShadow);
      if (x.computed) x.property = substitute(x.property, localShadow);
      return x;
    }
    if (x.type === 'ObjectProperty') {
      if (x.computed) x.key = substitute(x.key, localShadow);
      x.value = substitute(x.value, localShadow);
      return x;
    }
    if (x.type === 'VariableDeclarator') {
      if (t.isIdentifier(x.id) && !localShadow.has(x.id.name)) {
        // declaration id shadows outer env; do not rewrite id itself
      }
      if (x.init) x.init = substitute(x.init, localShadow);
      return x;
    }
    if (x.type === 'FunctionExpression' || x.type === 'ArrowFunctionExpression') {
      const shadow = new Set(localShadow);
      x.params.forEach((p) => {
        if (t.isIdentifier(p)) shadow.add(p.name);
        else if (t.isAssignmentPattern(p) && t.isIdentifier(p.left)) shadow.add(p.left.name);
      });
      // also protect var/let/const declarations inside function
      (function collectDecls(y) {
        if (!y || typeof y !== 'object') return;
        if (y.type === 'VariableDeclarator' && t.isIdentifier(y.id)) shadow.add(y.id.name);
        for (const k of Object.keys(y)) {
          if (['loc', 'start', 'end'].includes(k)) continue;
          const v = y[k];
          if (Array.isArray(v)) v.forEach(collectDecls); else if (v && typeof v === 'object' && v.type) collectDecls(v);
        }
      })(x.body);
      x.params = x.params.map((p) => substitute(p, shadow));
      x.body = substitute(x.body, shadow);
      return x;
    }
    for (const k of Object.keys(x)) {
      if (['loc', 'start', 'end', 'leadingComments', 'trailingComments', 'innerComments'].includes(k)) continue;
      const v = x[k];
      if (Array.isArray(v)) x[k] = v.map((e) => substitute(e, localShadow));
      else if (v && typeof v === 'object' && v.type) x[k] = substitute(v, localShadow);
    }
    return x;
  }
  n = substitute(n, new Set());
  // Canonicalize nested function bindings + arrow shape + boolean/void forms.
  const wrapper = t.functionExpression(null, [], t.blockStatement([t.expressionStatement(n)]));
  const file = t.file(t.program([t.expressionStatement(wrapper)]));
  try {
    traverse(file, {
      StringLiteral(p) { if (p.node.extra) delete p.node.extra.raw; },
      NumericLiteral(p) { if (p.node.extra) delete p.node.extra.raw; },
      TemplateLiteral(p) {
        if (p.node.expressions && p.node.expressions.length === 0 && p.node.quasis.length === 1) {
          p.replaceWith(t.stringLiteral(p.node.quasis[0].value.cooked != null ? p.node.quasis[0].value.cooked : p.node.quasis[0].value.raw));
        }
      },
      ObjectProperty(p) {
        if (!p.node.computed && p.node.key && p.node.key.type === 'StringLiteral' && /^[A-Za-z_$][A-Za-z0-9_$]*$/.test(p.node.key.value)) {
          p.node.key = t.identifier(p.node.key.value);
        }
      },
      BinaryExpression(p) {
        if (['==', '===', '!=', '!=='].includes(p.node.operator)) {
          const isTypeof = (n) => n && n.type === 'UnaryExpression' && n.operator === 'typeof';
          if (isTypeof(p.node.left) || isTypeof(p.node.right)) {
            p.node.operator = (p.node.operator === '!=' || p.node.operator === '!==') ? '!==' : '===';
          }
          const isLit = (n) => n && ['StringLiteral', 'NumericLiteral', 'BooleanLiteral', 'NullLiteral'].includes(n.type);
          if (isLit(p.node.right) && !isLit(p.node.left)) {
            const tmp = p.node.left; p.node.left = p.node.right; p.node.right = tmp;
          }
        }
      },
      UnaryExpression(p) {
        if (p.node.operator === '!' && p.node.argument && p.node.argument.type === 'NumericLiteral' && (p.node.argument.value === 0 || p.node.argument.value === 1)) {
          p.replaceWith(t.booleanLiteral(p.node.argument.value === 0));
        } else if (p.node.operator === 'void' && p.node.argument && p.node.argument.type === 'NumericLiteral' && p.node.argument.value === 0) {
          p.replaceWith(t.identifier('undefined'));
        }
      },
      ArrowFunctionExpression(p) {
        let body = p.node.body;
        if (body.type !== 'BlockStatement') body = t.blockStatement([t.returnStatement(body)]);
        p.replaceWith(t.functionExpression(null, p.node.params, body, false, false));
      },
    });
    traverse(file, {
      Function(p) {
        if (p.node === wrapper) return;
        // Canonicalize all params to signature based on used bindings; drop unused params entirely.
        const used = new Set();
        (function collect(y) {
          if (!y || typeof y !== 'object') return;
          if (y.type === 'Identifier') used.add(y.name);
          for (const k of Object.keys(y)) {
            if (['loc', 'start', 'end'].includes(k)) continue;
            const v = y[k];
            if (Array.isArray(v)) v.forEach(collect); else if (v && typeof v === 'object' && v.type) collect(v);
          }
        })(p.node.body);
        const oldNames = [];
        p.node.params = p.node.params.map((param) => {
          if (t.isIdentifier(param)) {
            const old = param.name;
            if (!used.has(old)) return null;
            const canon = 'p' + oldNames.length;
            oldNames.push({ old, canon });
            return t.identifier(canon);
          }
          return param;
        }).filter(Boolean);
        const bindingOrder = [];
        (function collectDecls(y) {
          if (!y || typeof y !== 'object') return;
          if (y.type === 'VariableDeclarator') {
            (t.isIdentifier(y.id) ? [y.id] : []).forEach((id) => {
              if (!bindingOrder.some((b) => b.old === id.name)) bindingOrder.push({ old: id.name });
            });
          }
          for (const k of Object.keys(y)) {
            if (['loc', 'start', 'end'].includes(k)) continue;
            const v = y[k];
            if (Array.isArray(v)) v.forEach(collectDecls); else if (v && typeof v === 'object' && v.type) collectDecls(v);
          }
        })(p.node.body);
        for (const entry of oldNames) {
          const idx = bindingOrder.findIndex((b) => b.old === entry.old);
          if (idx >= 0) bindingOrder[idx].canon = entry.canon;
          else bindingOrder.unshift({ old: entry.old, canon: entry.canon });
        }
        let li = 0;
        for (const b of bindingOrder) {
          if (!b.canon) b.canon = 'v' + (li++);
          if (b.old !== b.canon) {
            try { p.scope.rename(b.old, b.canon); } catch (_) {}
          }
        }
      },
    });
  } catch (_) {}
  return file.program.body[0].expression.body.body[0].expression;
}

function canonExpr(node, state, env = new Map()) {
  if (!node) return 'null';
  const norm = normalizeExprAst(node, state, env);
  return generate(norm, { compact: true, jsescOption: { minimal: true } }).code;
}

function canonPrimitive(node) {
  if (!node) return null;
  if (node.type === 'StringLiteral' || node.type === 'NumericLiteral' || node.type === 'BooleanLiteral' || node.type === 'NullLiteral') return { lit: node.type, value: node.value };
  return null;
}

function canonValue(node, state, env) {
  if (!node) return null;
  node = normalizeExprAst(node, state, env);
  if (node.type === 'ObjectExpression') {
    const out = {};
    for (const p of node.properties) {
      if (!p || p.type !== 'ObjectProperty') continue;
      let key = p.computed ? '[' + canonExpr(p.key, state, env) + ']' : (p.key.type === 'Identifier' ? p.key.name : String(p.key.value));
      out[key] = canonValue(p.value, state, env);
    }
    const sorted = {};
    for (const k of Object.keys(out).sort()) sorted[k] = out[k];
    if (!Object.keys(sorted).length) return null;
    return { obj: sorted };
  }
  if (node.type === 'ArrayExpression') return { arr: node.elements.map((e) => canonValue(e, state, env)) };
  const prim = canonPrimitive(node);
  if (prim) return prim;
  return { expr: canonExpr(node, state, env) };
}

function canonTextArg(node, state, env) {
  const parts = [];
  function walk(x) {
    if (!x) return;
    if (x.type === 'BinaryExpression' && x.operator === '+') { walk(x.left); walk(x.right); return; }
    if (x.type === 'StringLiteral') {
      const v = x.value;
      if (v.trim() === '') return;
      parts.push({ str: v.trim() });
      return;
    }
    if (x.type === 'CallExpression') {
      const h = callHelperName(x.callee, state);
      if (h === '_s' && x.arguments.length === 1) { parts.push({ expr: canonExpr(x.arguments[0], state, env) }); return; }
    }
    parts.push({ expr: canonExpr(x, state, env) });
  }
  walk(node);
  return parts;
}

function resolveTag(tagNode, state, env) {
  if (tagNode.type === 'StringLiteral') return tagNode.value;
  if (tagNode.type === 'Identifier') return tagNode.name;
  return '#' + canonExpr(tagNode, state, env);
}

function makeNormalizer(renderData, opts = {}) {
  const state = discoverRenderState(renderData.isFunction ? renderData.renderExpr : null);
  state.identAlias = opts.identAlias || null;
  state.attrAlias = opts.attrAlias || null;
  const staticFns = renderData.staticRenderFns || [];

  // Renamed Vue props (value -> editorValue etc.) are recorded in the naming ledger.
  // Reverse-map canonical attribute object keys so parity stays anchored to the original contract.
  function remapAttrObjectKeys(node) {
    if (!node || node.type !== 'ObjectExpression' || !state.attrAlias) return node;
    for (const p of node.properties) {
      if (!p || p.type !== 'ObjectProperty' || p.computed) continue;
      const keyName = p.key.type === 'Identifier' ? p.key.name : (p.key.type === 'StringLiteral' ? p.key.value : null);
      if (keyName && state.attrAlias.has(keyName)) {
        const mapped = state.attrAlias.get(keyName);
        p.key = t.identifier(mapped);
        if (p.shorthand) p.shorthand = false;
      }
    }
    return node;
  }

  function canonEventMap(node, env, ctx) {
    if (!node || node.type !== 'ObjectExpression') return null;
    const out = {};
    for (const p of node.properties) {
      if (!p || p.type !== 'ObjectProperty') continue;
      const key = p.computed ? '[' + canonExpr(p.key, state, env) + ']' : (p.key.type === 'Identifier' ? p.key.name : String(p.key.value));
      out[key] = canonEventHandler(p.value, env, ctx);
    }
    const sorted = {};
    for (const k of Object.keys(out).sort()) sorted[k] = out[k];
    if (!Object.keys(sorted).length) return null;
    return { obj: sorted };
  }

  function canonEventHandler(node, env, ctx) {
    if (!node) return null;
    let norm = normalizeExprAst(node, state, env);
    // Key/system modifier guard handler (Vue 2.6 ternary or 2.7 if-guard forms)
    try {
      let fnNode = norm;
      if (fnNode.type === 'FunctionExpression' || fnNode.type === 'ArrowFunctionExpression') {
        let code0 = generate(fnNode, { compact: true }).code;
        if (/_k\(/.test(code0)) {
          let key = null, sys = [], prevent = false, stop = false, target = null, self = false;
          const af = t.file(t.program([t.expressionStatement(t.cloneNode(fnNode, true))]));
          traverse(af, {
            CallExpression(p) {
              const cal = p.node.callee;
              if (cal && cal.type === 'MemberExpression' && !cal.computed && t.isIdentifier(cal.property) && cal.property.name === 'apply') {
                if (!target && p.node.arguments[0] && p.node.arguments[0].type === 'NullLiteral') target = t.cloneNode(cal.object, true);
              }
            },
          });
          try {
            const node2 = af.program.body[0].expression;
            traverse(t.file(t.program([t.expressionStatement(t.cloneNode(node2, true))])), {
              CallExpression(p) {
                const cal = p.node.callee;
                if (cal && cal.type === 'MemberExpression' && !cal.computed && t.isIdentifier(cal.property) && cal.property.name === 'preventDefault') prevent = true;
                if (cal && cal.type === 'MemberExpression' && !cal.computed && t.isIdentifier(cal.property) && cal.property.name === 'stopPropagation') stop = true;
                if (t.isIdentifier(cal, { name: '_k' }) && p.node.arguments[1] && p.node.arguments[1].type === 'StringLiteral') key = p.node.arguments[1].value;
              },
              MemberExpression(p) {
                if (!p.node.computed && t.isIdentifier(p.node.property)) {
                  const pn = p.node.property.name;
                  if (pn === 'ctrlKey') sys.push('ctrl');
                  if (pn === 'shiftKey') sys.push('shift');
                  if (pn === 'altKey') sys.push('alt');
                  if (pn === 'metaKey') sys.push('meta');
                }
              },
            });
          } catch (_) {}
          sys = Array.from(new Set(sys)).sort();
          const targetCode = target ? canonExpr(target, state, env) : '?';
          return `__keyhandler__:${key || ''}:${sys.join('.')}:${prevent ? 1 : 0}:${stop ? 1 : 0}:${targetCode}`;
        }
        // Event handler body normalizations (return value ignored by Vue listeners):
        //  - return/expression statements and comma sequences flatten to expression statements
        //  - if (guard) return; expr  ==  guard || expr
        const body = fnNode.body;
        if (body && body.type === 'BlockStatement') {
          let stmts = body.body;
          if (stmts.length === 2 && stmts[0].type === 'IfStatement'
              && stmts[0].consequent && stmts[0].consequent.type === 'ReturnStatement' && !stmts[0].consequent.argument
              && stmts[1].type === 'ExpressionStatement') {
            const guard = stmts[0].test;
            const expr = stmts[1].expression;
            const log = t.logicalExpression('||', guard, expr);
            fnNode = t.cloneNode(fnNode, true);
            fnNode.body = t.blockStatement([t.expressionStatement(log)]);
            stmts = fnNode.body.body;
          }
          const flat = [];
          const pushExpr = (e) => {
            if (e && e.type === 'SequenceExpression') { for (const sub of e.expressions) pushExpr(sub); }
            else if (e) flat.push(t.expressionStatement(e));
          };
          for (const st of stmts) {
            if (st.type === 'ReturnStatement') {
              if (st.argument) pushExpr(st.argument);
            } else if (st.type === 'ExpressionStatement') {
              pushExpr(st.expression);
            } else {
              flat.push(t.cloneNode(st, true));
            }
          }
          fnNode = t.cloneNode(fnNode, true);
          fnNode.body = t.blockStatement(flat);
        }
        return canonExpr(fnNode, state, env);
      }
    } catch (_) {}
    return canonExpr(norm, state, env);
  }

  function localCanonValue(node, env, ctx) {
    if (!node) return null;
    const norm = normalizeExprAst(node, state, env);
    function cv(x) {
      if (!x) return null;
      if (x.type === 'ObjectExpression') {
        const out = {};
        for (const p of x.properties) {
          if (!p || p.type !== 'ObjectProperty') continue;
          const key = p.computed ? '[' + canonExpr(p.key, state, env) + ']' : (p.key.type === 'Identifier' ? p.key.name : String(p.key.value));
          if (key === 'scopedSlots') out[key] = normScopedSlots(p.value, env, ctx);
          else if (key === 'on' || key === 'nativeOn') out[key] = canonEventMap(p.value, env, ctx);
          else if (key === 'attrs') out[key] = cv(remapAttrObjectKeys(p.value));
          else out[key] = cv(p.value);
        }
        if (out.model && typeof out.model === 'object' && out.model.obj) delete out.model.obj.expression;
        // directive expression is source-string metadata; the compiled value AST is compared canonically
        if (out.rawName && out.value && out.expression) delete out.expression;
        const sorted = {};
        for (const k of Object.keys(out).sort()) sorted[k] = out[k];
        if (!Object.keys(sorted).length) return null;
        return { obj: sorted };
      }
      if (x.type === 'ArrayExpression') return { arr: x.elements.map(cv) };
      const prim = canonPrimitive(x);
      if (prim) return prim;
      const h = x.type === 'CallExpression' ? callHelperName(x.callee, state) : null;
      if (h === '_u') return { scopedSlots: normScopedSlots(x.arguments[0], env, ctx) };
      const exprCode = canonExpr(x, state, env);
      return { expr: exprCode };
    }
    return cv(norm);
  }

  function normVNode(node, env = new Map(), ctx = {}) {
    if (!node) return null;
    if (Array.isArray(node)) return node.map((n) => normVNode(n, env, ctx)).filter((x) => x !== null);
    if (node.type === 'ArrayExpression') {
      const arr = node.elements.map((n) => normVNode(n, env, ctx)).filter((x) => x !== null);
      return arr;
    }
    function unwrapBranch(v) {
      if (Array.isArray(v)) {
        if (!v.length) return null;
        if (v.length === 1) return v[0];
      }
      return v;
    }
    function makeCond(testNode, consequent, alternate) {
      let testExprNode = testNode;
      let th = unwrapBranch(normVNode(consequent, env, ctx));
      let el = unwrapBranch(normVNode(alternate, env, ctx));
      if (th === null && el === null) return null;
      if (th === null) {
        // canonicalize empty-then conditional as negated test with else as then
        let tn = t.cloneNode(testNode, true);
        if (tn.type === 'UnaryExpression' && tn.operator === '!') tn = tn.argument;
        else tn = t.unaryExpression('!', tn);
        // simplify !(a||b) form back when it came from an extra negation wrapper
        th = el;
        el = null;
        testExprNode = tn;
      }
      return { if: canonExpr(testExprNode, state, env), then: th, else: el };
    }
    if (node.type === 'ConditionalExpression') {
      return makeCond(node.test, node.consequent, node.alternate);
    }
    if (node.type === 'LogicalExpression' && node.operator === '&&') {
      return makeCond(node.left, node.right, t.nullLiteral());
    }
    if (node.type !== 'CallExpression') return null;
    const helper = callHelperName(node.callee, state);
    if (!helper) return null;
    const args = node.arguments;
    if (helper === '_e') return null;
    if (helper === '_v') {
      const text = canonTextArg(args[0], state, env);
      if (!text.length) return null;
      return { text };
    }
    if (helper === '_m') {
      // expand staticRenderFns reference
      let idx = 0;
      if (args[0] && args[0].type === 'NumericLiteral') idx = args[0].value;
      else if (args[0] && args[0].type === 'UnaryExpression' && args[0].operator === '-' && args[0].argument.type === 'NumericLiteral') idx = -args[0].argument.value;
      const fn = staticFns[idx];
      if (!fn) return { static: idx };
      return makeNormalizer({ renderExpr: fn, isFunction: true, staticRenderFns: [] }, { identAlias: state.identAlias, attrAlias: state.attrAlias })();
    }
    if (helper === '_l') {
      const list = canonExpr(args[0], state, env);
      const fn = args[1];
      if (!fn || (fn.type !== 'FunctionExpression' && fn.type !== 'ArrowFunctionExpression')) return { for: list, body: null };
      return normLoop(list, fn, env, ctx);
    }
    if (helper === '_c' || helper === '$createElement') {
      const tag = resolveTag(args[0], state, env);
      let dataNode = null, childrenNode = null;
      const isDataArg = (n) => {
        if (!n) return false;
        if (n.type === 'ObjectExpression') return true;
        if (n.type === 'CallExpression') {
          const h = callHelperName(n.callee, state);
          if (h === '_b' || h === '_o') return true;
        }
        return false;
      };
      if (args.length >= 3) {
        if (isDataArg(args[1])) { dataNode = args[1]; childrenNode = args[2]; }
        else { dataNode = null; childrenNode = args[1]; }
      } else if (args.length === 2) {
        if (isDataArg(args[1])) dataNode = args[1];
        else childrenNode = args[1];
      }
      const data = dataNode ? localCanonValue(dataNode, env, ctx) : null;
      let children = [];
      if (childrenNode) {
        const list = childrenNode.type === 'ArrayExpression' ? childrenNode.elements : [childrenNode];
        children = list.map((ch) => normVNode(ch, env, ctx)).filter((x) => x !== null);
        // flatten nested arrays returned from loops
        children = children.flat(Infinity).filter((x) => x !== null && x !== undefined);
      }
      return { tag, data, children };
    }
    if (helper === '_t') {
      const slotName = args[0] ? (args[0].type === 'StringLiteral' ? args[0].value : '#' + canonExpr(args[0], state, env)) : null;
      let fallback = null;
      if (args[1] && (args[1].type === 'FunctionExpression' || args[1].type === 'ArrowFunctionExpression')) {
        fallback = normFunctionVNodeBody(args[1], env, ctx);
      }
      const props = args[2] ? localCanonValue(args[2], env, ctx) : null;
      return { slotCall: slotName, fallback, props };
    }
    if (helper === '_u') {
      return { scopedSlots: normScopedSlots(args[0], env, ctx) };
    }
    if (helper === '_b') {
      return normVNode(args[0], env, ctx);
    }
    // fallback for unknown helper: retain structure
    return { helper, args: args.map((a) => { try { return canonExpr(a, state, env); } catch (_) { return '?'; } }) };
  }

  function normVNodeFromFunction(fn, env, ctx) {
    let bodyExpr = null;
    if (fn.body.type === 'BlockStatement') {
      const ret = fn.body.body.filter((s) => s.type === 'ReturnStatement').pop();
      if (ret) bodyExpr = ret.argument;
    } else bodyExpr = fn.body;
    if (!bodyExpr) return null;
    return normVNode(bodyExpr, env, ctx);
  }

  function normFunctionVNodeBody(fn, env, ctx) {
    // process local destructuring var aliases if any
    const { childEnv, bodyExpr } = prepareFunctionScope(fn, env, '$fn');
    return normVNode(bodyExpr, childEnv, ctx);
  }

  function prepareFunctionScope(fn, env, prefix) {
    const childEnv = new Map(env);
    let bodyStatements = [];
    if (fn.body.type === 'BlockStatement') bodyStatements = fn.body.body.slice();
    else bodyStatements = [t.returnStatement(fn.body)];
    // rename parameters canonically
    const paramNames = [];
    fn.params.forEach((p) => { if (t.isIdentifier(p)) paramNames.push(p.name); });
    // local var aliases first (destructuring patterns)
    const localAliases = [];
    for (const st of bodyStatements) {
      if (st.type !== 'VariableDeclaration') continue;
      for (const d of st.declarations) {
        if (!t.isIdentifier(d.id)) continue;
        if (d.init && d.init.type === 'MemberExpression' && !d.init.computed && d.init.object.type === 'Identifier' && paramNames.includes(d.init.object.name) && t.isIdentifier(d.init.property)) {
          localAliases.push({ local: d.id.name, param: d.init.object.name, prop: d.init.property.name });
        }
      }
    }
    // canonical parameter names by position (only those referenced or needed for aliases)
    const paramCanon = new Map();
    const paramIdentCanon = new Map();
    fn.params.forEach((p, i) => {
      const pname = prefix + 'P' + i;
      if (t.isIdentifier(p)) {
        paramCanon.set(p.name, pname);
        paramIdentCanon.set(p.name, pname);
      } else if (p.type === 'ObjectPattern') {
        for (const prop of p.properties) {
          if (!prop || prop.type !== 'ObjectProperty') continue;
          const key = prop.key && (prop.key.name || prop.key.value);
          const keyNode = prop.key && prop.key.type === 'Identifier' ? t.identifier(key) : t.stringLiteral(key);
          if (t.isIdentifier(prop.value)) {
            childEnv.set(prop.value.name, t.memberExpression(t.identifier(pname), keyNode, keyNode.type === 'StringLiteral'));
          } else if (prop.value && prop.value.type === 'AssignmentPattern' && t.isIdentifier(prop.value.left)) {
            childEnv.set(prop.value.left.name, t.memberExpression(t.identifier(pname), keyNode, keyNode.type === 'StringLiteral'));
          }
        }
      }
    });
    paramNames.forEach((name) => { if (paramIdentCanon.has(name)) childEnv.set(name, t.identifier(paramIdentCanon.get(name))); });
    localAliases.forEach((al) => {
      const pcanon = paramCanon.get(al.param) || al.param;
      childEnv.set(al.local, t.memberExpression(t.identifier(pcanon), t.identifier(al.prop)));
    });
    // other var declarations canonicalize in order
    let vi = 0;
    for (const st of bodyStatements) {
      if (st.type !== 'VariableDeclaration') continue;
      for (const d of st.declarations) {
        if (!t.isIdentifier(d.id)) continue;
        if (localAliases.some((al) => al.local === d.id.name)) continue;
        const vname = prefix + 'V' + (vi++);
        childEnv.set(d.id.name, t.identifier(vname));
      }
    }
    let retExpr = null;
    for (const st of bodyStatements) if (st.type === 'ReturnStatement' && st.argument) retExpr = st.argument;
    if (!retExpr) {
      // loop functions can return array expression directly / expression body already converted
      retExpr = t.nullLiteral();
    }
    return { childEnv, bodyExpr: retExpr };
  }

  function normLoop(list, fn, env, ctx) {
    const { childEnv, bodyExpr } = prepareFunctionScope(fn, env, '$l');
    let body = [];
    const collect = (x) => {
      if (!x) return;
      if (x.type === 'ArrayExpression') { x.elements.forEach((e) => { const r = normVNode(e, childEnv, ctx); if (Array.isArray(r)) body.push(...r); else if (r) body.push(r); }); return; }
      const r = normVNode(x, childEnv, ctx);
      if (Array.isArray(r)) body.push(...r); else if (r) body.push(r);
    };
    collect(bodyExpr);
    return { for: list, body };
  }

  function normScopedSlots(argNode, env, ctx) {
    let arr = null;
    if (argNode && argNode.type === 'CallExpression' && callHelperName(argNode.callee, state) === '_u') arr = argNode.arguments[0];
    else arr = argNode;
    if (!arr || arr.type !== 'ArrayExpression') return [];
    const out = [];
    for (const el of arr.elements) {
      if (!el || el.type !== 'ObjectExpression') continue;
      let key = null, fn = null;
      for (const p of el.properties) {
        if (!p || p.type !== 'ObjectProperty') continue;
        const k = p.key.name || p.key.value;
        if (k === 'key' && p.value.type === 'StringLiteral') key = p.value.value;
        if (k === 'key' && p.value.type !== 'StringLiteral') key = '#' + canonExpr(p.value, state, env);
        if (k === 'fn') fn = p.value;
      }
      if (!fn) continue;
      let inner = null;
      if (fn.type === 'FunctionExpression' || fn.type === 'ArrowFunctionExpression') {
        const depth = ctx && ctx.slotDepth ? ctx.slotDepth : 0;
        const { childEnv, bodyExpr } = prepareFunctionScope(fn, env, '$s' + (depth > 0 ? depth : ''));
        inner = normVNode(bodyExpr, childEnv, Object.assign({}, ctx, { slotDepth: depth + 1 }));
        if (Array.isArray(inner)) {
          if (inner.length === 1) inner = inner[0];
        }
      }
      out.push({ key, body: inner });
    }
    return out;
  }

  return function normalizeRoot() {
    if (renderData.isFunction) {
      const rets = (renderData.renderExpr.body && renderData.renderExpr.body.body || []).filter((s) => s.type === 'ReturnStatement');
      if (!rets.length) return null;
      return normVNode(rets[rets.length - 1].argument, new Map(), {});
    }
    return normVNode(renderData.renderExpr, new Map(), {});
  };
}

function stableJson(obj) {
  return JSON.stringify(obj);
}

function diffTrees(a, b, pathStr = '$', diffs = []) {
  if (diffs.length > 25) return diffs;
  if (a === b) return diffs;
  if (a == null || b == null || typeof a !== 'object' || typeof b !== 'object') {
    diffs.push(`${pathStr}: ${stableJson(a)} != ${stableJson(b)}`);
    return diffs;
  }
  if (Array.isArray(a) !== Array.isArray(b)) {
    diffs.push(`${pathStr}: array/object mismatch`);
    return diffs;
  }
  if (Array.isArray(a)) {
    if (a.length !== b.length) diffs.push(`${pathStr}: array length ${a.length} != ${b.length}`);
    const n = Math.max(a.length, b.length);
    for (let i = 0; i < n; i++) diffTrees(a[i], b[i], `${pathStr}[${i}]`, diffs);
    return diffs;
  }
  const keys = new Set([...Object.keys(a), ...Object.keys(b)]);
  for (const k of keys) {
    if (!(k in a)) diffs.push(`${pathStr}.${k}: missing on restored (orig=${stableJson(b[k])})`);
    else if (!(k in b)) diffs.push(`${pathStr}.${k}: extra on restored (restored=${stableJson(a[k])})`);
    else diffTrees(a[k], b[k], `${pathStr}.${k}`, diffs);
  }
  return diffs;
}

function main() {
  const args = process.argv.slice(2);
  let manifestPath = path.join(ROOT, 'docs/analysis/recovered-components.json');
  let checkAll = false;
  let filter = null;
  for (let i = 0; i < args.length; i++) {
    if (args[i] === '--manifest') manifestPath = args[++i];
    else if (args[i] === '--all') checkAll = true;
    else if (args[i] === '--filter') filter = args[++i];
  }
  const manifest = JSON.parse(fs.readFileSync(manifestPath, 'utf8'));
  const comps = manifest.components || [];
  const ledgerPath = path.join(ROOT, 'docs/analysis/frontend-naming-ledger.json');
  const ledger = fs.existsSync(ledgerPath) ? JSON.parse(fs.readFileSync(ledgerPath, 'utf8')) : { vueProps: [] };
  const vuePropEntries = ledger.vueProps || [];
  const vueDataKeyEntries = ledger.vueDataKeys || [];
  const attrAlias = new Map();
  for (const vp of vuePropEntries) attrAlias.set(vp.new, vp.old);
  const srcRoot = path.join(ROOT, 'frontend/src');
  let checked = 0, passed = 0;
  const failures = [];
  const missing = [];
  for (const c of comps) {
    if (filter && !String(c.name + ' ' + c.chunk + ' ' + c.moduleId).includes(filter)) continue;
    let resolvedOut = c.out;
    if (resolvedOut && !fs.existsSync(resolvedOut)) {
      // 视图已按业务域迁移到 frontend/src/views/<domain>/<name>.vue：
      // 旧扁平路径 views/<name>.vue 与 views/<name>/index.vue 均按 basename 递归回退。
      const vm = resolvedOut.match(/[/\\]views[/\\]([^/\\]+)(?:[/\\]index)?\.vue$/);
      if (vm) {
        const nested = findViewByBasename(vm[1]);
        if (nested) resolvedOut = nested;
      }
    }
    if (!resolvedOut || !fs.existsSync(resolvedOut)) { missing.push(`${c.name}@${c.chunk}/${c.moduleId} -> ${c.out}`); continue; }
    checked++;
    try {
      const sfc = fs.readFileSync(resolvedOut, 'utf8');
      const template = extractTemplate(sfc);
      const compiled = compileTemplateToRender(template);
      const original = loadOriginalComponent(c.chunk, c.moduleId, c.name);
      const origTree = makeNormalizer(original)();
      const relOut = path.relative(srcRoot, resolvedOut).split(path.sep).join('/');
      const identAlias = new Map();
      for (const vp of vuePropEntries) if (vp.file === relOut) identAlias.set(vp.new, vp.old);
      for (const vd of vueDataKeyEntries) if (vd.file === relOut) identAlias.set(vd.new, vd.old);
      const restTree = makeNormalizer(compiled, { identAlias, attrAlias })();
      const diffs = diffTrees(restTree, origTree, '$');
      if (diffs.length) failures.push({ name: c.name, chunk: c.chunk, moduleId: c.moduleId, out: resolvedOut, diffs: diffs.slice(0, 12) });
      else passed++;
    } catch (e) {
      failures.push({ name: c.name, chunk: c.chunk, moduleId: c.moduleId, out: resolvedOut, error: String(e && e.message || e) });
    }
  }
  const report = {
    source: manifestPath,
    total: comps.length,
    checked,
    passed,
    failed: failures.length,
    missingFiles: missing.length,
    missing: missing.slice(0, 30),
    failures,
  };
  const outPath = path.join(ROOT, 'docs/analysis/parity/template-parity.json');
  fs.mkdirSync(path.dirname(outPath), { recursive: true });
  fs.writeFileSync(outPath, JSON.stringify(report, null, 2));
  console.log(`[template-parity] checked=${checked}/${comps.length} passed=${passed} failed=${failures.length} missing=${missing.length}`);
  for (const f of failures.slice(0, 10)) {
    console.log(`FAIL ${f.name} ${f.chunk}/${f.moduleId}: ${f.error || f.diffs.slice(0, 3).join(' | ')}`);
  }
  process.exit(failures.length || missing.length || checked === 0 ? 1 : 0);
}
if (require.main === module) main();
module.exports = { extractTemplate, compileTemplateToRender, loadOriginalComponent, makeNormalizer, diffTrees };
