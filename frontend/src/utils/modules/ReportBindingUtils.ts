import type { DynamicValue } from "@/types/dynamic";
import { toArray } from "@/utils/common/collection"; // Recovered webpack module dd2d from chunk-2d2293e8.
// Extracted shared module dd2d
import { mergeRecords } from "@/utils/common/collection";
import { typeOfValue } from "@/utils/common/collection";
var itemList: DynamicValue = ["rows", "matrix", "panel"],
  boldRecord: DynamicValue = {
    bold: true,
    fontSize: 14,
    align: "center"
  },
  boldRecordSecondary: DynamicValue = {
    bold: true,
    backgroundColor: "#EAF3FB",
    align: "center"
  },
  boldRecordTertiary: DynamicValue = {
    bold: true
  },
  boldRecordQuaternary: DynamicValue = {
    bold: true,
    backgroundColor: "#EAF3FB",
    align: "center"
  },
  boldRecordQuinary: DynamicValue = {
    bold: true,
    fontSize: 18,
    align: "center"
  };
function resolveValue(fieldValueSecondary?: DynamicValue) {
  return null == fieldValueSecondary ? "" : String(fieldValueSecondary);
}
function resolveValueSecondary(recordItemSecondary?: DynamicValue) {
  var computedValue: DynamicValue = resolveValue(recordItemSecondary && (recordItemSecondary.label || recordItemSecondary.key) || ""),
    matchValue: DynamicValue = computedValue.match(/^\{\{\s*([^{}]+?)\s*\}\}$/);
  return matchValue ? matchValue[1] : computedValue;
}
function resolveValueTertiary(itemValue?: DynamicValue) {
  for (var textPayload: DynamicValue = "", combinedText = itemValue + 1; combinedText > 0;) {
    var computedValueSecondary: DynamicValue = (combinedText - 1) % 26;
    textPayload = String.fromCharCode(65 + computedValueSecondary) + textPayload;
    combinedText = Math.floor((combinedText - 1) / 26);
  }
  return textPayload;
}
function resolveValueQuaternary(fieldValue?: DynamicValue, entryValue?: DynamicValue, dataValue?: DynamicValue, optionValue?: DynamicValue) {
  var memberValue: DynamicValue = ({
    sum: "SUM",
    total: "SUM",
    avg: "AVERAGE",
    average: "AVERAGE",
    max: "MAX",
    min: "MIN",
    count: "COUNT",
    counta: "COUNTA"
  } as Record<string, DynamicValue>)[String(fieldValue || "").toLowerCase()];
  return memberValue ? "=".concat(memberValue, "(").concat(entryValue).concat(dataValue, ":").concat(entryValue).concat(optionValue, ")") : "";
}
function extendsHelperResult(boldValue?: DynamicValue, ..._extraArgs: DynamicValue[]) {
  var selectedValue: DynamicValue = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
  if (!boldValue || "object" !== typeOfValue(boldValue)) return mergeRecords({}, selectedValue);
  var computedValueTertiary: DynamicValue = mergeRecords({}, selectedValue);
  if (void 0 !== boldValue.bold && boldValue.bold && (computedValueTertiary.bold = true), boldValue.fontSize && (computedValueTertiary.fontSize = Number(boldValue.fontSize) || void 0), boldValue.fontColor && (computedValueTertiary.fontColor = boldValue.fontColor), boldValue.backgroundColor && (computedValueTertiary.backgroundColor = boldValue.backgroundColor), boldValue.italic && (computedValueTertiary.italic = true), void 0 !== boldValue.align) {
    var numericValue: DynamicValue = Number(boldValue.align);
    computedValueTertiary.align = Number.isFinite(numericValue) && numericValue >= 0 && numericValue <= 3 ? numericValue : "center" === String(boldValue.align) ? 2 : "right" === String(boldValue.align) ? 3 : 0;
  }
  return boldValue.numberFormat && (computedValueTertiary.numberFormat = boldValue.numberFormat), computedValueTertiary;
}
function isFiniteResult(inputValue?: DynamicValue, resultValue?: DynamicValue) {
  if (null == inputValue || "" === inputValue) return resultValue;
  if ("number" == typeof inputValue) return Number.isFinite(inputValue) ? Math.trunc(inputValue) : resultValue;
  var matchValueSecondary: DynamicValue = String(inputValue).match(/-?\d+/);
  if (!matchValueSecondary) return resultValue;
  var numericValueSecondary: DynamicValue = Number(matchValueSecondary[0]);
  return Number.isFinite(numericValueSecondary) ? numericValueSecondary : resultValue;
}
function normalizeReportBindingLayout(..._extraArgs: DynamicValue[]) {
  var selectedValueSecondary: DynamicValue = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {},
    computedValueQuaternary: DynamicValue = mergeRecords({}, selectedValueSecondary),
    stringValue: DynamicValue = String(computedValueQuaternary.layout || "rows");
  if (computedValueQuaternary.layout = itemList.includes(stringValue) ? stringValue : "rows", computedValueQuaternary.bucketPattern) {
    var bucketPatternValue: DynamicValue = computedValueQuaternary.bucketPattern,
      computedValueQuinary: DynamicValue = isFiniteResult(bucketPatternValue.from, 0),
      computedValueSenary: DynamicValue = isFiniteResult(bucketPatternValue.to, 23);
    computedValueSenary < computedValueQuinary && (computedValueSenary = computedValueQuinary);
    var combinedTextSecondary: DynamicValue = computedValueSenary - computedValueQuinary + 1;
    if ((Array.isArray(computedValueQuaternary.buckets) ? computedValueQuaternary.buckets : []).length !== combinedTextSecondary) {
      for (var selectedValueTertiary: DynamicValue = Number(bucketPatternValue.width) || 64, secondaryUuidList = [], minValue = Math.min(combinedTextSecondary, 60), localValue = computedValueQuinary; localValue < computedValueQuinary + minValue; localValue += 1) secondaryUuidList.push({
        key: "".concat(bucketPatternValue.keyPrefix || "h").concat(localValue),
        label: "".concat(bucketPatternValue.labelPrefix || "").concat(localValue).concat(void 0 === bucketPatternValue.labelSuffix ? "h" : bucketPatternValue.labelSuffix),
        width: selectedValueTertiary
      });
      computedValueQuaternary.buckets = secondaryUuidList;
    }
  }
  return computedValueQuaternary._titleStyle = extendsHelperResult(computedValueQuaternary.titleStyle, boldRecord), computedValueQuaternary._headerStyle = extendsHelperResult(computedValueQuaternary.headerStyle, boldRecordSecondary), computedValueQuaternary._statsStyle = extendsHelperResult(computedValueQuaternary.statsStyle, boldRecordTertiary), computedValueQuaternary._cardLabelStyle = extendsHelperResult(computedValueQuaternary.cardLabelStyle, boldRecordQuaternary), computedValueQuaternary._cardValueStyle = extendsHelperResult(computedValueQuaternary.cardValueStyle, boldRecordQuinary), computedValueQuaternary;
}
var rowsRecord: DynamicValue = {
  rows: function (recordData?: DynamicValue) {
    var selectedValueQuaternary: DynamicValue = Array.isArray(recordData.columns) ? recordData.columns : [];
    if (!selectedValueQuaternary.length) throw new Error("rows 布局需要 columns");
    var selectedValueQuinary: DynamicValue = Array.isArray(recordData.stats) ? recordData.stats : [],
      resultRecord: DynamicValue = {},
      itemListTertiary: DynamicValue = [],
      numericValueTertiary: DynamicValue = 0,
      computedValueSeptenary: DynamicValue = selectedValueQuaternary.length - 1,
      selectedValueSenary: DynamicValue = recordData.title || recordData.reportName;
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
    var currentFieldValueSecondary: DynamicValue = numericValueTertiary;
    resultRecord[currentFieldValueSecondary] = {};
    selectedValueQuaternary.forEach(function (entryItem?: DynamicValue, itemIndex?: DynamicValue) {
      var computedValueOctonary: DynamicValue = extendsHelperResult(entryItem.headerStyle, {});
      resultRecord[currentFieldValueSecondary][itemIndex] = extendsHelperResult(computedValueOctonary, mergeRecords({
        v: resolveValueSecondary(entryItem)
      }, recordData._headerStyle));
    });
    var currentFieldValue: DynamicValue = numericValueTertiary += 1;
    resultRecord[currentFieldValue] = {};
    selectedValueQuaternary.forEach(function (entryItemSecondary?: DynamicValue, itemIndexSecondary?: DynamicValue) {
      var computedValueNonary: DynamicValue = extendsHelperResult(entryItemSecondary.detailStyle, {}),
        selectedValueOctonary: DynamicValue = entryItemSecondary.key ? {
          v: "{{".concat(entryItemSecondary.key, "}}")
        } : {};
      "number" === entryItemSecondary.type && (selectedValueOctonary.numeric = true);
      void 0 !== entryItemSecondary.align && null !== entryItemSecondary.align && void 0 === computedValueNonary.align && Object.assign(computedValueNonary, extendsHelperResult({
        align: entryItemSecondary.align
      }, {}));
      var numberFormatValue: DynamicValue = entryItemSecondary.numberFormat;
      if (!numberFormatValue && void 0 !== entryItemSecondary.decimals && null !== entryItemSecondary.decimals) {
        var maxValue: DynamicValue = Math.max(0, Math.min(6, Number(entryItemSecondary.decimals) || 0));
        numberFormatValue = maxValue > 0 ? "0.".concat("0".repeat(maxValue)) : "0";
      }
      numberFormatValue && (selectedValueOctonary.numberFormat = numberFormatValue);
      resultRecord[currentFieldValue][itemIndexSecondary] = extendsHelperResult(computedValueNonary, selectedValueOctonary);
    });
    numericValueTertiary += 1;
    var combinedTextTertiary: DynamicValue = currentFieldValue + 1;
    selectedValueQuinary.forEach(function (entryItemTertiary?: DynamicValue) {
      resultRecord[numericValueTertiary] = {
        0: extendsHelperResult(recordData._statsStyle, {
          v: resolveValue(entryItemTertiary.label || entryItemTertiary.type)
        })
      };
      selectedValueQuaternary.forEach(function (entryItemQuaternary?: DynamicValue, itemIndexTertiary?: DynamicValue) {
        if (itemIndexTertiary !== 0) {
          if ("number" === entryItemQuaternary.type) {
            var computedValueDenary: DynamicValue = resolveValueQuaternary(entryItemTertiary.type, resolveValueTertiary(itemIndexTertiary), combinedTextTertiary, 1000);
            resultRecord[numericValueTertiary][itemIndexTertiary] = computedValueDenary ? {
              f: computedValueDenary,
              numeric: true
            } : {};
          } else resultRecord[numericValueTertiary][itemIndexTertiary] = {};
        }
      });
      numericValueTertiary += 1;
    });
    var selectedValueSeptenary: DynamicValue = recordData.tableStyle && recordData.tableStyle.border ? {
      startRow: selectedValueSenary ? 0 : currentFieldValueSecondary,
      startColumn: 0,
      endRow: numericValueTertiary - 1,
      endColumn: computedValueSeptenary
    } : null;
    return {
      cellData: resultRecord,
      mergeData: itemListTertiary,
      detailRow: currentFieldValue,
      headerRow: currentFieldValueSecondary,
      lastColumn: computedValueSeptenary,
      columnWidths: selectedValueQuaternary.map(function (entryItemQuinary?: DynamicValue) {
        return Number(entryItemQuinary.width) || ("number" === entryItemQuinary.type ? 110 : 140);
      }),
      fields: selectedValueQuaternary.map(function (entryItemSenary?: DynamicValue, itemIndexQuaternary?: DynamicValue) {
        return entryItemSenary.key ? {
          field: entryItemSenary.key,
          label: entryItemSenary.label || entryItemSenary.key,
          column: itemIndexQuaternary
        } : null;
      }).filter(Boolean),
      borderInfo: selectedValueSeptenary
    };
  },
  matrix: function (recordItem?: DynamicValue) {
    var selectedValueNonary: DynamicValue = Array.isArray(recordItem.rowFields) ? recordItem.rowFields : [],
      selectedValueDenary: DynamicValue = Array.isArray(recordItem.buckets) ? recordItem.buckets : [];
    if (!selectedValueNonary.length) throw new Error("matrix 布局需要 rowFields");
    if (!selectedValueDenary.length) throw new Error("matrix 布局需要 buckets");
    var selectedValueAuxiliary: DynamicValue = Array.isArray(recordItem.stats) ? recordItem.stats : [],
      resultRecordSecondary: DynamicValue = {},
      itemListQuaternary: DynamicValue = [],
      numericValueQuaternary: DynamicValue = 0,
      computedValueAuxiliary: DynamicValue = selectedValueNonary.length + selectedValueDenary.length - 1,
      selectedValueAlternate: DynamicValue = recordItem.title || recordItem.reportName;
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
    var currentFieldValueTertiary: DynamicValue = numericValueQuaternary;
    resultRecordSecondary[currentFieldValueTertiary] = {};
    selectedValueNonary.forEach(function (entryItemSeptenary?: DynamicValue, itemIndexQuinary?: DynamicValue) {
      resultRecordSecondary[currentFieldValueTertiary][itemIndexQuinary] = extendsHelperResult(recordItem._headerStyle, {
        v: resolveValueSecondary(entryItemSeptenary)
      });
    });
    selectedValueDenary.forEach(function (entryItemOctonary?: DynamicValue, itemIndexSenary?: DynamicValue) {
      resultRecordSecondary[currentFieldValueTertiary][selectedValueNonary.length + itemIndexSenary] = extendsHelperResult(recordItem._headerStyle, {
        v: resolveValueSecondary(entryItemOctonary)
      });
    });
    var combinedTextQuaternary: DynamicValue = (numericValueQuaternary += 1) + selectedValueAuxiliary.length,
      combinedTextQuinary: DynamicValue = combinedTextQuaternary + 1;
    selectedValueAuxiliary.forEach(function (entryItemNonary?: DynamicValue) {
      resultRecordSecondary[numericValueQuaternary] = {};
      resultRecordSecondary[numericValueQuaternary][selectedValueNonary.length - 1] = extendsHelperResult(recordItem._statsStyle, {
        v: resolveValue(entryItemNonary.label || entryItemNonary.type)
      });
      selectedValueDenary.forEach(function (entryItemDenary?: DynamicValue, itemIndexSeptenary?: DynamicValue) {
        var combinedTextSenary: DynamicValue = selectedValueNonary.length + itemIndexSeptenary,
          computedValueAlternate: DynamicValue = resolveValueQuaternary(entryItemNonary.type, resolveValueTertiary(combinedTextSenary), combinedTextQuinary, 1000);
        resultRecordSecondary[numericValueQuaternary][combinedTextSenary] = computedValueAlternate ? {
          f: computedValueAlternate,
          numeric: true
        } : {};
      });
      numericValueQuaternary += 1;
    });
    resultRecordSecondary[combinedTextQuaternary] = {};
    selectedValueNonary.forEach(function (entryItemAuxiliary?: DynamicValue, itemIndexOctonary?: DynamicValue) {
      resultRecordSecondary[combinedTextQuaternary][itemIndexOctonary] = entryItemAuxiliary.key ? {
        v: "{{".concat(entryItemAuxiliary.key, "}}")
      } : {};
    });
    selectedValueDenary.forEach(function (entryItemAlternate?: DynamicValue, itemIndexNonary?: DynamicValue) {
      resultRecordSecondary[combinedTextQuaternary][selectedValueNonary.length + itemIndexNonary] = entryItemAlternate.key ? {
        v: "{{".concat(entryItemAlternate.key, "}}"),
        numeric: true
      } : {};
    });
    selectedValueAuxiliary.length > 1 && selectedValueNonary.forEach(function (entryItemBackup?: DynamicValue, itemIndexDenary?: DynamicValue) {
      itemIndexDenary !== selectedValueNonary.length - 1 && itemListQuaternary.push({
        startRow: currentFieldValueTertiary + 1,
        startColumn: itemIndexDenary,
        endRow: combinedTextQuaternary - 1,
        endColumn: itemIndexDenary
      });
    });
    var derivedList: DynamicValue = selectedValueNonary.map(function (entryItemCached?: DynamicValue) {
      return Number(entryItemCached.width) || 130;
    });
    selectedValueDenary.forEach(function (entryItemCandidate?: DynamicValue) {
      return derivedList.push(Number(entryItemCandidate.width) || 64);
    });
    var selectedValueBackup: DynamicValue = recordItem.tableStyle && recordItem.tableStyle.border ? {
      startRow: selectedValueAlternate ? 0 : currentFieldValueTertiary,
      startColumn: 0,
      endRow: combinedTextQuaternary + (selectedValueAuxiliary.length || 0),
      endColumn: computedValueAuxiliary
    } : null;
    return {
      cellData: resultRecordSecondary,
      mergeData: itemListQuaternary,
      detailRow: combinedTextQuaternary,
      headerRow: currentFieldValueTertiary,
      lastColumn: computedValueAuxiliary,
      columnWidths: derivedList,
      fields: ([] as DynamicValue[]).concat(toArray(selectedValueNonary), toArray(selectedValueDenary)).map(function (entryItemCaptured?: DynamicValue, itemIndexAuxiliary?: DynamicValue) {
        return entryItemCaptured.key ? {
          field: entryItemCaptured.key,
          label: entryItemCaptured.label || entryItemCaptured.key,
          column: itemIndexAuxiliary
        } : null;
      }).filter(Boolean),
      borderInfo: selectedValueBackup
    };
  },
  panel: function (recordInfo?: DynamicValue) {
    var selectedValueCached: DynamicValue = Array.isArray(recordInfo.cards) ? recordInfo.cards : [];
    if (!selectedValueCached.length) throw new Error("panel 布局需要 cards");
    var resultRecordTertiary: DynamicValue = {},
      itemListQuinary: DynamicValue = [],
      numericValueQuinary: DynamicValue = 0,
      selectedValueCandidate: DynamicValue = recordInfo.title || recordInfo.reportName;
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
    var currentFieldValueQuaternary: DynamicValue = numericValueQuinary,
      combinedTextSeptenary: DynamicValue = numericValueQuinary + 1;
    return resultRecordTertiary[currentFieldValueQuaternary] = {}, resultRecordTertiary[combinedTextSeptenary] = {}, selectedValueCached.forEach(function (entryItemCombined?: DynamicValue, itemIndexAlternate?: DynamicValue) {
      resultRecordTertiary[currentFieldValueQuaternary][itemIndexAlternate] = extendsHelperResult(recordInfo._cardLabelStyle, {
        v: resolveValueSecondary(entryItemCombined)
      });
      var selectedValueCaptured: DynamicValue = entryItemCombined.formula || (entryItemCombined.key ? "=TAG(\"".concat(entryItemCombined.key, "\")") : ""),
        selectedValueCombined: DynamicValue = selectedValueCaptured ? {
          f: selectedValueCaptured,
          numeric: true
        } : {};
      (void 0 !== entryItemCombined.decimals || entryItemCombined.numberFormat) && (selectedValueCombined.numberFormat = entryItemCombined.numberFormat || "0.".concat("0".repeat(Math.max(0, Math.min(6, Number(entryItemCombined.decimals) || 0)))));
      resultRecordTertiary[combinedTextSeptenary][itemIndexAlternate] = extendsHelperResult(recordInfo._cardValueStyle, selectedValueCombined);
    }), {
      cellData: resultRecordTertiary,
      mergeData: itemListQuinary,
      detailRow: combinedTextSeptenary,
      headerRow: currentFieldValueQuaternary,
      lastColumn: selectedValueCached.length - 1,
      columnWidths: selectedValueCached.map(function (entryItemCompact?: DynamicValue) {
        return Number(entryItemCompact.width) || 150;
      }),
      fields: []
    };
  }
};
function resolveReportBindingLayout(..._extraArgs: DynamicValue[]) {
  var computedValueBackup: DynamicValue = normalizeReportBindingLayout(arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {}),
    memberValueSecondary: DynamicValue = rowsRecord[computedValueBackup.layout];
  if (!memberValueSecondary) throw new Error("不支持的布局: ".concat(computedValueBackup.layout));
  var computedValueCached: DynamicValue = memberValueSecondary(computedValueBackup);
  return mergeRecords(mergeRecords({}, computedValueCached), {}, {
    layout: computedValueBackup.layout
  });
}
export { normalizeReportBindingLayout };
export { resolveReportBindingLayout };