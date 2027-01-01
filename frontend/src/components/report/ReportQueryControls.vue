<template>
<div class="report-query-controls" :class="['history'===dataset||'realtime'===dataset||String(dataset).startsWith('fill:')?'is-standard-dataset':'is-other-dataset','history'===dataset?'has-sampling':'']">
  <template v-if="!(isExternal)">
    <div class="query-control query-device">
      <label>
        {{ $t('customReport.queryDevice') }}</label>
        <a-tree-select :value="deviceUuids" :tree-data="deviceTree" :replace-fields="{value:'key',title:'text',children:'children'}" tree-checkable="" tree-default-expand-all="" show-search="" tree-node-filter-prop="title" allow-clear="" :max-tag-count="1" :dropdown-style="{maxHeight:'360px',overflow:'auto'}" :loading="devicesLoading" :placeholder="$t('customReport.queryDevicePlaceholder')" @change="changeDevices">
        </a-tree-select>
      </div>
    </template>
    <template v-if="'history'===dataset||'realtime'===dataset||String(dataset).startsWith('fill:')">
      <div class="query-control query-data">
        <label>
          {{ $t('customReport.queryDataPoint') }}</label>
          <a-select :value="dataUuids" mode="multiple" show-search="" option-filter-prop="children" allow-clear="" :max-tag-count="1" :loading="pointsLoading" :disabled="!deviceUuids.length" :placeholder="$t('customReport.queryDataPointPlaceholder')" @change="changeDataPoints">
            <template v-for="item in dataPoints">
              <a-select-option :value="item.uuid" :key="item.uuid">
                {{ item.label }}</a-select-option>
              </template>
            </a-select>
          </div>
        </template>
        <template v-if="'realtime'!==dataset">
          <div class="query-control query-range">
            <label>
              {{ $t('customReport.queryPeriod') }}</label>
              <div class="period-controls">
                <a-select :value="reportQuery.periodType||'day'" @change="changePeriodType">
                  <a-select-option value="shift">
                    {{ $t('customReport.periodShift') }}</a-select-option>
                    <a-select-option value="day">
                      {{ $t('customReport.periodDay') }}</a-select-option>
                      <a-select-option value="week">
                        {{ $t('customReport.periodWeek') }}</a-select-option>
                        <a-select-option value="month">
                          {{ $t('customReport.periodMonth') }}</a-select-option>
                          <a-select-option value="quarter">
                            {{ $t('customReport.periodQuarter') }}</a-select-option>
                            <a-select-option value="year">
                              {{ $t('customReport.periodYear') }}</a-select-option>
                              <a-select-option value="custom">
                                {{ $t('customReport.periodCustom') }}</a-select-option>
                              </a-select>
                              <template v-if="'shift'===reportQuery.periodType">
                                <a-select :value="reportQuery.shiftName||'day'" @change="changeShift">
                                  <a-select-option value="day">
                                    {{ $t('customReport.shiftDay') }}</a-select-option>
                                    <a-select-option value="night">
                                      {{ $t('customReport.shiftNight') }}</a-select-option>
                                      <a-select-option value="custom">
                                        {{ $t('customReport.shiftCustomLabel') }}</a-select-option>
                                      </a-select>
                                    </template>
                                    <template v-if="'shift'!==reportQuery.periodType&amp;&amp;reportQuery.periodType&amp;&amp;'day'!==reportQuery.periodType">
                                      <template v-if="'week'===reportQuery.periodType">
                                        <a-week-picker :value="periodDateValue" :format="$t('customReport.dateFormatWeek')" @change="changePeriodDate">
                                        </a-week-picker>
                                      </template>
                                      <template v-else>
                                        <template v-if="'month'===reportQuery.periodType||'quarter'===reportQuery.periodType">
                                          <a-month-picker :value="periodDateValue" :format="'quarter'===reportQuery.periodType?$t('customReport.dateFormatQuarter'):'YYYY-MM'" @change="changePeriodDate">
                                          </a-month-picker>
                                        </template>
                                        <template v-else>
                                          <template v-if="'year'===reportQuery.periodType">
                                            <a-date-picker :value="periodDateValue" :open="yearPickerOpen" mode="year" format="YYYY" @openChange="(event) => { yearPickerOpen=event; }" @panelChange="changeYear">
                                            </a-date-picker>
                                          </template>
                                          <template v-else>
                                            <template v-if="'custom'===reportQuery.periodType">
                                              <a-range-picker :value="rangePickerValue" :show-time="{format:'HH:mm:ss'}" format="YYYY-MM-DD HH:mm:ss" @change="changeCustomRange">
                                              </a-range-picker>
                                            </template>
                                          </template>
                                        </template>
                                      </template>
                                    </template>
                                    <template v-else>
                                      <a-date-picker :value="periodDateValue" format="YYYY-MM-DD" @change="changePeriodDate">
                                      </a-date-picker>
                                    </template>
                                    <template v-if="'shift'===reportQuery.periodType&amp;&amp;'custom'===reportQuery.shiftName">
                                      <a-time-picker :value="shiftStartValue" format="HH:mm" @change="(event) => { return changeShiftTime('start',event); }">
                                      </a-time-picker>
                                      <a-time-picker :value="shiftEndValue" format="HH:mm" @change="(event) => { return changeShiftTime('end',event); }">
                                      </a-time-picker>
                                    </template>
                                    <template v-if="'custom'!==reportQuery.periodType">
                                      <a-select :value="Number(reportQuery.periodOffset)||0" :aria-label="$t('customReport.periodOffset')" @change="(event) => { return emitValue({periodOffset:event}); }">
                                        <a-select-option :value="0">
                                          {{ $t('customReport.periodCurrentPeriod') }}</a-select-option>
                                          <a-select-option :value="-1">
                                            {{ previousPeriodLabel }}</a-select-option>
                                            <template v-if="!([0,-1].includes(Number(reportQuery.periodOffset)||0))">
                                              <a-select-option :value="Number(reportQuery.periodOffset)">
                                                {{ $t('customReport.periodOffsetBy',{n:reportQuery.periodOffset}) }}
                                              </a-select-option>
                                            </template>
                                          </a-select>
                                        </template>
                                      </div>
                                    </div>
                                  </template>
                                  <div class="query-control query-limit">
                                    <label>
                                      {{ $t('customReport.queryLimit') }}</label>
                                      <a-input-number :value="Number(reportQuery.limit)||200" :disabled="Boolean(reportQuery.aggregate&amp;&amp;'none'!==reportQuery.aggregate)" :min="1" :max="1000" @change="changeLimit">
                                      </a-input-number>
                                    </div>
                                    <template v-if="'history'===dataset">
                                      <div class="query-control query-sampling">
                                        <label>
                                          {{ $t('customReport.propertySampleInterval') }}</label>
                                          <a-input-number :value="Number(reportQuery.sampleIntervalSeconds)||0" :min="0" :max="86400" :disabled="Boolean(reportQuery.aggregate&amp;&amp;'none'!==reportQuery.aggregate)" @change="changeSampleInterval">
                                          </a-input-number>
                                        </div>
                                      </template>
                                    </div>
</template>

<script lang="ts">import { defineLooseComponent } from "@/utils/ComponentFactory";

// any-boundary: restored decompiled component script
import objectSpread from "@babel/runtime/helpers/esm/objectSpread2";
import * as regeneratorRuntime from "regenerator-runtime/runtime";
import * as asyncToGenerator from "@babel/runtime/helpers/asyncToGenerator";
import slicedToArray from "@babel/runtime/helpers/esm/slicedToArray";
import extendsHelper from "@babel/runtime/helpers/esm/extends";
import moment from "moment";
import * as monitorApi from "@/api/services/MonitorApi";
const computedValue: any = moment;
function isArrayResult(this: any, filterValue?: any) {
  return Array.isArray(filterValue) ? filterValue.filter(Boolean) : String(filterValue || "").split(/[,\n]/).map(function(this: any, entryItem?: any) {
    return entryItem.trim();
  }).filter(Boolean);
}
function extendsHelperResult(this: any, itemValue?: any): any {
  return (Array.isArray(itemValue) ? itemValue : []).map(function(this: any, entryItemSecondary?: any) {
    var computedValueSecondary: any = extendsHelperResult(entryItemSecondary.children),
      computedValueTertiary = Number(entryItemSecondary.value && entryItemSecondary.value.type) === 1;
    return extendsHelper(extendsHelper({}, entryItemSecondary), {}, {
      disabled: !computedValueTertiary,
      children: computedValueSecondary
    });
  });
}
export default defineLooseComponent({
  model: {
    prop: "reportQuery",
    event: "input"
  },
  name: "ReportQueryControls",
  props: {
    dataset: {
      type: String,
      default: "history"
    },
    reportQuery: {
      type: Object,
      default: function(this: any) {
        return {};
      }
    }
  },
  data: function(this: any) {
    return {
      deviceTree: [],
      dataPoints: [],
      devicesLoading: false,
      pointsLoading: false,
      requestGeneration: 0,
      yearPickerOpen: false
    };
  },
  computed: {
    previousPeriodLabel: function(this: any) {
      return ({
        shift: this.$t("customReport.periodPreviousShift"),
        day: this.$t("customReport.periodPreviousDay"),
        week: this.$t("customReport.periodPreviousWeek"),
        month: this.$t("customReport.periodPreviousMonth"),
        quarter: this.$t("customReport.periodPreviousQuarter"),
        year: this.$t("customReport.periodPreviousYear")
      } as Record<string, any>)[this.reportQuery.periodType || "day"];
    },
    isExternal: function(this: any) {
      return String(this.dataset || "").startsWith("external:");
    },
    deviceUuids: function(this: any) {
      return isArrayResult(this.reportQuery.deviceUuids || this.reportQuery.deviceUuidsText);
    },
    dataUuids: function(this: any) {
      return isArrayResult(this.reportQuery.dataUuids || this.reportQuery.dataUuidsText);
    },
    rangePickerValue: function(this: any) {
      var selectedValue = this.reportQuery.startTime ? computedValue.a(this.reportQuery.startTime) : null,
        selectedValueSecondary = this.reportQuery.endTime ? computedValue.a(this.reportQuery.endTime) : null;
      return selectedValue && selectedValueSecondary && selectedValue.isValid() && selectedValueSecondary.isValid() ? [selectedValue, selectedValueSecondary] : [];
    },
    periodDateValue: function(this: any) {
      var selectedValueTertiary = this.reportQuery.periodDate ? computedValue.a(this.reportQuery.periodDate) : computedValue.a();
      return selectedValueTertiary.isValid() ? selectedValueTertiary : null;
    },
    shiftStartValue: function(this: any) {
      return this.reportQuery.shift && this.reportQuery.shift.start ? computedValue.a(this.reportQuery.shift.start, "HH:mm") : null;
    },
    shiftEndValue: function(this: any) {
      return this.reportQuery.shift && this.reportQuery.shift.end ? computedValue.a(this.reportQuery.shift.end, "HH:mm") : null;
    }
  },
  watch: {
    dataset: function(this: any) {
      this.loadDataPoints(this.deviceUuids, this.dataUuids);
    },
    "reportQuery.deviceUuids": {
      deep: true,
      handler: function(this: any, currentValue?: any, fieldValue?: any) {
        JSON.stringify(currentValue || []) !== JSON.stringify(fieldValue || []) && this.loadDataPoints(isArrayResult(currentValue), this.dataUuids);
      }
    }
  },
  mounted: function(this: any) {
    this.loadDevices();
  },
  beforeDestroy: function(this: any) {
    this.requestGeneration += 1;
  },
  methods: {
    emitValue: function(this: any, entryValue?: any) {
      this.$emit("input", extendsHelper(extendsHelper({}, this.reportQuery), entryValue));
    },
    loadDevices: function(this: any) {
      var componentInstance = this;
      return asyncToGenerator.a(regeneratorRuntime.a().mark(function resolveValue(this: any) {
        var localValue: any, currentValueSecondary: any;
        return regeneratorRuntime.a().wrap(function(this: any, prevValue?: any) {
          for (;;) switch (prevValue.prev = prevValue.next) {
            case 0:
              return componentInstance.devicesLoading = true, prevValue.prev = 1, prevValue.next = 4, monitorApi.monitorTree();
            case 4:
              if (localValue = prevValue.sent, (currentValueSecondary = localValue && localValue.data) && Number(currentValueSecondary.code) === 0) {
                prevValue.next = 8;
                break;
              }
              throw new Error(componentInstance.$t("customReport.operationFailed"));
            case 8:
              return componentInstance.deviceTree = extendsHelperResult(currentValueSecondary.list), prevValue.next = 11, componentInstance.loadDataPoints(componentInstance.deviceUuids, componentInstance.dataUuids);
            case 11:
              prevValue.next = 16;
              break;
            case 13:
              prevValue.prev = 13;
              prevValue.t0 = prevValue.catch(1);
              componentInstance.$message.error(prevValue.t0.message || componentInstance.$t("customReport.operationFailed"));
            case 16:
              return prevValue.prev = 16, componentInstance.devicesLoading = false, prevValue.finish(16);
            case 19:
            case "end":
              return prevValue.stop();
          }
        }, resolveValue, null, [[1, 13, 16, 19]]);
      }))();
    },
    loadDataPoints: function(this: any, lengthValue?: any, _extraArg2?: any, _extraArg3?: any, _extraArg4?: any, _extraArg5?: any, _extraArg6?: any, _extraArg7?: any, _extraArg8?: any) {
      var currentValueTertiary = arguments,
        componentInstanceSecondary = this;
      return asyncToGenerator.a(regeneratorRuntime.a().mark(function resolveValueSecondary(this: any) {
        var currentValueQuaternary: any, currentValueQuinary: any, currentValueSenary: any, currentValueSeptenary: any, currentValueOctonary: any, currentValueNonary: any, currentValueDenary: any;
        return regeneratorRuntime.a().wrap(function(this: any, iteratorState?: any) {
          for (;;) switch (iteratorState.prev = iteratorState.next) {
            case 0:
              if (currentValueQuaternary = currentValueTertiary.length > 1 && void 0 !== currentValueTertiary[1] ? currentValueTertiary[1] : [], (["history", "realtime"].includes(componentInstanceSecondary.dataset) || String(componentInstanceSecondary.dataset || "").startsWith("fill:")) && lengthValue.length) {
                iteratorState.next = 6;
                break;
              }
              return componentInstanceSecondary.requestGeneration += 1, componentInstanceSecondary.dataPoints = [], componentInstanceSecondary.pointsLoading = false, iteratorState.abrupt("return");
            case 6:
              return currentValueQuinary = ++componentInstanceSecondary.requestGeneration, componentInstanceSecondary.dataPoints = [], componentInstanceSecondary.pointsLoading = true, iteratorState.prev = 9, iteratorState.next = 12, monitorApi.getDeviceModelDataList({
                SelectDevice: lengthValue,
                getType: 2
              });
            case 12:
              if (currentValueSenary = iteratorState.sent, (currentValueSeptenary = currentValueSenary && currentValueSenary.data) && Number(currentValueSeptenary.code) === 0) {
                iteratorState.next = 16;
                break;
              }
              throw new Error(componentInstanceSecondary.$t("customReport.operationFailed"));
            case 16:
              if (currentValueOctonary = [], (currentValueSeptenary.list || []).forEach(function(this: any, entryItemTertiary?: any) {
                (entryItemTertiary.DataList || []).forEach(function(this: any, entryItemQuaternary?: any) {
                  var selectedValueQuaternary = entryItemQuaternary.uuid || entryItemQuaternary.Uuid;
                  selectedValueQuaternary && currentValueOctonary.push({
                    uuid: selectedValueQuaternary,
                    label: "".concat(entryItemTertiary.lable || entryItemTertiary.label || componentInstanceSecondary.$t("customReport.queryDevice"), " / ").concat(entryItemQuaternary.name || entryItemQuaternary.Name || componentInstanceSecondary.$t("customReport.unnamedDataPoint"))
                  });
                });
              }), currentValueQuinary === componentInstanceSecondary.requestGeneration) {
                iteratorState.next = 21;
                break;
              }
              return iteratorState.abrupt("return");
            case 21:
              currentValueNonary = new Set();
              componentInstanceSecondary.dataPoints = currentValueOctonary.filter(function(this: any, entryItemQuinary?: any) {
                return !currentValueNonary.has(entryItemQuinary.uuid) && (currentValueNonary.add(entryItemQuinary.uuid), true);
              });
              currentValueDenary = new Set(componentInstanceSecondary.dataPoints.map(function(this: any, entryItemSenary?: any) {
                return entryItemSenary.uuid;
              }));
              componentInstanceSecondary.emitValue({
                dataUuids: currentValueQuaternary.filter(function(this: any, entryItemSeptenary?: any) {
                  return currentValueDenary.has(entryItemSeptenary);
                })
              });
              iteratorState.next = 30;
              break;
            case 27:
              iteratorState.prev = 27;
              iteratorState.t0 = iteratorState.catch(9);
              currentValueQuinary === componentInstanceSecondary.requestGeneration && (componentInstanceSecondary.dataPoints = [], componentInstanceSecondary.$message.error(iteratorState.t0.message || componentInstanceSecondary.$t("customReport.operationFailed")));
            case 30:
              return iteratorState.prev = 30, currentValueQuinary === componentInstanceSecondary.requestGeneration && (componentInstanceSecondary.pointsLoading = false), iteratorState.finish(30);
            case 33:
            case "end":
              return iteratorState.stop();
          }
        }, resolveValueSecondary, null, [[9, 27, 30, 33]]);
      }))();
    },
    changeDevices: function(this: any, dataValue?: any) {
      var computedValueQuaternary = isArrayResult(dataValue);
      this.emitValue({
        deviceUuids: computedValueQuaternary,
        dataUuids: []
      });
      this.loadDataPoints(computedValueQuaternary, []);
    },
    changeDataPoints: function(this: any, optionValue?: any) {
      this.emitValue({
        dataUuids: isArrayResult(optionValue)
      });
    },
    changeRange: function(this: any, inputValue?: any) {
      if ("custom" !== inputValue || this.reportQuery.startTime) this.emitValue({
        range: inputValue,
        startTime: "custom" === inputValue ? this.reportQuery.startTime : "",
        endTime: "custom" === inputValue ? this.reportQuery.endTime : ""
      });else {
        var resolvedValue = computedValue.a();
        this.emitValue({
          range: inputValue,
          startTime: resolvedValue.clone().subtract(24, "hours").format("YYYY-MM-DD HH:mm:ss"),
          endTime: resolvedValue.format("YYYY-MM-DD HH:mm:ss")
        });
      }
    },
    changeCustomRange: function(this: any, resultValue?: any) {
      var selectedValueQuinary = resultValue || [],
        computedValueQuinary = slicedToArray(selectedValueQuinary, 2),
        memberValue = computedValueQuinary[0],
        memberValueSecondary = computedValueQuinary[1];
      this.emitValue({
        periodType: "custom",
        range: "custom",
        startTime: memberValue ? memberValue.format("YYYY-MM-DD HH:mm:ss") : "",
        endTime: memberValueSecondary ? memberValueSecondary.format("YYYY-MM-DD HH:mm:ss") : ""
      });
    },
    changePeriodType: function(this: any, cellValue?: any) {
      var resolvedValueSecondary = computedValue.a();
      "custom" !== cellValue || this.reportQuery.startTime ? this.emitValue({
        periodType: cellValue,
        periodDate: this.reportQuery.periodDate || resolvedValueSecondary.format("YYYY-MM-DD"),
        shiftName: this.reportQuery.shiftName || "day",
        shift: this.reportQuery.shift || {
          start: "08:00",
          end: "20:00"
        }
      }) : this.emitValue({
        periodType: cellValue,
        startTime: resolvedValueSecondary.clone().subtract(24, "hours").format("YYYY-MM-DD HH:mm:ss"),
        endTime: resolvedValueSecondary.format("YYYY-MM-DD HH:mm:ss")
      });
    },
    changePeriodDate: function(this: any, formatValue?: any) {
      formatValue && this.emitValue({
        periodDate: formatValue.format("YYYY-MM-DD")
      });
    },
    changeYear: function(this: any, rowValue?: any) {
      this.yearPickerOpen = false;
      this.changePeriodDate(rowValue);
    },
    changeShift: function(this: any, payloadValue?: any) {
      this.emitValue({
        shiftName: payloadValue,
        shift: "custom" === payloadValue ? this.reportQuery.shift || {
          start: "08:00",
          end: "20:00"
        } : ({
          day: {
            start: "08:00",
            end: "20:00"
          },
          night: {
            start: "20:00",
            end: "08:00"
          }
        } as Record<string, any>)[payloadValue]
      });
    },
    changeShiftTime: function(this: any, fieldValueSecondary?: any, formatValueSecondary?: any) {
      formatValueSecondary && this.emitValue({
        shift: extendsHelper(extendsHelper({}, this.reportQuery.shift || {}), {}, objectSpread({}, fieldValueSecondary, formatValueSecondary.format("HH:mm")))
      });
    },
    changeLimit: function(this: any, fieldValueTertiary?: any) {
      this.emitValue({
        limit: Number(fieldValueTertiary) || 200
      });
    },
    changeSampleInterval: function(this: any, fieldValueQuaternary?: any) {
      this.emitValue({
        sampleIntervalSeconds: Number(fieldValueQuaternary) || 0
      });
    }
  }
});
</script>
<style>
.report-query-controls[data-v-70e03240]{display:grid;width:100%;max-width:100%;gap:10px 12px;-webkit-box-align:start;-ms-flex-align:start;align-items:start;min-width:0;-webkit-box-sizing:border-box;box-sizing:border-box}.report-query-controls.is-standard-dataset[data-v-70e03240]{grid-template-columns:repeat(12,minmax(0,1fr))}.report-query-controls.is-other-dataset[data-v-70e03240]{grid-template-columns:minmax(280px,1fr) 112px}.query-control[data-v-70e03240]{display:grid;min-width:0;grid-template-rows:18px 32px;-ms-flex-line-pack:start;align-content:start;align-self:start}.query-control label[data-v-70e03240]{display:block;height:18px;margin:0 0 2px;overflow:hidden;color:#5b6a73;font-size:12px;line-height:18px;text-overflow:ellipsis;white-space:nowrap}.query-control[data-v-70e03240] .ant-calendar-picker,.query-control[data-v-70e03240] .ant-input-number,.query-control[data-v-70e03240] .ant-select,.query-control[data-v-70e03240] .ant-time-picker{width:100%;min-width:0;-webkit-box-sizing:border-box;box-sizing:border-box;display:block;height:32px!important;min-height:32px;max-height:32px;-ms-flex-item-align:start;align-self:start}.query-control[data-v-70e03240] .ant-select-selection{height:32px;min-height:32px;max-height:32px;-webkit-box-sizing:border-box;box-sizing:border-box;border-radius:4px}.query-control[data-v-70e03240] .ant-select-selection--single{height:32px;line-height:30px}.query-control[data-v-70e03240] .ant-select-selection--multiple{height:32px!important;min-height:32px;max-height:32px;overflow:hidden;padding:1px 26px 1px 4px;-webkit-box-sizing:border-box;box-sizing:border-box}.query-control[data-v-70e03240] .ant-select-selection__rendered{line-height:30px}.query-control[data-v-70e03240] .ant-select-selection--multiple .ant-select-selection__rendered{height:28px;max-height:28px;margin-right:4px;margin-left:0;overflow:hidden;line-height:28px;white-space:nowrap}.query-control[data-v-70e03240] .ant-select-selection--multiple .ant-select-selection__rendered>ul{display:-webkit-box;display:-ms-flexbox;display:flex;height:28px;-ms-flex-wrap:nowrap;flex-wrap:nowrap;-webkit-box-align:center;-ms-flex-align:center;align-items:center;overflow:hidden;white-space:nowrap}.query-control[data-v-70e03240] .ant-select-selection--multiple .ant-select-selection__rendered>ul>li{-webkit-box-flex:0;-ms-flex:0 0 auto;flex:0 0 auto}.query-control[data-v-70e03240] .ant-select-selection--multiple .ant-select-selection__choice{height:24px;max-width:180px;margin:2px 4px 0 0;overflow:hidden;line-height:22px;text-overflow:ellipsis;white-space:nowrap}.query-device[data-v-70e03240] .ant-select-selection--multiple .ant-select-selection__choice{max-width:min(240px,calc(100% - 58px))}.query-control[data-v-70e03240] .ant-calendar-picker-input,.query-control[data-v-70e03240] .ant-time-picker-input{height:32px;-webkit-box-sizing:border-box;box-sizing:border-box;border-radius:4px}.query-control[data-v-70e03240] .ant-input-number-input{height:30px!important;line-height:30px}.period-controls[data-v-70e03240]{display:grid;grid-template-columns:minmax(84px,.72fr) minmax(128px,1.28fr) minmax(100px,.9fr);gap:8px;min-width:0}.period-controls>[data-v-70e03240]{min-width:0}.query-device[data-v-70e03240]{grid-column:span 4}.query-data[data-v-70e03240]{grid-column:span 8}.query-range[data-v-70e03240]{grid-column:span 8;grid-template-rows:18px auto}.query-limit[data-v-70e03240],.query-sampling[data-v-70e03240]{grid-column:span 2;width:auto;max-width:none}.query-limit[data-v-70e03240] .ant-input-number{width:100%!important}@media (max-width:1040px){.report-query-controls.is-other-dataset[data-v-70e03240],.report-query-controls.is-standard-dataset[data-v-70e03240]{grid-template-columns:repeat(2,minmax(0,1fr))}.query-data[data-v-70e03240],.query-device[data-v-70e03240],.query-limit[data-v-70e03240],.query-range[data-v-70e03240],.query-sampling[data-v-70e03240]{grid-column:span 1}.query-limit[data-v-70e03240] .ant-input-number{width:100%!important}.period-controls[data-v-70e03240]{grid-template-columns:minmax(78px,.7fr) minmax(120px,1.3fr)}}@media (max-width:560px){.report-query-controls.is-other-dataset[data-v-70e03240],.report-query-controls.is-standard-dataset[data-v-70e03240]{grid-template-columns:minmax(0,1fr)}}.external-controls[data-v-397f9c67]{display:grid;gap:10px;margin-top:12px;padding:12px 0 0;background:transparent;border:0;border-top:1px dashed #dde6e9;border-radius:0}.external-mode-row[data-v-397f9c67]{-webkit-box-pack:justify;-ms-flex-pack:justify;justify-content:space-between}.external-mode-row[data-v-397f9c67],.sql-toolbar[data-v-397f9c67]{display:-webkit-box;display:-ms-flexbox;display:flex;-webkit-box-align:center;-ms-flex-align:center;align-items:center;gap:12px;-ms-flex-wrap:wrap;flex-wrap:wrap}.sql-hint[data-v-397f9c67]{color:#8a949c;font-size:12px}.sql-success[data-v-397f9c67]{color:#2f855a;font-size:12px}.sql-error[data-v-397f9c67]{color:#c53030;font-size:12px}.external-control[data-v-397f9c67] textarea.ant-input{font-family:Consolas,Monaco,monospace;font-size:12px}.external-control-row[data-v-397f9c67]{display:grid;grid-template-columns:minmax(150px,.8fr) minmax(240px,1.7fr);gap:12px;min-width:0}.mappings-row[data-v-397f9c67],.values-row[data-v-397f9c67]{grid-template-columns:repeat(3,minmax(0,1fr))}.values-row[data-v-397f9c67]{grid-template-columns:repeat(2,minmax(0,1fr))}.external-control[data-v-397f9c67]{min-width:0}.external-control label[data-v-397f9c67]{display:block;height:18px;margin-bottom:2px;overflow:hidden;color:#5b6a73;font-size:12px;line-height:18px;text-overflow:ellipsis;white-space:nowrap}.external-control[data-v-397f9c67] .ant-select{width:100%}.external-control[data-v-397f9c67] .ant-select-selection--single{height:32px;line-height:30px}.external-control[data-v-397f9c67] .ant-select-selection--multiple{height:32px!important;min-height:32px;max-height:32px;overflow:hidden;padding:1px 24px 1px 4px;-webkit-box-sizing:border-box;box-sizing:border-box}.external-control[data-v-397f9c67] .ant-select-selection__rendered{line-height:30px}.external-control[data-v-397f9c67] .ant-select-selection--multiple .ant-select-selection__rendered{height:30px;max-height:30px;margin-right:4px;margin-left:0;overflow:hidden;line-height:30px;white-space:nowrap}.external-control[data-v-397f9c67] .ant-select-selection--multiple .ant-select-selection__rendered>ul{height:30px;overflow:hidden;white-space:nowrap}.external-control[data-v-397f9c67] .ant-select-selection__choice{max-width:112px;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}.external-control[data-v-397f9c67] .ant-select-selection__choice__content{overflow:hidden;text-overflow:ellipsis;white-space:nowrap}.external-empty[data-v-397f9c67]{color:#8a949c;font-size:12px}@media (max-width:760px){.external-control-row[data-v-397f9c67],.mappings-row[data-v-397f9c67],.values-row[data-v-397f9c67]{grid-template-columns:1fr}}
</style>
