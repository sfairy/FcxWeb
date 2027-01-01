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
function isFiniteResult(currentFieldValue?: DynamicValue, fieldValue?: DynamicValue) {
  var numericValue: DynamicValue = Number(currentFieldValue);
  return Number.isFinite(numericValue) ? numericValue : fieldValue;
}
function isFiniteResultSecondary(entryValue?: DynamicValue) {
  if (null == entryValue || "" === entryValue || "boolean" == typeof entryValue) return null;
  var numericValueSecondary: DynamicValue = Number(entryValue);
  return Number.isFinite(numericValueSecondary) ? numericValueSecondary : null;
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
  return mapValue.map(function (entryItemSecondary?: DynamicValue, itemIndex?: DynamicValue) {
    var selectedValue: DynamicValue = inputValue ? entryItemSecondary[inputValue] : void 0;
    return function (resultValue?: DynamicValue) {
      return null == resultValue ? "" : String(resultValue);
    }(null == selectedValue || "" === selectedValue ? entryItemSecondary._groupKey || itemIndex + 1 : selectedValue);
  });
}
function keysResult(valueFieldsValue?: DynamicValue, someValue?: DynamicValue, cellValue?: DynamicValue) {
  var selectedValueSecondary: DynamicValue = Array.isArray(valueFieldsValue.valueFields) ? valueFieldsValue.valueFields.filter(Boolean) : [];
  if (selectedValueSecondary.length) return selectedValueSecondary;
  var findValueSecondary: DynamicValue = (cellValue || []).find(function (entryItemTertiary?: DynamicValue) {
    return entryItemTertiary && someValue.some(function (entryItemQuaternary?: DynamicValue) {
      return null !== isFiniteResultSecondary(entryItemQuaternary[entryItemTertiary.name]);
    });
  });
  if (findValueSecondary) return [findValueSecondary.name];
  var findValueTertiary: DynamicValue = toArray(new Set(someValue.flatMap(function (rowValue?: DynamicValue) {
    return Object.keys(rowValue);
  }))).find(function (entryItemQuinary?: DynamicValue) {
    return !entryItemQuinary.startsWith("_") && someValue.some(function (entryItemSenary?: DynamicValue) {
      return null !== isFiniteResultSecondary(entryItemSenary[entryItemQuinary]);
    });
  });
  return findValueTertiary ? [findValueTertiary] : [];
}
function createResult(recordItemSecondary?: DynamicValue, mapValueSecondary?: DynamicValue, payloadValue?: DynamicValue) {
  return keysResult(recordItemSecondary, mapValueSecondary, payloadValue).map(function (entryItemSeptenary?: DynamicValue) {
    return {
      name: resolveValue(entryItemSeptenary, payloadValue),
      type: "bar" === recordItemSecondary.type ? "bar" : "scatter" === recordItemSecondary.type ? "scatter" : "line",
      smooth: "line" === recordItemSecondary.type,
      showSymbol: "scatter" === recordItemSecondary.type,
      label: recordItemSecondary.showLabels ? {
        show: true
      } : void 0,
      data: mapValueSecondary.map(function (entryItemOctonary?: DynamicValue) {
        return isFiniteResultSecondary(entryItemOctonary[entryItemSeptenary]);
      })
    };
  });
}
function buildChartRenderOptions(..._extraArgs: DynamicValue[]) {
  var selectedValueTertiary: DynamicValue = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {},
    selectedValueQuaternary: DynamicValue = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : [],
    computedValue: DynamicValue = isArrayResult(arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : []),
    computedValueSecondary: DynamicValue = functionResult(computedValue, selectedValueTertiary.categoryField || "recordTime"),
    computedValueTertiary: DynamicValue = keysResult(selectedValueTertiary, computedValue, selectedValueQuaternary),
    animationRecord: DynamicValue = {
      animation: false,
      title: {
        text: selectedValueTertiary.title || "".concat(lineRecord[selectedValueTertiary.type] || "图表"),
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
        trigger: "pie" === selectedValueTertiary.type ? "item" : "axis"
      },
      legend: computedValueTertiary.length > 1 ? {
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
  if ("pie" === selectedValueTertiary.type) {
    var memberValue: DynamicValue = computedValueTertiary[0];
    return mergeRecords(mergeRecords({}, animationRecord), {}, {
      series: [{
        type: "pie",
        radius: ["35%", "68%"],
        center: ["50%", "55%"],
        data: computedValue.map(function (entryItemNonary?: DynamicValue, itemIndexSecondary?: DynamicValue) {
          return {
            name: computedValueSecondary[itemIndexSecondary],
            value: isFiniteResultSecondary(entryItemNonary[memberValue])
          };
        }).filter(function (entryItemDenary?: DynamicValue) {
          return null !== entryItemDenary.value;
        }),
        label: {
          show: false !== selectedValueTertiary.showLabels,
          formatter: "{b}: {c}"
        }
      }]
    });
  }
  return mergeRecords(mergeRecords({}, animationRecord), {}, {
    xAxis: {
      type: "category",
      data: computedValueSecondary,
      axisLabel: {
        hideOverlap: true
      }
    },
    yAxis: {
      type: "value"
    },
    series: createResult(selectedValueTertiary, computedValue, selectedValueQuaternary)
  });
}
function extendsHelperResult(recordData?: DynamicValue, fieldValueSecondary?: DynamicValue) {
  var selectedValueQuinary: DynamicValue = ["line", "bar", "pie", "scatter"].includes(recordData && recordData.type) ? recordData.type : "line",
    selectedValueSenary: DynamicValue = recordData && recordData.anchor ? recordData.anchor : {};
  return mergeRecords(mergeRecords({}, cloneValue(recordData || {})), {}, {
    id: recordData && recordData.id ? recordData.id : "chart-".concat(String(Date.now()), "-").concat(fieldValueSecondary),
    type: selectedValueQuinary,
    title: recordData && recordData.title ? recordData.title : "".concat(lineRecord[selectedValueQuinary], " ").concat(fieldValueSecondary + 1),
    categoryField: recordData && recordData.categoryField ? recordData.categoryField : "recordTime",
    valueFields: Array.isArray(recordData && recordData.valueFields) ? recordData.valueFields : [],
    showLabels: Boolean(recordData && recordData.showLabels),
    anchor: {
      row: Math.max(isFiniteResult(selectedValueSenary.row, 4), 0),
      column: Math.max(isFiniteResult(selectedValueSenary.column, 0), 0),
      rowSpan: Math.max(isFiniteResult(selectedValueSenary.rowSpan, 10), 1),
      columnSpan: Math.max(isFiniteResult(selectedValueSenary.columnSpan, 5), 1),
      freeform: Boolean(selectedValueSenary.freeform),
      left: isFiniteResult(selectedValueSenary.left, 16),
      top: isFiniteResult(selectedValueSenary.top, 16),
      width: Math.max(isFiniteResult(selectedValueSenary.width, widthRecord.width), 160),
      height: Math.max(isFiniteResult(selectedValueSenary.height, widthRecord.height), 120)
    }
  });
}
function createResultSecondary(anchorValue?: DynamicValue, getFreeformRectValue?: DynamicValue, fieldValueTertiary?: DynamicValue, ..._extraArgs: DynamicValue[]) {
  var selectedValueSeptenary: DynamicValue = anchorValue && anchorValue.anchor ? anchorValue.anchor : {};
  if (selectedValueSeptenary.freeform) return "function" == typeof getFreeformRectValue.getFreeformRect ? getFreeformRectValue.getFreeformRect(selectedValueSeptenary) : {
    left: isFiniteResult(selectedValueSeptenary.left, 16),
    top: isFiniteResult(selectedValueSeptenary.top, 16),
    width: Math.max(isFiniteResult(selectedValueSeptenary.width, widthRecord.width), 160),
    height: Math.max(isFiniteResult(selectedValueSeptenary.height, widthRecord.height), 120)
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
  var selectedValueOctonary: DynamicValue = anchorValue.anchor || {};
  return {
    left: isFiniteResult(selectedValueOctonary.left, 16),
    top: isFiniteResult(selectedValueOctonary.top, 16),
    width: isFiniteResult(selectedValueOctonary.width, widthRecord.width),
    height: isFiniteResult(selectedValueOctonary.height, widthRecord.height)
  };
}
function resolveValueSecondary(rectValue?: DynamicValue, leftValue?: DynamicValue) {
  rectValue.rect && ["left", "top", "width", "height"].every(function (entryItemAuxiliary?: DynamicValue) {
    return rectValue.rect[entryItemAuxiliary] === leftValue[entryItemAuxiliary];
  }) || (rectValue.rect = mergeRecords({}, leftValue), rectValue.element.style.left = "".concat(leftValue.left, "px"), rectValue.element.style.top = "".concat(leftValue.top, "px"), rectValue.element.style.width = "".concat(leftValue.width, "px"), rectValue.element.style.height = "".concat(leftValue.height, "px"), rectValue.instance.resize({
    width: Math.max(Number(leftValue.width) || widthRecord.width, 160),
    height: Math.max(Number(leftValue.height) || widthRecord.height, 120)
  }));
}
function renderChartInstance(styleValue?: DynamicValue, ..._extraArgs: DynamicValue[]) {
  var selectedValueNonary: DynamicValue = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : [],
    selectedValueDenary: DynamicValue = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : [],
    selectedValueAuxiliary: DynamicValue = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : {};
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
    itemListTertiary: DynamicValue = [],
    itemListQuaternary: DynamicValue = [],
    literalValue: DynamicValue = null,
    literalValueSecondary: DynamicValue = null,
    textPayload: DynamicValue = "",
    flagValue: DynamicValue = false,
    literalValueTertiary: DynamicValue = null,
    handleAction: DynamicValue = function () {
      flagValue || createElementValue.parentNode || styleValue.appendChild(createElementValue);
    },
    handleActionSecondary: DynamicValue = function () {
      flagValue || (handleAction(), itemList.forEach(function (entryItemAlternate?: DynamicValue) {
        resolveValueSecondary(entryItemAlternate, createResultSecondary(entryItemAlternate.chart, selectedValueAuxiliary));
      }));
    },
    handleActionTertiary: DynamicValue = function (interactionValue?: DynamicValue) {
      if (selectedValueAuxiliary.editable && interactionValue.interaction) {
        var handleActionNonary: DynamicValue = function (event?: DynamicValue, fieldValueQuaternary?: DynamicValue) {
          literalValueSecondary && literalValueSecondary();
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
            handleActionDenary: DynamicValue = function (eventInfo?: DynamicValue) {
              var computedValueQuaternary: DynamicValue = eventInfo.clientX - clientXValue,
                computedValueQuinary: DynamicValue = eventInfo.clientY - clientYValue,
                selectedValueBackup: DynamicValue = "move" === fieldValueQuaternary ? mergeRecords(mergeRecords({}, leftRecord), {}, {
                  left: leftRecord.left + computedValueQuaternary,
                  top: leftRecord.top + computedValueQuinary
                }) : mergeRecords(mergeRecords({}, leftRecord), {}, {
                  width: Math.max(240, leftRecord.width + computedValueQuaternary),
                  height: Math.max(160, leftRecord.height + computedValueQuinary)
                });
              void function (chartValue?: DynamicValue, itemIndexTertiary?: DynamicValue) {
                var computedValueSenary: DynamicValue = mergeRecords(mergeRecords({}, chartValue.chart), {}, {
                    anchor: mergeRecords(mergeRecords({}, chartValue.chart.anchor || {}), {}, {
                      freeform: true,
                      left: itemIndexTertiary.left,
                      top: itemIndexTertiary.top,
                      width: itemIndexTertiary.width,
                      height: itemIndexTertiary.height
                    })
                  }),
                  selectedValueCached: DynamicValue = "function" == typeof selectedValueAuxiliary.onChange ? selectedValueAuxiliary.onChange(cloneValue(computedValueSenary), itemIndexTertiary) : computedValueSenary;
                chartValue.chart = extendsHelperResult(selectedValueCached || computedValueSenary, 0);
                resolveValueSecondary(chartValue, itemIndexTertiary);
              }(interactionValue, selectedValueBackup);
            },
            handleActionAuxiliary: DynamicValue = function () {
              document.removeEventListener("pointermove", handleActionDenary);
              document.removeEventListener("pointerup", handleActionAuxiliary);
              document.removeEventListener("pointercancel", handleActionAuxiliary);
              literalValueSecondary === handleActionAuxiliary && (literalValueSecondary = null);
            };
          document.addEventListener("pointermove", handleActionDenary);
          document.addEventListener("pointerup", handleActionAuxiliary, {
            once: true
          });
          document.addEventListener("pointercancel", handleActionAuxiliary, {
            once: true
          });
          literalValueSecondary = handleActionAuxiliary;
        };
        interactionValue.element.addEventListener("pointerdown", function (eventPayload?: DynamicValue) {
          eventPayload.target !== interactionValue.interaction.resizeHandle && eventPayload.target !== interactionValue.interaction.deleteButton && handleActionNonary(eventPayload, "move");
        });
        interactionValue.interaction.resizeHandle.addEventListener("pointerdown", function (fieldValueQuinary?: DynamicValue) {
          return handleActionNonary(fieldValueQuinary, "resize");
        });
      }
    },
    handleActionQuaternary: DynamicValue = function () {
      literalValueSecondary && (literalValueSecondary(), literalValueSecondary = null);
      itemList.forEach(function (entryItemBackup?: DynamicValue) {
        return entryItemBackup.instance.dispose();
      });
      itemList = [];
      createElementValue.innerHTML = "";
    },
    handleActionQuinary: DynamicValue = function (fieldValueSenary?: DynamicValue) {
      textPayload = fieldValueSenary || "";
      selectedValueAuxiliary.editable && itemList.forEach(function (entryItemCached?: DynamicValue) {
        entryItemCached.element.style.border = entryItemCached.chart.id === textPayload ? "2px solid #1677ff" : "1px solid #d9dfe8";
      });
    },
    handleActionSenary: DynamicValue = function (..._extraArgs: DynamicValue[]) {
      var selectedValueCandidate: DynamicValue = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : [],
        selectedValueCaptured: DynamicValue = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : [],
        selectedValueCombined: DynamicValue = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : [];
      flagValue || (handleAction(), secondaryUuidList = (Array.isArray(selectedValueCandidate) ? selectedValueCandidate : []).map(extendsHelperResult), itemListTertiary = isArrayResult(selectedValueCaptured), itemListQuaternary = Array.isArray(selectedValueCombined) ? selectedValueCombined : [], handleActionQuaternary(), itemList = secondaryUuidList.map(function (entryItemCandidate?: DynamicValue) {
        return function (appendChildValue?: DynamicValue, recordItem?: DynamicValue, itemIndexQuaternary?: DynamicValue, itemIndexQuinary?: DynamicValue, itemIndexSenary?: DynamicValue, itemIndexSeptenary?: DynamicValue, itemIndexOctonary?: DynamicValue, itemIndexNonary?: DynamicValue, itemIndexDenary?: DynamicValue) {
          var createElementValueSecondary: DynamicValue = document.createElement("div");
          createElementValueSecondary.className = "report-chart-overlay-item";
          createElementValueSecondary.dataset.chartId = recordItem.id;
          createElementValueSecondary.style.position = "absolute";
          createElementValueSecondary.style.boxSizing = "border-box";
          createElementValueSecondary.style.left = "".concat(itemIndexSenary.left, "px");
          createElementValueSecondary.style.top = "".concat(itemIndexSenary.top, "px");
          createElementValueSecondary.style.width = "".concat(itemIndexSenary.width, "px");
          createElementValueSecondary.style.height = "".concat(itemIndexSenary.height, "px");
          createElementValueSecondary.style.overflow = "hidden";
          itemIndexSeptenary && (createElementValueSecondary.style.background = "#fff", createElementValueSecondary.style.border = itemIndexDenary ? "2px solid #1677ff" : "1px solid #d9dfe8", createElementValueSecondary.style.boxShadow = "0 2px 8px rgba(0, 0, 0, 0.08)");
          appendChildValue.appendChild(createElementValueSecondary);
          var initValue: DynamicValue = echarts.init(createElementValueSecondary, null, {
            width: Math.max(Number(itemIndexSenary.width) || widthRecord.width, 160),
            height: Math.max(Number(itemIndexSenary.height) || widthRecord.height, 120)
          });
          initValue.setOption(buildChartRenderOptions(recordItem, itemIndexQuaternary, itemIndexQuinary), true);
          var chartRecord: DynamicValue = {
            chart: recordItem,
            element: createElementValueSecondary,
            instance: initValue
          };
          if (itemIndexSeptenary) {
            createElementValueSecondary.style.pointerEvents = "auto";
            createElementValueSecondary.style.cursor = "default";
            var createElementValueTertiary: DynamicValue = document.createElement("div");
            createElementValueTertiary.style.position = "absolute";
            createElementValueTertiary.style.zIndex = "2";
            createElementValueTertiary.style.top = "0";
            createElementValueTertiary.style.left = "0";
            createElementValueTertiary.style.right = "0";
            createElementValueTertiary.style.height = "28px";
            createElementValueTertiary.style.display = "flex";
            createElementValueTertiary.style.alignItems = "center";
            createElementValueTertiary.style.padding = "0 8px";
            createElementValueTertiary.style.boxSizing = "border-box";
            createElementValueTertiary.style.background = "rgba(255, 255, 255, 0.94)";
            createElementValueTertiary.style.borderBottom = "1px solid #e6eaf0";
            createElementValueTertiary.style.color = "#52606d";
            createElementValueTertiary.style.fontSize = "12px";
            createElementValueTertiary.style.cursor = "move";
            createElementValueTertiary.style.userSelect = "none";
            createElementValueTertiary.textContent = recordItem.title || "图表";
            createElementValueSecondary.appendChild(createElementValueTertiary);
            var createElementValueQuaternary: DynamicValue = document.createElement("button");
            createElementValueQuaternary.type = "button";
            createElementValueQuaternary.title = "删除图表";
            createElementValueQuaternary.textContent = "×";
            createElementValueQuaternary.style.position = "absolute";
            createElementValueQuaternary.style.zIndex = "4";
            createElementValueQuaternary.style.top = "3px";
            createElementValueQuaternary.style.right = "5px";
            createElementValueQuaternary.style.width = "22px";
            createElementValueQuaternary.style.height = "22px";
            createElementValueQuaternary.style.padding = "0";
            createElementValueQuaternary.style.border = "0";
            createElementValueQuaternary.style.borderRadius = "3px";
            createElementValueQuaternary.style.background = "transparent";
            createElementValueQuaternary.style.color = "#8c8c8c";
            createElementValueQuaternary.style.fontSize = "18px";
            createElementValueQuaternary.style.lineHeight = "20px";
            createElementValueQuaternary.style.cursor = "pointer";
            createElementValueQuaternary.style.userSelect = "none";
            createElementValueQuaternary.addEventListener("mouseenter", function () {
              createElementValueQuaternary.style.color = "#ff4d4f";
              createElementValueQuaternary.style.background = "#fff1f0";
            });
            createElementValueQuaternary.addEventListener("mouseleave", function () {
              createElementValueQuaternary.style.color = "#8c8c8c";
              createElementValueQuaternary.style.background = "transparent";
            });
            createElementValueQuaternary.addEventListener("pointerdown", function (eventData?: DynamicValue) {
              eventData.preventDefault();
              eventData.stopPropagation();
              "function" == typeof itemIndexOctonary && itemIndexOctonary(chartRecord.chart);
            });
            createElementValueSecondary.appendChild(createElementValueQuaternary);
            var createElementValueQuinary: DynamicValue = document.createElement("div");
            createElementValueQuinary.style.position = "absolute";
            createElementValueQuinary.style.zIndex = "3";
            createElementValueQuinary.style.right = "1px";
            createElementValueQuinary.style.bottom = "1px";
            createElementValueQuinary.style.width = "16px";
            createElementValueQuinary.style.height = "16px";
            createElementValueQuinary.style.background = "linear-gradient(135deg, transparent 48%, #1677ff 49%, #1677ff 58%, transparent 59%), linear-gradient(135deg, transparent 63%, #1677ff 64%, #1677ff 73%, transparent 74%)";
            createElementValueQuinary.style.cursor = "nwse-resize";
            createElementValueQuinary.style.userSelect = "none";
            createElementValueSecondary.appendChild(createElementValueQuinary);
            chartRecord.interaction = {
              toolbar: createElementValueTertiary,
              resizeHandle: createElementValueQuinary,
              deleteButton: createElementValueQuaternary
            };
          }
          return createElementValueSecondary.addEventListener("pointerdown", function () {
            itemIndexSeptenary && "function" == typeof itemIndexNonary && itemIndexNonary(chartRecord.chart);
          }, true), chartRecord;
        }(createElementValue, entryItemCandidate, itemListTertiary, itemListQuaternary, createResultSecondary(entryItemCandidate, selectedValueAuxiliary), selectedValueAuxiliary.editable, selectedValueAuxiliary.onRemove, function (recordInfo?: DynamicValue) {
          textPayload = recordInfo.id;
          handleActionQuinary(textPayload);
          "function" == typeof selectedValueAuxiliary.onSelect && selectedValueAuxiliary.onSelect(cloneValue(recordInfo));
        }, textPayload === entryItemCandidate.id);
      }), itemList.forEach(handleActionTertiary), handleActionSecondary(), "undefined" != typeof window && "function" == typeof window.requestAnimationFrame && (null !== literalValueTertiary && window.cancelAnimationFrame(literalValueTertiary), literalValueTertiary = window.requestAnimationFrame(function () {
        literalValueTertiary = null;
        handleActionSecondary();
      })), handleActionQuinary(textPayload));
    },
    handleActionSeptenary: DynamicValue = function () {
      handleActionSecondary();
    },
    handleActionOctonary: DynamicValue = function () {
      "undefined" != typeof window && "function" == typeof window.requestAnimationFrame ? null === literalValueTertiary && (literalValueTertiary = window.requestAnimationFrame(function () {
        literalValueTertiary = null;
        handleActionSecondary();
      })) : handleActionSecondary();
    };
  window.addEventListener("resize", handleActionSeptenary);
  styleValue.addEventListener("scroll", handleActionOctonary, true);
  var selectedValueAlternate: DynamicValue = selectedValueAuxiliary.observeContainer || styleValue;
  return "undefined" != typeof MutationObserver && selectedValueAlternate && (literalValue = new MutationObserver(function () {
    itemList.length && !createElementValue.parentNode && styleValue.appendChild(createElementValue);
    itemList.length && handleActionSecondary();
  })).observe(selectedValueAlternate, {
    childList: true,
    subtree: true
  }), handleActionSenary(selectedValueNonary, selectedValueDenary, selectedValueAuxiliary.fields), {
    update: handleActionSenary,
    resize: handleActionSecondary,
    select: function (fieldValueSeptenary?: DynamicValue) {
      handleActionQuinary(fieldValueSeptenary);
      var findValueQuaternary: DynamicValue = itemList.find(function (entryItemCaptured?: DynamicValue) {
        return entryItemCaptured.chart.id === fieldValueSeptenary;
      });
      findValueQuaternary && "function" == typeof selectedValueAuxiliary.onSelect && selectedValueAuxiliary.onSelect(cloneValue(findValueQuaternary.chart));
    },
    clearSelection: function () {
      handleActionQuinary("");
      "function" == typeof selectedValueAuxiliary.onSelect && selectedValueAuxiliary.onSelect(null);
    },
    getImages: function () {
      return handleAction(), itemList.map(function (entryItemCombined?: DynamicValue) {
        return {
          chart: cloneValue(entryItemCombined.chart),
          sheetId: entryItemCombined.chart && entryItemCombined.chart.sheetId ? entryItemCombined.chart.sheetId : "",
          dataUrl: entryItemCombined.instance.getDataURL({
            type: "png",
            pixelRatio: 2,
            backgroundColor: "#fff"
          })
        };
      });
    },
    destroy: function () {
      flagValue || (flagValue = true, null !== literalValueTertiary && window.cancelAnimationFrame(literalValueTertiary), window.removeEventListener("resize", handleActionSeptenary), styleValue.removeEventListener("scroll", handleActionOctonary, true), literalValue && literalValue.disconnect(), handleActionQuaternary(), createElementValue.remove(), positionValue && "static" !== positionValue || (styleValue.style.position = positionValue));
    }
  };
}
export { buildChartRenderOptions };
export { renderChartInstance };