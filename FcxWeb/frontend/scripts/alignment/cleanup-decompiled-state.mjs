#!/usr/bin/env node
/**
 * Clean up decompiler artefacts in views/features/components:
 * - __state -> state (or vmState/appState on collision)
 * - componentInstance / componentInstance2 -> state alias, removing redundant declarations
 * - __refs / __refsList -> refs / refsList (or templateRefs* on collision)
 * - __ref / __computed / ... import aliases -> standard Vue API names
 * - leftover slotScope (table filterIcon boolean slot prop) -> filtered
 */
import fs from 'node:fs';
import path from 'node:path';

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

function hasIdent(text, name) {
  return new RegExp(`(?<![\\w$.])${name}(?![\\w$])`).test(text);
}

function replaceIdent(text, from, to) {
  return text.replace(new RegExp(`\\b${from}\\b`, 'g'), to);
}

const IMPORT_ALIASES = [
  ['__ref', 'ref'],
  ['__computed', 'computed'],
  ['__watch', 'watch'],
  ['__provide', 'provide'],
  ['__onMounted', 'onMounted'],
  ['__onActivated', 'onActivated'],
  ['__onBeforeUnmount', 'onBeforeUnmount'],
  ['__onUnmounted', 'onUnmounted'],
  ['__onUpdated', 'onUpdated'],
  ['__onDeactivated', 'onDeactivated'],
  ['__nextTick', 'nextTick'],
  ['__useRoute', 'useRoute'],
  ['__useRouter', 'useRouter'],
  ['__onBeforeRouteLeave', 'onBeforeRouteLeave'],
  ['__useI18nLocale', 'useI18nLocale'],
  ['__createPiniaCompat', 'createPiniaCompat'],
  ['__message', 'message'],
  ['__confirm', 'confirm'],
  ['__notification', 'notification'],
  ['__eventBus', 'eventBus'],
  ['__createLegacyForm', 'createLegacyForm'],
  ['__getLocale', 'getLocale'],
];

const stats = {
  files: 0,
  changedFiles: 0,
  stateRenames: 0,
  componentInstanceRemoved: 0,
  refsRenamed: 0,
  aliasesRenamed: 0,
  slotScopeRenamed: 0,
};

for (const file of walk(root)) {
  let src = fs.readFileSync(file, 'utf8');
  const original = src;
  let changed = false;

  // 1. leftover slotScope (filterIcon slot boolean prop)
  if (/\bslotScope\b/.test(src)) {
    stats.slotScopeRenamed += (src.match(/\bslotScope\b/g) || []).length;
    src = replaceIdent(src, 'slotScope', 'filtered');
    changed = true;
  }

  // 2. __state rename
  let stateName = null;
  if (/\b__state\b/.test(src)) {
    stateName = !hasIdent(src.replace(/\b__state\b/g, ''), 'state')
      ? 'state'
      : !hasIdent(src.replace(/\b__state\b/g, ''), 'vmState')
        ? 'vmState'
        : 'appState';
    const count = (src.match(/\b__state\b/g) || []).length;
    stats.stateRenames += count;
    src = replaceIdent(src, '__state', stateName);
    changed = true;
  }

  // 3. __refs / __refsList rename (avoid collision with real `refs` identifiers)
  const refsBase = stateName ? src.replace(/\b__refs(List)?\b/g, '') : src;
  if (/\b__refs(List)?\b/.test(src)) {
    const base = hasIdent(refsBase, 'refs') ? 'templateRefs' : 'refs';
    src = src.replace(/\b__refsList\b/g, `${base}List`);
    src = src.replace(/\b__refs\b/g, base);
    stats.refsRenamed += 1;
    changed = true;
  }

  // 4. componentInstance / componentInstance2 collapse into state object
  if (stateName && /\bcomponentInstance2?\b/.test(src)) {
    const before = (src.match(/\bcomponentInstance2?\b/g) || []).length;
    // Remove redundant chained declarators `state = state,`
    src = src.replace(new RegExp(`\\b(?:var|let|const)\\s+${stateName}\\s*=\\s*${stateName}\\s*,\\s*`, 'g'), 'var ');
    src = src.replace(new RegExp(`^[ \\t]*${stateName}\\s*=\\s*${stateName}\\s*;?[ \\t]*\\n`, 'gm'), '');
    // `var/const componentInstance = state;\n` -> remove whole line
    src = src.replace(new RegExp(`^[ \\t]*\\b(?:var|let|const)\\s+componentInstance2?\\s*=\\s*${stateName}\\s*;?[ \\t]*\\n?`, 'gm'), '');
    // `var componentInstance = state,` inside a declarator list -> keep `var`
    src = src.replace(new RegExp(`\\b(var|let|const)\\s+componentInstance2?\\s*=\\s*${stateName}\\s*,\\s*`, 'g'), '$1 ');
    // `componentInstance = state;` self assignment -> remove line
    src = src.replace(new RegExp(`^[ \\t]*componentInstance2?\\s*=\\s*${stateName}\\s*;?[ \\t]*\\n`, 'gm'), '');
    // Remaining references
    src = src.replace(/\bcomponentInstance2?\b/g, stateName);
    // Clean up accidental duplicate declarations created above
    src = src.replace(new RegExp(`\\b(?:var|let|const)\\s+${stateName}\\s*=\\s*${stateName}\\s*;?[ \\t]*\\n?`, 'g'), '');
    // Inline comma cases such as `var state = state, x = 1`
    src = src.replace(new RegExp(`\\b(var|let|const)\\s+${stateName}\\s*=\\s*${stateName}\\s*,\\s*`, 'g'), '$1 ');
    stats.componentInstanceRemoved += before;
    changed = true;
  }

  // 5. Normalize Vue/router/feedback import aliases to standard names
  if (src.includes(' as __')) {
    for (const [alias, base] of IMPORT_ALIASES) {
      if (!new RegExp(`\\b${alias}\\b`).test(src)) continue;
      if (!new RegExp(`import[^;]*\\b${base}\\s+as\\s+${alias}\\b`).test(src)) continue;
      // Check existing declaration/import of base name (excluding this alias import text)
      const withoutAliasImports = src
        .replace(/\b\w+\s+as\s+__\w+\b/g, '')
        .replace(/\b__\w+\b/g, '');
      const collides =
        new RegExp(`(?:^|[^\\w$.])import\\b[^;]*\\b${base}\\b(?!\\s+as\\s+__)`).test(withoutAliasImports) ||
        new RegExp(`(?:^|[^\\w$.])(?:const|let|var|function|class|interface|type)\\s+${base}\\b`).test(withoutAliasImports);
      if (collides) continue;
      src = src.replace(new RegExp(`\\b${base}\\s+as\\s+${alias}\\b`, 'g'), base);
      src = replaceIdent(src, alias, base);
      stats.aliasesRenamed += 1;
      changed = true;
    }
  }

  stats.files++;
  if (src !== original) {
    stats.changedFiles++;
    if (!dryRun) fs.writeFileSync(file, src);
    if (dryRun && changed) {
      // no-op
    }
  }
}

console.log(JSON.stringify({ dryRun, ...stats }, null, 2));
