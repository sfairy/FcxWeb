<template>
<div :class="[&quot;history&quot;===dataset||&quot;realtime&quot;===dataset||String(dataset).startsWith(&quot;fill:&quot;)?&quot;is-standard-dataset&quot;:&quot;is-other-dataset&quot;,&quot;history&quot;===dataset?&quot;has-sampling&quot;:&quot;&quot;]" class="report-query-controls">
  <template v-if="isExternal">
  </template>
  <template v-else>
    <div class="query-control query-device">
      <label>
        {{ $t("customReport.queryDevice") }}</label>
        <a-tree-select :value="deviceUuids" :tree-data="deviceTree" :replace-fields="{value:&quot;key&quot;,title:&quot;text&quot;,children:&quot;children&quot;}" tree-checkable="" tree-default-expand-all="" show-search="" tree-node-filter-prop="title" allow-clear="" max-tag-count="1" :dropdown-style="{maxHeight:&quot;360px&quot;,overflow:&quot;auto&quot;}" :loading="devicesLoading" :placeholder="$t(&quot;customReport.queryDevicePlaceholder&quot;)" @change="changeDevices">
        </a-tree-select>
      </div>
    </template>
    <template v-if="&quot;history&quot;===dataset||&quot;realtime&quot;===dataset||String(dataset).startsWith(&quot;fill:&quot;)">
      <div class="query-control query-data">
        <label>
          {{ $t("customReport.queryDataPoint") }}</label>
          <a-select :value="dataUuids" mode="multiple" show-search="" option-filter-prop="children" allow-clear="" max-tag-count="1" :loading="pointsLoading" :disabled="!deviceUuids.length" :placeholder="$t(&quot;customReport.queryDataPointPlaceholder&quot;)" @change="changeDataPoints">
          </a-select>
        </div>
      </template>
      <template v-else>
      </template>
      <template v-if="&quot;realtime&quot;!==dataset">
        <div class="query-control query-range">
          <label>
            {{ $t("customReport.queryPeriod") }}</label>
            <div class="period-controls">
              <a-select :value="value.periodType||&quot;day&quot;" @change="changePeriodType">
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
                            <template v-if="&quot;shift&quot;===value.periodType">
                              <a-select :value="value.shiftName||&quot;day&quot;" @change="changeShift">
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
                                  <template v-if="&quot;shift&quot;!==value.periodType&&value.periodType&&&quot;day&quot;!==value.periodType">
                                    <template v-if="&quot;week&quot;===value.periodType">
                                      <a-week-picker :value="periodDateValue" :format="$t(&quot;customReport.dateFormatWeek&quot;)" @change="changePeriodDate">
                                      </a-week-picker>
                                    </template>
                                    <template v-else>
                                      <template v-if="&quot;month&quot;===value.periodType||&quot;quarter&quot;===value.periodType">
                                        <a-month-picker :value="periodDateValue" :format="&quot;quarter&quot;===value.periodType?$t(&quot;customReport.dateFormatQuarter&quot;):&quot;YYYY-MM&quot;" @change="changePeriodDate">
                                        </a-month-picker>
                                      </template>
                                      <template v-else>
                                        <template v-if="&quot;year&quot;===value.periodType">
                                          <a-date-picker :value="periodDateValue" :open="yearPickerOpen" mode="year" format="YYYY" @openChange="(event2309) => { yearPickerOpen=event2309; }" @panelChange="changeYear">
                                          </a-date-picker>
                                        </template>
                                        <template v-else>
                                          <template v-if="&quot;custom&quot;===value.periodType">
                                            <a-range-picker :value="rangePickerValue" :show-time="{format:&quot;HH:mm:ss&quot;}" format="YYYY-MM-DD HH:mm:ss" @change="changeCustomRange">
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
                                  <template v-if="&quot;shift&quot;===value.periodType&&&quot;custom&quot;===value.shiftName">
                                    <a-time-picker :value="shiftStartValue" format="HH:mm" @change="(event2311) => (changeShiftTime(&quot;start&quot;,event2311))">
                                    </a-time-picker>
                                    <a-time-picker :value="shiftEndValue" format="HH:mm" @change="(event2313) => (changeShiftTime(&quot;end&quot;,event2313))">
                                    </a-time-picker>
                                  </template>
                                  <template v-else>
                                  </template>
                                  <template v-if="&quot;custom&quot;!==value.periodType">
                                    <a-select :value="Number(value.periodOffset)||0" :aria-label="$t(&quot;customReport.periodOffset&quot;)" @change="(event2315) => (emitValue({periodOffset:event2315}))">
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
                                    <a-input-number :value="Number(value.limit)||200" :disabled="Boolean(value.aggregate&&&quot;none&quot;!==value.aggregate)" min="1" max="1000" @change="changeLimit">
                                    </a-input-number>
                                  </div>
                                  <template v-if="&quot;history&quot;===dataset">
                                    <div class="query-control query-sampling">
                                      <label>
                                        {{ $t("customReport.propertySampleInterval") }}</label>
                                        <a-input-number :value="Number(value.sampleIntervalSeconds)||0" min="0" max="86400" :disabled="Boolean(value.aggregate&&&quot;none&quot;!==value.aggregate)" @change="changeSampleInterval">
                                        </a-input-number>
                                      </div>
                                    </template>
                                    <template v-else>
                                    </template>
                                  </div>
</template>

<script>import { interopDefault as __interopDefault } from "@/utils/runtime.js";
import * as module_2164 from "@/utils/modules/ade3.js";
import * as module_2165 from "@/utils/modules/3835.js";
import * as module_2166 from "@/utils/runtime/c7eb.js";
import * as module_2167 from "@/utils/runtime/1da1.js";
import * as module_2168 from "@/constants/modules/5530.js";
import * as module_2169 from "@/constants/modules/c1df.js";
import * as module_2171 from "@/constants/modules/600d.js";
import * as module_2176 from "@/utils/modules/2877.js";
import * as __inline_1b6d from "@/constants/modules/1b6d.js";
const local2170 = __interopDefault(module_2169);
function fn2172(param2195) {
  return Array.isArray(param2195) ? param2195.filter(Boolean) : String(param2195 || "").split(/[,\n]/).map(function (param2197) {
    return param2197.trim();
  }).filter(Boolean);
}
function fn2173(param2199) {
  return (Array.isArray(param2199) ? param2199 : []).map(function (param2201) {
    var local2202 = fn2173(param2201.children),
      local2203 = Number(param2201.value && param2201.value.type) === 1;
    return module_2168.a(module_2168.a({}, param2201), {}, {
      disabled: !local2203,
      children: local2202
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
      return fn2172(this.value.deviceUuids || this.value.deviceUuidsText);
    },
    dataUuids: function () {
      return fn2172(this.value.dataUuids || this.value.dataUuidsText);
    },
    rangePickerValue: function () {
      var local2207 = this.value.startTime ? local2170()(this.value.startTime) : null,
        local2208 = this.value.endTime ? local2170()(this.value.endTime) : null;
      return local2207 && local2208 && local2207.isValid() && local2208.isValid() ? [local2207, local2208] : [];
    },
    periodDateValue: function () {
      var local2211 = this.value.periodDate ? local2170()(this.value.periodDate) : local2170()();
      return local2211.isValid() ? local2211 : null;
    },
    shiftStartValue: function () {
      return this.value.shift && this.value.shift.start ? local2170()(this.value.shift.start, "HH:mm") : null;
    },
    shiftEndValue: function () {
      return this.value.shift && this.value.shift.end ? local2170()(this.value.shift.end, "HH:mm") : null;
    }
  },
  watch: {
    dataset: function () {
      this.loadDataPoints(this.deviceUuids, this.dataUuids);
    },
    "value.deviceUuids": {
      deep: true,
      handler: function (param2213, param2214) {
        JSON.stringify(param2213 || []) !== JSON.stringify(param2214 || []) && this.loadDataPoints(fn2172(param2213), this.dataUuids);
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
    emitValue: function (param2217) {
      this.$emit("input", module_2168.a(module_2168.a({}, this.value), param2217));
    },
    loadDevices: function () {
      var vm2219 = this;
      return module_2167.a(module_2166.a().mark(function fn2221() {
        var local2222, local2223;
        return module_2166.a().wrap(function (param2227) {
          for (;;) switch (param2227.prev = param2227.next) {
            case 0:
              return vm2219.devicesLoading = true, param2227.prev = 1, param2227.next = 4, module_2171.j();
            case 4:
              if (local2222 = param2227.sent, (local2223 = local2222 && local2222.data) && Number(local2223.code) === 0) {
                param2227.next = 8;
                break;
              }
              throw new Error(vm2219.$t("customReport.operationFailed"));
            case 8:
              return vm2219.deviceTree = fn2173(local2223.list), param2227.next = 11, vm2219.loadDataPoints(vm2219.deviceUuids, vm2219.dataUuids);
            case 11:
              param2227.next = 16;
              break;
            case 13:
              param2227.prev = 13;
              param2227.t0 = param2227.catch(1);
              vm2219.$message.error(param2227.t0.message || vm2219.$t("customReport.operationFailed"));
            case 16:
              return param2227.prev = 16, vm2219.devicesLoading = false, param2227.finish(16);
            case 19:
            case "end":
              return param2227.stop();
          }
        }, fn2221, null, [[1, 13, 16, 19]]);
      }))();
    },
    loadDataPoints: function (param2229) {
      var local2230 = arguments,
        vm2231 = this;
      return module_2167.a(module_2166.a().mark(function fn2235() {
        var local2236, local2237, local2238, local2239, local2240, local2241, local2242;
        return module_2166.a().wrap(function (param2251) {
          for (;;) switch (param2251.prev = param2251.next) {
            case 0:
              if (local2236 = local2230.length > 1 && void 0 !== local2230[1] ? local2230[1] : [], (["history", "realtime"].includes(vm2231.dataset) || String(vm2231.dataset || "").startsWith("fill:")) && param2229.length) {
                param2251.next = 6;
                break;
              }
              return vm2231.requestGeneration += 1, vm2231.dataPoints = [], vm2231.pointsLoading = false, param2251.abrupt("return");
            case 6:
              return local2237 = ++vm2231.requestGeneration, vm2231.dataPoints = [], vm2231.pointsLoading = true, param2251.prev = 9, param2251.next = 12, module_2171.b({
                SelectDevice: param2229,
                getType: 2
              });
            case 12:
              if (local2238 = param2251.sent, (local2239 = local2238 && local2238.data) && Number(local2239.code) === 0) {
                param2251.next = 16;
                break;
              }
              throw new Error(vm2231.$t("customReport.operationFailed"));
            case 16:
              if (local2240 = [], (local2239.list || []).forEach(function (param2253) {
                (param2253.DataList || []).forEach(function (param2255) {
                  var local2256 = param2255.uuid || param2255.Uuid;
                  local2256 && local2240.push({
                    uuid: local2256,
                    label: "".concat(param2253.lable || param2253.label || vm2231.$t("customReport.queryDevice"), " / ").concat(param2255.name || param2255.Name || vm2231.$t("customReport.unnamedDataPoint"))
                  });
                });
              }), local2237 === vm2231.requestGeneration) {
                param2251.next = 21;
                break;
              }
              return param2251.abrupt("return");
            case 21:
              local2241 = new Set();
              vm2231.dataPoints = local2240.filter(function (param2259) {
                return !local2241.has(param2259.uuid) && (local2241.add(param2259.uuid), true);
              });
              local2242 = new Set(vm2231.dataPoints.map(function (param2261) {
                return param2261.uuid;
              }));
              vm2231.emitValue({
                dataUuids: local2236.filter(function (param2263) {
                  return local2242.has(param2263);
                })
              });
              param2251.next = 30;
              break;
            case 27:
              param2251.prev = 27;
              param2251.t0 = param2251.catch(9);
              local2237 === vm2231.requestGeneration && (vm2231.dataPoints = [], vm2231.$message.error(param2251.t0.message || vm2231.$t("customReport.operationFailed")));
            case 30:
              return param2251.prev = 30, local2237 === vm2231.requestGeneration && (vm2231.pointsLoading = false), param2251.finish(30);
            case 33:
            case "end":
              return param2251.stop();
          }
        }, fn2235, null, [[9, 27, 30, 33]]);
      }))();
    },
    changeDevices: function (param2265) {
      var local2266 = fn2172(param2265);
      this.emitValue({
        deviceUuids: local2266,
        dataUuids: []
      });
      this.loadDataPoints(local2266, []);
    },
    changeDataPoints: function (param2269) {
      this.emitValue({
        dataUuids: fn2172(param2269)
      });
    },
    changeRange: function (param2271) {
      if ("custom" !== param2271 || this.value.startTime) this.emitValue({
        range: param2271,
        startTime: "custom" === param2271 ? this.value.startTime : "",
        endTime: "custom" === param2271 ? this.value.endTime : ""
      });else {
        var local2272 = local2170()();
        this.emitValue({
          range: param2271,
          startTime: local2272.clone().subtract(24, "hours").format("YYYY-MM-DD HH:mm:ss"),
          endTime: local2272.format("YYYY-MM-DD HH:mm:ss")
        });
      }
    },
    changeCustomRange: function (param2275) {
      var local2276 = param2275 || [],
        local2277 = module_2165.a(local2276, 2),
        local2278 = local2277[0],
        local2279 = local2277[1];
      this.emitValue({
        periodType: "custom",
        range: "custom",
        startTime: local2278 ? local2278.format("YYYY-MM-DD HH:mm:ss") : "",
        endTime: local2279 ? local2279.format("YYYY-MM-DD HH:mm:ss") : ""
      });
    },
    changePeriodType: function (param2285) {
      var local2286 = local2170()();
      "custom" !== param2285 || this.value.startTime ? this.emitValue({
        periodType: param2285,
        periodDate: this.value.periodDate || local2286.format("YYYY-MM-DD"),
        shiftName: this.value.shiftName || "day",
        shift: this.value.shift || {
          start: "08:00",
          end: "20:00"
        }
      }) : this.emitValue({
        periodType: param2285,
        startTime: local2286.clone().subtract(24, "hours").format("YYYY-MM-DD HH:mm:ss"),
        endTime: local2286.format("YYYY-MM-DD HH:mm:ss")
      });
    },
    changePeriodDate: function (param2289) {
      param2289 && this.emitValue({
        periodDate: param2289.format("YYYY-MM-DD")
      });
    },
    changeYear: function (param2291) {
      this.yearPickerOpen = false;
      this.changePeriodDate(param2291);
    },
    changeShift: function (param2293) {
      this.emitValue({
        shiftName: param2293,
        shift: "custom" === param2293 ? this.value.shift || {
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
        }[param2293]
      });
    },
    changeShiftTime: function (param2295, param2296) {
      param2296 && this.emitValue({
        shift: module_2168.a(module_2168.a({}, this.value.shift || {}), {}, module_2164.a({}, param2295, param2296.format("HH:mm")))
      });
    },
    changeLimit: function (param2299) {
      this.emitValue({
        limit: Number(param2299) || 200
      });
    },
    changeSampleInterval: function (param2301) {
      this.emitValue({
        sampleIntervalSeconds: Number(param2301) || 0
      });
    }
  }
};</script>
<style src="@/styles/chunks/chunk-113db975.css"></style>
