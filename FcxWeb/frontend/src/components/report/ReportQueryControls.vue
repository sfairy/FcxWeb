<template>

<div class="report-query-controls" :class="['history'===dataset||'realtime'===dataset||String(dataset).startsWith('fill:')?'is-standard-dataset':'is-other-dataset','history'===dataset?'has-sampling':'']">
  <template v-if="!(isExternal)">
    <div class="query-control query-device">
      <label>
        {{ $t('customReport.queryDevice') }}</label>
        <a-tree-select :value="deviceUuids" :tree-data="deviceTree" :field-names="{value:'key',title:'text',children:'children'}" tree-checkable="" tree-default-expand-all="" show-search="" tree-node-filter-prop="title" allow-clear="" :max-tag-count="1" popup-class-name="tree-dropdown-scroll-360" :loading="devicesLoading" :placeholder="$t('customReport.queryDevicePlaceholder')" @change="changeDevices">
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
import { ref, computed, watch, provide, onMounted, onActivated, onBeforeUnmount, onUnmounted, onUpdated, onDeactivated, nextTick } from "vue";
import { useRoute, useRouter, onBeforeRouteLeave } from "vue-router";
import { useI18nLocale as __useI18nLocale } from "@/composables/useI18nLocale";
import { createPiniaCompat } from "@/composables/usePiniaCompat";
import { message, confirm, notification } from "@/utils/feedback";
import { eventBus } from "@/utils/event-bus";
import { createLegacyForm } from "@/composables/useForm";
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
  return (Array.isArray(itemValue) ? itemValue : []).map(function (entryItem) {
    var computedValue = extendsHelperResult(entryItem.children),
      computedValue2 = Number(entryItem.value && entryItem.value.type) === 1;
    return mergeRecords(mergeRecords({}, entryItem), {}, {
      disabled: !computedValue2,
      children: computedValue
    });
  });
}
const __route = useRoute();
const __router = useRouter();
const { t: __t, te: __te, locale: __locale } = __useI18nLocale();
const __vuex = createPiniaCompat();
const dataset = computed(() => __propsDecl["dataset"]);
const reportQuery = computed(() => __propsDecl["reportQuery"]);
const deviceTree = ref(undefined);
const dataPoints = ref(undefined);
const devicesLoading = ref(undefined);
const pointsLoading = ref(undefined);
const requestGeneration = ref(undefined);
const yearPickerOpen = ref(undefined);
const previousPeriodLabel = computed(function () {
  return ({
    shift: state.$t("customReport.periodPreviousShift"),
    day: state.$t("customReport.periodPreviousDay"),
    week: state.$t("customReport.periodPreviousWeek"),
    month: state.$t("customReport.periodPreviousMonth"),
    quarter: state.$t("customReport.periodPreviousQuarter"),
    year: state.$t("customReport.periodPreviousYear")
  } as Record<string, DynamicValue>)[state.reportQuery.periodType || "day"];
});
const isExternal = computed(function () {
  return String(state.dataset || "").startsWith("external:");
});
const deviceUuids = computed(function () {
  return isArrayResult(state.reportQuery.deviceUuids || state.reportQuery.deviceUuidsText);
});
const dataUuids = computed(function () {
  return isArrayResult(state.reportQuery.dataUuids || state.reportQuery.dataUuidsText);
});
const rangePickerValue = computed(function () {
  var selectedValue = state.reportQuery.startTime ? computedValue(state.reportQuery.startTime) : null,
    endpointMap = state.reportQuery.endTime ? computedValue(state.reportQuery.endTime) : null;
  return selectedValue && endpointMap && selectedValue.isValid() && endpointMap.isValid() ? [selectedValue, endpointMap] : [];
});
const periodDateValue = computed(function () {
  var selectedValue = state.reportQuery.periodDate ? computedValue(state.reportQuery.periodDate) : computedValue();
  return selectedValue.isValid() ? selectedValue : null;
});
const shiftStartValue = computed(function () {
  return state.reportQuery.shift && state.reportQuery.shift.start ? computedValue(state.reportQuery.shift.start, "HH:mm") : null;
});
const shiftEndValue = computed(function () {
  return state.reportQuery.shift && state.reportQuery.shift.end ? computedValue(state.reportQuery.shift.end, "HH:mm") : null;
});
function emitValue(entryValue) {
  state.$emit("input", mergeRecords(mergeRecords({}, state.reportQuery), entryValue));
}
function loadDevices() {
  return runTask(getTaskRuntime().mark(function resolveValue() {
    var localValue: DynamicValue, fieldValue;
    return getTaskRuntime().wrap(function (prevValue?: DynamicValue) {
      for (;;) switch (prevValue.prev = prevValue.next) {
        case 0:
          return state.devicesLoading = true, prevValue.prev = 1, prevValue.next = 4, monitorApi.monitorTree();
        case 4:
          if (localValue = prevValue.sent, (fieldValue = localValue && localValue.data) && Number(fieldValue.code) === 0) {
            prevValue.next = 8;
            break;
          }
          throw new Error(state.$t("customReport.operationFailed"));
        case 8:
          return state.deviceTree = extendsHelperResult(fieldValue.list), prevValue.next = 11, state.loadDataPoints(state.deviceUuids, state.dataUuids);
        case 11:
          prevValue.next = 16;
          break;
        case 13:
          prevValue.prev = 13;
          prevValue.t0 = prevValue.catch(1);
          message.error(prevValue.t0.message || state.$t("customReport.operationFailed"));
        case 16:
          return prevValue.prev = 16, state.devicesLoading = false, prevValue.finish(16);
        case 19:
        case "end":
          return prevValue.stop();
      }
    }, resolveValue, null, [[1, 13, 16, 19]]);
  }))();
}
function loadDataPoints(lengthValue) {
  var fieldValue = arguments;
  return runTask(getTaskRuntime().mark(function resolveValue() {
    var fieldValue, fieldValue2, fieldValue3, fieldValue4, fieldValue5, fieldValue6, fieldValue7;
    return getTaskRuntime().wrap(function (loopCursor?: DynamicValue) {
      for (;;) switch (loopCursor.prev = loopCursor.next) {
        case 0:
          if (fieldValue = fieldValue.length > 1 && void 0 !== fieldValue[1] ? fieldValue[1] : [], (["history", "realtime"].includes(state.dataset) || String(state.dataset || "").startsWith("fill:")) && lengthValue.length) {
            loopCursor.next = 6;
            break;
          }
          return state.requestGeneration += 1, state.dataPoints = [], state.pointsLoading = false, loopCursor.abrupt("return");
        case 6:
          return fieldValue2 = ++state.requestGeneration, state.dataPoints = [], state.pointsLoading = true, loopCursor.prev = 9, loopCursor.next = 12, monitorApi.getDeviceModelDataList({
            SelectDevice: lengthValue,
            getType: 2
          });
        case 12:
          if (fieldValue3 = loopCursor.sent, (fieldValue4 = fieldValue3 && fieldValue3.data) && Number(fieldValue4.code) === 0) {
            loopCursor.next = 16;
            break;
          }
          throw new Error(state.$t("customReport.operationFailed"));
        case 16:
          if (fieldValue5 = [], (fieldValue4.list || []).forEach(function (entryItem) {
            (entryItem.DataList || []).forEach(function (entryItem) {
              var selectedValue = entryItem.uuid || entryItem.Uuid;
              selectedValue && fieldValue5.push({
                uuid: selectedValue,
                label: "".concat(entryItem.lable || entryItem.label || state.$t("customReport.queryDevice"), " / ").concat(entryItem.name || entryItem.Name || state.$t("customReport.unnamedDataPoint"))
              });
            });
          }), fieldValue2 === state.requestGeneration) {
            loopCursor.next = 21;
            break;
          }
          return loopCursor.abrupt("return");
        case 21:
          fieldValue6 = new Set();
          state.dataPoints = fieldValue5.filter(function (entryItem) {
            return !fieldValue6.has(entryItem.uuid) && (fieldValue6.add(entryItem.uuid), true);
          });
          fieldValue7 = new Set(state.dataPoints.map(function (entryItem) {
            return entryItem.uuid;
          }));
          state.emitValue({
            dataUuids: fieldValue.filter(function (entryItem) {
              return fieldValue7.has(entryItem);
            })
          });
          loopCursor.next = 30;
          break;
        case 27:
          loopCursor.prev = 27;
          loopCursor.t0 = loopCursor.catch(9);
          fieldValue2 === state.requestGeneration && (state.dataPoints = [], message.error(loopCursor.t0.message || state.$t("customReport.operationFailed")));
        case 30:
          return loopCursor.prev = 30, fieldValue2 === state.requestGeneration && (state.pointsLoading = false), loopCursor.finish(30);
        case 33:
        case "end":
          return loopCursor.stop();
      }
    }, resolveValue, null, [[9, 27, 30, 33]]);
  }))();
}
function changeDevices(dataValue) {
  var computedValue = isArrayResult(dataValue);
  state.emitValue({
    deviceUuids: computedValue,
    dataUuids: []
  });
  state.loadDataPoints(computedValue, []);
}
function changeDataPoints(optionValue) {
  state.emitValue({
    dataUuids: isArrayResult(optionValue)
  });
}
function changeRange(inputValue) {
  if ("custom" !== inputValue || state.reportQuery.startTime) state.emitValue({
    range: inputValue,
    startTime: "custom" === inputValue ? state.reportQuery.startTime : "",
    endTime: "custom" === inputValue ? state.reportQuery.endTime : ""
  });else {
    var resolvedValue = computedValue();
    state.emitValue({
      range: inputValue,
      startTime: resolvedValue.clone().subtract(24, "hours").format("YYYY-MM-DD HH:mm:ss"),
      endTime: resolvedValue.format("YYYY-MM-DD HH:mm:ss")
    });
  }
}
function changeCustomRange(resultValue) {
  var selectedValue = resultValue || [],
    computedValue = toPair(selectedValue, 2),
    memberValue = computedValue[0],
    memberValue2 = computedValue[1];
  state.emitValue({
    periodType: "custom",
    range: "custom",
    startTime: memberValue ? memberValue.format("YYYY-MM-DD HH:mm:ss") : "",
    endTime: memberValue2 ? memberValue2.format("YYYY-MM-DD HH:mm:ss") : ""
  });
}
function changePeriodType(cellValue) {
  var resolvedValue = computedValue();
  "custom" !== cellValue || state.reportQuery.startTime ? state.emitValue({
    periodType: cellValue,
    periodDate: state.reportQuery.periodDate || resolvedValue.format("YYYY-MM-DD"),
    shiftName: state.reportQuery.shiftName || "day",
    shift: state.reportQuery.shift || {
      start: "08:00",
      end: "20:00"
    }
  }) : state.emitValue({
    periodType: cellValue,
    startTime: resolvedValue.clone().subtract(24, "hours").format("YYYY-MM-DD HH:mm:ss"),
    endTime: resolvedValue.format("YYYY-MM-DD HH:mm:ss")
  });
}
function changePeriodDate(formatValue) {
  formatValue && state.emitValue({
    periodDate: formatValue.format("YYYY-MM-DD")
  });
}
function changeYear(rowValue) {
  state.yearPickerOpen = false;
  state.changePeriodDate(rowValue);
}
function changeShift(payloadValue) {
  state.emitValue({
    shiftName: payloadValue,
    shift: "custom" === payloadValue ? state.reportQuery.shift || {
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
function changeShiftTime(fieldValue, formatValue) {
  formatValue && state.emitValue({
    shift: mergeRecords(mergeRecords({}, state.reportQuery.shift || {}), {}, copyProperties({}, fieldValue, formatValue.format("HH:mm")))
  });
}
function changeLimit(fieldValue) {
  state.emitValue({
    limit: Number(fieldValue) || 200
  });
}
function changeSampleInterval(fieldValue) {
  state.emitValue({
    sampleIntervalSeconds: Number(fieldValue) || 0
  });
}
const state: Record<string, DynamicValue> = { get $route() { return __route; }, get $router() { return __router; }, get $store() { return __vuex.store; }, get $refs() { return refs; }, get $t() { return __t; }, get $te() { return __te; }, get $tc() { return __t; }, get $i18n() { return __i18nProxy; }, get $EventBus() { return eventBus; }, get $emit() { return __emitDecl; }, get $form() { return { createForm: () => createLegacyForm() }; }, 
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
const refsList: Record<string, DynamicValue> = {};
const refs = new Proxy({}, { get(_target, key) {if (typeof key !== "string") return undefined;const holder = refsList[key];return holder ? holder.value : undefined;}, set(_target, key, value) {if (typeof key === "string" && refsList[key]) {refsList[key].value = value;return true;}return false;} });
  const __i18nProxy: DynamicValue = { get locale() { return __locale.value; }, set locale(v: DynamicValue) { __locale.value = v; }, t: (...args: DynamicValue[]) => (__t as DynamicValue)(...args) };
deviceTree.value = [];
dataPoints.value = [];
devicesLoading.value = false;
pointsLoading.value = false;
requestGeneration.value = 0;
yearPickerOpen.value = false;
watch(() => state["dataset"], function (newValue: DynamicValue, oldValue: DynamicValue) {
  state.loadDataPoints(state.deviceUuids, state.dataUuids);
});
watch(() => __getPath(state, "reportQuery.deviceUuids"), function (newValue: DynamicValue, oldValue: DynamicValue) {
  JSON.stringify(newValue || []) !== JSON.stringify(oldValue || []) && state.loadDataPoints(isArrayResult(newValue), state.dataUuids);
}, { deep: true });
onMounted(function () {
  state.loadDevices();
});
onBeforeUnmount(function () {
  state.requestGeneration += 1;
});
defineExpose(state);</script>
<style src="@/styles/components/reportquerycontrols.css"></style>
