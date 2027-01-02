#!/usr/bin/env bun
// Inject editor.auto.* i18n entries collected by extract-hardcoded-i18n.mjs into Zh.ts / En.ts / Hk.ts,
// and backfill English translations for previously untranslated editor.auto entries using
// scripts/alignment/editor-i18n-dict.json (zh -> { en, hk }).
import { readFile, writeFile } from "node:fs/promises";
import { existsSync } from "node:fs";
import path from "node:path";

const ROOT = process.cwd();
const LOCALES = ["Zh", "En", "Hk"];
const NEW_FILE = path.join(ROOT, ".cache/alignment/editor-i18n-new.json");
const DICT_FILE = path.join(ROOT, "scripts/alignment/editor-i18n-dict.json");

function findAutoBlock(raw) {
  const marker = '"auto": {';
  const start = raw.indexOf(marker);
  if (start < 0) throw new Error("editor.auto block not found");
  const open = raw.indexOf("{", start);
  let depth = 0, close = -1;
  for (let i = open; i < raw.length; i++) {
    const ch = raw[i];
    if (ch === '"') {
      i++;
      while (i < raw.length) {
        if (raw[i] === "\\") { i += 2; continue; }
        if (raw[i] === '"') break;
        i++;
      }
      continue;
    }
    if (ch === "{") depth++;
    else if (ch === "}") { depth--; if (depth === 0) { close = i; break; } }
  }
  if (close < 0) throw new Error("unbalanced editor.auto block");
  return { open, close };
}

function parseEntries(blockBody) {
  const out = {};
  const re = /"([A-Za-z][A-Za-z0-9]*)":\s*"((?:[^"\\]|\\.)*)"/g;
  let m;
  while ((m = re.exec(blockBody))) out[m[1]] = JSON.parse(`"${m[2]}"`);
  return out;
}

const dict = JSON.parse(await readFile(DICT_FILE, "utf8"));
const newEntries = existsSync(NEW_FILE) ? JSON.parse(await readFile(NEW_FILE, "utf8")) : {};

const files = {};
for (const lang of LOCALES) {
  const file = path.join(ROOT, `FcxWeb/frontend/src/locales/${lang}.ts`);
  const raw = await readFile(file, "utf8");
  const { open, close } = findAutoBlock(raw);
  files[lang] = { file, raw, open, close, entries: parseEntries(raw.slice(open + 1, close)) };
}

const zhAll = { ...files.Zh.entries, ...newEntries };
const missingTrans = [];
const stats = { zhTotal: 0, enUpdated: 0, hkAdded: 0, newKeys: 0, missingDict: 0 };

for (const lang of LOCALES) {
  const { file, raw, open, close, entries } = files[lang];
  const merged = {};
  // Keep original order: existing keys first, then newly extracted keys.
  for (const key of Object.keys(entries)) merged[key] = entries[key];
  for (const key of Object.keys(newEntries)) {
    if (key in merged) continue;
    const zh = newEntries[key];
    stats.newKeys++;
    if (lang === "Zh") merged[key] = zh;
    else if (lang === "En") {
      const desired = dict[zh]?.en;
      if (desired !== undefined) merged[key] = desired;
      else { missingTrans.push({ lang, key, zh }); merged[key] = zh; }
    } else {
      const desired = dict[zh]?.hk;
      if (desired !== undefined) merged[key] = desired;
      else { missingTrans.push({ lang, key, zh }); merged[key] = zh; }
    }
  }
  // Backfill / refresh En from dictionary and Zh source.
  if (lang === "En") {
    for (const key of Object.keys(merged)) {
      const zh = zhAll[key];
      if (!zh) continue;
      const row = dict[zh];
      if (row && row.en !== undefined && merged[key] !== row.en) { merged[key] = row.en; stats.enUpdated++; }
      else if (!row && /[\u4e00-\u9fff]/.test(merged[key])) stats.missingDict++;
    }
  }
  if (lang === "Hk") {
    for (const key of Object.keys(merged)) {
      const zh = zhAll[key];
      if (!zh) continue;
      if (!merged[key] || merged[key] !== zh) continue;
      const row = dict[zh];
      if (row?.hk !== undefined) { merged[key] = row.hk; stats.hkAdded++; }
    }
  }
  const lines = Object.entries(merged).map(([key, value]) => `      ${JSON.stringify(key)}: ${JSON.stringify(value)}`);
  const body = `{\n${lines.join(",\n")}\n    }`;
  const output = raw.slice(0, open) + body + raw.slice(close + 1);
  await writeFile(file, output);
  stats.zhTotal = Object.keys(merged).length;
}

console.log(JSON.stringify({
  stats,
  zhKeys: Object.keys(zhAll).length,
  missingTrans: missingTrans.slice(0, 20),
  missingDictCount: stats.missingDict
}, null, 2));
