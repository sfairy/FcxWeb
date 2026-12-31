// Recovered webpack module 569c from chunk-2d0c8aa1.
// Extracted shared module 569c
import * as regeneratorRuntime from "regenerator-runtime/runtime";
import * as asyncToGenerator from "@babel/runtime/helpers/asyncToGenerator";
import toConsumableArray from "@babel/runtime/helpers/esm/toConsumableArray";
import typeofValue from "@babel/runtime/helpers/esm/typeof";
import extendsHelper from "@babel/runtime/helpers/esm/extends";
import exceljsModule from "exceljs";
var excelTemplateImporterModule = {
  importExcelTemplate: importExcelTemplate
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
    var selectedValueSecondary = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {},
      resultRecord = {};
    if (selectedValueSecondary.font) {
      selectedValueSecondary.font.name && (resultRecord.ff = selectedValueSecondary.font.name);
      selectedValueSecondary.font.size && (resultRecord.fs = Number(selectedValueSecondary.font.size));
      selectedValueSecondary.font.bold && (resultRecord.bl = 1);
      selectedValueSecondary.font.italic && (resultRecord.it = 1);
      selectedValueSecondary.font.strike && (resultRecord.st = {
        s: 1
      });
      selectedValueSecondary.font.underline && (resultRecord.ul = {
        s: 1
      });
      var computedValueSecondary = formattedText(selectedValueSecondary.font.color);
      computedValueSecondary && (resultRecord.cl = {
        rgb: computedValueSecondary
      });
    }
    var computedValueTertiary = formattedText(selectedValueSecondary.fill && selectedValueSecondary.fill.fgColor);
    if (computedValueTertiary && (resultRecord.bg = {
      rgb: computedValueTertiary
    }), selectedValueSecondary.alignment && (resultRecord.ht = {
      left: 1,
      center: 2,
      right: 3
    }[selectedValueSecondary.alignment.horizontal] || 1, resultRecord.vt = {
      top: 1,
      middle: 2,
      bottom: 3
    }[selectedValueSecondary.alignment.vertical] || 2, selectedValueSecondary.alignment.wrapText && (resultRecord.tb = 3), selectedValueSecondary.alignment.shrinkToFit && (resultRecord.stf = 1), selectedValueSecondary.alignment.textRotation && (resultRecord.tr = {
      a: Number(selectedValueSecondary.alignment.textRotation)
    })), selectedValueSecondary.numFmt && (resultRecord.n = {
      pattern: selectedValueSecondary.numFmt
    }), selectedValueSecondary.border) {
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
      }).forEach(function (entryItem) {
        var itemValue = selectedValueSecondary.border[entryItem];
        if (itemValue && thinRecord[itemValue.style]) {
          var computedValueQuaternary = formattedText(itemValue.color);
          resultRecord.bd[{
            top: "t",
            right: "r",
            bottom: "b",
            left: "l"
          }[entryItem]] = extendsHelper({
            s: thinRecord[itemValue.style]
          }, computedValueQuaternary ? {
            cl: {
              rgb: computedValueQuaternary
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
    var stringValueSecondary = String(hasValue.size);
    return hasValue.set(serializedData, stringValueSecondary), entryValue[stringValueSecondary] = computedValue, stringValueSecondary;
  }
}
function resolveValue(toISOStringValue) {
  return null == toISOStringValue ? "" : toISOStringValue instanceof Date ? toISOStringValue.toISOString() : "object" === typeofValue(toISOStringValue) ? toISOStringValue.error ? toISOStringValue.error : Object.prototype.hasOwnProperty.call(toISOStringValue, "text") ? toISOStringValue.text : Object.prototype.hasOwnProperty.call(toISOStringValue, "result") ? toISOStringValue.result : Array.isArray(toISOStringValue.richText) ? toISOStringValue.richText.map(function (entryItemSecondary) {
    return entryItemSecondary.text || "";
  }).join("") : toISOStringValue.hyperlink ? toISOStringValue.text || toISOStringValue.hyperlink : JSON.stringify(toISOStringValue) : toISOStringValue;
}
function btoaResult(recordItemSecondary, getImageValue, dataValue, optionValue, inputValue) {
  var resultRecordSecondary = {},
    resultRecordTertiary = {},
    resultRecordQuaternary = {},
    itemList = [],
    numericValue = 0,
    numericValueSecondary = 0;
  recordItemSecondary.eachRow({
    includeEmpty: true
  }, function (eachCellValue, itemIndex) {
    var resultRecordQuinary = {};
    eachCellValue.eachCell({
      includeEmpty: true
    }, function (recordData, itemIndexSecondary) {
      var formulaValue = recordData.formula,
        selectedValueQuaternary = formulaValue ? void 0 === recordData.result ? "" : resolveValue(recordData.result) : resolveValue(recordData.value),
        computedValueSeptenary = getResult(recordData.style, optionValue, inputValue),
        resultRecordSenary = {};
      "" !== selectedValueQuaternary && (resultRecordSenary.v = selectedValueQuaternary);
      void 0 !== computedValueSeptenary && (resultRecordSenary.s = computedValueSeptenary);
      formulaValue && (resultRecordSenary.f = "=".concat(formulaValue));
      Object.keys(resultRecordSenary).length && (resultRecordQuinary[itemIndexSecondary - 1] = resultRecordSenary);
      Object.keys(resultRecordSenary).length && (numericValueSecondary = Math.max(numericValueSecondary, itemIndexSecondary));
    });
    Object.keys(resultRecordQuinary).length && (resultRecordSecondary[itemIndex - 1] = resultRecordQuinary);
    var computedValueSenary = getResult(eachCellValue.style, optionValue, inputValue);
    (eachCellValue.height || eachCellValue.hidden || void 0 !== computedValueSenary) && (resultRecordTertiary[itemIndex - 1] = extendsHelper(extendsHelper(extendsHelper({}, eachCellValue.height ? {
      h: Math.round(4 * eachCellValue.height / 3)
    } : {}), eachCellValue.hidden ? {
      hd: 1
    } : {}), void 0 !== computedValueSenary ? {
      s: computedValueSenary
    } : {}));
    (Object.keys(resultRecordQuinary).length || resultRecordTertiary[itemIndex - 1]) && (numericValue = Math.max(numericValue, itemIndex));
  });
  for (var numericValueTertiary = 1; numericValueTertiary <= recordItemSecondary.columnCount; numericValueTertiary += 1) {
    var getColumnValue = recordItemSecondary.getColumn(numericValueTertiary),
      computedValueQuinary = getResult(getColumnValue.style, optionValue, inputValue);
    (getColumnValue.width || getColumnValue.hidden || void 0 !== computedValueQuinary) && (resultRecordQuaternary[numericValueTertiary - 1] = extendsHelper(extendsHelper(extendsHelper({}, getColumnValue.width ? {
      w: Math.round(7 * getColumnValue.width)
    } : {}), getColumnValue.hidden ? {
      hd: 1
    } : {}), void 0 !== computedValueQuinary ? {
      s: computedValueQuinary
    } : {}));
    numericValueSecondary = Math.max(numericValueSecondary, numericValueTertiary);
  }
  var itemListSecondary = [];
  Object.keys(recordItemSecondary._merges || {}).forEach(function (entryItemTertiary) {
    var modelValue = recordItemSecondary._merges[entryItemTertiary].model;
    itemListSecondary.push({
      startRow: modelValue.top - 1,
      startColumn: modelValue.left - 1,
      endRow: modelValue.bottom - 1,
      endColumn: modelValue.right - 1
    });
    numericValue = Math.max(numericValue, modelValue.bottom);
    numericValueSecondary = Math.max(numericValueSecondary, modelValue.right);
  });
  var derivedList = "sheet-".concat(dataValue + 1),
    selectedValueTertiary = Array.isArray(recordItemSecondary.views) && recordItemSecondary.views[0] || {};
  return recordItemSecondary.getImages().forEach(function (entryItemQuaternary, itemIndexTertiary) {
    var getImageValueSecondary = getImageValue.getImage(Number(entryItemQuaternary.imageId)),
      selectedValueQuinary = getImageValueSecondary && getImageValueSecondary.buffer,
      selectedValueSenary = getImageValueSecondary && getImageValueSecondary.base64 ? getImageValueSecondary.base64.replace(/^data:image\/[^;]+;base64,/i, "") : selectedValueQuinary ? function (resultValue) {
        for (var selectedValueOctonary = resultValue instanceof Uint8Array ? resultValue : new Uint8Array(resultValue), textValue = "", numericValueQuaternary = 0; numericValueQuaternary < selectedValueOctonary.length; numericValueQuaternary += 8192) textValue += String.fromCharCode.apply(String, toConsumableArray(selectedValueOctonary.subarray(numericValueQuaternary, numericValueQuaternary + 8192)));
        return btoa(textValue);
      }(selectedValueQuinary) : "";
    if (selectedValueSenary && getImageValueSecondary.extension && entryItemQuaternary.range && entryItemQuaternary.range.tl) {
      var tlValue = entryItemQuaternary.range.tl,
        selectedValueSeptenary = entryItemQuaternary.range.br || tlValue;
      itemList.push({
        id: "".concat(derivedList, "-image-").concat(itemIndexTertiary + 1),
        name: "图片 ".concat(itemIndexTertiary + 1),
        dataUrl: "data:image/".concat("jpg" === getImageValueSecondary.extension ? "jpeg" : getImageValueSecondary.extension, ";base64,").concat(selectedValueSenary),
        sheetId: derivedList,
        anchor: extendsHelper({
          row: Math.max(Number(void 0 !== tlValue.row ? tlValue.row : tlValue.nativeRow) || 0, 0),
          column: Math.max(Number(void 0 !== tlValue.col ? tlValue.col : tlValue.nativeCol) || 0, 0),
          rowSpan: Math.max((Number(void 0 !== selectedValueSeptenary.row ? selectedValueSeptenary.row : selectedValueSeptenary.nativeRow) || 0) - (Number(void 0 !== tlValue.row ? tlValue.row : tlValue.nativeRow) || 0), 1),
          columnSpan: Math.max((Number(void 0 !== selectedValueSeptenary.col ? selectedValueSeptenary.col : selectedValueSeptenary.nativeCol) || 0) - (Number(void 0 !== tlValue.col ? tlValue.col : tlValue.nativeCol) || 0), 1)
        }, entryItemQuaternary.range.ext ? {
          width: Number(entryItemQuaternary.range.ext.width),
          height: Number(entryItemQuaternary.range.ext.height)
        } : {})
      });
    }
  }), {
    sheetId: derivedList,
    sheet: {
      id: derivedList,
      name: recordItemSecondary.name || "工作表".concat(dataValue + 1),
      tabColor: "",
      hidden: recordItemSecondary.state && "visible" !== recordItemSecondary.state ? 1 : 0,
      freeze: {
        startRow: selectedValueTertiary.ySplit || 0,
        startColumn: selectedValueTertiary.xSplit || 0,
        xSplit: selectedValueTertiary.xSplit || 0,
        ySplit: selectedValueTertiary.ySplit || 0
      },
      rowCount: Math.max(numericValue, 40),
      columnCount: Math.max(numericValueSecondary, 12),
      zoomRatio: 1,
      scrollTop: 0,
      scrollLeft: 0,
      defaultColumnWidth: recordItemSecondary.properties.defaultColWidth ? Math.round(7 * recordItemSecondary.properties.defaultColWidth) : 120,
      defaultRowHeight: recordItemSecondary.properties.defaultRowHeight ? 4 * recordItemSecondary.properties.defaultRowHeight / 3 : 28,
      mergeData: itemListSecondary,
      cellData: resultRecordSecondary,
      rowData: resultRecordTertiary,
      columnData: resultRecordQuaternary,
      rowHeader: {
        width: 46
      },
      columnHeader: {
        height: 20
      },
      showGridlines: recordItemSecondary.views && recordItemSecondary.views[0] && false === recordItemSecondary.views[0].showGridLines ? 0 : 1,
      rightToLeft: 0
    },
    styles: optionValue,
    images: itemList
  };
}
function importExcelTemplate(cellValue, rowValue) {
  return aResult.apply(this, arguments);
}
function aResult() {
  return aResult = asyncToGenerator.a(regeneratorRuntime.a().mark(function resolveValueSecondary(recordItem, itemIndexQuaternary) {
    var localValue, currentValueSecondary, currentValueTertiary, currentValueQuaternary, currentValueQuinary, currentValueSenary, currentValueSeptenary, currentValueOctonary, currentValueNonary, currentValueDenary, currentValueAuxiliary, currentValueAlternate, currentValueBackup;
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
          return localValue = prevValue.sent, currentValueSecondary = localValue.default || localValue, currentValueTertiary = new currentValueSecondary.Workbook(), prevValue.t0 = currentValueTertiary.xlsx, prevValue.next = 10, recordItem.arrayBuffer();
        case 10:
          return prevValue.t1 = prevValue.sent, prevValue.next = 13, prevValue.t0.load.call(prevValue.t0, prevValue.t1);
        case 13:
          if (currentValueTertiary.worksheets.length) {
            prevValue.next = 15;
            break;
          }
          throw new Error("Excel 文件中没有工作表");
        case 15:
          if (currentValueQuaternary = {}, currentValueQuinary = [], currentValueSenary = {}, currentValueSeptenary = new Map(), currentValueOctonary = [], currentValueTertiary.worksheets.forEach(function (entryItemQuinary, itemIndexQuinary) {
            var computedValueOctonary = btoaResult(entryItemQuinary, currentValueTertiary, itemIndexQuinary, currentValueSenary, currentValueSeptenary);
            currentValueQuaternary[computedValueOctonary.sheetId] = computedValueOctonary.sheet;
            currentValueQuinary.push(computedValueOctonary.sheetId);
            currentValueOctonary.push.apply(currentValueOctonary, toConsumableArray(computedValueOctonary.images));
          }), !(currentValueOctonary.reduce(function (accumulator, currentItem) {
            return accumulator + String(currentItem.dataUrl || "").length;
          }, 0) > 7340032)) {
            prevValue.next = 24;
            break;
          }
          throw new Error("Excel 模板中的图片总大小超过 7 MB");
        case 24:
          return currentValueNonary = currentValueQuaternary[currentValueQuinary[0]], currentValueDenary = Math.min(Math.max(Object.keys(currentValueNonary.cellData).length - 1, 1), 2), currentValueAuxiliary = currentValueTertiary.worksheets[0], currentValueAlternate = {
            1: "Letter",
            66: "A2",
            8: "A3",
            9: "A4",
            11: "A5",
            70: "A6"
          }[Number(currentValueAuxiliary.pageSetup && currentValueAuxiliary.pageSetup.paperSize)] || "A4", currentValueBackup = currentValueAuxiliary.headerFooter || {}, prevValue.abrupt("return", {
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
              paperSize: currentValueAlternate,
              orientation: currentValueAuxiliary.pageSetup && "portrait" === currentValueAuxiliary.pageSetup.orientation ? "portrait" : "landscape",
              repeatHeader: Boolean(currentValueAuxiliary.pageSetup && currentValueAuxiliary.pageSetup.printTitlesRow),
              repeatHeaderRows: currentValueAuxiliary.pageSetup && currentValueAuxiliary.pageSetup.printTitlesRow || "",
              rowsPerPage: 0,
              headerText: currentValueBackup.oddHeader || "",
              footerText: currentValueBackup.oddFooter || ""
            },
            bindings: {
              detailRow: currentValueDenary,
              fields: []
            },
            charts: [],
            images: currentValueOctonary,
            workbook: {
              id: "import-".concat(Date.now()),
              name: itemIndexQuaternary || recordItem.name.replace(/\.(xlsx|xls)$/i, ""),
              appVersion: "1.0.2",
              locale: "zhCN",
              styles: currentValueSenary,
              sheetOrder: currentValueQuinary,
              sheets: currentValueQuaternary
            }
          });
        case 31:
        case "end":
          return prevValue.stop();
      }
    }, resolveValueSecondary);
  })), aResult.apply(this, arguments);
}
export default excelTemplateImporterModule;
export { importExcelTemplate };