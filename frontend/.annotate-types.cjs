const fs = require('fs');
const path = require('path');
const parser = require('@babel/parser');
const traverse = require('@babel/traverse').default;

const ROOTS = [path.resolve(__dirname, 'src'), path.resolve(__dirname, 'scripts')];
function walk(dir, files = []) {
  if (!fs.existsSync(dir)) return files;
  for (const e of fs.readdirSync(dir, { withFileTypes: true })) {
    const p = path.join(dir, e.name);
    if (e.isDirectory()) {
      if (e.name === 'node_modules' || e.name === 'dist') continue;
      walk(p, files);
    } else if (e.name.endsWith('.ts') && !e.name.endsWith('.d.ts')) {
      files.push(p);
    }
  }
  return files;
}
const files = ROOTS.flatMap(r => walk(r));
let changedFiles = 0, totalEdits = 0;
for (const file of files) {
  const src = fs.readFileSync(file, 'utf8');
  let ast;
  try {
    ast = parser.parse(src, { sourceType: 'module', plugins: ['typescript', 'jsx'], allowReturnOutsideFunction: true });
  } catch (e) {
    console.warn('PARSE FAIL', file, e.message);
    continue;
  }
  const hasDynamic = /\bDynamicValue\b/.test(src);
  const hasValueAlias = /\btype\s+Value\s*=/.test(src) || /\binterface\s+Value\b/.test(src);
  if (!hasDynamic && !hasValueAlias) {
    console.warn('NO TYPE ALIAS', file);
  }
  const typeName = hasDynamic ? 'DynamicValue' : (hasValueAlias ? 'Value' : 'DynamicValue');
  const edits = [];
  const addParamEdits = (params, fnNode, fnPath) => {
    for (let i = 0; i < params.length; i++) {
      const prm = params[i];
      if (prm.type === 'Identifier') {
        if (prm.name === 'this' || prm.typeAnnotation) continue;
        const insert = prm.optional ? `: ${typeName}` : `?: ${typeName}`;
        // Single arrow parameter without parentheses needs wrapping.
        if (fnNode.type === 'ArrowFunctionExpression' && params.length === 1) {
          const prefix = src.slice(fnNode.start, prm.start);
          if (!prefix.includes('(')) {
            const ptext = src.slice(prm.start, prm.end);
            edits.push({ start: prm.start, end: prm.end, text: `(${ptext}${insert})` });
            continue;
          }
        }
        edits.push({ start: prm.end, end: prm.end, text: insert });
      } else if (prm.type === 'AssignmentPattern') {
        if (prm.left.type === 'Identifier' && prm.left.name !== 'this' && !prm.left.typeAnnotation) {
          edits.push({ start: prm.left.end, end: prm.left.end, text: `: ${typeName}` });
        } else if ((prm.left.type === 'ObjectPattern' || prm.left.type === 'ArrayPattern') && !prm.left.typeAnnotation) {
          edits.push({ start: prm.left.end, end: prm.left.end, text: `: ${typeName}` });
        }
      } else if (prm.type === 'RestElement') {
        if (prm.argument.type === 'Identifier' && !prm.argument.typeAnnotation && !prm.typeAnnotation) {
          edits.push({ start: prm.argument.end, end: prm.argument.end, text: `: ${typeName}[]` });
        }
      } else if (prm.type === 'ObjectPattern' || prm.type === 'ArrayPattern') {
        if (!prm.typeAnnotation) {
          if (fnNode.type === 'ArrowFunctionExpression' && params.length === 1) {
            const prefix = src.slice(fnNode.start, prm.start);
            if (!prefix.includes('(')) {
              const ptext = src.slice(prm.start, prm.end);
              edits.push({ start: prm.start, end: prm.end, text: `(${ptext}: ${typeName})` });
              continue;
            }
          }
          edits.push({ start: prm.end, end: prm.end, text: `: ${typeName}` });
        }
      }
    }
  };
  traverse(ast, {
    Function(p) {
      if (p.node.declare) return;
      addParamEdits(p.node.params || [], p.node, p);
    },
    VariableDeclarator(p) {
      const id = p.node.id;
      if (id.type === 'Identifier' && !id.typeAnnotation) {
        edits.push({ start: id.end, end: id.end, text: `: ${typeName}` });
      }
    }
  });
  if (!edits.length) continue;
  // dedupe by position/text
  const seen = new Set();
  const uniq = [];
  for (const e of edits) {
    const key = `${e.start}:${e.end}:${e.text}`;
    if (seen.has(key)) continue;
    seen.add(key);
    uniq.push(e);
  }
  uniq.sort((a, b) => b.start - a.start || b.end - a.end);
  let out = src;
  let lastStart = Infinity;
  let applied = 0;
  for (const e of uniq) {
    if (e.end > lastStart) continue;
    out = out.slice(0, e.start) + e.text + out.slice(e.end);
    lastStart = e.start;
    applied++;
  }
  try {
    parser.parse(out, { sourceType: 'module', plugins: ['typescript', 'jsx'], allowReturnOutsideFunction: true });
  } catch (err) {
    console.error('RESULT PARSE FAIL', file, err.message);
    continue;
  }
  fs.writeFileSync(file, out);
  changedFiles++;
  totalEdits += applied;
}
console.log({ changedFiles, totalEdits, files: files.length });
