<template>

<div class="report-query-controls" :class="['history'===dataset||'realtime'===dataset||String(dataset).startsWith('fill:')?'is-standard-dataset':'is-other-dataset','history'===dataset?'has-sampling':'']">
  <template v-if="!(isExternal)">
    <div class="query-control query-device">
      <label>
        {{ $t('customReport.queryDevice') }}</label>
        <a-tree-select :value="deviceUuids" :tree-data="deviceTree" :replace-fields="{value:'key',title:'text',children:'children'}" tree-checkable="" tree-default-expand-all="" show-search="" tree-node-filter-prop="title" allow-clear="" :max-tag-count="1" popup-class-name="tree-dropdown-scroll-360" :loading="devicesLoading" :placeholder="$t('customReport.queryDevicePlaceholder')" @change="changeDevices">
        </a-tree-select>
      </div>
    </template>
    <template v-if="'history'===dataset||'realtime'===dataset||String(dataset).startsWith('fill:')">
      <div class="query-control query-data">
        <label>
          {{ $t('customReport.queryDataPoint') }}</label>
          <a-select :value="dataUuids" mode="multiple" show-search="" option-filter-prop="children" allow-clear="" :max-tag-count="1" :loading="pointsLoading" :disabled="!deviceUuids.length" :placeholder="$t('customReport.queryDataPointPlaceholder')" @change="changeDataPoints">
            <template :key="item.uuid" v-for="item in dataPoints">
              <a-select-option :value="item.uuid" >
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

<script setup lang="ts">
import { ref as __ref, computed as __computed, watch as __watch, provide as __provide, onMounted as __onMounted, onActivated as __onActivated, onBeforeUnmount as __onBeforeUnmount, onUnmounted as __onUnmounted, onUpdated as __onUpdated, onDeactivated as __onDeactivated, nextTick as __nextTick } from "vue";
import { useRoute as __useRoute, useRouter as __useRouter, onBeforeRouteLeave as __onBeforeRouteLeave } from "vue-router";
import { useI18nLocale as __useI18nLocale } from "@/composables/useI18nLocale";
import { createPiniaCompat as __createPiniaCompat } from "@/composables/usePiniaCompat";
import { message as __message, confirm as __confirm, notification as __notification } from "@/utils/feedback";
import { eventBus as __eventBus } from "@/utils/event-bus";
import { createLegacyForm as __createLegacyForm } from "@/composables/useForm";
import { copyProperties } from "@/utils/common/collection";
import { getTaskRuntime } from "@/utils/common/task-runtime";
import { runTask } from "@/utils/common/task-runtime";
import { toPair } from "@/utils/common/collection";
import { mergeRecords } from "@/utils/common/collection";
import { dayjs } from "@/utils/date";
import * as monitorApi from "@/api/services/MonitorApi";
import type { DynamicValue } from "@/types/dynamic";
defineOptions({ name: "ReportQueryControls" });
const __propsDecl = defineProps({
  dataset: {
    type: String,
    default: "history"
  },
  reportQuery: {
    type: Object,
    default: function (this: DynamicValue) {
      return {};
    }
  }
});
const __emitDecl = defineEmits(["input"]);
function __getPath(obj: DynamicValue, pathValue: string): DynamicValue {const parts = pathValue.split(".");let cur = obj;for (const part of parts) {if (cur == null) return undefined;cur = cur[part];}return cur;}
const computedValue = dayjs;
function isArrayResult(filterValue?: DynamicValue) {
  return Array.isArray(filterValue) ? filterValue.filter(Boolean) : String(filterValue || "").split(/[,\n]/).map(function (entryItem?: DynamicValue) {
    return entryItem.trim();
  }).filter(Boolean);
}
function extendsHelperResult(itemValue?: DynamicValue): DynamicValue {
  return (Array.isArray(itemValue) ? itemValue : []).map(function (entryItemSecondary?: DynamicValue) {
    var computedValueSecondary: DynamicValue = extendsHelperResult(entryItemSecondary.children),
      computedValueTertiary = Number(entryItemSecondary.value && entryItemSecondary.value.type) === 1;
    return mergeRecords(mergeRecords({}, entryItemSecondary), {}, {
      disabled: !computedValueTertiary,
      children: computedValueSecondary
    });
  });
}
const __route = __useRoute();
const __router = __useRouter();
const { t: __t, te: __te, locale: __locale } = __useI18nLocale();
const __vuex = __createPiniaCompat();
const dataset = __computed(() => __propsDecl["dataset"]);
const reportQuery = __computed(() => __propsDecl["reportQuery"]);
const deviceTree = __ref(undefined);
const dataPoints = __ref(undefined);
const devicesLoading = __ref(undefined);
const pointsLoading = __ref(undefined);
const requestGeneration = __ref(undefined);
const yearPickerOpen = __ref(undefined);
const previousPeriodLabel = __computed(function () {
  return ({
    shift: __state.$t("customReport.periodPreviousShift"),
    day: __state.$t("customReport.periodPreviousDay"),
    week: __state.$t("customReport.periodPreviousWeek"),
    month: __state.$t("customReport.periodPreviousMonth"),
    quarter: __state.$t("customReport.periodPreviousQuarter"),
    year: __state.$t("customReport.periodPreviousYear")
  } as Record<string, DynamicValue>)[__state.reportQuery.periodType || "day"];
});
const isExternal = __computed(function () {
  return String(__state.dataset || "").startsWith("external:");
});
const deviceUuids = __computed(function () {
  return isArrayResult(__state.reportQuery.deviceUuids || __state.reportQuery.deviceUuidsText);
});
const dataUuids = __computed(function () {
  return isArrayResult(__state.reportQuery.dataUuids || __state.reportQuery.dataUuidsText);
});
const rangePickerValue = __computed(function () {
  var selectedValue = __state.reportQuery.startTime ? computedValue(__state.reportQuery.startTime) : null,
    selectedValueSecondary = __state.reportQuery.endTime ? computedValue(__state.reportQuery.endTime) : null;
  return selectedValue && selectedValueSecondary && selectedValue.isValid() && selectedValueSecondary.isValid() ? [selectedValue, selectedValueSecondary] : [];
});
const periodDateValue = __computed(function () {
  var selectedValueTertiary = __state.reportQuery.periodDate ? computedValue(__state.reportQuery.periodDate) : computedValue();
  return selectedValueTertiary.isValid() ? selectedValueTertiary : null;
});
const shiftStartValue = __computed(function () {
  return __state.reportQuery.shift && __state.reportQuery.shift.start ? computedValue(__state.reportQuery.shift.start, "HH:mm") : null;
});
const shiftEndValue = __computed(function () {
  return __state.reportQuery.shift && __state.reportQuery.shift.end ? computedValue(__state.reportQuery.shift.end, "HH:mm") : null;
});
function emitValue(entryValue) {
  __state.$emit("input", mergeRecords(mergeRecords({}, __state.reportQuery), entryValue));
}
function loadDevices() {
  var componentInstance = __state;
  return runTask(getTaskRuntime().mark(function resolveValue() {
    var localValue: DynamicValue, currentFieldValueSecondary: DynamicValue;
    return getTaskRuntime().wrap(function (prevValue?: DynamicValue) {
      for (;;) switch (prevValue.prev = prevValue.next) {
        case 0:
          return componentInstance.devicesLoading = true, prevValue.prev = 1, prevValue.next = 4, monitorApi.monitorTree();
        case 4:
          if (localValue = prevValue.sent, (currentFieldValueSecondary = localValue && localValue.data) && Number(currentFieldValueSecondary.code) === 0) {
            prevValue.next = 8;
            break;
          }
          throw new Error(componentInstance.$t("customReport.operationFailed"));
        case 8:
          return componentInstance.deviceTree = extendsHelperResult(currentFieldValueSecondary.list), prevValue.next = 11, componentInstance.loadDataPoints(componentInstance.deviceUuids, componentInstance.dataUuids);
        case 11:
          prevValue.next = 16;
          break;
        case 13:
          prevValue.prev = 13;
          prevValue.t0 = prevValue.catch(1);
          __message.error(prevValue.t0.message || componentInstance.$t("customReport.operationFailed"));
        case 16:
          return prevValue.prev = 16, componentInstance.devicesLoading = false, prevValue.finish(16);
        case 19:
        case "end":
          return prevValue.stop();
      }
    }, resolveValue, null, [[1, 13, 16, 19]]);
  }))();
}
function loadDataPoints(lengthValue, _extraArg2, _extraArg3, _extraArg4, _extraArg5, _extraArg6, _extraArg7, _extraArg8) {
  var currentFieldValueTertiary = arguments,
    componentInstanceSecondary = __state;
  return runTask(getTaskRuntime().mark(function resolveValueSecondary() {
    var currentFieldValueQuaternary: DynamicValue, currentFieldValueQuinary: DynamicValue, currentFieldValueSenary: DynamicValue, currentFieldValueSeptenary: DynamicValue, currentFieldValueOctonary: DynamicValue, currentFieldValueNonary: DynamicValue, currentFieldValueDenary: DynamicValue;
    return getTaskRuntime().wrap(function (loopCursor?: DynamicValue) {
      for (;;) switch (loopCursor.prev = loopCursor.next) {
        case 0:
          if (currentFieldValueQuaternary = currentFieldValueTertiary.length > 1 && void 0 !== currentFieldValueTertiary[1] ? currentFieldValueTertiary[1] : [], (["history", "realtime"].includes(componentInstanceSecondary.dataset) || String(componentInstanceSecondary.dataset || "").startsWith("fill:")) && lengthValue.length) {
            loopCursor.next = 6;
            break;
          }
          return componentInstanceSecondary.requestGeneration += 1, componentInstanceSecondary.dataPoints = [], componentInstanceSecondary.pointsLoading = false, loopCursor.abrupt("return");
        case 6:
          return currentFieldValueQuinary = ++componentInstanceSecondary.requestGeneration, componentInstanceSecondary.dataPoints = [], componentInstanceSecondary.pointsLoading = true, loopCursor.prev = 9, loopCursor.next = 12, monitorApi.getDeviceModelDataList({
            SelectDevice: lengthValue,
            getType: 2
          });
        case 12:
          if (currentFieldValueSenary = loopCursor.sent, (currentFieldValueSeptenary = currentFieldValueSenary && currentFieldValueSenary.data) && Number(currentFieldValueSeptenary.code) === 0) {
            loopCursor.next = 16;
            break;
          }
          throw new Error(componentInstanceSecondary.$t("customReport.operationFailed"));
        case 16:
          if (currentFieldValueOctonary = [], (currentFieldValueSeptenary.list || []).forEach(function (entryItemTertiary?: DynamicValue) {
            (entryItemTertiary.DataList || []).forEach(function (entryItemQuaternary?: DynamicValue) {
              var selectedValueQuaternary = entryItemQuaternary.uuid || entryItemQuaternary.Uuid;
              selectedValueQuaternary && currentFieldValueOctonary.push({
                uuid: selectedValueQuaternary,
                label: "".concat(entryItemTertiary.lable || entryItemTertiary.label || componentInstanceSecondary.$t("customReport.queryDevice"), " / ").concat(entryItemQuaternary.name || entryItemQuaternary.Name || componentInstanceSecondary.$t("customReport.unnamedDataPoint"))
              });
            });
          }), currentFieldValueQuinary === componentInstanceSecondary.requestGeneration) {
            loopCursor.next = 21;
            break;
          }
          return loopCursor.abrupt("return");
        case 21:
          currentFieldValueNonary = new Set();
          componentInstanceSecondary.dataPoints = currentFieldValueOctonary.filter(function (entryItemQuinary?: DynamicValue) {
            return !currentFieldValueNonary.has(entryItemQuinary.uuid) && (currentFieldValueNonary.add(entryItemQuinary.uuid), true);
          });
          currentFieldValueDenary = new Set(componentInstanceSecondary.dataPoints.map(function (entryItemSenary?: DynamicValue) {
            return entryItemSenary.uuid;
          }));
          componentInstanceSecondary.emitValue({
            dataUuids: currentFieldValueQuaternary.filter(function (entryItemSeptenary?: DynamicValue) {
              return currentFieldValueDenary.has(entryItemSeptenary);
            })
          });
          loopCursor.next = 30;
          break;
        case 27:
          loopCursor.prev = 27;
          loopCursor.t0 = loopCursor.catch(9);
          currentFieldValueQuinary === componentInstanceSecondary.requestGeneration && (componentInstanceSecondary.dataPoints = [], __message.error(loopCursor.t0.message || componentInstanceSecondary.$t("customReport.operationFailed")));
        case 30:
          return loopCursor.prev = 30, currentFieldValueQuinary === componentInstanceSecondary.requestGeneration && (componentInstanceSecondary.pointsLoading = false), loopCursor.finish(30);
        case 33:
        case "end":
          return loopCursor.stop();
      }
    }, resolveValueSecondary, null, [[9, 27, 30, 33]]);
  }))();
}
function changeDevices(dataValue) {
  var computedValueQuaternary = isArrayResult(dataValue);
  __state.emitValue({
    deviceUuids: computedValueQuaternary,
    dataUuids: []
  });
  __state.loadDataPoints(computedValueQuaternary, []);
}
function changeDataPoints(optionValue) {
  __state.emitValue({
    dataUuids: isArrayResult(optionValue)
  });
}
function changeRange(inputValue) {
  if ("custom" !== inputValue || __state.reportQuery.startTime) __state.emitValue({
    range: inputValue,
    startTime: "custom" === inputValue ? __state.reportQuery.startTime : "",
    endTime: "custom" === inputValue ? __state.reportQuery.endTime : ""
  });else {
    var resolvedValue = computedValue();
    __state.emitValue({
      range: inputValue,
      startTime: resolvedValue.clone().subtract(24, "hours").format("YYYY-MM-DD HH:mm:ss"),
      endTime: resolvedValue.format("YYYY-MM-DD HH:mm:ss")
    });
  }
}
function changeCustomRange(resultValue) {
  var selectedValueQuinary = resultValue || [],
    computedValueQuinary = toPair(selectedValueQuinary, 2),
    memberValue = computedValueQuinary[0],
    memberValueSecondary = computedValueQuinary[1];
  __state.emitValue({
    periodType: "custom",
    range: "custom",
    startTime: memberValue ? memberValue.format("YYYY-MM-DD HH:mm:ss") : "",
    endTime: memberValueSecondary ? memberValueSecondary.format("YYYY-MM-DD HH:mm:ss") : ""
  });
}
function changePeriodType(cellValue) {
  var resolvedValueSecondary = computedValue();
  "custom" !== cellValue || __state.reportQuery.startTime ? __state.emitValue({
    periodType: cellValue,
    periodDate: __state.reportQuery.periodDate || resolvedValueSecondary.format("YYYY-MM-DD"),
    shiftName: __state.reportQuery.shiftName || "day",
    shift: __state.reportQuery.shift || {
      start: "08:00",
      end: "20:00"
    }
  }) : __state.emitValue({
    periodType: cellValue,
    startTime: resolvedValueSecondary.clone().subtract(24, "hours").format("YYYY-MM-DD HH:mm:ss"),
    endTime: resolvedValueSecondary.format("YYYY-MM-DD HH:mm:ss")
  });
}
function changePeriodDate(formatValue) {
  formatValue && __state.emitValue({
    periodDate: formatValue.format("YYYY-MM-DD")
  });
}
function changeYear(rowValue) {
  __state.yearPickerOpen = false;
  __state.changePeriodDate(rowValue);
}
function changeShift(payloadValue) {
  __state.emitValue({
    shiftName: payloadValue,
    shift: "custom" === payloadValue ? __state.reportQuery.shift || {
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
    } as Record<string, DynamicValue>)[payloadValue]
  });
}
function changeShiftTime(fieldValueSecondary, formatValueSecondary) {
  formatValueSecondary && __state.emitValue({
    shift: mergeRecords(mergeRecords({}, __state.reportQuery.shift || {}), {}, copyProperties({}, fieldValueSecondary, formatValueSecondary.format("HH:mm")))
  });
}
function changeLimit(fieldValueTertiary) {
  __state.emitValue({
    limit: Number(fieldValueTertiary) || 200
  });
}
function changeSampleInterval(fieldValueQuaternary) {
  __state.emitValue({
    sampleIntervalSeconds: Number(fieldValueQuaternary) || 0
  });
}
const __state: Record<string, DynamicValue> = { get $route() { return __route; }, get $router() { return __router; }, get $store() { return __vuex.store; }, get $refs() { return __refs; }, get $t() { return __t; }, get $te() { return __te; }, get $tc() { return __t; }, get $i18n() { return __i18nProxy; }, get $EventBus() { return __eventBus; }, get $emit() { return __emitDecl; }, get $form() { return { createForm: () => __createLegacyForm() }; }, 
  get dataset() {return dataset.value;},
  get reportQuery() {return reportQuery.value;},
  get deviceTree() {return deviceTree.value;},
  set deviceTree(v: DynamicValue) {deviceTree.value = v;},
  get dataPoints() {return dataPoints.value;},
  set dataPoints(v: DynamicValue) {dataPoints.value = v;},
  get devicesLoading() {return devicesLoading.value;},
  set devicesLoading(v: DynamicValue) {devicesLoading.value = v;},
  get pointsLoading() {return pointsLoading.value;},
  set pointsLoading(v: DynamicValue) {pointsLoading.value = v;},
  get requestGeneration() {return requestGeneration.value;},
  set requestGeneration(v: DynamicValue) {requestGeneration.value = v;},
  get yearPickerOpen() {return yearPickerOpen.value;},
  set yearPickerOpen(v: DynamicValue) {yearPickerOpen.value = v;},
  get previousPeriodLabel() {return previousPeriodLabel.value;},
  get isExternal() {return isExternal.value;},
  get deviceUuids() {return deviceUuids.value;},
  get dataUuids() {return dataUuids.value;},
  get rangePickerValue() {return rangePickerValue.value;},
  get periodDateValue() {return periodDateValue.value;},
  get shiftStartValue() {return shiftStartValue.value;},
  get shiftEndValue() {return shiftEndValue.value;},
  emitValue: emitValue,
  loadDevices: loadDevices,
  loadDataPoints: loadDataPoints,
  changeDevices: changeDevices,
  changeDataPoints: changeDataPoints,
  changeRange: changeRange,
  changeCustomRange: changeCustomRange,
  changePeriodType: changePeriodType,
  changePeriodDate: changePeriodDate,
  changeYear: changeYear,
  changeShift: changeShift,
  changeShiftTime: changeShiftTime,
  changeLimit: changeLimit,
  changeSampleInterval: changeSampleInterval
};
const __refsList: Record<string, DynamicValue> = {};
const __refs = new Proxy({}, { get(_target, key) {if (typeof key !== "string") return undefined;const holder = __refsList[key];return holder ? holder.value : undefined;}, set(_target, key, value) {if (typeof key === "string" && __refsList[key]) {__refsList[key].value = value;return true;}return false;} });
  const __i18nProxy: DynamicValue = { get locale() { return __locale.value; }, set locale(v: DynamicValue) { __locale.value = v; }, t: (...args: DynamicValue[]) => (__t as DynamicValue)(...args) };
deviceTree.value = [];
dataPoints.value = [];
devicesLoading.value = false;
pointsLoading.value = false;
requestGeneration.value = 0;
yearPickerOpen.value = false;
__watch(() => __state["dataset"], function (newValue: DynamicValue, oldValue: DynamicValue) {
  __state.loadDataPoints(__state.deviceUuids, __state.dataUuids);
});
__watch(() => __getPath(__state, "reportQuery.deviceUuids"), function (newValue: DynamicValue, oldValue: DynamicValue) {
  JSON.stringify(currentFieldValue || []) !== JSON.stringify(fieldValue || []) && __state.loadDataPoints(isArrayResult(currentFieldValue), __state.dataUuids);
}, { deep: true });
__onMounted(function () {
  __state.loadDevices();
});
__onBeforeUnmount(function () {
  __state.requestGeneration += 1;
});
defineExpose(__state);</script>
<style>
.report-query-controls{display:grid;width:100%;max-width:100%;gap:10px 12px;-webkit-box-align:start;-ms-flex-align:start;align-items:start;min-width:0;-webkit-box-sizing:border-box;box-sizing:border-box}.report-query-controls.is-standard-dataset{grid-template-columns:repeat(12,minmax(0,1fr))}.report-query-controls.is-other-dataset{grid-template-columns:minmax(280px,1fr) 112px}.query-control{display:grid;min-width:0;grid-template-rows:18px 32px;-ms-flex-line-pack:start;align-content:start;align-self:start}.query-control label{display:block;height:18px;margin:0 0 2px;overflow:hidden;color:#5b6a73;font-size:12px;line-height:18px;text-overflow:ellipsis;white-space:nowrap}.query-control .ant-calendar-picker,.query-control .ant-input-number,.query-control .ant-select,.query-control .ant-time-picker{width:100%;min-width:0;-webkit-box-sizing:border-box;box-sizing:border-box;display:block;height:32px!important;min-height:32px;max-height:32px;-ms-flex-item-align:start;align-self:start}.query-control .ant-select-selection{height:32px;min-height:32px;max-height:32px;-webkit-box-sizing:border-box;box-sizing:border-box;border-radius:4px}.query-control .ant-select-selection--single{height:32px;line-height:30px}.query-control .ant-select-selection--multiple{height:32px!important;min-height:32px;max-height:32px;overflow:hidden;padding:1px 26px 1px 4px;-webkit-box-sizing:border-box;box-sizing:border-box}.query-control .ant-select-selection__rendered{line-height:30px}.query-control .ant-select-selection--multiple .ant-select-selection__rendered{height:28px;max-height:28px;margin-right:4px;margin-left:0;overflow:hidden;line-height:28px;white-space:nowrap}.query-control .ant-select-selection--multiple .ant-select-selection__rendered>ul{display:-webkit-box;display:-ms-flexbox;display:flex;height:28px;-ms-flex-wrap:nowrap;flex-wrap:nowrap;-webkit-box-align:center;-ms-flex-align:center;align-items:center;overflow:hidden;white-space:nowrap}.query-control .ant-select-selection--multiple .ant-select-selection__rendered>ul>li{-webkit-box-flex:0;-ms-flex:0 0 auto;flex:0 0 auto}.query-control .ant-select-selection--multiple .ant-select-selection__choice{height:24px;max-width:180px;margin:2px 4px 0 0;overflow:hidden;line-height:22px;text-overflow:ellipsis;white-space:nowrap}.query-device .ant-select-selection--multiple .ant-select-selection__choice{max-width:min(240px,calc(100% - 58px))}.query-control .ant-calendar-picker-input,.query-control .ant-time-picker-input{height:32px;-webkit-box-sizing:border-box;box-sizing:border-box;border-radius:4px}.query-control .ant-input-number-input{height:30px!important;line-height:30px}.period-controls{display:grid;grid-template-columns:minmax(84px,.72fr) minmax(128px,1.28fr) minmax(100px,.9fr);gap:8px;min-width:0}.period-controls>*{min-width:0}.query-device{grid-column:span 4}.query-data{grid-column:span 8}.query-range{grid-column:span 8;grid-template-rows:18px auto}.query-limit,.query-sampling{grid-column:span 2;width:auto;max-width:none}.query-limit .ant-input-number{width:100%!important}@media (max-width:1040px){.report-query-controls.is-other-dataset,.report-query-controls.is-standard-dataset{grid-template-columns:repeat(2,minmax(0,1fr))}.query-data,.query-device,.query-limit,.query-range,.query-sampling{grid-column:span 1}.query-limit .ant-input-number{width:100%!important}.period-controls{grid-template-columns:minmax(78px,.7fr) minmax(120px,1.3fr)}}@media (max-width:560px){.report-query-controls.is-other-dataset,.report-query-controls.is-standard-dataset{grid-template-columns:minmax(0,1fr)}}.external-controls{display:grid;gap:10px;margin-top:12px;padding:12px 0 0;background:transparent;border:0;border-top:1px dashed #dde6e9;border-radius:0}.external-mode-row{-webkit-box-pack:justify;-ms-flex-pack:justify;justify-content:space-between}.external-mode-row,.sql-toolbar{display:-webkit-box;display:-ms-flexbox;display:flex;-webkit-box-align:center;-ms-flex-align:center;align-items:center;gap:12px;-ms-flex-wrap:wrap;flex-wrap:wrap}.sql-hint{color:#8a949c;font-size:12px}.sql-success{color:#2f855a;font-size:12px}.sql-error{color:#c53030;font-size:12px}.external-control textarea.ant-input{font-family:Consolas,Monaco,monospace;font-size:12px}.external-control-row{display:grid;grid-template-columns:minmax(150px,.8fr) minmax(240px,1.7fr);gap:12px;min-width:0}.mappings-row,.values-row{grid-template-columns:repeat(3,minmax(0,1fr))}.values-row{grid-template-columns:repeat(2,minmax(0,1fr))}.external-control{min-width:0}.external-control label{display:block;height:18px;margin-bottom:2px;overflow:hidden;color:#5b6a73;font-size:12px;line-height:18px;text-overflow:ellipsis;white-space:nowrap}.external-control .ant-select{width:100%}.external-control .ant-select-selection--single{height:32px;line-height:30px}.external-control .ant-select-selection--multiple{height:32px!important;min-height:32px;max-height:32px;overflow:hidden;padding:1px 24px 1px 4px;-webkit-box-sizing:border-box;box-sizing:border-box}.external-control .ant-select-selection__rendered{line-height:30px}.external-control .ant-select-selection--multiple .ant-select-selection__rendered{height:30px;max-height:30px;margin-right:4px;margin-left:0;overflow:hidden;line-height:30px;white-space:nowrap}.external-control .ant-select-selection--multiple .ant-select-selection__rendered>ul{height:30px;overflow:hidden;white-space:nowrap}.external-control .ant-select-selection__choice{max-width:112px;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}.external-control .ant-select-selection__choice__content{overflow:hidden;text-overflow:ellipsis;white-space:nowrap}.external-empty{color:#8a949c;font-size:12px}@media (max-width:760px){.external-control-row,.mappings-row,.values-row{grid-template-columns:1fr}}
</style>
