import type { DynamicValue } from "@/types/dynamic";
import { typeOfValue } from "@/utils/common/collection"; // Recovered webpack module 8999 from chunk-21f27fea.
// Extracted shared module 8999
var numericValue: DynamicValue = 1920,
  numericValueSecondary: DynamicValue = 1080;
function resolveValue(fieldValue?: DynamicValue, ..._extraArgs: DynamicValue[]) {
  var selectedValue: DynamicValue = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 200,
    normalizedText: DynamicValue = String(null == fieldValue ? "" : fieldValue).replace(/\s+/g, " ").trim();
  return normalizedText.length > selectedValue ? normalizedText.slice(0, selectedValue) + "…" : normalizedText;
}
function parseAiJsonText(itemValue?: DynamicValue) {
  var stringValue: DynamicValue = String(null == itemValue ? "" : itemValue),
    computedValue: DynamicValue = function (currentFieldValue?: DynamicValue) {
      var normalizedTextSecondary: DynamicValue = String(null == currentFieldValue ? "" : currentFieldValue).replace(/```(?:json)?/gi, "").replace(/```/g, ""),
        indexOfValue: DynamicValue = normalizedTextSecondary.indexOf("{");
      if (indexOfValue < 0) return null;
      for (var numericValueTertiary: DynamicValue = 0, flagValue = false, flagValueSecondary = false, localValue = indexOfValue; localValue < normalizedTextSecondary.length; localValue += 1) {
        var localValueValue: DynamicValue = normalizedTextSecondary[localValue];
        if (flagValue) flagValueSecondary ? flagValueSecondary = false : "\\" === localValueValue ? flagValueSecondary = true : "\"" === localValueValue && (flagValue = false);else {
          if ("\"" === localValueValue) flagValue = true;else {
            if ("{" === localValueValue) numericValueTertiary += 1;else {
              if ("}" === localValueValue && (numericValueTertiary -= 1) == 0) return normalizedTextSecondary.slice(indexOfValue, localValue + 1);
            }
          }
        }
      }
      return null;
    }(stringValue);
  if (!computedValue) throw new Error("AI 输出没有完整的 JSON 对象（可能被长度上限截断或返回了非 JSON 文本）：" + resolveValue(stringValue));
  try {
    return JSON.parse(computedValue);
  } catch (currentFieldValueSecondary: DynamicValue) {
    try {
      var computedValueSecondary: DynamicValue = function (lengthValue?: DynamicValue) {
        for (var textPayload: DynamicValue = "", flagValueTertiary = false, flagValueQuaternary = false, numericValueQuaternary = 0; numericValueQuaternary < lengthValue.length; numericValueQuaternary += 1) {
          var numericValue4Value: DynamicValue = lengthValue[numericValueQuaternary];
          if (flagValueTertiary) {
            textPayload += numericValue4Value;
            flagValueQuaternary ? flagValueQuaternary = false : "\\" === numericValue4Value ? flagValueQuaternary = true : "\"" === numericValue4Value && (flagValueTertiary = false);
          } else {
            if ("\"" !== numericValue4Value) {
              if ("," === numericValue4Value) {
                for (var combinedText: DynamicValue = numericValueQuaternary + 1; combinedText < lengthValue.length && /\s/.test(lengthValue[combinedText]);) combinedText += 1;
                if ("}" === lengthValue[combinedText] || "]" === lengthValue[combinedText]) continue;
              }
              textPayload += numericValue4Value;
            } else {
              flagValueTertiary = true;
              textPayload += numericValue4Value;
            }
          }
        }
        return textPayload;
      }(computedValue);
      return JSON.parse(computedValueSecondary);
    } catch (currentFieldValueTertiary: DynamicValue) {}
    var selectedValueSecondary: DynamicValue = currentFieldValueSecondary && currentFieldValueSecondary.message ? currentFieldValueSecondary.message : String(currentFieldValueSecondary);
    throw new Error("AI 输出 JSON 语法错误：" + selectedValueSecondary + "；片段：" + resolveValue(computedValue));
  }
}
function parseAiScreenResponse(response?: DynamicValue) {
  var selectedValueTertiary: DynamicValue = response && response.data && "object" === typeOfValue(response.data) ? response.data : response || {};
  if (void 0 !== selectedValueTertiary.code && selectedValueTertiary.code !== 0 && "0" !== selectedValueTertiary.code) throw new Error(selectedValueTertiary.msg || "后端返回错误码 " + selectedValueTertiary.code);
  var selectedValueQuaternary: DynamicValue = void 0 !== selectedValueTertiary.result ? selectedValueTertiary.result : selectedValueTertiary;
  if ("string" == typeof selectedValueQuaternary && (selectedValueQuaternary = parseAiJsonText(selectedValueQuaternary)), !selectedValueQuaternary || "object" !== typeOfValue(selectedValueQuaternary)) throw new Error("AI 返回内容为空");
  if (selectedValueQuaternary.components && Array.isArray(selectedValueQuaternary.components.cells) || !selectedValueQuaternary.data || !selectedValueQuaternary.data.components || !Array.isArray(selectedValueQuaternary.data.components.cells) || (selectedValueQuaternary = selectedValueQuaternary.data), !selectedValueQuaternary.components || !Array.isArray(selectedValueQuaternary.components.cells) || selectedValueQuaternary.components.cells.length === 0) throw new Error("AI 返回内容缺少 components.cells");
  return selectedValueQuaternary;
}
function calculateScreenLayerSize(layerValue?: DynamicValue, widthValue?: DynamicValue) {
  var selectedValueQuinary: DynamicValue = layerValue && layerValue.layer || {},
    selectedValueSenary: DynamicValue = Number(widthValue && widthValue.width) || Number(selectedValueQuinary.width) || numericValue,
    selectedValueSeptenary: DynamicValue = Number(widthValue && widthValue.height) || Number(selectedValueQuinary.height) || numericValueSecondary,
    selectedValueOctonary: DynamicValue = layerValue && layerValue.components && Array.isArray(layerValue.components.cells) ? layerValue.components.cells : [],
    itemList: DynamicValue = [],
    secondaryUuidList: DynamicValue = [],
    itemListTertiary: DynamicValue = [];
  return selectedValueOctonary.forEach(function (entryItem?: DynamicValue, itemIndex?: DynamicValue) {
    var selectedValueNonary: DynamicValue = entryItem && (entryItem.name || entryItem.shape) || "第 " + (itemIndex + 1) + " 个组件";
    if (entryItem && "object" === typeOfValue(entryItem) && entryItem.shape) {
      var numericValueQuinary: DynamicValue = Number(entryItem.x),
        numericValueSenary: DynamicValue = Number(entryItem.y),
        numericValueSeptenary: DynamicValue = Number(entryItem.width),
        numericValueOctonary: DynamicValue = Number(entryItem.height);
      if (![numericValueQuinary, numericValueSenary, numericValueSeptenary, numericValueOctonary].every(Number.isFinite) || numericValueSeptenary <= 0 || numericValueOctonary <= 0) itemListTertiary.push(selectedValueNonary);else {
        var minValue: DynamicValue = Math.min(numericValueSeptenary, selectedValueSenary),
          minValueSecondary: DynamicValue = Math.min(numericValueOctonary, selectedValueSeptenary),
          minValueTertiary: DynamicValue = Math.min(Math.max(0, numericValueQuinary), selectedValueSenary - minValue),
          minValueQuaternary: DynamicValue = Math.min(Math.max(0, numericValueSenary), selectedValueSeptenary - minValueSecondary);
        minValueTertiary === numericValueQuinary && minValueQuaternary === numericValueSenary && minValue === numericValueSeptenary && minValueSecondary === numericValueOctonary || secondaryUuidList.push(selectedValueNonary);
        entryItem.x = minValueTertiary;
        entryItem.y = minValueQuaternary;
        entryItem.width = minValue;
        entryItem.height = minValueSecondary;
        entryItem.position && "object" === typeOfValue(entryItem.position) && (entryItem.position.x = minValueTertiary, entryItem.position.y = minValueQuaternary);
        entryItem.size && "object" === typeOfValue(entryItem.size) && (entryItem.size.width = minValue, entryItem.size.height = minValueSecondary);
        var selectedValueDenary: DynamicValue = entryItem.data && entryItem.data.detail && entryItem.data.detail.style ? entryItem.data.detail.style.position : null;
        selectedValueDenary && "object" === typeOfValue(selectedValueDenary) && (selectedValueDenary.x = minValueTertiary, selectedValueDenary.y = minValueQuaternary, selectedValueDenary.w = minValue, selectedValueDenary.h = minValueSecondary);
        itemList.push(entryItem);
      }
    } else itemListTertiary.push(selectedValueNonary);
  }), layerValue.components.cells = itemList, {
    payload: layerValue,
    clamped: secondaryUuidList,
    dropped: itemListTertiary
  };
}
export { parseAiJsonText };
export { parseAiScreenResponse };
export { calculateScreenLayerSize };