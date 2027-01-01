// Recovered webpack module 447a from chunk-2d0c0e80.
// Extracted shared module 447a
import type { DynamicValue } from "@/types/dynamic";
import { getTaskRuntime } from "@/utils/common/task-runtime";
import { runTask } from "@/utils/common/task-runtime";
import { typeOfValue } from "@/utils/common/collection";
import { mergeRecords } from "@/utils/common/collection";
import { copyProperties } from "@/utils/common/collection";
import { createUniver } from "@univerjs/presets";
import { UniverSheetsCorePreset } from "@univerjs/preset-sheets-core";
import univerZhCNLocale from "@univerjs/preset-sheets-core/locales/zh-CN";
import * as formulaParser from "@/utils/modules/FormulaParser";
import * as chartRenderer from "@/utils/modules/ChartRenderer";
import * as spreadsheetFormulaEngine from "@/utils/modules/SpreadsheetFormulaEngine";
import * as spreadsheetFormulaFunctions from "@/utils/modules/SpreadsheetFormulaFunctions";
import * as reportBindingUtils from "@/utils/modules/ReportBindingUtils";
var univerReportEditorModule: Record<string, DynamicValue> = {
  createReportEditor: createReportEditor,
  createReportPreview: createReportPreview
};
var widthRecord: Record<string, DynamicValue> = {
  width: 320,
  height: 180
};
function cloneValue(this: DynamicValue, itemValue?: DynamicValue) {
  return itemValue ? JSON.parse(JSON.stringify(itemValue)) : itemValue;
}
function isFiniteResult(this: DynamicValue, currentFieldValue?: DynamicValue, fieldValue?: DynamicValue) {
  var numericValue = Number(currentFieldValue);
  return Number.isFinite(numericValue) ? numericValue : fieldValue;
}
function createResult(this: DynamicValue, anchorValue?: DynamicValue, getFreeformRectValue?: DynamicValue) {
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
function resolveValue(this: DynamicValue, rectValue?: DynamicValue, leftValue?: DynamicValue) {
  rectValue.rect && ["left", "top", "width", "height"].every(function (this: DynamicValue, entryItem?: DynamicValue) {
    return rectValue.rect[entryItem] === leftValue[entryItem];
  }) || (rectValue.rect = mergeRecords({}, leftValue), rectValue.element.style.left = "".concat(leftValue.left, "px"), rectValue.element.style.top = "".concat(leftValue.top, "px"), rectValue.element.style.width = "".concat(leftValue.width, "px"), rectValue.element.style.height = "".concat(leftValue.height, "px"));
}
function addEventListenerResult(this: DynamicValue, styleValue?: DynamicValue, _extraArg2?: DynamicValue, _extraArg3?: DynamicValue, _extraArg4?: DynamicValue, _extraArg5?: DynamicValue, _extraArg6?: DynamicValue, _extraArg7?: DynamicValue, _extraArg8?: DynamicValue) {
  var selectedValueSecondary = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : [],
    selectedValueTertiary = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
  if (!styleValue || "undefined" == typeof document) return {
    update: function (this: DynamicValue) {},
    resize: function (this: DynamicValue) {},
    destroy: function (this: DynamicValue) {}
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
  var itemList: DynamicValue[] = [],
    literalValue: DynamicValue = null,
    literalValueSecondary: DynamicValue = null,
    flagValue = false,
    literalValueTertiary: DynamicValue = null,
    handleAction = function (this: DynamicValue, event?: DynamicValue, elementValue?: DynamicValue, entryValue?: DynamicValue) {
      literalValue && literalValue();
      event.preventDefault();
      event.stopPropagation();
      var clientXValue = event.clientX,
        clientYValue = event.clientY,
        leftRecord: Record<string, DynamicValue> = {
          left: parseFloat(elementValue.element.style.left) || 0,
          top: parseFloat(elementValue.element.style.top) || 0,
          width: parseFloat(elementValue.element.style.width) || widthRecord.width,
          height: parseFloat(elementValue.element.style.height) || widthRecord.height
        },
        handleActionSenary = function (this: DynamicValue, eventInfo?: DynamicValue) {
          var computedValue = eventInfo.clientX - clientXValue,
            computedValueSecondary = eventInfo.clientY - clientYValue,
            selectedValueQuinary = "move" === entryValue ? mergeRecords(mergeRecords({}, leftRecord), {}, {
              left: leftRecord.left + computedValue,
              top: leftRecord.top + computedValueSecondary
            }) : mergeRecords(mergeRecords({}, leftRecord), {}, {
              width: Math.max(80, leftRecord.width + computedValue),
              height: Math.max(80, leftRecord.height + computedValueSecondary)
            });
          void function (this: DynamicValue, imageValue?: DynamicValue, itemIndex?: DynamicValue) {
            var computedValueTertiary = mergeRecords(mergeRecords({}, imageValue.image), {}, {
              anchor: mergeRecords(mergeRecords({}, imageValue.image.anchor), {}, {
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
        handleActionSeptenary = function (this: DynamicValue) {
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
    handleActionSecondary = function (this: DynamicValue) {
      literalValue && literalValue();
      itemList = [];
      createElementValue.innerHTML = "";
    },
    handleActionTertiary = function (this: DynamicValue) {
      flagValue || (createElementValue.parentNode || styleValue.appendChild(createElementValue), itemList.forEach(function (this: DynamicValue, entryItemSecondary?: DynamicValue) {
        return resolveValue(entryItemSecondary, createResult(entryItemSecondary.image, selectedValueTertiary));
      }));
    },
    handleActionQuaternary = function (this: DynamicValue, dataValue?: DynamicValue) {
      flagValue || (handleActionSecondary(), itemList = (Array.isArray(dataValue) ? dataValue : []).filter(function (this: DynamicValue, entryItemTertiary?: DynamicValue) {
        return entryItemTertiary && entryItemTertiary.dataUrl;
      }).map(function (this: DynamicValue, entryItemQuaternary?: DynamicValue, itemIndexSecondary?: DynamicValue) {
        return function (this: DynamicValue, recordItemSecondary?: DynamicValue, itemIndexTertiary?: DynamicValue) {
          var selectedValueSenary = recordItemSecondary && recordItemSecondary.anchor ? recordItemSecondary.anchor : {};
          return mergeRecords(mergeRecords({}, cloneValue(recordItemSecondary || {})), {}, {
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
      }).map(function (this: DynamicValue, entryItemQuinary?: DynamicValue) {
        return function (this: DynamicValue, appendChildValue?: DynamicValue, recordData?: DynamicValue, itemIndexQuaternary?: DynamicValue, itemIndexQuinary?: DynamicValue, itemIndexSenary?: DynamicValue) {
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
          var imageRecord: Record<string, DynamicValue> = {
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
            createElementValueQuinary.addEventListener("pointerdown", function (this: DynamicValue, eventPayload?: DynamicValue) {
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
          return createElementValueSecondary.addEventListener("pointerdown", function (this: DynamicValue, eventData?: DynamicValue) {
            itemIndexSenary.onSelect && itemIndexSenary.onSelect(imageRecord.image);
            itemIndexQuinary && eventData.target !== imageRecord.interaction.removeButton && eventData.target !== imageRecord.interaction.resizeHandle && itemIndexSenary.beginMove(eventData, imageRecord);
          }), itemIndexQuinary && imageRecord.interaction.resizeHandle.addEventListener("pointerdown", function (this: DynamicValue, optionValue?: DynamicValue) {
            return itemIndexSenary.beginResize(optionValue, imageRecord);
          }), appendChildValue.appendChild(createElementValueSecondary), imageRecord;
        }(createElementValue, entryItemQuinary, createResult(entryItemQuinary, selectedValueTertiary), selectedValueTertiary.editable, {
          beginMove: function (this: DynamicValue, inputValue?: DynamicValue, resultValue?: DynamicValue) {
            return handleAction(inputValue, resultValue, "move");
          },
          beginResize: function (this: DynamicValue, cellValue?: DynamicValue, rowValue?: DynamicValue) {
            return handleAction(cellValue, rowValue, "resize");
          },
          onSelect: selectedValueTertiary.onSelect,
          onRemove: function (this: DynamicValue, payloadValue?: DynamicValue) {
            selectedValueTertiary.onRemove && selectedValueTertiary.onRemove(payloadValue);
          }
        });
      }), handleActionTertiary());
    },
    handleActionQuinary = function (this: DynamicValue) {
      null === literalValueTertiary && (literalValueTertiary = window.requestAnimationFrame(function (this: DynamicValue) {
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
    destroy: function (this: DynamicValue) {
      flagValue || (flagValue = true, null !== literalValueTertiary && window.cancelAnimationFrame(literalValueTertiary), window.removeEventListener("resize", handleActionQuinary), styleValue.removeEventListener("scroll", handleActionQuinary, true), literalValueSecondary && literalValueSecondary.disconnect(), handleActionSecondary(), createElementValue.remove(), positionValue && "static" !== positionValue || (styleValue.style.position = positionValue));
    }
  };
}
var textPayload = "1.0.2",
  textPayloadSecondary = "report";
function cloneValueSecondary(this: DynamicValue, fieldValueSecondary?: DynamicValue) {
  return fieldValueSecondary ? JSON.parse(JSON.stringify(fieldValueSecondary)) : fieldValueSecondary;
}
function resolveValueSecondary(this: DynamicValue, toUpperCaseValue?: DynamicValue) {
  if ("string" != typeof toUpperCaseValue || !/^[A-Za-z]{1,3}$/.test(toUpperCaseValue)) return -1;
  for (var normalizedText = toUpperCaseValue.toUpperCase(), numericValueSecondary = 0, numericValueTertiary = 0; numericValueTertiary < normalizedText.length; numericValueTertiary++) numericValueSecondary = 26 * numericValueSecondary + (normalizedText.charCodeAt(numericValueTertiary) - 64);
  return numericValueSecondary - 1;
}
function resolveValueTertiary(this: DynamicValue, trimValue?: DynamicValue) {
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
function createResultSecondary(this: DynamicValue, editorValue?: DynamicValue, fieldValueTertiary?: DynamicValue, fieldValueQuaternary?: DynamicValue) {
  return editorValue && "univer" === editorValue.editor && editorValue.workbook && editorValue.workbook.sheets ? cloneValueSecondary(editorValue.workbook) : function (this: DynamicValue, fieldValueQuinary?: DynamicValue, itemIndexSeptenary?: DynamicValue) {
    var selectedValueSeptenary = Array.isArray(itemIndexSeptenary) && itemIndexSeptenary.length ? itemIndexSeptenary : [{
        name: "dataValue",
        label: "数据值",
        type: "number"
      }],
      maxValue = Math.max(selectedValueSeptenary.length, 8),
      resultRecord: Record<string, DynamicValue> = {
        0: {
          0: {
            v: fieldValueQuinary || "未命名报表"
          }
        },
        1: selectedValueSeptenary.reduce(function (this: DynamicValue, accumulator?: DynamicValue, currentItem?: DynamicValue, currentItemSecondary?: DynamicValue) {
          return accumulator[currentItemSecondary] = {
            v: currentItem.label || currentItem.name
          }, accumulator;
        }, {}),
        2: selectedValueSeptenary.reduce(function (this: DynamicValue, accumulatorSecondary?: DynamicValue, currentItemTertiary?: DynamicValue, currentItemQuaternary?: DynamicValue) {
          return accumulatorSecondary[currentItemQuaternary] = {
            v: "{{".concat(currentItemTertiary.name, "}}")
          }, accumulatorSecondary;
        }, {})
      };
    return {
      id: "report-".concat(Date.now()),
      name: fieldValueQuinary || "自定义报表",
      appVersion: textPayload,
      locale: "zhCN",
      styles: {},
      sheetOrder: [textPayloadSecondary],
      sheets: copyProperties({}, textPayloadSecondary, {
        id: textPayloadSecondary,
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
function keysResult(this: DynamicValue, getMaxColumnsValue?: DynamicValue, clientWidthValue?: DynamicValue, fieldValueSenary?: DynamicValue, fieldValueSeptenary?: DynamicValue) {
  if (getMaxColumnsValue && clientWidthValue && "function" == typeof getMaxColumnsValue.getMaxColumns && "function" == typeof getMaxColumnsValue.getColumnWidth && "function" == typeof getMaxColumnsValue.setColumnWidth) {
    var clientWidthValueSecondary = clientWidthValue.clientWidth,
      computedValueSenary = function (this: DynamicValue, sheetOrderValue?: DynamicValue, itemIndexOctonary?: DynamicValue) {
        var selectedValueNonary = sheetOrderValue && Array.isArray(sheetOrderValue.sheetOrder) && sheetOrderValue.sheetOrder.length ? sheetOrderValue.sheetOrder[0] : sheetOrderValue && sheetOrderValue.sheets ? Object.keys(sheetOrderValue.sheets)[0] : null,
          selectedValueDenary = selectedValueNonary && sheetOrderValue.sheets ? sheetOrderValue.sheets[selectedValueNonary] : null;
        if (!selectedValueDenary) return itemIndexOctonary;
        var localValue = -1;
        return Object.keys(selectedValueDenary.cellData || {}).forEach(function (this: DynamicValue, entryItemSenary?: DynamicValue) {
          Object.keys(selectedValueDenary.cellData[entryItemSenary] || {}).forEach(function (this: DynamicValue, entryItemSeptenary?: DynamicValue) {
            localValue = Math.max(localValue, Number(entryItemSeptenary));
          });
        }), (selectedValueDenary.mergeData || []).forEach(function (this: DynamicValue, entryItemOctonary?: DynamicValue) {
          localValue = Math.max(localValue, Number(entryItemOctonary.endColumn));
        }), Object.keys(selectedValueDenary.columnData || {}).forEach(function (this: DynamicValue, entryItemNonary?: DynamicValue) {
          localValue = Math.max(localValue, Number(entryItemNonary));
        }), localValue >= 0 ? localValue + 1 : itemIndexOctonary;
      }(fieldValueSenary, 0),
      maxValueSecondary = Math.max(Number(fieldValueSeptenary) || 0, computedValueSenary),
      minValue = Math.min(getMaxColumnsValue.getMaxColumns(), maxValueSecondary > 0 ? maxValueSecondary : getMaxColumnsValue.getMaxColumns());
    if (clientWidthValueSecondary && minValue) {
      var normalizedList = Array.from({
          length: minValue
        }, function (this: DynamicValue, fieldValueOctonary?: DynamicValue, itemIndexNonary?: DynamicValue) {
          var numericValueQuaternary = Number(getMaxColumnsValue.getColumnWidth(itemIndexNonary));
          return Number.isFinite(numericValueQuaternary) && numericValueQuaternary > 0 ? numericValueQuaternary : 120;
        }),
        reduceValue = normalizedList.reduce(function (this: DynamicValue, accumulatorTertiary?: DynamicValue, currentItemQuinary?: DynamicValue) {
          return accumulatorTertiary + currentItemQuinary;
        }, 0),
        maxValueTertiary = Math.max(clientWidthValueSecondary - 52, 0);
      if (reduceValue && maxValueTertiary) {
        var computedValueSeptenary = maxValueTertiary / reduceValue,
          selectedValueOctonary = computedValueSeptenary < 1 ? 56 : 72;
        normalizedList.forEach(function (this: DynamicValue, entryItemDenary?: DynamicValue, itemIndexDenary?: DynamicValue) {
          var minValueSecondary = Math.min(600, Math.max(selectedValueOctonary, Math.round(entryItemDenary * computedValueSeptenary)));
          Math.abs(minValueSecondary - entryItemDenary) > 1 && getMaxColumnsValue.setColumnWidth(itemIndexDenary, minValueSecondary);
        });
      }
    }
  }
}
function isArrayResult(this: DynamicValue, fieldValueNonary?: DynamicValue, fieldValueDenary?: DynamicValue, fieldValueAuxiliary?: DynamicValue, pushValue?: DynamicValue) {
  if (!fieldValueNonary || "function" != typeof fieldValueNonary[fieldValueDenary]) return false;
  try {
    return fieldValueNonary[fieldValueDenary](fieldValueAuxiliary), true;
  } catch (currentFieldValueSecondary: DynamicValue) {
    return Array.isArray(pushValue) && pushValue.push("".concat(fieldValueDenary, ": ").concat(currentFieldValueSecondary && currentFieldValueSecondary.message ? currentFieldValueSecondary.message : currentFieldValueSecondary)), false;
  }
}
function resolveValueQuaternary(this: DynamicValue, querySelectorAllValue?: DynamicValue) {
  return querySelectorAllValue && "function" == typeof querySelectorAllValue.querySelectorAll && Array.from(querySelectorAllValue.querySelectorAll("canvas")).filter(function (this: DynamicValue, entryItemAuxiliary?: DynamicValue) {
    return entryItemAuxiliary && entryItemAuxiliary.parentElement;
  }).sort(function (this: DynamicValue, leftItem?: DynamicValue, leftItemSecondary?: DynamicValue) {
    var computedValueOctonary = (leftItem.clientWidth || 0) * (leftItem.clientHeight || 0);
    return (leftItemSecondary.clientWidth || 0) * (leftItemSecondary.clientHeight || 0) - computedValueOctonary;
  })[0] || null;
}
function createResultTertiary(this: DynamicValue, getBoundingClientRectValue?: DynamicValue, getBoundingClientRectValueSecondary?: DynamicValue) {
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
function isFiniteResultSecondary(this: DynamicValue, fieldValueAlternate?: DynamicValue, fieldValueBackup?: DynamicValue, fieldValueCached?: DynamicValue, fieldValueCandidate?: DynamicValue) {
  if (!fieldValueAlternate || "function" != typeof fieldValueAlternate[fieldValueBackup]) return fieldValueCandidate;
  try {
    var numericValueQuinary = Number(fieldValueAlternate[fieldValueBackup](fieldValueCached));
    return Number.isFinite(numericValueQuinary) && numericValueQuinary > 0 ? numericValueQuinary : fieldValueCandidate;
  } catch (currentFieldValueTertiary: DynamicValue) {
    return fieldValueCandidate;
  }
}
function createResultQuaternary(this: DynamicValue, getScrollStateValue?: DynamicValue) {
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
  } catch (currentFieldValueQuaternary: DynamicValue) {
    return {
      x: 0,
      y: 0
    };
  }
}
function createResultQuinary(this: DynamicValue, anchorValueSecondary?: DynamicValue, fieldValueCaptured?: DynamicValue, fieldValueCombined?: DynamicValue, fieldValueCompact?: DynamicValue, fieldValueComputed?: DynamicValue, fieldValueContextual?: DynamicValue) {
  var selectedValueAlternate = anchorValueSecondary && anchorValueSecondary.anchor ? anchorValueSecondary.anchor : {},
    maxValueQuaternary = Math.max(Number(selectedValueAlternate.row) || 0, 0),
    maxValueQuinary = Math.max(Number(selectedValueAlternate.column) || 0, 0),
    maxValueSenary = Math.max(Number(selectedValueAlternate.rowSpan) || 10, 1),
    maxValueSeptenary = Math.max(Number(selectedValueAlternate.columnSpan) || 5, 1),
    handleActionOctonary = function (this: DynamicValue, fieldValueCurrent?: DynamicValue) {
      return isFiniteResultSecondary(fieldValueCaptured, "getColumnWidth", fieldValueCurrent, 120);
    },
    handleActionNonary = function (this: DynamicValue, fieldValueDerived?: DynamicValue) {
      return isFiniteResultSecondary(fieldValueCaptured, "getRowHeight", fieldValueDerived, 28);
    },
    reduceValueSecondary = Array.from({
      length: maxValueQuinary
    }, function (this: DynamicValue, fieldValueDetailed?: DynamicValue, itemIndexAuxiliary?: DynamicValue) {
      return handleActionOctonary(itemIndexAuxiliary);
    }).reduce(function (this: DynamicValue, accumulatorQuaternary?: DynamicValue, currentItemSenary?: DynamicValue) {
      return accumulatorQuaternary + currentItemSenary;
    }, 0),
    reduceValueTertiary = Array.from({
      length: maxValueQuaternary
    }, function (this: DynamicValue, fieldValueEffective?: DynamicValue, itemIndexAlternate?: DynamicValue) {
      return handleActionNonary(itemIndexAlternate);
    }).reduce(function (this: DynamicValue, accumulatorQuinary?: DynamicValue, currentItemSeptenary?: DynamicValue) {
      return accumulatorQuinary + currentItemSeptenary;
    }, 0),
    reduceValueQuaternary = Array.from({
      length: maxValueSeptenary
    }, function (this: DynamicValue, fieldValueExpanded?: DynamicValue, itemIndexBackup?: DynamicValue) {
      return handleActionOctonary(maxValueQuinary + itemIndexBackup);
    }).reduce(function (this: DynamicValue, accumulatorSenary?: DynamicValue, currentItemOctonary?: DynamicValue) {
      return accumulatorSenary + currentItemOctonary;
    }, 0),
    reduceValueQuinary = Array.from({
      length: maxValueSenary
    }, function (this: DynamicValue, fieldValueExtended?: DynamicValue, itemIndexCached?: DynamicValue) {
      return handleActionNonary(maxValueQuaternary + itemIndexCached);
    }).reduce(function (this: DynamicValue, accumulatorSeptenary?: DynamicValue, currentItemNonary?: DynamicValue) {
      return accumulatorSeptenary + currentItemNonary;
    }, 0),
    computedValueNonary = createResultTertiary(fieldValueCompact || fieldValueCombined, fieldValueComputed || resolveValueQuaternary(fieldValueCombined)),
    computedValueDenary = createResultQuaternary(fieldValueCaptured),
    computedValueAuxiliary = function (this: DynamicValue, sheetOrderValueSecondary?: DynamicValue) {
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
function resolveValueQuinary(this: DynamicValue, fieldValueFallback?: DynamicValue, fieldValueFiltered?: DynamicValue, fieldValueGrouped?: DynamicValue, fieldValueHandled?: DynamicValue, fieldValueIncoming?: DynamicValue, fieldValueIndexed?: DynamicValue) {
  return createResultQuinary(fieldValueFallback, fieldValueFiltered, fieldValueGrouped, fieldValueHandled, fieldValueIncoming, fieldValueIndexed);
}
function resolveValueSenary(this: DynamicValue, getActiveRangeValue?: DynamicValue) {
  if (!getActiveRangeValue) return null;
  var selectedValueCandidate = "function" == typeof getActiveRangeValue.getActiveRange ? getActiveRangeValue.getActiveRange() : null,
    selectedValueCaptured = selectedValueCandidate && "function" == typeof selectedValueCandidate.getRange ? selectedValueCandidate.getRange() : null;
  if (selectedValueCaptured && Number.isFinite(Number(selectedValueCaptured.startRow)) && Number.isFinite(Number(selectedValueCaptured.startColumn))) return selectedValueCaptured;
  var selectedValueCombined = "function" == typeof getActiveRangeValue.getActiveCell ? getActiveRangeValue.getActiveCell() : null,
    selectedValueCompact = selectedValueCombined && "function" == typeof selectedValueCombined.getRange ? selectedValueCombined.getRange() : null;
  return selectedValueCompact && Number.isFinite(Number(selectedValueCompact.startRow)) && Number.isFinite(Number(selectedValueCompact.startColumn)) ? selectedValueCompact : null;
}
function createWorkbookResult(this: DynamicValue, createUniverSheetValue?: DynamicValue, createWorkbookValue?: DynamicValue, recordItem?: DynamicValue) {
  if (createWorkbookValue && "function" == typeof createWorkbookValue.createWorkbook) return createWorkbookValue.createWorkbook(recordItem);
  if (createWorkbookValue && "function" == typeof createWorkbookValue.createUniverSheet) return createWorkbookValue.createUniverSheet(recordItem);
  if (createUniverSheetValue && "function" == typeof createUniverSheetValue.createUniverSheet) {
    if (createUniverSheetValue.createUniverSheet(recordItem), createWorkbookValue && "function" == typeof createWorkbookValue.getWorkbook) return createWorkbookValue.getWorkbook(recordItem.id);
    if (createWorkbookValue && "function" == typeof createWorkbookValue.getUniverSheet) return createWorkbookValue.getUniverSheet(recordItem.id);
  }
  throw new Error("Univer Sheets facade is not available. Check the Univer facade aliases.");
}
function loadLocalesResult(this: DynamicValue, fieldValueJoined?: DynamicValue, fieldValueKeyed?: DynamicValue) {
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
function formattedText(this: DynamicValue, fieldValueLinked?: DynamicValue) {
  return "function" == typeof fieldValueLinked ? fieldValueLinked : function (this: DynamicValue, fieldValueLocal?: DynamicValue, fieldValueMapped?: DynamicValue) {};
}
function resolveValueSeptenary(this: DynamicValue, fieldValueMerged?: DynamicValue, fieldValueNested?: DynamicValue, _extraArg3?: DynamicValue, _extraArg4?: DynamicValue, _extraArg5?: DynamicValue, _extraArg6?: DynamicValue, _extraArg7?: DynamicValue, _extraArg8?: DynamicValue) {
  return aResult.apply(this, arguments);
}
var aResult: DynamicValue = function (this: DynamicValue, _extraArg1?: DynamicValue, _extraArg2?: DynamicValue, _extraArg3?: DynamicValue, _extraArg4?: DynamicValue, _extraArg5?: DynamicValue, _extraArg6?: DynamicValue, _extraArg7?: DynamicValue, _extraArg8?: DynamicValue) {
  return aResult = runTask(getTaskRuntime().mark(function resolveValueNonary(this: DynamicValue, executeCommandValue?: DynamicValue, itemIndexCandidate?: DynamicValue, _extraArg3?: DynamicValue, _extraArg4?: DynamicValue, _extraArg5?: DynamicValue, _extraArg6?: DynamicValue, _extraArg7?: DynamicValue, _extraArg8?: DynamicValue) {
    var currentFieldValueQuinary: DynamicValue,
      currentFieldValueSenary = arguments;
    return getTaskRuntime().wrap(function (this: DynamicValue, prevValue?: DynamicValue) {
      for (;;) switch (prevValue.prev = prevValue.next) {
        case 0:
          if (currentFieldValueQuinary = currentFieldValueSenary.length > 2 && void 0 !== currentFieldValueSenary[2] ? currentFieldValueSenary[2] : function (this: DynamicValue) {}, executeCommandValue && "function" == typeof executeCommandValue.executeCommand && itemIndexCandidate && "function" == typeof itemIndexCandidate.getId) {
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
          currentFieldValueQuinary("[Univer] failed to commit the active cell edit:", prevValue.t0);
        case 11:
        case "end":
          return prevValue.stop();
      }
    }, resolveValueNonary, null, [[3, 8]]);
  })), aResult.apply(this, arguments);
};
function resolveValueOctonary(this: DynamicValue, fieldValueNormalized?: DynamicValue, _extraArg2?: DynamicValue, _extraArg3?: DynamicValue, _extraArg4?: DynamicValue, _extraArg5?: DynamicValue, _extraArg6?: DynamicValue, _extraArg7?: DynamicValue, _extraArg8?: DynamicValue) {
  return aResultSecondary.apply(this, arguments);
}
var aResultSecondary: DynamicValue = function (this: DynamicValue, _extraArg1?: DynamicValue, _extraArg2?: DynamicValue, _extraArg3?: DynamicValue, _extraArg4?: DynamicValue, _extraArg5?: DynamicValue, _extraArg6?: DynamicValue, _extraArg7?: DynamicValue, _extraArg8?: DynamicValue) {
  return aResultSecondary = runTask(getTaskRuntime().mark(function resolveValueDenary(this: DynamicValue, getFormulaValue?: DynamicValue, _extraArg2?: DynamicValue, _extraArg3?: DynamicValue, _extraArg4?: DynamicValue, _extraArg5?: DynamicValue, _extraArg6?: DynamicValue, _extraArg7?: DynamicValue, _extraArg8?: DynamicValue) {
    var currentFieldValueSeptenary: DynamicValue,
      currentFieldValueOctonary: DynamicValue,
      currentFieldValueNonary = arguments;
    return getTaskRuntime().wrap(function (this: DynamicValue, loopCursor?: DynamicValue) {
      for (;;) switch (loopCursor.prev = loopCursor.next) {
        case 0:
          if (currentFieldValueSeptenary = currentFieldValueNonary.length > 1 && void 0 !== currentFieldValueNonary[1] ? currentFieldValueNonary[1] : function (this: DynamicValue) {}, (currentFieldValueOctonary = getFormulaValue && "function" == typeof getFormulaValue.getFormula ? getFormulaValue.getFormula() : null) && "function" == typeof currentFieldValueOctonary.executeCalculation) {
            loopCursor.next = 4;
            break;
          }
          return loopCursor.abrupt("return");
        case 4:
          if (currentFieldValueOctonary.executeCalculation(), "function" != typeof currentFieldValueOctonary.onCalculationResultApplied) {
            loopCursor.next = 14;
            break;
          }
          return loopCursor.prev = 6, loopCursor.next = 9, currentFieldValueOctonary.onCalculationResultApplied(1500);
        case 9:
          loopCursor.next = 14;
          break;
        case 11:
          loopCursor.prev = 11;
          loopCursor.t0 = loopCursor.catch(6);
          currentFieldValueSeptenary("[Univer] formula calculation did not finish before snapshot:", loopCursor.t0);
        case 14:
        case "end":
          return loopCursor.stop();
      }
    }, resolveValueDenary, null, [[6, 11]]);
  })), aResultSecondary.apply(this, arguments);
};
function createReportEditor(this: DynamicValue, fieldValueOrdered?: DynamicValue, editorValueSecondary?: DynamicValue, _extraArg3?: DynamicValue, _extraArg4?: DynamicValue, _extraArg5?: DynamicValue, _extraArg6?: DynamicValue, _extraArg7?: DynamicValue, _extraArg8?: DynamicValue) {
  var selectedValueComputed = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {},
    computedValueBackup = formattedText(selectedValueComputed.onWarn),
    selectedValueContextual = Array.isArray(selectedValueComputed.fields) ? selectedValueComputed.fields : [],
    selectedValueCurrent = Array.isArray(selectedValueComputed.previewRows) ? selectedValueComputed.previewRows : [],
    computedValueCached = createResultSecondary(editorValueSecondary, selectedValueComputed.title, selectedValueContextual),
    computedValueCandidate = function (this: DynamicValue, editorValueTertiary?: DynamicValue, itemIndexCaptured?: DynamicValue) {
      return editorValueTertiary && "univer" === editorValueTertiary.editor && editorValueTertiary.bindings && Array.isArray(editorValueTertiary.bindings.fields) ? cloneValueSecondary(editorValueTertiary.bindings) : {
        detailRow: 2,
        fields: (itemIndexCaptured || []).map(function (this: DynamicValue, entryItemAlternate?: DynamicValue, itemIndexCombined?: DynamicValue) {
          return {
            field: entryItemAlternate.name,
            label: entryItemAlternate.label || entryItemAlternate.name,
            column: itemIndexCombined
          };
        })
      };
    }(editorValueSecondary, selectedValueContextual),
    numericValueSenary = 0,
    currentFieldValueDenary = !(editorValueSecondary && "univer" === editorValueSecondary.editor && editorValueSecondary.workbook),
    computedValueCaptured = loadLocalesResult(fieldValueOrdered, false),
    univerValueSecondary = computedValueCaptured.univer,
    univerAPIValueSecondary = computedValueCaptured.univerAPI,
    computedValueCombined = createWorkbookResult(univerValueSecondary, univerAPIValueSecondary, computedValueCached);
  currentFieldValueDenary && function (this: DynamicValue, getActiveSheetValueSecondary?: DynamicValue, itemIndexCompact?: DynamicValue) {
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
    currentFieldValueAuxiliary = (resolveValueQuaternary(fieldValueOrdered), selectedValueComputed.overlayContainer || fieldValueOrdered),
    selectedValueDerived = Array.isArray(editorValueSecondary && editorValueSecondary.charts) ? cloneValueSecondary(editorValueSecondary.charts) : [],
    selectedValueDetailed = Array.isArray(editorValueSecondary && editorValueSecondary.images) ? cloneValueSecondary(editorValueSecondary.images) : [],
    handleActionDenary = function (this: DynamicValue) {
      return computedValueCombined.getActiveSheet() || getActiveSheetValue;
    },
    handleActionAuxiliary = function (this: DynamicValue) {
      var computedValueContextual = handleActionDenary();
      return computedValueContextual && "function" == typeof computedValueContextual.getSheetId ? computedValueContextual.getSheetId() : "";
    },
    handleActionAlternate = function (this: DynamicValue, filterValue?: DynamicValue) {
      return filterValue.filter(function (this: DynamicValue, entryItemBackup?: DynamicValue) {
        return !entryItemBackup.sheetId || entryItemBackup.sheetId === handleActionAuxiliary();
      });
    },
    handleActionBackup = function (this: DynamicValue, fieldValueOutgoing?: DynamicValue) {
      return resolveValueQuinary({
        anchor: fieldValueOutgoing
      }, handleActionDenary(), fieldValueOrdered, currentFieldValueAuxiliary, resolveValueQuaternary(fieldValueOrdered), computedValueCached);
    },
    renderChartInstanceValue: DynamicValue = chartRenderer.renderChartInstance(currentFieldValueAuxiliary, handleActionAlternate(selectedValueDerived), selectedValueCurrent, {
      fields: selectedValueContextual,
      observeContainer: fieldValueOrdered,
      editable: true,
      onSelect: selectedValueComputed.onChartSelect,
      onChange: function (this: DynamicValue, recordInfo?: DynamicValue) {
        var findIndexValue = selectedValueDerived.findIndex(function (this: DynamicValue, entryItemCached?: DynamicValue) {
          return entryItemCached && entryItemCached.id === recordInfo.id;
        });
        return findIndexValue >= 0 && (selectedValueDerived[findIndexValue] = cloneValueSecondary(recordInfo)), "function" == typeof selectedValueComputed.onChartsChange && selectedValueComputed.onChartsChange(cloneValueSecondary(selectedValueDerived)), recordInfo;
      },
      onRemove: function (this: DynamicValue, recordEntry?: DynamicValue) {
        var findIndexValueSecondary = selectedValueDerived.findIndex(function (this: DynamicValue, entryItemCandidate?: DynamicValue) {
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
    computedValueCompact = addEventListenerResult(currentFieldValueAuxiliary, handleActionAlternate(selectedValueDetailed), {
      fields: selectedValueContextual,
      observeContainer: fieldValueOrdered,
      editable: true,
      getAnchorRect: handleActionBackup,
      onChange: function (this: DynamicValue, optionRecord?: DynamicValue) {
        var findIndexValueTertiary = selectedValueDetailed.findIndex(function (this: DynamicValue, entryItemCaptured?: DynamicValue) {
          return entryItemCaptured && entryItemCaptured.id === optionRecord.id;
        });
        return findIndexValueTertiary >= 0 && (selectedValueDetailed[findIndexValueTertiary] = cloneValueSecondary(optionRecord)), "function" == typeof selectedValueComputed.onImagesChange && selectedValueComputed.onImagesChange(cloneValueSecondary(selectedValueDetailed)), optionRecord;
      },
      onRemove: function (this: DynamicValue, currentRecord?: DynamicValue) {
        var findIndexValueQuaternary = selectedValueDetailed.findIndex(function (this: DynamicValue, entryItemCombined?: DynamicValue) {
          return entryItemCombined && entryItemCombined.id === currentRecord.id;
        });
        findIndexValueQuaternary >= 0 && selectedValueDetailed.splice(findIndexValueQuaternary, 1);
        computedValueCompact.update(handleActionAlternate(selectedValueDetailed));
        "function" == typeof selectedValueComputed.onImagesChange && selectedValueComputed.onImagesChange(cloneValueSecondary(selectedValueDetailed));
      }
    });
  getActiveSheetValue && getActiveSheetValue.getRange(computedValueCandidate.detailRow, 0).activate();
  var computedValueComputed = handleActionAuxiliary(),
    selectedValueEffective = "undefined" == typeof MutationObserver ? null : new MutationObserver(function (this: DynamicValue) {
      var computedValueCurrent = handleActionAuxiliary();
      computedValueCurrent !== computedValueComputed && (computedValueComputed = computedValueCurrent, renderChartInstanceValue.update(handleActionAlternate(selectedValueDerived), selectedValueCurrent, selectedValueContextual), computedValueCompact.update(handleActionAlternate(selectedValueDetailed)), keysResult(handleActionDenary(), fieldValueOrdered, computedValueCached, numericValueSenary));
    });
  selectedValueEffective && selectedValueEffective.observe(fieldValueOrdered, {
    childList: true,
    subtree: true
  });
  var handleActionCached = function (this: DynamicValue) {
    return keysResult(handleActionDenary(), fieldValueOrdered, computedValueCached, numericValueSenary);
  };
  return handleActionCached(), "undefined" != typeof window && (window.addEventListener("resize", handleActionCached), "function" == typeof window.requestAnimationFrame && window.requestAnimationFrame(handleActionCached)), {
    layoutVersion: 2,
    insertField: function (this: DynamicValue, selectedRecord?: DynamicValue) {
      var getActiveSheetValueQuaternary = computedValueCombined.getActiveSheet();
      if (getActiveSheetValueQuaternary) {
        var getSelectionValue = getActiveSheetValueQuaternary.getSelection(),
          selectedValueExtended = getSelectionValue && getSelectionValue.getCurrentCell(),
          selectedValueFallback = selectedValueExtended && Number.isInteger(selectedValueExtended.actualRow) ? selectedValueExtended.actualRow : computedValueCandidate.detailRow,
          maxValueNonary = Math.max(selectedValueFallback, computedValueCandidate.detailRow),
          selectedValueFiltered = selectedValueExtended && Number.isInteger(selectedValueExtended.actualColumn) ? selectedValueExtended.actualColumn : 0;
        getActiveSheetValueQuaternary.getRange(maxValueNonary, selectedValueFiltered).setValue("{{".concat(selectedRecord.name, "}}")).activate();
        computedValueCandidate.fields.some(function (this: DynamicValue, entryItemCompact?: DynamicValue) {
          return entryItemCompact.field === selectedRecord.name;
        }) || computedValueCandidate.fields.push({
          field: selectedRecord.name,
          label: selectedRecord.label || selectedRecord.name,
          column: selectedValueFiltered
        });
        spreadsheetFormulaFunctions.syncWorkbookFieldFormulas(computedValueCombined, computedValueCandidate);
      }
    },
    insertFormula: function (this: DynamicValue, fieldValuePending?: DynamicValue) {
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
    applyLayout: function (this: DynamicValue, _extraArg1?: DynamicValue, _extraArg2?: DynamicValue, _extraArg3?: DynamicValue, _extraArg4?: DynamicValue, _extraArg5?: DynamicValue, _extraArg6?: DynamicValue, _extraArg7?: DynamicValue, _extraArg8?: DynamicValue) {
      var selectedValueIndexed = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {},
        getActiveSheetValueSenary = computedValueCombined.getActiveSheet();
      if (!getActiveSheetValueSenary) return {
        cells: 0,
        merges: 0,
        fields: 0,
        error: "工作表未就绪"
      };
      var literalValueQuaternary: DynamicValue = null;
      try {
        literalValueQuaternary = reportBindingUtils.resolveReportBindingLayout(selectedValueIndexed);
      } catch (currentFieldValueAlternate: DynamicValue) {
        return {
          cells: 0,
          merges: 0,
          fields: 0,
          error: "buildLayoutCells: ".concat(currentFieldValueAlternate && currentFieldValueAlternate.message ? currentFieldValueAlternate.message : currentFieldValueAlternate)
        };
      }
      try {
        var selectedValueJoined = "function" == typeof getActiveSheetValueSenary.getMaxColumns ? Number(getActiveSheetValueSenary.getMaxColumns()) : 0,
          combinedText = (Number(literalValueQuaternary.lastColumn) || 0) + 1;
        selectedValueJoined > 0 && combinedText > selectedValueJoined && "function" == typeof getActiveSheetValueSenary.setColumnCount && getActiveSheetValueSenary.setColumnCount(combinedText);
        var selectedValueKeyed = "function" == typeof getActiveSheetValueSenary.getMaxRows ? Number(getActiveSheetValueSenary.getMaxRows()) : 0,
          combinedTextSecondary = Object.keys(literalValueQuaternary.cellData || {}).reduce(function (this: DynamicValue, accumulatorOctonary?: DynamicValue, currentItemDenary?: DynamicValue) {
            return Math.max(accumulatorOctonary, Number(currentItemDenary) || 0);
          }, 0) + 1;
        selectedValueKeyed > 0 && combinedTextSecondary > selectedValueKeyed && "function" == typeof getActiveSheetValueSenary.setRowCount && getActiveSheetValueSenary.setRowCount(combinedTextSecondary);
      } catch (currentFieldValueBackup: DynamicValue) {}
      void function (this: DynamicValue, getRangeValueTertiary?: DynamicValue) {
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
          } catch (currentFieldValueCached: DynamicValue) {}
          var literalValueQuinary: DynamicValue = null;
          try {
            literalValueQuinary = getRangeValueTertiary.getRange(0, 0, numericValueNonary, numericValueDenary);
          } catch (currentFieldValueCandidate: DynamicValue) {
            literalValueQuinary = null;
          }
          var flagValueSecondary = false;
          try {
            literalValueQuinary && "function" == typeof literalValueQuinary.clearContent && (literalValueQuinary.clearContent(), flagValueSecondary = true);
          } catch (currentFieldValueCaptured: DynamicValue) {}
          try {
            literalValueQuinary && "function" == typeof literalValueQuinary.clear && (literalValueQuinary.clear(), flagValueSecondary = true);
          } catch (currentFieldValueCombined: DynamicValue) {}
          if (!flagValueSecondary) try {
            for (var minValueTertiary = Math.min(numericValueNonary, 120), minValueQuaternary = Math.min(numericValueDenary, 30), numericValueBackup = 0; numericValueBackup < minValueTertiary; numericValueBackup++) for (var numericValueCached = 0; numericValueCached < minValueQuaternary; numericValueCached++) {
              var getRangeValueQuaternary = getRangeValueTertiary.getRange(numericValueBackup, numericValueCached);
              getRangeValueQuaternary && "function" == typeof getRangeValueQuaternary.setValue && getRangeValueQuaternary.setValue("");
            }
          } catch (currentFieldValueCompact: DynamicValue) {}
        }
      }(getActiveSheetValueSenary);
      var secondaryUuidList: DynamicValue[] = [],
        textPayloadTertiary = "",
        numericValueSeptenary = 0;
      Object.keys(literalValueQuaternary.cellData || {}).forEach(function (this: DynamicValue, entryItemComputed?: DynamicValue) {
        var numericValueCandidate = Number(entryItemComputed);
        Object.keys(literalValueQuaternary.cellData[entryItemComputed] || {}).forEach(function (this: DynamicValue, entryItemContextual?: DynamicValue) {
          var item20Value = literalValueQuaternary.cellData[entryItemComputed][entryItemContextual];
          if (item20Value) {
            var literalValueSenary: DynamicValue = null;
            try {
              literalValueSenary = getActiveSheetValueSenary.getRange(numericValueCandidate, Number(entryItemContextual));
            } catch (currentFieldValueComputed: DynamicValue) {
              return void (textPayloadTertiary || (textPayloadTertiary = "getRange(".concat(numericValueCandidate, ",").concat(entryItemContextual, "): ").concat(currentFieldValueComputed && currentFieldValueComputed.message ? currentFieldValueComputed.message : currentFieldValueComputed)));
            }
            if (literalValueSenary) {
              try {
                if ("string" == typeof item20Value.f && item20Value.f) "function" == typeof literalValueSenary.setFormula ? literalValueSenary.setFormula(item20Value.f) : literalValueSenary.setValue(item20Value.f);else {
                  if (void 0 === item20Value.v || null === item20Value.v || "" === item20Value.v) return;
                  literalValueSenary.setValue(String(item20Value.v));
                }
                numericValueSeptenary++;
              } catch (currentFieldValueContextual: DynamicValue) {
                return void (textPayloadTertiary || (textPayloadTertiary = "setValue(".concat(numericValueCandidate, ",").concat(entryItemContextual, "): ").concat(currentFieldValueContextual && currentFieldValueContextual.message ? currentFieldValueContextual.message : currentFieldValueContextual)));
              }
              item20Value.bold && isArrayResult(literalValueSenary, "setFontWeight", "bold", secondaryUuidList);
              void 0 !== item20Value.fontSize && isArrayResult(literalValueSenary, "setFontSize", Number(item20Value.fontSize), secondaryUuidList);
              item20Value.fontColor && (isArrayResult(literalValueSenary, "setFontColor", item20Value.fontColor, secondaryUuidList) || isArrayResult(literalValueSenary, "setForegroundColor", item20Value.fontColor, secondaryUuidList));
              var selectedValueLinked = item20Value.backgroundColor || (item20Value.header ? "#EAF3FB" : "");
              selectedValueLinked && isArrayResult(literalValueSenary, "setBackgroundColor", selectedValueLinked, secondaryUuidList);
              item20Value.italic && isArrayResult(literalValueSenary, "setFontStyle", "italic", secondaryUuidList);
              var selectedValueLocal = void 0 !== item20Value.align ? item20Value.align === 2 ? "center" : item20Value.align === 3 ? "right" : "left" : item20Value.header ? "center" : "";
              selectedValueLocal && isArrayResult(literalValueSenary, "setHorizontalAlignment", selectedValueLocal, secondaryUuidList);
              var selectedValueMapped = item20Value.numberFormat || (item20Value.numeric ? "0.00" : "");
              selectedValueMapped && (isArrayResult(literalValueSenary, "setNumberFormat", selectedValueMapped, secondaryUuidList) || isArrayResult(literalValueSenary, "setNumberFormatString", selectedValueMapped, secondaryUuidList));
            }
          }
        });
      });
      var numericValueOctonary = 0;
      if ((literalValueQuaternary.mergeData || []).forEach(function (this: DynamicValue, entryItemCurrent?: DynamicValue) {
        try {
          var getRangeValueQuinary = getActiveSheetValueSenary.getRange(entryItemCurrent.startRow, entryItemCurrent.startColumn, entryItemCurrent.endRow - entryItemCurrent.startRow + 1, entryItemCurrent.endColumn - entryItemCurrent.startColumn + 1);
          if (getRangeValueQuinary && "function" == typeof getRangeValueQuinary.merge) {
            try {
              getRangeValueQuinary.merge({
                isForceMerge: true
              });
            } catch (currentFieldValueCurrent: DynamicValue) {
              getRangeValueQuinary.merge();
            }
            numericValueOctonary++;
          }
        } catch (currentFieldValueDerived: DynamicValue) {}
      }), literalValueQuaternary.borderInfo && "function" == typeof getActiveSheetValueSenary.getRange) try {
        var getRangeValueSecondary = getActiveSheetValueSenary.getRange(literalValueQuaternary.borderInfo.startRow, literalValueQuaternary.borderInfo.startColumn, literalValueQuaternary.borderInfo.endRow - literalValueQuaternary.borderInfo.startRow + 1, literalValueQuaternary.borderInfo.endColumn - literalValueQuaternary.borderInfo.startColumn + 1);
        getRangeValueSecondary && "function" == typeof getRangeValueSecondary.setBorder && getRangeValueSecondary.setBorder("thin", "solid", "#d9d9d9");
      } catch (currentFieldValueDetailed: DynamicValue) {}
      (literalValueQuaternary.columnWidths || []).forEach(function (this: DynamicValue, entryItemDerived?: DynamicValue, itemIndexComputed?: DynamicValue) {
        if ("function" == typeof getActiveSheetValueSenary.setColumnWidth) try {
          getActiveSheetValueSenary.setColumnWidth(itemIndexComputed, Math.min(Math.max(Math.round(Number(entryItemDerived) || 100), 40), 600));
        } catch (currentFieldValueEffective: DynamicValue) {}
      });
      numericValueSenary = Number(literalValueQuaternary.lastColumn) + 1;
      try {
        keysResult(getActiveSheetValueSenary, fieldValueOrdered, computedValueCached, numericValueSenary);
      } catch (currentFieldValueExpanded: DynamicValue) {}
      computedValueCandidate.detailRow = literalValueQuaternary.detailRow;
      computedValueCandidate.fields = (literalValueQuaternary.fields || []).map(function (this: DynamicValue, entryItemDetailed?: DynamicValue) {
        return mergeRecords({}, entryItemDetailed);
      });
      try {
        spreadsheetFormulaFunctions.syncWorkbookFieldFormulas(computedValueCombined, computedValueCandidate);
      } catch (currentFieldValueExtended: DynamicValue) {}
      return {
        cells: numericValueSeptenary,
        merges: numericValueOctonary,
        fields: computedValueCandidate.fields.length,
        layout: literalValueQuaternary.layout,
        detailRow: literalValueQuaternary.detailRow,
        error: textPayloadTertiary || (numericValueSeptenary ? "" : secondaryUuidList[0] || "")
      };
    },
    applyAICells: function (this: DynamicValue, _extraArg1?: DynamicValue, _extraArg2?: DynamicValue, _extraArg3?: DynamicValue, _extraArg4?: DynamicValue, _extraArg5?: DynamicValue, _extraArg6?: DynamicValue, _extraArg7?: DynamicValue, _extraArg8?: DynamicValue) {
      var selectedValueMerged = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {},
        getActiveSheetValueSeptenary = computedValueCombined.getActiveSheet();
      if (!getActiveSheetValueSeptenary) return {
        cells: 0,
        fields: 0
      };
      var selectedValueNested = Array.isArray(selectedValueMerged.cells) ? selectedValueMerged.cells : [],
        numericValueCaptured = 0,
        numericValueCombined = 0;
      selectedValueNested.forEach(function (this: DynamicValue, entryItemEffective?: DynamicValue) {
        if (entryItemEffective && "object" === typeOfValue(entryItemEffective)) {
          var computedValueDerived: DynamicValue = resolveValueTertiary(entryItemEffective.cell);
          if (computedValueDerived) {
            var getRangeValueSenary = getActiveSheetValueSeptenary.getRange(computedValueDerived.row, computedValueDerived.column);
            if (getRangeValueSenary) {
              var selectedValueOrdered = "string" == typeof entryItemEffective.formula ? entryItemEffective.formula.trim() : "";
              if (selectedValueOrdered) "function" == typeof getRangeValueSenary.setFormula ? getRangeValueSenary.setFormula(selectedValueOrdered) : getRangeValueSenary.setValue(selectedValueOrdered);else {
                if (void 0 === entryItemEffective.value || null === entryItemEffective.value) return;
                var stringValue = String(entryItemEffective.value);
                getRangeValueSenary.setValue(stringValue);
                (stringValue.match(/\{\{[^{}]+\}\}/g) || []).forEach(function (this: DynamicValue, entryItemExpanded?: DynamicValue) {
                  var normalizedTextSecondary = entryItemExpanded.replace(/[{}]/g, "").trim(),
                    findValue = selectedValueContextual.find(function (this: DynamicValue, entryItemExtended?: DynamicValue) {
                      return entryItemExtended && entryItemExtended.name === normalizedTextSecondary;
                    });
                  findValue && !computedValueCandidate.fields.some(function (this: DynamicValue, entryItemFallback?: DynamicValue) {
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
      var selectedValueNormalized = selectedValueMerged.columnWidths && "object" === typeOfValue(selectedValueMerged.columnWidths) ? selectedValueMerged.columnWidths : {};
      return Object.keys(selectedValueNormalized).forEach(function (this: DynamicValue, entryItemFiltered?: DynamicValue) {
        var computedValueDetailed = resolveValueSecondary(entryItemFiltered),
          numericValueCompact = Number(selectedValueNormalized[entryItemFiltered]);
        computedValueDetailed < 0 || !Number.isFinite(numericValueCompact) || "function" == typeof getActiveSheetValueSeptenary.setColumnWidth && getActiveSheetValueSeptenary.setColumnWidth(computedValueDetailed, Math.min(Math.max(Math.round(numericValueCompact), 40), 600));
      }), (Array.isArray(selectedValueMerged.merges) ? selectedValueMerged.merges : []).forEach(function (this: DynamicValue, entryItemGrouped?: DynamicValue) {
        var computedValueEffective = function (this: DynamicValue, indexOfValue?: DynamicValue) {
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
          } catch (currentFieldValueFallback: DynamicValue) {}
        }
      }), (numericValueCaptured > 0 || numericValueCombined > 0) && spreadsheetFormulaFunctions.syncWorkbookFieldFormulas(computedValueCombined, computedValueCandidate), {
        cells: numericValueCaptured,
        fields: numericValueCombined
      };
    },
    freezeRows: function (this: DynamicValue) {
      var getActiveSheetValueOctonary = computedValueCombined.getActiveSheet(),
        computedValueFallback = resolveValueSenary(getActiveSheetValueOctonary);
      return !(!getActiveSheetValueOctonary || !computedValueFallback || "function" != typeof getActiveSheetValueOctonary.setFrozenRows) && (getActiveSheetValueOctonary.setFrozenRows(Math.max(Number(computedValueFallback.endRow) + 1, 1)), true);
    },
    freezeColumns: function (this: DynamicValue) {
      var getActiveSheetValueNonary = computedValueCombined.getActiveSheet(),
        computedValueFiltered = resolveValueSenary(getActiveSheetValueNonary);
      return !(!getActiveSheetValueNonary || !computedValueFiltered || "function" != typeof getActiveSheetValueNonary.setFrozenColumns) && (getActiveSheetValueNonary.setFrozenColumns(Math.max(Number(computedValueFiltered.endColumn) + 1, 1)), true);
    },
    cancelFreeze: function (this: DynamicValue) {
      var getActiveSheetValueDenary = computedValueCombined.getActiveSheet();
      return !(!getActiveSheetValueDenary || "function" != typeof getActiveSheetValueDenary.cancelFreeze) && (getActiveSheetValueDenary.cancelFreeze(), true);
    },
    insertChart: function (this: DynamicValue, _extraArg1?: DynamicValue, _extraArg2?: DynamicValue, _extraArg3?: DynamicValue, _extraArg4?: DynamicValue, _extraArg5?: DynamicValue, _extraArg6?: DynamicValue, _extraArg7?: DynamicValue, _extraArg8?: DynamicValue) {
      var selectedValueOutgoing = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {},
        getActiveSheetValueAuxiliary = computedValueCombined.getActiveSheet(),
        computedValueGrouped = resolveValueSenary(getActiveSheetValueAuxiliary),
        rowRecord: Record<string, DynamicValue> = {
          row: computedValueGrouped && Number.isFinite(Number(computedValueGrouped.startRow)) ? computedValueGrouped.startRow : 4,
          column: computedValueGrouped && Number.isFinite(Number(computedValueGrouped.startColumn)) ? computedValueGrouped.startColumn : 0,
          rowSpan: Math.max(computedValueGrouped ? Number(computedValueGrouped.endRow) - Number(computedValueGrouped.startRow) + 1 : 10, 8),
          columnSpan: Math.max(computedValueGrouped ? Number(computedValueGrouped.endColumn) - Number(computedValueGrouped.startColumn) + 1 : 5, 5)
        },
        computedValueHandled = mergeRecords(mergeRecords({}, rowRecord), selectedValueOutgoing.anchor || {}),
        computedValueIncoming = resolveValueQuinary({
          anchor: computedValueHandled
        }, getActiveSheetValueAuxiliary, fieldValueOrdered, currentFieldValueAuxiliary, resolveValueQuaternary(fieldValueOrdered), computedValueCached),
        entityRecord: Record<string, DynamicValue> = {
          id: selectedValueOutgoing.id || "chart-".concat(Date.now(), "-").concat(selectedValueDerived.length),
          sheetId: getActiveSheetValueAuxiliary && "function" == typeof getActiveSheetValueAuxiliary.getSheetId ? getActiveSheetValueAuxiliary.getSheetId() : "",
          type: selectedValueOutgoing.type || "line",
          title: selectedValueOutgoing.title || "报表图表",
          categoryField: selectedValueOutgoing.categoryField || "recordTime",
          valueFields: Array.isArray(selectedValueOutgoing.valueFields) ? selectedValueOutgoing.valueFields : [],
          anchor: mergeRecords(mergeRecords({}, computedValueHandled), {}, {
            freeform: true,
            left: computedValueIncoming.left,
            top: computedValueIncoming.top,
            width: computedValueIncoming.width,
            height: computedValueIncoming.height
          })
        };
      return selectedValueDerived.push(entityRecord), renderChartInstanceValue.update(handleActionAlternate(selectedValueDerived), selectedValueCurrent, selectedValueContextual), "function" == typeof selectedValueComputed.onChartsChange && selectedValueComputed.onChartsChange(cloneValueSecondary(selectedValueDerived)), cloneValueSecondary(entityRecord);
    },
    updateChart: function (this: DynamicValue, fieldValuePreferred?: DynamicValue, _extraArg2?: DynamicValue, _extraArg3?: DynamicValue, _extraArg4?: DynamicValue, _extraArg5?: DynamicValue, _extraArg6?: DynamicValue, _extraArg7?: DynamicValue, _extraArg8?: DynamicValue) {
      var selectedValuePending = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {},
        findIndexValueQuinary = selectedValueDerived.findIndex(function (this: DynamicValue, entryItemHandled?: DynamicValue) {
          return entryItemHandled && entryItemHandled.id === fieldValuePreferred;
        });
      return findIndexValueQuinary < 0 ? null : (selectedValueDerived[findIndexValueQuinary] = mergeRecords(mergeRecords(mergeRecords({}, selectedValueDerived[findIndexValueQuinary]), cloneValueSecondary(selectedValuePending)), {}, {
        id: fieldValuePreferred,
        anchor: mergeRecords(mergeRecords({}, selectedValueDerived[findIndexValueQuinary].anchor), selectedValuePending.anchor || {})
      }), renderChartInstanceValue.update(handleActionAlternate(selectedValueDerived), selectedValueCurrent, selectedValueContextual), renderChartInstanceValue.select(fieldValuePreferred), "function" == typeof selectedValueComputed.onChartsChange && selectedValueComputed.onChartsChange(cloneValueSecondary(selectedValueDerived)), cloneValueSecondary(selectedValueDerived[findIndexValueQuinary]));
    },
    getCharts: function (this: DynamicValue) {
      return cloneValueSecondary(selectedValueDerived);
    },
    insertImage: function (this: DynamicValue, fieldValuePrepared?: DynamicValue, _extraArg2?: DynamicValue, _extraArg3?: DynamicValue, _extraArg4?: DynamicValue, _extraArg5?: DynamicValue, _extraArg6?: DynamicValue, _extraArg7?: DynamicValue, _extraArg8?: DynamicValue) {
      var selectedValuePreferred = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : "图片";
      if (!fieldValuePrepared) return null;
      var getActiveSheetValueAlternate = computedValueCombined.getActiveSheet(),
        computedValueIndexed = resolveValueSenary(getActiveSheetValueAlternate),
        rowRecordSecondary: Record<string, DynamicValue> = {
          row: computedValueIndexed && Number.isFinite(Number(computedValueIndexed.startRow)) ? computedValueIndexed.startRow : 4,
          column: computedValueIndexed && Number.isFinite(Number(computedValueIndexed.startColumn)) ? computedValueIndexed.startColumn : 0,
          rowSpan: 6,
          columnSpan: 4
        },
        computedValueJoined = resolveValueQuinary({
          anchor: rowRecordSecondary
        }, getActiveSheetValueAlternate, fieldValueOrdered, currentFieldValueAuxiliary, resolveValueQuaternary(fieldValueOrdered), computedValueCached),
        handleActionCandidate = function (this: DynamicValue, fieldValuePrimary?: DynamicValue, fieldValueQueued?: DynamicValue) {
          var entityRecordSecondary: Record<string, DynamicValue> = {
            id: "image-".concat(Date.now(), "-").concat(selectedValueDetailed.length),
            name: selectedValuePreferred,
            dataUrl: fieldValuePrepared,
            sheetId: getActiveSheetValueAlternate && "function" == typeof getActiveSheetValueAlternate.getSheetId ? getActiveSheetValueAlternate.getSheetId() : (computedValueCached.sheetOrder || [])[0],
            anchor: mergeRecords(mergeRecords({}, rowRecordSecondary), {}, {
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
      return imageInstance.onload = function (this: DynamicValue) {
        var selectedValuePrepared = Number(imageInstance.naturalWidth) || 0,
          selectedValuePrimary = Number(imageInstance.naturalHeight) || 0,
          maxValueDenary = Math.max(computedValueJoined.width, 80),
          selectedValueQueued = selectedValuePrepared > 0 && selectedValuePrimary > 0 ? Math.max(Math.round(maxValueDenary * selectedValuePrimary / selectedValuePrepared), 80) : Math.max(computedValueJoined.height, 80);
        handleActionCandidate(maxValueDenary, selectedValueQueued);
      }, imageInstance.onerror = function (this: DynamicValue) {
        return handleActionCandidate(Math.max(computedValueJoined.width, 80), Math.max(computedValueJoined.height, 80));
      }, imageInstance.src = fieldValuePrepared, null;
    },
    selectChart: function (this: DynamicValue, fieldValueReceived?: DynamicValue) {
      renderChartInstanceValue.select(fieldValueReceived);
    },
    clearChartSelection: function (this: DynamicValue) {
      renderChartInstanceValue.clearSelection();
    },
    setFields: function (this: DynamicValue, fieldValueResolved?: DynamicValue) {
      selectedValueContextual = Array.isArray(fieldValueResolved) ? fieldValueResolved : [];
      spreadsheetFormulaFunctions.syncWorkbookFieldFormulas(computedValueCombined, computedValueCandidate);
      renderChartInstanceValue.update(handleActionAlternate(selectedValueDerived), selectedValueCurrent, selectedValueContextual);
      computedValueCompact.resize();
    },
    updatePreviewRows: function (this: DynamicValue, fieldValueSelected?: DynamicValue) {
      selectedValueCurrent = Array.isArray(fieldValueSelected) ? fieldValueSelected : [];
      renderChartInstanceValue.update(handleActionAlternate(selectedValueDerived), selectedValueCurrent, selectedValueContextual);
    },
    save: function (this: DynamicValue, _extraArg1?: DynamicValue, _extraArg2?: DynamicValue, _extraArg3?: DynamicValue, _extraArg4?: DynamicValue, _extraArg5?: DynamicValue, _extraArg6?: DynamicValue, _extraArg7?: DynamicValue, _extraArg8?: DynamicValue) {
      var currentFieldValueFiltered = arguments;
      return runTask(getTaskRuntime().mark(function resolveValueAuxiliary(this: DynamicValue) {
        var currentFieldValueGrouped: DynamicValue, currentFieldValueHandled: DynamicValue, currentFieldValueIncoming: DynamicValue;
        return getTaskRuntime().wrap(function (this: DynamicValue, loopCursorSecondary?: DynamicValue) {
          for (;;) switch (loopCursorSecondary.prev = loopCursorSecondary.next) {
            case 0:
              return currentFieldValueGrouped = currentFieldValueFiltered.length > 0 && void 0 !== currentFieldValueFiltered[0] ? currentFieldValueFiltered[0] : {}, loopCursorSecondary.next = 3, resolveValueSeptenary(univerAPIValueSecondary, computedValueCombined, computedValueBackup);
            case 3:
              return loopCursorSecondary.next = 5, resolveValueOctonary(univerAPIValueSecondary, computedValueBackup);
            case 5:
              return currentFieldValueHandled = computedValueCombined.save(), currentFieldValueGrouped.title && (currentFieldValueHandled.name = currentFieldValueGrouped.title), spreadsheetFormulaFunctions.normalizeWorkbookFormulaRows(currentFieldValueHandled, computedValueCandidate), formulaParser.createWorkbookReferenceResolver(currentFieldValueHandled, formulaParser.createFieldDisplayResolver(selectedValueCurrent, computedValueCandidate.detailRow, {
                identityFields: [(currentFieldValueGrouped.datasetOptions || {}).externalDataColumn]
              })), currentFieldValueIncoming = spreadsheetFormulaEngine.resolveCellFieldDetail(currentFieldValueHandled, editorValueSecondary, mergeRecords(mergeRecords({}, computedValueCandidate), {}, {
                dataset: currentFieldValueGrouped.dataset || computedValueCandidate.dataset,
                fields: computedValueCandidate.fields
              })), loopCursorSecondary.abrupt("return", {
                version: 3,
                editor: "univer",
                dataset: currentFieldValueGrouped.dataset || editorValueSecondary.dataset || "history",
                datasetOptions: currentFieldValueGrouped.datasetOptions || editorValueSecondary.datasetOptions || {
                  range: "last24h"
                },
                parameters: currentFieldValueGrouped.parameters || editorValueSecondary.parameters || [],
                print: currentFieldValueGrouped.print || editorValueSecondary.print || {},
                runtime: currentFieldValueGrouped.runtime || editorValueSecondary.runtime || {},
                bindings: currentFieldValueIncoming,
                charts: cloneValueSecondary(selectedValueDerived),
                images: cloneValueSecondary(selectedValueDetailed),
                workbook: currentFieldValueHandled
              });
            case 11:
            case "end":
              return loopCursorSecondary.stop();
          }
        }, resolveValueAuxiliary);
      }))();
    },
    destroy: function (this: DynamicValue) {
      "undefined" != typeof window && window.removeEventListener("resize", handleActionCached);
      selectedValueEffective && selectedValueEffective.disconnect();
      renderChartInstanceValue.destroy();
      computedValueCompact.destroy();
      var getIdValue = computedValueCombined.getId();
      getIdValue && univerAPIValueSecondary.disposeUnit(getIdValue);
      univerValueSecondary.dispose();
    },
    getWorkbook: function (this: DynamicValue) {
      return computedValueCombined;
    },
    getColumnName: function (this: DynamicValue, fieldValueShared?: DynamicValue) {
      return function (this: DynamicValue, fieldValueSource?: DynamicValue) {
        for (var textPayloadQuaternary = "", combinedTextTertiary = fieldValueSource + 1; combinedTextTertiary > 0;) {
          var computedValueKeyed = (combinedTextTertiary - 1) % 26;
          textPayloadQuaternary = String.fromCharCode(65 + computedValueKeyed) + textPayloadQuaternary;
          combinedTextTertiary = Math.floor((combinedTextTertiary - 1) / 26);
        }
        return textPayloadQuaternary;
      }(fieldValueShared);
    }
  };
}
function createReportPreview(this: DynamicValue, fieldValueStaged?: DynamicValue, fieldValueTarget?: DynamicValue, fieldValueTemporary?: DynamicValue, _extraArg4?: DynamicValue, _extraArg5?: DynamicValue, _extraArg6?: DynamicValue, _extraArg7?: DynamicValue, _extraArg8?: DynamicValue) {
  return extendsHelperResult.apply(this, arguments);
}
var extendsHelperResult: DynamicValue = function (this: DynamicValue, _extraArg1?: DynamicValue, _extraArg2?: DynamicValue, _extraArg3?: DynamicValue, _extraArg4?: DynamicValue, _extraArg5?: DynamicValue, _extraArg6?: DynamicValue, _extraArg7?: DynamicValue, _extraArg8?: DynamicValue) {
  return extendsHelperResult = runTask(getTaskRuntime().mark(function resolveValueAlternate(this: DynamicValue, fieldValueUpdated?: DynamicValue, itemIndexContextual?: DynamicValue, itemIndexCurrent?: DynamicValue, _extraArg4?: DynamicValue, _extraArg5?: DynamicValue, _extraArg6?: DynamicValue, _extraArg7?: DynamicValue, _extraArg8?: DynamicValue) {
    var currentFieldValueIndexed: DynamicValue,
      currentFieldValueJoined: DynamicValue,
      currentFieldValueKeyed: DynamicValue,
      currentFieldValueLinked: DynamicValue,
      currentFieldValueLocal: DynamicValue,
      currentFieldValueMapped: DynamicValue,
      currentFieldValueMerged: DynamicValue,
      currentFieldValueNested: DynamicValue,
      currentFieldValueNormalized: DynamicValue,
      currentFieldValueOrdered: DynamicValue,
      currentFieldValueOutgoing: DynamicValue,
      currentFieldValuePending: DynamicValue,
      currentFieldValuePreferred: DynamicValue,
      currentFieldValuePrepared: DynamicValue,
      currentFieldValuePrimary: DynamicValue,
      currentFieldValueQueued: DynamicValue,
      currentFieldValueReceived: DynamicValue,
      currentFieldValueResolved: DynamicValue,
      currentFieldValueSelected: DynamicValue,
      currentFieldValueShared: DynamicValue,
      currentFieldValueSource: DynamicValue,
      currentFieldValueStaged: DynamicValue,
      currentFieldValueTarget: DynamicValue,
      currentFieldValueTemporary: DynamicValue,
      currentFieldValueUpdated: DynamicValue,
      currentFieldValueValidated: DynamicValue,
      currentFieldValueWorking: DynamicValue,
      currentFieldValueSecondaryEntry: DynamicValue,
      currentFieldValueSecondaryRecord = arguments;
    return getTaskRuntime().wrap(function (this: DynamicValue, loopCursorTertiary?: DynamicValue) {
      for (;;) switch (loopCursorTertiary.prev = loopCursorTertiary.next) {
        case 0:
          if (currentFieldValueIndexed = currentFieldValueSecondaryRecord.length > 3 && void 0 !== currentFieldValueSecondaryRecord[3] ? currentFieldValueSecondaryRecord[3] : {}, currentFieldValueJoined = spreadsheetFormulaEngine.buildSheetRenderState(itemIndexContextual, itemIndexCurrent)) {
            loopCursorTertiary.next = 4;
            break;
          }
          throw new Error("Univer workbook snapshot is empty.");
        case 4:
          return currentFieldValueKeyed = Boolean(currentFieldValueIndexed.editable), currentFieldValueLinked = formattedText(currentFieldValueIndexed.onWarn), currentFieldValueLocal = loadLocalesResult(fieldValueUpdated, !currentFieldValueKeyed), currentFieldValueMapped = currentFieldValueLocal.univer, currentFieldValueMerged = currentFieldValueLocal.univerAPI, currentFieldValueNested = null, currentFieldValueNormalized = null, currentFieldValueOrdered = null, currentFieldValueOutgoing = null, loopCursorTertiary.prev = 11, currentFieldValueNested = createWorkbookResult(currentFieldValueMapped, currentFieldValueMerged, currentFieldValueJoined), currentFieldValuePending = spreadsheetFormulaEngine.buildSheetExportRows(itemIndexContextual, itemIndexCurrent), currentFieldValuePreferred = currentFieldValueNested.getActiveSheet(), currentFieldValuePrepared = currentFieldValueIndexed.overlayContainer || fieldValueUpdated, currentFieldValuePrimary = function (this: DynamicValue, anchorValueTertiary?: DynamicValue) {
            var resolveSheetCellAtAnchorValue = spreadsheetFormulaEngine.resolveSheetCellAtAnchor(itemIndexContextual, anchorValueTertiary, itemIndexCurrent, currentFieldValueJoined);
            if (!resolveSheetCellAtAnchorValue) return anchorValueTertiary;
            var memberValue = currentFieldValueJoined.sheets[resolveSheetCellAtAnchorValue.sheetId];
            return mergeRecords(mergeRecords({}, anchorValueTertiary), {}, {
              sheetId: resolveSheetCellAtAnchorValue.sheetId,
              anchor: mergeRecords(mergeRecords({}, anchorValueTertiary.anchor), {}, {
                freeform: true,
                left: resolveSheetCellAtAnchorValue.left + Number(memberValue.rowHeader && memberValue.rowHeader.width || 46),
                top: resolveSheetCellAtAnchorValue.top + Number(memberValue.columnHeader && memberValue.columnHeader.height || 20),
                row: resolveSheetCellAtAnchorValue.row,
                column: resolveSheetCellAtAnchorValue.column,
                width: resolveSheetCellAtAnchorValue.width,
                height: resolveSheetCellAtAnchorValue.height
              })
            });
          }, currentFieldValueQueued = (Array.isArray(itemIndexContextual.charts) ? cloneValueSecondary(itemIndexContextual.charts) : []).map(currentFieldValuePrimary), currentFieldValueReceived = (Array.isArray(itemIndexContextual.images) ? cloneValueSecondary(itemIndexContextual.images) : []).map(currentFieldValuePrimary), currentFieldValueResolved = function (this: DynamicValue) {
            return currentFieldValueNested.getActiveSheet() || currentFieldValuePreferred;
          }, currentFieldValueSelected = function (this: DynamicValue) {
            var computedValueLinked = currentFieldValueResolved();
            return computedValueLinked && "function" == typeof computedValueLinked.getSheetId ? computedValueLinked.getSheetId() : "";
          }, currentFieldValueShared = function (this: DynamicValue, filterValueSecondary?: DynamicValue) {
            return filterValueSecondary.filter(function (this: DynamicValue, entryItemIncoming?: DynamicValue) {
              return !entryItemIncoming.sheetId || entryItemIncoming.sheetId === currentFieldValueSelected();
            });
          }, currentFieldValueSource = function (this: DynamicValue, fieldValueValidated?: DynamicValue) {
            return resolveValueQuinary({
              anchor: fieldValueValidated
            }, currentFieldValueResolved(), fieldValueUpdated, currentFieldValuePrepared, resolveValueQuaternary(fieldValueUpdated), currentFieldValueJoined);
          }, currentFieldValueStaged = function (this: DynamicValue, leftValueSecondary?: DynamicValue) {
            var computedValueLocal = createResultQuaternary(currentFieldValueResolved()),
              computedValueMapped = createResultTertiary(currentFieldValuePrepared, resolveValueQuaternary(fieldValueUpdated));
            return {
              left: leftValueSecondary.left - computedValueLocal.x + computedValueMapped.left,
              top: leftValueSecondary.top - computedValueLocal.y + computedValueMapped.top,
              width: leftValueSecondary.width,
              height: leftValueSecondary.height
            };
          }, currentFieldValueNormalized = chartRenderer.renderChartInstance(currentFieldValuePrepared, currentFieldValueShared(currentFieldValueQueued), itemIndexCurrent, {
            fields: itemIndexContextual.bindings && itemIndexContextual.bindings.fields || [],
            observeContainer: fieldValueUpdated,
            getAnchorRect: currentFieldValueSource,
            getFreeformRect: currentFieldValueStaged
          }), currentFieldValueOrdered = addEventListenerResult(currentFieldValuePrepared, currentFieldValueShared(currentFieldValueReceived), {
            observeContainer: fieldValueUpdated,
            getAnchorRect: currentFieldValueSource,
            getFreeformRect: currentFieldValueStaged
          }), currentFieldValueTarget = currentFieldValueSelected(), (currentFieldValueOutgoing = "undefined" == typeof MutationObserver ? null : new MutationObserver(function (this: DynamicValue) {
            var computedValueMerged = currentFieldValueSelected();
            computedValueMerged !== currentFieldValueTarget && (currentFieldValueTarget = computedValueMerged, currentFieldValueNormalized.update(currentFieldValueShared(currentFieldValueQueued), itemIndexCurrent, itemIndexContextual.bindings && itemIndexContextual.bindings.fields || []), currentFieldValueOrdered.update(currentFieldValueShared(currentFieldValueReceived)));
          })) && currentFieldValueOutgoing.observe(fieldValueUpdated, {
            childList: true,
            subtree: true
          }), currentFieldValuePending.length && currentFieldValuePending.forEach(function (this: DynamicValue, entryItemIndexed?: DynamicValue) {
            var selectedValueReceived = "function" == typeof currentFieldValueNested.getSheetBySheetId ? currentFieldValueNested.getSheetBySheetId(entryItemIndexed.sheetId) : currentFieldValuePreferred;
            selectedValueReceived && selectedValueReceived.getRange(entryItemIndexed.row, entryItemIndexed.column).setValue(entryItemIndexed.cellData);
          }), loopCursorTertiary.next = 32, resolveValueSeptenary(currentFieldValueMerged, currentFieldValueNested, currentFieldValueLinked);
        case 32:
          return loopCursorTertiary.next = 34, resolveValueOctonary(currentFieldValueMerged, currentFieldValueLinked);
        case 34:
          if ("function" == typeof currentFieldValueNested.setEditable && currentFieldValueNested.setEditable(currentFieldValueKeyed), !(currentFieldValueTemporary = "function" == typeof currentFieldValueNested.getWorkbookPermission ? currentFieldValueNested.getWorkbookPermission() : null) || !currentFieldValueKeyed || "function" != typeof currentFieldValueTemporary.setEditable) {
            loopCursorTertiary.next = 47;
            break;
          }
          return loopCursorTertiary.prev = 37, loopCursorTertiary.next = 40, currentFieldValueTemporary.setEditable();
        case 40:
          loopCursorTertiary.next = 45;
          break;
        case 42:
          loopCursorTertiary.prev = 42;
          loopCursorTertiary.t0 = loopCursorTertiary.catch(37);
          currentFieldValueLinked("[Univer] failed to enable runtime layout editing:", loopCursorTertiary.t0);
        case 45:
          loopCursorTertiary.next = 56;
          break;
        case 47:
          if (!currentFieldValueTemporary || "function" != typeof currentFieldValueTemporary.setReadOnly) {
            loopCursorTertiary.next = 56;
            break;
          }
          return loopCursorTertiary.prev = 48, loopCursorTertiary.next = 51, currentFieldValueTemporary.setReadOnly();
        case 51:
          loopCursorTertiary.next = 56;
          break;
        case 53:
          loopCursorTertiary.prev = 53;
          loopCursorTertiary.t1 = loopCursorTertiary.catch(48);
          currentFieldValueLinked("[Univer] failed to apply viewer permission:", loopCursorTertiary.t1);
        case 56:
          return currentFieldValueUpdated = false, currentFieldValueValidated = null, currentFieldValueWorking = function (this: DynamicValue) {
            currentFieldValueUpdated || (currentFieldValueNormalized.resize(), currentFieldValueOrdered.resize());
          }, "undefined" != typeof window && (window.addEventListener("resize", currentFieldValueWorking), "function" == typeof window.requestAnimationFrame && (currentFieldValueValidated = window.requestAnimationFrame(currentFieldValueWorking))), loopCursorTertiary.abrupt("return", {
            getWorkbook: function (this: DynamicValue) {
              return currentFieldValueNested;
            },
            getChartImages: function (this: DynamicValue) {
              return currentFieldValueNormalized.getImages();
            },
            getImages: function (this: DynamicValue) {
              return cloneValueSecondary(currentFieldValueReceived);
            },
            destroy: function (this: DynamicValue) {
              if (!currentFieldValueUpdated) {
                currentFieldValueUpdated = true;
                null !== currentFieldValueValidated && window.cancelAnimationFrame(currentFieldValueValidated);
                "undefined" != typeof window && window.removeEventListener("resize", currentFieldValueWorking);
                currentFieldValueOutgoing && currentFieldValueOutgoing.disconnect();
                currentFieldValueNormalized.destroy();
                currentFieldValueOrdered.destroy();
                var getIdValueSecondary = currentFieldValueNested.getId();
                getIdValueSecondary && currentFieldValueMerged.disposeUnit(getIdValueSecondary);
                currentFieldValueMapped.dispose();
              }
            }
          });
        case 63:
          throw loopCursorTertiary.prev = 63, loopCursorTertiary.t2 = loopCursorTertiary.catch(11), currentFieldValueNormalized && currentFieldValueNormalized.destroy(), currentFieldValueOrdered && currentFieldValueOrdered.destroy(), currentFieldValueOutgoing && currentFieldValueOutgoing.disconnect(), currentFieldValueNested && "function" == typeof currentFieldValueNested.getId && (currentFieldValueSecondaryEntry = currentFieldValueNested.getId()) && currentFieldValueMerged.disposeUnit(currentFieldValueSecondaryEntry), currentFieldValueMapped.dispose(), loopCursorTertiary.t2;
        case 71:
        case "end":
          return loopCursorTertiary.stop();
      }
    }, resolveValueAlternate, null, [[11, 63], [37, 42], [48, 53]]);
  })), extendsHelperResult.apply(this, arguments);
};
export default univerReportEditorModule;
export { createReportEditor };
export { createReportPreview };