import type { DynamicValue } from "@/types/dynamic";
import { getAsyncRuntime } from "@/utils/common/async-state";
import { runAsync } from "@/utils/common/async-runner";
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
function stringResult(currentValue?: DynamicValue) {
  return String(currentValue || "custom-report").replace(/[\\/:*?"<>|]/g, "-").replace(/\s+/g, " ").trim() || "custom-report";
}
function maxResult(reduceValue?: DynamicValue) {
  var reduceValueSecondary: DynamicValue = reduceValue.reduce(function (accumulator?: DynamicValue, currentItem?: DynamicValue) {
    return Math.max(accumulator, currentItem.length);
  }, 0);
  return Array.from({
    length: reduceValueSecondary
  }, function (fieldValue?: DynamicValue, itemIndex?: DynamicValue) {
    var reduceValueTertiary: DynamicValue = reduceValue.reduce(function (accumulatorSecondary?: DynamicValue, currentItemSecondary?: DynamicValue) {
      var itemIndexValue: DynamicValue = currentItemSecondary[itemIndex];
      return Math.max(accumulatorSecondary, String(null == itemIndexValue ? "" : itemIndexValue).length);
    }, 10);
    return {
      width: Math.min(Math.max(reduceValueTertiary + 2, 10), 48)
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
    var normalizedTextSecondary: DynamicValue = normalizedText.replace(/^#/, "");
    if (/^[\da-f]{6}([\da-f]{2})?$/i.test(normalizedTextSecondary)) return (normalizedTextSecondary.length === 6 ? "FF".concat(normalizedTextSecondary) : normalizedTextSecondary).toUpperCase();
  }
}
function createResult(stylesValue?: DynamicValue, entryValue?: DynamicValue) {
  if (null == entryValue) return {};
  if ("string" != typeof entryValue) return entryValue;
  var selectedValueSecondary: DynamicValue = stylesValue.styles || {};
  return selectedValueSecondary[entryValue] || selectedValueSecondary[Number(entryValue)] || {};
}
function resolveValueSecondary(sValue?: DynamicValue) {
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
  var computedValueSecondary: DynamicValue = createResult(dataValue, optionValue),
    resultRecordSecondary: DynamicValue = {},
    computedValueTertiary: DynamicValue = numberResult(computedValueSecondary.cl),
    computedValueQuaternary: DynamicValue = numberResult(computedValueSecondary.bg);
  (computedValueSecondary.ff || computedValueSecondary.eastAsiaFontFamily || computedValueSecondary.fs || computedValueSecondary.bl || computedValueSecondary.it || computedValueSecondary.ul || computedValueSecondary.st || computedValueTertiary) && (resultRecordSecondary.font = {
    name: computedValueSecondary.ff || computedValueSecondary.eastAsiaFontFamily || "Arial",
    size: Number(computedValueSecondary.fs) || 11,
    bold: computedValueSecondary.bl === 1,
    italic: computedValueSecondary.it === 1,
    underline: computedValueSecondary.ul && computedValueSecondary.ul.s === 1 ? "single" : void 0,
    strike: computedValueSecondary.st && computedValueSecondary.st.s === 1,
    color: computedValueTertiary ? {
      argb: computedValueTertiary
    } : void 0
  });
  computedValueQuaternary && (resultRecordSecondary.fill = {
    type: "pattern",
    pattern: "solid",
    fgColor: {
      argb: computedValueQuaternary
    }
  });
  var computedValueQuinary: DynamicValue = function (tValue?: DynamicValue) {
    if (tValue) {
      var topRecord: DynamicValue = {
        top: resolveValueSecondary(tValue.t),
        right: resolveValueSecondary(tValue.r),
        bottom: resolveValueSecondary(tValue.b),
        left: resolveValueSecondary(tValue.l)
      };
      return Object.keys(topRecord).some(function (entryItemSecondary?: DynamicValue) {
        return topRecord[entryItemSecondary];
      }) ? topRecord : void 0;
    }
  }(computedValueSecondary.bd);
  computedValueQuinary && (resultRecordSecondary.border = computedValueQuinary);
  var memberValue: DynamicValue = ({ 1: "left", 2: "center", 3: "right" } as Record<string, DynamicValue>)[computedValueSecondary.ht],
    memberValueSecondary: DynamicValue = ({ 1: "top", 2: "middle", 3: "bottom" } as Record<string, DynamicValue>)[computedValueSecondary.vt];
  return (memberValue || memberValueSecondary || computedValueSecondary.tb === 3 || computedValueSecondary.stf === 1 || computedValueSecondary.tr) && (resultRecordSecondary.alignment = {
    horizontal: memberValue,
    vertical: memberValueSecondary,
    wrapText: computedValueSecondary.tb === 3,
    shrinkToFit: computedValueSecondary.stf === 1,
    textRotation: computedValueSecondary.tr && Number(computedValueSecondary.tr.a) ? Number(computedValueSecondary.tr.a) : void 0
  }), computedValueSecondary.n && computedValueSecondary.n.pattern && (resultRecordSecondary.numFmt = computedValueSecondary.n.pattern), resultRecordSecondary;
}
function resolveValueTertiary(fontValue?: DynamicValue, inputValue?: DynamicValue, resultValue?: DynamicValue) {
  var computedValueSenary: DynamicValue = keysResult(inputValue, resultValue);
  computedValueSenary.font && (fontValue.font = computedValueSenary.font);
  computedValueSenary.fill && (fontValue.fill = computedValueSenary.fill);
  computedValueSenary.border && (fontValue.border = computedValueSenary.border);
  computedValueSenary.alignment && (fontValue.alignment = computedValueSenary.alignment);
  computedValueSenary.numFmt && (fontValue.numFmt = computedValueSenary.numFmt);
}
function resolveValueQuaternary(nValue?: DynamicValue) {
  var selectedValueTertiary: DynamicValue = nValue && nValue.n && nValue.n.pattern;
  return selectedValueTertiary && /[ymdhHs]/i.test(selectedValueTertiary) ? selectedValueTertiary : "yyyy-mm-dd hh:mm:ss";
}
function isNaNResult(fValue?: DynamicValue, cellValue?: DynamicValue, nValueSecondary?: DynamicValue) {
  if (!fValue) return "";
  if ("string" == typeof fValue.f && fValue.f) {
    var computedValueSeptenary: DynamicValue = function (vValue?: DynamicValue) {
      if (Object.prototype.hasOwnProperty.call(vValue || {}, "v")) return /^#(?:DIV\/0!|N\/A|NAME\?|NULL!|NUM!|REF!|VALUE!)$/.test(vValue.v) ? {
        error: vValue.v
      } : resolveValue(vValue.v);
    }(fValue);
    if (/\b(TAG|TAGTIME|DELTA)\s*\(/i.test(fValue.f)) return void 0 === computedValueSeptenary ? resolveValue(fValue.v) : computedValueSeptenary;
    var formulaRecord: DynamicValue = {
      formula: "=" === fValue.f.charAt(0) ? fValue.f.slice(1) : fValue.f
    };
    return void 0 !== computedValueSeptenary && (formulaRecord.result = computedValueSeptenary), formulaRecord;
  }
  var selectedValueQuaternary: DynamicValue = Object.prototype.hasOwnProperty.call(fValue, "v") ? fValue.v : function (vValueSecondary?: DynamicValue) {
    return vValueSecondary ? "string" == typeof vValueSecondary.v ? vValueSecondary.v : vValueSecondary.p && vValueSecondary.p.body && "string" == typeof vValueSecondary.p.body.dataStream ? vValueSecondary.p.body.dataStream.replace(/\r\n$/, "") : "" : "";
  }(fValue);
  selectedValueQuaternary = resolveValue(selectedValueQuaternary);
  var selectedValueQuinary: DynamicValue = nValueSecondary && nValueSecondary.n && String(nValueSecondary.n.pattern || "").replace(/"[^"]*"|\[[^\]]*\]|\\./g, "");
  if (spreadsheetFormulaEngine.isBuiltinFormulaSuffix(cellValue) || "string" == typeof selectedValueQuaternary && /[ymdhs]/i.test(selectedValueQuinary || "")) {
    var computedValueOctonary: DynamicValue = function (getTimeValue?: DynamicValue) {
      if (getTimeValue instanceof Date && !Number.isNaN(getTimeValue.getTime())) return getTimeValue;
      if ("string" != typeof getTimeValue && "number" != typeof getTimeValue) return null;
      var dateValue: DynamicValue = new Date(getTimeValue);
      return Number.isNaN(dateValue.getTime()) ? null : dateValue;
    }(selectedValueQuaternary);
    if (computedValueOctonary) return computedValueOctonary;
  }
  return selectedValueQuaternary;
}
function keysResultSecondary(cellDataValue?: DynamicValue) {
  return Object.keys(cellDataValue.cellData || {}).reduce(function (accumulatorTertiary?: DynamicValue, currentItemTertiary?: DynamicValue) {
    return Math.max(accumulatorTertiary, Number(currentItemTertiary));
  }, -1);
}
function keysResultTertiary(cellDataValueSecondary?: DynamicValue) {
  return Object.keys(cellDataValueSecondary.cellData || {}).reduce(function (accumulatorQuaternary?: DynamicValue, currentItemQuaternary?: DynamicValue) {
    return Object.keys(cellDataValueSecondary.cellData[currentItemQuaternary] || {}).reduce(function (accumulatorQuinary?: DynamicValue, currentItemQuinary?: DynamicValue) {
      return Math.max(accumulatorQuinary, Number(currentItemQuinary));
    }, accumulatorQuaternary);
  }, -1);
}
function keysResultQuaternary(rowValue?: DynamicValue) {
  return Object.keys(rowValue || {}).reduce(function (accumulatorSenary?: DynamicValue, currentItemSenary?: DynamicValue) {
    return Math.max(accumulatorSenary, Number(currentItemSenary));
  }, -1);
}
function maxResultSecondary(mergeDataValue?: DynamicValue) {
  return (mergeDataValue.mergeData || []).reduce(function (accumulatorSeptenary?: DynamicValue, currentItemSeptenary?: DynamicValue) {
    return Math.max(accumulatorSeptenary, Number(currentItemSeptenary.endRow));
  }, -1);
}
function maxResultTertiary(mergeDataValueSecondary?: DynamicValue) {
  return (mergeDataValueSecondary.mergeData || []).reduce(function (accumulatorOctonary?: DynamicValue, currentItemOctonary?: DynamicValue) {
    return Math.max(accumulatorOctonary, Number(currentItemOctonary.endColumn));
  }, -1);
}
function numberResultSecondary(workbookValue?: DynamicValue, payloadValue?: DynamicValue, fieldValueSecondary?: DynamicValue, fieldValueTertiary?: DynamicValue) {
  var selectedValueSenary: DynamicValue = workbookValue && workbookValue.workbook && workbookValue.workbook.sheets ? workbookValue.workbook.sheets[payloadValue] : null,
    findValue: DynamicValue = (workbookValue && workbookValue.bindings && workbookValue.bindings.fields || []).find(function (entryItemTertiary?: DynamicValue) {
      return Number(entryItemTertiary.column) === fieldValueTertiary;
    }),
    selectedValueSeptenary: DynamicValue = selectedValueSenary && selectedValueSenary.cellData && selectedValueSenary.cellData[fieldValueSecondary] || {},
    selectedValueOctonary: DynamicValue = selectedValueSeptenary[fieldValueTertiary] || selectedValueSeptenary[String(fieldValueTertiary)];
  return spreadsheetFormulaEngine.formatCellDisplayValue(selectedValueOctonary) || findValue && (findValue.field || findValue.name || findValue.key) || "";
}
function isFiniteResult(bindingsValue?: DynamicValue) {
  var numericValue: DynamicValue = Number(bindingsValue && bindingsValue.bindings && bindingsValue.bindings.detailRow);
  return Number.isFinite(numericValue) ? Math.max(Math.floor(numericValue), 0) : 2;
}
function formattedText(recordItem?: DynamicValue, fieldValueQuaternary?: DynamicValue) {
  var selectedValueNonary: DynamicValue = void 0 === recordItem.value || null === recordItem.value ? "" : String(recordItem.value),
    selectedValueDenary: DynamicValue = "" !== selectedValueNonary && Number.isFinite(Number(selectedValueNonary)) ? String(Number(selectedValueNonary)) : "\"".concat(selectedValueNonary.replace(/"/g, "\"\""), "\"");
  switch (recordItem.operator || "eq") {
    case "ne":
      return "".concat(fieldValueQuaternary, "<>\"").concat(selectedValueNonary.replace(/"/g, "\"\""), "\"");
    case "gt":
      return "".concat(fieldValueQuaternary, ">").concat(selectedValueDenary);
    case "gte":
      return "".concat(fieldValueQuaternary, ">=").concat(selectedValueDenary);
    case "lt":
      return "".concat(fieldValueQuaternary, "<").concat(selectedValueDenary);
    case "lte":
      return "".concat(fieldValueQuaternary, "<=").concat(selectedValueDenary);
    case "contains":
      return "ISNUMBER(SEARCH(".concat(selectedValueDenary, ",").concat(fieldValueQuaternary, "))");
    case "empty":
      return "".concat(fieldValueQuaternary, "=\"\"");
    case "notEmpty":
      return "".concat(fieldValueQuaternary, "<>\"\"");
    default:
      return "".concat(fieldValueQuaternary, "=").concat(selectedValueDenary);
  }
}
function resolveValueQuinary(styleValue?: DynamicValue) {
  var resultRecordTertiary: DynamicValue = {},
    entityRecord: DynamicValue = {
      name: "Arial",
      size: 11
    },
    computedValueNonary: DynamicValue = numberResult({
      rgb: styleValue.style && styleValue.style.color ? styleValue.style.color : ""
    });
  computedValueNonary && (entityRecord.color = {
    argb: computedValueNonary
  });
  styleValue.style && styleValue.style.bold && (entityRecord.bold = true);
  styleValue.style && styleValue.style.italic && (entityRecord.italic = true);
  resultRecordTertiary.font = entityRecord;
  var computedValueDenary: DynamicValue = numberResult({
    rgb: styleValue.style && styleValue.style.background ? styleValue.style.background : ""
  });
  return computedValueDenary && (resultRecordTertiary.fill = {
    type: "pattern",
    pattern: "solid",
    fgColor: {
      argb: computedValueDenary
    }
  }), resultRecordTertiary;
}
function resolveValueSenary(fieldValueQuinary?: DynamicValue, conditionalRulesValue?: DynamicValue, lengthValue?: DynamicValue, fieldValueSenary?: DynamicValue) {
  var derivedList: DynamicValue = (Array.isArray(conditionalRulesValue && conditionalRulesValue.conditionalRules) ? conditionalRulesValue.conditionalRules : []).filter(function (entryItemQuaternary?: DynamicValue) {
    return entryItemQuaternary && entryItemQuaternary.field && entryItemQuaternary.style;
  });
  if (derivedList.length) {
    var selectedValueAuxiliary: DynamicValue = conditionalRulesValue.bindings && conditionalRulesValue.bindings.fields || [],
      valueMap: DynamicValue = new Map();
    if (selectedValueAuxiliary.forEach(function (entryItemQuinary?: DynamicValue) {
      var selectedValueAlternate: DynamicValue = entryItemQuinary && (entryItemQuinary.field || entryItemQuinary.name || entryItemQuinary.key),
        numericValueQuaternary: DynamicValue = Number(entryItemQuinary && entryItemQuinary.column);
      selectedValueAlternate && numericValueQuaternary >= 0 && !valueMap.has(selectedValueAlternate) && valueMap.set(selectedValueAlternate, numericValueQuaternary);
    }), valueMap.size) {
      for (var computedValueAuxiliary: DynamicValue = isFiniteResult(conditionalRulesValue), maxValue = Math.max(Array.isArray(lengthValue) ? lengthValue.length : 0, 1), numericValueSecondary = 1, handleAction = function () {
          var numericValue3Value: DynamicValue = objectKeys[numericValueTertiary],
            selectedValueBackup: DynamicValue = conditionalRulesValue.workbook && conditionalRulesValue.workbook.sheets ? conditionalRulesValue.workbook.sheets[numericValue3Value] : null,
            numericValue3ValueValue: DynamicValue = fieldValueSenary[numericValue3Value];
          if (!selectedValueBackup || !numericValue3ValueValue || !spreadsheetFormulaEngine.getCellDataByAddress(selectedValueBackup, conditionalRulesValue)) return 1;
          var combinedText: DynamicValue = computedValueAuxiliary + maxValue;
          derivedList.forEach(function (entryItemSenary?: DynamicValue) {
            var getValue: DynamicValue = valueMap.get(entryItemSenary.field);
            if (void 0 !== getValue) {
              var computedValueAlternate: DynamicValue = function (fieldValueSeptenary?: DynamicValue) {
                for (var textValue: DynamicValue = "", combinedTextSecondary = Math.floor(Number(fieldValueSeptenary)) + 1; combinedTextSecondary > 0;) {
                  var computedValueBackup: DynamicValue = (combinedTextSecondary - 1) % 26;
                  textValue = String.fromCharCode(65 + computedValueBackup) + textValue;
                  combinedTextSecondary = Math.floor((combinedTextSecondary - 1) / 26);
                }
                return textValue || "A";
              }(getValue);
              try {
                numericValue3ValueValue.addConditionalFormatting({
                  ref: "".concat(computedValueAlternate).concat(computedValueAuxiliary + 1, ":").concat(computedValueAlternate).concat(combinedText),
                  rules: [{
                    type: "expression",
                    priority: numericValueSecondary++,
                    formula: formattedText(entryItemSenary, "$".concat(computedValueAlternate).concat(computedValueAuxiliary + 1)),
                    stopIfTrue: Boolean(entryItemSenary.stopIfTrue),
                    style: resolveValueQuinary(entryItemSenary)
                  }]
                });
              } catch (localValue: DynamicValue) {}
            }
          });
        }, numericValueTertiary = 0, objectKeys = Object.keys(fieldValueSenary); numericValueTertiary < objectKeys.length; numericValueTertiary++) handleAction();
    }
  }
}
function stringResultSecondary(worksheetsValue?: DynamicValue, fieldValueOctonary?: DynamicValue, printValue?: DynamicValue, fieldValueNonary?: DynamicValue, recordData?: DynamicValue, ..._extraArgs: DynamicValue[]) {
  for (var selectedValueCached: DynamicValue = String(recordData.name || fieldValueNonary).replace(/[\\/*?:[\]]/g, "-").replace(/^'+|'+$/g, "").slice(0, 31) || "Report", currentValueSecondary = selectedValueCached, numericValueQuinary = 1; worksheetsValue.worksheets.some(function (entryItemSeptenary?: DynamicValue) {
    return entryItemSeptenary.name.toLowerCase() === currentValueSecondary.toLowerCase();
  });) {
    var derivedListSecondary: DynamicValue = " (".concat(String(numericValueQuinary++), ")");
    currentValueSecondary = "".concat(selectedValueCached.slice(0, 31 - derivedListSecondary.length)).concat(derivedListSecondary);
  }
  var addWorksheetValue: DynamicValue = worksheetsValue.addWorksheet(currentValueSecondary, {
      state: recordData.hidden === 1 ? "hidden" : "visible"
    }),
    computedValueCached: DynamicValue = function (rowDataValue?: DynamicValue) {
      return {
        row: Math.max(keysResultSecondary(rowDataValue), keysResultQuaternary(rowDataValue.rowData), maxResultSecondary(rowDataValue)),
        column: Math.max(keysResultTertiary(rowDataValue), keysResultQuaternary(rowDataValue.columnData), maxResultTertiary(rowDataValue))
      };
    }(recordData),
    computedValueCandidate: DynamicValue = isFiniteResult(printValue);
  void function (getRowValue?: DynamicValue, itemIndexSecondary?: DynamicValue, itemIndexTertiary?: DynamicValue, itemIndexQuaternary?: DynamicValue, ..._extraArgs: DynamicValue[]) {
    var selectedValueCompact: DynamicValue = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : {},
      selectedValueComputed: DynamicValue = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : 2;
    new Set(([] as DynamicValue[]).concat(toArray(Object.keys(itemIndexTertiary.rowData || {})), toArray(Array.from({
      length: itemIndexQuaternary.row + 1
    }, function (fieldValueDenary?: DynamicValue, itemIndexQuinary?: DynamicValue) {
      return String(itemIndexQuinary);
    })))).forEach(function (entryItemOctonary?: DynamicValue) {
      var numericValueDenary: DynamicValue = Number(entryItemOctonary),
        selectedValueCurrent: DynamicValue = (itemIndexTertiary.rowData || {})[entryItemOctonary] || {},
        getRowValueSecondary: DynamicValue = getRowValue.getRow(numericValueDenary + 1);
      getRowValueSecondary.height = 0.75 * Number(void 0 !== selectedValueCurrent.h ? selectedValueCurrent.h : itemIndexTertiary.defaultRowHeight || 28);
      selectedValueCurrent.hd === 1 && (getRowValueSecondary.hidden = true);
      void 0 !== selectedValueCurrent.s && resolveValueTertiary(getRowValueSecondary, itemIndexSecondary, selectedValueCurrent.s);
    });
    for (var numericValueOctonary: DynamicValue = 0; numericValueOctonary <= itemIndexQuaternary.column; numericValueOctonary += 1) {
      var selectedValueContextual: DynamicValue = (itemIndexTertiary.columnData || {})[numericValueOctonary] || (itemIndexTertiary.columnData || {})[String(numericValueOctonary)] || {},
        getColumnValue: DynamicValue = getRowValue.getColumn(numericValueOctonary + 1),
        numericValueNonary: DynamicValue = Number(selectedValueContextual.w || itemIndexTertiary.defaultColumnWidth || 88);
      getColumnValue.width = Math.max(0, Math.round(numericValueNonary / 7 * 100) / 100);
      selectedValueContextual.hd === 1 && (getColumnValue.hidden = true);
      void 0 !== selectedValueContextual.s && resolveValueTertiary(getColumnValue, itemIndexSecondary, selectedValueContextual.s);
    }
    getRowValue.views = [{
      state: "frozen",
      xSplit: Number(itemIndexTertiary.freeze && (itemIndexTertiary.freeze.startColumn >= 0 ? itemIndexTertiary.freeze.startColumn : itemIndexTertiary.freeze.xSplit)) || 0,
      ySplit: Number(itemIndexTertiary.freeze && (itemIndexTertiary.freeze.startRow >= 0 ? itemIndexTertiary.freeze.startRow : itemIndexTertiary.freeze.ySplit)) || 0,
      showGridLines: itemIndexTertiary.showGridlines !== 0
    }];
    getRowValue.pageSetup = {
      paperSize: ({ Letter: 1, A2: 66, A3: 8, A4: 9, A5: 11, A6: 70 } as Record<string, DynamicValue>)[selectedValueCompact.paperSize] || 9,
      orientation: "portrait" === selectedValueCompact.orientation ? "portrait" : "landscape",
      fitToPage: true,
      fitToWidth: 1,
      fitToHeight: 0,
      printTitlesRow: false === selectedValueCompact.repeatHeader || selectedValueComputed === 0 ? void 0 : selectedValueCompact.repeatHeaderRows || "1:".concat(selectedValueComputed)
    };
    getRowValue.headerFooter = {
      oddHeader: selectedValueCompact.headerText || void 0,
      oddFooter: selectedValueCompact.footerText || void 0
    };
    var floorValue: DynamicValue = Math.floor(Number(selectedValueCompact.rowsPerPage) || 0);
    if (floorValue > 0 && itemIndexQuaternary.row >= selectedValueComputed) {
      for (var computedValueCompact: DynamicValue = selectedValueComputed + floorValue - 1; computedValueCompact < itemIndexQuaternary.row; computedValueCompact += floorValue) getRowValue.getRow(computedValueCompact + 1).addPageBreak();
    }
  }(addWorksheetValue, fieldValueOctonary, recordData, computedValueCached, printValue.print || {}, computedValueCandidate);
  for (var numericValueSenary: DynamicValue = 0; numericValueSenary <= computedValueCached.row; numericValueSenary += 1) {
    var selectedValueCandidate: DynamicValue = recordData.rowData && (recordData.rowData[numericValueSenary] || recordData.rowData[String(numericValueSenary)]);
    selectedValueCandidate && selectedValueCandidate.hd === 1 && (addWorksheetValue.getRow(numericValueSenary + 1).hidden = true);
    for (var numericValueSeptenary: DynamicValue = 0; numericValueSeptenary <= computedValueCached.column; numericValueSeptenary += 1) {
      var selectedValueCaptured: DynamicValue = recordData.cellData[numericValueSenary] || {},
        selectedValueCombined: DynamicValue = selectedValueCaptured[numericValueSeptenary] || selectedValueCaptured[String(numericValueSeptenary)];
      if (selectedValueCombined) {
        var computedValueCaptured: DynamicValue = createResult(fieldValueOctonary, selectedValueCombined.s),
          computedValueCombined: DynamicValue = numberResultSecondary(printValue, fieldValueNonary, numericValueSenary >= computedValueCandidate ? computedValueCandidate : numericValueSenary, numericValueSeptenary),
          getCellValue: DynamicValue = addWorksheetValue.getCell(numericValueSenary + 1, numericValueSeptenary + 1);
        getCellValue.value = isNaNResult(selectedValueCombined, computedValueCombined, computedValueCaptured);
        resolveValueTertiary(getCellValue, fieldValueOctonary, selectedValueCombined.s);
        spreadsheetFormulaEngine.isBuiltinFormulaSuffix(computedValueCombined) && !getCellValue.numFmt && (getCellValue.numFmt = resolveValueQuaternary(computedValueCaptured));
      }
    }
  }
  return (recordData.mergeData || []).forEach(function (entryItemNonary?: DynamicValue) {
    var combinedTextTertiary: DynamicValue = Number(entryItemNonary.startRow) + 1,
      combinedTextQuaternary: DynamicValue = Number(entryItemNonary.startColumn) + 1,
      combinedTextQuinary: DynamicValue = Number(entryItemNonary.endRow) + 1,
      combinedTextSenary: DynamicValue = Number(entryItemNonary.endColumn) + 1;
    combinedTextTertiary > 0 && combinedTextQuaternary > 0 && combinedTextQuinary >= combinedTextTertiary && combinedTextSenary >= combinedTextQuaternary && addWorksheetValue.mergeCells(combinedTextTertiary, combinedTextQuaternary, combinedTextQuinary, combinedTextSenary);
  }), addWorksheetValue;
}
function resolveValueSeptenary(this: DynamicValue, fieldValueAuxiliary?: DynamicValue, ..._extraArgs: DynamicValue[]) {
  return aResult.apply(this, arguments as DynamicValue);
}
var aResult: DynamicValue = runAsync(getAsyncRuntime().mark(function resolveValueAuxiliary(fieldValueAlternate?: DynamicValue) {
  return getAsyncRuntime().wrap(function (prevValue?: DynamicValue) {
    for (;;) switch (prevValue.prev = prevValue.next) {
      case 0:
        if ("undefined" != typeof document) {
          prevValue.next = 2;
          break;
        }
        return prevValue.abrupt("return", null);
      case 2:
        return prevValue.abrupt("return", new Promise(function (fieldValueBackup?: DynamicValue) {
          var imageInstance: DynamicValue = new window.Image();
          imageInstance.onload = function () {
            return fieldValueBackup({
              width: imageInstance.naturalWidth || 0,
              height: imageInstance.naturalHeight || 0
            });
          };
          imageInstance.onerror = function () {
            return fieldValueBackup(null);
          };
          imageInstance.src = fieldValueAlternate;
        }));
      case 3:
      case "end":
        return prevValue.stop();
    }
  }, resolveValueAuxiliary);
}));
function resolveValueOctonary(this: DynamicValue, fieldValueCached?: DynamicValue, fieldValueCandidate?: DynamicValue, fieldValueCaptured?: DynamicValue, fieldValueCombined?: DynamicValue, fieldValueCompact?: DynamicValue, ..._extraArgs: DynamicValue[]) {
  return aResultSecondary.apply(this, arguments as DynamicValue);
}
var aResultSecondary: DynamicValue = runAsync(getAsyncRuntime().mark(function resolveValueAlternate(addImageValue?: DynamicValue, itemIndexSenary?: DynamicValue, itemIndexSeptenary?: DynamicValue, itemIndexOctonary?: DynamicValue, itemIndexNonary?: DynamicValue) {
  var currentValueTertiary: DynamicValue, currentValueQuaternary: DynamicValue, currentValueQuinary: DynamicValue, currentValueSenary: DynamicValue, currentValueSeptenary: DynamicValue, currentValueOctonary: DynamicValue, currentValueNonary: DynamicValue, currentValueDenary: DynamicValue, currentValueAuxiliary: DynamicValue, currentValueAlternate: DynamicValue, currentValueBackup: DynamicValue, currentValueCached: DynamicValue, currentValueCandidate: DynamicValue, currentValueCaptured: DynamicValue;
  return getAsyncRuntime().wrap(function (iteratorState?: DynamicValue) {
    for (;;) switch (iteratorState.prev = iteratorState.next) {
      case 0:
        currentValueTertiary = Array.isArray(itemIndexSeptenary && itemIndexSeptenary.images) ? itemIndexSeptenary.images : [];
        currentValueQuaternary = Array.isArray(itemIndexSeptenary.workbook && itemIndexSeptenary.workbook.sheetOrder) && itemIndexSeptenary.workbook.sheetOrder.length ? itemIndexSeptenary.workbook.sheetOrder[0] : Object.keys(itemIndexNonary)[0];
        currentValueQuinary = createIterator(currentValueTertiary);
        iteratorState.prev = 3;
        currentValueQuinary.s();
      case 5:
        if ((currentValueSenary = currentValueQuinary.n()).done) {
          iteratorState.next = 27;
          break;
        }
        if ((currentValueSeptenary = currentValueSenary.value) && "string" == typeof currentValueSeptenary.dataUrl) {
          iteratorState.next = 9;
          break;
        }
        return iteratorState.abrupt("continue", 25);
      case 9:
        if (currentValueOctonary = /^data:image\/(png|jpeg|jpg|gif);base64,([A-Za-z0-9+/=]+)$/i.exec(currentValueSeptenary.dataUrl)) {
          iteratorState.next = 12;
          break;
        }
        return iteratorState.abrupt("continue", 25);
      case 12:
        if (currentValueNonary = "jpg" === currentValueOctonary[1].toLowerCase() ? "jpeg" : currentValueOctonary[1].toLowerCase(), currentValueDenary = spreadsheetFormulaEngine.resolveSheetCellAtAnchor(itemIndexSeptenary, currentValueSeptenary, itemIndexOctonary, itemIndexSenary), (currentValueAuxiliary = itemIndexNonary[currentValueSeptenary.sheetId || currentValueQuaternary]) && currentValueDenary) {
          iteratorState.next = 17;
          break;
        }
        return iteratorState.abrupt("continue", 25);
      case 17:
        return currentValueAlternate = currentValueDenary.width, currentValueBackup = currentValueDenary.height, iteratorState.next = 21, resolveValueSeptenary(currentValueSeptenary.dataUrl);
      case 21:
        (currentValueCached = iteratorState.sent) && currentValueCached.width > 0 && currentValueCached.height > 0 && (currentValueCandidate = Math.min(currentValueAlternate / currentValueCached.width, currentValueBackup / currentValueCached.height), currentValueAlternate = Math.max(Math.round(currentValueCached.width * currentValueCandidate), 1), currentValueBackup = Math.max(Math.round(currentValueCached.height * currentValueCandidate), 1));
        currentValueCaptured = addImageValue.addImage({
          base64: currentValueOctonary[2],
          extension: currentValueNonary
        });
        currentValueAuxiliary.addImage(currentValueCaptured, {
          tl: currentValueDenary.native,
          ext: {
            width: currentValueAlternate,
            height: currentValueBackup
          }
        });
      case 25:
        iteratorState.next = 5;
        break;
      case 27:
        iteratorState.next = 32;
        break;
      case 29:
        iteratorState.prev = 29;
        iteratorState.t0 = iteratorState.catch(3);
        currentValueQuinary.e(iteratorState.t0);
      case 32:
        return iteratorState.prev = 32, currentValueQuinary.f(), iteratorState.finish(32);
      case 35:
      case "end":
        return iteratorState.stop();
    }
  }, resolveValueAlternate, null, [[3, 29, 32, 35]]);
}));
function resolveValueNonary(this: DynamicValue, fieldValueComputed?: DynamicValue, fieldValueContextual?: DynamicValue, fieldValueCurrent?: DynamicValue, fieldValueDerived?: DynamicValue, fieldValueDetailed?: DynamicValue, ..._extraArgs: DynamicValue[]) {
  return aResultTertiary.apply(this, arguments as DynamicValue);
}
var aResultTertiary: DynamicValue = runAsync(getAsyncRuntime().mark(function resolveValueBackup(addImageValueSecondary?: DynamicValue, itemIndexDenary?: DynamicValue, itemIndexAuxiliary?: DynamicValue, itemIndexAlternate?: DynamicValue, itemIndexBackup?: DynamicValue) {
  var currentValueCombined: DynamicValue, currentValueCompact: DynamicValue, currentValueComputed: DynamicValue, currentValueContextual: DynamicValue, currentValueCurrent: DynamicValue, currentValueDerived: DynamicValue, currentValueDetailed: DynamicValue, currentValueEffective: DynamicValue, currentValueExpanded: DynamicValue, currentValueExtended: DynamicValue, currentValueFallback: DynamicValue, currentValueFiltered: DynamicValue, currentValueGrouped: DynamicValue, currentValueHandled: DynamicValue, currentValueIncoming: DynamicValue, currentValueIndexed: DynamicValue;
  return getAsyncRuntime().wrap(function (iteratorStateSecondary?: DynamicValue) {
    for (;;) switch (iteratorStateSecondary.prev = iteratorStateSecondary.next) {
      case 0:
        if ((currentValueCombined = Array.isArray(itemIndexAuxiliary && itemIndexAuxiliary.charts) ? itemIndexAuxiliary.charts : []).length && "undefined" != typeof document) {
          iteratorStateSecondary.next = 3;
          break;
        }
        return iteratorStateSecondary.abrupt("return");
      case 3:
        return iteratorStateSecondary.next = 5, Promise.resolve().then(function () {
          return echartsModule;
        });
      case 5:
        currentValueCompact = iteratorStateSecondary.sent;
        currentValueComputed = currentValueCompact.default || currentValueCompact;
        currentValueContextual = itemIndexAuxiliary.bindings && itemIndexAuxiliary.bindings.fields || [];
        currentValueCurrent = Array.isArray(itemIndexDenary.sheetOrder) && itemIndexDenary.sheetOrder.length ? itemIndexDenary.sheetOrder : Object.keys(itemIndexDenary.sheets || {});
        currentValueDerived = currentValueCurrent[0];
        currentValueDetailed = createIterator(currentValueCombined);
        iteratorStateSecondary.prev = 11;
        currentValueDetailed.s();
      case 13:
        if ((currentValueEffective = currentValueDetailed.n()).done) {
          iteratorStateSecondary.next = 33;
          break;
        }
        if (currentValueExpanded = currentValueEffective.value, currentValueExtended = currentValueExpanded.sheetId || currentValueDerived, currentValueFallback = itemIndexBackup[currentValueExtended]) {
          iteratorStateSecondary.next = 19;
          break;
        }
        return iteratorStateSecondary.abrupt("continue", 31);
      case 19:
        if (currentValueFiltered = spreadsheetFormulaEngine.resolveSheetCellAtAnchor(itemIndexAuxiliary, currentValueExpanded, itemIndexAlternate, itemIndexDenary)) {
          iteratorStateSecondary.next = 22;
          break;
        }
        return iteratorStateSecondary.abrupt("continue", 31);
      case 22:
        (currentValueGrouped = document.createElement("div")).style.position = "fixed";
        currentValueGrouped.style.left = "-100000px";
        currentValueGrouped.style.top = "0";
        currentValueGrouped.style.width = "".concat(currentValueFiltered.width, "px");
        currentValueGrouped.style.height = "".concat(currentValueFiltered.height, "px");
        document.body.appendChild(currentValueGrouped);
        currentValueHandled = null;
        try {
          (currentValueHandled = currentValueComputed.init(currentValueGrouped, null, {
            width: currentValueFiltered.width,
            height: currentValueFiltered.height
          })).setOption(chartRenderer.buildChartRenderOptions(currentValueExpanded, itemIndexAlternate, currentValueContextual), true);
          currentValueIncoming = currentValueHandled.getDataURL({
            type: "png",
            pixelRatio: 2,
            backgroundColor: "#fff"
          });
          currentValueIndexed = addImageValueSecondary.addImage({
            base64: currentValueIncoming,
            extension: "png"
          });
          currentValueFallback.addImage(currentValueIndexed, {
            tl: currentValueFiltered.native,
            ext: {
              width: currentValueFiltered.width,
              height: currentValueFiltered.height
            }
          });
        } finally {
          currentValueHandled && currentValueHandled.dispose();
          currentValueGrouped.remove();
        }
      case 31:
        iteratorStateSecondary.next = 13;
        break;
      case 33:
        iteratorStateSecondary.next = 38;
        break;
      case 35:
        iteratorStateSecondary.prev = 35;
        iteratorStateSecondary.t0 = iteratorStateSecondary.catch(11);
        currentValueDetailed.e(iteratorStateSecondary.t0);
      case 38:
        return iteratorStateSecondary.prev = 38, currentValueDetailed.f(), iteratorStateSecondary.finish(38);
      case 41:
      case "end":
        return iteratorStateSecondary.stop();
    }
  }, resolveValueBackup, null, [[11, 35, 38, 41]]);
}));
function resolveValueDenary(this: DynamicValue, fieldValueEffective?: DynamicValue, fieldValueExpanded?: DynamicValue, ..._extraArgs: DynamicValue[]) {
  return aResultQuaternary.apply(this, arguments as DynamicValue);
}
var aResultQuaternary: DynamicValue = runAsync(getAsyncRuntime().mark(function resolveValueCached(xlsxValue?: DynamicValue, itemIndexCached?: DynamicValue) {
  var currentValueJoined: DynamicValue, currentValueKeyed: DynamicValue, currentValueLinked: DynamicValue, currentValueLocal: DynamicValue;
  return getAsyncRuntime().wrap(function (iteratorStateTertiary?: DynamicValue) {
    for (;;) switch (iteratorStateTertiary.prev = iteratorStateTertiary.next) {
      case 0:
        return iteratorStateTertiary.next = 2, xlsxValue.xlsx.writeBuffer();
      case 2:
        currentValueJoined = iteratorStateTertiary.sent;
        currentValueKeyed = new Blob([currentValueJoined], {
          type: "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet"
        });
        currentValueLinked = window.URL.createObjectURL(currentValueKeyed);
        (currentValueLocal = document.createElement("a")).href = currentValueLinked;
        currentValueLocal.download = "".concat(stringResult(itemIndexCached), ".xlsx");
        document.body.appendChild(currentValueLocal);
        currentValueLocal.click();
        document.body.removeChild(currentValueLocal);
        window.setTimeout(function () {
          return window.URL.revokeObjectURL(currentValueLinked);
        }, 0);
      case 12:
      case "end":
        return iteratorStateTertiary.stop();
    }
  }, resolveValueCached);
}));
function buildReportExcelWorkbook(this: DynamicValue, fieldValueExtended?: DynamicValue, ..._extraArgs: DynamicValue[]) {
  return aResultQuinary.apply(this, arguments as DynamicValue);
}
var aResultQuinary: DynamicValue = runAsync(getAsyncRuntime().mark(function resolveValueCandidate(fieldValueFallback?: DynamicValue, ..._extraArgs: DynamicValue[]) {
  var currentValueMapped: DynamicValue,
    currentValueMerged: DynamicValue,
    currentValueNested: DynamicValue,
    currentValueNormalized,
    currentValueOrdered,
    currentValueOutgoing: DynamicValue,
    currentValuePending: DynamicValue,
    currentValuePreferred: DynamicValue,
    currentValuePrepared: DynamicValue = arguments;
  return getAsyncRuntime().wrap(function (iteratorStateQuaternary?: DynamicValue) {
    for (;;) switch (iteratorStateQuaternary.prev = iteratorStateQuaternary.next) {
      case 0:
        if (currentValueMapped = currentValuePrepared.length > 1 && void 0 !== currentValuePrepared[1] ? currentValuePrepared[1] : [], currentValueMerged = currentValuePrepared.length > 2 ? currentValuePrepared[2] : void 0, (currentValueNested = spreadsheetFormulaEngine.buildSheetRenderState(fieldValueFallback, currentValueMapped)) && currentValueNested.sheets) {
          iteratorStateQuaternary.next = 5;
          break;
        }
        throw new Error("报表工作簿为空");
      case 5:
        if (iteratorStateQuaternary.t0 = currentValueMerged, iteratorStateQuaternary.t0) {
          iteratorStateQuaternary.next = 10;
          break;
        }
        return iteratorStateQuaternary.next = 9, Promise.resolve().then(function () {
          return exceljsModule;
        });
      case 9:
        iteratorStateQuaternary.t0 = iteratorStateQuaternary.sent;
      case 10:
        if (currentValueNormalized = iteratorStateQuaternary.t0, currentValueOrdered = currentValueNormalized.default || currentValueNormalized, currentValueOutgoing = new currentValueOrdered.Workbook(), currentValuePending = spreadsheetFormulaEngine.getSheetIdList(currentValueNested), currentValuePreferred = {}, currentValuePending.forEach(function (entryItemDenary?: DynamicValue) {
          var item10Value: DynamicValue = currentValueNested.sheets[entryItemDenary];
          item10Value && (currentValuePreferred[entryItemDenary] = stringResultSecondary(currentValueOutgoing, currentValueNested, fieldValueFallback, entryItemDenary, item10Value));
        }), currentValueOutgoing.worksheets.length) {
          iteratorStateQuaternary.next = 18;
          break;
        }
        throw new Error("报表没有可导出的工作表");
      case 18:
        return currentValueOutgoing.worksheets.every(function (entryItemAuxiliary?: DynamicValue) {
          return "visible" !== entryItemAuxiliary.state;
        }) && (currentValueOutgoing.worksheets[0].state = "visible"), iteratorStateQuaternary.next = 21, resolveValueOctonary(currentValueOutgoing, currentValueNested, fieldValueFallback, currentValueMapped, currentValuePreferred);
      case 21:
        return iteratorStateQuaternary.next = 23, resolveValueNonary(currentValueOutgoing, currentValueNested, fieldValueFallback, currentValueMapped, currentValuePreferred);
      case 23:
        return resolveValueSenary(0, fieldValueFallback, currentValueMapped, currentValuePreferred), iteratorStateQuaternary.abrupt("return", currentValueOutgoing);
      case 25:
      case "end":
        return iteratorStateQuaternary.stop();
    }
  }, resolveValueCandidate);
}));
function exportReportWorkbook(this: DynamicValue, fieldValueFiltered?: DynamicValue, fieldValueGrouped?: DynamicValue, ..._extraArgs: DynamicValue[]) {
  return aResultSenary.apply(this, arguments as DynamicValue);
}
var aResultSenary: DynamicValue = runAsync(getAsyncRuntime().mark(function resolveValueCaptured(fieldValueHandled?: DynamicValue, itemIndexCandidate?: DynamicValue, ..._extraArgs: DynamicValue[]) {
  var currentValuePrimary,
    currentValueQueued,
    currentValueReceived: DynamicValue = arguments;
  return getAsyncRuntime().wrap(function (iteratorStateQuinary?: DynamicValue) {
    for (;;) switch (iteratorStateQuinary.prev = iteratorStateQuinary.next) {
      case 0:
        return currentValuePrimary = currentValueReceived.length > 2 && void 0 !== currentValueReceived[2] ? currentValueReceived[2] : [], iteratorStateQuinary.next = 3, buildReportExcelWorkbook(itemIndexCandidate, currentValuePrimary);
      case 3:
        return currentValueQueued = iteratorStateQuinary.sent, iteratorStateQuinary.next = 6, resolveValueDenary(currentValueQueued, fieldValueHandled);
      case 6:
      case "end":
        return iteratorStateQuinary.stop();
    }
  }, resolveValueCaptured);
}));
function exportReportTable(this: DynamicValue, fieldValueIncoming?: DynamicValue, ..._extraArgs: DynamicValue[]) {
  return aResultSeptenary.apply(this, arguments as DynamicValue);
}
var aResultSeptenary: DynamicValue = runAsync(getAsyncRuntime().mark(function resolveValueCombined(fieldValueIndexed?: DynamicValue, ..._extraArgs: DynamicValue[]) {
  var currentValueResolved: DynamicValue,
    currentValueSelected: DynamicValue,
    currentValueShared: DynamicValue,
    currentValueSource: DynamicValue,
    currentValueStaged: DynamicValue,
    currentValueTarget,
    currentValueTemporary: DynamicValue = arguments;
  return getAsyncRuntime().wrap(function (iteratorStateSenary?: DynamicValue) {
    for (;;) switch (iteratorStateSenary.prev = iteratorStateSenary.next) {
      case 0:
        return currentValueResolved = currentValueTemporary.length > 1 && void 0 !== currentValueTemporary[1] ? currentValueTemporary[1] : [], iteratorStateSenary.next = 3, Promise.resolve().then(function () {
          return exceljsModule;
        });
      case 3:
        return currentValueSelected = iteratorStateSenary.sent, currentValueShared = currentValueSelected.default || currentValueSelected, currentValueSource = new currentValueShared.Workbook(), currentValueStaged = currentValueSource.addWorksheet("Report"), (currentValueTarget = Array.isArray(currentValueResolved) ? currentValueResolved : []).forEach(function (entryItemAlternate?: DynamicValue) {
          currentValueStaged.addRow((Array.isArray(entryItemAlternate) ? entryItemAlternate : [entryItemAlternate]).map(resolveValue));
        }), currentValueStaged.columns = maxResult(currentValueTarget), currentValueTarget.length && (currentValueStaged.getRow(1).font = {
          bold: true,
          size: 14
        }, currentValueStaged.getRow(1).alignment = {
          vertical: "middle",
          horizontal: "center"
        }, currentValueStaged.getRow(1).height = 26), currentValueTarget.length > 1 && (currentValueStaged.getRow(2).font = {
          bold: true,
          color: {
            argb: "FF1F2937"
          }
        }, currentValueStaged.getRow(2).fill = {
          type: "pattern",
          pattern: "solid",
          fgColor: {
            argb: "FFEAF3FB"
          }
        }), currentValueStaged.eachRow(function (eachCellValue?: DynamicValue) {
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
        }), iteratorStateSenary.next = 15, resolveValueDenary(currentValueSource, fieldValueIndexed);
      case 15:
      case "end":
        return iteratorStateSenary.stop();
    }
  }, resolveValueCombined);
}));
export default reportExcelExporterModule;
export { buildReportExcelWorkbook };
export { exportReportWorkbook };
export { exportReportTable };