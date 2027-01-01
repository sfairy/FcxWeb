// any-boundary: restored decompiled module surface
import * as regeneratorRuntime from "regenerator-runtime/runtime";
import * as asyncToGenerator from "@babel/runtime/helpers/asyncToGenerator";
import createForOfIteratorHelper from "@babel/runtime/helpers/esm/createForOfIteratorHelper"; // Recovered webpack module 9374 from chunk-2d0e506d.
// Extracted shared module 9374
import toConsumableArray from "@babel/runtime/helpers/esm/toConsumableArray";
import typeofValue from "@babel/runtime/helpers/esm/typeof";
import * as spreadsheetFormulaEngine from "@/utils/modules/SpreadsheetFormulaEngine";
import * as chartRenderer from "@/utils/modules/ChartRenderer";
import * as echartsModule from "echarts";
import exceljsModule from "exceljs";
var  reportExcelExporterModule: any = {
  exportReportTable: exportReportTable,
  exportReportWorkbook: exportReportWorkbook
};
var  resultRecord: any = {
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
function resolveValue(itemValue?: any) {
  return null == itemValue ? "" : "object" === typeofValue(itemValue) ? itemValue instanceof Date ? itemValue : JSON.stringify(itemValue) : itemValue;
}
function stringResult(currentValue?: any) {
  return String(currentValue || "custom-report").replace(/[\\/:*?"<>|]/g, "-").replace(/\s+/g, " ").trim() || "custom-report";
}
function maxResult(reduceValue?: any) {
  var  reduceValueSecondary: any = reduceValue.reduce(function(accumulator?: any, currentItem?: any) {
    return Math.max(accumulator, currentItem.length);
  }, 0);
  return Array.from({
    length: reduceValueSecondary
  }, function(fieldValue?: any, itemIndex?: any) {
    var  reduceValueTertiary: any = reduceValue.reduce(function(accumulatorSecondary?: any, currentItemSecondary?: any) {
      var itemIndexValue: any = currentItemSecondary[itemIndex];
      return Math.max(accumulatorSecondary, String(null == itemIndexValue ? "" : itemIndexValue).length);
    }, 10);
    return {
      width: Math.min(Math.max(reduceValueTertiary + 2, 10), 48)
    };
  });
}
function numberResult(rgbValue?: any) {
  var  selectedValue: any = rgbValue && "object" === typeofValue(rgbValue) ? rgbValue.rgb : rgbValue;
  if (selectedValue && "string" == typeof selectedValue) {
    var  normalizedText: any = selectedValue.trim();
    if (/^rgb\(/i.test(normalizedText)) {
      var  matchValue: any = normalizedText.match(/\d+/g);
      if (!matchValue || matchValue.length < 3) return;
      return "FF".concat(matchValue.slice(0, 3).map(function(entryItem?: any) {
        return Number(entryItem).toString(16).padStart(2, "0");
      }).join("").toUpperCase());
    }
    var  normalizedTextSecondary: any = normalizedText.replace(/^#/, "");
    if (/^[\da-f]{6}([\da-f]{2})?$/i.test(normalizedTextSecondary)) return (normalizedTextSecondary.length === 6 ? "FF".concat(normalizedTextSecondary) : normalizedTextSecondary).toUpperCase();
  }
}
function createResult(stylesValue?: any, entryValue?: any) {
  if (null == entryValue) return {};
  if ("string" != typeof entryValue) return entryValue;
  var  selectedValueSecondary: any = stylesValue.styles || {};
  return selectedValueSecondary[entryValue] || selectedValueSecondary[Number(entryValue)] || {};
}
function resolveValueSecondary(sValue?: any) {
  if (sValue && sValue.s && resultRecord[sValue.s]) {
    var  styleRecord: any = {
        style: resultRecord[sValue.s]
      }, 
      computedValue: any = numberResult(sValue.cl);
    return computedValue && (styleRecord.color = {
      argb: computedValue
    }), styleRecord;
  }
}
function keysResult(dataValue?: any, optionValue?: any) {
  var  computedValueSecondary: any = createResult(dataValue, optionValue), 
    resultRecordSecondary: any = {}, 
    computedValueTertiary: any = numberResult(computedValueSecondary.cl), 
    computedValueQuaternary: any = numberResult(computedValueSecondary.bg);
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
  var  computedValueQuinary: any = function(tValue?: any) {
    if (tValue) {
      var topRecord: any = {
        top: resolveValueSecondary(tValue.t),
        right: resolveValueSecondary(tValue.r),
        bottom: resolveValueSecondary(tValue.b),
        left: resolveValueSecondary(tValue.l)
      };
      return Object.keys(topRecord).some(function(entryItemSecondary?: any) {
        return topRecord[entryItemSecondary];
      }) ? topRecord : void 0;
    }
  }(computedValueSecondary.bd);
  computedValueQuinary && (resultRecordSecondary.border = computedValueQuinary);
  var memberValue: any = ({ 1: "left", 2: "center", 3: "right" } as Record<string, any>)[computedValueSecondary.ht], 
    memberValueSecondary: any = ({ 1: "top", 2: "middle", 3: "bottom" } as Record<string, any>)[computedValueSecondary.vt];
  return (memberValue || memberValueSecondary || computedValueSecondary.tb === 3 || computedValueSecondary.stf === 1 || computedValueSecondary.tr) && (resultRecordSecondary.alignment = {
    horizontal: memberValue,
    vertical: memberValueSecondary,
    wrapText: computedValueSecondary.tb === 3,
    shrinkToFit: computedValueSecondary.stf === 1,
    textRotation: computedValueSecondary.tr && Number(computedValueSecondary.tr.a) ? Number(computedValueSecondary.tr.a) : void 0
  }), computedValueSecondary.n && computedValueSecondary.n.pattern && (resultRecordSecondary.numFmt = computedValueSecondary.n.pattern), resultRecordSecondary;
}
function resolveValueTertiary(fontValue?: any, inputValue?: any, resultValue?: any) {
  var  computedValueSenary: any = keysResult(inputValue, resultValue);
  computedValueSenary.font && (fontValue.font = computedValueSenary.font);
  computedValueSenary.fill && (fontValue.fill = computedValueSenary.fill);
  computedValueSenary.border && (fontValue.border = computedValueSenary.border);
  computedValueSenary.alignment && (fontValue.alignment = computedValueSenary.alignment);
  computedValueSenary.numFmt && (fontValue.numFmt = computedValueSenary.numFmt);
}
function resolveValueQuaternary(nValue?: any) {
  var  selectedValueTertiary: any = nValue && nValue.n && nValue.n.pattern;
  return selectedValueTertiary && /[ymdhHs]/i.test(selectedValueTertiary) ? selectedValueTertiary : "yyyy-mm-dd hh:mm:ss";
}
function isNaNResult(fValue?: any, cellValue?: any, nValueSecondary?: any) {
  if (!fValue) return "";
  if ("string" == typeof fValue.f && fValue.f) {
    var  computedValueSeptenary: any = function(vValue?: any) {
      if (Object.prototype.hasOwnProperty.call(vValue || {}, "v")) return /^#(?:DIV\/0!|N\/A|NAME\?|NULL!|NUM!|REF!|VALUE!)$/.test(vValue.v) ? {
        error: vValue.v
      } : resolveValue(vValue.v);
    }(fValue);
    if (/\b(TAG|TAGTIME|DELTA)\s*\(/i.test(fValue.f)) return void 0 === computedValueSeptenary ? resolveValue(fValue.v) : computedValueSeptenary;
    var  formulaRecord: any = {
      formula: "=" === fValue.f.charAt(0) ? fValue.f.slice(1) : fValue.f
    };
    return void 0 !== computedValueSeptenary && (formulaRecord.result = computedValueSeptenary), formulaRecord;
  }
  var  selectedValueQuaternary: any = Object.prototype.hasOwnProperty.call(fValue, "v") ? fValue.v : function(vValueSecondary?: any) {
    return vValueSecondary ? "string" == typeof vValueSecondary.v ? vValueSecondary.v : vValueSecondary.p && vValueSecondary.p.body && "string" == typeof vValueSecondary.p.body.dataStream ? vValueSecondary.p.body.dataStream.replace(/\r\n$/, "") : "" : "";
  }(fValue);
  selectedValueQuaternary = resolveValue(selectedValueQuaternary);
  var  selectedValueQuinary: any = nValueSecondary && nValueSecondary.n && String(nValueSecondary.n.pattern || "").replace(/"[^"]*"|\[[^\]]*\]|\\./g, "");
  if (spreadsheetFormulaEngine.isBuiltinFormulaSuffix(cellValue) || "string" == typeof selectedValueQuaternary && /[ymdhs]/i.test(selectedValueQuinary || "")) {
    var computedValueOctonary: any = function(getTimeValue?: any) {
      if (getTimeValue instanceof Date && !Number.isNaN(getTimeValue.getTime())) return getTimeValue;
      if ("string" != typeof getTimeValue && "number" != typeof getTimeValue) return null;
      var dateValue: any = new Date(getTimeValue);
      return Number.isNaN(dateValue.getTime()) ? null : dateValue;
    }(selectedValueQuaternary);
    if (computedValueOctonary) return computedValueOctonary;
  }
  return selectedValueQuaternary;
}
function keysResultSecondary(cellDataValue?: any) {
  return Object.keys(cellDataValue.cellData || {}).reduce(function(accumulatorTertiary?: any, currentItemTertiary?: any) {
    return Math.max(accumulatorTertiary, Number(currentItemTertiary));
  }, -1);
}
function keysResultTertiary(cellDataValueSecondary?: any) {
  return Object.keys(cellDataValueSecondary.cellData || {}).reduce(function(accumulatorQuaternary?: any, currentItemQuaternary?: any) {
    return Object.keys(cellDataValueSecondary.cellData[currentItemQuaternary] || {}).reduce(function(accumulatorQuinary?: any, currentItemQuinary?: any) {
      return Math.max(accumulatorQuinary, Number(currentItemQuinary));
    }, accumulatorQuaternary);
  }, -1);
}
function keysResultQuaternary(rowValue?: any) {
  return Object.keys(rowValue || {}).reduce(function(accumulatorSenary?: any, currentItemSenary?: any) {
    return Math.max(accumulatorSenary, Number(currentItemSenary));
  }, -1);
}
function maxResultSecondary(mergeDataValue?: any) {
  return (mergeDataValue.mergeData || []).reduce(function(accumulatorSeptenary?: any, currentItemSeptenary?: any) {
    return Math.max(accumulatorSeptenary, Number(currentItemSeptenary.endRow));
  }, -1);
}
function maxResultTertiary(mergeDataValueSecondary?: any) {
  return (mergeDataValueSecondary.mergeData || []).reduce(function(accumulatorOctonary?: any, currentItemOctonary?: any) {
    return Math.max(accumulatorOctonary, Number(currentItemOctonary.endColumn));
  }, -1);
}
function numberResultSecondary(workbookValue?: any, payloadValue?: any, fieldValueSecondary?: any, fieldValueTertiary?: any) {
  var selectedValueSenary: any = workbookValue && workbookValue.workbook && workbookValue.workbook.sheets ? workbookValue.workbook.sheets[payloadValue] : null, 
    findValue: any = (workbookValue && workbookValue.bindings && workbookValue.bindings.fields || []).find(function(entryItemTertiary?: any) {
      return Number(entryItemTertiary.column) === fieldValueTertiary;
    }), 
    selectedValueSeptenary: any = selectedValueSenary && selectedValueSenary.cellData && selectedValueSenary.cellData[fieldValueSecondary] || {}, 
    selectedValueOctonary: any = selectedValueSeptenary[fieldValueTertiary] || selectedValueSeptenary[String(fieldValueTertiary)];
  return spreadsheetFormulaEngine.formatCellDisplayValue(selectedValueOctonary) || findValue && (findValue.field || findValue.name || findValue.key) || "";
}
function isFiniteResult(bindingsValue?: any) {
  var numericValue: any = Number(bindingsValue && bindingsValue.bindings && bindingsValue.bindings.detailRow);
  return Number.isFinite(numericValue) ? Math.max(Math.floor(numericValue), 0) : 2;
}
function formattedText(recordItem?: any, fieldValueQuaternary?: any) {
  var selectedValueNonary: any = void 0 === recordItem.value || null === recordItem.value ? "" : String(recordItem.value), 
    selectedValueDenary: any = "" !== selectedValueNonary && Number.isFinite(Number(selectedValueNonary)) ? String(Number(selectedValueNonary)) : "\"".concat(selectedValueNonary.replace(/"/g, "\"\""), "\"");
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
function resolveValueQuinary(styleValue?: any) {
  var  resultRecordTertiary: any = {}, 
    entityRecord: any = {
      name: "Arial",
      size: 11
    }, 
    computedValueNonary: any = numberResult({
      rgb: styleValue.style && styleValue.style.color ? styleValue.style.color : ""
    });
  computedValueNonary && (entityRecord.color = {
    argb: computedValueNonary
  });
  styleValue.style && styleValue.style.bold && (entityRecord.bold = true);
  styleValue.style && styleValue.style.italic && (entityRecord.italic = true);
  resultRecordTertiary.font = entityRecord;
  var  computedValueDenary: any = numberResult({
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
function resolveValueSenary(fieldValueQuinary?: any, conditionalRulesValue?: any, lengthValue?: any, fieldValueSenary?: any) {
  var  derivedList: any = (Array.isArray(conditionalRulesValue && conditionalRulesValue.conditionalRules) ? conditionalRulesValue.conditionalRules : []).filter(function(entryItemQuaternary?: any) {
    return entryItemQuaternary && entryItemQuaternary.field && entryItemQuaternary.style;
  });
  if (derivedList.length) {
    var  selectedValueAuxiliary: any = conditionalRulesValue.bindings && conditionalRulesValue.bindings.fields || [], 
      valueMap: any = new Map();
    if (selectedValueAuxiliary.forEach(function(entryItemQuinary?: any) {
      var  selectedValueAlternate: any = entryItemQuinary && (entryItemQuinary.field || entryItemQuinary.name || entryItemQuinary.key), 
        numericValueQuaternary: any = Number(entryItemQuinary && entryItemQuinary.column);
      selectedValueAlternate && numericValueQuaternary >= 0 && !valueMap.has(selectedValueAlternate) && valueMap.set(selectedValueAlternate, numericValueQuaternary);
    }), valueMap.size) {
      for (var  computedValueAuxiliary: any = isFiniteResult(conditionalRulesValue), maxValue = Math.max(Array.isArray(lengthValue) ? lengthValue.length : 0, 1), numericValueSecondary = 1, handleAction = function() {
          var numericValue3Value: any = objectKeys[numericValueTertiary], 
            selectedValueBackup: any = conditionalRulesValue.workbook && conditionalRulesValue.workbook.sheets ? conditionalRulesValue.workbook.sheets[numericValue3Value] : null, 
            numericValue3ValueValue: any = fieldValueSenary[numericValue3Value];
          if (!selectedValueBackup || !numericValue3ValueValue || !spreadsheetFormulaEngine.getCellDataByAddress(selectedValueBackup, conditionalRulesValue)) return 1;
          var combinedText: any = computedValueAuxiliary + maxValue;
          derivedList.forEach(function(entryItemSenary?: any) {
            var getValue: any = valueMap.get(entryItemSenary.field);
            if (void 0 !== getValue) {
              var computedValueAlternate: any = function(fieldValueSeptenary?: any) {
                for (var textValue: any = "", combinedTextSecondary = Math.floor(Number(fieldValueSeptenary)) + 1; combinedTextSecondary > 0;) {
                  var computedValueBackup: any = (combinedTextSecondary - 1) % 26;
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
              } catch (localValue: any) {}
            }
          });
        }, numericValueTertiary = 0, objectKeys = Object.keys(fieldValueSenary); numericValueTertiary < objectKeys.length; numericValueTertiary++) handleAction();
    }
  }
}
function stringResultSecondary(worksheetsValue?: any, fieldValueOctonary?: any, printValue?: any, fieldValueNonary?: any, recordData?: any, ..._extraArgs: any[]) {
  for (var  selectedValueCached: any = String(recordData.name || fieldValueNonary).replace(/[\\/*?:[\]]/g, "-").replace(/^'+|'+$/g, "").slice(0, 31) || "Report", currentValueSecondary = selectedValueCached, numericValueQuinary = 1; worksheetsValue.worksheets.some(function(entryItemSeptenary?: any) {
    return entryItemSeptenary.name.toLowerCase() === currentValueSecondary.toLowerCase();
  });) {
    var  derivedListSecondary: any = " (".concat(String(numericValueQuinary++), ")");
    currentValueSecondary = "".concat(selectedValueCached.slice(0, 31 - derivedListSecondary.length)).concat(derivedListSecondary);
  }
  var  addWorksheetValue: any = worksheetsValue.addWorksheet(currentValueSecondary, {
      state: recordData.hidden === 1 ? "hidden" : "visible"
    }), 
    computedValueCached: any = function(rowDataValue?: any) {
      return {
        row: Math.max(keysResultSecondary(rowDataValue), keysResultQuaternary(rowDataValue.rowData), maxResultSecondary(rowDataValue)),
        column: Math.max(keysResultTertiary(rowDataValue), keysResultQuaternary(rowDataValue.columnData), maxResultTertiary(rowDataValue))
      };
    }(recordData), 
    computedValueCandidate: any = isFiniteResult(printValue);
  void function(getRowValue?: any, itemIndexSecondary?: any, itemIndexTertiary?: any, itemIndexQuaternary?: any, ..._extraArgs: any[]) {
    var  selectedValueCompact: any = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : {}, 
      selectedValueComputed: any = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : 2;
    new Set(([] as any[]).concat(toConsumableArray(Object.keys(itemIndexTertiary.rowData || {})), toConsumableArray(Array.from({
      length: itemIndexQuaternary.row + 1
    }, function(fieldValueDenary?: any, itemIndexQuinary?: any) {
      return String(itemIndexQuinary);
    })))).forEach(function(entryItemOctonary?: any) {
      var  numericValueDenary: any = Number(entryItemOctonary), 
        selectedValueCurrent: any = (itemIndexTertiary.rowData || {})[entryItemOctonary] || {}, 
        getRowValueSecondary: any = getRowValue.getRow(numericValueDenary + 1);
      getRowValueSecondary.height = 0.75 * Number(void 0 !== selectedValueCurrent.h ? selectedValueCurrent.h : itemIndexTertiary.defaultRowHeight || 28);
      selectedValueCurrent.hd === 1 && (getRowValueSecondary.hidden = true);
      void 0 !== selectedValueCurrent.s && resolveValueTertiary(getRowValueSecondary, itemIndexSecondary, selectedValueCurrent.s);
    });
    for (var  numericValueOctonary: any = 0; numericValueOctonary <= itemIndexQuaternary.column; numericValueOctonary += 1) {
      var  selectedValueContextual: any = (itemIndexTertiary.columnData || {})[numericValueOctonary] || (itemIndexTertiary.columnData || {})[String(numericValueOctonary)] || {}, 
        getColumnValue: any = getRowValue.getColumn(numericValueOctonary + 1), 
        numericValueNonary: any = Number(selectedValueContextual.w || itemIndexTertiary.defaultColumnWidth || 88);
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
      paperSize: ({ Letter: 1, A2: 66, A3: 8, A4: 9, A5: 11, A6: 70 } as Record<string, any>)[selectedValueCompact.paperSize] || 9,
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
    var  floorValue: any = Math.floor(Number(selectedValueCompact.rowsPerPage) || 0);
    if (floorValue > 0 && itemIndexQuaternary.row >= selectedValueComputed) {
      for (var  computedValueCompact: any = selectedValueComputed + floorValue - 1; computedValueCompact < itemIndexQuaternary.row; computedValueCompact += floorValue) getRowValue.getRow(computedValueCompact + 1).addPageBreak();
    }
  }(addWorksheetValue, fieldValueOctonary, recordData, computedValueCached, printValue.print || {}, computedValueCandidate);
  for (var  numericValueSenary: any = 0; numericValueSenary <= computedValueCached.row; numericValueSenary += 1) {
    var  selectedValueCandidate: any = recordData.rowData && (recordData.rowData[numericValueSenary] || recordData.rowData[String(numericValueSenary)]);
    selectedValueCandidate && selectedValueCandidate.hd === 1 && (addWorksheetValue.getRow(numericValueSenary + 1).hidden = true);
    for (var  numericValueSeptenary: any = 0; numericValueSeptenary <= computedValueCached.column; numericValueSeptenary += 1) {
      var  selectedValueCaptured: any = recordData.cellData[numericValueSenary] || {}, 
        selectedValueCombined: any = selectedValueCaptured[numericValueSeptenary] || selectedValueCaptured[String(numericValueSeptenary)];
      if (selectedValueCombined) {
        var  computedValueCaptured: any = createResult(fieldValueOctonary, selectedValueCombined.s), 
          computedValueCombined: any = numberResultSecondary(printValue, fieldValueNonary, numericValueSenary >= computedValueCandidate ? computedValueCandidate : numericValueSenary, numericValueSeptenary), 
          getCellValue: any = addWorksheetValue.getCell(numericValueSenary + 1, numericValueSeptenary + 1);
        getCellValue.value = isNaNResult(selectedValueCombined, computedValueCombined, computedValueCaptured);
        resolveValueTertiary(getCellValue, fieldValueOctonary, selectedValueCombined.s);
        spreadsheetFormulaEngine.isBuiltinFormulaSuffix(computedValueCombined) && !getCellValue.numFmt && (getCellValue.numFmt = resolveValueQuaternary(computedValueCaptured));
      }
    }
  }
  return (recordData.mergeData || []).forEach(function(entryItemNonary?: any) {
    var  combinedTextTertiary: any = Number(entryItemNonary.startRow) + 1, 
      combinedTextQuaternary: any = Number(entryItemNonary.startColumn) + 1, 
      combinedTextQuinary: any = Number(entryItemNonary.endRow) + 1, 
      combinedTextSenary: any = Number(entryItemNonary.endColumn) + 1;
    combinedTextTertiary > 0 && combinedTextQuaternary > 0 && combinedTextQuinary >= combinedTextTertiary && combinedTextSenary >= combinedTextQuaternary && addWorksheetValue.mergeCells(combinedTextTertiary, combinedTextQuaternary, combinedTextQuinary, combinedTextSenary);
  }), addWorksheetValue;
}
function resolveValueSeptenary(this: any, fieldValueAuxiliary?: any, ..._extraArgs: any[]) {
  return aResult.apply(this, arguments as any);
}
var  aResult: any = asyncToGenerator.a(regeneratorRuntime.a().mark(function resolveValueAuxiliary(fieldValueAlternate?: any) {
    return regeneratorRuntime.a().wrap(function(prevValue?: any) {
      for (;;) switch (prevValue.prev = prevValue.next) {
        case 0:
          if ("undefined" != typeof document) {
            prevValue.next = 2;
            break;
          }
          return prevValue.abrupt("return", null);
        case 2:
          return prevValue.abrupt("return", new Promise(function(fieldValueBackup?: any) {
            var imageInstance: any = new window.Image();
            imageInstance.onload = function() {
              return fieldValueBackup({
                width: imageInstance.naturalWidth || 0,
                height: imageInstance.naturalHeight || 0
              });
            };
            imageInstance.onerror = function() {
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
function resolveValueOctonary(this: any, fieldValueCached?: any, fieldValueCandidate?: any, fieldValueCaptured?: any, fieldValueCombined?: any, fieldValueCompact?: any, ..._extraArgs: any[]) {
  return aResultSecondary.apply(this, arguments as any);
}
var  aResultSecondary: any = asyncToGenerator.a(regeneratorRuntime.a().mark(function resolveValueAlternate(addImageValue?: any, itemIndexSenary?: any, itemIndexSeptenary?: any, itemIndexOctonary?: any, itemIndexNonary?: any) {
    var currentValueTertiary: any, currentValueQuaternary: any, currentValueQuinary: any, currentValueSenary: any, currentValueSeptenary: any, currentValueOctonary: any, currentValueNonary: any, currentValueDenary: any, currentValueAuxiliary: any, currentValueAlternate: any, currentValueBackup: any, currentValueCached: any, currentValueCandidate: any, currentValueCaptured: any;
    return regeneratorRuntime.a().wrap(function(iteratorState?: any) {
      for (;;) switch (iteratorState.prev = iteratorState.next) {
        case 0:
          currentValueTertiary = Array.isArray(itemIndexSeptenary && itemIndexSeptenary.images) ? itemIndexSeptenary.images : [];
          currentValueQuaternary = Array.isArray(itemIndexSeptenary.workbook && itemIndexSeptenary.workbook.sheetOrder) && itemIndexSeptenary.workbook.sheetOrder.length ? itemIndexSeptenary.workbook.sheetOrder[0] : Object.keys(itemIndexNonary)[0];
          currentValueQuinary = createForOfIteratorHelper(currentValueTertiary);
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
function resolveValueNonary(this: any, fieldValueComputed?: any, fieldValueContextual?: any, fieldValueCurrent?: any, fieldValueDerived?: any, fieldValueDetailed?: any, ..._extraArgs: any[]) {
  return aResultTertiary.apply(this, arguments as any);
}
var  aResultTertiary: any = asyncToGenerator.a(regeneratorRuntime.a().mark(function resolveValueBackup(addImageValueSecondary?: any, itemIndexDenary?: any, itemIndexAuxiliary?: any, itemIndexAlternate?: any, itemIndexBackup?: any) {
    var currentValueCombined: any, currentValueCompact: any, currentValueComputed: any, currentValueContextual: any, currentValueCurrent: any, currentValueDerived: any, currentValueDetailed: any, currentValueEffective: any, currentValueExpanded: any, currentValueExtended: any, currentValueFallback: any, currentValueFiltered: any, currentValueGrouped: any, currentValueHandled: any, currentValueIncoming: any, currentValueIndexed: any;
    return regeneratorRuntime.a().wrap(function(iteratorStateSecondary?: any) {
      for (;;) switch (iteratorStateSecondary.prev = iteratorStateSecondary.next) {
        case 0:
          if ((currentValueCombined = Array.isArray(itemIndexAuxiliary && itemIndexAuxiliary.charts) ? itemIndexAuxiliary.charts : []).length && "undefined" != typeof document) {
            iteratorStateSecondary.next = 3;
            break;
          }
          return iteratorStateSecondary.abrupt("return");
        case 3:
          return iteratorStateSecondary.next = 5, Promise.resolve().then(function() {
            return echartsModule;
          });
        case 5:
          currentValueCompact = iteratorStateSecondary.sent;
          currentValueComputed = currentValueCompact.default || currentValueCompact;
          currentValueContextual = itemIndexAuxiliary.bindings && itemIndexAuxiliary.bindings.fields || [];
          currentValueCurrent = Array.isArray(itemIndexDenary.sheetOrder) && itemIndexDenary.sheetOrder.length ? itemIndexDenary.sheetOrder : Object.keys(itemIndexDenary.sheets || {});
          currentValueDerived = currentValueCurrent[0];
          currentValueDetailed = createForOfIteratorHelper(currentValueCombined);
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
function resolveValueDenary(this: any, fieldValueEffective?: any, fieldValueExpanded?: any, ..._extraArgs: any[]) {
  return aResultQuaternary.apply(this, arguments as any);
}
var  aResultQuaternary: any = asyncToGenerator.a(regeneratorRuntime.a().mark(function resolveValueCached(xlsxValue?: any, itemIndexCached?: any) {
    var currentValueJoined: any, currentValueKeyed: any, currentValueLinked: any, currentValueLocal: any;
    return regeneratorRuntime.a().wrap(function(iteratorStateTertiary?: any) {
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
          window.setTimeout(function() {
            return window.URL.revokeObjectURL(currentValueLinked);
          }, 0);
        case 12:
        case "end":
          return iteratorStateTertiary.stop();
      }
    }, resolveValueCached);
  }));
function buildReportExcelWorkbook(this: any, fieldValueExtended?: any, ..._extraArgs: any[]) {
  return aResultQuinary.apply(this, arguments as any);
}
var  aResultQuinary: any = asyncToGenerator.a(regeneratorRuntime.a().mark(function resolveValueCandidate(fieldValueFallback?: any, ..._extraArgs: any[]) {
    var currentValueMapped: any,
      currentValueMerged: any,
      currentValueNested: any,
      currentValueNormalized,
      currentValueOrdered,
      currentValueOutgoing: any,
      currentValuePending: any,
      currentValuePreferred: any, 
      currentValuePrepared: any = arguments;
    return regeneratorRuntime.a().wrap(function(iteratorStateQuaternary?: any) {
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
          return iteratorStateQuaternary.next = 9, Promise.resolve().then(function() {
            return exceljsModule;
          });
        case 9:
          iteratorStateQuaternary.t0 = iteratorStateQuaternary.sent;
        case 10:
          if (currentValueNormalized = iteratorStateQuaternary.t0, currentValueOrdered = currentValueNormalized.default || currentValueNormalized, currentValueOutgoing = new currentValueOrdered.Workbook(), currentValuePending = spreadsheetFormulaEngine.getSheetIdList(currentValueNested), currentValuePreferred = {}, currentValuePending.forEach(function(entryItemDenary?: any) {
            var item10Value: any = currentValueNested.sheets[entryItemDenary];
            item10Value && (currentValuePreferred[entryItemDenary] = stringResultSecondary(currentValueOutgoing, currentValueNested, fieldValueFallback, entryItemDenary, item10Value));
          }), currentValueOutgoing.worksheets.length) {
            iteratorStateQuaternary.next = 18;
            break;
          }
          throw new Error("报表没有可导出的工作表");
        case 18:
          return currentValueOutgoing.worksheets.every(function(entryItemAuxiliary?: any) {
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
function exportReportWorkbook(this: any, fieldValueFiltered?: any, fieldValueGrouped?: any, ..._extraArgs: any[]) {
  return aResultSenary.apply(this, arguments as any);
}
var  aResultSenary: any = asyncToGenerator.a(regeneratorRuntime.a().mark(function resolveValueCaptured(fieldValueHandled?: any, itemIndexCandidate?: any, ..._extraArgs: any[]) {
    var currentValuePrimary,
      currentValueQueued, 
      currentValueReceived: any = arguments;
    return regeneratorRuntime.a().wrap(function(iteratorStateQuinary?: any) {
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
function exportReportTable(this: any, fieldValueIncoming?: any, ..._extraArgs: any[]) {
  return aResultSeptenary.apply(this, arguments as any);
}
var  aResultSeptenary: any = asyncToGenerator.a(regeneratorRuntime.a().mark(function resolveValueCombined(fieldValueIndexed?: any, ..._extraArgs: any[]) {
    var currentValueResolved: any,
      currentValueSelected: any,
      currentValueShared: any,
      currentValueSource: any,
      currentValueStaged: any,
      currentValueTarget, 
      currentValueTemporary: any = arguments;
    return regeneratorRuntime.a().wrap(function(iteratorStateSenary?: any) {
      for (;;) switch (iteratorStateSenary.prev = iteratorStateSenary.next) {
        case 0:
          return currentValueResolved = currentValueTemporary.length > 1 && void 0 !== currentValueTemporary[1] ? currentValueTemporary[1] : [], iteratorStateSenary.next = 3, Promise.resolve().then(function() {
            return exceljsModule;
          });
        case 3:
          return currentValueSelected = iteratorStateSenary.sent, currentValueShared = currentValueSelected.default || currentValueSelected, currentValueSource = new currentValueShared.Workbook(), currentValueStaged = currentValueSource.addWorksheet("Report"), (currentValueTarget = Array.isArray(currentValueResolved) ? currentValueResolved : []).forEach(function(entryItemAlternate?: any) {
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
          }), currentValueStaged.eachRow(function(eachCellValue?: any) {
            eachCellValue.eachCell(function(borderValue?: any) {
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