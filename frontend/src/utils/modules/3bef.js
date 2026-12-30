// External webpack module 3bef (id referenced by recovered chunks; definition absent from all 149 chunks).
// Evidence: docs/analysis/module-destinations.json records sourceMeta.chunk = "external" and no
// frontend/analysis/deobf/chunk-*.js defines it; frontend-modules.json lists it under external_modules.
// Its definition lives in the entry bundles static/js/app.d566ded2.js / static/js/vendor.95dcf79f.js
// (referenced by 原项目/views/index.html), which are not present under 原项目/static/js.
// Statically imported by 3 source files (e.g. components/report/CustomReportList.vue, views/customReport/index.vue, views/customReportDesigner/index.vue); deleting it breaks the build.
import * as module_152 from "@/utils/modules/53ca";
import * as module_153 from "@/utils/modules/2909";
import * as module_154 from "@/utils/runtime/c7eb";
import * as module_155 from "@/constants/modules/5530";
import * as module_156 from "@/utils/runtime/1da1";
import * as module_157 from "@/api/services/41b1";
import * as module_158 from "@/utils/modules/45d4";
import * as module_161 from "@/utils/modules/2877";
var record159 = {
    name: "CustomReportRuntimePanel",
    data: function () {
      return {
        visible: false,
        activeTab: "events",
        templateUuid: "",
        templateName: "",
        events: [],
        runs: [],
        retention: {
          outputDays: 30,
          runDays: 90,
          fillDays: 90,
          archiveEnabled: false,
          archivePath: ""
        },
        eventsLoading: false,
        runsLoading: false,
        retentionSaving: false,
        eventVisible: false,
        eventSaving: false,
        editingEvent: false,
        executing: false,
        runFormat: "xlsx",
        runParametersText: "",
        runParameterVisible: false,
        runParameterDefinitions: [],
        runParameterValues: {},
        supportedFormats: ["xlsx", "csv", "json", "html", "pdf"],
        requestGeneration: 0,
        fillTargetPath: "",
        eventPeriodOffset: 0,
        eventTogglingUuid: "",
        jsonHelpVisible: false,
        jsonHelpTarget: "event",
        runsPagination: {
          current: 1,
          pageSize: 8,
          total: 0,
          showSizeChanger: true,
          pageSizeOptions: ["8", "16", "32"]
        },
        archiveDirs: [],
        archiveParent: "",
        archiveDirsLoading: false,
        scheduleMode: "daily",
        scheduleTime: "08:00",
        scheduleWeekdays: [1],
        scheduleMonthDay: 1,
        eventFormats: ["xlsx"],
        eventDraft: {
          uuid: "",
          templateUuid: "",
          name: "",
          eventType: "output",
          cronExpression: "0 0 8 * * *",
          intervalSeconds: 0,
          timeZone: "Asia/Shanghai",
          enabled: true,
          outputFormats: "[]",
          recipients: "",
          config: ""
        }
      };
    },
    beforeDestroy: function () {
      this.requestGeneration += 1;
    },
    computed: {
      weekdayOptions: function () {
        return [{
          value: 1,
          label: this.$t("customReport.runtimeMonday")
        }, {
          value: 2,
          label: this.$t("customReport.runtimeTuesday")
        }, {
          value: 3,
          label: this.$t("customReport.runtimeWednesday")
        }, {
          value: 4,
          label: this.$t("customReport.runtimeThursday")
        }, {
          value: 5,
          label: this.$t("customReport.runtimeFriday")
        }, {
          value: 6,
          label: this.$t("customReport.runtimeSaturday")
        }, {
          value: 7,
          label: this.$t("customReport.runtimeSunday")
        }];
      },
      eventColumns: function () {
        var vm177 = this;
        return [{
          title: this.$t("customReport.runtimeEventName"),
          dataIndex: "name",
          key: "name",
          width: 180,
          ellipsis: true
        }, {
          title: this.$t("customReport.runtimeEventType"),
          dataIndex: "eventType",
          key: "eventType",
          width: 100,
          align: "center"
        }, {
          title: this.$t("customReport.runtimeSchedule"),
          key: "schedule",
          customRender: function (param179, param180) {
            return vm177.scheduleLabel(param180);
          },
          width: 120,
          align: "center"
        }, {
          title: this.$t("customReport.runtimeEnable"),
          dataIndex: "enabled",
          key: "enabled",
          scopedSlots: {
            customRender: "enabled"
          },
          width: 70,
          align: "center"
        }, {
          title: this.$t("customReport.operation"),
          key: "actions",
          scopedSlots: {
            customRender: "actions"
          },
          width: 130,
          align: "center"
        }];
      },
      runColumns: function () {
        return [{
          title: this.$t("customReport.runtimeStartTime"),
          dataIndex: "startedAt",
          key: "startedAt",
          width: 170,
          customRender: function (param183) {
            return param183 ? new Date(param183).toLocaleString() : "-";
          }
        }, {
          title: this.$t("customReport.runtimeStatus"),
          dataIndex: "status",
          key: "status",
          scopedSlots: {
            customRender: "status"
          },
          width: 80,
          align: "center"
        }, {
          title: this.$t("customReport.runtimeFormat"),
          dataIndex: "outputFormat",
          key: "outputFormat",
          width: 80,
          align: "center"
        }, {
          title: this.$t("customReport.runtimeRows"),
          dataIndex: "rows",
          key: "rows",
          width: 70,
          align: "center"
        }, {
          title: this.$t("customReport.runtimeDuration"),
          dataIndex: "durationMs",
          key: "durationMs",
          width: 90,
          align: "center",
          customRender: function (param185) {
            return "".concat(param185 || 0, " ms");
          }
        }, {
          title: this.$t("customReport.runtimeOutput"),
          key: "output",
          scopedSlots: {
            customRender: "output"
          },
          width: 70,
          align: "center"
        }, {
          title: this.$t("customReport.runtimeError"),
          dataIndex: "error",
          key: "error",
          scopedSlots: {
            customRender: "error"
          },
          ellipsis: true
        }];
      },
      jsonHelpExampleText: function () {
        var vm187 = this;
        if (!this.runParameterDefinitions.length) return null;
        var local188 = this.runParameterDefinitions.map(function (param191) {
          return "    ".concat(JSON.stringify(param191.name), ": ").concat(JSON.stringify(vm187.parameterExampleValue(param191)));
        });
        return "event" === this.jsonHelpTarget ? "{\n  \"parameters\": {\n".concat(local188.join(",\n"), "\n  }\n}") : "{\n".concat(local188.join(",\n"), ",\n  \"periodOffset\": -1\n}");
      },
      timeZoneOptions: function () {
        return [{
          value: "Asia/Shanghai",
          label: this.$t("customReport.timezoneAsiaShanghai")
        }, {
          value: "Asia/Hong_Kong",
          label: this.$t("customReport.timezoneAsiaHongKong")
        }, {
          value: "Asia/Taipei",
          label: this.$t("customReport.timezoneAsiaTaipei")
        }, {
          value: "Asia/Singapore",
          label: this.$t("customReport.timezoneAsiaSingapore")
        }, {
          value: "Asia/Tokyo",
          label: this.$t("customReport.timezoneAsiaTokyo")
        }, {
          value: "Asia/Seoul",
          label: this.$t("customReport.timezoneAsiaSeoul")
        }, {
          value: "Asia/Bangkok",
          label: this.$t("customReport.timezoneAsiaBangkok")
        }, {
          value: "Asia/Dubai",
          label: this.$t("customReport.timezoneAsiaDubai")
        }, {
          value: "Asia/Kolkata",
          label: this.$t("customReport.timezoneAsiaKolkata")
        }, {
          value: "UTC",
          label: this.$t("customReport.timezoneUTC")
        }, {
          value: "Europe/London",
          label: this.$t("customReport.timezoneEuropeLondon")
        }, {
          value: "Europe/Paris",
          label: this.$t("customReport.timezoneEuropeParis")
        }, {
          value: "Europe/Berlin",
          label: this.$t("customReport.timezoneEuropeBerlin")
        }, {
          value: "Europe/Moscow",
          label: this.$t("customReport.timezoneEuropeMoscow")
        }, {
          value: "America/New_York",
          label: this.$t("customReport.timezoneAmericaNewYork")
        }, {
          value: "America/Chicago",
          label: this.$t("customReport.timezoneAmericaChicago")
        }, {
          value: "America/Denver",
          label: this.$t("customReport.timezoneAmericaDenver")
        }, {
          value: "America/Los_Angeles",
          label: this.$t("customReport.timezoneAmericaLosAngeles")
        }, {
          value: "America/Sao_Paulo",
          label: this.$t("customReport.timezoneAmericaSaoPaulo")
        }, {
          value: "Australia/Sydney",
          label: this.$t("customReport.timezoneAustraliaSydney")
        }];
      }
    },
    methods: {
      open: function (param193, param194) {
        var vm195 = this;
        return module_156.a(module_154.a().mark(function fn199() {
          return module_154.a().wrap(function (param201) {
            for (;;) switch (param201.prev = param201.next) {
              case 0:
                if (param193) {
                  param201.next = 2;
                  break;
                }
                return param201.abrupt("return");
              case 2:
                return vm195.requestGeneration += 1, vm195.templateUuid = param193, vm195.templateName = param194 || "", vm195.events = [], vm195.runs = [], vm195.runsPagination = module_155.a(module_155.a({}, vm195.runsPagination), {}, {
                  current: 1,
                  total: 0
                }), vm195.runParametersText = "", vm195.runParameterVisible = false, vm195.runParameterDefinitions = [], vm195.runParameterValues = {}, vm195.eventVisible = false, vm195.visible = true, param201.next = 16, Promise.all([vm195.loadEvents(), vm195.loadRuns(), vm195.loadRetention(), vm195.loadRunParameters()]);
              case 16:
              case "end":
                return param201.stop();
            }
          }, fn199);
        }))();
      },
      loadRunParameters: function () {
        var vm203 = this;
        return module_156.a(module_154.a().mark(function fn205() {
          var local206, local207, local208, local209, local210, local211;
          return module_154.a().wrap(function (param219) {
            for (;;) switch (param219.prev = param219.next) {
              case 0:
                return local206 = vm203.requestGeneration, param219.prev = 1, param219.next = 4, module_157.p(vm203.templateUuid);
              case 4:
                if (local207 = param219.sent, local206 === vm203.requestGeneration) {
                  param219.next = 7;
                  break;
                }
                return param219.abrupt("return");
              case 7:
                if ((local208 = local207 && local207.data) && Number(local208.code) === 0 && local208.data) {
                  param219.next = 10;
                  break;
                }
                return param219.abrupt("return");
              case 10:
                local209 = "string" == typeof local208.data.schema ? JSON.parse(local208.data.schema) : local208.data.schema;
                local210 = Array.isArray(local209 && local209.parameters) ? local209.parameters.filter(function (param221) {
                  return param221 && param221.name;
                }) : [];
                local211 = {};
                local210.forEach(function (param223) {
                  var local224 = void 0 !== param223.defaultValue ? param223.defaultValue : void 0 !== param223.default ? param223.default : param223.value,
                    local225 = String(param223.type || "").toLowerCase();
                  local211[param223.name] = "multiselect" === local225 ? Array.isArray(local224) ? local224 : local224 ? String(local224).split(",").map(function (param229) {
                    return param229.trim();
                  }).filter(Boolean) : [] : "boolean" === local225 ? true === local224 || local224 === 1 || "true" === local224 || "1" === local224 : "number" === local225 && void 0 !== local224 && "" !== local224 ? Number(local224) : void 0 !== local224 ? local224 : "";
                });
                vm203.runParameterDefinitions = local210;
                vm203.runParameterValues = local211;
                param219.next = 21;
                break;
              case 18:
                param219.prev = 18;
                param219.t0 = param219.catch(1);
                local206 === vm203.requestGeneration && vm203.$message.warning(vm203.$t("customReport.runtimeParamsLoadFailed"));
              case 21:
              case "end":
                return param219.stop();
            }
          }, fn205, null, [[1, 18]]);
        }))();
      },
      loadEvents: function () {
        var vm231 = this;
        return module_156.a(module_154.a().mark(function fn233() {
          var local234, local235, local236;
          return module_154.a().wrap(function (param241) {
            for (;;) switch (param241.prev = param241.next) {
              case 0:
                return local234 = vm231.requestGeneration, vm231.eventsLoading = true, param241.prev = 2, param241.next = 5, module_157.w(vm231.templateUuid);
              case 5:
                if (local235 = param241.sent, local234 === vm231.requestGeneration) {
                  param241.next = 8;
                  break;
                }
                return param241.abrupt("return");
              case 8:
                if ((local236 = local235 && local235.data) && Number(local236.code) === 0) {
                  param241.next = 11;
                  break;
                }
                throw new Error(local236 && local236.error || vm231.$t("customReport.runtimeEventsLoadFailed"));
              case 11:
                vm231.events = Array.isArray(local236.list) ? local236.list : [];
                param241.next = 17;
                break;
              case 14:
                param241.prev = 14;
                param241.t0 = param241.catch(2);
                local234 === vm231.requestGeneration && vm231.$message.error(param241.t0.message || vm231.$t("customReport.runtimeEventsLoadFailed"));
              case 17:
                return param241.prev = 17, local234 === vm231.requestGeneration && (vm231.eventsLoading = false), param241.finish(17);
              case 20:
              case "end":
                return param241.stop();
            }
          }, fn233, null, [[2, 14, 17, 20]]);
        }))();
      },
      loadRuns: function () {
        var vm243 = this;
        return module_156.a(module_154.a().mark(function fn245() {
          var local246, local247, local248;
          return module_154.a().wrap(function (param253) {
            for (;;) switch (param253.prev = param253.next) {
              case 0:
                return local246 = vm243.requestGeneration, vm243.runsLoading = true, param253.prev = 2, param253.next = 5, module_157.y(vm243.templateUuid, vm243.runsPagination.current, vm243.runsPagination.pageSize);
              case 5:
                if (local247 = param253.sent, local246 === vm243.requestGeneration) {
                  param253.next = 8;
                  break;
                }
                return param253.abrupt("return");
              case 8:
                if ((local248 = local247 && local247.data) && Number(local248.code) === 0) {
                  param253.next = 11;
                  break;
                }
                throw new Error(local248 && local248.error || vm243.$t("customReport.runtimeRunsLoadFailed"));
              case 11:
                vm243.runs = Array.isArray(local248.list) ? local248.list : [];
                vm243.runsPagination = module_155.a(module_155.a({}, vm243.runsPagination), {}, {
                  current: Number(local248.page) || vm243.runsPagination.current,
                  pageSize: Number(local248.pageSize) || vm243.runsPagination.pageSize,
                  total: Number(local248.total) || 0
                });
                param253.next = 18;
                break;
              case 15:
                param253.prev = 15;
                param253.t0 = param253.catch(2);
                local246 === vm243.requestGeneration && vm243.$message.error(param253.t0.message || vm243.$t("customReport.runtimeRunsLoadFailed"));
              case 18:
                return param253.prev = 18, local246 === vm243.requestGeneration && (vm243.runsLoading = false), param253.finish(18);
              case 21:
              case "end":
                return param253.stop();
            }
          }, fn245, null, [[2, 15, 18, 21]]);
        }))();
      },
      loadRetention: function () {
        var vm255 = this;
        return module_156.a(module_154.a().mark(function fn257() {
          var local258, local259;
          return module_154.a().wrap(function (param263) {
            for (;;) switch (param263.prev = param263.next) {
              case 0:
                return param263.prev = 0, param263.next = 3, module_157.n();
              case 3:
                local258 = param263.sent;
                (local259 = local258 && local258.data) && Number(local259.code) === 0 && local259.data && (vm255.retention = module_155.a(module_155.a({}, vm255.retention), local259.data));
                param263.next = 11;
                break;
              case 8:
                param263.prev = 8;
                param263.t0 = param263.catch(0);
                vm255.$message.error(param263.t0.message || vm255.$t("customReport.runtimeRetentionLoadFailed"));
              case 11:
              case "end":
                return param263.stop();
            }
          }, fn257, null, [[0, 8]]);
        }))();
      },
      loadArchiveDirs: function (param265) {
        var vm266 = this;
        return module_156.a(module_154.a().mark(function fn269() {
          var local270, local271, local272;
          return module_154.a().wrap(function (param277) {
            for (;;) switch (param277.prev = param277.next) {
              case 0:
                return vm266.archiveDirsLoading = true, param277.prev = 1, param277.next = 4, module_157.q(param265 || "");
              case 4:
                if (local270 = param277.sent, (local271 = local270 && local270.data) && Number(local271.code) === 0) {
                  param277.next = 8;
                  break;
                }
                throw new Error(local271 && local271.error ? local271.error : vm266.$t("customReport.runtimeDirLoadFailed"));
              case 8:
                local272 = local271.data || {};
                vm266.archiveDirs = Array.isArray(local272.dirs) ? local272.dirs : [];
                vm266.archiveParent = local272.parent || "";
                param277.next = 17;
                break;
              case 13:
                param277.prev = 13;
                param277.t0 = param277.catch(1);
                vm266.archiveDirs = [];
                vm266.archiveParent = "";
              case 17:
                return param277.prev = 17, vm266.archiveDirsLoading = false, param277.finish(17);
              case 20:
              case "end":
                return param277.stop();
            }
          }, fn269, null, [[1, 13, 17, 20]]);
        }))();
      },
      changeArchivePath: function (param279) {
        var vm280 = this;
        return module_156.a(module_154.a().mark(function fn283() {
          var local284;
          return module_154.a().wrap(function (param287) {
            for (;;) switch (param287.prev = param287.next) {
              case 0:
                if (void 0 !== param279 && "" !== param279) {
                  param287.next = 5;
                  break;
                }
                return vm280.retention.archivePath = "", param287.next = 4, vm280.loadArchiveDirs("");
              case 4:
              case 10:
                return param287.abrupt("return");
              case 5:
                if ("__parent__" !== param279) {
                  param287.next = 11;
                  break;
                }
                return local284 = vm280.archiveParent, vm280.retention.archivePath = "static/customReport" === local284 ? "" : local284, param287.next = 10, vm280.loadArchiveDirs(local284);
              case 11:
                return vm280.retention.archivePath = param279, param287.next = 14, vm280.loadArchiveDirs(param279);
              case 14:
              case "end":
                return param287.stop();
            }
          }, fn283);
        }))();
      },
      changeRunsPage: function (param289) {
        this.runsPagination = module_155.a(module_155.a({}, this.runsPagination), {}, {
          current: param289.current,
          pageSize: param289.pageSize
        });
        this.loadRuns();
      },
      openEvent: function () {
        this.editingEvent = false;
        this.eventFormats = ["xlsx"];
        this.fillTargetPath = "";
        this.eventPeriodOffset = 0;
        this.eventDraft = {
          uuid: "",
          templateUuid: this.templateUuid,
          name: "",
          eventType: "output",
          cronExpression: "0 0 8 * * *",
          intervalSeconds: 0,
          timeZone: "Asia/Shanghai",
          enabled: true,
          outputFormats: "[]",
          recipients: "",
          config: ""
        };
        this.scheduleMode = "daily";
        this.scheduleTime = "08:00";
        this.scheduleWeekdays = [1];
        this.scheduleMonthDay = 1;
        this.eventVisible = true;
      },
      editEvent: function (param291) {
        var vm292 = this;
        this.editingEvent = true;
        this.eventDraft = module_155.a(module_155.a({}, param291), {}, {
          timeZone: param291.timeZone || "Asia/Shanghai",
          templateUuid: this.templateUuid
        });
        try {
          var local293 = JSON.parse(param291.outputFormats || "[]");
          this.eventFormats = Array.isArray(local293) ? local293.filter(function (param299) {
            return vm292.supportedFormats.includes(param299);
          }) : ["xlsx"];
        } catch (local301) {
          this.eventFormats = ["xlsx"];
        }
        try {
          var local294 = JSON.parse(param291.config || "{}") || {};
          this.fillTargetPath = local294.fill && local294.fill.targetPath || local294.target && local294.target.path || local294.fillTargetPath || local294.targetPath || "";
          this.eventPeriodOffset = Number((local294.parameters || local294).periodOffset) || 0;
        } catch (local303) {
          this.fillTargetPath = "";
          this.eventPeriodOffset = 0;
        }
        this.parseSchedule(param291);
        this.eventVisible = true;
      },
      parseSchedule: function () {
        var local305 = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {},
          local306 = Number(local305.intervalSeconds) || 0,
          local307 = String(local305.cronExpression || "").trim().split(/\s+/);
        if (!local305.cronExpression && local306 > 0) this.scheduleMode = "interval";else {
          if (local307.length === 6 && "0" === local307[0] && "*" === local307[3] && "*" === local307[4]) {
            var local308 = "".concat(String(local307[1]).padStart(2, "0"), ":").concat(String(local307[2]).padStart(2, "0")),
              record309 = {
                SUN: 7,
                MON: 1,
                TUE: 2,
                WED: 3,
                THU: 4,
                FRI: 5,
                SAT: 6
              };
            if ("*" === local307[5] && /^\d+$/.test(local307[1]) && /^\d+$/.test(local307[2])) return this.scheduleMode = "daily", void (this.scheduleTime = local308);
            if ("*" !== local307[5]) {
              var local310 = local307[5].split(",").map(function (param317) {
                return /^\d+$/.test(param317) ? Number(param317) === 0 ? 7 : Number(param317) : record309[String(param317).toUpperCase()];
              }).filter(function (param319) {
                return param319 >= 1 && param319 <= 7;
              });
              if (local310.length) return this.scheduleMode = "weekly", this.scheduleWeekdays = module_153.a(new Set(local310)).sort(function (param321, param322) {
                return param321 - param322;
              }), void (this.scheduleTime = local308);
            }
          }
          if (local307.length === 6 && "0" === local307[0] && "*" === local307[5] && "*" === local307[4] && /^\d+$/.test(local307[3]) && /^\d+$/.test(local307[1]) && /^\d+$/.test(local307[2])) return this.scheduleMode = "monthly", this.scheduleMonthDay = Math.min(Math.max(Number(local307[3]), 1), 31), void (this.scheduleTime = "".concat(String(local307[1]).padStart(2, "0"), ":").concat(String(local307[2]).padStart(2, "0")));
          this.scheduleMode = "advanced";
        }
      },
      scheduleLabel: function () {
        var local325 = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
        if (!local325.cronExpression && Number(local325.intervalSeconds) > 0) return this.$t("customReport.runtimeScheduleLabelInterval", {
          seconds: local325.intervalSeconds
        });
        var local326 = String(local325.cronExpression || "").trim().split(/\s+/);
        if (local326.length === 6 && "0" === local326[0] && "*" === local326[3] && "*" === local326[4] && /^\d+$/.test(local326[1]) && /^\d+$/.test(local326[2])) {
          var local327 = "".concat(String(local326[1]).padStart(2, "0"), ":").concat(String(local326[2]).padStart(2, "0"));
          if ("*" === local326[5]) return this.$t("customReport.runtimeScheduleLabelDaily", {
            time: local327
          });
          var record328 = {
              1: this.$t("customReport.monday"),
              2: this.$t("customReport.tuesday"),
              3: this.$t("customReport.wednesday"),
              4: this.$t("customReport.thursday"),
              5: this.$t("customReport.friday"),
              6: this.$t("customReport.saturday"),
              0: this.$t("customReport.sunday")
            },
            local329 = local326[5].split(",").map(function (param335) {
              return /^\d+$/.test(param335) ? record328[Number(param335) === 0 ? 0 : Number(param335)] : void 0;
            }).filter(Boolean);
          if (local329.length) return this.$t("customReport.runtimeScheduleLabelWeekly", {
            days: local329.join("、"),
            time: local327
          });
        }
        return local326.length === 6 && "0" === local326[0] && "*" === local326[5] && "*" === local326[4] && /^\d+$/.test(local326[3]) && /^\d+$/.test(local326[1]) && /^\d+$/.test(local326[2]) ? this.$t("customReport.runtimeScheduleLabelMonthly", {
          day: Number(local326[3]),
          time: "".concat(String(local326[1]).padStart(2, "0"), ":").concat(String(local326[2]).padStart(2, "0"))
        }) : local325.cronExpression || this.$t("customReport.runtimeScheduleLabelNone");
      },
      buildSchedule: function () {
        if ("interval" === this.scheduleMode) return Number(this.eventDraft.intervalSeconds) >= 1 ? (this.eventDraft.cronExpression = "", this.eventDraft.intervalSeconds = Math.floor(Number(this.eventDraft.intervalSeconds)), true) : (this.$message.warning(this.$t("customReport.runtimeIntervalInvalid")), false);
        if (this.eventDraft.intervalSeconds = 0, "advanced" === this.scheduleMode) return !!this.eventDraft.cronExpression || (this.$message.warning(this.$t("customReport.runtimeCronInvalid")), false);
        var local337 = /^(\d{1,2}):(\d{1,2})$/.exec(String(this.scheduleTime || ""));
        if (!local337 || Number(local337[1]) > 23 || Number(local337[2]) > 59) return this.$message.warning(this.$t("customReport.runtimeTimeInvalid")), false;
        var local338 = String(Number(local337[2])).padStart(2, "0"),
          local339 = String(Number(local337[1])).padStart(2, "0");
        if ("daily" === this.scheduleMode) return this.eventDraft.cronExpression = "0 ".concat(local338, " ").concat(local339, " * * *"), true;
        if ("weekly" === this.scheduleMode) {
          if (!this.scheduleWeekdays.length) return this.$message.warning(this.$t("customReport.runtimeWeekdayRequired")), false;
          var local340 = module_153.a(new Set(this.scheduleWeekdays)).sort(function (param347, param348) {
            return param347 - param348;
          }).map(function (param351) {
            return param351 === 7 ? 0 : param351;
          }).join(",");
          return this.eventDraft.cronExpression = "0 ".concat(local338, " ").concat(local339, " * * ").concat(local340), true;
        }
        if ("monthly" === this.scheduleMode) {
          var local341 = Math.min(Math.max(Number(this.scheduleMonthDay) || 1, 1), 31);
          return this.eventDraft.cronExpression = "0 ".concat(local338, " ").concat(local339, " ").concat(local341, " * *"), true;
        }
        return true;
      },
      saveEvent: function () {
        var vm353 = this;
        return module_156.a(module_154.a().mark(function fn355() {
          var local356, local357, local358, local359;
          return module_154.a().wrap(function (param365) {
            for (;;) switch (param365.prev = param365.next) {
              case 0:
                if (!vm353.eventSaving) {
                  param365.next = 2;
                  break;
                }
                return param365.abrupt("return");
              case 2:
                if (vm353.eventDraft.name) {
                  param365.next = 5;
                  break;
                }
                return vm353.$message.warning(vm353.$t("customReport.runtimeEventNameRequired")), param365.abrupt("return");
              case 5:
                if (vm353.buildSchedule()) {
                  param365.next = 7;
                  break;
                }
                return param365.abrupt("return");
              case 7:
                if (vm353.eventFormats.length) {
                  param365.next = 10;
                  break;
                }
                return vm353.$message.warning(vm353.$t("customReport.runtimeOutputFormatRequired")), param365.abrupt("return");
              case 10:
                if ("fill" !== vm353.eventDraft.eventType || vm353.fillTargetPath && !/^(?:[a-z]:|[\\/])|(?:^|[\\/])\.\.(?:[\\/]|$)/i.test(vm353.fillTargetPath)) {
                  param365.next = 13;
                  break;
                }
                return vm353.$message.warning(vm353.$t("customReport.runtimeFillPathInvalid")), param365.abrupt("return");
              case 13:
                if (!("fill" === vm353.eventDraft.eventType && vm353.eventFormats.length > 1)) {
                  param365.next = 16;
                  break;
                }
                return vm353.$message.warning(vm353.$t("customReport.runtimeFillMultiFormat")), param365.abrupt("return");
              case 16:
                if (param365.prev = 16, (local356 = vm353.eventDraft.config ? JSON.parse(vm353.eventDraft.config) : {}) && "object" === module_152.a(local356) && !Array.isArray(local356)) {
                  param365.next = 20;
                  break;
                }
                throw new Error();
              case 20:
                if (void 0 === local356.parameters || local356.parameters && "object" === module_152.a(local356.parameters) && !Array.isArray(local356.parameters)) {
                  param365.next = 22;
                  break;
                }
                throw new Error();
              case 22:
                param365.next = 28;
                break;
              case 24:
                return param365.prev = 24, param365.t0 = param365.catch(16), vm353.$message.warning(vm353.$t("customReport.runtimeParamInvalid")), param365.abrupt("return");
              case 28:
                if (local356.parameters ? local356.parameters = module_155.a(module_155.a({}, local356.parameters), {}, {
                  periodOffset: vm353.eventPeriodOffset
                }) : local356.periodOffset = vm353.eventPeriodOffset, "fill" === vm353.eventDraft.eventType && (local356.fill = module_155.a(module_155.a({}, local356.fill || {}), {}, {
                  targetPath: vm353.fillTargetPath
                })), vm353.eventSaving = true, param365.prev = 31, local357 = module_155.a(module_155.a({}, vm353.eventDraft), {}, {
                  config: JSON.stringify(local356),
                  templateUuid: vm353.templateUuid,
                  intervalSeconds: Number(vm353.eventDraft.intervalSeconds) || 0,
                  outputFormats: JSON.stringify(vm353.eventFormats)
                }), !vm353.editingEvent) {
                  param365.next = 39;
                  break;
                }
                return param365.next = 36, module_157.K(vm353.eventDraft.uuid, local357);
              case 36:
                param365.t1 = param365.sent;
                param365.next = 42;
                break;
              case 39:
                return param365.next = 41, module_157.c(local357);
              case 41:
                param365.t1 = param365.sent;
              case 42:
                if (local358 = param365.t1, (local359 = local358 && local358.data) && Number(local359.code) === 0) {
                  param365.next = 46;
                  break;
                }
                throw new Error(local359 && local359.error || vm353.$t("customReport.runtimeEventSaveFailed"));
              case 46:
                return vm353.eventVisible = false, param365.next = 49, vm353.loadEvents();
              case 49:
                vm353.$emit("changed");
                param365.next = 55;
                break;
              case 52:
                param365.prev = 52;
                param365.t2 = param365.catch(31);
                vm353.$message.error(param365.t2.message || vm353.$t("customReport.runtimeEventSaveFailed"));
              case 55:
                return param365.prev = 55, vm353.eventSaving = false, param365.finish(55);
              case 58:
              case "end":
                return param365.stop();
            }
          }, fn355, null, [[16, 24], [31, 52, 55, 58]]);
        }))();
      },
      toggleEvent: function (param367) {
        var vm368 = this;
        return module_156.a(module_154.a().mark(function fn371() {
          var local372, local373, local374;
          return module_154.a().wrap(function (param379) {
            for (;;) switch (param379.prev = param379.next) {
              case 0:
                if (param367 && !vm368.eventTogglingUuid) {
                  param379.next = 2;
                  break;
                }
                return param379.abrupt("return");
              case 2:
                return vm368.eventTogglingUuid = param367.uuid, param379.prev = 3, local372 = module_155.a(module_155.a({}, param367), {}, {
                  enabled: !param367.enabled,
                  templateUuid: vm368.templateUuid
                }), param379.next = 7, module_157.K(param367.uuid, local372);
              case 7:
                if (local373 = param379.sent, (local374 = local373 && local373.data) && Number(local374.code) === 0) {
                  param379.next = 11;
                  break;
                }
                throw new Error(local374 && local374.error || vm368.$t("customReport.runtimeToggleFailed"));
              case 11:
                return param379.next = 13, vm368.loadEvents();
              case 13:
                vm368.$emit("changed");
                vm368.$message.success(local372.enabled ? vm368.$t("customReport.runtimeEventEnabled") : vm368.$t("customReport.runtimeEventDisabled"));
                param379.next = 20;
                break;
              case 17:
                param379.prev = 17;
                param379.t0 = param379.catch(3);
                vm368.$message.error(param379.t0.message || vm368.$t("customReport.runtimeToggleFailed"));
              case 20:
                return param379.prev = 20, vm368.eventTogglingUuid = "", param379.finish(20);
              case 23:
              case "end":
                return param379.stop();
            }
          }, fn371, null, [[3, 17, 20, 23]]);
        }))();
      },
      removeEvent: function (param381) {
        var vm382 = this;
        return module_156.a(module_154.a().mark(function fn385() {
          var local386, local387;
          return module_154.a().wrap(function (param391) {
            for (;;) switch (param391.prev = param391.next) {
              case 0:
                return param391.prev = 0, param391.next = 3, module_157.g(param381.uuid);
              case 3:
                if (local386 = param391.sent, (local387 = local386 && local386.data) && Number(local387.code) === 0) {
                  param391.next = 7;
                  break;
                }
                throw new Error(local387 && local387.error ? local387.error : vm382.$t("customReport.runtimeEventDeleteFailed"));
              case 7:
                return param391.next = 9, vm382.loadEvents();
              case 9:
                vm382.$emit("changed");
                param391.next = 15;
                break;
              case 12:
                param391.prev = 12;
                param391.t0 = param391.catch(0);
                vm382.$message.error(param391.t0.message || vm382.$t("customReport.runtimeEventDeleteFailed"));
              case 15:
              case "end":
                return param391.stop();
            }
          }, fn385, null, [[0, 12]]);
        }))();
      },
      retry: function (param393) {
        var vm394 = this;
        return module_156.a(module_154.a().mark(function fn397() {
          var local398, local399;
          return module_154.a().wrap(function (param403) {
            for (;;) switch (param403.prev = param403.next) {
              case 0:
                return param403.prev = 0, param403.next = 3, module_157.F(param393.uuid);
              case 3:
                if (local398 = param403.sent, (local399 = local398 && local398.data) && Number(local399.code) === 0) {
                  param403.next = 7;
                  break;
                }
                throw new Error(local399 && local399.error ? local399.error : vm394.$t("customReport.runtimeRunRetryFailed"));
              case 7:
                return param403.next = 9, vm394.loadRuns();
              case 9:
                param403.next = 14;
                break;
              case 11:
                param403.prev = 11;
                param403.t0 = param403.catch(0);
                vm394.$message.error(param403.t0.message || vm394.$t("customReport.runtimeRunRetryFailed"));
              case 14:
              case "end":
                return param403.stop();
            }
          }, fn397, null, [[0, 11]]);
        }))();
      },
      download: function (param405) {
        var vm406 = this;
        return module_156.a(module_154.a().mark(function fn409() {
          var local410, local411, local412, local413, local414, local415;
          return module_154.a().wrap(function (param423) {
            for (;;) switch (param423.prev = param423.next) {
              case 0:
                return param423.prev = 0, param423.next = 3, module_157.j(param405.uuid);
              case 3:
                local410 = param423.sent;
                local411 = local410.data instanceof Blob ? local410.data : new Blob([local410.data]);
                local412 = window.URL.createObjectURL(local411);
                (local413 = document.createElement("a")).href = local412;
                local414 = vm406.templateName || vm406.templateUuid;
                local415 = new Date().toISOString().replace(/[:.]/g, "-").slice(0, 19);
                local413.download = "".concat(local414, "_").concat(local415, ".").concat(param405.outputFormat || "xlsx");
                document.body.appendChild(local413);
                local413.click();
                document.body.removeChild(local413);
                window.setTimeout(function () {
                  return window.URL.revokeObjectURL(local412);
                }, 0);
                param423.next = 20;
                break;
              case 17:
                param423.prev = 17;
                param423.t0 = param423.catch(0);
                vm406.$message.error(vm406.$t("customReport.runtimeRunDownloadFailed"));
              case 20:
              case "end":
                return param423.stop();
            }
          }, fn409, null, [[0, 17]]);
        }))();
      },
      execute: function () {
        var vm425 = this;
        return module_156.a(module_154.a().mark(function fn427() {
          var local428, local429, local430, local431;
          return module_154.a().wrap(function (param437) {
            for (;;) switch (param437.prev = param437.next) {
              case 0:
                if (!vm425.executing) {
                  param437.next = 2;
                  break;
                }
                return param437.abrupt("return");
              case 2:
                if (local428 = {}, !vm425.runParametersText) {
                  param437.next = 14;
                  break;
                }
                if (param437.prev = 4, (local428 = JSON.parse(vm425.runParametersText)) && "object" === module_152.a(local428) && !Array.isArray(local428)) {
                  param437.next = 8;
                  break;
                }
                throw new Error();
              case 8:
                param437.next = 14;
                break;
              case 10:
                return param437.prev = 10, param437.t0 = param437.catch(4), vm425.$message.warning(vm425.$t("customReport.runtimeParamInvalid")), param437.abrupt("return");
              case 14:
                param437.prev = 14;
                local429 = module_158.b({}, vm425.runParameterDefinitions, module_155.a(module_155.a({}, vm425.runParameterValues), local428));
                param437.next = 23;
                break;
              case 18:
                return param437.prev = 18, param437.t1 = param437.catch(14), vm425.$message.warning(param437.t1.message || vm425.$t("customReport.runtimeParamLoading")), vm425.runParameterVisible = true, param437.abrupt("return");
              case 23:
                return vm425.executing = true, param437.prev = 24, param437.next = 27, module_157.k(vm425.templateUuid, {
                  format: vm425.runFormat,
                  parameters: local429
                });
              case 27:
                if (local430 = param437.sent, (local431 = local430 && local430.data) && Number(local431.code) === 0) {
                  param437.next = 31;
                  break;
                }
                throw new Error(vm425.friendlyError(local431 && local431.error, vm425.$t("customReport.runtimeRunFailed")));
              case 31:
                vm425.$message.success(vm425.$t("customReport.runtimeRunGenerateSuccess"));
                param437.next = 37;
                break;
              case 34:
                param437.prev = 34;
                param437.t2 = param437.catch(24);
                vm425.$message.error(vm425.friendlyError(param437.t2, vm425.$t("customReport.runtimeRunGenerateFailed")));
              case 37:
                return param437.prev = 37, vm425.executing = false, vm425.runsPagination.current = 1, param437.next = 42, vm425.loadRuns();
              case 42:
                return param437.finish(37);
              case 43:
              case "end":
                return param437.stop();
            }
          }, fn427, null, [[4, 10], [14, 18], [24, 34, 37, 43]]);
        }))();
      },
      saveRetention: function () {
        var vm439 = this;
        return module_156.a(module_154.a().mark(function fn441() {
          var local442, local443, local444;
          return module_154.a().wrap(function (param449) {
            for (;;) switch (param449.prev = param449.next) {
              case 0:
                return vm439.retentionSaving = true, param449.prev = 1, local442 = module_155.a(module_155.a({}, vm439.retention), {}, {
                  archivePath: ""
                }), param449.next = 5, module_157.M(local442);
              case 5:
                if (local443 = param449.sent, (local444 = local443 && local443.data) && Number(local444.code) === 0) {
                  param449.next = 9;
                  break;
                }
                throw new Error(local444 && local444.error ? local444.error : vm439.$t("customReport.runtimeRetentionSaveFailed"));
              case 9:
                vm439.$message.success(vm439.$t("customReport.runtimeRetentionSaveSuccess"));
                param449.next = 15;
                break;
              case 12:
                param449.prev = 12;
                param449.t0 = param449.catch(1);
                vm439.$message.error(param449.t0.message || vm439.$t("customReport.runtimeRetentionSaveFailed"));
              case 15:
                return param449.prev = 15, vm439.retentionSaving = false, param449.finish(15);
              case 18:
              case "end":
                return param449.stop();
            }
          }, fn441, null, [[1, 12, 15, 18]]);
        }))();
      },
      runColor: function (param451) {
        return "success" === param451 ? "green" : "running" === param451 ? "blue" : "red";
      },
      runText: function (param453) {
        return "success" === param453 ? this.$t("customReport.runtimeRunStatusSuccess") : "running" === param453 ? this.$t("customReport.runtimeRunStatusRunning") : this.$t("customReport.runtimeRunStatusFailed");
      },
      friendlyError: function (param455, param456) {
        var local457 = param455 && param455.message || param455 || "";
        if (/published version/i.test(local457)) return this.$t("customReport.runtimeRunNotPublished");
        var local458 = local457.match(/more than the configured (\d+) detail rows/i);
        return local458 ? this.$t("customReport.runtimeRunLimitExceeded", {
          limit: local458[1]
        }) : local457 || param456;
      },
      openJsonHelp: function (param463) {
        this.jsonHelpTarget = param463;
        this.jsonHelpVisible = true;
      },
      parameterTypeText: function (param465) {
        var local466 = String(param465 || "text").toLowerCase();
        return {
          text: this.$t("customReport.parameterTypeText"),
          number: this.$t("customReport.parameterTypeNumber"),
          boolean: this.$t("customReport.parameterTypeBoolean"),
          date: this.$t("customReport.parameterTypeDate"),
          datetime: this.$t("customReport.parameterTypeDatetime"),
          select: this.$t("customReport.parameterTypeSelect"),
          multiselect: this.$t("customReport.parameterTypeMultiselect")
        }[local466] || this.$t("customReport.parameterTypeText");
      },
      parameterOptionsText: function (param469) {
        return param469.options.map(function (param471) {
          return param471 && "object" === module_152.a(param471) ? String(void 0 !== param471.label ? param471.label : param471.value) : String(param471);
        }).join("、");
      },
      parameterDefault: function (param473) {
        return void 0 !== param473.defaultValue ? param473.defaultValue : param473.default;
      },
      parameterExampleValue: function (param475) {
        var local476 = String(param475.type || "text").toLowerCase(),
          local477 = Array.isArray(param475.options) && param475.options.length ? param475.options[0] && "object" === module_152.a(param475.options[0]) ? param475.options[0].value : param475.options[0] : void 0,
          local478 = this.parameterDefault(param475);
        return "number" === local476 ? "number" == typeof local478 ? local478 : 100 : "boolean" === local476 ? "boolean" != typeof local478 || local478 : "date" === local476 ? "string" == typeof local478 && local478 ? local478 : "2026-10-23" : "datetime" === local476 ? "string" == typeof local478 && local478 ? local478 : "2026-10-23 08:00:00" : "multiselect" === local476 ? [void 0 !== local477 ? local477 : this.$t("customReport.parameterValueOptionOne")] : "select" === local476 ? void 0 !== local477 ? local477 : "string" == typeof local478 && local478 ? local478 : this.$t("customReport.parameterValueOptionOne") : "string" == typeof local478 && local478 ? local478 : this.$t("customReport.parameterValueExample");
      }
    }
  },
  local160 = record159,
  local162 = module_161.a(local160, function () {
    var vm483 = this,
      local484 = vm483._self._c;
    return local484("a-modal", {
      attrs: {
        title: vm483.$t("customReport.runtimeTitle"),
        footer: null,
        width: "min(920px, calc(100vw - 24px))",
        "wrap-class-name": "custom-report-dialog"
      },
      model: {
        value: vm483.visible,
        callback: function (param487) {
          vm483.visible = param487;
        },
        expression: "visible"
      }
    }, [local484("a-tabs", {
      attrs: {
        size: "small"
      },
      model: {
        value: vm483.activeTab,
        callback: function (param489) {
          vm483.activeTab = param489;
        },
        expression: "activeTab"
      }
    }, [local484("a-tab-pane", {
      key: "events",
      attrs: {
        tab: vm483.$t("customReport.runtimeTabEvents")
      }
    }, [local484("div", {
      staticClass: "panel-toolbar"
    }, [local484("span", [vm483._v(vm483._s(vm483.$t("customReport.runtimeEventsHint")))]), local484("a-button", {
      attrs: {
        type: "primary",
        icon: "plus"
      },
      on: {
        click: vm483.openEvent
      }
    }, [vm483._v(vm483._s(vm483.$t("customReport.runtimeNewEvent")))])], 1), local484("a-alert", {
      staticClass: "runtime-mail-hint",
      attrs: {
        type: "info",
        "show-icon": "",
        message: vm483.$t("customReport.runtimeMailHint")
      }
    }), local484("a-table", {
      attrs: {
        size: "small",
        "row-key": "uuid",
        columns: vm483.eventColumns,
        "data-source": vm483.events,
        loading: vm483.eventsLoading,
        pagination: {
          pageSize: 6
        }
      },
      scopedSlots: vm483._u([{
        key: "enabled",
        fn: function (param491, param492) {
          return [local484("a-switch", {
            attrs: {
              checked: param491,
              size: "small",
              disabled: vm483.eventTogglingUuid === param492.uuid
            },
            on: {
              change: function (param495) {
                return vm483.toggleEvent(param492);
              }
            }
          })];
        }
      }, {
        key: "actions",
        fn: function (param497, param498) {
          return [local484("span", {
            staticStyle: {
              display: "inline-flex",
              gap: "8px",
              "align-items": "center"
            }
          }, [local484("a-button", {
            attrs: {
              type: "link",
              icon: "edit"
            },
            on: {
              click: function (param501) {
                return vm483.editEvent(param498);
              }
            }
          }, [vm483._v(vm483._s(vm483.$t("customReport.edit")))]), local484("a-popconfirm", {
            attrs: {
              title: vm483.$t("customReport.runtimeDeleteConfirm")
            },
            on: {
              confirm: function (param503) {
                return vm483.removeEvent(param498);
              }
            }
          }, [local484("a-button", {
            attrs: {
              type: "link",
              danger: "",
              icon: "delete"
            }
          }, [vm483._v(vm483._s(vm483.$t("customReport.delete")))])], 1)], 1)];
        }
      }])
    })], 1), local484("a-tab-pane", {
      key: "runs",
      attrs: {
        tab: vm483.$t("customReport.runtimeTabRuns")
      }
    }, [local484("div", {
      staticClass: "panel-toolbar"
    }, [local484("span", [vm483._v(vm483._s(vm483.$t("customReport.runtimeRunsCount", {
      total: vm483.runsPagination.total
    })))]), local484("div", {
      staticClass: "panel-actions"
    }, [local484("a-select", {
      staticStyle: {
        width: "95px"
      },
      model: {
        value: vm483.runFormat,
        callback: function (param505) {
          vm483.runFormat = param505;
        },
        expression: "runFormat"
      }
    }, vm483._l(vm483.supportedFormats, function (param507) {
      return local484("a-select-option", {
        key: param507,
        attrs: {
          value: param507
        }
      }, [vm483._v(vm483._s(param507.toUpperCase()))]);
    }), 1), local484("a-button", {
      attrs: {
        icon: "setting"
      },
      on: {
        click: function (param509) {
          vm483.runParameterVisible = true;
        }
      }
    }, [vm483._v(vm483._s(vm483.$t("customReport.runtimeRunParams")))]), local484("a-button", {
      attrs: {
        type: "primary",
        icon: "play-circle",
        loading: vm483.executing
      },
      on: {
        click: vm483.execute
      }
    }, [vm483._v(vm483._s(vm483.$t("customReport.runtimeExecute")))]), local484("a-button", {
      attrs: {
        icon: "reload",
        loading: vm483.runsLoading
      },
      on: {
        click: vm483.loadRuns
      }
    }, [vm483._v(vm483._s(vm483.$t("customReport.runtimeRefresh")))])], 1)]), local484("a-table", {
      attrs: {
        size: "small",
        "row-key": "uuid",
        columns: vm483.runColumns,
        "data-source": vm483.runs,
        loading: vm483.runsLoading,
        pagination: vm483.runsPagination
      },
      on: {
        change: vm483.changeRunsPage
      },
      scopedSlots: vm483._u([{
        key: "status",
        fn: function (param511) {
          return [local484("a-tag", {
            attrs: {
              color: vm483.runColor(param511)
            }
          }, [vm483._v(vm483._s(vm483.runText(param511)))])];
        }
      }, {
        key: "output",
        fn: function (param513, param514) {
          return [param514.outputPath ? local484("a", {
            on: {
              click: function (param517) {
                return vm483.download(param514);
              }
            }
          }, [vm483._v(vm483._s(vm483.$t("customReport.runtimeDownload")))]) : local484("span", [vm483._v("-")])];
        }
      }, {
        key: "error",
        fn: function (param519) {
          return [local484("a-tooltip", {
            attrs: {
              title: param519 ? String(param519) : ""
            }
          }, [local484("span", {
            staticClass: "run-error"
          }, [vm483._v(vm483._s(param519 ? this.friendlyError(param519, "-") : "-"))])])];
        }
      }, {
        key: "actions",
        fn: function (param521, param522) {
          return ["failed" === param522.status ? local484("a-button", {
            attrs: {
              type: "link",
              icon: "reload"
            },
            on: {
              click: function (param525) {
                return vm483.retry(param522);
              }
            }
          }, [vm483._v(vm483._s(vm483.$t("customReport.runtimeRetry")))]) : vm483._e()];
        }
      }])
    })], 1), local484("a-tab-pane", {
      key: "retention",
      attrs: {
        tab: vm483.$t("customReport.runtimeTabRetention")
      }
    }, [local484("div", {
      staticClass: "retention-form"
    }, [local484("div", {
      staticClass: "retention-row"
    }, [local484("div", {
      staticClass: "retention-field"
    }, [local484("span", {
      staticClass: "retention-label"
    }, [vm483._v(vm483._s(vm483.$t("customReport.runtimeRetentionOutputDays")))]), local484("a-input-number", {
      staticClass: "retention-day-input",
      attrs: {
        min: 1,
        max: 3650
      },
      model: {
        value: vm483.retention.outputDays,
        callback: function (param527) {
          vm483.$set(vm483.retention, "outputDays", param527);
        },
        expression: "retention.outputDays"
      }
    }), local484("span", {
      staticClass: "retention-unit"
    }, [vm483._v(vm483._s(vm483.$t("customReport.runtimeDays")))])], 1), local484("div", {
      staticClass: "retention-field"
    }, [local484("span", {
      staticClass: "retention-label"
    }, [vm483._v(vm483._s(vm483.$t("customReport.runtimeRetentionRunDays")))]), local484("a-input-number", {
      staticClass: "retention-day-input",
      attrs: {
        min: 1,
        max: 3650
      },
      model: {
        value: vm483.retention.runDays,
        callback: function (param529) {
          vm483.$set(vm483.retention, "runDays", param529);
        },
        expression: "retention.runDays"
      }
    }), local484("span", {
      staticClass: "retention-unit"
    }, [vm483._v(vm483._s(vm483.$t("customReport.runtimeDays")))])], 1), local484("div", {
      staticClass: "retention-field"
    }, [local484("span", {
      staticClass: "retention-label"
    }, [vm483._v(vm483._s(vm483.$t("customReport.runtimeRetentionFillDays")))]), local484("a-input-number", {
      staticClass: "retention-day-input",
      attrs: {
        min: 1,
        max: 3650
      },
      model: {
        value: vm483.retention.fillDays,
        callback: function (param531) {
          vm483.$set(vm483.retention, "fillDays", param531);
        },
        expression: "retention.fillDays"
      }
    }), local484("span", {
      staticClass: "retention-unit"
    }, [vm483._v(vm483._s(vm483.$t("customReport.runtimeDays")))])], 1)]), local484("div", {
      staticClass: "retention-row"
    }, [local484("a-checkbox", {
      model: {
        value: vm483.retention.archiveEnabled,
        callback: function (param533) {
          vm483.$set(vm483.retention, "archiveEnabled", param533);
        },
        expression: "retention.archiveEnabled"
      }
    }, [vm483._v(vm483._s(vm483.$t("customReport.runtimeArchiveEnabled")))]), local484("a-button", {
      attrs: {
        type: "primary",
        loading: vm483.retentionSaving
      },
      on: {
        click: vm483.saveRetention
      }
    }, [vm483._v(vm483._s(vm483.$t("customReport.runtimeSavePolicy")))])], 1)])])], 1), local484("a-modal", {
      attrs: {
        title: vm483.$t("customReport.runtimeRunParams"),
        width: "min(520px, calc(100vw - 24px))",
        "wrap-class-name": "custom-report-dialog"
      },
      on: {
        ok: function (param535) {
          vm483.runParameterVisible = false;
        }
      },
      model: {
        value: vm483.runParameterVisible,
        callback: function (param537) {
          vm483.runParameterVisible = param537;
        },
        expression: "runParameterVisible"
      }
    }, [local484("a-form", {
      staticClass: "run-parameter-form",
      attrs: {
        layout: "vertical"
      }
    }, [vm483._l(vm483.runParameterDefinitions, function (param539) {
      return local484("a-form-item", {
        key: param539.name,
        attrs: {
          label: param539.label || param539.name,
          required: param539.required
        }
      }, [Array.isArray(param539.options) && param539.options.length ? local484("a-select", {
        attrs: {
          mode: "multiselect" === String(param539.type || "").toLowerCase() ? "multiple" : void 0,
          "allow-clear": ""
        },
        model: {
          value: vm483.runParameterValues[param539.name],
          callback: function (param541) {
            vm483.$set(vm483.runParameterValues, param539.name, param541);
          },
          expression: "runParameterValues[parameter.name]"
        }
      }, vm483._l(param539.options, function (param543) {
        return local484("a-select-option", {
          key: String(void 0 !== param543.value ? param543.value : param543),
          attrs: {
            value: void 0 !== param543.value ? param543.value : param543
          }
        }, [vm483._v(vm483._s(void 0 !== param543.label ? param543.label : param543))]);
      }), 1) : "boolean" === String(param539.type || "").toLowerCase() ? local484("a-switch", {
        model: {
          value: vm483.runParameterValues[param539.name],
          callback: function (param545) {
            vm483.$set(vm483.runParameterValues, param539.name, param545);
          },
          expression: "runParameterValues[parameter.name]"
        }
      }) : "number" === String(param539.type || "").toLowerCase() ? local484("a-input-number", {
        staticStyle: {
          width: "100%"
        },
        model: {
          value: vm483.runParameterValues[param539.name],
          callback: function (param547) {
            vm483.$set(vm483.runParameterValues, param539.name, param547);
          },
          expression: "runParameterValues[parameter.name]"
        }
      }) : ["date", "datetime"].includes(String(param539.type || "").toLowerCase()) ? local484("a-date-picker", {
        staticStyle: {
          width: "100%"
        },
        attrs: {
          "show-time": "datetime" === param539.type,
          "value-format": "datetime" === param539.type ? "YYYY-MM-DD HH:mm:ss" : "YYYY-MM-DD"
        },
        model: {
          value: vm483.runParameterValues[param539.name],
          callback: function (param549) {
            vm483.$set(vm483.runParameterValues, param539.name, param549);
          },
          expression: "runParameterValues[parameter.name]"
        }
      }) : local484("a-input", {
        model: {
          value: vm483.runParameterValues[param539.name],
          callback: function (param551) {
            vm483.$set(vm483.runParameterValues, param539.name, param551);
          },
          expression: "runParameterValues[parameter.name]"
        }
      })], 1);
    }), local484("a-form-item", [local484("template", {
      slot: "label"
    }, [vm483._v(vm483._s(vm483.$t("customReport.runtimeAdvJson")) + " "), local484("a-icon", {
      staticClass: "json-help-trigger",
      attrs: {
        type: "question-circle",
        title: vm483.$t("customReport.runtimeViewDetail")
      },
      on: {
        click: function (param553) {
          return vm483.openJsonHelp("run");
        }
      }
    })], 1), local484("a-textarea", {
      attrs: {
        rows: 3,
        placeholder: vm483.$t("customReport.runtimeAdvJsonPlaceholder")
      },
      model: {
        value: vm483.runParametersText,
        callback: function (param555) {
          vm483.runParametersText = "string" == typeof param555 ? param555.trim() : param555;
        },
        expression: "runParametersText"
      }
    })], 2)], 2)], 1), local484("a-modal", {
      attrs: {
        title: vm483.editingEvent ? vm483.$t("customReport.runtimeEditEvent") : vm483.$t("customReport.runtimeNewEvent"),
        "confirm-loading": vm483.eventSaving,
        width: "min(640px, calc(100vw - 32px))",
        "wrap-class-name": "custom-report-dialog"
      },
      on: {
        ok: vm483.saveEvent
      },
      model: {
        value: vm483.eventVisible,
        callback: function (param557) {
          vm483.eventVisible = param557;
        },
        expression: "eventVisible"
      }
    }, [local484("a-form", {
      staticClass: "event-form",
      attrs: {
        layout: "vertical"
      }
    }, [local484("a-row", {
      attrs: {
        gutter: 12
      }
    }, [local484("a-col", {
      attrs: {
        span: 14
      }
    }, [local484("a-form-item", {
      attrs: {
        label: vm483.$t("customReport.runtimeEventName"),
        required: ""
      }
    }, [local484("a-input", {
      model: {
        value: vm483.eventDraft.name,
        callback: function (param559) {
          vm483.$set(vm483.eventDraft, "name", "string" == typeof param559 ? param559.trim() : param559);
        },
        expression: "eventDraft.name"
      }
    })], 1)], 1), local484("a-col", {
      attrs: {
        span: 10
      }
    }, [local484("a-form-item", {
      attrs: {
        label: vm483.$t("customReport.runtimeEventType")
      }
    }, [local484("a-radio-group", {
      staticClass: "event-type-group",
      model: {
        value: vm483.eventDraft.eventType,
        callback: function (param561) {
          vm483.$set(vm483.eventDraft, "eventType", param561);
        },
        expression: "eventDraft.eventType"
      }
    }, [local484("a-radio-button", {
      attrs: {
        value: "output"
      }
    }, [vm483._v(vm483._s(vm483.$t("customReport.runtimeEventTypeOutput")))]), local484("a-radio-button", {
      attrs: {
        value: "fill"
      }
    }, [vm483._v(vm483._s(vm483.$t("customReport.runtimeEventTypeFill")))])], 1)], 1)], 1)], 1), local484("a-row", {
      attrs: {
        gutter: 12
      }
    }, [local484("a-col", {
      attrs: {
        span: 8
      }
    }, [local484("a-form-item", {
      attrs: {
        label: vm483.$t("customReport.runtimeScheduleMode")
      }
    }, [local484("a-select", {
      model: {
        value: vm483.scheduleMode,
        callback: function (param563) {
          vm483.scheduleMode = param563;
        },
        expression: "scheduleMode"
      }
    }, [local484("a-select-option", {
      attrs: {
        value: "daily"
      }
    }, [vm483._v(vm483._s(vm483.$t("customReport.runtimeScheduleDaily")))]), local484("a-select-option", {
      attrs: {
        value: "weekly"
      }
    }, [vm483._v(vm483._s(vm483.$t("customReport.runtimeScheduleWeekly")))]), local484("a-select-option", {
      attrs: {
        value: "monthly"
      }
    }, [vm483._v(vm483._s(vm483.$t("customReport.runtimeScheduleMonthly")))]), local484("a-select-option", {
      attrs: {
        value: "interval"
      }
    }, [vm483._v(vm483._s(vm483.$t("customReport.runtimeScheduleInterval")))]), local484("a-select-option", {
      attrs: {
        value: "advanced"
      }
    }, [vm483._v(vm483._s(vm483.$t("customReport.runtimeScheduleAdvanced")))])], 1)], 1)], 1), local484("a-col", {
      attrs: {
        span: 16
      }
    }, ["daily" === vm483.scheduleMode ? local484("a-form-item", {
      attrs: {
        label: vm483.$t("customReport.runtimeScheduleTime")
      }
    }, [local484("a-input", {
      attrs: {
        placeholder: "08:00"
      },
      model: {
        value: vm483.scheduleTime,
        callback: function (param565) {
          vm483.scheduleTime = "string" == typeof param565 ? param565.trim() : param565;
        },
        expression: "scheduleTime"
      }
    })], 1) : "weekly" === vm483.scheduleMode ? local484("a-form-item", {
      attrs: {
        label: vm483.$t("customReport.runtimeScheduleTime")
      }
    }, [local484("a-row", {
      attrs: {
        gutter: 8
      }
    }, [local484("a-col", {
      attrs: {
        span: 13
      }
    }, [local484("a-select", {
      attrs: {
        mode: "multiple",
        placeholder: vm483.$t("customReport.runtimeScheduleWeekdays")
      },
      model: {
        value: vm483.scheduleWeekdays,
        callback: function (param567) {
          vm483.scheduleWeekdays = param567;
        },
        expression: "scheduleWeekdays"
      }
    }, vm483._l(vm483.weekdayOptions, function (param569) {
      return local484("a-select-option", {
        key: param569.value,
        attrs: {
          value: param569.value
        }
      }, [vm483._v(vm483._s(param569.label))]);
    }), 1)], 1), local484("a-col", {
      attrs: {
        span: 11
      }
    }, [local484("a-input", {
      attrs: {
        placeholder: "08:00"
      },
      model: {
        value: vm483.scheduleTime,
        callback: function (param571) {
          vm483.scheduleTime = "string" == typeof param571 ? param571.trim() : param571;
        },
        expression: "scheduleTime"
      }
    })], 1)], 1)], 1) : "monthly" === vm483.scheduleMode ? local484("a-form-item", {
      attrs: {
        label: vm483.$t("customReport.runtimeScheduleTime")
      }
    }, [local484("a-row", {
      attrs: {
        gutter: 8
      }
    }, [local484("a-col", {
      attrs: {
        span: 11
      }
    }, [local484("a-select", {
      attrs: {
        "show-search": "",
        "option-filter-prop": "children"
      },
      model: {
        value: vm483.scheduleMonthDay,
        callback: function (param573) {
          vm483.scheduleMonthDay = param573;
        },
        expression: "scheduleMonthDay"
      }
    }, vm483._l(31, function (param575) {
      return local484("a-select-option", {
        key: param575,
        attrs: {
          value: param575
        }
      }, [vm483._v(vm483._s(vm483.$t("customReport.runtimeDay", {
        day: param575
      })))]);
    }), 1)], 1), local484("a-col", {
      attrs: {
        span: 13
      }
    }, [local484("a-input", {
      attrs: {
        placeholder: "08:00"
      },
      model: {
        value: vm483.scheduleTime,
        callback: function (param577) {
          vm483.scheduleTime = "string" == typeof param577 ? param577.trim() : param577;
        },
        expression: "scheduleTime"
      }
    })], 1)], 1)], 1) : "interval" === vm483.scheduleMode ? local484("a-form-item", {
      attrs: {
        label: vm483.$t("customReport.runtimeIntervalSeconds")
      }
    }, [local484("a-input-number", {
      staticStyle: {
        width: "100%"
      },
      attrs: {
        min: 1,
        max: 31536000
      },
      model: {
        value: vm483.eventDraft.intervalSeconds,
        callback: function (param579) {
          vm483.$set(vm483.eventDraft, "intervalSeconds", param579);
        },
        expression: "eventDraft.intervalSeconds"
      }
    })], 1) : local484("a-form-item", {
      attrs: {
        label: vm483.$t("customReport.runtimeCronExpression")
      }
    }, [local484("a-input", {
      attrs: {
        placeholder: vm483.$t("customReport.runtimeCronPlaceholder")
      },
      model: {
        value: vm483.eventDraft.cronExpression,
        callback: function (param581) {
          vm483.$set(vm483.eventDraft, "cronExpression", "string" == typeof param581 ? param581.trim() : param581);
        },
        expression: "eventDraft.cronExpression"
      }
    })], 1)], 1)], 1), local484("div", {
      staticClass: "event-form-hint"
    }, [vm483._v(vm483._s(vm483.$t("customReport.runtimeScheduleHint")))]), local484("a-row", {
      attrs: {
        gutter: 12
      }
    }, [local484("a-col", {
      attrs: {
        span: 14
      }
    }, [local484("a-form-item", {
      attrs: {
        label: vm483.$t("customReport.runtimeTimeZone")
      }
    }, [local484("a-select", {
      attrs: {
        "show-search": "",
        "allow-clear": "",
        "option-filter-prop": "children",
        "dropdown-match-select-width": false,
        placeholder: vm483.$t("customReport.runtimeTimeZonePlaceholder")
      },
      model: {
        value: vm483.eventDraft.timeZone,
        callback: function (param583) {
          vm483.$set(vm483.eventDraft, "timeZone", param583);
        },
        expression: "eventDraft.timeZone"
      }
    }, vm483._l(vm483.timeZoneOptions, function (param585) {
      return local484("a-select-option", {
        key: param585.value,
        attrs: {
          value: param585.value
        }
      }, [vm483._v(vm483._s(param585.label))]);
    }), 1)], 1)], 1), local484("a-col", {
      attrs: {
        span: 10
      }
    }, [local484("a-form-item", {
      attrs: {
        label: vm483.$t("customReport.runtimePeriod")
      }
    }, [local484("a-select", {
      attrs: {
        "dropdown-match-select-width": false
      },
      model: {
        value: vm483.eventPeriodOffset,
        callback: function (param587) {
          vm483.eventPeriodOffset = param587;
        },
        expression: "eventPeriodOffset"
      }
    }, [local484("a-select-option", {
      attrs: {
        value: 0
      }
    }, [vm483._v(vm483._s(vm483.$t("customReport.runtimePeriodCurrent")))]), local484("a-select-option", {
      attrs: {
        value: -1
      }
    }, [vm483._v(vm483._s(vm483.$t("customReport.runtimePeriodPrevious")))]), [0, -1].includes(vm483.eventPeriodOffset) ? vm483._e() : local484("a-select-option", {
      attrs: {
        value: vm483.eventPeriodOffset
      }
    }, [vm483._v(vm483._s(vm483.$t("customReport.runtimePeriodOffsetBy", {
      n: vm483.eventPeriodOffset
    })))])], 1)], 1)], 1)], 1), local484("div", {
      staticClass: "event-form-hint"
    }, [vm483._v(vm483._s(vm483.$t("customReport.runtimePeriodHint")))]), local484("a-form-item", {
      attrs: {
        label: vm483.$t("customReport.runtimeOutputFormat")
      }
    }, [local484("a-select", {
      attrs: {
        mode: "multiple"
      },
      model: {
        value: vm483.eventFormats,
        callback: function (param589) {
          vm483.eventFormats = param589;
        },
        expression: "eventFormats"
      }
    }, [local484("a-select-option", {
      attrs: {
        value: "xlsx"
      }
    }, [vm483._v("Excel")]), local484("a-select-option", {
      attrs: {
        value: "csv"
      }
    }, [vm483._v("CSV")]), local484("a-select-option", {
      attrs: {
        value: "json"
      }
    }, [vm483._v("JSON")]), local484("a-select-option", {
      attrs: {
        value: "html"
      }
    }, [vm483._v("HTML")]), local484("a-select-option", {
      attrs: {
        value: "pdf"
      }
    }, [vm483._v("PDF")])], 1)], 1), "output" === vm483.eventDraft.eventType ? local484("a-form-item", {
      attrs: {
        label: vm483.$t("customReport.runtimeRecipients")
      }
    }, [local484("a-input", {
      attrs: {
        placeholder: vm483.$t("customReport.runtimeRecipientsPlaceholder")
      },
      model: {
        value: vm483.eventDraft.recipients,
        callback: function (param591) {
          vm483.$set(vm483.eventDraft, "recipients", "string" == typeof param591 ? param591.trim() : param591);
        },
        expression: "eventDraft.recipients"
      }
    })], 1) : vm483._e(), "fill" === vm483.eventDraft.eventType ? local484("a-form-item", {
      attrs: {
        label: vm483.$t("customReport.runtimeFillOutputFile"),
        required: ""
      }
    }, [local484("a-input", {
      attrs: {
        placeholder: vm483.$t("customReport.runtimeFillOutputFileHint")
      },
      model: {
        value: vm483.fillTargetPath,
        callback: function (param593) {
          vm483.fillTargetPath = "string" == typeof param593 ? param593.trim() : param593;
        },
        expression: "fillTargetPath"
      }
    })], 1) : vm483._e(), local484("a-form-item", [local484("template", {
      slot: "label"
    }, [vm483._v(vm483._s(vm483.$t("customReport.runtimeEventConfigJson")) + " "), local484("a-icon", {
      staticClass: "json-help-trigger",
      attrs: {
        type: "question-circle",
        title: vm483.$t("customReport.runtimeViewDetail")
      },
      on: {
        click: function (param595) {
          return vm483.openJsonHelp("event");
        }
      }
    })], 1), local484("a-textarea", {
      attrs: {
        rows: 3,
        placeholder: vm483.$t("customReport.runtimeEventConfigPlaceholder")
      },
      model: {
        value: vm483.eventDraft.config,
        callback: function (param597) {
          vm483.$set(vm483.eventDraft, "config", "string" == typeof param597 ? param597.trim() : param597);
        },
        expression: "eventDraft.config"
      }
    })], 2), local484("a-checkbox", {
      model: {
        value: vm483.eventDraft.enabled,
        callback: function (param599) {
          vm483.$set(vm483.eventDraft, "enabled", param599);
        },
        expression: "eventDraft.enabled"
      }
    }, [vm483._v(vm483._s(vm483.$t("customReport.runtimeEnable")))])], 1)], 1), local484("a-modal", {
      attrs: {
        title: vm483.$t("event" === vm483.jsonHelpTarget ? "customReport.runtimeJsonHelpTitleEvent" : "customReport.runtimeJsonHelpTitleRun"),
        footer: null,
        width: "min(640px, calc(100vw - 32px))",
        "wrap-class-name": "custom-report-dialog"
      },
      model: {
        value: vm483.jsonHelpVisible,
        callback: function (param601) {
          vm483.jsonHelpVisible = param601;
        },
        expression: "jsonHelpVisible"
      }
    }, [local484("div", {
      staticClass: "json-help-body"
    }, ["event" === vm483.jsonHelpTarget ? [local484("h4", [vm483._v(vm483._s(vm483.$t("customReport.runtimeJsonPurpose")))]), local484("p", [vm483._v(vm483._s(vm483.$t("customReport.runtimeJsonPurposeEvent")))]), local484("h4", [vm483._v(vm483._s(vm483.$t("customReport.runtimeJsonFieldDesc")))]), local484("ul", [local484("li", [vm483._v(vm483._s(vm483.$t("customReport.runtimeJsonFieldDescEvent1")))]), local484("li", [vm483._v(vm483._s(vm483.$t("customReport.runtimeJsonFieldDescEvent2")))]), local484("li", [vm483._v(vm483._s(vm483.$t("customReport.runtimeJsonFieldDescEvent3")))])]), local484("h4", [vm483._v(vm483._s(vm483.$t("customReport.runtimeJsonExample")))]), vm483.jsonHelpExampleText ? [local484("p", [vm483._v(vm483._s(vm483.$t("customReport.runtimeJsonExampleEvent")))]), local484("pre", [vm483._v(vm483._s(vm483.jsonHelpExampleText))])] : [local484("p", [vm483._v(vm483._s(vm483.$t("customReport.runtimeJsonNoParamsEvent")))])]] : [local484("h4", [vm483._v(vm483._s(vm483.$t("customReport.runtimeJsonPurpose")))]), local484("p", [vm483._v(vm483._s(vm483.$t("customReport.runtimeJsonPurposeRun")))]), local484("h4", [vm483._v(vm483._s(vm483.$t("customReport.runtimeJsonPriority")))]), local484("p", [vm483._v(vm483._s(vm483.$t("customReport.runtimeJsonPriorityDesc")))]), local484("h4", [vm483._v(vm483._s(vm483.$t("customReport.runtimeJsonFieldDesc")))]), local484("ul", [local484("li", [vm483._v(vm483._s(vm483.$t("customReport.runtimeJsonFieldDescRun1")))]), local484("li", [vm483._v(vm483._s(vm483.$t("customReport.runtimeJsonFieldDescRun2")))])]), local484("h4", [vm483._v(vm483._s(vm483.$t("customReport.runtimeJsonExample")))]), vm483.jsonHelpExampleText ? [local484("p", [vm483._v(vm483._s(vm483.$t("customReport.runtimeJsonExampleRun")))]), local484("pre", [vm483._v(vm483._s(vm483.jsonHelpExampleText))])] : [local484("p", [vm483._v(vm483._s(vm483.$t("customReport.runtimeJsonNoParamsRun")))]), local484("pre", [vm483._v("{ \"periodOffset\": -1 }")])]], local484("h4", [vm483._v(vm483._s(vm483.$t("customReport.runtimeJsonParamDetail")))]), local484("div", {
      staticClass: "json-help-params"
    }, [local484("div", {
      staticClass: "json-help-param"
    }, [local484("div", {
      staticClass: "json-help-param-head"
    }, [local484("b", [vm483._v(vm483._s(vm483.$t("customReport.runtimeJsonPeriodOffset")))]), local484("span", {
      staticClass: "json-help-param-name"
    }, [vm483._v("periodOffset")]), local484("a-tag", {
      staticClass: "json-help-param-tag",
      attrs: {
        color: "cyan"
      }
    }, [vm483._v(vm483._s(vm483.$t("customReport.runtimeJsonBuiltin")))])], 1), local484("div", {
      staticClass: "json-help-param-desc"
    }, [vm483._v(vm483._s(vm483.$t("customReport.runtimeJsonPeriodOffsetDesc")))])]), vm483._l(vm483.runParameterDefinitions, function (param603) {
      return local484("div", {
        key: param603.name,
        staticClass: "json-help-param"
      }, [local484("div", {
        staticClass: "json-help-param-head"
      }, [local484("b", [vm483._v(vm483._s(param603.label || param603.name))]), local484("span", {
        staticClass: "json-help-param-name"
      }, [vm483._v(vm483._s(param603.name))]), param603.required ? local484("a-tag", {
        staticClass: "json-help-param-tag",
        attrs: {
          color: "red"
        }
      }, [vm483._v(vm483._s(vm483.$t("customReport.runtimeRequired")))]) : vm483._e()], 1), local484("div", {
        staticClass: "json-help-param-desc"
      }, [vm483._v(vm483._s(vm483.$t("customReport.runtimeJsonType")) + vm483._s(vm483.parameterTypeText(param603.type))), Array.isArray(param603.options) && param603.options.length ? [vm483._v("；" + vm483._s(vm483.$t("customReport.runtimeJsonOptions")) + vm483._s(vm483.parameterOptionsText(param603)))] : vm483._e(), void 0 !== vm483.parameterDefault(param603) && "" !== vm483.parameterDefault(param603) ? [vm483._v("；" + vm483._s(vm483.$t("customReport.runtimeJsonDefault")) + vm483._s(vm483.parameterDefault(param603)))] : vm483._e()], 2)]);
    })], 2), vm483.runParameterDefinitions.length ? vm483._e() : local484("p", [vm483._v(vm483._s(vm483.$t("customReport.runtimeJsonNoCustomParams")))])], 2)])], 1);
  }, [], false, null, "616412b6", null);
export default local162.exports;
