#!/usr/bin/env bun
// Validate HK locale key parity with Zh.ts and En.ts and check business locale contract.
import zh from "../../FcxWeb/frontend/src/locales/Zh.ts";
import en from "../../FcxWeb/frontend/src/locales/En.ts";
import hk from "../../FcxWeb/frontend/src/locales/Hk.ts";

function flatten(obj, prefix = "", out = []) {
  if (!obj || typeof obj !== "object" || Array.isArray(obj)) { out.push(prefix); return out; }
  for (const [k, v] of Object.entries(obj)) {
    const next = prefix ? `${prefix}.${k}` : k;
    if (v && typeof v === "object" && !Array.isArray(v)) flatten(v, next, out);
    else out.push(next);
  }
  return out;
}

const zhKeys = new Set(flatten(zh));
const enKeys = new Set(flatten(en));
const hkKeys = new Set(flatten(hk));
const missing = [...zhKeys].filter((k) => !hkKeys.has(k) || !enKeys.has(k));
const extra = [...hkKeys].filter((k) => !zhKeys.has(k));
const enMissing = [...zhKeys].filter((k) => !enKeys.has(k));
console.log(JSON.stringify({ zh: zhKeys.size, en: enKeys.size, hk: hkKeys.size, missing, extra, enMissing }, null, 2));
if (missing.length || extra.length || enMissing.length) process.exit(1);
