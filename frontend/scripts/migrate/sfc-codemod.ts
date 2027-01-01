import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { parse as parseSfc } from "vue/compiler-sfc";
import { parse as parseTemplate } from "@vue/compiler-dom";
import { parse, parseExpression } from "@babel/parser";
import generate from "@babel/generator";
import traverse from "@babel/traverse";
import * as t from "@babel/types";

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "../..");
const SRC = path.join(ROOT, "src");

const LOG: string[] = [];
function warn(file: string, msg: string) {
  LOG.push(`[WARN] ${path.relative(ROOT, file)}: ${msg}`);
}

interface Edit {
  start: number;
  end: number;
  text: string;
  order?: number;
}

function applyEdits(text: string, edits: Edit[]): string {
  const sorted = [...edits].sort((a, b) => {
    if (b.start !== a.start) return b.start - a.start;
    return (b.order ?? 0) - (a.order ?? 0);
  });
  let out = text;
  for (const e of sorted) {
    out = out.slice(0, e.start) + e.text + out.slice(e.end);
  }
  return out;
}

function gen(node: any): string {
  return generate(node, { retainLines: false }).code;
}

function exprCode(node: any): string {
  return gen(node);
}

// ---------- Template codemod ----------

const ICON_TAG = "AppIcon";

interface TemplateResult {
  template: string;
  initialValues: Record<string, Record<string, string>>;
  formsUsed: Set<string>;
  refNames: Set<string>;
  filtersUsed: Set<string>;
}

const V_MODEL_MAP: Record<string, string> = {
  "a-switch": "checked",
  "a-checkbox": "checked",
  "a-radio": "checked",
  "a-tabs": "activeKey",
  "a-collapse": "activeKey",
  "a-tree": "selectedKeys",
  "a-layout-sider": "collapsed",
  "a-modal": "open",
  "a-drawer": "open",
  "a-upload": "fileList",
  "a-transfer": "targetKeys",
  "a-date-picker": "value",
  "a-range-picker": "value",
  "a-month-picker": "value",
  "a-week-picker": "value",
  "a-quarter-picker": "value",
  "a-time-picker": "value",
  "a-input": "value",
  "a-input-password": "value",
  "a-textarea": "value",
  "a-input-number": "value",
  "a-select": "value",
  "a-tree-select": "value",
  "a-cascader": "value",
  "a-radio-group": "value",
  "a-checkbox-group": "value",
  "a-slider": "value",
  "a-auto-complete": "value",
  "a-mentions": "value"
};

function collectTagEnd(src: string, start: number): number {
  let quote: string | null = null;
  for (let i = start; i < src.length; i += 1) {
    const ch = src[i];
    if (quote) {
      if (ch === quote) quote = null;
      continue;
    }
    if (ch === '"' || ch === "'") {
      quote = ch;
      continue;
    }
    if (ch === ">") return i;
  }
  return -1;
}

function transformTemplate(rawTemplate: string, file: string): TemplateResult {
  const result: TemplateResult = {
    template: rawTemplate,
    initialValues: {},
    formsUsed: new Set(),
    refNames: new Set(),
    filtersUsed: new Set()
  };
  let ast: any;
  try {
    ast = parseTemplate(rawTemplate);
  } catch (err) {
    warn(file, `template parse failed: ${String(err)}`);
    return result;
  }
  const edits: Edit[] = [];
  const decoratorInitial = new Map<string, Map<string, string>>();

  function attrSpan(attr: any): { start: number; end: number } {
    return { start: attr.loc.start.offset, end: attr.loc.end.offset };
  }

  function attrText(attr: any): string {
    return rawTemplate.slice(attr.loc.start.offset, attr.loc.end.offset);
  }

  function getAttr(el: any, name: string): any {
    return el.props.find((p: any) => p.type === 6 && p.name === name);
  }

  function getDir(el: any, rawName: string): any {
    return el.props.find((p: any) => p.type === 7 && p.rawName === rawName);
  }

  function parseDecorator(expr: string): { key: string; rules: string; initial?: string; valuePropName?: string } | null {
    try {
      const node: any = parseExpression(expr, { plugins: ["typescript"] });
      if (node.type !== "ArrayExpression" || !node.elements.length) return null;
      const first = node.elements[0];
      if (!first || first.type !== "StringLiteral") return null;
      const key = first.value;
      let rules = "";
      let initial: string | undefined;
      let valuePropName: string | undefined;
      const second = node.elements[1];
      if (second && second.type === "ObjectExpression") {
        for (const prop of second.properties) {
          if (prop.type !== "ObjectProperty") continue;
          const propName = prop.key.type === "Identifier" ? prop.key.name : prop.key.value;
          const val = prop.value;
          if (propName === "rules") rules = expr.slice(val.start, val.end);
          else if (propName === "initialValue") initial = expr.slice(val.start, val.end);
          else if (propName === "valuePropName" && val.type === "StringLiteral") valuePropName = val.value;
        }
      }
      return { key, rules, initial, valuePropName };
    } catch (err) {
      warn(file, `v-decorator parse error: ${expr.slice(0, 80)} ${String(err)}`);
      return null;
    }
  }

  function renameAttrName(attr: any, newName: string) {
    const raw = attrText(attr);
    const eq = raw.indexOf("=");
    const nameEnd = eq === -1 ? raw.length : eq;
    const rest = raw.slice(nameEnd);
    const span = attrSpan(attr);
    // skip leading whitespace not included in loc normally
    const nameStart = raw.startsWith(attr.rawName || attr.name || "") ? 0 : raw.indexOf(attr.rawName || attr.name || "");
    edits.push({
      start: span.start + Math.max(nameStart, 0),
      end: span.end,
      text: newName + rest
    });
  }

  function walk(node: any, ancestors: any[]) {
    if (!node || typeof node !== "object") return;
    if (Array.isArray(node.children)) {
      for (const child of node.children) walk(child, [...ancestors, node]);
    }
    if (node.type !== 1) return;
    const tag: string = node.tag || "";
    const tagLower = tag.toLowerCase();

    const parentForm = [...ancestors].reverse().find((a) => a && a.type === 1 && (a.tag || "").toLowerCase() === "a-form");
    let formName = "form";
    if (parentForm) {
      const formProp = parentForm.props.find(
        (p: any) => p.type === 7 && p.name === "bind" && p.arg && p.arg.content === "form"
      );
      if (formProp && formProp.exp) {
        const candidate = formProp.exp.content.trim();
        if (/^[A-Za-z_$][\w$]*$/.test(candidate)) formName = candidate;
      }
    }
    if (parentForm) result.formsUsed.add(formName);

    // forms: <a-form :form="X">
    if (tagLower === "a-form") {
      const formProp = node.props.find((p: any) => p.type === 7 && p.name === "bind" && p.arg && p.arg.content === "form");
      if (formProp && formProp.exp && /^[A-Za-z_$][\w$]*$/.test(formProp.exp.content.trim())) {
        const name = formProp.exp.content.trim();
        result.formsUsed.add(name);
        const span = attrSpan(formProp);
        edits.push({ start: span.start, end: span.end, text: "" });
        const tagNameEnd = node.loc.start.offset + 1 + tag.length;
        const hasModel = node.props.some((p: any) => p.type === 7 && p.name === "bind" && p.arg && p.arg.content === "model");
        edits.push({
          start: tagNameEnd,
          end: tagNameEnd,
          text: ` ref="__form_ref_${name}"${hasModel ? "" : ` :model="${name}.model"`}`,
          order: 1
        });
      }
    }

    // template refs
    if (node.props) {
      for (const p of node.props) {
        if (p.type === 6 && p.name === "ref" && p.value && p.value.content) {
          const refName = p.value.content.trim();
          if (/^[A-Za-z_$][\w$]*$/.test(refName)) {
            result.refNames.add(refName);
            renameAttrName(p, "ref");
            const span = attrSpan(p);
            edits.push({
              start: span.start,
              end: span.end,
              text: `ref="__ref_${refName}"`,
              order: 2
            });
          }
        }
      }
    }

    // icons
    if (tagLower === "a-icon") {
      const nameEnd = node.loc.start.offset + 1 + tag.length;
      edits.push({ start: node.loc.start.offset + 1, end: nameEnd, text: ICON_TAG });
      if (node.tagType !== 2 && node.loc && node.loc.end.offset) {
        const closeIdx = rawTemplate.lastIndexOf("</a-icon", node.loc.end.offset);
        if (closeIdx >= 0) {
          edits.push({ start: closeIdx, end: closeIdx + "</a-icon".length, text: `</${ICON_TAG}` });
        }
      }
      for (const p of node.props) {
        if (p.type === 7 && p.name === "bind" && p.arg && p.arg.content === "type") {
          const span = attrSpan(p);
          const raw = attrText(p);
          edits.push({ start: span.start, end: span.end, text: raw.replace(/^(:type|v-bind:type)/, ":name") });
        } else if (p.type === 6 && p.name === "type") {
          const span = attrSpan(p);
          const raw = attrText(p);
          edits.push({ start: span.start, end: span.end, text: raw.replace(/^type/, "name") });
        }
      }
    }

    // slots
    const slotAttr = node.props.find(
      (p: any) =>
        (p.type === 6 && p.name === "slot") ||
        (p.type === 7 && p.name === "slot")
    );
    if (slotAttr) {
      let slotName = "";
      if (slotAttr.type === 6) slotName = slotAttr.value ? slotAttr.value.content : "";
      else if (slotAttr.exp) slotName = slotAttr.exp.content;
      const span = attrSpan(slotAttr);
      if (tagLower === "template") {
        const replacement = slotAttr.type === 6 ? `#${slotName}` : `v-slot:[${slotName}]`;
        edits.push({ start: span.start, end: span.end, text: replacement });
      } else {
        edits.push({ start: span.start, end: span.end, text: "" });
        const slotOpen = slotAttr.type === 6 ? `#${slotName}` : `v-slot:[${slotName}]`;
        const start = node.loc.start.offset;
        const end = node.loc.end.offset;
        edits.push({ start, end: start, text: `<template ${slotOpen}>`, order: 5 });
        edits.push({ start: end, end, text: `</template>`, order: 5 });
      }
    }

    // v-decorator handling
    const decorator = getDir(node, "v-decorator");
    if (decorator && decorator.exp) {
      const parsed = parseDecorator(decorator.exp.content);
      if (parsed) {
        const span = attrSpan(decorator);
        edits.push({ start: span.start, end: span.end, text: "" });
        const field = parsed.key;
        const form = formName;
        result.formsUsed.add(form);
        if (parsed.initial !== undefined) {
          let map = decoratorInitial.get(form);
          if (!map) {
            map = new Map();
            decoratorInitial.set(form, map);
          }
          map.set(field, parsed.initial);
        }
        const formItem = [...ancestors].reverse().find((a) => a && a.type === 1 && (a.tag || "").toLowerCase() === "a-form-item");
        if (formItem) {
          const tagEnd = formItem.loc.start.offset + 1 + formItem.tag.length;
          const existingName = formItem.props.some((p: any) => p.type === 7 && p.name === "bind" && p.arg && p.arg.content === "name");
          const existingRules = formItem.props.some((p: any) => p.type === 7 && p.name === "bind" && p.arg && p.arg.content === "rules");
          let inserted = "";
          if (!existingName) inserted += ` :name="'${field}'"`;
          if (parsed.rules && !existingRules) inserted += ` :rules="${parsed.rules}"`;
          if (inserted) {
            edits.push({ start: tagEnd, end: tagEnd, text: inserted, order: 6 });
          }
        } else {
          warn(file, `v-decorator without a-form-item ancestor for ${field}`);
        }

        const isCustom = !tagLower.startsWith("a-");
        const modelTarget = `${form}.model['${field}']`;
        const useChecked =
          parsed.valuePropName === "checked" ||
          ["a-switch", "a-checkbox", "a-radio"].includes(tagLower);
        const existingVModels = node.props.filter(
          (p: any) => p.type === 7 && p.name === "model"
        );
        for (const vm of existingVModels) {
          const vmSpan = attrSpan(vm);
          const raw = attrText(vm);
          if (raw.startsWith("v-model:")) continue;
          edits.push({ start: vmSpan.start, end: vmSpan.end, text: "" });
        }
        const existingTargeted = node.props.some(
          (p: any) => p.type === 7 && p.name === "model" && p.arg
        );
        if (!existingTargeted) {
          const tagEnd = node.loc.start.offset + 1 + tag.length;
          if (isCustom) {
            edits.push({
              start: tagEnd,
              end: tagEnd,
              text: ` v-model="${modelTarget}"`,
              order: 7
            });
          } else {
            edits.push({
              start: tagEnd,
              end: tagEnd,
              text: ` v-model:${useChecked ? "checked" : "value"}="${modelTarget}"`,
              order: 7
            });
          }
        }
      }
    }

    // v-model on antd components
    for (const p of node.props) {
      if (p.type !== 7 || p.name !== "model") continue;
      if (p.arg) continue; // already keyed
      if (!tagLower.startsWith("a-")) continue;
      if (tagLower === "a-tree") {
        const checkable = node.props.some((x: any) => x.type === 7 && x.name === "bind" && x.arg && x.arg.content === "checkable") || node.props.some((x: any) => x.type === 6 && x.name === "checkable");
        const key = checkable ? "checkedKeys" : "selectedKeys";
        renameAttrName(p, `v-model:${key}`);
        continue;
      }
      const key = V_MODEL_MAP[tagLower] || "value";
      renameAttrName(p, `v-model:${key}`);
    }

    // deprecated prop renames
    for (const p of node.props) {
      if (p.type === 7 && p.name === "bind" && p.arg) {
        const arg = p.arg.content;
        if ((tagLower === "a-modal" || tagLower === "a-drawer") && arg === "visible") {
          renameAttrName(p, ":open");
        } else if (arg === "dropdownClassName") {
          renameAttrName(p, ":popupClassName");
        } else if (arg === "getCalendarContainer") {
          renameAttrName(p, ":getPopupContainer");
        }
      } else if (p.type === 6) {
        if ((tagLower === "a-modal" || tagLower === "a-drawer") && p.name === "visible") {
          renameAttrName(p, "open");
        } else if (p.name === "dropdownClassName") {
          renameAttrName(p, "popupClassName");
        } else if (p.name === "getCalendarContainer") {
          renameAttrName(p, "getPopupContainer");
        }
      }
    }

    // children of this element are already walked via recursive call
  }

  // Walk ast children with ancestor tracking
  function walkChildren(node: any, ancestors: any[]) {
    if (!node) return;
    if (node.type === 1) {
      // process current node then recurse
      const before = edits.length;
      processNode(node, ancestors);
      for (const child of node.children || []) {
        if (child && child.type === 1) walkChildren(child, [...ancestors, node]);
      }
    }
  }

  function processNode(node: any, ancestors: any[]) {
    walkNode(node, ancestors);
  }

  // Reuse existing walk logic renamed
  function walkNode(node: any, ancestors: any[]) {
    // The previous walk body is implemented below via inline replacement.
    processElement(node, ancestors);
  }

  function processElement(node: any, ancestors: any[]) {
    const tag: string = node.tag || "";
    const tagLower = tag.toLowerCase();
    const parentForm = [...ancestors].reverse().find((a) => a && a.type === 1 && (a.tag || "").toLowerCase() === "a-form");
    let formName = "form";
    if (parentForm) {
      const formProp = parentForm.props.find((p: any) => p.type === 7 && p.name === "bind" && p.arg && p.arg.content === "form");
      if (formProp && formProp.exp) {
        const candidate = formProp.exp.content.trim();
        if (/^[A-Za-z_$][\w$]*$/.test(candidate)) formName = candidate;
      }
    }
    if (parentForm) result.formsUsed.add(formName);

    if (tagLower === "a-form") {
      const formProp = node.props.find((p: any) => p.type === 7 && p.name === "bind" && p.arg && p.arg.content === "form");
      if (formProp && formProp.exp && /^[A-Za-z_$][\w$]*$/.test(formProp.exp.content.trim())) {
        const name = formProp.exp.content.trim();
        result.formsUsed.add(name);
        const span = attrSpan(formProp);
        edits.push({ start: span.start, end: span.end, text: "" });
        const tagNameEnd = node.loc.start.offset + 1 + tag.length;
        const hasModel = node.props.some((p: any) => p.type === 7 && p.name === "bind" && p.arg && p.arg.content === "model");
        edits.push({
          start: tagNameEnd,
          end: tagNameEnd,
          text: ` ref="__form_ref_${name}"${hasModel ? "" : ` :model="${name}.model"`}`,
          order: 1
        });
      }
    }

    for (const p of node.props || []) {
      if (p.type === 6 && p.name === "ref" && p.value && p.value.content) {
        const refName = p.value.content.trim();
        if (/^[A-Za-z_$][\w$]*$/.test(refName)) {
          result.refNames.add(refName);
          const span = attrSpan(p);
          edits.push({ start: span.start, end: span.end, text: `ref="__ref_${refName}"`, order: 3 });
        }
      }
    }

    if (tagLower === "a-icon") {
      const nameEnd = node.loc.start.offset + 1 + tag.length;
      edits.push({ start: node.loc.start.offset + 1, end: nameEnd, text: ICON_TAG });
      if (node.tagType !== 2 && node.loc && node.loc.end.offset) {
        const closeIdx = rawTemplate.lastIndexOf("</a-icon", node.loc.end.offset);
        if (closeIdx >= 0) edits.push({ start: closeIdx, end: closeIdx + "</a-icon".length, text: `</${ICON_TAG}` });
      }
      for (const p of node.props || []) {
        if (p.type === 7 && p.name === "bind" && p.arg && p.arg.content === "type") {
          const span = attrSpan(p);
          const raw = attrText(p);
          edits.push({ start: span.start, end: span.end, text: raw.replace(/^(:type|v-bind:type)/, ":name") });
        } else if (p.type === 6 && p.name === "type") {
          const span = attrSpan(p);
          const raw = attrText(p);
          edits.push({ start: span.start, end: span.end, text: raw.replace(/^type/, "name") });
        }
      }
    }

    const staticSlotAttr = (node.props || []).find((p: any) => p.type === 6 && p.name === "slot");
    const bindSlotAttr = (node.props || []).find(
      (p: any) => p.type === 7 && p.name === "bind" && p.arg && p.arg.content === "slot"
    );
    const slotAttr = staticSlotAttr || bindSlotAttr;
    if (slotAttr) {
      let slotExpr = "";
      if (slotAttr.type === 6) slotExpr = slotAttr.value ? slotAttr.value.content : "";
      else if (slotAttr.exp) slotExpr = slotAttr.exp.content;
      const span = attrSpan(slotAttr);
      if (tagLower === "template") {
        if (slotAttr.type === 6) {
          edits.push({ start: span.start, end: span.end, text: `#${slotExpr}`, order: 4 });
        } else {
          edits.push({ start: span.start, end: span.end, text: `v-slot:[${slotExpr}]`, order: 4 });
        }
      } else {
        edits.push({ start: span.start, end: span.end, text: "", order: 4 });
        const slotOpen = slotAttr.type === 6 ? `#${slotExpr}` : `v-slot:[${slotExpr}]`;
        edits.push({ start: node.loc.start.offset, end: node.loc.start.offset, text: `<template ${slotOpen}>`, order: 5 });
        edits.push({ start: node.loc.end.offset, end: node.loc.end.offset, text: `</template>`, order: 5 });
      }
    }

    // <template v-for> key must live on the <template> tag in Vue 3
    if (tagLower === "template") {
      const hasVFor = (node.props || []).some((p: any) => p.type === 7 && p.name === "for");
      const hasKey = (node.props || []).some(
        (p: any) => (p.type === 7 && p.name === "bind" && p.arg && p.arg.content === "key") || (p.type === 6 && p.name === "key")
      );
      if (hasVFor && !hasKey) {
        let keyAttr: any = null;
        for (const child of node.children || []) {
          if (!child || child.type !== 1) continue;
          for (const cp of child.props || []) {
            const isKey =
              (cp.type === 7 && cp.name === "bind" && cp.arg && cp.arg.content === "key") ||
              (cp.type === 6 && cp.name === "key");
            if (isKey) {
              if (!keyAttr) keyAttr = cp;
              const cspan = attrSpan(cp);
              edits.push({ start: cspan.start, end: cspan.end, text: "", order: 2.5 });
            }
          }
        }
        if (keyAttr) {
          const rawKey = ` ${attrText(keyAttr).trim()}`;
          const tagEnd = node.loc.start.offset + 1 + node.tag.length;
          edits.push({ start: tagEnd, end: tagEnd, text: rawKey, order: 2.6 });
        }
      }
    }

    const decorator = (node.props || []).find((p: any) => p.type === 7 && p.rawName === "v-decorator");
    if (decorator && decorator.exp) {
      const parsed = parseDecorator(decorator.exp.content);
      if (parsed) {
        const span = attrSpan(decorator);
        edits.push({ start: span.start, end: span.end, text: "" });
        const field = parsed.key;
        const form = formName;
        result.formsUsed.add(form);
        if (parsed.initial !== undefined) {
          let map = decoratorInitial.get(form);
          if (!map) {
            map = new Map();
            decoratorInitial.set(form, map);
          }
          map.set(field, parsed.initial);
        }
        const formItem = [...ancestors].reverse().find((a) => a && a.type === 1 && (a.tag || "").toLowerCase() === "a-form-item");
        if (formItem) {
          const tagEnd = formItem.loc.start.offset + 1 + formItem.tag.length;
          const existingName = formItem.props.some((p: any) => p.type === 7 && p.name === "bind" && p.arg && p.arg.content === "name");
          const existingRules = formItem.props.some((p: any) => p.type === 7 && p.name === "bind" && p.arg && p.arg.content === "rules");
          let inserted = "";
          if (!existingName) inserted += ` :name="'${field}'"`;
          if (parsed.rules && !existingRules) inserted += ` :rules="${parsed.rules}"`;
          if (inserted) edits.push({ start: tagEnd, end: tagEnd, text: inserted, order: 6 });
        }
        const isCustom = !tagLower.startsWith("a-");
        const modelTarget = `${form}.model['${field}']`;
        const useChecked = parsed.valuePropName === "checked" || ["a-switch", "a-checkbox", "a-radio"].includes(tagLower);
        const existingModel = (node.props || []).filter((p: any) => p.type === 7 && p.name === "model");
        for (const vm of existingModel) {
          if (vm.arg) continue;
          const vmSpan = attrSpan(vm);
          edits.push({ start: vmSpan.start, end: vmSpan.end, text: "" });
        }
        const existingTargeted = (node.props || []).some((p: any) => p.type === 7 && p.name === "model" && p.arg);
        if (!existingTargeted) {
          const tagEnd = node.loc.start.offset + 1 + tag.length;
          if (isCustom) {
            edits.push({ start: tagEnd, end: tagEnd, text: ` v-model="${modelTarget}"`, order: 7 });
          } else {
            edits.push({ start: tagEnd, end: tagEnd, text: ` v-model:${useChecked ? "checked" : "value"}="${modelTarget}"`, order: 7 });
          }
        }
      }
    }

    for (const p of node.props || []) {
      if (p.type !== 7 || p.name !== "model" || p.arg) continue;
      if (!tagLower.startsWith("a-")) continue;
      if (decorator) continue;
      if (tagLower === "a-tree") {
        const checkable =
          (node.props || []).some((x: any) => x.type === 7 && x.name === "bind" && x.arg && x.arg.content === "checkable") ||
          (node.props || []).some((x: any) => x.type === 6 && x.name === "checkable");
        renameAttrName(p, `v-model:${checkable ? "checkedKeys" : "selectedKeys"}`);
        continue;
      }
      const key = V_MODEL_MAP[tagLower] || "value";
      renameAttrName(p, `v-model:${key}`);
    }

    for (const p of node.props || []) {
      if (p.type === 7 && p.name === "bind" && p.arg) {
        const arg = p.arg.content;
        if ((tagLower === "a-modal" || tagLower === "a-drawer") && arg === "visible") renameAttrName(p, ":open");
        else if (arg === "dropdownClassName") renameAttrName(p, ":popupClassName");
        else if (arg === "getCalendarContainer") renameAttrName(p, ":getPopupContainer");
      } else if (p.type === 6) {
        if ((tagLower === "a-modal" || tagLower === "a-drawer") && p.name === "visible") renameAttrName(p, "open");
        else if (p.name === "dropdownClassName") renameAttrName(p, "popupClassName");
        else if (p.name === "getCalendarContainer") renameAttrName(p, "getPopupContainer");
      }
    }
  }

  for (const child of ast.children || []) {
    if (child && child.type === 1) walkChildren(child, []);
  }

  // Save initial values
  for (const [form, fields] of decoratorInitial) {
    const obj: Record<string, string> = {};
    for (const [k, v] of fields) obj[k] = v;
    result.initialValues[form] = obj;
  }

  let out = applyEdits(rawTemplate, edits);

  // Filters: {{ value | formatDate }} -> {{ formatDate(value) }}
  out = out.replace(/\{\{([\s\S]*?)\}\}/g, (match, expr: string) => {
    let changed = false;
    let inner = expr;
    // Only handle pipes surrounded by whitespace (avoid ||)
    const filterRe = /\s+\|\s+([A-Za-z_$][\w$]*)(?:\(([^()]*)\))?/g;
    while (filterRe.test(inner)) {
      filterRe.lastIndex = 0;
      inner = inner.replace(filterRe, (_m, name: string, args?: string) => {
        changed = true;
        result.filtersUsed.add(name);
        const argPart = args && args.trim() ? `, ${args.trim()}` : "";
        // Wrap the expression before the pipe only is tricky in repeated pass;
        // handle simple single-pipe case below
        return `__FILTER_PIPE__${name}(${argPart})`;
      });
      break;
    }
    if (changed) {
      inner = inner.replace(/^([\s\S]*?)__FILTER_PIPE__([A-Za-z_$][\w$]*)\((.*)\)\s*$/, (_m, base: string, name: string, args: string) => {
        const baseTrim = base.trim();
        const argsTrim = args.trim();
        return `${name}(${baseTrim}${argsTrim ? ", " + argsTrim : ""})`;
      });
    }
    if (inner.includes("__FILTER_PIPE__")) {
      warn(file, `complex filter expression: ${expr.trim().slice(0, 80)}`);
      result.filtersUsed.add("formatDate");
      inner = `${inner.replace(/__FILTER_PIPE__/g, "")}(${expr.split("|")[0].trim()})`;
    }
    return `{{${inner}}}`;
  });

  result.template = out;
  // template refs used in new template names are prefixed; also scan old refs attr? done
  return result;
}

// ---------- Script codemod ----------

interface PropEntry {
  key: string;
  node: any;
  synthetic?: {
    kind: "mapState" | "mapGetters" | "mapActions";
    ns: string;
    storeKey: string;
  };
}

function propertyName(prop: any): string {
  if (prop.key.type === "Identifier") return prop.key.name;
  if (prop.key.type === "StringLiteral") return prop.key.value;
  if (prop.key.type === "NumericLiteral") return String(prop.key.value);
  return "";
}

function parseMapCall(call: any): { kind: "mapState" | "mapGetters" | "mapActions"; ns: string; map: Array<{ alias: string; key: string }> } | null {
  if (!call || call.type !== "CallExpression") return null;
  const callee = call.callee;
  let name = "";
  if (callee.type === "Identifier") name = callee.name;
  else if (callee.type === "MemberExpression" && callee.property && callee.property.type === "Identifier") name = callee.property.name;
  if (!["mapState", "mapGetters", "mapActions"].includes(name)) return null;
  const args = call.arguments;
  if (!args.length) return null;
  const nsArg = args[0];
  let ns = "setting";
  if (nsArg.type === "StringLiteral") ns = nsArg.value;
  if (nsArg.type === "TemplateLiteral" && nsArg.expressions.length === 0) ns = nsArg.quasis[0].value.cooked || "";
  const map: Array<{ alias: string; key: string }> = [];
  const mapArg = args[1];
  if (!mapArg) return null;
  if (mapArg.type === "ArrayExpression") {
    for (const el of mapArg.elements) {
      if (el && el.type === "StringLiteral") map.push({ alias: el.value, key: el.value });
    }
  } else if (mapArg.type === "ObjectExpression") {
    for (const p of mapArg.properties) {
      if (p.type !== "ObjectProperty") continue;
      const alias = p.key.type === "Identifier" ? p.key.name : p.key.value;
      const key = p.value.type === "StringLiteral" ? p.value.value : p.value.type === "Identifier" ? p.value.name : alias;
      map.push({ alias, key });
    }
  }
  return { kind: name as "mapState", ns, map };
}

function flattenProps(node: any, file: string, seen: Set<any> = new Set()): PropEntry[] {
  const entries: PropEntry[] = [];
  function merge(list: PropEntry[]) {
    for (const item of list) {
      const idx = entries.findIndex((e) => e.key === item.key);
      if (idx >= 0) entries[idx] = item;
      else entries.push(item);
    }
  }
  function inner(expr: any) {
    if (!expr || typeof expr !== "object") return;
    if (seen.has(expr)) return;
    if (expr.type === "ObjectExpression") {
      for (const prop of expr.properties) {
        if (prop.type === "ObjectProperty") {
          merge([{ key: propertyName(prop), node: prop.value }]);
        } else if (prop.type === "ObjectMethod") {
          const fn = t.functionExpression(null, prop.params, prop.body, prop.generator, prop.async);
          merge([{ key: propertyName(prop), node: fn }]);
        } else if (prop.type === "SpreadElement") {
          inner(prop.argument);
        }
      }
      return;
    }
    if (expr.type === "CallExpression") {
      const map = parseMapCall(expr);
      if (map) {
        for (const m of map.map) {
          merge([
            {
              key: m.alias,
              node: null,
              synthetic: { kind: map.kind, ns: map.ns, storeKey: m.key }
            }
          ]);
        }
        return;
      }
      const callee = expr.callee;
      let calleeName = "";
      if (callee.type === "Identifier") calleeName = callee.name;
      else if (callee.type === "MemberExpression" && callee.property) {
        if (callee.object && callee.object.type === "Identifier" && callee.object.name === "Object" && callee.property.name === "assign") calleeName = "Object.assign";
        else if (callee.property.type === "Identifier") calleeName = callee.property.name;
      }
      if (["extendsHelper", "objectSpread", "Object.assign"].includes(calleeName)) {
        for (const arg of expr.arguments) inner(arg);
        return;
      }
    }
    if (expr.type === "LogicalExpression") {
      inner(expr.left);
      inner(expr.right);
      return;
    }
    warn(file, `unresolved object expression type ${expr.type}`);
  }
  inner(node);
  return entries;
}

function rewriteImport(decl: any, file: string): { code: string | null; removedNames: Set<string> } {
  const source = decl.source.value as string;
  const specifiers = decl.specifiers || [];
  const localNames = new Set<string>();
  for (const s of specifiers) if (s.local) localNames.add(s.local.name);

  if (source === "@/utils/ComponentFactory" || source === "vuex") {
    return { code: null, removedNames: localNames };
  }
  if (source.startsWith("@babel/runtime/helpers/")) {
    const map: Record<string, string> = {
      "@babel/runtime/helpers/esm/extends": "extendsHelper",
      "@babel/runtime/helpers/esm/toConsumableArray": "toConsumableArray",
      "@babel/runtime/helpers/esm/typeof": "typeofValue",
      "@babel/runtime/helpers/esm/createForOfIteratorHelper": "createForOfIteratorHelper",
      "@babel/runtime/helpers/esm/slicedToArray": "slicedToArray",
      "@babel/runtime/helpers/esm/objectSpread2": "objectSpread"
    };
    if (map[source]) {
      const local = specifiers[0]?.local?.name || map[source];
      const exported = map[source];
      const clause = local === exported ? exported : `${exported} as ${local}`;
      return { code: `import { ${clause} } from "@/utils/legacy/babel-helpers";`, removedNames: new Set() };
    }
    if (source === "@babel/runtime/helpers/asyncToGenerator") {
      const local = specifiers[0]?.local?.name || "asyncToGenerator";
      return { code: `import * as ${local} from "@/utils/legacy/async-to-generator";`, removedNames: new Set() };
    }
    warn(file, `unknown babel helper import ${source}`);
    return { code: null, removedNames: localNames };
  }
  if (source === "regenerator-runtime/runtime") {
    const local = specifiers[0]?.local?.name || "regeneratorRuntime";
    return { code: `import * as ${local} from "@/utils/legacy/regenerator-runtime";`, removedNames: new Set() };
  }
  if (source === "@/api/services/Request") {
    return { code: `import * as ${specifiers[0]?.local?.name || "request"} from "@/api/client";`, removedNames: new Set() };
  }
  if (source === "@/locales/Index") {
    return { code: `import ${specifiers[0]?.local?.name || "i18nModule"} from "@/locales";`, removedNames: new Set() };
  }
  if (source === "@/store/Index") {
    return { code: `import store from "@/stores/compat-store";`, removedNames: new Set() };
  }
  return { code: gen(decl), removedNames: new Set() };
}

function rewriteThisAndTypes(ast: any) {
  traverse(ast, {
    Function(path: any) {
      const fn = path.node;
      if (fn.params && fn.params.length) {
        const filtered = fn.params.filter((p: any) => !(p.type === "Identifier" && p.name === "this"));
        if (filtered.length !== fn.params.length) fn.params = filtered;
      }
    },
    TSAnyKeyword(path: any) {
      path.replaceWith(t.tsTypeReference(t.identifier("DynamicValue")));
    },
    ThisExpression(path: any) {
      path.replaceWith(t.identifier("__vm"));
    }
  });
}

interface GeneratedResult {
  code: string;
  warnings: string[];
}

function transformSfc(file: string, source: string): string {
  const { descriptor } = parseSfc(source, { filename: file });
  if (!descriptor.template) {
    warn(file, "no template block");
    return source;
  }
  const rawTemplate = descriptor.template.content;
  const tplRes = transformTemplate(rawTemplate, file);

  if (!descriptor.script) {
    warn(file, "no script block");
    return source;
  }
  const script = descriptor.script.content;
  if (!script.includes("defineLooseComponent")) {
    return source;
  }

  const ast: any = parse(script, {
    sourceType: "module",
    plugins: ["typescript"],
    allowReturnOutsideFunction: false
  });

  const importCodes: string[] = [];
  const otherStatements: any[] = [];
  let exportDefaultNode: any = null;
  const allImports: any[] = [];
  for (const stmt of ast.program.body) {
    if (stmt.type === "ImportDeclaration") {
      allImports.push(stmt);
      const r = rewriteImport(stmt, file);
      if (r.code) importCodes.push(r.code);
    } else if (stmt.type === "ExportDefaultDeclaration") {
      exportDefaultNode = stmt;
    } else {
      otherStatements.push(stmt);
    }
  }

  // Determine options object expression
  let optionsObject: any = null;
  if (exportDefaultNode) {
    const decl = exportDefaultNode.declaration;
    if (decl.type === "CallExpression") {
      const arg = decl.arguments[0];
      if (arg && arg.type === "ObjectExpression") optionsObject = arg;
      else warn(file, `export default call arg is ${arg && arg.type}`);
    }
  }
  if (!optionsObject) {
    warn(file, "could not find options object");
    return source;
  }

  // Parse imports local names for collision checks
  const importLocalNames = new Set<string>();
  for (const imp of allImports) {
    for (const s of imp.specifiers || []) if (s.local) importLocalNames.add(s.local.name);
  }

  const optionsProps = optionsObject.properties;
  const optionsByName = new Map<string, any>();
  for (const p of optionsProps) {
    if (p.type === "ObjectProperty") {
      optionsByName.set(propertyName(p), p.value);
    } else if (p.type === "ObjectMethod") {
      const fn = t.functionExpression(null, p.params, p.body, p.generator, p.async);
      optionsByName.set(propertyName(p), fn);
    }
  }

  const nameNode = optionsByName.get("name");
  const nameValue = nameNode && nameNode.type === "StringLiteral" ? nameNode.value : null;

  // Components aliases
  const componentAliases: string[] = [];
  const componentsNode = optionsByName.get("components");
  if (componentsNode && componentsNode.type === "ObjectExpression") {
    for (const prop of componentsNode.properties) {
      if (prop.type === "ObjectProperty") {
        const alias = propertyName(prop);
        if (!alias || !/^[A-Za-z_$][\w$]*$/.test(alias)) continue;
        const expr = exprCode(prop.value);
        if (expr !== alias) {
          componentAliases.push(`const ${alias} = ${expr};`);
        }
      }
    }
  }

  // Props
  const propKeys: string[] = [];
  let propsDecl = "";
  const propsNode = optionsByName.get("props");
  if (propsNode) {
    if (propsNode.type === "ArrayExpression") {
      for (const el of propsNode.elements) {
        if (el && el.type === "StringLiteral") propKeys.push(el.value);
      }
      propsDecl = `const __propsDecl = defineProps(${exprCode(propsNode)});`;
    } else if (propsNode.type === "ObjectExpression") {
      for (const p of propsNode.properties) {
        if (p.type === "ObjectProperty") propKeys.push(propertyName(p));
        else if (p.type === "ObjectMethod") propKeys.push(propertyName(p));
      }
      propsDecl = `const __propsDecl = defineProps(${exprCode(propsNode)});`;
    } else {
      propsDecl = `const __propsDecl = defineProps(${exprCode(propsNode)});`;
    }
  }

  // Emits
  const emitNames = new Set<string>();
  const emitRe = /\$emit\(\s*["']([^"']+)["']/g;
  let em: RegExpExecArray | null;
  while ((em = emitRe.exec(script))) emitNames.add(em[1]);
  const emitsDecl = `const __emitDecl = defineEmits(${JSON.stringify([...emitNames])});`;

  // Data
  const dataNode = optionsByName.get("data");
  let dataObject: any = null;
  const dataPreludeNodes: any[] = [];
  if (dataNode) {
    if (dataNode.type === "FunctionExpression" || dataNode.type === "ArrowFunctionExpression") {
      const body = dataNode.body;
      if (body.type === "BlockStatement") {
        for (const stmt of body.body) {
          if (stmt.type === "ReturnStatement" && stmt.argument) {
            let arg = stmt.argument;
            if (arg.type === "SequenceExpression") {
              const exprs = arg.expressions || [];
              for (let i = 0; i < exprs.length - 1; i += 1) dataPreludeNodes.push(exprs[i]);
              arg = exprs[exprs.length - 1];
            }
            if (arg && arg.type === "ObjectExpression") dataObject = arg;
            else if (arg) {
              const flat = flattenProps(arg, file);
              if (flat.length) {
                dataObject = t.objectExpression(
                  flat
                    .filter((e) => e.node)
                    .map((e) =>
                      t.objectProperty(
                        t.isValidIdentifier(e.key) ? t.identifier(e.key) : t.stringLiteral(e.key),
                        e.node
                      )
                    )
                );
              } else warn(file, `data return type ${stmt.argument.type}`);
            }
          }
        }
      } else if (body.type === "ObjectExpression") {
        dataObject = body;
      }
    }
  }
  const dataEntries = dataObject ? flattenProps(dataObject, file) : [];

  // Computed
  const computedNode = optionsByName.get("computed");
  const computedEntries = computedNode ? flattenProps(computedNode, file) : [];

  // Methods
  const methodsNode = optionsByName.get("methods");
  const methodEntries = methodsNode ? flattenProps(methodsNode, file) : [];

  // Filters
  const filtersNode = optionsByName.get("filters");
  const filterEntries = filtersNode ? flattenProps(filtersNode, file) : [];

  // Watch / lifecycle capture (copy source code fragments before mutation? nodes will be transformed)
  const watchNode = optionsByName.get("watch");
  const watchEntries: { key: string; handler: any; options: string }[] = [];
  if (watchNode) {
    const watchProps = flattenProps(watchNode, file);
    for (const entry of watchProps) {
      if (entry.synthetic) continue;
      let handlerNode = entry.node;
      let opts = "";
      if (handlerNode && handlerNode.type === "ObjectExpression") {
        const parts: string[] = [];
        let fnNode: any = null;
        for (const p of handlerNode.properties) {
          if (p.type !== "ObjectProperty") continue;
          const k = propertyName(p);
          if (k === "handler") fnNode = p.value;
          else if (k === "immediate" || k === "deep") parts.push(`${k}: ${exprCode(p.value)}`);
        }
        opts = parts.length ? `, { ${parts.join(", ")} }` : "";
        handlerNode = fnNode;
      }
      if (handlerNode) watchEntries.push({ key: entry.key, handler: handlerNode, options: opts });
    }
  }

  function extractFunction(fnNode: any): { params: string; body: string; isArrow: boolean } {
    if (!fnNode || (fnNode.type !== "FunctionExpression" && fnNode.type !== "ArrowFunctionExpression")) {
      return { params: "", body: `return ${exprCode(fnNode)};`, isArrow: true };
    }
    const params = (fnNode.params || [])
      .map((p: any) => gen(p))
      .join(", ");
    if (fnNode.body.type === "BlockStatement") {
      const body = fnNode.body.body.map((s: any) => gen(s)).join("\n");
      return { params, body, isArrow: fnNode.type === "ArrowFunctionExpression" };
    }
    return { params, body: `return ${exprCode(fnNode.body)};`, isArrow: fnNode.type === "ArrowFunctionExpression" };
  }

  function isCreateFormCall(node: any): boolean {
    if (!node || node.type !== "CallExpression") return false;
    const callee = node.callee;
    if (callee.type === "MemberExpression" && callee.property && callee.property.type === "Identifier" && callee.property.name === "createForm") return true;
    return false;
  }

  function isCreateFormComputed(entry: PropEntry): boolean {
    if (entry.synthetic || !entry.node) return false;
    if (isCreateFormCall(entry.node)) return true;
    if (entry.node.type === "FunctionExpression" || entry.node.type === "ArrowFunctionExpression") {
      const body = entry.node.body;
      if (body.type === "BlockStatement" && body.body.length === 1 && body.body[0].type === "ReturnStatement") {
        return isCreateFormCall(body.body[0].argument);
      }
    }
    return false;
  }

  // Determine forms
  const formNames = new Set<string>(tplRes.formsUsed);
  for (const entry of dataEntries) if (isCreateFormComputed(entry)) formNames.add(entry.key);
  for (const entry of computedEntries) if (isCreateFormComputed(entry)) formNames.add(entry.key);
  // Collect $refs usages in script
  const refRe = /\$refs\.([A-Za-z_$][\w$]*)/g;
  let rm: RegExpExecArray | null;
  while ((rm = refRe.exec(script))) tplRes.refNames.add(rm[1]);
  const refIndexRe = /\$refs\[\s*["']([^"']+)["']\s*\]/g;
  while ((rm = refIndexRe.exec(script))) tplRes.refNames.add(rm[1]);

  // Traverse transform entire AST: replace this -> __vm, any -> DynamicValue, remove this params
  rewriteThisAndTypes(ast);

  // Also mutate data entries references? dataObject nodes are part of ast, transformed in place.

  const formDecls: string[] = [];
  const formInitLines: string[] = [];
  const sortedForms = [...formNames].filter((n) => /^[A-Za-z_$][\w$]*$/.test(n));
  for (const form of sortedForms) {
    formDecls.push(`const __form_ref_${form} = __ref(null);`);
  }
  for (const form of sortedForms) {
    formDecls.push(
      `const ${form} = __createLegacyForm({ formRef: __form_ref_${form} }) as unknown as Record<string, DynamicValue>;`
    );
    const initObj = tplRes.initialValues[form];
    if (initObj && Object.keys(initObj).length) {
      const pairs = Object.entries(initObj).map(
        ([k, v]) => `${JSON.stringify(k)}: (${String(v).replace(/(?<![.\w$])\$t\(/g, "__t(")})`
      );
      formInitLines.push(
        `(${form} as unknown as { setInitialValues(v: Record<string, unknown>): void }).setInitialValues({ ${pairs.join(", ")} });`
      );
    }
  }

  // Ref declarations
  const refDecls: string[] = [];
  const sortedRefs = [...tplRes.refNames].filter((n) => /^[A-Za-z_$][\w$]*$/.test(n));
  for (const r of sortedRefs) {
    refDecls.push(`const __ref_${r} = __ref(null);`);
  }

  // Props computeds (avoid collision with script symbols)
  const dataKeys: string[] = [];
  const declared = new Set<string>([...importLocalNames]);
  for (const p of propKeys) declared.add(p);
  const propDecls: string[] = [];
  for (const p of propKeys) {
    if (!/^[A-Za-z_$][\w$]*$/.test(p)) continue;
    if (dataKeys.includes(p)) continue;
    // if script/computed/method later also defines this name, we check after collecting
  }

  // Collect names used by data/computed/method/filters
  const dataNonForm = dataEntries.filter((e) => !formNames.has(e.key) && e.node);
  const computedNonForm = computedEntries.filter((e) => !formNames.has(e.key) && (e.synthetic || e.node));

  const allScriptSymbols = new Set<string>([...importLocalNames, ...dataNonForm.map((e) => e.key), ...computedNonForm.map((e) => e.key), ...methodEntries.map((e) => e.key), ...filterEntries.map((e) => e.key)]);
  for (const form of sortedForms) allScriptSymbols.add(form);
  // top-level declared names in otherStatements (rough scan)
  for (const stmt of otherStatements) {
    const code = gen(stmt);
    const declMatch = code.match(/^(?:const|let|var|function|class)\s+([A-Za-z_$][\w$]*)/);
    if (declMatch) allScriptSymbols.add(declMatch[1]);
  }
  for (const key of ["__vm", "__route", "__router", "__t", "__locale", "__vuex", "__state", "__refs", "__refsList", "__props", "__emit", "__i18nProxy"]) {
    allScriptSymbols.add(key);
  }

  // Now generate prop consts skipping collisions with data/computed/method/filter/import/top-level
  const dataComputedMethodNames = new Set<string>([
    ...dataNonForm.map((e) => e.key),
    ...computedNonForm.map((e) => e.key),
    ...methodEntries.map((e) => e.key),
    ...filterEntries.map((e) => e.key),
    ...importLocalNames
  ]);
  const propBoundKeys: string[] = [];
  for (const p of propKeys) {
    if (!/^[A-Za-z_$][\w$]*$/.test(p)) continue;
    if (dataComputedMethodNames.has(p)) {
      warn(file, `prop '${p}' collides with script binding; skipping prop computed`);
      continue;
    }
    propBoundKeys.push(p);
    propDecls.push(`const ${p} = __computed(() => __propsDecl[${JSON.stringify(p)}]);`);
  }

  // Data refs generation
  const refDeclsData: string[] = [];
  const dataInitLines: string[] = [];
  const dataKeysGenerated: string[] = [];
  const dataVarMap = new Map<string, string>();
  const otherBindingNames = new Set<string>([...importLocalNames, ...formNames]);
  for (const stmt of otherStatements) {
    const code = gen(stmt);
    const declMatch = code.match(/^(?:const|let|var|function|class)\s+([A-Za-z_$][\w$]*)/);
    if (declMatch) otherBindingNames.add(declMatch[1]);
  }
  for (const entry of computedNonForm) otherBindingNames.add(entry.key);
  for (const entry of methodEntries) otherBindingNames.add(entry.key);
  for (const entry of filterEntries) otherBindingNames.add(entry.key);
  for (const entry of dataNonForm) {
    const key = entry.key;
    if (!/^[A-Za-z_$][\w$]*$/.test(key)) {
      warn(file, `invalid data key ${key}`);
      continue;
    }
    let varName = key;
    if (otherBindingNames.has(key)) {
      warn(file, `data key collision ${key}`);
      varName = `__data_${key}`;
    }
    dataVarMap.set(key, varName);
    const valCode = exprCode(entry.node).replace(/(?<![.\w$])\$t\(/g, "__t(");
    refDeclsData.push(`const ${varName} = __ref(undefined);`);
    dataInitLines.push(`${varName}.value = (${valCode});`);
    dataKeysGenerated.push(key);
  }

  // Computed generation
  const computedDecls: string[] = [];
  const computedKeysGenerated: string[] = [];
  for (const entry of computedNonForm) {
    const key = entry.key;
    if (!/^[A-Za-z_$][\w$]*$/.test(key)) {
      warn(file, `invalid computed key ${key}`);
      continue;
    }
    if (entry.synthetic) {
      const s = entry.synthetic;
      if (s.kind === "mapState") {
        computedDecls.push(`const ${key} = __computed(() => __vuex.state[${JSON.stringify(s.ns)}][${JSON.stringify(s.storeKey)}]);`);
      } else if (s.kind === "mapGetters") {
        computedDecls.push(`const ${key} = __computed(() => __vuex.getters[${JSON.stringify(s.ns + "/" + s.storeKey)}]);`);
      } else {
        computedDecls.push(
          `function ${key}(...args: DynamicValue[]) { return __vuex.dispatch(${JSON.stringify(s.ns + "/" + s.storeKey)}, ...args); }`
        );
      }
      computedKeysGenerated.push(key);
      continue;
    }
    const node = entry.node;
    if (node.type === "ObjectExpression") {
      let getCode = "undefined";
      let setCode = "";
      for (const p of node.properties) {
        if (p.type !== "ObjectProperty") continue;
        const k = propertyName(p);
        if (k === "get") {
          const f = extractFunction(p.value);
          getCode = `function() {\n${f.body}\n}`;
        } else if (k === "set") {
          const f = extractFunction(p.value);
          setCode = `,\n  set(${f.params}) {\n${f.body}\n}`;
        }
      }
      computedDecls.push(`const ${key} = __computed({\n  get: ${getCode}${setCode}\n});`);
    } else if (node.type === "FunctionExpression" || node.type === "ArrowFunctionExpression") {
      const f = extractFunction(node);
      computedDecls.push(`const ${key} = __computed(function(${f.params}) {\n${f.body}\n});`);
    } else if (node.type === "Identifier" || node.type === "MemberExpression") {
      computedDecls.push(`const ${key} = __computed(${exprCode(node)});`);
    } else {
      computedDecls.push(`const ${key} = __computed(() => (${exprCode(node)}));`);
    }
    computedKeysGenerated.push(key);
  }

  // Methods generation
  const methodDecls: string[] = [];
  const methodKeysGenerated: string[] = [];
  for (const entry of methodEntries) {
    const key = entry.key;
    if (!key) continue;
    if (entry.synthetic) {
      const s = entry.synthetic;
      const fnCode = `function ${key}(...args: DynamicValue[]) { return __vuex.dispatch(${JSON.stringify(s.ns + "/" + s.storeKey)}, ...args); }`;
      if (/^[A-Za-z_$][\w$]*$/.test(key)) methodDecls.push(fnCode);
      methodKeysGenerated.push(key);
      continue;
    }
    if (!/^[A-Za-z_$][\w$]*$/.test(key)) {
      warn(file, `invalid method key ${key}`);
      continue;
    }
    const node = entry.node;
    if (node.type === "FunctionExpression" && !node.async && !node.generator) {
      const f = extractFunction(node);
      methodDecls.push(`function ${key}(${f.params}) {\n${f.body}\n}`);
    } else if (node.type === "ArrowFunctionExpression") {
      const f = extractFunction(node);
      methodDecls.push(`const ${key} = (${f.params}) => {\n${f.body}\n};`);
    } else {
      methodDecls.push(`const ${key} = ${exprCode(node)};`);
    }
    methodKeysGenerated.push(key);
  }

  // Filters generation
  const filterDecls: string[] = [];
  const filterKeysGenerated: string[] = [];
  for (const entry of filterEntries) {
    const key = entry.key;
    if (!/^[A-Za-z_$][\w$]*$/.test(key)) {
      warn(file, `invalid filter key ${key}`);
      continue;
    }
    const node = entry.node;
    if (node && node.type === "FunctionExpression") {
      const f = extractFunction(node);
      filterDecls.push(`function ${key}(${f.params}) {\n${f.body}\n}`);
    } else {
      filterDecls.push(`const ${key} = ${exprCode(node)};`);
    }
    filterKeysGenerated.push(key);
    tplRes.filtersUsed.add(key);
  }
  // Ensure filters used in template exist; if not defined, add stub fallback? report
  for (const f of tplRes.filtersUsed) {
    if (!filterKeysGenerated.includes(f) && !methodKeysGenerated.includes(f)) {
      warn(file, `template filter '${f}' not found in filters/methods`);
    }
  }

  // Watch generation
  const watchDecls: string[] = [];
  for (const w of watchEntries) {
    const key = w.key;
    const f = extractFunction(w.handler);
    const getterCode = key.startsWith("$i18n.locale")
      ? `__locale.value`
      : key.startsWith("$")
        ? `__getPath(__vm, ${JSON.stringify(key)})`
        : key.includes(".")
          ? `__getPath(__vm, ${JSON.stringify(key)})`
          : `__vm[${JSON.stringify(key)}]`;
    watchDecls.push(
      `__watch(() => ${getterCode}, function(newValue: DynamicValue, oldValue: DynamicValue) {\n${f.body}\n}${w.options});`
    );
  }

  // Lifecycle functions
  const lifecycleDecls: string[] = [];
  const createdBlocks: string[] = [];
  const mountBlocks: string[] = [];
  function buildHook(key: string): string | null {
    const node = optionsByName.get(key);
    if (!node) return null;
    if (node.type === "FunctionExpression" || node.type === "ArrowFunctionExpression") {
      return extractFunction(node).body;
    }
    if (node.type === "ArrayExpression") {
      return node.elements
        .filter(Boolean)
        .map((el: any) => extractFunction(el).body)
        .join("\n");
    }
    return gen(node);
  }
  const createdBody = buildHook("created");
  if (createdBody !== null) createdBlocks.push(createdBody);
  const mountedBody = buildHook("mounted");
  if (mountedBody !== null) lifecycleDecls.push(`__onMounted(function() {\n${mountedBody}\n});`);
  const activatedBody = buildHook("activated");
  if (activatedBody !== null) lifecycleDecls.push(`__onActivated(function() {\n${activatedBody}\n});`);
  const beforeDestroyBody = buildHook("beforeDestroy");
  if (beforeDestroyBody !== null) lifecycleDecls.push(`__onBeforeUnmount(function() {\n${beforeDestroyBody}\n});`);
  const destroyedBody = buildHook("destroyed");
  if (destroyedBody !== null) lifecycleDecls.push(`__onUnmounted(function() {\n${destroyedBody}\n});`);
  const updatedBody = buildHook("updated");
  if (updatedBody !== null) lifecycleDecls.push(`__onUpdated(function() {\n${updatedBody}\n});`);
  const deactivatedBody = buildHook("deactivated");
  if (deactivatedBody !== null) lifecycleDecls.push(`__onDeactivated(function() {\n${deactivatedBody}\n});`);
  const beforeRouteLeaveBody = buildHook("beforeRouteLeave");
  if (beforeRouteLeaveBody !== null) {
    const node = optionsByName.get("beforeRouteLeave");
    const f = extractFunction(node);
    lifecycleDecls.push(`__onBeforeRouteLeave(function(${f.params}) {\n${f.body}\n});`);
  }

  // Provide
  const provideDecls: string[] = [];
  const provideNode = optionsByName.get("provide");
  if (provideNode) {
    if (provideNode.type === "FunctionExpression" || provideNode.type === "ArrowFunctionExpression") {
      const body = provideNode.body;
      if (body.type === "BlockStatement") {
        for (const stmt of body.body) {
          if (stmt.type === "ReturnStatement" && stmt.argument && stmt.argument.type === "ObjectExpression") {
            for (const p of stmt.argument.properties) {
              if (p.type === "ObjectProperty") {
                provideDecls.push(`__provide(${JSON.stringify(propertyName(p))}, ${exprCode(p.value)});`);
              }
            }
          }
        }
      }
    } else if (provideNode.type === "ObjectExpression") {
      for (const p of provideNode.properties) {
        if (p.type === "ObjectProperty") {
          provideDecls.push(`__provide(${JSON.stringify(propertyName(p))}, ${exprCode(p.value)});`);
        }
      }
    }
  }

  // Top-level statements code
  const otherCode = otherStatements.map((s) => gen(s)).join("\n");

  // Build __state
  const stateParts: string[] = [];
  for (const p of propBoundKeys) {
    stateParts.push(`  get ${p}() { return ${p}.value; },`);
  }
  for (const key of dataKeysGenerated) {
    const varName = dataVarMap.get(key) || key;
    stateParts.push(
      `  get ${key}() { return ${varName}.value; },\n  set ${key}(v: DynamicValue) { ${varName}.value = v; },`
    );
  }
  for (const form of sortedForms) {
    stateParts.push(`  get ${form}() { return ${form}; },`);
  }
  for (const key of computedKeysGenerated) {
    stateParts.push(`  get ${key}() { return ${key}.value; },`);
  }
  for (const key of methodKeysGenerated) {
    stateParts.push(`  ${key}: ${key},`);
  }
  for (const key of filterKeysGenerated) {
    stateParts.push(`  ${key}: ${key},`);
  }
  // props that collided aren't in state; skip

  // Ref map
  const refMapEntries = sortedRefs.map((r) => `${JSON.stringify(r)}: __ref_${r}`).join(", ");

  const lines: string[] = [];
  lines.push(`import { ref as __ref, computed as __computed, watch as __watch, provide as __provide, onMounted as __onMounted, onActivated as __onActivated, onBeforeUnmount as __onBeforeUnmount, onUnmounted as __onUnmounted, onUpdated as __onUpdated, onDeactivated as __onDeactivated, nextTick as __nextTick } from "vue";`);
  lines.push(`import { useRoute as __useRoute, useRouter as __useRouter, onBeforeRouteLeave as __onBeforeRouteLeave } from "vue-router";`);
  lines.push(`import { useI18nLocale as __useI18nLocale } from "@/composables/useI18nLocale";`);
  lines.push(`import { createVuexCompatible as __createVuexCompatible } from "@/stores/vuex-compat";`);
  lines.push(`import { message as __message, confirm as __confirm, notification as __notification } from "@/utils/feedback";`);
  lines.push(`import { eventBus as __eventBus } from "@/utils/event-bus";`);
  lines.push(`import { createLegacyForm as __createLegacyForm } from "@/composables/useForm";`);
  for (const code of importCodes) lines.push(code);
  lines.push(`import type { DynamicValue } from "@/types/dynamic";`);
  if (nameValue) lines.push(`defineOptions({ name: ${JSON.stringify(nameValue)} });`);
  if (propsDecl) lines.push(propsDecl);
  lines.push(emitsDecl);
  lines.push(`function __getPath(obj: DynamicValue, pathValue: string): DynamicValue { const parts = pathValue.split("."); let cur = obj; for (const part of parts) { if (cur == null) return undefined; cur = cur[part]; } return cur; }`);
  if (otherCode) lines.push(otherCode);
  for (const c of componentAliases) lines.push(c);
  lines.push(`const __route = __useRoute();`);
  lines.push(`const __router = __useRouter();`);
  lines.push(`const { t: __t, locale: __locale } = __useI18nLocale();`);
  lines.push(`const __vuex = __createVuexCompatible();`);
  // form decls
  lines.push(...formDecls);
  lines.push(...refDecls);
  lines.push(...propDecls);
  lines.push(...refDeclsData);
  lines.push(...computedDecls);
  lines.push(...methodDecls);
  lines.push(...filterDecls);
  // state + vm
  lines.push(`const __state: Record<string, DynamicValue> = {\n${stateParts.join("\n")}\n};`);
  if (sortedRefs.length) {
    lines.push(`const __refsList: Record<string, DynamicValue> = { ${refMapEntries} };`);
  } else {
    lines.push(`const __refsList: Record<string, DynamicValue> = {};`);
  }
  lines.push(`const __refs = new Proxy({}, { get(_target, key) { if (typeof key !== "string") return undefined; const holder = __refsList[key]; return holder ? holder.value : undefined; }, set(_target, key, value) { if (typeof key === "string" && __refsList[key]) { __refsList[key].value = value; return true; } return false; } });`);
  lines.push(`const __i18nProxy: DynamicValue = { get locale() { return __locale.value; }, set locale(v: DynamicValue) { __locale.value = v; }, t: (...args: DynamicValue[]) => (__t as DynamicValue)(...args) };`);
  lines.push(`const __vm: DynamicValue = new Proxy(__state, {`);
  lines.push(`  get(target, key) {`);
  lines.push(`    if (typeof key !== "string") return undefined;`);
  lines.push(`    if (key in target) return target[key];`);
  lines.push(`    if (key === "$route") return __route;`);
  lines.push(`    if (key === "$router") return __router;`);
  lines.push(`    if (key === "$store") return __vuex.store;`);
  lines.push(`    if (key === "$refs") return __refs;`);
  lines.push(`    if (key === "$t") return __t;`);
  lines.push(`    if (key === "$i18n") return __i18nProxy;`);
  lines.push(`    if (key === "$message") return __message;`);
  lines.push(`    if (key === "$confirm") return __confirm;`);
  lines.push(`    if (key === "$notification") return __notification;`);
  lines.push(`    if (key === "$EventBus") return __eventBus;`);
  lines.push(`    if (key === "$nextTick") return __nextTick;`);
  lines.push(`    if (key === "$emit") return __emitDecl;`);
  lines.push(`    if (key === "$form") return { createForm: () => __createLegacyForm() };`);
  lines.push(`    return undefined;`);
  lines.push(`  },`);
  lines.push(`  set(target, key, value) {`);
  lines.push(`    if (typeof key === "string") {`);
  lines.push(`      const desc = Object.getOwnPropertyDescriptor(target, key);`);
  lines.push(`      if (desc && desc.set) { (target as DynamicValue)[key] = value; return true; }`);
  lines.push(`      if (!(key in target)) { target[key] = value; return true; }`);
  lines.push(`    }`);
  lines.push(`    return true;`);
  lines.push(`  }`);
  lines.push(`});`);
  for (const p of dataPreludeNodes) {
    lines.push(`${exprCode(p).replace(/(?<![.\w$])\$t\(/g, "__t(")};`);
  }
  lines.push(...dataInitLines);
  lines.push(...formInitLines);
  lines.push(...watchDecls);
  lines.push(...lifecycleDecls);
  lines.push(...provideDecls);
  for (const body of createdBlocks) {
    lines.push(`(() => {\n${body}\n})();`);
  }
  lines.push(`defineExpose(__vm);`);

  const stylesTail = source.slice(descriptor.script.loc.end.offset).replace(/^\s*<\/script>/, "");
  let newSource = `<template>\n${tplRes.template}\n</template>\n\n<script setup lang="ts">\n${lines.join("\n")}\n</script>`;
  if (descriptor.styles && descriptor.styles.length) {
    const styleStart = source.indexOf("<style", descriptor.script.loc.end.offset);
    if (styleStart >= 0) newSource += "\n" + source.slice(styleStart).trimEnd() + "\n";
  } else {
    newSource += "\n";
  }
  return newSource;
}

function walkVueFiles(dir: string): string[] {
  const out: string[] = [];
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) out.push(...walkVueFiles(full));
    else if (entry.name.endsWith(".vue")) out.push(full);
  }
  return out;
}

const args = process.argv.slice(2);
const files = args.length ? args.map((a) => path.resolve(a)) : walkVueFiles(SRC);
let changed = 0;
let failed = 0;
for (const file of files) {
  const source = fs.readFileSync(file, "utf-8");
  if (!source.includes("defineLooseComponent")) continue;
  try {
    const next = transformSfc(file, source);
    if (next !== source) {
      fs.writeFileSync(file, next, "utf-8");
      changed += 1;
    }
  } catch (err) {
    failed += 1;
    console.error(`[FAIL] ${path.relative(ROOT, file)}: ${(err as Error).stack || String(err)}`);
  }
}
for (const line of LOG) console.log(line);
console.log(`\nChanged ${changed} files, failed ${failed}, warnings ${LOG.length}`);
