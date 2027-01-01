import type { DynamicValue } from "@/types/dynamic";
import { toArray } from "@/utils/common/collection";
import { mergeRecords } from "@/utils/common/collection";
import { message as __message, confirm as __confirm, notification as __notification } from "@/utils/feedback";
export function normaliseParameters(this: DynamicValue, filterValue?: DynamicValue) {
  return Array.isArray(filterValue) ? filterValue.filter(function (this: DynamicValue, entryItem?: DynamicValue) {
    return entryItem && entryItem.name;
  }).map(function (this: DynamicValue, entryItem?: DynamicValue, itemIndex?: DynamicValue) {
    return {
      name: String(entryItem.name),
      label: entryItem.label || entryItem.name,
      type: entryItem.type || "text",
      required: Boolean(entryItem.required),
      defaultValue: void 0 !== entryItem.defaultValue ? entryItem.defaultValue : void 0 !== entryItem.default ? entryItem.default : "",
      optionsText: Array.isArray(entryItem.options) ? entryItem.options.join(",") : "",
      _key: "".concat(entryItem.name, "-").concat(itemIndex, "-").concat(Date.now())
    };
  }) : [];
}
export function serialiseParameters(this: DynamicValue) {
  var valueSet: DynamicValue = new Set();
  return this.parameters.map(function (this: DynamicValue, entryItem?: DynamicValue) {
    var normalizedText: DynamicValue = String(entryItem.name || "").trim();
    if (!/^[A-Za-z][A-Za-z0-9_.-]{0,63}$/.test(normalizedText)) throw new Error("参数名无效：".concat(normalizedText || "空名称"));
    if (valueSet.has(normalizedText)) throw new Error("参数名重复：".concat(normalizedText));
    valueSet.add(normalizedText);
    var entityRecord: Record<string, DynamicValue> = {
      name: normalizedText,
      label: String(entryItem.label || normalizedText).trim(),
      type: entryItem.type || "text",
      required: Boolean(entryItem.required),
      defaultValue: entryItem.defaultValue
    };
    return "select" !== entityRecord.type && "multiSelect" !== entityRecord.type || (entityRecord.options = String(entryItem.optionsText || "").split(/[，,\n]/).map(function (this: DynamicValue, entryItem?: DynamicValue) {
      return entryItem.trim();
    }).filter(Boolean)), entityRecord;
  });
}
export function normaliseConditionRules(this: DynamicValue, optionValue?: DynamicValue) {
  return (Array.isArray(optionValue) ? optionValue : []).map(function (this: DynamicValue, entryItem?: DynamicValue, itemIndex?: DynamicValue) {
    return {
      field: String(entryItem.field || ""),
      operator: entryItem.operator || "eq",
      value: void 0 === entryItem.value || null === entryItem.value ? "" : String(entryItem.value),
      style: {
        color: entryItem.style && entryItem.style.color || "#cf1322",
        background: entryItem.style && entryItem.style.background || "#fff1f0",
        bold: Boolean(entryItem.style && entryItem.style.bold),
        italic: Boolean(entryItem.style && entryItem.style.italic)
      },
      hideRow: Boolean(entryItem.hideRow),
      stopIfTrue: Boolean(entryItem.stopIfTrue),
      _key: entryItem._key || "condition-".concat(itemIndex, "-").concat(Date.now())
    };
  });
}
export function serialiseConditionRules(this: DynamicValue) {
  return this.conditionRules.map(function (this: DynamicValue, entryItem?: DynamicValue, itemIndex?: DynamicValue) {
    if (!entryItem.field) throw new Error("第 ".concat(itemIndex + 1, " 条条件格式请选择字段"));
    return {
      field: entryItem.field,
      operator: entryItem.operator || "eq",
      value: entryItem.value,
      style: mergeRecords({}, entryItem.style),
      hideRow: Boolean(entryItem.hideRow),
      stopIfTrue: Boolean(entryItem.stopIfTrue)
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
  var combinedText: DynamicValue = this.parameters.length + 1;
  this.parameters.push({
    name: "parameter".concat(combinedText),
    label: "参数".concat(combinedText),
    type: "text",
    required: false,
    defaultValue: "",
    optionsText: "",
    _key: "parameter-".concat(Date.now(), "-").concat(combinedText)
  });
}
export function removeParameter(this: DynamicValue, resultValue?: DynamicValue) {
  this.parameters.splice(resultValue, 1);
}
export function pruneConditionRules(this: DynamicValue) {
  if (this.conditionRules.length && this.fields.length) {
    var valueSet: DynamicValue = new Set(this.fields.map(function (this: DynamicValue, entryItem?: DynamicValue) {
        return entryItem.name;
      })),
      aiEmbeddingProviders: DynamicValue = [];
    this.conditionRules = this.conditionRules.filter(function (this: DynamicValue, entryItem?: DynamicValue) {
      return !(entryItem.field && !valueSet.has(entryItem.field)) || (aiEmbeddingProviders.push(entryItem.field), false);
    });
    aiEmbeddingProviders.length && __message.warning(this.$t("customReport.designerConditionFieldRemoved", {
      fields: toArray(new Set(aiEmbeddingProviders)).join("、")
    }));
  }
}