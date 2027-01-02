#!/usr/bin/env node
/**
 * Migrate legacy Ant Design Vue 1.x named table cell slots
 *   <template #Name="slotScope, slotData, slotPosition, slotMeta">...</template>
 * to Ant Design Vue 4 unified #bodyCell slot:
 *   <template #bodyCell="{ column, record, index, text }">
 *     <template v-if="cellSlot(column) === 'Name'">...</template>
 *   </template>
 *
 * Only direct <template #slot> children of <a-table> are migrated.
 * Non-cell table slots (headerCell, bodyCell, filterDropdown, filterIcon, ...)
 * are left untouched.
 */
import fs from 'node:fs';
import path from 'node:path';
import { parse } from '@vue/compiler-dom';

const root = path.resolve(process.cwd(), 'src');
const dryRun = process.argv.includes('--dry-run');

const TABLE_LEVEL_SLOTS = new Set([
  'headerCell',
  'bodyCell',
  'filterDropdown',
  'filterIcon',
  'emptyText',
  'summary',
  'expandedRowRender',
  'customFilterDropdown',
  'title',
  'footer',
  'expandIcon',
  'rowExpandIcon',
]);

function walk(node, fn) {
  if (!node || typeof node !== 'object') return;
  if (node.type === 1) fn(node);
  for (const child of node.children || []) walk(child, fn);
}

function getSlotProp(el) {
  for (const prop of el.props || []) {
    if (prop.type === 7 && prop.name === 'slot') {
      return prop;
    }
  }
  return null;
}

function collectVueFiles(dir, out = []) {
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) collectVueFiles(full, out);
    else if (entry.name.endsWith('.vue')) out.push(full);
  }
  return out;
}

function lineIndentAt(src, offset) {
  const lineStart = src.lastIndexOf('\n', offset - 1) + 1;
  const m = src.slice(lineStart, offset).match(/^[ \t]*/);
  return m ? m[0] : '';
}

function transformContent(content) {
  return content
    .replace(/\bslotMeta\b/g, 'column')
    .replace(/\bslotPosition\b/g, 'index')
    .replace(/\bslotData\b/g, 'record')
    .replace(/\bslotScope\b/g, 'text');
}

function conditionFor(slotName) {
  const n = JSON.stringify(slotName);
  return `(column.scopedSlots && column.scopedSlots.customRender === ${n}) || column.key === ${n} || column.dataIndex === ${n} || column.slotName === ${n}`;
}

let totalFiles = 0;
let totalTables = 0;
let totalSlots = 0;

for (const file of collectVueFiles(root)) {
  const src = fs.readFileSync(file, 'utf8');
  if (!src.includes('slotScope') && !src.includes('slotData')) continue;

  const ast = parse(src, { comments: true });
  const tables = [];
  walk(ast, (el) => {
    if (el.tag === 'a-table') tables.push(el);
  });
  if (!tables.length) continue;

  const edits = [];
  let fileTables = 0;
  let fileSlots = 0;

  for (const table of tables) {
    const directSlots = [];
    let bodyCell = null;
    for (const child of table.children || []) {
      if (child.type !== 1 || child.tag !== 'template') continue;
      const slotProp = getSlotProp(child);
      if (!slotProp || !slotProp.arg) continue;
      const name = typeof slotProp.arg.content === 'string' ? slotProp.arg.content : null;
      if (!name) continue;
      if (name === 'bodyCell') bodyCell = child;
      else if (!TABLE_LEVEL_SLOTS.has(name)) directSlots.push({ node: child, name, slotProp });
    }
    if (!directSlots.length) continue;

    const converted = directSlots.map(({ node, name }) => {
      const openEnd = node.loc.start.offset + (src.slice(node.loc.start.offset).match(/^<template[^>]*>/) || [''])[0].length;
      const closeStart = node.loc.end.offset - '</template>'.length;
      const rawContent = src.slice(openEnd, closeStart);
      return { node, name, content: transformContent(rawContent) };
    });

    fileTables++;
    fileSlots += converted.length;
    let blocksText = '';
    for (const { name, content } of converted) {
      blocksText += `\n          <template v-if="${conditionFor(name).replace(/"/g, '&quot;')}">${content}          </template>`;
    }

    if (bodyCell) {
      const openTag = (src.slice(bodyCell.loc.start.offset).match(/^<template[^>]*>/) || [''])[0];
      const closeStart = bodyCell.loc.end.offset - '</template>'.length;
      const exp = getSlotProp(bodyCell)?.exp?.content || '';
      const required = ['column', 'record', 'index', 'text'];
      const missing = required.filter((v) => !new RegExp(`\\b${v}\\b`).test(exp));
      const trimmed = exp.trim();
      let updatedOpenTag = openTag;
      if (missing.length && /^\{[\s\S]*\}$/.test(trimmed)) {
        const inner = trimmed.slice(1, -1).trim();
        const nextExp = `{ ${inner}${inner ? ', ' : ''}${missing.join(', ')} }`;
        updatedOpenTag = `<template #bodyCell="${nextExp}">`;
      }
      const bodyInner = src.slice(bodyCell.loc.start.offset + openTag.length, closeStart);
      edits.push({ start: bodyCell.loc.start.offset, end: closeStart, text: updatedOpenTag + bodyInner + blocksText + '\n        ' });
      for (const { node } of converted) {
        edits.push({ start: node.loc.start.offset, end: node.loc.end.offset, text: '' });
      }
    } else {
      const first = converted[0].node;
      const indent = lineIndentAt(src, first.loc.start.offset);
      const body = `<template #bodyCell="{ column, record, index, text }">${blocksText}\n${indent}</template>`;
      edits.push({ start: first.loc.start.offset, end: first.loc.end.offset, text: body });
      for (let i = 1; i < converted.length; i++) {
        const node = converted[i].node;
        edits.push({ start: node.loc.start.offset, end: node.loc.end.offset, text: '' });
      }
    }
  }

  if (!edits.length) continue;
  totalFiles++;
  totalTables += fileTables;
  totalSlots += fileSlots;

  edits.sort((a, b) => b.start - a.start);
  let out = src;
  for (const edit of edits) {
    out = out.slice(0, edit.start) + edit.text + out.slice(edit.end);
  }
  if (!dryRun) fs.writeFileSync(file, out);
}

console.log(`${dryRun ? '[dry-run] ' : ''}migrated ${totalSlots} legacy table slots across ${totalTables} tables in ${totalFiles} files`);
