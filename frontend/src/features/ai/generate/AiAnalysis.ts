// any-boundary: extracted AI data analysis logic
import * as regeneratorRuntime from "regenerator-runtime/runtime";
import * as asyncToGenerator from "@babel/runtime/helpers/asyncToGenerator";
import * as dataHistoryApi from "@/api/services/DataHistoryApi";
function pushResult(this: any, lengthValueSecondary?: any, fieldValueSecondary?: any) {
  if (lengthValueSecondary.length <= fieldValueSecondary) return lengthValueSecondary;
  for (var ceilValue = Math.ceil(lengthValueSecondary.length / fieldValueSecondary), itemListSecondary: any[] = [], numericValueQuaternary = 0; numericValueQuaternary < lengthValueSecondary.length; numericValueQuaternary += ceilValue) itemListSecondary.push(lengthValueSecondary[numericValueQuaternary]);
  return itemListSecondary.push(lengthValueSecondary[lengthValueSecondary.length - 1]), itemListSecondary;
}
function isFiniteResultSecondary(this: any, payloadValue?: any) {
  var numericValueTertiary = Number(payloadValue);
  return isFinite(numericValueTertiary) ? Math.abs(numericValueTertiary) >= 1000 ? numericValueTertiary.toFixed(0) : Number.isInteger(numericValueTertiary) ? String(numericValueTertiary) : numericValueTertiary.toFixed(2) : "-";
}
var handleActionSecondary = function(this: any, cellValue?: any) {
  return cellValue < 10 ? "0" + cellValue : "" + cellValue;
};
function resolveValueTertiary(this: any, rowValue?: any) {
  var dateValue = new Date(rowValue);
  return handleActionSecondary(dateValue.getMonth() + 1) + "-" + handleActionSecondary(dateValue.getDate()) + " " + handleActionSecondary(dateValue.getHours()) + ":" + handleActionSecondary(dateValue.getMinutes());
}
export function detectRange(this: any, fieldValueSeptenary?: any) {
      return fieldValueSeptenary ? /(近|最近|过去)?\s*(30\s*天|30日|一个月)/.test(fieldValueSeptenary) ? "30d" : /(近|最近|过去)?\s*(7\s*天|7日|七日|一周)/.test(fieldValueSeptenary) ? "7d" : /(近|最近|过去)?\s*(24\s*小时|1\s*天|一天|今日|今天|昨天)/.test(fieldValueSeptenary) ? "24h" : /(近|最近|过去)?\s*(1\s*小时|一小时|60\s*分钟)/.test(fieldValueSeptenary) ? "1h" : "" : "";
}
export function autoMatchPoints(this: any, indexOfValue?: any) {
      if (!indexOfValue || !this.pointOptions.length) return [];
      var derivedListTertiary = this.pointOptions.filter(function(this: any, entryItemDenary?: any) {
        return entryItemDenary.name && indexOfValue.indexOf(entryItemDenary.name) > -1;
      });
      return derivedListTertiary.length ? derivedListTertiary.map(function(this: any, entryItemAuxiliary?: any) {
        return entryItemAuxiliary.value;
      }) : this.pointOptions.filter(function(this: any, entryItemAlternate?: any) {
        return entryItemAlternate.label && indexOfValue.indexOf(entryItemAlternate.label.split(" · ")[0]) > -1;
      }).slice(0, 3).map(function(this: any, entryItemBackup?: any) {
        return entryItemBackup.value;
      });
}
export function rerunAnalysis(this: any) {
      this.runAnalysis();
}
export function runAnalysis(this: any) {
      var componentInstanceSenary = this;
      return asyncToGenerator.a(regeneratorRuntime.a().mark(function resolveValueSeptenary(this: any) {
        var currentValueCaptured: any, currentValueCombined: any, currentValueCompact: any, currentValueComputed: any, currentValueContextual: any, currentValueCurrent: any, currentValueDerived: any, currentValueDetailed: any, currentValueEffective: any;
        return regeneratorRuntime.a().wrap(function(this: any, iteratorStateTertiary?: any) {
          for (;;) switch (iteratorStateTertiary.prev = iteratorStateTertiary.next) {
            case 0:
              if (componentInstanceSenary.analysisError = "", !componentInstanceSenary.analysisLoading) {
                iteratorStateTertiary.next = 3;
                break;
              }
              return iteratorStateTertiary.abrupt("return");
            case 3:
              if ((currentValueCaptured = componentInstanceSenary.detectRange(componentInstanceSenary.prompt)) && (componentInstanceSenary.rangeKey = currentValueCaptured), componentInstanceSenary.selectedPoints.length || !componentInstanceSenary.prompt.trim()) {
                iteratorStateTertiary.next = 17;
                break;
              }
              if (componentInstanceSenary.devicesLoaded) {
                iteratorStateTertiary.next = 9;
                break;
              }
              return iteratorStateTertiary.next = 9, componentInstanceSenary.loadDevices();
            case 9:
              if (componentInstanceSenary.selectedDevices.length) {
                iteratorStateTertiary.next = 15;
                break;
              }
              if (!(currentValueCombined = componentInstanceSenary.devices.filter(function(this: any, entryItemCached?: any) {
                return componentInstanceSenary.prompt.indexOf(entryItemCached.label) > -1;
              })[0])) {
                iteratorStateTertiary.next = 15;
                break;
              }
              return componentInstanceSenary.selectedDevices = [currentValueCombined.value], iteratorStateTertiary.next = 15, componentInstanceSenary.loadDataPoints();
            case 15:
              (currentValueCompact = componentInstanceSenary.autoMatchPoints(componentInstanceSenary.prompt)).length && (componentInstanceSenary.selectedPoints = currentValueCompact);
            case 17:
              if (componentInstanceSenary.selectedPoints.length) {
                iteratorStateTertiary.next = 20;
                break;
              }
              return componentInstanceSenary.$message.warning("请先选择要分析的数据点"), iteratorStateTertiary.abrupt("return");
            case 20:
              if ((currentValueComputed = componentInstanceSenary.pointOptions.filter(function(this: any, entryItemCandidate?: any) {
                return componentInstanceSenary.selectedPoints.indexOf(entryItemCandidate.value) > -1;
              })).length) {
                iteratorStateTertiary.next = 24;
                break;
              }
              return componentInstanceSenary.$message.warning("所选数据点已失效，请重新选择"), iteratorStateTertiary.abrupt("return");
            case 24:
              return currentValueContextual = componentInstanceSenary.rangeOptions.filter(function(this: any, entryItemCaptured?: any) {
                return entryItemCaptured.key === componentInstanceSenary.rangeKey;
              })[0] || componentInstanceSenary.rangeOptions[1], componentInstanceSenary.analysisLoading = true, iteratorStateTertiary.prev = 26, currentValueCurrent = currentValueComputed.map(function(this: any, entryItemCombined?: any) {
                return {
                  DeviceUuid: entryItemCombined.deviceUuid,
                  ModelDataUuid: entryItemCombined.modelDataUuid
                };
              }), iteratorStateTertiary.next = 30, dataHistoryApi.getTrendChartData({
                TimeIn: currentValueContextual.bucket || 10,
                HistoryTime: currentValueContextual.minutes,
                List: currentValueCurrent
              });
            case 30:
              if (currentValueDerived = iteratorStateTertiary.sent, !(currentValueDetailed = currentValueDerived && currentValueDerived.data ? currentValueDerived.data : currentValueDerived) || currentValueDetailed.code === 0) {
                iteratorStateTertiary.next = 36;
                break;
              }
              return componentInstanceSenary.analysisError = currentValueDetailed && currentValueDetailed.msg || "读取历史数据失败", componentInstanceSenary.analysisResult = null, iteratorStateTertiary.abrupt("return");
            case 36:
              currentValueEffective = currentValueDetailed && Array.isArray(currentValueDetailed.data) ? currentValueDetailed.data : [];
              componentInstanceSenary.analysisResult = componentInstanceSenary.buildAnalysis(currentValueEffective, currentValueComputed, currentValueContextual);
              componentInstanceSenary.analysisResult.series.length || (componentInstanceSenary.analysisError = "所选时间范围内没有历史数据：请确认数据点已开启「记录」，或换一个更长的时间范围");
              iteratorStateTertiary.next = 45;
              break;
            case 41:
              iteratorStateTertiary.prev = 41;
              iteratorStateTertiary.t0 = iteratorStateTertiary.catch(26);
              componentInstanceSenary.analysisError = "读取历史数据失败：" + (iteratorStateTertiary.t0 && iteratorStateTertiary.t0.message ? iteratorStateTertiary.t0.message : iteratorStateTertiary.t0);
              componentInstanceSenary.analysisResult = null;
            case 45:
              return iteratorStateTertiary.prev = 45, componentInstanceSenary.analysisLoading = false, iteratorStateTertiary.finish(45);
            case 48:
            case "end":
              return iteratorStateTertiary.stop();
          }
        }, resolveValueSeptenary, null, [[26, 41, 45, 48]]);
      }))();
}
export function buildAnalysis(this: any, forEachValueSecondary?: any, forEachValueTertiary?: any, textValue?: any) {
      var resultRecord: any = {},
        itemListTertiary: any[] = [];
      forEachValueTertiary.forEach(function(this: any, entryItemCompact?: any) {
        var combinedText = entryItemCompact.deviceUuid + "|" + entryItemCompact.modelDataUuid;
        resultRecord[combinedText] = {
          key: combinedText,
          name: entryItemCompact.label,
          unit: entryItemCompact.unit || "",
          values: []
        };
        itemListTertiary.push(combinedText);
      });
      forEachValueSecondary.forEach(function(this: any, entryItemComputed?: any) {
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
      var itemListQuaternary: any[] = [],
        itemListQuinary: any[] = [],
        numericValueQuinary = 0,
        textValueSecondary = "";
      itemListTertiary.forEach(function(this: any, entryItemContextual?: any) {
        var item20Value = resultRecord[entryItemContextual];
        if (item20Value.values.sort(function(this: any, leftItem?: any, leftItemSecondary?: any) {
          return leftItem[0] - leftItemSecondary[0];
        }), item20Value.values.length) {
          numericValueQuinary += item20Value.values.length;
          !textValueSecondary && item20Value.unit && (textValueSecondary = item20Value.unit);
          var numericValueSeptenary = 0,
            computedValueNonary = -1 / 0,
            computedValueDenary = 1 / 0,
            numericValueOctonary = 0,
            numericValueNonary = 0;
          item20Value.values.forEach(function(this: any, entryItemCurrent?: any) {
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
      var itemListSenary: any[] = [],
        itemListSeptenary: any[] = [],
        literalValue: any = null;
      if (itemListTertiary.forEach(function(this: any, entryItemDerived?: any) {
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
          textValueTertiary = "整体保持平稳";
        selectedValueAuxiliary > 3 ? textValueTertiary = "整体呈上升趋势" : selectedValueAuxiliary < -3 && (textValueTertiary = "整体呈下降趋势");
        itemListSeptenary.push(textValue.text + "共采集 " + statsValue.count + " 条记录，" + literalValue.name + " 平均 " + isFiniteResultSecondary(statsValue.avg) + (literalValue.unit || "") + "，区间" + textValueTertiary + (Math.abs(selectedValueAuxiliary) >= 0.1 ? "（" + (selectedValueAuxiliary > 0 ? "+" : "") + selectedValueAuxiliary.toFixed(1) + "%）" : "") + "。");
        itemListSeptenary.push("峰值 " + isFiniteResultSecondary(statsValue.max) + (literalValue.unit || "") + " 出现在 " + resolveValueTertiary(statsValue.maxTime) + "，谷值 " + isFiniteResultSecondary(statsValue.min) + (literalValue.unit || "") + " 出现在 " + resolveValueTertiary(statsValue.minTime) + "。");
        selectedValueDenary > 30 ? itemListSeptenary.push("波动幅度达 " + selectedValueDenary.toFixed(1) + "%，波动较大，建议结合工况或告警记录排查异常时段。") : selectedValueDenary < 5 && itemListSeptenary.push("波动幅度仅 " + selectedValueDenary.toFixed(1) + "%，运行较为稳定。");
        itemListQuaternary.length > 1 && itemListSeptenary.push("本次共对比 " + itemListQuaternary.length + " 个数据点，各点的平均/极值见上方统计表。");
      }
      return {
        series: itemListQuaternary,
        table: itemListQuinary,
        kpis: itemListSenary,
        insights: itemListSeptenary,
        unit: textValueSecondary,
        sampleCount: numericValueQuinary,
        summary: forEachValueTertiary.length + " 个数据点 · " + textValue.text
      };
}
