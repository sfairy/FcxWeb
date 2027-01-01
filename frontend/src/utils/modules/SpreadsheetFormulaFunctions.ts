// Recovered webpack module 8cea from chunk-113db975.
// Extracted shared module 8cea

import type { DynamicValue } from "@/types/dynamic";
var valueSet: DynamicValue = new Set(["ABS", "AND", "AVG", "AVERAGE", "AVERAGEIF", "AVERAGEIFS", "CEILING", "CEILING.MATH", "CONCAT", "CONCATENATE", "COUNT", "COUNTA", "COUNTIF", "COUNTIFS", "DATE", "DAY", "DELTA", "FALSE", "FIRST", "FLOOR", "FLOOR.MATH", "IF", "IFERROR", "IFNA", "INDEX", "INT", "ISBLANK", "ISERROR", "ISNA", "ISNUMBER", "ISTEXT", "LAST", "LEFT", "LEN", "LOWER", "MATCH", "MAX", "MIN", "MOD", "MONTH", "NA", "NOT", "NOW", "NULL", "OR", "PI", "POWER", "RIGHT", "ROUND", "ROUNDDOWN", "ROUNDUP", "SIGN", "SQRT", "SUM", "SUMIF", "SUMIFS", "SWITCH", "TAG", "TAGTIME", "TEXT", "TODAY", "TRIM", "TRUE", "UPPER", "VALUE", "VLOOKUP", "YEAR"]);
function isFiniteResult(fieldValueSecondary?: DynamicValue, itemValue?: DynamicValue) {
  var numericValue: DynamicValue = Number(fieldValueSecondary);
  return Number.isFinite(numericValue) ? numericValue : itemValue;
}
function resolveValue(currentFieldValue?: DynamicValue) {
  for (var textPayload: DynamicValue = "", combinedText = isFiniteResult(currentFieldValue, -1) + 1; combinedText > 0;) {
    var computedValue: DynamicValue = (combinedText - 1) % 26;
    textPayload = String.fromCharCode(65 + computedValue) + textPayload;
    combinedText = Math.floor((combinedText - 1) / 26);
  }
  return textPayload;
}
function resolveValueSecondary(fieldValue?: DynamicValue) {
  return /^\$?[A-Z]{1,3}\$?\d+$/i.test(String(fieldValue || ""));
}
function resolveValueTertiary(entryValue?: DynamicValue) {
  var stringValue: DynamicValue = String(entryValue || "");
  return /^[A-Za-z_\u0080-\uFFFF][A-Za-z0-9_\u0080-\uFFFF]*$/.test(stringValue) && !resolveValueSecondary(stringValue) && !valueSet.has(stringValue.toUpperCase());
}
function formattedText(dataValue?: DynamicValue) {
  var selectedValue: DynamicValue = String(dataValue || "").replace(/[^A-Za-z0-9_\u0080-\uFFFF]/g, "_").replace(/^_+/, "") || "value";
  return "field_".concat(selectedValue);
}
function resolveValueQuaternary(fieldsValue?: DynamicValue) {
  var valueMap: DynamicValue = new Map();
  return (fieldsValue && fieldsValue.fields || []).forEach(function (entryItem?: DynamicValue) {
    var computedValueSecondary: DynamicValue = function (recordItem?: DynamicValue) {
        return recordItem && (recordItem.field || recordItem.name || recordItem.key);
      }(entryItem),
      computedValueTertiary: DynamicValue = isFiniteResult(entryItem && entryItem.column, -1);
    if (computedValueSecondary && !(computedValueTertiary < 0)) {
      var fieldRecord: DynamicValue = {
        field: String(computedValueSecondary),
        column: computedValueTertiary,
        name: resolveValueTertiary(computedValueSecondary) ? String(computedValueSecondary) : formattedText(computedValueSecondary)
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
function formattedTextSecondary(columnValue?: DynamicValue, inputValue?: DynamicValue) {
  var maxValue: DynamicValue = Math.max(isFiniteResult(inputValue, 0), 0);
  return "".concat(resolveValue(columnValue.column)).concat(maxValue + 1);
}
function createFormulaFunctionDefinition(resultValue?: DynamicValue, detailRowValue?: DynamicValue, ..._extraArgs: DynamicValue[]) {
  var selectedValueSecondary: DynamicValue = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
  return "string" == typeof resultValue && resultValue ? function (lengthValue?: DynamicValue, itemIndex?: DynamicValue, itemIndexSecondary?: DynamicValue, itemIndexTertiary?: DynamicValue) {
    for (var textPayloadSecondary: DynamicValue = "", numericValueSecondary = 0; numericValueSecondary < lengthValue.length;) {
      var numericValue2Value: DynamicValue = lengthValue[numericValueSecondary];
      if ("\"" !== numericValue2Value && "'" !== numericValue2Value) {
        var matchValue: DynamicValue = lengthValue.slice(numericValueSecondary).match(/^\{\{\s*([^{}]+?)\s*\}\}/);
        if (matchValue) {
          var computedValueQuaternary: DynamicValue = getResult(itemIndex, matchValue[1].trim());
          textPayloadSecondary += computedValueQuaternary ? formattedTextSecondary(computedValueQuaternary, itemIndexSecondary) : matchValue[0];
          numericValueSecondary += matchValue[0].length;
        } else {
          if (/[A-Za-z_\u0080-\uFFFF]/.test(numericValue2Value)) {
            var matchValueSecondary: DynamicValue = lengthValue.slice(numericValueSecondary).match(/^[A-Za-z_\u0080-\uFFFF][A-Za-z0-9_.\u0080-\uFFFF]*/),
              selectedValueTertiary: DynamicValue = matchValueSecondary ? matchValueSecondary[0] : numericValue2Value,
              computedValueQuinary: DynamicValue = getResult(itemIndex, selectedValueTertiary),
              trimStartValue: DynamicValue = lengthValue.slice(numericValueSecondary + selectedValueTertiary.length).trimStart(),
              trimEndValue: DynamicValue = lengthValue.slice(0, numericValueSecondary).trimEnd();
            !itemIndexTertiary || !computedValueQuinary || resolveValueSecondary(selectedValueTertiary) || valueSet.has(selectedValueTertiary.toUpperCase()) || trimStartValue.startsWith("(") || trimStartValue.startsWith("!") || trimEndValue.endsWith("!") || trimEndValue.endsWith("$") ? textPayloadSecondary += selectedValueTertiary : textPayloadSecondary += formattedTextSecondary(computedValueQuinary, itemIndexSecondary);
            numericValueSecondary += selectedValueTertiary.length;
          } else {
            textPayloadSecondary += numericValue2Value;
            numericValueSecondary += 1;
          }
        }
      } else {
        for (var localValue: DynamicValue = numericValue2Value, currentFieldValueSecondary = numericValueSecondary++; numericValueSecondary < lengthValue.length;) if (lengthValue[numericValueSecondary++] === localValue) {
          if (lengthValue[numericValueSecondary] !== localValue) break;
          numericValueSecondary += 1;
        }
        textPayloadSecondary += lengthValue.slice(currentFieldValueSecondary, numericValueSecondary);
      }
    }
    return textPayloadSecondary;
  }(resultValue, resolveValueQuaternary(detailRowValue), isFiniteResult(selectedValueSecondary.row, isFiniteResult(detailRowValue && detailRowValue.detailRow, 0)), false !== selectedValueSecondary.replaceNames) : resultValue;
}
function resolveValueQuinary(cellValue?: DynamicValue, rowValue?: DynamicValue) {
  var computedValueSenary: DynamicValue = isFiniteResult(rowValue, cellValue);
  return computedValueSenary >= cellValue ? computedValueSenary : cellValue;
}
function normalizeWorkbookFormulaRows(sheetsValue?: DynamicValue, detailRowValueSecondary?: DynamicValue) {
  var maxValueSecondary: DynamicValue = Math.max(isFiniteResult(detailRowValueSecondary && detailRowValueSecondary.detailRow, 2), 0);
  return Object.keys(sheetsValue && sheetsValue.sheets || {}).forEach(function (entryItemSecondary?: DynamicValue) {
    var item2Value: DynamicValue = sheetsValue.sheets[entryItemSecondary];
    Object.keys(item2Value && item2Value.cellData || {}).forEach(function (entryItemTertiary?: DynamicValue) {
      var computedValueSeptenary: DynamicValue = isFiniteResult(entryItemTertiary, -1);
      computedValueSeptenary < 0 || Object.keys(item2Value.cellData[computedValueSeptenary] || {}).forEach(function (entryItemQuaternary?: DynamicValue) {
        var item4Value: DynamicValue = item2Value.cellData[computedValueSeptenary][entryItemQuaternary];
        if (item4Value) {
          var selectedValueQuaternary: DynamicValue = "string" == typeof item4Value.f ? item4Value.f : "string" == typeof item4Value.v && item4Value.v.trim().startsWith("=") ? item4Value.v : "";
          if (selectedValueQuaternary) {
            var computedValueOctonary: DynamicValue = createFormulaFunctionDefinition(selectedValueQuaternary, detailRowValueSecondary, {
              row: resolveValueQuinary(maxValueSecondary, computedValueSeptenary)
            });
            computedValueOctonary === selectedValueQuaternary && item4Value.f || (item4Value.f = computedValueOctonary, (!item4Value.v || item4Value.v === selectedValueQuaternary || "string" == typeof item4Value.v && item4Value.v.trim().startsWith("=")) && delete item4Value.v);
          }
        }
      });
    });
  }), sheetsValue;
}
function syncWorkbookFieldFormulas(getActiveSheetValue?: DynamicValue, fieldsValueSecondary?: DynamicValue) {
  if (getActiveSheetValue && fieldsValueSecondary && Array.isArray(fieldsValueSecondary.fields)) {
    var selectedValueQuinary: DynamicValue = "function" == typeof getActiveSheetValue.getActiveSheet ? getActiveSheetValue.getActiveSheet() : null;
    if (selectedValueQuinary) {
      var maxValueTertiary: DynamicValue = Math.max(isFiniteResult(fieldsValueSecondary.detailRow, 2), 0),
        selectedValueSenary: DynamicValue = "function" == typeof selectedValueQuinary.getSheetName ? selectedValueQuinary.getSheetName() : "报表",
        computedValueNonary: DynamicValue = resolveValueQuaternary(fieldsValueSecondary),
        valueSetSecondary: DynamicValue = new Set();
      computedValueNonary.forEach(function (entryItemQuinary?: DynamicValue) {
        valueSetSecondary.has(entryItemQuinary.name.toLowerCase()) || (valueSetSecondary.add(entryItemQuinary.name.toLowerCase()), function (getDefinedNameValue?: DynamicValue, itemIndexQuaternary?: DynamicValue, itemIndexQuinary?: DynamicValue) {
          if (getDefinedNameValue && itemIndexQuaternary && itemIndexQuinary) try {
            var selectedValueSeptenary: DynamicValue = "function" == typeof getDefinedNameValue.getDefinedName ? getDefinedNameValue.getDefinedName(itemIndexQuaternary) : null;
            if (!selectedValueSeptenary) return void ("function" == typeof getDefinedNameValue.insertDefinedName && getDefinedNameValue.insertDefinedName(itemIndexQuaternary, itemIndexQuinary));
            var selectedValueOctonary: DynamicValue = "function" == typeof selectedValueSeptenary.getFormulaOrRefString ? selectedValueSeptenary.getFormulaOrRefString() : "";
            if (selectedValueOctonary === itemIndexQuinary || selectedValueOctonary === "=".concat(itemIndexQuinary)) return;
            "function" == typeof selectedValueSeptenary.toBuilder && "function" == typeof getDefinedNameValue.updateDefinedNameBuilder && getDefinedNameValue.updateDefinedNameBuilder(selectedValueSeptenary.toBuilder().setName(itemIndexQuaternary).setRef(itemIndexQuinary).build());
          } catch (currentFieldValueTertiary: DynamicValue) {}
        }(getActiveSheetValue, entryItemQuinary.name, function (payloadValue?: DynamicValue, itemIndexSenary?: DynamicValue, itemIndexSeptenary?: DynamicValue) {
          var normalizedText: DynamicValue = String(payloadValue || "报表").replace(/'/g, "''");
          return "'".concat(normalizedText, "'!$").concat(resolveValue(itemIndexSenary.column), "$").concat(itemIndexSeptenary + 1);
        }(selectedValueSenary, entryItemQuinary, maxValueTertiary)));
      });
    }
  }
}
export { createFormulaFunctionDefinition };
export { normalizeWorkbookFormulaRows };
export { syncWorkbookFieldFormulas };