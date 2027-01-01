import type { DynamicValue } from "@/types/dynamic";
import { getTaskRuntime } from "@/utils/common/task-runtime";
import { runTask } from "@/utils/common/task-runtime";
import { createIterator } from "@/utils/common/collection"; // Recovered webpack module 9374 from chunk-2d0e506d.
// Extracted shared module 9374
import { toArray } from "@/utils/common/collection";
import { typeOfValue } from "@/utils/common/collection";
import * as spreadsheetFormulaEngine from "@/utils/modules/SpreadsheetFormulaEngine";
import * as chartRenderer from "@/utils/modules/ChartRenderer";
import * as echartsModule from "echarts";
import exceljsModule from "exceljs";
var reportExcelExporterModule: DynamicValue = {
  exportReportTable: exportReportTable,
  exportReportWorkbook: exportReportWorkbook
};
var resultRecord: DynamicValue = {
  1: "thin",
  2: "hair",
  3: "dotted",
  4: "dashed",
  5: "dashDot",
  6: "dashDotDot",
  7: "double",
  8: "medium",
  9: "mediumDashed",
  10: "mediumDashDot",
  11: "mediumDashDotDot",
  12: "slantDashDot",
  13: "thick"
};
function resolveValue(itemValue?: DynamicValue) {
  return null == itemValue ? "" : "object" === typeOfValue(itemValue) ? itemValue instanceof Date ? itemValue : JSON.stringify(itemValue) : itemValue;
}
function stringResult(fieldValue?: DynamicValue) {
  return String(fieldValue || "custom-report").replace(/[\\/:*?"<>|]/g, "-").replace(/\s+/g, " ").trim() || "custom-report";
}
function maxResult(reduceValue?: DynamicValue) {
  var reduceValue2: DynamicValue = reduceValue.reduce(function (accumulator?: DynamicValue, currentItem?: DynamicValue) {
    return Math.max(accumulator, currentItem.length);
  }, 0);
  return Array.from({
    length: reduceValue2
  }, function (fieldValue?: DynamicValue, itemIndex?: DynamicValue) {
    var reduceValue: DynamicValue = reduceValue.reduce(function (accumulator?: DynamicValue, currentItem?: DynamicValue) {
      var itemIndexValue: DynamicValue = currentItem[itemIndex];
      return Math.max(accumulator, String(null == itemIndexValue ? "" : itemIndexValue).length);
    }, 10);
    return {
      width: Math.min(Math.max(reduceValue + 2, 10), 48)
    };
  });
}
function numberResult(rgbValue?: DynamicValue) {
  var selectedValue: DynamicValue = rgbValue && "object" === typeOfValue(rgbValue) ? rgbValue.rgb : rgbValue;
  if (selectedValue && "string" == typeof selectedValue) {
    var normalizedText: DynamicValue = selectedValue.trim();
    if (/^rgb\(/i.test(normalizedText)) {
      var matchValue: DynamicValue = normalizedText.match(/\d+/g);
      if (!matchValue || matchValue.length < 3) return;
      return "FF".concat(matchValue.slice(0, 3).map(function (entryItem?: DynamicValue) {
        return Number(entryItem).toString(16).padStart(2, "0");
      }).join("").toUpperCase());
    }
    var normalizedText2: DynamicValue = normalizedText.replace(/^#/, "");
    if (/^[\da-f]{6}([\da-f]{2})?$/i.test(normalizedText2)) return (normalizedText2.length === 6 ? "FF".concat(normalizedText2) : normalizedText2).toUpperCase();
  }
}
function createResult(stylesValue?: DynamicValue, entryValue?: DynamicValue) {
  if (null == entryValue) return {};
  if ("string" != typeof entryValue) return entryValue;
  var endpointMap: DynamicValue = stylesValue.styles || {};
  return endpointMap[entryValue] || endpointMap[Number(entryValue)] || {};
}
function resolveValue2(sValue?: DynamicValue) {
  if (sValue && sValue.s && resultRecord[sValue.s]) {
    var styleRecord: DynamicValue = {
        style: resultRecord[sValue.s]
      },
      computedValue: DynamicValue = numberResult(sValue.cl);
    return computedValue && (styleRecord.color = {
      argb: computedValue
    }), styleRecord;
  }
}
function keysResult(dataValue?: DynamicValue, optionValue?: DynamicValue) {
  var computedValue: DynamicValue = createResult(dataValue, optionValue),
    resultRecord: DynamicValue = {},
    computedValue2: DynamicValue = numberResult(computedValue.cl),
    computedValue3: DynamicValue = numberResult(computedValue.bg);
  (computedValue.ff || computedValue.eastAsiaFontFamily || computedValue.fs || computedValue.bl || computedValue.it || computedValue.ul || computedValue.st || computedValue2) && (resultRecord.font = {
    name: computedValue.ff || computedValue.eastAsiaFontFamily || "Arial",
    size: Number(computedValue.fs) || 11,
    bold: computedValue.bl === 1,
    italic: computedValue.it === 1,
    underline: computedValue.ul && computedValue.ul.s === 1 ? "single" : void 0,
    strike: computedValue.st && computedValue.st.s === 1,
    color: computedValue2 ? {
      argb: computedValue2
    } : void 0
  });
  computedValue3 && (resultRecord.fill = {
    type: "pattern",
    pattern: "solid",
    fgColor: {
      argb: computedValue3
    }
  });
  var computedValue4: DynamicValue = function (tValue?: DynamicValue) {
    if (tValue) {
      var topRecord: DynamicValue = {
        top: resolveValue2(tValue.t),
        right: resolveValue2(tValue.r),
        bottom: resolveValue2(tValue.b),
        left: resolveValue2(tValue.l)
      };
      return Object.keys(topRecord).some(function (entryItem?: DynamicValue) {
        return topRecord[entryItem];
      }) ? topRecord : void 0;
    }
  }(computedValue.bd);
  computedValue4 && (resultRecord.border = computedValue4);
  var memberValue: DynamicValue = ({ 1: "left", 2: "center", 3: "right" } as Record<string, DynamicValue>)[computedValue.ht],
    memberValue2: DynamicValue = ({ 1: "top", 2: "middle", 3: "bottom" } as Record<string, DynamicValue>)[computedValue.vt];
  return (memberValue || memberValue2 || computedValue.tb === 3 || computedValue.stf === 1 || computedValue.tr) && (resultRecord.alignment = {
    horizontal: memberValue,
    vertical: memberValue2,
    wrapText: computedValue.tb === 3,
    shrinkToFit: computedValue.stf === 1,
    textRotation: computedValue.tr && Number(computedValue.tr.a) ? Number(computedValue.tr.a) : void 0
  }), computedValue.n && computedValue.n.pattern && (resultRecord.numFmt = computedValue.n.pattern), resultRecord;
}
function resolveValue3(fontValue?: DynamicValue, inputValue?: DynamicValue, resultValue?: DynamicValue) {
  var computedValue: DynamicValue = keysResult(inputValue, resultValue);
  computedValue.font && (fontValue.font = computedValue.font);
  computedValue.fill && (fontValue.fill = computedValue.fill);
  computedValue.border && (fontValue.border = computedValue.border);
  computedValue.alignment && (fontValue.alignment = computedValue.alignment);
  computedValue.numFmt && (fontValue.numFmt = computedValue.numFmt);
}
function resolveValue4(nValue?: DynamicValue) {
  var selectedValue: DynamicValue = nValue && nValue.n && nValue.n.pattern;
  return selectedValue && /[ymdhHs]/i.test(selectedValue) ? selectedValue : "yyyy-mm-dd hh:mm:ss";
}
function isNaNResult(fValue?: DynamicValue, cellValue?: DynamicValue, nValue?: DynamicValue) {
  if (!fValue) return "";
  if ("string" == typeof fValue.f && fValue.f) {
    var computedValue: DynamicValue = function (vValue?: DynamicValue) {
      if (Object.prototype.hasOwnProperty.call(vValue || {}, "v")) return /^#(?:DIV\/0!|N\/A|NAME\?|NULL!|NUM!|REF!|VALUE!)$/.test(vValue.v) ? {
        error: vValue.v
      } : resolveValue(vValue.v);
    }(fValue);
    if (/\b(TAG|TAGTIME|DELTA)\s*\(/i.test(fValue.f)) return void 0 === computedValue ? resolveValue(fValue.v) : computedValue;
    var formulaRecord: DynamicValue = {
      formula: "=" === fValue.f.charAt(0) ? fValue.f.slice(1) : fValue.f
    };
    return void 0 !== computedValue && (formulaRecord.result = computedValue), formulaRecord;
  }
  var selectedValue: DynamicValue = Object.prototype.hasOwnProperty.call(fValue, "v") ? fValue.v : function (vValue?: DynamicValue) {
    return vValue ? "string" == typeof vValue.v ? vValue.v : vValue.p && vValue.p.body && "string" == typeof vValue.p.body.dataStream ? vValue.p.body.dataStream.replace(/\r\n$/, "") : "" : "";
  }(fValue);
  selectedValue = resolveValue(selectedValue);
  var selectedValue2: DynamicValue = nValue && nValue.n && String(nValue.n.pattern || "").replace(/"[^"]*"|\[[^\]]*\]|\\./g, "");
  if (spreadsheetFormulaEngine.isBuiltinFormulaSuffix(cellValue) || "string" == typeof selectedValue && /[ymdhs]/i.test(selectedValue2 || "")) {
    var computedValue2: DynamicValue = function (getTimeValue?: DynamicValue) {
      if (getTimeValue instanceof Date && !Number.isNaN(getTimeValue.getTime())) return getTimeValue;
      if ("string" != typeof getTimeValue && "number" != typeof getTimeValue) return null;
      var dateValue: DynamicValue = new Date(getTimeValue);
      return Number.isNaN(dateValue.getTime()) ? null : dateValue;
    }(selectedValue);
    if (computedValue2) return computedValue2;
  }
  return selectedValue;
}
function keysResult2(cellDataValue?: DynamicValue) {
  return Object.keys(cellDataValue.cellData || {}).reduce(function (accumulator?: DynamicValue, currentItem?: DynamicValue) {
    return Math.max(accumulator, Number(currentItem));
  }, -1);
}
function keysResult3(cellDataValue?: DynamicValue) {
  return Object.keys(cellDataValue.cellData || {}).reduce(function (accumulator?: DynamicValue, currentItem?: DynamicValue) {
    return Object.keys(cellDataValue.cellData[currentItem] || {}).reduce(function (accumulator?: DynamicValue, currentItem?: DynamicValue) {
      return Math.max(accumulator, Number(currentItem));
    }, accumulator);
  }, -1);
}
function keysResult4(rowValue?: DynamicValue) {
  return Object.keys(rowValue || {}).reduce(function (accumulator?: DynamicValue, currentItem?: DynamicValue) {
    return Math.max(accumulator, Number(currentItem));
  }, -1);
}
function maxResult2(mergeDataValue?: DynamicValue) {
  return (mergeDataValue.mergeData || []).reduce(function (accumulator?: DynamicValue, currentItem?: DynamicValue) {
    return Math.max(accumulator, Number(currentItem.endRow));
  }, -1);
}
function maxResult3(mergeDataValue?: DynamicValue) {
  return (mergeDataValue.mergeData || []).reduce(function (accumulator?: DynamicValue, currentItem?: DynamicValue) {
    return Math.max(accumulator, Number(currentItem.endColumn));
  }, -1);
}
function numberResult2(workbookValue?: DynamicValue, payloadValue?: DynamicValue, fieldValue?: DynamicValue, fieldValue2?: DynamicValue) {
  var selectedValue: DynamicValue = workbookValue && workbookValue.workbook && workbookValue.workbook.sheets ? workbookValue.workbook.sheets[payloadValue] : null,
    findValue: DynamicValue = (workbookValue && workbookValue.bindings && workbookValue.bindings.fields || []).find(function (entryItem?: DynamicValue) {
      return Number(entryItem.column) === fieldValue2;
    }),
    selectedValue2: DynamicValue = selectedValue && selectedValue.cellData && selectedValue.cellData[fieldValue] || {},
    selectedValue3: DynamicValue = selectedValue2[fieldValue2] || selectedValue2[String(fieldValue2)];
  return spreadsheetFormulaEngine.formatCellDisplayValue(selectedValue3) || findValue && (findValue.field || findValue.name || findValue.key) || "";
}
function isFiniteResult(bindingsValue?: DynamicValue) {
  var numericValue: DynamicValue = Number(bindingsValue && bindingsValue.bindings && bindingsValue.bindings.detailRow);
  return Number.isFinite(numericValue) ? Math.max(Math.floor(numericValue), 0) : 2;
}
function formattedText(recordItem?: DynamicValue, fieldValue?: DynamicValue) {
  var selectedValue: DynamicValue = void 0 === recordItem.value || null === recordItem.value ? "" : String(recordItem.value),
    selectedValue2: DynamicValue = "" !== selectedValue && Number.isFinite(Number(selectedValue)) ? String(Number(selectedValue)) : "\"".concat(selectedValue.replace(/"/g, "\"\""), "\"");
  switch (recordItem.operator || "eq") {
    case "ne":
      return "".concat(fieldValue, "<>\"").concat(selectedValue.replace(/"/g, "\"\""), "\"");
    case "gt":
      return "".concat(fieldValue, ">").concat(selectedValue2);
    case "gte":
      return "".concat(fieldValue, ">=").concat(selectedValue2);
    case "lt":
      return "".concat(fieldValue, "<").concat(selectedValue2);
    case "lte":
      return "".concat(fieldValue, "<=").concat(selectedValue2);
    case "contains":
      return "ISNUMBER(SEARCH(".concat(selectedValue2, ",").concat(fieldValue, "))");
    case "empty":
      return "".concat(fieldValue, "=\"\"");
    case "notEmpty":
      return "".concat(fieldValue, "<>\"\"");
    default:
      return "".concat(fieldValue, "=").concat(selectedValue2);
  }
}
function resolveValue5(styleValue?: DynamicValue) {
  var resultRecord: DynamicValue = {},
    entityRecord: DynamicValue = {
      name: "Arial",
      size: 11
    },
    computedValue: DynamicValue = numberResult({
      rgb: styleValue.style && styleValue.style.color ? styleValue.style.color : ""
    });
  computedValue && (entityRecord.color = {
    argb: computedValue
  });
  styleValue.style && styleValue.style.bold && (entityRecord.bold = true);
  styleValue.style && styleValue.style.italic && (entityRecord.italic = true);
  resultRecord.font = entityRecord;
  var computedValue2: DynamicValue = numberResult({
    rgb: styleValue.style && styleValue.style.background ? styleValue.style.background : ""
  });
  return computedValue2 && (resultRecord.fill = {
    type: "pattern",
    pattern: "solid",
    fgColor: {
      argb: computedValue2
    }
  }), resultRecord;
}
function resolveValue6(fieldValue?: DynamicValue, conditionalRulesValue?: DynamicValue, lengthValue?: DynamicValue, fieldValue2?: DynamicValue) {
  var derivedList: DynamicValue = (Array.isArray(conditionalRulesValue && conditionalRulesValue.conditionalRules) ? conditionalRulesValue.conditionalRules : []).filter(function (entryItem?: DynamicValue) {
    return entryItem && entryItem.field && entryItem.style;
  });
  if (derivedList.length) {
    var selectedValue: DynamicValue = conditionalRulesValue.bindings && conditionalRulesValue.bindings.fields || [],
      valueMap: DynamicValue = new Map();
    if (selectedValue.forEach(function (entryItem?: DynamicValue) {
      var selectedValue: DynamicValue = entryItem && (entryItem.field || entryItem.name || entryItem.key),
        numericValue: DynamicValue = Number(entryItem && entryItem.column);
      selectedValue && numericValue >= 0 && !valueMap.has(selectedValue) && valueMap.set(selectedValue, numericValue);
    }), valueMap.size) {
      for (var computedValue: DynamicValue = isFiniteResult(conditionalRulesValue), maxValue: DynamicValue = Math.max(Array.isArray(lengthValue) ? lengthValue.length : 0, 1), numericValue: DynamicValue = 1, handleAction: DynamicValue = function () {
          var numericValue3Value: DynamicValue = objectKeys[numericValue2],
            selectedValue: DynamicValue = conditionalRulesValue.workbook && conditionalRulesValue.workbook.sheets ? conditionalRulesValue.workbook.sheets[numericValue3Value] : null,
            numericValue3ValueValue: DynamicValue = fieldValue2[numericValue3Value];
          if (!selectedValue || !numericValue3ValueValue || !spreadsheetFormulaEngine.getCellDataByAddress(selectedValue, conditionalRulesValue)) return 1;
          var combinedText: DynamicValue = computedValue + maxValue;
          derivedList.forEach(function (entryItem?: DynamicValue) {
            var getValue: DynamicValue = valueMap.get(entryItem.field);
            if (void 0 !== getValue) {
              var computedValue: DynamicValue = function (fieldValue?: DynamicValue) {
                for (var textPayload: DynamicValue = "", combinedText: DynamicValue = Math.floor(Number(fieldValue)) + 1; combinedText > 0;) {
                  var computedValue: DynamicValue = (combinedText - 1) % 26;
                  textPayload = String.fromCharCode(65 + computedValue) + textPayload;
                  combinedText = Math.floor((combinedText - 1) / 26);
                }
                return textPayload || "A";
              }(getValue);
              try {
                numericValue3ValueValue.addConditionalFormatting({
                  ref: "".concat(computedValue).concat(computedValue + 1, ":").concat(computedValue).concat(combinedText),
                  rules: [{
                    type: "expression",
                    priority: numericValue++,
                    formula: formattedText(entryItem, "$".concat(computedValue).concat(computedValue + 1)),
                    stopIfTrue: Boolean(entryItem.stopIfTrue),
                    style: resolveValue5(entryItem)
                  }]
                });
              } catch (localValue: DynamicValue) {}
            }
          });
        }, numericValue2: DynamicValue = 0, objectKeys: DynamicValue = Object.keys(fieldValue2); numericValue2 < objectKeys.length; numericValue2++) handleAction();
    }
  }
}
function stringResult2(worksheetsValue?: DynamicValue, fieldValue?: DynamicValue, printValue?: DynamicValue, fieldValue2?: DynamicValue, recordData?: DynamicValue) {
  for (var selectedValue: DynamicValue = String(recordData.name || fieldValue2).replace(/[\\/*?:[\]]/g, "-").replace(/^'+|'+$/g, "").slice(0, 31) || "Report", fieldValue3: DynamicValue = selectedValue, numericValue: DynamicValue = 1; worksheetsValue.worksheets.some(function (entryItem?: DynamicValue) {
    return entryItem.name.toLowerCase() === fieldValue3.toLowerCase();
  });) {
    var derivedList: DynamicValue = " (".concat(String(numericValue++), ")");
    fieldValue3 = "".concat(selectedValue.slice(0, 31 - derivedList.length)).concat(derivedList);
  }
  var addWorksheetValue: DynamicValue = worksheetsValue.addWorksheet(fieldValue3, {
      state: recordData.hidden === 1 ? "hidden" : "visible"
    }),
    computedValue: DynamicValue = function (rowDataValue?: DynamicValue) {
      return {
        row: Math.max(keysResult2(rowDataValue), keysResult4(rowDataValue.rowData), maxResult2(rowDataValue)),
        column: Math.max(keysResult3(rowDataValue), keysResult4(rowDataValue.columnData), maxResult3(rowDataValue))
      };
    }(recordData),
    computedValue2: DynamicValue = isFiniteResult(printValue);
  void function (getRowValue?: DynamicValue, itemIndex?: DynamicValue, itemIndex2?: DynamicValue, itemIndex3?: DynamicValue, ...args: DynamicValue[]) {
    var selectedValue: DynamicValue = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : {},
      selectedValue2: DynamicValue = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : 2;
    new Set(([] as DynamicValue[]).concat(toArray(Object.keys(itemIndex2.rowData || {})), toArray(Array.from({
      length: itemIndex3.row + 1
    }, function (fieldValue?: DynamicValue, itemIndex?: DynamicValue) {
      return String(itemIndex);
    })))).forEach(function (entryItem?: DynamicValue) {
      var numericValue: DynamicValue = Number(entryItem),
        selectedValue: DynamicValue = (itemIndex2.rowData || {})[entryItem] || {},
        getRowValue: DynamicValue = getRowValue.getRow(numericValue + 1);
      getRowValue.height = 0.75 * Number(void 0 !== selectedValue.h ? selectedValue.h : itemIndex2.defaultRowHeight || 28);
      selectedValue.hd === 1 && (getRowValue.hidden = true);
      void 0 !== selectedValue.s && resolveValue3(getRowValue, itemIndex, selectedValue.s);
    });
    for (var numericValue: DynamicValue = 0; numericValue <= itemIndex3.column; numericValue += 1) {
      var selectedValue3: DynamicValue = (itemIndex2.columnData || {})[numericValue] || (itemIndex2.columnData || {})[String(numericValue)] || {},
        getColumnValue: DynamicValue = getRowValue.getColumn(numericValue + 1),
        numericValue2: DynamicValue = Number(selectedValue3.w || itemIndex2.defaultColumnWidth || 88);
      getColumnValue.width = Math.max(0, Math.round(numericValue2 / 7 * 100) / 100);
      selectedValue3.hd === 1 && (getColumnValue.hidden = true);
      void 0 !== selectedValue3.s && resolveValue3(getColumnValue, itemIndex, selectedValue3.s);
    }
    getRowValue.views = [{
      state: "frozen",
      xSplit: Number(itemIndex2.freeze && (itemIndex2.freeze.startColumn >= 0 ? itemIndex2.freeze.startColumn : itemIndex2.freeze.xSplit)) || 0,
      ySplit: Number(itemIndex2.freeze && (itemIndex2.freeze.startRow >= 0 ? itemIndex2.freeze.startRow : itemIndex2.freeze.ySplit)) || 0,
      showGridLines: itemIndex2.showGridlines !== 0
    }];
    getRowValue.pageSetup = {
      paperSize: ({ Letter: 1, A2: 66, A3: 8, A4: 9, A5: 11, A6: 70 } as Record<string, DynamicValue>)[selectedValue.paperSize] || 9,
      orientation: "portrait" === selectedValue.orientation ? "portrait" : "landscape",
      fitToPage: true,
      fitToWidth: 1,
      fitToHeight: 0,
      printTitlesRow: false === selectedValue.repeatHeader || selectedValue2 === 0 ? void 0 : selectedValue.repeatHeaderRows || "1:".concat(selectedValue2)
    };
    getRowValue.headerFooter = {
      oddHeader: selectedValue.headerText || void 0,
      oddFooter: selectedValue.footerText || void 0
    };
    var floorValue: DynamicValue = Math.floor(Number(selectedValue.rowsPerPage) || 0);
    if (floorValue > 0 && itemIndex3.row >= selectedValue2) {
      for (var computedValue: DynamicValue = selectedValue2 + floorValue - 1; computedValue < itemIndex3.row; computedValue += floorValue) getRowValue.getRow(computedValue + 1).addPageBreak();
    }
  }(addWorksheetValue, fieldValue, recordData, computedValue, printValue.print || {}, computedValue2);
  for (var numericValue2: DynamicValue = 0; numericValue2 <= computedValue.row; numericValue2 += 1) {
    var selectedValue2: DynamicValue = recordData.rowData && (recordData.rowData[numericValue2] || recordData.rowData[String(numericValue2)]);
    selectedValue2 && selectedValue2.hd === 1 && (addWorksheetValue.getRow(numericValue2 + 1).hidden = true);
    for (var numericValue3: DynamicValue = 0; numericValue3 <= computedValue.column; numericValue3 += 1) {
      var selectedValue3: DynamicValue = recordData.cellData[numericValue2] || {},
        selectedValue4: DynamicValue = selectedValue3[numericValue3] || selectedValue3[String(numericValue3)];
      if (selectedValue4) {
        var computedValue3: DynamicValue = createResult(fieldValue, selectedValue4.s),
          computedValue4: DynamicValue = numberResult2(printValue, fieldValue2, numericValue2 >= computedValue2 ? computedValue2 : numericValue2, numericValue3),
          getCellValue: DynamicValue = addWorksheetValue.getCell(numericValue2 + 1, numericValue3 + 1);
        getCellValue.value = isNaNResult(selectedValue4, computedValue4, computedValue3);
        resolveValue3(getCellValue, fieldValue, selectedValue4.s);
        spreadsheetFormulaEngine.isBuiltinFormulaSuffix(computedValue4) && !getCellValue.numFmt && (getCellValue.numFmt = resolveValue4(computedValue3));
      }
    }
  }
  return (recordData.mergeData || []).forEach(function (entryItem?: DynamicValue) {
    var combinedText: DynamicValue = Number(entryItem.startRow) + 1,
      combinedText2: DynamicValue = Number(entryItem.startColumn) + 1,
      combinedText3: DynamicValue = Number(entryItem.endRow) + 1,
      combinedText4: DynamicValue = Number(entryItem.endColumn) + 1;
    combinedText > 0 && combinedText2 > 0 && combinedText3 >= combinedText && combinedText4 >= combinedText2 && addWorksheetValue.mergeCells(combinedText, combinedText2, combinedText3, combinedText4);
  }), addWorksheetValue;
}
function resolveValue7(this: DynamicValue, fieldValue?: DynamicValue) {
  return aResult.apply(this, arguments as DynamicValue);
}
var aResult: DynamicValue = runTask(getTaskRuntime().mark(function resolveValue(fieldValue?: DynamicValue) {
  return getTaskRuntime().wrap(function (prevValue?: DynamicValue) {
    for (;;) switch (prevValue.prev = prevValue.next) {
      case 0:
        if ("undefined" != typeof document) {
          prevValue.next = 2;
          break;
        }
        return prevValue.abrupt("return", null);
      case 2:
        return prevValue.abrupt("return", new Promise(function (fieldValue?: DynamicValue) {
          var imageInstance: DynamicValue = new window.Image();
          imageInstance.onload = function () {
            return fieldValue({
              width: imageInstance.naturalWidth || 0,
              height: imageInstance.naturalHeight || 0
            });
          };
          imageInstance.onerror = function () {
            return fieldValue(null);
          };
          imageInstance.src = fieldValue;
        }));
      case 3:
      case "end":
        return prevValue.stop();
    }
  }, resolveValue);
}));
function resolveValue8(this: DynamicValue, fieldValue?: DynamicValue, fieldValue2?: DynamicValue, fieldValue3?: DynamicValue, fieldValue4?: DynamicValue, fieldValue5?: DynamicValue) {
  return aResult2.apply(this, arguments as DynamicValue);
}
var aResult2: DynamicValue = runTask(getTaskRuntime().mark(function resolveValue(addImageValue?: DynamicValue, itemIndex?: DynamicValue, itemIndex2?: DynamicValue, itemIndex3?: DynamicValue, itemIndex4?: DynamicValue) {
  var fieldValue: DynamicValue, fieldValue2: DynamicValue, fieldValue3: DynamicValue, fieldValue4: DynamicValue, fieldValue5: DynamicValue, fieldValue6: DynamicValue, fieldValue7: DynamicValue, fieldValue8: DynamicValue, fieldValue9: DynamicValue, fieldValue10: DynamicValue, fieldValue11: DynamicValue, fieldValue12: DynamicValue, fieldValue13: DynamicValue, fieldValue14: DynamicValue;
  return getTaskRuntime().wrap(function (loopCursor?: DynamicValue) {
    for (;;) switch (loopCursor.prev = loopCursor.next) {
      case 0:
        fieldValue = Array.isArray(itemIndex2 && itemIndex2.images) ? itemIndex2.images : [];
        fieldValue2 = Array.isArray(itemIndex2.workbook && itemIndex2.workbook.sheetOrder) && itemIndex2.workbook.sheetOrder.length ? itemIndex2.workbook.sheetOrder[0] : Object.keys(itemIndex4)[0];
        fieldValue3 = createIterator(fieldValue);
        loopCursor.prev = 3;
        fieldValue3.s();
      case 5:
        if ((fieldValue4 = fieldValue3.n()).done) {
          loopCursor.next = 27;
          break;
        }
        if ((fieldValue5 = fieldValue4.value) && "string" == typeof fieldValue5.dataUrl) {
          loopCursor.next = 9;
          break;
        }
        return loopCursor.abrupt("continue", 25);
      case 9:
        if (fieldValue6 = /^data:image\/(png|jpeg|jpg|gif);base64,([A-Za-z0-9+/=]+)$/i.exec(fieldValue5.dataUrl)) {
          loopCursor.next = 12;
          break;
        }
        return loopCursor.abrupt("continue", 25);
      case 12:
        if (fieldValue7 = "jpg" === fieldValue6[1].toLowerCase() ? "jpeg" : fieldValue6[1].toLowerCase(), fieldValue8 = spreadsheetFormulaEngine.resolveSheetCellAtAnchor(itemIndex2, fieldValue5, itemIndex3, itemIndex), (fieldValue9 = itemIndex4[fieldValue5.sheetId || fieldValue2]) && fieldValue8) {
          loopCursor.next = 17;
          break;
        }
        return loopCursor.abrupt("continue", 25);
      case 17:
        return fieldValue10 = fieldValue8.width, fieldValue11 = fieldValue8.height, loopCursor.next = 21, resolveValue7(fieldValue5.dataUrl);
      case 21:
        (fieldValue12 = loopCursor.sent) && fieldValue12.width > 0 && fieldValue12.height > 0 && (fieldValue13 = Math.min(fieldValue10 / fieldValue12.width, fieldValue11 / fieldValue12.height), fieldValue10 = Math.max(Math.round(fieldValue12.width * fieldValue13), 1), fieldValue11 = Math.max(Math.round(fieldValue12.height * fieldValue13), 1));
        fieldValue14 = addImageValue.addImage({
          base64: fieldValue6[2],
          extension: fieldValue7
        });
        fieldValue9.addImage(fieldValue14, {
          tl: fieldValue8.native,
          ext: {
            width: fieldValue10,
            height: fieldValue11
          }
        });
      case 25:
        loopCursor.next = 5;
        break;
      case 27:
        loopCursor.next = 32;
        break;
      case 29:
        loopCursor.prev = 29;
        loopCursor.t0 = loopCursor.catch(3);
        fieldValue3.e(loopCursor.t0);
      case 32:
        return loopCursor.prev = 32, fieldValue3.f(), loopCursor.finish(32);
      case 35:
      case "end":
        return loopCursor.stop();
    }
  }, resolveValue, null, [[3, 29, 32, 35]]);
}));
function resolveValue9(this: DynamicValue, fieldValue?: DynamicValue, fieldValue2?: DynamicValue, fieldValue3?: DynamicValue, fieldValue4?: DynamicValue, fieldValue5?: DynamicValue) {
  return aResult3.apply(this, arguments as DynamicValue);
}
var aResult3: DynamicValue = runTask(getTaskRuntime().mark(function resolveValue(addImageValue?: DynamicValue, itemIndex?: DynamicValue, itemIndex2?: DynamicValue, itemIndex3?: DynamicValue, itemIndex4?: DynamicValue) {
  var fieldValue: DynamicValue, fieldValue2: DynamicValue, fieldValue3: DynamicValue, fieldValue4: DynamicValue, fieldValue5: DynamicValue, fieldValue6: DynamicValue, fieldValue7: DynamicValue, fieldValue8: DynamicValue, fieldValue9: DynamicValue, fieldValue10: DynamicValue, fieldValue11: DynamicValue, fieldValue12: DynamicValue, fieldValue13: DynamicValue, fieldValue14: DynamicValue, fieldValue15: DynamicValue, fieldValue16: DynamicValue;
  return getTaskRuntime().wrap(function (loopCursor?: DynamicValue) {
    for (;;) switch (loopCursor.prev = loopCursor.next) {
      case 0:
        if ((fieldValue = Array.isArray(itemIndex2 && itemIndex2.charts) ? itemIndex2.charts : []).length && "undefined" != typeof document) {
          loopCursor.next = 3;
          break;
        }
        return loopCursor.abrupt("return");
      case 3:
        return loopCursor.next = 5, Promise.resolve().then(function () {
          return echartsModule;
        });
      case 5:
        fieldValue2 = loopCursor.sent;
        fieldValue3 = fieldValue2.default || fieldValue2;
        fieldValue4 = itemIndex2.bindings && itemIndex2.bindings.fields || [];
        fieldValue5 = Array.isArray(itemIndex.sheetOrder) && itemIndex.sheetOrder.length ? itemIndex.sheetOrder : Object.keys(itemIndex.sheets || {});
        fieldValue6 = fieldValue5[0];
        fieldValue7 = createIterator(fieldValue);
        loopCursor.prev = 11;
        fieldValue7.s();
      case 13:
        if ((fieldValue8 = fieldValue7.n()).done) {
          loopCursor.next = 33;
          break;
        }
        if (fieldValue9 = fieldValue8.value, fieldValue10 = fieldValue9.sheetId || fieldValue6, fieldValue11 = itemIndex4[fieldValue10]) {
          loopCursor.next = 19;
          break;
        }
        return loopCursor.abrupt("continue", 31);
      case 19:
        if (fieldValue12 = spreadsheetFormulaEngine.resolveSheetCellAtAnchor(itemIndex2, fieldValue9, itemIndex3, itemIndex)) {
          loopCursor.next = 22;
          break;
        }
        return loopCursor.abrupt("continue", 31);
      case 22:
        (fieldValue13 = document.createElement("div")).style.position = "fixed";
        fieldValue13.style.left = "-100000px";
        fieldValue13.style.top = "0";
        fieldValue13.style.width = "".concat(fieldValue12.width, "px");
        fieldValue13.style.height = "".concat(fieldValue12.height, "px");
        document.body.appendChild(fieldValue13);
        fieldValue14 = null;
        try {
          (fieldValue14 = fieldValue3.init(fieldValue13, null, {
            width: fieldValue12.width,
            height: fieldValue12.height
          })).setOption(chartRenderer.buildChartRenderOptions(fieldValue9, itemIndex3, fieldValue4), true);
          fieldValue15 = fieldValue14.getDataURL({
            type: "png",
            pixelRatio: 2,
            backgroundColor: "#fff"
          });
          fieldValue16 = addImageValue.addImage({
            base64: fieldValue15,
            extension: "png"
          });
          fieldValue11.addImage(fieldValue16, {
            tl: fieldValue12.native,
            ext: {
              width: fieldValue12.width,
              height: fieldValue12.height
            }
          });
        } finally {
          fieldValue14 && fieldValue14.dispose();
          fieldValue13.remove();
        }
      case 31:
        loopCursor.next = 13;
        break;
      case 33:
        loopCursor.next = 38;
        break;
      case 35:
        loopCursor.prev = 35;
        loopCursor.t0 = loopCursor.catch(11);
        fieldValue7.e(loopCursor.t0);
      case 38:
        return loopCursor.prev = 38, fieldValue7.f(), loopCursor.finish(38);
      case 41:
      case "end":
        return loopCursor.stop();
    }
  }, resolveValue, null, [[11, 35, 38, 41]]);
}));
function resolveValue10(this: DynamicValue, fieldValue?: DynamicValue, fieldValue2?: DynamicValue) {
  return aResult4.apply(this, arguments as DynamicValue);
}
var aResult4: DynamicValue = runTask(getTaskRuntime().mark(function resolveValue(xlsxValue?: DynamicValue, itemIndex?: DynamicValue) {
  var fieldValue: DynamicValue, fieldValue2: DynamicValue, fieldValue3: DynamicValue, fieldValue4: DynamicValue;
  return getTaskRuntime().wrap(function (loopCursor?: DynamicValue) {
    for (;;) switch (loopCursor.prev = loopCursor.next) {
      case 0:
        return loopCursor.next = 2, xlsxValue.xlsx.writeBuffer();
      case 2:
        fieldValue = loopCursor.sent;
        fieldValue2 = new Blob([fieldValue], {
          type: "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet"
        });
        fieldValue3 = window.URL.createObjectURL(fieldValue2);
        (fieldValue4 = document.createElement("a")).href = fieldValue3;
        fieldValue4.download = "".concat(stringResult(itemIndex), ".xlsx");
        document.body.appendChild(fieldValue4);
        fieldValue4.click();
        document.body.removeChild(fieldValue4);
        window.setTimeout(function () {
          return window.URL.revokeObjectURL(fieldValue3);
        }, 0);
      case 12:
      case "end":
        return loopCursor.stop();
    }
  }, resolveValue);
}));
function buildReportExcelWorkbook(this: DynamicValue, fieldValue?: DynamicValue, ...args: DynamicValue[]) {
  return aResult5.apply(this, arguments as DynamicValue);
}
var aResult5: DynamicValue = runTask(getTaskRuntime().mark(function resolveValue(fieldValue10?: DynamicValue) {
  var fieldValue: DynamicValue,
    fieldValue2: DynamicValue,
    fieldValue3: DynamicValue,
    fieldValue4: DynamicValue,
    fieldValue5: DynamicValue,
    fieldValue6: DynamicValue,
    fieldValue7: DynamicValue,
    fieldValue8: DynamicValue,
    fieldValue9: DynamicValue = arguments;
  return getTaskRuntime().wrap(function (loopCursor?: DynamicValue) {
    for (;;) switch (loopCursor.prev = loopCursor.next) {
      case 0:
        if (fieldValue = fieldValue9.length > 1 && void 0 !== fieldValue9[1] ? fieldValue9[1] : [], fieldValue2 = fieldValue9.length > 2 ? fieldValue9[2] : void 0, (fieldValue3 = spreadsheetFormulaEngine.buildSheetRenderState(fieldValue10, fieldValue)) && fieldValue3.sheets) {
          loopCursor.next = 5;
          break;
        }
        throw new Error("报表工作簿为空");
      case 5:
        if (loopCursor.t0 = fieldValue2, loopCursor.t0) {
          loopCursor.next = 10;
          break;
        }
        return loopCursor.next = 9, Promise.resolve().then(function () {
          return exceljsModule;
        });
      case 9:
        loopCursor.t0 = loopCursor.sent;
      case 10:
        if (fieldValue4 = loopCursor.t0, fieldValue5 = fieldValue4.default || fieldValue4, fieldValue6 = new fieldValue5.Workbook(), fieldValue7 = spreadsheetFormulaEngine.getSheetIdList(fieldValue3), fieldValue8 = {}, fieldValue7.forEach(function (entryItem?: DynamicValue) {
          var item10Value: DynamicValue = fieldValue3.sheets[entryItem];
          item10Value && (fieldValue8[entryItem] = stringResult2(fieldValue6, fieldValue3, fieldValue10, entryItem, item10Value));
        }), fieldValue6.worksheets.length) {
          loopCursor.next = 18;
          break;
        }
        throw new Error("报表没有可导出的工作表");
      case 18:
        return fieldValue6.worksheets.every(function (entryItem?: DynamicValue) {
          return "visible" !== entryItem.state;
        }) && (fieldValue6.worksheets[0].state = "visible"), loopCursor.next = 21, resolveValue8(fieldValue6, fieldValue3, fieldValue10, fieldValue, fieldValue8);
      case 21:
        return loopCursor.next = 23, resolveValue9(fieldValue6, fieldValue3, fieldValue10, fieldValue, fieldValue8);
      case 23:
        return resolveValue6(0, fieldValue10, fieldValue, fieldValue8), loopCursor.abrupt("return", fieldValue6);
      case 25:
      case "end":
        return loopCursor.stop();
    }
  }, resolveValue);
}));
function exportReportWorkbook(this: DynamicValue, fieldValue?: DynamicValue, fieldValue2?: DynamicValue, ...args: DynamicValue[]) {
  return aResult6.apply(this, arguments as DynamicValue);
}
var aResult6: DynamicValue = runTask(getTaskRuntime().mark(function resolveValue(fieldValue4?: DynamicValue, itemIndex?: DynamicValue) {
  var fieldValue: DynamicValue,
    fieldValue2: DynamicValue,
    fieldValue3: DynamicValue = arguments;
  return getTaskRuntime().wrap(function (loopCursor?: DynamicValue) {
    for (;;) switch (loopCursor.prev = loopCursor.next) {
      case 0:
        return fieldValue = fieldValue3.length > 2 && void 0 !== fieldValue3[2] ? fieldValue3[2] : [], loopCursor.next = 3, buildReportExcelWorkbook(itemIndex, fieldValue);
      case 3:
        return fieldValue2 = loopCursor.sent, loopCursor.next = 6, resolveValue10(fieldValue2, fieldValue4);
      case 6:
      case "end":
        return loopCursor.stop();
    }
  }, resolveValue);
}));
function exportReportTable(this: DynamicValue, fieldValue?: DynamicValue) {
  return aResult7.apply(this, arguments as DynamicValue);
}
var aResult7: DynamicValue = runTask(getTaskRuntime().mark(function resolveValue(fieldValue6?: DynamicValue) {
  var fieldValue: DynamicValue,
    fieldValue2: DynamicValue,
    fieldValue3: DynamicValue,
    fieldValueSource: DynamicValue,
    fieldValue4: DynamicValue,
    fieldValueTarget: DynamicValue,
    fieldValue5: DynamicValue = arguments;
  return getTaskRuntime().wrap(function (loopCursor?: DynamicValue) {
    for (;;) switch (loopCursor.prev = loopCursor.next) {
      case 0:
        return fieldValue = fieldValue5.length > 1 && void 0 !== fieldValue5[1] ? fieldValue5[1] : [], loopCursor.next = 3, Promise.resolve().then(function () {
          return exceljsModule;
        });
      case 3:
        return fieldValue2 = loopCursor.sent, fieldValue3 = fieldValue2.default || fieldValue2, fieldValueSource = new fieldValue3.Workbook(), fieldValue4 = fieldValueSource.addWorksheet("Report"), (fieldValueTarget = Array.isArray(fieldValue) ? fieldValue : []).forEach(function (entryItem?: DynamicValue) {
          fieldValue4.addRow((Array.isArray(entryItem) ? entryItem : [entryItem]).map(resolveValue));
        }), fieldValue4.columns = maxResult(fieldValueTarget), fieldValueTarget.length && (fieldValue4.getRow(1).font = {
          bold: true,
          size: 14
        }, fieldValue4.getRow(1).alignment = {
          vertical: "middle",
          horizontal: "center"
        }, fieldValue4.getRow(1).height = 26), fieldValueTarget.length > 1 && (fieldValue4.getRow(2).font = {
          bold: true,
          color: {
            argb: "FF1F2937"
          }
        }, fieldValue4.getRow(2).fill = {
          type: "pattern",
          pattern: "solid",
          fgColor: {
            argb: "FFEAF3FB"
          }
        }), fieldValue4.eachRow(function (eachCellValue?: DynamicValue) {
          eachCellValue.eachCell(function (borderValue?: DynamicValue) {
            borderValue.border = {
              top: {
                style: "thin",
                color: {
                  argb: "FFD9DFE8"
                }
              },
              left: {
                style: "thin",
                color: {
                  argb: "FFD9DFE8"
                }
              },
              bottom: {
                style: "thin",
                color: {
                  argb: "FFD9DFE8"
                }
              },
              right: {
                style: "thin",
                color: {
                  argb: "FFD9DFE8"
                }
              }
            };
            borderValue.alignment = {
              vertical: "middle",
              wrapText: true
            };
          });
        }), loopCursor.next = 15, resolveValue10(fieldValueSource, fieldValue6);
      case 15:
      case "end":
        return loopCursor.stop();
    }
  }, resolveValue);
}));
export default reportExcelExporterModule;
export { buildReportExcelWorkbook };
export { exportReportWorkbook };
export { exportReportTable };