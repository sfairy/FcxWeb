// Recovered webpack module 569c from chunk-2d0c8aa1.
// Extracted shared module 569c
import * as regeneratorRuntime from "@/utils/runtime/regeneratorRuntime";
import * as asyncToGenerator from "@/utils/runtime/asyncToGenerator";
import toConsumableArray from "@babel/runtime/helpers/esm/toConsumableArray";
import typeofValue from "@babel/runtime/helpers/esm/typeof";
import extendsHelper from "@babel/runtime/helpers/esm/extends";
import * as exceljsModule from "@/constants/modules/exceljs";
var excelTemplateImporterModule = {
  importExcelTemplate: importExcelTemplate2
};
function stringResult() {
  var selectedValue = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : new Date(),
    handleAction = function (currentValue) {
      return String(currentValue).padStart(2, "0");
    };
  return "".concat(selectedValue.getFullYear(), "-").concat(handleAction(selectedValue.getMonth() + 1), "-").concat(handleAction(selectedValue.getDate()));
}
function formattedText(argbValue) {
  if (!argbValue) return "";
  if (argbValue.argb) {
    var stringValue = String(argbValue.argb);
    return stringValue.length === 8 ? "#".concat(stringValue.slice(2)) : "#".concat(stringValue);
  }
  return argbValue.rgb ? String(argbValue.rgb).startsWith("#") ? argbValue.rgb : "#".concat(argbValue.rgb) : "";
}
function getResult(fieldValue, entryValue, hasValue) {
  var computedValue = function () {
    var selectedValue2 = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {},
      resultRecord = {};
    if (selectedValue2.font) {
      selectedValue2.font.name && (resultRecord.ff = selectedValue2.font.name);
      selectedValue2.font.size && (resultRecord.fs = Number(selectedValue2.font.size));
      selectedValue2.font.bold && (resultRecord.bl = 1);
      selectedValue2.font.italic && (resultRecord.it = 1);
      selectedValue2.font.strike && (resultRecord.st = {
        s: 1
      });
      selectedValue2.font.underline && (resultRecord.ul = {
        s: 1
      });
      var computedValue2 = formattedText(selectedValue2.font.color);
      computedValue2 && (resultRecord.cl = {
        rgb: computedValue2
      });
    }
    var computedValue3 = formattedText(selectedValue2.fill && selectedValue2.fill.fgColor);
    if (computedValue3 && (resultRecord.bg = {
      rgb: computedValue3
    }), selectedValue2.alignment && (resultRecord.ht = {
      left: 1,
      center: 2,
      right: 3
    }[selectedValue2.alignment.horizontal] || 1, resultRecord.vt = {
      top: 1,
      middle: 2,
      bottom: 3
    }[selectedValue2.alignment.vertical] || 2, selectedValue2.alignment.wrapText && (resultRecord.tb = 3), selectedValue2.alignment.shrinkToFit && (resultRecord.stf = 1), selectedValue2.alignment.textRotation && (resultRecord.tr = {
      a: Number(selectedValue2.alignment.textRotation)
    })), selectedValue2.numFmt && (resultRecord.n = {
      pattern: selectedValue2.numFmt
    }), selectedValue2.border) {
      var thinRecord = {
        thin: 1,
        hair: 2,
        dotted: 3,
        dashed: 4,
        dashDot: 5,
        dashDotDot: 6,
        double: 7,
        medium: 8,
        mediumDashed: 9,
        mediumDashDot: 10,
        mediumDashDotDot: 11,
        slantDashDot: 12,
        thick: 13
      };
      resultRecord.bd = {};
      Object.keys({
        top: "t",
        right: "r",
        bottom: "b",
        left: "l"
      }).forEach(function (item) {
        var itemValue = selectedValue2.border[item];
        if (itemValue && thinRecord[itemValue.style]) {
          var computedValue4 = formattedText(itemValue.color);
          resultRecord.bd[{
            top: "t",
            right: "r",
            bottom: "b",
            left: "l"
          }[item]] = extendsHelper({
            s: thinRecord[itemValue.style]
          }, computedValue4 ? {
            cl: {
              rgb: computedValue4
            }
          } : {});
        }
      });
      Object.keys(resultRecord.bd).length || delete resultRecord.bd;
    }
    return resultRecord;
  }(fieldValue);
  if (Object.keys(computedValue).length) {
    var serializedData = JSON.stringify(computedValue);
    if (hasValue.has(serializedData)) return hasValue.get(serializedData);
    var stringValue2 = String(hasValue.size);
    return hasValue.set(serializedData, stringValue2), entryValue[stringValue2] = computedValue, stringValue2;
  }
}
function resolveValue(toISOStringValue) {
  return null == toISOStringValue ? "" : toISOStringValue instanceof Date ? toISOStringValue.toISOString() : "object" === typeofValue(toISOStringValue) ? toISOStringValue.error ? toISOStringValue.error : Object.prototype.hasOwnProperty.call(toISOStringValue, "text") ? toISOStringValue.text : Object.prototype.hasOwnProperty.call(toISOStringValue, "result") ? toISOStringValue.result : Array.isArray(toISOStringValue.richText) ? toISOStringValue.richText.map(function (item2) {
    return item2.text || "";
  }).join("") : toISOStringValue.hyperlink ? toISOStringValue.text || toISOStringValue.hyperlink : JSON.stringify(toISOStringValue) : toISOStringValue;
}
function btoaResult(record, getImageValue, dataValue, optionValue, inputValue) {
  var resultRecord2 = {},
    resultRecord3 = {},
    resultRecord4 = {},
    itemList = [],
    numericValue = 0,
    numericValue2 = 0;
  record.eachRow({
    includeEmpty: true
  }, function (eachCellValue, itemIndex) {
    var resultRecord5 = {};
    eachCellValue.eachCell({
      includeEmpty: true
    }, function (recordData, itemIndex2) {
      var formulaValue = recordData.formula,
        selectedValue4 = formulaValue ? void 0 === recordData.result ? "" : resolveValue(recordData.result) : resolveValue(recordData.value),
        computedValue7 = getResult(recordData.style, optionValue, inputValue),
        resultRecord6 = {};
      "" !== selectedValue4 && (resultRecord6.v = selectedValue4);
      void 0 !== computedValue7 && (resultRecord6.s = computedValue7);
      formulaValue && (resultRecord6.f = "=".concat(formulaValue));
      Object.keys(resultRecord6).length && (resultRecord5[itemIndex2 - 1] = resultRecord6);
      Object.keys(resultRecord6).length && (numericValue2 = Math.max(numericValue2, itemIndex2));
    });
    Object.keys(resultRecord5).length && (resultRecord2[itemIndex - 1] = resultRecord5);
    var computedValue6 = getResult(eachCellValue.style, optionValue, inputValue);
    (eachCellValue.height || eachCellValue.hidden || void 0 !== computedValue6) && (resultRecord3[itemIndex - 1] = extendsHelper(extendsHelper(extendsHelper({}, eachCellValue.height ? {
      h: Math.round(4 * eachCellValue.height / 3)
    } : {}), eachCellValue.hidden ? {
      hd: 1
    } : {}), void 0 !== computedValue6 ? {
      s: computedValue6
    } : {}));
    (Object.keys(resultRecord5).length || resultRecord3[itemIndex - 1]) && (numericValue = Math.max(numericValue, itemIndex));
  });
  for (var numericValue3 = 1; numericValue3 <= record.columnCount; numericValue3 += 1) {
    var getColumnValue = record.getColumn(numericValue3),
      computedValue5 = getResult(getColumnValue.style, optionValue, inputValue);
    (getColumnValue.width || getColumnValue.hidden || void 0 !== computedValue5) && (resultRecord4[numericValue3 - 1] = extendsHelper(extendsHelper(extendsHelper({}, getColumnValue.width ? {
      w: Math.round(7 * getColumnValue.width)
    } : {}), getColumnValue.hidden ? {
      hd: 1
    } : {}), void 0 !== computedValue5 ? {
      s: computedValue5
    } : {}));
    numericValue2 = Math.max(numericValue2, numericValue3);
  }
  var itemList2 = [];
  Object.keys(record._merges || {}).forEach(function (item3) {
    var modelValue = record._merges[item3].model;
    itemList2.push({
      startRow: modelValue.top - 1,
      startColumn: modelValue.left - 1,
      endRow: modelValue.bottom - 1,
      endColumn: modelValue.right - 1
    });
    numericValue = Math.max(numericValue, modelValue.bottom);
    numericValue2 = Math.max(numericValue2, modelValue.right);
  });
  var derivedList = "sheet-".concat(dataValue + 1),
    selectedValue3 = Array.isArray(record.views) && record.views[0] || {};
  return record.getImages().forEach(function (item4, itemIndex3) {
    var getImageValue2 = getImageValue.getImage(Number(item4.imageId)),
      selectedValue5 = getImageValue2 && getImageValue2.buffer,
      selectedValue6 = getImageValue2 && getImageValue2.base64 ? getImageValue2.base64.replace(/^data:image\/[^;]+;base64,/i, "") : selectedValue5 ? function (resultValue) {
        for (var selectedValue8 = resultValue instanceof Uint8Array ? resultValue : new Uint8Array(resultValue), textValue = "", numericValue4 = 0; numericValue4 < selectedValue8.length; numericValue4 += 8192) textValue += String.fromCharCode.apply(String, toConsumableArray(selectedValue8.subarray(numericValue4, numericValue4 + 8192)));
        return btoa(textValue);
      }(selectedValue5) : "";
    if (selectedValue6 && getImageValue2.extension && item4.range && item4.range.tl) {
      var tlValue = item4.range.tl,
        selectedValue7 = item4.range.br || tlValue;
      itemList.push({
        id: "".concat(derivedList, "-image-").concat(itemIndex3 + 1),
        name: "图片 ".concat(itemIndex3 + 1),
        dataUrl: "data:image/".concat("jpg" === getImageValue2.extension ? "jpeg" : getImageValue2.extension, ";base64,").concat(selectedValue6),
        sheetId: derivedList,
        anchor: extendsHelper({
          row: Math.max(Number(void 0 !== tlValue.row ? tlValue.row : tlValue.nativeRow) || 0, 0),
          column: Math.max(Number(void 0 !== tlValue.col ? tlValue.col : tlValue.nativeCol) || 0, 0),
          rowSpan: Math.max((Number(void 0 !== selectedValue7.row ? selectedValue7.row : selectedValue7.nativeRow) || 0) - (Number(void 0 !== tlValue.row ? tlValue.row : tlValue.nativeRow) || 0), 1),
          columnSpan: Math.max((Number(void 0 !== selectedValue7.col ? selectedValue7.col : selectedValue7.nativeCol) || 0) - (Number(void 0 !== tlValue.col ? tlValue.col : tlValue.nativeCol) || 0), 1)
        }, item4.range.ext ? {
          width: Number(item4.range.ext.width),
          height: Number(item4.range.ext.height)
        } : {})
      });
    }
  }), {
    sheetId: derivedList,
    sheet: {
      id: derivedList,
      name: record.name || "工作表".concat(dataValue + 1),
      tabColor: "",
      hidden: record.state && "visible" !== record.state ? 1 : 0,
      freeze: {
        startRow: selectedValue3.ySplit || 0,
        startColumn: selectedValue3.xSplit || 0,
        xSplit: selectedValue3.xSplit || 0,
        ySplit: selectedValue3.ySplit || 0
      },
      rowCount: Math.max(numericValue, 40),
      columnCount: Math.max(numericValue2, 12),
      zoomRatio: 1,
      scrollTop: 0,
      scrollLeft: 0,
      defaultColumnWidth: record.properties.defaultColWidth ? Math.round(7 * record.properties.defaultColWidth) : 120,
      defaultRowHeight: record.properties.defaultRowHeight ? 4 * record.properties.defaultRowHeight / 3 : 28,
      mergeData: itemList2,
      cellData: resultRecord2,
      rowData: resultRecord3,
      columnData: resultRecord4,
      rowHeader: {
        width: 46
      },
      columnHeader: {
        height: 20
      },
      showGridlines: record.views && record.views[0] && false === record.views[0].showGridLines ? 0 : 1,
      rightToLeft: 0
    },
    styles: optionValue,
    images: itemList
  };
}
function importExcelTemplate2(cellValue, rowValue) {
  return aResult.apply(this, arguments);
}
function aResult() {
  return aResult = asyncToGenerator.a(regeneratorRuntime.a().mark(function resolveValue2(recordItem, itemIndex4) {
    var localValue, localValue2, localValue3, localValue4, localValue5, localValue6, localValue7, localValue8, localValue9, localValue10, localValue11, localValue12, localValue13;
    return regeneratorRuntime.a().wrap(function (prevValue) {
      for (;;) switch (prevValue.prev = prevValue.next) {
        case 0:
          if (recordItem) {
            prevValue.next = 2;
            break;
          }
          throw new Error("请选择 Excel 文件");
        case 2:
          return prevValue.next = 4, Promise.resolve().then(function () {
            return exceljsModule;
          });
        case 4:
          return localValue = prevValue.sent, localValue2 = localValue.default || localValue, localValue3 = new localValue2.Workbook(), prevValue.t0 = localValue3.xlsx, prevValue.next = 10, recordItem.arrayBuffer();
        case 10:
          return prevValue.t1 = prevValue.sent, prevValue.next = 13, prevValue.t0.load.call(prevValue.t0, prevValue.t1);
        case 13:
          if (localValue3.worksheets.length) {
            prevValue.next = 15;
            break;
          }
          throw new Error("Excel 文件中没有工作表");
        case 15:
          if (localValue4 = {}, localValue5 = [], localValue6 = {}, localValue7 = new Map(), localValue8 = [], localValue3.worksheets.forEach(function (item5, itemIndex5) {
            var computedValue8 = btoaResult(item5, localValue3, itemIndex5, localValue6, localValue7);
            localValue4[computedValue8.sheetId] = computedValue8.sheet;
            localValue5.push(computedValue8.sheetId);
            localValue8.push.apply(localValue8, toConsumableArray(computedValue8.images));
          }), !(localValue8.reduce(function (accumulator, currentItem) {
            return accumulator + String(currentItem.dataUrl || "").length;
          }, 0) > 7340032)) {
            prevValue.next = 24;
            break;
          }
          throw new Error("Excel 模板中的图片总大小超过 7 MB");
        case 24:
          return localValue9 = localValue4[localValue5[0]], localValue10 = Math.min(Math.max(Object.keys(localValue9.cellData).length - 1, 1), 2), localValue11 = localValue3.worksheets[0], localValue12 = {
            1: "Letter",
            66: "A2",
            8: "A3",
            9: "A4",
            11: "A5",
            70: "A6"
          }[Number(localValue11.pageSetup && localValue11.pageSetup.paperSize)] || "A4", localValue13 = localValue11.headerFooter || {}, prevValue.abrupt("return", {
            version: 3,
            editor: "univer",
            dataset: "history",
            datasetOptions: {
              range: "last24h",
              periodType: "day",
              periodDate: stringResult(),
              limit: 200
            },
            print: {
              paperSize: localValue12,
              orientation: localValue11.pageSetup && "portrait" === localValue11.pageSetup.orientation ? "portrait" : "landscape",
              repeatHeader: Boolean(localValue11.pageSetup && localValue11.pageSetup.printTitlesRow),
              repeatHeaderRows: localValue11.pageSetup && localValue11.pageSetup.printTitlesRow || "",
              rowsPerPage: 0,
              headerText: localValue13.oddHeader || "",
              footerText: localValue13.oddFooter || ""
            },
            bindings: {
              detailRow: localValue10,
              fields: []
            },
            charts: [],
            images: localValue8,
            workbook: {
              id: "import-".concat(Date.now()),
              name: itemIndex4 || recordItem.name.replace(/\.(xlsx|xls)$/i, ""),
              appVersion: "1.0.2",
              locale: "zhCN",
              styles: localValue6,
              sheetOrder: localValue5,
              sheets: localValue4
            }
          });
        case 31:
        case "end":
          return prevValue.stop();
      }
    }, resolveValue2);
  })), aResult.apply(this, arguments);
}
export default excelTemplateImporterModule;
export { importExcelTemplate2 as importExcelTemplate };