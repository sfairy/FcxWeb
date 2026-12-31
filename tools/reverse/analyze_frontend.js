#!/usr/bin/env node
/**
 * Frontend full static code analyzer.
 *
 * Scans every code/config file under frontend/src and emits a machine-readable
 * inventory (docs/analysis/frontend-code-analysis.json) used by the code-level
 * analysis report and the naming gate.
 *
 * Usage:
 *   node tools/reverse/analyze_frontend.js [--verify] [--out <path>] [--markdown <path>]
 */
'use strict';
const fs = require('fs');
const path = require('path');
const ROOT = path.resolve(__dirname, '../..');
const SRC = path.join(ROOT, 'frontend/src');
const NM = path.join(ROOT, 'frontend/node_modules');
const babelParser = require(path.join(NM, '@babel/parser'));
const traverse = require(path.join(NM, '@babel/traverse')).default;
const vtc = require(path.join(NM, 'vue-template-compiler'));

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
const PASCAL_FILE_RE = /^[A-Z][A-Za-z0-9]*$/;
const SYNTHETIC_NUMBERED_RE = /^(?:arg|slot|param|local|prev|current|cur|next|new|old|first|second|third|value|item|record|selected|response|component|handler|result|data|instance|field|event|list|error|fn|module|vm|state|output|input|index|type|form|row|cell|point|device|request|node|script|step|key|label|option|group|element|section|config|template|frame|tab|window|path|url|str|num|obj|arr|call|func|method|prop|ref|el|target|source|copy|clone|temp|tmp|test|trial|that|self|buf|msg|ctx|err)[A-Z_$]*\d+$/i;
const MINIFIED_EXPORT_KEY_RE = /^[A-Za-z_$]$/;

function walk(dir, out = []) {
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const abs = path.join(dir, entry.name);
    if (entry.isDirectory()) walk(abs, out);
    else out.push(abs);
  }
  return out;
}
const read = (p) => fs.readFileSync(p, 'utf8');
const relOf = (p) => path.relative(SRC, p).split(path.sep).join('/');

function extractSfc(text) {
  const startTag = text.indexOf('<template>');
  const endTag = text.lastIndexOf('</template>');
  const template = startTag >= 0 && endTag > startTag ? text.slice(startTag + '<template>'.length, endTag) : '';
  const scriptMatch = text.match(/<script\b[^>]*>([\s\S]*?)<\/script>/);
  const styles = [...text.matchAll(/<style\b[^>]*>([\s\S]*?)<\/style>/g)];
  return {
    template,
    script: scriptMatch ? scriptMatch[1] : '',
    style: styles.map((m) => m[1]).join('\n')
  };
}

function lineCount(text) {
  if (!text) return 0;
  return text.split(/\r?\n/).length;
}

function parseScript(code, label, errors) {
  try {
    return babelParser.parse(code, {
      sourceType: 'module',
      allowReturnOutsideFunction: true,
      plugins: ['dynamicImport', 'optionalChaining', 'nullishCoalescingOperator', 'classProperties', 'objectRestSpread', 'jsx']
    });
  } catch (err) {
    errors.push(`${label}: ${err.message}`);
    return null;
  }
}

function collectVueOptions(ast) {
  const out = new Set();
  traverse(ast, {
    ObjectMethod(p) {
      if (!p.parentPath || !p.parentPath.isExportDefaultDeclaration()) return;
      const key = p.node.key;
      if (key && key.type === 'Identifier') out.add(key.name);
    },
    ObjectProperty(p) {
      const key = p.node.key;
      if (!key) return;
      const name = key.type === 'Identifier' ? key.name : (key.type === 'StringLiteral' ? key.value : null);
      if (!name) return;
      if (['name', 'components', 'props', 'data', 'computed', 'watch', 'methods', 'created', 'mounted', 'beforeCreate', 'beforeMount', 'updated', 'beforeDestroy', 'destroyed', 'filters', 'directives', 'mixins'].includes(name)) {
        out.add(name);
      }
    }
  });
  return [...out].sort();
}

function templateBindings(template) {
  const names = [];
  if (!template) return names;
  const re = /\b(?:v-for|v-slot(?::[^\s=]*)?|slot-scope|#[^\s=]*)\s*=\s*"([^"]*)"/g;
  let m;
  while ((m = re.exec(template))) {
    const value = m[1];
    const declPart = value.includes(' in ') ? value.split(/\s+in\s+/)[0] : value.split('=>')[0];
    for (const raw of declPart.split(/[(),]/)) {
      const name = raw.trim().replace(/^\{|\}$/g, '').split(':').pop().trim();
      if (/^[A-Za-z_$][A-Za-z0-9_$]*$/.test(name)) names.push(name);
    }
  }
  const eventRe = /@[\w.:-]+\s*=\s*"([^"]*=>[^"]*)"/g;
  while ((m = eventRe.exec(template))) {
    const paramPart = m[1].split('=>')[0].replace(/^\(|\)$/g, '');
    for (const raw of paramPart.split(',')) {
      const name = raw.trim();
      if (/^[A-Za-z_$][A-Za-z0-9_$]*$/.test(name)) names.push(name);
    }
  }
  return names;
}

function isNumberedSynthetic(name) {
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

function analyzeFile(file, errors) {
  const rel = relOf(file);
  const text = read(file);
  const ext = path.extname(file).toLowerCase();
  const isVue = ext === '.vue';
  const isJs = ext === '.js';
  const isCfgJson = ext === '.json';
  const record = {
    path: rel,
    ext,
    domain: rel.includes('/') ? rel.split('/').slice(0, 2).join('/') : '(root)',
    lines: lineCount(text),
    templateLines: 0,
    scriptLines: 0,
    styleLines: 0,
    vueOptions: [],
    imports: [],
    exports: [],
    apiPaths: [],
    routeRefs: [],
    naming: {
      nonPascalFile: false,
      singleLetter: [],
      numberedSynthetic: [],
      vagueDeclarations: [],
      vagueDataKeys: [],
      vagueMethods: [],
      vagueProps: [],
      minifiedDefaultExports: []
    }
  };
  if (isCfgJson) {
    const base = path.basename(file, ext);
    if (!PASCAL_FILE_RE.test(base)) record.naming.nonPascalFile = true;
    try {
      const obj = JSON.parse(text);
      record.jsonTopLevelKeys = Array.isArray(obj) ? obj.length : Object.keys(obj).length;
    } catch (e) {
      errors.push(`${rel}: invalid JSON: ${e.message}`);
    }
    return record;
  }
  if (!isVue && !isJs) return record;
  const base = path.basename(file, ext);
  if (!PASCAL_FILE_RE.test(base)) record.naming.nonPascalFile = true;

  let code = text;
  let template = '';
  if (isVue) {
    const parts = extractSfc(text);
    code = parts.script;
    template = parts.template;
    record.templateLines = lineCount(parts.template);
    record.scriptLines = lineCount(parts.script);
    record.styleLines = lineCount(parts.style);
    if (!code) code = '';
  } else {
    record.scriptLines = record.lines;
  }

  for (const match of code.matchAll(/(?:from\s+|import\s*\(\s*)["']([^"']+)["']/g)) {
    record.imports.push(match[1]);
  }
  for (const match of code.matchAll(/export\s+(?:default\s+)?(?:const|let|var|function|class)\s+([A-Za-z_$][\w$]*)/g)) {
    record.exports.push(match[1]);
  }
  for (const match of template.matchAll(/@\/views\/([^"']+?)\.vue/g)) record.routeRefs.push(match[1]);
  for (const match of code.matchAll(/url:\s*["']([^"']+)["']/g)) record.apiPaths.push(match[1]);

  const ast = code.trim() ? parseScript(code, rel, errors) : null;
  if (ast) {
    try {
      record.vueOptions = collectVueOptions(ast);
    } catch (_) { /* ignore */ }

    const bindings = [];
    const addName = (name, kind, node) => {
      if (!name || !/^[A-Za-z_$][A-Za-z0-9_$]*$/.test(name)) return;
      bindings.push({ name, kind, line: node && node.loc ? node.loc.start.line : 0 });
    };
    traverse(ast, {
      Identifier(p) {
        if (p.parentPath.isVariableDeclarator() && p.key === 'id') addName(p.node.name, 'declaration', p.node);
        else if (p.parentPath.isFunctionDeclaration() && p.key === 'id') addName(p.node.name, 'function', p.node);
        else if (p.parentPath.isClassDeclaration() && p.key === 'id') addName(p.node.name, 'class', p.node);
        else if (p.parentPath.isCatchClause() && p.key === 'param') addName(p.node.name, 'catch', p.node);
        else if ((p.parentPath.isFunctionDeclaration() || p.parentPath.isFunctionExpression() || p.parentPath.isArrowFunctionExpression()) && p.key === 'params') addName(p.node.name, 'param', p.node);
        else if (p.parentPath.isImportSpecifier() && p.key === 'local') addName(p.node.name, 'import', p.node);
        else if (p.parentPath.isImportDefaultSpecifier() && p.key === 'local') addName(p.node.name, 'import', p.node);
        else if (p.parentPath.isImportNamespaceSpecifier() && p.key === 'local') addName(p.node.name, 'import', p.node);
      }
    });
    traverse(ast, {
      VariableDeclarator(p) {
        const visitPattern = (n) => {
          if (!n) return;
          if (n.type === 'Identifier') addName(n.name, 'declaration', n);
          else if (n.type === 'ObjectPattern') for (const prop of n.properties) visitPattern(prop.type === 'RestElement' ? prop.argument : prop.value);
          else if (n.type === 'ArrayPattern') for (const el of n.elements) visitPattern(el);
          else if (n.type === 'AssignmentPattern') visitPattern(n.left);
          else if (n.type === 'RestElement') visitPattern(n.argument);
        };
        visitPattern(p.node.id);
      },
      ObjectMethod(p) {
        if (p.node.params) {
          const visitPattern = (n) => {
            if (!n) return;
            if (n.type === 'Identifier') addName(n.name, 'param', n);
            else if (n.type === 'AssignmentPattern') visitPattern(n.left);
            else if (n.type === 'RestElement') visitPattern(n.argument);
            else if (n.type === 'ObjectPattern') for (const prop of n.properties) visitPattern(prop.type === 'RestElement' ? prop.argument : prop.value);
            else if (n.type === 'ArrayPattern') for (const el of n.elements) visitPattern(el);
          };
          for (const param of p.node.params) visitPattern(param);
        }
      }
    });

    const seenBinding = new Set();
    for (const b of bindings) {
      const key = `${b.kind}:${b.name}`;
      if (seenBinding.has(key)) continue;
      seenBinding.add(key);
      if (b.name.length === 1 && !ALLOWED_SINGLE.has(b.name)) record.naming.singleLetter.push({ name: b.name, kind: b.kind, line: b.line });
      if (isNumberedSynthetic(b.name)) record.naming.numberedSynthetic.push({ name: b.name, kind: b.kind, line: b.line });
      if (VAGUE_NAMES.has(b.name)) record.naming.vagueDeclarations.push({ name: b.name, kind: b.kind, line: b.line });
    }

    traverse(ast, {
      ObjectProperty(p) {
        const keyNode = p.node.key;
        const name = keyNode && (keyNode.type === 'Identifier' ? keyNode.name : keyNode.type === 'StringLiteral' ? keyNode.value : null);
        if (!name) return;
        const parent = p.parentPath && p.parentPath.isObjectExpression() ? p.parentPath.parentPath : null;
        if (!parent) return;
        let optionName = null;
        if (parent.isObjectProperty() && parent.node.key && parent.node.key.name === 'data' && parent.node.value === p.parentPath.node) optionName = 'data';
        if (parent.isObjectProperty() && parent.node.key && parent.node.key.name === 'methods' && parent.node.value === p.parentPath.node) optionName = 'methods';
        if (parent.isObjectProperty() && parent.node.key && parent.node.key.name === 'props' && parent.node.value === p.parentPath.node) optionName = 'props';
        if (optionName === 'data' && VAGUE_NAMES.has(name)) record.naming.vagueDataKeys.push(name);
        if (optionName === 'methods' && VAGUE_NAMES.has(name)) record.naming.vagueMethods.push(name);
        if (optionName === 'props' && VAGUE_NAMES.has(name)) record.naming.vagueProps.push(name);
      }
    });

    traverse(ast, {
      ExportDefaultDeclaration(p) {
        const decl = p.node.declaration;
        if (!decl || decl.type !== 'ObjectExpression') return;
        const keys = [];
        for (const prop of decl.properties) {
          if (prop.type !== 'ObjectProperty') continue;
          const key = prop.key && (prop.key.type === 'Identifier' ? prop.key.name : prop.key.type === 'StringLiteral' ? prop.key.value : null);
          if (key && MINIFIED_EXPORT_KEY_RE.test(key)) keys.push(key);
        }
        if (keys.length >= 2) record.naming.minifiedDefaultExports = keys;
      }
    });
  }

  const tplBindings = templateBindings(template);
  for (const name of tplBindings) {
    if (name.length === 1 && !ALLOWED_SINGLE.has(name)) record.naming.singleLetter.push({ name, kind: 'template' });
    if (isNumberedSynthetic(name)) record.naming.numberedSynthetic.push({ name, kind: 'template' });
  }

  if (isVue && template) {
    const compiled = vtc.compile(template, { whitespace: 'preserve' });
    if (compiled.errors && compiled.errors.length) {
      errors.push(`${rel}: template compile error: ${compiled.errors.map((e) => typeof e === 'string' ? e : e.msg).join('; ')}`);
    }
  }

  const dedupe = (list) => {
    const seen = new Set();
    return list.filter((x) => {
      const k = typeof x === 'string' ? x : `${x.name}:${x.kind || ''}`;
      if (seen.has(k)) return false;
      seen.add(k);
      return true;
    });
  };
  record.naming.singleLetter = dedupe(record.naming.singleLetter);
  record.naming.numberedSynthetic = dedupe(record.naming.numberedSynthetic);
  record.naming.vagueDeclarations = dedupe(record.naming.vagueDeclarations);
  record.naming.vagueDataKeys = [...new Set(record.naming.vagueDataKeys)];
  record.naming.vagueMethods = [...new Set(record.naming.vagueMethods)];
  record.naming.vagueProps = [...new Set(record.naming.vagueProps)];
  return record;
}

function buildReport(files, summary, errors) {
  const lines = [];
  lines.push('# Frontend 全量代码级分析报告');
  lines.push('');
  lines.push('> 自动生成：`node tools/reverse/analyze_frontend.js --markdown docs/analysis/frontend-code-analysis.md`');
  lines.push('');
  lines.push('## 概览');
  lines.push('');
  lines.push(`- 扫描代码/配置文件：**${summary.totalFiles}**（Vue ${summary.vueFiles} / JS ${summary.jsFiles} / JSON ${summary.jsonFiles}）`);
  lines.push(`- 总行数：**${summary.totalLines}**；模板 ${summary.templateLines} / 脚本 ${summary.scriptLines} / 样式 ${summary.styleLines}`);
  lines.push(`- 模板编译错误：${errors.length}`);
  lines.push('');
  lines.push('## 架构数据流');
  lines.push('');
  lines.push('```mermaid');
  lines.push('flowchart LR');
  lines.push('  Entry[Main.js] --> App[App.vue]');
  lines.push('  App --> Router[Router/Index.js]');
  lines.push('  Router --> Layout[BasicLayout / BlankLayout]');
  lines.push('  Router --> Views[views/* 业务页面]');
  lines.push('  Layout --> Store[Store 模块]');
  lines.push('  Views --> Components[components/*]');
  lines.push('  Views --> Api[api/Index.js]');
  lines.push('  Components --> Api');
  lines.push('  Api --> Services[api/services/*Api.js]');
  lines.push('  Services --> Request[api/services/Request.js]');
  lines.push('  Request --> Backend[Backend /routes]');
  lines.push('  Views --> Utils[utils/modules/*]');
  lines.push('```');
  lines.push('');
  lines.push('## 分域统计');
  lines.push('');
  lines.push('| 业务域 | 文件数 | 行数 | 非 PascalCase 文件 | 单字母 | 编号合成名 | 通名声明 | 压缩默认导出 |');
  lines.push('| --- | ---: | ---: | ---: | ---: | ---: | ---: | ---: |');
  for (const [domain, s] of Object.entries(summary.byDomain).sort((a, b) => b[1].files - a[1].files)) {
    lines.push(`| ${domain} | ${s.files} | ${s.lines} | ${s.nonPascalFile} | ${s.singleLetter} | ${s.numberedSynthetic} | ${s.vagueDeclarations} | ${s.minifiedDefaultExports} |`);
  }
  lines.push('');
  lines.push('## 逐文件清单（100% 覆盖）');
  lines.push('');
  lines.push('| 文件 | 行数 | 主要 Vue 选项 | 导入 | 命名问题 | 职责摘要 |');
  lines.push('| --- | ---: | --- | --- | --- | --- |');
  for (const f of files) {
    const issues = [];
    if (f.naming.nonPascalFile) issues.push('文件非Pascal');
    if (f.naming.singleLetter.length) issues.push(`单字母:${f.naming.singleLetter.map((x) => typeof x === 'string' ? x : x.name).join(',')}`);
    if (f.naming.numberedSynthetic.length) issues.push(`编号:${f.naming.numberedSynthetic.length}`);
    if (f.naming.vagueDeclarations.length) issues.push(`通名:${[...new Set(f.naming.vagueDeclarations.map((x) => x.name))].join(',')}`);
    if (f.naming.minifiedDefaultExports.length) issues.push(`压缩导出:${f.naming.minifiedDefaultExports.join('')}`);
    let role = '模块/配置';
    if (f.path.startsWith('views/')) role = '业务视图页面';
    else if (f.path.startsWith('components/')) role = '共享组件';
    else if (f.path.startsWith('api/')) role = 'API 服务封装';
    else if (f.path.startsWith('store/')) role = 'Vuex 状态模块';
    else if (f.path.startsWith('utils/')) role = '工具模块';
    else if (f.path.startsWith('router/')) role = '路由表';
    else if (f.path.startsWith('layouts/')) role = '布局组件';
    else if (f.path.startsWith('locales/')) role = '国际化资源';
    else if (f.path.startsWith('config/')) role = '菜单/路由配置';
    lines.push(`| \`${f.path}\` | ${f.lines} | ${f.vueOptions.filter((o) => ['data', 'methods', 'computed', 'props', 'watch', 'components', 'mounted', 'created'].includes(o)).join(', ') || '-'} | ${f.imports.length} | ${issues.join('; ') || '无'} | ${role} |`);
  }
  lines.push('');
  lines.push('## 命名审计结论');
  lines.push('');
  lines.push(`- 非 PascalCase 文件名：${summary.issues.nonPascalFile}`);
  lines.push(`- 单字母绑定：${summary.issues.singleLetter}`);
  lines.push(`- 编号合成标识符：${summary.issues.numberedSynthetic}`);
  lines.push(`- Vue data key 过泛：${summary.issues.vagueDataKeys}`);
  lines.push(`- Vue methods 过泛：${summary.issues.vagueMethods}`);
  lines.push(`- Vue props 过泛：${summary.issues.vagueProps}`);
  lines.push(`- 压缩默认导出映射：${summary.issues.minifiedDefaultExports}`);
  lines.push('');
  lines.push('完整 JSON 明细见 `docs/analysis/frontend-code-analysis.json`，重命名旧名→新名映射见 `docs/analysis/frontend-naming-ledger.json`。');
  lines.push('');
  return lines.join('\n');
}

function main() {
  const args = process.argv.slice(2);
  let verify = false;
  let outPath = path.join(ROOT, 'docs/analysis/frontend-code-analysis.json');
  let markdownPath = null;
  for (let i = 0; i < args.length; i++) {
    if (args[i] === '--verify') verify = true;
    else if (args[i] === '--out') outPath = path.resolve(args[++i]);
    else if (args[i] === '--markdown') markdownPath = path.resolve(args[++i]);
  }
  const all = walk(SRC);
  const codeFiles = all.filter((f) => /\.(vue|js|json)$/.test(f));
  const errors = [];
  const files = [];
  for (const f of codeFiles.sort()) files.push(analyzeFile(f, errors));

  const summary = {
    totalFiles: files.length,
    vueFiles: files.filter((f) => f.ext === '.vue').length,
    jsFiles: files.filter((f) => f.ext === '.js').length,
    jsonFiles: files.filter((f) => f.ext === '.json').length,
    totalLines: files.reduce((a, f) => a + f.lines, 0),
    templateLines: files.reduce((a, f) => a + f.templateLines, 0),
    scriptLines: files.reduce((a, f) => a + f.scriptLines, 0),
    styleLines: files.reduce((a, f) => a + f.styleLines, 0),
    byDomain: {},
    issues: {
      nonPascalFile: files.filter((f) => f.naming.nonPascalFile).length,
      singleLetter: files.reduce((a, f) => a + f.naming.singleLetter.length, 0),
      numberedSynthetic: files.reduce((a, f) => a + f.naming.numberedSynthetic.length, 0),
      vagueDeclarations: files.reduce((a, f) => a + f.naming.vagueDeclarations.length, 0),
      vagueDataKeys: files.reduce((a, f) => a + f.naming.vagueDataKeys.length, 0),
      vagueMethods: files.reduce((a, f) => a + f.naming.vagueMethods.length, 0),
      vagueProps: files.reduce((a, f) => a + f.naming.vagueProps.length, 0),
      minifiedDefaultExports: files.reduce((a, f) => a + f.naming.minifiedDefaultExports.length, 0)
    }
  };
  for (const f of files) {
    const d = summary.byDomain[f.domain] || (summary.byDomain[f.domain] = { files: 0, lines: 0, nonPascalFile: 0, singleLetter: 0, numberedSynthetic: 0, vagueDeclarations: 0, minifiedDefaultExports: 0 });
    d.files++;
    d.lines += f.lines;
    if (f.naming.nonPascalFile) d.nonPascalFile++;
    d.singleLetter += f.naming.singleLetter.length;
    d.numberedSynthetic += f.naming.numberedSynthetic.length;
    d.vagueDeclarations += f.naming.vagueDeclarations.length;
    if (f.naming.minifiedDefaultExports.length) d.minifiedDefaultExports++;
  }
  const report = {
    generatedBy: 'tools/reverse/analyze_frontend.js',
    summary,
    parseErrors: errors,
    files
  };
  fs.mkdirSync(path.dirname(outPath), { recursive: true });
  fs.writeFileSync(outPath, JSON.stringify(report, null, 2) + '\n');
  if (markdownPath) {
    fs.mkdirSync(path.dirname(markdownPath), { recursive: true });
    fs.writeFileSync(markdownPath, buildReport(files, summary, errors));
  }
  console.log(`[frontend-analysis] files=${summary.totalFiles} lines=${summary.totalLines} nonPascal=${summary.issues.nonPascalFile} single=${summary.issues.singleLetter} numbered=${summary.issues.numberedSynthetic} vagueDecl=${summary.issues.vagueDeclarations} vagueDataKeys=${summary.issues.vagueDataKeys} minifiedExports=${summary.issues.minifiedDefaultExports} parseErrors=${errors.length}`);
  if (verify) {
    const failures = [];
    if (errors.length) failures.push(`parseErrors=${errors.length}`);
    for (const key of ['nonPascalFile', 'singleLetter', 'numberedSynthetic', 'vagueDataKeys', 'vagueMethods', 'vagueProps', 'minifiedDefaultExports']) {
      if (summary.issues[key] > 0) failures.push(`${key}=${summary.issues[key]}`);
    }
    if (failures.length) {
      console.error('[frontend-analysis] FAIL ' + failures.join(' '));
      process.exit(1);
    }
    console.log('[frontend-analysis] OK naming verification passed');
  }
}
main();
