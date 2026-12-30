// External webpack module 913d (id referenced by recovered chunks; definition absent from all 149 chunks).
// Evidence: docs/analysis/module-destinations.json records sourceMeta.chunk = "external" and no
// frontend/analysis/deobf/chunk-*.js defines it; frontend-modules.json lists it under external_modules.
// Its definition lives in the entry bundles static/js/app.d566ded2.js / static/js/vendor.95dcf79f.js
// (referenced by 原项目/views/index.html), which are not present under 原项目/static/js.
// Statically imported by 3 source files (e.g. views/customReport/index.vue, views/customReportDesigner/index.vue, views/customReportPreview/index.vue); deleting it breaks the build.
import * as module_2320 from "@/utils/modules/2909";
import * as module_2321 from "@/utils/modules/ade3";
import * as module_2322 from "@/utils/runtime/c7eb";
import * as module_2323 from "@/utils/runtime/1da1";
import * as module_2324 from "@/constants/modules/5530";
import * as module_2325 from "@/api/services/41b1";
import * as module_2328 from "@/utils/modules/2877";
var record2326 = {
    name: "CustomReportExternalControls",
    props: {
      dataset: {
        type: String,
        default: ""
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
        tables: [],
        fields: [],
        deviceValues: [],
        dataValues: [],
        tablesLoading: false,
        columnsLoading: false,
        deviceValuesLoading: false,
        dataValuesLoading: false,
        requestGeneration: 0,
        activeTable: "",
        sqlPreviewLoading: false,
        sqlState: "",
        sqlMessage: ""
      };
    },
    computed: {
      isExternal: function () {
        return String(this.dataset || "").startsWith("external:");
      },
      sourceUuid: function () {
        return this.isExternal ? this.dataset.slice(9) : "";
      },
      outputFields: function () {
        return this.fields.filter(function (param2343) {
          return !param2343.filterOnly;
        });
      },
      sqlMode: function () {
        return this.isExternal && Boolean(this.value.externalSqlMode);
      }
    },
    watch: {
      "value.externalTable": function (param2345) {
        this.isExternal && !this.sqlMode && param2345 && param2345 !== this.activeTable && this.loadColumns(param2345, ++this.requestGeneration);
      },
      dataset: function (param2347, param2348) {
        this.requestGeneration += 1;
        this.tables = [];
        this.fields = [];
        this.deviceValues = [];
        this.dataValues = [];
        this.activeTable = "";
        this.tablesLoading = false;
        this.columnsLoading = false;
        this.resetSQLState();
        String(param2348 || "").startsWith("external:") && String(param2347 || "").startsWith("external:") && param2348 !== param2347 ? (this.emitValue({
          externalTable: "",
          externalColumns: [],
          externalTimeColumn: "",
          externalDeviceColumn: "",
          externalDataColumn: "",
          deviceUuids: [],
          dataUuids: [],
          externalSql: this.value.externalSql || "",
          externalSqlMode: Boolean(this.value.externalSqlMode)
        }), this.value.externalSqlMode ? this.$emit("fields", []) : this.$nextTick(this.loadTables)) : this.isExternal && !this.sqlMode && this.loadTables();
      }
    },
    mounted: function () {
      this.isExternal && !this.sqlMode && this.loadTables();
    },
    beforeDestroy: function () {
      this.requestGeneration += 1;
    },
    methods: {
      emitValue: function (param2351) {
        this.$emit("input", module_2324.a(module_2324.a({}, this.value), param2351));
      },
      loadTables: function () {
        var vm2353 = this;
        return module_2323.a(module_2322.a().mark(function fn2355() {
          var local2356, local2357, local2358, local2359, local2360;
          return module_2322.a().wrap(function (param2367) {
            for (;;) switch (param2367.prev = param2367.next) {
              case 0:
                if (vm2353.sourceUuid) {
                  param2367.next = 2;
                  break;
                }
                return param2367.abrupt("return");
              case 2:
                return local2356 = ++vm2353.requestGeneration, vm2353.tablesLoading = true, param2367.prev = 4, param2367.next = 7, module_2325.s(vm2353.sourceUuid);
              case 7:
                if (local2357 = param2367.sent, (local2358 = local2357 && local2357.data) && Number(local2358.code) === 0) {
                  param2367.next = 11;
                  break;
                }
                throw new Error(local2358 && local2358.error ? local2358.error : vm2353.$t("customReport.operationFailed"));
              case 11:
                if (local2356 === vm2353.requestGeneration) {
                  param2367.next = 13;
                  break;
                }
                return param2367.abrupt("return");
              case 13:
                if (vm2353.tables = Array.isArray(local2358.tables) ? local2358.tables : [], local2359 = vm2353.tables.find(function (param2369) {
                  return param2369.name === vm2353.value.externalTable;
                }), local2360 = local2359 ? local2359.name : vm2353.value.externalTable || vm2353.tables[0] && vm2353.tables[0].name || "", vm2353.activeTable = local2360, local2360 !== vm2353.value.externalTable && vm2353.emitValue({
                  externalTable: local2360,
                  externalColumns: [],
                  externalDeviceColumn: "",
                  externalDataColumn: "",
                  externalTimeColumn: "",
                  deviceUuids: [],
                  dataUuids: []
                }), !local2360) {
                  param2367.next = 23;
                  break;
                }
                return param2367.next = 21, vm2353.loadColumns(local2360, local2356);
              case 21:
                param2367.next = 24;
                break;
              case 23:
                vm2353.$emit("fields", []);
              case 24:
                param2367.next = 29;
                break;
              case 26:
                param2367.prev = 26;
                param2367.t0 = param2367.catch(4);
                local2356 === vm2353.requestGeneration && (vm2353.tables = [], vm2353.$emit("fields", []), vm2353.$message.error(param2367.t0.message || vm2353.$t("customReport.operationFailed")));
              case 29:
                return param2367.prev = 29, local2356 === vm2353.requestGeneration && (vm2353.tablesLoading = false), param2367.finish(29);
              case 32:
              case "end":
                return param2367.stop();
            }
          }, fn2355, null, [[4, 26, 29, 32]]);
        }))();
      },
      changeTable: function (param2371) {
        var vm2372 = this;
        return module_2323.a(module_2322.a().mark(function fn2375() {
          var local2376;
          return module_2322.a().wrap(function (param2379) {
            for (;;) switch (param2379.prev = param2379.next) {
              case 0:
                if (vm2372.activeTable = param2371 || "", vm2372.emitValue({
                  externalTable: param2371 || "",
                  externalColumns: [],
                  externalDeviceColumn: "",
                  externalDataColumn: "",
                  externalTimeColumn: "",
                  deviceUuids: [],
                  dataUuids: []
                }), vm2372.fields = [], vm2372.deviceValues = [], vm2372.dataValues = [], local2376 = ++vm2372.requestGeneration, !param2371) {
                  param2379.next = 11;
                  break;
                }
                return param2379.next = 9, vm2372.loadColumns(param2371, local2376);
              case 9:
                param2379.next = 12;
                break;
              case 11:
                vm2372.$emit("fields", []);
              case 12:
              case "end":
                return param2379.stop();
            }
          }, fn2375);
        }))();
      },
      loadColumns: function (param2381) {
        var local2382 = arguments,
          vm2383 = this;
        return module_2323.a(module_2322.a().mark(function fn2387() {
          var local2388, local2389, local2390, local2391, local2392, local2393, local2394, local2395, local2396, local2397, local2398, local2399;
          return module_2322.a().wrap(function (param2413) {
            for (;;) switch (param2413.prev = param2413.next) {
              case 0:
                return local2388 = local2382.length > 1 && void 0 !== local2382[1] ? local2382[1] : vm2383.requestGeneration, vm2383.activeTable = param2381, vm2383.columnsLoading = true, param2413.prev = 3, param2413.next = 6, module_2325.r(vm2383.sourceUuid, param2381);
              case 6:
                if (local2389 = param2413.sent, (local2390 = local2389 && local2389.data) && Number(local2390.code) === 0) {
                  param2413.next = 10;
                  break;
                }
                throw new Error(local2390 && local2390.error ? local2390.error : vm2383.$t("customReport.operationFailed"));
              case 10:
                if (local2388 === vm2383.requestGeneration) {
                  param2413.next = 12;
                  break;
                }
                return param2413.abrupt("return");
              case 12:
                return vm2383.fields = Array.isArray(local2390.columns) ? local2390.columns : [], local2391 = new Set(vm2383.fields.map(function (param2415) {
                  return param2415.name;
                })), local2392 = (vm2383.value.externalColumns || []).filter(function (param2417) {
                  var local2418 = vm2383.fields.find(function (param2421) {
                    return param2421.name === param2417;
                  });
                  return local2391.has(param2417) && local2418 && !local2418.filterOnly;
                }), local2393 = local2392.length ? local2392 : vm2383.outputFields.map(function (param2423) {
                  return param2423.name;
                }), local2394 = vm2383.fields.find(function (param2425) {
                  return "datetime" === String(param2425.type).toLowerCase() || /time|date/i.test(param2425.name);
                }), local2395 = vm2383.fields.find(function (param2427) {
                  return /device|equipment|asset|machine/i.test(param2427.name);
                }), local2396 = vm2383.fields.find(function (param2429) {
                  return param2429.filterOnly;
                }) || vm2383.fields.find(function (param2431) {
                  return /point|tag|data/i.test(param2431.name);
                }), local2397 = local2391.has(vm2383.value.externalTimeColumn) ? vm2383.value.externalTimeColumn : local2394 ? local2394.name : "", local2398 = local2391.has(vm2383.value.externalDeviceColumn) ? vm2383.value.externalDeviceColumn : local2395 ? local2395.name : "", local2399 = local2391.has(vm2383.value.externalDataColumn) ? vm2383.value.externalDataColumn : local2396 ? local2396.name : "", vm2383.emitValue({
                  externalColumns: local2393,
                  externalTimeColumn: local2397,
                  externalDeviceColumn: local2398,
                  externalDataColumn: local2399
                }), vm2383.$emit("fields", vm2383.outputFields), param2413.next = 26, vm2383.loadFilterValues(local2388, {
                  table: param2381,
                  deviceColumn: local2398,
                  dataColumn: local2399
                });
              case 26:
                param2413.next = 31;
                break;
              case 28:
                param2413.prev = 28;
                param2413.t0 = param2413.catch(3);
                local2388 === vm2383.requestGeneration && (vm2383.fields = [], vm2383.$emit("fields", []), vm2383.$message.error(param2413.t0.message || vm2383.$t("customReport.operationFailed")));
              case 31:
                return param2413.prev = 31, local2388 === vm2383.requestGeneration && (vm2383.columnsLoading = false), param2413.finish(31);
              case 34:
              case "end":
                return param2413.stop();
            }
          }, fn2387, null, [[3, 28, 31, 34]]);
        }))();
      },
      changeColumns: function (param2433) {
        this.emitValue({
          externalColumns: param2433 || []
        });
      },
      changeMapping: function (param2435, param2436) {
        var local2437 = module_2321.a({}, param2435, param2436 || "");
        "externalDeviceColumn" === param2435 && (local2437.deviceUuids = []);
        "externalDataColumn" === param2435 && (local2437.dataUuids = []);
        this.emitValue(local2437);
        this.loadFilterValues(this.requestGeneration, {
          deviceColumn: "externalDeviceColumn" === param2435 ? param2436 : this.value.externalDeviceColumn,
          dataColumn: "externalDataColumn" === param2435 ? param2436 : this.value.externalDataColumn
        });
      },
      loadFilterValues: function (param2441) {
        var local2442 = arguments,
          vm2443 = this;
        return module_2323.a(module_2322.a().mark(function fn2447() {
          var local2448, local2449, local2450, local2451, local2452, local2453, local2454, local2455, local2456, local2457;
          return module_2322.a().wrap(function (param2469) {
            for (;;) switch (param2469.prev = param2469.next) {
              case 0:
                if (local2449 = (local2448 = local2442.length > 1 && void 0 !== local2442[1] ? local2442[1] : {}).table || vm2443.value.externalTable, local2450 = void 0 !== local2448.deviceColumn ? local2448.deviceColumn : vm2443.value.externalDeviceColumn, local2451 = void 0 !== local2448.dataColumn ? local2448.dataColumn : vm2443.value.externalDataColumn, local2449) {
                  param2469.next = 6;
                  break;
                }
                return param2469.abrupt("return");
              case 6:
                if (local2450 || (vm2443.deviceValues = []), local2451 || (vm2443.dataValues = []), !local2450) {
                  param2469.next = 24;
                  break;
                }
                return vm2443.deviceValuesLoading = true, param2469.prev = 10, param2469.next = 13, module_2325.t(vm2443.sourceUuid, local2449, local2450);
              case 13:
                local2452 = param2469.sent;
                local2453 = local2452 && local2452.data;
                param2441 === vm2443.requestGeneration && local2450 === vm2443.value.externalDeviceColumn && local2449 === vm2443.value.externalTable && local2453 && Number(local2453.code) === 0 && (local2454 = Array.isArray(vm2443.value.deviceUuids) ? vm2443.value.deviceUuids : [], vm2443.deviceValues = Array.from(new Set([].concat(module_2320.a(local2454), module_2320.a(Array.isArray(local2453.values) ? local2453.values : [])))));
                param2469.next = 21;
                break;
              case 18:
                param2469.prev = 18;
                param2469.t0 = param2469.catch(10);
                param2441 === vm2443.requestGeneration && (vm2443.deviceValues = []);
              case 21:
                return param2469.prev = 21, param2441 === vm2443.requestGeneration && (vm2443.deviceValuesLoading = false), param2469.finish(21);
              case 24:
                if (!local2451) {
                  param2469.next = 40;
                  break;
                }
                return vm2443.dataValuesLoading = true, param2469.prev = 26, param2469.next = 29, module_2325.t(vm2443.sourceUuid, local2449, local2451);
              case 29:
                local2455 = param2469.sent;
                local2456 = local2455 && local2455.data;
                param2441 === vm2443.requestGeneration && local2451 === vm2443.value.externalDataColumn && local2449 === vm2443.value.externalTable && local2456 && Number(local2456.code) === 0 && (local2457 = Array.isArray(vm2443.value.dataUuids) ? vm2443.value.dataUuids : [], vm2443.dataValues = Array.from(new Set([].concat(module_2320.a(local2457), module_2320.a(Array.isArray(local2456.values) ? local2456.values : [])))));
                param2469.next = 37;
                break;
              case 34:
                param2469.prev = 34;
                param2469.t1 = param2469.catch(26);
                param2441 === vm2443.requestGeneration && (vm2443.dataValues = []);
              case 37:
                return param2469.prev = 37, param2441 === vm2443.requestGeneration && (vm2443.dataValuesLoading = false), param2469.finish(37);
              case 40:
              case "end":
                return param2469.stop();
            }
          }, fn2447, null, [[10, 18, 21, 24], [26, 34, 37, 40]]);
        }))();
      },
      changeValues: function (param2471, param2472) {
        this.emitValue(module_2321.a({}, param2471, param2472 || []));
      },
      resetSQLState: function () {
        this.sqlState = "";
        this.sqlMessage = "";
      },
      changeMode: function (param2475) {
        var local2476 = "sql" === param2475.target.value;
        if (local2476 !== this.sqlMode) {
          this.requestGeneration += 1;
          this.tablesLoading = false;
          this.columnsLoading = false;
          var local2477 = String(this.value.externalSql || "");
          local2476 ? (this.emitValue({
            externalSqlMode: true,
            externalSql: local2477,
            externalTable: "",
            externalColumns: [],
            externalTimeColumn: "",
            externalDeviceColumn: "",
            externalDataColumn: "",
            deviceUuids: [],
            dataUuids: []
          }), this.fields = [], this.deviceValues = [], this.dataValues = [], this.tables = [], this.activeTable = "", this.resetSQLState(), this.$emit("fields", [])) : (this.emitValue({
            externalSqlMode: false,
            externalSql: local2477,
            deviceUuids: [],
            dataUuids: []
          }), this.fields = [], this.deviceValues = [], this.dataValues = [], this.tables = [], this.activeTable = "", this.resetSQLState(), this.loadTables());
        }
      },
      changeSQL: function (param2481) {
        this.emitValue({
          externalSql: param2481.target.value
        });
        this.resetSQLState();
      },
      runSQLPreview: function () {
        var vm2483 = this;
        return module_2323.a(module_2322.a().mark(function fn2485() {
          var local2486, local2487, local2488, local2489, local2490, local2491;
          return module_2322.a().wrap(function (param2499) {
            for (;;) switch (param2499.prev = param2499.next) {
              case 0:
                if (local2486 = String(vm2483.value.externalSql || "").trim()) {
                  param2499.next = 4;
                  break;
                }
                return vm2483.$message.warning(vm2483.$t("customReport.externalSqlRequired")), param2499.abrupt("return");
              case 4:
                return vm2483.sqlPreviewLoading = true, param2499.prev = 5, param2499.next = 8, module_2325.C({
                  uuid: vm2483.sourceUuid,
                  sql: local2486,
                  deviceUuids: Array.isArray(vm2483.value.deviceUuids) ? vm2483.value.deviceUuids : [],
                  dataUuids: Array.isArray(vm2483.value.dataUuids) ? vm2483.value.dataUuids : []
                });
              case 8:
                if (local2487 = param2499.sent, (local2488 = local2487 && local2487.data) && Number(local2488.code) === 0) {
                  param2499.next = 12;
                  break;
                }
                throw new Error(local2488 && local2488.error ? local2488.error : vm2483.$t("customReport.externalSqlExecuteFailed"));
              case 12:
                local2489 = Array.isArray(local2488.columns) ? local2488.columns : [];
                local2490 = local2489.map(function (param2501) {
                  return {
                    name: param2501.name,
                    label: param2501.label || param2501.name,
                    type: param2501.type || "string"
                  };
                });
                vm2483.fields = local2490;
                vm2483.$emit("fields", local2490);
                vm2483.sqlState = "success";
                local2491 = Array.isArray(local2488.rows) ? local2488.rows.length : 0;
                vm2483.sqlMessage = vm2483.$t("customReport.externalSqlSuccess", {
                  rowCount: local2491,
                  fieldCount: local2490.length
                });
                param2499.next = 27;
                break;
              case 21:
                param2499.prev = 21;
                param2499.t0 = param2499.catch(5);
                vm2483.fields = [];
                vm2483.$emit("fields", []);
                vm2483.sqlState = "error";
                vm2483.sqlMessage = param2499.t0.message || vm2483.$t("customReport.externalSqlExecuteFailed");
              case 27:
                return param2499.prev = 27, vm2483.sqlPreviewLoading = false, param2499.finish(27);
              case 30:
              case "end":
                return param2499.stop();
            }
          }, fn2485, null, [[5, 21, 27, 30]]);
        }))();
      }
    }
  },
  local2327 = record2326,
  local2329 = module_2328.a(local2327, function () {
    var vm2503 = this,
      local2504 = vm2503._self._c;
    return vm2503.isExternal ? local2504("section", {
      staticClass: "external-controls"
    }, [local2504("div", {
      staticClass: "external-mode-row"
    }, [local2504("a-radio-group", {
      attrs: {
        value: vm2503.sqlMode ? "sql" : "table",
        size: "small"
      },
      on: {
        change: vm2503.changeMode
      }
    }, [local2504("a-radio-button", {
      attrs: {
        value: "table"
      }
    }, [vm2503._v(vm2503._s(vm2503.$t("customReport.externalDataTable")))]), local2504("a-radio-button", {
      attrs: {
        value: "sql"
      }
    }, [vm2503._v(vm2503._s(vm2503.$t("customReport.externalSqlQuery")))])], 1), vm2503.sqlMode ? local2504("span", {
      staticClass: "sql-hint"
    }, [vm2503._v(vm2503._s(vm2503.$t("customReport.externalSqlHint")))]) : vm2503._e()], 1), vm2503.sqlMode ? [local2504("div", {
      staticClass: "external-control"
    }, [local2504("label", [vm2503._v(vm2503._s(vm2503.$t("customReport.externalSqlLabel")))]), local2504("a-textarea", {
      attrs: {
        value: vm2503.value.externalSql,
        rows: 7,
        placeholder: vm2503.$t("customReport.externalSqlPlaceholder")
      },
      on: {
        input: vm2503.changeSQL
      }
    })], 1), local2504("div", {
      staticClass: "sql-toolbar"
    }, [local2504("a-button", {
      attrs: {
        size: "small",
        icon: "search",
        loading: vm2503.sqlPreviewLoading
      },
      on: {
        click: vm2503.runSQLPreview
      }
    }, [vm2503._v(vm2503._s(vm2503.$t("customReport.externalParseFields")))]), local2504("span", {
      staticClass: "sql-hint"
    }, [vm2503._v(vm2503._s(vm2503.$t("customReport.externalParseFieldsHint")))])], 1), vm2503.sqlMessage ? local2504("div", {
      class: "success" === vm2503.sqlState ? "sql-success" : "sql-error"
    }, [vm2503._v(vm2503._s(vm2503.sqlMessage))]) : vm2503._e()] : [local2504("div", {
      staticClass: "external-control-row"
    }, [local2504("div", {
      staticClass: "external-control"
    }, [local2504("label", [vm2503._v(vm2503._s(vm2503.$t("customReport.externalDataTable")))]), local2504("a-select", {
      attrs: {
        value: vm2503.value.externalTable || void 0,
        loading: vm2503.tablesLoading,
        "show-search": "",
        "option-filter-prop": "children",
        placeholder: vm2503.$t("customReport.externalSelectTable")
      },
      on: {
        change: vm2503.changeTable
      }
    }, vm2503._l(vm2503.tables, function (param2507) {
      return local2504("a-select-option", {
        key: param2507.name,
        attrs: {
          value: param2507.name
        }
      }, [vm2503._v(" " + vm2503._s(param2507.label || param2507.name) + " ")]);
    }), 1)], 1), local2504("div", {
      staticClass: "external-control external-columns"
    }, [local2504("label", [vm2503._v(vm2503._s(vm2503.$t("customReport.externalReportFields")))]), local2504("a-select", {
      attrs: {
        value: vm2503.value.externalColumns || [],
        mode: "multiple",
        loading: vm2503.columnsLoading,
        "show-search": "",
        "option-filter-prop": "children",
        "max-tag-count": 3,
        placeholder: vm2503.$t("customReport.externalSelectColumns")
      },
      on: {
        change: vm2503.changeColumns
      }
    }, vm2503._l(vm2503.outputFields, function (param2509) {
      return local2504("a-select-option", {
        key: param2509.name,
        attrs: {
          value: param2509.name
        }
      }, [vm2503._v(" " + vm2503._s(param2509.label || param2509.name) + " ")]);
    }), 1)], 1)]), vm2503.fields.length ? local2504("div", {
      staticClass: "external-control-row mappings-row"
    }, [local2504("div", {
      staticClass: "external-control"
    }, [local2504("label", [vm2503._v(vm2503._s(vm2503.$t("customReport.externalTimeColumn")))]), local2504("a-select", {
      attrs: {
        value: vm2503.value.externalTimeColumn || void 0,
        "allow-clear": "",
        placeholder: vm2503.$t("customReport.externalNoTimeFilter")
      },
      on: {
        change: function (param2511) {
          return vm2503.changeMapping("externalTimeColumn", param2511);
        }
      }
    }, vm2503._l(vm2503.fields, function (param2513) {
      return local2504("a-select-option", {
        key: "time-".concat(param2513.name),
        attrs: {
          value: param2513.name
        }
      }, [vm2503._v(" " + vm2503._s(param2513.label || param2513.name) + " ")]);
    }), 1)], 1), local2504("div", {
      staticClass: "external-control"
    }, [local2504("label", [vm2503._v(vm2503._s(vm2503.$t("customReport.externalDeviceColumn")))]), local2504("a-select", {
      attrs: {
        value: vm2503.value.externalDeviceColumn || void 0,
        "allow-clear": "",
        placeholder: vm2503.$t("customReport.externalNoDeviceFilter")
      },
      on: {
        change: function (param2515) {
          return vm2503.changeMapping("externalDeviceColumn", param2515);
        }
      }
    }, vm2503._l(vm2503.fields, function (param2517) {
      return local2504("a-select-option", {
        key: "device-".concat(param2517.name),
        attrs: {
          value: param2517.name
        }
      }, [vm2503._v(" " + vm2503._s(param2517.label || param2517.name) + " ")]);
    }), 1)], 1), local2504("div", {
      staticClass: "external-control"
    }, [local2504("label", [vm2503._v(vm2503._s(vm2503.$t("customReport.externalDataColumn")))]), local2504("a-select", {
      attrs: {
        value: vm2503.value.externalDataColumn || void 0,
        "allow-clear": "",
        placeholder: vm2503.$t("customReport.externalNoDataFilter")
      },
      on: {
        change: function (param2519) {
          return vm2503.changeMapping("externalDataColumn", param2519);
        }
      }
    }, vm2503._l(vm2503.fields, function (param2521) {
      return local2504("a-select-option", {
        key: "data-".concat(param2521.name),
        attrs: {
          value: param2521.name
        }
      }, [vm2503._v(" " + vm2503._s(param2521.label || param2521.name) + " ")]);
    }), 1)], 1)]) : vm2503._e(), vm2503.value.externalDeviceColumn || vm2503.value.externalDataColumn ? local2504("div", {
      staticClass: "external-control-row values-row"
    }, [vm2503.value.externalDeviceColumn ? local2504("div", {
      staticClass: "external-control"
    }, [local2504("label", [vm2503._v(vm2503._s(vm2503.$t("customReport.externalDeviceFilterValue")))]), local2504("a-select", {
      attrs: {
        value: vm2503.value.deviceUuids || [],
        mode: "multiple",
        "show-search": "",
        "option-filter-prop": "children",
        loading: vm2503.deviceValuesLoading,
        "max-tag-count": 2,
        placeholder: vm2503.$t("customReport.externalAllDevices")
      },
      on: {
        change: function (param2523) {
          return vm2503.changeValues("deviceUuids", param2523);
        }
      }
    }, vm2503._l(vm2503.deviceValues, function (param2525) {
      return local2504("a-select-option", {
        key: param2525,
        attrs: {
          value: param2525
        }
      }, [vm2503._v(vm2503._s(param2525))]);
    }), 1)], 1) : vm2503._e(), vm2503.value.externalDataColumn ? local2504("div", {
      staticClass: "external-control"
    }, [local2504("label", [vm2503._v(vm2503._s(vm2503.$t("customReport.externalDataFilterValue")))]), local2504("a-select", {
      attrs: {
        value: vm2503.value.dataUuids || [],
        mode: "multiple",
        "show-search": "",
        "option-filter-prop": "children",
        loading: vm2503.dataValuesLoading,
        "max-tag-count": 2,
        placeholder: vm2503.$t("customReport.externalAllDataPoints")
      },
      on: {
        change: function (param2527) {
          return vm2503.changeValues("dataUuids", param2527);
        }
      }
    }, vm2503._l(vm2503.dataValues, function (param2529) {
      return local2504("a-select-option", {
        key: param2529,
        attrs: {
          value: param2529
        }
      }, [vm2503._v(vm2503._s(param2529))]);
    }), 1)], 1) : vm2503._e()]) : vm2503._e(), !vm2503.tables.length || vm2503.fields.length || vm2503.columnsLoading ? vm2503._e() : local2504("div", {
      staticClass: "external-empty"
    }, [vm2503._v(" " + vm2503._s(vm2503.$t("customReport.externalNoAvailableColumns")) + " ")])]], 2) : vm2503._e();
  }, [], false, null, "397f9c67", null);
export default local2329.exports;
