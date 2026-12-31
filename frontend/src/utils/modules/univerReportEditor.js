// Recovered webpack module 447a from chunk-2d0c0e80.
// Extracted shared module 447a
import * as regeneratorRuntime from "@/utils/runtime/regeneratorRuntime";
import typeofValue from "@babel/runtime/helpers/esm/typeof";
import * as asyncToGenerator from "@/utils/runtime/asyncToGenerator";
import extendsHelper from "@babel/runtime/helpers/esm/extends";
import objectSpread from "@babel/runtime/helpers/esm/objectSpread2";
import { createUniver } from "@univerjs/presets";
import { UniverSheetsCorePreset } from "@univerjs/preset-sheets-core";
import univerZhCNLocale from "@univerjs/preset-sheets-core/locales/zh-CN";
import * as formulaParser from "@/utils/modules/formulaParser";
import * as chartRenderer from "@/utils/modules/chartRenderer";
import * as spreadsheetFormulaEngine from "@/utils/modules/spreadsheetFormulaEngine";
import * as spreadsheetFormulaFunctions from "@/utils/modules/spreadsheetFormulaFunctions";
import * as reportBindingUtils from "@/utils/modules/reportBindingUtils";
var univerReportEditorModule = {
  createReportEditor: createReportEditor2,
  createReportPreview: createReportPreview2
};
var widthRecord = {
  width: 320,
  height: 180
};
function cloneValue(itemValue) {
  return itemValue ? JSON.parse(JSON.stringify(itemValue)) : itemValue;
}
function isFiniteResult(currentValue, fieldValue) {
  var numericValue = Number(currentValue);
  return Number.isFinite(numericValue) ? numericValue : fieldValue;
}
function createResult(anchorValue, getFreeformRectValue) {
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
function resolveValue(rectValue, leftValue) {
  rectValue.rect && ["left", "top", "width", "height"].every(function (item) {
    return rectValue.rect[item] === leftValue[item];
  }) || (rectValue.rect = extendsHelper({}, leftValue), rectValue.element.style.left = "".concat(leftValue.left, "px"), rectValue.element.style.top = "".concat(leftValue.top, "px"), rectValue.element.style.width = "".concat(leftValue.width, "px"), rectValue.element.style.height = "".concat(leftValue.height, "px"));
}
function addEventListenerResult(styleValue) {
  var selectedValue2 = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : [],
    selectedValue3 = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
  if (!styleValue || "undefined" == typeof document) return {
    update: function () {},
    resize: function () {},
    destroy: function () {}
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
  var itemList = [],
    literalValue = null,
    literalValue2 = null,
    flagValue = false,
    literalValue3 = null,
    handleAction = function (event, elementValue, entryValue) {
      literalValue && literalValue();
      event.preventDefault();
      event.stopPropagation();
      var clientXValue = event.clientX,
        clientYValue = event.clientY,
        leftRecord = {
          left: parseFloat(elementValue.element.style.left) || 0,
          top: parseFloat(elementValue.element.style.top) || 0,
          width: parseFloat(elementValue.element.style.width) || widthRecord.width,
          height: parseFloat(elementValue.element.style.height) || widthRecord.height
        },
        handleAction6 = function (eventInfo) {
          var computedValue = eventInfo.clientX - clientXValue,
            computedValue2 = eventInfo.clientY - clientYValue,
            selectedValue5 = "move" === entryValue ? extendsHelper(extendsHelper({}, leftRecord), {}, {
              left: leftRecord.left + computedValue,
              top: leftRecord.top + computedValue2
            }) : extendsHelper(extendsHelper({}, leftRecord), {}, {
              width: Math.max(80, leftRecord.width + computedValue),
              height: Math.max(80, leftRecord.height + computedValue2)
            });
          !function (imageValue, itemIndex) {
            var computedValue3 = extendsHelper(extendsHelper({}, imageValue.image), {}, {
              anchor: extendsHelper(extendsHelper({}, imageValue.image.anchor), {}, {
                freeform: true,
                left: itemIndex.left,
                top: itemIndex.top,
                width: itemIndex.width,
                height: itemIndex.height
              })
            });
            imageValue.image = "function" == typeof selectedValue3.onChange && selectedValue3.onChange(cloneValue(computedValue3), itemIndex) || computedValue3;
            resolveValue(imageValue, itemIndex);
          }(elementValue, selectedValue5);
        },
        handleAction7 = function () {
          document.removeEventListener("pointermove", handleAction6);
          document.removeEventListener("pointerup", handleAction7);
          document.removeEventListener("pointercancel", handleAction7);
          literalValue === handleAction7 && (literalValue = null);
        };
      document.addEventListener("pointermove", handleAction6);
      document.addEventListener("pointerup", handleAction7, {
        once: true
      });
      document.addEventListener("pointercancel", handleAction7, {
        once: true
      });
      literalValue = handleAction7;
    },
    handleAction2 = function () {
      literalValue && literalValue();
      itemList = [];
      createElementValue.innerHTML = "";
    },
    handleAction3 = function () {
      flagValue || (createElementValue.parentNode || styleValue.appendChild(createElementValue), itemList.forEach(function (item2) {
        return resolveValue(item2, createResult(item2.image, selectedValue3));
      }));
    },
    handleAction4 = function (dataValue) {
      flagValue || (handleAction2(), itemList = (Array.isArray(dataValue) ? dataValue : []).filter(function (item3) {
        return item3 && item3.dataUrl;
      }).map(function (item4, itemIndex2) {
        return function (record, itemIndex3) {
          var selectedValue6 = record && record.anchor ? record.anchor : {};
          return extendsHelper(extendsHelper({}, cloneValue(record || {})), {}, {
            id: record && record.id ? record.id : "image-".concat(Date.now(), "-").concat(itemIndex3),
            dataUrl: record && record.dataUrl ? record.dataUrl : "",
            name: record && record.name ? record.name : "图片 ".concat(itemIndex3 + 1),
            anchor: {
              row: Math.max(isFiniteResult(selectedValue6.row, 4), 0),
              column: Math.max(isFiniteResult(selectedValue6.column, 0), 0),
              rowSpan: Math.max(isFiniteResult(selectedValue6.rowSpan, 6), 1),
              columnSpan: Math.max(isFiniteResult(selectedValue6.columnSpan, 4), 1),
              freeform: Boolean(selectedValue6.freeform),
              left: isFiniteResult(selectedValue6.left, 16),
              top: isFiniteResult(selectedValue6.top, 16),
              width: Math.max(isFiniteResult(selectedValue6.width, widthRecord.width), 80),
              height: Math.max(isFiniteResult(selectedValue6.height, widthRecord.height), 80)
            }
          });
        }(item4, itemIndex2);
      }).map(function (item5) {
        return function (appendChildValue, recordData, itemIndex4, itemIndex5, itemIndex6) {
          var createElementValue2 = document.createElement("div");
          createElementValue2.className = "report-image-overlay-item";
          createElementValue2.dataset.imageId = recordData.id;
          createElementValue2.style.position = "absolute";
          createElementValue2.style.boxSizing = "border-box";
          createElementValue2.style.left = "".concat(itemIndex4.left, "px");
          createElementValue2.style.top = "".concat(itemIndex4.top, "px");
          createElementValue2.style.width = "".concat(itemIndex4.width, "px");
          createElementValue2.style.height = "".concat(itemIndex4.height, "px");
          createElementValue2.style.overflow = "hidden";
          itemIndex5 && (createElementValue2.style.background = "#fff", createElementValue2.style.border = "1px solid #bcc8d0", createElementValue2.style.boxShadow = "0 2px 8px rgba(0, 0, 0, 0.08)");
          var createElementValue3 = document.createElement("img");
          createElementValue3.src = recordData.dataUrl;
          createElementValue3.alt = recordData.name || "报表图片";
          createElementValue3.draggable = false;
          createElementValue3.style.display = "block";
          createElementValue3.style.width = "100%";
          createElementValue3.style.height = "100%";
          createElementValue3.style.objectFit = "contain";
          createElementValue2.appendChild(createElementValue3);
          var imageRecord = {
            image: recordData,
            element: createElementValue2
          };
          if (itemIndex5) {
            createElementValue2.style.pointerEvents = "auto";
            var createElementValue4 = document.createElement("div");
            createElementValue4.textContent = recordData.name || "图片";
            createElementValue4.style.position = "absolute";
            createElementValue4.style.zIndex = "2";
            createElementValue4.style.top = "0";
            createElementValue4.style.left = "0";
            createElementValue4.style.right = "0";
            createElementValue4.style.height = "25px";
            createElementValue4.style.padding = "0 28px 0 7px";
            createElementValue4.style.boxSizing = "border-box";
            createElementValue4.style.overflow = "hidden";
            createElementValue4.style.background = "rgba(255, 255, 255, 0.92)";
            createElementValue4.style.borderBottom = "1px solid #e6eaf0";
            createElementValue4.style.color = "#52606d";
            createElementValue4.style.fontSize = "11px";
            createElementValue4.style.lineHeight = "25px";
            createElementValue4.style.cursor = "move";
            createElementValue4.style.userSelect = "none";
            createElementValue2.appendChild(createElementValue4);
            var createElementValue5 = document.createElement("button");
            createElementValue5.type = "button";
            createElementValue5.title = "删除图片";
            createElementValue5.textContent = "×";
            createElementValue5.style.position = "absolute";
            createElementValue5.style.zIndex = "4";
            createElementValue5.style.top = "1px";
            createElementValue5.style.right = "3px";
            createElementValue5.style.width = "21px";
            createElementValue5.style.height = "21px";
            createElementValue5.style.padding = "0";
            createElementValue5.style.border = "0";
            createElementValue5.style.background = "transparent";
            createElementValue5.style.color = "#8c8c8c";
            createElementValue5.style.fontSize = "17px";
            createElementValue5.style.cursor = "pointer";
            createElementValue5.addEventListener("pointerdown", function (eventPayload) {
              eventPayload.preventDefault();
              eventPayload.stopPropagation();
              itemIndex6.onRemove && itemIndex6.onRemove(imageRecord.image);
            });
            createElementValue2.appendChild(createElementValue5);
            var createElementValue6 = document.createElement("div");
            createElementValue6.style.position = "absolute";
            createElementValue6.style.zIndex = "3";
            createElementValue6.style.right = "1px";
            createElementValue6.style.bottom = "1px";
            createElementValue6.style.width = "15px";
            createElementValue6.style.height = "15px";
            createElementValue6.style.background = "linear-gradient(135deg, transparent 48%, #1677ff 49%, #1677ff 58%, transparent 59%), linear-gradient(135deg, transparent 63%, #1677ff 64%, #1677ff 73%, transparent 74%)";
            createElementValue6.style.cursor = "nwse-resize";
            createElementValue6.style.userSelect = "none";
            createElementValue2.appendChild(createElementValue6);
            imageRecord.interaction = {
              toolbar: createElementValue4,
              resizeHandle: createElementValue6,
              removeButton: createElementValue5
            };
          }
          return createElementValue2.addEventListener("pointerdown", function (eventData) {
            itemIndex6.onSelect && itemIndex6.onSelect(imageRecord.image);
            itemIndex5 && eventData.target !== imageRecord.interaction.removeButton && eventData.target !== imageRecord.interaction.resizeHandle && itemIndex6.beginMove(eventData, imageRecord);
          }), itemIndex5 && imageRecord.interaction.resizeHandle.addEventListener("pointerdown", function (optionValue) {
            return itemIndex6.beginResize(optionValue, imageRecord);
          }), appendChildValue.appendChild(createElementValue2), imageRecord;
        }(createElementValue, item5, createResult(item5, selectedValue3), selectedValue3.editable, {
          beginMove: function (inputValue, resultValue) {
            return handleAction(inputValue, resultValue, "move");
          },
          beginResize: function (cellValue, rowValue) {
            return handleAction(cellValue, rowValue, "resize");
          },
          onSelect: selectedValue3.onSelect,
          onRemove: function (payloadValue) {
            selectedValue3.onRemove && selectedValue3.onRemove(payloadValue);
          }
        });
      }), handleAction3());
    },
    handleAction5 = function () {
      null === literalValue3 && (literalValue3 = window.requestAnimationFrame(function () {
        literalValue3 = null;
        handleAction3();
      }));
    };
  window.addEventListener("resize", handleAction5);
  styleValue.addEventListener("scroll", handleAction5, true);
  var selectedValue4 = selectedValue3.observeContainer || styleValue;
  return "undefined" != typeof MutationObserver && (literalValue2 = new MutationObserver(handleAction3)).observe(selectedValue4, {
    childList: true,
    subtree: true
  }), handleAction4(selectedValue2), {
    update: handleAction4,
    resize: handleAction3,
    destroy: function () {
      flagValue || (flagValue = true, null !== literalValue3 && window.cancelAnimationFrame(literalValue3), window.removeEventListener("resize", handleAction5), styleValue.removeEventListener("scroll", handleAction5, true), literalValue2 && literalValue2.disconnect(), handleAction2(), createElementValue.remove(), positionValue && "static" !== positionValue || (styleValue.style.position = positionValue));
    }
  };
}
var textValue = "1.0.2",
  textValue2 = "report";
function cloneValue2(valueA) {
  return valueA ? JSON.parse(JSON.stringify(valueA)) : valueA;
}
function resolveValue2(toUpperCaseValue) {
  if ("string" != typeof toUpperCaseValue || !/^[A-Za-z]{1,3}$/.test(toUpperCaseValue)) return -1;
  for (var normalizedText = toUpperCaseValue.toUpperCase(), numericValue2 = 0, numericValue3 = 0; numericValue3 < normalizedText.length; numericValue3++) numericValue2 = 26 * numericValue2 + (normalizedText.charCodeAt(numericValue3) - 64);
  return numericValue2 - 1;
}
function resolveValue3(trimValue) {
  if ("string" != typeof trimValue) return null;
  var matchValue = trimValue.trim().toUpperCase().match(/^\$?([A-Z]{1,3})\$?(\d{1,7})$/);
  if (!matchValue) return null;
  var computedValue4 = resolveValue2(matchValue[1]),
    computedValue5 = Number(matchValue[2]) - 1;
  return computedValue4 < 0 || !Number.isFinite(computedValue5) || computedValue5 < 0 ? null : {
    row: computedValue5,
    column: computedValue4
  };
}
function createResult2(editorValue, valueB, valueC) {
  return editorValue && "univer" === editorValue.editor && editorValue.workbook && editorValue.workbook.sheets ? cloneValue2(editorValue.workbook) : function (valueD, itemIndex7) {
    var selectedValue7 = Array.isArray(itemIndex7) && itemIndex7.length ? itemIndex7 : [{
        name: "dataValue",
        label: "数据值",
        type: "number"
      }],
      maxValue = Math.max(selectedValue7.length, 8),
      resultRecord = {
        0: {
          0: {
            v: valueD || "未命名报表"
          }
        },
        1: selectedValue7.reduce(function (accumulator, currentItem, currentItem2) {
          return accumulator[currentItem2] = {
            v: currentItem.label || currentItem.name
          }, accumulator;
        }, {}),
        2: selectedValue7.reduce(function (accumulator2, currentItem3, currentItem4) {
          return accumulator2[currentItem4] = {
            v: "{{".concat(currentItem3.name, "}}")
          }, accumulator2;
        }, {})
      };
    return {
      id: "report-".concat(Date.now()),
      name: valueD || "自定义报表",
      appVersion: textValue,
      locale: "zhCN",
      styles: {},
      sheetOrder: [textValue2],
      sheets: objectSpread({}, textValue2, {
        id: textValue2,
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
  }(valueB, valueC);
}
function keysResult(getMaxColumnsValue, clientWidthValue, valueE, valueF) {
  if (getMaxColumnsValue && clientWidthValue && "function" == typeof getMaxColumnsValue.getMaxColumns && "function" == typeof getMaxColumnsValue.getColumnWidth && "function" == typeof getMaxColumnsValue.setColumnWidth) {
    var clientWidthValue2 = clientWidthValue.clientWidth,
      computedValue6 = function (sheetOrderValue, itemIndex8) {
        var selectedValue9 = sheetOrderValue && Array.isArray(sheetOrderValue.sheetOrder) && sheetOrderValue.sheetOrder.length ? sheetOrderValue.sheetOrder[0] : sheetOrderValue && sheetOrderValue.sheets ? Object.keys(sheetOrderValue.sheets)[0] : null,
          selectedValue10 = selectedValue9 && sheetOrderValue.sheets ? sheetOrderValue.sheets[selectedValue9] : null;
        if (!selectedValue10) return itemIndex8;
        var localValue = -1;
        return Object.keys(selectedValue10.cellData || {}).forEach(function (item6) {
          Object.keys(selectedValue10.cellData[item6] || {}).forEach(function (item7) {
            localValue = Math.max(localValue, Number(item7));
          });
        }), (selectedValue10.mergeData || []).forEach(function (item8) {
          localValue = Math.max(localValue, Number(item8.endColumn));
        }), Object.keys(selectedValue10.columnData || {}).forEach(function (item9) {
          localValue = Math.max(localValue, Number(item9));
        }), localValue >= 0 ? localValue + 1 : itemIndex8;
      }(valueE, 0),
      maxValue2 = Math.max(Number(valueF) || 0, computedValue6),
      minValue = Math.min(getMaxColumnsValue.getMaxColumns(), maxValue2 > 0 ? maxValue2 : getMaxColumnsValue.getMaxColumns());
    if (clientWidthValue2 && minValue) {
      var normalizedList = Array.from({
          length: minValue
        }, function (valueG, itemIndex9) {
          var numericValue4 = Number(getMaxColumnsValue.getColumnWidth(itemIndex9));
          return Number.isFinite(numericValue4) && numericValue4 > 0 ? numericValue4 : 120;
        }),
        reduceValue = normalizedList.reduce(function (accumulator3, currentItem5) {
          return accumulator3 + currentItem5;
        }, 0),
        maxValue3 = Math.max(clientWidthValue2 - 52, 0);
      if (reduceValue && maxValue3) {
        var computedValue7 = maxValue3 / reduceValue,
          selectedValue8 = computedValue7 < 1 ? 56 : 72;
        normalizedList.forEach(function (item10, itemIndex10) {
          var minValue2 = Math.min(600, Math.max(selectedValue8, Math.round(item10 * computedValue7)));
          Math.abs(minValue2 - item10) > 1 && getMaxColumnsValue.setColumnWidth(itemIndex10, minValue2);
        });
      }
    }
  }
}
function isArrayResult(valueH, valueJ, valueK, pushValue) {
  if (!valueH || "function" != typeof valueH[valueJ]) return false;
  try {
    return valueH[valueJ](valueK), true;
  } catch (localValue2) {
    return Array.isArray(pushValue) && pushValue.push("".concat(valueJ, ": ").concat(localValue2 && localValue2.message ? localValue2.message : localValue2)), false;
  }
}
function resolveValue4(querySelectorAllValue) {
  return querySelectorAllValue && "function" == typeof querySelectorAllValue.querySelectorAll && Array.from(querySelectorAllValue.querySelectorAll("canvas")).filter(function (item11) {
    return item11 && item11.parentElement;
  }).sort(function (leftItem, leftItem2) {
    var computedValue8 = (leftItem.clientWidth || 0) * (leftItem.clientHeight || 0);
    return (leftItem2.clientWidth || 0) * (leftItem2.clientHeight || 0) - computedValue8;
  })[0] || null;
}
function createResult3(getBoundingClientRectValue, getBoundingClientRectValue2) {
  if (!getBoundingClientRectValue || !getBoundingClientRectValue2 || "function" != typeof getBoundingClientRectValue.getBoundingClientRect || "function" != typeof getBoundingClientRectValue2.getBoundingClientRect) return {
    left: 0,
    top: 0
  };
  var getBoundingClientRectValue3 = getBoundingClientRectValue.getBoundingClientRect(),
    getBoundingClientRectValue4 = getBoundingClientRectValue2.getBoundingClientRect();
  return {
    left: getBoundingClientRectValue4.left - getBoundingClientRectValue3.left,
    top: getBoundingClientRectValue4.top - getBoundingClientRectValue3.top
  };
}
function isFiniteResult2(valueL, valueM, valueN, valueP) {
  if (!valueL || "function" != typeof valueL[valueM]) return valueP;
  try {
    var numericValue5 = Number(valueL[valueM](valueN));
    return Number.isFinite(numericValue5) && numericValue5 > 0 ? numericValue5 : valueP;
  } catch (localValue3) {
    return valueP;
  }
}
function createResult4(getScrollStateValue) {
  if (!getScrollStateValue || "function" != typeof getScrollStateValue.getScrollState) return {
    x: 0,
    y: 0
  };
  try {
    var selectedValue11 = getScrollStateValue.getScrollState() || {};
    return {
      x: Number(selectedValue11.offsetX) || 0,
      y: Number(selectedValue11.offsetY) || 0
    };
  } catch (localValue4) {
    return {
      x: 0,
      y: 0
    };
  }
}
function createResult5(anchorValue2, valueQ, valueR, valueS, valueT, valueU) {
  var selectedValue12 = anchorValue2 && anchorValue2.anchor ? anchorValue2.anchor : {},
    maxValue4 = Math.max(Number(selectedValue12.row) || 0, 0),
    maxValue5 = Math.max(Number(selectedValue12.column) || 0, 0),
    maxValue6 = Math.max(Number(selectedValue12.rowSpan) || 10, 1),
    maxValue7 = Math.max(Number(selectedValue12.columnSpan) || 5, 1),
    handleAction8 = function (valueV) {
      return isFiniteResult2(valueQ, "getColumnWidth", valueV, 120);
    },
    handleAction9 = function (valueW) {
      return isFiniteResult2(valueQ, "getRowHeight", valueW, 28);
    },
    reduceValue2 = Array.from({
      length: maxValue5
    }, function (valueX, itemIndex11) {
      return handleAction8(itemIndex11);
    }).reduce(function (accumulator4, currentItem6) {
      return accumulator4 + currentItem6;
    }, 0),
    reduceValue3 = Array.from({
      length: maxValue4
    }, function (valueY, itemIndex12) {
      return handleAction9(itemIndex12);
    }).reduce(function (accumulator5, currentItem7) {
      return accumulator5 + currentItem7;
    }, 0),
    reduceValue4 = Array.from({
      length: maxValue7
    }, function (valueZ, itemIndex13) {
      return handleAction8(maxValue5 + itemIndex13);
    }).reduce(function (accumulator6, currentItem8) {
      return accumulator6 + currentItem8;
    }, 0),
    reduceValue5 = Array.from({
      length: maxValue6
    }, function (valueAA, itemIndex14) {
      return handleAction9(maxValue4 + itemIndex14);
    }).reduce(function (accumulator7, currentItem9) {
      return accumulator7 + currentItem9;
    }, 0),
    computedValue9 = createResult3(valueS || valueR, valueT || resolveValue4(valueR)),
    computedValue10 = createResult4(valueQ),
    computedValue11 = function (sheetOrderValue2) {
      var selectedValue13 = sheetOrderValue2 && Array.isArray(sheetOrderValue2.sheetOrder) && sheetOrderValue2.sheetOrder.length ? sheetOrderValue2.sheetOrder[0] : sheetOrderValue2 && sheetOrderValue2.sheets ? Object.keys(sheetOrderValue2.sheets)[0] : null,
        selectedValue14 = selectedValue13 && sheetOrderValue2 && sheetOrderValue2.sheets ? sheetOrderValue2.sheets[selectedValue13] : null;
      return {
        rowHeaderWidth: Math.max(Number(selectedValue14 && selectedValue14.rowHeader && selectedValue14.rowHeader.width) || 46, 0),
        columnHeaderHeight: Math.max(Number(selectedValue14 && selectedValue14.columnHeader && selectedValue14.columnHeader.height) || 20, 0)
      };
    }(valueU);
  return {
    left: reduceValue2 - computedValue10.x + computedValue9.left + computedValue11.rowHeaderWidth,
    top: reduceValue3 - computedValue10.y + computedValue9.top + computedValue11.columnHeaderHeight,
    width: Math.max(reduceValue4, Number(selectedValue12.width) || 160),
    height: Math.max(reduceValue5, Number(selectedValue12.height) || 120)
  };
}
function resolveValue5(valueAB, valueAC, valueAD, valueAE, valueAF, valueAG) {
  return createResult5(valueAB, valueAC, valueAD, valueAE, valueAF, valueAG);
}
function resolveValue6(getActiveRangeValue) {
  if (!getActiveRangeValue) return null;
  var selectedValue15 = "function" == typeof getActiveRangeValue.getActiveRange ? getActiveRangeValue.getActiveRange() : null,
    selectedValue16 = selectedValue15 && "function" == typeof selectedValue15.getRange ? selectedValue15.getRange() : null;
  if (selectedValue16 && Number.isFinite(Number(selectedValue16.startRow)) && Number.isFinite(Number(selectedValue16.startColumn))) return selectedValue16;
  var selectedValue17 = "function" == typeof getActiveRangeValue.getActiveCell ? getActiveRangeValue.getActiveCell() : null,
    selectedValue18 = selectedValue17 && "function" == typeof selectedValue17.getRange ? selectedValue17.getRange() : null;
  return selectedValue18 && Number.isFinite(Number(selectedValue18.startRow)) && Number.isFinite(Number(selectedValue18.startColumn)) ? selectedValue18 : null;
}
function createWorkbookResult(createUniverSheetValue, createWorkbookValue, recordItem) {
  if (createWorkbookValue && "function" == typeof createWorkbookValue.createWorkbook) return createWorkbookValue.createWorkbook(recordItem);
  if (createWorkbookValue && "function" == typeof createWorkbookValue.createUniverSheet) return createWorkbookValue.createUniverSheet(recordItem);
  if (createUniverSheetValue && "function" == typeof createUniverSheetValue.createUniverSheet) {
    if (createUniverSheetValue.createUniverSheet(recordItem), createWorkbookValue && "function" == typeof createWorkbookValue.getWorkbook) return createWorkbookValue.getWorkbook(recordItem.id);
    if (createWorkbookValue && "function" == typeof createWorkbookValue.getUniverSheet) return createWorkbookValue.getUniverSheet(recordItem.id);
  }
  throw new Error("Univer Sheets facade is not available. Check the Univer facade aliases.");
}
function loadLocalesResult(valueAH, valueAJ) {
  var computedValue12 = createUniver({
      locale: "zhCN",
      presets: [UniverSheetsCorePreset({
        container: valueAH,
        header: !valueAJ,
        toolbar: !valueAJ,
        footer: !valueAJ,
        formulaBar: !valueAJ,
        formula: {
          initialFormulaComputing: 0
        }
      })]
    }),
    univerValue = computedValue12.univer,
    univerAPIValue = computedValue12.univerAPI;
  return univerAPIValue.loadLocales("zhCN", univerZhCNLocale), univerAPIValue.setLocale("zhCN"), {
    univer: univerValue,
    univerAPI: univerAPIValue
  };
}
function formattedText(valueAK) {
  return "function" == typeof valueAK ? valueAK : function (valueAL, valueAM) {};
}
function resolveValue7(valueAN, valueAP) {
  return aResult.apply(this, arguments);
}
function aResult() {
  return aResult = asyncToGenerator.a(regeneratorRuntime.a().mark(function resolveValue9(executeCommandValue, itemIndex15) {
    var localValue5,
      localValue6 = arguments;
    return regeneratorRuntime.a().wrap(function (prevValue) {
      for (;;) switch (prevValue.prev = prevValue.next) {
        case 0:
          if (localValue5 = localValue6.length > 2 && void 0 !== localValue6[2] ? localValue6[2] : function () {}, executeCommandValue && "function" == typeof executeCommandValue.executeCommand && itemIndex15 && "function" == typeof itemIndex15.getId) {
            prevValue.next = 3;
            break;
          }
          return prevValue.abrupt("return");
        case 3:
          return prevValue.prev = 3, prevValue.next = 6, executeCommandValue.executeCommand("sheet.operation.set-cell-edit-visible", {
            visible: false,
            unitId: itemIndex15.getId()
          });
        case 6:
          prevValue.next = 11;
          break;
        case 8:
          prevValue.prev = 8;
          prevValue.t0 = prevValue.catch(3);
          localValue5("[Univer] failed to commit the active cell edit:", prevValue.t0);
        case 11:
        case "end":
          return prevValue.stop();
      }
    }, resolveValue9, null, [[3, 8]]);
  })), aResult.apply(this, arguments);
}
function resolveValue8(valueAQ) {
  return aResult2.apply(this, arguments);
}
function aResult2() {
  return aResult2 = asyncToGenerator.a(regeneratorRuntime.a().mark(function resolveValue10(getFormulaValue) {
    var localValue7,
      localValue8,
      localValue9 = arguments;
    return regeneratorRuntime.a().wrap(function (prevValue2) {
      for (;;) switch (prevValue2.prev = prevValue2.next) {
        case 0:
          if (localValue7 = localValue9.length > 1 && void 0 !== localValue9[1] ? localValue9[1] : function () {}, (localValue8 = getFormulaValue && "function" == typeof getFormulaValue.getFormula ? getFormulaValue.getFormula() : null) && "function" == typeof localValue8.executeCalculation) {
            prevValue2.next = 4;
            break;
          }
          return prevValue2.abrupt("return");
        case 4:
          if (localValue8.executeCalculation(), "function" != typeof localValue8.onCalculationResultApplied) {
            prevValue2.next = 14;
            break;
          }
          return prevValue2.prev = 6, prevValue2.next = 9, localValue8.onCalculationResultApplied(1500);
        case 9:
          prevValue2.next = 14;
          break;
        case 11:
          prevValue2.prev = 11;
          prevValue2.t0 = prevValue2.catch(6);
          localValue7("[Univer] formula calculation did not finish before snapshot:", prevValue2.t0);
        case 14:
        case "end":
          return prevValue2.stop();
      }
    }, resolveValue10, null, [[6, 11]]);
  })), aResult2.apply(this, arguments);
}
function createReportEditor2(valueAR, editorValue2) {
  var selectedValue19 = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {},
    computedValue13 = formattedText(selectedValue19.onWarn),
    selectedValue20 = Array.isArray(selectedValue19.fields) ? selectedValue19.fields : [],
    selectedValue21 = Array.isArray(selectedValue19.previewRows) ? selectedValue19.previewRows : [],
    computedValue14 = createResult2(editorValue2, selectedValue19.title, selectedValue20),
    computedValue15 = function (editorValue3, itemIndex16) {
      return editorValue3 && "univer" === editorValue3.editor && editorValue3.bindings && Array.isArray(editorValue3.bindings.fields) ? cloneValue2(editorValue3.bindings) : {
        detailRow: 2,
        fields: (itemIndex16 || []).map(function (item12, itemIndex17) {
          return {
            field: item12.name,
            label: item12.label || item12.name,
            column: itemIndex17
          };
        })
      };
    }(editorValue2, selectedValue20),
    numericValue6 = 0,
    localValue10 = !(editorValue2 && "univer" === editorValue2.editor && editorValue2.workbook),
    computedValue16 = loadLocalesResult(valueAR, false),
    univerValue2 = computedValue16.univer,
    univerAPIValue2 = computedValue16.univerAPI,
    computedValue17 = createWorkbookResult(univerValue2, univerAPIValue2, computedValue14);
  localValue10 && function (getActiveSheetValue2, itemIndex18) {
    var getActiveSheetValue3 = getActiveSheetValue2.getActiveSheet();
    if (getActiveSheetValue3) {
      var selectedValue25 = Array.isArray(itemIndex18) && itemIndex18.length ? itemIndex18 : [],
        maxValue8 = Math.max(selectedValue25.length - 1, 0);
      getActiveSheetValue3.getRange(0, 0, 1, maxValue8 + 1).merge();
      getActiveSheetValue3.getRange(0, 0).setFontSize(16).setFontWeight("bold").setHorizontalAlignment("center");
      getActiveSheetValue3.getRange(1, 0, 1, maxValue8 + 1).setFontWeight("bold").setBackgroundColor("#eaf3fb");
      getActiveSheetValue3.getRange(0, 0, 3, maxValue8 + 1).setWrapStrategy("wrap");
      maxValue8 >= 0 && getActiveSheetValue3.setColumnWidths(0, maxValue8 + 1, 150);
      getActiveSheetValue3.setRowHeight(0, 34);
      getActiveSheetValue3.setRowHeight(1, 30);
      getActiveSheetValue3.setRowHeight(2, 30);
    }
  }(computedValue17, selectedValue20);
  spreadsheetFormulaFunctions.syncWorkbookFieldFormulas(computedValue17, computedValue15);
  var getActiveSheetValue = computedValue17.getActiveSheet(),
    localValue11 = (resolveValue4(valueAR), selectedValue19.overlayContainer || valueAR),
    selectedValue22 = Array.isArray(editorValue2 && editorValue2.charts) ? cloneValue2(editorValue2.charts) : [],
    selectedValue23 = Array.isArray(editorValue2 && editorValue2.images) ? cloneValue2(editorValue2.images) : [],
    handleAction10 = function () {
      return computedValue17.getActiveSheet() || getActiveSheetValue;
    },
    handleAction11 = function () {
      var computedValue20 = handleAction10();
      return computedValue20 && "function" == typeof computedValue20.getSheetId ? computedValue20.getSheetId() : "";
    },
    handleAction12 = function (filterValue) {
      return filterValue.filter(function (item13) {
        return !item13.sheetId || item13.sheetId === handleAction11();
      });
    },
    handleAction13 = function (valueAS) {
      return resolveValue5({
        anchor: valueAS
      }, handleAction10(), valueAR, localValue11, resolveValue4(valueAR), computedValue14);
    },
    renderChartInstanceValue = chartRenderer.renderChartInstance(localValue11, handleAction12(selectedValue22), selectedValue21, {
      fields: selectedValue20,
      observeContainer: valueAR,
      editable: true,
      onSelect: selectedValue19.onChartSelect,
      onChange: function (recordInfo) {
        var findIndexValue = selectedValue22.findIndex(function (item14) {
          return item14 && item14.id === recordInfo.id;
        });
        return findIndexValue >= 0 && (selectedValue22[findIndexValue] = cloneValue2(recordInfo)), "function" == typeof selectedValue19.onChartsChange && selectedValue19.onChartsChange(cloneValue2(selectedValue22)), recordInfo;
      },
      onRemove: function (recordEntry) {
        var findIndexValue2 = selectedValue22.findIndex(function (item15) {
          return item15 && item15.id === recordEntry.id;
        });
        findIndexValue2 >= 0 && selectedValue22.splice(findIndexValue2, 1);
        renderChartInstanceValue.update(handleAction12(selectedValue22), selectedValue21, selectedValue20);
        renderChartInstanceValue.clearSelection();
        "function" == typeof selectedValue19.onChartsChange && selectedValue19.onChartsChange(cloneValue2(selectedValue22));
        "function" == typeof selectedValue19.onChartSelect && selectedValue19.onChartSelect(null);
      },
      getAnchorRect: handleAction13
    }),
    computedValue18 = addEventListenerResult(localValue11, handleAction12(selectedValue23), {
      fields: selectedValue20,
      observeContainer: valueAR,
      editable: true,
      getAnchorRect: handleAction13,
      onChange: function (optionRecord) {
        var findIndexValue3 = selectedValue23.findIndex(function (item16) {
          return item16 && item16.id === optionRecord.id;
        });
        return findIndexValue3 >= 0 && (selectedValue23[findIndexValue3] = cloneValue2(optionRecord)), "function" == typeof selectedValue19.onImagesChange && selectedValue19.onImagesChange(cloneValue2(selectedValue23)), optionRecord;
      },
      onRemove: function (currentRecord) {
        var findIndexValue4 = selectedValue23.findIndex(function (item17) {
          return item17 && item17.id === currentRecord.id;
        });
        findIndexValue4 >= 0 && selectedValue23.splice(findIndexValue4, 1);
        computedValue18.update(handleAction12(selectedValue23));
        "function" == typeof selectedValue19.onImagesChange && selectedValue19.onImagesChange(cloneValue2(selectedValue23));
      }
    });
  getActiveSheetValue && getActiveSheetValue.getRange(computedValue15.detailRow, 0).activate();
  var computedValue19 = handleAction11(),
    selectedValue24 = "undefined" == typeof MutationObserver ? null : new MutationObserver(function () {
      var computedValue21 = handleAction11();
      computedValue21 !== computedValue19 && (computedValue19 = computedValue21, renderChartInstanceValue.update(handleAction12(selectedValue22), selectedValue21, selectedValue20), computedValue18.update(handleAction12(selectedValue23)), keysResult(handleAction10(), valueAR, computedValue14, numericValue6));
    });
  selectedValue24 && selectedValue24.observe(valueAR, {
    childList: true,
    subtree: true
  });
  var handleAction14 = function () {
    return keysResult(handleAction10(), valueAR, computedValue14, numericValue6);
  };
  return handleAction14(), "undefined" != typeof window && (window.addEventListener("resize", handleAction14), "function" == typeof window.requestAnimationFrame && window.requestAnimationFrame(handleAction14)), {
    layoutVersion: 2,
    insertField: function (selectedRecord) {
      var getActiveSheetValue4 = computedValue17.getActiveSheet();
      if (getActiveSheetValue4) {
        var getSelectionValue = getActiveSheetValue4.getSelection(),
          selectedValue26 = getSelectionValue && getSelectionValue.getCurrentCell(),
          selectedValue27 = selectedValue26 && Number.isInteger(selectedValue26.actualRow) ? selectedValue26.actualRow : computedValue15.detailRow,
          maxValue9 = Math.max(selectedValue27, computedValue15.detailRow),
          selectedValue28 = selectedValue26 && Number.isInteger(selectedValue26.actualColumn) ? selectedValue26.actualColumn : 0;
        getActiveSheetValue4.getRange(maxValue9, selectedValue28).setValue("{{".concat(selectedRecord.name, "}}")).activate();
        computedValue15.fields.some(function (item18) {
          return item18.field === selectedRecord.name;
        }) || computedValue15.fields.push({
          field: selectedRecord.name,
          label: selectedRecord.label || selectedRecord.name,
          column: selectedValue28
        });
        spreadsheetFormulaFunctions.syncWorkbookFieldFormulas(computedValue17, computedValue15);
      }
    },
    insertFormula: function (valueAT) {
      var getActiveSheetValue5 = computedValue17.getActiveSheet();
      if (getActiveSheetValue5 && valueAT) {
        var getSelectionValue2 = getActiveSheetValue5.getSelection(),
          selectedValue29 = getSelectionValue2 && getSelectionValue2.getCurrentCell(),
          selectedValue30 = selectedValue29 && Number.isInteger(selectedValue29.actualRow) ? selectedValue29.actualRow : computedValue15.detailRow,
          selectedValue31 = selectedValue29 && Number.isInteger(selectedValue29.actualColumn) ? selectedValue29.actualColumn : 0,
          getRangeValue = getActiveSheetValue5.getRange(selectedValue30, selectedValue31);
        "function" == typeof getRangeValue.setFormula ? getRangeValue.setFormula(valueAT) : getRangeValue.setValue(valueAT);
        getRangeValue.activate();
      }
    },
    applyLayout: function () {
      var selectedValue32 = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {},
        getActiveSheetValue6 = computedValue17.getActiveSheet();
      if (!getActiveSheetValue6) return {
        cells: 0,
        merges: 0,
        fields: 0,
        error: "工作表未就绪"
      };
      var literalValue4 = null;
      try {
        literalValue4 = reportBindingUtils.resolveReportBindingLayout(selectedValue32);
      } catch (localValue12) {
        return {
          cells: 0,
          merges: 0,
          fields: 0,
          error: "buildLayoutCells: ".concat(localValue12 && localValue12.message ? localValue12.message : localValue12)
        };
      }
      try {
        var selectedValue33 = "function" == typeof getActiveSheetValue6.getMaxColumns ? Number(getActiveSheetValue6.getMaxColumns()) : 0,
          combinedText = (Number(literalValue4.lastColumn) || 0) + 1;
        selectedValue33 > 0 && combinedText > selectedValue33 && "function" == typeof getActiveSheetValue6.setColumnCount && getActiveSheetValue6.setColumnCount(combinedText);
        var selectedValue34 = "function" == typeof getActiveSheetValue6.getMaxRows ? Number(getActiveSheetValue6.getMaxRows()) : 0,
          combinedText2 = Object.keys(literalValue4.cellData || {}).reduce(function (accumulator8, currentItem10) {
            return Math.max(accumulator8, Number(currentItem10) || 0);
          }, 0) + 1;
        selectedValue34 > 0 && combinedText2 > selectedValue34 && "function" == typeof getActiveSheetValue6.setRowCount && getActiveSheetValue6.setRowCount(combinedText2);
      } catch (localValue13) {}
      !function (getRangeValue3) {
        if (getRangeValue3 && "function" == typeof getRangeValue3.getRange) {
          var numericValue9 = 300,
            numericValue10 = 40;
          try {
            if ("function" == typeof getRangeValue3.getMaxRows) {
              var numericValue11 = Number(getRangeValue3.getMaxRows());
              Number.isFinite(numericValue11) && numericValue11 > 0 && (numericValue9 = Math.min(numericValue11, 400));
            }
            if ("function" == typeof getRangeValue3.getMaxColumns) {
              var numericValue12 = Number(getRangeValue3.getMaxColumns());
              Number.isFinite(numericValue12) && numericValue12 > 0 && (numericValue10 = Math.min(numericValue12, 40));
            }
          } catch (localValue14) {}
          var literalValue5 = null;
          try {
            literalValue5 = getRangeValue3.getRange(0, 0, numericValue9, numericValue10);
          } catch (localValue15) {
            literalValue5 = null;
          }
          var flagValue2 = false;
          try {
            literalValue5 && "function" == typeof literalValue5.clearContent && (literalValue5.clearContent(), flagValue2 = true);
          } catch (localValue16) {}
          try {
            literalValue5 && "function" == typeof literalValue5.clear && (literalValue5.clear(), flagValue2 = true);
          } catch (localValue17) {}
          if (!flagValue2) try {
            for (var minValue3 = Math.min(numericValue9, 120), minValue4 = Math.min(numericValue10, 30), numericValue13 = 0; numericValue13 < minValue3; numericValue13++) for (var numericValue14 = 0; numericValue14 < minValue4; numericValue14++) {
              var getRangeValue4 = getRangeValue3.getRange(numericValue13, numericValue14);
              getRangeValue4 && "function" == typeof getRangeValue4.setValue && getRangeValue4.setValue("");
            }
          } catch (localValue18) {}
        }
      }(getActiveSheetValue6);
      var itemList2 = [],
        textValue3 = "",
        numericValue7 = 0;
      Object.keys(literalValue4.cellData || {}).forEach(function (item19) {
        var numericValue15 = Number(item19);
        Object.keys(literalValue4.cellData[item19] || {}).forEach(function (item20) {
          var item20Value = literalValue4.cellData[item19][item20];
          if (item20Value) {
            var literalValue6 = null;
            try {
              literalValue6 = getActiveSheetValue6.getRange(numericValue15, Number(item20));
            } catch (localValue19) {
              return void (textValue3 || (textValue3 = "getRange(".concat(numericValue15, ",").concat(item20, "): ").concat(localValue19 && localValue19.message ? localValue19.message : localValue19)));
            }
            if (literalValue6) {
              try {
                if ("string" == typeof item20Value.f && item20Value.f) "function" == typeof literalValue6.setFormula ? literalValue6.setFormula(item20Value.f) : literalValue6.setValue(item20Value.f);else {
                  if (void 0 === item20Value.v || null === item20Value.v || "" === item20Value.v) return;
                  literalValue6.setValue(String(item20Value.v));
                }
                numericValue7++;
              } catch (localValue20) {
                return void (textValue3 || (textValue3 = "setValue(".concat(numericValue15, ",").concat(item20, "): ").concat(localValue20 && localValue20.message ? localValue20.message : localValue20)));
              }
              item20Value.bold && isArrayResult(literalValue6, "setFontWeight", "bold", itemList2);
              void 0 !== item20Value.fontSize && isArrayResult(literalValue6, "setFontSize", Number(item20Value.fontSize), itemList2);
              item20Value.fontColor && (isArrayResult(literalValue6, "setFontColor", item20Value.fontColor, itemList2) || isArrayResult(literalValue6, "setForegroundColor", item20Value.fontColor, itemList2));
              var selectedValue35 = item20Value.backgroundColor || (item20Value.header ? "#EAF3FB" : "");
              selectedValue35 && isArrayResult(literalValue6, "setBackgroundColor", selectedValue35, itemList2);
              item20Value.italic && isArrayResult(literalValue6, "setFontStyle", "italic", itemList2);
              var selectedValue36 = void 0 !== item20Value.align ? item20Value.align === 2 ? "center" : item20Value.align === 3 ? "right" : "left" : item20Value.header ? "center" : "";
              selectedValue36 && isArrayResult(literalValue6, "setHorizontalAlignment", selectedValue36, itemList2);
              var selectedValue37 = item20Value.numberFormat || (item20Value.numeric ? "0.00" : "");
              selectedValue37 && (isArrayResult(literalValue6, "setNumberFormat", selectedValue37, itemList2) || isArrayResult(literalValue6, "setNumberFormatString", selectedValue37, itemList2));
            }
          }
        });
      });
      var numericValue8 = 0;
      if ((literalValue4.mergeData || []).forEach(function (item21) {
        try {
          var getRangeValue5 = getActiveSheetValue6.getRange(item21.startRow, item21.startColumn, item21.endRow - item21.startRow + 1, item21.endColumn - item21.startColumn + 1);
          if (getRangeValue5 && "function" == typeof getRangeValue5.merge) {
            try {
              getRangeValue5.merge({
                isForceMerge: true
              });
            } catch (localValue21) {
              getRangeValue5.merge();
            }
            numericValue8++;
          }
        } catch (localValue22) {}
      }), literalValue4.borderInfo && "function" == typeof getActiveSheetValue6.getRange) try {
        var getRangeValue2 = getActiveSheetValue6.getRange(literalValue4.borderInfo.startRow, literalValue4.borderInfo.startColumn, literalValue4.borderInfo.endRow - literalValue4.borderInfo.startRow + 1, literalValue4.borderInfo.endColumn - literalValue4.borderInfo.startColumn + 1);
        getRangeValue2 && "function" == typeof getRangeValue2.setBorder && getRangeValue2.setBorder("thin", "solid", "#d9d9d9");
      } catch (localValue23) {}
      (literalValue4.columnWidths || []).forEach(function (item22, itemIndex19) {
        if ("function" == typeof getActiveSheetValue6.setColumnWidth) try {
          getActiveSheetValue6.setColumnWidth(itemIndex19, Math.min(Math.max(Math.round(Number(item22) || 100), 40), 600));
        } catch (localValue24) {}
      });
      numericValue6 = Number(literalValue4.lastColumn) + 1;
      try {
        keysResult(getActiveSheetValue6, valueAR, computedValue14, numericValue6);
      } catch (localValue25) {}
      computedValue15.detailRow = literalValue4.detailRow;
      computedValue15.fields = (literalValue4.fields || []).map(function (item23) {
        return extendsHelper({}, item23);
      });
      try {
        spreadsheetFormulaFunctions.syncWorkbookFieldFormulas(computedValue17, computedValue15);
      } catch (localValue26) {}
      return {
        cells: numericValue7,
        merges: numericValue8,
        fields: computedValue15.fields.length,
        layout: literalValue4.layout,
        detailRow: literalValue4.detailRow,
        error: textValue3 || (numericValue7 ? "" : itemList2[0] || "")
      };
    },
    applyAICells: function () {
      var selectedValue38 = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {},
        getActiveSheetValue7 = computedValue17.getActiveSheet();
      if (!getActiveSheetValue7) return {
        cells: 0,
        fields: 0
      };
      var selectedValue39 = Array.isArray(selectedValue38.cells) ? selectedValue38.cells : [],
        numericValue16 = 0,
        numericValue17 = 0;
      selectedValue39.forEach(function (item24) {
        if (item24 && "object" === typeofValue(item24)) {
          var computedValue22 = resolveValue3(item24.cell);
          if (computedValue22) {
            var getRangeValue6 = getActiveSheetValue7.getRange(computedValue22.row, computedValue22.column);
            if (getRangeValue6) {
              var selectedValue41 = "string" == typeof item24.formula ? item24.formula.trim() : "";
              if (selectedValue41) "function" == typeof getRangeValue6.setFormula ? getRangeValue6.setFormula(selectedValue41) : getRangeValue6.setValue(selectedValue41);else {
                if (void 0 === item24.value || null === item24.value) return;
                var stringValue = String(item24.value);
                getRangeValue6.setValue(stringValue);
                (stringValue.match(/\{\{[^{}]+\}\}/g) || []).forEach(function (item25) {
                  var normalizedText2 = item25.replace(/[{}]/g, "").trim(),
                    findValue = selectedValue20.find(function (item26) {
                      return item26 && item26.name === normalizedText2;
                    });
                  findValue && !computedValue15.fields.some(function (item27) {
                    return item27.field === normalizedText2;
                  }) && (computedValue15.fields.push({
                    field: normalizedText2,
                    label: findValue.label || normalizedText2,
                    column: computedValue22.column
                  }), numericValue17++);
                });
              }
              numericValue16++;
            }
          }
        }
      });
      var selectedValue40 = selectedValue38.columnWidths && "object" === typeofValue(selectedValue38.columnWidths) ? selectedValue38.columnWidths : {};
      return Object.keys(selectedValue40).forEach(function (item28) {
        var computedValue23 = resolveValue2(item28),
          numericValue18 = Number(selectedValue40[item28]);
        computedValue23 < 0 || !Number.isFinite(numericValue18) || "function" == typeof getActiveSheetValue7.setColumnWidth && getActiveSheetValue7.setColumnWidth(computedValue23, Math.min(Math.max(Math.round(numericValue18), 40), 600));
      }), (Array.isArray(selectedValue38.merges) ? selectedValue38.merges : []).forEach(function (item29) {
        var computedValue24 = function (indexOfValue) {
          if ("string" != typeof indexOfValue || -1 === indexOfValue.indexOf(":")) return null;
          var derivedList = indexOfValue.split(":");
          if (derivedList.length !== 2) return null;
          var computedValue25 = resolveValue3(derivedList[0]),
            computedValue26 = resolveValue3(derivedList[1]);
          return computedValue25 && computedValue26 ? {
            startRow: Math.min(computedValue25.row, computedValue26.row),
            startColumn: Math.min(computedValue25.column, computedValue26.column),
            endRow: Math.max(computedValue25.row, computedValue26.row),
            endColumn: Math.max(computedValue25.column, computedValue26.column)
          } : null;
        }(item29);
        if (computedValue24) {
          var getRangeValue7 = getActiveSheetValue7.getRange(computedValue24.startRow, computedValue24.startColumn, computedValue24.endRow - computedValue24.startRow + 1, computedValue24.endColumn - computedValue24.startColumn + 1);
          if (getRangeValue7 && "function" == typeof getRangeValue7.merge) try {
            getRangeValue7.merge();
          } catch (localValue27) {}
        }
      }), (numericValue16 > 0 || numericValue17 > 0) && spreadsheetFormulaFunctions.syncWorkbookFieldFormulas(computedValue17, computedValue15), {
        cells: numericValue16,
        fields: numericValue17
      };
    },
    freezeRows: function () {
      var getActiveSheetValue8 = computedValue17.getActiveSheet(),
        computedValue27 = resolveValue6(getActiveSheetValue8);
      return !(!getActiveSheetValue8 || !computedValue27 || "function" != typeof getActiveSheetValue8.setFrozenRows) && (getActiveSheetValue8.setFrozenRows(Math.max(Number(computedValue27.endRow) + 1, 1)), true);
    },
    freezeColumns: function () {
      var getActiveSheetValue9 = computedValue17.getActiveSheet(),
        computedValue28 = resolveValue6(getActiveSheetValue9);
      return !(!getActiveSheetValue9 || !computedValue28 || "function" != typeof getActiveSheetValue9.setFrozenColumns) && (getActiveSheetValue9.setFrozenColumns(Math.max(Number(computedValue28.endColumn) + 1, 1)), true);
    },
    cancelFreeze: function () {
      var getActiveSheetValue10 = computedValue17.getActiveSheet();
      return !(!getActiveSheetValue10 || "function" != typeof getActiveSheetValue10.cancelFreeze) && (getActiveSheetValue10.cancelFreeze(), true);
    },
    insertChart: function () {
      var selectedValue42 = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {},
        getActiveSheetValue11 = computedValue17.getActiveSheet(),
        computedValue29 = resolveValue6(getActiveSheetValue11),
        rowRecord = {
          row: computedValue29 && Number.isFinite(Number(computedValue29.startRow)) ? computedValue29.startRow : 4,
          column: computedValue29 && Number.isFinite(Number(computedValue29.startColumn)) ? computedValue29.startColumn : 0,
          rowSpan: Math.max(computedValue29 ? Number(computedValue29.endRow) - Number(computedValue29.startRow) + 1 : 10, 8),
          columnSpan: Math.max(computedValue29 ? Number(computedValue29.endColumn) - Number(computedValue29.startColumn) + 1 : 5, 5)
        },
        computedValue30 = extendsHelper(extendsHelper({}, rowRecord), selectedValue42.anchor || {}),
        computedValue31 = resolveValue5({
          anchor: computedValue30
        }, getActiveSheetValue11, valueAR, localValue11, resolveValue4(valueAR), computedValue14),
        entityRecord = {
          id: selectedValue42.id || "chart-".concat(Date.now(), "-").concat(selectedValue22.length),
          sheetId: getActiveSheetValue11 && "function" == typeof getActiveSheetValue11.getSheetId ? getActiveSheetValue11.getSheetId() : "",
          type: selectedValue42.type || "line",
          title: selectedValue42.title || "报表图表",
          categoryField: selectedValue42.categoryField || "recordTime",
          valueFields: Array.isArray(selectedValue42.valueFields) ? selectedValue42.valueFields : [],
          anchor: extendsHelper(extendsHelper({}, computedValue30), {}, {
            freeform: true,
            left: computedValue31.left,
            top: computedValue31.top,
            width: computedValue31.width,
            height: computedValue31.height
          })
        };
      return selectedValue22.push(entityRecord), renderChartInstanceValue.update(handleAction12(selectedValue22), selectedValue21, selectedValue20), "function" == typeof selectedValue19.onChartsChange && selectedValue19.onChartsChange(cloneValue2(selectedValue22)), cloneValue2(entityRecord);
    },
    updateChart: function (valueAU) {
      var selectedValue43 = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {},
        findIndexValue5 = selectedValue22.findIndex(function (item30) {
          return item30 && item30.id === valueAU;
        });
      return findIndexValue5 < 0 ? null : (selectedValue22[findIndexValue5] = extendsHelper(extendsHelper(extendsHelper({}, selectedValue22[findIndexValue5]), cloneValue2(selectedValue43)), {}, {
        id: valueAU,
        anchor: extendsHelper(extendsHelper({}, selectedValue22[findIndexValue5].anchor), selectedValue43.anchor || {})
      }), renderChartInstanceValue.update(handleAction12(selectedValue22), selectedValue21, selectedValue20), renderChartInstanceValue.select(valueAU), "function" == typeof selectedValue19.onChartsChange && selectedValue19.onChartsChange(cloneValue2(selectedValue22)), cloneValue2(selectedValue22[findIndexValue5]));
    },
    getCharts: function () {
      return cloneValue2(selectedValue22);
    },
    insertImage: function (valueAV) {
      var selectedValue44 = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : "图片";
      if (!valueAV) return null;
      var getActiveSheetValue12 = computedValue17.getActiveSheet(),
        computedValue32 = resolveValue6(getActiveSheetValue12),
        rowRecord2 = {
          row: computedValue32 && Number.isFinite(Number(computedValue32.startRow)) ? computedValue32.startRow : 4,
          column: computedValue32 && Number.isFinite(Number(computedValue32.startColumn)) ? computedValue32.startColumn : 0,
          rowSpan: 6,
          columnSpan: 4
        },
        computedValue33 = resolveValue5({
          anchor: rowRecord2
        }, getActiveSheetValue12, valueAR, localValue11, resolveValue4(valueAR), computedValue14),
        handleAction15 = function (valueAW, valueAX) {
          var entityRecord2 = {
            id: "image-".concat(Date.now(), "-").concat(selectedValue23.length),
            name: selectedValue44,
            dataUrl: valueAV,
            sheetId: getActiveSheetValue12 && "function" == typeof getActiveSheetValue12.getSheetId ? getActiveSheetValue12.getSheetId() : (computedValue14.sheetOrder || [])[0],
            anchor: extendsHelper(extendsHelper({}, rowRecord2), {}, {
              freeform: true,
              left: computedValue33.left,
              top: computedValue33.top,
              width: valueAW,
              height: valueAX
            })
          };
          return selectedValue23.push(entityRecord2), computedValue18.update(handleAction12(selectedValue23)), "function" == typeof selectedValue19.onImagesChange && selectedValue19.onImagesChange(cloneValue2(selectedValue23)), cloneValue2(entityRecord2);
        },
        imageInstance = new window.Image();
      return imageInstance.onload = function () {
        var selectedValue45 = Number(imageInstance.naturalWidth) || 0,
          selectedValue46 = Number(imageInstance.naturalHeight) || 0,
          maxValue10 = Math.max(computedValue33.width, 80),
          selectedValue47 = selectedValue45 > 0 && selectedValue46 > 0 ? Math.max(Math.round(maxValue10 * selectedValue46 / selectedValue45), 80) : Math.max(computedValue33.height, 80);
        handleAction15(maxValue10, selectedValue47);
      }, imageInstance.onerror = function () {
        return handleAction15(Math.max(computedValue33.width, 80), Math.max(computedValue33.height, 80));
      }, imageInstance.src = valueAV, null;
    },
    selectChart: function (valueAY) {
      renderChartInstanceValue.select(valueAY);
    },
    clearChartSelection: function () {
      renderChartInstanceValue.clearSelection();
    },
    setFields: function (valueAZ) {
      selectedValue20 = Array.isArray(valueAZ) ? valueAZ : [];
      spreadsheetFormulaFunctions.syncWorkbookFieldFormulas(computedValue17, computedValue15);
      renderChartInstanceValue.update(handleAction12(selectedValue22), selectedValue21, selectedValue20);
      computedValue18.resize();
    },
    updatePreviewRows: function (valueBA) {
      selectedValue21 = Array.isArray(valueBA) ? valueBA : [];
      renderChartInstanceValue.update(handleAction12(selectedValue22), selectedValue21, selectedValue20);
    },
    save: function () {
      var localValue28 = arguments;
      return asyncToGenerator.a(regeneratorRuntime.a().mark(function resolveValue11() {
        var localValue29, localValue30, localValue31;
        return regeneratorRuntime.a().wrap(function (prevValue3) {
          for (;;) switch (prevValue3.prev = prevValue3.next) {
            case 0:
              return localValue29 = localValue28.length > 0 && void 0 !== localValue28[0] ? localValue28[0] : {}, prevValue3.next = 3, resolveValue7(univerAPIValue2, computedValue17, computedValue13);
            case 3:
              return prevValue3.next = 5, resolveValue8(univerAPIValue2, computedValue13);
            case 5:
              return localValue30 = computedValue17.save(), localValue29.title && (localValue30.name = localValue29.title), spreadsheetFormulaFunctions.normalizeWorkbookFormulaRows(localValue30, computedValue15), formulaParser.createWorkbookReferenceResolver(localValue30, formulaParser.createFieldDisplayResolver(selectedValue21, computedValue15.detailRow, {
                identityFields: [(localValue29.datasetOptions || {}).externalDataColumn]
              })), localValue31 = spreadsheetFormulaEngine.resolveCellFieldDetail(localValue30, editorValue2, extendsHelper(extendsHelper({}, computedValue15), {}, {
                dataset: localValue29.dataset || computedValue15.dataset,
                fields: computedValue15.fields
              })), prevValue3.abrupt("return", {
                version: 3,
                editor: "univer",
                dataset: localValue29.dataset || editorValue2.dataset || "history",
                datasetOptions: localValue29.datasetOptions || editorValue2.datasetOptions || {
                  range: "last24h"
                },
                parameters: localValue29.parameters || editorValue2.parameters || [],
                print: localValue29.print || editorValue2.print || {},
                runtime: localValue29.runtime || editorValue2.runtime || {},
                bindings: localValue31,
                charts: cloneValue2(selectedValue22),
                images: cloneValue2(selectedValue23),
                workbook: localValue30
              });
            case 11:
            case "end":
              return prevValue3.stop();
          }
        }, resolveValue11);
      }))();
    },
    destroy: function () {
      "undefined" != typeof window && window.removeEventListener("resize", handleAction14);
      selectedValue24 && selectedValue24.disconnect();
      renderChartInstanceValue.destroy();
      computedValue18.destroy();
      var getIdValue = computedValue17.getId();
      getIdValue && univerAPIValue2.disposeUnit(getIdValue);
      univerValue2.dispose();
    },
    getWorkbook: function () {
      return computedValue17;
    },
    getColumnName: function (valueBB) {
      return function (valueBC) {
        for (var textValue4 = "", combinedText3 = valueBC + 1; combinedText3 > 0;) {
          var computedValue34 = (combinedText3 - 1) % 26;
          textValue4 = String.fromCharCode(65 + computedValue34) + textValue4;
          combinedText3 = Math.floor((combinedText3 - 1) / 26);
        }
        return textValue4;
      }(valueBB);
    }
  };
}
function createReportPreview2(valueBD, valueBE, valueBF) {
  return extendsHelperResult.apply(this, arguments);
}
function extendsHelperResult() {
  return extendsHelperResult = asyncToGenerator.a(regeneratorRuntime.a().mark(function resolveValue12(valueBG, itemIndex20, itemIndex21) {
    var localValue32,
      localValue33,
      localValue34,
      localValue35,
      localValue36,
      localValue37,
      localValue38,
      localValue39,
      localValue40,
      localValue41,
      localValue42,
      localValue43,
      localValue44,
      localValue45,
      localValue46,
      localValue47,
      localValue48,
      localValue49,
      localValue50,
      localValue51,
      localValue52,
      localValue53,
      localValue54,
      localValue55,
      localValue56,
      localValue57,
      localValue58,
      localValue59,
      localValue60 = arguments;
    return regeneratorRuntime.a().wrap(function (prevValue4) {
      for (;;) switch (prevValue4.prev = prevValue4.next) {
        case 0:
          if (localValue32 = localValue60.length > 3 && void 0 !== localValue60[3] ? localValue60[3] : {}, localValue33 = spreadsheetFormulaEngine.buildSheetRenderState(itemIndex20, itemIndex21)) {
            prevValue4.next = 4;
            break;
          }
          throw new Error("Univer workbook snapshot is empty.");
        case 4:
          return localValue34 = Boolean(localValue32.editable), localValue35 = formattedText(localValue32.onWarn), localValue36 = loadLocalesResult(valueBG, !localValue34), localValue37 = localValue36.univer, localValue38 = localValue36.univerAPI, localValue39 = null, localValue40 = null, localValue41 = null, localValue42 = null, prevValue4.prev = 11, localValue39 = createWorkbookResult(localValue37, localValue38, localValue33), localValue43 = spreadsheetFormulaEngine.buildSheetExportRows(itemIndex20, itemIndex21), localValue44 = localValue39.getActiveSheet(), localValue45 = localValue32.overlayContainer || valueBG, localValue46 = function (anchorValue3) {
            var resolveSheetCellAtAnchorValue = spreadsheetFormulaEngine.resolveSheetCellAtAnchor(itemIndex20, anchorValue3, itemIndex21, localValue33);
            if (!resolveSheetCellAtAnchorValue) return anchorValue3;
            var memberValue = localValue33.sheets[resolveSheetCellAtAnchorValue.sheetId];
            return extendsHelper(extendsHelper({}, anchorValue3), {}, {
              sheetId: resolveSheetCellAtAnchorValue.sheetId,
              anchor: extendsHelper(extendsHelper({}, anchorValue3.anchor), {}, {
                freeform: true,
                left: resolveSheetCellAtAnchorValue.left + Number(memberValue.rowHeader && memberValue.rowHeader.width || 46),
                top: resolveSheetCellAtAnchorValue.top + Number(memberValue.columnHeader && memberValue.columnHeader.height || 20),
                row: resolveSheetCellAtAnchorValue.row,
                column: resolveSheetCellAtAnchorValue.column,
                width: resolveSheetCellAtAnchorValue.width,
                height: resolveSheetCellAtAnchorValue.height
              })
            });
          }, localValue47 = (Array.isArray(itemIndex20.charts) ? cloneValue2(itemIndex20.charts) : []).map(localValue46), localValue48 = (Array.isArray(itemIndex20.images) ? cloneValue2(itemIndex20.images) : []).map(localValue46), localValue49 = function () {
            return localValue39.getActiveSheet() || localValue44;
          }, localValue50 = function () {
            var computedValue35 = localValue49();
            return computedValue35 && "function" == typeof computedValue35.getSheetId ? computedValue35.getSheetId() : "";
          }, localValue51 = function (filterValue2) {
            return filterValue2.filter(function (item31) {
              return !item31.sheetId || item31.sheetId === localValue50();
            });
          }, localValue52 = function (valueBH) {
            return resolveValue5({
              anchor: valueBH
            }, localValue49(), valueBG, localValue45, resolveValue4(valueBG), localValue33);
          }, localValue53 = function (leftValue2) {
            var computedValue36 = createResult4(localValue49()),
              computedValue37 = createResult3(localValue45, resolveValue4(valueBG));
            return {
              left: leftValue2.left - computedValue36.x + computedValue37.left,
              top: leftValue2.top - computedValue36.y + computedValue37.top,
              width: leftValue2.width,
              height: leftValue2.height
            };
          }, localValue40 = chartRenderer.renderChartInstance(localValue45, localValue51(localValue47), itemIndex21, {
            fields: itemIndex20.bindings && itemIndex20.bindings.fields || [],
            observeContainer: valueBG,
            getAnchorRect: localValue52,
            getFreeformRect: localValue53
          }), localValue41 = addEventListenerResult(localValue45, localValue51(localValue48), {
            observeContainer: valueBG,
            getAnchorRect: localValue52,
            getFreeformRect: localValue53
          }), localValue54 = localValue50(), (localValue42 = "undefined" == typeof MutationObserver ? null : new MutationObserver(function () {
            var computedValue38 = localValue50();
            computedValue38 !== localValue54 && (localValue54 = computedValue38, localValue40.update(localValue51(localValue47), itemIndex21, itemIndex20.bindings && itemIndex20.bindings.fields || []), localValue41.update(localValue51(localValue48)));
          })) && localValue42.observe(valueBG, {
            childList: true,
            subtree: true
          }), localValue43.length && localValue43.forEach(function (item32) {
            var selectedValue48 = "function" == typeof localValue39.getSheetBySheetId ? localValue39.getSheetBySheetId(item32.sheetId) : localValue44;
            selectedValue48 && selectedValue48.getRange(item32.row, item32.column).setValue(item32.cellData);
          }), prevValue4.next = 32, resolveValue7(localValue38, localValue39, localValue35);
        case 32:
          return prevValue4.next = 34, resolveValue8(localValue38, localValue35);
        case 34:
          if ("function" == typeof localValue39.setEditable && localValue39.setEditable(localValue34), !(localValue55 = "function" == typeof localValue39.getWorkbookPermission ? localValue39.getWorkbookPermission() : null) || !localValue34 || "function" != typeof localValue55.setEditable) {
            prevValue4.next = 47;
            break;
          }
          return prevValue4.prev = 37, prevValue4.next = 40, localValue55.setEditable();
        case 40:
          prevValue4.next = 45;
          break;
        case 42:
          prevValue4.prev = 42;
          prevValue4.t0 = prevValue4.catch(37);
          localValue35("[Univer] failed to enable runtime layout editing:", prevValue4.t0);
        case 45:
          prevValue4.next = 56;
          break;
        case 47:
          if (!localValue55 || "function" != typeof localValue55.setReadOnly) {
            prevValue4.next = 56;
            break;
          }
          return prevValue4.prev = 48, prevValue4.next = 51, localValue55.setReadOnly();
        case 51:
          prevValue4.next = 56;
          break;
        case 53:
          prevValue4.prev = 53;
          prevValue4.t1 = prevValue4.catch(48);
          localValue35("[Univer] failed to apply viewer permission:", prevValue4.t1);
        case 56:
          return localValue56 = false, localValue57 = null, localValue58 = function () {
            localValue56 || (localValue40.resize(), localValue41.resize());
          }, "undefined" != typeof window && (window.addEventListener("resize", localValue58), "function" == typeof window.requestAnimationFrame && (localValue57 = window.requestAnimationFrame(localValue58))), prevValue4.abrupt("return", {
            getWorkbook: function () {
              return localValue39;
            },
            getChartImages: function () {
              return localValue40.getImages();
            },
            getImages: function () {
              return cloneValue2(localValue48);
            },
            destroy: function () {
              if (!localValue56) {
                localValue56 = true;
                null !== localValue57 && window.cancelAnimationFrame(localValue57);
                "undefined" != typeof window && window.removeEventListener("resize", localValue58);
                localValue42 && localValue42.disconnect();
                localValue40.destroy();
                localValue41.destroy();
                var getIdValue2 = localValue39.getId();
                getIdValue2 && localValue38.disposeUnit(getIdValue2);
                localValue37.dispose();
              }
            }
          });
        case 63:
          throw prevValue4.prev = 63, prevValue4.t2 = prevValue4.catch(11), localValue40 && localValue40.destroy(), localValue41 && localValue41.destroy(), localValue42 && localValue42.disconnect(), localValue39 && "function" == typeof localValue39.getId && (localValue59 = localValue39.getId()) && localValue38.disposeUnit(localValue59), localValue37.dispose(), prevValue4.t2;
        case 71:
        case "end":
          return prevValue4.stop();
      }
    }, resolveValue12, null, [[11, 63], [37, 42], [48, 53]]);
  })), extendsHelperResult.apply(this, arguments);
}
export default univerReportEditorModule;
export { createReportEditor2 as createReportEditor };
export { createReportPreview2 as createReportPreview };