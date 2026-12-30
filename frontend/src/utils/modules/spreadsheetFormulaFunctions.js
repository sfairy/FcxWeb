// Recovered webpack module 8cea from chunk-113db975.
// Extracted shared module 8cea

var valueSet = new Set(["ABS", "AND", "AVG", "AVERAGE", "AVERAGEIF", "AVERAGEIFS", "CEILING", "CEILING.MATH", "CONCAT", "CONCATENATE", "COUNT", "COUNTA", "COUNTIF", "COUNTIFS", "DATE", "DAY", "DELTA", "FALSE", "FIRST", "FLOOR", "FLOOR.MATH", "IF", "IFERROR", "IFNA", "INDEX", "INT", "ISBLANK", "ISERROR", "ISNA", "ISNUMBER", "ISTEXT", "LAST", "LEFT", "LEN", "LOWER", "MATCH", "MAX", "MIN", "MOD", "MONTH", "NA", "NOT", "NOW", "NULL", "OR", "PI", "POWER", "RIGHT", "ROUND", "ROUNDDOWN", "ROUNDUP", "SIGN", "SQRT", "SUM", "SUMIF", "SUMIFS", "SWITCH", "TAG", "TAGTIME", "TEXT", "TODAY", "TRIM", "TRUE", "UPPER", "VALUE", "VLOOKUP", "YEAR"]);
function isFiniteResult(value, itemValue) {
  var numericValue = Number(value);
  return Number.isFinite(numericValue) ? numericValue : itemValue;
}
function resolveValue(currentValue) {
  for (var textValue = "", combinedText = isFiniteResult(currentValue, -1) + 1; combinedText > 0;) {
    var computedValue = (combinedText - 1) % 26;
    textValue = String.fromCharCode(65 + computedValue) + textValue;
    combinedText = Math.floor((combinedText - 1) / 26);
  }
  return textValue;
}
function resolveValue2(fieldValue) {
  return /^\$?[A-Z]{1,3}\$?\d+$/i.test(String(fieldValue || ""));
}
function resolveValue3(entryValue) {
  var stringValue = String(entryValue || "");
  return /^[A-Za-z_\u0080-\uFFFF][A-Za-z0-9_\u0080-\uFFFF]*$/.test(stringValue) && !resolveValue2(stringValue) && !valueSet.has(stringValue.toUpperCase());
}
function formattedText(dataValue) {
  var selectedValue = String(dataValue || "").replace(/[^A-Za-z0-9_\u0080-\uFFFF]/g, "_").replace(/^_+/, "") || "value";
  return "field_".concat(selectedValue);
}
function resolveValue4(fieldsValue) {
  var valueMap = new Map();
  return (fieldsValue && fieldsValue.fields || []).forEach(function (item) {
    var computedValue2 = function (record) {
        return record && (record.field || record.name || record.key);
      }(item),
      computedValue3 = isFiniteResult(item && item.column, -1);
    if (computedValue2 && !(computedValue3 < 0)) {
      var fieldRecord = {
        field: String(computedValue2),
        column: computedValue3,
        name: resolveValue3(computedValue2) ? String(computedValue2) : formattedText(computedValue2)
      };
      valueMap.set(fieldRecord.field, fieldRecord);
      valueMap.set(fieldRecord.field.toLowerCase(), fieldRecord);
      valueMap.set(fieldRecord.name, fieldRecord);
      valueMap.set(fieldRecord.name.toLowerCase(), fieldRecord);
    }
  }), valueMap;
}
function getResult(getValue, optionValue) {
  return getValue.get(optionValue) || getValue.get(String(optionValue).toLowerCase());
}
function formattedText2(columnValue, inputValue) {
  var maxValue = Math.max(isFiniteResult(inputValue, 0), 0);
  return "".concat(resolveValue(columnValue.column)).concat(maxValue + 1);
}
function createFormulaFunctionDefinition2(resultValue, detailRowValue) {
  var selectedValue2 = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
  return "string" == typeof resultValue && resultValue ? function (lengthValue, itemIndex, itemIndex2, itemIndex3) {
    for (var textValue2 = "", numericValue2 = 0; numericValue2 < lengthValue.length;) {
      var numericValue2Value = lengthValue[numericValue2];
      if ("\"" !== numericValue2Value && "'" !== numericValue2Value) {
        var matchValue = lengthValue.slice(numericValue2).match(/^\{\{\s*([^{}]+?)\s*\}\}/);
        if (matchValue) {
          var computedValue4 = getResult(itemIndex, matchValue[1].trim());
          textValue2 += computedValue4 ? formattedText2(computedValue4, itemIndex2) : matchValue[0];
          numericValue2 += matchValue[0].length;
        } else {
          if (/[A-Za-z_\u0080-\uFFFF]/.test(numericValue2Value)) {
            var matchValue2 = lengthValue.slice(numericValue2).match(/^[A-Za-z_\u0080-\uFFFF][A-Za-z0-9_.\u0080-\uFFFF]*/),
              selectedValue3 = matchValue2 ? matchValue2[0] : numericValue2Value,
              computedValue5 = getResult(itemIndex, selectedValue3),
              trimStartValue = lengthValue.slice(numericValue2 + selectedValue3.length).trimStart(),
              trimEndValue = lengthValue.slice(0, numericValue2).trimEnd();
            !itemIndex3 || !computedValue5 || resolveValue2(selectedValue3) || valueSet.has(selectedValue3.toUpperCase()) || trimStartValue.startsWith("(") || trimStartValue.startsWith("!") || trimEndValue.endsWith("!") || trimEndValue.endsWith("$") ? textValue2 += selectedValue3 : textValue2 += formattedText2(computedValue5, itemIndex2);
            numericValue2 += selectedValue3.length;
          } else {
            textValue2 += numericValue2Value;
            numericValue2 += 1;
          }
        }
      } else {
        for (var localValue = numericValue2Value, localValue2 = numericValue2++; numericValue2 < lengthValue.length;) if (lengthValue[numericValue2++] === localValue) {
          if (lengthValue[numericValue2] !== localValue) break;
          numericValue2 += 1;
        }
        textValue2 += lengthValue.slice(localValue2, numericValue2);
      }
    }
    return textValue2;
  }(resultValue, resolveValue4(detailRowValue), isFiniteResult(selectedValue2.row, isFiniteResult(detailRowValue && detailRowValue.detailRow, 0)), false !== selectedValue2.replaceNames) : resultValue;
}
function resolveValue5(cellValue, rowValue) {
  var computedValue6 = isFiniteResult(rowValue, cellValue);
  return computedValue6 >= cellValue ? computedValue6 : cellValue;
}
function normalizeWorkbookFormulaRows2(sheetsValue, detailRowValue2) {
  var maxValue2 = Math.max(isFiniteResult(detailRowValue2 && detailRowValue2.detailRow, 2), 0);
  return Object.keys(sheetsValue && sheetsValue.sheets || {}).forEach(function (item2) {
    var item2Value = sheetsValue.sheets[item2];
    Object.keys(item2Value && item2Value.cellData || {}).forEach(function (item3) {
      var computedValue7 = isFiniteResult(item3, -1);
      computedValue7 < 0 || Object.keys(item2Value.cellData[computedValue7] || {}).forEach(function (item4) {
        var item4Value = item2Value.cellData[computedValue7][item4];
        if (item4Value) {
          var selectedValue4 = "string" == typeof item4Value.f ? item4Value.f : "string" == typeof item4Value.v && item4Value.v.trim().startsWith("=") ? item4Value.v : "";
          if (selectedValue4) {
            var computedValue8 = createFormulaFunctionDefinition2(selectedValue4, detailRowValue2, {
              row: resolveValue5(maxValue2, computedValue7)
            });
            computedValue8 === selectedValue4 && item4Value.f || (item4Value.f = computedValue8, (!item4Value.v || item4Value.v === selectedValue4 || "string" == typeof item4Value.v && item4Value.v.trim().startsWith("=")) && delete item4Value.v);
          }
        }
      });
    });
  }), sheetsValue;
}
function syncWorkbookFieldFormulas2(getActiveSheetValue, fieldsValue2) {
  if (getActiveSheetValue && fieldsValue2 && Array.isArray(fieldsValue2.fields)) {
    var selectedValue5 = "function" == typeof getActiveSheetValue.getActiveSheet ? getActiveSheetValue.getActiveSheet() : null;
    if (selectedValue5) {
      var maxValue3 = Math.max(isFiniteResult(fieldsValue2.detailRow, 2), 0),
        selectedValue6 = "function" == typeof selectedValue5.getSheetName ? selectedValue5.getSheetName() : "报表",
        computedValue9 = resolveValue4(fieldsValue2),
        valueSet2 = new Set();
      computedValue9.forEach(function (item5) {
        valueSet2.has(item5.name.toLowerCase()) || (valueSet2.add(item5.name.toLowerCase()), function (getDefinedNameValue, itemIndex4, itemIndex5) {
          if (getDefinedNameValue && itemIndex4 && itemIndex5) try {
            var selectedValue7 = "function" == typeof getDefinedNameValue.getDefinedName ? getDefinedNameValue.getDefinedName(itemIndex4) : null;
            if (!selectedValue7) return void ("function" == typeof getDefinedNameValue.insertDefinedName && getDefinedNameValue.insertDefinedName(itemIndex4, itemIndex5));
            var selectedValue8 = "function" == typeof selectedValue7.getFormulaOrRefString ? selectedValue7.getFormulaOrRefString() : "";
            if (selectedValue8 === itemIndex5 || selectedValue8 === "=".concat(itemIndex5)) return;
            "function" == typeof selectedValue7.toBuilder && "function" == typeof getDefinedNameValue.updateDefinedNameBuilder && getDefinedNameValue.updateDefinedNameBuilder(selectedValue7.toBuilder().setName(itemIndex4).setRef(itemIndex5).build());
          } catch (localValue3) {}
        }(getActiveSheetValue, item5.name, function (payloadValue, itemIndex6, itemIndex7) {
          var normalizedText = String(payloadValue || "报表").replace(/'/g, "''");
          return "'".concat(normalizedText, "'!$").concat(resolveValue(itemIndex6.column), "$").concat(itemIndex7 + 1);
        }(selectedValue6, item5, maxValue3)));
      });
    }
  }
}
export { createFormulaFunctionDefinition2 as createFormulaFunctionDefinition };
export { normalizeWorkbookFormulaRows2 as normalizeWorkbookFormulaRows };
export { syncWorkbookFieldFormulas2 as syncWorkbookFieldFormulas };