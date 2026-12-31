#!/usr/bin/env node
/**
 * Bulk PascalCase file renamer for frontend/src (JS/Vue/JSON) and backend/src (.go).
 *
 * Usage:
 *   node tools/reverse/rename_code_files.js [--apply] [--frontend|--backend]
 *
 * Without --apply prints the planned mapping and writes no files.
 */
'use strict';
const fs = require('fs');
const path = require('path');
const { execFileSync } = require('child_process');
const ROOT = path.resolve(__dirname, '../..');
const FRONTEND_SRC = path.join(ROOT, 'frontend/src');
const BACKEND_SRC = path.join(ROOT, 'backend/src');

const args = process.argv.slice(2);
const APPLY = args.includes('--apply');
const ONLY_FRONTEND = args.includes('--frontend');
const ONLY_BACKEND = args.includes('--backend');

function splitWords(value) {
  const parts = [];
  let cur = '';
  const s = String(value);
  for (let i = 0; i < s.length; i++) {
    const ch = s[i];
    const prev = i > 0 ? s[i - 1] : '';
    const next = i + 1 < s.length ? s[i + 1] : '';
    if (/[-_\s.]/.test(ch)) {
      if (cur) { parts.push(cur); cur = ''; }
      continue;
    }
    if (cur) {
      const prevLower = /[a-z]/.test(prev);
      const prevDigit = /[0-9]/.test(prev);
      const prevUpper = /[A-Z]/.test(prev);
      const curUpper = /[A-Z]/.test(ch);
      const curLower = /[a-z]/.test(ch);
      if ((prevLower && curUpper) || (prevDigit && curUpper)) {
        parts.push(cur); cur = '';
      } else if (prevUpper && curUpper && next && /[a-z]/.test(next)) {
        parts.push(cur); cur = '';
      } else if (prevLower && curDigitStart(ch)) {
        // keep digits attached to previous token (s7, gb28181)
      }
    }
    cur += ch;
  }
  if (cur) parts.push(cur);
  return parts;
}

function curDigitStart(ch) { return /[0-9]/.test(ch); }

function pascalize(value) {
  return splitWords(value)
    .map((tok) => {
      if (!tok) return '';
      const lower = tok.toLowerCase();
      if (/^\d+$/.test(tok)) return tok;
      return tok[0].toUpperCase() + lower.slice(1);
    })
    .join('');
}

function walk(dir, out = []) {
  if (!fs.existsSync(dir)) return out;
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const abs = path.join(dir, entry.name);
    if (entry.isDirectory()) walk(abs, out);
    else out.push(abs);
  }
  return out;
}

const GO_SUFFIXES = ['_test', '_linux', '_windows', '_darwin', '_unix', '_other', '_stub'];

function goPascalBase(base) {
  let stem = base.slice(0, -3);
  let suffix = '';
  for (const s of GO_SUFFIXES) {
    if (stem.endsWith(s)) {
      suffix = s;
      stem = stem.slice(0, -s.length);
      break;
    }
  }
  let out = pascalize(stem);
  out = out.replace(/Templete/g, 'Template').replace(/Protocal/g, 'Protocol');
  return out + suffix + '.go';
}

function computeFrontendMapping() {
  const files = walk(FRONTEND_SRC).filter((f) => /\.(vue|js|json)$/.test(f));
  const map = new Map();
  for (const abs of files) {
    const rel = path.relative(FRONTEND_SRC, abs).split(path.sep).join('/');
    const ext = path.extname(rel);
    const base = path.basename(rel, ext);
    const nextBase = pascalize(base);
    const nextRel = path.join(path.dirname(rel), nextBase + ext).split(path.sep).join('/');
    if (nextRel !== rel) map.set(rel, nextRel);
  }
  // collision detection (case-insensitive safe for macOS/APFS)
  const reverse = new Map();
  for (const [oldRel, newRel] of map) {
    const key = newRel.toLowerCase();
    if (reverse.has(key)) {
      console.error(`collision: ${reverse.get(key)} and ${oldRel} -> ${newRel}`);
      process.exit(1);
    }
    reverse.set(key, oldRel);
  }
  for (const [oldRel, newRel] of map) {
    const targetAbs = path.join(FRONTEND_SRC, newRel);
    if (fs.existsSync(targetAbs) && oldRel.toLowerCase() !== newRel.toLowerCase()) {
      const existingOld = [...map.entries()].find(([o]) => o.toLowerCase() === newRel.toLowerCase());
      if (!existingOld) {
        console.error(`target exists: ${oldRel} -> ${newRel}`);
        process.exit(1);
      }
    }
  }
  return map;
}

// Restored/generated helper files are renamed to their actual domain role.
const BACKEND_SEMANTIC_FILENAMES = {
  'controllers/ActionDispatcherDisplayMedia.go': 'controllers/ActionDispatcherDisplayMedia.go',
  'controllers/ActionDispatcherAutomation.go': 'controllers/ActionDispatcherAutomation.go',
  'controllers/ActionDispatcherSystem.go': 'controllers/ActionDispatcherSystem.go',
  'controllers/ActionDispatcherRuntimeMenu.go': 'controllers/ActionDispatcherRuntimeMenu.go',
  'controllers/ControllerRequestHelpers.go': 'controllers/ControllerRequestHelpers.go',
  'flow/manager/ManagerRealtimeSupport.go': 'flow/manager/ManagerRealtimeSupport.go',
  'flow/poc/ManagerRealtimeSupport.go': 'flow/poc/PocLifecycleSupport.go',
  'models/ManagerRealtimeSupport.go': 'models/ModelUtilitySupport.go',
  'models/EntityCrudDeviceModels.go': 'models/EntityCrudDeviceModels.go',
  'models/EntityCrudProtocolModels.go': 'models/EntityCrudProtocolModels.go',
  'models/ProtocolTypeAliases.go': 'models/ProtocolTypeAliases.go',
  'protocol/DataInterface/ManagerRealtimeSupport.go': 'protocol/DataInterface/DataInterfacePushSupport.go',
  'protocol/DataInterface/Iec104InterfaceSupport.go': 'protocol/DataInterface/Iec104InterfaceSupport.go',
  'protocol/HJ212/protocol/ManagerRealtimeSupport.go': 'protocol/HJ212/protocol/EntityFactory.go',
  'protocol/S7/ManagerRealtimeSupport.go': 'protocol/S7/S7DeviceDataSupport.go',
  'protocol/bacnet/ManagerRealtimeSupport.go': 'protocol/bacnet/BacnetDataSupport.go',
  'protocol/cjt188/cjt188pack/FrameLengthSupport.go': 'protocol/cjt188/cjt188pack/FrameLengthSupport.go',
  'protocol/cjt188/cjt188pack/ManagerRealtimeSupport.go': 'protocol/cjt188/cjt188pack/RegisterTransportSupport.go',
  'protocol/cjt188/ManagerRealtimeSupport.go': 'protocol/cjt188/Cjt188GatherSupport.go',
  'protocol/common/ManagerRealtimeSupport.go': 'protocol/common/RealtimeDataSupport.go',
  'protocol/common/Iec104InterfaceSupport.go': 'protocol/common/HistoryBufferSupport.go',
  'protocol/dlt645/ManagerRealtimeSupport.go': 'protocol/dlt645/Dlt645GatherSupport.go',
  'protocol/gb28281Client/ManagerRealtimeSupport.go': 'protocol/gb28281Client/ClientSessionSupport.go',
  'protocol/gb28281Client/internal/alarm/ManagerRealtimeSupport.go': 'protocol/gb28281Client/internal/alarm/AlarmNotificationSupport.go',
  'protocol/gb28281Client/internal/streams/packet/ManagerRealtimeSupport.go': 'protocol/gb28281Client/internal/streams/packet/PsDataSupport.go',
  'protocol/gb28281Client/internal/useragent/ManagerRealtimeSupport.go': 'protocol/gb28281Client/internal/useragent/MobilePositionSupport.go',
  'protocol/gb28281Client/internal/useragent/UserAgentTimeoutSupport.go': 'protocol/gb28281Client/internal/useragent/UserAgentTimeoutSupport.go',
  'protocol/gb28281Server/device/ManagerRealtimeSupport.go': 'protocol/gb28281Server/device/DeviceChannelSupport.go',
  'protocol/gb28281Server/PtzControlSupport.go': 'protocol/gb28281Server/PtzControlSupport.go',
  'protocol/gb28281Server/media/ManagerRealtimeSupport.go': 'protocol/gb28281Server/media/MediaBufferSupport.go',
  'protocol/gb28281Server/Iec104InterfaceSupport.go': 'protocol/gb28281Server/AnalysisPositionSupport.go',
  'protocol/gb28281Server/record/ManagerRealtimeSupport.go': 'protocol/gb28281Server/record/RecordingIndexSupport.go',
  'protocol/gb28281Server/server/ManagerRealtimeSupport.go': 'protocol/gb28281Server/server/ServerSessionSupport.go',
  'protocol/gb28281Server/server/Iec104InterfaceSupport.go': 'protocol/gb28281Server/server/SdpInfoSupport.go',
  'protocol/gb28281Server/server/RecordPullSupport.go': 'protocol/gb28281Server/server/RecordPullSupport.go',
  'protocol/gb28281Server/sip/ManagerRealtimeSupport.go': 'protocol/gb28281Server/sip/SipTransportSupport.go',
  'protocol/iec61850/ManagerRealtimeSupport.go': 'protocol/iec61850/Iec61850DataSupport.go',
  'protocol/modbus/ManagerRealtimeSupport.go': 'protocol/modbus/ModbusDeviceSupport.go',
  'protocol/mqtt/ManagerRealtimeSupport.go': 'protocol/mqtt/MqttDataSupport.go',
  'protocol/mqtt/UserAgentTimeoutSupport.go': 'protocol/mqtt/MqttNumberFormatSupport.go',
  'protocol/netnode/ManagerRealtimeSupport.go': 'protocol/netnode/NetNodeSyncSupport.go',
  'protocol/opcua/ManagerRealtimeSupport.go': 'protocol/opcua/OpcuaDataSupport.go',
  'protocol/plugs/ManagerRealtimeSupport.go': 'protocol/plugs/PluginHostSupport.go',
  'protocol/sl651/Iec104InterfaceSupport.go': 'protocol/sl651/Sl651SerialSupport.go',
  'protocol/snmp/ManagerRealtimeSupport.go': 'protocol/snmp/SnmpSetSupport.go',
  'protocol/videoServer/ManagerRealtimeSupport.go': 'protocol/videoServer/VideoServerStatusSupport.go',
  'protocol/videoServer/localcamera/LocalCameraCaptureSupport_other.go': 'protocol/videoServer/localcamera/LocalCameraCaptureSupport_other.go',
  'protocol/videoanalysis/ManagerRealtimeSupport.go': 'protocol/videoanalysis/VideoAnalysisPipelineSupport.go',
  'protocol/websocket/ManagerRealtimeSupport.go': 'protocol/websocket/WebsocketConsumerSupport.go',
  'recipe/ProtocolTypeAliases.go': 'recipe/RecipeExecutionTypes.go',
  'redundancy/Iec104InterfaceSupport.go': 'redundancy/RedundancyTakeoverSupport.go',
  'reporting/external/Iec104InterfaceSupport.go': 'reporting/external/ExternalQuerySupport.go',
  'reporting/Iec104InterfaceSupport.go': 'reporting/DatasetProviderSupport.go',
  'reporting/runtime/Iec104InterfaceSupport.go': 'reporting/runtime/RuntimeExportSupport.go',
  'task/ISMScript/ManagerRealtimeSupport.go': 'task/ISMScript/ScriptRunSupport.go',
  'task/ISMScript/func/ManagerRealtimeSupport.go': 'task/ISMScript/func/DeviceStatusValueSupport.go',
  'task/ISMScript/Iec104InterfaceSupport.go': 'task/ISMScript/ScriptExecSupport.go',
  'task/RealData/ManagerRealtimeSupport.go': 'task/RealData/RealDataBatchSupport.go',
  'task/ManagerRealtimeSupport.go': 'task/TaskBootstrapSupport.go',
  'task/historydata/Iec104InterfaceSupport.go': 'task/historydata/HistoryTableSupport.go',
  'task/staticData/ManagerRealtimeSupport.go': 'task/staticData/StaticModelPushSupport.go',
  'utils/SSE/Iec104InterfaceSupport.go': 'utils/SSE/SseBroadcastSupport.go'
};

function computeBackendMapping() {
  const files = walk(BACKEND_SRC).filter((f) => f.endsWith('.go'));
  const map = new Map();
  for (const abs of files) {
    const rel = path.relative(BACKEND_SRC, abs).split(path.sep).join('/');
    const base = path.basename(rel);
    const nextRel = BACKEND_SEMANTIC_FILENAMES[rel] || path.join(path.dirname(rel), goPascalBase(base)).split(path.sep).join('/');
    if (nextRel !== rel) map.set(rel, nextRel);
  }
  // collision in same dir (case-insensitive safe)
  const seen = new Map();
  for (const [oldRel, newRel] of map) {
    const key = newRel.toLowerCase();
    if (seen.has(key)) {
      console.error(`backend collision: ${seen.get(key)} and ${oldRel} -> ${newRel}`);
      process.exit(1);
    }
    seen.set(key, oldRel);
  }
  for (const [oldRel, newRel] of map) {
    const targetAbs = path.join(BACKEND_SRC, newRel);
    if (fs.existsSync(targetAbs) && oldRel.toLowerCase() !== newRel.toLowerCase()) {
      const existingOld = [...map.entries()].find(([o]) => o.toLowerCase() === newRel.toLowerCase());
      if (!existingOld) {
        console.error(`backend target exists: ${oldRel} -> ${newRel}`);
        process.exit(1);
      }
    }
  }
  return map;
}

function applyFrontendRename(map) {
  // update path references before moving files so relative resolution is still based on old disk layout
  const srcFiles = walk(FRONTEND_SRC).filter((f) => /\.(vue|js|json)$/.test(f));
  const oldToNew = map;
  const resolveSpec = (fromFile, spec) => {
    if (!spec.startsWith('@/') && !spec.startsWith('.')) return null;
    let base;
    if (spec.startsWith('@/')) base = path.join(FRONTEND_SRC, spec.slice(2));
    else base = path.resolve(path.dirname(fromFile), spec);
    const candidates = [
      [base, ''],
      [base + '.js', '.js'],
      [base + '.vue', '.vue'],
      [base + '.json', '.json'],
      [path.join(base, 'index.js'), ''],
      [path.join(base, 'index.vue'), '.vue']
    ];
    for (const [candidate, kind] of candidates) {
      if (fs.existsSync(candidate) && fs.statSync(candidate).isFile()) {
        const rel = path.relative(FRONTEND_SRC, candidate).split(path.sep).join('/');
        if (!oldToNew.has(rel)) return null;
        const newRel = oldToNew.get(rel);
        const newBase = path.join(FRONTEND_SRC, newRel);
        let prefix = spec.startsWith('@/') ? '@/': path.relative(path.dirname(fromFile), path.dirname(newBase)).split(path.sep).join('/');
        if (spec.startsWith('@/')) prefix = '@/';
        else prefix = prefix === '' ? './' : './' + prefix + '/';
        // preserve extension if original spec had one or target is vue; strip .js for explicit barrel imports
        const newExt = path.extname(newRel);
        if (newExt === '.js') {
          let rewritten = (prefix + path.basename(newRel)).replace(/\.js$/, '');
          if (spec.startsWith('@/')) rewritten = '@/' + newRel.replace(/\.js$/, '');
          else rewritten = './' + path.relative(path.dirname(fromFile), newBase).split(path.sep).join('/').replace(/\.js$/, '');
          return rewritten;
        }
        if (spec.startsWith('@/')) return '@/' + newRel;
        return './' + path.relative(path.dirname(fromFile), newBase).split(path.sep).join('/');
      }
    }
    return null;
  };
  let changedImports = 0;
  for (const file of srcFiles) {
    let text = fs.readFileSync(file, 'utf8');
    let next = text.replace(/(from\s+|import\s*\(\s*|require\s*\(\s*)(["'])([^"']+)\2/g, (m, lead, q, spec) => {
      const rewritten = resolveSpec(file, spec);
      if (!rewritten) return m;
      changedImports++;
      return `${lead}${q}${rewritten}${q}`;
    });
    if (next !== text) fs.writeFileSync(file, next);
  }
  // update explicit path mentions in scripts / tests / tools
  const relMap = [...map.entries()];
  const roots = [
    path.join(ROOT, 'frontend/scripts'),
    path.join(ROOT, 'frontend/tests'),
    path.join(ROOT, 'tools/reverse')
  ];
  for (const root of roots) {
    for (const f of walk(root).filter((p) => /\.(js|py|sh|json)$/.test(p))) {
      let text = fs.readFileSync(f, 'utf8');
      const before = text;
      for (const [oldRel, newRel] of relMap) {
        if (text.includes(oldRel)) text = text.split(oldRel).join(newRel);
        const oldBase = path.basename(oldRel);
        const newBase = path.basename(newRel);
        // only replace basename in quotes when old basename is distinctive enough
        if (oldBase !== newBase && oldBase.length > 5) {
          const re = new RegExp(`(["'\\/])${oldBase.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')}(["'\\n])`, 'g');
          // don't mass rewrite .vue basenames in docs text; targeted path refs are covered by oldRel
        }
      }
      if (text !== before) fs.writeFileSync(f, text);
    }
  }
  // update active ledgers
  const jsonTargets = [
    'docs/analysis/recovered-components.json',
    'docs/analysis/frontend-modules.json',
    'docs/analysis/parity/component-module-map.json',
    'docs/analysis/parity/route-component-map.json',
    'docs/analysis/parity/style-rule-map.json',
    'docs/analysis/restore-inventory.json',
    'docs/analysis/file-map.json',
    'docs/analysis/view-domain-map.json',
    'docs/analysis/restore-baseline.json'
  ];
  const absMap = new Map();
  for (const [oldRel, newRel] of relMap) {
    absMap.set(path.join(FRONTEND_SRC, oldRel).split(path.sep).join('/'), path.join(FRONTEND_SRC, newRel).split(path.sep).join('/'));
  }
  for (const relTarget of jsonTargets) {
    const target = path.join(ROOT, relTarget);
    if (!fs.existsSync(target)) continue;
    let text = fs.readFileSync(target, 'utf8');
    const before = text;
    // absolute paths (manifest uses /Users/... or repo-relative)
    for (const [oldAbs, newAbs] of absMap) {
      if (text.includes(oldAbs)) text = text.split(oldAbs).join(newAbs);
    }
    // source-relative paths used by frontend-modules.json etc.
    for (const [oldRel, newRel] of relMap) {
      const oldQuoted = `"${oldRel}"`;
      const newQuoted = `"${newRel}"`;
      if (text.includes(oldQuoted)) text = text.split(oldQuoted).join(newQuoted);
    }
    if (text !== before) fs.writeFileSync(target, text);
  }
  // ledger of frontend file rename
  const ledgerPath = path.join(ROOT, 'docs/analysis/frontend-file-rename-ledger.json');
  const ledger = {
    convention: 'PascalCase files under frontend/src; directories unchanged',
    entries: [...map.entries()].map(([oldPath, newPath]) => ({ oldPath, newPath, reason: 'PascalCase code filename' }))
  };
  fs.writeFileSync(ledgerPath, JSON.stringify(ledger, null, 2) + '\n');
  // move files (two-step for case-only renames on case-insensitive filesystems)
  for (const [oldRel, newRel] of map) {
    const oldAbs = path.join(FRONTEND_SRC, oldRel);
    const newAbs = path.join(FRONTEND_SRC, newRel);
    fs.mkdirSync(path.dirname(newAbs), { recursive: true });
    if (oldAbs.toLowerCase() === newAbs.toLowerCase() && oldAbs !== newAbs) {
      const tmpAbs = oldAbs + '.pascal-rename-tmp';
      try {
        execFileSync('git', ['mv', oldAbs, tmpAbs], { cwd: ROOT, stdio: 'pipe' });
        execFileSync('git', ['mv', tmpAbs, newAbs], { cwd: ROOT, stdio: 'pipe' });
      } catch (_) {
        fs.renameSync(oldAbs, tmpAbs);
        fs.renameSync(tmpAbs, newAbs);
      }
      continue;
    }
    try {
      execFileSync('git', ['mv', oldAbs, newAbs], { cwd: ROOT, stdio: 'pipe' });
    } catch (_) {
      fs.renameSync(oldAbs, newAbs);
    }
  }
  return { renamed: map.size, changedImports };
}

function applyBackendRename(map) {
  const relMap = [...map.entries()];
  const roots = [
    path.join(ROOT, 'backend/src'),
    path.join(ROOT, 'backend/tools'),
    path.join(ROOT, 'tools/reverse')
  ];
  for (const root of roots) {
    if (!fs.existsSync(root)) continue;
    for (const f of walk(root).filter((p) => /\.(go|js|py|sh|json|md)$/.test(p))) {
      let text = fs.readFileSync(f, 'utf8');
      const before = text;
      for (const [oldRel, newRel] of relMap) {
        if (text.includes(oldRel)) text = text.split(oldRel).join(newRel);
        const oldName = path.basename(oldRel);
        const newName = path.basename(newRel);
        if (oldName !== newName && oldName.length > 5) {
          // replace exact filename references (e.g. compare_backend_symbols / audits)
          text = text.split(oldName).join(newName);
        }
      }
      if (text !== before) fs.writeFileSync(f, text);
    }
  }
  // active backend ledgers: replace filenames/paths
  const jsonTargets = [
    'docs/analysis/current-baseline/backend-symbol-gap.json',
    'docs/analysis/controller-layer-audit.json',
    'docs/analysis/controller-data-access.json',
    'docs/analysis/dependency-map.json',
    'docs/analysis/alignment-traceability.json',
    'docs/analysis/alignment-traceability-summary.json',
    'docs/analysis/alignment-baseline.json',
    'docs/analysis/binary-surface-align.json'
  ];
  for (const relTarget of jsonTargets) {
    const target = path.join(ROOT, relTarget);
    if (!fs.existsSync(target)) continue;
    let text = fs.readFileSync(target, 'utf8');
    const before = text;
    for (const [oldRel, newRel] of relMap) {
      for (const variantOld of [oldRel, 'backend/src/' + oldRel, '../' + oldRel]) {
        if (text.includes(variantOld)) text = text.split(variantOld).join(variantOld.replace(oldRel, newRel));
      }
      const oldName = path.basename(oldRel);
      const newName = path.basename(newRel);
      if (oldName !== newName) {
        // update decl_file / file fields
        text = text.split(`"${oldName}"`).join(`"${newName}"`);
        text = text.split(`"${oldRel}"`).join(`"${newRel}"`);
      }
    }
    if (text !== before) fs.writeFileSync(target, text);
  }
  const ledgerPath = path.join(ROOT, 'docs/analysis/backend-file-rename-ledger.json');
  const ledger = {
    convention: 'PascalCase Go filenames; Go _test/_GOOS/_GOARCH/_stub suffixes preserved; package dirs/import paths unchanged',
    entries: relMap.map(([oldPath, newPath]) => ({ oldPath, newPath, reason: 'PascalCase Go filename' }))
  };
  fs.writeFileSync(ledgerPath, JSON.stringify(ledger, null, 2) + '\n');
  for (const [oldRel, newRel] of relMap) {
    const oldAbs = path.join(BACKEND_SRC, oldRel);
    const newAbs = path.join(BACKEND_SRC, newRel);
    fs.mkdirSync(path.dirname(newAbs), { recursive: true });
    if (oldAbs.toLowerCase() === newAbs.toLowerCase() && oldAbs !== newAbs) {
      const tmpAbs = oldAbs + '.pascal-rename-tmp';
      try {
        execFileSync('git', ['mv', oldAbs, tmpAbs], { cwd: ROOT, stdio: 'pipe' });
        execFileSync('git', ['mv', tmpAbs, newAbs], { cwd: ROOT, stdio: 'pipe' });
      } catch (_) {
        fs.renameSync(oldAbs, tmpAbs);
        fs.renameSync(tmpAbs, newAbs);
      }
      continue;
    }
    try {
      execFileSync('git', ['mv', oldAbs, newAbs], { cwd: ROOT, stdio: 'pipe' });
    } catch (_) {
      fs.renameSync(oldAbs, newAbs);
    }
  }
  return { renamed: map.size };
}

function main() {
  const plans = {};
  if (!ONLY_BACKEND) plans.frontend = computeFrontendMapping();
  if (!ONLY_FRONTEND) plans.backend = computeBackendMapping();
  const report = {};
  for (const [key, map] of Object.entries(plans)) {
    report[key] = map.size;
    console.log(`[rename-files] ${key}: ${map.size} files`);
    if (!APPLY) {
      for (const [o, n] of [...map.entries()].slice(0, key === 'frontend' ? 12 : 12)) console.log(`  ${o} -> ${n}`);
      continue;
    }
    if (key === 'frontend') report.frontendChangedImports = applyFrontendRename(map).changedImports;
    else report.backendRenamed = applyBackendRename(map).renamed;
  }
  if (APPLY) {
    fs.writeFileSync(path.join(ROOT, 'docs/analysis/file-rename-summary.json'), JSON.stringify(report, null, 2) + '\n');
    console.log('[rename-files] applied', report);
  }
}
main();
