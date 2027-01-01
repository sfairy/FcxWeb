const fs = require('fs');
const path = require('path');
const parser = require('@babel/parser');
const traverse = require('@babel/traverse').default;

const ORDINALS = 'Secondary|Tertiary|Quaternary|Quinary|Senary|Septenary|Octonary|Nonary|Denary';
const ORDINAL_RE = new RegExp(`(?:${ORDINALS})`);
const MODS = [
  'Alternate', 'Auxiliary', 'Backup', 'Cached', 'Candidate', 'Captured', 'Combined', 'Compact',
  'Computed', 'Contextual', 'Derived', 'Detailed', 'Effective', 'Expanded', 'Extended', 'Fallback',
  'Filtered', 'Grouped', 'Handled', 'Incoming', 'Indexed', 'Joined', 'Keyed', 'Linked', 'Local',
  'Mapped', 'Merged', 'Nested', 'Normalized', 'Ordered', 'Outgoing', 'Pending', 'Preferred',
  'Prepared', 'Queued', 'Received', 'Resolved', 'Selected', 'Shared', 'Snapshot', 'Staged',
  'Temporary', 'Updated', 'Validated', 'Working', 'Current', 'Primary', 'Applied'
];
const MOD_RE = new RegExp(`(${MODS.join('|')})$`);

const PUBLIC_MAP = {
  customReportTemplateSecondary: 'getCustomReportTemplate',
  customReportTemplateTertiary: 'updateCustomReportTemplate',
  customReportDataSource: 'createCustomReportDataSource',
  customReportDataSourceSecondary: 'updateCustomReportDataSource',
  customReportTemplateQuaternary: 'publishCustomReportTemplate',
  customReportTemplateQuinary: 'getCustomReportTemplateVersions',
  customReportTemplateSenary: 'getCustomReportTemplateVersion',
  customReportTemplateSeptenary: 'getCustomReportTemplatePublishedVersion',
  customReportGroupSecondary: 'updateCustomReportGroup',
  customReportEventSecondary: 'updateCustomReportEvent',
  customReportTemplateOctonary: 'runCustomReportTemplate',
  customReportRunsSecondary: 'retryCustomReportRun',
  customReportRetentionSecondary: 'setCustomReportRetention',
  getDataHistoryListSecondary: 'getDataHistoryListWithShortTimeout',
  snmpmodelgetmibsSecondary: 'snmpmodelgetmibsForDevice',
  selectedValueSecondary: 'endpointMap',
  itemListTertiary: 'aiProviders',
  itemListQuaternary: 'aiEmbeddingProviders'
};
const RESERVED = new Set([
  'break','case','catch','class','const','continue','debugger','default','delete','do','else','export',
  'extends','finally','for','function','if','import','in','instanceof','new','return','super','switch',
  'this','throw','try','typeof','var','void','while','with','yield','let','static','enum','await',
  'implements','package','protected','interface','private','public','null','true','false'
]);

const ROOT = path.resolve(__dirname, 'src');
function walk(dir, files = []) {
  for (const e of fs.readdirSync(dir, { withFileTypes: true })) {
    const p = path.join(dir, e.name);
    if (e.isDirectory()) walk(p, files);
    else if (/\.(ts|js|vue)$/.test(e.name) && !e.name.endsWith('.d.ts')) files.push(p);
  }
  return files;
}
function parseFile(file) {
  const src = fs.readFileSync(file, 'utf8');
  if (file.endsWith('.vue')) {
    const m = src.match(/<script[^>]*>([\s\S]*?)<\/script>/);
    if (!m) return null;
    const code = m[1];
    const openIdx = src.indexOf('<script');
    const codeStart = src.indexOf(code, openIdx);
    return { src, code, codeStart, isVue: true };
  }
  return { src, code: src, codeStart: 0, isVue: false };
}
function parseAst(code) {
  return parser.parse(code, {
    sourceType: 'module',
    plugins: ['typescript', 'jsx'],
    allowReturnOutsideFunction: true
  });
}
const files = walk(ROOT);
const parsedCache = new Map();
function getParsed(file) {
  if (parsedCache.has(file)) return parsedCache.get(file);
  const parsed = parseFile(file);
  if (!parsed) { parsedCache.set(file, null); return null; }
  try {
    parsed.ast = parseAst(parsed.code);
  } catch (e) {
    console.warn('PARSE FAIL', file, e.message);
    parsedCache.set(file, null);
    return null;
  }
  parsedCache.set(file, parsed);
  return parsed;
}

// Pass 1: collect decompiler-synthetic base names.
const syntheticBases = new Set(['fieldValue','selectedValue','entryItem','componentInstance','payloadData','computedValue','resolveValue','loopCursor','itemIndex','recordItem','handleAction','derivedList','numericValue','response','itemList','memberValue','leftItem','getActiveSheetValue','currentItem']);
for (const file of files) {
  const parsed = getParsed(file);
  if (!parsed) continue;
  traverse(parsed.ast, {
    Identifier(p) {
      const n = p.node.name;
      if (!ORDINAL_RE.test(n) && !n.includes('currentFieldValue')) return;
      const ordIdx = n.search(new RegExp(ORDINALS));
      if (ordIdx > 0) {
        syntheticBases.add(n.slice(0, ordIdx));
        if (ordIdx > 3 && /Current$/.test(n.slice(0, ordIdx))) {
          syntheticBases.add(n.slice(0, ordIdx - 7));
        }
      }
      const cf = n.indexOf('currentFieldValue');
      if (cf >= 0) {
        syntheticBases.add('fieldValue');
        if (cf > 0) syntheticBases.add(n.slice(0, cf));
      }
    }
  });
}

function isSynthetic(name) {
  if (!name || name.startsWith('_extraArg')) return false;
  if (ORDINAL_RE.test(name)) return true;
  if (name.includes('currentFieldValue')) return true;
  const m = name.match(MOD_RE);
  if (m) {
    let base = name.slice(0, -m[1].length);
    let changed = true;
    while (changed) {
      changed = false;
      const mm = base.match(MOD_RE);
      if (mm && base.length > mm[1].length) { base = base.slice(0, -mm[1].length); changed = true; }
    }
    if (syntheticBases.has(base)) return true;
  }
  return false;
}

function normalizeName(name) {
  let out = name;
  out = out.replace(/currentFieldValue/g, 'fieldValue');
  out = out.replace(new RegExp(ORDINALS, 'g'), '');
  let changed = true;
  while (changed) {
    changed = false;
    for (const mod of MODS) {
      if (out.length > mod.length + 1 && out.endsWith(mod) && out.slice(0, -mod.length).toLowerCase() !== 'on') {
        out = out.slice(0, -mod.length);
        changed = true;
        break;
      }
    }
  }
  if (!out || /^[0-9]/.test(out)) out = 'localValue';
  out = out[0].toLowerCase() + out.slice(1);
  if (RESERVED.has(out)) out += 'Value';
  if (!/^[A-Za-z_$][A-Za-z0-9_$]*$/.test(out)) out = 'localValue';
  return out;
}

function getParamName(param) {
  if (param.type === 'Identifier') return param.name;
  if (param.type === 'AssignmentPattern' && param.left.type === 'Identifier') return param.left.name;
  return null;
}

let changedFiles = 0;
let totalEdits = 0;
const skippedExported = [];
let totalDirectExported = 0;

for (const file of files) {
  const parsed = getParsed(file);
  if (!parsed) continue;
  const { src, code, codeStart, ast } = parsed;
  const edits = [];

  // 1. Remove unused _extraArg parameters.
  traverse(ast, {
    Function(p) {
      const params = p.node.params;
      let i = 0;
      while (i < params.length) {
        const nm = getParamName(params[i]);
        if (!nm || !/^_extraArg\d*$/.test(nm)) { i++; continue; }
        const startIdx = i;
        while (i < params.length) {
          const n2 = getParamName(params[i]);
          if (!n2 || !/^_extraArg\d*$/.test(n2)) break;
          i++;
        }
        const endIdx = i - 1;
        if (endIdx < params.length - 1) {
          edits.push({ start: params[startIdx].start, end: params[endIdx + 1].start, text: '' });
        } else if (startIdx > 0) {
          edits.push({ start: params[startIdx - 1].end, end: params[endIdx].end, text: '' });
        } else {
          edits.push({ start: params[startIdx].start, end: params[endIdx].end, text: '' });
        }
      }
    }
  });

  // 2. Gather bindings and occurrences.
  const bindingOccurrences = new Map();
  const bindingExportAlias = new Map();
  const bindingExportedDirect = new Set();

  traverse(ast, {
    Identifier(p) {
      const node = p.node;
      const name = node.name;
      const parent = p.parent;
      if (parent && parent.type === 'ExportSpecifier' && parent.exported === node) return;
      if (parent && parent.type === 'ImportSpecifier' && parent.imported === node && parent.local !== node) return;
      let binding = null;
      if (p.isReferencedIdentifier() || p.isBindingIdentifier()) {
        binding = p.scope.getBinding(name);
      } else if (parent && parent.type === 'ImportSpecifier' && parent.local === node) {
        binding = p.scope.getBinding(name);
      }
      if (!binding) return;
      if (!bindingOccurrences.has(binding)) bindingOccurrences.set(binding, []);
      bindingOccurrences.get(binding).push(p);
      if (parent && parent.type === 'ExportSpecifier' && parent.local === node) {
        if (parent.exported.name !== name) bindingExportAlias.set(binding, parent.exported.name);
      }
    }
  });

  for (const [binding, occurrences] of bindingOccurrences) {
    const name = binding.identifier.name;
    if (!isSynthetic(name)) continue;
    if (binding.path.findParent(pp => pp.isExportNamedDeclaration() || pp.isExportDefaultDeclaration()) && binding.path.parent.type !== 'ExportNamedDeclaration') {
      // direct export declaration of synthetic binding is handled by rename; record
    }
    const isDirectExport = !!binding.path.findParent(pp => (pp.isExportNamedDeclaration() || pp.isExportDefaultDeclaration()) && pp.node.declaration && pp.node.declaration === binding.path.node);
    if (isDirectExport && !PUBLIC_MAP[name]) {
      bindingExportedDirect.add(binding);
      totalDirectExported++;
    }
    // Imported symbols keep their module export name where it is synthetic (will be updated globally).
    const importParent = binding.path.parentPath;
    let skipImport = false;
    if (importParent && importParent.isImportSpecifier()) {
      const importedName = importParent.node.imported.name;
      if (importedName === name && isSynthetic(importedName)) skipImport = true;
    }
    if (skipImport) continue;

    let base;
    if (PUBLIC_MAP[name]) base = PUBLIC_MAP[name];
    else if (bindingExportAlias.has(binding)) base = bindingExportAlias.get(binding);
    else base = normalizeName(name);
    if (!/^[A-Za-z_$][A-Za-z0-9_$]*$/.test(base) || RESERVED.has(base)) base = normalizeName(base);

    // Choose unique name within the binding's own scope.
    const scope = binding.scope;
    const used = new Set();
    for (const [otherName, otherBinding] of Object.entries(scope.bindings)) {
      if (otherBinding === binding) continue;
      const otherSynthetic = isSynthetic(otherName) && !(otherBinding.path.parentPath && otherBinding.path.parentPath.isImportSpecifier() && otherBinding.path.parentPath.node.imported.name === otherName && isSynthetic(otherName));
      if (!otherSynthetic) used.add(otherName);
    }
    // Also reserve names already assigned for other renamed bindings in this scope.
    if (!scope.__assignedNames) scope.__assignedNames = new Set();
    for (const n of scope.__assignedNames) used.add(n);
    let newName = base;
    let idx = 2;
    while (used.has(newName) || RESERVED.has(newName)) {
      newName = `${base}${idx++}`;
    }
    scope.__assignedNames.add(newName);

    const seenStarts = new Set();
    for (const p of occurrences) {
      const node = p.node;
      const parent = p.parent;
      let replacement = newName;
      if (parent && parent.type === 'ObjectProperty' && parent.shorthand) {
        const keyNode = parent.key;
        const keyText = code.slice(keyNode.start, keyNode.end);
        replacement = `${keyText}: ${newName}`;
      } else if (parent && parent.type === 'ExportSpecifier' && parent.local === node) {
        if (parent.exported.name === name && parent.exported.start === node.start && parent.exported.end === node.end) {
          replacement = `${newName} as ${name}`;
        }
      } else if (parent && parent.type === 'ImportSpecifier' && parent.local === node) {
        if (parent.imported.start === node.start && parent.imported.end === node.end) {
          replacement = `${parent.imported.name} as ${newName}`;
        }
      }
      const start = node.start;
      const end = node.end;
      if (start == null || end == null) continue;
      const key = `${start}:${end}`;
      if (seenStarts.has(key)) continue;
      seenStarts.add(key);
      edits.push({ start, end, text: replacement });
    }
  }

  if (edits.length === 0) continue;
  edits.sort((a, b) => b.start - a.start || b.end - a.end);
  // Check overlaps
  let lastStart = Infinity;
  for (const e of edits) {
    if (e.end > lastStart) {
      console.warn('OVERLAP', file, JSON.stringify(e), 'vs', lastStart);
      continue;
    }
    lastStart = e.start;
  }
  let newCode = code;
  let applied = 0;
  const skipped = [];
  edits.forEach((e, i) => {
    const prev = edits[i - 1];
    if (prev && e.end > prev.start) { skipped.push(e); return; }
    newCode = newCode.slice(0, e.start) + e.text + newCode.slice(e.end);
    applied++;
  });
  const newSrc = src.slice(0, codeStart) + newCode + src.slice(codeStart + code.length);
  // Verify parse.
  try {
    if (parsed.isVue) {
      const m = newSrc.match(/<script[^>]*>([\s\S]*?)<\/script>/);
      parseAst(m[1]);
    } else {
      parseAst(newSrc);
    }
  } catch (err) {
    console.error('RESULT PARSE FAIL, not writing', file, err.message);
    continue;
  }
  fs.writeFileSync(file, newSrc, 'utf8');
  changedFiles++;
  totalEdits += applied;
  if (skipped.length) console.warn('SKIPPED OVERLAPS', file, skipped.length);
}
console.log({ changedFiles, totalEdits, syntheticBases: syntheticBases.size, directExportedCount: totalDirectExported });
