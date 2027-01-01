#!/usr/bin/env node
/**
 * Lossless Vue 2 compiled render function -> template source converter.
 *
 * Supports:
 *   _c / $createElement, _v, _s, _e, _l, _t, _u, _b, _m, _k, _f, _g, _o, _d, _p
 *   attrs / class / staticClass / style / staticStyle / on / nativeOn /
 *   directives / model / domProps / ref / key / slot / scopedSlots
 *
 * The converter preserves every binding present in the compiled render output and
 * rewrites local (obfuscated) parameter names into deterministic semantic names.
 */
const path = require('path');
const ROOT = path.resolve(__dirname, '../..');
const NM = path.join(ROOT, 'frontend/node_modules');
const parser = require(path.join(NM, '@babel/parser'));
const traverse = require(path.join(NM, '@babel/traverse')).default;
const generate = require(path.join(NM, '@babel/generator')).default;
const t = require(path.join(NM, '@babel/types'));

const SLOT_PARAM_NAMES = ['slotScope', 'slotData', 'slotPosition', 'slotMeta', 'slotExtra'];
const HELPER_NAMES = new Set([
  '_c', '_v', '_s', '_e', '_l', '_t', '_u', '_b', '_m', '_k', '_f', '_g',
  '_o', '_d', '_p', '_n', '_q', '_i', '_interpolate', '_renderList',
]);

function escapeAttr(s) {
  return String(s).replace(/&/g, '&amp;').replace(/"/g, '&quot;');
}
function escapeText(s) {
  return String(s)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/\{\{/g, '&#123;&#123;');
}
function unquoteIfLiteral(node) {
  if (!node) return null;
  if (node.type === 'StringLiteral') return node.value;
  if (node.type === 'NumericLiteral' || node.type === 'BooleanLiteral') return String(node.value);
  if (node.type === 'NullLiteral') return '';
  return null;
}

function printNode(node, opts = {}) {
  const clone = t.cloneNode(node, true);
  const strip = (n) => {
    if (!n || typeof n !== 'object') return;
    if (n.type === 'StringLiteral' || n.type === 'NumericLiteral') delete n.extra;
    for (const k of Object.keys(n)) {
      if (['loc', 'start', 'end', 'leadingComments', 'trailingComments', 'innerComments'].includes(k)) continue;
      const v = n[k];
      if (Array.isArray(v)) v.forEach(strip);
      else if (v && typeof v === 'object' && v.type) strip(v);
    }
  };
  strip(clone);
  return generate(clone, Object.assign({ compact: true, jsescOption: { minimal: true, quotes: 'single' } }, opts)).code;
}
/**
 * Rename all bindings introduced by a function expression and print it as an
 * arrow/inline expression body where possible.
 * Returns { code, isPureExpression, exprNode }
 */
function renameFunctionParams(fnNode, names) {
  const clone = t.cloneNode(fnNode, true);
  const oldNames = clone.params.map((p) => {
    if (t.isIdentifier(p)) return p.name;
    if (t.isAssignmentPattern(p) && t.isIdentifier(p.left)) return p.left.name;
    if (t.isRestElement(p) && t.isIdentifier(p.argument)) return p.argument.name;
    return null;
  });
  const renames = new Map();
  oldNames.forEach((oldName, i) => {
    if (oldName && renames.has(oldName) === false) {
      const wanted = names[i] || (i === 0 ? 'value' : 'value' + i);
      if (wanted !== oldName) renames.set(oldName, wanted);
    }
  });
  if (renames.size) {
    try {
      const programNode = t.file(t.program([t.expressionStatement(clone)]));
      traverse(programNode, {
        Scopable(p) {
          for (const [oldName, newName] of renames) {
            if (p.scope.hasOwnBinding(oldName)) p.scope.rename(oldName, newName);
          }
        },
      });
    } catch (_) {}
  }
  // Ensure parameter nodes themselves are canonical too (in case traversal skipped root).
  clone.params = clone.params.map((p, i) => {
    const wanted = names[i] || (i === 0 ? 'value' : 'value' + i);
    if (t.isIdentifier(p)) p.name = wanted;
    else if (t.isAssignmentPattern(p) && t.isIdentifier(p.left)) p.left.name = wanted;
    return p;
  });
  return clone;
}

/**
 * Apply an alias rename map to an AST subtree (used for render aliases and slot/loop vars).
 * Only identifiers that resolve to the renamed bindings are touched.
 */
function renameBindingsOnFunction(fnNode, renames) {
  // fnNode is cloned & traversed standalone
  if (!renames || !renames.size) return fnNode;
  try {
    const programNode = t.file(t.program([t.expressionStatement(fnNode)]));
    traverse(programNode, {
      Scope(p) {
        for (const [oldName, newName] of renames) {
          if (oldName !== newName && p.scope.hasOwnBinding(oldName)) {
            p.scope.rename(oldName, newName);
          }
        }
      },
    });
    return programNode.program.body[0].expression;
  } catch (_) {
    return fnNode;
  }
}

function createRenderConverter(renderFn, opts = {}) {
  const aliasThis = new Set(['this']);
  aliasThis.add('_self'); // this._self sometimes referenced directly
  let createAlias = null;
  let instanceAlias = null;

  // ------------------------------------------------------------------ alias discovery
  function discoverAliases(fn) {
    const body = fn.body && fn.body.body;
    if (!Array.isArray(body)) return;
    const localAlias = new Set(['this', '_self']);
    for (const st of body) {
      if (st.type !== 'VariableDeclaration') continue;
      for (const d of st.declarations) {
        if (!t.isIdentifier(d.id) || !d.init) continue;
        // var v = this  |  var v = this._self  | var c = v.$createElement
        let init = d.init;
        let isThis = false;
        if (init.type === 'ThisExpression') isThis = true;
        else if (init.type === 'Identifier' && (aliasThis.has(init.name) || localAlias.has(init.name))) isThis = true;
        else if (init.type === 'MemberExpression' && t.isIdentifier(init.property) && ['_self'].includes(init.property.name)) {
          if (init.object.type === 'ThisExpression') isThis = true;
          if (init.object.type === 'Identifier' && (aliasThis.has(init.object.name) || localAlias.has(init.object.name))) isThis = true;
        }
        if (isThis) {
          aliasThis.add(d.id.name);
          localAlias.add(d.id.name);
          if (!instanceAlias) instanceAlias = d.id.name;
          continue;
        }
        const calleeProp = memberPropName(init);
        if (calleeProp === '_c' || calleeProp === '$createElement') createAlias = d.id.name;
      }
    }
  }

  function memberPropName(n) {
    if (!n) return null;
    if (n.type === 'MemberExpression' && !n.computed && t.isIdentifier(n.property)) return n.property.name;
    if (n.type === 'MemberExpression' && n.computed && t.isStringLiteral(n.property)) return n.property.value;
    return null;
  }

  discoverAliases(renderFn);
  // static render functions can be passed in with their own aliases
  if (!createAlias) {
    const walk = (n) => {
      if (!n || typeof n !== 'object') return;
      if (n.type === 'VariableDeclarator' && n.init && memberPropName(n.init) === '_c') createAlias = n.id.name;
      for (const k of Object.keys(n)) {
        if (['loc', 'start', 'end'].includes(k)) continue;
        const v = n[k];
        if (Array.isArray(v)) v.forEach(walk); else if (v && typeof v === 'object' && v.type) walk(v);
      }
    };
    walk(renderFn);
  }

  const staticRenderFns = opts.staticRenderFns || [];
  const tagResolver = opts.tagResolver || ((name) => name);

  function isAliasNode(node) {
    if (!node) return false;
    if (node.type === 'ThisExpression') return true;
    if (node.type === 'Identifier' && (aliasThis.has(node.name))) return true;
    return false;
  }

  // ------------------------------------------------------------------ expression printing
  // Build a rewrite pass to remove `this` / instance alias prefixes, rename local
  // function params deterministically, and translate filter helper calls.
  function makeRenamer(paramMap) {
    return paramMap || new Map();
  }

  function canonicalizeInlineFunctions(node) {
    try {
      const wrapper = t.functionExpression(null, [], t.blockStatement([t.expressionStatement(node)]));
      const file = t.file(t.program([t.expressionStatement(wrapper)]));
      traverse(file, {
        Function(p) {
          if (p.node === wrapper) return;
          const names = ['value', 'index', 'key', 'entry'];
          p.node.params.forEach((param, i) => {
            if (!t.isIdentifier(param) || !/^(arg|v)_\d+$/.test(param.name)) return;
            const oldName = param.name;
            let base = names[i] || ('item' + i);
            let candidate = base;
            let n = 0;
            while (p.scope.hasBinding(candidate) && !p.scope.getBinding(candidate)?.scope === p.scope) {
              // avoid shadowing an outer binding that may be referenced for free reads
              candidate = base + (++n);
            }
            // If candidate is referenced as an outer/free name inside this function, avoid shadowing it.
            if (p.scope.hasBinding(candidate) && p.scope.getBinding(candidate).scope !== p.scope) {
              candidate = 'param' + i;
            }
            if (candidate !== oldName) p.scope.rename(oldName, candidate);
          });
        },
      });
      const out = file.program.body[0].expression.body.body[0].expression;
      return out;
    } catch (_) {
      return node;
    }
  }

  function prepareExpression(node, paramMap, parentOptions = {}) {
    const clone = t.cloneNode(node, true);
    // Normalise alias references: alias.prop -> prop; alias.foo() -> foo(); $t -> $t
    const renameMap = new Map();
    if (instanceAlias) renameMap.set(instanceAlias, 'this');
    for (const a of aliasThis) {
      if (a !== 'this') renameMap.set(a, 'this');
    }
    // Rename explicit local params if any supplied
    const localRenames = new Map();
    if (paramMap) for (const [k, v] of paramMap) localRenames.set(k, v);

    function rewrite(n) {
      if (!n || typeof n !== 'object') return n;
      if (Array.isArray(n)) return n.map(rewrite);
      if (t.isNode(n)) {
        if (n.type === 'MemberExpression' && n.object && n.object.type === 'Identifier') {
          const mapped = renameMap.get(n.object.name);
          if (mapped === 'this') {
            n.object = t.thisExpression();
          }
        } else if (n.type === 'CallExpression' && n.callee && n.callee.type === 'MemberExpression' && n.callee.object.type === 'Identifier') {
          // handled below by recursive rewrite
        }
      }
      if (n.type === 'UnaryExpression' && n.operator === '!' && n.argument && n.argument.type === 'NumericLiteral' && (n.argument.value === 0 || n.argument.value === 1)) {
        return t.booleanLiteral(n.argument.value === 0);
      }
      for (const k of Object.keys(n)) {
        if (['loc', 'start', 'end', 'leadingComments', 'trailingComments', 'innerComments'].includes(k)) continue;
        const v = n[k];
        if (Array.isArray(v)) {
          n[k] = v.map(rewrite);
        } else if (v && typeof v === 'object' && v.type) {
          n[k] = rewrite(v);
        }
      }
      return n;
    }
    let preparedRoot = rewrite(clone);
    // Local scope renames via traversal wrapper
    if (localRenames.size) {
      try {
        const wrapper = t.functionExpression(null, [], t.blockStatement([t.expressionStatement(preparedRoot)]));
        const file = t.file(t.program([t.expressionStatement(wrapper)]));
        traverse(file, {
          Scope(p) {
            for (const [oldName, newName] of localRenames) {
              if (oldName !== newName && p.scope.hasOwnBinding(oldName)) p.scope.rename(oldName, newName);
            }
          },
        });
        const outFn = file.program.body[0].expression;
        return outFn.body.body[0].expression;
      } catch (_) {
        return preparedRoot;
      }
    }
    return preparedRoot;
  }

  // Stringify a Babel expression node into a valid template expression:
  // strip `this.` prefixes (template resolves vm properties directly)
  function stringifyExpr(node, paramMap) {
    let prepared = prepareExpression(node, paramMap);
    prepared = canonicalizeInlineFunctions(prepared);
    let code = printNode(prepared);
    // remove this. prefixes (safe after alias conversion)
    code = code.replace(/\bthis\./g, '');
    // also strip any remaining instance aliases that were not converted
    if (instanceAlias && instanceAlias !== 'this') {
      code = code.replace(new RegExp('\\b' + instanceAlias.replace(/[$]/g, '\\$') + '\\.', 'g'), '');
    }
    // rewrite _f("name")(value, args...) -> $options.filters.name(value, args...) for non-pipe contexts
    return code;
  }

  // Flatten a `_v()` argument into template text, turning `_s(filter(...))`
  // into proper filter syntax (`{{ value | filter }}`).
  function filterInfo(node) {
    // detect call expression of `_f("name")` returning filter function call
    if (!node || node.type !== 'CallExpression') return null;
    const callee = node.callee;
    let fname = null;
    if (callee.type === 'CallExpression' && callee.arguments.length >= 1) {
      const fnCallee = callee.callee;
      if (fnCallee.type === 'MemberExpression' && memberPropName(fnCallee) === '_f' && isAliasNode(fnCallee.object)) {
        if (callee.arguments[0].type === 'StringLiteral') fname = callee.arguments[0].value;
      }
    } else if (callee.type === 'MemberExpression' && memberPropName(callee) === '$filters' && callee.property) {
      // legacy
    }
    if (!fname) return null;
    return { name: fname, args: node.arguments };
  }

  function exprWithFilters(node, paramMap) {
    // translate nested `_f("name")(...)` calls to `$options.filters.name(...)` in arbitrary expressions
    const clone = prepareExpression(node, paramMap);
    const replaceFilters = (n) => {
      if (!n || typeof n !== 'object') return n;
      if (n.type === 'CallExpression') {
        const info = filterInfo(n);
        if (info) {
          const filtArgs = info.args.map((a) => replaceFilters(a));
          return t.callExpression(
            t.memberExpression(
              t.memberExpression(t.thisExpression(), t.identifier('$options'), false),
              t.identifier('filters'),
              false,
            ),
            t.callExpression(
              t.memberExpression(
                t.memberExpression(t.thisExpression(), t.identifier('$options'), false),
                t.identifier('filters'),
                false,
              ),
              [],
            ),
          );
        }
      }
      // generic recursion
      for (const k of Object.keys(n)) {
        if (['loc', 'start', 'end', 'leadingComments', 'trailingComments', 'innerComments'].includes(k)) continue;
        const v = n[k];
        if (Array.isArray(v)) n[k] = v.map(replaceFilters);
        else if (v && typeof v === 'object' && v.type) n[k] = replaceFilters(v);
      }
      return n;
    };
    // Simpler: handled in exprWithFiltersClean below
    return clone;
  }

  function renderFilterExpr(info, paramMap) {
    if (!info || info.args.length === 0) return null;
    const value = stringifyExpr(info.args[0], paramMap);
    const rest = info.args.slice(1).map((a) => stringifyExpr(a, paramMap)).join(', ');
    return `${value} | ${info.name}${rest ? '(' + rest + ')' : ''}`;
  }

  function stringifyFilterAware(node, paramMap) {
    // If the entire expression is a filter call or wrapped in _s(filter)
    const inner = unwrapS(node);
    const fi = filterInfo(inner);
    if (fi) return renderFilterExpr(fi, paramMap);
    return stringifyExpr(node, paramMap);
  }

  function unwrapS(node) {
    if (node && node.type === 'CallExpression' && node.callee && node.callee.type === 'MemberExpression'
      && memberPropName(node.callee) === '_s' && isAliasNode(node.callee.object) && node.arguments.length === 1) {
      return node.arguments[0];
    }
    return node;
  }

  // Build a template interpolated expression from `_v(...)` argument.
  function renderText(node) {
    if (!node) return '';
    if (node.type === 'StringLiteral') return escapeText(node.value);
    if (node.type === 'NumericLiteral' || node.type === 'BooleanLiteral') return escapeText(String(node.value));
    // _v(_s(expr))
    if (node.type === 'CallExpression' && node.callee && node.callee.type === 'MemberExpression'
      && memberPropName(node.callee) === '_s' && isAliasNode(node.callee.object) && node.arguments.length === 1) {
      return interpolationFromExpr(node.arguments[0]);
    }
    // _v(" " + _s(expr) + " ")
    if (node.type === 'BinaryExpression' && node.operator === '+') {
      const parts = [];
      const flatten = (n) => {
        if (n.type === 'BinaryExpression' && n.operator === '+') { flatten(n.left); flatten(n.right); return; }
        if (n.type === 'StringLiteral') { parts.push(escapeText(n.value)); return; }
        if (n.type === 'NumericLiteral') { parts.push(escapeText(String(n.value))); return; }
        if (n.type === 'CallExpression' && n.callee && n.callee.type === 'MemberExpression'
          && memberPropName(n.callee) === '_s' && isAliasNode(n.callee.object) && n.arguments.length === 1) {
          parts.push(interpolationFromExpr(n.arguments[0]));
          return;
        }
        // nested _v-like? fallback interpolation
        parts.push(interpolationFromExpr(n));
      };
      flatten(node);
      return parts.join('');
    }
    // _v(_f("filter")(...))
    const fi = filterInfo(node);
    if (fi) return `{{ ${renderFilterExpr(fi, null)} }}`;
    return interpolationFromExpr(node);
  }

  function interpolationFromExpr(exprNode, paramMap) {
    // `_s(_f("formatDate")(a))` -> `{{ a | formatDate }}`
    const fi = filterInfo(exprNode);
    if (fi) {
      return `{{ ${renderFilterExpr(fi, paramMap)} }}`;
    }
    // expression may itself be a member/call etc
    const code = stringifyExpr(exprNode, paramMap);
    return `{{ ${code} }}`;
  }

  function textFromList(arrNode) {
    if (!arrNode || arrNode.type !== 'ArrayExpression') return '';
    return arrNode.elements.map(renderText).join('');
  }

  // ------------------------------------------------------------------ data object parsing
  function extractData(dataNode, paramMap) {
    const result = {
      attrs: [], // strings
      events: [],
      nativeEvents: [],
      directives: [],
      scopedSlots: [],
      bindObj: null,
      vModelComponents: null,
      classStr: [],
      styleStr: [],
      staticClassParts: [],
      dynamicClass: null,
      dynamicStyle: null,
      domProps: [],
      ref: null,
      keyAttr: null,
      slotAttr: null,
      refInFor: false,
      showDirective: null,
      rawAttrs: Object.create(null),
    };
    if (!dataNode) return result;

    // unwrap `_b(base, tag, value, asProp, isSync)` wrappers
    if (dataNode.type === 'CallExpression' && dataNode.callee && memberPropName(dataNode.callee) === '_b') {
      const args = dataNode.arguments;
      if (args[0]) {
        const baseRes = extractData(args[0], paramMap);
        Object.assign(result, baseRes);
      }
      if (args[2]) {
        result.bindObj = stringifyExpr(args[2], paramMap);
      }
      return result;
    }

    if (dataNode.type !== 'ObjectExpression') return result;

    for (const p of dataNode.properties) {
      if (!p || p.type !== 'ObjectProperty' || !p.key) continue;
      const k = p.key.name || p.key.value;
      const v = p.value;
      switch (k) {
        case 'staticClass':
          if (v.type === 'StringLiteral') result.staticClassParts.push(v.value);
          break;
        case 'class':
          result.dynamicClass = stringifyExpr(v, paramMap);
          break;
        case 'staticStyle':
          if (v.type === 'ObjectExpression') {
            const parts = [];
            for (const sp of v.properties) {
              if (!sp || sp.type !== 'ObjectProperty') continue;
              const sk = sp.key.value || sp.key.name;
              let sv = '';
              if (sp.value.type === 'StringLiteral') sv = sp.value.value;
              else if (sp.value.type === 'NumericLiteral') sv = String(sp.value.value);
              else sv = stringifyExpr(sp.value, paramMap);
              parts.push(`${sk}: ${sv}`);
            }
            if (parts.length) result.styleStr.push(parts.join('; '));
          } else if (v.type === 'StringLiteral') result.styleStr.push(v.value);
          break;
        case 'style': {
          result.dynamicStyle = stringifyExpr(v, paramMap);
          break;
        }
        case 'attrs':
          if (v.type === 'ObjectExpression') {
            for (const ap of v.properties) {
              if (!ap || ap.type !== 'ObjectProperty') continue;
              const ak = ap.key.value || ap.key.name;
              if (typeof ak === 'string' && ak.startsWith('data-v-')) continue;
              const av = ap.value;
              if (ak === 'key') { result.keyAttr = av; continue; }
              if (ak === 'slot' && av.type === 'StringLiteral') { result.slotAttr = av.value; continue; }
              result.attrs.push(attrFromPair(ak, av, paramMap));
            }
          } else {
            // dynamic attrs expression: v-bind="obj"
            result.bindObj = stringifyExpr(v, paramMap);
          }
          break;
        case 'on':
          result.events.push(...extractEvents(v, '', paramMap));
          break;
        case 'nativeOn':
          result.nativeEvents.push(...extractEvents(v, '.native', paramMap));
          break;
        case 'directives':
          result.directives = extractDirectives(v);
          break;
        case 'model':
          result.vModelComponents = extractModel(v, paramMap);
          break;
        case 'domProps':
          result.domProps = extractDomProps(v, paramMap);
          break;
        case 'ref':
          result.ref = stringifyExpr(v, paramMap);
          break;
        case 'key':
          result.keyAttr = v;
          break;
        case 'slot':
          if (v.type === 'StringLiteral') result.slotAttr = v.value;
          else result.attrs.push(` :slot="${escapeAttr(stringifyExpr(v, paramMap))}"`);
          break;
        case 'refInFor':
          result.refInFor = !!(v.type === 'BooleanLiteral' && v.value);
          break;
        case 'scopedSlots':
          result.scopedSlots = extractScopedSlots(v);
          break;
        case 'props':
          // v-bind.prop object: merge into domProps-like bindings
          if (v.type === 'ObjectExpression') {
            for (const pp of v.properties) {
              if (!pp || pp.type !== 'ObjectProperty') continue;
              const pk = pp.key.value || pp.key.name;
              if (pk === 'value' || pk === 'innerHTML' || pk === 'checked' || pk === 'muted') {
                result.domProps.push(domPropFromPair(pk, pp.value, paramMap));
              } else {
                result.attrs.push(attrFromPair(pk, pp.value, paramMap));
              }
            }
          }
          break;
        default:
          // Transition hooks / show / hook / other props ignored for DOM mapping
          break;
      }
    }
    return result;
  }

  function attrFromPair(key, valueNode, paramMap) {
    if (!key) return '';
    // static literal attrs -> static attribute; note boolean true -> attr="true"? Vue
    // compiler renders static attrs as string; preserve as binding when non-string.
    if (valueNode.type === 'StringLiteral') {
      return ` ${key}="${escapeAttr(valueNode.value)}"`;
    }
    if (valueNode.type === 'NumericLiteral' || valueNode.type === 'BooleanLiteral') {
      // Vue's template compiler treats literal true/false in attrs as binding expression
      return ` :${key}="${escapeAttr(stringifyExpr(valueNode, paramMap))}"`;
    }
    return ` :${key}="${escapeAttr(stringifyExpr(valueNode, paramMap))}"`;
  }

  function domPropFromPair(key, valueNode, paramMap) {
    if (key === 'innerHTML') {
      // compiled `v-html="x"` => domProps.innerHTML: _s(x)
      const inner = unwrapS(valueNode);
      return ` v-html="${escapeAttr(stringifyExpr(inner, paramMap))}"`;
    }
    if (key === 'textContent') {
      return ` v-text="${escapeAttr(stringifyExpr(valueNode, paramMap))}"`;
    }
    if (key === 'value') {
      if (valueNode.type === 'CallExpression' && memberPropName(valueNode.callee) === '_s' && isAliasNode(valueNode.callee.object)) {
        return ` :value="${escapeAttr(stringifyExpr(valueNode.arguments[0], paramMap))}"`;
      }
      return ` :value="${escapeAttr(stringifyExpr(valueNode, paramMap))}"`;
    }
    // checked / muted / selected / defaultValue etc are bound DOM properties
    return ` :${key}="${escapeAttr(stringifyExpr(valueNode, paramMap))}"`;
  }

  function extractDomProps(v, paramMap) {
    const out = [];
    if (v.type !== 'ObjectExpression') return out;
    for (const p of v.properties) {
      if (!p || p.type !== 'ObjectProperty') continue;
      const k = p.key.value || p.key.name;
      out.push(domPropFromPair(k, p.value, paramMap));
    }
    return out;
  }

  function extractModel(v, paramMap) {
    if (v.type !== 'ObjectExpression') return null;
    let valueExpr = null;
    let exprText = null;
    let callbackFn = null;
    for (const mp of v.properties) {
      if (!mp || mp.type !== 'ObjectProperty') continue;
      const mk = mp.key.name || mp.key.value;
      if (mk === 'value') valueExpr = mp.value;
      if (mk === 'expression' && mp.value.type === 'StringLiteral') exprText = mp.value.value;
      if (mk === 'callback' && (mp.value.type === 'FunctionExpression' || mp.value.type === 'ArrowFunctionExpression')) callbackFn = mp.value;
    }
    // Prefer the compiled value AST: its references are renamed deterministically
    // for loops/scoped slots, whereas `expression` keeps the original local name
    // (which may no longer exist after canonical loop-param renaming).
    const expr = valueExpr ? stringifyExpr(valueExpr, paramMap) : exprText;
    if (expr == null) return null;
    let modifiers = [];
    // Vue compiles component v-model.trim into a callback that trims string values.
    if (callbackFn) {
      try {
        const cbCode = generate(callbackFn, { compact: true }).code;
        if (/\.trim\(\)/.test(cbCode)) modifiers.push('trim');
        if (/(?:^|[^A-Za-z0-9_$])_n\(|parseFloat\(/.test(cbCode)) modifiers.push('number');
      } catch (_) {}
    }
    return { expr, modifiers };
  }

  function extractDirectives(v) {
    const out = [];
    if (v.type !== 'ArrayExpression') return out;
    for (const de of v.elements) {
      if (!de || de.type !== 'ObjectExpression') continue;
      const obj = {};
      for (const dp of de.properties) {
        if (!dp || dp.type !== 'ObjectProperty') continue;
        const dk = dp.key.value || dp.key.name;
        if (dk === 'name' && dp.value.type === 'StringLiteral') obj.name = dp.value.value;
        else if (dk === 'value') obj.value = dp.value;
        else if (dk === 'expression' && dp.value.type === 'StringLiteral') obj.expression = dp.value.value;
        else if (dk === 'arg' && dp.value.type === 'StringLiteral') obj.arg = dp.value.value;
        else if (dk === 'arg' && dp.value.type === 'Identifier') obj.arg = dp.value.name;
        else if (dk === 'modifiers' && dp.value.type === 'ArrayExpression') {
          obj.modifiers = dp.value.elements.filter(Boolean).map((e) => e.type === 'Identifier' ? e.name : (e.value != null ? String(e.value) : ''));
        }
      }
      if (obj.name) out.push(obj);
    }
    return out;
  }

  function handlerToText(node, paramMap) {
    // node is an event listener expression: Identifier, MemberExpression, FunctionExpression, ArrowFunctionExpression
    if (!node) return '';
    if (node.type === 'FunctionExpression' || node.type === 'ArrowFunctionExpression') {
      return functionExprToInline(node);
    }
    return stringifyExpr(node, paramMap);
  }

  function unwrapMethodApply(node) {
    if (!node || node.type !== 'CallExpression') return null;
    const cal = node.callee;
    if (!cal || cal.type !== 'MemberExpression' || cal.computed || !t.isIdentifier(cal.property) || cal.property.name !== 'apply') return null;
    if (node.arguments.length < 2) return null;
    const a0 = node.arguments[0];
    const a1 = node.arguments[1];
    if (a0 && a0.type === 'NullLiteral' && a1 && a1.type === 'Identifier' && a1.name === 'arguments') return cal.object;
    return null;
  }

  function functionExprToInline(fnNode) {
    // rename params canonically and inline body
    let fn = fnNode;
    if (!fn.params || !fn.params.length) {
      // no params: emit pure expression inline if body is single return
      if (fn.body.type === 'BlockStatement') {
        const rets = fn.body.body.filter((s) => s.type === 'ReturnStatement');
        if (retssingle(fn.body.body)) {
          const unwrapped = unwrapMethodApply(rets[0].argument);
          if (unwrapped) return stringifyExpr(unwrapped, null);
          if (rets[0].argument.type === 'SequenceExpression') {
            const exprs = rets[0].argument.expressions;
            const mods = [];
            let idx = 0;
            while (idx < exprs.length - 1) {
              const e = exprs[idx];
              if (e.type === 'CallExpression' && e.callee && e.callee.type === 'MemberExpression' && !e.callee.computed && t.isIdentifier(e.callee.property)) {
                if (e.callee.property.name === 'preventDefault') { mods.push('prevent'); idx++; continue; }
                if (e.callee.property.name === 'stopPropagation') { mods.push('stop'); idx++; continue; }
              }
              break;
            }
            if (mods.length) {
              const rest = exprs.slice(idx);
              let restNode = rest.length === 1 ? rest[0] : t.sequenceExpression(rest);
              return { modifiers: mods.join('.'), handlerExpr: stringifyExpr(unwrapMethodApply(restNode) || restNode, null) };
            }
          }
          return stringifyExpr(rets[0].argument, null);
        }
        // multi statements: keep arrow
        const renamed = renameFunctionParams(fn, ['$event']);
        return renderFunctionAsArrow(renamed);
      }
      return renderFunctionAsArrow(renameFunctionParams(fn, ['$event']));
    }
    // Determine canonical param names
    const names = fn.params.map((_, i) => (i === 0 ? 'event' : (i === 1 ? 'eventValue' : 'eventArg' + i)));
    const renamed = renameFunctionParams(fn, names);
    // Special modifier patterns (compiled key filter _k / keyCode guards)
    const modifierInfo = detectEventModifiers(renamed, names);
    if (modifierInfo) return { handlerExpr: modifierInfo.handlerExpr, inline: modifierInfo.handlerExpr, modifiers: modifierInfo.modifiers };
    if (renamed.body.type === 'BlockStatement') {
      if (retssingle(renamed.body.body)) {
        const ret = renamed.body.body.find((s) => s.type === 'ReturnStatement');
        const unwrapped = unwrapMethodApply(ret.argument);
        if (unwrapped) return stringifyExpr(unwrapped, null);
        // Vue event modifiers (.prevent/.stop/.self) are compiled into a sequence
        // `return $event.preventDefault(), handler(...)` in the original chain.
        if (ret.argument.type === 'SequenceExpression') {
          const evName = names[0];
          const mods = [];
          let idx = 0;
          const exprs = ret.argument.expressions;
          while (idx < exprs.length - 1) {
            const e = exprs[idx];
            if (e.type === 'CallExpression' && e.callee && e.callee.type === 'MemberExpression' && !e.callee.computed && t.isIdentifier(e.callee.property)
                && e.callee.object.type === 'Identifier' && e.callee.object.name === evName) {
              const prop = e.callee.property.name;
              if (prop === 'preventDefault') { mods.push('prevent'); idx++; continue; }
              if (prop === 'stopPropagation') { mods.push('stop'); idx++; continue; }
            }
            break;
          }
          if (mods.length) {
            const rest = exprs.slice(idx);
            let restNode = rest.length === 1 ? rest[0] : t.sequenceExpression(rest);
            const un2 = unwrapMethodApply(restNode);
            let code = stringifyExpr(un2 || restNode, null);
            if (names[0] && new RegExp('\\b' + names[0] + '\\b').test(code)) {
              code = code.replace(new RegExp('\\b' + names[0] + '\\b', 'g'), '$event');
            }
            return { modifiers: mods.join('.'), handlerExpr: code };
          }
        }
        let code = stringifyExpr(ret.argument, null);
        // if code references event param and template supports $event inline
        // Keep arrow for explicit params to preserve scope.
        const usesParam = names.some((n) => new RegExp('\\b' + n + '\\b').test(code));
        if (!usesParam && !code.includes('arguments')) {
          // pure call can be inlined
          return code;
        }
      }
    }
    return renderFunctionAsArrow(renamed);
  }

  function retssingle(stmts) {
    return stmts.length === 1 && stmts[0].type === 'ReturnStatement' && stmts[0].argument;
  }

  function renderFunctionAsArrow(fnNode) {
    const params = fnNode.params.map((p) => t.isIdentifier(p) ? p.name : (t.isAssignmentPattern(p) && t.isIdentifier(p.left) ? p.left.name : 'value'));
    const body = prepareExpression(fnNode.body, null);
    let bodyCode;
    if (body.type === 'BlockStatement') {
      bodyCode = body.body.map((s) => printNode(s)).join(' ');
      bodyCode = bodyCode.replace(/\bthis\./g, '');
      if (instanceAlias && instanceAlias !== 'this') {
        bodyCode = bodyCode.replace(new RegExp('\\b' + instanceAlias.replace(/[$]/g, '\\$') + '\\.', 'g'), '');
      }
      return `(${params.join(', ')}) => { ${bodyCode} }`;
    }
    bodyCode = printNode(body).replace(/\bthis\./g, '');
    if (instanceAlias && instanceAlias !== 'this') {
      bodyCode = bodyCode.replace(new RegExp('\\b' + instanceAlias.replace(/[$]/g, '\\$') + '\\.', 'g'), '');
    }
    return `(${params.join(', ')}) => (${bodyCode})`;
  }

  function detectEventModifiers(fnNode, paramNames) {
    if (!fnNode.body || fnNode.body.type !== 'BlockStatement') return null;
    const pname = paramNames[0];
    if (!pname) return null;
    const src = generate(fnNode, { compact: true }).code;
    const keyMatch = src.match(/_k\(([^,]+),"([^"]+)",(\d+),/);
    if (!keyMatch) return null;
    const modifiers = [];
    const keyName = keyMatch[2];
    if (keyName) modifiers.push(keyName);
    if (/\bctrlKey\b/.test(src)) modifiers.push('ctrl');
    if (/\bshiftKey\b/.test(src)) modifiers.push('shift');
    if (/\baltKey\b/.test(src)) modifiers.push('alt');
    if (/\bmetaKey\b/.test(src)) modifiers.push('meta');
    let targetExpr = null;
    // Ternary compiler form (Vue 2.6): nested guard conditionals where null
    // branches are guards and the non-null leaf is handler.apply(null, arguments).
    const stmts = fnNode.body.body;
    if (stmts.length === 1 && stmts[0].type === 'ReturnStatement' && stmts[0].argument && stmts[0].argument.type === 'ConditionalExpression') {
      const findHandler = (n) => {
        if (!n) return null;
        if (n.type === 'NullLiteral') return null;
        if (n.type === 'ConditionalExpression') {
          return findHandler(n.consequent) || findHandler(n.alternate);
        }
        return n;
      };
      targetExpr = findHandler(stmts[0].argument);
      if (targetExpr && targetExpr.type === 'CallExpression' && targetExpr.callee && targetExpr.callee.type === 'MemberExpression' && t.isIdentifier(targetExpr.callee.property) && targetExpr.callee.property.name === 'apply') {
        targetExpr = targetExpr.callee.object;
      }
    } else {
      // If-statement compiler form (Vue 2.7): locate final return expression
      let retStmt = stmts[stmts.length - 1];
      if (retStmt && retStmt.type === 'ReturnStatement' && retStmt.argument) {
        targetExpr = retStmt.argument;
        if (targetExpr.type === 'CallExpression' && targetExpr.callee && targetExpr.callee.type === 'MemberExpression' && t.isIdentifier(targetExpr.callee.property) && targetExpr.callee.property.name === 'apply') {
          targetExpr = targetExpr.callee.object;
        }
      }
    }
    if (!targetExpr) return null;
    const code = stringifyExpr(targetExpr, null).replace(/\barguments\b/g, '$event');
    return { modifiers: modifiers.join('.'), handlerExpr: code };
  }

  function extractEvents(v, suffix, paramMap) {
    const out = [];
    if (v.type === 'ObjectExpression') {
      for (const ep of v.properties) {
        if (!ep || ep.type !== 'ObjectProperty') continue;
        const evt = ep.key.value || ep.key.name;
        const handlerResult = handlerToTextAny(ep.value, paramMap);
        if (typeof handlerResult === 'object' && handlerResult.modifiers) {
          // modifiers appended to event; if ctrl included as system modifier
          const mods = handlerResult.modifiers.split('.').filter(Boolean);
          let sys = '';
          let keyMods = [];
          for (const m of mods) {
            if (['ctrl', 'shift', 'alt', 'meta', 'exact'].includes(m)) sys += '.' + m;
            else if (m === 'native') sys += '.native';
            else keyMods.push(m);
          }
          out.push(` @${evt}${keyMods.map((m) => '.' + m).join('')}${suffix}${sys}="${escapeAttr(handlerResult.handlerExpr)}"`);
        } else {
          out.push(` @${evt}${suffix}="${escapeAttr(handlerResult)}"`);
        }
      }
    } else if (v.type === 'CallExpression' && memberPropName(v.callee) === '_g') {
      // v-on="obj"
      out.push(` v-on${suffix}="${escapeAttr(stringifyExpr(v.arguments[0], paramMap))}"`);
    } else if (v.type === 'Identifier' || v.type === 'MemberExpression') {
      out.push(` v-on${suffix}="${escapeAttr(stringifyExpr(v, paramMap))}"`);
    }
    return out;
  }

  function handlerToTextAny(node, paramMap) {
    if (!node) return '';
    if (node.type === 'FunctionExpression' || node.type === 'ArrowFunctionExpression') {
      const res = handlerToText(node, paramMap);
      if (res && typeof res === 'object') return res;
      return res;
    }
    return stringifyExpr(node, paramMap);
  }

  function extractScopedSlots(v) {
    // v may be _u(array, ...) call or array expression
    let arr = null;
    if (v.type === 'CallExpression' && memberPropName(v.callee) === '_u') {
      arr = v.arguments[0];
    } else if (v.type === 'ArrayExpression') {
      arr = v;
    }
    if (!arr || arr.type !== 'ArrayExpression') return [];
    const out = [];
    for (const el of arr.elements) {
      if (!el || el.type !== 'ObjectExpression') continue;
      let key = null, fn = null;
      for (const p of el.properties) {
        if (!p || p.type !== 'ObjectProperty') continue;
        const k = p.key.name || p.key.value;
        if (k === 'key' && p.value.type === 'StringLiteral') key = p.value.value;
        if (k === 'fn' && (p.value.type === 'FunctionExpression' || p.value.type === 'ArrowFunctionExpression')) fn = p.value;
      }
      if (key == null || !fn) continue;
      out.push({ key, fn });
    }
    return out;
  }

  // ------------------------------------------------------------------ VNode rendering
  function renderChildren(arrOrNode, paramMap) {
    if (!arrOrNode) return '';
    if (arrOrNode.type === 'ArrayExpression') {
      return arrOrNode.elements.map((ch) => renderVNode(ch, paramMap)).join('');
    }
    return renderVNode(arrOrNode, paramMap);
  }

  function renderList(listExpr, fnExpr, paramMap) {
    if (!fnExpr || (fnExpr.type !== 'FunctionExpression' && fnExpr.type !== 'ArrowFunctionExpression')) return '';
    const names = ['item', 'index', 'extra'];
    const renamed = renameFunctionParams(fnExpr, names);
    const params = renamed.params.map((p, i) => t.isIdentifier(p) ? p.name : (t.isAssignmentPattern(p) && t.isIdentifier(p.left) ? p.left.name : names[i]));
    const pText = params.length >= 2 ? `(${params[0]}, ${params[1]})` : (params[0] || 'item');
    let bodyStmts = [];
    let ret = null;
    if (renamed.body.type === 'BlockStatement') {
      bodyStmts = renamed.body.body;
      const rs = bodyStmts.filter((s) => s.type === 'ReturnStatement');
      if (rs.length) ret = rs[rs.length - 1].argument;
    } else ret = renamed.body;
    const inner = ret ? renderVNode(ret, paramMap) : '';
    // If inner is a single element with a key already, `<template v-for>` is a
    // faithful representation of renderList without altering key placement.
    return `<template v-for="${pText} in ${escapeAttr(stringifyExpr(listExpr, paramMap))}">${inner}</template>`;
  }

  function renderSlotCall(args, paramMap) {
    const nameNode = args[0];
    const fallbackNode = args[1];
    const propsNode = args[2];
    let nameAttr = '';
    if (nameNode && nameNode.type === 'StringLiteral') {
      nameAttr = ` name="${escapeAttr(nameNode.value)}"`;
    } else if (nameNode) {
      nameAttr = ` :name="${escapeAttr(stringifyExpr(nameNode, paramMap))}"`;
    }
    let fallback = '';
    if (fallbackNode && fallbackNode.type === 'FunctionExpression') {
      let ret = null;
      if (fallbackNode.body && fallbackNode.body.type === 'BlockStatement') {
        const rs = fallbackNode.body.body.filter((s) => s.type === 'ReturnStatement');
        if (rs.length) ret = rs[rs.length - 1].argument;
      }
      if (ret) fallback = renderVNode(ret, paramMap);
    } else if (fallbackNode && fallbackNode.type === 'ArrayExpression') {
      fallback = renderChildren(fallbackNode, paramMap);
    } else if (fallbackNode && fallbackNode.type !== 'NullLiteral') {
      fallback = renderVNode(fallbackNode, paramMap);
    }
    let extraAttrs = '';
    if (propsNode && propsNode.type === 'ObjectExpression') {
      for (const pp of propsNode.properties) {
        if (!pp || pp.type !== 'ObjectProperty') continue;
        const pk = pp.key.value || pp.key.name;
        if (pk === 'key') continue; // compiler drops key on slot outlet
        extraAttrs += attrFromPair(pk, pp.value, paramMap);
      }
    }
    const selfClose = !fallback;
    if (selfClose) return `<slot${nameAttr}${extraAttrs}/>`;
    return `<slot${nameAttr}${extraAttrs}>${fallback}</slot>`;
  }

  function renderStatic(indexNode, paramMap) {
    if (!indexNode || indexNode.type !== 'NumericLiteral') return '';
    const idx = indexNode.value;
    const fn = staticRenderFns[idx];
    if (!fn) return '';
    // static fn uses its own aliases
    const sub = createRenderConverter(fn, { staticRenderFns: [], tagResolver, renderAliasesFrom: null });
    return sub.convertRootChildren();
  }

  function renderVNode(node, paramMap) {
    if (!node) return '';
    if (node.type === 'StringLiteral') return escapeText(node.value);
    if (node.type === 'NumericLiteral' || node.type === 'BooleanLiteral') return escapeText(String(node.value));
    if (node.type === 'ArrayExpression') return renderChildren(node, paramMap);
    if (node.type === 'ConditionalExpression') {
      const test = stringifyExpr(node.test, paramMap);
      const cons = renderVNode(node.consequent, paramMap);
      const alt = renderVNode(node.alternate, paramMap);
      if (!cons && !alt) return '';
      if (!alt) return `<template v-if="${escapeAttr(test)}">${cons}</template>`;
      if (!cons) return `<template v-if="!(${escapeAttr(test)})">${alt}</template>`;
      return `<template v-if="${escapeAttr(test)}">${cons}</template><template v-else>${alt}</template>`;
    }
    if (node.type === 'LogicalExpression' && node.operator === '&&') {
      const test = stringifyExpr(node.left, paramMap);
      const cons = renderVNode(node.right, paramMap);
      return `<template v-if="${escapeAttr(test)}">${cons}</template>`;
    }
    if (node.type !== 'CallExpression') {
      // Maybe `_e()` etc wrapped in Sequence? ignore
      return '';
    }
    const callee = node.callee;
    const args = node.arguments;
    let helper = null;
    if (callee.type === 'MemberExpression' && isAliasNode(callee.object) && t.isIdentifier(callee.property)) {
      helper = callee.property.name;
    } else if (callee.type === 'MemberExpression' && callee.property && t.isIdentifier(callee.property) && callee.property.name === '_c') {
      helper = '_c';
    } else if (callee.type === 'Identifier' && (callee.name === createAlias || /^v_\d+$/.test(callee.name))) {
      helper = '_c';
    } else if (callee.type === 'MemberExpression' && memberPropName(callee) === '$createElement') {
      helper = '_c';
    } else if (callee.type === 'SequenceExpression') {
      const last = callee.expressions[callee.expressions.length - 1];
      if (last.type === 'MemberExpression' && memberPropName(last) === '_c') helper = '_c';
    }
    if (!helper) return '';

    if (helper === '_v') return renderText(args[0]);
    if (helper === '_e') return '';
    if (helper === '_l') return renderList(args[0], args[1], paramMap);
    if (helper === '_t') return renderSlotCall(args, paramMap);
    if (helper === '_u') return renderScopedSlotsInline(args[0], paramMap);
    if (helper === '_m') return renderStatic(args[0], paramMap);
    if (helper === '_k') return '';
    if (helper === '_f') return '';
    if (helper === '_o') {
      const inner = renderVNode(args[0], paramMap);
      return `<template v-once>${inner}</template>`;
    }
    if (helper === '_c' || helper === '$createElement') return renderElement(args, paramMap);
    return '';
  }

  function renderScopedSlotsInline(v, paramMap) {
    const slots = extractScopedSlots(v);
    let out = '';
    for (const slot of slots) {
      out += renderScopedSlotTemplate(slot.key, slot.fn, paramMap);
    }
    return out;
  }

  function renderScopedSlotTemplate(key, fn, paramMap) {
    const names = SLOT_PARAM_NAMES.slice(0, Math.max(fn.params.length, 1));
    while (names.length < fn.params.length) names.push('slotExtra' + names.length);
    let work = t.cloneNode(fn, true);
    // Vue compiles destructured scoped-slot params (`#slot="{ a, b }"`) into
    // local var aliases of the slot argument. Reconstruct destructuring in the
    // template parameter so expressions keep their original names and compile
    // back to the same render code.
    const paramOriginal = work.params.map((p) => t.isIdentifier(p) ? p.name : (t.isAssignmentPattern(p) && t.isIdentifier(p.left) ? p.left.name : null));
    const destructByParam = new Map(); // original param name -> [{local, prop}]
    if (work.body && work.body.type === 'BlockStatement') {
      const stmts = work.body.body;
      for (let si = 0; si < stmts.length; si++) {
        const st = stmts[si];
        if (st.type !== 'VariableDeclaration') continue;
        const matched = [];
        for (const d of st.declarations) {
          if (!t.isIdentifier(d.id) || !d.init) continue;
          const init = d.init;
          if (init.type !== 'MemberExpression' || init.computed || !t.isIdentifier(init.property)) continue;
          if (init.object.type !== 'Identifier') continue;
          const pi = paramOriginal.indexOf(init.object.name);
          if (pi < 0) continue;
          matched.push({ pi, local: d.id.name, prop: init.property.name });
        }
        if (!matched.length || matched.length !== st.declarations.length) continue;
        for (const m of matched) {
          if (!destructByParam.has(m.pi)) destructByParam.set(m.pi, []);
          destructByParam.get(m.pi).push(m);
        }
      }
    }
    if (destructByParam.size) {
      // Rename alias locals to their destructured property names at function scope.
      const renameList = [];
      for (const list of destructByParam.values()) for (const m of list) {
        if (m.local !== m.prop) renameList.push([m.local, m.prop]);
      }
      if (renameList.length) {
        try {
          const programNode = t.file(t.program([t.expressionStatement(work)]));
          traverse(programNode, {
            Scopable(p) {
              for (const [oldN, newN] of renameList) {
                if (p.scope.hasOwnBinding(oldN)) p.scope.rename(oldN, newN);
              }
            },
          });
        } catch (_) {}
      }
      // Remove the now-redundant destructuring var declarations.
      work.body.body = work.body.body.filter((st) => {
        if (st.type !== 'VariableDeclaration') return true;
        const keep = st.declarations.filter((d) => !(t.isIdentifier(d.id) && d.init && d.init.type === 'MemberExpression' && !d.init.computed && d.init.object.type === 'Identifier' && paramOriginal.includes(d.init.object.name)));
        st.declarations = keep;
        return keep.length > 0;
      });
    }
    if (!destructByParam.size) {
      work = renameFunctionParams(work, names);
    } else {
      // Rename remaining non-destructured params canonically.
      const renameRemaining = [];
      paramOriginal.forEach((oldN, i) => {
        if (oldN && !destructByParam.has(i) && oldN !== names[i]) renameRemaining.push([oldN, names[i]]);
      });
      if (renameRemaining.length) {
        try {
          const programNode = t.file(t.program([t.expressionStatement(work)]));
          traverse(programNode, {
            Scopable(p) {
              for (const [oldN, newN] of renameRemaining) {
                if (p.scope.hasOwnBinding(oldN)) p.scope.rename(oldN, newN);
              }
            },
          });
        } catch (_) {}
      }
    }
    const params = work.params.map((p, i) => {
      if (destructByParam.has(i)) {
        const props = destructByParam.get(i).map((m) => m.prop);
        return `{ ${props.join(', ')} }`;
      }
      if (t.isIdentifier(p)) return p.name;
      if (t.isAssignmentPattern(p) && t.isIdentifier(p.left)) return p.left.name;
      return names[i];
    });
    const paramText = params.join(', ');
    let ret = null;
    if (work.body.type === 'BlockStatement') {
      const rs = work.body.body.filter((s) => s.type === 'ReturnStatement');
      if (rs.length) ret = rs[rs.length - 1].argument;
    } else ret = work.body;
    const inner = ret ? renderVNode(ret, paramMap) : '';
    return `<template #${key}${paramText ? '="' + paramText + '"' : ''}>${inner}</template>`;
  }

  function renderElement(args, paramMap, extraAttrs = '') {
    if (!args || !args.length) return '';
    const tagNode = args[0];
    let tag = null;
    if (tagNode.type === 'StringLiteral') tag = tagNode.value;
    else if (tagNode.type === 'Identifier') {
      if (tagNode.name === 'createAlias') return '';
      tag = tagResolver(tagNode.name);
      if (!tag) return '';
    } else return '';
    if (!tag) return '';

    let dataNode = null;
    let childrenNode = null;
    const isDataNode = (n) => {
      if (!n) return false;
      if (n.type === 'ObjectExpression') return true;
      if (n.type === 'CallExpression') {
        const cal = n.callee;
        const prop = cal && cal.type === 'MemberExpression' && !cal.computed && t.isIdentifier(cal.property) ? cal.property.name : null;
        if (prop === '_b' || prop === '_o') return true;
      }
      return false;
    };
    if (args.length >= 3) {
      if (isDataNode(args[1])) {
        dataNode = args[1];
        childrenNode = args[2];
        // _c(tag, data, children, normalizationType) may include a 4th flag; ignore it
      } else {
        // Vue compiler optimization: _c(tag, _l(...), normalizationType)
        // or _c(tag, [children], normalizationType), and _m / _v cases.
        dataNode = null;
        childrenNode = args[1];
        if (args.length >= 2 && args[1].type === 'ArrayExpression') childrenNode = args[1];
      }
    } else if (args.length === 2) {
      if (isDataNode(args[1])) dataNode = args[1];
      else childrenNode = args[1];
    }

    const data = extractData(dataNode, paramMap);

    // Native v-model reconstruction:
    // Compiled Vue native v-model has directives:[{name:"model", ...}], domProps:{value:...},
    // on:{input: function($event){... target.value ...}}. Emit a single v-model binding.
    let suppressDomProps = [];
    let suppressEvents = [];
    let vModelNative = null;
    const modelDir = data.directives.find((d) => d.name === 'model');
    if (modelDir) {
      let expr = modelDir.value ? stringifyExpr(modelDir.value, paramMap) : modelDir.expression;
      if (!expr && typeof modelDir.rawExpression === 'string') expr = modelDir.rawExpression;
      if (expr) {
        const nmods = (modelDir.modifiers && modelDir.modifiers.length) ? '.' + modelDir.modifiers.join('.') : '';
        vModelNative = expr + '\u0000' + nmods;
        suppressDomProps = [' :value=', ':value=']; // matching :value emitted from domProps
        // suppress on input / composition handlers from same v-model compiled output
        const hasInput = data.events.some((e) => /^\s@input(?:\.[^=]+)?=/.test(e));
        if (hasInput) {
          suppressEvents = data.events.filter((e) => /^\s@input(?:\.[^=]+)?=/.test(e) || /^\s@compositionstart=/.test(e) || /^\s@compositionend=/.test(e) || /^\s@change=/.test(e));
        }
      }
    }

    const attrsOut = [];
    if (extraAttrs) attrsOut.push(extraAttrs);
    // static class / dynamic class / style
    if (data.staticClassParts.length) attrsOut.push(` class="${escapeAttr(data.staticClassParts.join(' '))}"`);
    if (data.dynamicClass != null) attrsOut.push(` :class="${escapeAttr(data.dynamicClass)}"`);
    if (data.styleStr.length) attrsOut.push(` style="${escapeAttr(data.styleStr.join('; '))}"`);
    if (data.dynamicStyle != null) attrsOut.push(` :style="${escapeAttr(data.dynamicStyle)}"`);

    // attrs
    for (const a of data.attrs) attrsOut.push(a);
    if (data.bindObj != null) attrsOut.push(` v-bind="${escapeAttr(data.bindObj)}"`);
    // directives
    const dirStrings = [];
    for (const d of data.directives) {
      if (d.name === 'model') {
        // already handled as v-model above
        if (vModelNative == null) {
          // fallback: emit v-model from directive
          let expr = d.expression || (d.value ? stringifyExpr(d.value, paramMap) : '');
          dirStrings.push(` v-model="${escapeAttr(expr)}"`);
        }
        continue;
      }
      if (d.name === 'show') {
        let e = d.value ? stringifyExpr(d.value, paramMap) : (d.expression || '');
        if (e.startsWith('[') && e.endsWith(']')) e = e.slice(1, -1);
        dirStrings.push(` v-show="${escapeAttr(e)}"`);
        continue;
      }
      if (d.name === 'decorator') {
        let e = d.value ? stringifyExpr(d.value, paramMap) : (d.expression || '');
        dirStrings.push(` v-decorator="${escapeAttr(e)}"`);
        continue;
      }
      let arg = '';
      if (d.arg) arg = ':' + d.arg;
      let mods = '';
      if (d.modifiers && d.modifiers.length) mods = '.' + d.modifiers.join('.');
      let val = '';
      const rawVal = d.value ? stringifyExpr(d.value, paramMap) : (d.expression != null ? d.expression : '');
      if (rawVal !== '') val = `="${escapeAttr(rawVal)}"`;
      dirStrings.push(` v-${d.name}${arg}${mods}${val}`);
    }
    for (const d of dirStrings) attrsOut.push(d);

    // domProps
    for (const dp of data.domProps) {
      if (vModelNative != null && dp.trim().startsWith(':value=')) continue;
      attrsOut.push(dp);
    }
    if (vModelNative != null) {
      const parts = vModelNative.split('\u0000');
      attrsOut.push(` v-model${parts[1] || ''}="${escapeAttr(parts[0])}"`);
    }

    // component v-model (data.model)
    if (data.vModelComponents != null) {
      const m = data.vModelComponents;
      const expr = typeof m === 'string' ? m : m.expr;
      const mods = (typeof m === 'object' && m.modifiers && m.modifiers.length) ? '.' + m.modifiers.join('.') : '';
      attrsOut.push(` v-model${mods}="${escapeAttr(expr)}"`);
    }

    // ref/key/slot
    if (data.ref != null) {
      if (/^".*"$/.test(data.ref) || /^'.*'$/.test(data.ref)) {
        attrsOut.push(` ref="${escapeAttr(data.ref.slice(1, -1))}"`);
      } else {
        attrsOut.push(` :ref="${escapeAttr(data.ref)}"`);
      }
    }
    if (data.keyAttr != null) {
      const lit = unquoteIfLiteral(data.keyAttr);
      if (lit != null && data.keyAttr.type === 'StringLiteral') attrsOut.push(` key="${escapeAttr(lit)}"`);
      else attrsOut.push(` :key="${escapeAttr(stringifyExpr(data.keyAttr, paramMap))}"`);
    }
    if (data.slotAttr != null) attrsOut.push(` slot="${escapeAttr(data.slotAttr)}"`);

    // events
    for (const ev of data.events) {
      if (suppressEvents.includes(ev)) continue;
      attrsOut.push(ev);
    }
    for (const ev of data.nativeEvents) attrsOut.push(ev);

    // scoped slots
    let slotsHtml = '';
    for (const slot of data.scopedSlots) {
      slotsHtml += renderScopedSlotTemplate(slot.key, slot.fn, paramMap);
    }

    // children
    let childHtml = '';
    if (childrenNode) {
      childHtml = renderChildren(childrenNode, paramMap);
    }
    childHtml = (childHtml + slotsHtml).replace(/<!---->/g, '');

    // Void HTML elements
    const voidTags = new Set(['img', 'input', 'br', 'hr', 'meta', 'link', 'area', 'base', 'col', 'embed', 'param', 'source', 'track', 'wbr']);
    if (voidTags.has(tag) && !childHtml) return `<${tag}${attrsOut.join('')}/>`;
    return `<${tag}${attrsOut.join('')}>${childHtml}</${tag}>`;
  }

  function convertRoot() {
    // render fn may declare variables then return expression; find last return
    const body = renderFn.body && renderFn.body.body;
    if (!Array.isArray(body)) return '';
    const rets = body.filter((s) => s.type === 'ReturnStatement');
    if (!rets.length) return '';
    const ret = rets[rets.length - 1].argument;

    function isCreateElementCall(node) {
      if (!node || node.type !== 'CallExpression') return false;
      const cal = node.callee;
      if (cal.type === 'Identifier' && (cal.name === createAlias || /^v_\d+$/.test(cal.name))) return true;
      if (cal.type === 'MemberExpression' && memberPropName(cal) === '$createElement') return true;
      if (cal.type === 'MemberExpression' && cal.property && t.isIdentifier(cal.property) && cal.property.name === '_c') return true;
      if (cal.type === 'MemberExpression' && isAliasNode(cal.object) && t.isIdentifier(cal.property) && cal.property.name === '$createElement') return true;
      return false;
    }
    function isEmptyNode(node) {
      if (!node) return true;
      if (node.type === 'CallExpression') {
        const cal = node.callee;
        if (cal.type === 'MemberExpression' && t.isIdentifier(cal.property) && cal.property.name === '_e') return true;
      }
      return false;
    }
    // Vue 2 supports a root conditional chain ending in _e(): compile as sibling
    // v-if / v-else-if roots instead of wrapping in an illegal <template> root.
    if (ret.type === 'ConditionalExpression') {
      const chain = [];
      let cur = ret;
      let attr = 'v-if';
      let valid = true;
      while (cur && cur.type === 'ConditionalExpression') {
        if (!isCreateElementCall(cur.consequent)) { valid = false; break; }
        chain.push({ attr, test: stringifyExpr(cur.test, null), call: cur.consequent });
        attr = 'v-else-if';
        if (cur.alternate && cur.alternate.type === 'ConditionalExpression') cur = cur.alternate;
        else {
          if (cur.alternate && !isEmptyNode(cur.alternate)) {
            if (isCreateElementCall(cur.alternate)) {
              chain.push({ attr: 'v-else', call: cur.alternate });
              cur = null;
            } else valid = false;
          } else cur = null;
          break;
        }
      }
      if (valid && chain.length) {
        let out = '';
        for (const part of chain) {
          const attrStr = part.attr === 'v-else'
            ? ' v-else'
            : ` ${part.attr}="${escapeAttr(part.test)}"`;
          out += renderElement(part.call.arguments, null, attrStr);
        }
        return out.replace(/<!---->/g, '');
      }
    }
    let html = renderVNode(ret, null);
    // dedupe empty comments
    html = html.replace(/<!---->/g, '');
    return html;
  }

  function convertRootChildren() {
    const body = renderFn.body && renderFn.body.body;
    if (!Array.isArray(body)) return '';
    const rets = body.filter((s) => s.type === 'ReturnStatement');
    if (!rets.length) return '';
    const ret = rets[rets.length - 1].argument;
    // static render fns return array of VNodes or single VNode
    if (ret && ret.type === 'ArrayExpression') return renderChildren(ret, null);
    return renderVNode(ret, null);
  }

  return { convertRoot, convertRootChildren, extractData, renderVNode, stringifyExpr };
}

module.exports = {
  createRenderConverter,
  renameFunctionParams,
  escapeAttr,
  escapeText,
};
