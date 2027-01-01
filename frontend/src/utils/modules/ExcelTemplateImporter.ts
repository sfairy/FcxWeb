// Recovered webpack module 569c from chunk-2d0c8aa1.
// Extracted shared module 569c
import type { DynamicValue } from "@/types/dynamic";
import { getTaskRuntime } from "@/utils/common/task-runtime";
import { runTask } from "@/utils/common/task-runtime";
import { toArray } from "@/utils/common/collection";
import { typeOfValue } from "@/utils/common/collection";
import { mergeRecords } from "@/utils/common/collection";
import exceljsModule from "exceljs";
var excelTemplateImporterModule: Record<string, DynamicValue> = {
  importExcelTemplate: importExcelTemplate
};
function stringResult(this: DynamicValue, _extraArg1?: DynamicValue, _extraArg2?: DynamicValue, _extraArg3?: DynamicValue, _extraArg4?: DynamicValue, _extraArg5?: DynamicValue, _extraArg6?: DynamicValue, _extraArg7?: DynamicValue, _extraArg8?: DynamicValue) {
  var selectedValue = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : new Date(),
    handleAction = function (this: DynamicValue, currentFieldValue?: DynamicValue) {
      return String(currentFieldValue).padStart(2, "0");
    };
  return "".concat(selectedValue.getFullYear(), "-").concat(handleAction(selectedValue.getMonth() + 1), "-").concat(handleAction(selectedValue.getDate()));
}
function formattedText(this: DynamicValue, argbValue?: DynamicValue) {
  if (!argbValue) return "";
  if (argbValue.argb) {
    var stringValue = String(argbValue.argb);
    return stringValue.length === 8 ? "#".concat(stringValue.slice(2)) : "#".concat(stringValue);
  }
  return argbValue.rgb ? String(argbValue.rgb).startsWith("#") ? argbValue.rgb : "#".concat(argbValue.rgb) : "";
}
function getResult(this: DynamicValue, fieldValue?: DynamicValue, entryValue?: DynamicValue, hasValue?: DynamicValue, _extraArg4?: DynamicValue, _extraArg5?: DynamicValue, _extraArg6?: DynamicValue, _extraArg7?: DynamicValue, _extraArg8?: DynamicValue) {
  var computedValue = function (this: DynamicValue, _extraArg1?: DynamicValue, _extraArg2?: DynamicValue, _extraArg3?: DynamicValue, _extraArg4?: DynamicValue, _extraArg5?: DynamicValue, _extraArg6?: DynamicValue, _extraArg7?: DynamicValue, _extraArg8?: DynamicValue) {
    var selectedValueSecondary = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {},
      resultRecord: Record<string, DynamicValue> = {};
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
    }), selectedValueSecondary.alignment && (resultRecord.ht = ({
      left: 1,
      center: 2,
      right: 3
    } as Record<string, DynamicValue>)[selectedValueSecondary.alignment.horizontal] || 1, resultRecord.vt = ({
      top: 1,
      middle: 2,
      bottom: 3
    } as Record<string, DynamicValue>)[selectedValueSecondary.alignment.vertical] || 2, selectedValueSecondary.alignment.wrapText && (resultRecord.tb = 3), selectedValueSecondary.alignment.shrinkToFit && (resultRecord.stf = 1), selectedValueSecondary.alignment.textRotation && (resultRecord.tr = {
      a: Number(selectedValueSecondary.alignment.textRotation)
    })), selectedValueSecondary.numFmt && (resultRecord.n = {
      pattern: selectedValueSecondary.numFmt
    }), selectedValueSecondary.border) {
      var thinRecord: Record<string, DynamicValue> = {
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
      }).forEach(function (this: DynamicValue, entryItem?: DynamicValue) {
        var itemValue = selectedValueSecondary.border[entryItem];
        if (itemValue && thinRecord[itemValue.style]) {
          var computedValueQuaternary = formattedText(itemValue.color);
          resultRecord.bd[({
            top: "t",
            right: "r",
            bottom: "b",
            left: "l"
          } as Record<string, DynamicValue>)[entryItem]] = mergeRecords({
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
function resolveValue(this: DynamicValue, toISOStringValue?: DynamicValue) {
  return null == toISOStringValue ? "" : toISOStringValue instanceof Date ? toISOStringValue.toISOString() : "object" === typeOfValue(toISOStringValue) ? toISOStringValue.error ? toISOStringValue.error : Object.prototype.hasOwnProperty.call(toISOStringValue, "text") ? toISOStringValue.text : Object.prototype.hasOwnProperty.call(toISOStringValue, "result") ? toISOStringValue.result : Array.isArray(toISOStringValue.richText) ? toISOStringValue.richText.map(function (this: DynamicValue, entryItemSecondary?: DynamicValue) {
    return entryItemSecondary.text || "";
  }).join("") : toISOStringValue.hyperlink ? toISOStringValue.text || toISOStringValue.hyperlink : JSON.stringify(toISOStringValue) : toISOStringValue;
}
function btoaResult(this: DynamicValue, recordItemSecondary?: DynamicValue, getImageValue?: DynamicValue, dataValue?: DynamicValue, optionValue?: DynamicValue, inputValue?: DynamicValue) {
  var resultRecordSecondary: Record<string, DynamicValue> = {},
    resultRecordTertiary: Record<string, DynamicValue> = {},
    resultRecordQuaternary: Record<string, DynamicValue> = {},
    itemList: DynamicValue[] = [],
    numericValue = 0,
    numericValueSecondary = 0;
  recordItemSecondary.eachRow({
    includeEmpty: true
  }, function (this: DynamicValue, eachCellValue?: DynamicValue, itemIndex?: DynamicValue) {
    var resultRecordQuinary: Record<string, DynamicValue> = {};
    eachCellValue.eachCell({
      includeEmpty: true
    }, function (this: DynamicValue, recordData?: DynamicValue, itemIndexSecondary?: DynamicValue) {
      var formulaValue = recordData.formula,
        selectedValueQuaternary = formulaValue ? void 0 === recordData.result ? "" : resolveValue(recordData.result) : resolveValue(recordData.value),
        computedValueSeptenary = getResult(recordData.style, optionValue, inputValue),
        resultRecordSenary: Record<string, DynamicValue> = {};
      "" !== selectedValueQuaternary && (resultRecordSenary.v = selectedValueQuaternary);
      void 0 !== computedValueSeptenary && (resultRecordSenary.s = computedValueSeptenary);
      formulaValue && (resultRecordSenary.f = "=".concat(formulaValue));
      Object.keys(resultRecordSenary).length && (resultRecordQuinary[itemIndexSecondary - 1] = resultRecordSenary);
      Object.keys(resultRecordSenary).length && (numericValueSecondary = Math.max(numericValueSecondary, itemIndexSecondary));
    });
    Object.keys(resultRecordQuinary).length && (resultRecordSecondary[itemIndex - 1] = resultRecordQuinary);
    var computedValueSenary = getResult(eachCellValue.style, optionValue, inputValue);
    (eachCellValue.height || eachCellValue.hidden || void 0 !== computedValueSenary) && (resultRecordTertiary[itemIndex - 1] = mergeRecords(mergeRecords(mergeRecords({}, eachCellValue.height ? {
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
    (getColumnValue.width || getColumnValue.hidden || void 0 !== computedValueQuinary) && (resultRecordQuaternary[numericValueTertiary - 1] = mergeRecords(mergeRecords(mergeRecords({}, getColumnValue.width ? {
      w: Math.round(7 * getColumnValue.width)
    } : {}), getColumnValue.hidden ? {
      hd: 1
    } : {}), void 0 !== computedValueQuinary ? {
      s: computedValueQuinary
    } : {}));
    numericValueSecondary = Math.max(numericValueSecondary, numericValueTertiary);
  }
  var secondaryUuidList: DynamicValue[] = [];
  Object.keys(recordItemSecondary._merges || {}).forEach(function (this: DynamicValue, entryItemTertiary?: DynamicValue) {
    var modelValue = recordItemSecondary._merges[entryItemTertiary].model;
    secondaryUuidList.push({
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
  return recordItemSecondary.getImages().forEach(function (this: DynamicValue, entryItemQuaternary?: DynamicValue, itemIndexTertiary?: DynamicValue) {
    var getImageValueSecondary = getImageValue.getImage(Number(entryItemQuaternary.imageId)),
      selectedValueQuinary = getImageValueSecondary && getImageValueSecondary.buffer,
      selectedValueSenary = getImageValueSecondary && getImageValueSecondary.base64 ? getImageValueSecondary.base64.replace(/^data:image\/[^;]+;base64,/i, "") : selectedValueQuinary ? function (this: DynamicValue, resultValue?: DynamicValue) {
        for (var selectedValueOctonary = resultValue instanceof Uint8Array ? resultValue : new Uint8Array(resultValue), textPayload = "", numericValueQuaternary = 0; numericValueQuaternary < selectedValueOctonary.length; numericValueQuaternary += 8192) textPayload += String.fromCharCode.apply(String, toArray(selectedValueOctonary.subarray(numericValueQuaternary, numericValueQuaternary + 8192)));
        return btoa(textPayload);
      }(selectedValueQuinary) : "";
    if (selectedValueSenary && getImageValueSecondary.extension && entryItemQuaternary.range && entryItemQuaternary.range.tl) {
      var tlValue = entryItemQuaternary.range.tl,
        selectedValueSeptenary = entryItemQuaternary.range.br || tlValue;
      itemList.push({
        id: "".concat(derivedList, "-image-").concat(itemIndexTertiary + 1),
        name: "图片 ".concat(itemIndexTertiary + 1),
        dataUrl: "data:image/".concat("jpg" === getImageValueSecondary.extension ? "jpeg" : getImageValueSecondary.extension, ";base64,").concat(selectedValueSenary),
        sheetId: derivedList,
        anchor: mergeRecords({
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
      mergeData: secondaryUuidList,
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
function importExcelTemplate(this: DynamicValue, cellValue?: DynamicValue, rowValue?: DynamicValue, _extraArg3?: DynamicValue, _extraArg4?: DynamicValue, _extraArg5?: DynamicValue, _extraArg6?: DynamicValue, _extraArg7?: DynamicValue, _extraArg8?: DynamicValue) {
  return aResult.apply(this, arguments);
}
var aResult: DynamicValue = function (this: DynamicValue, _extraArg1?: DynamicValue, _extraArg2?: DynamicValue, _extraArg3?: DynamicValue, _extraArg4?: DynamicValue, _extraArg5?: DynamicValue, _extraArg6?: DynamicValue, _extraArg7?: DynamicValue, _extraArg8?: DynamicValue) {
  return aResult = runTask(getTaskRuntime().mark(function resolveValueSecondary(this: DynamicValue, recordItem?: DynamicValue, itemIndexQuaternary?: DynamicValue) {
    var localValue: DynamicValue, currentFieldValueSecondary: DynamicValue, currentFieldValueTertiary: DynamicValue, currentFieldValueQuaternary: DynamicValue, currentFieldValueQuinary: DynamicValue, currentFieldValueSenary: DynamicValue, currentFieldValueSeptenary: DynamicValue, currentFieldValueOctonary: DynamicValue, currentFieldValueNonary: DynamicValue, currentFieldValueDenary: DynamicValue, currentFieldValueAuxiliary: DynamicValue, currentFieldValueAlternate: DynamicValue, currentFieldValueBackup: DynamicValue;
    return getTaskRuntime().wrap(function (this: DynamicValue, prevValue?: DynamicValue) {
      for (;;) switch (prevValue.prev = prevValue.next) {
        case 0:
          if (recordItem) {
            prevValue.next = 2;
            break;
          }
          throw new Error("请选择 Excel 文件");
        case 2:
          return prevValue.next = 4, Promise.resolve().then(function (this: DynamicValue) {
            return exceljsModule;
          });
        case 4:
          return localValue = prevValue.sent, currentFieldValueSecondary = localValue.default || localValue, currentFieldValueTertiary = new currentFieldValueSecondary.Workbook(), prevValue.t0 = currentFieldValueTertiary.xlsx, prevValue.next = 10, recordItem.arrayBuffer();
        case 10:
          return prevValue.t1 = prevValue.sent, prevValue.next = 13, prevValue.t0.load.call(prevValue.t0, prevValue.t1);
        case 13:
          if (currentFieldValueTertiary.worksheets.length) {
            prevValue.next = 15;
            break;
          }
          throw new Error("Excel 文件中没有工作表");
        case 15:
          if (currentFieldValueQuaternary = {}, currentFieldValueQuinary = [], currentFieldValueSenary = {}, currentFieldValueSeptenary = new Map(), currentFieldValueOctonary = [], currentFieldValueTertiary.worksheets.forEach(function (this: DynamicValue, entryItemQuinary?: DynamicValue, itemIndexQuinary?: DynamicValue) {
            var computedValueOctonary = btoaResult(entryItemQuinary, currentFieldValueTertiary, itemIndexQuinary, currentFieldValueSenary, currentFieldValueSeptenary);
            currentFieldValueQuaternary[computedValueOctonary.sheetId] = computedValueOctonary.sheet;
            currentFieldValueQuinary.push(computedValueOctonary.sheetId);
            currentFieldValueOctonary.push.apply(currentFieldValueOctonary, toArray(computedValueOctonary.images));
          }), !(currentFieldValueOctonary.reduce(function (this: DynamicValue, accumulator?: DynamicValue, currentItem?: DynamicValue) {
            return accumulator + String(currentItem.dataUrl || "").length;
          }, 0) > 7340032)) {
            prevValue.next = 24;
            break;
          }
          throw new Error("Excel 模板中的图片总大小超过 7 MB");
        case 24:
          return currentFieldValueNonary = currentFieldValueQuaternary[currentFieldValueQuinary[0]], currentFieldValueDenary = Math.min(Math.max(Object.keys(currentFieldValueNonary.cellData).length - 1, 1), 2), currentFieldValueAuxiliary = currentFieldValueTertiary.worksheets[0], currentFieldValueAlternate = ({
            1: "Letter",
            66: "A2",
            8: "A3",
            9: "A4",
            11: "A5",
            70: "A6"
          } as Record<string, DynamicValue>)[Number(currentFieldValueAuxiliary.pageSetup && currentFieldValueAuxiliary.pageSetup.paperSize)] || "A4", currentFieldValueBackup = currentFieldValueAuxiliary.headerFooter || {}, prevValue.abrupt("return", {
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
              paperSize: currentFieldValueAlternate,
              orientation: currentFieldValueAuxiliary.pageSetup && "portrait" === currentFieldValueAuxiliary.pageSetup.orientation ? "portrait" : "landscape",
              repeatHeader: Boolean(currentFieldValueAuxiliary.pageSetup && currentFieldValueAuxiliary.pageSetup.printTitlesRow),
              repeatHeaderRows: currentFieldValueAuxiliary.pageSetup && currentFieldValueAuxiliary.pageSetup.printTitlesRow || "",
              rowsPerPage: 0,
              headerText: currentFieldValueBackup.oddHeader || "",
              footerText: currentFieldValueBackup.oddFooter || ""
            },
            bindings: {
              detailRow: currentFieldValueDenary,
              fields: []
            },
            charts: [],
            images: currentFieldValueOctonary,
            workbook: {
              id: "import-".concat(Date.now()),
              name: itemIndexQuaternary || recordItem.name.replace(/\.(xlsx|xls)$/i, ""),
              appVersion: "1.0.2",
              locale: "zhCN",
              styles: currentFieldValueSenary,
              sheetOrder: currentFieldValueQuinary,
              sheets: currentFieldValueQuaternary
            }
          });
        case 31:
        case "end":
          return prevValue.stop();
      }
    }, resolveValueSecondary);
  })), aResult.apply(this, arguments);
};
export default excelTemplateImporterModule;
export { importExcelTemplate };