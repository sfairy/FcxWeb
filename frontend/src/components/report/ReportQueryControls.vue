<template>
<div :class="['history'===dataset||'realtime'===dataset||String(dataset).startsWith('fill:')?'is-standard-dataset':'is-other-dataset','history'===dataset?'has-sampling':'']" class="report-query-controls">
  <template v-if="isExternal">
  </template>
  <template v-else>
    <div class="query-control query-device">
      <label>
        {{ $t("customReport.queryDevice") }}</label>
        <a-tree-select :value="deviceUuids" :tree-data="deviceTree" :replace-fields="{value:'key',title:'text',children:'children'}" tree-checkable="" tree-default-expand-all="" show-search="" tree-node-filter-prop="title" allow-clear="" max-tag-count="1" :dropdown-style="{maxHeight:'360px',overflow:'auto'}" :loading="devicesLoading" :placeholder="$t('customReport.queryDevicePlaceholder')" @change="changeDevices">
        </a-tree-select>
      </div>
    </template>
    <template v-if="'history'===dataset||'realtime'===dataset||String(dataset).startsWith('fill:')">
      <div class="query-control query-data">
        <label>
          {{ $t("customReport.queryDataPoint") }}</label>
          <a-select :value="dataUuids" mode="multiple" show-search="" option-filter-prop="children" allow-clear="" max-tag-count="1" :loading="pointsLoading" :disabled="!deviceUuids.length" :placeholder="$t('customReport.queryDataPointPlaceholder')" @change="changeDataPoints">
          </a-select>
        </div>
      </template>
      <template v-else>
      </template>
      <template v-if="'realtime'!==dataset">
        <div class="query-control query-range">
          <label>
            {{ $t("customReport.queryPeriod") }}</label>
            <div class="period-controls">
              <a-select :value="value.periodType||'day'" @change="changePeriodType">
                <a-select-option value="shift">
                  {{ $t("customReport.periodShift") }}</a-select-option>
                  <a-select-option value="day">
                    {{ $t("customReport.periodDay") }}</a-select-option>
                    <a-select-option value="week">
                      {{ $t("customReport.periodWeek") }}</a-select-option>
                      <a-select-option value="month">
                        {{ $t("customReport.periodMonth") }}</a-select-option>
                        <a-select-option value="quarter">
                          {{ $t("customReport.periodQuarter") }}</a-select-option>
                          <a-select-option value="year">
                            {{ $t("customReport.periodYear") }}</a-select-option>
                            <a-select-option value="custom">
                              {{ $t("customReport.periodCustom") }}</a-select-option>
                            </a-select>
                            <template v-if="'shift'===value.periodType">
                              <a-select :value="value.shiftName||'day'" @change="changeShift">
                                <a-select-option value="day">
                                  {{ $t("customReport.shiftDay") }}</a-select-option>
                                  <a-select-option value="night">
                                    {{ $t("customReport.shiftNight") }}</a-select-option>
                                    <a-select-option value="custom">
                                      {{ $t("customReport.shiftCustomLabel") }}</a-select-option>
                                    </a-select>
                                  </template>
                                  <template v-else>
                                  </template>
                                  <template v-if="'shift'!==value.periodType&&value.periodType&&'day'!==value.periodType">
                                    <template v-if="'week'===value.periodType">
                                      <a-week-picker :value="periodDateValue" :format="$t('customReport.dateFormatWeek')" @change="changePeriodDate">
                                      </a-week-picker>
                                    </template>
                                    <template v-else>
                                      <template v-if="'month'===value.periodType||'quarter'===value.periodType">
                                        <a-month-picker :value="periodDateValue" :format="'quarter'===value.periodType?$t('customReport.dateFormatQuarter'):'YYYY-MM'" @change="changePeriodDate">
                                        </a-month-picker>
                                      </template>
                                      <template v-else>
                                        <template v-if="'year'===value.periodType">
                                          <a-date-picker :value="periodDateValue" :open="yearPickerOpen" mode="year" format="YYYY" @openChange="(openChangeEvent) => { yearPickerOpen=openChangeEvent; }" @panelChange="changeYear">
                                          </a-date-picker>
                                        </template>
                                        <template v-else>
                                          <template v-if="'custom'===value.periodType">
                                            <a-range-picker :value="rangePickerValue" :show-time="{format:'HH:mm:ss'}" format="YYYY-MM-DD HH:mm:ss" @change="changeCustomRange">
                                            </a-range-picker>
                                          </template>
                                          <template v-else>
                                          </template>
                                        </template>
                                      </template>
                                    </template>
                                  </template>
                                  <template v-else>
                                    <a-date-picker :value="periodDateValue" format="YYYY-MM-DD" @change="changePeriodDate">
                                    </a-date-picker>
                                  </template>
                                  <template v-if="'shift'===value.periodType&&'custom'===value.shiftName">
                                    <a-time-picker :value="shiftStartValue" format="HH:mm" @change="(changeEvent) => (changeShiftTime('start',changeEvent))">
                                    </a-time-picker>
                                    <a-time-picker :value="shiftEndValue" format="HH:mm" @change="(changeEvent2) => (changeShiftTime('end',changeEvent2))">
                                    </a-time-picker>
                                  </template>
                                  <template v-else>
                                  </template>
                                  <template v-if="'custom'!==value.periodType">
                                    <a-select :value="Number(value.periodOffset)||0" :aria-label="$t('customReport.periodOffset')" @change="(changeEvent3) => (emitValue({periodOffset:changeEvent3}))">
                                      <a-select-option value="0">
                                        {{ $t("customReport.periodCurrentPeriod") }}</a-select-option>
                                        <a-select-option :value="-1">
                                          {{ previousPeriodLabel }}</a-select-option>
                                          <template v-if="[0,-1].includes(Number(value.periodOffset)||0)">
                                          </template>
                                          <template v-else>
                                            <a-select-option :value="Number(value.periodOffset)">
                                              {{ $t("customReport.periodOffsetBy",{n:value.periodOffset}) }}
                                            </a-select-option>
                                          </template>
                                        </a-select>
                                      </template>
                                      <template v-else>
                                      </template>
                                    </div>
                                  </div>
                                </template>
                                <template v-else>
                                </template>
                                <div class="query-control query-limit">
                                  <label>
                                    {{ $t("customReport.queryLimit") }}</label>
                                    <a-input-number :value="Number(value.limit)||200" :disabled="Boolean(value.aggregate&&'none'!==value.aggregate)" min="1" max="1000" @change="changeLimit">
                                    </a-input-number>
                                  </div>
                                  <template v-if="'history'===dataset">
                                    <div class="query-control query-sampling">
                                      <label>
                                        {{ $t("customReport.propertySampleInterval") }}</label>
                                        <a-input-number :value="Number(value.sampleIntervalSeconds)||0" min="0" max="86400" :disabled="Boolean(value.aggregate&&'none'!==value.aggregate)" @change="changeSampleInterval">
                                        </a-input-number>
                                      </div>
                                    </template>
                                    <template v-else>
                                    </template>
                                  </div>
</template>

<script>import objectSpread from "@babel/runtime/helpers/esm/objectSpread2";
import slicedToArray from "@babel/runtime/helpers/esm/slicedToArray";
import * as regeneratorRuntime from "@/utils/runtime/regeneratorRuntime.js";
import * as asyncToGenerator from "@/utils/runtime/asyncToGenerator.js";
import extendsHelper from "@babel/runtime/helpers/esm/extends";
import moment from "moment";
import * as monitorApi from "@/api/services/monitorApi.js";
import * as componentNormalizer from "@/utils/modules/componentNormalizer.js";
const computedValue = moment;
function isArrayResult(filterValue) {
  return Array.isArray(filterValue) ? filterValue.filter(Boolean) : String(filterValue || "").split(/[,\n]/).map(function (item) {
    return item.trim();
  }).filter(Boolean);
}
function extendsHelperResult(itemValue) {
  return (Array.isArray(itemValue) ? itemValue : []).map(function (item2) {
    var computedValue2 = extendsHelperResult(item2.children),
      computedValue3 = Number(item2.value && item2.value.type) === 1;
    return extendsHelper(extendsHelper({}, item2), {}, {
      disabled: !computedValue3,
      children: computedValue2
    });
  });
}
export default {
  name: "ReportQueryControls",
  props: {
    dataset: {
      type: String,
      default: "history"
    },
    value: {
      type: Object,
      default: function () {
        return {};
      }
    }
  },
  data: function () {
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
    previousPeriodLabel: function () {
      return {
        shift: this.$t("customReport.periodPreviousShift"),
        day: this.$t("customReport.periodPreviousDay"),
        week: this.$t("customReport.periodPreviousWeek"),
        month: this.$t("customReport.periodPreviousMonth"),
        quarter: this.$t("customReport.periodPreviousQuarter"),
        year: this.$t("customReport.periodPreviousYear")
      }[this.value.periodType || "day"];
    },
    isExternal: function () {
      return String(this.dataset || "").startsWith("external:");
    },
    deviceUuids: function () {
      return isArrayResult(this.value.deviceUuids || this.value.deviceUuidsText);
    },
    dataUuids: function () {
      return isArrayResult(this.value.dataUuids || this.value.dataUuidsText);
    },
    rangePickerValue: function () {
      var selectedValue = this.value.startTime ? computedValue.a(this.value.startTime) : null,
        selectedValue2 = this.value.endTime ? computedValue.a(this.value.endTime) : null;
      return selectedValue && selectedValue2 && selectedValue.isValid() && selectedValue2.isValid() ? [selectedValue, selectedValue2] : [];
    },
    periodDateValue: function () {
      var selectedValue3 = this.value.periodDate ? computedValue.a(this.value.periodDate) : computedValue.a();
      return selectedValue3.isValid() ? selectedValue3 : null;
    },
    shiftStartValue: function () {
      return this.value.shift && this.value.shift.start ? computedValue.a(this.value.shift.start, "HH:mm") : null;
    },
    shiftEndValue: function () {
      return this.value.shift && this.value.shift.end ? computedValue.a(this.value.shift.end, "HH:mm") : null;
    }
  },
  watch: {
    dataset: function () {
      this.loadDataPoints(this.deviceUuids, this.dataUuids);
    },
    "value.deviceUuids": {
      deep: true,
      handler: function (currentValue, fieldValue) {
        JSON.stringify(currentValue || []) !== JSON.stringify(fieldValue || []) && this.loadDataPoints(isArrayResult(currentValue), this.dataUuids);
      }
    }
  },
  mounted: function () {
    this.loadDevices();
  },
  beforeDestroy: function () {
    this.requestGeneration += 1;
  },
  methods: {
    emitValue: function (entryValue) {
      this.$emit("input", extendsHelper(extendsHelper({}, this.value), entryValue));
    },
    loadDevices: function () {
      var componentInstance = this;
      return asyncToGenerator.a(regeneratorRuntime.a().mark(function resolveValue() {
        var localValue, localValue2;
        return regeneratorRuntime.a().wrap(function (prevValue) {
          for (;;) switch (prevValue.prev = prevValue.next) {
            case 0:
              return componentInstance.devicesLoading = true, prevValue.prev = 1, prevValue.next = 4, monitorApi.monitorTree();
            case 4:
              if (localValue = prevValue.sent, (localValue2 = localValue && localValue.data) && Number(localValue2.code) === 0) {
                prevValue.next = 8;
                break;
              }
              throw new Error(componentInstance.$t("customReport.operationFailed"));
            case 8:
              return componentInstance.deviceTree = extendsHelperResult(localValue2.list), prevValue.next = 11, componentInstance.loadDataPoints(componentInstance.deviceUuids, componentInstance.dataUuids);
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
    loadDataPoints: function (lengthValue) {
      var localValue3 = arguments,
        componentInstance2 = this;
      return asyncToGenerator.a(regeneratorRuntime.a().mark(function resolveValue2() {
        var localValue4, localValue5, localValue6, localValue7, localValue8, localValue9, localValue10;
        return regeneratorRuntime.a().wrap(function (prevValue2) {
          for (;;) switch (prevValue2.prev = prevValue2.next) {
            case 0:
              if (localValue4 = localValue3.length > 1 && void 0 !== localValue3[1] ? localValue3[1] : [], (["history", "realtime"].includes(componentInstance2.dataset) || String(componentInstance2.dataset || "").startsWith("fill:")) && lengthValue.length) {
                prevValue2.next = 6;
                break;
              }
              return componentInstance2.requestGeneration += 1, componentInstance2.dataPoints = [], componentInstance2.pointsLoading = false, prevValue2.abrupt("return");
            case 6:
              return localValue5 = ++componentInstance2.requestGeneration, componentInstance2.dataPoints = [], componentInstance2.pointsLoading = true, prevValue2.prev = 9, prevValue2.next = 12, monitorApi.getDeviceModelDataList({
                SelectDevice: lengthValue,
                getType: 2
              });
            case 12:
              if (localValue6 = prevValue2.sent, (localValue7 = localValue6 && localValue6.data) && Number(localValue7.code) === 0) {
                prevValue2.next = 16;
                break;
              }
              throw new Error(componentInstance2.$t("customReport.operationFailed"));
            case 16:
              if (localValue8 = [], (localValue7.list || []).forEach(function (item3) {
                (item3.DataList || []).forEach(function (item4) {
                  var selectedValue4 = item4.uuid || item4.Uuid;
                  selectedValue4 && localValue8.push({
                    uuid: selectedValue4,
                    label: "".concat(item3.lable || item3.label || componentInstance2.$t("customReport.queryDevice"), " / ").concat(item4.name || item4.Name || componentInstance2.$t("customReport.unnamedDataPoint"))
                  });
                });
              }), localValue5 === componentInstance2.requestGeneration) {
                prevValue2.next = 21;
                break;
              }
              return prevValue2.abrupt("return");
            case 21:
              localValue9 = new Set();
              componentInstance2.dataPoints = localValue8.filter(function (item5) {
                return !localValue9.has(item5.uuid) && (localValue9.add(item5.uuid), true);
              });
              localValue10 = new Set(componentInstance2.dataPoints.map(function (item6) {
                return item6.uuid;
              }));
              componentInstance2.emitValue({
                dataUuids: localValue4.filter(function (item7) {
                  return localValue10.has(item7);
                })
              });
              prevValue2.next = 30;
              break;
            case 27:
              prevValue2.prev = 27;
              prevValue2.t0 = prevValue2.catch(9);
              localValue5 === componentInstance2.requestGeneration && (componentInstance2.dataPoints = [], componentInstance2.$message.error(prevValue2.t0.message || componentInstance2.$t("customReport.operationFailed")));
            case 30:
              return prevValue2.prev = 30, localValue5 === componentInstance2.requestGeneration && (componentInstance2.pointsLoading = false), prevValue2.finish(30);
            case 33:
            case "end":
              return prevValue2.stop();
          }
        }, resolveValue2, null, [[9, 27, 30, 33]]);
      }))();
    },
    changeDevices: function (dataValue) {
      var computedValue4 = isArrayResult(dataValue);
      this.emitValue({
        deviceUuids: computedValue4,
        dataUuids: []
      });
      this.loadDataPoints(computedValue4, []);
    },
    changeDataPoints: function (optionValue) {
      this.emitValue({
        dataUuids: isArrayResult(optionValue)
      });
    },
    changeRange: function (inputValue) {
      if ("custom" !== inputValue || this.value.startTime) this.emitValue({
        range: inputValue,
        startTime: "custom" === inputValue ? this.value.startTime : "",
        endTime: "custom" === inputValue ? this.value.endTime : ""
      });else {
        var resolvedValue = computedValue.a();
        this.emitValue({
          range: inputValue,
          startTime: resolvedValue.clone().subtract(24, "hours").format("YYYY-MM-DD HH:mm:ss"),
          endTime: resolvedValue.format("YYYY-MM-DD HH:mm:ss")
        });
      }
    },
    changeCustomRange: function (resultValue) {
      var selectedValue5 = resultValue || [],
        computedValue5 = slicedToArray(selectedValue5, 2),
        memberValue = computedValue5[0],
        memberValue2 = computedValue5[1];
      this.emitValue({
        periodType: "custom",
        range: "custom",
        startTime: memberValue ? memberValue.format("YYYY-MM-DD HH:mm:ss") : "",
        endTime: memberValue2 ? memberValue2.format("YYYY-MM-DD HH:mm:ss") : ""
      });
    },
    changePeriodType: function (cellValue) {
      var resolvedValue2 = computedValue.a();
      "custom" !== cellValue || this.value.startTime ? this.emitValue({
        periodType: cellValue,
        periodDate: this.value.periodDate || resolvedValue2.format("YYYY-MM-DD"),
        shiftName: this.value.shiftName || "day",
        shift: this.value.shift || {
          start: "08:00",
          end: "20:00"
        }
      }) : this.emitValue({
        periodType: cellValue,
        startTime: resolvedValue2.clone().subtract(24, "hours").format("YYYY-MM-DD HH:mm:ss"),
        endTime: resolvedValue2.format("YYYY-MM-DD HH:mm:ss")
      });
    },
    changePeriodDate: function (formatValue) {
      formatValue && this.emitValue({
        periodDate: formatValue.format("YYYY-MM-DD")
      });
    },
    changeYear: function (rowValue) {
      this.yearPickerOpen = false;
      this.changePeriodDate(rowValue);
    },
    changeShift: function (payloadValue) {
      this.emitValue({
        shiftName: payloadValue,
        shift: "custom" === payloadValue ? this.value.shift || {
          start: "08:00",
          end: "20:00"
        } : {
          day: {
            start: "08:00",
            end: "20:00"
          },
          night: {
            start: "20:00",
            end: "08:00"
          }
        }[payloadValue]
      });
    },
    changeShiftTime: function (valueA, formatValue2) {
      formatValue2 && this.emitValue({
        shift: extendsHelper(extendsHelper({}, this.value.shift || {}), {}, objectSpread({}, valueA, formatValue2.format("HH:mm")))
      });
    },
    changeLimit: function (valueB) {
      this.emitValue({
        limit: Number(valueB) || 200
      });
    },
    changeSampleInterval: function (valueC) {
      this.emitValue({
        sampleIntervalSeconds: Number(valueC) || 0
      });
    }
  }
};</script>
<style>
/* 反编译自原项目编译样式 chunk-113db975.css */
.report-query-controls {
  display: grid;
  width: 100%;
  max-width: 100%;
  gap: 10px 12px;
  -webkit-box-align: start;
  -ms-flex-align: start;
  align-items: start;
  min-width: 0;
  -webkit-box-sizing: border-box;
  box-sizing: border-box;
}
.report-query-controls.is-standard-dataset {
  grid-template-columns: repeat(12, minmax(0, 1fr));
}
.report-query-controls.is-other-dataset {
  grid-template-columns: minmax(280px, 1fr) 112px;
}
.query-control {
  display: grid;
  min-width: 0;
  grid-template-rows: 18px 32px;
  -ms-flex-line-pack: start;
  align-content: start;
  align-self: start;
}
.query-control label {
  display: block;
  height: 18px;
  margin: 0 0 2px;
  overflow: hidden;
  color: #5b6a73;
  font-size: 12px;
  line-height: 18px;
  text-overflow: ellipsis;
  white-space: nowrap;
}
.query-control .ant-calendar-picker,
.query-control .ant-input-number,
.query-control .ant-select,
.query-control .ant-time-picker {
  width: 100%;
  min-width: 0;
  -webkit-box-sizing: border-box;
  box-sizing: border-box;
  display: block;
  height: 32px !important;
  min-height: 32px;
  max-height: 32px;
  -ms-flex-item-align: start;
  align-self: start;
}
.query-control .ant-select-selection {
  height: 32px;
  min-height: 32px;
  max-height: 32px;
  -webkit-box-sizing: border-box;
  box-sizing: border-box;
  border-radius: 4px;
}
.query-control .ant-select-selection--single {
  height: 32px;
  line-height: 30px;
}
.query-control .ant-select-selection--multiple {
  height: 32px !important;
  min-height: 32px;
  max-height: 32px;
  overflow: hidden;
  padding: 1px 26px 1px 4px;
  -webkit-box-sizing: border-box;
  box-sizing: border-box;
}
.query-control .ant-select-selection__rendered {
  line-height: 30px;
}
.query-control .ant-select-selection--multiple .ant-select-selection__rendered {
  height: 28px;
  max-height: 28px;
  margin-right: 4px;
  margin-left: 0;
  overflow: hidden;
  line-height: 28px;
  white-space: nowrap;
}
.query-control .ant-select-selection--multiple .ant-select-selection__rendered > ul {
  display: -webkit-box;
  display: -ms-flexbox;
  display: flex;
  height: 28px;
  -ms-flex-wrap: nowrap;
  flex-wrap: nowrap;
  -webkit-box-align: center;
  -ms-flex-align: center;
  align-items: center;
  overflow: hidden;
  white-space: nowrap;
}
.query-control .ant-select-selection--multiple .ant-select-selection__rendered > ul > li {
  -webkit-box-flex: 0;
  -ms-flex: 0 0 auto;
  flex: 0 0 auto;
}
.query-control .ant-select-selection--multiple .ant-select-selection__choice {
  height: 24px;
  max-width: 180px;
  margin: 2px 4px 0 0;
  overflow: hidden;
  line-height: 22px;
  text-overflow: ellipsis;
  white-space: nowrap;
}
.query-device .ant-select-selection--multiple .ant-select-selection__choice {
  max-width: min(240px, calc(100% - 58px));
}
.query-control .ant-calendar-picker-input,
.query-control .ant-time-picker-input {
  height: 32px;
  -webkit-box-sizing: border-box;
  box-sizing: border-box;
  border-radius: 4px;
}
.query-control .ant-input-number-input {
  height: 30px !important;
  line-height: 30px;
}
.period-controls {
  display: grid;
  grid-template-columns: minmax(84px, 0.72fr) minmax(128px, 1.28fr) minmax(100px, 0.9fr);
  gap: 8px;
  min-width: 0;
}
.period-controls > {
  min-width: 0;
}
.query-device {
  grid-column: span 4;
}
.query-data {
  grid-column: span 8;
}
.query-range {
  grid-column: span 8;
  grid-template-rows: 18px auto;
}
.query-limit,
.query-sampling {
  grid-column: span 2;
  width: auto;
  max-width: none;
}
.query-limit .ant-input-number {
  width: 100% !important;
}
@media (max-width: 1040px) {
  .report-query-controls.is-other-dataset,
  .report-query-controls.is-standard-dataset {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }
  .query-data,
  .query-device,
  .query-limit,
  .query-range,
  .query-sampling {
    grid-column: span 1;
  }
  .query-limit .ant-input-number {
    width: 100% !important;
  }
  .period-controls {
    grid-template-columns: minmax(78px, 0.7fr) minmax(120px, 1.3fr);
  }
}
@media (max-width: 560px) {
  .report-query-controls.is-other-dataset,
  .report-query-controls.is-standard-dataset {
    grid-template-columns: minmax(0, 1fr);
  }
}
.external-controls {
  display: grid;
  gap: 10px;
  margin-top: 12px;
  padding: 12px 0 0;
  background: transparent;
  border: 0;
  border-top: 1px dashed #dde6e9;
  border-radius: 0;
}
.external-mode-row {
  -webkit-box-pack: justify;
  -ms-flex-pack: justify;
  justify-content: space-between;
}
.external-mode-row,
.sql-toolbar {
  display: -webkit-box;
  display: -ms-flexbox;
  display: flex;
  -webkit-box-align: center;
  -ms-flex-align: center;
  align-items: center;
  gap: 12px;
  -ms-flex-wrap: wrap;
  flex-wrap: wrap;
}
.sql-hint {
  color: #8a949c;
  font-size: 12px;
}
.sql-success {
  color: #2f855a;
  font-size: 12px;
}
.sql-error {
  color: #c53030;
  font-size: 12px;
}
.external-control textarea.ant-input {
  font-family: Consolas, Monaco, monospace;
  font-size: 12px;
}
.external-control-row {
  display: grid;
  grid-template-columns: minmax(150px, 0.8fr) minmax(240px, 1.7fr);
  gap: 12px;
  min-width: 0;
}
.mappings-row,
.values-row {
  grid-template-columns: repeat(3, minmax(0, 1fr));
}
.values-row {
  grid-template-columns: repeat(2, minmax(0, 1fr));
}
.external-control {
  min-width: 0;
}
.external-control label {
  display: block;
  height: 18px;
  margin-bottom: 2px;
  overflow: hidden;
  color: #5b6a73;
  font-size: 12px;
  line-height: 18px;
  text-overflow: ellipsis;
  white-space: nowrap;
}
.external-control .ant-select {
  width: 100%;
}
.external-control .ant-select-selection--single {
  height: 32px;
  line-height: 30px;
}
.external-control .ant-select-selection--multiple {
  height: 32px !important;
  min-height: 32px;
  max-height: 32px;
  overflow: hidden;
  padding: 1px 24px 1px 4px;
  -webkit-box-sizing: border-box;
  box-sizing: border-box;
}
.external-control .ant-select-selection__rendered {
  line-height: 30px;
}
.external-control .ant-select-selection--multiple .ant-select-selection__rendered {
  height: 30px;
  max-height: 30px;
  margin-right: 4px;
  margin-left: 0;
  overflow: hidden;
  line-height: 30px;
  white-space: nowrap;
}
.external-control .ant-select-selection--multiple .ant-select-selection__rendered > ul {
  height: 30px;
  overflow: hidden;
  white-space: nowrap;
}
.external-control .ant-select-selection__choice {
  max-width: 112px;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}
.external-control .ant-select-selection__choice__content {
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}
.external-empty {
  color: #8a949c;
  font-size: 12px;
}
@media (max-width: 760px) {
  .external-control-row,
  .mappings-row,
  .values-row {
    grid-template-columns: 1fr;
  }
}
</style>
