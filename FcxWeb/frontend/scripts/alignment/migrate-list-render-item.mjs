#!/usr/bin/env node
/**
 * Migrate legacy Ant Design Vue 1.x a-list renderItem slots
 *   <template #renderItem="slotScope, slotData"> ... </template>
 * to Ant Design Vue 4 renderItem slot props shape:
 *   <template #renderItem="{ item, index }"> ... </template>
 *
 * In AntD Vue 4, renderItem is called with a single object `{ item, index }`.
 */
import fs from 'node:fs';
import path from 'node:path';
import { parse } from '@vue/compiler-dom';

const root = path.resolve(process.cwd(), 'src');
const dryRun = process.argv.includes('--dry-run');

function walk(node, fn) {
  if (!node || typeof node !== 'object') return;
  if (node.type === 1) fn(node);
  for (const child of node.children || []) walk(child, fn);
}

function getSlotProp(el) {
  for (const prop of el.props || []) {
    if (prop.type === 7 && prop.name === 'slot') return prop;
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

let filesChanged = 0;
let slotsChanged = 0;

for (const file of collectVueFiles(root)) {
  const src = fs.readFileSync(file, 'utf8');
  if (!src.includes('slotScope')) continue;
  const ast = parse(src, { comments: true });
  const lists = [];
  walk(ast, (el) => {
    if (el.tag === 'a-list') lists.push(el);
  });
  if (!lists.length) continue;

  const edits = [];
  for (const list of lists) {
    for (const child of list.children || []) {
      if (child.type !== 1 || child.tag !== 'template') continue;
      const slotProp = getSlotProp(child);
      if (!slotProp || slotProp.arg?.content !== 'renderItem') continue;
      const openTag = (src.slice(child.loc.start.offset).match(/^<template[^>]*>/) || [''])[0];
      if (!/slotScope\s*,\s*slotData/.test(openTag)) continue;
      const closeStart = child.loc.end.offset - '</template>'.length;
      let content = src.slice(child.loc.start.offset + openTag.length, closeStart);
      content = content
        .replace(/\bslotScope\b/g, 'item')
        .replace(/\bslotData\b/g, 'index');
      edits.push({
        start: child.loc.start.offset,
        end: child.loc.end.offset,
        text: `<template #renderItem="{ item, index }">${content}</template>`,
      });
      slotsChanged++;
    }
  }
  if (!edits.length) continue;
  filesChanged++;
  edits.sort((a, b) => b.start - a.start);
  let out = src;
  for (const edit of edits) out = out.slice(0, edit.start) + edit.text + out.slice(edit.end);
  if (!dryRun) fs.writeFileSync(file, out);
}

console.log(`${dryRun ? '[dry-run] ' : ''}migrated ${slotsChanged} renderItem slots in ${filesChanged} files`);
