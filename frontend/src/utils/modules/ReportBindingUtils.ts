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
  boldRecord2 = {
    bold: true,
    backgroundColor: "#EAF3FB",
    align: "center"
  },
  boldRecord3 = {
    bold: true
  },
  boldRecord4 = {
    bold: true,
    backgroundColor: "#EAF3FB",
    align: "center"
  },
  boldRecord5 = {
    bold: true,
    fontSize: 18,
    align: "center"
  };
function resolveValue(fieldValue) {
  return null == fieldValue ? "" : String(fieldValue);
}
function resolveValue2(recordItem) {
  var computedValue: DynamicValue = resolveValue(recordItem && (recordItem.label || recordItem.key) || ""),
    matchValue: DynamicValue = computedValue.match(/^\{\{\s*([^{}]+?)\s*\}\}$/);
  return matchValue ? matchValue[1] : computedValue;
}
function resolveValue3(itemValue?: DynamicValue) {
  for (var textPayload: DynamicValue = "", combinedText = itemValue + 1; combinedText > 0;) {
    var computedValue = (combinedText - 1) % 26;
    textPayload = String.fromCharCode(65 + computedValue) + textPayload;
    combinedText = Math.floor((combinedText - 1) / 26);
  }
  return textPayload;
}
function resolveValue4(fieldValue?: DynamicValue, entryValue?: DynamicValue, dataValue?: DynamicValue, optionValue?: DynamicValue) {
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
  var computedValue = mergeRecords({}, selectedValue);
  if (void 0 !== boldValue.bold && boldValue.bold && (computedValue.bold = true), boldValue.fontSize && (computedValue.fontSize = Number(boldValue.fontSize) || void 0), boldValue.fontColor && (computedValue.fontColor = boldValue.fontColor), boldValue.backgroundColor && (computedValue.backgroundColor = boldValue.backgroundColor), boldValue.italic && (computedValue.italic = true), void 0 !== boldValue.align) {
    var numericValue: DynamicValue = Number(boldValue.align);
    computedValue.align = Number.isFinite(numericValue) && numericValue >= 0 && numericValue <= 3 ? numericValue : "center" === String(boldValue.align) ? 2 : "right" === String(boldValue.align) ? 3 : 0;
  }
  return boldValue.numberFormat && (computedValue.numberFormat = boldValue.numberFormat), computedValue;
}
function isFiniteResult(inputValue?: DynamicValue, resultValue?: DynamicValue) {
  if (null == inputValue || "" === inputValue) return resultValue;
  if ("number" == typeof inputValue) return Number.isFinite(inputValue) ? Math.trunc(inputValue) : resultValue;
  var matchValue = String(inputValue).match(/-?\d+/);
  if (!matchValue) return resultValue;
  var numericValue = Number(matchValue[0]);
  return Number.isFinite(numericValue) ? numericValue : resultValue;
}
function normalizeReportBindingLayout(..._extraArgs: DynamicValue[]) {
  var endpointMap = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {},
    computedValue = mergeRecords({}, endpointMap),
    stringValue: DynamicValue = String(computedValue.layout || "rows");
  if (computedValue.layout = itemList.includes(stringValue) ? stringValue : "rows", computedValue.bucketPattern) {
    var bucketPatternValue: DynamicValue = computedValue.bucketPattern,
      computedValue2 = isFiniteResult(bucketPatternValue.from, 0),
      computedValue3 = isFiniteResult(bucketPatternValue.to, 23);
    computedValue3 < computedValue2 && (computedValue3 = computedValue2);
    var combinedText = computedValue3 - computedValue2 + 1;
    if ((Array.isArray(computedValue.buckets) ? computedValue.buckets : []).length !== combinedText) {
      for (var selectedValue = Number(bucketPatternValue.width) || 64, secondaryUuidList = [], minValue = Math.min(combinedText, 60), localValue = computedValue2; localValue < computedValue2 + minValue; localValue += 1) secondaryUuidList.push({
        key: "".concat(bucketPatternValue.keyPrefix || "h").concat(localValue),
        label: "".concat(bucketPatternValue.labelPrefix || "").concat(localValue).concat(void 0 === bucketPatternValue.labelSuffix ? "h" : bucketPatternValue.labelSuffix),
        width: selectedValue
      });
      computedValue.buckets = secondaryUuidList;
    }
  }
  return computedValue._titleStyle = extendsHelperResult(computedValue.titleStyle, boldRecord), computedValue._headerStyle = extendsHelperResult(computedValue.headerStyle, boldRecord2), computedValue._statsStyle = extendsHelperResult(computedValue.statsStyle, boldRecord3), computedValue._cardLabelStyle = extendsHelperResult(computedValue.cardLabelStyle, boldRecord4), computedValue._cardValueStyle = extendsHelperResult(computedValue.cardValueStyle, boldRecord5), computedValue;
}
var rowsRecord: DynamicValue = {
  rows: function (recordData?: DynamicValue) {
    var selectedValue = Array.isArray(recordData.columns) ? recordData.columns : [];
    if (!selectedValue.length) throw new Error("rows 布局需要 columns");
    var selectedValue2 = Array.isArray(recordData.stats) ? recordData.stats : [],
      resultRecord: DynamicValue = {},
      aiProviders = [],
      numericValue = 0,
      computedValue = selectedValue.length - 1,
      selectedValue3 = recordData.title || recordData.reportName;
    selectedValue3 && (resultRecord[numericValue] = {
      0: extendsHelperResult(recordData._titleStyle, {
        v: resolveValue(selectedValue3)
      })
    }, aiProviders.push({
      startRow: numericValue,
      startColumn: 0,
      endRow: numericValue,
      endColumn: computedValue
    }), numericValue += 1);
    var fieldValue = numericValue;
    resultRecord[fieldValue] = {};
    selectedValue.forEach(function (entryItem?: DynamicValue, itemIndex?: DynamicValue) {
      var computedValue = extendsHelperResult(entryItem.headerStyle, {});
      resultRecord[fieldValue][itemIndex] = extendsHelperResult(computedValue, mergeRecords({
        v: resolveValue2(entryItem)
      }, recordData._headerStyle));
    });
    var fieldValue2 = numericValue += 1;
    resultRecord[fieldValue2] = {};
    selectedValue.forEach(function (entryItem, itemIndex) {
      var computedValue = extendsHelperResult(entryItem.detailStyle, {}),
        selectedValue = entryItem.key ? {
          v: "{{".concat(entryItem.key, "}}")
        } : {};
      "number" === entryItem.type && (selectedValue.numeric = true);
      void 0 !== entryItem.align && null !== entryItem.align && void 0 === computedValue.align && Object.assign(computedValue, extendsHelperResult({
        align: entryItem.align
      }, {}));
      var numberFormatValue: DynamicValue = entryItem.numberFormat;
      if (!numberFormatValue && void 0 !== entryItem.decimals && null !== entryItem.decimals) {
        var maxValue: DynamicValue = Math.max(0, Math.min(6, Number(entryItem.decimals) || 0));
        numberFormatValue = maxValue > 0 ? "0.".concat("0".repeat(maxValue)) : "0";
      }
      numberFormatValue && (selectedValue.numberFormat = numberFormatValue);
      resultRecord[fieldValue2][itemIndex] = extendsHelperResult(computedValue, selectedValue);
    });
    numericValue += 1;
    var combinedText = fieldValue2 + 1;
    selectedValue2.forEach(function (entryItem) {
      resultRecord[numericValue] = {
        0: extendsHelperResult(recordData._statsStyle, {
          v: resolveValue(entryItem.label || entryItem.type)
        })
      };
      selectedValue.forEach(function (entryItem, itemIndex) {
        if (itemIndex !== 0) {
          if ("number" === entryItem.type) {
            var computedValue = resolveValue4(entryItem.type, resolveValue3(itemIndex), combinedText, 1000);
            resultRecord[numericValue][itemIndex] = computedValue ? {
              f: computedValue,
              numeric: true
            } : {};
          } else resultRecord[numericValue][itemIndex] = {};
        }
      });
      numericValue += 1;
    });
    var selectedValue4 = recordData.tableStyle && recordData.tableStyle.border ? {
      startRow: selectedValue3 ? 0 : fieldValue,
      startColumn: 0,
      endRow: numericValue - 1,
      endColumn: computedValue
    } : null;
    return {
      cellData: resultRecord,
      mergeData: aiProviders,
      detailRow: fieldValue2,
      headerRow: fieldValue,
      lastColumn: computedValue,
      columnWidths: selectedValue.map(function (entryItem) {
        return Number(entryItem.width) || ("number" === entryItem.type ? 110 : 140);
      }),
      fields: selectedValue.map(function (entryItem, itemIndex) {
        return entryItem.key ? {
          field: entryItem.key,
          label: entryItem.label || entryItem.key,
          column: itemIndex
        } : null;
      }).filter(Boolean),
      borderInfo: selectedValue4
    };
  },
  matrix: function (recordItem?: DynamicValue) {
    var selectedValue = Array.isArray(recordItem.rowFields) ? recordItem.rowFields : [],
      selectedValue2 = Array.isArray(recordItem.buckets) ? recordItem.buckets : [];
    if (!selectedValue.length) throw new Error("matrix 布局需要 rowFields");
    if (!selectedValue2.length) throw new Error("matrix 布局需要 buckets");
    var selectedValue3 = Array.isArray(recordItem.stats) ? recordItem.stats : [],
      resultRecord = {},
      aiEmbeddingProviders = [],
      numericValue = 0,
      computedValue = selectedValue.length + selectedValue2.length - 1,
      selectedValue4 = recordItem.title || recordItem.reportName;
    selectedValue4 && (resultRecord[numericValue] = {
      0: extendsHelperResult(recordItem._titleStyle, {
        v: resolveValue(selectedValue4)
      })
    }, aiEmbeddingProviders.push({
      startRow: numericValue,
      startColumn: 0,
      endRow: numericValue,
      endColumn: computedValue
    }), numericValue += 1);
    var fieldValue = numericValue;
    resultRecord[fieldValue] = {};
    selectedValue.forEach(function (entryItem, itemIndex) {
      resultRecord[fieldValue][itemIndex] = extendsHelperResult(recordItem._headerStyle, {
        v: resolveValue2(entryItem)
      });
    });
    selectedValue2.forEach(function (entryItem, itemIndex) {
      resultRecord[fieldValue][selectedValue.length + itemIndex] = extendsHelperResult(recordItem._headerStyle, {
        v: resolveValue2(entryItem)
      });
    });
    var combinedText = (numericValue += 1) + selectedValue3.length,
      combinedText2 = combinedText + 1;
    selectedValue3.forEach(function (entryItem) {
      resultRecord[numericValue] = {};
      resultRecord[numericValue][selectedValue.length - 1] = extendsHelperResult(recordItem._statsStyle, {
        v: resolveValue(entryItem.label || entryItem.type)
      });
      selectedValue2.forEach(function (entryItem, itemIndex) {
        var combinedText = selectedValue.length + itemIndex,
          computedValue = resolveValue4(entryItem.type, resolveValue3(combinedText), combinedText2, 1000);
        resultRecord[numericValue][combinedText] = computedValue ? {
          f: computedValue,
          numeric: true
        } : {};
      });
      numericValue += 1;
    });
    resultRecord[combinedText] = {};
    selectedValue.forEach(function (entryItem, itemIndex) {
      resultRecord[combinedText][itemIndex] = entryItem.key ? {
        v: "{{".concat(entryItem.key, "}}")
      } : {};
    });
    selectedValue2.forEach(function (entryItem, itemIndex) {
      resultRecord[combinedText][selectedValue.length + itemIndex] = entryItem.key ? {
        v: "{{".concat(entryItem.key, "}}"),
        numeric: true
      } : {};
    });
    selectedValue3.length > 1 && selectedValue.forEach(function (entryItem, itemIndex) {
      itemIndex !== selectedValue.length - 1 && aiEmbeddingProviders.push({
        startRow: fieldValue + 1,
        startColumn: itemIndex,
        endRow: combinedText - 1,
        endColumn: itemIndex
      });
    });
    var derivedList: DynamicValue = selectedValue.map(function (entryItem) {
      return Number(entryItem.width) || 130;
    });
    selectedValue2.forEach(function (entryItem) {
      return derivedList.push(Number(entryItem.width) || 64);
    });
    var selectedValue5 = recordItem.tableStyle && recordItem.tableStyle.border ? {
      startRow: selectedValue4 ? 0 : fieldValue,
      startColumn: 0,
      endRow: combinedText + (selectedValue3.length || 0),
      endColumn: computedValue
    } : null;
    return {
      cellData: resultRecord,
      mergeData: aiEmbeddingProviders,
      detailRow: combinedText,
      headerRow: fieldValue,
      lastColumn: computedValue,
      columnWidths: derivedList,
      fields: ([] as DynamicValue[]).concat(toArray(selectedValue), toArray(selectedValue2)).map(function (entryItem, itemIndex) {
        return entryItem.key ? {
          field: entryItem.key,
          label: entryItem.label || entryItem.key,
          column: itemIndex
        } : null;
      }).filter(Boolean),
      borderInfo: selectedValue5
    };
  },
  panel: function (recordInfo?: DynamicValue) {
    var selectedValue = Array.isArray(recordInfo.cards) ? recordInfo.cards : [];
    if (!selectedValue.length) throw new Error("panel 布局需要 cards");
    var resultRecord = {},
      itemList = [],
      numericValue = 0,
      selectedValue2 = recordInfo.title || recordInfo.reportName;
    selectedValue2 && (resultRecord[numericValue] = {
      0: extendsHelperResult(recordInfo._titleStyle, {
        v: resolveValue(selectedValue2)
      })
    }, itemList.push({
      startRow: numericValue,
      startColumn: 0,
      endRow: numericValue,
      endColumn: selectedValue.length - 1
    }), numericValue += 1);
    var fieldValue = numericValue,
      combinedText = numericValue + 1;
    return resultRecord[fieldValue] = {}, resultRecord[combinedText] = {}, selectedValue.forEach(function (entryItem, itemIndex) {
      resultRecord[fieldValue][itemIndex] = extendsHelperResult(recordInfo._cardLabelStyle, {
        v: resolveValue2(entryItem)
      });
      var selectedValue = entryItem.formula || (entryItem.key ? "=TAG(\"".concat(entryItem.key, "\")") : ""),
        selectedValue2 = selectedValue ? {
          f: selectedValue,
          numeric: true
        } : {};
      (void 0 !== entryItem.decimals || entryItem.numberFormat) && (selectedValue2.numberFormat = entryItem.numberFormat || "0.".concat("0".repeat(Math.max(0, Math.min(6, Number(entryItem.decimals) || 0)))));
      resultRecord[combinedText][itemIndex] = extendsHelperResult(recordInfo._cardValueStyle, selectedValue2);
    }), {
      cellData: resultRecord,
      mergeData: itemList,
      detailRow: combinedText,
      headerRow: fieldValue,
      lastColumn: selectedValue.length - 1,
      columnWidths: selectedValue.map(function (entryItem) {
        return Number(entryItem.width) || 150;
      }),
      fields: []
    };
  }
};
function resolveReportBindingLayout(..._extraArgs: DynamicValue[]) {
  var computedValue = normalizeReportBindingLayout(arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {}),
    memberValue = rowsRecord[computedValue.layout];
  if (!memberValue) throw new Error("不支持的布局: ".concat(computedValue.layout));
  var computedValue2 = memberValue(computedValue);
  return mergeRecords(mergeRecords({}, computedValue2), {}, {
    layout: computedValue.layout
  });
}
export { normalizeReportBindingLayout };
export { resolveReportBindingLayout };