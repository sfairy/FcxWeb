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
function stringResult(this: DynamicValue) {
  var selectedValue: DynamicValue = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : new Date(),
    handleAction: DynamicValue = function (this: DynamicValue, fieldValue?: DynamicValue) {
      return String(fieldValue).padStart(2, "0");
    };
  return "".concat(selectedValue.getFullYear(), "-").concat(handleAction(selectedValue.getMonth() + 1), "-").concat(handleAction(selectedValue.getDate()));
}
function formattedText(this: DynamicValue, argbValue?: DynamicValue) {
  if (!argbValue) return "";
  if (argbValue.argb) {
    var stringValue: DynamicValue = String(argbValue.argb);
    return stringValue.length === 8 ? "#".concat(stringValue.slice(2)) : "#".concat(stringValue);
  }
  return argbValue.rgb ? String(argbValue.rgb).startsWith("#") ? argbValue.rgb : "#".concat(argbValue.rgb) : "";
}
function getResult(this: DynamicValue, fieldValue?: DynamicValue, entryValue?: DynamicValue, hasValue?: DynamicValue) {
  var computedValue: DynamicValue = function (this: DynamicValue, ...args: DynamicValue[]) {
    var endpointMap: DynamicValue = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {},
      resultRecord: Record<string, DynamicValue> = {};
    if (endpointMap.font) {
      endpointMap.font.name && (resultRecord.ff = endpointMap.font.name);
      endpointMap.font.size && (resultRecord.fs = Number(endpointMap.font.size));
      endpointMap.font.bold && (resultRecord.bl = 1);
      endpointMap.font.italic && (resultRecord.it = 1);
      endpointMap.font.strike && (resultRecord.st = {
        s: 1
      });
      endpointMap.font.underline && (resultRecord.ul = {
        s: 1
      });
      var computedValue: DynamicValue = formattedText(endpointMap.font.color);
      computedValue && (resultRecord.cl = {
        rgb: computedValue
      });
    }
    var computedValue2: DynamicValue = formattedText(endpointMap.fill && endpointMap.fill.fgColor);
    if (computedValue2 && (resultRecord.bg = {
      rgb: computedValue2
    }), endpointMap.alignment && (resultRecord.ht = ({
      left: 1,
      center: 2,
      right: 3
    } as Record<string, DynamicValue>)[endpointMap.alignment.horizontal] || 1, resultRecord.vt = ({
      top: 1,
      middle: 2,
      bottom: 3
    } as Record<string, DynamicValue>)[endpointMap.alignment.vertical] || 2, endpointMap.alignment.wrapText && (resultRecord.tb = 3), endpointMap.alignment.shrinkToFit && (resultRecord.stf = 1), endpointMap.alignment.textRotation && (resultRecord.tr = {
      a: Number(endpointMap.alignment.textRotation)
    })), endpointMap.numFmt && (resultRecord.n = {
      pattern: endpointMap.numFmt
    }), endpointMap.border) {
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
        var itemValue: DynamicValue = endpointMap.border[entryItem];
        if (itemValue && thinRecord[itemValue.style]) {
          var computedValue: DynamicValue = formattedText(itemValue.color);
          resultRecord.bd[({
            top: "t",
            right: "r",
            bottom: "b",
            left: "l"
          } as Record<string, DynamicValue>)[entryItem]] = mergeRecords({
            s: thinRecord[itemValue.style]
          }, computedValue ? {
            cl: {
              rgb: computedValue
            }
          } : {});
        }
      });
      Object.keys(resultRecord.bd).length || delete resultRecord.bd;
    }
    return resultRecord;
  }(fieldValue);
  if (Object.keys(computedValue).length) {
    var serializedData: DynamicValue = JSON.stringify(computedValue);
    if (hasValue.has(serializedData)) return hasValue.get(serializedData);
    var stringValue: DynamicValue = String(hasValue.size);
    return hasValue.set(serializedData, stringValue), entryValue[stringValue] = computedValue, stringValue;
  }
}
function resolveValue(this: DynamicValue, toISOStringValue?: DynamicValue) {
  return null == toISOStringValue ? "" : toISOStringValue instanceof Date ? toISOStringValue.toISOString() : "object" === typeOfValue(toISOStringValue) ? toISOStringValue.error ? toISOStringValue.error : Object.prototype.hasOwnProperty.call(toISOStringValue, "text") ? toISOStringValue.text : Object.prototype.hasOwnProperty.call(toISOStringValue, "result") ? toISOStringValue.result : Array.isArray(toISOStringValue.richText) ? toISOStringValue.richText.map(function (this: DynamicValue, entryItem?: DynamicValue) {
    return entryItem.text || "";
  }).join("") : toISOStringValue.hyperlink ? toISOStringValue.text || toISOStringValue.hyperlink : JSON.stringify(toISOStringValue) : toISOStringValue;
}
function btoaResult(this: DynamicValue, recordItem?: DynamicValue, getImageValue?: DynamicValue, dataValue?: DynamicValue, optionValue?: DynamicValue, inputValue?: DynamicValue) {
  var resultRecord: DynamicValue = {},
    resultRecord2: DynamicValue = {},
    resultRecord3: DynamicValue = {},
    itemList: DynamicValue[] = [],
    numericValue: DynamicValue = 0,
    numericValue2: DynamicValue = 0;
  recordItem.eachRow({
    includeEmpty: true
  }, function (this: DynamicValue, eachCellValue?: DynamicValue, itemIndex?: DynamicValue) {
    var resultRecord: DynamicValue = {};
    eachCellValue.eachCell({
      includeEmpty: true
    }, function (this: DynamicValue, recordData?: DynamicValue, itemIndex?: DynamicValue) {
      var formulaValue: DynamicValue = recordData.formula,
        selectedValue: DynamicValue = formulaValue ? void 0 === recordData.result ? "" : resolveValue(recordData.result) : resolveValue(recordData.value),
        computedValue: DynamicValue = getResult(recordData.style, optionValue, inputValue),
        resultRecord: DynamicValue = {};
      "" !== selectedValue && (resultRecord.v = selectedValue);
      void 0 !== computedValue && (resultRecord.s = computedValue);
      formulaValue && (resultRecord.f = "=".concat(formulaValue));
      Object.keys(resultRecord).length && (resultRecord[itemIndex - 1] = resultRecord);
      Object.keys(resultRecord).length && (numericValue2 = Math.max(numericValue2, itemIndex));
    });
    Object.keys(resultRecord).length && (resultRecord[itemIndex - 1] = resultRecord);
    var computedValue: DynamicValue = getResult(eachCellValue.style, optionValue, inputValue);
    (eachCellValue.height || eachCellValue.hidden || void 0 !== computedValue) && (resultRecord2[itemIndex - 1] = mergeRecords(mergeRecords(mergeRecords({}, eachCellValue.height ? {
      h: Math.round(4 * eachCellValue.height / 3)
    } : {}), eachCellValue.hidden ? {
      hd: 1
    } : {}), void 0 !== computedValue ? {
      s: computedValue
    } : {}));
    (Object.keys(resultRecord).length || resultRecord2[itemIndex - 1]) && (numericValue = Math.max(numericValue, itemIndex));
  });
  for (var numericValue3: DynamicValue = 1; numericValue3 <= recordItem.columnCount; numericValue3 += 1) {
    var getColumnValue: DynamicValue = recordItem.getColumn(numericValue3),
      computedValue: DynamicValue = getResult(getColumnValue.style, optionValue, inputValue);
    (getColumnValue.width || getColumnValue.hidden || void 0 !== computedValue) && (resultRecord3[numericValue3 - 1] = mergeRecords(mergeRecords(mergeRecords({}, getColumnValue.width ? {
      w: Math.round(7 * getColumnValue.width)
    } : {}), getColumnValue.hidden ? {
      hd: 1
    } : {}), void 0 !== computedValue ? {
      s: computedValue
    } : {}));
    numericValue2 = Math.max(numericValue2, numericValue3);
  }
  var secondaryUuidList: DynamicValue[] = [];
  Object.keys(recordItem._merges || {}).forEach(function (this: DynamicValue, entryItem?: DynamicValue) {
    var modelValue: DynamicValue = recordItem._merges[entryItem].model;
    secondaryUuidList.push({
      startRow: modelValue.top - 1,
      startColumn: modelValue.left - 1,
      endRow: modelValue.bottom - 1,
      endColumn: modelValue.right - 1
    });
    numericValue = Math.max(numericValue, modelValue.bottom);
    numericValue2 = Math.max(numericValue2, modelValue.right);
  });
  var derivedList: DynamicValue = "sheet-".concat(dataValue + 1),
    selectedValue: DynamicValue = Array.isArray(recordItem.views) && recordItem.views[0] || {};
  return recordItem.getImages().forEach(function (this: DynamicValue, entryItem?: DynamicValue, itemIndex?: DynamicValue) {
    var getImageValue: DynamicValue = getImageValue.getImage(Number(entryItem.imageId)),
      selectedValue: DynamicValue = getImageValue && getImageValue.buffer,
      selectedValue2: DynamicValue = getImageValue && getImageValue.base64 ? getImageValue.base64.replace(/^data:image\/[^;]+;base64,/i, "") : selectedValue ? function (this: DynamicValue, resultValue?: DynamicValue) {
        for (var selectedValue: DynamicValue = resultValue instanceof Uint8Array ? resultValue : new Uint8Array(resultValue), textPayload: DynamicValue = "", numericValue: DynamicValue = 0; numericValue < selectedValue.length; numericValue += 8192) textPayload += String.fromCharCode.apply(String, toArray(selectedValue.subarray(numericValue, numericValue + 8192)));
        return btoa(textPayload);
      }(selectedValue) : "";
    if (selectedValue2 && getImageValue.extension && entryItem.range && entryItem.range.tl) {
      var tlValue: DynamicValue = entryItem.range.tl,
        selectedValue3: DynamicValue = entryItem.range.br || tlValue;
      itemList.push({
        id: "".concat(derivedList, "-image-").concat(itemIndex + 1),
        name: "图片 ".concat(itemIndex + 1),
        dataUrl: "data:image/".concat("jpg" === getImageValue.extension ? "jpeg" : getImageValue.extension, ";base64,").concat(selectedValue2),
        sheetId: derivedList,
        anchor: mergeRecords({
          row: Math.max(Number(void 0 !== tlValue.row ? tlValue.row : tlValue.nativeRow) || 0, 0),
          column: Math.max(Number(void 0 !== tlValue.col ? tlValue.col : tlValue.nativeCol) || 0, 0),
          rowSpan: Math.max((Number(void 0 !== selectedValue3.row ? selectedValue3.row : selectedValue3.nativeRow) || 0) - (Number(void 0 !== tlValue.row ? tlValue.row : tlValue.nativeRow) || 0), 1),
          columnSpan: Math.max((Number(void 0 !== selectedValue3.col ? selectedValue3.col : selectedValue3.nativeCol) || 0) - (Number(void 0 !== tlValue.col ? tlValue.col : tlValue.nativeCol) || 0), 1)
        }, entryItem.range.ext ? {
          width: Number(entryItem.range.ext.width),
          height: Number(entryItem.range.ext.height)
        } : {})
      });
    }
  }), {
    sheetId: derivedList,
    sheet: {
      id: derivedList,
      name: recordItem.name || "工作表".concat(dataValue + 1),
      tabColor: "",
      hidden: recordItem.state && "visible" !== recordItem.state ? 1 : 0,
      freeze: {
        startRow: selectedValue.ySplit || 0,
        startColumn: selectedValue.xSplit || 0,
        xSplit: selectedValue.xSplit || 0,
        ySplit: selectedValue.ySplit || 0
      },
      rowCount: Math.max(numericValue, 40),
      columnCount: Math.max(numericValue2, 12),
      zoomRatio: 1,
      scrollTop: 0,
      scrollLeft: 0,
      defaultColumnWidth: recordItem.properties.defaultColWidth ? Math.round(7 * recordItem.properties.defaultColWidth) : 120,
      defaultRowHeight: recordItem.properties.defaultRowHeight ? 4 * recordItem.properties.defaultRowHeight / 3 : 28,
      mergeData: secondaryUuidList,
      cellData: resultRecord,
      rowData: resultRecord2,
      columnData: resultRecord3,
      rowHeader: {
        width: 46
      },
      columnHeader: {
        height: 20
      },
      showGridlines: recordItem.views && recordItem.views[0] && false === recordItem.views[0].showGridLines ? 0 : 1,
      rightToLeft: 0
    },
    styles: optionValue,
    images: itemList
  };
}
function importExcelTemplate(this: DynamicValue, cellValue?: DynamicValue, rowValue?: DynamicValue) {
  return aResult.apply(this, arguments);
}
var aResult: DynamicValue = function (this: DynamicValue) {
  return aResult = runTask(getTaskRuntime().mark(function resolveValue(this: DynamicValue, recordItem?: DynamicValue, itemIndex?: DynamicValue) {
    var localValue: DynamicValue, fieldValue: DynamicValue, fieldValue2: DynamicValue, fieldValue3: DynamicValue, fieldValue4: DynamicValue, fieldValue5: DynamicValue, fieldValue6: DynamicValue, fieldValue7: DynamicValue, fieldValue8: DynamicValue, fieldValue9: DynamicValue, fieldValue10: DynamicValue, fieldValue11: DynamicValue, fieldValue12: DynamicValue;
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
          return localValue = prevValue.sent, fieldValue = localValue.default || localValue, fieldValue2 = new fieldValue.Workbook(), prevValue.t0 = fieldValue2.xlsx, prevValue.next = 10, recordItem.arrayBuffer();
        case 10:
          return prevValue.t1 = prevValue.sent, prevValue.next = 13, prevValue.t0.load.call(prevValue.t0, prevValue.t1);
        case 13:
          if (fieldValue2.worksheets.length) {
            prevValue.next = 15;
            break;
          }
          throw new Error("Excel 文件中没有工作表");
        case 15:
          if (fieldValue3 = {}, fieldValue4 = [], fieldValue5 = {}, fieldValue6 = new Map(), fieldValue7 = [], fieldValue2.worksheets.forEach(function (this: DynamicValue, entryItem?: DynamicValue, itemIndex?: DynamicValue) {
            var computedValue: DynamicValue = btoaResult(entryItem, fieldValue2, itemIndex, fieldValue5, fieldValue6);
            fieldValue3[computedValue.sheetId] = computedValue.sheet;
            fieldValue4.push(computedValue.sheetId);
            fieldValue7.push.apply(fieldValue7, toArray(computedValue.images));
          }), !(fieldValue7.reduce(function (this: DynamicValue, accumulator?: DynamicValue, currentItem?: DynamicValue) {
            return accumulator + String(currentItem.dataUrl || "").length;
          }, 0) > 7340032)) {
            prevValue.next = 24;
            break;
          }
          throw new Error("Excel 模板中的图片总大小超过 7 MB");
        case 24:
          return fieldValue8 = fieldValue3[fieldValue4[0]], fieldValue9 = Math.min(Math.max(Object.keys(fieldValue8.cellData).length - 1, 1), 2), fieldValue10 = fieldValue2.worksheets[0], fieldValue11 = ({
            1: "Letter",
            66: "A2",
            8: "A3",
            9: "A4",
            11: "A5",
            70: "A6"
          } as Record<string, DynamicValue>)[Number(fieldValue10.pageSetup && fieldValue10.pageSetup.paperSize)] || "A4", fieldValue12 = fieldValue10.headerFooter || {}, prevValue.abrupt("return", {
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
              paperSize: fieldValue11,
              orientation: fieldValue10.pageSetup && "portrait" === fieldValue10.pageSetup.orientation ? "portrait" : "landscape",
              repeatHeader: Boolean(fieldValue10.pageSetup && fieldValue10.pageSetup.printTitlesRow),
              repeatHeaderRows: fieldValue10.pageSetup && fieldValue10.pageSetup.printTitlesRow || "",
              rowsPerPage: 0,
              headerText: fieldValue12.oddHeader || "",
              footerText: fieldValue12.oddFooter || ""
            },
            bindings: {
              detailRow: fieldValue9,
              fields: []
            },
            charts: [],
            images: fieldValue7,
            workbook: {
              id: "import-".concat(Date.now()),
              name: itemIndex || recordItem.name.replace(/\.(xlsx|xls)$/i, ""),
              appVersion: "1.0.2",
              locale: "zhCN",
              styles: fieldValue5,
              sheetOrder: fieldValue4,
              sheets: fieldValue3
            }
          });
        case 31:
        case "end":
          return prevValue.stop();
      }
    }, resolveValue);
  })), aResult.apply(this, arguments);
};
export default excelTemplateImporterModule;
export { importExcelTemplate };