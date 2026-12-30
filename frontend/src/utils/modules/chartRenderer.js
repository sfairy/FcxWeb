import extendsHelper from "@babel/runtime/helpers/esm/extends"; // Recovered webpack module 2e97 from chunk-113db975.
// Extracted shared module 2e97
import toConsumableArray from "@babel/runtime/helpers/esm/toConsumableArray";
import * as echarts from "@/constants/modules/echarts";
var widthRecord = {
    width: 560,
    height: 300
  },
  lineRecord = {
    line: "折线图",
    bar: "柱状图",
    pie: "饼图",
    scatter: "散点图"
  };
function cloneValue(itemValue) {
  return itemValue ? JSON.parse(JSON.stringify(itemValue)) : itemValue;
}
function isFiniteResult(currentValue, fieldValue) {
  var numericValue = Number(currentValue);
  return Number.isFinite(numericValue) ? numericValue : fieldValue;
}
function isFiniteResult2(entryValue) {
  if (null == entryValue || "" === entryValue || "boolean" == typeof entryValue) return null;
  var numericValue2 = Number(entryValue);
  return Number.isFinite(numericValue2) ? numericValue2 : null;
}
function resolveValue(dataValue, optionValue) {
  var findValue = (optionValue || []).find(function (item) {
    return item && item.name === dataValue;
  });
  return findValue ? findValue.label || findValue.name : dataValue;
}
function isArrayResult(filterValue) {
  return Array.isArray(filterValue) ? filterValue.filter(Boolean) : [];
}
function functionResult(mapValue, inputValue) {
  return mapValue.map(function (item2, itemIndex) {
    var selectedValue = inputValue ? item2[inputValue] : void 0;
    return function (resultValue) {
      return null == resultValue ? "" : String(resultValue);
    }(null == selectedValue || "" === selectedValue ? item2._groupKey || itemIndex + 1 : selectedValue);
  });
}
function keysResult(valueFieldsValue, someValue, cellValue) {
  var selectedValue2 = Array.isArray(valueFieldsValue.valueFields) ? valueFieldsValue.valueFields.filter(Boolean) : [];
  if (selectedValue2.length) return selectedValue2;
  var findValue2 = (cellValue || []).find(function (item3) {
    return item3 && someValue.some(function (item4) {
      return null !== isFiniteResult2(item4[item3.name]);
    });
  });
  if (findValue2) return [findValue2.name];
  var findValue3 = toConsumableArray(new Set(someValue.flatMap(function (rowValue) {
    return Object.keys(rowValue);
  }))).find(function (item5) {
    return !item5.startsWith("_") && someValue.some(function (item6) {
      return null !== isFiniteResult2(item6[item5]);
    });
  });
  return findValue3 ? [findValue3] : [];
}
function createResult(record, mapValue2, payloadValue) {
  return keysResult(record, mapValue2, payloadValue).map(function (item7) {
    return {
      name: resolveValue(item7, payloadValue),
      type: "bar" === record.type ? "bar" : "scatter" === record.type ? "scatter" : "line",
      smooth: "line" === record.type,
      showSymbol: "scatter" === record.type,
      label: record.showLabels ? {
        show: true
      } : void 0,
      data: mapValue2.map(function (item8) {
        return isFiniteResult2(item8[item7]);
      })
    };
  });
}
function buildChartRenderOptions2() {
  var selectedValue3 = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {},
    selectedValue4 = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : [],
    computedValue = isArrayResult(arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : []),
    computedValue2 = functionResult(computedValue, selectedValue3.categoryField || "recordTime"),
    computedValue3 = keysResult(selectedValue3, computedValue, selectedValue4),
    animationRecord = {
      animation: false,
      title: {
        text: selectedValue3.title || "".concat(lineRecord[selectedValue3.type] || "图表"),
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
        trigger: "pie" === selectedValue3.type ? "item" : "axis"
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
  if ("pie" === selectedValue3.type) {
    var memberValue = computedValue3[0];
    return extendsHelper(extendsHelper({}, animationRecord), {}, {
      series: [{
        type: "pie",
        radius: ["35%", "68%"],
        center: ["50%", "55%"],
        data: computedValue.map(function (item9, itemIndex2) {
          return {
            name: computedValue2[itemIndex2],
            value: isFiniteResult2(item9[memberValue])
          };
        }).filter(function (item10) {
          return null !== item10.value;
        }),
        label: {
          show: false !== selectedValue3.showLabels,
          formatter: "{b}: {c}"
        }
      }]
    });
  }
  return extendsHelper(extendsHelper({}, animationRecord), {}, {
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
    series: createResult(selectedValue3, computedValue, selectedValue4)
  });
}
function extendsHelperResult(recordData, valueA) {
  var selectedValue5 = ["line", "bar", "pie", "scatter"].includes(recordData && recordData.type) ? recordData.type : "line",
    selectedValue6 = recordData && recordData.anchor ? recordData.anchor : {};
  return extendsHelper(extendsHelper({}, cloneValue(recordData || {})), {}, {
    id: recordData && recordData.id ? recordData.id : "chart-".concat(Date.now(), "-").concat(valueA),
    type: selectedValue5,
    title: recordData && recordData.title ? recordData.title : "".concat(lineRecord[selectedValue5], " ").concat(valueA + 1),
    categoryField: recordData && recordData.categoryField ? recordData.categoryField : "recordTime",
    valueFields: Array.isArray(recordData && recordData.valueFields) ? recordData.valueFields : [],
    showLabels: Boolean(recordData && recordData.showLabels),
    anchor: {
      row: Math.max(isFiniteResult(selectedValue6.row, 4), 0),
      column: Math.max(isFiniteResult(selectedValue6.column, 0), 0),
      rowSpan: Math.max(isFiniteResult(selectedValue6.rowSpan, 10), 1),
      columnSpan: Math.max(isFiniteResult(selectedValue6.columnSpan, 5), 1),
      freeform: Boolean(selectedValue6.freeform),
      left: isFiniteResult(selectedValue6.left, 16),
      top: isFiniteResult(selectedValue6.top, 16),
      width: Math.max(isFiniteResult(selectedValue6.width, widthRecord.width), 160),
      height: Math.max(isFiniteResult(selectedValue6.height, widthRecord.height), 120)
    }
  });
}
function createResult2(anchorValue, getFreeformRectValue, valueB) {
  var selectedValue7 = anchorValue && anchorValue.anchor ? anchorValue.anchor : {};
  if (selectedValue7.freeform) return "function" == typeof getFreeformRectValue.getFreeformRect ? getFreeformRectValue.getFreeformRect(selectedValue7) : {
    left: isFiniteResult(selectedValue7.left, 16),
    top: isFiniteResult(selectedValue7.top, 16),
    width: Math.max(isFiniteResult(selectedValue7.width, widthRecord.width), 160),
    height: Math.max(isFiniteResult(selectedValue7.height, widthRecord.height), 120)
  };
  if ("function" == typeof getFreeformRectValue.getAnchorRect) try {
    var getAnchorRectValue = getFreeformRectValue.getAnchorRect(anchorValue.anchor);
    if (getAnchorRectValue && Number.isFinite(Number(getAnchorRectValue.left)) && Number.isFinite(Number(getAnchorRectValue.top))) return {
      left: Number(getAnchorRectValue.left),
      top: Number(getAnchorRectValue.top),
      width: Math.max(Number(getAnchorRectValue.width) || 0, 160),
      height: Math.max(Number(getAnchorRectValue.height) || 0, 120)
    };
  } catch (localValue) {}
  var selectedValue8 = anchorValue.anchor || {};
  return {
    left: isFiniteResult(selectedValue8.left, 16),
    top: isFiniteResult(selectedValue8.top, 16),
    width: isFiniteResult(selectedValue8.width, widthRecord.width),
    height: isFiniteResult(selectedValue8.height, widthRecord.height)
  };
}
function resolveValue2(rectValue, leftValue) {
  rectValue.rect && ["left", "top", "width", "height"].every(function (item11) {
    return rectValue.rect[item11] === leftValue[item11];
  }) || (rectValue.rect = extendsHelper({}, leftValue), rectValue.element.style.left = "".concat(leftValue.left, "px"), rectValue.element.style.top = "".concat(leftValue.top, "px"), rectValue.element.style.width = "".concat(leftValue.width, "px"), rectValue.element.style.height = "".concat(leftValue.height, "px"), rectValue.instance.resize({
    width: Math.max(Number(leftValue.width) || widthRecord.width, 160),
    height: Math.max(Number(leftValue.height) || widthRecord.height, 120)
  }));
}
function renderChartInstance2(styleValue) {
  var selectedValue9 = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : [],
    selectedValue10 = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : [],
    selectedValue11 = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : {};
  if (!styleValue || "undefined" == typeof document) return {
    update: function () {},
    resize: function () {},
    getImages: function () {
      return [];
    },
    destroy: function () {}
  };
  var positionValue = styleValue.style.position;
  positionValue && "static" !== positionValue || (styleValue.style.position = "relative");
  var createElementValue = document.createElement("div");
  createElementValue.className = "report-chart-overlay-layer";
  createElementValue.style.position = "absolute";
  createElementValue.style.inset = "0";
  createElementValue.style.zIndex = "100000";
  createElementValue.style.overflow = "visible";
  createElementValue.style.pointerEvents = "none";
  styleValue.appendChild(createElementValue);
  var itemList = [],
    itemList2 = [],
    itemList3 = [],
    itemList4 = [],
    literalValue = null,
    literalValue2 = null,
    textValue = "",
    flagValue = false,
    literalValue3 = null,
    handleAction = function () {
      flagValue || createElementValue.parentNode || styleValue.appendChild(createElementValue);
    },
    handleAction2 = function () {
      flagValue || (handleAction(), itemList.forEach(function (item12) {
        resolveValue2(item12, createResult2(item12.chart, selectedValue11));
      }));
    },
    handleAction3 = function (interactionValue) {
      if (selectedValue11.editable && interactionValue.interaction) {
        var handleAction9 = function (event, valueC) {
          literalValue2 && literalValue2();
          event.preventDefault();
          event.stopPropagation();
          var clientXValue = event.clientX,
            clientYValue = event.clientY,
            leftRecord = {
              left: parseFloat(interactionValue.element.style.left) || 0,
              top: parseFloat(interactionValue.element.style.top) || 0,
              width: parseFloat(interactionValue.element.style.width) || widthRecord.width,
              height: parseFloat(interactionValue.element.style.height) || widthRecord.height
            },
            handleAction10 = function (eventInfo) {
              var computedValue4 = eventInfo.clientX - clientXValue,
                computedValue5 = eventInfo.clientY - clientYValue,
                selectedValue13 = "move" === valueC ? extendsHelper(extendsHelper({}, leftRecord), {}, {
                  left: leftRecord.left + computedValue4,
                  top: leftRecord.top + computedValue5
                }) : extendsHelper(extendsHelper({}, leftRecord), {}, {
                  width: Math.max(240, leftRecord.width + computedValue4),
                  height: Math.max(160, leftRecord.height + computedValue5)
                });
              !function (chartValue, itemIndex3) {
                var computedValue6 = extendsHelper(extendsHelper({}, chartValue.chart), {}, {
                    anchor: extendsHelper(extendsHelper({}, chartValue.chart.anchor || {}), {}, {
                      freeform: true,
                      left: itemIndex3.left,
                      top: itemIndex3.top,
                      width: itemIndex3.width,
                      height: itemIndex3.height
                    })
                  }),
                  selectedValue14 = "function" == typeof selectedValue11.onChange ? selectedValue11.onChange(cloneValue(computedValue6), itemIndex3) : computedValue6;
                chartValue.chart = extendsHelperResult(selectedValue14 || computedValue6, 0);
                resolveValue2(chartValue, itemIndex3);
              }(interactionValue, selectedValue13);
            },
            handleAction11 = function () {
              document.removeEventListener("pointermove", handleAction10);
              document.removeEventListener("pointerup", handleAction11);
              document.removeEventListener("pointercancel", handleAction11);
              literalValue2 === handleAction11 && (literalValue2 = null);
            };
          document.addEventListener("pointermove", handleAction10);
          document.addEventListener("pointerup", handleAction11, {
            once: true
          });
          document.addEventListener("pointercancel", handleAction11, {
            once: true
          });
          literalValue2 = handleAction11;
        };
        interactionValue.element.addEventListener("pointerdown", function (eventPayload) {
          eventPayload.target !== interactionValue.interaction.resizeHandle && eventPayload.target !== interactionValue.interaction.deleteButton && handleAction9(eventPayload, "move");
        });
        interactionValue.interaction.resizeHandle.addEventListener("pointerdown", function (valueD) {
          return handleAction9(valueD, "resize");
        });
      }
    },
    handleAction4 = function () {
      literalValue2 && (literalValue2(), literalValue2 = null);
      itemList.forEach(function (item13) {
        return item13.instance.dispose();
      });
      itemList = [];
      createElementValue.innerHTML = "";
    },
    handleAction5 = function (valueE) {
      textValue = valueE || "";
      selectedValue11.editable && itemList.forEach(function (item14) {
        item14.element.style.border = item14.chart.id === textValue ? "2px solid #1677ff" : "1px solid #d9dfe8";
      });
    },
    handleAction6 = function () {
      var selectedValue15 = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : [],
        selectedValue16 = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : [],
        selectedValue17 = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : [];
      flagValue || (handleAction(), itemList2 = (Array.isArray(selectedValue15) ? selectedValue15 : []).map(extendsHelperResult), itemList3 = isArrayResult(selectedValue16), itemList4 = Array.isArray(selectedValue17) ? selectedValue17 : [], handleAction4(), itemList = itemList2.map(function (item15) {
        return function (appendChildValue, recordItem, itemIndex4, itemIndex5, itemIndex6, itemIndex7, itemIndex8, itemIndex9, itemIndex10) {
          var createElementValue2 = document.createElement("div");
          createElementValue2.className = "report-chart-overlay-item";
          createElementValue2.dataset.chartId = recordItem.id;
          createElementValue2.style.position = "absolute";
          createElementValue2.style.boxSizing = "border-box";
          createElementValue2.style.left = "".concat(itemIndex6.left, "px");
          createElementValue2.style.top = "".concat(itemIndex6.top, "px");
          createElementValue2.style.width = "".concat(itemIndex6.width, "px");
          createElementValue2.style.height = "".concat(itemIndex6.height, "px");
          createElementValue2.style.overflow = "hidden";
          itemIndex7 && (createElementValue2.style.background = "#fff", createElementValue2.style.border = itemIndex10 ? "2px solid #1677ff" : "1px solid #d9dfe8", createElementValue2.style.boxShadow = "0 2px 8px rgba(0, 0, 0, 0.08)");
          appendChildValue.appendChild(createElementValue2);
          var initValue = echarts.init(createElementValue2, null, {
            width: Math.max(Number(itemIndex6.width) || widthRecord.width, 160),
            height: Math.max(Number(itemIndex6.height) || widthRecord.height, 120)
          });
          initValue.setOption(buildChartRenderOptions2(recordItem, itemIndex4, itemIndex5), true);
          var chartRecord = {
            chart: recordItem,
            element: createElementValue2,
            instance: initValue
          };
          if (itemIndex7) {
            createElementValue2.style.pointerEvents = "auto";
            createElementValue2.style.cursor = "default";
            var createElementValue3 = document.createElement("div");
            createElementValue3.style.position = "absolute";
            createElementValue3.style.zIndex = "2";
            createElementValue3.style.top = "0";
            createElementValue3.style.left = "0";
            createElementValue3.style.right = "0";
            createElementValue3.style.height = "28px";
            createElementValue3.style.display = "flex";
            createElementValue3.style.alignItems = "center";
            createElementValue3.style.padding = "0 8px";
            createElementValue3.style.boxSizing = "border-box";
            createElementValue3.style.background = "rgba(255, 255, 255, 0.94)";
            createElementValue3.style.borderBottom = "1px solid #e6eaf0";
            createElementValue3.style.color = "#52606d";
            createElementValue3.style.fontSize = "12px";
            createElementValue3.style.cursor = "move";
            createElementValue3.style.userSelect = "none";
            createElementValue3.textContent = recordItem.title || "图表";
            createElementValue2.appendChild(createElementValue3);
            var createElementValue4 = document.createElement("button");
            createElementValue4.type = "button";
            createElementValue4.title = "删除图表";
            createElementValue4.textContent = "×";
            createElementValue4.style.position = "absolute";
            createElementValue4.style.zIndex = "4";
            createElementValue4.style.top = "3px";
            createElementValue4.style.right = "5px";
            createElementValue4.style.width = "22px";
            createElementValue4.style.height = "22px";
            createElementValue4.style.padding = "0";
            createElementValue4.style.border = "0";
            createElementValue4.style.borderRadius = "3px";
            createElementValue4.style.background = "transparent";
            createElementValue4.style.color = "#8c8c8c";
            createElementValue4.style.fontSize = "18px";
            createElementValue4.style.lineHeight = "20px";
            createElementValue4.style.cursor = "pointer";
            createElementValue4.style.userSelect = "none";
            createElementValue4.addEventListener("mouseenter", function () {
              createElementValue4.style.color = "#ff4d4f";
              createElementValue4.style.background = "#fff1f0";
            });
            createElementValue4.addEventListener("mouseleave", function () {
              createElementValue4.style.color = "#8c8c8c";
              createElementValue4.style.background = "transparent";
            });
            createElementValue4.addEventListener("pointerdown", function (eventData) {
              eventData.preventDefault();
              eventData.stopPropagation();
              "function" == typeof itemIndex8 && itemIndex8(chartRecord.chart);
            });
            createElementValue2.appendChild(createElementValue4);
            var createElementValue5 = document.createElement("div");
            createElementValue5.style.position = "absolute";
            createElementValue5.style.zIndex = "3";
            createElementValue5.style.right = "1px";
            createElementValue5.style.bottom = "1px";
            createElementValue5.style.width = "16px";
            createElementValue5.style.height = "16px";
            createElementValue5.style.background = "linear-gradient(135deg, transparent 48%, #1677ff 49%, #1677ff 58%, transparent 59%), linear-gradient(135deg, transparent 63%, #1677ff 64%, #1677ff 73%, transparent 74%)";
            createElementValue5.style.cursor = "nwse-resize";
            createElementValue5.style.userSelect = "none";
            createElementValue2.appendChild(createElementValue5);
            chartRecord.interaction = {
              toolbar: createElementValue3,
              resizeHandle: createElementValue5,
              deleteButton: createElementValue4
            };
          }
          return createElementValue2.addEventListener("pointerdown", function () {
            itemIndex7 && "function" == typeof itemIndex9 && itemIndex9(chartRecord.chart);
          }, true), chartRecord;
        }(createElementValue, item15, itemList3, itemList4, createResult2(item15, selectedValue11), selectedValue11.editable, selectedValue11.onRemove, function (recordInfo) {
          textValue = recordInfo.id;
          handleAction5(textValue);
          "function" == typeof selectedValue11.onSelect && selectedValue11.onSelect(cloneValue(recordInfo));
        }, textValue === item15.id);
      }), itemList.forEach(handleAction3), handleAction2(), "undefined" != typeof window && "function" == typeof window.requestAnimationFrame && (null !== literalValue3 && window.cancelAnimationFrame(literalValue3), literalValue3 = window.requestAnimationFrame(function () {
        literalValue3 = null;
        handleAction2();
      })), handleAction5(textValue));
    },
    handleAction7 = function () {
      handleAction2();
    },
    handleAction8 = function () {
      "undefined" != typeof window && "function" == typeof window.requestAnimationFrame ? null === literalValue3 && (literalValue3 = window.requestAnimationFrame(function () {
        literalValue3 = null;
        handleAction2();
      })) : handleAction2();
    };
  window.addEventListener("resize", handleAction7);
  styleValue.addEventListener("scroll", handleAction8, true);
  var selectedValue12 = selectedValue11.observeContainer || styleValue;
  return "undefined" != typeof MutationObserver && selectedValue12 && (literalValue = new MutationObserver(function () {
    itemList.length && !createElementValue.parentNode && styleValue.appendChild(createElementValue);
    itemList.length && handleAction2();
  })).observe(selectedValue12, {
    childList: true,
    subtree: true
  }), handleAction6(selectedValue9, selectedValue10, selectedValue11.fields), {
    update: handleAction6,
    resize: handleAction2,
    select: function (valueF) {
      handleAction5(valueF);
      var findValue4 = itemList.find(function (item16) {
        return item16.chart.id === valueF;
      });
      findValue4 && "function" == typeof selectedValue11.onSelect && selectedValue11.onSelect(cloneValue(findValue4.chart));
    },
    clearSelection: function () {
      handleAction5("");
      "function" == typeof selectedValue11.onSelect && selectedValue11.onSelect(null);
    },
    getImages: function () {
      return handleAction(), itemList.map(function (item17) {
        return {
          chart: cloneValue(item17.chart),
          sheetId: item17.chart && item17.chart.sheetId ? item17.chart.sheetId : "",
          dataUrl: item17.instance.getDataURL({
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
export { buildChartRenderOptions2 as buildChartRenderOptions };
export { renderChartInstance2 as renderChartInstance };