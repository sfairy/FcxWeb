import type { DynamicValue } from "@/types/dynamic";
import { typeOfValue } from "@/utils/common/collection"; // Recovered webpack module 8999 from chunk-21f27fea.
// Extracted shared module 8999
var numericValue: DynamicValue = 1920,
  numericValue2: DynamicValue = 1080;
function resolveValue(fieldValue?: DynamicValue) {
  var selectedValue: DynamicValue = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 200,
    normalizedText: DynamicValue = String(null == fieldValue ? "" : fieldValue).replace(/\s+/g, " ").trim();
  return normalizedText.length > selectedValue ? normalizedText.slice(0, selectedValue) + "…" : normalizedText;
}
function parseAiJsonText(itemValue?: DynamicValue) {
  var stringValue: DynamicValue = String(null == itemValue ? "" : itemValue),
    computedValue: DynamicValue = function (fieldValue?: DynamicValue) {
      var normalizedText: DynamicValue = String(null == fieldValue ? "" : fieldValue).replace(/```(?:json)?/gi, "").replace(/```/g, ""),
        indexOfValue: DynamicValue = normalizedText.indexOf("{");
      if (indexOfValue < 0) return null;
      for (var numericValue: DynamicValue = 0, flagValue: DynamicValue = false, flagValue2: DynamicValue = false, localValue: DynamicValue = indexOfValue; localValue < normalizedText.length; localValue += 1) {
        var localValueValue: DynamicValue = normalizedText[localValue];
        if (flagValue) flagValue2 ? flagValue2 = false : "\\" === localValueValue ? flagValue2 = true : "\"" === localValueValue && (flagValue = false);else {
          if ("\"" === localValueValue) flagValue = true;else {
            if ("{" === localValueValue) numericValue += 1;else {
              if ("}" === localValueValue && (numericValue -= 1) == 0) return normalizedText.slice(indexOfValue, localValue + 1);
            }
          }
        }
      }
      return null;
    }(stringValue);
  if (!computedValue) throw new Error("AI 输出没有完整的 JSON 对象（可能被长度上限截断或返回了非 JSON 文本）：" + resolveValue(stringValue));
  try {
    return JSON.parse(computedValue);
  } catch (fieldValue: any) {
    try {
      var computedValue2: DynamicValue = function (lengthValue?: DynamicValue) {
        for (var textPayload: DynamicValue = "", flagValue: DynamicValue = false, flagValue2: DynamicValue = false, numericValue: DynamicValue = 0; numericValue < lengthValue.length; numericValue += 1) {
          var numericValue4Value: DynamicValue = lengthValue[numericValue];
          if (flagValue) {
            textPayload += numericValue4Value;
            flagValue2 ? flagValue2 = false : "\\" === numericValue4Value ? flagValue2 = true : "\"" === numericValue4Value && (flagValue = false);
          } else {
            if ("\"" !== numericValue4Value) {
              if ("," === numericValue4Value) {
                for (var combinedText: DynamicValue = numericValue + 1; combinedText < lengthValue.length && /\s/.test(lengthValue[combinedText]);) combinedText += 1;
                if ("}" === lengthValue[combinedText] || "]" === lengthValue[combinedText]) continue;
              }
              textPayload += numericValue4Value;
            } else {
              flagValue = true;
              textPayload += numericValue4Value;
            }
          }
        }
        return textPayload;
      }(computedValue);
      return JSON.parse(computedValue2);
    } catch (fieldValue: any) {}
    var endpointMap: DynamicValue = fieldValue && fieldValue.message ? fieldValue.message : String(fieldValue);
    throw new Error("AI 输出 JSON 语法错误：" + endpointMap + "；片段：" + resolveValue(computedValue));
  }
}
function parseAiScreenResponse(response?: DynamicValue) {
  var selectedValue: DynamicValue = response && response.data && "object" === typeOfValue(response.data) ? response.data : response || {};
  if (void 0 !== selectedValue.code && selectedValue.code !== 0 && "0" !== selectedValue.code) throw new Error(selectedValue.msg || "后端返回错误码 " + selectedValue.code);
  var selectedValue2: DynamicValue = void 0 !== selectedValue.result ? selectedValue.result : selectedValue;
  if ("string" == typeof selectedValue2 && (selectedValue2 = parseAiJsonText(selectedValue2)), !selectedValue2 || "object" !== typeOfValue(selectedValue2)) throw new Error("AI 返回内容为空");
  if (selectedValue2.components && Array.isArray(selectedValue2.components.cells) || !selectedValue2.data || !selectedValue2.data.components || !Array.isArray(selectedValue2.data.components.cells) || (selectedValue2 = selectedValue2.data), !selectedValue2.components || !Array.isArray(selectedValue2.components.cells) || selectedValue2.components.cells.length === 0) throw new Error("AI 返回内容缺少 components.cells");
  return selectedValue2;
}
function calculateScreenLayerSize(layerValue?: DynamicValue, widthValue?: DynamicValue) {
  var selectedValue: DynamicValue = layerValue && layerValue.layer || {},
    selectedValue2: DynamicValue = Number(widthValue && widthValue.width) || Number(selectedValue.width) || numericValue,
    selectedValue3: DynamicValue = Number(widthValue && widthValue.height) || Number(selectedValue.height) || numericValue2,
    selectedValue4: DynamicValue = layerValue && layerValue.components && Array.isArray(layerValue.components.cells) ? layerValue.components.cells : [],
    itemList: DynamicValue = [],
    secondaryUuidList: DynamicValue = [],
    aiProviders: DynamicValue = [];
  return selectedValue4.forEach(function (entryItem?: DynamicValue, itemIndex?: DynamicValue) {
    var selectedValue: DynamicValue = entryItem && (entryItem.name || entryItem.shape) || "第 " + (itemIndex + 1) + " 个组件";
    if (entryItem && "object" === typeOfValue(entryItem) && entryItem.shape) {
      var numericValue: DynamicValue = Number(entryItem.x),
        numericValue2: DynamicValue = Number(entryItem.y),
        numericValue3: DynamicValue = Number(entryItem.width),
        numericValue4: DynamicValue = Number(entryItem.height);
      if (![numericValue, numericValue2, numericValue3, numericValue4].every(Number.isFinite) || numericValue3 <= 0 || numericValue4 <= 0) aiProviders.push(selectedValue);else {
        var minValue: DynamicValue = Math.min(numericValue3, selectedValue2),
          minValue2: DynamicValue = Math.min(numericValue4, selectedValue3),
          minValue3: DynamicValue = Math.min(Math.max(0, numericValue), selectedValue2 - minValue),
          minValue4: DynamicValue = Math.min(Math.max(0, numericValue2), selectedValue3 - minValue2);
        minValue3 === numericValue && minValue4 === numericValue2 && minValue === numericValue3 && minValue2 === numericValue4 || secondaryUuidList.push(selectedValue);
        entryItem.x = minValue3;
        entryItem.y = minValue4;
        entryItem.width = minValue;
        entryItem.height = minValue2;
        entryItem.position && "object" === typeOfValue(entryItem.position) && (entryItem.position.x = minValue3, entryItem.position.y = minValue4);
        entryItem.size && "object" === typeOfValue(entryItem.size) && (entryItem.size.width = minValue, entryItem.size.height = minValue2);
        var selectedValue2: DynamicValue = entryItem.data && entryItem.data.detail && entryItem.data.detail.style ? entryItem.data.detail.style.position : null;
        selectedValue2 && "object" === typeOfValue(selectedValue2) && (selectedValue2.x = minValue3, selectedValue2.y = minValue4, selectedValue2.w = minValue, selectedValue2.h = minValue2);
        itemList.push(entryItem);
      }
    } else aiProviders.push(selectedValue);
  }), layerValue.components.cells = itemList, {
    payload: layerValue,
    clamped: secondaryUuidList,
    dropped: aiProviders
  };
}
export { parseAiJsonText };
export { parseAiScreenResponse };
export { calculateScreenLayerSize };