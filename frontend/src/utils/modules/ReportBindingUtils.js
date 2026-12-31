import toConsumableArray from "@babel/runtime/helpers/esm/toConsumableArray"; // Recovered webpack module dd2d from chunk-2d2293e8.
// Extracted shared module dd2d
import extendsHelper from "@babel/runtime/helpers/esm/extends";
import typeofValue from "@babel/runtime/helpers/esm/typeof";
var itemList = ["rows", "matrix", "panel"],
  boldRecord = {
    bold: true,
    fontSize: 14,
    align: "center"
  },
  boldRecordSecondary = {
    bold: true,
    backgroundColor: "#EAF3FB",
    align: "center"
  },
  boldRecordTertiary = {
    bold: true
  },
  boldRecordQuaternary = {
    bold: true,
    backgroundColor: "#EAF3FB",
    align: "center"
  },
  boldRecordQuinary = {
    bold: true,
    fontSize: 18,
    align: "center"
  };
function resolveValue(fieldValueSecondary) {
  return null == fieldValueSecondary ? "" : String(fieldValueSecondary);
}
function resolveValueSecondary(recordItemSecondary) {
  var computedValue = resolveValue(recordItemSecondary && (recordItemSecondary.label || recordItemSecondary.key) || ""),
    matchValue = computedValue.match(/^\{\{\s*([^{}]+?)\s*\}\}$/);
  return matchValue ? matchValue[1] : computedValue;
}
function resolveValueTertiary(itemValue) {
  for (var textValue = "", combinedText = itemValue + 1; combinedText > 0;) {
    var computedValueSecondary = (combinedText - 1) % 26;
    textValue = String.fromCharCode(65 + computedValueSecondary) + textValue;
    combinedText = Math.floor((combinedText - 1) / 26);
  }
  return textValue;
}
function resolveValueQuaternary(fieldValue, entryValue, dataValue, optionValue) {
  var memberValue = {
    sum: "SUM",
    total: "SUM",
    avg: "AVERAGE",
    average: "AVERAGE",
    max: "MAX",
    min: "MIN",
    count: "COUNT",
    counta: "COUNTA"
  }[String(fieldValue || "").toLowerCase()];
  return memberValue ? "=".concat(memberValue, "(").concat(entryValue).concat(dataValue, ":").concat(entryValue).concat(optionValue, ")") : "";
}
function extendsHelperResult(boldValue) {
  var selectedValue = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
  if (!boldValue || "object" !== typeofValue(boldValue)) return extendsHelper({}, selectedValue);
  var computedValueTertiary = extendsHelper({}, selectedValue);
  if (void 0 !== boldValue.bold && boldValue.bold && (computedValueTertiary.bold = true), boldValue.fontSize && (computedValueTertiary.fontSize = Number(boldValue.fontSize) || void 0), boldValue.fontColor && (computedValueTertiary.fontColor = boldValue.fontColor), boldValue.backgroundColor && (computedValueTertiary.backgroundColor = boldValue.backgroundColor), boldValue.italic && (computedValueTertiary.italic = true), void 0 !== boldValue.align) {
    var numericValue = Number(boldValue.align);
    computedValueTertiary.align = Number.isFinite(numericValue) && numericValue >= 0 && numericValue <= 3 ? numericValue : "center" === String(boldValue.align) ? 2 : "right" === String(boldValue.align) ? 3 : 0;
  }
  return boldValue.numberFormat && (computedValueTertiary.numberFormat = boldValue.numberFormat), computedValueTertiary;
}
function isFiniteResult(inputValue, resultValue) {
  if (null == inputValue || "" === inputValue) return resultValue;
  if ("number" == typeof inputValue) return Number.isFinite(inputValue) ? Math.trunc(inputValue) : resultValue;
  var matchValueSecondary = String(inputValue).match(/-?\d+/);
  if (!matchValueSecondary) return resultValue;
  var numericValueSecondary = Number(matchValueSecondary[0]);
  return Number.isFinite(numericValueSecondary) ? numericValueSecondary : resultValue;
}
function normalizeReportBindingLayout() {
  var selectedValueSecondary = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {},
    computedValueQuaternary = extendsHelper({}, selectedValueSecondary),
    stringValue = String(computedValueQuaternary.layout || "rows");
  if (computedValueQuaternary.layout = itemList.includes(stringValue) ? stringValue : "rows", computedValueQuaternary.bucketPattern) {
    var bucketPatternValue = computedValueQuaternary.bucketPattern,
      computedValueQuinary = isFiniteResult(bucketPatternValue.from, 0),
      computedValueSenary = isFiniteResult(bucketPatternValue.to, 23);
    computedValueSenary < computedValueQuinary && (computedValueSenary = computedValueQuinary);
    var combinedTextSecondary = computedValueSenary - computedValueQuinary + 1;
    if ((Array.isArray(computedValueQuaternary.buckets) ? computedValueQuaternary.buckets : []).length !== combinedTextSecondary) {
      for (var selectedValueTertiary = Number(bucketPatternValue.width) || 64, itemListSecondary = [], minValue = Math.min(combinedTextSecondary, 60), localValue = computedValueQuinary; localValue < computedValueQuinary + minValue; localValue += 1) itemListSecondary.push({
        key: "".concat(bucketPatternValue.keyPrefix || "h").concat(localValue),
        label: "".concat(bucketPatternValue.labelPrefix || "").concat(localValue).concat(void 0 === bucketPatternValue.labelSuffix ? "h" : bucketPatternValue.labelSuffix),
        width: selectedValueTertiary
      });
      computedValueQuaternary.buckets = itemListSecondary;
    }
  }
  return computedValueQuaternary._titleStyle = extendsHelperResult(computedValueQuaternary.titleStyle, boldRecord), computedValueQuaternary._headerStyle = extendsHelperResult(computedValueQuaternary.headerStyle, boldRecordSecondary), computedValueQuaternary._statsStyle = extendsHelperResult(computedValueQuaternary.statsStyle, boldRecordTertiary), computedValueQuaternary._cardLabelStyle = extendsHelperResult(computedValueQuaternary.cardLabelStyle, boldRecordQuaternary), computedValueQuaternary._cardValueStyle = extendsHelperResult(computedValueQuaternary.cardValueStyle, boldRecordQuinary), computedValueQuaternary;
}
var rowsRecord = {
  rows: function (recordData) {
    var selectedValueQuaternary = Array.isArray(recordData.columns) ? recordData.columns : [];
    if (!selectedValueQuaternary.length) throw new Error("rows 布局需要 columns");
    var selectedValueQuinary = Array.isArray(recordData.stats) ? recordData.stats : [],
      resultRecord = {},
      itemListTertiary = [],
      numericValueTertiary = 0,
      computedValueSeptenary = selectedValueQuaternary.length - 1,
      selectedValueSenary = recordData.title || recordData.reportName;
    selectedValueSenary && (resultRecord[numericValueTertiary] = {
      0: extendsHelperResult(recordData._titleStyle, {
        v: resolveValue(selectedValueSenary)
      })
    }, itemListTertiary.push({
      startRow: numericValueTertiary,
      startColumn: 0,
      endRow: numericValueTertiary,
      endColumn: computedValueSeptenary
    }), numericValueTertiary += 1);
    var currentValueSecondary = numericValueTertiary;
    resultRecord[currentValueSecondary] = {};
    selectedValueQuaternary.forEach(function (entryItem, itemIndex) {
      var computedValueOctonary = extendsHelperResult(entryItem.headerStyle, {});
      resultRecord[currentValueSecondary][itemIndex] = extendsHelperResult(computedValueOctonary, extendsHelper({
        v: resolveValueSecondary(entryItem)
      }, recordData._headerStyle));
    });
    var currentValue = numericValueTertiary += 1;
    resultRecord[currentValue] = {};
    selectedValueQuaternary.forEach(function (entryItemSecondary, itemIndexSecondary) {
      var computedValueNonary = extendsHelperResult(entryItemSecondary.detailStyle, {}),
        selectedValueOctonary = entryItemSecondary.key ? {
          v: "{{".concat(entryItemSecondary.key, "}}")
        } : {};
      "number" === entryItemSecondary.type && (selectedValueOctonary.numeric = true);
      void 0 !== entryItemSecondary.align && null !== entryItemSecondary.align && void 0 === computedValueNonary.align && Object.assign(computedValueNonary, extendsHelperResult({
        align: entryItemSecondary.align
      }, {}));
      var numberFormatValue = entryItemSecondary.numberFormat;
      if (!numberFormatValue && void 0 !== entryItemSecondary.decimals && null !== entryItemSecondary.decimals) {
        var maxValue = Math.max(0, Math.min(6, Number(entryItemSecondary.decimals) || 0));
        numberFormatValue = maxValue > 0 ? "0.".concat("0".repeat(maxValue)) : "0";
      }
      numberFormatValue && (selectedValueOctonary.numberFormat = numberFormatValue);
      resultRecord[currentValue][itemIndexSecondary] = extendsHelperResult(computedValueNonary, selectedValueOctonary);
    });
    numericValueTertiary += 1;
    var combinedTextTertiary = currentValue + 1;
    selectedValueQuinary.forEach(function (entryItemTertiary) {
      resultRecord[numericValueTertiary] = {
        0: extendsHelperResult(recordData._statsStyle, {
          v: resolveValue(entryItemTertiary.label || entryItemTertiary.type)
        })
      };
      selectedValueQuaternary.forEach(function (entryItemQuaternary, itemIndexTertiary) {
        if (itemIndexTertiary !== 0) {
          if ("number" === entryItemQuaternary.type) {
            var computedValueDenary = resolveValueQuaternary(entryItemTertiary.type, resolveValueTertiary(itemIndexTertiary), combinedTextTertiary, 1000);
            resultRecord[numericValueTertiary][itemIndexTertiary] = computedValueDenary ? {
              f: computedValueDenary,
              numeric: true
            } : {};
          } else resultRecord[numericValueTertiary][itemIndexTertiary] = {};
        }
      });
      numericValueTertiary += 1;
    });
    var selectedValueSeptenary = recordData.tableStyle && recordData.tableStyle.border ? {
      startRow: selectedValueSenary ? 0 : currentValueSecondary,
      startColumn: 0,
      endRow: numericValueTertiary - 1,
      endColumn: computedValueSeptenary
    } : null;
    return {
      cellData: resultRecord,
      mergeData: itemListTertiary,
      detailRow: currentValue,
      headerRow: currentValueSecondary,
      lastColumn: computedValueSeptenary,
      columnWidths: selectedValueQuaternary.map(function (entryItemQuinary) {
        return Number(entryItemQuinary.width) || ("number" === entryItemQuinary.type ? 110 : 140);
      }),
      fields: selectedValueQuaternary.map(function (entryItemSenary, itemIndexQuaternary) {
        return entryItemSenary.key ? {
          field: entryItemSenary.key,
          label: entryItemSenary.label || entryItemSenary.key,
          column: itemIndexQuaternary
        } : null;
      }).filter(Boolean),
      borderInfo: selectedValueSeptenary
    };
  },
  matrix: function (recordItem) {
    var selectedValueNonary = Array.isArray(recordItem.rowFields) ? recordItem.rowFields : [],
      selectedValueDenary = Array.isArray(recordItem.buckets) ? recordItem.buckets : [];
    if (!selectedValueNonary.length) throw new Error("matrix 布局需要 rowFields");
    if (!selectedValueDenary.length) throw new Error("matrix 布局需要 buckets");
    var selectedValueAuxiliary = Array.isArray(recordItem.stats) ? recordItem.stats : [],
      resultRecordSecondary = {},
      itemListQuaternary = [],
      numericValueQuaternary = 0,
      computedValueAuxiliary = selectedValueNonary.length + selectedValueDenary.length - 1,
      selectedValueAlternate = recordItem.title || recordItem.reportName;
    selectedValueAlternate && (resultRecordSecondary[numericValueQuaternary] = {
      0: extendsHelperResult(recordItem._titleStyle, {
        v: resolveValue(selectedValueAlternate)
      })
    }, itemListQuaternary.push({
      startRow: numericValueQuaternary,
      startColumn: 0,
      endRow: numericValueQuaternary,
      endColumn: computedValueAuxiliary
    }), numericValueQuaternary += 1);
    var currentValueTertiary = numericValueQuaternary;
    resultRecordSecondary[currentValueTertiary] = {};
    selectedValueNonary.forEach(function (entryItemSeptenary, itemIndexQuinary) {
      resultRecordSecondary[currentValueTertiary][itemIndexQuinary] = extendsHelperResult(recordItem._headerStyle, {
        v: resolveValueSecondary(entryItemSeptenary)
      });
    });
    selectedValueDenary.forEach(function (entryItemOctonary, itemIndexSenary) {
      resultRecordSecondary[currentValueTertiary][selectedValueNonary.length + itemIndexSenary] = extendsHelperResult(recordItem._headerStyle, {
        v: resolveValueSecondary(entryItemOctonary)
      });
    });
    var combinedTextQuaternary = (numericValueQuaternary += 1) + selectedValueAuxiliary.length,
      combinedTextQuinary = combinedTextQuaternary + 1;
    selectedValueAuxiliary.forEach(function (entryItemNonary) {
      resultRecordSecondary[numericValueQuaternary] = {};
      resultRecordSecondary[numericValueQuaternary][selectedValueNonary.length - 1] = extendsHelperResult(recordItem._statsStyle, {
        v: resolveValue(entryItemNonary.label || entryItemNonary.type)
      });
      selectedValueDenary.forEach(function (entryItemDenary, itemIndexSeptenary) {
        var combinedTextSenary = selectedValueNonary.length + itemIndexSeptenary,
          computedValueAlternate = resolveValueQuaternary(entryItemNonary.type, resolveValueTertiary(combinedTextSenary), combinedTextQuinary, 1000);
        resultRecordSecondary[numericValueQuaternary][combinedTextSenary] = computedValueAlternate ? {
          f: computedValueAlternate,
          numeric: true
        } : {};
      });
      numericValueQuaternary += 1;
    });
    resultRecordSecondary[combinedTextQuaternary] = {};
    selectedValueNonary.forEach(function (entryItemAuxiliary, itemIndexOctonary) {
      resultRecordSecondary[combinedTextQuaternary][itemIndexOctonary] = entryItemAuxiliary.key ? {
        v: "{{".concat(entryItemAuxiliary.key, "}}")
      } : {};
    });
    selectedValueDenary.forEach(function (entryItemAlternate, itemIndexNonary) {
      resultRecordSecondary[combinedTextQuaternary][selectedValueNonary.length + itemIndexNonary] = entryItemAlternate.key ? {
        v: "{{".concat(entryItemAlternate.key, "}}"),
        numeric: true
      } : {};
    });
    selectedValueAuxiliary.length > 1 && selectedValueNonary.forEach(function (entryItemBackup, itemIndexDenary) {
      itemIndexDenary !== selectedValueNonary.length - 1 && itemListQuaternary.push({
        startRow: currentValueTertiary + 1,
        startColumn: itemIndexDenary,
        endRow: combinedTextQuaternary - 1,
        endColumn: itemIndexDenary
      });
    });
    var derivedList = selectedValueNonary.map(function (entryItemCached) {
      return Number(entryItemCached.width) || 130;
    });
    selectedValueDenary.forEach(function (entryItemCandidate) {
      return derivedList.push(Number(entryItemCandidate.width) || 64);
    });
    var selectedValueBackup = recordItem.tableStyle && recordItem.tableStyle.border ? {
      startRow: selectedValueAlternate ? 0 : currentValueTertiary,
      startColumn: 0,
      endRow: combinedTextQuaternary + (selectedValueAuxiliary.length || 0),
      endColumn: computedValueAuxiliary
    } : null;
    return {
      cellData: resultRecordSecondary,
      mergeData: itemListQuaternary,
      detailRow: combinedTextQuaternary,
      headerRow: currentValueTertiary,
      lastColumn: computedValueAuxiliary,
      columnWidths: derivedList,
      fields: [].concat(toConsumableArray(selectedValueNonary), toConsumableArray(selectedValueDenary)).map(function (entryItemCaptured, itemIndexAuxiliary) {
        return entryItemCaptured.key ? {
          field: entryItemCaptured.key,
          label: entryItemCaptured.label || entryItemCaptured.key,
          column: itemIndexAuxiliary
        } : null;
      }).filter(Boolean),
      borderInfo: selectedValueBackup
    };
  },
  panel: function (recordInfo) {
    var selectedValueCached = Array.isArray(recordInfo.cards) ? recordInfo.cards : [];
    if (!selectedValueCached.length) throw new Error("panel 布局需要 cards");
    var resultRecordTertiary = {},
      itemListQuinary = [],
      numericValueQuinary = 0,
      selectedValueCandidate = recordInfo.title || recordInfo.reportName;
    selectedValueCandidate && (resultRecordTertiary[numericValueQuinary] = {
      0: extendsHelperResult(recordInfo._titleStyle, {
        v: resolveValue(selectedValueCandidate)
      })
    }, itemListQuinary.push({
      startRow: numericValueQuinary,
      startColumn: 0,
      endRow: numericValueQuinary,
      endColumn: selectedValueCached.length - 1
    }), numericValueQuinary += 1);
    var currentValueQuaternary = numericValueQuinary,
      combinedTextSeptenary = numericValueQuinary + 1;
    return resultRecordTertiary[currentValueQuaternary] = {}, resultRecordTertiary[combinedTextSeptenary] = {}, selectedValueCached.forEach(function (entryItemCombined, itemIndexAlternate) {
      resultRecordTertiary[currentValueQuaternary][itemIndexAlternate] = extendsHelperResult(recordInfo._cardLabelStyle, {
        v: resolveValueSecondary(entryItemCombined)
      });
      var selectedValueCaptured = entryItemCombined.formula || (entryItemCombined.key ? "=TAG(\"".concat(entryItemCombined.key, "\")") : ""),
        selectedValueCombined = selectedValueCaptured ? {
          f: selectedValueCaptured,
          numeric: true
        } : {};
      (void 0 !== entryItemCombined.decimals || entryItemCombined.numberFormat) && (selectedValueCombined.numberFormat = entryItemCombined.numberFormat || "0.".concat("0".repeat(Math.max(0, Math.min(6, Number(entryItemCombined.decimals) || 0)))));
      resultRecordTertiary[combinedTextSeptenary][itemIndexAlternate] = extendsHelperResult(recordInfo._cardValueStyle, selectedValueCombined);
    }), {
      cellData: resultRecordTertiary,
      mergeData: itemListQuinary,
      detailRow: combinedTextSeptenary,
      headerRow: currentValueQuaternary,
      lastColumn: selectedValueCached.length - 1,
      columnWidths: selectedValueCached.map(function (entryItemCompact) {
        return Number(entryItemCompact.width) || 150;
      }),
      fields: []
    };
  }
};
function resolveReportBindingLayout() {
  var computedValueBackup = normalizeReportBindingLayout(arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {}),
    memberValueSecondary = rowsRecord[computedValueBackup.layout];
  if (!memberValueSecondary) throw new Error("不支持的布局: ".concat(computedValueBackup.layout));
  var computedValueCached = memberValueSecondary(computedValueBackup);
  return extendsHelper(extendsHelper({}, computedValueCached), {}, {
    layout: computedValueBackup.layout
  });
}
export { normalizeReportBindingLayout };
export { resolveReportBindingLayout };