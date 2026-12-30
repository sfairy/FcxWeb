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
function resolveValue(value) {
  return null == value ? "" : String(value);
}
function resolveValue2(record) {
  var computedValue = resolveValue(record && (record.label || record.key) || ""),
    matchValue = computedValue.match(/^\{\{\s*([^{}]+?)\s*\}\}$/);
  return matchValue ? matchValue[1] : computedValue;
}
function resolveValue3(itemValue) {
  for (var textValue = "", combinedText = itemValue + 1; combinedText > 0;) {
    var computedValue2 = (combinedText - 1) % 26;
    textValue = String.fromCharCode(65 + computedValue2) + textValue;
    combinedText = Math.floor((combinedText - 1) / 26);
  }
  return textValue;
}
function resolveValue4(fieldValue, entryValue, dataValue, optionValue) {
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
  var computedValue3 = extendsHelper({}, selectedValue);
  if (void 0 !== boldValue.bold && boldValue.bold && (computedValue3.bold = true), boldValue.fontSize && (computedValue3.fontSize = Number(boldValue.fontSize) || void 0), boldValue.fontColor && (computedValue3.fontColor = boldValue.fontColor), boldValue.backgroundColor && (computedValue3.backgroundColor = boldValue.backgroundColor), boldValue.italic && (computedValue3.italic = true), void 0 !== boldValue.align) {
    var numericValue = Number(boldValue.align);
    computedValue3.align = Number.isFinite(numericValue) && numericValue >= 0 && numericValue <= 3 ? numericValue : "center" === String(boldValue.align) ? 2 : "right" === String(boldValue.align) ? 3 : 0;
  }
  return boldValue.numberFormat && (computedValue3.numberFormat = boldValue.numberFormat), computedValue3;
}
function isFiniteResult(inputValue, resultValue) {
  if (null == inputValue || "" === inputValue) return resultValue;
  if ("number" == typeof inputValue) return Number.isFinite(inputValue) ? Math.trunc(inputValue) : resultValue;
  var matchValue2 = String(inputValue).match(/-?\d+/);
  if (!matchValue2) return resultValue;
  var numericValue2 = Number(matchValue2[0]);
  return Number.isFinite(numericValue2) ? numericValue2 : resultValue;
}
function normalizeReportBindingLayout2() {
  var selectedValue2 = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {},
    computedValue4 = extendsHelper({}, selectedValue2),
    stringValue = String(computedValue4.layout || "rows");
  if (computedValue4.layout = itemList.includes(stringValue) ? stringValue : "rows", computedValue4.bucketPattern) {
    var bucketPatternValue = computedValue4.bucketPattern,
      computedValue5 = isFiniteResult(bucketPatternValue.from, 0),
      computedValue6 = isFiniteResult(bucketPatternValue.to, 23);
    computedValue6 < computedValue5 && (computedValue6 = computedValue5);
    var combinedText2 = computedValue6 - computedValue5 + 1;
    if ((Array.isArray(computedValue4.buckets) ? computedValue4.buckets : []).length !== combinedText2) {
      for (var selectedValue3 = Number(bucketPatternValue.width) || 64, itemList2 = [], minValue = Math.min(combinedText2, 60), localValue = computedValue5; localValue < computedValue5 + minValue; localValue += 1) itemList2.push({
        key: "".concat(bucketPatternValue.keyPrefix || "h").concat(localValue),
        label: "".concat(bucketPatternValue.labelPrefix || "").concat(localValue).concat(void 0 === bucketPatternValue.labelSuffix ? "h" : bucketPatternValue.labelSuffix),
        width: selectedValue3
      });
      computedValue4.buckets = itemList2;
    }
  }
  return computedValue4._titleStyle = extendsHelperResult(computedValue4.titleStyle, boldRecord), computedValue4._headerStyle = extendsHelperResult(computedValue4.headerStyle, boldRecord2), computedValue4._statsStyle = extendsHelperResult(computedValue4.statsStyle, boldRecord3), computedValue4._cardLabelStyle = extendsHelperResult(computedValue4.cardLabelStyle, boldRecord4), computedValue4._cardValueStyle = extendsHelperResult(computedValue4.cardValueStyle, boldRecord5), computedValue4;
}
var rowsRecord = {
  rows: function (recordData) {
    var selectedValue4 = Array.isArray(recordData.columns) ? recordData.columns : [];
    if (!selectedValue4.length) throw new Error("rows 布局需要 columns");
    var selectedValue5 = Array.isArray(recordData.stats) ? recordData.stats : [],
      resultRecord = {},
      itemList3 = [],
      numericValue3 = 0,
      computedValue7 = selectedValue4.length - 1,
      selectedValue6 = recordData.title || recordData.reportName;
    selectedValue6 && (resultRecord[numericValue3] = {
      0: extendsHelperResult(recordData._titleStyle, {
        v: resolveValue(selectedValue6)
      })
    }, itemList3.push({
      startRow: numericValue3,
      startColumn: 0,
      endRow: numericValue3,
      endColumn: computedValue7
    }), numericValue3 += 1);
    var localValue2 = numericValue3;
    resultRecord[localValue2] = {};
    selectedValue4.forEach(function (item, itemIndex) {
      var computedValue8 = extendsHelperResult(item.headerStyle, {});
      resultRecord[localValue2][itemIndex] = extendsHelperResult(computedValue8, extendsHelper({
        v: resolveValue2(item)
      }, recordData._headerStyle));
    });
    var currentValue = numericValue3 += 1;
    resultRecord[currentValue] = {};
    selectedValue4.forEach(function (item2, itemIndex2) {
      var computedValue9 = extendsHelperResult(item2.detailStyle, {}),
        selectedValue8 = item2.key ? {
          v: "{{".concat(item2.key, "}}")
        } : {};
      "number" === item2.type && (selectedValue8.numeric = true);
      void 0 !== item2.align && null !== item2.align && void 0 === computedValue9.align && Object.assign(computedValue9, extendsHelperResult({
        align: item2.align
      }, {}));
      var numberFormatValue = item2.numberFormat;
      if (!numberFormatValue && void 0 !== item2.decimals && null !== item2.decimals) {
        var maxValue = Math.max(0, Math.min(6, Number(item2.decimals) || 0));
        numberFormatValue = maxValue > 0 ? "0.".concat("0".repeat(maxValue)) : "0";
      }
      numberFormatValue && (selectedValue8.numberFormat = numberFormatValue);
      resultRecord[currentValue][itemIndex2] = extendsHelperResult(computedValue9, selectedValue8);
    });
    numericValue3 += 1;
    var combinedText3 = currentValue + 1;
    selectedValue5.forEach(function (item3) {
      resultRecord[numericValue3] = {
        0: extendsHelperResult(recordData._statsStyle, {
          v: resolveValue(item3.label || item3.type)
        })
      };
      selectedValue4.forEach(function (item4, itemIndex3) {
        if (itemIndex3 !== 0) {
          if ("number" === item4.type) {
            var computedValue10 = resolveValue4(item3.type, resolveValue3(itemIndex3), combinedText3, 1000);
            resultRecord[numericValue3][itemIndex3] = computedValue10 ? {
              f: computedValue10,
              numeric: true
            } : {};
          } else resultRecord[numericValue3][itemIndex3] = {};
        }
      });
      numericValue3 += 1;
    });
    var selectedValue7 = recordData.tableStyle && recordData.tableStyle.border ? {
      startRow: selectedValue6 ? 0 : localValue2,
      startColumn: 0,
      endRow: numericValue3 - 1,
      endColumn: computedValue7
    } : null;
    return {
      cellData: resultRecord,
      mergeData: itemList3,
      detailRow: currentValue,
      headerRow: localValue2,
      lastColumn: computedValue7,
      columnWidths: selectedValue4.map(function (item5) {
        return Number(item5.width) || ("number" === item5.type ? 110 : 140);
      }),
      fields: selectedValue4.map(function (item6, itemIndex4) {
        return item6.key ? {
          field: item6.key,
          label: item6.label || item6.key,
          column: itemIndex4
        } : null;
      }).filter(Boolean),
      borderInfo: selectedValue7
    };
  },
  matrix: function (recordItem) {
    var selectedValue9 = Array.isArray(recordItem.rowFields) ? recordItem.rowFields : [],
      selectedValue10 = Array.isArray(recordItem.buckets) ? recordItem.buckets : [];
    if (!selectedValue9.length) throw new Error("matrix 布局需要 rowFields");
    if (!selectedValue10.length) throw new Error("matrix 布局需要 buckets");
    var selectedValue11 = Array.isArray(recordItem.stats) ? recordItem.stats : [],
      resultRecord2 = {},
      itemList4 = [],
      numericValue4 = 0,
      computedValue11 = selectedValue9.length + selectedValue10.length - 1,
      selectedValue12 = recordItem.title || recordItem.reportName;
    selectedValue12 && (resultRecord2[numericValue4] = {
      0: extendsHelperResult(recordItem._titleStyle, {
        v: resolveValue(selectedValue12)
      })
    }, itemList4.push({
      startRow: numericValue4,
      startColumn: 0,
      endRow: numericValue4,
      endColumn: computedValue11
    }), numericValue4 += 1);
    var localValue3 = numericValue4;
    resultRecord2[localValue3] = {};
    selectedValue9.forEach(function (item7, itemIndex5) {
      resultRecord2[localValue3][itemIndex5] = extendsHelperResult(recordItem._headerStyle, {
        v: resolveValue2(item7)
      });
    });
    selectedValue10.forEach(function (item8, itemIndex6) {
      resultRecord2[localValue3][selectedValue9.length + itemIndex6] = extendsHelperResult(recordItem._headerStyle, {
        v: resolveValue2(item8)
      });
    });
    var combinedText4 = (numericValue4 += 1) + selectedValue11.length,
      combinedText5 = combinedText4 + 1;
    selectedValue11.forEach(function (item9) {
      resultRecord2[numericValue4] = {};
      resultRecord2[numericValue4][selectedValue9.length - 1] = extendsHelperResult(recordItem._statsStyle, {
        v: resolveValue(item9.label || item9.type)
      });
      selectedValue10.forEach(function (item10, itemIndex7) {
        var combinedText6 = selectedValue9.length + itemIndex7,
          computedValue12 = resolveValue4(item9.type, resolveValue3(combinedText6), combinedText5, 1000);
        resultRecord2[numericValue4][combinedText6] = computedValue12 ? {
          f: computedValue12,
          numeric: true
        } : {};
      });
      numericValue4 += 1;
    });
    resultRecord2[combinedText4] = {};
    selectedValue9.forEach(function (item11, itemIndex8) {
      resultRecord2[combinedText4][itemIndex8] = item11.key ? {
        v: "{{".concat(item11.key, "}}")
      } : {};
    });
    selectedValue10.forEach(function (item12, itemIndex9) {
      resultRecord2[combinedText4][selectedValue9.length + itemIndex9] = item12.key ? {
        v: "{{".concat(item12.key, "}}"),
        numeric: true
      } : {};
    });
    selectedValue11.length > 1 && selectedValue9.forEach(function (item13, itemIndex10) {
      itemIndex10 !== selectedValue9.length - 1 && itemList4.push({
        startRow: localValue3 + 1,
        startColumn: itemIndex10,
        endRow: combinedText4 - 1,
        endColumn: itemIndex10
      });
    });
    var derivedList = selectedValue9.map(function (item14) {
      return Number(item14.width) || 130;
    });
    selectedValue10.forEach(function (item15) {
      return derivedList.push(Number(item15.width) || 64);
    });
    var selectedValue13 = recordItem.tableStyle && recordItem.tableStyle.border ? {
      startRow: selectedValue12 ? 0 : localValue3,
      startColumn: 0,
      endRow: combinedText4 + (selectedValue11.length || 0),
      endColumn: computedValue11
    } : null;
    return {
      cellData: resultRecord2,
      mergeData: itemList4,
      detailRow: combinedText4,
      headerRow: localValue3,
      lastColumn: computedValue11,
      columnWidths: derivedList,
      fields: [].concat(toConsumableArray(selectedValue9), toConsumableArray(selectedValue10)).map(function (item16, itemIndex11) {
        return item16.key ? {
          field: item16.key,
          label: item16.label || item16.key,
          column: itemIndex11
        } : null;
      }).filter(Boolean),
      borderInfo: selectedValue13
    };
  },
  panel: function (recordInfo) {
    var selectedValue14 = Array.isArray(recordInfo.cards) ? recordInfo.cards : [];
    if (!selectedValue14.length) throw new Error("panel 布局需要 cards");
    var resultRecord3 = {},
      itemList5 = [],
      numericValue5 = 0,
      selectedValue15 = recordInfo.title || recordInfo.reportName;
    selectedValue15 && (resultRecord3[numericValue5] = {
      0: extendsHelperResult(recordInfo._titleStyle, {
        v: resolveValue(selectedValue15)
      })
    }, itemList5.push({
      startRow: numericValue5,
      startColumn: 0,
      endRow: numericValue5,
      endColumn: selectedValue14.length - 1
    }), numericValue5 += 1);
    var localValue4 = numericValue5,
      combinedText7 = numericValue5 + 1;
    return resultRecord3[localValue4] = {}, resultRecord3[combinedText7] = {}, selectedValue14.forEach(function (item17, itemIndex12) {
      resultRecord3[localValue4][itemIndex12] = extendsHelperResult(recordInfo._cardLabelStyle, {
        v: resolveValue2(item17)
      });
      var selectedValue16 = item17.formula || (item17.key ? "=TAG(\"".concat(item17.key, "\")") : ""),
        selectedValue17 = selectedValue16 ? {
          f: selectedValue16,
          numeric: true
        } : {};
      (void 0 !== item17.decimals || item17.numberFormat) && (selectedValue17.numberFormat = item17.numberFormat || "0.".concat("0".repeat(Math.max(0, Math.min(6, Number(item17.decimals) || 0)))));
      resultRecord3[combinedText7][itemIndex12] = extendsHelperResult(recordInfo._cardValueStyle, selectedValue17);
    }), {
      cellData: resultRecord3,
      mergeData: itemList5,
      detailRow: combinedText7,
      headerRow: localValue4,
      lastColumn: selectedValue14.length - 1,
      columnWidths: selectedValue14.map(function (item18) {
        return Number(item18.width) || 150;
      }),
      fields: []
    };
  }
};
function resolveReportBindingLayout2() {
  var computedValue13 = normalizeReportBindingLayout2(arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {}),
    memberValue2 = rowsRecord[computedValue13.layout];
  if (!memberValue2) throw new Error("不支持的布局: ".concat(computedValue13.layout));
  var computedValue14 = memberValue2(computedValue13);
  return extendsHelper(extendsHelper({}, computedValue14), {}, {
    layout: computedValue13.layout
  });
}
export { normalizeReportBindingLayout2 as normalizeReportBindingLayout };
export { resolveReportBindingLayout2 as resolveReportBindingLayout };