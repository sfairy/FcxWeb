#!/usr/bin/env bun
// Extract hardcoded Chinese from Vue SFC templates (editor / editor2d) into i18n keys.
// Template text -> {{ $t('editor.auto.<hash>') }}; static attributes -> :attr="$t('...')".
import { readdir, readFile, writeFile } from "node:fs/promises";
import path from "node:path";
import crypto from "node:crypto";
import { parse } from "@vue/compiler-sfc";
const NodeTypes = { TEXT: 2, INTERPOLATION: 5, ATTRIBUTE: 6 };

const roots = process.argv.slice(2).filter((a) => !a.startsWith("--"));
const dirs = roots.length ? roots : [
  "FcxWeb/frontend/src/views/device/editor",
  "FcxWeb/frontend/src/views/device/editor2d",
  "FcxWeb/frontend/src/views/device/editor3d"
];
const ATTR_NAMES = new Set(["placeholder", "title", "label", "ok-text", "cancel-text", "message", "description", "tooltip", "help", "empty-text", "tip", "text"]);
const HAN = /[\u3400-\u9fff]/;

async function walk(dir, out = []) {
  let entries = [];
  try { entries = await readdir(dir, { withFileTypes: true }); } catch { return out; }
  for (const e of entries) {
    const full = path.join(dir, e.name);
    if (e.isDirectory()) await walk(full, out);
    else if (e.name.endsWith(".vue")) out.push(full);
  }
  return out;
}

function slug(text) {
  return crypto.createHash("sha1").update(text).digest("hex").slice(0, 10);
}

const entries = {};
const files = [];
for (const dir of dirs) await walk(dir, files);
let changedFiles = 0;
for (const file of files) {
  const source = await readFile(file, "utf8");
  if (!HAN.test(source)) continue;
  let descriptor;
  try { descriptor = parse(source, { filename: file }).descriptor; } catch { continue; }
  if (!descriptor.template?.ast) continue;
  const templateOffset = descriptor.template.loc.start.offset;
  const edits = [];
  const seen = new Set();
  function register(text) {
    const clean = text.replace(/\s+/g, " ").trim();
    const key = `editor.auto.${slug(clean)}`;
    if (!entries[key]) entries[key] = { zh: clean, en: translateLoose(clean) };
    return key;
  }
  function walkNode(node) {
    if (!node || typeof node !== "object") return;
    if (node.type === NodeTypes.TEXT) {
      if (HAN.test(node.content || "")) {
        const key = register(node.content);
        const start = node.loc.start.offset;
        const end = node.loc.end.offset;
        const src = source.slice(start, end);
        if (!seen.has(start) && src.trim() === node.content.trim()) {
          seen.add(start);
          edits.push({ start, end, text: `{{ $t('${key}') }}` });
        }
      }
    } else if (node.type === NodeTypes.INTERPOLATION) {
      // skip interpolations
    }
    if (node.props?.length) {
      for (const prop of node.props) {
        if (prop.type === NodeTypes.ATTRIBUTE && prop.value && HAN.test(prop.value.content || "")) {
          const name = prop.name;
          if (!ATTR_NAMES.has(name)) continue;
          const key = register(prop.value.content);
          const start = prop.loc.start.offset;
          const end = prop.loc.end.offset;
          if (!seen.has(start)) {
            seen.add(start);
            edits.push({ start, end, text: `:${name}="$t('${key}')"` });
          }
        }
      }
    }
    if (Array.isArray(node.children)) node.children.forEach(walkNode);
    if (Array.isArray(node.branches)) node.branches.forEach((b) => walkNode(b));
  }
  walkNode(descriptor.template.ast);
  if (!edits.length) continue;
  edits.sort((a, b) => b.start - a.start);
  let output = source;
  for (const edit of edits) output = output.slice(0, edit.start) + edit.text + output.slice(edit.end);
  await writeFile(file, output);
  changedFiles++;
}
await writeFile("/tmp/editor-auto-i18n.json", JSON.stringify(entries, null, 2));
console.log(JSON.stringify({ changedFiles, entries: Object.keys(entries).length }, null, 2));

function translateLoose(text) {
  const map = [
    ["确定", "OK"], ["取消", "Cancel"], ["保存", "Save"], ["删除", "Delete"], ["新增", "Add"], ["添加", "Add"],
    ["编辑", "Edit"], ["复制", "Copy"], ["粘贴", "Paste"], ["撤销", "Undo"], ["重做", "Redo"], ["重置", "Reset"],
    ["关闭", "Close"], ["确认", "Confirm"], ["应用", "Apply"], ["搜索", "Search"], ["选择", "Select"],
    ["设备", "Device"], ["数据", "Data"], ["宽度", "Width"], ["高度", "Height"], ["位置", "Position"],
    ["颜色", "Color"], ["背景", "Background"], ["边框", "Border"], ["字体", "Font"], ["字号", "Font Size"],
    ["对齐", "Align"], ["透明度", "Opacity"], ["旋转", "Rotate"], ["动画", "Animation"], ["绑定", "Bind"],
    ["名称", "Name"], ["标题", "Title"], ["内容", "Content"], ["样式", "Style"], ["属性", "Properties"],
    ["图库", "Gallery"], ["模板", "Template"], ["图层", "Layer"], ["页面", "Page"], ["组件", "Component"],
    ["暂无", "None"], ["时间", "Time"], ["类型", "Type"], ["状态", "Status"], ["操作", "Action"]
  ];
  let out = text;
  for (const [zh, en] of map) out = out.replaceAll(zh, en + " ");
  if (HAN.test(out)) return text; // keep original when untranslated tokens remain
  return out.replace(/\s+/g, " ").trim();
}
