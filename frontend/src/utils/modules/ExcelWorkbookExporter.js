// Recovered webpack module 03400 from chunk-ba6231fc.
// Extracted shared module 03400
import extendsHelper from "@babel/runtime/helpers/esm/extends";
import FileSaver from "file-saver";
import ExcelJS from "exceljs";
const computedValue = FileSaver;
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
  computedValueSecondary = extendsHelper({}, fontSizeRecord),
  handleAction = function (forEachValue, itemValue) {
    var selectedValue = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
    computedValueSecondary = extendsHelper(extendsHelper({}, fontSizeRecord), selectedValue);
    var workbookInstance = new ExcelJS.Workbook();
    return "[object Object]" === Object.prototype.toString.call(forEachValue) && (forEachValue = [forEachValue]), forEachValue.forEach(function (entryItem) {
      var localValue, currentValueSecondary, currentValueTertiary, currentValueQuaternary, currentValueQuinary, currentValueSenary, currentValueSeptenary, currentValueOctonary, currentValueNonary;
      if (entryItem.data.length === 0) return true;
      var addWorksheetValue = workbookInstance.addWorksheet(entryItem.name, {
        properties: {
          defaultColWidth: (null !== (localValue = entryItem.defaultColWidth) && void 0 !== localValue ? localValue : computedValueSecondary.sheetColWidth - 5) / 8,
          defaultRowHeight: 0.75 * (null !== (currentValueSecondary = entryItem.defaultRowHeight) && void 0 !== currentValueSecondary ? currentValueSecondary : computedValueSecondary.sheetRowHeight)
        }
      });
      return currentValueTertiary = null == entryItem || null === (currentValueQuaternary = entryItem.config) || void 0 === currentValueQuaternary ? void 0 : currentValueQuaternary.merge, currentValueQuinary = null == entryItem || null === (currentValueSenary = entryItem.config) || void 0 === currentValueSenary ? void 0 : currentValueSenary.borderInfo, currentValueSeptenary = null == entryItem ? void 0 : entryItem.celldata, handleActionQuinary(entryItem.data, addWorksheetValue), handleActionTertiary(entryItem.config.merge, addWorksheetValue), handleActionQuaternary(entryItem, addWorksheetValue), function () {
        var selectedValueSecondary = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {},
          selectedValueTertiary = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {},
          selectedValueQuaternary = arguments.length > 2 ? arguments[2] : void 0;
        Object.keys(selectedValueSecondary).forEach(function (entryItemSecondary) {
          selectedValueQuaternary.getColumn(+entryItemSecondary + 1).width = (selectedValueSecondary[entryItemSecondary] - 5) / 8;
        });
        Object.keys(selectedValueTertiary).forEach(function (entryItemTertiary) {
          selectedValueQuaternary.getRow(+entryItemTertiary + 1).height = 0.75 * selectedValueTertiary[entryItemTertiary];
        });
      }(null == entryItem || null === (currentValueOctonary = entryItem.config) || void 0 === currentValueOctonary ? void 0 : currentValueOctonary.columnlen, null == entryItem || null === (currentValueNonary = entryItem.config) || void 0 === currentValueNonary ? void 0 : currentValueNonary.rowlen, addWorksheetValue), true;
    }), workbookInstance.xlsx.writeBuffer().then(function (currentValue) {
      itemValue(currentValue);
    });
  },
  handleActionSecondary = function (forEachValueSecondary, entryValue) {
    var workbookInstanceSecondary = new ExcelJS.Workbook();
    return "[object Object]" === Object.prototype.toString.call(forEachValueSecondary) && (forEachValueSecondary = [forEachValueSecondary]), forEachValueSecondary.forEach(function (entryItemQuaternary) {
      if (entryItemQuaternary.data.length === 0) return true;
      var addWorksheetValueSecondary = workbookInstanceSecondary.addWorksheet(entryItemQuaternary.name),
        selectedValueQuinary = entryItemQuaternary.config && entryItemQuaternary.config.merge || {},
        selectedValueSenary = entryItemQuaternary.config && entryItemQuaternary.config.borderInfo || {};
      return handleActionQuinary(entryItemQuaternary.data, addWorksheetValueSecondary), handleActionTertiary(selectedValueQuinary, addWorksheetValueSecondary), handleActionQuaternary(selectedValueSenary, addWorksheetValueSecondary), true;
    }), workbookInstanceSecondary.xlsx.writeBuffer().then(function (dataValue) {
      var blobInstance = new Blob([dataValue], {
        type: "application/vnd.ms-excel;charset=utf-8"
      });
      computedValue.a.saveAs(blobInstance, "".concat(entryValue, ".xlsx"));
    });
  },
  handleActionTertiary = function () {
    var selectedValueSeptenary = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {},
      selectedValueOctonary = arguments.length > 1 ? arguments[1] : void 0;
    Object.values(selectedValueSeptenary).forEach(function (entryItemQuinary) {
      selectedValueOctonary.mergeCells(entryItemQuinary.r + 1, entryItemQuinary.c + 1, entryItemQuinary.r + entryItemQuinary.rs, entryItemQuinary.c + entryItemQuinary.cs);
    });
  },
  handleActionQuaternary = function (forEachValueTertiary, getCellValue) {
    Array.isArray(forEachValueTertiary) && forEachValueTertiary.forEach(function (entryItemSenary) {
      if ("range" === entryItemSenary.rangeType) {
        for (var computedValueTertiary = handleActionNonary(entryItemSenary.borderType, entryItemSenary.style, entryItemSenary.color), memberValue = entryItemSenary.range[0], rowValue = memberValue.row, columnValue = memberValue.column, combinedText = rowValue[0] + 1; combinedText < rowValue[1] + 2; combinedText++) for (var combinedTextSecondary = columnValue[0] + 1; combinedTextSecondary < columnValue[1] + 2; combinedTextSecondary++) getCellValue.getCell(combinedText, combinedTextSecondary).border = computedValueTertiary;
      }
      if ("cell" === entryItemSenary.rangeType) {
        var fieldValue = entryItemSenary.value,
          colIndexValue = fieldValue.col_index,
          rowIndexValue = fieldValue.row_index,
          mergedObject = Object.assign({}, entryItemSenary.value);
        delete mergedObject.col_index;
        delete mergedObject.row_index;
        var computedValueQuaternary = function (optionValue) {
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
          for (var currentValueDenary in optionValue) -1 === optionValue[currentValueDenary].color.indexOf("rgb") ? resultRecord[entityRecord.type[currentValueDenary]] = {
            style: entityRecord.style[optionValue[currentValueDenary].style],
            color: {
              argb: optionValue[currentValueDenary].color.replace("#", "")
            }
          } : resultRecord[entityRecord.type[currentValueDenary]] = {
            style: entityRecord.style[optionValue[currentValueDenary].style],
            color: {
              argb: optionValue[currentValueDenary].color
            }
          };
          return resultRecord;
        }(mergedObject);
        getCellValue.getCell(rowIndexValue + 1, colIndexValue + 1).border = computedValueQuaternary;
      }
    });
  },
  handleActionQuinary = function (forEachValueQuaternary, getCellValueSecondary) {
    Array.isArray(forEachValueQuaternary) && forEachValueQuaternary.forEach(function (entryItemSeptenary, itemIndex) {
      entryItemSeptenary.every(function (entryItemOctonary, itemIndexSecondary) {
        if (!entryItemOctonary) return true;
        var computedValueQuinary = handleActionSenary(entryItemOctonary.bg),
          computedValueSenary = handleActionSeptenary(entryItemOctonary.ff, entryItemOctonary.fc, entryItemOctonary.bl, entryItemOctonary.it, entryItemOctonary.fs, entryItemOctonary.cl, entryItemOctonary.ul),
          computedValueSeptenary = handleActionOctonary(entryItemOctonary.vt, entryItemOctonary.ht, entryItemOctonary.tb, entryItemOctonary.tr),
          textValue = "";
        entryItemOctonary.f ? textValue = {
          formula: entryItemOctonary.f,
          result: entryItemOctonary.v
        } : !entryItemOctonary.v && entryItemOctonary.ct && entryItemOctonary.ct.s ? entryItemOctonary.ct.s.forEach(function (entryItemNonary) {
          textValue += entryItemNonary.v;
        }) : textValue = entryItemOctonary.v;
        var computedValueOctonary = function (inputValue) {
            var charCodeAtValue = "A".charCodeAt(0),
              combinedTextTertiary = "Z".charCodeAt(0) - charCodeAtValue + 1,
              textValueSecondary = "";
            for (; inputValue >= 0;) {
              textValueSecondary = String.fromCharCode(inputValue % combinedTextTertiary + charCodeAtValue) + textValueSecondary;
              inputValue = Math.floor(inputValue / combinedTextTertiary) - 1;
            }
            return textValueSecondary;
          }(itemIndexSecondary),
          getCellValueTertiary = getCellValueSecondary.getCell(computedValueOctonary + (itemIndex + 1));
        for (var currentValueAuxiliary in computedValueQuinary) {
          getCellValueTertiary.fill = computedValueQuinary;
          break;
        }
        return getCellValueTertiary.font = computedValueSenary, getCellValueTertiary.alignment = computedValueSeptenary, getCellValueTertiary.value = textValue, true;
      });
    });
  },
  handleActionSenary = function (replaceValue) {
    return replaceValue ? {
      type: "pattern",
      pattern: "solid",
      fgColor: {
        argb: replaceValue.replace("#", "")
      }
    } : {};
  },
  handleActionSeptenary = function () {
    var selectedValueNonary = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0,
      selectedValueDenary = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0,
      selectedValueAuxiliary = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0,
      selectedValueAlternate = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : 0,
      selectedValueBackup = arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : 0,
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
      name: "number" == typeof selectedValueNonary ? num2blRecord[selectedValueNonary] : selectedValueNonary,
      family: 1,
      size: arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : 10,
      color: {
        argb: (arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : "#000000").replace("#", "")
      },
      bold: num2blRecord.num2bl(selectedValueDenary),
      italic: num2blRecord.num2bl(selectedValueAuxiliary),
      underline: num2blRecord.num2bl(selectedValueBackup),
      strike: num2blRecord.num2bl(selectedValueAlternate)
    };
  },
  handleActionOctonary = function () {
    var selectedValueCached = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : "default",
      selectedValueCandidate = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "default",
      selectedValueCaptured = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : "default",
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
      horizontal: verticalRecord.horizontal[selectedValueCached],
      wrapText: verticalRecord.wrapText[selectedValueCandidate],
      textRotation: verticalRecord.textRotation[selectedValueCaptured]
    };
  },
  handleActionNonary = function (cellValue) {
    var selectedValueCombined = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "#000";
    if (!cellValue) return {};
    var entityRecordSecondary = {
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
        style: entityRecordSecondary.style[arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1],
        color: {
          argb: selectedValueCombined.replace("#", "")
        }
      },
      resultRecordSecondary = {};
    return "all" === entityRecordSecondary.type[cellValue] ? (resultRecordSecondary.top = styleRecord, resultRecordSecondary.right = styleRecord, resultRecordSecondary.bottom = styleRecord, resultRecordSecondary.left = styleRecord) : resultRecordSecondary[entityRecordSecondary.type[cellValue]] = styleRecord, resultRecordSecondary;
  };
export { handleAction as exportWorkbookToBuffer };
export { handleActionSecondary as saveWorkbookAsExcel };