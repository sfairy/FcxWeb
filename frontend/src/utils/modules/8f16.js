// External webpack module 8f16 (id referenced by recovered chunks; definition absent from all 149 chunks).
// Evidence: docs/analysis/module-destinations.json records sourceMeta.chunk = "external" and no
// frontend/analysis/deobf/chunk-*.js defines it; frontend-modules.json lists it under external_modules.
// Its definition lives in the entry bundles static/js/app.d566ded2.js / static/js/vendor.95dcf79f.js
// (referenced by 原项目/views/index.html), which are not present under 原项目/static/js.
// Statically imported by 3 source files (e.g. views/customReport/index.vue, views/customReportDesigner/index.vue, views/customReportPreview/index.vue); deleting it breaks the build.
import { interopDefault as __interopDefault } from "@/utils/runtime";
import * as module_2164 from "@/utils/modules/ade3";
import * as module_2165 from "@/utils/modules/3835";
import * as module_2166 from "@/utils/runtime/c7eb";
import * as module_2167 from "@/utils/runtime/1da1";
import * as module_2168 from "@/constants/modules/5530";
import * as module_2169 from "@/constants/modules/c1df";
import * as module_2171 from "@/constants/modules/600d";
import * as module_2176 from "@/utils/modules/2877";
const local2170 = __interopDefault(module_2169.a !== undefined ? module_2169.a : module_2169.default !== undefined ? module_2169.default : module_2169);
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
var record2174 = {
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
  },
  local2175 = record2174,
  local2177 = module_2176.a(local2175, function () {
    var vm2303 = this,
      local2304 = vm2303._self._c;
    return local2304("div", {
      staticClass: "report-query-controls",
      class: ["history" === vm2303.dataset || "realtime" === vm2303.dataset || String(vm2303.dataset).startsWith("fill:") ? "is-standard-dataset" : "is-other-dataset", "history" === vm2303.dataset ? "has-sampling" : ""]
    }, [vm2303.isExternal ? vm2303._e() : local2304("div", {
      staticClass: "query-control query-device"
    }, [local2304("label", [vm2303._v(vm2303._s(vm2303.$t("customReport.queryDevice")))]), local2304("a-tree-select", {
      attrs: {
        value: vm2303.deviceUuids,
        "tree-data": vm2303.deviceTree,
        "replace-fields": {
          value: "key",
          title: "text",
          children: "children"
        },
        "tree-checkable": "",
        "tree-default-expand-all": "",
        "show-search": "",
        "tree-node-filter-prop": "title",
        "allow-clear": "",
        "max-tag-count": 1,
        "dropdown-style": {
          maxHeight: "360px",
          overflow: "auto"
        },
        loading: vm2303.devicesLoading,
        placeholder: vm2303.$t("customReport.queryDevicePlaceholder")
      },
      on: {
        change: vm2303.changeDevices
      }
    })], 1), "history" === vm2303.dataset || "realtime" === vm2303.dataset || String(vm2303.dataset).startsWith("fill:") ? local2304("div", {
      staticClass: "query-control query-data"
    }, [local2304("label", [vm2303._v(vm2303._s(vm2303.$t("customReport.queryDataPoint")))]), local2304("a-select", {
      attrs: {
        value: vm2303.dataUuids,
        mode: "multiple",
        "show-search": "",
        "option-filter-prop": "children",
        "allow-clear": "",
        "max-tag-count": 1,
        loading: vm2303.pointsLoading,
        disabled: !vm2303.deviceUuids.length,
        placeholder: vm2303.$t("customReport.queryDataPointPlaceholder")
      },
      on: {
        change: vm2303.changeDataPoints
      }
    }, vm2303._l(vm2303.dataPoints, function (param2307) {
      return local2304("a-select-option", {
        key: param2307.uuid,
        attrs: {
          value: param2307.uuid
        }
      }, [vm2303._v(" " + vm2303._s(param2307.label) + " ")]);
    }), 1)], 1) : vm2303._e(), "realtime" !== vm2303.dataset ? local2304("div", {
      staticClass: "query-control query-range"
    }, [local2304("label", [vm2303._v(vm2303._s(vm2303.$t("customReport.queryPeriod")))]), local2304("div", {
      staticClass: "period-controls"
    }, [local2304("a-select", {
      attrs: {
        value: vm2303.value.periodType || "day"
      },
      on: {
        change: vm2303.changePeriodType
      }
    }, [local2304("a-select-option", {
      attrs: {
        value: "shift"
      }
    }, [vm2303._v(vm2303._s(vm2303.$t("customReport.periodShift")))]), local2304("a-select-option", {
      attrs: {
        value: "day"
      }
    }, [vm2303._v(vm2303._s(vm2303.$t("customReport.periodDay")))]), local2304("a-select-option", {
      attrs: {
        value: "week"
      }
    }, [vm2303._v(vm2303._s(vm2303.$t("customReport.periodWeek")))]), local2304("a-select-option", {
      attrs: {
        value: "month"
      }
    }, [vm2303._v(vm2303._s(vm2303.$t("customReport.periodMonth")))]), local2304("a-select-option", {
      attrs: {
        value: "quarter"
      }
    }, [vm2303._v(vm2303._s(vm2303.$t("customReport.periodQuarter")))]), local2304("a-select-option", {
      attrs: {
        value: "year"
      }
    }, [vm2303._v(vm2303._s(vm2303.$t("customReport.periodYear")))]), local2304("a-select-option", {
      attrs: {
        value: "custom"
      }
    }, [vm2303._v(vm2303._s(vm2303.$t("customReport.periodCustom")))])], 1), "shift" === vm2303.value.periodType ? local2304("a-select", {
      attrs: {
        value: vm2303.value.shiftName || "day"
      },
      on: {
        change: vm2303.changeShift
      }
    }, [local2304("a-select-option", {
      attrs: {
        value: "day"
      }
    }, [vm2303._v(vm2303._s(vm2303.$t("customReport.shiftDay")))]), local2304("a-select-option", {
      attrs: {
        value: "night"
      }
    }, [vm2303._v(vm2303._s(vm2303.$t("customReport.shiftNight")))]), local2304("a-select-option", {
      attrs: {
        value: "custom"
      }
    }, [vm2303._v(vm2303._s(vm2303.$t("customReport.shiftCustomLabel")))])], 1) : vm2303._e(), "shift" !== vm2303.value.periodType && vm2303.value.periodType && "day" !== vm2303.value.periodType ? "week" === vm2303.value.periodType ? local2304("a-week-picker", {
      attrs: {
        value: vm2303.periodDateValue,
        format: vm2303.$t("customReport.dateFormatWeek")
      },
      on: {
        change: vm2303.changePeriodDate
      }
    }) : "month" === vm2303.value.periodType || "quarter" === vm2303.value.periodType ? local2304("a-month-picker", {
      attrs: {
        value: vm2303.periodDateValue,
        format: "quarter" === vm2303.value.periodType ? vm2303.$t("customReport.dateFormatQuarter") : "YYYY-MM"
      },
      on: {
        change: vm2303.changePeriodDate
      }
    }) : "year" === vm2303.value.periodType ? local2304("a-date-picker", {
      attrs: {
        value: vm2303.periodDateValue,
        open: vm2303.yearPickerOpen,
        mode: "year",
        format: "YYYY"
      },
      on: {
        openChange: function (param2309) {
          vm2303.yearPickerOpen = param2309;
        },
        panelChange: vm2303.changeYear
      }
    }) : "custom" === vm2303.value.periodType ? local2304("a-range-picker", {
      attrs: {
        value: vm2303.rangePickerValue,
        "show-time": {
          format: "HH:mm:ss"
        },
        format: "YYYY-MM-DD HH:mm:ss"
      },
      on: {
        change: vm2303.changeCustomRange
      }
    }) : vm2303._e() : local2304("a-date-picker", {
      attrs: {
        value: vm2303.periodDateValue,
        format: "YYYY-MM-DD"
      },
      on: {
        change: vm2303.changePeriodDate
      }
    }), "shift" === vm2303.value.periodType && "custom" === vm2303.value.shiftName ? [local2304("a-time-picker", {
      attrs: {
        value: vm2303.shiftStartValue,
        format: "HH:mm"
      },
      on: {
        change: function (param2311) {
          return vm2303.changeShiftTime("start", param2311);
        }
      }
    }), local2304("a-time-picker", {
      attrs: {
        value: vm2303.shiftEndValue,
        format: "HH:mm"
      },
      on: {
        change: function (param2313) {
          return vm2303.changeShiftTime("end", param2313);
        }
      }
    })] : vm2303._e(), "custom" !== vm2303.value.periodType ? local2304("a-select", {
      attrs: {
        value: Number(vm2303.value.periodOffset) || 0,
        "aria-label": vm2303.$t("customReport.periodOffset")
      },
      on: {
        change: function (param2315) {
          return vm2303.emitValue({
            periodOffset: param2315
          });
        }
      }
    }, [local2304("a-select-option", {
      attrs: {
        value: 0
      }
    }, [vm2303._v(vm2303._s(vm2303.$t("customReport.periodCurrentPeriod")))]), local2304("a-select-option", {
      attrs: {
        value: -1
      }
    }, [vm2303._v(vm2303._s(vm2303.previousPeriodLabel))]), [0, -1].includes(Number(vm2303.value.periodOffset) || 0) ? vm2303._e() : local2304("a-select-option", {
      attrs: {
        value: Number(vm2303.value.periodOffset)
      }
    }, [vm2303._v(vm2303._s(vm2303.$t("customReport.periodOffsetBy", {
      n: vm2303.value.periodOffset
    })))])], 1) : vm2303._e()], 2)]) : vm2303._e(), local2304("div", {
      staticClass: "query-control query-limit"
    }, [local2304("label", [vm2303._v(vm2303._s(vm2303.$t("customReport.queryLimit")))]), local2304("a-input-number", {
      attrs: {
        value: Number(vm2303.value.limit) || 200,
        disabled: Boolean(vm2303.value.aggregate && "none" !== vm2303.value.aggregate),
        min: 1,
        max: 1000
      },
      on: {
        change: vm2303.changeLimit
      }
    })], 1), "history" === vm2303.dataset ? local2304("div", {
      staticClass: "query-control query-sampling"
    }, [local2304("label", [vm2303._v(vm2303._s(vm2303.$t("customReport.propertySampleInterval")))]), local2304("a-input-number", {
      attrs: {
        value: Number(vm2303.value.sampleIntervalSeconds) || 0,
        min: 0,
        max: 86400,
        disabled: Boolean(vm2303.value.aggregate && "none" !== vm2303.value.aggregate)
      },
      on: {
        change: vm2303.changeSampleInterval
      }
    })], 1) : vm2303._e()]);
  }, [], false, null, "70e03240", null);
export default local2177.exports;
