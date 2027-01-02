#!/usr/bin/env node
/**
 * Repair over-eager comma -> semicolon replacements in script blocks.
 * Safety net: only restore `;` to `,` where the original line was a
 * property/array item and Babel parser progress proves it.
 */
import fs from 'node:fs';
import path from 'node:path';
import { parse as babelParse } from '@babel/parser';

const root = path.resolve(process.cwd(), 'src');
const dryRun = process.argv.includes('--dry-run');

function walk(dir, out = []) {
  for (const e of fs.readdirSync(dir, { withFileTypes: true })) {
    const p = path.join(dir, e.name);
    if (e.isDirectory()) walk(p, out);
    else if (e.name.endsWith('.vue') || e.name.endsWith('.ts')) out.push(p);
  }
  return out;
}

const STMT_RE = /^(?:return|if|for|while|switch|var|let|const|try|throw|function|class|import|export)\b|^(?:state|vmState|appState|message|confirm|notification|eventBus|__\w+)\b|^[A-Za-z_$][\w$]*\.[A-Za-z_$]|^[A-Za-z_$][\w$]*\s*\(|^!|^\(/;

function getScriptRegions(text, isVue) {
  if (!isVue) return [{ start: 0, end: text.length, lineOffset: 0 }];
  const regions = [];
  const re = /<script\b[^>]*>([\s\S]*?)<\/script>/g;
  let m;
  while ((m = re.exec(text))) {
    const fullStart = m.index;
    const start = fullStart + m[0].indexOf('>') + 1;
    const innerEnd = fullStart + m[0].lastIndexOf('</script>');
    regions.push({ start, end: innerEnd, lineOffset: text.slice(0, start).split('\n').length - 1 });
  }
  return regions;
}

function tryParse(code) {
  try {
    babelParse(code, { sourceType: 'module', plugins: ['typescript', 'jsx', 'decorators-legacy', 'topLevelAwait'] });
    return null;
  } catch (err) {
    const loc = err.loc || { line: 1, column: 0, index: 0 };
    return { line: loc.line, column: loc.column, index: loc.index ?? 0, message: String(err.message || err) };
  }
}

function isCandidate(lines, i) {
  if (!lines[i] || !/;\s*$/.test(lines[i])) return false;
  let j = i + 1;
  while (j < lines.length && lines[j].trim() === '') j++;
  if (j >= lines.length) return false;
  if (!STMT_RE.test(lines[j].trim())) return false;
  const indCur = (lines[i].match(/^\s*/) || [''])[0].length;
  const indNext = (lines[j].match(/^\s*/) || [''])[0].length;
  return indNext <= indCur;
}

let repairedLines = 0;
let repairedFiles = 0;
const unresolved = [];

for (const file of walk(root)) {
  const isVue = file.endsWith('.vue');
  const original = fs.readFileSync(file, 'utf8');
  let text = original;
  let fileChanges = 0;

  // Iterate region by region (usually one script block)
  const regions = getScriptRegions(text, isVue);
  // Process from last region to first
  for (let ri = regions.length - 1; ri >= 0; ri--) {
    let region = regions[ri];
    let segment = text.slice(region.start, region.end);
    let error = tryParse(segment);
    let guard = 0;
    while (error && guard++ < 300) {
      const lines = segment.split('\n');
      const errLine = error.line; // 1-based
      const windowIndices = [];
      for (let k = Math.max(0, errLine - 3); k <= Math.min(lines.length - 1, errLine + 2); k++) {
        if (isCandidate(lines, k)) windowIndices.push(k);
      }
      // Also allow searching slightly broader if no candidate near error
      if (!windowIndices.length) {
        for (let k = Math.max(0, errLine - 8); k <= Math.min(lines.length - 1, errLine + 5); k++) {
          if (isCandidate(lines, k)) windowIndices.push(k);
        }
      }
      let best = null;
      for (const idx of windowIndices) {
        const candidateLines = lines.slice();
        candidateLines[idx] = candidateLines[idx].replace(/;\s*$/, ',');
        const candSegment = candidateLines.join('\n');
        const candError = tryParse(candSegment);
        if (!candError) {
          best = { idx, candSegment, candError, progress: Number.MAX_SAFE_INTEGER };
          break;
        }
        // Compare progress: prefer errors later in the file
        const oldPos = error.index ?? 0;
        const newPos = candError.index ?? 0;
        const improved = newPos > oldPos || candError.line > error.line;
        if (improved && (!best || newPos > best.candError.index)) {
          best = { idx, candSegment, candError, progress: newPos };
        }
      }
      if (!best) break;
      segment = best.candSegment;
      error = best.candError;
      fileChanges++;
      repairedLines++;
    }
    text = text.slice(0, region.start) + segment + text.slice(region.end);
    if (error) {
      unresolved.push({
        file: path.relative(process.cwd(), file),
        line: region.lineOffset + error.line,
        column: error.column,
        message: error.message,
      });
    }
    // Adjust earlier region offsets? Regions are non-overlapping and slice offsets unchanged since same line count? We may have replaced `;` with `,` same length, so offsets unchanged.
  }

  if (fileChanges > 0) {
    repairedFiles++;
    if (!dryRun) fs.writeFileSync(file, text);
  }
}

console.log(JSON.stringify({ dryRun, repairedLines, repairedFiles, unresolvedCount: unresolved.length, unresolved: unresolved.slice(0, 60) }, null, 2));
