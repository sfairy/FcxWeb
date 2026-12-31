#!/usr/bin/env node
/**
 * AST-driven semantic rename codemod for the restored Vue 2 frontend.
 *
 * Renames:
 *   - single-letter bindings (except conventional i/_/$ and render h -> createElement)
 *   - vague generic bindings (data/res/record/item/value/...)
 *   - numbered / letter-suffixed decompiler synthetic identifiers
 *   - minified named/default exports + all import/namespace consumers
 *   - vague Vue props with component template / callsite updates
 *   - single-letter template v-for aliases in BasicLayout
 *
 * Writes docs/analysis/frontend-naming-ledger.json and (with --apply) rewrites
 * frontend/src code files.
 *
 * Usage:
 *   node tools/reverse/rename_frontend_symbols.js           # dry-run validation
 *   node tools/reverse/rename_frontend_symbols.js --apply   # rewrite files + ledger
 */
'use strict';
const fs = require('fs');
const path = require('path');
const ROOT = path.resolve(__dirname, '../..');
const SRC = path.join(ROOT, 'frontend/src');
const NM = path.join(ROOT, 'frontend/node_modules');
const parser = require(path.join(NM, '@babel/parser'));
const traverse = require(path.join(NM, '@babel/traverse')).default;
const generate = require(path.join(NM, '@babel/generator')).default;
const t = require(path.join(NM, '@babel/types'));

const APPLY = process.argv.includes('--apply');
const LEDGER_PATH = path.join(ROOT, 'docs/analysis/frontend-naming-ledger.json');

const VAGUE_NAMES = new Set([
  'data', 'value', 'item', 'items', 'record', 'records', 'res', 'result', 'obj', 'val',
  'tmp', 'temp', 'info', 'list', 'row', 'rows', 'params', 'msg', 'flag', 'state',
  'arr', 'str', 'num', 'index', 'idx', 'fn', 'cb', 'buf', 'ptr', 'name', 'id', 'key',
  'that', 'self', 'vm', 'el'
]);
const ALLOWED_SINGLE = new Set(['_', '$', 'i']);
const ALLOWED_NUMBERED_DOMAIN = [
  /^(?:iec|gb|hj|cjt|dlt|sl|s)\d+$/i,
  /^(?:utf8|utf16|base64|sha1|sha256|sha512|md5|sm4|aes128|aes256|crc16|crc32|float32|float64|int8|int16|int32|int64|uint8|uint16|uint32|uint64|v4l2|h264|h265|vp8|http2|onnx\d*)$/i,
  /^(?:i18n|vue2|es6|es5|http|https|ws2?)$/i
];
const SYNTHETIC_NUMBERED_RE = /^(?:arg|slot|param|local|prev|current|cur|next|new|old|first|second|third|value|item|record|selected|response|component|handler|result|data|instance|field|event|list|error|fn|module|vm|state|output|input|index|type|form|row|cell|point|device|request|node|script|step|key|label|option|group|element|section|config|template|frame|tab|window|path|url|str|num|obj|arr|call|func|method|prop|ref|el|target|source|copy|clone|temp|tmp|test|trial|that|self|buf|msg|ctx|err)[A-Z_$]*\d+$/i;
const ACRONYMS = new Set([
  'URL', 'URI', 'ID', 'IP', 'UUID', 'TCP', 'UDP', 'HTTP', 'HTTPS', 'API', 'JSON', 'XML', 'HTML',
  'CSS', 'SQL', 'SNMP', 'MQTT', 'GB', 'GBK', 'UTF', 'ASCII', 'CSV', 'PDF', 'JPG', 'PNG', 'GIF',
  'UI', 'UX', 'RPC', 'WS', 'SSE', 'TLS', 'SSL', 'DNS', 'NTP', 'ICMP', 'MAC', 'PLC', 'RTU', 'CORS',
  'JWT', 'SM4', 'AES', 'RSA', 'MD5', 'SHA', 'CRC', 'TZ', 'UTC', 'GMT', 'OS', 'IO', 'REST', 'MODBUS',
  'OPC', 'IEC', 'HJ', 'CJT', 'DLT', 'SL', 'S7', 'AI', 'GPU', 'CPU', 'USB', 'COM', 'OK', 'VM'
]);

const BASE_MAP = {
  data: 'payloadData',
  value: 'fieldValue',
  item: 'entryItem',
  items: 'entryItems',
  record: 'recordItem',
  records: 'recordItems',
  res: 'responseResult',
  result: 'operationResult',
  obj: 'targetObject',
  val: 'fieldValue',
  tmp: 'temporaryValue',
  temp: 'temporaryValue',
  info: 'detailInfo',
  list: 'entryList',
  row: 'tableRow',
  rows: 'tableRows',
  params: 'requestParams',
  msg: 'messageText',
  flag: 'statusFlag',
  state: 'moduleState',
  arr: 'entryArray',
  str: 'textValue',
  num: 'numericValue',
  index: 'itemIndex',
  idx: 'itemIndex',
  fn: 'callbackHandler',
  cb: 'callbackHandler',
  buf: 'bufferData',
  ptr: 'dataPointer',
  name: 'entityName',
  id: 'recordId',
  key: 'entryKey',
  that: 'componentContext',
  self: 'componentContext',
  vm: 'componentContext',
  el: 'elementNode',
  localValue: 'currentValue',
  prevValue: 'iteratorState'
};

const SUFFIX_WORDS = [
  'Secondary', 'Tertiary', 'Quaternary', 'Quinary', 'Senary', 'Septenary', 'Octonary', 'Nonary',
  'Denary', 'Auxiliary', 'Alternate', 'Backup', 'Cached', 'Candidate', 'Captured', 'Combined',
  'Compact', 'Computed', 'Contextual', 'Current', 'Derived', 'Detailed', 'Effective', 'Expanded',
  'Extended', 'Fallback', 'Filtered', 'Grouped', 'Handled', 'Incoming', 'Indexed', 'Joined',
  'Keyed', 'Linked', 'Local', 'Mapped', 'Merged', 'Nested', 'Normalized', 'Ordered', 'Outgoing',
  'Pending', 'Preferred', 'Prepared', 'Primary', 'Queued', 'Received', 'Resolved', 'Selected',
  'Shared', 'Source', 'Staged', 'Target', 'Temporary', 'Updated', 'Validated', 'Working'
];
const NOUN_WORDS = [
  'Entry', 'Record', 'Value', 'Result', 'Item', 'Candidate', 'Context', 'Reference', 'Summary',
  'Detail', 'Payload', 'Response', 'Request', 'Option', 'State', 'Snapshot', 'Handle', 'Buffer',
  'List', 'Map', 'Group', 'Node', 'Field', 'Flag', 'Message', 'Task', 'Step', 'Frame', 'Tab'
];

function walk(dir, out = []) {
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const abs = path.join(dir, entry.name);
    if (entry.isDirectory()) walk(abs, out);
    else out.push(abs);
  }
  return out;
}
const relOf = (abs) => path.relative(SRC, abs).split(path.sep).join('/');

function isDigitsSynthetic(name) {
  if (!/\d/.test(name)) return false;
  if (ALLOWED_NUMBERED_DOMAIN.some((re) => re.test(name))) return false;
  if (SYNTHETIC_NUMBERED_RE.test(name)) return true;
  if (/^[A-Za-z_$][A-Za-z0-9_$]*?\d+$/.test(name) &&
      !/^(?:ROUTE|API|IEC|GB|HJ|CJT|DLT|SL)\d+$/.test(name) &&
      !ALLOWED_NUMBERED_DOMAIN.some((re) => re.test(name))) {
    const base = name.replace(/\d+$/, '');
    if (/^[A-Z0-9_]+$/.test(base)) return false;
    return /^(?:[a-z$]|[A-Z][a-z])/.test(base) && !/^(?:gb|iec|hj|cjt|dlt|sl|s7|sm4|utf|sha|md5|base64|v4l2|h264|h265|vp8|onnx|float|int|uint|crc)/i.test(name);
  }
  return false;
}

function hasPlaceholderLetterSuffix(name) {
  if (!/^[a-z][A-Za-z0-9]*$/.test(name)) return false;
  const match = name.match(/^([a-z][A-Za-z0-9]*?)([A-Z]{1,2})$/);
  if (!match) return false;
  const base = match[1];
  const suffix = match[2];
  if (base.length < 3 || !/[a-z]$/.test(base)) return false;
  if (ACRONYMS.has(suffix)) return false;
  return true;
}

function isSynthetic(name) {
  return isDigitsSynthetic(name) || hasPlaceholderLetterSuffix(name);
}

function isFlagged(name) {
  if (!name) return false;
  if (name.length === 1 && !ALLOWED_SINGLE.has(name)) return true;
  if (VAGUE_NAMES.has(name)) return true;
  if (isSynthetic(name)) return true;
  return false;
}

const MINIFIED_DEFAULT_FILES = (() => {
  const reportPath = path.join(ROOT, 'docs/analysis/frontend-code-analysis.json');
  if (!fs.existsSync(reportPath)) return new Set();
  try {
    const report = JSON.parse(fs.readFileSync(reportPath, 'utf8'));
    return new Set((report.files || []).filter((f) => f.naming && f.naming.minifiedDefaultExports && f.naming.minifiedDefaultExports.length).map((f) => f.path));
  } catch (_) {
    return new Set();
  }
})();

// Vue prop refactors keyed by file; addModel injects Vue 2 model option so existing v-model callsites keep working.
const VUE_PROP_PLANS = {
  'components/common/CommonEditor.vue': [{ old: 'value', new: 'editorValue', addModel: false }],
  'components/report/ReportQueryControls.vue': [{ old: 'value', new: 'reportQuery', addModel: true }],
  'components/report/CustomReportExternalControls.vue': [{ old: 'value', new: 'externalControlsValue', addModel: true }],
  'components/LuckysheetPanel.vue': [{ old: 'data', new: 'sheetData', addModel: false }],
  'mixins/VueCropper.js': [{ old: 'info', new: 'showInfo', addModel: false }],
  'views/device/DataRecipe.vue': [{ old: 'value', new: 'cronExpression', addModel: true, component: 'CronEditor' }]
};

// Vue data() keys keyed by file; renames the top-level data property, this/alias member
// references, watch keys, and template expression identifiers.
const VUE_DATA_PLANS = {
  'views/device/DataTemplate.vue': [{ old: 'that', new: 'componentContext' }, { old: 'value', new: 'fieldValue' }],
  'views/device/DeviceCustomData.vue': [{ old: 'value', new: 'fieldValue' }],
  'views/device/Iec104DataTemplate.vue': [{ old: 'that', new: 'componentContext' }, { old: 'value', new: 'fieldValue' }],
  'views/device/ModbusDataTemplate.vue': [{ old: 'that', new: 'componentContext' }, { old: 'value', new: 'fieldValue' }],
  'views/ops/IsmScripts.vue': [{ old: 'that', new: 'componentContext' }, { old: 'value', new: 'fieldValue' }],
  'views/ops/Maintenance.vue': [{ old: 'list', new: 'dataList' }],
  'views/ops/OperationJournal.vue': [{ old: 'that', new: 'componentContext' }],
  'views/ops/PluginManager.vue': [{ old: 'list', new: 'dataList' }],
  'views/ops/RuntimeJournal.vue': [{ old: 'rows', new: 'tableRows' }],
  'views/ops/TaskPlan.vue': [{ old: 'that', new: 'componentContext' }, { old: 'value', new: 'fieldValue' }],
  'views/protocol/BacnetAdd.vue': [{ old: 'value', new: 'fieldValue' }],
  'views/protocol/Cjt188ModelAdd.vue': [{ old: 'value', new: 'fieldValue' }],
  'views/protocol/ComliModel.vue': [{ old: 'rows', new: 'tableRows' }],
  'views/protocol/ComliModelData.vue': [{ old: 'rows', new: 'tableRows' }],
  'views/protocol/DataInterface.vue': [{ old: 'that', new: 'componentContext' }, { old: 'value', new: 'fieldValue' }],
  'views/protocol/Dlt645ModelAdd.vue': [{ old: 'value', new: 'fieldValue' }],
  'views/protocol/EthernetIpModel.vue': [{ old: 'rows', new: 'tableRows' }],
  'views/protocol/EthernetIpModelData.vue': [{ old: 'rows', new: 'tableRows' }],
  'views/protocol/FinsModel.vue': [{ old: 'rows', new: 'tableRows' }],
  'views/protocol/FinsModelData.vue': [{ old: 'rows', new: 'tableRows' }],
  'views/protocol/Hj212Add.vue': [{ old: 'value', new: 'fieldValue' }],
  'views/protocol/Iec104ModelAdd.vue': [{ old: 'value', new: 'fieldValue' }],
  'views/protocol/Iec61850Add.vue': [{ old: 'value', new: 'fieldValue' }],
  'views/protocol/ModbusAdd.vue': [{ old: 'value', new: 'fieldValue' }],
  'views/protocol/MqttAdd.vue': [{ old: 'value', new: 'fieldValue' }],
  'views/protocol/OpcuaAdd.vue': [{ old: 'value', new: 'fieldValue' }],
  'views/protocol/SimS7Add.vue': [{ old: 'value', new: 'fieldValue' }],
  'views/protocol/Sl651Model.vue': [{ old: 'rows', new: 'tableRows' }],
  'views/protocol/Sl651ModelData.vue': [{ old: 'rows', new: 'tableRows' }],
  'views/protocol/SnmpAdd.vue': [{ old: 'value', new: 'fieldValue' }],
  'views/reporting/CustomReportPreview.vue': [{ old: 'rows', new: 'tableRows' }],
  'views/system/SystemData.vue': [{ old: 'value', new: 'fieldValue' }],
  'views/video/VideoScreen.vue': [{ old: 'id', new: 'elementId' }]
};

const FILE_BINDING_OVERRIDES = {
  'api/services/MonitorApi.js': {
    k: 'fetchMonitorRealData',
    l: 'fetchMonitorRealDataByUuid',
    o: 'writeMonitorDeviceDataWithNotify'
  },
  'api/services/Request.js': {
    d: 'expiryDate'
  },
  'utils/modules/DateFormat.js': {
    m: 'parsedMoment',
    f: 'formatPattern'
  },
  'utils/modules/DateTime.js': {
    m: 'parsedMoment',
    z: 'targetTimezone'
  },
  'utils/modules/HeaderAvatar.js': {
    u: 'userRecord'
  },
  'store/modules/Permission.js': {
    v: (binding, context) => (/MENU_VARIANTS\[/.test(context) && binding.path.isVariableDeclarator && binding.path.isVariableDeclarator()) ? 'resolvedVariant' : (/=\s*MENU_VARIANTS/.test(context) ? 'resolvedVariant' : 'variantName')
  }
};

const REMOVE_ALIAS_EXPORTS = {
  'utils/modules/ComponentNormalizer.js': { exportName: 'a', targetName: 'normalizeComponent' },
  'components/video/EasyPlayer.js': { exportName: 'a', targetName: 'EasyPlayer' }
};

// SFC template prop/alias plans
const TEMPLATE_RENAME_PLANS = {
  'components/common/CommonEditor.vue': [['value', 'editorValue']],
  'components/report/ReportQueryControls.vue': [['value', 'reportQuery']],
  'components/report/CustomReportExternalControls.vue': [['value', 'externalControlsValue']],
  'layouts/BasicLayout.vue': [['b', 'breadcrumbItem'], ['p', 'projectOption']]
};

function extractSfcParts(text, rel) {
  if (!rel.endsWith('.vue')) return { template: null, script: text, prefix: '', suffix: '', templateStart: -1, templateEnd: -1, scriptStart: 0, scriptEnd: 0 };
  const startTag = text.indexOf('<template>');
  const endTag = text.lastIndexOf('</template>');
  let template = null;
  let templateStart = -1;
  let templateEnd = -1;
  if (startTag >= 0 && endTag > startTag) {
    templateStart = startTag + '<template>'.length;
    templateEnd = endTag;
    template = text.slice(templateStart, templateEnd);
  }
  const sm = text.match(/<script\b[^>]*>([\s\S]*?)<\/script>/);
  if (!sm) throw new Error(`missing script block: ${rel}`);
  const scriptStart = sm.index + sm[0].indexOf('>') + 1;
  const scriptEnd = scriptStart + sm[1].length;
  return { template, script: sm[1], templateStart, templateEnd, scriptStart, scriptEnd, scriptTag: sm[0] };
}

function parseScript(code, rel) {
  return parser.parse(code, {
    sourceType: 'module',
    allowReturnOutsideFunction: true,
    plugins: ['dynamicImport', 'optionalChaining', 'nullishCoalescingOperator', 'classProperties', 'objectRestSpread', 'jsx']
  });
}

function decodeHtmlAttr(value) {
  return value
    .replace(/&quot;/g, '"')
    .replace(/&#39;/g, "'")
    .replace(/&lt;/g, '<')
    .replace(/&gt;/g, '>')
    .replace(/&amp;/g, '&');
}
function encodeHtmlAttr(value) {
  return value.replace(/&/g, '&amp;').replace(/"/g, '&quot;');
}
function keyName(node) {
  if (!node) return null;
  if (node.type === 'Identifier') return node.name;
  if (node.type === 'StringLiteral') return node.value;
  return null;
}
function setPropKey(prop, newName) {
  if (!prop || !prop.key) return;
  if (prop.key.type === 'StringLiteral') prop.key.value = newName;
  else prop.key = t.identifier(newName);
}
function getObjProp(objNode, name) {
  if (!objNode || objNode.type !== 'ObjectExpression') return null;
  for (const prop of objNode.properties) {
    if (!prop || prop.type !== 'ObjectProperty') continue;
    if (keyName(prop.key) === name) return prop;
  }
  return null;
}
function isComponentOptionsObject(node) {
  if (!node || node.type !== 'ObjectExpression') return false;
  const keys = new Set();
  for (const prop of node.properties) {
    if (!prop || prop.type !== 'ObjectProperty') continue;
    const k = keyName(prop.key);
    if (k) keys.add(k);
  }
  if (keys.has('props') && (keys.has('name') || keys.has('render') || keys.has('data') || keys.has('methods') || keys.has('computed') || keys.has('watch') || keys.has('template'))) return true;
  if (keys.has('name') && keys.has('render') && keys.has('functional')) return true;
  return false;
}

/** Surgical expression identifier replacement preserving surrounding source/formatting. */
function transformExpressionSource(expr, oldName, newName) {
  if (!expr || expr.indexOf(oldName) < 0) return expr;
  const leadingMatch = expr.match(/^\s*/);
  const trailingMatch = expr.match(/\s*$/);
  const lead = leadingMatch ? leadingMatch[0] : '';
  const trail = trailingMatch ? trailingMatch[0] : '';
  const core = expr.slice(lead.length, expr.length - trail.length);
  if (!core) return expr;
  let ast;
  try {
    ast = parser.parseExpression(core, {
      sourceType: 'module',
      plugins: ['dynamicImport', 'optionalChaining', 'nullishCoalescingOperator', 'objectRestSpread', 'jsx']
    });
  } catch (_) {
    return expr;
  }
  const edits = [];
  const seenSpans = new Set();
  function addEdit(start, end, text) {
    const key = `${start}:${end}`;
    if (seenSpans.has(key)) return;
    seenSpans.add(key);
    edits.push({ start, end, text });
  }
  try {
    const wrapped = t.file(t.program([t.expressionStatement(ast)]));
    traverse(wrapped, {
      Identifier(p) {
        if (p.node.name !== oldName) return;
        if (!p.isReferencedIdentifier()) return;
        if (p.scope && p.scope.getBinding(oldName)) return;
        const parent = p.parentPath;
        if (parent && parent.isObjectProperty() && parent.node.shorthand && parent.node.value === p.node) {
          addEdit(parent.node.start, parent.node.end, `${oldName}: ${newName}`);
          return;
        }
        addEdit(p.node.start, p.node.end, newName);
      }
    });
  } catch (_) {
    return expr;
  }
  if (!edits.length) return expr;
  edits.sort((a, b) => b.start - a.start);
  let out = core;
  for (const edit of edits) out = out.slice(0, edit.start) + edit.text + out.slice(edit.end);
  return lead + out + trail;
}

function splitVFor(value) {
  // split top-level " in " keeping parentheses balanced
  let depth = 0;
  let quote = null;
  for (let i = 0; i < value.length; i++) {
    const ch = value[i];
    if (quote) {
      if (ch === '\\') { i++; continue; }
      if (ch === quote) quote = null;
      continue;
    }
    if (ch === '"' || ch === "'" || ch === '`') { quote = ch; continue; }
    if (ch === '(' || ch === '[' || ch === '{') depth++;
    else if (ch === ')' || ch === ']' || ch === '}') depth--;
    if (depth === 0 && value.startsWith(' in ', i)) {
      return [value.slice(0, i), value.slice(i + 4)];
    }
  }
  return null;
}

function transformTemplateExpr(attrName, rawValue, oldName, newName) {
  let decoded = decodeHtmlAttr(rawValue);
  const isFor = attrName === 'v-for';
  let transformed;
  if (isFor) {
    const split = splitVFor(decoded);
    if (!split) return rawValue;
    const left = split[0].replace(new RegExp(`(?<![\\w$.])${oldName}(?![\\w$])`, 'g'), newName);
    const right = transformExpressionSource(split[1], oldName, newName);
    transformed = `${left} in ${right}`;
  } else if (attrName.startsWith('v-slot') || attrName.startsWith('#') || attrName === 'slot-scope') {
    // preserve slot destructuring aliases; only rewrite expression part after "=" is scope declaration
    return rawValue;
  } else {
    transformed = transformExpressionSource(decoded, oldName, newName);
  }
  if (transformed === decoded) return rawValue;
  return encodeHtmlAttr(transformed);
}

function rewriteTemplateIdentifiers(template, oldName, newName) {
  if (!template || template.indexOf(oldName) < 0) return template;
  let out = '';
  let i = 0;
  const len = template.length;
  let changed = false;
  while (i < len) {
    // interpolation
    if (template.startsWith('{{', i)) {
      const end = template.indexOf('}}', i + 2);
      if (end >= 0) {
        const inner = template.slice(i + 2, end);
        const next = transformExpressionSource(inner, oldName, newName);
        if (next !== inner) changed = true;
        out += '{{' + next + '}}';
        i = end + 2;
        continue;
      }
    }
    // opening tag attributes
    if (template[i] === '<' && /[A-Za-z]/.test(template[i + 1] || '')) {
      // find tag end, respecting quotes
      let j = i + 1;
      let quote = null;
      while (j < len) {
        const ch = template[j];
        if (quote) {
          if (ch === '\\') { j += 2; continue; }
          if (ch === quote) quote = null;
          j++;
          continue;
        }
        if (ch === '"' || ch === "'") { quote = ch; j++; continue; }
        if (ch === '>') break;
        j++;
      }
      if (j >= len) { out += template.slice(i); break; }
      const tag = template.slice(i, j + 1);
      // rewrite dynamic attribute values within tag
      const attrRe = /(\s)([:@#][\w.:-]*|v-[\w-]+(?:\.\w+)*)(\s*=\s*)(["'])([\s\S]*?)\4/g;
      const newTag = tag.replace(attrRe, (m, sp, name, eq, q, val) => {
        const transformedVal = transformTemplateExpr(name, val, oldName, newName);
        if (transformedVal !== val) changed = true;
        return sp + name + eq + q + transformedVal + q;
      });
      out += newTag;
      i = j + 1;
      continue;
    }
    out += template[i++];
  }
  return changed ? out : template;
}

function semanticBase(oldName) {
  let base = oldName;
  let changed = true;
  let guard = 0;
  while (changed && guard < 8) {
    changed = false;
    guard++;
    if (/\d+$/.test(base)) { base = base.replace(/\d+$/, ''); changed = true; }
    if (hasPlaceholderLetterSuffix(base)) { base = base.replace(/[A-Z]{1,2}$/, ''); changed = true; }
  }
  if (!base) base = 'entryValue';
  if (BASE_MAP[base]) base = BASE_MAP[base];
  else if (base.length <= 1) base = 'entryValue';
  if (VAGUE_NAMES.has(base)) base = BASE_MAP[base] || 'fieldValue';
  if (base.length === 1 && !ALLOWED_SINGLE.has(base)) base = 'entryValue';
  return base;
}

function singleLetterName(file, oldName, binding, context) {
  if (binding.path && binding.path.isCatchClause && binding.path.isCatchClause()) return 'caughtError';
  if (oldName === 'h') return 'createElement';
  if (oldName === 'e') {
    if (file === 'directives/DragModal.js') return 'mouseEvent';
    return 'caughtError';
  }
  if (oldName === 'p') {
    if (file === 'directives/Permission.js') return 'permissionEntry';
    return 'menuPathEntry';
  }
  if (oldName === 'n') return 'menuNode';
  if (oldName === 's') {
    if (file === 'components/VideoPlayer.vue') return 'lowerSource';
    if (/\.list\b/.test(context)) return 'projectState';
    return 'pathSegment';
  }
  if (oldName === 'm') {
    if (/resolveMode\(/.test(context)) return 'resolvedMode';
    if (/String\(method/.test(context)) return 'requestMethod';
    if (/moment\(/.test(context)) return 'parsedMoment';
    if (file === 'components/VideoPlayer.vue' || /import\(/.test(context)) return 'loadedModule';
    if (file === 'store/modules/Permission.js') return 'menuEntry';
    return 'moduleValue';
  }
  if (oldName === 'c') {
    if (file === 'components/MenuTree.vue') return 'childNode';
    if (file === 'utils/Request.js') return 'cookieEntry';
    return 'entryValue';
  }
  if (oldName === 'v') {
    if (file === 'api/services/Request.js') return 'interceptorValue';
    if (file === 'store/modules/Permission.js') return /MENU_VARIANTS/.test(context) ? 'resolvedVariant' : 'variantName';
    return 'fieldValue';
  }
  if (oldName === 'a') {
    if (file === 'components/video/Gb28181DeviceManager.vue') return 'leftMessage';
    return 'primaryValue';
  }
  if (oldName === 'b') {
    if (file === 'components/video/Gb28181DeviceManager.vue') return 'rightMessage';
    return 'secondaryValue';
  }
  if (oldName === 't') return file === 'utils/modules/AlarmCardAggregator.js' ? 'timerHandle' : 'targetValue';
  if (oldName === 'u') return 'userRecord';
  if (oldName === 'r') return file === 'directives/Permission.js' ? 'roleEntry' : 'entryValue';
  if (oldName === 'd') return file === 'api/services/Request.js' ? 'expiryDate' : 'dateValue';
  if (oldName === 'f') return file === 'utils/modules/DateFormat.js' ? 'formatPattern' : 'formattedValue';
  if (oldName === 'z') return file === 'utils/modules/DateTime.js' ? 'targetTimezone' : 'zoneName';
  if (oldName === 'k') return file === 'api/services/MonitorApi.js' ? 'fetchMonitorRealData' : 'semanticValue';
  if (oldName === 'l') return file === 'api/services/MonitorApi.js' ? 'fetchMonitorRealDataByUuid' : 'listValue';
  if (oldName === 'o') return file === 'api/services/MonitorApi.js' ? 'writeMonitorDeviceDataWithNotify' : 'outputValue';
  return 'entryValue';
}

function buildNameAllocator(usedNames) {
  const used = new Set(usedNames);
  function tryAllocate(base) {
    if (!used.has(base) && !isFlagged(base)) { used.add(base); return base; }
    for (const word of SUFFIX_WORDS) {
      const candidate = base + word;
      if (!used.has(candidate) && !isFlagged(candidate)) { used.add(candidate); return candidate; }
    }
    for (const adj of SUFFIX_WORDS) {
      for (const noun of NOUN_WORDS) {
        const candidate = base + adj + noun;
        if (!used.has(candidate) && !isFlagged(candidate)) { used.add(candidate); return candidate; }
      }
    }
    throw new Error(`cannot allocate semantic name for ${base}`);
  }
  return tryAllocate;
}

function getBindingContext(binding, code) {
  if (!binding.identifier || typeof binding.identifier.start !== 'number') return '';
  const start = Math.max(0, binding.identifier.start - 120);
  const end = Math.min(code.length, binding.identifier.end + 160);
  return code.slice(start, end).replace(/\s+/g, ' ');
}

function applyVuePropTransforms(ast, file, plans) {
  const records = [];
  const componentObjects = [];
  traverse(ast, {
    ObjectExpression(p) {
      if (isComponentOptionsObject(p.node)) componentObjects.push(p.node);
    }
  });
  for (const options of componentObjects) {
    const nameProp = getObjProp(options, 'name');
    const componentName = nameProp && nameProp.value && nameProp.value.type === 'StringLiteral' ? nameProp.value.value : null;
    for (const plan of plans) {
      if (plan.component && componentName !== plan.component) continue;
      const propsProp = getObjProp(options, 'props');
      let foundProp = false;
      if (propsProp && propsProp.value && propsProp.value.type === 'ObjectExpression') {
        for (const prop of propsProp.value.properties) {
          if (!prop || prop.type !== 'ObjectProperty') continue;
          if (keyName(prop.key) === plan.old) {
            setPropKey(prop, plan.new);
            foundProp = true;
          }
        }
      }
      if (!foundProp) continue;
      const watchProp = getObjProp(options, 'watch');
      if (watchProp && watchProp.value && watchProp.value.type === 'ObjectExpression') {
        for (const wp of watchProp.value.properties) {
          if (!wp || wp.type !== 'ObjectProperty') continue;
          const k = keyName(wp.key);
          if (k === plan.old) setPropKey(wp, plan.new);
          else if (typeof k === 'string' && k.startsWith(`${plan.old}.`)) setPropKey(wp, plan.new + k.slice(plan.old.length));
        }
      }
      if (plan.addModel && !getObjProp(options, 'model')) {
        options.properties.unshift(
          t.objectProperty(t.identifier('model'), t.objectExpression([
            t.objectProperty(t.identifier('prop'), t.stringLiteral(plan.new)),
            t.objectProperty(t.identifier('event'), t.stringLiteral('input'))
          ]))
        );
      }
      records.push({ file, component: componentName || null, old: plan.old, new: plan.new });
    }
  }
  // Rename this.<prop> / componentInstance.<prop> references.
  const thisAliases = new Set();
  traverse(ast, {
    VariableDeclarator(p) {
      if (p.node.init && p.node.init.type === 'ThisExpression' && p.node.id && p.node.id.type === 'Identifier') thisAliases.add(p.node.id.name);
    }
  });
  const planByOld = new Map(plans.map((p) => [p.old, p]));
  traverse(ast, {
    MemberExpression(p) {
      if (p.node.computed) return;
      const obj = p.node.object;
      const isThis = obj.type === 'ThisExpression' || (obj.type === 'Identifier' && thisAliases.has(obj.name));
      if (!isThis) return;
      const prop = p.node.property;
      if (!prop || prop.type !== 'Identifier') return;
      const plan = planByOld.get(prop.name);
      if (plan) prop.name = plan.new;
    }
  });
  return records;
}

function collectDataReturnObjects(node, out) {
  if (!node || typeof node !== 'object') return;
  if (Array.isArray(node)) {
    node.forEach((child) => collectDataReturnObjects(child, out));
    return;
  }
  if (['FunctionExpression', 'ArrowFunctionExpression', 'FunctionDeclaration', 'ObjectMethod', 'ClassMethod'].includes(node.type)) return;
  if (node.type === 'ReturnStatement') {
    if (node.argument && node.argument.type === 'ObjectExpression') out.push(node.argument);
    return;
  }
  for (const key of Object.keys(node)) {
    if (['loc', 'start', 'end', 'leadingComments', 'trailingComments', 'innerComments'].includes(key)) continue;
    const value = node[key];
    if (value && typeof value === 'object') collectDataReturnObjects(value, out);
  }
}

function getOptionProp(objNode, name) {
  if (!objNode || objNode.type !== 'ObjectExpression') return null;
  for (const prop of objNode.properties) {
    if (!prop || (prop.type !== 'ObjectProperty' && prop.type !== 'ObjectMethod')) continue;
    if (keyName(prop.key) === name) return prop;
  }
  return null;
}

function getDataObjectExpressions(dataProp) {
  const out = [];
  if (!dataProp) return out;
  if (dataProp.type === 'ObjectMethod') {
    collectDataReturnObjects(dataProp.body, out);
    return out;
  }
  if (dataProp.type !== 'ObjectProperty') return out;
  const value = dataProp.value;
  if (!value) return out;
  if (value.type === 'ObjectExpression') {
    out.push(value);
  } else if (value.type === 'FunctionExpression' || value.type === 'ArrowFunctionExpression') {
    if (value.body.type === 'ObjectExpression') out.push(value.body);
    else collectDataReturnObjects(value.body, out);
  }
  return out;
}

function applyVueDataTransforms(ast, file, plans) {
  const records = [];
  const componentObjects = [];
  traverse(ast, {
    ExportDefaultDeclaration(p) {
      if (p.node.declaration && p.node.declaration.type === 'ObjectExpression') componentObjects.push(p.node.declaration);
    },
    CallExpression(p) {
      const callee = p.node.callee;
      if (!callee || callee.type !== 'MemberExpression' || callee.computed) return;
      if (!callee.object || callee.object.type !== 'Identifier' || callee.object.name !== 'Vue') return;
      if (!callee.property || callee.property.type !== 'Identifier' || callee.property.name !== 'component') return;
      const target = p.node.arguments && p.node.arguments[1];
      if (target && target.type === 'ObjectExpression') componentObjects.push(target);
    }
  });
  const plansByOld = new Map();
  for (const options of componentObjects) {
    const dataObjects = getDataObjectExpressions(getOptionProp(options, 'data'));
    if (!dataObjects.length) continue;
    for (const plan of plans) {
      let foundDataKey = false;
      for (const dataObject of dataObjects) {
        for (const prop of dataObject.properties) {
          if (!prop || prop.type !== 'ObjectProperty') continue;
          if (keyName(prop.key) !== plan.old) continue;
          setPropKey(prop, plan.new);
          if (prop.shorthand) prop.shorthand = false;
          foundDataKey = true;
        }
      }
      if (!foundDataKey) continue;
      plansByOld.set(plan.old, plan);
      if (!records.some((r) => r.file === file && r.old === plan.old && r.new === plan.new)) {
        records.push({ file, old: plan.old, new: plan.new });
      }
      const watchProp = getOptionProp(options, 'watch');
      if (watchProp && watchProp.value && watchProp.value.type === 'ObjectExpression') {
        for (const wp of watchProp.value.properties) {
          if (!wp || (wp.type !== 'ObjectProperty' && wp.type !== 'ObjectMethod')) continue;
          const key = keyName(wp.key);
          if (key === plan.old) setPropKey(wp, plan.new);
          else if (typeof key === 'string' && key.startsWith(`${plan.old}.`)) setPropKey(wp, plan.new + key.slice(plan.old.length));
        }
      }
    }
  }
  if (!plansByOld.size) return records;
  const thisAliases = new Set();
  traverse(ast, {
    VariableDeclarator(p) {
      if (p.node.init && p.node.init.type === 'ThisExpression' && p.node.id && p.node.id.type === 'Identifier') thisAliases.add(p.node.id.name);
    }
  });
  traverse(ast, {
    MemberExpression(p) {
      if (p.node.computed) return;
      const obj = p.node.object;
      const isThis = obj.type === 'ThisExpression' || (obj.type === 'Identifier' && thisAliases.has(obj.name));
      if (!isThis) return;
      const prop = p.node.property;
      if (!prop || prop.type !== 'Identifier') return;
      const plan = plansByOld.get(prop.name);
      if (plan) prop.name = plan.new;
    }
  });
  return records;
}

function resolveModuleFile(fromFile, source) {
  if (!source) return null;
  let base;
  if (source.startsWith('@/')) base = path.join(SRC, source.slice(2));
  else if (source.startsWith('.')) base = path.resolve(path.dirname(fromFile), source);
  else return null;
  const candidates = [base, base + '.js', base + '.vue', path.join(base, 'Index.js'), path.join(base, 'index.js')];
  for (const c of candidates) {
    if (fs.existsSync(c) && fs.statSync(c).isFile()) return c;
  }
  return null;
}

const allFiles = walk(SRC).filter((f) => /\.(vue|js)$/.test(f)).sort();

// ---------- Phase 1: local binding / export / Vue prop / minified default transforms ----------
const phase1 = new Map(); // absFile -> { text, template, parts, exportRenames, defaultKeyRenames, bindings, vueProps, templateAliases }
const ledger = {
  generatedBy: 'tools/reverse/rename_frontend_symbols.js',
  summary: {
    filesScanned: allFiles.length,
    filesChanged: 0,
    renamedBindings: 0,
    renamedExports: 0,
    renamedDefaultKeys: 0,
    vuePropRenames: 0,
    vueDataKeyRenames: 0,
    templateAliases: 0
  },
  bindings: {},
  exports: {},
  defaultExports: {},
  vueProps: [],
  vueDataKeys: [],
  templateAliases: []
};

for (const absFile of allFiles) {
  const rel = relOf(absFile);
  const originalText = fs.readFileSync(absFile, 'utf8');
  const parts = extractSfcParts(originalText, rel);
  let template = parts.template;
  const templateAliasesForFile = [];
  if (template && TEMPLATE_RENAME_PLANS[rel]) {
    for (const [oldName, newName] of TEMPLATE_RENAME_PLANS[rel]) {
      const next = rewriteTemplateIdentifiers(template, oldName, newName);
      if (next !== template) {
        template = next;
        templateAliasesForFile.push({ file: rel, old: oldName, new: newName });
      }
    }
  }
  const ast = parseScript(parts.script, rel);
  const exportRenames = {};
  const defaultKeyRenames = {};
  const bindingRecords = [];
  let vuePropRecords = [];
  let vueDataKeyRecords = [];

  // Remove duplicate single-letter alias export statements (handled via export map -> existing semantic export).
  const aliasRemoval = REMOVE_ALIAS_EXPORTS[rel];
  if (aliasRemoval) {
    ast.program.body = ast.program.body.filter((stmt) => {
      if (stmt.type !== 'ExportNamedDeclaration' || !stmt.declaration) return true;
      const decl = stmt.declaration;
      if (decl.type !== 'VariableDeclaration' || decl.declarations.length !== 1) return true;
      const d = decl.declarations[0];
      if (d.id && d.id.type === 'Identifier' && d.id.name === aliasRemoval.exportName &&
          d.init && d.init.type === 'Identifier' && d.init.name === aliasRemoval.targetName) {
        exportRenames[aliasRemoval.exportName] = aliasRemoval.targetName;
        return false;
      }
      return true;
    });
  }

  // Collect original export declarations before renaming.
  const originalExportRecords = [];
  traverse(ast, {
    ExportNamedDeclaration(p) {
      if (p.node.source) return;
      if (p.node.declaration) {
        const d = p.node.declaration;
        if (d.type === 'FunctionDeclaration' && d.id) originalExportRecords.push({ kind: 'decl', node: p.node, declaration: d, oldExport: d.id.name });
        else if (d.type === 'VariableDeclaration') {
          for (const decl of d.declarations) {
            if (decl.id && decl.id.type === 'Identifier') originalExportRecords.push({ kind: 'decl', node: p.node, declaration: decl, oldExport: decl.id.name });
          }
        }
      }
      for (const spec of p.node.specifiers || []) {
        if (spec.type !== 'ExportSpecifier') continue;
        const oldLocal = spec.local && spec.local.name;
        const oldExport = keyName(spec.exported);
        if (!oldLocal || !oldExport) continue;
        originalExportRecords.push({ kind: 'spec', node: p.node, spec, oldLocal, oldExport });
      }
    }
  });

  // Vue prop transforms (must run before binding rename only because shorthand? independent).
  if (VUE_PROP_PLANS[rel]) {
    vuePropRecords = applyVuePropTransforms(ast, rel, VUE_PROP_PLANS[rel]);
  }
  if (VUE_DATA_PLANS[rel]) {
    vueDataKeyRecords = applyVueDataTransforms(ast, rel, VUE_DATA_PLANS[rel]);
    if (template && vueDataKeyRecords.length) {
      for (const record of vueDataKeyRecords) {
        template = rewriteTemplateIdentifiers(template, record.old, record.new);
      }
    }
  }

  // Collect all scope bindings.
  const uniqueBindings = [];
  const seenBindings = new Set();
  traverse(ast, {
    Scopable(p) {
      for (const binding of Object.values(p.scope.bindings)) {
        if (seenBindings.has(binding)) continue;
        seenBindings.add(binding);
        uniqueBindings.push(binding);
      }
    }
  });
  const usedNames = new Set(uniqueBindings.map((b) => b.identifier.name));
  const allocate = buildNameAllocator(usedNames);
  const bindingPlans = [];
  for (const binding of uniqueBindings) {
    const oldName = binding.identifier.name;
    if (!isFlagged(oldName)) continue;
    if (oldName === 'i' || oldName === '_' || oldName === '$') continue;
    const context = getBindingContext(binding, parts.script);
    let newName = null;
    const fileOverride = FILE_BINDING_OVERRIDES[rel] && FILE_BINDING_OVERRIDES[rel][oldName];
    if (fileOverride) {
      newName = typeof fileOverride === 'function' ? fileOverride(binding, context) : fileOverride;
    } else if (oldName.length === 1) {
      newName = singleLetterName(rel, oldName, binding, context);
    } else {
      const base = semanticBase(oldName);
      newName = base;
    }
    if (!newName || isFlagged(newName)) newName = semanticBase(oldName) || 'entryValue';
    newName = allocate(newName);
    bindingPlans.push({ binding, oldName, newName, kind: binding.kind, line: binding.identifier.loc ? binding.identifier.loc.start.line : 0 });
  }
  for (const plan of bindingPlans) {
    try {
      plan.binding.scope.rename(plan.oldName, plan.newName);
    } catch (err) {
      throw new Error(`${rel}: scope.rename ${plan.oldName} -> ${plan.newName} failed: ${err.message}`);
    }
    bindingRecords.push({ old: plan.oldName, new: plan.newName, kind: plan.kind, line: plan.line });
  }

  // Apply export renames after local bindings have new names.
  const usedExports = new Set();
  for (const rec of originalExportRecords) {
    if (rec.kind === 'decl') {
      let localNow = null;
      if (rec.declaration.type === 'FunctionDeclaration') localNow = rec.declaration.id && rec.declaration.id.name;
      else if (rec.declaration.id) localNow = rec.declaration.id.name;
      if (!localNow) continue;
      usedExports.add(localNow);
      if (localNow !== rec.oldExport) exportRenames[rec.oldExport] = localNow;
    }
  }
  for (const rec of originalExportRecords) {
    if (rec.kind !== 'spec') continue;
    const spec = rec.spec;
    const localNow = spec.local && spec.local.name;
    if (!localNow) continue;
    let desired = rec.oldExport;
    if (isFlagged(rec.oldExport)) {
      desired = localNow;
      if (isFlagged(desired)) desired = semanticBase(desired);
      if (usedExports.has(desired) && desired !== rec.oldExport) {
        // ensure unique exported name
        let idx = 0;
        let candidate = desired;
        while (usedExports.has(candidate)) {
          candidate = desired + SUFFIX_WORDS[idx % SUFFIX_WORDS.length] + (idx >= SUFFIX_WORDS.length ? NOUN_WORDS[Math.floor(idx / SUFFIX_WORDS.length) % NOUN_WORDS.length] : '');
          idx++;
        }
        desired = candidate;
      }
    }
    usedExports.add(desired);
    if (spec.exported.type === 'StringLiteral') spec.exported.value = desired;
    else spec.exported = t.identifier(desired);
    if (desired !== rec.oldExport) exportRenames[rec.oldExport] = desired;
  }
  // Normalize any export specifiers created/touched by Babel scope.rename (it may split exported declarations
  // into "export { newLocal as oldExport }" to preserve the legacy exported key). Flagged exported names
  // must be rewritten to their semantic local/export names too.
  traverse(ast, {
    ExportNamedDeclaration(p) {
      for (const spec of p.node.specifiers || []) {
        if (spec.type !== 'ExportSpecifier') continue;
        const exportedName = keyName(spec.exported);
        const localName = spec.local && spec.local.name;
        if (!exportedName || !localName) continue;
        if (!isFlagged(exportedName)) continue;
        let desired = !isFlagged(localName) ? localName : semanticBase(localName);
        if (isFlagged(desired)) desired = semanticBase(desired) || 'exportedValue';
        if (spec.exported.type === 'StringLiteral') spec.exported.value = desired;
        else spec.exported = t.identifier(desired);
        if (desired !== exportedName) exportRenames[exportedName] = desired;
      }
    }
  });

  // Capture export map entries for all original exports (including unchanged for completeness not needed).
  for (const rec of originalExportRecords) {
    if (rec.kind === 'spec' && rec.oldExport !== undefined) {
      const oldName = rec.oldExport;
      const newName = exportRenames[oldName] || oldName;
      if (!ledger.exports[rel]) ledger.exports[rel] = [];
      if (oldName !== newName) ledger.exports[rel].push({ old: oldName, new: newName });
    } else if (rec.kind === 'decl') {
      const oldName = rec.oldExport;
      const newName = exportRenames[oldName] || oldName;
      if (oldName !== newName) {
        if (!ledger.exports[rel]) ledger.exports[rel] = [];
        if (!ledger.exports[rel].some((x) => x.old === oldName && x.new === newName)) ledger.exports[rel].push({ old: oldName, new: newName });
      }
    }
  }
  if (Object.keys(exportRenames).length && !ledger.exports[rel]) ledger.exports[rel] = [];
  for (const [oldN, newN] of Object.entries(exportRenames)) {
    if (oldN === newN) continue;
    if (!ledger.exports[rel].some((x) => x.old === oldN)) ledger.exports[rel].push({ old: oldN, new: newN });
  }

  // Rewrite minified default export object keys to semantic identifiers.
  if (MINIFIED_DEFAULT_FILES.has(rel)) {
    traverse(ast, {
      ExportDefaultDeclaration(p) {
        const decl = p.node.declaration;
        if (!decl || decl.type !== 'ObjectExpression') return;
        for (const prop of decl.properties) {
          if (!prop || prop.type !== 'ObjectProperty') continue;
          const oldKey = keyName(prop.key);
          if (!oldKey) continue;
          let newKey = null;
          if (prop.value && prop.value.type === 'Identifier') newKey = prop.value.name;
          if (!newKey || isFlagged(newKey)) newKey = semanticBase(oldKey);
          if (prop.value && prop.value.type === 'Identifier' && newKey === prop.value.name) {
            prop.key = t.identifier(newKey);
            prop.shorthand = true;
          } else {
            setPropKey(prop, newKey);
            prop.shorthand = false;
          }
          if (newKey !== oldKey) defaultKeyRenames[oldKey] = newKey;
        }
      }
    });
    if (Object.keys(defaultKeyRenames).length) {
      ledger.defaultExports[rel] = defaultKeyRenames;
    }
  }

  // Fix object property shorthand after binding renames (preserve original property key contract).
  traverse(ast, {
    ObjectProperty(p) {
      if (p.node.shorthand && p.node.key && p.node.value && p.node.key.type === 'Identifier' && p.node.value.type === 'Identifier' && p.node.key.name !== p.node.value.name) {
        p.node.shorthand = false;
      }
    }
  });

  // Normalize export specifiers shorthand? Babel generator prints shorthand when local/exported match; leave.

  let newScript = generate(ast, { comments: true, jsescOption: { minimal: true } }).code;
  const scriptTransformed = bindingRecords.length || Object.keys(exportRenames).length || Object.keys(defaultKeyRenames).length || vuePropRecords.length || vueDataKeyRecords.length || Boolean(aliasRemoval);
  if (!scriptTransformed) newScript = parts.script;

  // Parent template attr update for CommonEditor prop rename (code-editor :value -> :editorValue)
  if (rel !== 'components/common/CommonEditor.vue' && template && /<(?:code-editor|common-editor)\b/.test(template)) {
    template = template.replace(/<((?:code-editor|common-editor))\b[^>]*>/g, (tag) => tag.replace(/\s:value(?==)/, ' :editorValue'));
  }

  if (bindingRecords.length) ledger.bindings[rel] = bindingRecords;
  if (vuePropRecords.length) {
    ledger.vueProps.push(...vuePropRecords);
    ledger.summary.vuePropRenames += vuePropRecords.length;
  }
  if (vueDataKeyRecords.length) {
    ledger.vueDataKeys.push(...vueDataKeyRecords);
    ledger.summary.vueDataKeyRenames += vueDataKeyRecords.length;
  }
  if (templateAliasesForFile.length) {
    for (const a of templateAliasesForFile) ledger.templateAliases.push({ file: a.file, old: a.old, new: a.new });
    ledger.summary.templateAliases += templateAliasesForFile.length;
  }
  ledger.summary.renamedBindings += bindingRecords.length;
  ledger.summary.renamedExports += Object.values(exportRenames).length;
  ledger.summary.renamedDefaultKeys += Object.keys(defaultKeyRenames).length;

  let newText = originalText;
  if (rel.endsWith('.vue')) {
    if (template !== parts.template) {
      newText = newText.slice(0, parts.templateStart) + template + newText.slice(parts.templateEnd);
    }
    const delta = newText.length - originalText.length;
    // recompute script offsets: easiest re-extract from newText
    const match = newText.match(/<script\b[^>]*>([\s\S]*?)<\/script>/);
    const sStart = match.index + match[0].indexOf('>') + 1;
    const sEnd = sStart + match[1].length;
    newText = newText.slice(0, sStart) + newScript + newText.slice(sEnd);
  } else {
    newText = newScript;
  }
  // Preserve trailing newline like original
  if (originalText.endsWith('\n') && !newText.endsWith('\n')) newText += '\n';
  const changed = newText !== originalText;
  if (changed) ledger.summary.filesChanged++;
  phase1.set(absFile, {
    rel,
    originalText,
    newText,
    exportRenames,
    defaultKeyRenames,
    changed
  });
}

// ---------- Phase 2: update imports and namespace/default member accesses ----------
const moduleExportMaps = new Map();
const moduleDefaultKeyMaps = new Map();
for (const [absFile, info] of phase1.entries()) {
  if (Object.keys(info.exportRenames).length) moduleExportMaps.set(absFile, info.exportRenames);
  if (Object.keys(info.defaultKeyRenames).length) moduleDefaultKeyMaps.set(absFile, info.defaultKeyRenames);
}

for (const absFile of allFiles) {
  const info = phase1.get(absFile);
  const rel = info.rel;
  const currentText = info.newText;
  const parts = extractSfcParts(currentText, rel);
  const ast = parseScript(parts.script, rel);
  let modified = false;
  const nsAliases = new Map(); // localName -> targetAbs
  const defaultAliases = new Map(); // localName -> targetAbs
  const declarators = [];

  traverse(ast, {
    ImportDeclaration(p) {
      const target = resolveModuleFile(absFile, p.node.source.value);
      if (!target) return;
      const expMap = moduleExportMaps.get(target) || {};
      const defMap = moduleDefaultKeyMaps.get(target) || {};
      for (const spec of p.node.specifiers || []) {
        if (spec.type === 'ImportSpecifier') {
          const importedName = keyName(spec.imported);
          if (importedName && expMap[importedName]) {
            const newImported = expMap[importedName];
            if (spec.imported.type === 'StringLiteral') spec.imported.value = newImported;
            else spec.imported = t.identifier(newImported);
            modified = true;
          }
        } else if (spec.type === 'ImportNamespaceSpecifier') {
          nsAliases.set(spec.local.name, target);
        } else if (spec.type === 'ImportDefaultSpecifier') {
          if (Object.keys(defMap).length) defaultAliases.set(spec.local.name, target);
          if (Object.keys(expMap).length) nsAliases.set(spec.local.name, target); // default import of module with named? not typical; safe only if default object key map
        }
      }
    },
    VariableDeclarator(p) {
      if (p.node.id && p.node.id.type === 'Identifier' && p.node.init) declarators.push({ node: p.node });
    }
  });

  // Propagate simple module namespace aliases (including interopDefault(ns)).
  let changedAlias = true;
  while (changedAlias) {
    changedAlias = false;
    for (const { node } of declarators) {
      if (!node.id || node.id.type !== 'Identifier') continue;
      const idName = node.id.name;
      if (nsAliases.has(idName)) continue;
      const init = node.init;
      if (!init) continue;
      if (init.type === 'Identifier' && nsAliases.has(init.name)) {
        nsAliases.set(idName, nsAliases.get(init.name));
        changedAlias = true;
      } else if (init.type === 'CallExpression' && init.callee && init.callee.type === 'Identifier' &&
                 ['interopDefault', 'interopRequireDefault', '_interopRequireDefault'].includes(init.callee.name) &&
                 init.arguments.length && init.arguments[0] && init.arguments[0].type === 'Identifier' && nsAliases.has(init.arguments[0].name)) {
        nsAliases.set(idName, nsAliases.get(init.arguments[0].name));
        changedAlias = true;
      } else if (init.type === 'MemberExpression' && !init.computed && init.object && init.object.type === 'Identifier' &&
                 init.property && init.property.type === 'Identifier' && init.property.name === 'default' && nsAliases.has(init.object.name)) {
        defaultAliases.set(idName, nsAliases.get(init.object.name));
        changedAlias = true;
      }
    }
  }

  traverse(ast, {
    MemberExpression(p) {
      const obj = p.node.object;
      if (!obj || obj.type !== 'Identifier') return;
      let propName = null;
      let propNode = null;
      if (!p.node.computed && p.node.property && p.node.property.type === 'Identifier') {
        propName = p.node.property.name;
        propNode = p.node.property;
      } else if (p.node.computed && p.node.property && p.node.property.type === 'StringLiteral') {
        propName = p.node.property.value;
        propNode = p.node.property;
      }
      if (!propName) return;
      if (nsAliases.has(obj.name)) {
        const target = nsAliases.get(obj.name);
        const expMap = moduleExportMaps.get(target) || {};
        if (expMap[propName]) {
          if (propNode.type === 'StringLiteral') propNode.value = expMap[propName];
          else propNode.name = expMap[propName];
          modified = true;
        }
      }
      if (defaultAliases.has(obj.name)) {
        const target = defaultAliases.get(obj.name);
        const defMap = moduleDefaultKeyMaps.get(target) || {};
        if (defMap[propName]) {
          if (propNode.type === 'StringLiteral') propNode.value = defMap[propName];
          else propNode.name = defMap[propName];
          modified = true;
        }
      }
    },
    ExportNamedDeclaration(p) {
      if (!p.node.source) return;
      const target = resolveModuleFile(absFile, p.node.source.value);
      if (!target) return;
      const expMap = moduleExportMaps.get(target) || {};
      for (const spec of p.node.specifiers || []) {
        if (spec.type !== 'ExportSpecifier') continue;
        const localName = keyName(spec.local);
        if (localName && expMap[localName]) {
          if (spec.local.type === 'StringLiteral') spec.local.value = expMap[localName];
          else spec.local = t.identifier(expMap[localName]);
          modified = true;
        }
      }
    }
  });

  if (modified) {
    const newScript = generate(ast, { comments: true, jsescOption: { minimal: true } }).code;
    let newText;
    if (rel.endsWith('.vue')) {
      const match = currentText.match(/<script\b[^>]*>([\s\S]*?)<\/script>/);
      const sStart = match.index + match[0].indexOf('>') + 1;
      const sEnd = sStart + match[1].length;
      newText = currentText.slice(0, sStart) + newScript + currentText.slice(sEnd);
    } else {
      newText = newScript;
    }
    if (currentText.endsWith('\n') && !newText.endsWith('\n')) newText += '\n';
    if (!info.changed && newText !== info.originalText) ledger.summary.filesChanged++;
    info.newText = newText;
    info.changed = newText !== info.originalText;
  }
}

// ---------- Validate all transformed scripts parse cleanly ----------
const errors = [];
for (const [absFile, info] of phase1.entries()) {
  try {
    const parts = extractSfcParts(info.newText, info.rel);
    parseScript(parts.script, info.rel);
  } catch (err) {
    errors.push(`${info.rel}: ${err.message}`);
  }
}
if (errors.length) {
  console.error(`[rename-frontend-symbols] parse validation failed (${errors.length}):`);
  for (const e of errors.slice(0, 20)) console.error('  ' + e);
  process.exit(1);
}

ledger.summary.filesScanned = allFiles.length;
fs.mkdirSync(path.dirname(LEDGER_PATH), { recursive: true });
if (APPLY) {
  for (const [absFile, info] of phase1.entries()) {
    if (info.changed) fs.writeFileSync(absFile, info.newText, 'utf8');
  }
  fs.writeFileSync(LEDGER_PATH, JSON.stringify(ledger, null, 2) + '\n', 'utf8');
}
console.log(`[rename-frontend-symbols] files=${allFiles.length} changed=${phase1.size ? [...phase1.values()].filter((x) => x.changed).length : 0} bindings=${ledger.summary.renamedBindings} exports=${ledger.summary.renamedExports} defaultKeys=${ledger.summary.renamedDefaultKeys} vueProps=${ledger.summary.vuePropRenames} templateAliases=${ledger.summary.templateAliases} applied=${APPLY}`);
