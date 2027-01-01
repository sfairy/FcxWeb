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
function stringResult(currentFieldValue?: DynamicValue) {
  return String(currentFieldValue || "custom-report").replace(/[\\/:*?"<>|]/g, "-").replace(/\s+/g, " ").trim() || "custom-report";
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
                for (var textPayload: DynamicValue = "", combinedTextSecondary = Math.floor(Number(fieldValueSeptenary)) + 1; combinedTextSecondary > 0;) {
                  var computedValueBackup: DynamicValue = (combinedTextSecondary - 1) % 26;
                  textPayload = String.fromCharCode(65 + computedValueBackup) + textPayload;
                  combinedTextSecondary = Math.floor((combinedTextSecondary - 1) / 26);
                }
                return textPayload || "A";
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
  for (var selectedValueCached: DynamicValue = String(recordData.name || fieldValueNonary).replace(/[\\/*?:[\]]/g, "-").replace(/^'+|'+$/g, "").slice(0, 31) || "Report", currentFieldValueSecondary = selectedValueCached, numericValueQuinary = 1; worksheetsValue.worksheets.some(function (entryItemSeptenary?: DynamicValue) {
    return entryItemSeptenary.name.toLowerCase() === currentFieldValueSecondary.toLowerCase();
  });) {
    var derivedListSecondary: DynamicValue = " (".concat(String(numericValueQuinary++), ")");
    currentFieldValueSecondary = "".concat(selectedValueCached.slice(0, 31 - derivedListSecondary.length)).concat(derivedListSecondary);
  }
  var addWorksheetValue: DynamicValue = worksheetsValue.addWorksheet(currentFieldValueSecondary, {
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
var aResult: DynamicValue = runTask(getTaskRuntime().mark(function resolveValueAuxiliary(fieldValueAlternate?: DynamicValue) {
  return getTaskRuntime().wrap(function (prevValue?: DynamicValue) {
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
var aResultSecondary: DynamicValue = runTask(getTaskRuntime().mark(function resolveValueAlternate(addImageValue?: DynamicValue, itemIndexSenary?: DynamicValue, itemIndexSeptenary?: DynamicValue, itemIndexOctonary?: DynamicValue, itemIndexNonary?: DynamicValue) {
  var currentFieldValueTertiary: DynamicValue, currentFieldValueQuaternary: DynamicValue, currentFieldValueQuinary: DynamicValue, currentFieldValueSenary: DynamicValue, currentFieldValueSeptenary: DynamicValue, currentFieldValueOctonary: DynamicValue, currentFieldValueNonary: DynamicValue, currentFieldValueDenary: DynamicValue, currentFieldValueAuxiliary: DynamicValue, currentFieldValueAlternate: DynamicValue, currentFieldValueBackup: DynamicValue, currentFieldValueCached: DynamicValue, currentFieldValueCandidate: DynamicValue, currentFieldValueCaptured: DynamicValue;
  return getTaskRuntime().wrap(function (loopCursor?: DynamicValue) {
    for (;;) switch (loopCursor.prev = loopCursor.next) {
      case 0:
        currentFieldValueTertiary = Array.isArray(itemIndexSeptenary && itemIndexSeptenary.images) ? itemIndexSeptenary.images : [];
        currentFieldValueQuaternary = Array.isArray(itemIndexSeptenary.workbook && itemIndexSeptenary.workbook.sheetOrder) && itemIndexSeptenary.workbook.sheetOrder.length ? itemIndexSeptenary.workbook.sheetOrder[0] : Object.keys(itemIndexNonary)[0];
        currentFieldValueQuinary = createIterator(currentFieldValueTertiary);
        loopCursor.prev = 3;
        currentFieldValueQuinary.s();
      case 5:
        if ((currentFieldValueSenary = currentFieldValueQuinary.n()).done) {
          loopCursor.next = 27;
          break;
        }
        if ((currentFieldValueSeptenary = currentFieldValueSenary.value) && "string" == typeof currentFieldValueSeptenary.dataUrl) {
          loopCursor.next = 9;
          break;
        }
        return loopCursor.abrupt("continue", 25);
      case 9:
        if (currentFieldValueOctonary = /^data:image\/(png|jpeg|jpg|gif);base64,([A-Za-z0-9+/=]+)$/i.exec(currentFieldValueSeptenary.dataUrl)) {
          loopCursor.next = 12;
          break;
        }
        return loopCursor.abrupt("continue", 25);
      case 12:
        if (currentFieldValueNonary = "jpg" === currentFieldValueOctonary[1].toLowerCase() ? "jpeg" : currentFieldValueOctonary[1].toLowerCase(), currentFieldValueDenary = spreadsheetFormulaEngine.resolveSheetCellAtAnchor(itemIndexSeptenary, currentFieldValueSeptenary, itemIndexOctonary, itemIndexSenary), (currentFieldValueAuxiliary = itemIndexNonary[currentFieldValueSeptenary.sheetId || currentFieldValueQuaternary]) && currentFieldValueDenary) {
          loopCursor.next = 17;
          break;
        }
        return loopCursor.abrupt("continue", 25);
      case 17:
        return currentFieldValueAlternate = currentFieldValueDenary.width, currentFieldValueBackup = currentFieldValueDenary.height, loopCursor.next = 21, resolveValueSeptenary(currentFieldValueSeptenary.dataUrl);
      case 21:
        (currentFieldValueCached = loopCursor.sent) && currentFieldValueCached.width > 0 && currentFieldValueCached.height > 0 && (currentFieldValueCandidate = Math.min(currentFieldValueAlternate / currentFieldValueCached.width, currentFieldValueBackup / currentFieldValueCached.height), currentFieldValueAlternate = Math.max(Math.round(currentFieldValueCached.width * currentFieldValueCandidate), 1), currentFieldValueBackup = Math.max(Math.round(currentFieldValueCached.height * currentFieldValueCandidate), 1));
        currentFieldValueCaptured = addImageValue.addImage({
          base64: currentFieldValueOctonary[2],
          extension: currentFieldValueNonary
        });
        currentFieldValueAuxiliary.addImage(currentFieldValueCaptured, {
          tl: currentFieldValueDenary.native,
          ext: {
            width: currentFieldValueAlternate,
            height: currentFieldValueBackup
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
        currentFieldValueQuinary.e(loopCursor.t0);
      case 32:
        return loopCursor.prev = 32, currentFieldValueQuinary.f(), loopCursor.finish(32);
      case 35:
      case "end":
        return loopCursor.stop();
    }
  }, resolveValueAlternate, null, [[3, 29, 32, 35]]);
}));
function resolveValueNonary(this: DynamicValue, fieldValueComputed?: DynamicValue, fieldValueContextual?: DynamicValue, fieldValueCurrent?: DynamicValue, fieldValueDerived?: DynamicValue, fieldValueDetailed?: DynamicValue, ..._extraArgs: DynamicValue[]) {
  return aResultTertiary.apply(this, arguments as DynamicValue);
}
var aResultTertiary: DynamicValue = runTask(getTaskRuntime().mark(function resolveValueBackup(addImageValueSecondary?: DynamicValue, itemIndexDenary?: DynamicValue, itemIndexAuxiliary?: DynamicValue, itemIndexAlternate?: DynamicValue, itemIndexBackup?: DynamicValue) {
  var currentFieldValueCombined: DynamicValue, currentFieldValueCompact: DynamicValue, currentFieldValueComputed: DynamicValue, currentFieldValueContextual: DynamicValue, currentFieldValueCurrent: DynamicValue, currentFieldValueDerived: DynamicValue, currentFieldValueDetailed: DynamicValue, currentFieldValueEffective: DynamicValue, currentFieldValueExpanded: DynamicValue, currentFieldValueExtended: DynamicValue, currentFieldValueFallback: DynamicValue, currentFieldValueFiltered: DynamicValue, currentFieldValueGrouped: DynamicValue, currentFieldValueHandled: DynamicValue, currentFieldValueIncoming: DynamicValue, currentFieldValueIndexed: DynamicValue;
  return getTaskRuntime().wrap(function (loopCursorSecondary?: DynamicValue) {
    for (;;) switch (loopCursorSecondary.prev = loopCursorSecondary.next) {
      case 0:
        if ((currentFieldValueCombined = Array.isArray(itemIndexAuxiliary && itemIndexAuxiliary.charts) ? itemIndexAuxiliary.charts : []).length && "undefined" != typeof document) {
          loopCursorSecondary.next = 3;
          break;
        }
        return loopCursorSecondary.abrupt("return");
      case 3:
        return loopCursorSecondary.next = 5, Promise.resolve().then(function () {
          return echartsModule;
        });
      case 5:
        currentFieldValueCompact = loopCursorSecondary.sent;
        currentFieldValueComputed = currentFieldValueCompact.default || currentFieldValueCompact;
        currentFieldValueContextual = itemIndexAuxiliary.bindings && itemIndexAuxiliary.bindings.fields || [];
        currentFieldValueCurrent = Array.isArray(itemIndexDenary.sheetOrder) && itemIndexDenary.sheetOrder.length ? itemIndexDenary.sheetOrder : Object.keys(itemIndexDenary.sheets || {});
        currentFieldValueDerived = currentFieldValueCurrent[0];
        currentFieldValueDetailed = createIterator(currentFieldValueCombined);
        loopCursorSecondary.prev = 11;
        currentFieldValueDetailed.s();
      case 13:
        if ((currentFieldValueEffective = currentFieldValueDetailed.n()).done) {
          loopCursorSecondary.next = 33;
          break;
        }
        if (currentFieldValueExpanded = currentFieldValueEffective.value, currentFieldValueExtended = currentFieldValueExpanded.sheetId || currentFieldValueDerived, currentFieldValueFallback = itemIndexBackup[currentFieldValueExtended]) {
          loopCursorSecondary.next = 19;
          break;
        }
        return loopCursorSecondary.abrupt("continue", 31);
      case 19:
        if (currentFieldValueFiltered = spreadsheetFormulaEngine.resolveSheetCellAtAnchor(itemIndexAuxiliary, currentFieldValueExpanded, itemIndexAlternate, itemIndexDenary)) {
          loopCursorSecondary.next = 22;
          break;
        }
        return loopCursorSecondary.abrupt("continue", 31);
      case 22:
        (currentFieldValueGrouped = document.createElement("div")).style.position = "fixed";
        currentFieldValueGrouped.style.left = "-100000px";
        currentFieldValueGrouped.style.top = "0";
        currentFieldValueGrouped.style.width = "".concat(currentFieldValueFiltered.width, "px");
        currentFieldValueGrouped.style.height = "".concat(currentFieldValueFiltered.height, "px");
        document.body.appendChild(currentFieldValueGrouped);
        currentFieldValueHandled = null;
        try {
          (currentFieldValueHandled = currentFieldValueComputed.init(currentFieldValueGrouped, null, {
            width: currentFieldValueFiltered.width,
            height: currentFieldValueFiltered.height
          })).setOption(chartRenderer.buildChartRenderOptions(currentFieldValueExpanded, itemIndexAlternate, currentFieldValueContextual), true);
          currentFieldValueIncoming = currentFieldValueHandled.getDataURL({
            type: "png",
            pixelRatio: 2,
            backgroundColor: "#fff"
          });
          currentFieldValueIndexed = addImageValueSecondary.addImage({
            base64: currentFieldValueIncoming,
            extension: "png"
          });
          currentFieldValueFallback.addImage(currentFieldValueIndexed, {
            tl: currentFieldValueFiltered.native,
            ext: {
              width: currentFieldValueFiltered.width,
              height: currentFieldValueFiltered.height
            }
          });
        } finally {
          currentFieldValueHandled && currentFieldValueHandled.dispose();
          currentFieldValueGrouped.remove();
        }
      case 31:
        loopCursorSecondary.next = 13;
        break;
      case 33:
        loopCursorSecondary.next = 38;
        break;
      case 35:
        loopCursorSecondary.prev = 35;
        loopCursorSecondary.t0 = loopCursorSecondary.catch(11);
        currentFieldValueDetailed.e(loopCursorSecondary.t0);
      case 38:
        return loopCursorSecondary.prev = 38, currentFieldValueDetailed.f(), loopCursorSecondary.finish(38);
      case 41:
      case "end":
        return loopCursorSecondary.stop();
    }
  }, resolveValueBackup, null, [[11, 35, 38, 41]]);
}));
function resolveValueDenary(this: DynamicValue, fieldValueEffective?: DynamicValue, fieldValueExpanded?: DynamicValue, ..._extraArgs: DynamicValue[]) {
  return aResultQuaternary.apply(this, arguments as DynamicValue);
}
var aResultQuaternary: DynamicValue = runTask(getTaskRuntime().mark(function resolveValueCached(xlsxValue?: DynamicValue, itemIndexCached?: DynamicValue) {
  var currentFieldValueJoined: DynamicValue, currentFieldValueKeyed: DynamicValue, currentFieldValueLinked: DynamicValue, currentFieldValueLocal: DynamicValue;
  return getTaskRuntime().wrap(function (loopCursorTertiary?: DynamicValue) {
    for (;;) switch (loopCursorTertiary.prev = loopCursorTertiary.next) {
      case 0:
        return loopCursorTertiary.next = 2, xlsxValue.xlsx.writeBuffer();
      case 2:
        currentFieldValueJoined = loopCursorTertiary.sent;
        currentFieldValueKeyed = new Blob([currentFieldValueJoined], {
          type: "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet"
        });
        currentFieldValueLinked = window.URL.createObjectURL(currentFieldValueKeyed);
        (currentFieldValueLocal = document.createElement("a")).href = currentFieldValueLinked;
        currentFieldValueLocal.download = "".concat(stringResult(itemIndexCached), ".xlsx");
        document.body.appendChild(currentFieldValueLocal);
        currentFieldValueLocal.click();
        document.body.removeChild(currentFieldValueLocal);
        window.setTimeout(function () {
          return window.URL.revokeObjectURL(currentFieldValueLinked);
        }, 0);
      case 12:
      case "end":
        return loopCursorTertiary.stop();
    }
  }, resolveValueCached);
}));
function buildReportExcelWorkbook(this: DynamicValue, fieldValueExtended?: DynamicValue, ..._extraArgs: DynamicValue[]) {
  return aResultQuinary.apply(this, arguments as DynamicValue);
}
var aResultQuinary: DynamicValue = runTask(getTaskRuntime().mark(function resolveValueCandidate(fieldValueFallback?: DynamicValue, ..._extraArgs: DynamicValue[]) {
  var currentFieldValueMapped: DynamicValue,
    currentFieldValueMerged: DynamicValue,
    currentFieldValueNested: DynamicValue,
    currentFieldValueNormalized,
    currentFieldValueOrdered,
    currentFieldValueOutgoing: DynamicValue,
    currentFieldValuePending: DynamicValue,
    currentFieldValuePreferred: DynamicValue,
    currentFieldValuePrepared: DynamicValue = arguments;
  return getTaskRuntime().wrap(function (loopCursorQuaternary?: DynamicValue) {
    for (;;) switch (loopCursorQuaternary.prev = loopCursorQuaternary.next) {
      case 0:
        if (currentFieldValueMapped = currentFieldValuePrepared.length > 1 && void 0 !== currentFieldValuePrepared[1] ? currentFieldValuePrepared[1] : [], currentFieldValueMerged = currentFieldValuePrepared.length > 2 ? currentFieldValuePrepared[2] : void 0, (currentFieldValueNested = spreadsheetFormulaEngine.buildSheetRenderState(fieldValueFallback, currentFieldValueMapped)) && currentFieldValueNested.sheets) {
          loopCursorQuaternary.next = 5;
          break;
        }
        throw new Error("报表工作簿为空");
      case 5:
        if (loopCursorQuaternary.t0 = currentFieldValueMerged, loopCursorQuaternary.t0) {
          loopCursorQuaternary.next = 10;
          break;
        }
        return loopCursorQuaternary.next = 9, Promise.resolve().then(function () {
          return exceljsModule;
        });
      case 9:
        loopCursorQuaternary.t0 = loopCursorQuaternary.sent;
      case 10:
        if (currentFieldValueNormalized = loopCursorQuaternary.t0, currentFieldValueOrdered = currentFieldValueNormalized.default || currentFieldValueNormalized, currentFieldValueOutgoing = new currentFieldValueOrdered.Workbook(), currentFieldValuePending = spreadsheetFormulaEngine.getSheetIdList(currentFieldValueNested), currentFieldValuePreferred = {}, currentFieldValuePending.forEach(function (entryItemDenary?: DynamicValue) {
          var item10Value: DynamicValue = currentFieldValueNested.sheets[entryItemDenary];
          item10Value && (currentFieldValuePreferred[entryItemDenary] = stringResultSecondary(currentFieldValueOutgoing, currentFieldValueNested, fieldValueFallback, entryItemDenary, item10Value));
        }), currentFieldValueOutgoing.worksheets.length) {
          loopCursorQuaternary.next = 18;
          break;
        }
        throw new Error("报表没有可导出的工作表");
      case 18:
        return currentFieldValueOutgoing.worksheets.every(function (entryItemAuxiliary?: DynamicValue) {
          return "visible" !== entryItemAuxiliary.state;
        }) && (currentFieldValueOutgoing.worksheets[0].state = "visible"), loopCursorQuaternary.next = 21, resolveValueOctonary(currentFieldValueOutgoing, currentFieldValueNested, fieldValueFallback, currentFieldValueMapped, currentFieldValuePreferred);
      case 21:
        return loopCursorQuaternary.next = 23, resolveValueNonary(currentFieldValueOutgoing, currentFieldValueNested, fieldValueFallback, currentFieldValueMapped, currentFieldValuePreferred);
      case 23:
        return resolveValueSenary(0, fieldValueFallback, currentFieldValueMapped, currentFieldValuePreferred), loopCursorQuaternary.abrupt("return", currentFieldValueOutgoing);
      case 25:
      case "end":
        return loopCursorQuaternary.stop();
    }
  }, resolveValueCandidate);
}));
function exportReportWorkbook(this: DynamicValue, fieldValueFiltered?: DynamicValue, fieldValueGrouped?: DynamicValue, ..._extraArgs: DynamicValue[]) {
  return aResultSenary.apply(this, arguments as DynamicValue);
}
var aResultSenary: DynamicValue = runTask(getTaskRuntime().mark(function resolveValueCaptured(fieldValueHandled?: DynamicValue, itemIndexCandidate?: DynamicValue, ..._extraArgs: DynamicValue[]) {
  var currentFieldValuePrimary,
    currentFieldValueQueued,
    currentFieldValueReceived: DynamicValue = arguments;
  return getTaskRuntime().wrap(function (loopCursorQuinary?: DynamicValue) {
    for (;;) switch (loopCursorQuinary.prev = loopCursorQuinary.next) {
      case 0:
        return currentFieldValuePrimary = currentFieldValueReceived.length > 2 && void 0 !== currentFieldValueReceived[2] ? currentFieldValueReceived[2] : [], loopCursorQuinary.next = 3, buildReportExcelWorkbook(itemIndexCandidate, currentFieldValuePrimary);
      case 3:
        return currentFieldValueQueued = loopCursorQuinary.sent, loopCursorQuinary.next = 6, resolveValueDenary(currentFieldValueQueued, fieldValueHandled);
      case 6:
      case "end":
        return loopCursorQuinary.stop();
    }
  }, resolveValueCaptured);
}));
function exportReportTable(this: DynamicValue, fieldValueIncoming?: DynamicValue, ..._extraArgs: DynamicValue[]) {
  return aResultSeptenary.apply(this, arguments as DynamicValue);
}
var aResultSeptenary: DynamicValue = runTask(getTaskRuntime().mark(function resolveValueCombined(fieldValueIndexed?: DynamicValue, ..._extraArgs: DynamicValue[]) {
  var currentFieldValueResolved: DynamicValue,
    currentFieldValueSelected: DynamicValue,
    currentFieldValueShared: DynamicValue,
    currentFieldValueSource: DynamicValue,
    currentFieldValueStaged: DynamicValue,
    currentFieldValueTarget,
    currentFieldValueTemporary: DynamicValue = arguments;
  return getTaskRuntime().wrap(function (loopCursorSenary?: DynamicValue) {
    for (;;) switch (loopCursorSenary.prev = loopCursorSenary.next) {
      case 0:
        return currentFieldValueResolved = currentFieldValueTemporary.length > 1 && void 0 !== currentFieldValueTemporary[1] ? currentFieldValueTemporary[1] : [], loopCursorSenary.next = 3, Promise.resolve().then(function () {
          return exceljsModule;
        });
      case 3:
        return currentFieldValueSelected = loopCursorSenary.sent, currentFieldValueShared = currentFieldValueSelected.default || currentFieldValueSelected, currentFieldValueSource = new currentFieldValueShared.Workbook(), currentFieldValueStaged = currentFieldValueSource.addWorksheet("Report"), (currentFieldValueTarget = Array.isArray(currentFieldValueResolved) ? currentFieldValueResolved : []).forEach(function (entryItemAlternate?: DynamicValue) {
          currentFieldValueStaged.addRow((Array.isArray(entryItemAlternate) ? entryItemAlternate : [entryItemAlternate]).map(resolveValue));
        }), currentFieldValueStaged.columns = maxResult(currentFieldValueTarget), currentFieldValueTarget.length && (currentFieldValueStaged.getRow(1).font = {
          bold: true,
          size: 14
        }, currentFieldValueStaged.getRow(1).alignment = {
          vertical: "middle",
          horizontal: "center"
        }, currentFieldValueStaged.getRow(1).height = 26), currentFieldValueTarget.length > 1 && (currentFieldValueStaged.getRow(2).font = {
          bold: true,
          color: {
            argb: "FF1F2937"
          }
        }, currentFieldValueStaged.getRow(2).fill = {
          type: "pattern",
          pattern: "solid",
          fgColor: {
            argb: "FFEAF3FB"
          }
        }), currentFieldValueStaged.eachRow(function (eachCellValue?: DynamicValue) {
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
        }), loopCursorSenary.next = 15, resolveValueDenary(currentFieldValueSource, fieldValueIndexed);
      case 15:
      case "end":
        return loopCursorSenary.stop();
    }
  }, resolveValueCombined);
}));
export default reportExcelExporterModule;
export { buildReportExcelWorkbook };
export { exportReportWorkbook };
export { exportReportTable };