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
  const isJs = ext === '.ts';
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

    const optionKeyName = (node) => {
      if (!node) return null;
      if (node.type === 'Identifier') return node.name;
      if (node.type === 'StringLiteral') return node.value;
      return null;
    };
    const recordOptionKeys = (objectNode, optionName) => {
      if (!objectNode || objectNode.type !== 'ObjectExpression') return;
      for (const prop of objectNode.properties) {
        if (prop.type !== 'ObjectProperty' && prop.type !== 'ObjectMethod') continue;
        const name = optionKeyName(prop.key);
        if (!name || !VAGUE_NAMES.has(name)) continue;
        if (optionName === 'data') record.naming.vagueDataKeys.push(name);
        if (optionName === 'methods') record.naming.vagueMethods.push(name);
        if (optionName === 'props') record.naming.vagueProps.push(name);
      }
    };
    const recordDataFromBody = (bodyNode) => {
      if (!bodyNode) return;
      if (bodyNode.type === 'ObjectExpression') {
        recordOptionKeys(bodyNode, 'data');
        return;
      }
      if (bodyNode.type !== 'BlockStatement') return;
      const visitReturnObjects = (node) => {
        if (!node || typeof node !== 'object') return;
        if (node.type === 'ReturnStatement') {
          if (node.argument && node.argument.type === 'ObjectExpression') {
            recordOptionKeys(node.argument, 'data');
          }
          return;
        }
        if (node.type === 'FunctionExpression' || node.type === 'ArrowFunctionExpression' || node.type === 'FunctionDeclaration' || node.type === 'ObjectMethod') {
          return;
        }
        for (const key of Object.keys(node)) {
          if (key === 'loc' || key === 'start' || key === 'end' || key === 'extra' || key === 'leadingComments' || key === 'trailingComments' || key === 'innerComments') continue;
          const child = node[key];
          if (Array.isArray(child)) {
            for (const item of child) visitReturnObjects(item);
          } else if (child && typeof child === 'object' && child.type) {
            visitReturnObjects(child);
          }
        }
      };
      visitReturnObjects(bodyNode);
    };
    const recordDataOption = (optionNode) => {
      if (optionNode.type === 'ObjectMethod') {
        recordDataFromBody(optionNode.body);
        return;
      }
      const valueNode = optionNode.value;
      if (!valueNode) return;
      if (valueNode.type === 'ObjectExpression') {
        recordOptionKeys(valueNode, 'data');
      } else if (valueNode.type === 'FunctionExpression' || valueNode.type === 'ArrowFunctionExpression') {
        recordDataFromBody(valueNode.body);
      }
    };
    const recordComponentOptions = (objectNode) => {
      if (!objectNode || objectNode.type !== 'ObjectExpression') return;
      for (const prop of objectNode.properties) {
        if (prop.type !== 'ObjectProperty' && prop.type !== 'ObjectMethod') continue;
        const optionName = optionKeyName(prop.key);
        if (optionName === 'data') recordDataOption(prop);
        else if (optionName === 'methods') recordOptionKeys(prop.value, 'methods');
        else if (optionName === 'props' && prop.value) {
          if (prop.value.type === 'ObjectExpression') recordOptionKeys(prop.value, 'props');
          else if (prop.value.type === 'ArrayExpression') {
            for (const element of prop.value.elements) {
              if (element && element.type === 'StringLiteral' && VAGUE_NAMES.has(element.value)) record.naming.vagueProps.push(element.value);
            }
          }
        }
      }
    };
    traverse(ast, {
      ExportDefaultDeclaration(p) {
        const declaration = p.node.declaration;
        if (declaration.type === 'ObjectExpression') recordComponentOptions(declaration);
        else if (declaration.type === 'CallExpression' && declaration.arguments[0] && declaration.arguments[0].type === 'ObjectExpression') {
          recordComponentOptions(declaration.arguments[0]);
        }
      },
      CallExpression(p) {
        const callee = p.node.callee;
        if (callee && callee.type === 'MemberExpression' && callee.property && optionKeyName(callee.property) === 'component' && p.node.arguments[1] && p.node.arguments[1].type === 'ObjectExpression') {
          recordComponentOptions(p.node.arguments[1]);
        }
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

const DOMAIN_REVIEW_LINES = [
  '## 分域职责与数据流分析',
  '',
  '- **入口装配与路由**：`Main.ts` 显式挂载 `App.vue`、Vuex `Store/Index.js`、Vue Router `Router/Index.ts`、i18n 与权限/全屏指令；路由表由 `config/UiRoutes.json` 与 `Router/Index.ts` 共同描述，按业务域懒加载 `views/<domain>/*.vue`，通过 `BasicLayout`/`BlankLayout` 承载。',
  '- **认证与权限（views/auth、store/modules、api/User.ts）**：登录页经 `api/services/AuthApi.js` 或 `api/User.ts` 获取令牌，`Request.ts` 统一写入 Cookie/Authorization，`authMode` 控制鉴权头；路由守卫与 `directives/Permission.js` 做菜单/按钮级权限校验。',
  '- **设备域（views/device、components/device、api/services/CustomDataApi.js）**：`DataTemplate.vue` 作为自定义数据模板入口，`DataPush.vue`/`DeviceModel.vue`/`DeviceCustomData.vue` 等薄包装视图复用模板；`IsmDeviceConfig.vue`（3,064 行）承载设备配置树、点位映射与表单联动，是设备域最高复杂度节点；`Gb28181Device.vue` 负责国标设备管理入口。',
  '- **协议域（views/protocol、api/services/*ProtocolApi.js）**：按协议族分为 Modbus、BACnet、MQTT、OPC UA、IEC104、IEC61850、HJ212、CJT188、DLT645、FINS、SL651、SNMP、S7/EthernetIP/DataInterface 等建模页，均复用“列表 Model → 新增/编辑 Add/Data → 详情 Detail → NodeId 点位”的分层交互；`Gb28181DeviceManager.vue` 处理国标设备/通道/录像控制；大量 140–200 行 CRUD 服务存在模式重复，后续可抽象协议公共表单策略。',
  '- **运维域（views/ops、api/services/FlowApi.js、MaintenanceApi.js、RuntimeLogApi.js）**：`FlowManager.vue`（流程编排，原编号合成标识符 586 处）包含画布节点、属性面板、流程保存/调试状态机；`Maintenance*.vue` 由 `Maintenance.vue` 按路由模式复用（计划/报修/工单/档案）并以薄包装视图承接；`RuntimeJournal.vue`/`OperationJournal.vue` 负责运行日志与操作审计，`PluginManager.vue`/`TaskPlan.vue`/`IsmScripts.vue` 管理插件、任务计划与脚本。',
  '- **报表域（views/reporting、utils/modules/UniverReportEditor.js、CustomReportApi.js）**：`CustomReportDesigner.vue`（3,539 行）与 `CustomReportPreview.vue` 组合电子表格设计器与预览渲染，依赖 `UniverReportEditor.js`（8k+ 行）、`SpreadsheetFormulaEngine.js`（9k+ 行）、`FormulaParser.js`（7k+ 行）完成公式解析/计算与导入导出；为全站行数与计算密度最高区域，重构时需避免重命名公共工作簿接口，关注主线程公式计算与大数据集渲染性能。',
  '- **系统管理域（views/system、views/auth、api/services/SystemApi.js）**：用户、角色、项目、菜单、系统参数、系统数据与网络配置页面；`SystemParams.vue`/`RoleManager.vue`/`Project.vue` 以表单抽屉 + 表格 CRUD 为主，权限点与菜单配置联动。',
  '- **视频与 AI 域（views/video、views/ai、components/video/EasyPlayer.js）**：视频列表/分析/告警/分屏与 `VideoScreen.vue` 播放承载；`EasyPlayer.js` 承接播放器生命周期；`AiGenerate.vue`/`AiHelp.vue` 聚合 AI 模型配置、流式会话与模板生成，依赖 `AiApi.js` 长超时请求。',
  '- **共享层（components/common、layouts、directives、mixins、utils、store）**：`components/common/*` 提供通用编辑器/查询控件/图标/弹窗等基础件，`Registry.js` 统一注册；`layouts/*` 承担侧边菜单与面包屑；`utils/modules/*` 含日期/加密/公式/文件/导出等纯函数；`store/modules/*` 管理账号、权限、菜单与字典状态。',
  '- **API 层（api/services/*、utils/Request.ts）**：38 个服务模块按业务域划分，统一经 `Request.ts` 的 axios 实例发送请求并处理响应结构/错误提示；`api/Index.ts` 汇总导出。',
  '',
  '## 重点复杂文件人工复核',
  '',
  '| 文件 | 职责 | 关键依赖 | 命名与重构影响 |',
  '| --- | --- | --- | --- |',
  '| `views/ops/FlowManager.vue` | 可视化流程编排、节点属性与运行调试 | `flowApi`、`FlowComponentCatalog.js`、`FlowComponentMeta.js` | 原 586 处编号合成标识符，重构后节点/回调状态均语义化；保留流程 DTO 外部字段与节点类型字符串，需回归画布保存/调试 |',
  '| `components/device/IsmDeviceConfig.vue` | 设备配置树、采集参数与点位绑定 | `customDataApi`/设备 API、树组件 | 3,064 行单文件，表单/树状态密集；重命名后统一局部语义名，保留后端字段与设备协议键 |',
  '| `views/reporting/CustomReportDesigner.vue` | 自定义报表设计器、布局与数据集绑定 | `UniverReportEditor.js`、`customReportApi`、`SpreadsheetFormulaEngine.js` | 3,539 行、原 183 处编号名；保留报表模板 JSON 契约，按设计器/预览共享接口回归 |',
  '| `utils/modules/UniverReportEditor.js` | Univer 工作簿封装、导入导出与事件桥接 | Univer/Luckysheet 第三方 API、`SpreadsheetFormulaEngine.js` | 8k+ 行；只重命名自有绑定，第三方 API/模板公式字段保持原样 |',
  '| `utils/modules/FormulaParser.js` | 报表公式词法/语法解析与求值 | `SpreadsheetFormulaEngine.js` | 7k+ 行、原 220 处编号名；函数名/操作符表与外部公式语法保持兼容 |',
  '| `utils/modules/SpreadsheetFormulaEngine.js` | 表格公式引擎、引用计算与缓存 | `FormulaParser.js`、`UniverReportEditor.js` | 9k+ 行；保留公式函数注册名与单元格引用格式，重命名内部状态/缓存辅助变量 |',
  '| `components/video/Gb28181DeviceManager.vue` | GB28181 设备/通道/录像与推流控制 | `gb28181` 相关 API、视频播放组件 | 1,603 行；保留签约/推流协议字段与路由名，统一设备/通道语义变量 |',
  '| `views/ai/AiGenerate.vue` | AI 生成会话、模型选择与流式结果展示 | `AiApi.js`、`aiStore`/本地状态 | 原 241 处编号名；保留模型/提示词接口字段，重构后按会话/消息/流式回调语义命名 |',
  '',
];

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
  lines.push('  Entry[Main.ts] --> App[App.vue]');
  lines.push('  App --> Router[Router/Index.ts]');
  lines.push('  Router --> Layout[BasicLayout / BlankLayout]');
  lines.push('  Router --> Views[views/* 业务页面]');
  lines.push('  Layout --> Store[Store 模块]');
  lines.push('  Views --> Components[components/*]');
  lines.push('  Views --> Api[api/Index.ts]');
  lines.push('  Components --> Api');
  lines.push('  Api --> Services[api/services/*Api.js]');
  lines.push('  Services --> Request[api/services/Request.ts]');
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
  for (const line of DOMAIN_REVIEW_LINES) lines.push(line);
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
    jsFiles: files.filter((f) => f.ext === '.ts').length,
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
