#!/usr/bin/env node
/** Remove residual decompiled self-assignments and helper-module componentInstance aliases. */
import fs from 'node:fs';
import path from 'node:path';

const root = path.resolve(process.cwd(), 'src');

function walk(dir, out = []) {
  for (const e of fs.readdirSync(dir, { withFileTypes: true })) {
    const p = path.join(dir, e.name);
    if (e.isDirectory()) walk(p, out);
    else if (e.name.endsWith('.vue') || e.name.endsWith('.ts')) out.push(p);
  }
  return out;
}
function replaceIdent(text, from, to) {
  return text.replace(new RegExp(`\\b${from}\\b`, 'g'), to);
}
function hasIdent(text, name) {
  return new RegExp(`(?<![\\w$.])${name}(?![\\w$])`).test(text);
}
function fixPrevCommaToSemicolon(lines, i) {
  let p = i - 1;
  while (p >= 0 && lines[p].trim() === '') p--;
  if (p >= 0 && /,\s*$/.test(lines[p])) {
    lines[p] = lines[p].replace(/,\s*$/, ';');
  }
}

const SELF_RE = /^(\s*)(?:(var|let|const)\s+)?(state|vmState|appState)\s*:\s*DynamicValue\s*=\s*\3\s*([,;])\s*$/;

let selfRemoved = 0;
let helperFiles = 0;
let componentInstanceRemoved = 0;

for (const file of walk(root)) {
  let text = fs.readFileSync(file, 'utf8');
  const original = text;

  // 1. Typed self-assignment declarations: state: DynamicValue = state
  if (/:\s*DynamicValue\s*=\s*(?:state|vmState|appState)\b/.test(text)) {
    let lines = text.split('\n');
    let i = 0;
    while (i < lines.length) {
      const m = lines[i].match(SELF_RE);
      if (!m) {
        i++;
        continue;
      }
      const keyword = m[2];
      const indent = m[1];
      let j = i;
      // collect consecutive self-assignment lines
      while (j < lines.length && SELF_RE.test(lines[j])) j++;
      const lastMatch = lines[j - 1].match(SELF_RE);
      const endedWithComma = lastMatch[4] === ',';
      const nextIdx = j < lines.length ? j : -1;
      let nextLine = nextIdx >= 0 ? lines[nextIdx] : '';
      const nextTrim = nextLine.trim();
      const nextIsContinuationDecl =
        nextIdx >= 0 &&
        !/^(?:var|let|const)\b/.test(nextTrim) &&
        /^[A-Za-z_$][\w$]*(?:\s*:\s*[^=]+)?\s*=/.test(nextTrim);
      const removeCount = j - i;
      if (endedWithComma && nextIsContinuationDecl) {
        if (keyword) {
          // Keep the next declarator, prefixing with the original keyword.
          lines.splice(i, removeCount);
          lines[i] = lines[i].replace(/^(\s*)/, `$1${keyword} `);
        } else {
          // Previous declaration line (ending comma) directly connects to next declarator.
          lines.splice(i, removeCount);
        }
      } else {
        const startsWithKeyword = Boolean(keyword);
        lines.splice(i, removeCount);
        if (!startsWithKeyword) fixPrevCommaToSemicolon(lines, i);
        // If endedWithComma and next line was a statement, previous comma handled.
      }
      selfRemoved++;
      // do not advance i: re-check same index after splice
    }
    text = lines.join('\n');
  }

  // 2. Helper-module componentInstance aliases
  if (/\bcomponentInstance\b/.test(text)) {
    const without = replaceIdent(replaceIdent(text, 'componentInstance', ''), '__viewContext', '');
    const ctx = !hasIdent(without, 'ctx') ? 'ctx' : !hasIdent(without, 'vmCtx') ? 'vmCtx' : 'selfCtx';

    // Rename __viewContext to ctx first
    text = replaceIdent(text, '__viewContext', ctx);

    // Cross-line declarator chains
    const ctxRe = new RegExp(ctx, 'g');
    text = text.replace(/^([ \t]*)var componentInstance:\s*[^=]+=\s*this,\s*\n([ \t]*)/gm, `$1const ${ctx}: DynamicValue = this;\n$2var `);
    text = text.replace(new RegExp(`^([ \\t]*)var componentInstance:\\s*[^=]+=\\s*${ctx},\\s*\\n([ \\t]*)`, 'gm'), `$2var `);
    text = text.replace(new RegExp(`^([ \\t]*)var componentInstance:\\s*[^=]+=\\s*${ctx},\\s*\\n([ \\t]*)`, 'gm'), `$2var `);
    text = text.replace(/^([ \t]*)var componentInstance:\s*[^=]+=\s*this;\s*\n?/gm, `$1const ${ctx}: DynamicValue = this;\n`);
    text = text.replace(new RegExp(`^([ \\t]*)var componentInstance:\\s*[^=]+=\\s*${ctx};\\s*\\n?`, 'gm'), '');

    // Continuation line `componentInstance: ... = ctx;` after another declarator: remove and terminate previous declarator
    {
      let lines = text.split('\n');
      const contRe = new RegExp(`^[ \\t]*componentInstance\\s*:\\s*[^=]+=\\s*${ctx}\\s*;\\s*$`);
      for (let i = 0; i < lines.length; i++) {
        if (!contRe.test(lines[i])) continue;
        let p = i - 1;
        while (p >= 0 && lines[p].trim() === '') p--;
        if (p >= 0 && /,\s*$/.test(lines[p])) lines[p] = lines[p].replace(/,\s*$/, ';');
        lines.splice(i, 1);
        i--;
      }
      text = lines.join('\n');
    }

    const before = (text.match(/\bcomponentInstance\b/g) || []).length;
    componentInstanceRemoved += before;
    text = replaceIdent(text, 'componentInstance', ctx);
    helperFiles++;
  }

  if (text !== original) fs.writeFileSync(file, text);
}

console.log(JSON.stringify({ selfRemoved, helperFiles, componentInstanceRemoved }, null, 2));
