import type { DynamicValue } from "@/types/dynamic";
import { getTaskRuntime } from "@/utils/common/task-runtime";
import { runTask } from "@/utils/common/task-runtime";
import * as dataHistoryApi from "@/api/services/DataHistoryApi";
import { message as __message, confirm as __confirm, notification as __notification } from "@/utils/feedback";
function pushResult(this: DynamicValue, lengthValueSecondary?: DynamicValue, fieldValueSecondary?: DynamicValue) {
  if (lengthValueSecondary.length <= fieldValueSecondary) return lengthValueSecondary;
  for (var ceilValue = Math.ceil(lengthValueSecondary.length / fieldValueSecondary), secondaryUuidList: DynamicValue[] = [], numericValueQuaternary = 0; numericValueQuaternary < lengthValueSecondary.length; numericValueQuaternary += ceilValue) secondaryUuidList.push(lengthValueSecondary[numericValueQuaternary]);
  return secondaryUuidList.push(lengthValueSecondary[lengthValueSecondary.length - 1]), secondaryUuidList;
}
function isFiniteResultSecondary(this: DynamicValue, payloadValue?: DynamicValue) {
  var numericValueTertiary = Number(payloadValue);
  return isFinite(numericValueTertiary) ? Math.abs(numericValueTertiary) >= 1000 ? numericValueTertiary.toFixed(0) : Number.isInteger(numericValueTertiary) ? String(numericValueTertiary) : numericValueTertiary.toFixed(2) : "-";
}
var handleActionSecondary = function (this: DynamicValue, cellValue?: DynamicValue) {
  return cellValue < 10 ? "0" + cellValue : "" + cellValue;
};
function resolveValueTertiary(this: DynamicValue, rowValue?: DynamicValue) {
  var dateValue = new Date(rowValue);
  return handleActionSecondary(dateValue.getMonth() + 1) + "-" + handleActionSecondary(dateValue.getDate()) + " " + handleActionSecondary(dateValue.getHours()) + ":" + handleActionSecondary(dateValue.getMinutes());
}
export function detectRange(this: DynamicValue, fieldValueSeptenary?: DynamicValue) {
  return fieldValueSeptenary ? /(近|最近|过去)?\s*(30\s*天|30日|一个月)/.test(fieldValueSeptenary) ? "30d" : /(近|最近|过去)?\s*(7\s*天|7日|七日|一周)/.test(fieldValueSeptenary) ? "7d" : /(近|最近|过去)?\s*(24\s*小时|1\s*天|一天|今日|今天|昨天)/.test(fieldValueSeptenary) ? "24h" : /(近|最近|过去)?\s*(1\s*小时|一小时|60\s*分钟)/.test(fieldValueSeptenary) ? "1h" : "" : "";
}
export function autoMatchPoints(this: DynamicValue, indexOfValue?: DynamicValue) {
  if (!indexOfValue || !this.pointOptions.length) return [];
  var derivedListTertiary = this.pointOptions.filter(function (this: DynamicValue, entryItemDenary?: DynamicValue) {
    return entryItemDenary.name && indexOfValue.indexOf(entryItemDenary.name) > -1;
  });
  return derivedListTertiary.length ? derivedListTertiary.map(function (this: DynamicValue, entryItemAuxiliary?: DynamicValue) {
    return entryItemAuxiliary.value;
  }) : this.pointOptions.filter(function (this: DynamicValue, entryItemAlternate?: DynamicValue) {
    return entryItemAlternate.label && indexOfValue.indexOf(entryItemAlternate.label.split(" · ")[0]) > -1;
  }).slice(0, 3).map(function (this: DynamicValue, entryItemBackup?: DynamicValue) {
    return entryItemBackup.value;
  });
}
export function rerunAnalysis(this: DynamicValue) {
  this.runAnalysis();
}
export function runAnalysis(this: DynamicValue) {
  var componentInstanceSenary = this;
  return runTask(getTaskRuntime().mark(function resolveValueSeptenary(this: DynamicValue) {
    var currentFieldValueCaptured: DynamicValue, currentFieldValueCombined: DynamicValue, currentFieldValueCompact: DynamicValue, currentFieldValueComputed: DynamicValue, currentFieldValueContextual: DynamicValue, currentFieldValueCurrent: DynamicValue, currentFieldValueDerived: DynamicValue, currentFieldValueDetailed: DynamicValue, currentFieldValueEffective: DynamicValue;
    return getTaskRuntime().wrap(function (this: DynamicValue, loopCursorTertiary?: DynamicValue) {
      for (;;) switch (loopCursorTertiary.prev = loopCursorTertiary.next) {
        case 0:
          if (componentInstanceSenary.analysisError = "", !componentInstanceSenary.analysisLoading) {
            loopCursorTertiary.next = 3;
            break;
          }
          return loopCursorTertiary.abrupt("return");
        case 3:
          if ((currentFieldValueCaptured = componentInstanceSenary.detectRange(componentInstanceSenary.prompt)) && (componentInstanceSenary.rangeKey = currentFieldValueCaptured), componentInstanceSenary.selectedPoints.length || !componentInstanceSenary.prompt.trim()) {
            loopCursorTertiary.next = 17;
            break;
          }
          if (componentInstanceSenary.devicesLoaded) {
            loopCursorTertiary.next = 9;
            break;
          }
          return loopCursorTertiary.next = 9, componentInstanceSenary.loadDevices();
        case 9:
          if (componentInstanceSenary.selectedDevices.length) {
            loopCursorTertiary.next = 15;
            break;
          }
          if (!(currentFieldValueCombined = componentInstanceSenary.devices.filter(function (this: DynamicValue, entryItemCached?: DynamicValue) {
            return componentInstanceSenary.prompt.indexOf(entryItemCached.label) > -1;
          })[0])) {
            loopCursorTertiary.next = 15;
            break;
          }
          return componentInstanceSenary.selectedDevices = [currentFieldValueCombined.value], loopCursorTertiary.next = 15, componentInstanceSenary.loadDataPoints();
        case 15:
          (currentFieldValueCompact = componentInstanceSenary.autoMatchPoints(componentInstanceSenary.prompt)).length && (componentInstanceSenary.selectedPoints = currentFieldValueCompact);
        case 17:
          if (componentInstanceSenary.selectedPoints.length) {
            loopCursorTertiary.next = 20;
            break;
          }
          return __message.warning("请先选择要分析的数据点"), loopCursorTertiary.abrupt("return");
        case 20:
          if ((currentFieldValueComputed = componentInstanceSenary.pointOptions.filter(function (this: DynamicValue, entryItemCandidate?: DynamicValue) {
            return componentInstanceSenary.selectedPoints.indexOf(entryItemCandidate.value) > -1;
          })).length) {
            loopCursorTertiary.next = 24;
            break;
          }
          return __message.warning("所选数据点已失效，请重新选择"), loopCursorTertiary.abrupt("return");
        case 24:
          return currentFieldValueContextual = componentInstanceSenary.rangeOptions.filter(function (this: DynamicValue, entryItemCaptured?: DynamicValue) {
            return entryItemCaptured.key === componentInstanceSenary.rangeKey;
          })[0] || componentInstanceSenary.rangeOptions[1], componentInstanceSenary.analysisLoading = true, loopCursorTertiary.prev = 26, currentFieldValueCurrent = currentFieldValueComputed.map(function (this: DynamicValue, entryItemCombined?: DynamicValue) {
            return {
              DeviceUuid: entryItemCombined.deviceUuid,
              ModelDataUuid: entryItemCombined.modelDataUuid
            };
          }), loopCursorTertiary.next = 30, dataHistoryApi.getTrendChartData({
            TimeIn: currentFieldValueContextual.bucket || 10,
            HistoryTime: currentFieldValueContextual.minutes,
            List: currentFieldValueCurrent
          });
        case 30:
          if (currentFieldValueDerived = loopCursorTertiary.sent, !(currentFieldValueDetailed = currentFieldValueDerived && currentFieldValueDerived.data ? currentFieldValueDerived.data : currentFieldValueDerived) || currentFieldValueDetailed.code === 0) {
            loopCursorTertiary.next = 36;
            break;
          }
          return componentInstanceSenary.analysisError = currentFieldValueDetailed && currentFieldValueDetailed.msg || "读取历史数据失败", componentInstanceSenary.analysisResult = null, loopCursorTertiary.abrupt("return");
        case 36:
          currentFieldValueEffective = currentFieldValueDetailed && Array.isArray(currentFieldValueDetailed.data) ? currentFieldValueDetailed.data : [];
          componentInstanceSenary.analysisResult = componentInstanceSenary.buildAnalysis(currentFieldValueEffective, currentFieldValueComputed, currentFieldValueContextual);
          componentInstanceSenary.analysisResult.series.length || (componentInstanceSenary.analysisError = "所选时间范围内没有历史数据：请确认数据点已开启「记录」，或换一个更长的时间范围");
          loopCursorTertiary.next = 45;
          break;
        case 41:
          loopCursorTertiary.prev = 41;
          loopCursorTertiary.t0 = loopCursorTertiary.catch(26);
          componentInstanceSenary.analysisError = "读取历史数据失败：" + (loopCursorTertiary.t0 && loopCursorTertiary.t0.message ? loopCursorTertiary.t0.message : loopCursorTertiary.t0);
          componentInstanceSenary.analysisResult = null;
        case 45:
          return loopCursorTertiary.prev = 45, componentInstanceSenary.analysisLoading = false, loopCursorTertiary.finish(45);
        case 48:
        case "end":
          return loopCursorTertiary.stop();
      }
    }, resolveValueSeptenary, null, [[26, 41, 45, 48]]);
  }))();
}
export function buildAnalysis(this: DynamicValue, forEachValueSecondary?: DynamicValue, forEachValueTertiary?: DynamicValue, textPayload?: DynamicValue) {
  var resultRecord: DynamicValue = {},
    itemListTertiary: DynamicValue[] = [];
  forEachValueTertiary.forEach(function (this: DynamicValue, entryItemCompact?: DynamicValue) {
    var combinedText = entryItemCompact.deviceUuid + "|" + entryItemCompact.modelDataUuid;
    resultRecord[combinedText] = {
      key: combinedText,
      name: entryItemCompact.label,
      unit: entryItemCompact.unit || "",
      values: []
    };
    itemListTertiary.push(combinedText);
  });
  forEachValueSecondary.forEach(function (this: DynamicValue, entryItemComputed?: DynamicValue) {
    if (entryItemComputed) {
      var selectedValueAlternate = entryItemComputed.DeviceUuid || entryItemComputed.device_uuid,
        selectedValueBackup = entryItemComputed.ModelDataUuid || entryItemComputed.model_data_uuid,
        memberValueAuxiliary = resultRecord[selectedValueAlternate + "|" + selectedValueBackup];
      if (memberValueAuxiliary) {
        var getTimeValue = new Date(entryItemComputed.RecordTime || entryItemComputed.record_time).getTime(),
          selectedValueCached = void 0 !== entryItemComputed.DataValue && null !== entryItemComputed.DataValue ? entryItemComputed.DataValue : entryItemComputed.data_value,
          numericValueSenary = Number(selectedValueCached);
        isFinite(getTimeValue) && isFinite(numericValueSenary) && memberValueAuxiliary.values.push([getTimeValue, numericValueSenary]);
      }
    }
  });
  var itemListQuaternary: DynamicValue[] = [],
    itemListQuinary: DynamicValue[] = [],
    numericValueQuinary = 0,
    textPayloadSecondary = "";
  itemListTertiary.forEach(function (this: DynamicValue, entryItemContextual?: DynamicValue) {
    var item20Value = resultRecord[entryItemContextual];
    if (item20Value.values.sort(function (this: DynamicValue, leftItem?: DynamicValue, leftItemSecondary?: DynamicValue) {
      return leftItem[0] - leftItemSecondary[0];
    }), item20Value.values.length) {
      numericValueQuinary += item20Value.values.length;
      !textPayloadSecondary && item20Value.unit && (textPayloadSecondary = item20Value.unit);
      var numericValueSeptenary = 0,
        computedValueNonary = -1 / 0,
        computedValueDenary = 1 / 0,
        numericValueOctonary = 0,
        numericValueNonary = 0;
      item20Value.values.forEach(function (this: DynamicValue, entryItemCurrent?: DynamicValue) {
        numericValueSeptenary += entryItemCurrent[1];
        entryItemCurrent[1] > computedValueNonary && (computedValueNonary = entryItemCurrent[1], numericValueOctonary = entryItemCurrent[0]);
        entryItemCurrent[1] < computedValueDenary && (computedValueDenary = entryItemCurrent[1], numericValueNonary = entryItemCurrent[0]);
      });
      item20Value.stats = {
        avg: numericValueSeptenary / item20Value.values.length,
        max: computedValueNonary,
        min: computedValueDenary,
        maxTime: numericValueOctonary,
        minTime: numericValueNonary,
        count: item20Value.values.length,
        first: item20Value.values[0][1],
        last: item20Value.values[item20Value.values.length - 1][1]
      };
      itemListQuaternary.push({
        name: item20Value.name,
        unit: item20Value.unit,
        data: pushResult(item20Value.values, 400)
      });
      itemListQuinary.push({
        key: entryItemContextual,
        name: item20Value.name,
        avg: isFiniteResultSecondary(item20Value.stats.avg),
        max: isFiniteResultSecondary(computedValueNonary),
        min: isFiniteResultSecondary(computedValueDenary),
        count: item20Value.stats.count
      });
    }
  });
  var itemListSenary: DynamicValue[] = [],
    itemListSeptenary: DynamicValue[] = [],
    literalValue: DynamicValue = null;
  if (itemListTertiary.forEach(function (this: DynamicValue, entryItemDerived?: DynamicValue) {
    !literalValue && resultRecord[entryItemDerived].values.length && (literalValue = resultRecord[entryItemDerived]);
  }), literalValue) {
    var statsValue = literalValue.stats,
      computedValueOctonary = statsValue.max - statsValue.min,
      selectedValueDenary = statsValue.avg !== 0 ? computedValueOctonary / Math.abs(statsValue.avg) * 100 : 0;
    itemListSenary.push({
      label: "平均值",
      value: isFiniteResultSecondary(statsValue.avg),
      unit: literalValue.unit,
      sub: literalValue.name,
      tone: ""
    });
    itemListSenary.push({
      label: "最高值",
      value: isFiniteResultSecondary(statsValue.max),
      unit: literalValue.unit,
      sub: resolveValueTertiary(statsValue.maxTime),
      tone: "is-high"
    });
    itemListSenary.push({
      label: "最低值",
      value: isFiniteResultSecondary(statsValue.min),
      unit: literalValue.unit,
      sub: resolveValueTertiary(statsValue.minTime),
      tone: "is-low"
    });
    itemListSenary.push({
      label: "波动幅度",
      value: selectedValueDenary.toFixed(1),
      unit: "%",
      sub: "极差 " + isFiniteResultSecondary(computedValueOctonary) + (literalValue.unit || ""),
      tone: selectedValueDenary > 30 ? "is-warn" : ""
    });
    var selectedValueAuxiliary = statsValue.first !== 0 ? (statsValue.last - statsValue.first) / Math.abs(statsValue.first) * 100 : 0,
      textPayloadTertiary = "整体保持平稳";
    selectedValueAuxiliary > 3 ? textPayloadTertiary = "整体呈上升趋势" : selectedValueAuxiliary < -3 && (textPayloadTertiary = "整体呈下降趋势");
    itemListSeptenary.push(textPayload.text + "共采集 " + statsValue.count + " 条记录，" + literalValue.name + " 平均 " + isFiniteResultSecondary(statsValue.avg) + (literalValue.unit || "") + "，区间" + textPayloadTertiary + (Math.abs(selectedValueAuxiliary) >= 0.1 ? "（" + (selectedValueAuxiliary > 0 ? "+" : "") + selectedValueAuxiliary.toFixed(1) + "%）" : "") + "。");
    itemListSeptenary.push("峰值 " + isFiniteResultSecondary(statsValue.max) + (literalValue.unit || "") + " 出现在 " + resolveValueTertiary(statsValue.maxTime) + "，谷值 " + isFiniteResultSecondary(statsValue.min) + (literalValue.unit || "") + " 出现在 " + resolveValueTertiary(statsValue.minTime) + "。");
    selectedValueDenary > 30 ? itemListSeptenary.push("波动幅度达 " + selectedValueDenary.toFixed(1) + "%，波动较大，建议结合工况或告警记录排查异常时段。") : selectedValueDenary < 5 && itemListSeptenary.push("波动幅度仅 " + selectedValueDenary.toFixed(1) + "%，运行较为稳定。");
    itemListQuaternary.length > 1 && itemListSeptenary.push("本次共对比 " + itemListQuaternary.length + " 个数据点，各点的平均/极值见上方统计表。");
  }
  return {
    series: itemListQuaternary,
    table: itemListQuinary,
    kpis: itemListSenary,
    insights: itemListSeptenary,
    unit: textPayloadSecondary,
    sampleCount: numericValueQuinary,
    summary: forEachValueTertiary.length + " 个数据点 · " + textPayload.text
  };
}