import type { DynamicValue } from "@/types/dynamic";
import { getTaskRuntime } from "@/utils/common/task-runtime";
import { runTask } from "@/utils/common/task-runtime";
import * as dataHistoryApi from "@/api/services/DataHistoryApi";
import { message as __message, confirm as __confirm, notification as __notification } from "@/utils/feedback";
function pushResult(this: DynamicValue, lengthValue?: DynamicValue, fieldValue?: DynamicValue) {
  if (lengthValue.length <= fieldValue) return lengthValue;
  for (var ceilValue: DynamicValue = Math.ceil(lengthValue.length / fieldValue), secondaryUuidList: DynamicValue[] = [], numericValue: DynamicValue = 0; numericValue < lengthValue.length; numericValue += ceilValue) secondaryUuidList.push(lengthValue[numericValue]);
  return secondaryUuidList.push(lengthValue[lengthValue.length - 1]), secondaryUuidList;
}
function isFiniteResult(this: DynamicValue, payloadValue?: DynamicValue) {
  var numericValue: DynamicValue = Number(payloadValue);
  return isFinite(numericValue) ? Math.abs(numericValue) >= 1000 ? numericValue.toFixed(0) : Number.isInteger(numericValue) ? String(numericValue) : numericValue.toFixed(2) : "-";
}
var handleAction: DynamicValue = function (this: DynamicValue, cellValue?: DynamicValue) {
  return cellValue < 10 ? "0" + cellValue : "" + cellValue;
};
function resolveValue(this: DynamicValue, rowValue?: DynamicValue) {
  var dateValue: DynamicValue = new Date(rowValue);
  return handleAction(dateValue.getMonth() + 1) + "-" + handleAction(dateValue.getDate()) + " " + handleAction(dateValue.getHours()) + ":" + handleAction(dateValue.getMinutes());
}
export function detectRange(this: DynamicValue, fieldValue?: DynamicValue) {
  return fieldValue ? /(近|最近|过去)?\s*(30\s*天|30日|一个月)/.test(fieldValue) ? "30d" : /(近|最近|过去)?\s*(7\s*天|7日|七日|一周)/.test(fieldValue) ? "7d" : /(近|最近|过去)?\s*(24\s*小时|1\s*天|一天|今日|今天|昨天)/.test(fieldValue) ? "24h" : /(近|最近|过去)?\s*(1\s*小时|一小时|60\s*分钟)/.test(fieldValue) ? "1h" : "" : "";
}
export function autoMatchPoints(this: DynamicValue, indexOfValue?: DynamicValue) {
  if (!indexOfValue || !this.pointOptions.length) return [];
  var derivedList: DynamicValue = this.pointOptions.filter(function (this: DynamicValue, entryItem?: DynamicValue) {
    return entryItem.name && indexOfValue.indexOf(entryItem.name) > -1;
  });
  return derivedList.length ? derivedList.map(function (this: DynamicValue, entryItem?: DynamicValue) {
    return entryItem.value;
  }) : this.pointOptions.filter(function (this: DynamicValue, entryItem?: DynamicValue) {
    return entryItem.label && indexOfValue.indexOf(entryItem.label.split(" · ")[0]) > -1;
  }).slice(0, 3).map(function (this: DynamicValue, entryItem?: DynamicValue) {
    return entryItem.value;
  });
}
export function rerunAnalysis(this: DynamicValue) {
  this.runAnalysis();
}
export function runAnalysis(this: DynamicValue) {
  var componentInstance: DynamicValue = this;
  return runTask(getTaskRuntime().mark(function resolveValue(this: DynamicValue) {
    var fieldValue: DynamicValue, fieldValue2: DynamicValue, fieldValue3: DynamicValue, fieldValue4: DynamicValue, fieldValue5: DynamicValue, fieldValue6: DynamicValue, fieldValue7: DynamicValue, fieldValue8: DynamicValue, fieldValue9: DynamicValue;
    return getTaskRuntime().wrap(function (this: DynamicValue, loopCursor?: DynamicValue) {
      for (;;) switch (loopCursor.prev = loopCursor.next) {
        case 0:
          if (componentInstance.analysisError = "", !componentInstance.analysisLoading) {
            loopCursor.next = 3;
            break;
          }
          return loopCursor.abrupt("return");
        case 3:
          if ((fieldValue = componentInstance.detectRange(componentInstance.prompt)) && (componentInstance.rangeKey = fieldValue), componentInstance.selectedPoints.length || !componentInstance.prompt.trim()) {
            loopCursor.next = 17;
            break;
          }
          if (componentInstance.devicesLoaded) {
            loopCursor.next = 9;
            break;
          }
          return loopCursor.next = 9, componentInstance.loadDevices();
        case 9:
          if (componentInstance.selectedDevices.length) {
            loopCursor.next = 15;
            break;
          }
          if (!(fieldValue2 = componentInstance.devices.filter(function (this: DynamicValue, entryItem?: DynamicValue) {
            return componentInstance.prompt.indexOf(entryItem.label) > -1;
          })[0])) {
            loopCursor.next = 15;
            break;
          }
          return componentInstance.selectedDevices = [fieldValue2.value], loopCursor.next = 15, componentInstance.loadDataPoints();
        case 15:
          (fieldValue3 = componentInstance.autoMatchPoints(componentInstance.prompt)).length && (componentInstance.selectedPoints = fieldValue3);
        case 17:
          if (componentInstance.selectedPoints.length) {
            loopCursor.next = 20;
            break;
          }
          return __message.warning("请先选择要分析的数据点"), loopCursor.abrupt("return");
        case 20:
          if ((fieldValue4 = componentInstance.pointOptions.filter(function (this: DynamicValue, entryItem?: DynamicValue) {
            return componentInstance.selectedPoints.indexOf(entryItem.value) > -1;
          })).length) {
            loopCursor.next = 24;
            break;
          }
          return __message.warning("所选数据点已失效，请重新选择"), loopCursor.abrupt("return");
        case 24:
          return fieldValue5 = componentInstance.rangeOptions.filter(function (this: DynamicValue, entryItem?: DynamicValue) {
            return entryItem.key === componentInstance.rangeKey;
          })[0] || componentInstance.rangeOptions[1], componentInstance.analysisLoading = true, loopCursor.prev = 26, fieldValue6 = fieldValue4.map(function (this: DynamicValue, entryItem?: DynamicValue) {
            return {
              DeviceUuid: entryItem.deviceUuid,
              ModelDataUuid: entryItem.modelDataUuid
            };
          }), loopCursor.next = 30, dataHistoryApi.getTrendChartData({
            TimeIn: fieldValue5.bucket || 10,
            HistoryTime: fieldValue5.minutes,
            List: fieldValue6
          });
        case 30:
          if (fieldValue7 = loopCursor.sent, !(fieldValue8 = fieldValue7 && fieldValue7.data ? fieldValue7.data : fieldValue7) || fieldValue8.code === 0) {
            loopCursor.next = 36;
            break;
          }
          return componentInstance.analysisError = fieldValue8 && fieldValue8.msg || "读取历史数据失败", componentInstance.analysisResult = null, loopCursor.abrupt("return");
        case 36:
          fieldValue9 = fieldValue8 && Array.isArray(fieldValue8.data) ? fieldValue8.data : [];
          componentInstance.analysisResult = componentInstance.buildAnalysis(fieldValue9, fieldValue4, fieldValue5);
          componentInstance.analysisResult.series.length || (componentInstance.analysisError = "所选时间范围内没有历史数据：请确认数据点已开启「记录」，或换一个更长的时间范围");
          loopCursor.next = 45;
          break;
        case 41:
          loopCursor.prev = 41;
          loopCursor.t0 = loopCursor.catch(26);
          componentInstance.analysisError = "读取历史数据失败：" + (loopCursor.t0 && loopCursor.t0.message ? loopCursor.t0.message : loopCursor.t0);
          componentInstance.analysisResult = null;
        case 45:
          return loopCursor.prev = 45, componentInstance.analysisLoading = false, loopCursor.finish(45);
        case 48:
        case "end":
          return loopCursor.stop();
      }
    }, resolveValue, null, [[26, 41, 45, 48]]);
  }))();
}
export function buildAnalysis(this: DynamicValue, forEachValue?: DynamicValue, forEachValue2?: DynamicValue, textPayload?: DynamicValue) {
  var resultRecord: DynamicValue = {},
    aiProviders: DynamicValue = [];
  forEachValue2.forEach(function (this: DynamicValue, entryItem?: DynamicValue) {
    var combinedText: DynamicValue = entryItem.deviceUuid + "|" + entryItem.modelDataUuid;
    resultRecord[combinedText] = {
      key: combinedText,
      name: entryItem.label,
      unit: entryItem.unit || "",
      values: []
    };
    aiProviders.push(combinedText);
  });
  forEachValue.forEach(function (this: DynamicValue, entryItem?: DynamicValue) {
    if (entryItem) {
      var selectedValue: DynamicValue = entryItem.DeviceUuid || entryItem.device_uuid,
        selectedValue2: DynamicValue = entryItem.ModelDataUuid || entryItem.model_data_uuid,
        memberValue: DynamicValue = resultRecord[selectedValue + "|" + selectedValue2];
      if (memberValue) {
        var getTimeValue: DynamicValue = new Date(entryItem.RecordTime || entryItem.record_time).getTime(),
          selectedValue3: DynamicValue = void 0 !== entryItem.DataValue && null !== entryItem.DataValue ? entryItem.DataValue : entryItem.data_value,
          numericValue: DynamicValue = Number(selectedValue3);
        isFinite(getTimeValue) && isFinite(numericValue) && memberValue.values.push([getTimeValue, numericValue]);
      }
    }
  });
  var aiEmbeddingProviders: DynamicValue = [],
    itemList: DynamicValue = [],
    numericValue: DynamicValue = 0,
    textPayload2: DynamicValue = "";
  aiProviders.forEach(function (this: DynamicValue, entryItem?: DynamicValue) {
    var item20Value: DynamicValue = resultRecord[entryItem];
    if (item20Value.values.sort(function (this: DynamicValue, leftItem?: DynamicValue, leftItem2?: DynamicValue) {
      return leftItem[0] - leftItem2[0];
    }), item20Value.values.length) {
      numericValue += item20Value.values.length;
      !textPayload2 && item20Value.unit && (textPayload2 = item20Value.unit);
      var numericValue: DynamicValue = 0,
        computedValue: DynamicValue = -1 / 0,
        computedValue2: DynamicValue = 1 / 0,
        numericValue2: DynamicValue = 0,
        numericValue3: DynamicValue = 0;
      item20Value.values.forEach(function (this: DynamicValue, entryItem?: DynamicValue) {
        numericValue += entryItem[1];
        entryItem[1] > computedValue && (computedValue = entryItem[1], numericValue2 = entryItem[0]);
        entryItem[1] < computedValue2 && (computedValue2 = entryItem[1], numericValue3 = entryItem[0]);
      });
      item20Value.stats = {
        avg: numericValue / item20Value.values.length,
        max: computedValue,
        min: computedValue2,
        maxTime: numericValue2,
        minTime: numericValue3,
        count: item20Value.values.length,
        first: item20Value.values[0][1],
        last: item20Value.values[item20Value.values.length - 1][1]
      };
      aiEmbeddingProviders.push({
        name: item20Value.name,
        unit: item20Value.unit,
        data: pushResult(item20Value.values, 400)
      });
      itemList.push({
        key: entryItem,
        name: item20Value.name,
        avg: isFiniteResult(item20Value.stats.avg),
        max: isFiniteResult(computedValue),
        min: isFiniteResult(computedValue2),
        count: item20Value.stats.count
      });
    }
  });
  var itemList2: DynamicValue = [],
    itemList3: DynamicValue = [],
    literalValue: DynamicValue = null;
  if (aiProviders.forEach(function (this: DynamicValue, entryItem?: DynamicValue) {
    !literalValue && resultRecord[entryItem].values.length && (literalValue = resultRecord[entryItem]);
  }), literalValue) {
    var statsValue: DynamicValue = literalValue.stats,
      computedValue: DynamicValue = statsValue.max - statsValue.min,
      selectedValue: DynamicValue = statsValue.avg !== 0 ? computedValue / Math.abs(statsValue.avg) * 100 : 0;
    itemList2.push({
      label: "平均值",
      value: isFiniteResult(statsValue.avg),
      unit: literalValue.unit,
      sub: literalValue.name,
      tone: ""
    });
    itemList2.push({
      label: "最高值",
      value: isFiniteResult(statsValue.max),
      unit: literalValue.unit,
      sub: resolveValue(statsValue.maxTime),
      tone: "is-high"
    });
    itemList2.push({
      label: "最低值",
      value: isFiniteResult(statsValue.min),
      unit: literalValue.unit,
      sub: resolveValue(statsValue.minTime),
      tone: "is-low"
    });
    itemList2.push({
      label: "波动幅度",
      value: selectedValue.toFixed(1),
      unit: "%",
      sub: "极差 " + isFiniteResult(computedValue) + (literalValue.unit || ""),
      tone: selectedValue > 30 ? "is-warn" : ""
    });
    var selectedValue2: DynamicValue = statsValue.first !== 0 ? (statsValue.last - statsValue.first) / Math.abs(statsValue.first) * 100 : 0,
      textPayload3: DynamicValue = "整体保持平稳";
    selectedValue2 > 3 ? textPayload3 = "整体呈上升趋势" : selectedValue2 < -3 && (textPayload3 = "整体呈下降趋势");
    itemList3.push(textPayload.text + "共采集 " + statsValue.count + " 条记录，" + literalValue.name + " 平均 " + isFiniteResult(statsValue.avg) + (literalValue.unit || "") + "，区间" + textPayload3 + (Math.abs(selectedValue2) >= 0.1 ? "（" + (selectedValue2 > 0 ? "+" : "") + selectedValue2.toFixed(1) + "%）" : "") + "。");
    itemList3.push("峰值 " + isFiniteResult(statsValue.max) + (literalValue.unit || "") + " 出现在 " + resolveValue(statsValue.maxTime) + "，谷值 " + isFiniteResult(statsValue.min) + (literalValue.unit || "") + " 出现在 " + resolveValue(statsValue.minTime) + "。");
    selectedValue > 30 ? itemList3.push("波动幅度达 " + selectedValue.toFixed(1) + "%，波动较大，建议结合工况或告警记录排查异常时段。") : selectedValue < 5 && itemList3.push("波动幅度仅 " + selectedValue.toFixed(1) + "%，运行较为稳定。");
    aiEmbeddingProviders.length > 1 && itemList3.push("本次共对比 " + aiEmbeddingProviders.length + " 个数据点，各点的平均/极值见上方统计表。");
  }
  return {
    series: aiEmbeddingProviders,
    table: itemList,
    kpis: itemList2,
    insights: itemList3,
    unit: textPayload2,
    sampleCount: numericValue,
    summary: forEachValue2.length + " 个数据点 · " + textPayload.text
  };
}