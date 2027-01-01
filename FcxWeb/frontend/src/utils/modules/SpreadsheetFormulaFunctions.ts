// Recovered webpack module 8cea from chunk-113db975.
// Extracted shared module 8cea

import type { DynamicValue } from "@/types/dynamic";
var valueSet: DynamicValue = new Set(["ABS", "AND", "AVG", "AVERAGE", "AVERAGEIF", "AVERAGEIFS", "CEILING", "CEILING.MATH", "CONCAT", "CONCATENATE", "COUNT", "COUNTA", "COUNTIF", "COUNTIFS", "DATE", "DAY", "DELTA", "FALSE", "FIRST", "FLOOR", "FLOOR.MATH", "IF", "IFERROR", "IFNA", "INDEX", "INT", "ISBLANK", "ISERROR", "ISNA", "ISNUMBER", "ISTEXT", "LAST", "LEFT", "LEN", "LOWER", "MATCH", "MAX", "MIN", "MOD", "MONTH", "NA", "NOT", "NOW", "NULL", "OR", "PI", "POWER", "RIGHT", "ROUND", "ROUNDDOWN", "ROUNDUP", "SIGN", "SQRT", "SUM", "SUMIF", "SUMIFS", "SWITCH", "TAG", "TAGTIME", "TEXT", "TODAY", "TRIM", "TRUE", "UPPER", "VALUE", "VLOOKUP", "YEAR"]);
function isFiniteResult(fieldValue?: DynamicValue, itemValue?: DynamicValue) {
  var numericValue: DynamicValue = Number(fieldValue);
  return Number.isFinite(numericValue) ? numericValue : itemValue;
}
function resolveValue(fieldValue?: DynamicValue) {
  for (var textPayload: DynamicValue = "", combinedText: DynamicValue = isFiniteResult(fieldValue, -1) + 1; combinedText > 0;) {
    var computedValue: DynamicValue = (combinedText - 1) % 26;
    textPayload = String.fromCharCode(65 + computedValue) + textPayload;
    combinedText = Math.floor((combinedText - 1) / 26);
  }
  return textPayload;
}
function resolveValue2(fieldValue?: DynamicValue) {
  return /^\$?[A-Z]{1,3}\$?\d+$/i.test(String(fieldValue || ""));
}
function resolveValue3(entryValue?: DynamicValue) {
  var stringValue: DynamicValue = String(entryValue || "");
  return /^[A-Za-z_\u0080-\uFFFF][A-Za-z0-9_\u0080-\uFFFF]*$/.test(stringValue) && !resolveValue2(stringValue) && !valueSet.has(stringValue.toUpperCase());
}
function formattedText(dataValue?: DynamicValue) {
  var selectedValue: DynamicValue = String(dataValue || "").replace(/[^A-Za-z0-9_\u0080-\uFFFF]/g, "_").replace(/^_+/, "") || "value";
  return "field_".concat(selectedValue);
}
function resolveValue4(fieldsValue?: DynamicValue) {
  var valueMap: DynamicValue = new Map();
  return (fieldsValue && fieldsValue.fields || []).forEach(function (entryItem?: DynamicValue) {
    var computedValue: DynamicValue = function (recordItem?: DynamicValue) {
        return recordItem && (recordItem.field || recordItem.name || recordItem.key);
      }(entryItem),
      computedValue2: DynamicValue = isFiniteResult(entryItem && entryItem.column, -1);
    if (computedValue && !(computedValue2 < 0)) {
      var fieldRecord: DynamicValue = {
        field: String(computedValue),
        column: computedValue2,
        name: resolveValue3(computedValue) ? String(computedValue) : formattedText(computedValue)
      };
      valueMap.set(fieldRecord.field, fieldRecord);
      valueMap.set(fieldRecord.field.toLowerCase(), fieldRecord);
      valueMap.set(fieldRecord.name, fieldRecord);
      valueMap.set(fieldRecord.name.toLowerCase(), fieldRecord);
    }
  }), valueMap;
}
function getResult(getValue?: DynamicValue, optionValue?: DynamicValue) {
  return getValue.get(optionValue) || getValue.get(String(optionValue).toLowerCase());
}
function formattedText2(columnValue?: DynamicValue, inputValue?: DynamicValue) {
  var maxValue: DynamicValue = Math.max(isFiniteResult(inputValue, 0), 0);
  return "".concat(resolveValue(columnValue.column)).concat(maxValue + 1);
}
function createFormulaFunctionDefinition(resultValue?: DynamicValue, detailRowValue?: DynamicValue, ...args: DynamicValue[]) {
  var endpointMap: DynamicValue = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
  return "string" == typeof resultValue && resultValue ? function (lengthValue?: DynamicValue, itemIndex?: DynamicValue, itemIndex2?: DynamicValue, itemIndex3?: DynamicValue) {
    for (var textPayload: DynamicValue = "", numericValue: DynamicValue = 0; numericValue < lengthValue.length;) {
      var numericValue2Value: DynamicValue = lengthValue[numericValue];
      if ("\"" !== numericValue2Value && "'" !== numericValue2Value) {
        var matchValue: DynamicValue = lengthValue.slice(numericValue).match(/^\{\{\s*([^{}]+?)\s*\}\}/);
        if (matchValue) {
          var computedValue: DynamicValue = getResult(itemIndex, matchValue[1].trim());
          textPayload += computedValue ? formattedText2(computedValue, itemIndex2) : matchValue[0];
          numericValue += matchValue[0].length;
        } else {
          if (/[A-Za-z_\u0080-\uFFFF]/.test(numericValue2Value)) {
            var matchValue2: DynamicValue = lengthValue.slice(numericValue).match(/^[A-Za-z_\u0080-\uFFFF][A-Za-z0-9_.\u0080-\uFFFF]*/),
              selectedValue: DynamicValue = matchValue2 ? matchValue2[0] : numericValue2Value,
              computedValue2: DynamicValue = getResult(itemIndex, selectedValue),
              trimStartValue: DynamicValue = lengthValue.slice(numericValue + selectedValue.length).trimStart(),
              trimEndValue: DynamicValue = lengthValue.slice(0, numericValue).trimEnd();
            !itemIndex3 || !computedValue2 || resolveValue2(selectedValue) || valueSet.has(selectedValue.toUpperCase()) || trimStartValue.startsWith("(") || trimStartValue.startsWith("!") || trimEndValue.endsWith("!") || trimEndValue.endsWith("$") ? textPayload += selectedValue : textPayload += formattedText2(computedValue2, itemIndex2);
            numericValue += selectedValue.length;
          } else {
            textPayload += numericValue2Value;
            numericValue += 1;
          }
        }
      } else {
        for (var localValue: DynamicValue = numericValue2Value, fieldValue: DynamicValue = numericValue++; numericValue < lengthValue.length;) if (lengthValue[numericValue++] === localValue) {
          if (lengthValue[numericValue] !== localValue) break;
          numericValue += 1;
        }
        textPayload += lengthValue.slice(fieldValue, numericValue);
      }
    }
    return textPayload;
  }(resultValue, resolveValue4(detailRowValue), isFiniteResult(endpointMap.row, isFiniteResult(detailRowValue && detailRowValue.detailRow, 0)), false !== endpointMap.replaceNames) : resultValue;
}
function resolveValue5(cellValue?: DynamicValue, rowValue?: DynamicValue) {
  var computedValue: DynamicValue = isFiniteResult(rowValue, cellValue);
  return computedValue >= cellValue ? computedValue : cellValue;
}
function normalizeWorkbookFormulaRows(sheetsValue?: DynamicValue, detailRowValue?: DynamicValue) {
  var maxValue: DynamicValue = Math.max(isFiniteResult(detailRowValue && detailRowValue.detailRow, 2), 0);
  return Object.keys(sheetsValue && sheetsValue.sheets || {}).forEach(function (entryItem?: DynamicValue) {
    var item2Value: DynamicValue = sheetsValue.sheets[entryItem];
    Object.keys(item2Value && item2Value.cellData || {}).forEach(function (entryItem?: DynamicValue) {
      var computedValue: DynamicValue = isFiniteResult(entryItem, -1);
      computedValue < 0 || Object.keys(item2Value.cellData[computedValue] || {}).forEach(function (entryItem?: DynamicValue) {
        var item4Value: DynamicValue = item2Value.cellData[computedValue][entryItem];
        if (item4Value) {
          var selectedValue: DynamicValue = "string" == typeof item4Value.f ? item4Value.f : "string" == typeof item4Value.v && item4Value.v.trim().startsWith("=") ? item4Value.v : "";
          if (selectedValue) {
            var computedValue: DynamicValue = createFormulaFunctionDefinition(selectedValue, detailRowValue, {
              row: resolveValue5(maxValue, computedValue)
            });
            computedValue === selectedValue && item4Value.f || (item4Value.f = computedValue, (!item4Value.v || item4Value.v === selectedValue || "string" == typeof item4Value.v && item4Value.v.trim().startsWith("=")) && delete item4Value.v);
          }
        }
      });
    });
  }), sheetsValue;
}
function syncWorkbookFieldFormulas(getActiveSheetValue?: DynamicValue, fieldsValue?: DynamicValue) {
  if (getActiveSheetValue && fieldsValue && Array.isArray(fieldsValue.fields)) {
    var selectedValue: DynamicValue = "function" == typeof getActiveSheetValue.getActiveSheet ? getActiveSheetValue.getActiveSheet() : null;
    if (selectedValue) {
      var maxValue: DynamicValue = Math.max(isFiniteResult(fieldsValue.detailRow, 2), 0),
        selectedValue2: DynamicValue = "function" == typeof selectedValue.getSheetName ? selectedValue.getSheetName() : "报表",
        computedValue: DynamicValue = resolveValue4(fieldsValue),
        valueSet: DynamicValue = new Set();
      computedValue.forEach(function (entryItem?: DynamicValue) {
        valueSet.has(entryItem.name.toLowerCase()) || (valueSet.add(entryItem.name.toLowerCase()), function (getDefinedNameValue?: DynamicValue, itemIndex?: DynamicValue, itemIndex2?: DynamicValue) {
          if (getDefinedNameValue && itemIndex && itemIndex2) try {
            var selectedValue: DynamicValue = "function" == typeof getDefinedNameValue.getDefinedName ? getDefinedNameValue.getDefinedName(itemIndex) : null;
            if (!selectedValue) return void ("function" == typeof getDefinedNameValue.insertDefinedName && getDefinedNameValue.insertDefinedName(itemIndex, itemIndex2));
            var selectedValue2: DynamicValue = "function" == typeof selectedValue.getFormulaOrRefString ? selectedValue.getFormulaOrRefString() : "";
            if (selectedValue2 === itemIndex2 || selectedValue2 === "=".concat(itemIndex2)) return;
            "function" == typeof selectedValue.toBuilder && "function" == typeof getDefinedNameValue.updateDefinedNameBuilder && getDefinedNameValue.updateDefinedNameBuilder(selectedValue.toBuilder().setName(itemIndex).setRef(itemIndex2).build());
          } catch (fieldValue) {}
        }(getActiveSheetValue, entryItem.name, function (payloadValue?: DynamicValue, itemIndex?: DynamicValue, itemIndex2?: DynamicValue) {
          var normalizedText: DynamicValue = String(payloadValue || "报表").replace(/'/g, "''");
          return "'".concat(normalizedText, "'!$").concat(resolveValue(itemIndex.column), "$").concat(itemIndex2 + 1);
        }(selectedValue2, entryItem, maxValue)));
      });
    }
  }
}
export { createFormulaFunctionDefinition };
export { normalizeWorkbookFormulaRows };
export { syncWorkbookFieldFormulas };