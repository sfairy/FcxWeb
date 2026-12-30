// Recovered webpack module 03400 from chunk-ba6231fc.
import { interopDefault } from "@/utils/runtime";
// Extracted shared module 03400
import extendsHelper from "@babel/runtime/helpers/esm/extends";
import * as fileSaver2 from "@/constants/modules/fileSaver";
import * as exceljs from "@/constants/modules/exceljs";
const computedValue = interopDefault(fileSaver2.fileSaver !== undefined ? fileSaver2.fileSaver : fileSaver2.default !== undefined ? fileSaver2.default : fileSaver2);
var fontSizeRecord = {
    fontSize: 10,
    fontColor: "#000000",
    vertical: "middle",
    horizontal: "left",
    wrapText: false,
    textRotation: 0,
    sheetRowHeight: 19,
    sheetColWidth: 73
  },
  computedValue2 = extendsHelper({}, fontSizeRecord),
  handleAction = function (forEachValue, itemValue) {
    var selectedValue = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
    computedValue2 = extendsHelper(extendsHelper({}, fontSizeRecord), selectedValue);
    var workbookInstance = new exceljs.Workbook();
    return "[object Object]" === Object.prototype.toString.call(forEachValue) && (forEachValue = [forEachValue]), forEachValue.forEach(function (item) {
      var localValue, localValue2, localValue3, localValue4, localValue5, localValue6, localValue7, localValue8, localValue9;
      if (item.data.length === 0) return true;
      var addWorksheetValue = workbookInstance.addWorksheet(item.name, {
        properties: {
          defaultColWidth: (null !== (localValue = item.defaultColWidth) && void 0 !== localValue ? localValue : computedValue2.sheetColWidth - 5) / 8,
          defaultRowHeight: 0.75 * (null !== (localValue2 = item.defaultRowHeight) && void 0 !== localValue2 ? localValue2 : computedValue2.sheetRowHeight)
        }
      });
      return localValue3 = null == item || null === (localValue4 = item.config) || void 0 === localValue4 ? void 0 : localValue4.merge, localValue5 = null == item || null === (localValue6 = item.config) || void 0 === localValue6 ? void 0 : localValue6.borderInfo, localValue7 = null == item ? void 0 : item.celldata, handleAction5(item.data, addWorksheetValue), handleAction3(item.config.merge, addWorksheetValue), handleAction4(item, addWorksheetValue), function () {
        var selectedValue2 = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {},
          selectedValue3 = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {},
          selectedValue4 = arguments.length > 2 ? arguments[2] : void 0;
        Object.keys(selectedValue2).forEach(function (item2) {
          selectedValue4.getColumn(+item2 + 1).width = (selectedValue2[item2] - 5) / 8;
        });
        Object.keys(selectedValue3).forEach(function (item3) {
          selectedValue4.getRow(+item3 + 1).height = 0.75 * selectedValue3[item3];
        });
      }(null == item || null === (localValue8 = item.config) || void 0 === localValue8 ? void 0 : localValue8.columnlen, null == item || null === (localValue9 = item.config) || void 0 === localValue9 ? void 0 : localValue9.rowlen, addWorksheetValue), true;
    }), workbookInstance.xlsx.writeBuffer().then(function (currentValue) {
      itemValue(currentValue);
    });
  },
  handleAction2 = function (forEachValue2, entryValue) {
    var workbookInstance2 = new exceljs.Workbook();
    return "[object Object]" === Object.prototype.toString.call(forEachValue2) && (forEachValue2 = [forEachValue2]), forEachValue2.forEach(function (item4) {
      if (item4.data.length === 0) return true;
      var addWorksheetValue2 = workbookInstance2.addWorksheet(item4.name),
        selectedValue5 = item4.config && item4.config.merge || {},
        selectedValue6 = item4.config && item4.config.borderInfo || {};
      return handleAction5(item4.data, addWorksheetValue2), handleAction3(selectedValue5, addWorksheetValue2), handleAction4(selectedValue6, addWorksheetValue2), true;
    }), workbookInstance2.xlsx.writeBuffer().then(function (dataValue) {
      var blobInstance = new Blob([dataValue], {
        type: "application/vnd.ms-excel;charset=utf-8"
      });
      computedValue.a.saveAs(blobInstance, "".concat(entryValue, ".xlsx"));
    });
  },
  handleAction3 = function () {
    var selectedValue7 = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {},
      selectedValue8 = arguments.length > 1 ? arguments[1] : void 0;
    Object.values(selectedValue7).forEach(function (item5) {
      selectedValue8.mergeCells(item5.r + 1, item5.c + 1, item5.r + item5.rs, item5.c + item5.cs);
    });
  },
  handleAction4 = function (forEachValue3, getCellValue) {
    Array.isArray(forEachValue3) && forEachValue3.forEach(function (item6) {
      if ("range" === item6.rangeType) {
        for (var computedValue3 = handleAction9(item6.borderType, item6.style, item6.color), memberValue = item6.range[0], rowValue = memberValue.row, columnValue = memberValue.column, combinedText = rowValue[0] + 1; combinedText < rowValue[1] + 2; combinedText++) for (var combinedText2 = columnValue[0] + 1; combinedText2 < columnValue[1] + 2; combinedText2++) getCellValue.getCell(combinedText, combinedText2).border = computedValue3;
      }
      if ("cell" === item6.rangeType) {
        var fieldValue = item6.value,
          colIndexValue = fieldValue.col_index,
          rowIndexValue = fieldValue.row_index,
          mergedObject = Object.assign({}, item6.value);
        delete mergedObject.col_index;
        delete mergedObject.row_index;
        var computedValue4 = function (optionValue) {
          var resultRecord = {},
            entityRecord = {
              type: {
                l: "left",
                r: "right",
                b: "bottom",
                t: "top"
              },
              style: {
                0: "none",
                1: "thin",
                2: "hair",
                3: "dotted",
                4: "dashDot",
                5: "dashDot",
                6: "dashDotDot",
                7: "double",
                8: "medium",
                9: "mediumDashed",
                10: "mediumDashDot",
                11: "mediumDashDotDot",
                12: "slantDashDot",
                13: "thick"
              }
            };
          for (var localValue10 in optionValue) -1 === optionValue[localValue10].color.indexOf("rgb") ? resultRecord[entityRecord.type[localValue10]] = {
            style: entityRecord.style[optionValue[localValue10].style],
            color: {
              argb: optionValue[localValue10].color.replace("#", "")
            }
          } : resultRecord[entityRecord.type[localValue10]] = {
            style: entityRecord.style[optionValue[localValue10].style],
            color: {
              argb: optionValue[localValue10].color
            }
          };
          return resultRecord;
        }(mergedObject);
        getCellValue.getCell(rowIndexValue + 1, colIndexValue + 1).border = computedValue4;
      }
    });
  },
  handleAction5 = function (forEachValue4, getCellValue2) {
    Array.isArray(forEachValue4) && forEachValue4.forEach(function (item7, itemIndex) {
      item7.every(function (item8, itemIndex2) {
        if (!item8) return true;
        var computedValue5 = handleAction6(item8.bg),
          computedValue6 = handleAction7(item8.ff, item8.fc, item8.bl, item8.it, item8.fs, item8.cl, item8.ul),
          computedValue7 = handleAction8(item8.vt, item8.ht, item8.tb, item8.tr),
          textValue = "";
        item8.f ? textValue = {
          formula: item8.f,
          result: item8.v
        } : !item8.v && item8.ct && item8.ct.s ? item8.ct.s.forEach(function (item9) {
          textValue += item9.v;
        }) : textValue = item8.v;
        var computedValue8 = function (inputValue) {
            var charCodeAtValue = "A".charCodeAt(0),
              combinedText3 = "Z".charCodeAt(0) - charCodeAtValue + 1,
              textValue2 = "";
            for (; inputValue >= 0;) {
              textValue2 = String.fromCharCode(inputValue % combinedText3 + charCodeAtValue) + textValue2;
              inputValue = Math.floor(inputValue / combinedText3) - 1;
            }
            return textValue2;
          }(itemIndex2),
          getCellValue3 = getCellValue2.getCell(computedValue8 + (itemIndex + 1));
        for (var localValue11 in computedValue5) {
          getCellValue3.fill = computedValue5;
          break;
        }
        return getCellValue3.font = computedValue6, getCellValue3.alignment = computedValue7, getCellValue3.value = textValue, true;
      });
    });
  },
  handleAction6 = function (replaceValue) {
    return replaceValue ? {
      type: "pattern",
      pattern: "solid",
      fgColor: {
        argb: replaceValue.replace("#", "")
      }
    } : {};
  },
  handleAction7 = function () {
    var selectedValue9 = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0,
      selectedValue10 = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0,
      selectedValue11 = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0,
      selectedValue12 = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : 0,
      selectedValue13 = arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : 0,
      num2blRecord = {
        0: "微软雅黑",
        1: "宋体（Song）",
        2: "黑体（ST Heiti）",
        3: "楷体（ST Kaiti）",
        4: "仿宋（ST FangSong）",
        5: "新宋体（ST Song）",
        6: "华文新魏",
        7: "华文行楷",
        8: "华文隶书",
        9: "Arial",
        10: "Times New Roman ",
        11: "Tahoma ",
        12: "Verdana",
        num2bl: function (resultValue) {
          return resultValue !== 0;
        }
      };
    return {
      name: "number" == typeof selectedValue9 ? num2blRecord[selectedValue9] : selectedValue9,
      family: 1,
      size: arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : 10,
      color: {
        argb: (arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : "#000000").replace("#", "")
      },
      bold: num2blRecord.num2bl(selectedValue10),
      italic: num2blRecord.num2bl(selectedValue11),
      underline: num2blRecord.num2bl(selectedValue13),
      strike: num2blRecord.num2bl(selectedValue12)
    };
  },
  handleAction8 = function () {
    var selectedValue14 = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : "default",
      selectedValue15 = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "default",
      selectedValue16 = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : "default",
      verticalRecord = {
        vertical: {
          0: "middle",
          1: "top",
          2: "bottom",
          default: "top"
        },
        horizontal: {
          0: "center",
          1: "left",
          2: "right",
          default: "left"
        },
        wrapText: {
          0: false,
          1: false,
          2: true,
          default: false
        },
        textRotation: {
          0: 0,
          1: 45,
          2: -45,
          3: "vertical",
          4: 90,
          5: -90,
          default: 0
        }
      };
    return {
      vertical: verticalRecord.vertical[arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : "default"],
      horizontal: verticalRecord.horizontal[selectedValue14],
      wrapText: verticalRecord.wrapText[selectedValue15],
      textRotation: verticalRecord.textRotation[selectedValue16]
    };
  },
  handleAction9 = function (cellValue) {
    var selectedValue17 = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "#000";
    if (!cellValue) return {};
    var entityRecord2 = {
        type: {
          "border-all": "all",
          "border-top": "top",
          "border-right": "right",
          "border-bottom": "bottom",
          "border-left": "left"
        },
        style: {
          0: "none",
          1: "thin",
          2: "hair",
          3: "dotted",
          4: "dashDot",
          5: "dashDot",
          6: "dashDotDot",
          7: "double",
          8: "medium",
          9: "mediumDashed",
          10: "mediumDashDot",
          11: "mediumDashDotDot",
          12: "slantDashDot",
          13: "thick"
        }
      },
      styleRecord = {
        style: entityRecord2.style[arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1],
        color: {
          argb: selectedValue17.replace("#", "")
        }
      },
      resultRecord2 = {};
    return "all" === entityRecord2.type[cellValue] ? (resultRecord2.top = styleRecord, resultRecord2.right = styleRecord, resultRecord2.bottom = styleRecord, resultRecord2.left = styleRecord) : resultRecord2[entityRecord2.type[cellValue]] = styleRecord, resultRecord2;
  };
export { handleAction as exportWorkbookToBuffer };
export { handleAction2 as saveWorkbookAsExcel };