import type { DynamicValue } from "@/types/dynamic";
import { toArray } from "@/utils/common/collection";
import { mergeRecords } from "@/utils/common/collection";
import { message as __message, confirm as __confirm, notification as __notification } from "@/utils/feedback";
export function normaliseParameters(this: DynamicValue, filterValue?: DynamicValue) {
  return Array.isArray(filterValue) ? filterValue.filter(function (this: DynamicValue, entryItemAuxiliary?: DynamicValue) {
    return entryItemAuxiliary && entryItemAuxiliary.name;
  }).map(function (this: DynamicValue, entryItemAlternate?: DynamicValue, itemIndex?: DynamicValue) {
    return {
      name: String(entryItemAlternate.name),
      label: entryItemAlternate.label || entryItemAlternate.name,
      type: entryItemAlternate.type || "text",
      required: Boolean(entryItemAlternate.required),
      defaultValue: void 0 !== entryItemAlternate.defaultValue ? entryItemAlternate.defaultValue : void 0 !== entryItemAlternate.default ? entryItemAlternate.default : "",
      optionsText: Array.isArray(entryItemAlternate.options) ? entryItemAlternate.options.join(",") : "",
      _key: "".concat(entryItemAlternate.name, "-").concat(itemIndex, "-").concat(Date.now())
    };
  }) : [];
}
export function serialiseParameters(this: DynamicValue) {
  var valueSet = new Set();
  return this.parameters.map(function (this: DynamicValue, entryItemBackup?: DynamicValue) {
    var normalizedTextTertiary = String(entryItemBackup.name || "").trim();
    if (!/^[A-Za-z][A-Za-z0-9_.-]{0,63}$/.test(normalizedTextTertiary)) throw new Error("参数名无效：".concat(normalizedTextTertiary || "空名称"));
    if (valueSet.has(normalizedTextTertiary)) throw new Error("参数名重复：".concat(normalizedTextTertiary));
    valueSet.add(normalizedTextTertiary);
    var entityRecord: Record<string, DynamicValue> = {
      name: normalizedTextTertiary,
      label: String(entryItemBackup.label || normalizedTextTertiary).trim(),
      type: entryItemBackup.type || "text",
      required: Boolean(entryItemBackup.required),
      defaultValue: entryItemBackup.defaultValue
    };
    return "select" !== entityRecord.type && "multiSelect" !== entityRecord.type || (entityRecord.options = String(entryItemBackup.optionsText || "").split(/[，,\n]/).map(function (this: DynamicValue, entryItemCached?: DynamicValue) {
      return entryItemCached.trim();
    }).filter(Boolean)), entityRecord;
  });
}
export function normaliseConditionRules(this: DynamicValue, optionValue?: DynamicValue) {
  return (Array.isArray(optionValue) ? optionValue : []).map(function (this: DynamicValue, entryItemCandidate?: DynamicValue, itemIndexSecondary?: DynamicValue) {
    return {
      field: String(entryItemCandidate.field || ""),
      operator: entryItemCandidate.operator || "eq",
      value: void 0 === entryItemCandidate.value || null === entryItemCandidate.value ? "" : String(entryItemCandidate.value),
      style: {
        color: entryItemCandidate.style && entryItemCandidate.style.color || "#cf1322",
        background: entryItemCandidate.style && entryItemCandidate.style.background || "#fff1f0",
        bold: Boolean(entryItemCandidate.style && entryItemCandidate.style.bold),
        italic: Boolean(entryItemCandidate.style && entryItemCandidate.style.italic)
      },
      hideRow: Boolean(entryItemCandidate.hideRow),
      stopIfTrue: Boolean(entryItemCandidate.stopIfTrue),
      _key: entryItemCandidate._key || "condition-".concat(itemIndexSecondary, "-").concat(Date.now())
    };
  });
}
export function serialiseConditionRules(this: DynamicValue) {
  return this.conditionRules.map(function (this: DynamicValue, entryItemCaptured?: DynamicValue, itemIndexTertiary?: DynamicValue) {
    if (!entryItemCaptured.field) throw new Error("第 ".concat(itemIndexTertiary + 1, " 条条件格式请选择字段"));
    return {
      field: entryItemCaptured.field,
      operator: entryItemCaptured.operator || "eq",
      value: entryItemCaptured.value,
      style: mergeRecords({}, entryItemCaptured.style),
      hideRow: Boolean(entryItemCaptured.hideRow),
      stopIfTrue: Boolean(entryItemCaptured.stopIfTrue)
    };
  });
}
export function addConditionRule(this: DynamicValue) {
  this.conditionRules.push({
    field: this.fields[0] ? this.fields[0].name : "",
    operator: "eq",
    value: "",
    style: {
      color: "#cf1322",
      background: "#fff1f0",
      bold: false,
      italic: false
    },
    hideRow: false,
    stopIfTrue: false,
    _key: "condition-".concat(Date.now(), "-").concat(this.conditionRules.length)
  });
}
export function removeConditionRule(this: DynamicValue, inputValue?: DynamicValue) {
  this.conditionRules.splice(inputValue, 1);
}
export function addParameter(this: DynamicValue) {
  var combinedTextSecondary = this.parameters.length + 1;
  this.parameters.push({
    name: "parameter".concat(combinedTextSecondary),
    label: "参数".concat(combinedTextSecondary),
    type: "text",
    required: false,
    defaultValue: "",
    optionsText: "",
    _key: "parameter-".concat(Date.now(), "-").concat(combinedTextSecondary)
  });
}
export function removeParameter(this: DynamicValue, resultValue?: DynamicValue) {
  this.parameters.splice(resultValue, 1);
}
export function pruneConditionRules(this: DynamicValue) {
  if (this.conditionRules.length && this.fields.length) {
    var valueSetSecondary = new Set(this.fields.map(function (this: DynamicValue, entryItemPrepared?: DynamicValue) {
        return entryItemPrepared.name;
      })),
      itemListQuaternary: DynamicValue[] = [];
    this.conditionRules = this.conditionRules.filter(function (this: DynamicValue, entryItemPrimary?: DynamicValue) {
      return !(entryItemPrimary.field && !valueSetSecondary.has(entryItemPrimary.field)) || (itemListQuaternary.push(entryItemPrimary.field), false);
    });
    itemListQuaternary.length && __message.warning(this.$t("customReport.designerConditionFieldRemoved", {
      fields: toArray(new Set(itemListQuaternary)).join("、")
    }));
  }
}