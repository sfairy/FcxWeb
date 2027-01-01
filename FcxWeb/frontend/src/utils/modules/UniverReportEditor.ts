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
function isFiniteResult(this: DynamicValue, fieldValue2?: DynamicValue, fieldValue?: DynamicValue) {
  var numericValue: DynamicValue = Number(fieldValue2);
  return Number.isFinite(numericValue) ? numericValue : fieldValue;
}
function createResult(this: DynamicValue, anchorValue?: DynamicValue, getFreeformRectValue?: DynamicValue) {
  var selectedValue: DynamicValue = anchorValue.anchor || {};
  if (selectedValue.freeform) return "function" == typeof getFreeformRectValue.getFreeformRect ? getFreeformRectValue.getFreeformRect(selectedValue) : {
    left: isFiniteResult(selectedValue.left, 16),
    top: isFiniteResult(selectedValue.top, 16),
    width: Math.max(isFiniteResult(selectedValue.width, widthRecord.width), 80),
    height: Math.max(isFiniteResult(selectedValue.height, widthRecord.height), 80)
  };
  if ("function" == typeof getFreeformRectValue.getAnchorRect) {
    var getAnchorRectValue: DynamicValue = getFreeformRectValue.getAnchorRect(selectedValue);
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
function addEventListenerResult(this: DynamicValue, styleValue?: DynamicValue, ...args: DynamicValue[]) {
  var endpointMap: DynamicValue = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : [],
    selectedValue: DynamicValue = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
  if (!styleValue || "undefined" == typeof document) return {
    update: function (this: DynamicValue) {},
    resize: function (this: DynamicValue) {},
    destroy: function (this: DynamicValue) {}
  };
  var positionValue: DynamicValue = styleValue.style.position;
  positionValue && "static" !== positionValue || (styleValue.style.position = "relative");
  var createElementValue: DynamicValue = document.createElement("div");
  createElementValue.className = "report-image-overlay-layer";
  createElementValue.style.position = "absolute";
  createElementValue.style.inset = "0";
  createElementValue.style.zIndex = "100001";
  createElementValue.style.overflow = "visible";
  createElementValue.style.pointerEvents = "none";
  styleValue.appendChild(createElementValue);
  var itemList: DynamicValue[] = [],
    literalValue: DynamicValue = null,
    literalValue2: DynamicValue = null,
    flagValue: DynamicValue = false,
    literalValue3: DynamicValue = null,
    handleAction: DynamicValue = function (this: DynamicValue, event?: DynamicValue, elementValue?: DynamicValue, entryValue?: DynamicValue) {
      literalValue && literalValue();
      event.preventDefault();
      event.stopPropagation();
      var clientXValue: DynamicValue = event.clientX,
        clientYValue: DynamicValue = event.clientY,
        leftRecord: Record<string, DynamicValue> = {
          left: parseFloat(elementValue.element.style.left) || 0,
          top: parseFloat(elementValue.element.style.top) || 0,
          width: parseFloat(elementValue.element.style.width) || widthRecord.width,
          height: parseFloat(elementValue.element.style.height) || widthRecord.height
        },
        handleAction: DynamicValue = function (this: DynamicValue, eventInfo?: DynamicValue) {
          var computedValue: DynamicValue = eventInfo.clientX - clientXValue,
            computedValue2: DynamicValue = eventInfo.clientY - clientYValue,
            selectedValue: DynamicValue = "move" === entryValue ? mergeRecords(mergeRecords({}, leftRecord), {}, {
              left: leftRecord.left + computedValue,
              top: leftRecord.top + computedValue2
            }) : mergeRecords(mergeRecords({}, leftRecord), {}, {
              width: Math.max(80, leftRecord.width + computedValue),
              height: Math.max(80, leftRecord.height + computedValue2)
            });
          void function (this: DynamicValue, imageValue?: DynamicValue, itemIndex?: DynamicValue) {
            var computedValue: DynamicValue = mergeRecords(mergeRecords({}, imageValue.image), {}, {
              anchor: mergeRecords(mergeRecords({}, imageValue.image.anchor), {}, {
                freeform: true,
                left: itemIndex.left,
                top: itemIndex.top,
                width: itemIndex.width,
                height: itemIndex.height
              })
            });
            imageValue.image = "function" == typeof selectedValue.onChange && selectedValue.onChange(cloneValue(computedValue), itemIndex) || computedValue;
            resolveValue(imageValue, itemIndex);
          }(elementValue, selectedValue);
        },
        handleAction2: DynamicValue = function (this: DynamicValue) {
          document.removeEventListener("pointermove", handleAction);
          document.removeEventListener("pointerup", handleAction2);
          document.removeEventListener("pointercancel", handleAction2);
          literalValue === handleAction2 && (literalValue = null);
        };
      document.addEventListener("pointermove", handleAction);
      document.addEventListener("pointerup", handleAction2, {
        once: true
      });
      document.addEventListener("pointercancel", handleAction2, {
        once: true
      });
      literalValue = handleAction2;
    },
    handleAction2: DynamicValue = function (this: DynamicValue) {
      literalValue && literalValue();
      itemList = [];
      createElementValue.innerHTML = "";
    },
    handleAction3: DynamicValue = function (this: DynamicValue) {
      flagValue || (createElementValue.parentNode || styleValue.appendChild(createElementValue), itemList.forEach(function (this: DynamicValue, entryItem?: DynamicValue) {
        return resolveValue(entryItem, createResult(entryItem.image, selectedValue));
      }));
    },
    handleAction4: DynamicValue = function (this: DynamicValue, dataValue?: DynamicValue) {
      flagValue || (handleAction2(), itemList = (Array.isArray(dataValue) ? dataValue : []).filter(function (this: DynamicValue, entryItem?: DynamicValue) {
        return entryItem && entryItem.dataUrl;
      }).map(function (this: DynamicValue, entryItem?: DynamicValue, itemIndex?: DynamicValue) {
        return function (this: DynamicValue, recordItem?: DynamicValue, itemIndex?: DynamicValue) {
          var selectedValue: DynamicValue = recordItem && recordItem.anchor ? recordItem.anchor : {};
          return mergeRecords(mergeRecords({}, cloneValue(recordItem || {})), {}, {
            id: recordItem && recordItem.id ? recordItem.id : "image-".concat(Date.now(), "-").concat(itemIndex),
            dataUrl: recordItem && recordItem.dataUrl ? recordItem.dataUrl : "",
            name: recordItem && recordItem.name ? recordItem.name : "图片 ".concat(itemIndex + 1),
            anchor: {
              row: Math.max(isFiniteResult(selectedValue.row, 4), 0),
              column: Math.max(isFiniteResult(selectedValue.column, 0), 0),
              rowSpan: Math.max(isFiniteResult(selectedValue.rowSpan, 6), 1),
              columnSpan: Math.max(isFiniteResult(selectedValue.columnSpan, 4), 1),
              freeform: Boolean(selectedValue.freeform),
              left: isFiniteResult(selectedValue.left, 16),
              top: isFiniteResult(selectedValue.top, 16),
              width: Math.max(isFiniteResult(selectedValue.width, widthRecord.width), 80),
              height: Math.max(isFiniteResult(selectedValue.height, widthRecord.height), 80)
            }
          });
        }(entryItem, itemIndex);
      }).map(function (this: DynamicValue, entryItem?: DynamicValue) {
        return function (this: DynamicValue, appendChildValue?: DynamicValue, recordData?: DynamicValue, itemIndex?: DynamicValue, itemIndex2?: DynamicValue, itemIndex3?: DynamicValue) {
          var createElementValue: DynamicValue = document.createElement("div");
          createElementValue.className = "report-image-overlay-item";
          createElementValue.dataset.imageId = recordData.id;
          createElementValue.style.position = "absolute";
          createElementValue.style.boxSizing = "border-box";
          createElementValue.style.left = "".concat(itemIndex.left, "px");
          createElementValue.style.top = "".concat(itemIndex.top, "px");
          createElementValue.style.width = "".concat(itemIndex.width, "px");
          createElementValue.style.height = "".concat(itemIndex.height, "px");
          createElementValue.style.overflow = "hidden";
          itemIndex2 && (createElementValue.style.background = "#fff", createElementValue.style.border = "1px solid #bcc8d0", createElementValue.style.boxShadow = "0 2px 8px rgba(0, 0, 0, 0.08)");
          var createElementValue2: DynamicValue = document.createElement("img");
          createElementValue2.src = recordData.dataUrl;
          createElementValue2.alt = recordData.name || "报表图片";
          createElementValue2.draggable = false;
          createElementValue2.style.display = "block";
          createElementValue2.style.width = "100%";
          createElementValue2.style.height = "100%";
          createElementValue2.style.objectFit = "contain";
          createElementValue.appendChild(createElementValue2);
          var imageRecord: Record<string, DynamicValue> = {
            image: recordData,
            element: createElementValue
          };
          if (itemIndex2) {
            createElementValue.style.pointerEvents = "auto";
            var createElementValue3: DynamicValue = document.createElement("div");
            createElementValue3.textContent = recordData.name || "图片";
            createElementValue3.style.position = "absolute";
            createElementValue3.style.zIndex = "2";
            createElementValue3.style.top = "0";
            createElementValue3.style.left = "0";
            createElementValue3.style.right = "0";
            createElementValue3.style.height = "25px";
            createElementValue3.style.padding = "0 28px 0 7px";
            createElementValue3.style.boxSizing = "border-box";
            createElementValue3.style.overflow = "hidden";
            createElementValue3.style.background = "rgba(255, 255, 255, 0.92)";
            createElementValue3.style.borderBottom = "1px solid #e6eaf0";
            createElementValue3.style.color = "#52606d";
            createElementValue3.style.fontSize = "11px";
            createElementValue3.style.lineHeight = "25px";
            createElementValue3.style.cursor = "move";
            createElementValue3.style.userSelect = "none";
            createElementValue.appendChild(createElementValue3);
            var createElementValue4: DynamicValue = document.createElement("button");
            createElementValue4.type = "button";
            createElementValue4.title = "删除图片";
            createElementValue4.textContent = "×";
            createElementValue4.style.position = "absolute";
            createElementValue4.style.zIndex = "4";
            createElementValue4.style.top = "1px";
            createElementValue4.style.right = "3px";
            createElementValue4.style.width = "21px";
            createElementValue4.style.height = "21px";
            createElementValue4.style.padding = "0";
            createElementValue4.style.border = "0";
            createElementValue4.style.background = "transparent";
            createElementValue4.style.color = "#8c8c8c";
            createElementValue4.style.fontSize = "17px";
            createElementValue4.style.cursor = "pointer";
            createElementValue4.addEventListener("pointerdown", function (this: DynamicValue, eventPayload?: DynamicValue) {
              eventPayload.preventDefault();
              eventPayload.stopPropagation();
              itemIndex3.onRemove && itemIndex3.onRemove(imageRecord.image);
            });
            createElementValue.appendChild(createElementValue4);
            var createElementValue5: DynamicValue = document.createElement("div");
            createElementValue5.style.position = "absolute";
            createElementValue5.style.zIndex = "3";
            createElementValue5.style.right = "1px";
            createElementValue5.style.bottom = "1px";
            createElementValue5.style.width = "15px";
            createElementValue5.style.height = "15px";
            createElementValue5.style.background = "linear-gradient(135deg, transparent 48%, #1677ff 49%, #1677ff 58%, transparent 59%), linear-gradient(135deg, transparent 63%, #1677ff 64%, #1677ff 73%, transparent 74%)";
            createElementValue5.style.cursor = "nwse-resize";
            createElementValue5.style.userSelect = "none";
            createElementValue.appendChild(createElementValue5);
            imageRecord.interaction = {
              toolbar: createElementValue3,
              resizeHandle: createElementValue5,
              removeButton: createElementValue4
            };
          }
          return createElementValue.addEventListener("pointerdown", function (this: DynamicValue, eventData?: DynamicValue) {
            itemIndex3.onSelect && itemIndex3.onSelect(imageRecord.image);
            itemIndex2 && eventData.target !== imageRecord.interaction.removeButton && eventData.target !== imageRecord.interaction.resizeHandle && itemIndex3.beginMove(eventData, imageRecord);
          }), itemIndex2 && imageRecord.interaction.resizeHandle.addEventListener("pointerdown", function (this: DynamicValue, optionValue?: DynamicValue) {
            return itemIndex3.beginResize(optionValue, imageRecord);
          }), appendChildValue.appendChild(createElementValue), imageRecord;
        }(createElementValue, entryItem, createResult(entryItem, selectedValue), selectedValue.editable, {
          beginMove: function (this: DynamicValue, inputValue?: DynamicValue, resultValue?: DynamicValue) {
            return handleAction(inputValue, resultValue, "move");
          },
          beginResize: function (this: DynamicValue, cellValue?: DynamicValue, rowValue?: DynamicValue) {
            return handleAction(cellValue, rowValue, "resize");
          },
          onSelect: selectedValue.onSelect,
          onRemove: function (this: DynamicValue, payloadValue?: DynamicValue) {
            selectedValue.onRemove && selectedValue.onRemove(payloadValue);
          }
        });
      }), handleAction3());
    },
    handleAction5: DynamicValue = function (this: DynamicValue) {
      null === literalValue3 && (literalValue3 = window.requestAnimationFrame(function (this: DynamicValue) {
        literalValue3 = null;
        handleAction3();
      }));
    };
  window.addEventListener("resize", handleAction5);
  styleValue.addEventListener("scroll", handleAction5, true);
  var selectedValue2: DynamicValue = selectedValue.observeContainer || styleValue;
  return "undefined" != typeof MutationObserver && (literalValue2 = new MutationObserver(handleAction3)).observe(selectedValue2, {
    childList: true,
    subtree: true
  }), handleAction4(endpointMap), {
    update: handleAction4,
    resize: handleAction3,
    destroy: function (this: DynamicValue) {
      flagValue || (flagValue = true, null !== literalValue3 && window.cancelAnimationFrame(literalValue3), window.removeEventListener("resize", handleAction5), styleValue.removeEventListener("scroll", handleAction5, true), literalValue2 && literalValue2.disconnect(), handleAction2(), createElementValue.remove(), positionValue && "static" !== positionValue || (styleValue.style.position = positionValue));
    }
  };
}
var textPayload: DynamicValue = "1.0.2",
  textPayload2: DynamicValue = "report";
function cloneValue2(this: DynamicValue, fieldValue?: DynamicValue) {
  return fieldValue ? JSON.parse(JSON.stringify(fieldValue)) : fieldValue;
}
function resolveValue2(this: DynamicValue, toUpperCaseValue?: DynamicValue) {
  if ("string" != typeof toUpperCaseValue || !/^[A-Za-z]{1,3}$/.test(toUpperCaseValue)) return -1;
  for (var normalizedText: DynamicValue = toUpperCaseValue.toUpperCase(), numericValue: DynamicValue = 0, numericValue2: DynamicValue = 0; numericValue2 < normalizedText.length; numericValue2++) numericValue = 26 * numericValue + (normalizedText.charCodeAt(numericValue2) - 64);
  return numericValue - 1;
}
function resolveValue3(this: DynamicValue, trimValue?: DynamicValue) {
  if ("string" != typeof trimValue) return null;
  var matchValue: DynamicValue = trimValue.trim().toUpperCase().match(/^\$?([A-Z]{1,3})\$?(\d{1,7})$/);
  if (!matchValue) return null;
  var computedValue: DynamicValue = resolveValue2(matchValue[1]),
    computedValue2: DynamicValue = Number(matchValue[2]) - 1;
  return computedValue < 0 || !Number.isFinite(computedValue2) || computedValue2 < 0 ? null : {
    row: computedValue2,
    column: computedValue
  };
}
function createResult2(this: DynamicValue, editorValue?: DynamicValue, fieldValue?: DynamicValue, fieldValue2?: DynamicValue) {
  return editorValue && "univer" === editorValue.editor && editorValue.workbook && editorValue.workbook.sheets ? cloneValue2(editorValue.workbook) : function (this: DynamicValue, fieldValue?: DynamicValue, itemIndex?: DynamicValue) {
    var selectedValue: DynamicValue = Array.isArray(itemIndex) && itemIndex.length ? itemIndex : [{
        name: "dataValue",
        label: "数据值",
        type: "number"
      }],
      maxValue: DynamicValue = Math.max(selectedValue.length, 8),
      resultRecord: Record<string, DynamicValue> = {
        0: {
          0: {
            v: fieldValue || "未命名报表"
          }
        },
        1: selectedValue.reduce(function (this: DynamicValue, accumulator?: DynamicValue, currentItem?: DynamicValue, currentItem2?: DynamicValue) {
          return accumulator[currentItem2] = {
            v: currentItem.label || currentItem.name
          }, accumulator;
        }, {}),
        2: selectedValue.reduce(function (this: DynamicValue, accumulator?: DynamicValue, currentItem?: DynamicValue, currentItem2?: DynamicValue) {
          return accumulator[currentItem2] = {
            v: "{{".concat(currentItem.name, "}}")
          }, accumulator;
        }, {})
      };
    return {
      id: "report-".concat(Date.now()),
      name: fieldValue || "自定义报表",
      appVersion: textPayload,
      locale: "zhCN",
      styles: {},
      sheetOrder: [textPayload2],
      sheets: copyProperties({}, textPayload2, {
        id: textPayload2,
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
  }(fieldValue, fieldValue2);
}
function keysResult(this: DynamicValue, getMaxColumnsValue?: DynamicValue, clientWidthValue?: DynamicValue, fieldValue?: DynamicValue, fieldValue2?: DynamicValue) {
  if (getMaxColumnsValue && clientWidthValue && "function" == typeof getMaxColumnsValue.getMaxColumns && "function" == typeof getMaxColumnsValue.getColumnWidth && "function" == typeof getMaxColumnsValue.setColumnWidth) {
    var clientWidthValue2: DynamicValue = clientWidthValue.clientWidth,
      computedValue: DynamicValue = function (this: DynamicValue, sheetOrderValue?: DynamicValue, itemIndex?: DynamicValue) {
        var selectedValue: DynamicValue = sheetOrderValue && Array.isArray(sheetOrderValue.sheetOrder) && sheetOrderValue.sheetOrder.length ? sheetOrderValue.sheetOrder[0] : sheetOrderValue && sheetOrderValue.sheets ? Object.keys(sheetOrderValue.sheets)[0] : null,
          selectedValue2: DynamicValue = selectedValue && sheetOrderValue.sheets ? sheetOrderValue.sheets[selectedValue] : null;
        if (!selectedValue2) return itemIndex;
        var localValue: DynamicValue = -1;
        return Object.keys(selectedValue2.cellData || {}).forEach(function (this: DynamicValue, entryItem?: DynamicValue) {
          Object.keys(selectedValue2.cellData[entryItem] || {}).forEach(function (this: DynamicValue, entryItem?: DynamicValue) {
            localValue = Math.max(localValue, Number(entryItem));
          });
        }), (selectedValue2.mergeData || []).forEach(function (this: DynamicValue, entryItem?: DynamicValue) {
          localValue = Math.max(localValue, Number(entryItem.endColumn));
        }), Object.keys(selectedValue2.columnData || {}).forEach(function (this: DynamicValue, entryItem?: DynamicValue) {
          localValue = Math.max(localValue, Number(entryItem));
        }), localValue >= 0 ? localValue + 1 : itemIndex;
      }(fieldValue, 0),
      maxValue: DynamicValue = Math.max(Number(fieldValue2) || 0, computedValue),
      minValue: DynamicValue = Math.min(getMaxColumnsValue.getMaxColumns(), maxValue > 0 ? maxValue : getMaxColumnsValue.getMaxColumns());
    if (clientWidthValue2 && minValue) {
      var normalizedList: DynamicValue = Array.from({
          length: minValue
        }, function (this: DynamicValue, fieldValue?: DynamicValue, itemIndex?: DynamicValue) {
          var numericValue: DynamicValue = Number(getMaxColumnsValue.getColumnWidth(itemIndex));
          return Number.isFinite(numericValue) && numericValue > 0 ? numericValue : 120;
        }),
        reduceValue: DynamicValue = normalizedList.reduce(function (this: DynamicValue, accumulator?: DynamicValue, currentItem?: DynamicValue) {
          return accumulator + currentItem;
        }, 0),
        maxValue2: DynamicValue = Math.max(clientWidthValue2 - 52, 0);
      if (reduceValue && maxValue2) {
        var computedValue2: DynamicValue = maxValue2 / reduceValue,
          selectedValue: DynamicValue = computedValue2 < 1 ? 56 : 72;
        normalizedList.forEach(function (this: DynamicValue, entryItem?: DynamicValue, itemIndex?: DynamicValue) {
          var minValue: DynamicValue = Math.min(600, Math.max(selectedValue, Math.round(entryItem * computedValue2)));
          Math.abs(minValue - entryItem) > 1 && getMaxColumnsValue.setColumnWidth(itemIndex, minValue);
        });
      }
    }
  }
}
function isArrayResult(this: DynamicValue, fieldValue?: DynamicValue, fieldValue2?: DynamicValue, fieldValue3?: DynamicValue, pushValue?: DynamicValue) {
  if (!fieldValue || "function" != typeof fieldValue[fieldValue2]) return false;
  try {
    return fieldValue[fieldValue2](fieldValue3), true;
  } catch (fieldValue: any) {
    return Array.isArray(pushValue) && pushValue.push("".concat(fieldValue2, ": ").concat(fieldValue && fieldValue.message ? fieldValue.message : fieldValue)), false;
  }
}
function resolveValue4(this: DynamicValue, querySelectorAllValue?: DynamicValue) {
  return querySelectorAllValue && "function" == typeof querySelectorAllValue.querySelectorAll && Array.from(querySelectorAllValue.querySelectorAll("canvas")).filter(function (this: DynamicValue, entryItem?: DynamicValue) {
    return entryItem && entryItem.parentElement;
  }).sort(function (this: DynamicValue, leftItem?: DynamicValue, leftItem2?: DynamicValue) {
    var computedValue: DynamicValue = (leftItem.clientWidth || 0) * (leftItem.clientHeight || 0);
    return (leftItem2.clientWidth || 0) * (leftItem2.clientHeight || 0) - computedValue;
  })[0] || null;
}
function createResult3(this: DynamicValue, getBoundingClientRectValue?: DynamicValue, getBoundingClientRectValue2?: DynamicValue) {
  if (!getBoundingClientRectValue || !getBoundingClientRectValue2 || "function" != typeof getBoundingClientRectValue.getBoundingClientRect || "function" != typeof getBoundingClientRectValue2.getBoundingClientRect) return {
    left: 0,
    top: 0
  };
  var getBoundingClientRectValue3: DynamicValue = getBoundingClientRectValue.getBoundingClientRect(),
    getBoundingClientRectValue4: DynamicValue = getBoundingClientRectValue2.getBoundingClientRect();
  return {
    left: getBoundingClientRectValue4.left - getBoundingClientRectValue3.left,
    top: getBoundingClientRectValue4.top - getBoundingClientRectValue3.top
  };
}
function isFiniteResult2(this: DynamicValue, fieldValue?: DynamicValue, fieldValue2?: DynamicValue, fieldValue3?: DynamicValue, fieldValue4?: DynamicValue) {
  if (!fieldValue || "function" != typeof fieldValue[fieldValue2]) return fieldValue4;
  try {
    var numericValue: DynamicValue = Number(fieldValue[fieldValue2](fieldValue3));
    return Number.isFinite(numericValue) && numericValue > 0 ? numericValue : fieldValue4;
  } catch (fieldValue: any) {
    return fieldValue4;
  }
}
function createResult4(this: DynamicValue, getScrollStateValue?: DynamicValue) {
  if (!getScrollStateValue || "function" != typeof getScrollStateValue.getScrollState) return {
    x: 0,
    y: 0
  };
  try {
    var selectedValue: DynamicValue = getScrollStateValue.getScrollState() || {};
    return {
      x: Number(selectedValue.offsetX) || 0,
      y: Number(selectedValue.offsetY) || 0
    };
  } catch (fieldValue: any) {
    return {
      x: 0,
      y: 0
    };
  }
}
function createResult5(this: DynamicValue, anchorValue?: DynamicValue, fieldValue?: DynamicValue, fieldValue2?: DynamicValue, fieldValue3?: DynamicValue, fieldValue4?: DynamicValue, fieldValue5?: DynamicValue) {
  var selectedValue: DynamicValue = anchorValue && anchorValue.anchor ? anchorValue.anchor : {},
    maxValue: DynamicValue = Math.max(Number(selectedValue.row) || 0, 0),
    maxValue2: DynamicValue = Math.max(Number(selectedValue.column) || 0, 0),
    maxValue3: DynamicValue = Math.max(Number(selectedValue.rowSpan) || 10, 1),
    maxValue4: DynamicValue = Math.max(Number(selectedValue.columnSpan) || 5, 1),
    handleAction: DynamicValue = function (this: DynamicValue, fieldValue?: DynamicValue) {
      return isFiniteResult2(fieldValue, "getColumnWidth", fieldValue, 120);
    },
    handleAction2: DynamicValue = function (this: DynamicValue, fieldValue?: DynamicValue) {
      return isFiniteResult2(fieldValue, "getRowHeight", fieldValue, 28);
    },
    reduceValue: DynamicValue = Array.from({
      length: maxValue2
    }, function (this: DynamicValue, fieldValue?: DynamicValue, itemIndex?: DynamicValue) {
      return handleAction(itemIndex);
    }).reduce(function (this: DynamicValue, accumulator?: DynamicValue, currentItem?: DynamicValue) {
      return accumulator + currentItem;
    }, 0),
    reduceValue2: DynamicValue = Array.from({
      length: maxValue
    }, function (this: DynamicValue, fieldValue?: DynamicValue, itemIndex?: DynamicValue) {
      return handleAction2(itemIndex);
    }).reduce(function (this: DynamicValue, accumulator?: DynamicValue, currentItem?: DynamicValue) {
      return accumulator + currentItem;
    }, 0),
    reduceValue3: DynamicValue = Array.from({
      length: maxValue4
    }, function (this: DynamicValue, fieldValue?: DynamicValue, itemIndex?: DynamicValue) {
      return handleAction(maxValue2 + itemIndex);
    }).reduce(function (this: DynamicValue, accumulator?: DynamicValue, currentItem?: DynamicValue) {
      return accumulator + currentItem;
    }, 0),
    reduceValue4: DynamicValue = Array.from({
      length: maxValue3
    }, function (this: DynamicValue, fieldValue?: DynamicValue, itemIndex?: DynamicValue) {
      return handleAction2(maxValue + itemIndex);
    }).reduce(function (this: DynamicValue, accumulator?: DynamicValue, currentItem?: DynamicValue) {
      return accumulator + currentItem;
    }, 0),
    computedValue: DynamicValue = createResult3(fieldValue3 || fieldValue2, fieldValue4 || resolveValue4(fieldValue2)),
    computedValue2: DynamicValue = createResult4(fieldValue),
    computedValue3: DynamicValue = function (this: DynamicValue, sheetOrderValue?: DynamicValue) {
      var selectedValue: DynamicValue = sheetOrderValue && Array.isArray(sheetOrderValue.sheetOrder) && sheetOrderValue.sheetOrder.length ? sheetOrderValue.sheetOrder[0] : sheetOrderValue && sheetOrderValue.sheets ? Object.keys(sheetOrderValue.sheets)[0] : null,
        selectedValue2: DynamicValue = selectedValue && sheetOrderValue && sheetOrderValue.sheets ? sheetOrderValue.sheets[selectedValue] : null;
      return {
        rowHeaderWidth: Math.max(Number(selectedValue2 && selectedValue2.rowHeader && selectedValue2.rowHeader.width) || 46, 0),
        columnHeaderHeight: Math.max(Number(selectedValue2 && selectedValue2.columnHeader && selectedValue2.columnHeader.height) || 20, 0)
      };
    }(fieldValue5);
  return {
    left: reduceValue - computedValue2.x + computedValue.left + computedValue3.rowHeaderWidth,
    top: reduceValue2 - computedValue2.y + computedValue.top + computedValue3.columnHeaderHeight,
    width: Math.max(reduceValue3, Number(selectedValue.width) || 160),
    height: Math.max(reduceValue4, Number(selectedValue.height) || 120)
  };
}
function resolveValue5(this: DynamicValue, fieldValue?: DynamicValue, fieldValue2?: DynamicValue, fieldValue3?: DynamicValue, fieldValue4?: DynamicValue, fieldValue5?: DynamicValue, fieldValue6?: DynamicValue) {
  return createResult5(fieldValue, fieldValue2, fieldValue3, fieldValue4, fieldValue5, fieldValue6);
}
function resolveValue6(this: DynamicValue, getActiveRangeValue?: DynamicValue) {
  if (!getActiveRangeValue) return null;
  var selectedValue: DynamicValue = "function" == typeof getActiveRangeValue.getActiveRange ? getActiveRangeValue.getActiveRange() : null,
    selectedValue2: DynamicValue = selectedValue && "function" == typeof selectedValue.getRange ? selectedValue.getRange() : null;
  if (selectedValue2 && Number.isFinite(Number(selectedValue2.startRow)) && Number.isFinite(Number(selectedValue2.startColumn))) return selectedValue2;
  var selectedValue3: DynamicValue = "function" == typeof getActiveRangeValue.getActiveCell ? getActiveRangeValue.getActiveCell() : null,
    selectedValue4: DynamicValue = selectedValue3 && "function" == typeof selectedValue3.getRange ? selectedValue3.getRange() : null;
  return selectedValue4 && Number.isFinite(Number(selectedValue4.startRow)) && Number.isFinite(Number(selectedValue4.startColumn)) ? selectedValue4 : null;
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
function loadLocalesResult(this: DynamicValue, fieldValue?: DynamicValue, fieldValue2?: DynamicValue) {
  var computedValue: DynamicValue = createUniver({
      locale: "zhCN",
      presets: [UniverSheetsCorePreset({
        container: fieldValue,
        header: !fieldValue2,
        toolbar: !fieldValue2,
        footer: !fieldValue2,
        formulaBar: !fieldValue2,
        formula: {
          initialFormulaComputing: 0
        }
      })]
    }),
    univerValue: DynamicValue = computedValue.univer,
    univerAPIValue: DynamicValue = computedValue.univerAPI;
  return univerAPIValue.loadLocales("zhCN", univerZhCNLocale), univerAPIValue.setLocale("zhCN"), {
    univer: univerValue,
    univerAPI: univerAPIValue
  };
}
function formattedText(this: DynamicValue, fieldValue?: DynamicValue) {
  return "function" == typeof fieldValue ? fieldValue : function (this: DynamicValue, fieldValue?: DynamicValue, fieldValue2?: DynamicValue) {};
}
function resolveValue7(this: DynamicValue, fieldValue?: DynamicValue, fieldValue2?: DynamicValue, ...args: DynamicValue[]) {
  return aResult.apply(this, arguments);
}
var aResult: DynamicValue = function (this: DynamicValue) {
  return aResult = runTask(getTaskRuntime().mark(function resolveValue(this: DynamicValue, executeCommandValue?: DynamicValue, itemIndex?: DynamicValue) {
    var fieldValue: DynamicValue,
      fieldValue2: DynamicValue = arguments;
    return getTaskRuntime().wrap(function (this: DynamicValue, prevValue?: DynamicValue) {
      for (;;) switch (prevValue.prev = prevValue.next) {
        case 0:
          if (fieldValue = fieldValue2.length > 2 && void 0 !== fieldValue2[2] ? fieldValue2[2] : function (this: DynamicValue) {}, executeCommandValue && "function" == typeof executeCommandValue.executeCommand && itemIndex && "function" == typeof itemIndex.getId) {
            prevValue.next = 3;
            break;
          }
          return prevValue.abrupt("return");
        case 3:
          return prevValue.prev = 3, prevValue.next = 6, executeCommandValue.executeCommand("sheet.operation.set-cell-edit-visible", {
            visible: false,
            unitId: itemIndex.getId()
          });
        case 6:
          prevValue.next = 11;
          break;
        case 8:
          prevValue.prev = 8;
          prevValue.t0 = prevValue.catch(3);
          fieldValue("[Univer] failed to commit the active cell edit:", prevValue.t0);
        case 11:
        case "end":
          return prevValue.stop();
      }
    }, resolveValue, null, [[3, 8]]);
  })), aResult.apply(this, arguments);
};
function resolveValue8(this: DynamicValue, fieldValue?: DynamicValue, ...args: DynamicValue[]) {
  return aResult2.apply(this, arguments);
}
var aResult2: DynamicValue = function (this: DynamicValue) {
  return aResult2 = runTask(getTaskRuntime().mark(function resolveValue(this: DynamicValue, getFormulaValue?: DynamicValue) {
    var fieldValue: DynamicValue,
      fieldValue2: DynamicValue,
      fieldValue3: DynamicValue = arguments;
    return getTaskRuntime().wrap(function (this: DynamicValue, loopCursor?: DynamicValue) {
      for (;;) switch (loopCursor.prev = loopCursor.next) {
        case 0:
          if (fieldValue = fieldValue3.length > 1 && void 0 !== fieldValue3[1] ? fieldValue3[1] : function (this: DynamicValue) {}, (fieldValue2 = getFormulaValue && "function" == typeof getFormulaValue.getFormula ? getFormulaValue.getFormula() : null) && "function" == typeof fieldValue2.executeCalculation) {
            loopCursor.next = 4;
            break;
          }
          return loopCursor.abrupt("return");
        case 4:
          if (fieldValue2.executeCalculation(), "function" != typeof fieldValue2.onCalculationResultApplied) {
            loopCursor.next = 14;
            break;
          }
          return loopCursor.prev = 6, loopCursor.next = 9, fieldValue2.onCalculationResultApplied(1500);
        case 9:
          loopCursor.next = 14;
          break;
        case 11:
          loopCursor.prev = 11;
          loopCursor.t0 = loopCursor.catch(6);
          fieldValue("[Univer] formula calculation did not finish before snapshot:", loopCursor.t0);
        case 14:
        case "end":
          return loopCursor.stop();
      }
    }, resolveValue, null, [[6, 11]]);
  })), aResult2.apply(this, arguments);
};
function createReportEditor(this: DynamicValue, fieldValue3?: DynamicValue, editorValue?: DynamicValue) {
  var selectedValue: DynamicValue = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {},
    computedValue: DynamicValue = formattedText(selectedValue.onWarn),
    selectedValue2: DynamicValue = Array.isArray(selectedValue.fields) ? selectedValue.fields : [],
    selectedValue3: DynamicValue = Array.isArray(selectedValue.previewRows) ? selectedValue.previewRows : [],
    computedValue2: DynamicValue = createResult2(editorValue, selectedValue.title, selectedValue2),
    computedValue3: DynamicValue = function (this: DynamicValue, editorValue?: DynamicValue, itemIndex?: DynamicValue) {
      return editorValue && "univer" === editorValue.editor && editorValue.bindings && Array.isArray(editorValue.bindings.fields) ? cloneValue2(editorValue.bindings) : {
        detailRow: 2,
        fields: (itemIndex || []).map(function (this: DynamicValue, entryItem?: DynamicValue, itemIndex?: DynamicValue) {
          return {
            field: entryItem.name,
            label: entryItem.label || entryItem.name,
            column: itemIndex
          };
        })
      };
    }(editorValue, selectedValue2),
    numericValue: DynamicValue = 0,
    fieldValue: DynamicValue = !(editorValue && "univer" === editorValue.editor && editorValue.workbook),
    computedValue4: DynamicValue = loadLocalesResult(fieldValue3, false),
    univerValue: DynamicValue = computedValue4.univer,
    univerAPIValue: DynamicValue = computedValue4.univerAPI,
    computedValue5: DynamicValue = createWorkbookResult(univerValue, univerAPIValue, computedValue2);
  fieldValue && function (this: DynamicValue, getActiveSheetValue?: DynamicValue, itemIndex?: DynamicValue) {
    var getActiveSheetValue2: DynamicValue = getActiveSheetValue.getActiveSheet();
    if (getActiveSheetValue2) {
      var selectedValue: DynamicValue = Array.isArray(itemIndex) && itemIndex.length ? itemIndex : [],
        maxValue: DynamicValue = Math.max(selectedValue.length - 1, 0);
      getActiveSheetValue2.getRange(0, 0, 1, maxValue + 1).merge();
      getActiveSheetValue2.getRange(0, 0).setFontSize(16).setFontWeight("bold").setHorizontalAlignment("center");
      getActiveSheetValue2.getRange(1, 0, 1, maxValue + 1).setFontWeight("bold").setBackgroundColor("#eaf3fb");
      getActiveSheetValue2.getRange(0, 0, 3, maxValue + 1).setWrapStrategy("wrap");
      maxValue >= 0 && getActiveSheetValue2.setColumnWidths(0, maxValue + 1, 150);
      getActiveSheetValue2.setRowHeight(0, 34);
      getActiveSheetValue2.setRowHeight(1, 30);
      getActiveSheetValue2.setRowHeight(2, 30);
    }
  }(computedValue5, selectedValue2);
  spreadsheetFormulaFunctions.syncWorkbookFieldFormulas(computedValue5, computedValue3);
  var getActiveSheetValue: DynamicValue = computedValue5.getActiveSheet(),
    fieldValue2: DynamicValue = (resolveValue4(fieldValue3), selectedValue.overlayContainer || fieldValue3),
    selectedValue4: DynamicValue = Array.isArray(editorValue && editorValue.charts) ? cloneValue2(editorValue.charts) : [],
    selectedValue5: DynamicValue = Array.isArray(editorValue && editorValue.images) ? cloneValue2(editorValue.images) : [],
    handleAction: DynamicValue = function (this: DynamicValue) {
      return computedValue5.getActiveSheet() || getActiveSheetValue;
    },
    handleAction2: DynamicValue = function (this: DynamicValue) {
      var computedValue: DynamicValue = handleAction();
      return computedValue && "function" == typeof computedValue.getSheetId ? computedValue.getSheetId() : "";
    },
    handleAction3: DynamicValue = function (this: DynamicValue, filterValue?: DynamicValue) {
      return filterValue.filter(function (this: DynamicValue, entryItem?: DynamicValue) {
        return !entryItem.sheetId || entryItem.sheetId === handleAction2();
      });
    },
    handleAction4: DynamicValue = function (this: DynamicValue, fieldValue?: DynamicValue) {
      return resolveValue5({
        anchor: fieldValue
      }, handleAction(), fieldValue3, fieldValue2, resolveValue4(fieldValue3), computedValue2);
    },
    renderChartInstanceValue: DynamicValue = chartRenderer.renderChartInstance(fieldValue2, handleAction3(selectedValue4), selectedValue3, {
      fields: selectedValue2,
      observeContainer: fieldValue3,
      editable: true,
      onSelect: selectedValue.onChartSelect,
      onChange: function (this: DynamicValue, recordInfo?: DynamicValue) {
        var findIndexValue: DynamicValue = selectedValue4.findIndex(function (this: DynamicValue, entryItem?: DynamicValue) {
          return entryItem && entryItem.id === recordInfo.id;
        });
        return findIndexValue >= 0 && (selectedValue4[findIndexValue] = cloneValue2(recordInfo)), "function" == typeof selectedValue.onChartsChange && selectedValue.onChartsChange(cloneValue2(selectedValue4)), recordInfo;
      },
      onRemove: function (this: DynamicValue, recordEntry?: DynamicValue) {
        var findIndexValue: DynamicValue = selectedValue4.findIndex(function (this: DynamicValue, entryItem?: DynamicValue) {
          return entryItem && entryItem.id === recordEntry.id;
        });
        findIndexValue >= 0 && selectedValue4.splice(findIndexValue, 1);
        renderChartInstanceValue.update(handleAction3(selectedValue4), selectedValue3, selectedValue2);
        renderChartInstanceValue.clearSelection();
        "function" == typeof selectedValue.onChartsChange && selectedValue.onChartsChange(cloneValue2(selectedValue4));
        "function" == typeof selectedValue.onChartSelect && selectedValue.onChartSelect(null);
      },
      getAnchorRect: handleAction4
    }),
    computedValue6: DynamicValue = addEventListenerResult(fieldValue2, handleAction3(selectedValue5), {
      fields: selectedValue2,
      observeContainer: fieldValue3,
      editable: true,
      getAnchorRect: handleAction4,
      onChange: function (this: DynamicValue, optionRecord?: DynamicValue) {
        var findIndexValue: DynamicValue = selectedValue5.findIndex(function (this: DynamicValue, entryItem?: DynamicValue) {
          return entryItem && entryItem.id === optionRecord.id;
        });
        return findIndexValue >= 0 && (selectedValue5[findIndexValue] = cloneValue2(optionRecord)), "function" == typeof selectedValue.onImagesChange && selectedValue.onImagesChange(cloneValue2(selectedValue5)), optionRecord;
      },
      onRemove: function (this: DynamicValue, currentRecord?: DynamicValue) {
        var findIndexValue: DynamicValue = selectedValue5.findIndex(function (this: DynamicValue, entryItem?: DynamicValue) {
          return entryItem && entryItem.id === currentRecord.id;
        });
        findIndexValue >= 0 && selectedValue5.splice(findIndexValue, 1);
        computedValue6.update(handleAction3(selectedValue5));
        "function" == typeof selectedValue.onImagesChange && selectedValue.onImagesChange(cloneValue2(selectedValue5));
      }
    });
  getActiveSheetValue && getActiveSheetValue.getRange(computedValue3.detailRow, 0).activate();
  var computedValue7: DynamicValue = handleAction2(),
    selectedValue6: DynamicValue = "undefined" == typeof MutationObserver ? null : new MutationObserver(function (this: DynamicValue) {
      var computedValue: DynamicValue = handleAction2();
      computedValue !== computedValue7 && (computedValue7 = computedValue, renderChartInstanceValue.update(handleAction3(selectedValue4), selectedValue3, selectedValue2), computedValue6.update(handleAction3(selectedValue5)), keysResult(handleAction(), fieldValue3, computedValue2, numericValue));
    });
  selectedValue6 && selectedValue6.observe(fieldValue3, {
    childList: true,
    subtree: true
  });
  var handleAction5: DynamicValue = function (this: DynamicValue) {
    return keysResult(handleAction(), fieldValue3, computedValue2, numericValue);
  };
  return handleAction5(), "undefined" != typeof window && (window.addEventListener("resize", handleAction5), "function" == typeof window.requestAnimationFrame && window.requestAnimationFrame(handleAction5)), {
    layoutVersion: 2,
    insertField: function (this: DynamicValue, selectedRecord?: DynamicValue) {
      var getActiveSheetValue: DynamicValue = computedValue5.getActiveSheet();
      if (getActiveSheetValue) {
        var getSelectionValue: DynamicValue = getActiveSheetValue.getSelection(),
          selectedValue: DynamicValue = getSelectionValue && getSelectionValue.getCurrentCell(),
          selectedValue2: DynamicValue = selectedValue && Number.isInteger(selectedValue.actualRow) ? selectedValue.actualRow : computedValue3.detailRow,
          maxValue: DynamicValue = Math.max(selectedValue2, computedValue3.detailRow),
          selectedValue3: DynamicValue = selectedValue && Number.isInteger(selectedValue.actualColumn) ? selectedValue.actualColumn : 0;
        getActiveSheetValue.getRange(maxValue, selectedValue3).setValue("{{".concat(selectedRecord.name, "}}")).activate();
        computedValue3.fields.some(function (this: DynamicValue, entryItem?: DynamicValue) {
          return entryItem.field === selectedRecord.name;
        }) || computedValue3.fields.push({
          field: selectedRecord.name,
          label: selectedRecord.label || selectedRecord.name,
          column: selectedValue3
        });
        spreadsheetFormulaFunctions.syncWorkbookFieldFormulas(computedValue5, computedValue3);
      }
    },
    insertFormula: function (this: DynamicValue, fieldValue?: DynamicValue) {
      var getActiveSheetValue: DynamicValue = computedValue5.getActiveSheet();
      if (getActiveSheetValue && fieldValue) {
        var getSelectionValue: DynamicValue = getActiveSheetValue.getSelection(),
          selectedValue: DynamicValue = getSelectionValue && getSelectionValue.getCurrentCell(),
          selectedValue2: DynamicValue = selectedValue && Number.isInteger(selectedValue.actualRow) ? selectedValue.actualRow : computedValue3.detailRow,
          selectedValue3: DynamicValue = selectedValue && Number.isInteger(selectedValue.actualColumn) ? selectedValue.actualColumn : 0,
          getRangeValue: DynamicValue = getActiveSheetValue.getRange(selectedValue2, selectedValue3);
        "function" == typeof getRangeValue.setFormula ? getRangeValue.setFormula(fieldValue) : getRangeValue.setValue(fieldValue);
        getRangeValue.activate();
      }
    },
    applyLayout: function (this: DynamicValue) {
      var selectedValue: DynamicValue = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {},
        getActiveSheetValue: DynamicValue = computedValue5.getActiveSheet();
      if (!getActiveSheetValue) return {
        cells: 0,
        merges: 0,
        fields: 0,
        error: "工作表未就绪"
      };
      var literalValue: DynamicValue = null;
      try {
        literalValue = reportBindingUtils.resolveReportBindingLayout(selectedValue);
      } catch (fieldValue: any) {
        return {
          cells: 0,
          merges: 0,
          fields: 0,
          error: "buildLayoutCells: ".concat(fieldValue && fieldValue.message ? fieldValue.message : fieldValue)
        };
      }
      try {
        var selectedValue2: DynamicValue = "function" == typeof getActiveSheetValue.getMaxColumns ? Number(getActiveSheetValue.getMaxColumns()) : 0,
          combinedText: DynamicValue = (Number(literalValue.lastColumn) || 0) + 1;
        selectedValue2 > 0 && combinedText > selectedValue2 && "function" == typeof getActiveSheetValue.setColumnCount && getActiveSheetValue.setColumnCount(combinedText);
        var selectedValue3: DynamicValue = "function" == typeof getActiveSheetValue.getMaxRows ? Number(getActiveSheetValue.getMaxRows()) : 0,
          combinedText2: DynamicValue = Object.keys(literalValue.cellData || {}).reduce(function (this: DynamicValue, accumulator?: DynamicValue, currentItem?: DynamicValue) {
            return Math.max(accumulator, Number(currentItem) || 0);
          }, 0) + 1;
        selectedValue3 > 0 && combinedText2 > selectedValue3 && "function" == typeof getActiveSheetValue.setRowCount && getActiveSheetValue.setRowCount(combinedText2);
      } catch (fieldValue: any) {}
      void function (this: DynamicValue, getRangeValue?: DynamicValue) {
        if (getRangeValue && "function" == typeof getRangeValue.getRange) {
          var numericValue: DynamicValue = 300,
            numericValue2: DynamicValue = 40;
          try {
            if ("function" == typeof getRangeValue.getMaxRows) {
              var numericValue3: DynamicValue = Number(getRangeValue.getMaxRows());
              Number.isFinite(numericValue3) && numericValue3 > 0 && (numericValue = Math.min(numericValue3, 400));
            }
            if ("function" == typeof getRangeValue.getMaxColumns) {
              var numericValue4: DynamicValue = Number(getRangeValue.getMaxColumns());
              Number.isFinite(numericValue4) && numericValue4 > 0 && (numericValue2 = Math.min(numericValue4, 40));
            }
          } catch (fieldValue: any) {}
          var literalValue: DynamicValue = null;
          try {
            literalValue = getRangeValue.getRange(0, 0, numericValue, numericValue2);
          } catch (fieldValue: any) {
            literalValue = null;
          }
          var flagValue: DynamicValue = false;
          try {
            literalValue && "function" == typeof literalValue.clearContent && (literalValue.clearContent(), flagValue = true);
          } catch (fieldValue: any) {}
          try {
            literalValue && "function" == typeof literalValue.clear && (literalValue.clear(), flagValue = true);
          } catch (fieldValue: any) {}
          if (!flagValue) try {
            for (var minValue: DynamicValue = Math.min(numericValue, 120), minValue2: DynamicValue = Math.min(numericValue2, 30), numericValue5: DynamicValue = 0; numericValue5 < minValue; numericValue5++) for (var numericValue6: DynamicValue = 0; numericValue6 < minValue2; numericValue6++) {
              var getRangeValue2: DynamicValue = getRangeValue.getRange(numericValue5, numericValue6);
              getRangeValue2 && "function" == typeof getRangeValue2.setValue && getRangeValue2.setValue("");
            }
          } catch (fieldValue: any) {}
        }
      }(getActiveSheetValue);
      var secondaryUuidList: DynamicValue[] = [],
        textPayload: DynamicValue = "",
        numericValue: DynamicValue = 0;
      Object.keys(literalValue.cellData || {}).forEach(function (this: DynamicValue, entryItem?: DynamicValue) {
        var numericValue: DynamicValue = Number(entryItem);
        Object.keys(literalValue.cellData[entryItem] || {}).forEach(function (this: DynamicValue, entryItem?: DynamicValue) {
          var item20Value: DynamicValue = literalValue.cellData[entryItem][entryItem];
          if (item20Value) {
            var literalValue: DynamicValue = null;
            try {
              literalValue = getActiveSheetValue.getRange(numericValue, Number(entryItem));
            } catch (fieldValue: any) {
              return void (textPayload || (textPayload = "getRange(".concat(numericValue, ",").concat(entryItem, "): ").concat(fieldValue && fieldValue.message ? fieldValue.message : fieldValue)));
            }
            if (literalValue) {
              try {
                if ("string" == typeof item20Value.f && item20Value.f) "function" == typeof literalValue.setFormula ? literalValue.setFormula(item20Value.f) : literalValue.setValue(item20Value.f);else {
                  if (void 0 === item20Value.v || null === item20Value.v || "" === item20Value.v) return;
                  literalValue.setValue(String(item20Value.v));
                }
                numericValue++;
              } catch (fieldValue: any) {
                return void (textPayload || (textPayload = "setValue(".concat(numericValue, ",").concat(entryItem, "): ").concat(fieldValue && fieldValue.message ? fieldValue.message : fieldValue)));
              }
              item20Value.bold && isArrayResult(literalValue, "setFontWeight", "bold", secondaryUuidList);
              void 0 !== item20Value.fontSize && isArrayResult(literalValue, "setFontSize", Number(item20Value.fontSize), secondaryUuidList);
              item20Value.fontColor && (isArrayResult(literalValue, "setFontColor", item20Value.fontColor, secondaryUuidList) || isArrayResult(literalValue, "setForegroundColor", item20Value.fontColor, secondaryUuidList));
              var selectedValue: DynamicValue = item20Value.backgroundColor || (item20Value.header ? "#EAF3FB" : "");
              selectedValue && isArrayResult(literalValue, "setBackgroundColor", selectedValue, secondaryUuidList);
              item20Value.italic && isArrayResult(literalValue, "setFontStyle", "italic", secondaryUuidList);
              var selectedValue2: DynamicValue = void 0 !== item20Value.align ? item20Value.align === 2 ? "center" : item20Value.align === 3 ? "right" : "left" : item20Value.header ? "center" : "";
              selectedValue2 && isArrayResult(literalValue, "setHorizontalAlignment", selectedValue2, secondaryUuidList);
              var selectedValue3: DynamicValue = item20Value.numberFormat || (item20Value.numeric ? "0.00" : "");
              selectedValue3 && (isArrayResult(literalValue, "setNumberFormat", selectedValue3, secondaryUuidList) || isArrayResult(literalValue, "setNumberFormatString", selectedValue3, secondaryUuidList));
            }
          }
        });
      });
      var numericValue2: DynamicValue = 0;
      if ((literalValue.mergeData || []).forEach(function (this: DynamicValue, entryItem?: DynamicValue) {
        try {
          var getRangeValue: DynamicValue = getActiveSheetValue.getRange(entryItem.startRow, entryItem.startColumn, entryItem.endRow - entryItem.startRow + 1, entryItem.endColumn - entryItem.startColumn + 1);
          if (getRangeValue && "function" == typeof getRangeValue.merge) {
            try {
              getRangeValue.merge({
                isForceMerge: true
              });
            } catch (fieldValue: any) {
              getRangeValue.merge();
            }
            numericValue2++;
          }
        } catch (fieldValue: any) {}
      }), literalValue.borderInfo && "function" == typeof getActiveSheetValue.getRange) try {
        var getRangeValue: DynamicValue = getActiveSheetValue.getRange(literalValue.borderInfo.startRow, literalValue.borderInfo.startColumn, literalValue.borderInfo.endRow - literalValue.borderInfo.startRow + 1, literalValue.borderInfo.endColumn - literalValue.borderInfo.startColumn + 1);
        getRangeValue && "function" == typeof getRangeValue.setBorder && getRangeValue.setBorder("thin", "solid", "#d9d9d9");
      } catch (fieldValue: any) {}
      (literalValue.columnWidths || []).forEach(function (this: DynamicValue, entryItem?: DynamicValue, itemIndex?: DynamicValue) {
        if ("function" == typeof getActiveSheetValue.setColumnWidth) try {
          getActiveSheetValue.setColumnWidth(itemIndex, Math.min(Math.max(Math.round(Number(entryItem) || 100), 40), 600));
        } catch (fieldValue: any) {}
      });
      numericValue = Number(literalValue.lastColumn) + 1;
      try {
        keysResult(getActiveSheetValue, fieldValue3, computedValue2, numericValue);
      } catch (fieldValue: any) {}
      computedValue3.detailRow = literalValue.detailRow;
      computedValue3.fields = (literalValue.fields || []).map(function (this: DynamicValue, entryItem?: DynamicValue) {
        return mergeRecords({}, entryItem);
      });
      try {
        spreadsheetFormulaFunctions.syncWorkbookFieldFormulas(computedValue5, computedValue3);
      } catch (fieldValue: any) {}
      return {
        cells: numericValue,
        merges: numericValue2,
        fields: computedValue3.fields.length,
        layout: literalValue.layout,
        detailRow: literalValue.detailRow,
        error: textPayload || (numericValue ? "" : secondaryUuidList[0] || "")
      };
    },
    applyAICells: function (this: DynamicValue) {
      var selectedValue: DynamicValue = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {},
        getActiveSheetValue: DynamicValue = computedValue5.getActiveSheet();
      if (!getActiveSheetValue) return {
        cells: 0,
        fields: 0
      };
      var selectedValue2: DynamicValue = Array.isArray(selectedValue.cells) ? selectedValue.cells : [],
        numericValue: DynamicValue = 0,
        numericValue2: DynamicValue = 0;
      selectedValue2.forEach(function (this: DynamicValue, entryItem?: DynamicValue) {
        if (entryItem && "object" === typeOfValue(entryItem)) {
          var computedValue: DynamicValue = resolveValue3(entryItem.cell);
          if (computedValue) {
            var getRangeValue: DynamicValue = getActiveSheetValue.getRange(computedValue.row, computedValue.column);
            if (getRangeValue) {
              var selectedValue: DynamicValue = "string" == typeof entryItem.formula ? entryItem.formula.trim() : "";
              if (selectedValue) "function" == typeof getRangeValue.setFormula ? getRangeValue.setFormula(selectedValue) : getRangeValue.setValue(selectedValue);else {
                if (void 0 === entryItem.value || null === entryItem.value) return;
                var stringValue: DynamicValue = String(entryItem.value);
                getRangeValue.setValue(stringValue);
                (stringValue.match(/\{\{[^{}]+\}\}/g) || []).forEach(function (this: DynamicValue, entryItem?: DynamicValue) {
                  var normalizedText: DynamicValue = entryItem.replace(/[{}]/g, "").trim(),
                    findValue: DynamicValue = selectedValue2.find(function (this: DynamicValue, entryItem?: DynamicValue) {
                      return entryItem && entryItem.name === normalizedText;
                    });
                  findValue && !computedValue3.fields.some(function (this: DynamicValue, entryItem?: DynamicValue) {
                    return entryItem.field === normalizedText;
                  }) && (computedValue3.fields.push({
                    field: normalizedText,
                    label: findValue.label || normalizedText,
                    column: computedValue.column
                  }), numericValue2++);
                });
              }
              numericValue++;
            }
          }
        }
      });
      var selectedValue3: DynamicValue = selectedValue.columnWidths && "object" === typeOfValue(selectedValue.columnWidths) ? selectedValue.columnWidths : {};
      return Object.keys(selectedValue3).forEach(function (this: DynamicValue, entryItem?: DynamicValue) {
        var computedValue: DynamicValue = resolveValue2(entryItem),
          numericValue: DynamicValue = Number(selectedValue3[entryItem]);
        computedValue < 0 || !Number.isFinite(numericValue) || "function" == typeof getActiveSheetValue.setColumnWidth && getActiveSheetValue.setColumnWidth(computedValue, Math.min(Math.max(Math.round(numericValue), 40), 600));
      }), (Array.isArray(selectedValue.merges) ? selectedValue.merges : []).forEach(function (this: DynamicValue, entryItem?: DynamicValue) {
        var computedValue: DynamicValue = function (this: DynamicValue, indexOfValue?: DynamicValue) {
          if ("string" != typeof indexOfValue || -1 === indexOfValue.indexOf(":")) return null;
          var derivedList: DynamicValue = indexOfValue.split(":");
          if (derivedList.length !== 2) return null;
          var computedValue: DynamicValue = resolveValue3(derivedList[0]),
            computedValue2: DynamicValue = resolveValue3(derivedList[1]);
          return computedValue && computedValue2 ? {
            startRow: Math.min(computedValue.row, computedValue2.row),
            startColumn: Math.min(computedValue.column, computedValue2.column),
            endRow: Math.max(computedValue.row, computedValue2.row),
            endColumn: Math.max(computedValue.column, computedValue2.column)
          } : null;
        }(entryItem);
        if (computedValue) {
          var getRangeValue: DynamicValue = getActiveSheetValue.getRange(computedValue.startRow, computedValue.startColumn, computedValue.endRow - computedValue.startRow + 1, computedValue.endColumn - computedValue.startColumn + 1);
          if (getRangeValue && "function" == typeof getRangeValue.merge) try {
            getRangeValue.merge();
          } catch (fieldValue: any) {}
        }
      }), (numericValue > 0 || numericValue2 > 0) && spreadsheetFormulaFunctions.syncWorkbookFieldFormulas(computedValue5, computedValue3), {
        cells: numericValue,
        fields: numericValue2
      };
    },
    freezeRows: function (this: DynamicValue) {
      var getActiveSheetValue: DynamicValue = computedValue5.getActiveSheet(),
        computedValue: DynamicValue = resolveValue6(getActiveSheetValue);
      return !(!getActiveSheetValue || !computedValue || "function" != typeof getActiveSheetValue.setFrozenRows) && (getActiveSheetValue.setFrozenRows(Math.max(Number(computedValue.endRow) + 1, 1)), true);
    },
    freezeColumns: function (this: DynamicValue) {
      var getActiveSheetValue: DynamicValue = computedValue5.getActiveSheet(),
        computedValue: DynamicValue = resolveValue6(getActiveSheetValue);
      return !(!getActiveSheetValue || !computedValue || "function" != typeof getActiveSheetValue.setFrozenColumns) && (getActiveSheetValue.setFrozenColumns(Math.max(Number(computedValue.endColumn) + 1, 1)), true);
    },
    cancelFreeze: function (this: DynamicValue) {
      var getActiveSheetValue: DynamicValue = computedValue5.getActiveSheet();
      return !(!getActiveSheetValue || "function" != typeof getActiveSheetValue.cancelFreeze) && (getActiveSheetValue.cancelFreeze(), true);
    },
    insertChart: function (this: DynamicValue) {
      var selectedValue: DynamicValue = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {},
        getActiveSheetValue: DynamicValue = computedValue5.getActiveSheet(),
        computedValue: DynamicValue = resolveValue6(getActiveSheetValue),
        rowRecord: Record<string, DynamicValue> = {
          row: computedValue && Number.isFinite(Number(computedValue.startRow)) ? computedValue.startRow : 4,
          column: computedValue && Number.isFinite(Number(computedValue.startColumn)) ? computedValue.startColumn : 0,
          rowSpan: Math.max(computedValue ? Number(computedValue.endRow) - Number(computedValue.startRow) + 1 : 10, 8),
          columnSpan: Math.max(computedValue ? Number(computedValue.endColumn) - Number(computedValue.startColumn) + 1 : 5, 5)
        },
        computedValue2: DynamicValue = mergeRecords(mergeRecords({}, rowRecord), selectedValue.anchor || {}),
        computedValue3: DynamicValue = resolveValue5({
          anchor: computedValue2
        }, getActiveSheetValue, fieldValue3, fieldValue2, resolveValue4(fieldValue3), computedValue2),
        entityRecord: Record<string, DynamicValue> = {
          id: selectedValue.id || "chart-".concat(Date.now(), "-").concat(selectedValue4.length),
          sheetId: getActiveSheetValue && "function" == typeof getActiveSheetValue.getSheetId ? getActiveSheetValue.getSheetId() : "",
          type: selectedValue.type || "line",
          title: selectedValue.title || "报表图表",
          categoryField: selectedValue.categoryField || "recordTime",
          valueFields: Array.isArray(selectedValue.valueFields) ? selectedValue.valueFields : [],
          anchor: mergeRecords(mergeRecords({}, computedValue2), {}, {
            freeform: true,
            left: computedValue3.left,
            top: computedValue3.top,
            width: computedValue3.width,
            height: computedValue3.height
          })
        };
      return selectedValue4.push(entityRecord), renderChartInstanceValue.update(handleAction3(selectedValue4), selectedValue3, selectedValue2), "function" == typeof selectedValue.onChartsChange && selectedValue.onChartsChange(cloneValue2(selectedValue4)), cloneValue2(entityRecord);
    },
    updateChart: function (this: DynamicValue, fieldValue?: DynamicValue) {
      var selectedValue: DynamicValue = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {},
        findIndexValue: DynamicValue = selectedValue4.findIndex(function (this: DynamicValue, entryItem?: DynamicValue) {
          return entryItem && entryItem.id === fieldValue;
        });
      return findIndexValue < 0 ? null : (selectedValue4[findIndexValue] = mergeRecords(mergeRecords(mergeRecords({}, selectedValue4[findIndexValue]), cloneValue2(selectedValue)), {}, {
        id: fieldValue,
        anchor: mergeRecords(mergeRecords({}, selectedValue4[findIndexValue].anchor), selectedValue.anchor || {})
      }), renderChartInstanceValue.update(handleAction3(selectedValue4), selectedValue3, selectedValue2), renderChartInstanceValue.select(fieldValue), "function" == typeof selectedValue.onChartsChange && selectedValue.onChartsChange(cloneValue2(selectedValue4)), cloneValue2(selectedValue4[findIndexValue]));
    },
    getCharts: function (this: DynamicValue) {
      return cloneValue2(selectedValue4);
    },
    insertImage: function (this: DynamicValue, fieldValue?: DynamicValue) {
      var selectedValue: DynamicValue = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : "图片";
      if (!fieldValue) return null;
      var getActiveSheetValue: DynamicValue = computedValue5.getActiveSheet(),
        computedValue: DynamicValue = resolveValue6(getActiveSheetValue),
        rowRecord: DynamicValue = {
          row: computedValue && Number.isFinite(Number(computedValue.startRow)) ? computedValue.startRow : 4,
          column: computedValue && Number.isFinite(Number(computedValue.startColumn)) ? computedValue.startColumn : 0,
          rowSpan: 6,
          columnSpan: 4
        },
        computedValue2: DynamicValue = resolveValue5({
          anchor: rowRecord
        }, getActiveSheetValue, fieldValue3, fieldValue2, resolveValue4(fieldValue3), computedValue2),
        handleAction: DynamicValue = function (this: DynamicValue, fieldValue?: DynamicValue, fieldValue2?: DynamicValue) {
          var entityRecord: DynamicValue = {
            id: "image-".concat(Date.now(), "-").concat(selectedValue5.length),
            name: selectedValue,
            dataUrl: fieldValue,
            sheetId: getActiveSheetValue && "function" == typeof getActiveSheetValue.getSheetId ? getActiveSheetValue.getSheetId() : (computedValue2.sheetOrder || [])[0],
            anchor: mergeRecords(mergeRecords({}, rowRecord), {}, {
              freeform: true,
              left: computedValue2.left,
              top: computedValue2.top,
              width: fieldValue,
              height: fieldValue2
            })
          };
          return selectedValue5.push(entityRecord), computedValue6.update(handleAction3(selectedValue5)), "function" == typeof selectedValue.onImagesChange && selectedValue.onImagesChange(cloneValue2(selectedValue5)), cloneValue2(entityRecord);
        },
        imageInstance: DynamicValue = new window.Image();
      return imageInstance.onload = function (this: DynamicValue) {
        var selectedValue: DynamicValue = Number(imageInstance.naturalWidth) || 0,
          selectedValue2: DynamicValue = Number(imageInstance.naturalHeight) || 0,
          maxValue: DynamicValue = Math.max(computedValue2.width, 80),
          selectedValue3: DynamicValue = selectedValue > 0 && selectedValue2 > 0 ? Math.max(Math.round(maxValue * selectedValue2 / selectedValue), 80) : Math.max(computedValue2.height, 80);
        handleAction(maxValue, selectedValue3);
      }, imageInstance.onerror = function (this: DynamicValue) {
        return handleAction(Math.max(computedValue2.width, 80), Math.max(computedValue2.height, 80));
      }, imageInstance.src = fieldValue, null;
    },
    selectChart: function (this: DynamicValue, fieldValue?: DynamicValue) {
      renderChartInstanceValue.select(fieldValue);
    },
    clearChartSelection: function (this: DynamicValue) {
      renderChartInstanceValue.clearSelection();
    },
    setFields: function (this: DynamicValue, fieldValue?: DynamicValue) {
      selectedValue2 = Array.isArray(fieldValue) ? fieldValue : [];
      spreadsheetFormulaFunctions.syncWorkbookFieldFormulas(computedValue5, computedValue3);
      renderChartInstanceValue.update(handleAction3(selectedValue4), selectedValue3, selectedValue2);
      computedValue6.resize();
    },
    updatePreviewRows: function (this: DynamicValue, fieldValue?: DynamicValue) {
      selectedValue3 = Array.isArray(fieldValue) ? fieldValue : [];
      renderChartInstanceValue.update(handleAction3(selectedValue4), selectedValue3, selectedValue2);
    },
    save: function (this: DynamicValue) {
      var fieldValue: DynamicValue = arguments;
      return runTask(getTaskRuntime().mark(function resolveValue(this: DynamicValue) {
        var fieldValue: DynamicValue, fieldValue2: DynamicValue, fieldValue3: DynamicValue;
        return getTaskRuntime().wrap(function (this: DynamicValue, loopCursor?: DynamicValue) {
          for (;;) switch (loopCursor.prev = loopCursor.next) {
            case 0:
              return fieldValue = fieldValue.length > 0 && void 0 !== fieldValue[0] ? fieldValue[0] : {}, loopCursor.next = 3, resolveValue7(univerAPIValue, computedValue5, computedValue);
            case 3:
              return loopCursor.next = 5, resolveValue8(univerAPIValue, computedValue);
            case 5:
              return fieldValue2 = computedValue5.save(), fieldValue.title && (fieldValue2.name = fieldValue.title), spreadsheetFormulaFunctions.normalizeWorkbookFormulaRows(fieldValue2, computedValue3), formulaParser.createWorkbookReferenceResolver(fieldValue2, formulaParser.createFieldDisplayResolver(selectedValue3, computedValue3.detailRow, {
                identityFields: [(fieldValue.datasetOptions || {}).externalDataColumn]
              })), fieldValue3 = spreadsheetFormulaEngine.resolveCellFieldDetail(fieldValue2, editorValue, mergeRecords(mergeRecords({}, computedValue3), {}, {
                dataset: fieldValue.dataset || computedValue3.dataset,
                fields: computedValue3.fields
              })), loopCursor.abrupt("return", {
                version: 3,
                editor: "univer",
                dataset: fieldValue.dataset || editorValue.dataset || "history",
                datasetOptions: fieldValue.datasetOptions || editorValue.datasetOptions || {
                  range: "last24h"
                },
                parameters: fieldValue.parameters || editorValue.parameters || [],
                print: fieldValue.print || editorValue.print || {},
                runtime: fieldValue.runtime || editorValue.runtime || {},
                bindings: fieldValue3,
                charts: cloneValue2(selectedValue4),
                images: cloneValue2(selectedValue5),
                workbook: fieldValue2
              });
            case 11:
            case "end":
              return loopCursor.stop();
          }
        }, resolveValue);
      }))();
    },
    destroy: function (this: DynamicValue) {
      "undefined" != typeof window && window.removeEventListener("resize", handleAction5);
      selectedValue6 && selectedValue6.disconnect();
      renderChartInstanceValue.destroy();
      computedValue6.destroy();
      var getIdValue: DynamicValue = computedValue5.getId();
      getIdValue && univerAPIValue.disposeUnit(getIdValue);
      univerValue.dispose();
    },
    getWorkbook: function (this: DynamicValue) {
      return computedValue5;
    },
    getColumnName: function (this: DynamicValue, fieldValue?: DynamicValue) {
      return function (this: DynamicValue, fieldValueSource?: DynamicValue) {
        for (var textPayload: DynamicValue = "", combinedText: DynamicValue = fieldValueSource + 1; combinedText > 0;) {
          var computedValue: DynamicValue = (combinedText - 1) % 26;
          textPayload = String.fromCharCode(65 + computedValue) + textPayload;
          combinedText = Math.floor((combinedText - 1) / 26);
        }
        return textPayload;
      }(fieldValue);
    }
  };
}
function createReportPreview(this: DynamicValue, fieldValue?: DynamicValue, fieldValueTarget?: DynamicValue, fieldValue2?: DynamicValue) {
  return extendsHelperResult.apply(this, arguments);
}
var extendsHelperResult: DynamicValue = function (this: DynamicValue) {
  return extendsHelperResult = runTask(getTaskRuntime().mark(function resolveValue(this: DynamicValue, fieldValue26?: DynamicValue, itemIndex?: DynamicValue, itemIndex2?: DynamicValue) {
    var fieldValue: DynamicValue,
      fieldValue2: DynamicValue,
      fieldValue3: DynamicValue,
      fieldValue4: DynamicValue,
      fieldValue5: DynamicValue,
      fieldValue6: DynamicValue,
      fieldValue7: DynamicValue,
      fieldValue8: DynamicValue,
      fieldValue9: DynamicValue,
      fieldValue10: DynamicValue,
      fieldValue11: DynamicValue,
      fieldValue12: DynamicValue,
      fieldValue13: DynamicValue,
      fieldValue14: DynamicValue,
      fieldValue15: DynamicValue,
      fieldValue16: DynamicValue,
      fieldValue17: DynamicValue,
      fieldValue18: DynamicValue,
      fieldValue19: DynamicValue,
      fieldValue20: DynamicValue,
      fieldValueSource: DynamicValue,
      fieldValue21: DynamicValue,
      fieldValueTarget: DynamicValue,
      fieldValue22: DynamicValue,
      fieldValue23: DynamicValue,
      fieldValue24: DynamicValue,
      fieldValue25: DynamicValue,
      fieldValueEntry: DynamicValue,
      fieldValueRecord: DynamicValue = arguments;
    return getTaskRuntime().wrap(function (this: DynamicValue, loopCursor?: DynamicValue) {
      for (;;) switch (loopCursor.prev = loopCursor.next) {
        case 0:
          if (fieldValue = fieldValueRecord.length > 3 && void 0 !== fieldValueRecord[3] ? fieldValueRecord[3] : {}, fieldValue2 = spreadsheetFormulaEngine.buildSheetRenderState(itemIndex, itemIndex2)) {
            loopCursor.next = 4;
            break;
          }
          throw new Error("Univer workbook snapshot is empty.");
        case 4:
          return fieldValue3 = Boolean(fieldValue.editable), fieldValue4 = formattedText(fieldValue.onWarn), fieldValue5 = loadLocalesResult(fieldValue26, !fieldValue3), fieldValue6 = fieldValue5.univer, fieldValue7 = fieldValue5.univerAPI, fieldValue8 = null, fieldValue9 = null, fieldValue10 = null, fieldValue11 = null, loopCursor.prev = 11, fieldValue8 = createWorkbookResult(fieldValue6, fieldValue7, fieldValue2), fieldValue12 = spreadsheetFormulaEngine.buildSheetExportRows(itemIndex, itemIndex2), fieldValue13 = fieldValue8.getActiveSheet(), fieldValue14 = fieldValue.overlayContainer || fieldValue26, fieldValue15 = function (this: DynamicValue, anchorValue?: DynamicValue) {
            var resolveSheetCellAtAnchorValue: DynamicValue = spreadsheetFormulaEngine.resolveSheetCellAtAnchor(itemIndex, anchorValue, itemIndex2, fieldValue2);
            if (!resolveSheetCellAtAnchorValue) return anchorValue;
            var memberValue: DynamicValue = fieldValue2.sheets[resolveSheetCellAtAnchorValue.sheetId];
            return mergeRecords(mergeRecords({}, anchorValue), {}, {
              sheetId: resolveSheetCellAtAnchorValue.sheetId,
              anchor: mergeRecords(mergeRecords({}, anchorValue.anchor), {}, {
                freeform: true,
                left: resolveSheetCellAtAnchorValue.left + Number(memberValue.rowHeader && memberValue.rowHeader.width || 46),
                top: resolveSheetCellAtAnchorValue.top + Number(memberValue.columnHeader && memberValue.columnHeader.height || 20),
                row: resolveSheetCellAtAnchorValue.row,
                column: resolveSheetCellAtAnchorValue.column,
                width: resolveSheetCellAtAnchorValue.width,
                height: resolveSheetCellAtAnchorValue.height
              })
            });
          }, fieldValue16 = (Array.isArray(itemIndex.charts) ? cloneValue2(itemIndex.charts) : []).map(fieldValue15), fieldValue17 = (Array.isArray(itemIndex.images) ? cloneValue2(itemIndex.images) : []).map(fieldValue15), fieldValue18 = function (this: DynamicValue) {
            return fieldValue8.getActiveSheet() || fieldValue13;
          }, fieldValue19 = function (this: DynamicValue) {
            var computedValue: DynamicValue = fieldValue18();
            return computedValue && "function" == typeof computedValue.getSheetId ? computedValue.getSheetId() : "";
          }, fieldValue20 = function (this: DynamicValue, filterValue?: DynamicValue) {
            return filterValue.filter(function (this: DynamicValue, entryItem?: DynamicValue) {
              return !entryItem.sheetId || entryItem.sheetId === fieldValue19();
            });
          }, fieldValueSource = function (this: DynamicValue, fieldValue?: DynamicValue) {
            return resolveValue5({
              anchor: fieldValue
            }, fieldValue18(), fieldValue26, fieldValue14, resolveValue4(fieldValue26), fieldValue2);
          }, fieldValue21 = function (this: DynamicValue, leftValue?: DynamicValue) {
            var computedValue: DynamicValue = createResult4(fieldValue18()),
              computedValue2: DynamicValue = createResult3(fieldValue14, resolveValue4(fieldValue26));
            return {
              left: leftValue.left - computedValue.x + computedValue2.left,
              top: leftValue.top - computedValue.y + computedValue2.top,
              width: leftValue.width,
              height: leftValue.height
            };
          }, fieldValue9 = chartRenderer.renderChartInstance(fieldValue14, fieldValue20(fieldValue16), itemIndex2, {
            fields: itemIndex.bindings && itemIndex.bindings.fields || [],
            observeContainer: fieldValue26,
            getAnchorRect: fieldValueSource,
            getFreeformRect: fieldValue21
          }), fieldValue10 = addEventListenerResult(fieldValue14, fieldValue20(fieldValue17), {
            observeContainer: fieldValue26,
            getAnchorRect: fieldValueSource,
            getFreeformRect: fieldValue21
          }), fieldValueTarget = fieldValue19(), (fieldValue11 = "undefined" == typeof MutationObserver ? null : new MutationObserver(function (this: DynamicValue) {
            var computedValue: DynamicValue = fieldValue19();
            computedValue !== fieldValueTarget && (fieldValueTarget = computedValue, fieldValue9.update(fieldValue20(fieldValue16), itemIndex2, itemIndex.bindings && itemIndex.bindings.fields || []), fieldValue10.update(fieldValue20(fieldValue17)));
          })) && fieldValue11.observe(fieldValue26, {
            childList: true,
            subtree: true
          }), fieldValue12.length && fieldValue12.forEach(function (this: DynamicValue, entryItem?: DynamicValue) {
            var selectedValue: DynamicValue = "function" == typeof fieldValue8.getSheetBySheetId ? fieldValue8.getSheetBySheetId(entryItem.sheetId) : fieldValue13;
            selectedValue && selectedValue.getRange(entryItem.row, entryItem.column).setValue(entryItem.cellData);
          }), loopCursor.next = 32, resolveValue7(fieldValue7, fieldValue8, fieldValue4);
        case 32:
          return loopCursor.next = 34, resolveValue8(fieldValue7, fieldValue4);
        case 34:
          if ("function" == typeof fieldValue8.setEditable && fieldValue8.setEditable(fieldValue3), !(fieldValue22 = "function" == typeof fieldValue8.getWorkbookPermission ? fieldValue8.getWorkbookPermission() : null) || !fieldValue3 || "function" != typeof fieldValue22.setEditable) {
            loopCursor.next = 47;
            break;
          }
          return loopCursor.prev = 37, loopCursor.next = 40, fieldValue22.setEditable();
        case 40:
          loopCursor.next = 45;
          break;
        case 42:
          loopCursor.prev = 42;
          loopCursor.t0 = loopCursor.catch(37);
          fieldValue4("[Univer] failed to enable runtime layout editing:", loopCursor.t0);
        case 45:
          loopCursor.next = 56;
          break;
        case 47:
          if (!fieldValue22 || "function" != typeof fieldValue22.setReadOnly) {
            loopCursor.next = 56;
            break;
          }
          return loopCursor.prev = 48, loopCursor.next = 51, fieldValue22.setReadOnly();
        case 51:
          loopCursor.next = 56;
          break;
        case 53:
          loopCursor.prev = 53;
          loopCursor.t1 = loopCursor.catch(48);
          fieldValue4("[Univer] failed to apply viewer permission:", loopCursor.t1);
        case 56:
          return fieldValue23 = false, fieldValue24 = null, fieldValue25 = function (this: DynamicValue) {
            fieldValue23 || (fieldValue9.resize(), fieldValue10.resize());
          }, "undefined" != typeof window && (window.addEventListener("resize", fieldValue25), "function" == typeof window.requestAnimationFrame && (fieldValue24 = window.requestAnimationFrame(fieldValue25))), loopCursor.abrupt("return", {
            getWorkbook: function (this: DynamicValue) {
              return fieldValue8;
            },
            getChartImages: function (this: DynamicValue) {
              return fieldValue9.getImages();
            },
            getImages: function (this: DynamicValue) {
              return cloneValue2(fieldValue17);
            },
            destroy: function (this: DynamicValue) {
              if (!fieldValue23) {
                fieldValue23 = true;
                null !== fieldValue24 && window.cancelAnimationFrame(fieldValue24);
                "undefined" != typeof window && window.removeEventListener("resize", fieldValue25);
                fieldValue11 && fieldValue11.disconnect();
                fieldValue9.destroy();
                fieldValue10.destroy();
                var getIdValue: DynamicValue = fieldValue8.getId();
                getIdValue && fieldValue7.disposeUnit(getIdValue);
                fieldValue6.dispose();
              }
            }
          });
        case 63:
          throw loopCursor.prev = 63, loopCursor.t2 = loopCursor.catch(11), fieldValue9 && fieldValue9.destroy(), fieldValue10 && fieldValue10.destroy(), fieldValue11 && fieldValue11.disconnect(), fieldValue8 && "function" == typeof fieldValue8.getId && (fieldValueEntry = fieldValue8.getId()) && fieldValue7.disposeUnit(fieldValueEntry), fieldValue6.dispose(), loopCursor.t2;
        case 71:
        case "end":
          return loopCursor.stop();
      }
    }, resolveValue, null, [[11, 63], [37, 42], [48, 53]]);
  })), extendsHelperResult.apply(this, arguments);
};
export default univerReportEditorModule;
export { createReportEditor };
export { createReportPreview };