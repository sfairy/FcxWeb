import type { DynamicValue } from "@/types/dynamic";
import { mergeRecords } from "@/utils/common/collection"; // Recovered webpack module 2e97 from chunk-113db975.
// Extracted shared module 2e97
import { toArray } from "@/utils/common/collection";
import * as echarts from "echarts";
var widthRecord: DynamicValue = {
    width: 560,
    height: 300
  },
  lineRecord: DynamicValue = {
    line: "折线图",
    bar: "柱状图",
    pie: "饼图",
    scatter: "散点图"
  };
function cloneValue(itemValue?: DynamicValue) {
  return itemValue ? JSON.parse(JSON.stringify(itemValue)) : itemValue;
}
function isFiniteResult(fieldValue2?: DynamicValue, fieldValue?: DynamicValue) {
  var numericValue: DynamicValue = Number(fieldValue2);
  return Number.isFinite(numericValue) ? numericValue : fieldValue;
}
function isFiniteResult2(entryValue?: DynamicValue) {
  if (null == entryValue || "" === entryValue || "boolean" == typeof entryValue) return null;
  var numericValue: DynamicValue = Number(entryValue);
  return Number.isFinite(numericValue) ? numericValue : null;
}
function resolveValue(dataValue?: DynamicValue, optionValue?: DynamicValue) {
  var findValue: DynamicValue = (optionValue || []).find(function (entryItem?: DynamicValue) {
    return entryItem && entryItem.name === dataValue;
  });
  return findValue ? findValue.label || findValue.name : dataValue;
}
function isArrayResult(filterValue?: DynamicValue) {
  return Array.isArray(filterValue) ? filterValue.filter(Boolean) : [];
}
function functionResult(mapValue?: DynamicValue, inputValue?: DynamicValue) {
  return mapValue.map(function (entryItem?: DynamicValue, itemIndex?: DynamicValue) {
    var selectedValue: DynamicValue = inputValue ? entryItem[inputValue] : void 0;
    return function (resultValue?: DynamicValue) {
      return null == resultValue ? "" : String(resultValue);
    }(null == selectedValue || "" === selectedValue ? entryItem._groupKey || itemIndex + 1 : selectedValue);
  });
}
function keysResult(valueFieldsValue?: DynamicValue, someValue?: DynamicValue, cellValue?: DynamicValue) {
  var endpointMap: DynamicValue = Array.isArray(valueFieldsValue.valueFields) ? valueFieldsValue.valueFields.filter(Boolean) : [];
  if (endpointMap.length) return endpointMap;
  var findValue: DynamicValue = (cellValue || []).find(function (entryItem?: DynamicValue) {
    return entryItem && someValue.some(function (entryItem?: DynamicValue) {
      return null !== isFiniteResult2(entryItem[entryItem.name]);
    });
  });
  if (findValue) return [findValue.name];
  var findValue2: DynamicValue = toArray(new Set(someValue.flatMap(function (rowValue?: DynamicValue) {
    return Object.keys(rowValue);
  }))).find(function (entryItem?: DynamicValue) {
    return !entryItem.startsWith("_") && someValue.some(function (entryItem?: DynamicValue) {
      return null !== isFiniteResult2(entryItem[entryItem]);
    });
  });
  return findValue2 ? [findValue2] : [];
}
function createResult(recordItem?: DynamicValue, mapValue?: DynamicValue, payloadValue?: DynamicValue) {
  return keysResult(recordItem, mapValue, payloadValue).map(function (entryItem?: DynamicValue) {
    return {
      name: resolveValue(entryItem, payloadValue),
      type: "bar" === recordItem.type ? "bar" : "scatter" === recordItem.type ? "scatter" : "line",
      smooth: "line" === recordItem.type,
      showSymbol: "scatter" === recordItem.type,
      label: recordItem.showLabels ? {
        show: true
      } : void 0,
      data: mapValue.map(function (entryItem?: DynamicValue) {
        return isFiniteResult2(entryItem[entryItem]);
      })
    };
  });
}
function buildChartRenderOptions(...args: DynamicValue[]) {
  var selectedValue: DynamicValue = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {},
    selectedValue2: DynamicValue = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : [],
    computedValue: DynamicValue = isArrayResult(arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : []),
    computedValue2: DynamicValue = functionResult(computedValue, selectedValue.categoryField || "recordTime"),
    computedValue3: DynamicValue = keysResult(selectedValue, computedValue, selectedValue2),
    animationRecord: DynamicValue = {
      animation: false,
      title: {
        text: selectedValue.title || "".concat(lineRecord[selectedValue.type] || "图表"),
        left: "center",
        top: 8,
        textStyle: {
          fontSize: 14,
          fontWeight: 600
        }
      },
      grid: {
        left: 48,
        right: 20,
        top: 48,
        bottom: 42,
        containLabel: true
      },
      tooltip: {
        trigger: "pie" === selectedValue.type ? "item" : "axis"
      },
      legend: computedValue3.length > 1 ? {
        type: "scroll",
        bottom: 4
      } : void 0,
      graphic: computedValue.length ? void 0 : {
        type: "text",
        left: "center",
        top: "middle",
        style: {
          text: "暂无数据",
          fill: "#8c8c8c",
          fontSize: 14
        }
      }
    };
  if ("pie" === selectedValue.type) {
    var memberValue: DynamicValue = computedValue3[0];
    return mergeRecords(mergeRecords({}, animationRecord), {}, {
      series: [{
        type: "pie",
        radius: ["35%", "68%"],
        center: ["50%", "55%"],
        data: computedValue.map(function (entryItem?: DynamicValue, itemIndex?: DynamicValue) {
          return {
            name: computedValue2[itemIndex],
            value: isFiniteResult2(entryItem[memberValue])
          };
        }).filter(function (entryItem?: DynamicValue) {
          return null !== entryItem.value;
        }),
        label: {
          show: false !== selectedValue.showLabels,
          formatter: "{b}: {c}"
        }
      }]
    });
  }
  return mergeRecords(mergeRecords({}, animationRecord), {}, {
    xAxis: {
      type: "category",
      data: computedValue2,
      axisLabel: {
        hideOverlap: true
      }
    },
    yAxis: {
      type: "value"
    },
    series: createResult(selectedValue, computedValue, selectedValue2)
  });
}
function extendsHelperResult(recordData?: DynamicValue, fieldValue?: DynamicValue) {
  var selectedValue: DynamicValue = ["line", "bar", "pie", "scatter"].includes(recordData && recordData.type) ? recordData.type : "line",
    selectedValue2: DynamicValue = recordData && recordData.anchor ? recordData.anchor : {};
  return mergeRecords(mergeRecords({}, cloneValue(recordData || {})), {}, {
    id: recordData && recordData.id ? recordData.id : "chart-".concat(String(Date.now()), "-").concat(fieldValue),
    type: selectedValue,
    title: recordData && recordData.title ? recordData.title : "".concat(lineRecord[selectedValue], " ").concat(fieldValue + 1),
    categoryField: recordData && recordData.categoryField ? recordData.categoryField : "recordTime",
    valueFields: Array.isArray(recordData && recordData.valueFields) ? recordData.valueFields : [],
    showLabels: Boolean(recordData && recordData.showLabels),
    anchor: {
      row: Math.max(isFiniteResult(selectedValue2.row, 4), 0),
      column: Math.max(isFiniteResult(selectedValue2.column, 0), 0),
      rowSpan: Math.max(isFiniteResult(selectedValue2.rowSpan, 10), 1),
      columnSpan: Math.max(isFiniteResult(selectedValue2.columnSpan, 5), 1),
      freeform: Boolean(selectedValue2.freeform),
      left: isFiniteResult(selectedValue2.left, 16),
      top: isFiniteResult(selectedValue2.top, 16),
      width: Math.max(isFiniteResult(selectedValue2.width, widthRecord.width), 160),
      height: Math.max(isFiniteResult(selectedValue2.height, widthRecord.height), 120)
    }
  });
}
function createResult2(anchorValue?: DynamicValue, getFreeformRectValue?: DynamicValue, fieldValue?: DynamicValue) {
  var selectedValue: DynamicValue = anchorValue && anchorValue.anchor ? anchorValue.anchor : {};
  if (selectedValue.freeform) return "function" == typeof getFreeformRectValue.getFreeformRect ? getFreeformRectValue.getFreeformRect(selectedValue) : {
    left: isFiniteResult(selectedValue.left, 16),
    top: isFiniteResult(selectedValue.top, 16),
    width: Math.max(isFiniteResult(selectedValue.width, widthRecord.width), 160),
    height: Math.max(isFiniteResult(selectedValue.height, widthRecord.height), 120)
  };
  if ("function" == typeof getFreeformRectValue.getAnchorRect) try {
    var getAnchorRectValue: DynamicValue = getFreeformRectValue.getAnchorRect(anchorValue.anchor);
    if (getAnchorRectValue && Number.isFinite(Number(getAnchorRectValue.left)) && Number.isFinite(Number(getAnchorRectValue.top))) return {
      left: Number(getAnchorRectValue.left),
      top: Number(getAnchorRectValue.top),
      width: Math.max(Number(getAnchorRectValue.width) || 0, 160),
      height: Math.max(Number(getAnchorRectValue.height) || 0, 120)
    };
  } catch (localValue: DynamicValue) {}
  var selectedValue2: DynamicValue = anchorValue.anchor || {};
  return {
    left: isFiniteResult(selectedValue2.left, 16),
    top: isFiniteResult(selectedValue2.top, 16),
    width: isFiniteResult(selectedValue2.width, widthRecord.width),
    height: isFiniteResult(selectedValue2.height, widthRecord.height)
  };
}
function resolveValue2(rectValue?: DynamicValue, leftValue?: DynamicValue) {
  rectValue.rect && ["left", "top", "width", "height"].every(function (entryItem?: DynamicValue) {
    return rectValue.rect[entryItem] === leftValue[entryItem];
  }) || (rectValue.rect = mergeRecords({}, leftValue), rectValue.element.style.left = "".concat(leftValue.left, "px"), rectValue.element.style.top = "".concat(leftValue.top, "px"), rectValue.element.style.width = "".concat(leftValue.width, "px"), rectValue.element.style.height = "".concat(leftValue.height, "px"), rectValue.instance.resize({
    width: Math.max(Number(leftValue.width) || widthRecord.width, 160),
    height: Math.max(Number(leftValue.height) || widthRecord.height, 120)
  }));
}
function renderChartInstance(styleValue?: DynamicValue, ...args: DynamicValue[]) {
  var selectedValue: DynamicValue = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : [],
    selectedValue2: DynamicValue = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : [],
    selectedValue3: DynamicValue = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : {};
  if (!styleValue || "undefined" == typeof document) return {
    update: function () {},
    resize: function () {},
    getImages: function () {
      return [];
    },
    destroy: function () {}
  };
  var positionValue: DynamicValue = styleValue.style.position;
  positionValue && "static" !== positionValue || (styleValue.style.position = "relative");
  var createElementValue: DynamicValue = document.createElement("div");
  createElementValue.className = "report-chart-overlay-layer";
  createElementValue.style.position = "absolute";
  createElementValue.style.inset = "0";
  createElementValue.style.zIndex = "100000";
  createElementValue.style.overflow = "visible";
  createElementValue.style.pointerEvents = "none";
  styleValue.appendChild(createElementValue);
  var itemList: DynamicValue[] = [],
    secondaryUuidList: DynamicValue = [],
    aiProviders: DynamicValue = [],
    aiEmbeddingProviders: DynamicValue = [],
    literalValue: DynamicValue = null,
    literalValue2: DynamicValue = null,
    textPayload: DynamicValue = "",
    flagValue: DynamicValue = false,
    literalValue3: DynamicValue = null,
    handleAction: DynamicValue = function () {
      flagValue || createElementValue.parentNode || styleValue.appendChild(createElementValue);
    },
    handleAction2: DynamicValue = function () {
      flagValue || (handleAction(), itemList.forEach(function (entryItem?: DynamicValue) {
        resolveValue2(entryItem, createResult2(entryItem.chart, selectedValue3));
      }));
    },
    handleAction3: DynamicValue = function (interactionValue?: DynamicValue) {
      if (selectedValue3.editable && interactionValue.interaction) {
        var handleAction: DynamicValue = function (event?: DynamicValue, fieldValue?: DynamicValue) {
          literalValue2 && literalValue2();
          event.preventDefault();
          event.stopPropagation();
          var clientXValue: DynamicValue = event.clientX,
            clientYValue: DynamicValue = event.clientY,
            leftRecord: DynamicValue = {
              left: parseFloat(interactionValue.element.style.left) || 0,
              top: parseFloat(interactionValue.element.style.top) || 0,
              width: parseFloat(interactionValue.element.style.width) || widthRecord.width,
              height: parseFloat(interactionValue.element.style.height) || widthRecord.height
            },
            handleAction: DynamicValue = function (eventInfo?: DynamicValue) {
              var computedValue: DynamicValue = eventInfo.clientX - clientXValue,
                computedValue2: DynamicValue = eventInfo.clientY - clientYValue,
                selectedValue: DynamicValue = "move" === fieldValue ? mergeRecords(mergeRecords({}, leftRecord), {}, {
                  left: leftRecord.left + computedValue,
                  top: leftRecord.top + computedValue2
                }) : mergeRecords(mergeRecords({}, leftRecord), {}, {
                  width: Math.max(240, leftRecord.width + computedValue),
                  height: Math.max(160, leftRecord.height + computedValue2)
                });
              void function (chartValue?: DynamicValue, itemIndex?: DynamicValue) {
                var computedValue: DynamicValue = mergeRecords(mergeRecords({}, chartValue.chart), {}, {
                    anchor: mergeRecords(mergeRecords({}, chartValue.chart.anchor || {}), {}, {
                      freeform: true,
                      left: itemIndex.left,
                      top: itemIndex.top,
                      width: itemIndex.width,
                      height: itemIndex.height
                    })
                  }),
                  selectedValue: DynamicValue = "function" == typeof selectedValue3.onChange ? selectedValue3.onChange(cloneValue(computedValue), itemIndex) : computedValue;
                chartValue.chart = extendsHelperResult(selectedValue || computedValue, 0);
                resolveValue2(chartValue, itemIndex);
              }(interactionValue, selectedValue);
            },
            handleAction2: DynamicValue = function () {
              document.removeEventListener("pointermove", handleAction);
              document.removeEventListener("pointerup", handleAction2);
              document.removeEventListener("pointercancel", handleAction2);
              literalValue2 === handleAction2 && (literalValue2 = null);
            };
          document.addEventListener("pointermove", handleAction);
          document.addEventListener("pointerup", handleAction2, {
            once: true
          });
          document.addEventListener("pointercancel", handleAction2, {
            once: true
          });
          literalValue2 = handleAction2;
        };
        interactionValue.element.addEventListener("pointerdown", function (eventPayload?: DynamicValue) {
          eventPayload.target !== interactionValue.interaction.resizeHandle && eventPayload.target !== interactionValue.interaction.deleteButton && handleAction(eventPayload, "move");
        });
        interactionValue.interaction.resizeHandle.addEventListener("pointerdown", function (fieldValue?: DynamicValue) {
          return handleAction(fieldValue, "resize");
        });
      }
    },
    handleAction4: DynamicValue = function () {
      literalValue2 && (literalValue2(), literalValue2 = null);
      itemList.forEach(function (entryItem?: DynamicValue) {
        return entryItem.instance.dispose();
      });
      itemList = [];
      createElementValue.innerHTML = "";
    },
    handleAction5: DynamicValue = function (fieldValue?: DynamicValue) {
      textPayload = fieldValue || "";
      selectedValue3.editable && itemList.forEach(function (entryItem?: DynamicValue) {
        entryItem.element.style.border = entryItem.chart.id === textPayload ? "2px solid #1677ff" : "1px solid #d9dfe8";
      });
    },
    handleAction6: DynamicValue = function () {
      var selectedValue: DynamicValue = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : [],
        selectedValue2: DynamicValue = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : [],
        selectedValue3: DynamicValue = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : [];
      flagValue || (handleAction(), secondaryUuidList = (Array.isArray(selectedValue) ? selectedValue : []).map(extendsHelperResult), aiProviders = isArrayResult(selectedValue2), aiEmbeddingProviders = Array.isArray(selectedValue3) ? selectedValue3 : [], handleAction4(), itemList = secondaryUuidList.map(function (entryItem?: DynamicValue) {
        return function (appendChildValue?: DynamicValue, recordItem?: DynamicValue, itemIndex?: DynamicValue, itemIndex2?: DynamicValue, itemIndex3?: DynamicValue, itemIndex4?: DynamicValue, itemIndex5?: DynamicValue, itemIndex6?: DynamicValue, itemIndex7?: DynamicValue) {
          var createElementValue: DynamicValue = document.createElement("div");
          createElementValue.className = "report-chart-overlay-item";
          createElementValue.dataset.chartId = recordItem.id;
          createElementValue.style.position = "absolute";
          createElementValue.style.boxSizing = "border-box";
          createElementValue.style.left = "".concat(itemIndex3.left, "px");
          createElementValue.style.top = "".concat(itemIndex3.top, "px");
          createElementValue.style.width = "".concat(itemIndex3.width, "px");
          createElementValue.style.height = "".concat(itemIndex3.height, "px");
          createElementValue.style.overflow = "hidden";
          itemIndex4 && (createElementValue.style.background = "#fff", createElementValue.style.border = itemIndex7 ? "2px solid #1677ff" : "1px solid #d9dfe8", createElementValue.style.boxShadow = "0 2px 8px rgba(0, 0, 0, 0.08)");
          appendChildValue.appendChild(createElementValue);
          var initValue: DynamicValue = echarts.init(createElementValue, null, {
            width: Math.max(Number(itemIndex3.width) || widthRecord.width, 160),
            height: Math.max(Number(itemIndex3.height) || widthRecord.height, 120)
          });
          initValue.setOption(buildChartRenderOptions(recordItem, itemIndex, itemIndex2), true);
          var chartRecord: DynamicValue = {
            chart: recordItem,
            element: createElementValue,
            instance: initValue
          };
          if (itemIndex4) {
            createElementValue.style.pointerEvents = "auto";
            createElementValue.style.cursor = "default";
            var createElementValue2: DynamicValue = document.createElement("div");
            createElementValue2.style.position = "absolute";
            createElementValue2.style.zIndex = "2";
            createElementValue2.style.top = "0";
            createElementValue2.style.left = "0";
            createElementValue2.style.right = "0";
            createElementValue2.style.height = "28px";
            createElementValue2.style.display = "flex";
            createElementValue2.style.alignItems = "center";
            createElementValue2.style.padding = "0 8px";
            createElementValue2.style.boxSizing = "border-box";
            createElementValue2.style.background = "rgba(255, 255, 255, 0.94)";
            createElementValue2.style.borderBottom = "1px solid #e6eaf0";
            createElementValue2.style.color = "#52606d";
            createElementValue2.style.fontSize = "12px";
            createElementValue2.style.cursor = "move";
            createElementValue2.style.userSelect = "none";
            createElementValue2.textContent = recordItem.title || "图表";
            createElementValue.appendChild(createElementValue2);
            var createElementValue3: DynamicValue = document.createElement("button");
            createElementValue3.type = "button";
            createElementValue3.title = "删除图表";
            createElementValue3.textContent = "×";
            createElementValue3.style.position = "absolute";
            createElementValue3.style.zIndex = "4";
            createElementValue3.style.top = "3px";
            createElementValue3.style.right = "5px";
            createElementValue3.style.width = "22px";
            createElementValue3.style.height = "22px";
            createElementValue3.style.padding = "0";
            createElementValue3.style.border = "0";
            createElementValue3.style.borderRadius = "3px";
            createElementValue3.style.background = "transparent";
            createElementValue3.style.color = "#8c8c8c";
            createElementValue3.style.fontSize = "18px";
            createElementValue3.style.lineHeight = "20px";
            createElementValue3.style.cursor = "pointer";
            createElementValue3.style.userSelect = "none";
            createElementValue3.addEventListener("mouseenter", function () {
              createElementValue3.style.color = "#ff4d4f";
              createElementValue3.style.background = "#fff1f0";
            });
            createElementValue3.addEventListener("mouseleave", function () {
              createElementValue3.style.color = "#8c8c8c";
              createElementValue3.style.background = "transparent";
            });
            createElementValue3.addEventListener("pointerdown", function (eventData?: DynamicValue) {
              eventData.preventDefault();
              eventData.stopPropagation();
              "function" == typeof itemIndex5 && itemIndex5(chartRecord.chart);
            });
            createElementValue.appendChild(createElementValue3);
            var createElementValue4: DynamicValue = document.createElement("div");
            createElementValue4.style.position = "absolute";
            createElementValue4.style.zIndex = "3";
            createElementValue4.style.right = "1px";
            createElementValue4.style.bottom = "1px";
            createElementValue4.style.width = "16px";
            createElementValue4.style.height = "16px";
            createElementValue4.style.background = "linear-gradient(135deg, transparent 48%, #1677ff 49%, #1677ff 58%, transparent 59%), linear-gradient(135deg, transparent 63%, #1677ff 64%, #1677ff 73%, transparent 74%)";
            createElementValue4.style.cursor = "nwse-resize";
            createElementValue4.style.userSelect = "none";
            createElementValue.appendChild(createElementValue4);
            chartRecord.interaction = {
              toolbar: createElementValue2,
              resizeHandle: createElementValue4,
              deleteButton: createElementValue3
            };
          }
          return createElementValue.addEventListener("pointerdown", function () {
            itemIndex4 && "function" == typeof itemIndex6 && itemIndex6(chartRecord.chart);
          }, true), chartRecord;
        }(createElementValue, entryItem, aiProviders, aiEmbeddingProviders, createResult2(entryItem, selectedValue3), selectedValue3.editable, selectedValue3.onRemove, function (recordInfo?: DynamicValue) {
          textPayload = recordInfo.id;
          handleAction5(textPayload);
          "function" == typeof selectedValue3.onSelect && selectedValue3.onSelect(cloneValue(recordInfo));
        }, textPayload === entryItem.id);
      }), itemList.forEach(handleAction3), handleAction2(), "undefined" != typeof window && "function" == typeof window.requestAnimationFrame && (null !== literalValue3 && window.cancelAnimationFrame(literalValue3), literalValue3 = window.requestAnimationFrame(function () {
        literalValue3 = null;
        handleAction2();
      })), handleAction5(textPayload));
    },
    handleAction7: DynamicValue = function () {
      handleAction2();
    },
    handleAction8: DynamicValue = function () {
      "undefined" != typeof window && "function" == typeof window.requestAnimationFrame ? null === literalValue3 && (literalValue3 = window.requestAnimationFrame(function () {
        literalValue3 = null;
        handleAction2();
      })) : handleAction2();
    };
  window.addEventListener("resize", handleAction7);
  styleValue.addEventListener("scroll", handleAction8, true);
  var selectedValue4: DynamicValue = selectedValue3.observeContainer || styleValue;
  return "undefined" != typeof MutationObserver && selectedValue4 && (literalValue = new MutationObserver(function () {
    itemList.length && !createElementValue.parentNode && styleValue.appendChild(createElementValue);
    itemList.length && handleAction2();
  })).observe(selectedValue4, {
    childList: true,
    subtree: true
  }), handleAction6(selectedValue, selectedValue2, selectedValue3.fields), {
    update: handleAction6,
    resize: handleAction2,
    select: function (fieldValue?: DynamicValue) {
      handleAction5(fieldValue);
      var findValue: DynamicValue = itemList.find(function (entryItem?: DynamicValue) {
        return entryItem.chart.id === fieldValue;
      });
      findValue && "function" == typeof selectedValue3.onSelect && selectedValue3.onSelect(cloneValue(findValue.chart));
    },
    clearSelection: function () {
      handleAction5("");
      "function" == typeof selectedValue3.onSelect && selectedValue3.onSelect(null);
    },
    getImages: function () {
      return handleAction(), itemList.map(function (entryItem?: DynamicValue) {
        return {
          chart: cloneValue(entryItem.chart),
          sheetId: entryItem.chart && entryItem.chart.sheetId ? entryItem.chart.sheetId : "",
          dataUrl: entryItem.instance.getDataURL({
            type: "png",
            pixelRatio: 2,
            backgroundColor: "#fff"
          })
        };
      });
    },
    destroy: function () {
      flagValue || (flagValue = true, null !== literalValue3 && window.cancelAnimationFrame(literalValue3), window.removeEventListener("resize", handleAction7), styleValue.removeEventListener("scroll", handleAction8, true), literalValue && literalValue.disconnect(), handleAction4(), createElementValue.remove(), positionValue && "static" !== positionValue || (styleValue.style.position = positionValue));
    }
  };
}
export { buildChartRenderOptions };
export { renderChartInstance };