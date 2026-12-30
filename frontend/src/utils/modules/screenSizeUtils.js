import typeofValue from "@babel/runtime/helpers/esm/typeof"; // Recovered webpack module 8999 from chunk-21f27fea.
// Extracted shared module 8999
var numericValue = 1920,
  numericValue2 = 1080;
function resolveValue(value) {
  var selectedValue = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 200,
    normalizedText = String(null == value ? "" : value).replace(/\s+/g, " ").trim();
  return normalizedText.length > selectedValue ? normalizedText.slice(0, selectedValue) + "…" : normalizedText;
}
function parseAiJsonText2(itemValue) {
  var stringValue = String(null == itemValue ? "" : itemValue),
    computedValue = function (currentValue) {
      var normalizedText2 = String(null == currentValue ? "" : currentValue).replace(/```(?:json)?/gi, "").replace(/```/g, ""),
        indexOfValue = normalizedText2.indexOf("{");
      if (indexOfValue < 0) return null;
      for (var numericValue3 = 0, flagValue = false, flagValue2 = false, localValue = indexOfValue; localValue < normalizedText2.length; localValue += 1) {
        var localValueValue = normalizedText2[localValue];
        if (flagValue) flagValue2 ? flagValue2 = false : "\\" === localValueValue ? flagValue2 = true : "\"" === localValueValue && (flagValue = false);else {
          if ("\"" === localValueValue) flagValue = true;else {
            if ("{" === localValueValue) numericValue3 += 1;else {
              if ("}" === localValueValue && (numericValue3 -= 1) == 0) return normalizedText2.slice(indexOfValue, localValue + 1);
            }
          }
        }
      }
      return null;
    }(stringValue);
  if (!computedValue) throw new Error("AI 输出没有完整的 JSON 对象（可能被长度上限截断或返回了非 JSON 文本）：" + resolveValue(stringValue));
  try {
    return JSON.parse(computedValue);
  } catch (localValue2) {
    try {
      var computedValue2 = function (lengthValue) {
        for (var textValue = "", flagValue3 = false, flagValue4 = false, numericValue4 = 0; numericValue4 < lengthValue.length; numericValue4 += 1) {
          var numericValue4Value = lengthValue[numericValue4];
          if (flagValue3) {
            textValue += numericValue4Value;
            flagValue4 ? flagValue4 = false : "\\" === numericValue4Value ? flagValue4 = true : "\"" === numericValue4Value && (flagValue3 = false);
          } else {
            if ("\"" !== numericValue4Value) {
              if ("," === numericValue4Value) {
                for (var combinedText = numericValue4 + 1; combinedText < lengthValue.length && /\s/.test(lengthValue[combinedText]);) combinedText += 1;
                if ("}" === lengthValue[combinedText] || "]" === lengthValue[combinedText]) continue;
              }
              textValue += numericValue4Value;
            } else {
              flagValue3 = true;
              textValue += numericValue4Value;
            }
          }
        }
        return textValue;
      }(computedValue);
      return JSON.parse(computedValue2);
    } catch (localValue3) {}
    var selectedValue2 = localValue2 && localValue2.message ? localValue2.message : String(localValue2);
    throw new Error("AI 输出 JSON 语法错误：" + selectedValue2 + "；片段：" + resolveValue(computedValue));
  }
}
function parseAiScreenResponse2(response) {
  var selectedValue3 = response && response.data && "object" === typeofValue(response.data) ? response.data : response || {};
  if (void 0 !== selectedValue3.code && selectedValue3.code !== 0 && "0" !== selectedValue3.code) throw new Error(selectedValue3.msg || "后端返回错误码 " + selectedValue3.code);
  var selectedValue4 = void 0 !== selectedValue3.result ? selectedValue3.result : selectedValue3;
  if ("string" == typeof selectedValue4 && (selectedValue4 = parseAiJsonText2(selectedValue4)), !selectedValue4 || "object" !== typeofValue(selectedValue4)) throw new Error("AI 返回内容为空");
  if (selectedValue4.components && Array.isArray(selectedValue4.components.cells) || !selectedValue4.data || !selectedValue4.data.components || !Array.isArray(selectedValue4.data.components.cells) || (selectedValue4 = selectedValue4.data), !selectedValue4.components || !Array.isArray(selectedValue4.components.cells) || selectedValue4.components.cells.length === 0) throw new Error("AI 返回内容缺少 components.cells");
  return selectedValue4;
}
function calculateScreenLayerSize2(layerValue, widthValue) {
  var selectedValue5 = layerValue && layerValue.layer || {},
    selectedValue6 = Number(widthValue && widthValue.width) || Number(selectedValue5.width) || numericValue,
    selectedValue7 = Number(widthValue && widthValue.height) || Number(selectedValue5.height) || numericValue2,
    selectedValue8 = layerValue && layerValue.components && Array.isArray(layerValue.components.cells) ? layerValue.components.cells : [],
    itemList = [],
    itemList2 = [],
    itemList3 = [];
  return selectedValue8.forEach(function (item, itemIndex) {
    var selectedValue9 = item && (item.name || item.shape) || "第 " + (itemIndex + 1) + " 个组件";
    if (item && "object" === typeofValue(item) && item.shape) {
      var numericValue5 = Number(item.x),
        numericValue6 = Number(item.y),
        numericValue7 = Number(item.width),
        numericValue8 = Number(item.height);
      if (![numericValue5, numericValue6, numericValue7, numericValue8].every(Number.isFinite) || numericValue7 <= 0 || numericValue8 <= 0) itemList3.push(selectedValue9);else {
        var minValue = Math.min(numericValue7, selectedValue6),
          minValue2 = Math.min(numericValue8, selectedValue7),
          minValue3 = Math.min(Math.max(0, numericValue5), selectedValue6 - minValue),
          minValue4 = Math.min(Math.max(0, numericValue6), selectedValue7 - minValue2);
        minValue3 === numericValue5 && minValue4 === numericValue6 && minValue === numericValue7 && minValue2 === numericValue8 || itemList2.push(selectedValue9);
        item.x = minValue3;
        item.y = minValue4;
        item.width = minValue;
        item.height = minValue2;
        item.position && "object" === typeofValue(item.position) && (item.position.x = minValue3, item.position.y = minValue4);
        item.size && "object" === typeofValue(item.size) && (item.size.width = minValue, item.size.height = minValue2);
        var selectedValue10 = item.data && item.data.detail && item.data.detail.style ? item.data.detail.style.position : null;
        selectedValue10 && "object" === typeofValue(selectedValue10) && (selectedValue10.x = minValue3, selectedValue10.y = minValue4, selectedValue10.w = minValue, selectedValue10.h = minValue2);
        itemList.push(item);
      }
    } else itemList3.push(selectedValue9);
  }), layerValue.components.cells = itemList, {
    payload: layerValue,
    clamped: itemList2,
    dropped: itemList3
  };
}
export { parseAiJsonText2 as parseAiJsonText };
export { parseAiScreenResponse2 as parseAiScreenResponse };
export { calculateScreenLayerSize2 as calculateScreenLayerSize };