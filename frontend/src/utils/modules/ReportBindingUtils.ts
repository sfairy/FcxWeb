// any-boundary: restored decompiled module surface
import toConsumableArray from "@babel/runtime/helpers/esm/toConsumableArray"; // Recovered webpack module dd2d from chunk-2d2293e8.
// Extracted shared module dd2d
import extendsHelper from "@babel/runtime/helpers/esm/extends";
import typeofValue from "@babel/runtime/helpers/esm/typeof";
var  itemList: any = ["rows", "matrix", "panel"], 
  boldRecord: any = {
    bold: true,
    fontSize: 14,
    align: "center"
  }, 
  boldRecordSecondary: any = {
    bold: true,
    backgroundColor: "#EAF3FB",
    align: "center"
  }, 
  boldRecordTertiary: any = {
    bold: true
  }, 
  boldRecordQuaternary: any = {
    bold: true,
    backgroundColor: "#EAF3FB",
    align: "center"
  }, 
  boldRecordQuinary: any = {
    bold: true,
    fontSize: 18,
    align: "center"
  };
function resolveValue(fieldValueSecondary?: any) {
  return null == fieldValueSecondary ? "" : String(fieldValueSecondary);
}
function resolveValueSecondary(recordItemSecondary?: any) {
  var  computedValue: any = resolveValue(recordItemSecondary && (recordItemSecondary.label || recordItemSecondary.key) || ""), 
    matchValue: any = computedValue.match(/^\{\{\s*([^{}]+?)\s*\}\}$/);
  return matchValue ? matchValue[1] : computedValue;
}
function resolveValueTertiary(itemValue?: any) {
  for (var  textValue: any = "", combinedText = itemValue + 1; combinedText > 0;) {
    var  computedValueSecondary: any = (combinedText - 1) % 26;
    textValue = String.fromCharCode(65 + computedValueSecondary) + textValue;
    combinedText = Math.floor((combinedText - 1) / 26);
  }
  return textValue;
}
function resolveValueQuaternary(fieldValue?: any, entryValue?: any, dataValue?: any, optionValue?: any) {
  var  memberValue: any = ({
    sum: "SUM",
    total: "SUM",
    avg: "AVERAGE",
    average: "AVERAGE",
    max: "MAX",
    min: "MIN",
    count: "COUNT",
    counta: "COUNTA"
  } as Record<string, any>)[String(fieldValue || "").toLowerCase()];
  return memberValue ? "=".concat(memberValue, "(").concat(entryValue).concat(dataValue, ":").concat(entryValue).concat(optionValue, ")") : "";
}
function extendsHelperResult(boldValue?: any, ..._extraArgs: any[]) {
  var  selectedValue: any = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
  if (!boldValue || "object" !== typeofValue(boldValue)) return extendsHelper({}, selectedValue);
  var  computedValueTertiary: any = extendsHelper({}, selectedValue);
  if (void 0 !== boldValue.bold && boldValue.bold && (computedValueTertiary.bold = true), boldValue.fontSize && (computedValueTertiary.fontSize = Number(boldValue.fontSize) || void 0), boldValue.fontColor && (computedValueTertiary.fontColor = boldValue.fontColor), boldValue.backgroundColor && (computedValueTertiary.backgroundColor = boldValue.backgroundColor), boldValue.italic && (computedValueTertiary.italic = true), void 0 !== boldValue.align) {
    var  numericValue: any = Number(boldValue.align);
    computedValueTertiary.align = Number.isFinite(numericValue) && numericValue >= 0 && numericValue <= 3 ? numericValue : "center" === String(boldValue.align) ? 2 : "right" === String(boldValue.align) ? 3 : 0;
  }
  return boldValue.numberFormat && (computedValueTertiary.numberFormat = boldValue.numberFormat), computedValueTertiary;
}
function isFiniteResult(inputValue?: any, resultValue?: any) {
  if (null == inputValue || "" === inputValue) return resultValue;
  if ("number" == typeof inputValue) return Number.isFinite(inputValue) ? Math.trunc(inputValue) : resultValue;
  var  matchValueSecondary: any = String(inputValue).match(/-?\d+/);
  if (!matchValueSecondary) return resultValue;
  var  numericValueSecondary: any = Number(matchValueSecondary[0]);
  return Number.isFinite(numericValueSecondary) ? numericValueSecondary : resultValue;
}
function normalizeReportBindingLayout(..._extraArgs: any[]) {
  var  selectedValueSecondary: any = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {}, 
    computedValueQuaternary: any = extendsHelper({}, selectedValueSecondary), 
    stringValue: any = String(computedValueQuaternary.layout || "rows");
  if (computedValueQuaternary.layout = itemList.includes(stringValue) ? stringValue : "rows", computedValueQuaternary.bucketPattern) {
    var  bucketPatternValue: any = computedValueQuaternary.bucketPattern, 
      computedValueQuinary: any = isFiniteResult(bucketPatternValue.from, 0), 
      computedValueSenary: any = isFiniteResult(bucketPatternValue.to, 23);
    computedValueSenary < computedValueQuinary && (computedValueSenary = computedValueQuinary);
    var  combinedTextSecondary: any = computedValueSenary - computedValueQuinary + 1;
    if ((Array.isArray(computedValueQuaternary.buckets) ? computedValueQuaternary.buckets : []).length !== combinedTextSecondary) {
      for (var  selectedValueTertiary: any = Number(bucketPatternValue.width) || 64, itemListSecondary = [], minValue = Math.min(combinedTextSecondary, 60), localValue = computedValueQuinary; localValue < computedValueQuinary + minValue; localValue += 1) itemListSecondary.push({
        key: "".concat(bucketPatternValue.keyPrefix || "h").concat(localValue),
        label: "".concat(bucketPatternValue.labelPrefix || "").concat(localValue).concat(void 0 === bucketPatternValue.labelSuffix ? "h" : bucketPatternValue.labelSuffix),
        width: selectedValueTertiary
      });
      computedValueQuaternary.buckets = itemListSecondary;
    }
  }
  return computedValueQuaternary._titleStyle = extendsHelperResult(computedValueQuaternary.titleStyle, boldRecord), computedValueQuaternary._headerStyle = extendsHelperResult(computedValueQuaternary.headerStyle, boldRecordSecondary), computedValueQuaternary._statsStyle = extendsHelperResult(computedValueQuaternary.statsStyle, boldRecordTertiary), computedValueQuaternary._cardLabelStyle = extendsHelperResult(computedValueQuaternary.cardLabelStyle, boldRecordQuaternary), computedValueQuaternary._cardValueStyle = extendsHelperResult(computedValueQuaternary.cardValueStyle, boldRecordQuinary), computedValueQuaternary;
}
var  rowsRecord: any = {
  rows: function(recordData?: any) {
    var selectedValueQuaternary: any = Array.isArray(recordData.columns) ? recordData.columns : [];
    if (!selectedValueQuaternary.length) throw new Error("rows 布局需要 columns");
    var selectedValueQuinary: any = Array.isArray(recordData.stats) ? recordData.stats : [], 
      resultRecord: any = {}, 
      itemListTertiary: any = [], 
      numericValueTertiary: any = 0, 
      computedValueSeptenary: any = selectedValueQuaternary.length - 1, 
      selectedValueSenary: any = recordData.title || recordData.reportName;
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
    var currentValueSecondary: any = numericValueTertiary;
    resultRecord[currentValueSecondary] = {};
    selectedValueQuaternary.forEach(function(entryItem?: any, itemIndex?: any) {
      var computedValueOctonary: any = extendsHelperResult(entryItem.headerStyle, {});
      resultRecord[currentValueSecondary][itemIndex] = extendsHelperResult(computedValueOctonary, extendsHelper({
        v: resolveValueSecondary(entryItem)
      }, recordData._headerStyle));
    });
    var currentValue: any = numericValueTertiary += 1;
    resultRecord[currentValue] = {};
    selectedValueQuaternary.forEach(function(entryItemSecondary?: any, itemIndexSecondary?: any) {
      var computedValueNonary: any = extendsHelperResult(entryItemSecondary.detailStyle, {}), 
        selectedValueOctonary: any = entryItemSecondary.key ? {
          v: "{{".concat(entryItemSecondary.key, "}}")
        } : {};
      "number" === entryItemSecondary.type && (selectedValueOctonary.numeric = true);
      void 0 !== entryItemSecondary.align && null !== entryItemSecondary.align && void 0 === computedValueNonary.align && Object.assign(computedValueNonary, extendsHelperResult({
        align: entryItemSecondary.align
      }, {}));
      var numberFormatValue: any = entryItemSecondary.numberFormat;
      if (!numberFormatValue && void 0 !== entryItemSecondary.decimals && null !== entryItemSecondary.decimals) {
        var maxValue: any = Math.max(0, Math.min(6, Number(entryItemSecondary.decimals) || 0));
        numberFormatValue = maxValue > 0 ? "0.".concat("0".repeat(maxValue)) : "0";
      }
      numberFormatValue && (selectedValueOctonary.numberFormat = numberFormatValue);
      resultRecord[currentValue][itemIndexSecondary] = extendsHelperResult(computedValueNonary, selectedValueOctonary);
    });
    numericValueTertiary += 1;
    var combinedTextTertiary: any = currentValue + 1;
    selectedValueQuinary.forEach(function(entryItemTertiary?: any) {
      resultRecord[numericValueTertiary] = {
        0: extendsHelperResult(recordData._statsStyle, {
          v: resolveValue(entryItemTertiary.label || entryItemTertiary.type)
        })
      };
      selectedValueQuaternary.forEach(function(entryItemQuaternary?: any, itemIndexTertiary?: any) {
        if (itemIndexTertiary !== 0) {
          if ("number" === entryItemQuaternary.type) {
            var computedValueDenary: any = resolveValueQuaternary(entryItemTertiary.type, resolveValueTertiary(itemIndexTertiary), combinedTextTertiary, 1000);
            resultRecord[numericValueTertiary][itemIndexTertiary] = computedValueDenary ? {
              f: computedValueDenary,
              numeric: true
            } : {};
          } else resultRecord[numericValueTertiary][itemIndexTertiary] = {};
        }
      });
      numericValueTertiary += 1;
    });
    var selectedValueSeptenary: any = recordData.tableStyle && recordData.tableStyle.border ? {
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
      columnWidths: selectedValueQuaternary.map(function(entryItemQuinary?: any) {
        return Number(entryItemQuinary.width) || ("number" === entryItemQuinary.type ? 110 : 140);
      }),
      fields: selectedValueQuaternary.map(function(entryItemSenary?: any, itemIndexQuaternary?: any) {
        return entryItemSenary.key ? {
          field: entryItemSenary.key,
          label: entryItemSenary.label || entryItemSenary.key,
          column: itemIndexQuaternary
        } : null;
      }).filter(Boolean),
      borderInfo: selectedValueSeptenary
    };
  },
  matrix: function(recordItem?: any) {
    var selectedValueNonary: any = Array.isArray(recordItem.rowFields) ? recordItem.rowFields : [], 
      selectedValueDenary: any = Array.isArray(recordItem.buckets) ? recordItem.buckets : [];
    if (!selectedValueNonary.length) throw new Error("matrix 布局需要 rowFields");
    if (!selectedValueDenary.length) throw new Error("matrix 布局需要 buckets");
    var selectedValueAuxiliary: any = Array.isArray(recordItem.stats) ? recordItem.stats : [], 
      resultRecordSecondary: any = {}, 
      itemListQuaternary: any = [], 
      numericValueQuaternary: any = 0, 
      computedValueAuxiliary: any = selectedValueNonary.length + selectedValueDenary.length - 1, 
      selectedValueAlternate: any = recordItem.title || recordItem.reportName;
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
    var currentValueTertiary: any = numericValueQuaternary;
    resultRecordSecondary[currentValueTertiary] = {};
    selectedValueNonary.forEach(function(entryItemSeptenary?: any, itemIndexQuinary?: any) {
      resultRecordSecondary[currentValueTertiary][itemIndexQuinary] = extendsHelperResult(recordItem._headerStyle, {
        v: resolveValueSecondary(entryItemSeptenary)
      });
    });
    selectedValueDenary.forEach(function(entryItemOctonary?: any, itemIndexSenary?: any) {
      resultRecordSecondary[currentValueTertiary][selectedValueNonary.length + itemIndexSenary] = extendsHelperResult(recordItem._headerStyle, {
        v: resolveValueSecondary(entryItemOctonary)
      });
    });
    var combinedTextQuaternary: any = (numericValueQuaternary += 1) + selectedValueAuxiliary.length, 
      combinedTextQuinary: any = combinedTextQuaternary + 1;
    selectedValueAuxiliary.forEach(function(entryItemNonary?: any) {
      resultRecordSecondary[numericValueQuaternary] = {};
      resultRecordSecondary[numericValueQuaternary][selectedValueNonary.length - 1] = extendsHelperResult(recordItem._statsStyle, {
        v: resolveValue(entryItemNonary.label || entryItemNonary.type)
      });
      selectedValueDenary.forEach(function(entryItemDenary?: any, itemIndexSeptenary?: any) {
        var combinedTextSenary: any = selectedValueNonary.length + itemIndexSeptenary, 
          computedValueAlternate: any = resolveValueQuaternary(entryItemNonary.type, resolveValueTertiary(combinedTextSenary), combinedTextQuinary, 1000);
        resultRecordSecondary[numericValueQuaternary][combinedTextSenary] = computedValueAlternate ? {
          f: computedValueAlternate,
          numeric: true
        } : {};
      });
      numericValueQuaternary += 1;
    });
    resultRecordSecondary[combinedTextQuaternary] = {};
    selectedValueNonary.forEach(function(entryItemAuxiliary?: any, itemIndexOctonary?: any) {
      resultRecordSecondary[combinedTextQuaternary][itemIndexOctonary] = entryItemAuxiliary.key ? {
        v: "{{".concat(entryItemAuxiliary.key, "}}")
      } : {};
    });
    selectedValueDenary.forEach(function(entryItemAlternate?: any, itemIndexNonary?: any) {
      resultRecordSecondary[combinedTextQuaternary][selectedValueNonary.length + itemIndexNonary] = entryItemAlternate.key ? {
        v: "{{".concat(entryItemAlternate.key, "}}"),
        numeric: true
      } : {};
    });
    selectedValueAuxiliary.length > 1 && selectedValueNonary.forEach(function(entryItemBackup?: any, itemIndexDenary?: any) {
      itemIndexDenary !== selectedValueNonary.length - 1 && itemListQuaternary.push({
        startRow: currentValueTertiary + 1,
        startColumn: itemIndexDenary,
        endRow: combinedTextQuaternary - 1,
        endColumn: itemIndexDenary
      });
    });
    var derivedList: any = selectedValueNonary.map(function(entryItemCached?: any) {
      return Number(entryItemCached.width) || 130;
    });
    selectedValueDenary.forEach(function(entryItemCandidate?: any) {
      return derivedList.push(Number(entryItemCandidate.width) || 64);
    });
    var selectedValueBackup: any = recordItem.tableStyle && recordItem.tableStyle.border ? {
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
      fields: ([] as any[]).concat(toConsumableArray(selectedValueNonary), toConsumableArray(selectedValueDenary)).map(function(entryItemCaptured?: any, itemIndexAuxiliary?: any) {
        return entryItemCaptured.key ? {
          field: entryItemCaptured.key,
          label: entryItemCaptured.label || entryItemCaptured.key,
          column: itemIndexAuxiliary
        } : null;
      }).filter(Boolean),
      borderInfo: selectedValueBackup
    };
  },
  panel: function(recordInfo?: any) {
    var selectedValueCached: any = Array.isArray(recordInfo.cards) ? recordInfo.cards : [];
    if (!selectedValueCached.length) throw new Error("panel 布局需要 cards");
    var resultRecordTertiary: any = {}, 
      itemListQuinary: any = [], 
      numericValueQuinary: any = 0, 
      selectedValueCandidate: any = recordInfo.title || recordInfo.reportName;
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
    var currentValueQuaternary: any = numericValueQuinary, 
      combinedTextSeptenary: any = numericValueQuinary + 1;
    return resultRecordTertiary[currentValueQuaternary] = {}, resultRecordTertiary[combinedTextSeptenary] = {}, selectedValueCached.forEach(function(entryItemCombined?: any, itemIndexAlternate?: any) {
      resultRecordTertiary[currentValueQuaternary][itemIndexAlternate] = extendsHelperResult(recordInfo._cardLabelStyle, {
        v: resolveValueSecondary(entryItemCombined)
      });
      var selectedValueCaptured: any = entryItemCombined.formula || (entryItemCombined.key ? "=TAG(\"".concat(entryItemCombined.key, "\")") : ""), 
        selectedValueCombined: any = selectedValueCaptured ? {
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
      columnWidths: selectedValueCached.map(function(entryItemCompact?: any) {
        return Number(entryItemCompact.width) || 150;
      }),
      fields: []
    };
  }
};
function resolveReportBindingLayout(..._extraArgs: any[]) {
  var  computedValueBackup: any = normalizeReportBindingLayout(arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {}), 
    memberValueSecondary: any = rowsRecord[computedValueBackup.layout];
  if (!memberValueSecondary) throw new Error("不支持的布局: ".concat(computedValueBackup.layout));
  var  computedValueCached: any = memberValueSecondary(computedValueBackup);
  return extendsHelper(extendsHelper({}, computedValueCached), {}, {
    layout: computedValueBackup.layout
  });
}
export { normalizeReportBindingLayout };
export { resolveReportBindingLayout };