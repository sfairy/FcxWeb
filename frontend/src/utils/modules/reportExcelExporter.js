import createForOfIteratorHelper from "@babel/runtime/helpers/esm/createForOfIteratorHelper"; // Recovered webpack module 9374 from chunk-2d0e506d.
// Extracted shared module 9374
import * as regeneratorRuntime from "@/utils/runtime/regeneratorRuntime";
import * as asyncToGenerator from "@/utils/runtime/asyncToGenerator";
import toConsumableArray from "@babel/runtime/helpers/esm/toConsumableArray";
import typeofValue from "@babel/runtime/helpers/esm/typeof";
import * as spreadsheetFormulaEngine from "@/utils/modules/spreadsheetFormulaEngine";
import * as chartRenderer from "@/utils/modules/chartRenderer";
import * as echartsModule from "@/constants/modules/echarts";
import * as exceljsModule from "@/constants/modules/exceljs";
var reportExcelExporterModule = {
  exportReportTable: exportReportTable2,
  exportReportWorkbook: exportReportWorkbook2
};
var resultRecord = {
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
function resolveValue(itemValue) {
  return null == itemValue ? "" : "object" === typeofValue(itemValue) ? itemValue instanceof Date ? itemValue : JSON.stringify(itemValue) : itemValue;
}
function stringResult(currentValue) {
  return String(currentValue || "custom-report").replace(/[\\/:*?"<>|]/g, "-").replace(/\s+/g, " ").trim() || "custom-report";
}
function maxResult(reduceValue) {
  var reduceValue2 = reduceValue.reduce(function (accumulator, currentItem) {
    return Math.max(accumulator, currentItem.length);
  }, 0);
  return Array.from({
    length: reduceValue2
  }, function (fieldValue, itemIndex) {
    var reduceValue3 = reduceValue.reduce(function (accumulator2, currentItem2) {
      var itemIndexValue = currentItem2[itemIndex];
      return Math.max(accumulator2, String(null == itemIndexValue ? "" : itemIndexValue).length);
    }, 10);
    return {
      width: Math.min(Math.max(reduceValue3 + 2, 10), 48)
    };
  });
}
function numberResult(rgbValue) {
  var selectedValue = rgbValue && "object" === typeofValue(rgbValue) ? rgbValue.rgb : rgbValue;
  if (selectedValue && "string" == typeof selectedValue) {
    var normalizedText = selectedValue.trim();
    if (/^rgb\(/i.test(normalizedText)) {
      var matchValue = normalizedText.match(/\d+/g);
      if (!matchValue || matchValue.length < 3) return;
      return "FF".concat(matchValue.slice(0, 3).map(function (item) {
        return Number(item).toString(16).padStart(2, "0");
      }).join("").toUpperCase());
    }
    var normalizedText2 = normalizedText.replace(/^#/, "");
    if (/^[\da-f]{6}([\da-f]{2})?$/i.test(normalizedText2)) return (normalizedText2.length === 6 ? "FF".concat(normalizedText2) : normalizedText2).toUpperCase();
  }
}
function createResult(stylesValue, entryValue) {
  if (null == entryValue) return {};
  if ("string" != typeof entryValue) return entryValue;
  var selectedValue2 = stylesValue.styles || {};
  return selectedValue2[entryValue] || selectedValue2[Number(entryValue)] || {};
}
function resolveValue2(sValue) {
  if (sValue && sValue.s && resultRecord[sValue.s]) {
    var styleRecord = {
        style: resultRecord[sValue.s]
      },
      computedValue = numberResult(sValue.cl);
    return computedValue && (styleRecord.color = {
      argb: computedValue
    }), styleRecord;
  }
}
function keysResult(dataValue, optionValue) {
  var computedValue2 = createResult(dataValue, optionValue),
    resultRecord2 = {},
    computedValue3 = numberResult(computedValue2.cl),
    computedValue4 = numberResult(computedValue2.bg);
  (computedValue2.ff || computedValue2.eastAsiaFontFamily || computedValue2.fs || computedValue2.bl || computedValue2.it || computedValue2.ul || computedValue2.st || computedValue3) && (resultRecord2.font = {
    name: computedValue2.ff || computedValue2.eastAsiaFontFamily || "Arial",
    size: Number(computedValue2.fs) || 11,
    bold: computedValue2.bl === 1,
    italic: computedValue2.it === 1,
    underline: computedValue2.ul && computedValue2.ul.s === 1 ? "single" : void 0,
    strike: computedValue2.st && computedValue2.st.s === 1,
    color: computedValue3 ? {
      argb: computedValue3
    } : void 0
  });
  computedValue4 && (resultRecord2.fill = {
    type: "pattern",
    pattern: "solid",
    fgColor: {
      argb: computedValue4
    }
  });
  var computedValue5 = function (tValue) {
    if (tValue) {
      var topRecord = {
        top: resolveValue2(tValue.t),
        right: resolveValue2(tValue.r),
        bottom: resolveValue2(tValue.b),
        left: resolveValue2(tValue.l)
      };
      return Object.keys(topRecord).some(function (item2) {
        return topRecord[item2];
      }) ? topRecord : void 0;
    }
  }(computedValue2.bd);
  computedValue5 && (resultRecord2.border = computedValue5);
  var memberValue = {
      1: "left",
      2: "center",
      3: "right"
    }[computedValue2.ht],
    memberValue2 = {
      1: "top",
      2: "middle",
      3: "bottom"
    }[computedValue2.vt];
  return (memberValue || memberValue2 || computedValue2.tb === 3 || computedValue2.stf === 1 || computedValue2.tr) && (resultRecord2.alignment = {
    horizontal: memberValue,
    vertical: memberValue2,
    wrapText: computedValue2.tb === 3,
    shrinkToFit: computedValue2.stf === 1,
    textRotation: computedValue2.tr && Number(computedValue2.tr.a) ? Number(computedValue2.tr.a) : void 0
  }), computedValue2.n && computedValue2.n.pattern && (resultRecord2.numFmt = computedValue2.n.pattern), resultRecord2;
}
function resolveValue3(fontValue, inputValue, resultValue) {
  var computedValue6 = keysResult(inputValue, resultValue);
  computedValue6.font && (fontValue.font = computedValue6.font);
  computedValue6.fill && (fontValue.fill = computedValue6.fill);
  computedValue6.border && (fontValue.border = computedValue6.border);
  computedValue6.alignment && (fontValue.alignment = computedValue6.alignment);
  computedValue6.numFmt && (fontValue.numFmt = computedValue6.numFmt);
}
function resolveValue4(nValue) {
  var selectedValue3 = nValue && nValue.n && nValue.n.pattern;
  return selectedValue3 && /[ymdhHs]/i.test(selectedValue3) ? selectedValue3 : "yyyy-mm-dd hh:mm:ss";
}
function isNaNResult(fValue, cellValue, nValue2) {
  if (!fValue) return "";
  if ("string" == typeof fValue.f && fValue.f) {
    var computedValue7 = function (vValue) {
      if (Object.prototype.hasOwnProperty.call(vValue || {}, "v")) return /^#(?:DIV\/0!|N\/A|NAME\?|NULL!|NUM!|REF!|VALUE!)$/.test(vValue.v) ? {
        error: vValue.v
      } : resolveValue(vValue.v);
    }(fValue);
    if (/\b(TAG|TAGTIME|DELTA)\s*\(/i.test(fValue.f)) return void 0 === computedValue7 ? resolveValue(fValue.v) : computedValue7;
    var formulaRecord = {
      formula: "=" === fValue.f.charAt(0) ? fValue.f.slice(1) : fValue.f
    };
    return void 0 !== computedValue7 && (formulaRecord.result = computedValue7), formulaRecord;
  }
  var selectedValue4 = Object.prototype.hasOwnProperty.call(fValue, "v") ? fValue.v : function (vValue2) {
    return vValue2 ? "string" == typeof vValue2.v ? vValue2.v : vValue2.p && vValue2.p.body && "string" == typeof vValue2.p.body.dataStream ? vValue2.p.body.dataStream.replace(/\r\n$/, "") : "" : "";
  }(fValue);
  selectedValue4 = resolveValue(selectedValue4);
  var selectedValue5 = nValue2 && nValue2.n && String(nValue2.n.pattern || "").replace(/"[^"]*"|\[[^\]]*\]|\\./g, "");
  if (spreadsheetFormulaEngine.isBuiltinFormulaSuffix(cellValue) || "string" == typeof selectedValue4 && /[ymdhs]/i.test(selectedValue5 || "")) {
    var computedValue8 = function (getTimeValue) {
      if (getTimeValue instanceof Date && !Number.isNaN(getTimeValue.getTime())) return getTimeValue;
      if ("string" != typeof getTimeValue && "number" != typeof getTimeValue) return null;
      var dateValue = new Date(getTimeValue);
      return Number.isNaN(dateValue.getTime()) ? null : dateValue;
    }(selectedValue4);
    if (computedValue8) return computedValue8;
  }
  return selectedValue4;
}
function keysResult2(cellDataValue) {
  return Object.keys(cellDataValue.cellData || {}).reduce(function (accumulator3, currentItem3) {
    return Math.max(accumulator3, Number(currentItem3));
  }, -1);
}
function keysResult3(cellDataValue2) {
  return Object.keys(cellDataValue2.cellData || {}).reduce(function (accumulator4, currentItem4) {
    return Object.keys(cellDataValue2.cellData[currentItem4] || {}).reduce(function (accumulator5, currentItem5) {
      return Math.max(accumulator5, Number(currentItem5));
    }, accumulator4);
  }, -1);
}
function keysResult4(rowValue) {
  return Object.keys(rowValue || {}).reduce(function (accumulator6, currentItem6) {
    return Math.max(accumulator6, Number(currentItem6));
  }, -1);
}
function maxResult2(mergeDataValue) {
  return (mergeDataValue.mergeData || []).reduce(function (accumulator7, currentItem7) {
    return Math.max(accumulator7, Number(currentItem7.endRow));
  }, -1);
}
function maxResult3(mergeDataValue2) {
  return (mergeDataValue2.mergeData || []).reduce(function (accumulator8, currentItem8) {
    return Math.max(accumulator8, Number(currentItem8.endColumn));
  }, -1);
}
function numberResult2(workbookValue, payloadValue, valueA, valueB) {
  var selectedValue6 = workbookValue && workbookValue.workbook && workbookValue.workbook.sheets ? workbookValue.workbook.sheets[payloadValue] : null,
    findValue = (workbookValue && workbookValue.bindings && workbookValue.bindings.fields || []).find(function (item3) {
      return Number(item3.column) === valueB;
    }),
    selectedValue7 = selectedValue6 && selectedValue6.cellData && selectedValue6.cellData[valueA] || {},
    selectedValue8 = selectedValue7[valueB] || selectedValue7[String(valueB)];
  return spreadsheetFormulaEngine.formatCellDisplayValue(selectedValue8) || findValue && (findValue.field || findValue.name || findValue.key) || "";
}
function isFiniteResult(bindingsValue) {
  var numericValue = Number(bindingsValue && bindingsValue.bindings && bindingsValue.bindings.detailRow);
  return Number.isFinite(numericValue) ? Math.max(Math.floor(numericValue), 0) : 2;
}
function formattedText(record, valueC) {
  var selectedValue9 = void 0 === record.value || null === record.value ? "" : String(record.value),
    selectedValue10 = "" !== selectedValue9 && Number.isFinite(Number(selectedValue9)) ? String(Number(selectedValue9)) : "\"".concat(selectedValue9.replace(/"/g, "\"\""), "\"");
  switch (record.operator || "eq") {
    case "ne":
      return "".concat(valueC, "<>\"").concat(selectedValue9.replace(/"/g, "\"\""), "\"");
    case "gt":
      return "".concat(valueC, ">").concat(selectedValue10);
    case "gte":
      return "".concat(valueC, ">=").concat(selectedValue10);
    case "lt":
      return "".concat(valueC, "<").concat(selectedValue10);
    case "lte":
      return "".concat(valueC, "<=").concat(selectedValue10);
    case "contains":
      return "ISNUMBER(SEARCH(".concat(selectedValue10, ",").concat(valueC, "))");
    case "empty":
      return "".concat(valueC, "=\"\"");
    case "notEmpty":
      return "".concat(valueC, "<>\"\"");
    default:
      return "".concat(valueC, "=").concat(selectedValue10);
  }
}
function resolveValue5(styleValue) {
  var resultRecord3 = {},
    entityRecord = {
      name: "Arial",
      size: 11
    },
    computedValue9 = numberResult({
      rgb: styleValue.style && styleValue.style.color ? styleValue.style.color : ""
    });
  computedValue9 && (entityRecord.color = {
    argb: computedValue9
  });
  styleValue.style && styleValue.style.bold && (entityRecord.bold = true);
  styleValue.style && styleValue.style.italic && (entityRecord.italic = true);
  resultRecord3.font = entityRecord;
  var computedValue10 = numberResult({
    rgb: styleValue.style && styleValue.style.background ? styleValue.style.background : ""
  });
  return computedValue10 && (resultRecord3.fill = {
    type: "pattern",
    pattern: "solid",
    fgColor: {
      argb: computedValue10
    }
  }), resultRecord3;
}
function resolveValue6(valueD, conditionalRulesValue, lengthValue, valueE) {
  var derivedList = (Array.isArray(conditionalRulesValue && conditionalRulesValue.conditionalRules) ? conditionalRulesValue.conditionalRules : []).filter(function (item4) {
    return item4 && item4.field && item4.style;
  });
  if (derivedList.length) {
    var selectedValue11 = conditionalRulesValue.bindings && conditionalRulesValue.bindings.fields || [],
      valueMap = new Map();
    if (selectedValue11.forEach(function (item5) {
      var selectedValue12 = item5 && (item5.field || item5.name || item5.key),
        numericValue4 = Number(item5 && item5.column);
      selectedValue12 && numericValue4 >= 0 && !valueMap.has(selectedValue12) && valueMap.set(selectedValue12, numericValue4);
    }), valueMap.size) {
      for (var computedValue11 = isFiniteResult(conditionalRulesValue), maxValue = Math.max(Array.isArray(lengthValue) ? lengthValue.length : 0, 1), numericValue2 = 1, handleAction = function () {
          var numericValue3Value = objectKeys[numericValue3],
            selectedValue13 = conditionalRulesValue.workbook && conditionalRulesValue.workbook.sheets ? conditionalRulesValue.workbook.sheets[numericValue3Value] : null,
            numericValue3ValueValue = valueE[numericValue3Value];
          if (!selectedValue13 || !numericValue3ValueValue || !spreadsheetFormulaEngine.getCellDataByAddress(selectedValue13, conditionalRulesValue)) return 1;
          var combinedText = computedValue11 + maxValue;
          derivedList.forEach(function (item6) {
            var getValue = valueMap.get(item6.field);
            if (void 0 !== getValue) {
              var computedValue12 = function (valueF) {
                for (var textValue = "", combinedText2 = Math.floor(Number(valueF)) + 1; combinedText2 > 0;) {
                  var computedValue13 = (combinedText2 - 1) % 26;
                  textValue = String.fromCharCode(65 + computedValue13) + textValue;
                  combinedText2 = Math.floor((combinedText2 - 1) / 26);
                }
                return textValue || "A";
              }(getValue);
              try {
                numericValue3ValueValue.addConditionalFormatting({
                  ref: "".concat(computedValue12).concat(computedValue11 + 1, ":").concat(computedValue12).concat(combinedText),
                  rules: [{
                    type: "expression",
                    priority: numericValue2++,
                    formula: formattedText(item6, "$".concat(computedValue12).concat(computedValue11 + 1)),
                    stopIfTrue: Boolean(item6.stopIfTrue),
                    style: resolveValue5(item6)
                  }]
                });
              } catch (localValue) {}
            }
          });
        }, numericValue3 = 0, objectKeys = Object.keys(valueE); numericValue3 < objectKeys.length; numericValue3++) handleAction();
    }
  }
}
function stringResult2(worksheetsValue, valueG, printValue, valueH, recordData) {
  for (var selectedValue14 = String(recordData.name || valueH).replace(/[\\/*?:[\]]/g, "-").replace(/^'+|'+$/g, "").slice(0, 31) || "Report", localValue2 = selectedValue14, numericValue5 = 1; worksheetsValue.worksheets.some(function (item7) {
    return item7.name.toLowerCase() === localValue2.toLowerCase();
  });) {
    var derivedList2 = " (".concat(numericValue5++, ")");
    localValue2 = "".concat(selectedValue14.slice(0, 31 - derivedList2.length)).concat(derivedList2);
  }
  var addWorksheetValue = worksheetsValue.addWorksheet(localValue2, {
      state: recordData.hidden === 1 ? "hidden" : "visible"
    }),
    computedValue14 = function (rowDataValue) {
      return {
        row: Math.max(keysResult2(rowDataValue), keysResult4(rowDataValue.rowData), maxResult2(rowDataValue)),
        column: Math.max(keysResult3(rowDataValue), keysResult4(rowDataValue.columnData), maxResult3(rowDataValue))
      };
    }(recordData),
    computedValue15 = isFiniteResult(printValue);
  !function (getRowValue, itemIndex2, itemIndex3, itemIndex4) {
    var selectedValue18 = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : {},
      selectedValue19 = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : 2;
    new Set([].concat(toConsumableArray(Object.keys(itemIndex3.rowData || {})), toConsumableArray(Array.from({
      length: itemIndex4.row + 1
    }, function (valueJ, itemIndex5) {
      return String(itemIndex5);
    })))).forEach(function (item8) {
      var numericValue10 = Number(item8),
        selectedValue21 = (itemIndex3.rowData || {})[item8] || {},
        getRowValue2 = getRowValue.getRow(numericValue10 + 1);
      getRowValue2.height = 0.75 * Number(void 0 !== selectedValue21.h ? selectedValue21.h : itemIndex3.defaultRowHeight || 28);
      selectedValue21.hd === 1 && (getRowValue2.hidden = true);
      void 0 !== selectedValue21.s && resolveValue3(getRowValue2, itemIndex2, selectedValue21.s);
    });
    for (var numericValue8 = 0; numericValue8 <= itemIndex4.column; numericValue8 += 1) {
      var selectedValue20 = (itemIndex3.columnData || {})[numericValue8] || (itemIndex3.columnData || {})[String(numericValue8)] || {},
        getColumnValue = getRowValue.getColumn(numericValue8 + 1),
        numericValue9 = Number(selectedValue20.w || itemIndex3.defaultColumnWidth || 88);
      getColumnValue.width = Math.max(0, Math.round(numericValue9 / 7 * 100) / 100);
      selectedValue20.hd === 1 && (getColumnValue.hidden = true);
      void 0 !== selectedValue20.s && resolveValue3(getColumnValue, itemIndex2, selectedValue20.s);
    }
    getRowValue.views = [{
      state: "frozen",
      xSplit: Number(itemIndex3.freeze && (itemIndex3.freeze.startColumn >= 0 ? itemIndex3.freeze.startColumn : itemIndex3.freeze.xSplit)) || 0,
      ySplit: Number(itemIndex3.freeze && (itemIndex3.freeze.startRow >= 0 ? itemIndex3.freeze.startRow : itemIndex3.freeze.ySplit)) || 0,
      showGridLines: itemIndex3.showGridlines !== 0
    }];
    getRowValue.pageSetup = {
      paperSize: {
        Letter: 1,
        A2: 66,
        A3: 8,
        A4: 9,
        A5: 11,
        A6: 70
      }[selectedValue18.paperSize] || 9,
      orientation: "portrait" === selectedValue18.orientation ? "portrait" : "landscape",
      fitToPage: true,
      fitToWidth: 1,
      fitToHeight: 0,
      printTitlesRow: false === selectedValue18.repeatHeader || selectedValue19 === 0 ? void 0 : selectedValue18.repeatHeaderRows || "1:".concat(selectedValue19)
    };
    getRowValue.headerFooter = {
      oddHeader: selectedValue18.headerText || void 0,
      oddFooter: selectedValue18.footerText || void 0
    };
    var floorValue = Math.floor(Number(selectedValue18.rowsPerPage) || 0);
    if (floorValue > 0 && itemIndex4.row >= selectedValue19) {
      for (var computedValue18 = selectedValue19 + floorValue - 1; computedValue18 < itemIndex4.row; computedValue18 += floorValue) getRowValue.getRow(computedValue18 + 1).addPageBreak();
    }
  }(addWorksheetValue, valueG, recordData, computedValue14, printValue.print || {}, computedValue15);
  for (var numericValue6 = 0; numericValue6 <= computedValue14.row; numericValue6 += 1) {
    var selectedValue15 = recordData.rowData && (recordData.rowData[numericValue6] || recordData.rowData[String(numericValue6)]);
    selectedValue15 && selectedValue15.hd === 1 && (addWorksheetValue.getRow(numericValue6 + 1).hidden = true);
    for (var numericValue7 = 0; numericValue7 <= computedValue14.column; numericValue7 += 1) {
      var selectedValue16 = recordData.cellData[numericValue6] || {},
        selectedValue17 = selectedValue16[numericValue7] || selectedValue16[String(numericValue7)];
      if (selectedValue17) {
        var computedValue16 = createResult(valueG, selectedValue17.s),
          computedValue17 = numberResult2(printValue, valueH, numericValue6 >= computedValue15 ? computedValue15 : numericValue6, numericValue7),
          getCellValue = addWorksheetValue.getCell(numericValue6 + 1, numericValue7 + 1);
        getCellValue.value = isNaNResult(selectedValue17, computedValue17, computedValue16);
        resolveValue3(getCellValue, valueG, selectedValue17.s);
        spreadsheetFormulaEngine.isBuiltinFormulaSuffix(computedValue17) && !getCellValue.numFmt && (getCellValue.numFmt = resolveValue4(computedValue16));
      }
    }
  }
  return (recordData.mergeData || []).forEach(function (item9) {
    var combinedText3 = Number(item9.startRow) + 1,
      combinedText4 = Number(item9.startColumn) + 1,
      combinedText5 = Number(item9.endRow) + 1,
      combinedText6 = Number(item9.endColumn) + 1;
    combinedText3 > 0 && combinedText4 > 0 && combinedText5 >= combinedText3 && combinedText6 >= combinedText4 && addWorksheetValue.mergeCells(combinedText3, combinedText4, combinedText5, combinedText6);
  }), addWorksheetValue;
}
function resolveValue7(valueK) {
  return aResult.apply(this, arguments);
}
function aResult() {
  return (aResult = asyncToGenerator.a(regeneratorRuntime.a().mark(function resolveValue11(valueL) {
    return regeneratorRuntime.a().wrap(function (prevValue) {
      for (;;) switch (prevValue.prev = prevValue.next) {
        case 0:
          if ("undefined" != typeof document) {
            prevValue.next = 2;
            break;
          }
          return prevValue.abrupt("return", null);
        case 2:
          return prevValue.abrupt("return", new Promise(function (valueM) {
            var imageInstance = new window.Image();
            imageInstance.onload = function () {
              return valueM({
                width: imageInstance.naturalWidth || 0,
                height: imageInstance.naturalHeight || 0
              });
            };
            imageInstance.onerror = function () {
              return valueM(null);
            };
            imageInstance.src = valueL;
          }));
        case 3:
        case "end":
          return prevValue.stop();
      }
    }, resolveValue11);
  }))).apply(this, arguments);
}
function resolveValue8(valueN, valueP, valueQ, valueR, valueS) {
  return aResult2.apply(this, arguments);
}
function aResult2() {
  return (aResult2 = asyncToGenerator.a(regeneratorRuntime.a().mark(function resolveValue12(addImageValue, itemIndex6, itemIndex7, itemIndex8, itemIndex9) {
    var localValue3, localValue4, localValue5, localValue6, localValue7, localValue8, localValue9, localValue10, localValue11, localValue12, localValue13, localValue14, localValue15, localValue16;
    return regeneratorRuntime.a().wrap(function (prevValue2) {
      for (;;) switch (prevValue2.prev = prevValue2.next) {
        case 0:
          localValue3 = Array.isArray(itemIndex7 && itemIndex7.images) ? itemIndex7.images : [];
          localValue4 = Array.isArray(itemIndex7.workbook && itemIndex7.workbook.sheetOrder) && itemIndex7.workbook.sheetOrder.length ? itemIndex7.workbook.sheetOrder[0] : Object.keys(itemIndex9)[0];
          localValue5 = createForOfIteratorHelper(localValue3);
          prevValue2.prev = 3;
          localValue5.s();
        case 5:
          if ((localValue6 = localValue5.n()).done) {
            prevValue2.next = 27;
            break;
          }
          if ((localValue7 = localValue6.value) && "string" == typeof localValue7.dataUrl) {
            prevValue2.next = 9;
            break;
          }
          return prevValue2.abrupt("continue", 25);
        case 9:
          if (localValue8 = /^data:image\/(png|jpeg|jpg|gif);base64,([A-Za-z0-9+/=]+)$/i.exec(localValue7.dataUrl)) {
            prevValue2.next = 12;
            break;
          }
          return prevValue2.abrupt("continue", 25);
        case 12:
          if (localValue9 = "jpg" === localValue8[1].toLowerCase() ? "jpeg" : localValue8[1].toLowerCase(), localValue10 = spreadsheetFormulaEngine.resolveSheetCellAtAnchor(itemIndex7, localValue7, itemIndex8, itemIndex6), (localValue11 = itemIndex9[localValue7.sheetId || localValue4]) && localValue10) {
            prevValue2.next = 17;
            break;
          }
          return prevValue2.abrupt("continue", 25);
        case 17:
          return localValue12 = localValue10.width, localValue13 = localValue10.height, prevValue2.next = 21, resolveValue7(localValue7.dataUrl);
        case 21:
          (localValue14 = prevValue2.sent) && localValue14.width > 0 && localValue14.height > 0 && (localValue15 = Math.min(localValue12 / localValue14.width, localValue13 / localValue14.height), localValue12 = Math.max(Math.round(localValue14.width * localValue15), 1), localValue13 = Math.max(Math.round(localValue14.height * localValue15), 1));
          localValue16 = addImageValue.addImage({
            base64: localValue8[2],
            extension: localValue9
          });
          localValue11.addImage(localValue16, {
            tl: localValue10.native,
            ext: {
              width: localValue12,
              height: localValue13
            }
          });
        case 25:
          prevValue2.next = 5;
          break;
        case 27:
          prevValue2.next = 32;
          break;
        case 29:
          prevValue2.prev = 29;
          prevValue2.t0 = prevValue2.catch(3);
          localValue5.e(prevValue2.t0);
        case 32:
          return prevValue2.prev = 32, localValue5.f(), prevValue2.finish(32);
        case 35:
        case "end":
          return prevValue2.stop();
      }
    }, resolveValue12, null, [[3, 29, 32, 35]]);
  }))).apply(this, arguments);
}
function resolveValue9(valueT, valueU, valueV, valueW, valueX) {
  return aResult3.apply(this, arguments);
}
function aResult3() {
  return aResult3 = asyncToGenerator.a(regeneratorRuntime.a().mark(function resolveValue13(addImageValue2, itemIndex10, itemIndex11, itemIndex12, itemIndex13) {
    var localValue17, localValue18, localValue19, localValue20, localValue21, localValue22, localValue23, localValue24, localValue25, localValue26, localValue27, localValue28, localValue29, localValue30, localValue31, localValue32;
    return regeneratorRuntime.a().wrap(function (prevValue3) {
      for (;;) switch (prevValue3.prev = prevValue3.next) {
        case 0:
          if ((localValue17 = Array.isArray(itemIndex11 && itemIndex11.charts) ? itemIndex11.charts : []).length && "undefined" != typeof document) {
            prevValue3.next = 3;
            break;
          }
          return prevValue3.abrupt("return");
        case 3:
          return prevValue3.next = 5, Promise.resolve().then(function () {
            return echartsModule;
          });
        case 5:
          localValue18 = prevValue3.sent;
          localValue19 = localValue18.default || localValue18;
          localValue20 = itemIndex11.bindings && itemIndex11.bindings.fields || [];
          localValue21 = Array.isArray(itemIndex10.sheetOrder) && itemIndex10.sheetOrder.length ? itemIndex10.sheetOrder : Object.keys(itemIndex10.sheets || {});
          localValue22 = localValue21[0];
          localValue23 = createForOfIteratorHelper(localValue17);
          prevValue3.prev = 11;
          localValue23.s();
        case 13:
          if ((localValue24 = localValue23.n()).done) {
            prevValue3.next = 33;
            break;
          }
          if (localValue25 = localValue24.value, localValue26 = localValue25.sheetId || localValue22, localValue27 = itemIndex13[localValue26]) {
            prevValue3.next = 19;
            break;
          }
          return prevValue3.abrupt("continue", 31);
        case 19:
          if (localValue28 = spreadsheetFormulaEngine.resolveSheetCellAtAnchor(itemIndex11, localValue25, itemIndex12, itemIndex10)) {
            prevValue3.next = 22;
            break;
          }
          return prevValue3.abrupt("continue", 31);
        case 22:
          (localValue29 = document.createElement("div")).style.position = "fixed";
          localValue29.style.left = "-100000px";
          localValue29.style.top = "0";
          localValue29.style.width = "".concat(localValue28.width, "px");
          localValue29.style.height = "".concat(localValue28.height, "px");
          document.body.appendChild(localValue29);
          localValue30 = null;
          try {
            (localValue30 = localValue19.init(localValue29, null, {
              width: localValue28.width,
              height: localValue28.height
            })).setOption(chartRenderer.buildChartRenderOptions(localValue25, itemIndex12, localValue20), true);
            localValue31 = localValue30.getDataURL({
              type: "png",
              pixelRatio: 2,
              backgroundColor: "#fff"
            });
            localValue32 = addImageValue2.addImage({
              base64: localValue31,
              extension: "png"
            });
            localValue27.addImage(localValue32, {
              tl: localValue28.native,
              ext: {
                width: localValue28.width,
                height: localValue28.height
              }
            });
          } finally {
            localValue30 && localValue30.dispose();
            localValue29.remove();
          }
        case 31:
          prevValue3.next = 13;
          break;
        case 33:
          prevValue3.next = 38;
          break;
        case 35:
          prevValue3.prev = 35;
          prevValue3.t0 = prevValue3.catch(11);
          localValue23.e(prevValue3.t0);
        case 38:
          return prevValue3.prev = 38, localValue23.f(), prevValue3.finish(38);
        case 41:
        case "end":
          return prevValue3.stop();
      }
    }, resolveValue13, null, [[11, 35, 38, 41]]);
  })), aResult3.apply(this, arguments);
}
function resolveValue10(valueY, valueZ) {
  return aResult4.apply(this, arguments);
}
function aResult4() {
  return (aResult4 = asyncToGenerator.a(regeneratorRuntime.a().mark(function resolveValue14(xlsxValue, itemIndex14) {
    var localValue33, localValue34, localValue35, localValue36;
    return regeneratorRuntime.a().wrap(function (prevValue4) {
      for (;;) switch (prevValue4.prev = prevValue4.next) {
        case 0:
          return prevValue4.next = 2, xlsxValue.xlsx.writeBuffer();
        case 2:
          localValue33 = prevValue4.sent;
          localValue34 = new Blob([localValue33], {
            type: "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet"
          });
          localValue35 = window.URL.createObjectURL(localValue34);
          (localValue36 = document.createElement("a")).href = localValue35;
          localValue36.download = "".concat(stringResult(itemIndex14), ".xlsx");
          document.body.appendChild(localValue36);
          localValue36.click();
          document.body.removeChild(localValue36);
          window.setTimeout(function () {
            return window.URL.revokeObjectURL(localValue35);
          }, 0);
        case 12:
        case "end":
          return prevValue4.stop();
      }
    }, resolveValue14);
  }))).apply(this, arguments);
}
function buildReportExcelWorkbook2(valueAA) {
  return aResult5.apply(this, arguments);
}
function aResult5() {
  return aResult5 = asyncToGenerator.a(regeneratorRuntime.a().mark(function resolveValue15(valueAB) {
    var localValue37,
      localValue38,
      localValue39,
      localValue40,
      localValue41,
      localValue42,
      localValue43,
      localValue44,
      localValue45 = arguments;
    return regeneratorRuntime.a().wrap(function (prevValue5) {
      for (;;) switch (prevValue5.prev = prevValue5.next) {
        case 0:
          if (localValue37 = localValue45.length > 1 && void 0 !== localValue45[1] ? localValue45[1] : [], localValue38 = localValue45.length > 2 ? localValue45[2] : void 0, (localValue39 = spreadsheetFormulaEngine.buildSheetRenderState(valueAB, localValue37)) && localValue39.sheets) {
            prevValue5.next = 5;
            break;
          }
          throw new Error("报表工作簿为空");
        case 5:
          if (prevValue5.t0 = localValue38, prevValue5.t0) {
            prevValue5.next = 10;
            break;
          }
          return prevValue5.next = 9, Promise.resolve().then(function () {
            return exceljsModule;
          });
        case 9:
          prevValue5.t0 = prevValue5.sent;
        case 10:
          if (localValue40 = prevValue5.t0, localValue41 = localValue40.default || localValue40, localValue42 = new localValue41.Workbook(), localValue43 = spreadsheetFormulaEngine.getSheetIdList(localValue39), localValue44 = {}, localValue43.forEach(function (item10) {
            var item10Value = localValue39.sheets[item10];
            item10Value && (localValue44[item10] = stringResult2(localValue42, localValue39, valueAB, item10, item10Value));
          }), localValue42.worksheets.length) {
            prevValue5.next = 18;
            break;
          }
          throw new Error("报表没有可导出的工作表");
        case 18:
          return localValue42.worksheets.every(function (item11) {
            return "visible" !== item11.state;
          }) && (localValue42.worksheets[0].state = "visible"), prevValue5.next = 21, resolveValue8(localValue42, localValue39, valueAB, localValue37, localValue44);
        case 21:
          return prevValue5.next = 23, resolveValue9(localValue42, localValue39, valueAB, localValue37, localValue44);
        case 23:
          return resolveValue6(0, valueAB, localValue37, localValue44), prevValue5.abrupt("return", localValue42);
        case 25:
        case "end":
          return prevValue5.stop();
      }
    }, resolveValue15);
  })), aResult5.apply(this, arguments);
}
function exportReportWorkbook2(valueAC, valueAD) {
  return aResult6.apply(this, arguments);
}
function aResult6() {
  return aResult6 = asyncToGenerator.a(regeneratorRuntime.a().mark(function resolveValue16(valueAE, itemIndex15) {
    var localValue46,
      localValue47,
      localValue48 = arguments;
    return regeneratorRuntime.a().wrap(function (prevValue6) {
      for (;;) switch (prevValue6.prev = prevValue6.next) {
        case 0:
          return localValue46 = localValue48.length > 2 && void 0 !== localValue48[2] ? localValue48[2] : [], prevValue6.next = 3, buildReportExcelWorkbook2(itemIndex15, localValue46);
        case 3:
          return localValue47 = prevValue6.sent, prevValue6.next = 6, resolveValue10(localValue47, valueAE);
        case 6:
        case "end":
          return prevValue6.stop();
      }
    }, resolveValue16);
  })), aResult6.apply(this, arguments);
}
function exportReportTable2(valueAF) {
  return aResult7.apply(this, arguments);
}
function aResult7() {
  return aResult7 = asyncToGenerator.a(regeneratorRuntime.a().mark(function resolveValue17(valueAG) {
    var localValue49,
      localValue50,
      localValue51,
      localValue52,
      localValue53,
      localValue54,
      localValue55 = arguments;
    return regeneratorRuntime.a().wrap(function (prevValue7) {
      for (;;) switch (prevValue7.prev = prevValue7.next) {
        case 0:
          return localValue49 = localValue55.length > 1 && void 0 !== localValue55[1] ? localValue55[1] : [], prevValue7.next = 3, Promise.resolve().then(function () {
            return exceljsModule;
          });
        case 3:
          return localValue50 = prevValue7.sent, localValue51 = localValue50.default || localValue50, localValue52 = new localValue51.Workbook(), localValue53 = localValue52.addWorksheet("Report"), (localValue54 = Array.isArray(localValue49) ? localValue49 : []).forEach(function (item12) {
            localValue53.addRow((Array.isArray(item12) ? item12 : [item12]).map(resolveValue));
          }), localValue53.columns = maxResult(localValue54), localValue54.length && (localValue53.getRow(1).font = {
            bold: true,
            size: 14
          }, localValue53.getRow(1).alignment = {
            vertical: "middle",
            horizontal: "center"
          }, localValue53.getRow(1).height = 26), localValue54.length > 1 && (localValue53.getRow(2).font = {
            bold: true,
            color: {
              argb: "FF1F2937"
            }
          }, localValue53.getRow(2).fill = {
            type: "pattern",
            pattern: "solid",
            fgColor: {
              argb: "FFEAF3FB"
            }
          }), localValue53.eachRow(function (eachCellValue) {
            eachCellValue.eachCell(function (borderValue) {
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
          }), prevValue7.next = 15, resolveValue10(localValue52, valueAG);
        case 15:
        case "end":
          return prevValue7.stop();
      }
    }, resolveValue17);
  })), aResult7.apply(this, arguments);
}
export default reportExcelExporterModule;
export { buildReportExcelWorkbook2 as buildReportExcelWorkbook };
export { exportReportWorkbook2 as exportReportWorkbook };
export { exportReportTable2 as exportReportTable };