// Recovered webpack module 8cea from chunk-113db975.
// Extracted shared module 8cea

var valueSet = new Set(["ABS", "AND", "AVG", "AVERAGE", "AVERAGEIF", "AVERAGEIFS", "CEILING", "CEILING.MATH", "CONCAT", "CONCATENATE", "COUNT", "COUNTA", "COUNTIF", "COUNTIFS", "DATE", "DAY", "DELTA", "FALSE", "FIRST", "FLOOR", "FLOOR.MATH", "IF", "IFERROR", "IFNA", "INDEX", "INT", "ISBLANK", "ISERROR", "ISNA", "ISNUMBER", "ISTEXT", "LAST", "LEFT", "LEN", "LOWER", "MATCH", "MAX", "MIN", "MOD", "MONTH", "NA", "NOT", "NOW", "NULL", "OR", "PI", "POWER", "RIGHT", "ROUND", "ROUNDDOWN", "ROUNDUP", "SIGN", "SQRT", "SUM", "SUMIF", "SUMIFS", "SWITCH", "TAG", "TAGTIME", "TEXT", "TODAY", "TRIM", "TRUE", "UPPER", "VALUE", "VLOOKUP", "YEAR"]);
function isFiniteResult(fieldValueSecondary, itemValue) {
  var numericValue = Number(fieldValueSecondary);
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
function resolveValueSecondary(fieldValue) {
  return /^\$?[A-Z]{1,3}\$?\d+$/i.test(String(fieldValue || ""));
}
function resolveValueTertiary(entryValue) {
  var stringValue = String(entryValue || "");
  return /^[A-Za-z_\u0080-\uFFFF][A-Za-z0-9_\u0080-\uFFFF]*$/.test(stringValue) && !resolveValueSecondary(stringValue) && !valueSet.has(stringValue.toUpperCase());
}
function formattedText(dataValue) {
  var selectedValue = String(dataValue || "").replace(/[^A-Za-z0-9_\u0080-\uFFFF]/g, "_").replace(/^_+/, "") || "value";
  return "field_".concat(selectedValue);
}
function resolveValueQuaternary(fieldsValue) {
  var valueMap = new Map();
  return (fieldsValue && fieldsValue.fields || []).forEach(function (entryItem) {
    var computedValueSecondary = function (recordItem) {
        return recordItem && (recordItem.field || recordItem.name || recordItem.key);
      }(entryItem),
      computedValueTertiary = isFiniteResult(entryItem && entryItem.column, -1);
    if (computedValueSecondary && !(computedValueTertiary < 0)) {
      var fieldRecord = {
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
function getResult(getValue, optionValue) {
  return getValue.get(optionValue) || getValue.get(String(optionValue).toLowerCase());
}
function formattedTextSecondary(columnValue, inputValue) {
  var maxValue = Math.max(isFiniteResult(inputValue, 0), 0);
  return "".concat(resolveValue(columnValue.column)).concat(maxValue + 1);
}
function createFormulaFunctionDefinition(resultValue, detailRowValue) {
  var selectedValueSecondary = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
  return "string" == typeof resultValue && resultValue ? function (lengthValue, itemIndex, itemIndexSecondary, itemIndexTertiary) {
    for (var textValueSecondary = "", numericValueSecondary = 0; numericValueSecondary < lengthValue.length;) {
      var numericValue2Value = lengthValue[numericValueSecondary];
      if ("\"" !== numericValue2Value && "'" !== numericValue2Value) {
        var matchValue = lengthValue.slice(numericValueSecondary).match(/^\{\{\s*([^{}]+?)\s*\}\}/);
        if (matchValue) {
          var computedValueQuaternary = getResult(itemIndex, matchValue[1].trim());
          textValueSecondary += computedValueQuaternary ? formattedTextSecondary(computedValueQuaternary, itemIndexSecondary) : matchValue[0];
          numericValueSecondary += matchValue[0].length;
        } else {
          if (/[A-Za-z_\u0080-\uFFFF]/.test(numericValue2Value)) {
            var matchValueSecondary = lengthValue.slice(numericValueSecondary).match(/^[A-Za-z_\u0080-\uFFFF][A-Za-z0-9_.\u0080-\uFFFF]*/),
              selectedValueTertiary = matchValueSecondary ? matchValueSecondary[0] : numericValue2Value,
              computedValueQuinary = getResult(itemIndex, selectedValueTertiary),
              trimStartValue = lengthValue.slice(numericValueSecondary + selectedValueTertiary.length).trimStart(),
              trimEndValue = lengthValue.slice(0, numericValueSecondary).trimEnd();
            !itemIndexTertiary || !computedValueQuinary || resolveValueSecondary(selectedValueTertiary) || valueSet.has(selectedValueTertiary.toUpperCase()) || trimStartValue.startsWith("(") || trimStartValue.startsWith("!") || trimEndValue.endsWith("!") || trimEndValue.endsWith("$") ? textValueSecondary += selectedValueTertiary : textValueSecondary += formattedTextSecondary(computedValueQuinary, itemIndexSecondary);
            numericValueSecondary += selectedValueTertiary.length;
          } else {
            textValueSecondary += numericValue2Value;
            numericValueSecondary += 1;
          }
        }
      } else {
        for (var localValue = numericValue2Value, currentValueSecondary = numericValueSecondary++; numericValueSecondary < lengthValue.length;) if (lengthValue[numericValueSecondary++] === localValue) {
          if (lengthValue[numericValueSecondary] !== localValue) break;
          numericValueSecondary += 1;
        }
        textValueSecondary += lengthValue.slice(currentValueSecondary, numericValueSecondary);
      }
    }
    return textValueSecondary;
  }(resultValue, resolveValueQuaternary(detailRowValue), isFiniteResult(selectedValueSecondary.row, isFiniteResult(detailRowValue && detailRowValue.detailRow, 0)), false !== selectedValueSecondary.replaceNames) : resultValue;
}
function resolveValueQuinary(cellValue, rowValue) {
  var computedValueSenary = isFiniteResult(rowValue, cellValue);
  return computedValueSenary >= cellValue ? computedValueSenary : cellValue;
}
function normalizeWorkbookFormulaRows(sheetsValue, detailRowValueSecondary) {
  var maxValueSecondary = Math.max(isFiniteResult(detailRowValueSecondary && detailRowValueSecondary.detailRow, 2), 0);
  return Object.keys(sheetsValue && sheetsValue.sheets || {}).forEach(function (entryItemSecondary) {
    var item2Value = sheetsValue.sheets[entryItemSecondary];
    Object.keys(item2Value && item2Value.cellData || {}).forEach(function (entryItemTertiary) {
      var computedValueSeptenary = isFiniteResult(entryItemTertiary, -1);
      computedValueSeptenary < 0 || Object.keys(item2Value.cellData[computedValueSeptenary] || {}).forEach(function (entryItemQuaternary) {
        var item4Value = item2Value.cellData[computedValueSeptenary][entryItemQuaternary];
        if (item4Value) {
          var selectedValueQuaternary = "string" == typeof item4Value.f ? item4Value.f : "string" == typeof item4Value.v && item4Value.v.trim().startsWith("=") ? item4Value.v : "";
          if (selectedValueQuaternary) {
            var computedValueOctonary = createFormulaFunctionDefinition(selectedValueQuaternary, detailRowValueSecondary, {
              row: resolveValueQuinary(maxValueSecondary, computedValueSeptenary)
            });
            computedValueOctonary === selectedValueQuaternary && item4Value.f || (item4Value.f = computedValueOctonary, (!item4Value.v || item4Value.v === selectedValueQuaternary || "string" == typeof item4Value.v && item4Value.v.trim().startsWith("=")) && delete item4Value.v);
          }
        }
      });
    });
  }), sheetsValue;
}
function syncWorkbookFieldFormulas(getActiveSheetValue, fieldsValueSecondary) {
  if (getActiveSheetValue && fieldsValueSecondary && Array.isArray(fieldsValueSecondary.fields)) {
    var selectedValueQuinary = "function" == typeof getActiveSheetValue.getActiveSheet ? getActiveSheetValue.getActiveSheet() : null;
    if (selectedValueQuinary) {
      var maxValueTertiary = Math.max(isFiniteResult(fieldsValueSecondary.detailRow, 2), 0),
        selectedValueSenary = "function" == typeof selectedValueQuinary.getSheetName ? selectedValueQuinary.getSheetName() : "报表",
        computedValueNonary = resolveValueQuaternary(fieldsValueSecondary),
        valueSetSecondary = new Set();
      computedValueNonary.forEach(function (entryItemQuinary) {
        valueSetSecondary.has(entryItemQuinary.name.toLowerCase()) || (valueSetSecondary.add(entryItemQuinary.name.toLowerCase()), function (getDefinedNameValue, itemIndexQuaternary, itemIndexQuinary) {
          if (getDefinedNameValue && itemIndexQuaternary && itemIndexQuinary) try {
            var selectedValueSeptenary = "function" == typeof getDefinedNameValue.getDefinedName ? getDefinedNameValue.getDefinedName(itemIndexQuaternary) : null;
            if (!selectedValueSeptenary) return void ("function" == typeof getDefinedNameValue.insertDefinedName && getDefinedNameValue.insertDefinedName(itemIndexQuaternary, itemIndexQuinary));
            var selectedValueOctonary = "function" == typeof selectedValueSeptenary.getFormulaOrRefString ? selectedValueSeptenary.getFormulaOrRefString() : "";
            if (selectedValueOctonary === itemIndexQuinary || selectedValueOctonary === "=".concat(itemIndexQuinary)) return;
            "function" == typeof selectedValueSeptenary.toBuilder && "function" == typeof getDefinedNameValue.updateDefinedNameBuilder && getDefinedNameValue.updateDefinedNameBuilder(selectedValueSeptenary.toBuilder().setName(itemIndexQuaternary).setRef(itemIndexQuinary).build());
          } catch (currentValueTertiary) {}
        }(getActiveSheetValue, entryItemQuinary.name, function (payloadValue, itemIndexSenary, itemIndexSeptenary) {
          var normalizedText = String(payloadValue || "报表").replace(/'/g, "''");
          return "'".concat(normalizedText, "'!$").concat(resolveValue(itemIndexSenary.column), "$").concat(itemIndexSeptenary + 1);
        }(selectedValueSenary, entryItemQuinary, maxValueTertiary)));
      });
    }
  }
}
export { createFormulaFunctionDefinition };
export { normalizeWorkbookFormulaRows };
export { syncWorkbookFieldFormulas };