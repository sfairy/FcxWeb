// any-boundary: restored decompiled module surface
// Recovered webpack module 447a from chunk-2d0c0e80.
// Extracted shared module 447a
import * as regeneratorRuntime from "regenerator-runtime/runtime";
import * as asyncToGenerator from "@babel/runtime/helpers/asyncToGenerator";
import typeofValue from "@babel/runtime/helpers/esm/typeof";
import extendsHelper from "@babel/runtime/helpers/esm/extends";
import objectSpread from "@babel/runtime/helpers/esm/objectSpread2";
// any-boundary: runtime UMD package loads avoid type packages referencing newer compiler syntax
const univerPresets: any = require("@univerjs/presets");
const createUniver: any = univerPresets.createUniver;
const univerSheetsCore: any = require("@univerjs/preset-sheets-core");
const UniverSheetsCorePreset: any = univerSheetsCore.UniverSheetsCorePreset;
const univerZhCNLocale: any = require("@univerjs/preset-sheets-core/locales/zh-CN").default || require("@univerjs/preset-sheets-core/locales/zh-CN");
import * as formulaParser from "@/utils/modules/FormulaParser";
import * as chartRenderer from "@/utils/modules/ChartRenderer";
import * as spreadsheetFormulaEngine from "@/utils/modules/SpreadsheetFormulaEngine";
import * as spreadsheetFormulaFunctions from "@/utils/modules/SpreadsheetFormulaFunctions";
import * as reportBindingUtils from "@/utils/modules/ReportBindingUtils";
var univerReportEditorModule: Record<string, any> = {
  createReportEditor: createReportEditor,
  createReportPreview: createReportPreview
};
var widthRecord: Record<string, any> = {
  width: 320,
  height: 180
};
function cloneValue(this: any, itemValue?: any) {
  return itemValue ? JSON.parse(JSON.stringify(itemValue)) : itemValue;
}
function isFiniteResult(this: any, currentValue?: any, fieldValue?: any) {
  var numericValue = Number(currentValue);
  return Number.isFinite(numericValue) ? numericValue : fieldValue;
}
function createResult(this: any, anchorValue?: any, getFreeformRectValue?: any) {
  var selectedValue = anchorValue.anchor || {};
  if (selectedValue.freeform) return "function" == typeof getFreeformRectValue.getFreeformRect ? getFreeformRectValue.getFreeformRect(selectedValue) : {
    left: isFiniteResult(selectedValue.left, 16),
    top: isFiniteResult(selectedValue.top, 16),
    width: Math.max(isFiniteResult(selectedValue.width, widthRecord.width), 80),
    height: Math.max(isFiniteResult(selectedValue.height, widthRecord.height), 80)
  };
  if ("function" == typeof getFreeformRectValue.getAnchorRect) {
    var getAnchorRectValue = getFreeformRectValue.getAnchorRect(selectedValue);
    if (getAnchorRectValue) return {
      left: isFiniteResult(getAnchorRectValue.left, 16),
      top: isFiniteResult(getAnchorRectValue.top, 16),
      width: Math.max(isFiniteResult(getAnchorRectValue.width, widthRecord.width), 80),
      height: Math.max(isFiniteResult(getAnchorRectValue.height, widthRecord.height), 80)
    };
  }
  return {
    left: isFiniteResult(selectedValue.left, 16),
    top: isFiniteResult(selectedValue.top, 16),
    width: Math.max(isFiniteResult(selectedValue.width, widthRecord.width), 80),
    height: Math.max(isFiniteResult(selectedValue.height, widthRecord.height), 80)
  };
}
function resolveValue(this: any, rectValue?: any, leftValue?: any) {
  rectValue.rect && ["left", "top", "width", "height"].every(function (this: any, entryItem?: any) {
    return rectValue.rect[entryItem] === leftValue[entryItem];
  }) || (rectValue.rect = extendsHelper({}, leftValue), rectValue.element.style.left = "".concat(leftValue.left, "px"), rectValue.element.style.top = "".concat(leftValue.top, "px"), rectValue.element.style.width = "".concat(leftValue.width, "px"), rectValue.element.style.height = "".concat(leftValue.height, "px"));
}
function addEventListenerResult(this: any, styleValue?: any, _extraArg2?: any, _extraArg3?: any, _extraArg4?: any, _extraArg5?: any, _extraArg6?: any, _extraArg7?: any, _extraArg8?: any) {
  var selectedValueSecondary = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : [],
    selectedValueTertiary = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
  if (!styleValue || "undefined" == typeof document) return {
    update: function (this: any) {},
    resize: function (this: any) {},
    destroy: function (this: any) {}
  };
  var positionValue = styleValue.style.position;
  positionValue && "static" !== positionValue || (styleValue.style.position = "relative");
  var createElementValue = document.createElement("div");
  createElementValue.className = "report-image-overlay-layer";
  createElementValue.style.position = "absolute";
  createElementValue.style.inset = "0";
  createElementValue.style.zIndex = "100001";
  createElementValue.style.overflow = "visible";
  createElementValue.style.pointerEvents = "none";
  styleValue.appendChild(createElementValue);
  var itemList: any[] = [],
    literalValue: any = null,
    literalValueSecondary: any = null,
    flagValue = false,
    literalValueTertiary: any = null,
    handleAction = function (this: any, event?: any, elementValue?: any, entryValue?: any) {
      literalValue && literalValue();
      event.preventDefault();
      event.stopPropagation();
      var clientXValue = event.clientX,
        clientYValue = event.clientY,
        leftRecord: Record<string, any> = {
          left: parseFloat(elementValue.element.style.left) || 0,
          top: parseFloat(elementValue.element.style.top) || 0,
          width: parseFloat(elementValue.element.style.width) || widthRecord.width,
          height: parseFloat(elementValue.element.style.height) || widthRecord.height
        },
        handleActionSenary = function (this: any, eventInfo?: any) {
          var computedValue = eventInfo.clientX - clientXValue,
            computedValueSecondary = eventInfo.clientY - clientYValue,
            selectedValueQuinary = "move" === entryValue ? extendsHelper(extendsHelper({}, leftRecord), {}, {
              left: leftRecord.left + computedValue,
              top: leftRecord.top + computedValueSecondary
            }) : extendsHelper(extendsHelper({}, leftRecord), {}, {
              width: Math.max(80, leftRecord.width + computedValue),
              height: Math.max(80, leftRecord.height + computedValueSecondary)
            });
          void function (this: any, imageValue?: any, itemIndex?: any) {
            var computedValueTertiary = extendsHelper(extendsHelper({}, imageValue.image), {}, {
              anchor: extendsHelper(extendsHelper({}, imageValue.image.anchor), {}, {
                freeform: true,
                left: itemIndex.left,
                top: itemIndex.top,
                width: itemIndex.width,
                height: itemIndex.height
              })
            });
            imageValue.image = "function" == typeof selectedValueTertiary.onChange && selectedValueTertiary.onChange(cloneValue(computedValueTertiary), itemIndex) || computedValueTertiary;
            resolveValue(imageValue, itemIndex);
          }(elementValue, selectedValueQuinary);
        },
        handleActionSeptenary = function (this: any) {
          document.removeEventListener("pointermove", handleActionSenary);
          document.removeEventListener("pointerup", handleActionSeptenary);
          document.removeEventListener("pointercancel", handleActionSeptenary);
          literalValue === handleActionSeptenary && (literalValue = null);
        };
      document.addEventListener("pointermove", handleActionSenary);
      document.addEventListener("pointerup", handleActionSeptenary, {
        once: true
      });
      document.addEventListener("pointercancel", handleActionSeptenary, {
        once: true
      });
      literalValue = handleActionSeptenary;
    },
    handleActionSecondary = function (this: any) {
      literalValue && literalValue();
      itemList = [];
      createElementValue.innerHTML = "";
    },
    handleActionTertiary = function (this: any) {
      flagValue || (createElementValue.parentNode || styleValue.appendChild(createElementValue), itemList.forEach(function (this: any, entryItemSecondary?: any) {
        return resolveValue(entryItemSecondary, createResult(entryItemSecondary.image, selectedValueTertiary));
      }));
    },
    handleActionQuaternary = function (this: any, dataValue?: any) {
      flagValue || (handleActionSecondary(), itemList = (Array.isArray(dataValue) ? dataValue : []).filter(function (this: any, entryItemTertiary?: any) {
        return entryItemTertiary && entryItemTertiary.dataUrl;
      }).map(function (this: any, entryItemQuaternary?: any, itemIndexSecondary?: any) {
        return function (this: any, recordItemSecondary?: any, itemIndexTertiary?: any) {
          var selectedValueSenary = recordItemSecondary && recordItemSecondary.anchor ? recordItemSecondary.anchor : {};
          return extendsHelper(extendsHelper({}, cloneValue(recordItemSecondary || {})), {}, {
            id: recordItemSecondary && recordItemSecondary.id ? recordItemSecondary.id : "image-".concat(Date.now(), "-").concat(itemIndexTertiary),
            dataUrl: recordItemSecondary && recordItemSecondary.dataUrl ? recordItemSecondary.dataUrl : "",
            name: recordItemSecondary && recordItemSecondary.name ? recordItemSecondary.name : "图片 ".concat(itemIndexTertiary + 1),
            anchor: {
              row: Math.max(isFiniteResult(selectedValueSenary.row, 4), 0),
              column: Math.max(isFiniteResult(selectedValueSenary.column, 0), 0),
              rowSpan: Math.max(isFiniteResult(selectedValueSenary.rowSpan, 6), 1),
              columnSpan: Math.max(isFiniteResult(selectedValueSenary.columnSpan, 4), 1),
              freeform: Boolean(selectedValueSenary.freeform),
              left: isFiniteResult(selectedValueSenary.left, 16),
              top: isFiniteResult(selectedValueSenary.top, 16),
              width: Math.max(isFiniteResult(selectedValueSenary.width, widthRecord.width), 80),
              height: Math.max(isFiniteResult(selectedValueSenary.height, widthRecord.height), 80)
            }
          });
        }(entryItemQuaternary, itemIndexSecondary);
      }).map(function (this: any, entryItemQuinary?: any) {
        return function (this: any, appendChildValue?: any, recordData?: any, itemIndexQuaternary?: any, itemIndexQuinary?: any, itemIndexSenary?: any) {
          var createElementValueSecondary = document.createElement("div");
          createElementValueSecondary.className = "report-image-overlay-item";
          createElementValueSecondary.dataset.imageId = recordData.id;
          createElementValueSecondary.style.position = "absolute";
          createElementValueSecondary.style.boxSizing = "border-box";
          createElementValueSecondary.style.left = "".concat(itemIndexQuaternary.left, "px");
          createElementValueSecondary.style.top = "".concat(itemIndexQuaternary.top, "px");
          createElementValueSecondary.style.width = "".concat(itemIndexQuaternary.width, "px");
          createElementValueSecondary.style.height = "".concat(itemIndexQuaternary.height, "px");
          createElementValueSecondary.style.overflow = "hidden";
          itemIndexQuinary && (createElementValueSecondary.style.background = "#fff", createElementValueSecondary.style.border = "1px solid #bcc8d0", createElementValueSecondary.style.boxShadow = "0 2px 8px rgba(0, 0, 0, 0.08)");
          var createElementValueTertiary = document.createElement("img");
          createElementValueTertiary.src = recordData.dataUrl;
          createElementValueTertiary.alt = recordData.name || "报表图片";
          createElementValueTertiary.draggable = false;
          createElementValueTertiary.style.display = "block";
          createElementValueTertiary.style.width = "100%";
          createElementValueTertiary.style.height = "100%";
          createElementValueTertiary.style.objectFit = "contain";
          createElementValueSecondary.appendChild(createElementValueTertiary);
          var imageRecord: Record<string, any> = {
            image: recordData,
            element: createElementValueSecondary
          };
          if (itemIndexQuinary) {
            createElementValueSecondary.style.pointerEvents = "auto";
            var createElementValueQuaternary = document.createElement("div");
            createElementValueQuaternary.textContent = recordData.name || "图片";
            createElementValueQuaternary.style.position = "absolute";
            createElementValueQuaternary.style.zIndex = "2";
            createElementValueQuaternary.style.top = "0";
            createElementValueQuaternary.style.left = "0";
            createElementValueQuaternary.style.right = "0";
            createElementValueQuaternary.style.height = "25px";
            createElementValueQuaternary.style.padding = "0 28px 0 7px";
            createElementValueQuaternary.style.boxSizing = "border-box";
            createElementValueQuaternary.style.overflow = "hidden";
            createElementValueQuaternary.style.background = "rgba(255, 255, 255, 0.92)";
            createElementValueQuaternary.style.borderBottom = "1px solid #e6eaf0";
            createElementValueQuaternary.style.color = "#52606d";
            createElementValueQuaternary.style.fontSize = "11px";
            createElementValueQuaternary.style.lineHeight = "25px";
            createElementValueQuaternary.style.cursor = "move";
            createElementValueQuaternary.style.userSelect = "none";
            createElementValueSecondary.appendChild(createElementValueQuaternary);
            var createElementValueQuinary = document.createElement("button");
            createElementValueQuinary.type = "button";
            createElementValueQuinary.title = "删除图片";
            createElementValueQuinary.textContent = "×";
            createElementValueQuinary.style.position = "absolute";
            createElementValueQuinary.style.zIndex = "4";
            createElementValueQuinary.style.top = "1px";
            createElementValueQuinary.style.right = "3px";
            createElementValueQuinary.style.width = "21px";
            createElementValueQuinary.style.height = "21px";
            createElementValueQuinary.style.padding = "0";
            createElementValueQuinary.style.border = "0";
            createElementValueQuinary.style.background = "transparent";
            createElementValueQuinary.style.color = "#8c8c8c";
            createElementValueQuinary.style.fontSize = "17px";
            createElementValueQuinary.style.cursor = "pointer";
            createElementValueQuinary.addEventListener("pointerdown", function (this: any, eventPayload?: any) {
              eventPayload.preventDefault();
              eventPayload.stopPropagation();
              itemIndexSenary.onRemove && itemIndexSenary.onRemove(imageRecord.image);
            });
            createElementValueSecondary.appendChild(createElementValueQuinary);
            var createElementValueSenary = document.createElement("div");
            createElementValueSenary.style.position = "absolute";
            createElementValueSenary.style.zIndex = "3";
            createElementValueSenary.style.right = "1px";
            createElementValueSenary.style.bottom = "1px";
            createElementValueSenary.style.width = "15px";
            createElementValueSenary.style.height = "15px";
            createElementValueSenary.style.background = "linear-gradient(135deg, transparent 48%, #1677ff 49%, #1677ff 58%, transparent 59%), linear-gradient(135deg, transparent 63%, #1677ff 64%, #1677ff 73%, transparent 74%)";
            createElementValueSenary.style.cursor = "nwse-resize";
            createElementValueSenary.style.userSelect = "none";
            createElementValueSecondary.appendChild(createElementValueSenary);
            imageRecord.interaction = {
              toolbar: createElementValueQuaternary,
              resizeHandle: createElementValueSenary,
              removeButton: createElementValueQuinary
            };
          }
          return createElementValueSecondary.addEventListener("pointerdown", function (this: any, eventData?: any) {
            itemIndexSenary.onSelect && itemIndexSenary.onSelect(imageRecord.image);
            itemIndexQuinary && eventData.target !== imageRecord.interaction.removeButton && eventData.target !== imageRecord.interaction.resizeHandle && itemIndexSenary.beginMove(eventData, imageRecord);
          }), itemIndexQuinary && imageRecord.interaction.resizeHandle.addEventListener("pointerdown", function (this: any, optionValue?: any) {
            return itemIndexSenary.beginResize(optionValue, imageRecord);
          }), appendChildValue.appendChild(createElementValueSecondary), imageRecord;
        }(createElementValue, entryItemQuinary, createResult(entryItemQuinary, selectedValueTertiary), selectedValueTertiary.editable, {
          beginMove: function (this: any, inputValue?: any, resultValue?: any) {
            return handleAction(inputValue, resultValue, "move");
          },
          beginResize: function (this: any, cellValue?: any, rowValue?: any) {
            return handleAction(cellValue, rowValue, "resize");
          },
          onSelect: selectedValueTertiary.onSelect,
          onRemove: function (this: any, payloadValue?: any) {
            selectedValueTertiary.onRemove && selectedValueTertiary.onRemove(payloadValue);
          }
        });
      }), handleActionTertiary());
    },
    handleActionQuinary = function (this: any) {
      null === literalValueTertiary && (literalValueTertiary = window.requestAnimationFrame(function (this: any) {
        literalValueTertiary = null;
        handleActionTertiary();
      }));
    };
  window.addEventListener("resize", handleActionQuinary);
  styleValue.addEventListener("scroll", handleActionQuinary, true);
  var selectedValueQuaternary = selectedValueTertiary.observeContainer || styleValue;
  return "undefined" != typeof MutationObserver && (literalValueSecondary = new MutationObserver(handleActionTertiary)).observe(selectedValueQuaternary, {
    childList: true,
    subtree: true
  }), handleActionQuaternary(selectedValueSecondary), {
    update: handleActionQuaternary,
    resize: handleActionTertiary,
    destroy: function (this: any) {
      flagValue || (flagValue = true, null !== literalValueTertiary && window.cancelAnimationFrame(literalValueTertiary), window.removeEventListener("resize", handleActionQuinary), styleValue.removeEventListener("scroll", handleActionQuinary, true), literalValueSecondary && literalValueSecondary.disconnect(), handleActionSecondary(), createElementValue.remove(), positionValue && "static" !== positionValue || (styleValue.style.position = positionValue));
    }
  };
}
var textValue = "1.0.2",
  textValueSecondary = "report";
function cloneValueSecondary(this: any, fieldValueSecondary?: any) {
  return fieldValueSecondary ? JSON.parse(JSON.stringify(fieldValueSecondary)) : fieldValueSecondary;
}
function resolveValueSecondary(this: any, toUpperCaseValue?: any) {
  if ("string" != typeof toUpperCaseValue || !/^[A-Za-z]{1,3}$/.test(toUpperCaseValue)) return -1;
  for (var normalizedText = toUpperCaseValue.toUpperCase(), numericValueSecondary = 0, numericValueTertiary = 0; numericValueTertiary < normalizedText.length; numericValueTertiary++) numericValueSecondary = 26 * numericValueSecondary + (normalizedText.charCodeAt(numericValueTertiary) - 64);
  return numericValueSecondary - 1;
}
function resolveValueTertiary(this: any, trimValue?: any) {
  if ("string" != typeof trimValue) return null;
  var matchValue = trimValue.trim().toUpperCase().match(/^\$?([A-Z]{1,3})\$?(\d{1,7})$/);
  if (!matchValue) return null;
  var computedValueQuaternary = resolveValueSecondary(matchValue[1]),
    computedValueQuinary = Number(matchValue[2]) - 1;
  return computedValueQuaternary < 0 || !Number.isFinite(computedValueQuinary) || computedValueQuinary < 0 ? null : {
    row: computedValueQuinary,
    column: computedValueQuaternary
  };
}
function createResultSecondary(this: any, editorValue?: any, fieldValueTertiary?: any, fieldValueQuaternary?: any) {
  return editorValue && "univer" === editorValue.editor && editorValue.workbook && editorValue.workbook.sheets ? cloneValueSecondary(editorValue.workbook) : function (this: any, fieldValueQuinary?: any, itemIndexSeptenary?: any) {
    var selectedValueSeptenary = Array.isArray(itemIndexSeptenary) && itemIndexSeptenary.length ? itemIndexSeptenary : [{
        name: "dataValue",
        label: "数据值",
        type: "number"
      }],
      maxValue = Math.max(selectedValueSeptenary.length, 8),
      resultRecord: Record<string, any> = {
        0: {
          0: {
            v: fieldValueQuinary || "未命名报表"
          }
        },
        1: selectedValueSeptenary.reduce(function (this: any, accumulator?: any, currentItem?: any, currentItemSecondary?: any) {
          return accumulator[currentItemSecondary] = {
            v: currentItem.label || currentItem.name
          }, accumulator;
        }, {}),
        2: selectedValueSeptenary.reduce(function (this: any, accumulatorSecondary?: any, currentItemTertiary?: any, currentItemQuaternary?: any) {
          return accumulatorSecondary[currentItemQuaternary] = {
            v: "{{".concat(currentItemTertiary.name, "}}")
          }, accumulatorSecondary;
        }, {})
      };
    return {
      id: "report-".concat(Date.now()),
      name: fieldValueQuinary || "自定义报表",
      appVersion: textValue,
      locale: "zhCN",
      styles: {},
      sheetOrder: [textValueSecondary],
      sheets: objectSpread({}, textValueSecondary, {
        id: textValueSecondary,
        name: "报表",
        tabColor: "",
        hidden: 0,
        freeze: {
          startRow: 0,
          startColumn: 0,
          xSplit: 0,
          ySplit: 0
        },
        rowCount: 40,
        columnCount: maxValue,
        zoomRatio: 1,
        scrollTop: 0,
        scrollLeft: 0,
        defaultColumnWidth: 120,
        defaultRowHeight: 28,
        mergeData: [],
        cellData: resultRecord,
        rowData: {},
        columnData: {},
        rowHeader: {
          width: 46
        },
        columnHeader: {
          height: 20
        },
        showGridlines: 1,
        rightToLeft: 0
      })
    };
  }(fieldValueTertiary, fieldValueQuaternary);
}
function keysResult(this: any, getMaxColumnsValue?: any, clientWidthValue?: any, fieldValueSenary?: any, fieldValueSeptenary?: any) {
  if (getMaxColumnsValue && clientWidthValue && "function" == typeof getMaxColumnsValue.getMaxColumns && "function" == typeof getMaxColumnsValue.getColumnWidth && "function" == typeof getMaxColumnsValue.setColumnWidth) {
    var clientWidthValueSecondary = clientWidthValue.clientWidth,
      computedValueSenary = function (this: any, sheetOrderValue?: any, itemIndexOctonary?: any) {
        var selectedValueNonary = sheetOrderValue && Array.isArray(sheetOrderValue.sheetOrder) && sheetOrderValue.sheetOrder.length ? sheetOrderValue.sheetOrder[0] : sheetOrderValue && sheetOrderValue.sheets ? Object.keys(sheetOrderValue.sheets)[0] : null,
          selectedValueDenary = selectedValueNonary && sheetOrderValue.sheets ? sheetOrderValue.sheets[selectedValueNonary] : null;
        if (!selectedValueDenary) return itemIndexOctonary;
        var localValue = -1;
        return Object.keys(selectedValueDenary.cellData || {}).forEach(function (this: any, entryItemSenary?: any) {
          Object.keys(selectedValueDenary.cellData[entryItemSenary] || {}).forEach(function (this: any, entryItemSeptenary?: any) {
            localValue = Math.max(localValue, Number(entryItemSeptenary));
          });
        }), (selectedValueDenary.mergeData || []).forEach(function (this: any, entryItemOctonary?: any) {
          localValue = Math.max(localValue, Number(entryItemOctonary.endColumn));
        }), Object.keys(selectedValueDenary.columnData || {}).forEach(function (this: any, entryItemNonary?: any) {
          localValue = Math.max(localValue, Number(entryItemNonary));
        }), localValue >= 0 ? localValue + 1 : itemIndexOctonary;
      }(fieldValueSenary, 0),
      maxValueSecondary = Math.max(Number(fieldValueSeptenary) || 0, computedValueSenary),
      minValue = Math.min(getMaxColumnsValue.getMaxColumns(), maxValueSecondary > 0 ? maxValueSecondary : getMaxColumnsValue.getMaxColumns());
    if (clientWidthValueSecondary && minValue) {
      var normalizedList = Array.from({
          length: minValue
        }, function (this: any, fieldValueOctonary?: any, itemIndexNonary?: any) {
          var numericValueQuaternary = Number(getMaxColumnsValue.getColumnWidth(itemIndexNonary));
          return Number.isFinite(numericValueQuaternary) && numericValueQuaternary > 0 ? numericValueQuaternary : 120;
        }),
        reduceValue = normalizedList.reduce(function (this: any, accumulatorTertiary?: any, currentItemQuinary?: any) {
          return accumulatorTertiary + currentItemQuinary;
        }, 0),
        maxValueTertiary = Math.max(clientWidthValueSecondary - 52, 0);
      if (reduceValue && maxValueTertiary) {
        var computedValueSeptenary = maxValueTertiary / reduceValue,
          selectedValueOctonary = computedValueSeptenary < 1 ? 56 : 72;
        normalizedList.forEach(function (this: any, entryItemDenary?: any, itemIndexDenary?: any) {
          var minValueSecondary = Math.min(600, Math.max(selectedValueOctonary, Math.round(entryItemDenary * computedValueSeptenary)));
          Math.abs(minValueSecondary - entryItemDenary) > 1 && getMaxColumnsValue.setColumnWidth(itemIndexDenary, minValueSecondary);
        });
      }
    }
  }
}
function isArrayResult(this: any, fieldValueNonary?: any, fieldValueDenary?: any, fieldValueAuxiliary?: any, pushValue?: any) {
  if (!fieldValueNonary || "function" != typeof fieldValueNonary[fieldValueDenary]) return false;
  try {
    return fieldValueNonary[fieldValueDenary](fieldValueAuxiliary), true;
  } catch (currentValueSecondary: any) {
    return Array.isArray(pushValue) && pushValue.push("".concat(fieldValueDenary, ": ").concat(currentValueSecondary && currentValueSecondary.message ? currentValueSecondary.message : currentValueSecondary)), false;
  }
}
function resolveValueQuaternary(this: any, querySelectorAllValue?: any) {
  return querySelectorAllValue && "function" == typeof querySelectorAllValue.querySelectorAll && Array.from(querySelectorAllValue.querySelectorAll("canvas")).filter(function (this: any, entryItemAuxiliary?: any) {
    return entryItemAuxiliary && entryItemAuxiliary.parentElement;
  }).sort(function (this: any, leftItem?: any, leftItemSecondary?: any) {
    var computedValueOctonary = (leftItem.clientWidth || 0) * (leftItem.clientHeight || 0);
    return (leftItemSecondary.clientWidth || 0) * (leftItemSecondary.clientHeight || 0) - computedValueOctonary;
  })[0] || null;
}
function createResultTertiary(this: any, getBoundingClientRectValue?: any, getBoundingClientRectValueSecondary?: any) {
  if (!getBoundingClientRectValue || !getBoundingClientRectValueSecondary || "function" != typeof getBoundingClientRectValue.getBoundingClientRect || "function" != typeof getBoundingClientRectValueSecondary.getBoundingClientRect) return {
    left: 0,
    top: 0
  };
  var getBoundingClientRectValueTertiary = getBoundingClientRectValue.getBoundingClientRect(),
    getBoundingClientRectValueQuaternary = getBoundingClientRectValueSecondary.getBoundingClientRect();
  return {
    left: getBoundingClientRectValueQuaternary.left - getBoundingClientRectValueTertiary.left,
    top: getBoundingClientRectValueQuaternary.top - getBoundingClientRectValueTertiary.top
  };
}
function isFiniteResultSecondary(this: any, fieldValueAlternate?: any, fieldValueBackup?: any, fieldValueCached?: any, fieldValueCandidate?: any) {
  if (!fieldValueAlternate || "function" != typeof fieldValueAlternate[fieldValueBackup]) return fieldValueCandidate;
  try {
    var numericValueQuinary = Number(fieldValueAlternate[fieldValueBackup](fieldValueCached));
    return Number.isFinite(numericValueQuinary) && numericValueQuinary > 0 ? numericValueQuinary : fieldValueCandidate;
  } catch (currentValueTertiary: any) {
    return fieldValueCandidate;
  }
}
function createResultQuaternary(this: any, getScrollStateValue?: any) {
  if (!getScrollStateValue || "function" != typeof getScrollStateValue.getScrollState) return {
    x: 0,
    y: 0
  };
  try {
    var selectedValueAuxiliary = getScrollStateValue.getScrollState() || {};
    return {
      x: Number(selectedValueAuxiliary.offsetX) || 0,
      y: Number(selectedValueAuxiliary.offsetY) || 0
    };
  } catch (currentValueQuaternary: any) {
    return {
      x: 0,
      y: 0
    };
  }
}
function createResultQuinary(this: any, anchorValueSecondary?: any, fieldValueCaptured?: any, fieldValueCombined?: any, fieldValueCompact?: any, fieldValueComputed?: any, fieldValueContextual?: any) {
  var selectedValueAlternate = anchorValueSecondary && anchorValueSecondary.anchor ? anchorValueSecondary.anchor : {},
    maxValueQuaternary = Math.max(Number(selectedValueAlternate.row) || 0, 0),
    maxValueQuinary = Math.max(Number(selectedValueAlternate.column) || 0, 0),
    maxValueSenary = Math.max(Number(selectedValueAlternate.rowSpan) || 10, 1),
    maxValueSeptenary = Math.max(Number(selectedValueAlternate.columnSpan) || 5, 1),
    handleActionOctonary = function (this: any, fieldValueCurrent?: any) {
      return isFiniteResultSecondary(fieldValueCaptured, "getColumnWidth", fieldValueCurrent, 120);
    },
    handleActionNonary = function (this: any, fieldValueDerived?: any) {
      return isFiniteResultSecondary(fieldValueCaptured, "getRowHeight", fieldValueDerived, 28);
    },
    reduceValueSecondary = Array.from({
      length: maxValueQuinary
    }, function (this: any, fieldValueDetailed?: any, itemIndexAuxiliary?: any) {
      return handleActionOctonary(itemIndexAuxiliary);
    }).reduce(function (this: any, accumulatorQuaternary?: any, currentItemSenary?: any) {
      return accumulatorQuaternary + currentItemSenary;
    }, 0),
    reduceValueTertiary = Array.from({
      length: maxValueQuaternary
    }, function (this: any, fieldValueEffective?: any, itemIndexAlternate?: any) {
      return handleActionNonary(itemIndexAlternate);
    }).reduce(function (this: any, accumulatorQuinary?: any, currentItemSeptenary?: any) {
      return accumulatorQuinary + currentItemSeptenary;
    }, 0),
    reduceValueQuaternary = Array.from({
      length: maxValueSeptenary
    }, function (this: any, fieldValueExpanded?: any, itemIndexBackup?: any) {
      return handleActionOctonary(maxValueQuinary + itemIndexBackup);
    }).reduce(function (this: any, accumulatorSenary?: any, currentItemOctonary?: any) {
      return accumulatorSenary + currentItemOctonary;
    }, 0),
    reduceValueQuinary = Array.from({
      length: maxValueSenary
    }, function (this: any, fieldValueExtended?: any, itemIndexCached?: any) {
      return handleActionNonary(maxValueQuaternary + itemIndexCached);
    }).reduce(function (this: any, accumulatorSeptenary?: any, currentItemNonary?: any) {
      return accumulatorSeptenary + currentItemNonary;
    }, 0),
    computedValueNonary = createResultTertiary(fieldValueCompact || fieldValueCombined, fieldValueComputed || resolveValueQuaternary(fieldValueCombined)),
    computedValueDenary = createResultQuaternary(fieldValueCaptured),
    computedValueAuxiliary = function (this: any, sheetOrderValueSecondary?: any) {
      var selectedValueBackup = sheetOrderValueSecondary && Array.isArray(sheetOrderValueSecondary.sheetOrder) && sheetOrderValueSecondary.sheetOrder.length ? sheetOrderValueSecondary.sheetOrder[0] : sheetOrderValueSecondary && sheetOrderValueSecondary.sheets ? Object.keys(sheetOrderValueSecondary.sheets)[0] : null,
        selectedValueCached = selectedValueBackup && sheetOrderValueSecondary && sheetOrderValueSecondary.sheets ? sheetOrderValueSecondary.sheets[selectedValueBackup] : null;
      return {
        rowHeaderWidth: Math.max(Number(selectedValueCached && selectedValueCached.rowHeader && selectedValueCached.rowHeader.width) || 46, 0),
        columnHeaderHeight: Math.max(Number(selectedValueCached && selectedValueCached.columnHeader && selectedValueCached.columnHeader.height) || 20, 0)
      };
    }(fieldValueContextual);
  return {
    left: reduceValueSecondary - computedValueDenary.x + computedValueNonary.left + computedValueAuxiliary.rowHeaderWidth,
    top: reduceValueTertiary - computedValueDenary.y + computedValueNonary.top + computedValueAuxiliary.columnHeaderHeight,
    width: Math.max(reduceValueQuaternary, Number(selectedValueAlternate.width) || 160),
    height: Math.max(reduceValueQuinary, Number(selectedValueAlternate.height) || 120)
  };
}
function resolveValueQuinary(this: any, fieldValueFallback?: any, fieldValueFiltered?: any, fieldValueGrouped?: any, fieldValueHandled?: any, fieldValueIncoming?: any, fieldValueIndexed?: any) {
  return createResultQuinary(fieldValueFallback, fieldValueFiltered, fieldValueGrouped, fieldValueHandled, fieldValueIncoming, fieldValueIndexed);
}
function resolveValueSenary(this: any, getActiveRangeValue?: any) {
  if (!getActiveRangeValue) return null;
  var selectedValueCandidate = "function" == typeof getActiveRangeValue.getActiveRange ? getActiveRangeValue.getActiveRange() : null,
    selectedValueCaptured = selectedValueCandidate && "function" == typeof selectedValueCandidate.getRange ? selectedValueCandidate.getRange() : null;
  if (selectedValueCaptured && Number.isFinite(Number(selectedValueCaptured.startRow)) && Number.isFinite(Number(selectedValueCaptured.startColumn))) return selectedValueCaptured;
  var selectedValueCombined = "function" == typeof getActiveRangeValue.getActiveCell ? getActiveRangeValue.getActiveCell() : null,
    selectedValueCompact = selectedValueCombined && "function" == typeof selectedValueCombined.getRange ? selectedValueCombined.getRange() : null;
  return selectedValueCompact && Number.isFinite(Number(selectedValueCompact.startRow)) && Number.isFinite(Number(selectedValueCompact.startColumn)) ? selectedValueCompact : null;
}
function createWorkbookResult(this: any, createUniverSheetValue?: any, createWorkbookValue?: any, recordItem?: any) {
  if (createWorkbookValue && "function" == typeof createWorkbookValue.createWorkbook) return createWorkbookValue.createWorkbook(recordItem);
  if (createWorkbookValue && "function" == typeof createWorkbookValue.createUniverSheet) return createWorkbookValue.createUniverSheet(recordItem);
  if (createUniverSheetValue && "function" == typeof createUniverSheetValue.createUniverSheet) {
    if (createUniverSheetValue.createUniverSheet(recordItem), createWorkbookValue && "function" == typeof createWorkbookValue.getWorkbook) return createWorkbookValue.getWorkbook(recordItem.id);
    if (createWorkbookValue && "function" == typeof createWorkbookValue.getUniverSheet) return createWorkbookValue.getUniverSheet(recordItem.id);
  }
  throw new Error("Univer Sheets facade is not available. Check the Univer facade aliases.");
}
function loadLocalesResult(this: any, fieldValueJoined?: any, fieldValueKeyed?: any) {
  var computedValueAlternate = createUniver({
      locale: "zhCN",
      presets: [UniverSheetsCorePreset({
        container: fieldValueJoined,
        header: !fieldValueKeyed,
        toolbar: !fieldValueKeyed,
        footer: !fieldValueKeyed,
        formulaBar: !fieldValueKeyed,
        formula: {
          initialFormulaComputing: 0
        }
      })]
    }),
    univerValue = computedValueAlternate.univer,
    univerAPIValue = computedValueAlternate.univerAPI;
  return univerAPIValue.loadLocales("zhCN", univerZhCNLocale), univerAPIValue.setLocale("zhCN"), {
    univer: univerValue,
    univerAPI: univerAPIValue
  };
}
function formattedText(this: any, fieldValueLinked?: any) {
  return "function" == typeof fieldValueLinked ? fieldValueLinked : function (this: any, fieldValueLocal?: any, fieldValueMapped?: any) {};
}
function resolveValueSeptenary(this: any, fieldValueMerged?: any, fieldValueNested?: any, _extraArg3?: any, _extraArg4?: any, _extraArg5?: any, _extraArg6?: any, _extraArg7?: any, _extraArg8?: any) {
  return aResult.apply(this, arguments);
}
var aResult: any = function(this: any, _extraArg1?: any, _extraArg2?: any, _extraArg3?: any, _extraArg4?: any, _extraArg5?: any, _extraArg6?: any, _extraArg7?: any, _extraArg8?: any) {
  return aResult = asyncToGenerator.a(regeneratorRuntime.a().mark(function resolveValueNonary(this: any, executeCommandValue?: any, itemIndexCandidate?: any, _extraArg3?: any, _extraArg4?: any, _extraArg5?: any, _extraArg6?: any, _extraArg7?: any, _extraArg8?: any) {
    var currentValueQuinary: any,
      currentValueSenary = arguments;
    return regeneratorRuntime.a().wrap(function (this: any, prevValue?: any) {
      for (;;) switch (prevValue.prev = prevValue.next) {
        case 0:
          if (currentValueQuinary = currentValueSenary.length > 2 && void 0 !== currentValueSenary[2] ? currentValueSenary[2] : function (this: any) {}, executeCommandValue && "function" == typeof executeCommandValue.executeCommand && itemIndexCandidate && "function" == typeof itemIndexCandidate.getId) {
            prevValue.next = 3;
            break;
          }
          return prevValue.abrupt("return");
        case 3:
          return prevValue.prev = 3, prevValue.next = 6, executeCommandValue.executeCommand("sheet.operation.set-cell-edit-visible", {
            visible: false,
            unitId: itemIndexCandidate.getId()
          });
        case 6:
          prevValue.next = 11;
          break;
        case 8:
          prevValue.prev = 8;
          prevValue.t0 = prevValue.catch(3);
          currentValueQuinary("[Univer] failed to commit the active cell edit:", prevValue.t0);
        case 11:
        case "end":
          return prevValue.stop();
      }
    }, resolveValueNonary, null, [[3, 8]]);
  })), aResult.apply(this, arguments);
}
function resolveValueOctonary(this: any, fieldValueNormalized?: any, _extraArg2?: any, _extraArg3?: any, _extraArg4?: any, _extraArg5?: any, _extraArg6?: any, _extraArg7?: any, _extraArg8?: any) {
  return aResultSecondary.apply(this, arguments);
}
var aResultSecondary: any = function(this: any, _extraArg1?: any, _extraArg2?: any, _extraArg3?: any, _extraArg4?: any, _extraArg5?: any, _extraArg6?: any, _extraArg7?: any, _extraArg8?: any) {
  return aResultSecondary = asyncToGenerator.a(regeneratorRuntime.a().mark(function resolveValueDenary(this: any, getFormulaValue?: any, _extraArg2?: any, _extraArg3?: any, _extraArg4?: any, _extraArg5?: any, _extraArg6?: any, _extraArg7?: any, _extraArg8?: any) {
    var currentValueSeptenary: any,
      currentValueOctonary: any,
      currentValueNonary = arguments;
    return regeneratorRuntime.a().wrap(function (this: any, iteratorState?: any) {
      for (;;) switch (iteratorState.prev = iteratorState.next) {
        case 0:
          if (currentValueSeptenary = currentValueNonary.length > 1 && void 0 !== currentValueNonary[1] ? currentValueNonary[1] : function (this: any) {}, (currentValueOctonary = getFormulaValue && "function" == typeof getFormulaValue.getFormula ? getFormulaValue.getFormula() : null) && "function" == typeof currentValueOctonary.executeCalculation) {
            iteratorState.next = 4;
            break;
          }
          return iteratorState.abrupt("return");
        case 4:
          if (currentValueOctonary.executeCalculation(), "function" != typeof currentValueOctonary.onCalculationResultApplied) {
            iteratorState.next = 14;
            break;
          }
          return iteratorState.prev = 6, iteratorState.next = 9, currentValueOctonary.onCalculationResultApplied(1500);
        case 9:
          iteratorState.next = 14;
          break;
        case 11:
          iteratorState.prev = 11;
          iteratorState.t0 = iteratorState.catch(6);
          currentValueSeptenary("[Univer] formula calculation did not finish before snapshot:", iteratorState.t0);
        case 14:
        case "end":
          return iteratorState.stop();
      }
    }, resolveValueDenary, null, [[6, 11]]);
  })), aResultSecondary.apply(this, arguments);
}
function createReportEditor(this: any, fieldValueOrdered?: any, editorValueSecondary?: any, _extraArg3?: any, _extraArg4?: any, _extraArg5?: any, _extraArg6?: any, _extraArg7?: any, _extraArg8?: any) {
  var selectedValueComputed = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {},
    computedValueBackup = formattedText(selectedValueComputed.onWarn),
    selectedValueContextual = Array.isArray(selectedValueComputed.fields) ? selectedValueComputed.fields : [],
    selectedValueCurrent = Array.isArray(selectedValueComputed.previewRows) ? selectedValueComputed.previewRows : [],
    computedValueCached = createResultSecondary(editorValueSecondary, selectedValueComputed.title, selectedValueContextual),
    computedValueCandidate = function (this: any, editorValueTertiary?: any, itemIndexCaptured?: any) {
      return editorValueTertiary && "univer" === editorValueTertiary.editor && editorValueTertiary.bindings && Array.isArray(editorValueTertiary.bindings.fields) ? cloneValueSecondary(editorValueTertiary.bindings) : {
        detailRow: 2,
        fields: (itemIndexCaptured || []).map(function (this: any, entryItemAlternate?: any, itemIndexCombined?: any) {
          return {
            field: entryItemAlternate.name,
            label: entryItemAlternate.label || entryItemAlternate.name,
            column: itemIndexCombined
          };
        })
      };
    }(editorValueSecondary, selectedValueContextual),
    numericValueSenary = 0,
    currentValueDenary = !(editorValueSecondary && "univer" === editorValueSecondary.editor && editorValueSecondary.workbook),
    computedValueCaptured = loadLocalesResult(fieldValueOrdered, false),
    univerValueSecondary = computedValueCaptured.univer,
    univerAPIValueSecondary = computedValueCaptured.univerAPI,
    computedValueCombined = createWorkbookResult(univerValueSecondary, univerAPIValueSecondary, computedValueCached);
  currentValueDenary && function (this: any, getActiveSheetValueSecondary?: any, itemIndexCompact?: any) {
    var getActiveSheetValueTertiary = getActiveSheetValueSecondary.getActiveSheet();
    if (getActiveSheetValueTertiary) {
      var selectedValueExpanded = Array.isArray(itemIndexCompact) && itemIndexCompact.length ? itemIndexCompact : [],
        maxValueOctonary = Math.max(selectedValueExpanded.length - 1, 0);
      getActiveSheetValueTertiary.getRange(0, 0, 1, maxValueOctonary + 1).merge();
      getActiveSheetValueTertiary.getRange(0, 0).setFontSize(16).setFontWeight("bold").setHorizontalAlignment("center");
      getActiveSheetValueTertiary.getRange(1, 0, 1, maxValueOctonary + 1).setFontWeight("bold").setBackgroundColor("#eaf3fb");
      getActiveSheetValueTertiary.getRange(0, 0, 3, maxValueOctonary + 1).setWrapStrategy("wrap");
      maxValueOctonary >= 0 && getActiveSheetValueTertiary.setColumnWidths(0, maxValueOctonary + 1, 150);
      getActiveSheetValueTertiary.setRowHeight(0, 34);
      getActiveSheetValueTertiary.setRowHeight(1, 30);
      getActiveSheetValueTertiary.setRowHeight(2, 30);
    }
  }(computedValueCombined, selectedValueContextual);
  spreadsheetFormulaFunctions.syncWorkbookFieldFormulas(computedValueCombined, computedValueCandidate);
  var getActiveSheetValue = computedValueCombined.getActiveSheet(),
    currentValueAuxiliary = (resolveValueQuaternary(fieldValueOrdered), selectedValueComputed.overlayContainer || fieldValueOrdered),
    selectedValueDerived = Array.isArray(editorValueSecondary && editorValueSecondary.charts) ? cloneValueSecondary(editorValueSecondary.charts) : [],
    selectedValueDetailed = Array.isArray(editorValueSecondary && editorValueSecondary.images) ? cloneValueSecondary(editorValueSecondary.images) : [],
    handleActionDenary = function (this: any) {
      return computedValueCombined.getActiveSheet() || getActiveSheetValue;
    },
    handleActionAuxiliary = function (this: any) {
      var computedValueContextual = handleActionDenary();
      return computedValueContextual && "function" == typeof computedValueContextual.getSheetId ? computedValueContextual.getSheetId() : "";
    },
    handleActionAlternate = function (this: any, filterValue?: any) {
      return filterValue.filter(function (this: any, entryItemBackup?: any) {
        return !entryItemBackup.sheetId || entryItemBackup.sheetId === handleActionAuxiliary();
      });
    },
    handleActionBackup = function (this: any, fieldValueOutgoing?: any) {
      return resolveValueQuinary({
        anchor: fieldValueOutgoing
      }, handleActionDenary(), fieldValueOrdered, currentValueAuxiliary, resolveValueQuaternary(fieldValueOrdered), computedValueCached);
    },
    renderChartInstanceValue: any = chartRenderer.renderChartInstance(currentValueAuxiliary, handleActionAlternate(selectedValueDerived), selectedValueCurrent, {
      fields: selectedValueContextual,
      observeContainer: fieldValueOrdered,
      editable: true,
      onSelect: selectedValueComputed.onChartSelect,
      onChange: function (this: any, recordInfo?: any) {
        var findIndexValue = selectedValueDerived.findIndex(function (this: any, entryItemCached?: any) {
          return entryItemCached && entryItemCached.id === recordInfo.id;
        });
        return findIndexValue >= 0 && (selectedValueDerived[findIndexValue] = cloneValueSecondary(recordInfo)), "function" == typeof selectedValueComputed.onChartsChange && selectedValueComputed.onChartsChange(cloneValueSecondary(selectedValueDerived)), recordInfo;
      },
      onRemove: function (this: any, recordEntry?: any) {
        var findIndexValueSecondary = selectedValueDerived.findIndex(function (this: any, entryItemCandidate?: any) {
          return entryItemCandidate && entryItemCandidate.id === recordEntry.id;
        });
        findIndexValueSecondary >= 0 && selectedValueDerived.splice(findIndexValueSecondary, 1);
        renderChartInstanceValue.update(handleActionAlternate(selectedValueDerived), selectedValueCurrent, selectedValueContextual);
        renderChartInstanceValue.clearSelection();
        "function" == typeof selectedValueComputed.onChartsChange && selectedValueComputed.onChartsChange(cloneValueSecondary(selectedValueDerived));
        "function" == typeof selectedValueComputed.onChartSelect && selectedValueComputed.onChartSelect(null);
      },
      getAnchorRect: handleActionBackup
    }),
    computedValueCompact = addEventListenerResult(currentValueAuxiliary, handleActionAlternate(selectedValueDetailed), {
      fields: selectedValueContextual,
      observeContainer: fieldValueOrdered,
      editable: true,
      getAnchorRect: handleActionBackup,
      onChange: function (this: any, optionRecord?: any) {
        var findIndexValueTertiary = selectedValueDetailed.findIndex(function (this: any, entryItemCaptured?: any) {
          return entryItemCaptured && entryItemCaptured.id === optionRecord.id;
        });
        return findIndexValueTertiary >= 0 && (selectedValueDetailed[findIndexValueTertiary] = cloneValueSecondary(optionRecord)), "function" == typeof selectedValueComputed.onImagesChange && selectedValueComputed.onImagesChange(cloneValueSecondary(selectedValueDetailed)), optionRecord;
      },
      onRemove: function (this: any, currentRecord?: any) {
        var findIndexValueQuaternary = selectedValueDetailed.findIndex(function (this: any, entryItemCombined?: any) {
          return entryItemCombined && entryItemCombined.id === currentRecord.id;
        });
        findIndexValueQuaternary >= 0 && selectedValueDetailed.splice(findIndexValueQuaternary, 1);
        computedValueCompact.update(handleActionAlternate(selectedValueDetailed));
        "function" == typeof selectedValueComputed.onImagesChange && selectedValueComputed.onImagesChange(cloneValueSecondary(selectedValueDetailed));
      }
    });
  getActiveSheetValue && getActiveSheetValue.getRange(computedValueCandidate.detailRow, 0).activate();
  var computedValueComputed = handleActionAuxiliary(),
    selectedValueEffective = "undefined" == typeof MutationObserver ? null : new MutationObserver(function (this: any) {
      var computedValueCurrent = handleActionAuxiliary();
      computedValueCurrent !== computedValueComputed && (computedValueComputed = computedValueCurrent, renderChartInstanceValue.update(handleActionAlternate(selectedValueDerived), selectedValueCurrent, selectedValueContextual), computedValueCompact.update(handleActionAlternate(selectedValueDetailed)), keysResult(handleActionDenary(), fieldValueOrdered, computedValueCached, numericValueSenary));
    });
  selectedValueEffective && selectedValueEffective.observe(fieldValueOrdered, {
    childList: true,
    subtree: true
  });
  var handleActionCached = function (this: any) {
    return keysResult(handleActionDenary(), fieldValueOrdered, computedValueCached, numericValueSenary);
  };
  return handleActionCached(), "undefined" != typeof window && (window.addEventListener("resize", handleActionCached), "function" == typeof window.requestAnimationFrame && window.requestAnimationFrame(handleActionCached)), {
    layoutVersion: 2,
    insertField: function (this: any, selectedRecord?: any) {
      var getActiveSheetValueQuaternary = computedValueCombined.getActiveSheet();
      if (getActiveSheetValueQuaternary) {
        var getSelectionValue = getActiveSheetValueQuaternary.getSelection(),
          selectedValueExtended = getSelectionValue && getSelectionValue.getCurrentCell(),
          selectedValueFallback = selectedValueExtended && Number.isInteger(selectedValueExtended.actualRow) ? selectedValueExtended.actualRow : computedValueCandidate.detailRow,
          maxValueNonary = Math.max(selectedValueFallback, computedValueCandidate.detailRow),
          selectedValueFiltered = selectedValueExtended && Number.isInteger(selectedValueExtended.actualColumn) ? selectedValueExtended.actualColumn : 0;
        getActiveSheetValueQuaternary.getRange(maxValueNonary, selectedValueFiltered).setValue("{{".concat(selectedRecord.name, "}}")).activate();
        computedValueCandidate.fields.some(function (this: any, entryItemCompact?: any) {
          return entryItemCompact.field === selectedRecord.name;
        }) || computedValueCandidate.fields.push({
          field: selectedRecord.name,
          label: selectedRecord.label || selectedRecord.name,
          column: selectedValueFiltered
        });
        spreadsheetFormulaFunctions.syncWorkbookFieldFormulas(computedValueCombined, computedValueCandidate);
      }
    },
    insertFormula: function (this: any, fieldValuePending?: any) {
      var getActiveSheetValueQuinary = computedValueCombined.getActiveSheet();
      if (getActiveSheetValueQuinary && fieldValuePending) {
        var getSelectionValueSecondary = getActiveSheetValueQuinary.getSelection(),
          selectedValueGrouped = getSelectionValueSecondary && getSelectionValueSecondary.getCurrentCell(),
          selectedValueHandled = selectedValueGrouped && Number.isInteger(selectedValueGrouped.actualRow) ? selectedValueGrouped.actualRow : computedValueCandidate.detailRow,
          selectedValueIncoming = selectedValueGrouped && Number.isInteger(selectedValueGrouped.actualColumn) ? selectedValueGrouped.actualColumn : 0,
          getRangeValue = getActiveSheetValueQuinary.getRange(selectedValueHandled, selectedValueIncoming);
        "function" == typeof getRangeValue.setFormula ? getRangeValue.setFormula(fieldValuePending) : getRangeValue.setValue(fieldValuePending);
        getRangeValue.activate();
      }
    },
    applyLayout: function (this: any, _extraArg1?: any, _extraArg2?: any, _extraArg3?: any, _extraArg4?: any, _extraArg5?: any, _extraArg6?: any, _extraArg7?: any, _extraArg8?: any) {
      var selectedValueIndexed = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {},
        getActiveSheetValueSenary = computedValueCombined.getActiveSheet();
      if (!getActiveSheetValueSenary) return {
        cells: 0,
        merges: 0,
        fields: 0,
        error: "工作表未就绪"
      };
      var literalValueQuaternary: any = null;
      try {
        literalValueQuaternary = reportBindingUtils.resolveReportBindingLayout(selectedValueIndexed);
      } catch (currentValueAlternate: any) {
        return {
          cells: 0,
          merges: 0,
          fields: 0,
          error: "buildLayoutCells: ".concat(currentValueAlternate && currentValueAlternate.message ? currentValueAlternate.message : currentValueAlternate)
        };
      }
      try {
        var selectedValueJoined = "function" == typeof getActiveSheetValueSenary.getMaxColumns ? Number(getActiveSheetValueSenary.getMaxColumns()) : 0,
          combinedText = (Number(literalValueQuaternary.lastColumn) || 0) + 1;
        selectedValueJoined > 0 && combinedText > selectedValueJoined && "function" == typeof getActiveSheetValueSenary.setColumnCount && getActiveSheetValueSenary.setColumnCount(combinedText);
        var selectedValueKeyed = "function" == typeof getActiveSheetValueSenary.getMaxRows ? Number(getActiveSheetValueSenary.getMaxRows()) : 0,
          combinedTextSecondary = Object.keys(literalValueQuaternary.cellData || {}).reduce(function (this: any, accumulatorOctonary?: any, currentItemDenary?: any) {
            return Math.max(accumulatorOctonary, Number(currentItemDenary) || 0);
          }, 0) + 1;
        selectedValueKeyed > 0 && combinedTextSecondary > selectedValueKeyed && "function" == typeof getActiveSheetValueSenary.setRowCount && getActiveSheetValueSenary.setRowCount(combinedTextSecondary);
      } catch (currentValueBackup: any) {}
      void function (this: any, getRangeValueTertiary?: any) {
        if (getRangeValueTertiary && "function" == typeof getRangeValueTertiary.getRange) {
          var numericValueNonary = 300,
            numericValueDenary = 40;
          try {
            if ("function" == typeof getRangeValueTertiary.getMaxRows) {
              var numericValueAuxiliary = Number(getRangeValueTertiary.getMaxRows());
              Number.isFinite(numericValueAuxiliary) && numericValueAuxiliary > 0 && (numericValueNonary = Math.min(numericValueAuxiliary, 400));
            }
            if ("function" == typeof getRangeValueTertiary.getMaxColumns) {
              var numericValueAlternate = Number(getRangeValueTertiary.getMaxColumns());
              Number.isFinite(numericValueAlternate) && numericValueAlternate > 0 && (numericValueDenary = Math.min(numericValueAlternate, 40));
            }
          } catch (currentValueCached: any) {}
          var literalValueQuinary: any = null;
          try {
            literalValueQuinary = getRangeValueTertiary.getRange(0, 0, numericValueNonary, numericValueDenary);
          } catch (currentValueCandidate: any) {
            literalValueQuinary = null;
          }
          var flagValueSecondary = false;
          try {
            literalValueQuinary && "function" == typeof literalValueQuinary.clearContent && (literalValueQuinary.clearContent(), flagValueSecondary = true);
          } catch (currentValueCaptured: any) {}
          try {
            literalValueQuinary && "function" == typeof literalValueQuinary.clear && (literalValueQuinary.clear(), flagValueSecondary = true);
          } catch (currentValueCombined: any) {}
          if (!flagValueSecondary) try {
            for (var minValueTertiary = Math.min(numericValueNonary, 120), minValueQuaternary = Math.min(numericValueDenary, 30), numericValueBackup = 0; numericValueBackup < minValueTertiary; numericValueBackup++) for (var numericValueCached = 0; numericValueCached < minValueQuaternary; numericValueCached++) {
              var getRangeValueQuaternary = getRangeValueTertiary.getRange(numericValueBackup, numericValueCached);
              getRangeValueQuaternary && "function" == typeof getRangeValueQuaternary.setValue && getRangeValueQuaternary.setValue("");
            }
          } catch (currentValueCompact: any) {}
        }
      }(getActiveSheetValueSenary);
      var itemListSecondary: any[] = [],
        textValueTertiary = "",
        numericValueSeptenary = 0;
      Object.keys(literalValueQuaternary.cellData || {}).forEach(function (this: any, entryItemComputed?: any) {
        var numericValueCandidate = Number(entryItemComputed);
        Object.keys(literalValueQuaternary.cellData[entryItemComputed] || {}).forEach(function (this: any, entryItemContextual?: any) {
          var item20Value = literalValueQuaternary.cellData[entryItemComputed][entryItemContextual];
          if (item20Value) {
            var literalValueSenary: any = null;
            try {
              literalValueSenary = getActiveSheetValueSenary.getRange(numericValueCandidate, Number(entryItemContextual));
            } catch (currentValueComputed: any) {
              return void (textValueTertiary || (textValueTertiary = "getRange(".concat(numericValueCandidate, ",").concat(entryItemContextual, "): ").concat(currentValueComputed && currentValueComputed.message ? currentValueComputed.message : currentValueComputed)));
            }
            if (literalValueSenary) {
              try {
                if ("string" == typeof item20Value.f && item20Value.f) "function" == typeof literalValueSenary.setFormula ? literalValueSenary.setFormula(item20Value.f) : literalValueSenary.setValue(item20Value.f);else {
                  if (void 0 === item20Value.v || null === item20Value.v || "" === item20Value.v) return;
                  literalValueSenary.setValue(String(item20Value.v));
                }
                numericValueSeptenary++;
              } catch (currentValueContextual: any) {
                return void (textValueTertiary || (textValueTertiary = "setValue(".concat(numericValueCandidate, ",").concat(entryItemContextual, "): ").concat(currentValueContextual && currentValueContextual.message ? currentValueContextual.message : currentValueContextual)));
              }
              item20Value.bold && isArrayResult(literalValueSenary, "setFontWeight", "bold", itemListSecondary);
              void 0 !== item20Value.fontSize && isArrayResult(literalValueSenary, "setFontSize", Number(item20Value.fontSize), itemListSecondary);
              item20Value.fontColor && (isArrayResult(literalValueSenary, "setFontColor", item20Value.fontColor, itemListSecondary) || isArrayResult(literalValueSenary, "setForegroundColor", item20Value.fontColor, itemListSecondary));
              var selectedValueLinked = item20Value.backgroundColor || (item20Value.header ? "#EAF3FB" : "");
              selectedValueLinked && isArrayResult(literalValueSenary, "setBackgroundColor", selectedValueLinked, itemListSecondary);
              item20Value.italic && isArrayResult(literalValueSenary, "setFontStyle", "italic", itemListSecondary);
              var selectedValueLocal = void 0 !== item20Value.align ? item20Value.align === 2 ? "center" : item20Value.align === 3 ? "right" : "left" : item20Value.header ? "center" : "";
              selectedValueLocal && isArrayResult(literalValueSenary, "setHorizontalAlignment", selectedValueLocal, itemListSecondary);
              var selectedValueMapped = item20Value.numberFormat || (item20Value.numeric ? "0.00" : "");
              selectedValueMapped && (isArrayResult(literalValueSenary, "setNumberFormat", selectedValueMapped, itemListSecondary) || isArrayResult(literalValueSenary, "setNumberFormatString", selectedValueMapped, itemListSecondary));
            }
          }
        });
      });
      var numericValueOctonary = 0;
      if ((literalValueQuaternary.mergeData || []).forEach(function (this: any, entryItemCurrent?: any) {
        try {
          var getRangeValueQuinary = getActiveSheetValueSenary.getRange(entryItemCurrent.startRow, entryItemCurrent.startColumn, entryItemCurrent.endRow - entryItemCurrent.startRow + 1, entryItemCurrent.endColumn - entryItemCurrent.startColumn + 1);
          if (getRangeValueQuinary && "function" == typeof getRangeValueQuinary.merge) {
            try {
              getRangeValueQuinary.merge({
                isForceMerge: true
              });
            } catch (currentValueCurrent: any) {
              getRangeValueQuinary.merge();
            }
            numericValueOctonary++;
          }
        } catch (currentValueDerived: any) {}
      }), literalValueQuaternary.borderInfo && "function" == typeof getActiveSheetValueSenary.getRange) try {
        var getRangeValueSecondary = getActiveSheetValueSenary.getRange(literalValueQuaternary.borderInfo.startRow, literalValueQuaternary.borderInfo.startColumn, literalValueQuaternary.borderInfo.endRow - literalValueQuaternary.borderInfo.startRow + 1, literalValueQuaternary.borderInfo.endColumn - literalValueQuaternary.borderInfo.startColumn + 1);
        getRangeValueSecondary && "function" == typeof getRangeValueSecondary.setBorder && getRangeValueSecondary.setBorder("thin", "solid", "#d9d9d9");
      } catch (currentValueDetailed: any) {}
      (literalValueQuaternary.columnWidths || []).forEach(function (this: any, entryItemDerived?: any, itemIndexComputed?: any) {
        if ("function" == typeof getActiveSheetValueSenary.setColumnWidth) try {
          getActiveSheetValueSenary.setColumnWidth(itemIndexComputed, Math.min(Math.max(Math.round(Number(entryItemDerived) || 100), 40), 600));
        } catch (currentValueEffective: any) {}
      });
      numericValueSenary = Number(literalValueQuaternary.lastColumn) + 1;
      try {
        keysResult(getActiveSheetValueSenary, fieldValueOrdered, computedValueCached, numericValueSenary);
      } catch (currentValueExpanded: any) {}
      computedValueCandidate.detailRow = literalValueQuaternary.detailRow;
      computedValueCandidate.fields = (literalValueQuaternary.fields || []).map(function (this: any, entryItemDetailed?: any) {
        return extendsHelper({}, entryItemDetailed);
      });
      try {
        spreadsheetFormulaFunctions.syncWorkbookFieldFormulas(computedValueCombined, computedValueCandidate);
      } catch (currentValueExtended: any) {}
      return {
        cells: numericValueSeptenary,
        merges: numericValueOctonary,
        fields: computedValueCandidate.fields.length,
        layout: literalValueQuaternary.layout,
        detailRow: literalValueQuaternary.detailRow,
        error: textValueTertiary || (numericValueSeptenary ? "" : itemListSecondary[0] || "")
      };
    },
    applyAICells: function (this: any, _extraArg1?: any, _extraArg2?: any, _extraArg3?: any, _extraArg4?: any, _extraArg5?: any, _extraArg6?: any, _extraArg7?: any, _extraArg8?: any) {
      var selectedValueMerged = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {},
        getActiveSheetValueSeptenary = computedValueCombined.getActiveSheet();
      if (!getActiveSheetValueSeptenary) return {
        cells: 0,
        fields: 0
      };
      var selectedValueNested = Array.isArray(selectedValueMerged.cells) ? selectedValueMerged.cells : [],
        numericValueCaptured = 0,
        numericValueCombined = 0;
      selectedValueNested.forEach(function (this: any, entryItemEffective?: any) {
        if (entryItemEffective && "object" === typeofValue(entryItemEffective)) {
          var computedValueDerived: any = resolveValueTertiary(entryItemEffective.cell);
          if (computedValueDerived) {
            var getRangeValueSenary = getActiveSheetValueSeptenary.getRange(computedValueDerived.row, computedValueDerived.column);
            if (getRangeValueSenary) {
              var selectedValueOrdered = "string" == typeof entryItemEffective.formula ? entryItemEffective.formula.trim() : "";
              if (selectedValueOrdered) "function" == typeof getRangeValueSenary.setFormula ? getRangeValueSenary.setFormula(selectedValueOrdered) : getRangeValueSenary.setValue(selectedValueOrdered);else {
                if (void 0 === entryItemEffective.value || null === entryItemEffective.value) return;
                var stringValue = String(entryItemEffective.value);
                getRangeValueSenary.setValue(stringValue);
                (stringValue.match(/\{\{[^{}]+\}\}/g) || []).forEach(function (this: any, entryItemExpanded?: any) {
                  var normalizedTextSecondary = entryItemExpanded.replace(/[{}]/g, "").trim(),
                    findValue = selectedValueContextual.find(function (this: any, entryItemExtended?: any) {
                      return entryItemExtended && entryItemExtended.name === normalizedTextSecondary;
                    });
                  findValue && !computedValueCandidate.fields.some(function (this: any, entryItemFallback?: any) {
                    return entryItemFallback.field === normalizedTextSecondary;
                  }) && (computedValueCandidate.fields.push({
                    field: normalizedTextSecondary,
                    label: findValue.label || normalizedTextSecondary,
                    column: computedValueDerived.column
                  }), numericValueCombined++);
                });
              }
              numericValueCaptured++;
            }
          }
        }
      });
      var selectedValueNormalized = selectedValueMerged.columnWidths && "object" === typeofValue(selectedValueMerged.columnWidths) ? selectedValueMerged.columnWidths : {};
      return Object.keys(selectedValueNormalized).forEach(function (this: any, entryItemFiltered?: any) {
        var computedValueDetailed = resolveValueSecondary(entryItemFiltered),
          numericValueCompact = Number(selectedValueNormalized[entryItemFiltered]);
        computedValueDetailed < 0 || !Number.isFinite(numericValueCompact) || "function" == typeof getActiveSheetValueSeptenary.setColumnWidth && getActiveSheetValueSeptenary.setColumnWidth(computedValueDetailed, Math.min(Math.max(Math.round(numericValueCompact), 40), 600));
      }), (Array.isArray(selectedValueMerged.merges) ? selectedValueMerged.merges : []).forEach(function (this: any, entryItemGrouped?: any) {
        var computedValueEffective = function (this: any, indexOfValue?: any) {
          if ("string" != typeof indexOfValue || -1 === indexOfValue.indexOf(":")) return null;
          var derivedList = indexOfValue.split(":");
          if (derivedList.length !== 2) return null;
          var computedValueExpanded = resolveValueTertiary(derivedList[0]),
            computedValueExtended = resolveValueTertiary(derivedList[1]);
          return computedValueExpanded && computedValueExtended ? {
            startRow: Math.min(computedValueExpanded.row, computedValueExtended.row),
            startColumn: Math.min(computedValueExpanded.column, computedValueExtended.column),
            endRow: Math.max(computedValueExpanded.row, computedValueExtended.row),
            endColumn: Math.max(computedValueExpanded.column, computedValueExtended.column)
          } : null;
        }(entryItemGrouped);
        if (computedValueEffective) {
          var getRangeValueSeptenary = getActiveSheetValueSeptenary.getRange(computedValueEffective.startRow, computedValueEffective.startColumn, computedValueEffective.endRow - computedValueEffective.startRow + 1, computedValueEffective.endColumn - computedValueEffective.startColumn + 1);
          if (getRangeValueSeptenary && "function" == typeof getRangeValueSeptenary.merge) try {
            getRangeValueSeptenary.merge();
          } catch (currentValueFallback: any) {}
        }
      }), (numericValueCaptured > 0 || numericValueCombined > 0) && spreadsheetFormulaFunctions.syncWorkbookFieldFormulas(computedValueCombined, computedValueCandidate), {
        cells: numericValueCaptured,
        fields: numericValueCombined
      };
    },
    freezeRows: function (this: any) {
      var getActiveSheetValueOctonary = computedValueCombined.getActiveSheet(),
        computedValueFallback = resolveValueSenary(getActiveSheetValueOctonary);
      return !(!getActiveSheetValueOctonary || !computedValueFallback || "function" != typeof getActiveSheetValueOctonary.setFrozenRows) && (getActiveSheetValueOctonary.setFrozenRows(Math.max(Number(computedValueFallback.endRow) + 1, 1)), true);
    },
    freezeColumns: function (this: any) {
      var getActiveSheetValueNonary = computedValueCombined.getActiveSheet(),
        computedValueFiltered = resolveValueSenary(getActiveSheetValueNonary);
      return !(!getActiveSheetValueNonary || !computedValueFiltered || "function" != typeof getActiveSheetValueNonary.setFrozenColumns) && (getActiveSheetValueNonary.setFrozenColumns(Math.max(Number(computedValueFiltered.endColumn) + 1, 1)), true);
    },
    cancelFreeze: function (this: any) {
      var getActiveSheetValueDenary = computedValueCombined.getActiveSheet();
      return !(!getActiveSheetValueDenary || "function" != typeof getActiveSheetValueDenary.cancelFreeze) && (getActiveSheetValueDenary.cancelFreeze(), true);
    },
    insertChart: function (this: any, _extraArg1?: any, _extraArg2?: any, _extraArg3?: any, _extraArg4?: any, _extraArg5?: any, _extraArg6?: any, _extraArg7?: any, _extraArg8?: any) {
      var selectedValueOutgoing = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {},
        getActiveSheetValueAuxiliary = computedValueCombined.getActiveSheet(),
        computedValueGrouped = resolveValueSenary(getActiveSheetValueAuxiliary),
        rowRecord: Record<string, any> = {
          row: computedValueGrouped && Number.isFinite(Number(computedValueGrouped.startRow)) ? computedValueGrouped.startRow : 4,
          column: computedValueGrouped && Number.isFinite(Number(computedValueGrouped.startColumn)) ? computedValueGrouped.startColumn : 0,
          rowSpan: Math.max(computedValueGrouped ? Number(computedValueGrouped.endRow) - Number(computedValueGrouped.startRow) + 1 : 10, 8),
          columnSpan: Math.max(computedValueGrouped ? Number(computedValueGrouped.endColumn) - Number(computedValueGrouped.startColumn) + 1 : 5, 5)
        },
        computedValueHandled = extendsHelper(extendsHelper({}, rowRecord), selectedValueOutgoing.anchor || {}),
        computedValueIncoming = resolveValueQuinary({
          anchor: computedValueHandled
        }, getActiveSheetValueAuxiliary, fieldValueOrdered, currentValueAuxiliary, resolveValueQuaternary(fieldValueOrdered), computedValueCached),
        entityRecord: Record<string, any> = {
          id: selectedValueOutgoing.id || "chart-".concat(Date.now(), "-").concat(selectedValueDerived.length),
          sheetId: getActiveSheetValueAuxiliary && "function" == typeof getActiveSheetValueAuxiliary.getSheetId ? getActiveSheetValueAuxiliary.getSheetId() : "",
          type: selectedValueOutgoing.type || "line",
          title: selectedValueOutgoing.title || "报表图表",
          categoryField: selectedValueOutgoing.categoryField || "recordTime",
          valueFields: Array.isArray(selectedValueOutgoing.valueFields) ? selectedValueOutgoing.valueFields : [],
          anchor: extendsHelper(extendsHelper({}, computedValueHandled), {}, {
            freeform: true,
            left: computedValueIncoming.left,
            top: computedValueIncoming.top,
            width: computedValueIncoming.width,
            height: computedValueIncoming.height
          })
        };
      return selectedValueDerived.push(entityRecord), renderChartInstanceValue.update(handleActionAlternate(selectedValueDerived), selectedValueCurrent, selectedValueContextual), "function" == typeof selectedValueComputed.onChartsChange && selectedValueComputed.onChartsChange(cloneValueSecondary(selectedValueDerived)), cloneValueSecondary(entityRecord);
    },
    updateChart: function (this: any, fieldValuePreferred?: any, _extraArg2?: any, _extraArg3?: any, _extraArg4?: any, _extraArg5?: any, _extraArg6?: any, _extraArg7?: any, _extraArg8?: any) {
      var selectedValuePending = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {},
        findIndexValueQuinary = selectedValueDerived.findIndex(function (this: any, entryItemHandled?: any) {
          return entryItemHandled && entryItemHandled.id === fieldValuePreferred;
        });
      return findIndexValueQuinary < 0 ? null : (selectedValueDerived[findIndexValueQuinary] = extendsHelper(extendsHelper(extendsHelper({}, selectedValueDerived[findIndexValueQuinary]), cloneValueSecondary(selectedValuePending)), {}, {
        id: fieldValuePreferred,
        anchor: extendsHelper(extendsHelper({}, selectedValueDerived[findIndexValueQuinary].anchor), selectedValuePending.anchor || {})
      }), renderChartInstanceValue.update(handleActionAlternate(selectedValueDerived), selectedValueCurrent, selectedValueContextual), renderChartInstanceValue.select(fieldValuePreferred), "function" == typeof selectedValueComputed.onChartsChange && selectedValueComputed.onChartsChange(cloneValueSecondary(selectedValueDerived)), cloneValueSecondary(selectedValueDerived[findIndexValueQuinary]));
    },
    getCharts: function (this: any) {
      return cloneValueSecondary(selectedValueDerived);
    },
    insertImage: function (this: any, fieldValuePrepared?: any, _extraArg2?: any, _extraArg3?: any, _extraArg4?: any, _extraArg5?: any, _extraArg6?: any, _extraArg7?: any, _extraArg8?: any) {
      var selectedValuePreferred = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : "图片";
      if (!fieldValuePrepared) return null;
      var getActiveSheetValueAlternate = computedValueCombined.getActiveSheet(),
        computedValueIndexed = resolveValueSenary(getActiveSheetValueAlternate),
        rowRecordSecondary: Record<string, any> = {
          row: computedValueIndexed && Number.isFinite(Number(computedValueIndexed.startRow)) ? computedValueIndexed.startRow : 4,
          column: computedValueIndexed && Number.isFinite(Number(computedValueIndexed.startColumn)) ? computedValueIndexed.startColumn : 0,
          rowSpan: 6,
          columnSpan: 4
        },
        computedValueJoined = resolveValueQuinary({
          anchor: rowRecordSecondary
        }, getActiveSheetValueAlternate, fieldValueOrdered, currentValueAuxiliary, resolveValueQuaternary(fieldValueOrdered), computedValueCached),
        handleActionCandidate = function (this: any, fieldValuePrimary?: any, fieldValueQueued?: any) {
          var entityRecordSecondary: Record<string, any> = {
            id: "image-".concat(Date.now(), "-").concat(selectedValueDetailed.length),
            name: selectedValuePreferred,
            dataUrl: fieldValuePrepared,
            sheetId: getActiveSheetValueAlternate && "function" == typeof getActiveSheetValueAlternate.getSheetId ? getActiveSheetValueAlternate.getSheetId() : (computedValueCached.sheetOrder || [])[0],
            anchor: extendsHelper(extendsHelper({}, rowRecordSecondary), {}, {
              freeform: true,
              left: computedValueJoined.left,
              top: computedValueJoined.top,
              width: fieldValuePrimary,
              height: fieldValueQueued
            })
          };
          return selectedValueDetailed.push(entityRecordSecondary), computedValueCompact.update(handleActionAlternate(selectedValueDetailed)), "function" == typeof selectedValueComputed.onImagesChange && selectedValueComputed.onImagesChange(cloneValueSecondary(selectedValueDetailed)), cloneValueSecondary(entityRecordSecondary);
        },
        imageInstance = new window.Image();
      return imageInstance.onload = function (this: any) {
        var selectedValuePrepared = Number(imageInstance.naturalWidth) || 0,
          selectedValuePrimary = Number(imageInstance.naturalHeight) || 0,
          maxValueDenary = Math.max(computedValueJoined.width, 80),
          selectedValueQueued = selectedValuePrepared > 0 && selectedValuePrimary > 0 ? Math.max(Math.round(maxValueDenary * selectedValuePrimary / selectedValuePrepared), 80) : Math.max(computedValueJoined.height, 80);
        handleActionCandidate(maxValueDenary, selectedValueQueued);
      }, imageInstance.onerror = function (this: any) {
        return handleActionCandidate(Math.max(computedValueJoined.width, 80), Math.max(computedValueJoined.height, 80));
      }, imageInstance.src = fieldValuePrepared, null;
    },
    selectChart: function (this: any, fieldValueReceived?: any) {
      renderChartInstanceValue.select(fieldValueReceived);
    },
    clearChartSelection: function (this: any) {
      renderChartInstanceValue.clearSelection();
    },
    setFields: function (this: any, fieldValueResolved?: any) {
      selectedValueContextual = Array.isArray(fieldValueResolved) ? fieldValueResolved : [];
      spreadsheetFormulaFunctions.syncWorkbookFieldFormulas(computedValueCombined, computedValueCandidate);
      renderChartInstanceValue.update(handleActionAlternate(selectedValueDerived), selectedValueCurrent, selectedValueContextual);
      computedValueCompact.resize();
    },
    updatePreviewRows: function (this: any, fieldValueSelected?: any) {
      selectedValueCurrent = Array.isArray(fieldValueSelected) ? fieldValueSelected : [];
      renderChartInstanceValue.update(handleActionAlternate(selectedValueDerived), selectedValueCurrent, selectedValueContextual);
    },
    save: function (this: any, _extraArg1?: any, _extraArg2?: any, _extraArg3?: any, _extraArg4?: any, _extraArg5?: any, _extraArg6?: any, _extraArg7?: any, _extraArg8?: any) {
      var currentValueFiltered = arguments;
      return asyncToGenerator.a(regeneratorRuntime.a().mark(function resolveValueAuxiliary(this: any) {
        var currentValueGrouped: any, currentValueHandled: any, currentValueIncoming: any;
        return regeneratorRuntime.a().wrap(function (this: any, iteratorStateSecondary?: any) {
          for (;;) switch (iteratorStateSecondary.prev = iteratorStateSecondary.next) {
            case 0:
              return currentValueGrouped = currentValueFiltered.length > 0 && void 0 !== currentValueFiltered[0] ? currentValueFiltered[0] : {}, iteratorStateSecondary.next = 3, resolveValueSeptenary(univerAPIValueSecondary, computedValueCombined, computedValueBackup);
            case 3:
              return iteratorStateSecondary.next = 5, resolveValueOctonary(univerAPIValueSecondary, computedValueBackup);
            case 5:
              return currentValueHandled = computedValueCombined.save(), currentValueGrouped.title && (currentValueHandled.name = currentValueGrouped.title), spreadsheetFormulaFunctions.normalizeWorkbookFormulaRows(currentValueHandled, computedValueCandidate), formulaParser.createWorkbookReferenceResolver(currentValueHandled, formulaParser.createFieldDisplayResolver(selectedValueCurrent, computedValueCandidate.detailRow, {
                identityFields: [(currentValueGrouped.datasetOptions || {}).externalDataColumn]
              })), currentValueIncoming = spreadsheetFormulaEngine.resolveCellFieldDetail(currentValueHandled, editorValueSecondary, extendsHelper(extendsHelper({}, computedValueCandidate), {}, {
                dataset: currentValueGrouped.dataset || computedValueCandidate.dataset,
                fields: computedValueCandidate.fields
              })), iteratorStateSecondary.abrupt("return", {
                version: 3,
                editor: "univer",
                dataset: currentValueGrouped.dataset || editorValueSecondary.dataset || "history",
                datasetOptions: currentValueGrouped.datasetOptions || editorValueSecondary.datasetOptions || {
                  range: "last24h"
                },
                parameters: currentValueGrouped.parameters || editorValueSecondary.parameters || [],
                print: currentValueGrouped.print || editorValueSecondary.print || {},
                runtime: currentValueGrouped.runtime || editorValueSecondary.runtime || {},
                bindings: currentValueIncoming,
                charts: cloneValueSecondary(selectedValueDerived),
                images: cloneValueSecondary(selectedValueDetailed),
                workbook: currentValueHandled
              });
            case 11:
            case "end":
              return iteratorStateSecondary.stop();
          }
        }, resolveValueAuxiliary);
      }))();
    },
    destroy: function (this: any) {
      "undefined" != typeof window && window.removeEventListener("resize", handleActionCached);
      selectedValueEffective && selectedValueEffective.disconnect();
      renderChartInstanceValue.destroy();
      computedValueCompact.destroy();
      var getIdValue = computedValueCombined.getId();
      getIdValue && univerAPIValueSecondary.disposeUnit(getIdValue);
      univerValueSecondary.dispose();
    },
    getWorkbook: function (this: any) {
      return computedValueCombined;
    },
    getColumnName: function (this: any, fieldValueShared?: any) {
      return function (this: any, fieldValueSource?: any) {
        for (var textValueQuaternary = "", combinedTextTertiary = fieldValueSource + 1; combinedTextTertiary > 0;) {
          var computedValueKeyed = (combinedTextTertiary - 1) % 26;
          textValueQuaternary = String.fromCharCode(65 + computedValueKeyed) + textValueQuaternary;
          combinedTextTertiary = Math.floor((combinedTextTertiary - 1) / 26);
        }
        return textValueQuaternary;
      }(fieldValueShared);
    }
  };
}
function createReportPreview(this: any, fieldValueStaged?: any, fieldValueTarget?: any, fieldValueTemporary?: any, _extraArg4?: any, _extraArg5?: any, _extraArg6?: any, _extraArg7?: any, _extraArg8?: any) {
  return extendsHelperResult.apply(this, arguments);
}
var extendsHelperResult: any = function(this: any, _extraArg1?: any, _extraArg2?: any, _extraArg3?: any, _extraArg4?: any, _extraArg5?: any, _extraArg6?: any, _extraArg7?: any, _extraArg8?: any) {
  return extendsHelperResult = asyncToGenerator.a(regeneratorRuntime.a().mark(function resolveValueAlternate(this: any, fieldValueUpdated?: any, itemIndexContextual?: any, itemIndexCurrent?: any, _extraArg4?: any, _extraArg5?: any, _extraArg6?: any, _extraArg7?: any, _extraArg8?: any) {
    var currentValueIndexed: any,
      currentValueJoined: any,
      currentValueKeyed: any,
      currentValueLinked: any,
      currentValueLocal: any,
      currentValueMapped: any,
      currentValueMerged: any,
      currentValueNested: any,
      currentValueNormalized: any,
      currentValueOrdered: any,
      currentValueOutgoing: any,
      currentValuePending: any,
      currentValuePreferred: any,
      currentValuePrepared: any,
      currentValuePrimary: any,
      currentValueQueued: any,
      currentValueReceived: any,
      currentValueResolved: any,
      currentValueSelected: any,
      currentValueShared: any,
      currentValueSource: any,
      currentValueStaged: any,
      currentValueTarget: any,
      currentValueTemporary: any,
      currentValueUpdated: any,
      currentValueValidated: any,
      currentValueWorking: any,
      currentValueSecondaryEntry: any,
      currentValueSecondaryRecord = arguments;
    return regeneratorRuntime.a().wrap(function (this: any, iteratorStateTertiary?: any) {
      for (;;) switch (iteratorStateTertiary.prev = iteratorStateTertiary.next) {
        case 0:
          if (currentValueIndexed = currentValueSecondaryRecord.length > 3 && void 0 !== currentValueSecondaryRecord[3] ? currentValueSecondaryRecord[3] : {}, currentValueJoined = spreadsheetFormulaEngine.buildSheetRenderState(itemIndexContextual, itemIndexCurrent)) {
            iteratorStateTertiary.next = 4;
            break;
          }
          throw new Error("Univer workbook snapshot is empty.");
        case 4:
          return currentValueKeyed = Boolean(currentValueIndexed.editable), currentValueLinked = formattedText(currentValueIndexed.onWarn), currentValueLocal = loadLocalesResult(fieldValueUpdated, !currentValueKeyed), currentValueMapped = currentValueLocal.univer, currentValueMerged = currentValueLocal.univerAPI, currentValueNested = null, currentValueNormalized = null, currentValueOrdered = null, currentValueOutgoing = null, iteratorStateTertiary.prev = 11, currentValueNested = createWorkbookResult(currentValueMapped, currentValueMerged, currentValueJoined), currentValuePending = spreadsheetFormulaEngine.buildSheetExportRows(itemIndexContextual, itemIndexCurrent), currentValuePreferred = currentValueNested.getActiveSheet(), currentValuePrepared = currentValueIndexed.overlayContainer || fieldValueUpdated, currentValuePrimary = function (this: any, anchorValueTertiary?: any) {
            var resolveSheetCellAtAnchorValue = spreadsheetFormulaEngine.resolveSheetCellAtAnchor(itemIndexContextual, anchorValueTertiary, itemIndexCurrent, currentValueJoined);
            if (!resolveSheetCellAtAnchorValue) return anchorValueTertiary;
            var memberValue = currentValueJoined.sheets[resolveSheetCellAtAnchorValue.sheetId];
            return extendsHelper(extendsHelper({}, anchorValueTertiary), {}, {
              sheetId: resolveSheetCellAtAnchorValue.sheetId,
              anchor: extendsHelper(extendsHelper({}, anchorValueTertiary.anchor), {}, {
                freeform: true,
                left: resolveSheetCellAtAnchorValue.left + Number(memberValue.rowHeader && memberValue.rowHeader.width || 46),
                top: resolveSheetCellAtAnchorValue.top + Number(memberValue.columnHeader && memberValue.columnHeader.height || 20),
                row: resolveSheetCellAtAnchorValue.row,
                column: resolveSheetCellAtAnchorValue.column,
                width: resolveSheetCellAtAnchorValue.width,
                height: resolveSheetCellAtAnchorValue.height
              })
            });
          }, currentValueQueued = (Array.isArray(itemIndexContextual.charts) ? cloneValueSecondary(itemIndexContextual.charts) : []).map(currentValuePrimary), currentValueReceived = (Array.isArray(itemIndexContextual.images) ? cloneValueSecondary(itemIndexContextual.images) : []).map(currentValuePrimary), currentValueResolved = function (this: any) {
            return currentValueNested.getActiveSheet() || currentValuePreferred;
          }, currentValueSelected = function (this: any) {
            var computedValueLinked = currentValueResolved();
            return computedValueLinked && "function" == typeof computedValueLinked.getSheetId ? computedValueLinked.getSheetId() : "";
          }, currentValueShared = function (this: any, filterValueSecondary?: any) {
            return filterValueSecondary.filter(function (this: any, entryItemIncoming?: any) {
              return !entryItemIncoming.sheetId || entryItemIncoming.sheetId === currentValueSelected();
            });
          }, currentValueSource = function (this: any, fieldValueValidated?: any) {
            return resolveValueQuinary({
              anchor: fieldValueValidated
            }, currentValueResolved(), fieldValueUpdated, currentValuePrepared, resolveValueQuaternary(fieldValueUpdated), currentValueJoined);
          }, currentValueStaged = function (this: any, leftValueSecondary?: any) {
            var computedValueLocal = createResultQuaternary(currentValueResolved()),
              computedValueMapped = createResultTertiary(currentValuePrepared, resolveValueQuaternary(fieldValueUpdated));
            return {
              left: leftValueSecondary.left - computedValueLocal.x + computedValueMapped.left,
              top: leftValueSecondary.top - computedValueLocal.y + computedValueMapped.top,
              width: leftValueSecondary.width,
              height: leftValueSecondary.height
            };
          }, currentValueNormalized = chartRenderer.renderChartInstance(currentValuePrepared, currentValueShared(currentValueQueued), itemIndexCurrent, {
            fields: itemIndexContextual.bindings && itemIndexContextual.bindings.fields || [],
            observeContainer: fieldValueUpdated,
            getAnchorRect: currentValueSource,
            getFreeformRect: currentValueStaged
          }), currentValueOrdered = addEventListenerResult(currentValuePrepared, currentValueShared(currentValueReceived), {
            observeContainer: fieldValueUpdated,
            getAnchorRect: currentValueSource,
            getFreeformRect: currentValueStaged
          }), currentValueTarget = currentValueSelected(), (currentValueOutgoing = "undefined" == typeof MutationObserver ? null : new MutationObserver(function (this: any) {
            var computedValueMerged = currentValueSelected();
            computedValueMerged !== currentValueTarget && (currentValueTarget = computedValueMerged, currentValueNormalized.update(currentValueShared(currentValueQueued), itemIndexCurrent, itemIndexContextual.bindings && itemIndexContextual.bindings.fields || []), currentValueOrdered.update(currentValueShared(currentValueReceived)));
          })) && currentValueOutgoing.observe(fieldValueUpdated, {
            childList: true,
            subtree: true
          }), currentValuePending.length && currentValuePending.forEach(function (this: any, entryItemIndexed?: any) {
            var selectedValueReceived = "function" == typeof currentValueNested.getSheetBySheetId ? currentValueNested.getSheetBySheetId(entryItemIndexed.sheetId) : currentValuePreferred;
            selectedValueReceived && selectedValueReceived.getRange(entryItemIndexed.row, entryItemIndexed.column).setValue(entryItemIndexed.cellData);
          }), iteratorStateTertiary.next = 32, resolveValueSeptenary(currentValueMerged, currentValueNested, currentValueLinked);
        case 32:
          return iteratorStateTertiary.next = 34, resolveValueOctonary(currentValueMerged, currentValueLinked);
        case 34:
          if ("function" == typeof currentValueNested.setEditable && currentValueNested.setEditable(currentValueKeyed), !(currentValueTemporary = "function" == typeof currentValueNested.getWorkbookPermission ? currentValueNested.getWorkbookPermission() : null) || !currentValueKeyed || "function" != typeof currentValueTemporary.setEditable) {
            iteratorStateTertiary.next = 47;
            break;
          }
          return iteratorStateTertiary.prev = 37, iteratorStateTertiary.next = 40, currentValueTemporary.setEditable();
        case 40:
          iteratorStateTertiary.next = 45;
          break;
        case 42:
          iteratorStateTertiary.prev = 42;
          iteratorStateTertiary.t0 = iteratorStateTertiary.catch(37);
          currentValueLinked("[Univer] failed to enable runtime layout editing:", iteratorStateTertiary.t0);
        case 45:
          iteratorStateTertiary.next = 56;
          break;
        case 47:
          if (!currentValueTemporary || "function" != typeof currentValueTemporary.setReadOnly) {
            iteratorStateTertiary.next = 56;
            break;
          }
          return iteratorStateTertiary.prev = 48, iteratorStateTertiary.next = 51, currentValueTemporary.setReadOnly();
        case 51:
          iteratorStateTertiary.next = 56;
          break;
        case 53:
          iteratorStateTertiary.prev = 53;
          iteratorStateTertiary.t1 = iteratorStateTertiary.catch(48);
          currentValueLinked("[Univer] failed to apply viewer permission:", iteratorStateTertiary.t1);
        case 56:
          return currentValueUpdated = false, currentValueValidated = null, currentValueWorking = function (this: any) {
            currentValueUpdated || (currentValueNormalized.resize(), currentValueOrdered.resize());
          }, "undefined" != typeof window && (window.addEventListener("resize", currentValueWorking), "function" == typeof window.requestAnimationFrame && (currentValueValidated = window.requestAnimationFrame(currentValueWorking))), iteratorStateTertiary.abrupt("return", {
            getWorkbook: function (this: any) {
              return currentValueNested;
            },
            getChartImages: function (this: any) {
              return currentValueNormalized.getImages();
            },
            getImages: function (this: any) {
              return cloneValueSecondary(currentValueReceived);
            },
            destroy: function (this: any) {
              if (!currentValueUpdated) {
                currentValueUpdated = true;
                null !== currentValueValidated && window.cancelAnimationFrame(currentValueValidated);
                "undefined" != typeof window && window.removeEventListener("resize", currentValueWorking);
                currentValueOutgoing && currentValueOutgoing.disconnect();
                currentValueNormalized.destroy();
                currentValueOrdered.destroy();
                var getIdValueSecondary = currentValueNested.getId();
                getIdValueSecondary && currentValueMerged.disposeUnit(getIdValueSecondary);
                currentValueMapped.dispose();
              }
            }
          });
        case 63:
          throw iteratorStateTertiary.prev = 63, iteratorStateTertiary.t2 = iteratorStateTertiary.catch(11), currentValueNormalized && currentValueNormalized.destroy(), currentValueOrdered && currentValueOrdered.destroy(), currentValueOutgoing && currentValueOutgoing.disconnect(), currentValueNested && "function" == typeof currentValueNested.getId && (currentValueSecondaryEntry = currentValueNested.getId()) && currentValueMerged.disposeUnit(currentValueSecondaryEntry), currentValueMapped.dispose(), iteratorStateTertiary.t2;
        case 71:
        case "end":
          return iteratorStateTertiary.stop();
      }
    }, resolveValueAlternate, null, [[11, 63], [37, 42], [48, 53]]);
  })), extendsHelperResult.apply(this, arguments);
}
export default univerReportEditorModule;
export { createReportEditor };
export { createReportPreview };