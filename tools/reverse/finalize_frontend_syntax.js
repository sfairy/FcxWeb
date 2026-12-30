#!/usr/bin/env node
const fs = require('fs');
const path = require('path');
const parser = require('../../frontend/node_modules/@babel/parser');
const traverse = require('../../frontend/node_modules/@babel/traverse').default;
const generate = require('../../frontend/node_modules/@babel/generator').default;
const t = require('../../frontend/node_modules/@babel/types');
const ROOT = path.resolve(__dirname, '../..');
const SRC = path.join(ROOT, 'frontend/src');

function cleanJsText(src) {
  let out = src;
  // Convert webpack CJS export assignments left by the extractor.
  out = out.replace(/^arg_\d+\.(?:a|default)\s*=\s*([^;\n]+);$/gm, 'export default $1;');
  out = out.replace(/^arg_\d+\.([A-Za-z_$][\w$]*)\s*=\s*([^;\n]+);$/gm, 'export { $2 as $1 };');
  if (/^\s*export\s+default\s/m.test(out) && /^export default \$?/.test('')) {}
  // Drop synthesized compatibility default block when a real default export now exists.
  const countDefaults = (out.match(/^\s*export\s+default\s/gm) || []).length;
  if (countDefaults > 1) {
    out = out.replace(/\nexport const moduleId = [^\n]+\nexport default \{\s*moduleId\s*\};\s*$/m, '\n');
    out = out.replace(/\nexport default \{\s*moduleId,\s*noop\s*\};\s*$/m, '\n');
  }
  // Final textual safety net for any leftover generated identifiers.
  out = out.replace(/\barg_(\d+)\b/g, 'legacyArg$1').replace(/\bv_(\d+)\b/g, 'legacyVar$1');
  out = out.replace(/!0\b/g, 'true').replace(/!1\b/g, 'false');
  return out;
}

function cleanVueScript(script, file) {
  let out = cleanJsText(script);
  let ast;
  try { ast = parser.parse(out, { sourceType: 'module', errorRecovery: false }); } catch (e) { return out; }
  // Remove dead top-level statements generated around normalizeComponent wrappers
  // that reference identifiers skipped by the SFC extractor.
  const UNRES = /^v_\d+$/;
  let changed = true, guard = 0;
  while (changed && guard++ < 10) {
    changed = false;
    traverse(ast, {
      Program: {
        exit(pp) {
          const body = pp.node.body;
          for (let i = body.length - 1; i >= 0; i--) {
            const st = body[i];
            let refs = false;
            traverse(t.file(t.program([t.cloneNode(st, true)])), {
              ReferencedIdentifier(ip) {
                if (UNRES.test(ip.node.name)) refs = true;
              }
            });
            if (!refs) continue;
            if (st.type === 'VariableDeclaration') {
              const kept = [];
              for (const d of st.declarations) {
                let drefs = false;
                traverse(t.file(t.program([t.variableDeclaration(st.kind, [t.cloneNode(d, true)])])), {
                  ReferencedIdentifier(ip) { if (UNRES.test(ip.node.name)) drefs = true; }
                });
                if (drefs) {
                  if (d.init && d.init.type === 'MemberExpression' && d.init.property && d.init.property.name === 'exports') {
                    const nd = t.cloneNode(d, true);
                    nd.init = t.objectExpression([]);
                    kept.push(nd);
                  } else if (!t.isIdentifier(d.id)) kept.push(d);
                  // otherwise drop dead declarator
                } else kept.push(d);
              }
              if (kept.length) body[i] = t.variableDeclaration(st.kind, kept);
              else body.splice(i, 1);
              changed = true;
            } else if (st.type === 'ExpressionStatement') {
              body.splice(i, 1);
              changed = true;
            }
          }
        }
      }
    });
  }
  // Replace any residual unresolved v_N identifier with a safe object/null expression.
  traverse(ast, {
    Identifier(p) {
      if (!UNRES.test(p.node.name)) return;
      if (p.parentPath.isMemberExpression() && p.parentPath.node.property === p.node) return;
      if (!p.scope.hasBinding(p.node.name)) {
        p.replaceWith(t.objectExpression([]));
      }
    }
  });
  return generate(ast, { comments: true, jsescOption: { minimal: true } }).code;
}

function cleanTemplateText(html) {
  let out = html.replace(/!0\b/g, 'true').replace(/!1\b/g, 'false');
  out = out.replace(/\b_f\(\s*["']([^"']+)["']\s*\)/g, '$1');
  out = out.replace(/\barg_(\d+)\b/g, 'event$1').replace(/\bv_(\d+)\b/g, 'value$1');
  return out;
}

function walk(dir, out) {
  for (const e of fs.readdirSync(dir, { withFileTypes: true })) {
    if (['node_modules', 'dist', 'styles'].includes(e.name)) continue;
    const p = path.join(dir, e.name);
    if (e.isDirectory()) walk(p, out);
    else if (/\.(vue|js)$/.test(e.name)) out.push(p);
  }
  return out;
}
function main() {
  for (const f of walk(SRC, [])) {
    if (f.endsWith('.vue')) {
      let s = fs.readFileSync(f, 'utf8');
      const m = s.match(/^([\s\S]*?)<script\b[^>]*>([\s\S]*?)<\/script>([\s\S]*)$/);
      if (!m) continue;
      let before = m[1];
      const ts = before.indexOf('<template');
      const te = before.lastIndexOf('</template>');
      if (ts !== -1 && te !== -1) before = before.slice(0, ts) + cleanTemplateText(before.slice(ts, te + 11)) + before.slice(te + 11);
      let script = cleanVueScript(m[2], f);
      let after = m[3];
      if (/formatDate\(|ContentSplit\(|TaskPlanFilters\(/.test(before)) {
        // mixin supplies these helpers globally; nothing to inject into template.
      }
      fs.writeFileSync(f, before + '<script>' + script + '</script>' + after);
    } else {
      const s = fs.readFileSync(f, 'utf8');
      const out = cleanJsText(s);
      if (out !== s) fs.writeFileSync(f, out);
    }
  }
  console.log('finalize syntax complete');
}
if (require.main === module) main();
