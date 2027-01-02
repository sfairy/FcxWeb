#!/usr/bin/env node
/**
 * 将演示站 2D / 3D 编辑器样式（chunk-7bfa97bb.css / chunk-e65136da.css）去 scoped data-v 后
 * 归集到本地样式文件，并用根类包裹防止泄漏：
 *  - src/styles/views/device/DisplayEditor.css     根类 .ism-editor-page
 *  - src/styles/views/device/Display3DEditor.css   根类 .ism-3d-editor
 */
import fs from "node:fs";
import path from "node:path";
import { execFileSync } from "node:child_process";
import { fileURLToPath } from "node:url";

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "../..");
const CACHE_DIR = path.join(ROOT, ".cache/alignment");
const STYLE_DIR = path.join(ROOT, "FcxWeb/frontend/src/styles/views/device");
const DEMO = process.env.DEMO_BASE || "http://demo.ismctl.cn:8081";
const PROXY = process.env.DEMO_PROXY || "http://127.0.0.1:33211";

fs.mkdirSync(CACHE_DIR, { recursive: true });

function curl(url) {
  for (const args of [
    ["-s", "-m", "25", "-f", url],
    ["-s", "-m", "25", "-f", "-x", PROXY, url]
  ]) {
    try {
      return execFileSync("curl", args, { encoding: "utf8", maxBuffer: 128 * 1024 * 1024 });
    } catch {
      /* next */
    }
  }
  return "";
}

function loadCss(name, urls, localFallback) {
  const cached = path.join(CACHE_DIR, name);
  if (fs.existsSync(cached) && fs.statSync(cached).size > 1000) return fs.readFileSync(cached, "utf8");
  if (localFallback && fs.existsSync(localFallback)) {
    const text = fs.readFileSync(localFallback, "utf8");
    if (text.length > 1000) {
      fs.writeFileSync(cached, text);
      return text;
    }
  }
  for (const url of urls) {
    const text = curl(url);
    if (text.length > 1000) {
      fs.writeFileSync(cached, text);
      return text;
    }
  }
  return "";
}

/** 解析顶层规则并递归 @media，返回 CSS 文本。 */
function transformCss(css, scope, replacements = []) {
  const cleaned = css
    .replace(/\[data-v-[0-9a-f]+\]/g, "")
    .replace(/\/\*[\s\S]*?\*\//g, "")
    .replace(/@charset[^;]+;/g, "");
  let out = "";
  let i = 0;
  while (i < cleaned.length) {
    const brace = cleaned.indexOf("{", i);
    if (brace < 0) {
      out += cleaned.slice(i);
      break;
    }
    const header = cleaned.slice(i, brace).trim();
    // find matching close
    let depth = 0;
    let j = brace;
    for (; j < cleaned.length; j++) {
      if (cleaned[j] === "{") depth++;
      else if (cleaned[j] === "}") {
        depth--;
        if (depth === 0) break;
      }
    }
    const body = cleaned.slice(brace + 1, j);
    if (header.startsWith("@media") || header.startsWith("@supports")) {
      out += `${header}{${transformCss(body, scope, replacements)}}`;
    } else if (header.startsWith("@keyframes") || header.startsWith("@-webkit-keyframes") || header.startsWith("@font-face")) {
      out += `${header}{${body}}`;
    } else if (header.startsWith("@")) {
      out += `${header}{${body}}`;
    } else {
      const selectors = splitSelectors(header)
        .map((sel) => {
          let s = sel.trim();
          if (!s) return "";
          for (const [from, to] of replacements) s = s.split(from).join(to);
          if (s === ":root" || s === "html" || s === "body") return scope;
          if (s.startsWith(scope)) return s;
          return `${scope} ${s}`;
        })
        .filter(Boolean);
      if (selectors.length) out += `${selectors.join(",")}{${body}}`;
    }
    i = j + 1;
  }
  return out;
}

function splitSelectors(header) {
  const list = [];
  let cur = "";
  let depth = 0;
  for (const ch of header) {
    if (ch === "(" || ch === "[") depth++;
    else if (ch === ")" || ch === "]") depth--;
    if (ch === "," && depth === 0) {
      list.push(cur);
      cur = "";
    } else cur += ch;
  }
  if (cur.trim()) list.push(cur);
  return list;
}

const css2d = loadCss(
  "chunk-7bfa97bb.css",
  [`${DEMO}/static/css/chunk-7bfa97bb.cbe12929.css`, `${DEMO}/static/css/chunk-7bfa97bb.css`],
  "/tmp/ed2d.css"
);
const css3d = loadCss(
  "chunk-e65136da.css",
  [`${DEMO}/static/css/chunk-e65136da.856ed34f.css`, `${DEMO}/static/css/chunk-e65136da.css`],
  "/tmp/ed3d.css"
);

const header2d = `/* 由 scripts/alignment/port-editor-styles.mjs 从演示站 chunk-7bfa97bb.cbe12929.css 自动归集；根类 .ism-editor-page 防泄漏。请勿手工加入 de-* 旧样式。 */\n`;
const header3d = `/* 由 scripts/alignment/port-editor-styles.mjs 从演示站 chunk-e65136da.856ed34f.css 自动归集；根类 .ism-3d-editor 防泄漏。请勿手工加入 d3e-* 旧样式。 */\n`;

const extra2d = `
/* ==== 本地对齐补充：演示站 AntD 组件已替换为原生控件，保留同名结构与交互态 ==== */
.ism-editor-page{position:fixed;inset:0;z-index:1200;background:#fff;color:#333;font-family:"Microsoft YaHei",-apple-system,BlinkMacSystemFont,"Segoe UI",sans-serif;font-size:13px;display:flex;flex-direction:column;overflow:hidden}
.ism-editor-page .ism-editor-main-layout{flex:1;min-height:0;overflow:hidden}
.ism-editor-page .editor-toolbox-card,.ism-editor-page .editor-properties-card{height:100%;background:#fff;border:0;border-radius:0}
.ism-editor-page .editor-toolbox-card>.ant-card-head,.ism-editor-page .editor-properties-card>.ant-card-head{display:flex;align-items:center;justify-content:space-between;min-height:40px;padding:0 12px;border-bottom:1px solid #f0f0f0;font-weight:500}
.ism-editor-page .editor-toolbox-card>.ant-card-body,.ism-editor-page .editor-properties-card>.ant-card-body{padding:0;height:calc(100% - 41px);overflow:hidden}
.ism-editor-page .panel-header-action{display:inline-flex;align-items:center;gap:6px}
.ism-editor-page .panel-header-toggle{width:24px;height:24px;display:inline-flex;align-items:center;justify-content:center;border:0;background:transparent;cursor:pointer;color:#666;border-radius:4px}
.ism-editor-page .panel-header-toggle:hover{background:#f0f0f0;color:#1677ff}
.ism-editor-page .ism-editor-toolbox-layout{display:flex;height:100%}
.ism-editor-page .editor-toolbox-rail{width:44px;flex:0 0 44px;background:#fafafa;border-right:1px solid #f0f0f0;overflow:hidden}
.ism-editor-page .editor-toolbox-menu{list-style:none;margin:0;padding:4px 0;display:flex;flex-direction:column;align-items:center;gap:2px}
.ism-editor-page .editor-toolbox-menu li{width:36px;height:36px;display:flex;align-items:center;justify-content:center;border-radius:6px;cursor:pointer;color:#555;transition:all .15s}
.ism-editor-page .editor-toolbox-menu li:hover{background:#e9f1ff;color:#1677ff}
.ism-editor-page .editor-toolbox-menu li.active{background:#e6f4ff;color:#1677ff}
.ism-editor-page .ism-editor-toolbox-content{flex:1;min-width:0;height:100%;overflow:hidden;display:flex;flex-direction:column}
.ism-editor-page .graph-container{position:relative;flex:1;min-height:0;overflow:hidden;background:#f5f6f8}
.ism-editor-page .toolbar-content{display:flex;align-items:center;flex-wrap:nowrap;overflow-x:auto;gap:2px;padding:2px 6px}
.ism-editor-page .toolbar-group{display:flex;align-items:center;padding:0 4px;border-right:1px solid #f0f0f0;height:32px}
.ism-editor-page .toolbar-group:last-child{border-right:0}
.ism-editor-page .toolbar-btn{display:inline-flex;align-items:center;justify-content:center;min-width:30px;height:30px;padding:0 5px;border:0;background:transparent;border-radius:4px;cursor:pointer;color:#333;font-size:13px}
.ism-editor-page .toolbar-btn:hover{background:#f0f5ff;color:#1677ff}
.ism-editor-page .toolbar-btn:disabled{opacity:.35;cursor:not-allowed}
.ism-editor-page .toolbar-btn.active{background:#e6f4ff;color:#1677ff}
.ism-editor-page .toolbar-btn .anticon{font-size:18px}
.ism-editor-page .toolbar-zoom-select{width:72px;height:26px;border:1px solid #d9d9d9;border-radius:4px;background:#fff;font-size:12px;outline:none}
.ism-editor-page .editor-properties-card .editor-properties-content{height:100%;overflow-y:auto;padding:8px}
.ism-editor-page .ism-properties-tabs .ant-tabs-bar{display:flex;gap:2px;border-bottom:1px solid #f0f0f0}
.ism-editor-page .ism-properties-tabs .ant-tabs-tab{flex:1;text-align:center;padding:7px 4px;cursor:pointer;border-bottom:2px solid transparent;font-size:13px;color:#555;white-space:nowrap}
.ism-editor-page .ism-properties-tabs .ant-tabs-tab.active{color:#1677ff;border-bottom-color:#1677ff}
.ism-editor-page .form-row{display:flex;align-items:center;margin-bottom:8px;gap:8px}
.ism-editor-page .form-row>label{flex:0 0 96px;text-align:right;color:#555;font-size:12px;line-height:30px}
.ism-editor-page .form-row>.form-control{flex:1;min-width:0;display:flex;align-items:center;gap:6px}
.ism-editor-page .form-control input[type="text"],.ism-editor-page .form-control input[type="number"],.ism-editor-page .form-control select,.ism-editor-page .form-control textarea{width:100%;min-height:28px;height:28px;padding:2px 8px;border:1px solid #d9d9d9;border-radius:4px;font-size:12px;color:#333;background:#fff;outline:none;box-sizing:border-box}
.ism-editor-page .form-control textarea{height:auto;min-height:64px;resize:vertical;padding:6px 8px}
.ism-editor-page .form-control input[type="color"]{width:34px;height:28px;padding:1px;border:1px solid #d9d9d9;border-radius:4px;background:#fff;cursor:pointer}
.ism-editor-page .form-control input:focus,.ism-editor-page .form-control select:focus,.ism-editor-page .form-control textarea:focus{border-color:#1677ff;box-shadow:0 0 0 2px rgba(22,119,255,.12)}
.ism-editor-page .panel-section-title{font-size:13px;font-weight:600;color:#222;margin:10px 0 8px;padding-left:8px;border-left:3px solid #1677ff;line-height:16px}
.ism-editor-page .btn{border:1px solid #d9d9d9;background:#fff;border-radius:4px;height:28px;padding:0 10px;font-size:12px;cursor:pointer;color:#333;display:inline-flex;align-items:center;justify-content:center;gap:4px}
.ism-editor-page .btn:hover{border-color:#1677ff;color:#1677ff}
.ism-editor-page .btn.primary{background:#1677ff;border-color:#1677ff;color:#fff}
.ism-editor-page .btn.primary:hover{background:#4096ff;color:#fff}
.ism-editor-page .btn.danger{color:#ff4d4f;border-color:#ffa39e}
.ism-editor-page .btn.small{height:24px;padding:0 7px;font-size:12px}
.ism-editor-page .btn:disabled{opacity:.45;cursor:not-allowed}
.ism-editor-page .modal-mask{position:fixed;inset:0;z-index:1500;background:rgba(0,0,0,.45);display:flex;align-items:flex-start;justify-content:center;padding-top:6vh}
.ism-editor-page .modal-box{background:#fff;border-radius:8px;box-shadow:0 8px 32px rgba(0,0,0,.18);max-height:84vh;display:flex;flex-direction:column;overflow:hidden}
.ism-editor-page .modal-head{display:flex;align-items:center;justify-content:space-between;padding:12px 16px;border-bottom:1px solid #f0f0f0;font-weight:600;font-size:14px}
.ism-editor-page .modal-body{padding:14px 16px;overflow:auto;flex:1}
.ism-editor-page .modal-foot{padding:10px 16px;border-top:1px solid #f0f0f0;display:flex;justify-content:flex-end;gap:8px}
.ism-editor-page .modal-close{border:0;background:transparent;font-size:18px;cursor:pointer;color:#888;line-height:1}
.ism-editor-page .ism-toolbox{height:100%;overflow-y:auto;padding:6px}
.ism-editor-page .ism-toolbox .toolbox-overview{display:flex;justify-content:space-between;padding:4px 6px 8px;color:#888;font-size:12px}
.ism-editor-page .toolbox-panel{border:1px solid #f0f0f0;border-radius:4px;margin-bottom:6px;overflow:hidden;background:#fff}
.ism-editor-page .toolbox-panel-header{display:flex;align-items:center;justify-content:space-between;padding:8px 10px;cursor:pointer;user-select:none;background:#fafafa;font-weight:500}
.ism-editor-page .toolbox-panel-header .count{color:#999;font-size:12px;font-weight:400}
.ism-editor-page .toolbox-panel-items{display:flex;flex-wrap:wrap;gap:4px;padding:6px}
.ism-editor-page .toolbox-item{width:72px;padding:6px 2px;border:1px solid transparent;border-radius:4px;display:flex;flex-direction:column;align-items:center;gap:4px;cursor:pointer;background:transparent;font-size:11px;color:#444;text-align:center}
.ism-editor-page .toolbox-item:hover{border-color:#91caff;background:#f0f7ff;color:#1677ff}
.ism-editor-page .toolbox-item .thumb{width:40px;height:40px;display:flex;align-items:center;justify-content:center;font-size:22px;color:#4b6a8f;overflow:hidden}
.ism-editor-page .toolbox-item .thumb svg{width:36px;height:36px}
.ism-editor-page .toolbox-item-text{width:100%;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.ism-editor-page .resource-page-list{height:100%;overflow-y:auto;padding:8px}
.ism-editor-page .resource-page-item{display:flex;align-items:center;gap:6px;padding:7px 8px;border-radius:4px;cursor:pointer;font-size:13px;margin-bottom:2px}
.ism-editor-page .resource-page-item:hover{background:#f5f7fa}
.ism-editor-page .resource-page-item.active{background:#e6f4ff;color:#1677ff}
.ism-editor-page .resource-page-item .page-actions{margin-left:auto;display:flex;gap:2px}
.ism-editor-page .resource-page-item .page-actions button{border:0;background:transparent;cursor:pointer;color:#888;padding:2px;font-size:12px}
.ism-editor-page .resource-page-item .page-actions button:hover{color:#1677ff}
.ism-editor-page .resource-badge{font-size:10px;padding:0 4px;border-radius:3px;background:#e6f4ff;color:#1677ff;line-height:16px}
.ism-editor-page .canvas-ruler-h{position:absolute;left:24px;right:0;top:0;height:24px;background:#fafafa;border-bottom:1px solid #e8e8e8;z-index:20;overflow:hidden;pointer-events:none}
.ism-editor-page .canvas-ruler-v{position:absolute;left:0;top:24px;bottom:0;width:24px;background:#fafafa;border-right:1px solid #e8e8e8;z-index:20;overflow:hidden;pointer-events:none}
.ism-editor-page .canvas-ruler-corner{position:absolute;left:0;top:0;width:24px;height:24px;background:#f0f0f0;border-right:1px solid #e8e8e8;border-bottom:1px solid #e8e8e8;z-index:21}
.ism-editor-page .canvas-stage-wrap{position:absolute;left:24px;top:24px;right:0;bottom:0;overflow:auto;background:#eef0f3}
.ism-editor-page .canvas-stage{position:absolute;transform-origin:0 0;box-shadow:0 2px 16px rgba(0,0,0,.15);background:#fff}
.ism-editor-page .canvas-grid{position:absolute;inset:0;pointer-events:none}
.ism-editor-page .canvas-node{position:absolute;box-sizing:border-box;user-select:none}
.ism-editor-page .canvas-node.locked{cursor:not-allowed}
.ism-editor-page .canvas-node.selected{outline:1px solid #1677ff}
.ism-editor-page .canvas-node .node-inner{width:100%;height:100%;position:relative;overflow:hidden;box-sizing:border-box}
.ism-editor-page .canvas-node .node-handle{position:absolute;width:8px;height:8px;background:#fff;border:1px solid #1677ff;border-radius:1px;z-index:99}
.ism-editor-page .canvas-node .handle-nw{left:-4px;top:-4px;cursor:nwse-resize}
.ism-editor-page .canvas-node .handle-ne{right:-4px;top:-4px;cursor:nesw-resize}
.ism-editor-page .canvas-node .handle-sw{left:-4px;bottom:-4px;cursor:nesw-resize}
.ism-editor-page .canvas-node .handle-se{right:-4px;bottom:-4px;cursor:nwse-resize}
.ism-editor-page .canvas-node .handle-rot{left:50%;top:-24px;margin-left:-4px;border-radius:50%;cursor:grab}
.ism-editor-page .canvas-node .node-toolbar{position:absolute;top:-30px;left:0;display:flex;gap:2px;background:#fff;border:1px solid #d9d9d9;border-radius:4px;padding:2px;z-index:100;box-shadow:0 2px 8px rgba(0,0,0,.12)}
.ism-editor-page .canvas-node .node-toolbar button{border:0;background:transparent;cursor:pointer;padding:2px 5px;font-size:12px;color:#555}
.ism-editor-page .canvas-node .node-toolbar button:hover{background:#f0f5ff;color:#1677ff}
.ism-editor-page .canvas-mask{position:absolute;border:1px solid #1677ff;background:rgba(22,119,255,.08);pointer-events:none;z-index:50}
.ism-editor-page .canvas-guide{position:absolute;background:#ff4d4f;z-index:60;pointer-events:none}
.ism-editor-page .minimap-container{position:absolute;right:12px;bottom:12px;width:180px;height:120px;background:rgba(255,255,255,.92);border:1px solid #d9d9d9;border-radius:4px;z-index:30;overflow:hidden;box-shadow:0 2px 8px rgba(0,0,0,.12)}
.ism-editor-page .minimap-viewport{position:absolute;border:1px solid #1677ff;background:rgba(22,119,255,.08)}
.ism-editor-page .context-menu{position:fixed;z-index:2000;background:#fff;border-radius:6px;box-shadow:0 4px 20px rgba(0,0,0,.16);padding:4px 0;min-width:180px;max-height:70vh;overflow-y:auto;font-size:13px}
.ism-editor-page .context-menu .menu-item{display:flex;align-items:center;justify-content:space-between;padding:6px 14px;cursor:pointer;white-space:nowrap}
.ism-editor-page .context-menu .menu-item:hover{background:#f0f5ff;color:#1677ff}
.ism-editor-page .context-menu .menu-divider{height:1px;background:#f0f0f0;margin:4px 0}
.ism-editor-page .ai-image-list{display:flex;flex-wrap:wrap;gap:8px}
.ism-editor-page .ai-image-item{position:relative;width:88px;height:88px;border:1px solid #d9d9d9;border-radius:6px;overflow:hidden}
.ism-editor-page .ai-image-item img{width:100%;height:100%;object-fit:cover}
.ism-editor-page .ai-image-remove{position:absolute;right:2px;top:2px;width:18px;height:18px;border-radius:50%;border:0;background:rgba(0,0,0,.6);color:#fff;cursor:pointer;line-height:18px;font-size:12px}
.ism-editor-page .ai-image-add{width:88px;height:88px;border:1px dashed #d9d9d9;border-radius:6px;display:flex;flex-direction:column;align-items:center;justify-content:center;cursor:pointer;color:#888;font-size:12px}
.ism-editor-page .ai-image-add:hover{border-color:#1677ff;color:#1677ff}
.ism-editor-page .template-grid{display:grid;grid-template-columns:repeat(3,1fr);gap:12px}
.ism-editor-page .template-card{border:1px solid #e8e8e8;border-radius:8px;overflow:hidden;cursor:pointer;transition:all .15s}
.ism-editor-page .template-card:hover,.ism-editor-page .template-card.selected{border-color:#1677ff;box-shadow:0 2px 12px rgba(22,119,255,.18)}
.ism-editor-page .template-preview{height:110px;background:linear-gradient(135deg,#0b1e3a,#123a66);color:#7fd7ff;display:flex;align-items:center;justify-content:center;font-size:14px;font-weight:600;letter-spacing:1px}
.ism-editor-page .template-info{padding:8px 10px}
.ism-editor-page .template-info .name{font-weight:600;font-size:13px;margin-bottom:2px}
.ism-editor-page .template-info .desc{font-size:11px;color:#888;line-height:1.5;height:32px;overflow:hidden}
.ism-editor-page .code-editor{width:100%;min-height:320px;font-family:Menlo,Consolas,monospace;font-size:12px;border:1px solid #d9d9d9;border-radius:4px;padding:8px;box-sizing:border-box;resize:vertical;outline:none}
.ism-editor-page .data-table{width:100%;border-collapse:collapse;font-size:12px}
.ism-editor-page .data-table th,.ism-editor-page .data-table td{border:1px solid #f0f0f0;padding:5px 8px;text-align:left}
.ism-editor-page .data-table th{background:#fafafa;font-weight:500}
.ism-editor-page .empty-tip{padding:24px;text-align:center;color:#999;font-size:13px}
.ism-editor-page .diag-grid{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:6px 10px}
.ism-editor-page .diag-grid label{display:flex;align-items:center;gap:6px;font-size:12px;color:#555}
.ism-editor-page .diy-field{border:1px dashed #e8e8e8;border-radius:6px;padding:6px 8px;margin-bottom:8px}
.ism-editor-page .diy-field .diy-name{font-size:12px;color:#555;margin-bottom:4px}
.ism-editor-page .prop-empty{padding:30px 12px;text-align:center;color:#999;font-size:13px}
`;

const extra3d = `
/* ==== 本地对齐补充：演示站 AntD 控件已替换为原生控件，保留同名结构与交互态 ==== */
.ism-3d-editor{position:fixed;inset:0;z-index:1200;display:flex;flex-direction:column;background:#f0f2f5;color:#222;font-family:"Microsoft YaHei",-apple-system,BlinkMacSystemFont,"Segoe UI",sans-serif;font-size:13px;overflow:hidden;outline:none}
.ism-3d-editor .editor-header{height:48px;background:#fff;display:flex;align-items:center;padding:0 12px;gap:8px;border-bottom:1px solid #e8e8e8;z-index:100;flex-shrink:0}
.ism-3d-editor .editor-page-bar{height:42px;background:#fff;border-bottom:1px solid #e8e8e8;display:flex;align-items:center;padding:0 12px;gap:8px;flex-shrink:0;z-index:90}
.ism-3d-editor .editor-body{flex:1;min-height:0;display:flex;position:relative;overflow:hidden}
.ism-3d-editor .editor-left-panels{width:300px;flex-shrink:0;background:#fff;border-right:1px solid #e8e8e8;display:flex;flex-direction:column;position:relative;z-index:20;transition:width .2s}
.ism-3d-editor .editor-left-panels.collapsed{width:0;overflow:hidden}
.ism-3d-editor .editor-right-panels{width:340px;flex-shrink:0;background:#fff;border-left:1px solid #e8e8e8;display:flex;flex-direction:column;position:relative;z-index:20;overflow-y:auto}
.ism-3d-editor .editor-canvas-container{flex:1;min-width:0;position:relative;background:#1b2430;overflow:hidden}
.ism-3d-editor .editor-canvas-container canvas{display:block;width:100%;height:100%}
.ism-3d-editor .toolbar-btn{display:inline-flex;align-items:center;justify-content:center;gap:4px;height:30px;min-width:30px;padding:0 8px;border:0;border-radius:4px;background:transparent;cursor:pointer;color:#333;font-size:12px;white-space:nowrap}
.ism-3d-editor .toolbar-btn:hover{background:#f0f5ff;color:#1677ff}
.ism-3d-editor .toolbar-btn.active{background:#e6f4ff;color:#1677ff}
.ism-3d-editor .toolbar-btn:disabled{opacity:.35;cursor:not-allowed}
.ism-3d-editor .toolbar-divider{width:1px;height:22px;background:#e8e8e8;margin:0 4px}
.ism-3d-editor .page-select{height:28px;min-width:160px;width:220px;border:1px solid #d9d9d9;border-radius:4px;padding:0 8px;font-size:12px;outline:none;background:#fff}
.ism-3d-editor .panel-tabs{display:flex;border-bottom:1px solid #f0f0f0;flex-shrink:0}
.ism-3d-editor .panel-tabs button{flex:1;border:0;background:transparent;padding:9px 4px;cursor:pointer;font-size:12px;color:#555;border-bottom:2px solid transparent}
.ism-3d-editor .panel-tabs button.active{color:#1677ff;border-bottom-color:#1677ff;font-weight:500}
.ism-3d-editor .component-tab-layout{flex:1;min-height:0;display:flex}
.ism-3d-editor .component-side-nav{width:74px;flex-shrink:0;border-right:1px solid #f0f0f0;overflow-y:auto;padding:4px}
.ism-3d-editor .component-side-nav-item{padding:8px 4px;font-size:12px;text-align:center;border-radius:4px;cursor:pointer;color:#555;margin-bottom:2px;line-height:1.35}
.ism-3d-editor .component-side-nav-item:hover{background:#f5f7fa}
.ism-3d-editor .component-side-nav-item.active{background:#e6f4ff;color:#1677ff}
.ism-3d-editor .component-main-pane{flex:1;min-width:0;display:flex;flex-direction:column}
.ism-3d-editor .component-search{padding:8px}
.ism-3d-editor .component-search input{width:100%;height:30px;border:1px solid #d9d9d9;border-radius:4px;padding:0 8px;font-size:12px;outline:none;box-sizing:border-box}
.ism-3d-editor .component-side-list{flex:1;overflow-y:auto;padding:0 8px 12px}
.ism-3d-editor .component-library-group{margin-bottom:8px}
.ism-3d-editor .group-title{display:flex;align-items:center;justify-content:space-between;font-size:12px;font-weight:500;padding:6px 2px;cursor:pointer;color:#333}
.ism-3d-editor .component-grid{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:6px}
.ism-3d-editor .component-item{border:1px solid #f0f0f0;border-radius:6px;padding:6px 2px;display:flex;flex-direction:column;align-items:center;gap:3px;cursor:pointer;background:#fff;font-size:11px;color:#444;text-align:center}
.ism-3d-editor .component-item:hover{border-color:#91caff;background:#f0f7ff;color:#1677ff}
.ism-3d-editor .component-item .comp-icon{font-size:18px;line-height:22px}
.ism-3d-editor .scene-tree-item{display:flex;align-items:center;gap:6px;padding:5px 8px;font-size:12px;cursor:pointer;border-radius:4px}
.ism-3d-editor .scene-tree-item:hover{background:#f5f7fa}
.ism-3d-editor .scene-tree-item.selected{background:#e6f4ff;color:#1677ff}
.ism-3d-editor .properties-tabs{display:flex;border-bottom:1px solid #f0f0f0;position:sticky;top:0;background:#fff;z-index:5;overflow-x:auto}
.ism-3d-editor .properties-tabs button{flex:1;min-width:48px;border:0;background:transparent;padding:9px 2px;font-size:12px;cursor:pointer;color:#555;border-bottom:2px solid transparent;white-space:nowrap}
.ism-3d-editor .properties-tabs button.active{color:#1677ff;border-bottom-color:#1677ff;font-weight:500}
.ism-3d-editor .prop-body{padding:10px;overflow-y:auto}
.ism-3d-editor .prop-section{margin-bottom:12px;border-bottom:1px solid #f5f5f5;padding-bottom:10px}
.ism-3d-editor .prop-section-title{font-size:12px;font-weight:600;color:#333;margin-bottom:8px;padding-left:6px;border-left:3px solid #1677ff;line-height:14px}
.ism-3d-editor .prop-row{display:flex;align-items:center;gap:8px;margin-bottom:7px}
.ism-3d-editor .prop-row>label{flex:0 0 88px;font-size:12px;color:#555;text-align:right}
.ism-3d-editor .prop-row>.prop-control{flex:1;min-width:0;display:flex;align-items:center;gap:4px}
.ism-3d-editor .prop-control input[type="text"],.ism-3d-editor .prop-control input[type="number"],.ism-3d-editor .prop-control select,.ism-3d-editor .prop-control textarea{width:100%;height:27px;border:1px solid #d9d9d9;border-radius:4px;padding:0 6px;font-size:12px;outline:none;box-sizing:border-box;background:#fff}
.ism-3d-editor .prop-control textarea{height:auto;min-height:56px;padding:5px 6px;resize:vertical}
.ism-3d-editor .prop-control input[type="color"]{width:32px;height:27px;padding:1px;border:1px solid #d9d9d9;border-radius:4px;background:#fff;cursor:pointer}
.ism-3d-editor .prop-control input[type="range"]{flex:1}
.ism-3d-editor .prop-control .range-val{flex:0 0 38px;font-size:11px;color:#666;text-align:right}
.ism-3d-editor .btn{border:1px solid #d9d9d9;background:#fff;border-radius:4px;height:28px;padding:0 10px;font-size:12px;cursor:pointer;color:#333;display:inline-flex;align-items:center;justify-content:center;gap:4px}
.ism-3d-editor .btn:hover{border-color:#1677ff;color:#1677ff}
.ism-3d-editor .btn.primary{background:#1677ff;border-color:#1677ff;color:#fff}
.ism-3d-editor .btn.small{height:24px;padding:0 7px;font-size:12px}
.ism-3d-editor .btn.danger{color:#ff4d4f;border-color:#ffa39e}
.ism-3d-editor .btn:disabled{opacity:.45;cursor:not-allowed}
.ism-3d-editor .dropdown-card{position:absolute;top:56px;z-index:70;background:#fff;border:1px solid #e8e8e8;border-radius:8px;box-shadow:0 6px 24px rgba(0,0,0,.16);max-height:76vh;overflow:auto}
.ism-3d-editor .scene-settings-tabs{display:flex;border-bottom:1px solid #f0f0f0;padding:0 8px}
.ism-3d-editor .scene-settings-tabs button{border:0;background:transparent;padding:9px 10px;font-size:12px;cursor:pointer;color:#555;border-bottom:2px solid transparent}
.ism-3d-editor .scene-settings-tabs button.active{color:#1677ff;border-bottom-color:#1677ff}
.ism-3d-editor .inspect-grid{display:grid;grid-template-columns:repeat(2,1fr);gap:8px}
.ism-3d-editor .inspect-card{border:1px solid #f0f0f0;border-radius:6px;padding:8px}
.ism-3d-editor .inspect-card .num{font-size:18px;font-weight:600;color:#1677ff}
.ism-3d-editor .inspect-card .label{font-size:11px;color:#888}
.ism-3d-editor .camera-row{display:flex;align-items:center;gap:4px;padding:6px;border:1px solid #f0f0f0;border-radius:4px;margin-bottom:6px}
.ism-3d-editor .camera-row.active{border-color:#1677ff;background:#f0f7ff}
.ism-3d-editor .template-grid{display:grid;grid-template-columns:repeat(3,1fr);gap:10px}
.ism-3d-editor .template-card{border:1px solid #e8e8e8;border-radius:8px;overflow:hidden;cursor:pointer}
.ism-3d-editor .template-card:hover,.ism-3d-editor .template-card.selected{border-color:#1677ff;box-shadow:0 2px 12px rgba(22,119,255,.18)}
.ism-3d-editor .template-preview{height:84px;background:linear-gradient(135deg,#080e1a,#1a2a3a);color:#7fd7ff;display:flex;align-items:center;justify-content:center;font-size:13px;font-weight:600}
.ism-3d-editor .template-info{padding:6px 8px;font-size:11px}
.ism-3d-editor .template-info .name{font-weight:600;font-size:12px;margin-bottom:2px}
.ism-3d-editor .modal-mask{position:fixed;inset:0;z-index:1500;background:rgba(0,0,0,.45);display:flex;align-items:flex-start;justify-content:center;padding-top:6vh}
.ism-3d-editor .modal-box{background:#fff;border-radius:8px;box-shadow:0 8px 32px rgba(0,0,0,.2);max-height:84vh;display:flex;flex-direction:column;overflow:hidden}
.ism-3d-editor .modal-head{display:flex;align-items:center;justify-content:space-between;padding:12px 16px;border-bottom:1px solid #f0f0f0;font-weight:600;font-size:14px}
.ism-3d-editor .modal-body{padding:14px 16px;overflow:auto;flex:1}
.ism-3d-editor .modal-foot{padding:10px 16px;border-top:1px solid #f0f0f0;display:flex;justify-content:flex-end;gap:8px}
.ism-3d-editor .modal-close{border:0;background:transparent;font-size:18px;cursor:pointer;color:#888}
.ism-3d-editor .empty-tip{padding:24px;text-align:center;color:#999;font-size:12px}
.ism-3d-editor .action-card{border:1px solid #f0f0f0;border-radius:6px;padding:8px;margin-bottom:8px;background:#fafafa}
.ism-3d-editor .action-card-head{display:flex;align-items:center;justify-content:space-between;margin-bottom:6px;font-size:12px;font-weight:500}
.ism-3d-editor .action-delete{border:0;background:transparent;color:#ff4d4f;cursor:pointer;font-size:12px}
.ism-3d-editor .editor-hidden-file-input{display:none}
.ism-3d-editor .panel-collapse-btn{position:absolute;top:50%;width:14px;height:44px;margin-top:-22px;background:#fff;border:1px solid #e8e8e8;cursor:pointer;z-index:30;display:flex;align-items:center;justify-content:center;font-size:10px;color:#888;padding:0}
.ism-3d-editor .left-collapse-btn{left:300px;border-left:0;border-radius:0 4px 4px 0}
.ism-3d-editor .right-collapse-btn{right:340px;border-right:0;border-radius:4px 0 0 4px}
.ism-3d-editor .canvas-overlay-hint{position:absolute;left:12px;bottom:12px;color:#cfd8e3;font-size:11px;background:rgba(0,0,0,.35);padding:4px 8px;border-radius:4px;pointer-events:none}
.ism-3d-editor .canvas-toolbar{position:absolute;left:12px;top:12px;display:flex;gap:4px;background:rgba(255,255,255,.92);padding:4px;border-radius:6px;box-shadow:0 2px 8px rgba(0,0,0,.12)}
.ism-3d-editor .axis-indicator{position:absolute;right:12px;bottom:12px;color:#cfd8e3;font-size:11px;background:rgba(0,0,0,.35);padding:4px 8px;border-radius:4px;pointer-events:none}
.ism-3d-editor .props-empty{padding:28px 12px;text-align:center;color:#999;font-size:12px}
`;

fs.writeFileSync(
  path.join(STYLE_DIR, "DisplayEditor.css"),
  header2d + transformCss(css2d, ".ism-editor-page") + "\n" + extra2d
);
fs.writeFileSync(
  path.join(STYLE_DIR, "Display3DEditor.css"),
  header3d +
    transformCss(css3d, ".ism-3d-editor", [
      [".ism-3d-editor .ism-3d-editor", ".ism-3d-editor"],
      ["[class*=ant-]", "[class*=ant-]"]
    ]) +
    "\n" +
    extra3d
);

console.log(
  JSON.stringify(
    {
      wrote: [
        "FcxWeb/frontend/src/styles/views/device/DisplayEditor.css",
        "FcxWeb/frontend/src/styles/views/device/Display3DEditor.css"
      ],
      css2dBytes: css2d.length,
      css3dBytes: css3d.length
    },
    null,
    2
  )
);
