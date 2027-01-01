(window.webpackJsonp = window.webpackJsonp || []).push([["chunk-195292e5"], {
  "1ac2": function (arg_1, arg_2, arg_3) {},
  2578: function (arg_7, arg_8, arg_9) {
    'use strict';

    arg_9("1ac2");
  },
  2675: function (arg_13, arg_14, arg_15) {
    'use strict';

    arg_15("81fe");
  },
  "28e6": function (arg_19, arg_20, arg_21) {
    'use strict';

    arg_21.d(arg_20, "a", function () {
      return v_30;
    }), arg_21.d(arg_20, "b", function () {
      return v_31;
    });
    var v_22 = arg_21("b85c"),
      v_23 = arg_21("5530"),
      v_24 = arg_21("53ca"),
      v_25 = (arg_21("d9e2"), arg_21("4de4"), arg_21("caad"), arg_21("d81d"), arg_21("b0c0"), arg_21("e9c4"), arg_21("a9e3"), arg_21("f00c"), arg_21("b64b"), arg_21("d3b7"), arg_21("07ac"), arg_21("ac1f"), arg_21("00b4"), arg_21("6062"), arg_21("1e70"), arg_21("79a4"), arg_21("c1a1"), arg_21("8b00"), arg_21("a4e7"), arg_21("1e5a"), arg_21("72c3"), arg_21("3ca3"), arg_21("498a"), arg_21("18a5"), arg_21("cc71"), arg_21("c5d0"), arg_21("0643"), arg_21("2382"), arg_21("a573"), arg_21("9a9a"), arg_21("ddb0"), 3),
      v_26 = {
        paperSize: "A4",
        orientation: "landscape",
        repeatHeader: !0,
        rowsPerPage: 0,
        headerText: "",
        footerText: ""
      },
      v_27 = {
        autoRefresh: !1,
        refreshSeconds: 10
      };
    function v_28(arg_45) {
      return null !== arg_45 && "object" === Object(v_24.a)(arg_45) && !Array.isArray(arg_45);
    }
    function v_29(arg_47, arg_48, arg_49, arg_50) {
      var v_51 = Number(arg_47);
      return Number.isFinite(v_51) ? Math.min(Math.max(Math.floor(v_51), arg_48), arg_49) : arg_50;
    }
    function v_30(arg_57) {
      if (!v_28(arg_57)) throw new Error("报表模板必须是对象");
      return arg_57.dataset = arg_57.dataset || "history", arg_57.datasetOptions = v_28(arg_57.datasetOptions) ? Object(v_23.a)({}, arg_57.datasetOptions) : {}, arg_57.datasetOptions.limit = v_29(arg_57.datasetOptions.limit, 1, 10000, 200), arg_57.bindings = v_28(arg_57.bindings) ? Object(v_23.a)({}, arg_57.bindings) : {}, arg_57.bindings.detailRow = Math.max(Math.floor(Number(arg_57.bindings.detailRow) || 2), 0), arg_57.bindings.fields = Array.isArray(arg_57.bindings.fields) ? arg_57.bindings.fields : [], arg_57.datasetOptions.deviceUuidsText && !arg_57.datasetOptions.deviceUuids && (arg_57.datasetOptions.deviceUuids = arg_57.datasetOptions.deviceUuidsText), arg_57.datasetOptions.dataUuidsText && !arg_57.datasetOptions.dataUuids && (arg_57.datasetOptions.dataUuids = arg_57.datasetOptions.dataUuidsText), delete arg_57.datasetOptions.deviceUuidsText, delete arg_57.datasetOptions.dataUuidsText, arg_57.parameters = (Array.isArray(arg_57.parameters) ? arg_57.parameters : []).map(function (arg_59) {
        if (!v_28(arg_59) || !arg_59.name) return arg_59;
        var v_60 = Object(v_23.a)({}, arg_59);
        return void 0 !== v_60.default && void 0 === v_60.defaultValue && (v_60.defaultValue = v_60.default), delete v_60.default, Array.isArray(v_60.options) && (v_60.options = function (arg_63) {
          if (!Array.isArray(arg_63.options)) return [];
          var v_64 = new Set();
          return arg_63.options.map(function (arg_67) {
            return arg_67 && "object" === Object(v_24.a)(arg_67) ? void 0 !== arg_67.value ? arg_67.value : arg_67.label : arg_67;
          }).map(function (arg_69) {
            return String(arg_69).trim();
          }).filter(function (arg_71) {
            return arg_71 && !v_64.has(arg_71) && v_64.add(arg_71);
          });
        }(v_60)), v_60;
      }).filter(function (arg_73) {
        return v_28(arg_73) && arg_73.name;
      }), arg_57.charts = (Array.isArray(arg_57.charts) ? arg_57.charts : []).filter(function (arg_75) {
        return v_28(arg_75) && (arg_75.id || arg_75.type);
      }).map(function (arg_77) {
        return Object(v_23.a)(Object(v_23.a)({}, arg_77), {}, {
          sheetId: arg_77.sheetId || "",
          type: arg_77.type || "line",
          categoryField: arg_77.categoryField || "",
          valueFields: Array.isArray(arg_77.valueFields) ? arg_77.valueFields : [],
          anchor: v_28(arg_77.anchor) ? arg_77.anchor : {
            rowSpan: 10,
            columnSpan: 5
          }
        });
      }), arg_57.images = (Array.isArray(arg_57.images) ? arg_57.images : []).filter(function (arg_79) {
        return v_28(arg_79) && "string" == typeof arg_79.dataUrl;
      }), arg_57.conditionalRules = (Array.isArray(arg_57.conditionalRules) ? arg_57.conditionalRules : []).filter(function (arg_81) {
        return v_28(arg_81) && arg_81.field;
      }).map(function (arg_83) {
        return Object(v_23.a)(Object(v_23.a)({}, arg_83), {}, {
          operator: arg_83.operator || "eq",
          value: void 0 === arg_83.value || null === arg_83.value ? "" : arg_83.value,
          style: {
            color: arg_83.style && arg_83.style.color || "#cf1322",
            background: arg_83.style && arg_83.style.background || "#fff1f0",
            bold: Boolean(arg_83.style && arg_83.style.bold),
            italic: Boolean(arg_83.style && arg_83.style.italic)
          },
          hideRow: Boolean(arg_83.hideRow),
          stopIfTrue: Boolean(arg_83.stopIfTrue)
        });
      }), arg_57.runtime = Object(v_23.a)(Object(v_23.a)({}, v_27), v_28(arg_57.runtime) ? arg_57.runtime : {}), arg_57.runtime.refreshSeconds = v_29(arg_57.runtime.refreshSeconds, 1, 3600, v_27.refreshSeconds), arg_57.runtime.autoRefresh = Boolean(arg_57.runtime.autoRefresh), arg_57.print = Object(v_23.a)(Object(v_23.a)({}, v_26), v_28(arg_57.print) ? arg_57.print : {}), arg_57.print.rowsPerPage = v_29(arg_57.print.rowsPerPage, 0, 10000, 0), ["portrait", "landscape"].includes(arg_57.print.orientation) || (arg_57.print.orientation = v_26.orientation), arg_57.version = v_25, arg_57;
    }
    function v_31(arg_85) {
      if (!v_28(arg_85)) throw new Error("JSON 模板必须是对象");
      if (new Blob([JSON.stringify(arg_85)]).size > 8388608) throw new Error("报表模板不能超过 8 MB");
      for (var v_86 = 0, v_87 = ["datasetOptions", "bindings", "runtime", "print", "workbook"]; v_86 < v_87.length; v_86++) {
        var v_88 = v_87[v_86];
        if (void 0 !== arg_85[v_88] && !v_28(arg_85[v_88])) throw new Error("模板 ".concat(v_88, " 格式无效"));
      }
      for (var v_89 = 0, v_90 = ["parameters", "charts", "images", "conditionalRules"]; v_89 < v_90.length; v_89++) {
        var v_91 = v_90[v_89];
        if (void 0 !== arg_85[v_91] && !Array.isArray(arg_85[v_91])) throw new Error("模板 ".concat(v_91, " 必须是数组"));
      }
      if (void 0 !== arg_85.version && ("number" != typeof arg_85.version || !Number.isFinite(arg_85.version) || arg_85.version < 1)) throw new Error("模板版本号无效");
      if ("univer" !== arg_85.editor || !arg_85.workbook || !v_28(arg_85.workbook.sheets) || !Object.keys(arg_85.workbook.sheets).length) throw new Error("请选择包含工作表的 Univer 报表模板");
      var v_92 = arg_85.workbook.sheets;
      if (void 0 !== arg_85.workbook.sheetOrder && (!Array.isArray(arg_85.workbook.sheetOrder) || arg_85.workbook.sheetOrder.some(function (arg_141) {
        return !v_92[arg_141];
      }))) throw new Error("模板工作表顺序无效");
      for (var v_93 = 0, v_94 = Object.values(v_92); v_93 < v_94.length; v_93++) {
        var v_95 = v_94[v_93];
        if (!v_28(v_95) || void 0 !== v_95.cellData && !v_28(v_95.cellData)) throw new Error("模板单元格格式无效");
      }
      var v_96,
        v_97 = new Set(),
        v_98 = Object(v_22.a)(arg_85.parameters || []);
      try {
        for (v_98.s(); !(v_96 = v_98.n()).done;) {
          var v_99 = v_96.value;
          if (!v_28(v_99) || !/^[A-Za-z][A-Za-z0-9_.-]{0,63}$/.test(v_99.name) || v_97.has(v_99.name)) throw new Error("模板参数名称无效或重复");
          v_97.add(v_99.name);
        }
      } catch (v_143) {
        v_98.e(v_143);
      } finally {
        v_98.f();
      }
      var v_100,
        v_101 = new Set(["eq", "ne", "gt", "gte", "lt", "lte", "contains", "empty", "notEmpty"]),
        v_102 = Object(v_22.a)(arg_85.conditionalRules || []);
      try {
        for (v_102.s(); !(v_100 = v_102.n()).done;) {
          var v_103 = v_100.value;
          if (!(v_28(v_103) && "string" == typeof v_103.field && v_103.field.trim() && v_101.has(v_103.operator || "eq") && v_28(v_103.style))) throw new Error("模板条件格式规则无效");
          for (var v_104 = 0, v_105 = ["background", "color"]; v_104 < v_105.length; v_104++) {
            var v_106 = v_105[v_104];
            if (void 0 !== v_103.style[v_106] && !/^#[0-9a-f]{6}$/i.test(v_103.style[v_106])) throw new Error("条件格式颜色必须是六位十六进制颜色");
          }
          for (var v_107 = 0, v_108 = ["bold", "italic", "stopIfTrue", "hideRow"]; v_107 < v_108.length; v_107++) {
            var v_109 = v_108[v_107];
            if (void 0 !== v_103[v_109] && "boolean" != typeof v_103[v_109]) throw new Error("条件格式选项必须是开关值");
            if (void 0 !== v_103.style[v_109] && "boolean" != typeof v_103.style[v_109]) throw new Error("条件格式样式必须是开关值");
          }
        }
      } catch (v_145) {
        v_102.e(v_145);
      } finally {
        v_102.f();
      }
      var v_110,
        v_111 = Object(v_22.a)(arg_85.charts || []);
      try {
        for (v_111.s(); !(v_110 = v_111.n()).done;) {
          var v_112 = v_110.value;
          if (!v_28(v_112) || void 0 !== v_112.id && "string" != typeof v_112.id || "string" != typeof (v_112.title || "")) throw new Error("模板图表定义无效");
        }
      } catch (v_147) {
        v_111.e(v_147);
      } finally {
        v_111.f();
      }
      return arg_85;
    }
  },
  "3bef": function (arg_149, arg_150, arg_151) {
    'use strict';

    arg_151("caad"), arg_151("b0c0"), arg_151("498a");
    var v_152 = arg_151("53ca"),
      v_153 = arg_151("2909"),
      v_154 = arg_151("c7eb"),
      v_155 = arg_151("5530"),
      v_156 = arg_151("1da1"),
      v_157 = (arg_151("d9e2"), arg_151("99af"), arg_151("cb29"), arg_151("4de4"), arg_151("a15b"), arg_151("d81d"), arg_151("fb6a"), arg_151("4e82"), arg_151("e9c4"), arg_151("a9e3"), arg_151("b64b"), arg_151("d3b7"), arg_151("ac1f"), arg_151("00b4"), arg_151("6062"), arg_151("1e70"), arg_151("79a4"), arg_151("c1a1"), arg_151("8b00"), arg_151("a4e7"), arg_151("1e5a"), arg_151("72c3"), arg_151("2532"), arg_151("3ca3"), arg_151("466d"), arg_151("4d90"), arg_151("5319"), arg_151("1276"), arg_151("0643"), arg_151("2382"), arg_151("4e3e"), arg_151("a573"), arg_151("159b"), arg_151("ddb0"), arg_151("2b3d"), arg_151("bf19"), arg_151("9861"), arg_151("88a7"), arg_151("271a"), arg_151("5494"), arg_151("41b1")),
      v_158 = (arg_151("8ea8"), arg_151("45d4")),
      v_159 = {
        name: "CustomReportRuntimePanel",
        data: function () {
          return {
            visible: !1,
            activeTab: "events",
            templateUuid: "",
            templateName: "",
            events: [],
            runs: [],
            retention: {
              outputDays: 30,
              runDays: 90,
              fillDays: 90,
              archiveEnabled: !1,
              archivePath: ""
            },
            eventsLoading: !1,
            runsLoading: !1,
            retentionSaving: !1,
            eventVisible: !1,
            eventSaving: !1,
            editingEvent: !1,
            executing: !1,
            runFormat: "xlsx",
            runParametersText: "",
            runParameterVisible: !1,
            runParameterDefinitions: [],
            runParameterValues: {},
            supportedFormats: ["xlsx", "csv", "json", "html", "pdf"],
            requestGeneration: 0,
            fillTargetPath: "",
            eventPeriodOffset: 0,
            eventTogglingUuid: "",
            jsonHelpVisible: !1,
            jsonHelpTarget: "event",
            runsPagination: {
              current: 1,
              pageSize: 8,
              total: 0,
              showSizeChanger: !0,
              pageSizeOptions: ["8", "16", "32"]
            },
            archiveDirs: [],
            archiveParent: "",
            archiveDirsLoading: !1,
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
              enabled: !0,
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
            var v_177 = this;
            return [{
              title: this.$t("customReport.runtimeEventName"),
              dataIndex: "name",
              key: "name",
              width: 180,
              ellipsis: !0
            }, {
              title: this.$t("customReport.runtimeEventType"),
              dataIndex: "eventType",
              key: "eventType",
              width: 100,
              align: "center"
            }, {
              title: this.$t("customReport.runtimeSchedule"),
              key: "schedule",
              customRender: function (arg_179, arg_180) {
                return v_177.scheduleLabel(arg_180);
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
              customRender: function (arg_183) {
                return arg_183 ? new Date(arg_183).toLocaleString() : "-";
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
              customRender: function (arg_185) {
                return "".concat(arg_185 || 0, " ms");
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
              ellipsis: !0
            }];
          },
          jsonHelpExampleText: function () {
            var v_187 = this;
            if (!this.runParameterDefinitions.length) return null;
            var v_188 = this.runParameterDefinitions.map(function (arg_191) {
              return "    ".concat(JSON.stringify(arg_191.name), ": ").concat(JSON.stringify(v_187.parameterExampleValue(arg_191)));
            });
            return "event" === this.jsonHelpTarget ? "{\n  \"parameters\": {\n".concat(v_188.join(",\n"), "\n  }\n}") : "{\n".concat(v_188.join(",\n"), ",\n  \"periodOffset\": -1\n}");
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
          open: function (arg_193, arg_194) {
            var v_195 = this;
            return Object(v_156.a)(Object(v_154.a)().mark(function v_199() {
              return Object(v_154.a)().wrap(function (arg_201) {
                for (;;) switch (arg_201.prev = arg_201.next) {
                  case 0:
                    if (arg_193) {
                      arg_201.next = 2;
                      break;
                    }
                    return arg_201.abrupt("return");
                  case 2:
                    return v_195.requestGeneration += 1, v_195.templateUuid = arg_193, v_195.templateName = arg_194 || "", v_195.events = [], v_195.runs = [], v_195.runsPagination = Object(v_155.a)(Object(v_155.a)({}, v_195.runsPagination), {}, {
                      current: 1,
                      total: 0
                    }), v_195.runParametersText = "", v_195.runParameterVisible = !1, v_195.runParameterDefinitions = [], v_195.runParameterValues = {}, v_195.eventVisible = !1, v_195.visible = !0, arg_201.next = 16, Promise.all([v_195.loadEvents(), v_195.loadRuns(), v_195.loadRetention(), v_195.loadRunParameters()]);
                  case 16:
                  case "end":
                    return arg_201.stop();
                }
              }, v_199);
            }))();
          },
          loadRunParameters: function () {
            var v_203 = this;
            return Object(v_156.a)(Object(v_154.a)().mark(function v_205() {
              var v_206, v_207, v_208, v_209, v_210, v_211;
              return Object(v_154.a)().wrap(function (arg_219) {
                for (;;) switch (arg_219.prev = arg_219.next) {
                  case 0:
                    return v_206 = v_203.requestGeneration, arg_219.prev = 1, arg_219.next = 4, Object(v_157.p)(v_203.templateUuid);
                  case 4:
                    if (v_207 = arg_219.sent, v_206 === v_203.requestGeneration) {
                      arg_219.next = 7;
                      break;
                    }
                    return arg_219.abrupt("return");
                  case 7:
                    if ((v_208 = v_207 && v_207.data) && 0 === Number(v_208.code) && v_208.data) {
                      arg_219.next = 10;
                      break;
                    }
                    return arg_219.abrupt("return");
                  case 10:
                    v_209 = "string" == typeof v_208.data.schema ? JSON.parse(v_208.data.schema) : v_208.data.schema, v_210 = Array.isArray(v_209 && v_209.parameters) ? v_209.parameters.filter(function (arg_221) {
                      return arg_221 && arg_221.name;
                    }) : [], v_211 = {}, v_210.forEach(function (arg_223) {
                      var v_224 = void 0 !== arg_223.defaultValue ? arg_223.defaultValue : void 0 !== arg_223.default ? arg_223.default : arg_223.value,
                        v_225 = String(arg_223.type || "").toLowerCase();
                      v_211[arg_223.name] = "multiselect" === v_225 ? Array.isArray(v_224) ? v_224 : v_224 ? String(v_224).split(",").map(function (arg_229) {
                        return arg_229.trim();
                      }).filter(Boolean) : [] : "boolean" === v_225 ? !0 === v_224 || 1 === v_224 || "true" === v_224 || "1" === v_224 : "number" === v_225 && void 0 !== v_224 && "" !== v_224 ? Number(v_224) : void 0 !== v_224 ? v_224 : "";
                    }), v_203.runParameterDefinitions = v_210, v_203.runParameterValues = v_211, arg_219.next = 21;
                    break;
                  case 18:
                    arg_219.prev = 18, arg_219.t0 = arg_219.catch(1), v_206 === v_203.requestGeneration && v_203.$message.warning(v_203.$t("customReport.runtimeParamsLoadFailed"));
                  case 21:
                  case "end":
                    return arg_219.stop();
                }
              }, v_205, null, [[1, 18]]);
            }))();
          },
          loadEvents: function () {
            var v_231 = this;
            return Object(v_156.a)(Object(v_154.a)().mark(function v_233() {
              var v_234, v_235, v_236;
              return Object(v_154.a)().wrap(function (arg_241) {
                for (;;) switch (arg_241.prev = arg_241.next) {
                  case 0:
                    return v_234 = v_231.requestGeneration, v_231.eventsLoading = !0, arg_241.prev = 2, arg_241.next = 5, Object(v_157.w)(v_231.templateUuid);
                  case 5:
                    if (v_235 = arg_241.sent, v_234 === v_231.requestGeneration) {
                      arg_241.next = 8;
                      break;
                    }
                    return arg_241.abrupt("return");
                  case 8:
                    if ((v_236 = v_235 && v_235.data) && 0 === Number(v_236.code)) {
                      arg_241.next = 11;
                      break;
                    }
                    throw new Error(v_236 && v_236.error || v_231.$t("customReport.runtimeEventsLoadFailed"));
                  case 11:
                    v_231.events = Array.isArray(v_236.list) ? v_236.list : [], arg_241.next = 17;
                    break;
                  case 14:
                    arg_241.prev = 14, arg_241.t0 = arg_241.catch(2), v_234 === v_231.requestGeneration && v_231.$message.error(arg_241.t0.message || v_231.$t("customReport.runtimeEventsLoadFailed"));
                  case 17:
                    return arg_241.prev = 17, v_234 === v_231.requestGeneration && (v_231.eventsLoading = !1), arg_241.finish(17);
                  case 20:
                  case "end":
                    return arg_241.stop();
                }
              }, v_233, null, [[2, 14, 17, 20]]);
            }))();
          },
          loadRuns: function () {
            var v_243 = this;
            return Object(v_156.a)(Object(v_154.a)().mark(function v_245() {
              var v_246, v_247, v_248;
              return Object(v_154.a)().wrap(function (arg_253) {
                for (;;) switch (arg_253.prev = arg_253.next) {
                  case 0:
                    return v_246 = v_243.requestGeneration, v_243.runsLoading = !0, arg_253.prev = 2, arg_253.next = 5, Object(v_157.y)(v_243.templateUuid, v_243.runsPagination.current, v_243.runsPagination.pageSize);
                  case 5:
                    if (v_247 = arg_253.sent, v_246 === v_243.requestGeneration) {
                      arg_253.next = 8;
                      break;
                    }
                    return arg_253.abrupt("return");
                  case 8:
                    if ((v_248 = v_247 && v_247.data) && 0 === Number(v_248.code)) {
                      arg_253.next = 11;
                      break;
                    }
                    throw new Error(v_248 && v_248.error || v_243.$t("customReport.runtimeRunsLoadFailed"));
                  case 11:
                    v_243.runs = Array.isArray(v_248.list) ? v_248.list : [], v_243.runsPagination = Object(v_155.a)(Object(v_155.a)({}, v_243.runsPagination), {}, {
                      current: Number(v_248.page) || v_243.runsPagination.current,
                      pageSize: Number(v_248.pageSize) || v_243.runsPagination.pageSize,
                      total: Number(v_248.total) || 0
                    }), arg_253.next = 18;
                    break;
                  case 15:
                    arg_253.prev = 15, arg_253.t0 = arg_253.catch(2), v_246 === v_243.requestGeneration && v_243.$message.error(arg_253.t0.message || v_243.$t("customReport.runtimeRunsLoadFailed"));
                  case 18:
                    return arg_253.prev = 18, v_246 === v_243.requestGeneration && (v_243.runsLoading = !1), arg_253.finish(18);
                  case 21:
                  case "end":
                    return arg_253.stop();
                }
              }, v_245, null, [[2, 15, 18, 21]]);
            }))();
          },
          loadRetention: function () {
            var v_255 = this;
            return Object(v_156.a)(Object(v_154.a)().mark(function v_257() {
              var v_258, v_259;
              return Object(v_154.a)().wrap(function (arg_263) {
                for (;;) switch (arg_263.prev = arg_263.next) {
                  case 0:
                    return arg_263.prev = 0, arg_263.next = 3, Object(v_157.n)();
                  case 3:
                    v_258 = arg_263.sent, (v_259 = v_258 && v_258.data) && 0 === Number(v_259.code) && v_259.data && (v_255.retention = Object(v_155.a)(Object(v_155.a)({}, v_255.retention), v_259.data)), arg_263.next = 11;
                    break;
                  case 8:
                    arg_263.prev = 8, arg_263.t0 = arg_263.catch(0), v_255.$message.error(arg_263.t0.message || v_255.$t("customReport.runtimeRetentionLoadFailed"));
                  case 11:
                  case "end":
                    return arg_263.stop();
                }
              }, v_257, null, [[0, 8]]);
            }))();
          },
          loadArchiveDirs: function (arg_265) {
            var v_266 = this;
            return Object(v_156.a)(Object(v_154.a)().mark(function v_269() {
              var v_270, v_271, v_272;
              return Object(v_154.a)().wrap(function (arg_277) {
                for (;;) switch (arg_277.prev = arg_277.next) {
                  case 0:
                    return v_266.archiveDirsLoading = !0, arg_277.prev = 1, arg_277.next = 4, Object(v_157.q)(arg_265 || "");
                  case 4:
                    if (v_270 = arg_277.sent, (v_271 = v_270 && v_270.data) && 0 === Number(v_271.code)) {
                      arg_277.next = 8;
                      break;
                    }
                    throw new Error(v_271 && v_271.error ? v_271.error : v_266.$t("customReport.runtimeDirLoadFailed"));
                  case 8:
                    v_272 = v_271.data || {}, v_266.archiveDirs = Array.isArray(v_272.dirs) ? v_272.dirs : [], v_266.archiveParent = v_272.parent || "", arg_277.next = 17;
                    break;
                  case 13:
                    arg_277.prev = 13, arg_277.t0 = arg_277.catch(1), v_266.archiveDirs = [], v_266.archiveParent = "";
                  case 17:
                    return arg_277.prev = 17, v_266.archiveDirsLoading = !1, arg_277.finish(17);
                  case 20:
                  case "end":
                    return arg_277.stop();
                }
              }, v_269, null, [[1, 13, 17, 20]]);
            }))();
          },
          changeArchivePath: function (arg_279) {
            var v_280 = this;
            return Object(v_156.a)(Object(v_154.a)().mark(function v_283() {
              var v_284;
              return Object(v_154.a)().wrap(function (arg_287) {
                for (;;) switch (arg_287.prev = arg_287.next) {
                  case 0:
                    if (void 0 !== arg_279 && "" !== arg_279) {
                      arg_287.next = 5;
                      break;
                    }
                    return v_280.retention.archivePath = "", arg_287.next = 4, v_280.loadArchiveDirs("");
                  case 4:
                  case 10:
                    return arg_287.abrupt("return");
                  case 5:
                    if ("__parent__" !== arg_279) {
                      arg_287.next = 11;
                      break;
                    }
                    return v_284 = v_280.archiveParent, v_280.retention.archivePath = "static/customReport" === v_284 ? "" : v_284, arg_287.next = 10, v_280.loadArchiveDirs(v_284);
                  case 11:
                    return v_280.retention.archivePath = arg_279, arg_287.next = 14, v_280.loadArchiveDirs(arg_279);
                  case 14:
                  case "end":
                    return arg_287.stop();
                }
              }, v_283);
            }))();
          },
          changeRunsPage: function (arg_289) {
            this.runsPagination = Object(v_155.a)(Object(v_155.a)({}, this.runsPagination), {}, {
              current: arg_289.current,
              pageSize: arg_289.pageSize
            }), this.loadRuns();
          },
          openEvent: function () {
            this.editingEvent = !1, this.eventFormats = ["xlsx"], this.fillTargetPath = "", this.eventPeriodOffset = 0, this.eventDraft = {
              uuid: "",
              templateUuid: this.templateUuid,
              name: "",
              eventType: "output",
              cronExpression: "0 0 8 * * *",
              intervalSeconds: 0,
              timeZone: "Asia/Shanghai",
              enabled: !0,
              outputFormats: "[]",
              recipients: "",
              config: ""
            }, this.scheduleMode = "daily", this.scheduleTime = "08:00", this.scheduleWeekdays = [1], this.scheduleMonthDay = 1, this.eventVisible = !0;
          },
          editEvent: function (arg_291) {
            var v_292 = this;
            this.editingEvent = !0, this.eventDraft = Object(v_155.a)(Object(v_155.a)({}, arg_291), {}, {
              timeZone: arg_291.timeZone || "Asia/Shanghai",
              templateUuid: this.templateUuid
            });
            try {
              var v_293 = JSON.parse(arg_291.outputFormats || "[]");
              this.eventFormats = Array.isArray(v_293) ? v_293.filter(function (arg_299) {
                return v_292.supportedFormats.includes(arg_299);
              }) : ["xlsx"];
            } catch (v_301) {
              this.eventFormats = ["xlsx"];
            }
            try {
              var v_294 = JSON.parse(arg_291.config || "{}") || {};
              this.fillTargetPath = v_294.fill && v_294.fill.targetPath || v_294.target && v_294.target.path || v_294.fillTargetPath || v_294.targetPath || "", this.eventPeriodOffset = Number((v_294.parameters || v_294).periodOffset) || 0;
            } catch (v_303) {
              this.fillTargetPath = "", this.eventPeriodOffset = 0;
            }
            this.parseSchedule(arg_291), this.eventVisible = !0;
          },
          parseSchedule: function () {
            var v_305 = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {},
              v_306 = Number(v_305.intervalSeconds) || 0,
              v_307 = String(v_305.cronExpression || "").trim().split(/\s+/);
            if (!v_305.cronExpression && v_306 > 0) this.scheduleMode = "interval";else {
              if (6 === v_307.length && "0" === v_307[0] && "*" === v_307[3] && "*" === v_307[4]) {
                var v_308 = "".concat(String(v_307[1]).padStart(2, "0"), ":").concat(String(v_307[2]).padStart(2, "0")),
                  v_309 = {
                    SUN: 7,
                    MON: 1,
                    TUE: 2,
                    WED: 3,
                    THU: 4,
                    FRI: 5,
                    SAT: 6
                  };
                if ("*" === v_307[5] && /^\d+$/.test(v_307[1]) && /^\d+$/.test(v_307[2])) return this.scheduleMode = "daily", void (this.scheduleTime = v_308);
                if ("*" !== v_307[5]) {
                  var v_310 = v_307[5].split(",").map(function (arg_317) {
                    return /^\d+$/.test(arg_317) ? 0 === Number(arg_317) ? 7 : Number(arg_317) : v_309[String(arg_317).toUpperCase()];
                  }).filter(function (arg_319) {
                    return arg_319 >= 1 && arg_319 <= 7;
                  });
                  if (v_310.length) return this.scheduleMode = "weekly", this.scheduleWeekdays = Object(v_153.a)(new Set(v_310)).sort(function (arg_321, arg_322) {
                    return arg_321 - arg_322;
                  }), void (this.scheduleTime = v_308);
                }
              }
              if (6 === v_307.length && "0" === v_307[0] && "*" === v_307[5] && "*" === v_307[4] && /^\d+$/.test(v_307[3]) && /^\d+$/.test(v_307[1]) && /^\d+$/.test(v_307[2])) return this.scheduleMode = "monthly", this.scheduleMonthDay = Math.min(Math.max(Number(v_307[3]), 1), 31), void (this.scheduleTime = "".concat(String(v_307[1]).padStart(2, "0"), ":").concat(String(v_307[2]).padStart(2, "0")));
              this.scheduleMode = "advanced";
            }
          },
          scheduleLabel: function () {
            var v_325 = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
            if (!v_325.cronExpression && Number(v_325.intervalSeconds) > 0) return this.$t("customReport.runtimeScheduleLabelInterval", {
              seconds: v_325.intervalSeconds
            });
            var v_326 = String(v_325.cronExpression || "").trim().split(/\s+/);
            if (6 === v_326.length && "0" === v_326[0] && "*" === v_326[3] && "*" === v_326[4] && /^\d+$/.test(v_326[1]) && /^\d+$/.test(v_326[2])) {
              var v_327 = "".concat(String(v_326[1]).padStart(2, "0"), ":").concat(String(v_326[2]).padStart(2, "0"));
              if ("*" === v_326[5]) return this.$t("customReport.runtimeScheduleLabelDaily", {
                time: v_327
              });
              var v_328 = {
                  1: this.$t("customReport.monday"),
                  2: this.$t("customReport.tuesday"),
                  3: this.$t("customReport.wednesday"),
                  4: this.$t("customReport.thursday"),
                  5: this.$t("customReport.friday"),
                  6: this.$t("customReport.saturday"),
                  0: this.$t("customReport.sunday")
                },
                v_329 = v_326[5].split(",").map(function (arg_335) {
                  return /^\d+$/.test(arg_335) ? v_328[0 === Number(arg_335) ? 0 : Number(arg_335)] : void 0;
                }).filter(Boolean);
              if (v_329.length) return this.$t("customReport.runtimeScheduleLabelWeekly", {
                days: v_329.join("、"),
                time: v_327
              });
            }
            return 6 === v_326.length && "0" === v_326[0] && "*" === v_326[5] && "*" === v_326[4] && /^\d+$/.test(v_326[3]) && /^\d+$/.test(v_326[1]) && /^\d+$/.test(v_326[2]) ? this.$t("customReport.runtimeScheduleLabelMonthly", {
              day: Number(v_326[3]),
              time: "".concat(String(v_326[1]).padStart(2, "0"), ":").concat(String(v_326[2]).padStart(2, "0"))
            }) : v_325.cronExpression || this.$t("customReport.runtimeScheduleLabelNone");
          },
          buildSchedule: function () {
            if ("interval" === this.scheduleMode) return Number(this.eventDraft.intervalSeconds) >= 1 ? (this.eventDraft.cronExpression = "", this.eventDraft.intervalSeconds = Math.floor(Number(this.eventDraft.intervalSeconds)), !0) : (this.$message.warning(this.$t("customReport.runtimeIntervalInvalid")), !1);
            if (this.eventDraft.intervalSeconds = 0, "advanced" === this.scheduleMode) return !!this.eventDraft.cronExpression || (this.$message.warning(this.$t("customReport.runtimeCronInvalid")), !1);
            var v_337 = /^(\d{1,2}):(\d{1,2})$/.exec(String(this.scheduleTime || ""));
            if (!v_337 || Number(v_337[1]) > 23 || Number(v_337[2]) > 59) return this.$message.warning(this.$t("customReport.runtimeTimeInvalid")), !1;
            var v_338 = String(Number(v_337[2])).padStart(2, "0"),
              v_339 = String(Number(v_337[1])).padStart(2, "0");
            if ("daily" === this.scheduleMode) return this.eventDraft.cronExpression = "0 ".concat(v_338, " ").concat(v_339, " * * *"), !0;
            if ("weekly" === this.scheduleMode) {
              if (!this.scheduleWeekdays.length) return this.$message.warning(this.$t("customReport.runtimeWeekdayRequired")), !1;
              var v_340 = Object(v_153.a)(new Set(this.scheduleWeekdays)).sort(function (arg_347, arg_348) {
                return arg_347 - arg_348;
              }).map(function (arg_351) {
                return 7 === arg_351 ? 0 : arg_351;
              }).join(",");
              return this.eventDraft.cronExpression = "0 ".concat(v_338, " ").concat(v_339, " * * ").concat(v_340), !0;
            }
            if ("monthly" === this.scheduleMode) {
              var v_341 = Math.min(Math.max(Number(this.scheduleMonthDay) || 1, 1), 31);
              return this.eventDraft.cronExpression = "0 ".concat(v_338, " ").concat(v_339, " ").concat(v_341, " * *"), !0;
            }
            return !0;
          },
          saveEvent: function () {
            var v_353 = this;
            return Object(v_156.a)(Object(v_154.a)().mark(function v_355() {
              var v_356, v_357, v_358, v_359;
              return Object(v_154.a)().wrap(function (arg_365) {
                for (;;) switch (arg_365.prev = arg_365.next) {
                  case 0:
                    if (!v_353.eventSaving) {
                      arg_365.next = 2;
                      break;
                    }
                    return arg_365.abrupt("return");
                  case 2:
                    if (v_353.eventDraft.name) {
                      arg_365.next = 5;
                      break;
                    }
                    return v_353.$message.warning(v_353.$t("customReport.runtimeEventNameRequired")), arg_365.abrupt("return");
                  case 5:
                    if (v_353.buildSchedule()) {
                      arg_365.next = 7;
                      break;
                    }
                    return arg_365.abrupt("return");
                  case 7:
                    if (v_353.eventFormats.length) {
                      arg_365.next = 10;
                      break;
                    }
                    return v_353.$message.warning(v_353.$t("customReport.runtimeOutputFormatRequired")), arg_365.abrupt("return");
                  case 10:
                    if ("fill" !== v_353.eventDraft.eventType || v_353.fillTargetPath && !/^(?:[a-z]:|[\\/])|(?:^|[\\/])\.\.(?:[\\/]|$)/i.test(v_353.fillTargetPath)) {
                      arg_365.next = 13;
                      break;
                    }
                    return v_353.$message.warning(v_353.$t("customReport.runtimeFillPathInvalid")), arg_365.abrupt("return");
                  case 13:
                    if (!("fill" === v_353.eventDraft.eventType && v_353.eventFormats.length > 1)) {
                      arg_365.next = 16;
                      break;
                    }
                    return v_353.$message.warning(v_353.$t("customReport.runtimeFillMultiFormat")), arg_365.abrupt("return");
                  case 16:
                    if (arg_365.prev = 16, (v_356 = v_353.eventDraft.config ? JSON.parse(v_353.eventDraft.config) : {}) && "object" === Object(v_152.a)(v_356) && !Array.isArray(v_356)) {
                      arg_365.next = 20;
                      break;
                    }
                    throw new Error();
                  case 20:
                    if (void 0 === v_356.parameters || v_356.parameters && "object" === Object(v_152.a)(v_356.parameters) && !Array.isArray(v_356.parameters)) {
                      arg_365.next = 22;
                      break;
                    }
                    throw new Error();
                  case 22:
                    arg_365.next = 28;
                    break;
                  case 24:
                    return arg_365.prev = 24, arg_365.t0 = arg_365.catch(16), v_353.$message.warning(v_353.$t("customReport.runtimeParamInvalid")), arg_365.abrupt("return");
                  case 28:
                    if (v_356.parameters ? v_356.parameters = Object(v_155.a)(Object(v_155.a)({}, v_356.parameters), {}, {
                      periodOffset: v_353.eventPeriodOffset
                    }) : v_356.periodOffset = v_353.eventPeriodOffset, "fill" === v_353.eventDraft.eventType && (v_356.fill = Object(v_155.a)(Object(v_155.a)({}, v_356.fill || {}), {}, {
                      targetPath: v_353.fillTargetPath
                    })), v_353.eventSaving = !0, arg_365.prev = 31, v_357 = Object(v_155.a)(Object(v_155.a)({}, v_353.eventDraft), {}, {
                      config: JSON.stringify(v_356),
                      templateUuid: v_353.templateUuid,
                      intervalSeconds: Number(v_353.eventDraft.intervalSeconds) || 0,
                      outputFormats: JSON.stringify(v_353.eventFormats)
                    }), !v_353.editingEvent) {
                      arg_365.next = 39;
                      break;
                    }
                    return arg_365.next = 36, Object(v_157.K)(v_353.eventDraft.uuid, v_357);
                  case 36:
                    arg_365.t1 = arg_365.sent, arg_365.next = 42;
                    break;
                  case 39:
                    return arg_365.next = 41, Object(v_157.c)(v_357);
                  case 41:
                    arg_365.t1 = arg_365.sent;
                  case 42:
                    if (v_358 = arg_365.t1, (v_359 = v_358 && v_358.data) && 0 === Number(v_359.code)) {
                      arg_365.next = 46;
                      break;
                    }
                    throw new Error(v_359 && v_359.error || v_353.$t("customReport.runtimeEventSaveFailed"));
                  case 46:
                    return v_353.eventVisible = !1, arg_365.next = 49, v_353.loadEvents();
                  case 49:
                    v_353.$emit("changed"), arg_365.next = 55;
                    break;
                  case 52:
                    arg_365.prev = 52, arg_365.t2 = arg_365.catch(31), v_353.$message.error(arg_365.t2.message || v_353.$t("customReport.runtimeEventSaveFailed"));
                  case 55:
                    return arg_365.prev = 55, v_353.eventSaving = !1, arg_365.finish(55);
                  case 58:
                  case "end":
                    return arg_365.stop();
                }
              }, v_355, null, [[16, 24], [31, 52, 55, 58]]);
            }))();
          },
          toggleEvent: function (arg_367) {
            var v_368 = this;
            return Object(v_156.a)(Object(v_154.a)().mark(function v_371() {
              var v_372, v_373, v_374;
              return Object(v_154.a)().wrap(function (arg_379) {
                for (;;) switch (arg_379.prev = arg_379.next) {
                  case 0:
                    if (arg_367 && !v_368.eventTogglingUuid) {
                      arg_379.next = 2;
                      break;
                    }
                    return arg_379.abrupt("return");
                  case 2:
                    return v_368.eventTogglingUuid = arg_367.uuid, arg_379.prev = 3, v_372 = Object(v_155.a)(Object(v_155.a)({}, arg_367), {}, {
                      enabled: !arg_367.enabled,
                      templateUuid: v_368.templateUuid
                    }), arg_379.next = 7, Object(v_157.K)(arg_367.uuid, v_372);
                  case 7:
                    if (v_373 = arg_379.sent, (v_374 = v_373 && v_373.data) && 0 === Number(v_374.code)) {
                      arg_379.next = 11;
                      break;
                    }
                    throw new Error(v_374 && v_374.error || v_368.$t("customReport.runtimeToggleFailed"));
                  case 11:
                    return arg_379.next = 13, v_368.loadEvents();
                  case 13:
                    v_368.$emit("changed"), v_368.$message.success(v_372.enabled ? v_368.$t("customReport.runtimeEventEnabled") : v_368.$t("customReport.runtimeEventDisabled")), arg_379.next = 20;
                    break;
                  case 17:
                    arg_379.prev = 17, arg_379.t0 = arg_379.catch(3), v_368.$message.error(arg_379.t0.message || v_368.$t("customReport.runtimeToggleFailed"));
                  case 20:
                    return arg_379.prev = 20, v_368.eventTogglingUuid = "", arg_379.finish(20);
                  case 23:
                  case "end":
                    return arg_379.stop();
                }
              }, v_371, null, [[3, 17, 20, 23]]);
            }))();
          },
          removeEvent: function (arg_381) {
            var v_382 = this;
            return Object(v_156.a)(Object(v_154.a)().mark(function v_385() {
              var v_386, v_387;
              return Object(v_154.a)().wrap(function (arg_391) {
                for (;;) switch (arg_391.prev = arg_391.next) {
                  case 0:
                    return arg_391.prev = 0, arg_391.next = 3, Object(v_157.g)(arg_381.uuid);
                  case 3:
                    if (v_386 = arg_391.sent, (v_387 = v_386 && v_386.data) && 0 === Number(v_387.code)) {
                      arg_391.next = 7;
                      break;
                    }
                    throw new Error(v_387 && v_387.error ? v_387.error : v_382.$t("customReport.runtimeEventDeleteFailed"));
                  case 7:
                    return arg_391.next = 9, v_382.loadEvents();
                  case 9:
                    v_382.$emit("changed"), arg_391.next = 15;
                    break;
                  case 12:
                    arg_391.prev = 12, arg_391.t0 = arg_391.catch(0), v_382.$message.error(arg_391.t0.message || v_382.$t("customReport.runtimeEventDeleteFailed"));
                  case 15:
                  case "end":
                    return arg_391.stop();
                }
              }, v_385, null, [[0, 12]]);
            }))();
          },
          retry: function (arg_393) {
            var v_394 = this;
            return Object(v_156.a)(Object(v_154.a)().mark(function v_397() {
              var v_398, v_399;
              return Object(v_154.a)().wrap(function (arg_403) {
                for (;;) switch (arg_403.prev = arg_403.next) {
                  case 0:
                    return arg_403.prev = 0, arg_403.next = 3, Object(v_157.F)(arg_393.uuid);
                  case 3:
                    if (v_398 = arg_403.sent, (v_399 = v_398 && v_398.data) && 0 === Number(v_399.code)) {
                      arg_403.next = 7;
                      break;
                    }
                    throw new Error(v_399 && v_399.error ? v_399.error : v_394.$t("customReport.runtimeRunRetryFailed"));
                  case 7:
                    return arg_403.next = 9, v_394.loadRuns();
                  case 9:
                    arg_403.next = 14;
                    break;
                  case 11:
                    arg_403.prev = 11, arg_403.t0 = arg_403.catch(0), v_394.$message.error(arg_403.t0.message || v_394.$t("customReport.runtimeRunRetryFailed"));
                  case 14:
                  case "end":
                    return arg_403.stop();
                }
              }, v_397, null, [[0, 11]]);
            }))();
          },
          download: function (arg_405) {
            var v_406 = this;
            return Object(v_156.a)(Object(v_154.a)().mark(function v_409() {
              var v_410, v_411, v_412, v_413, v_414, v_415;
              return Object(v_154.a)().wrap(function (arg_423) {
                for (;;) switch (arg_423.prev = arg_423.next) {
                  case 0:
                    return arg_423.prev = 0, arg_423.next = 3, Object(v_157.j)(arg_405.uuid);
                  case 3:
                    v_410 = arg_423.sent, v_411 = v_410.data instanceof Blob ? v_410.data : new Blob([v_410.data]), v_412 = window.URL.createObjectURL(v_411), (v_413 = document.createElement("a")).href = v_412, v_414 = v_406.templateName || v_406.templateUuid, v_415 = new Date().toISOString().replace(/[:.]/g, "-").slice(0, 19), v_413.download = "".concat(v_414, "_").concat(v_415, ".").concat(arg_405.outputFormat || "xlsx"), document.body.appendChild(v_413), v_413.click(), document.body.removeChild(v_413), window.setTimeout(function () {
                      return window.URL.revokeObjectURL(v_412);
                    }, 0), arg_423.next = 20;
                    break;
                  case 17:
                    arg_423.prev = 17, arg_423.t0 = arg_423.catch(0), v_406.$message.error(v_406.$t("customReport.runtimeRunDownloadFailed"));
                  case 20:
                  case "end":
                    return arg_423.stop();
                }
              }, v_409, null, [[0, 17]]);
            }))();
          },
          execute: function () {
            var v_425 = this;
            return Object(v_156.a)(Object(v_154.a)().mark(function v_427() {
              var v_428, v_429, v_430, v_431;
              return Object(v_154.a)().wrap(function (arg_437) {
                for (;;) switch (arg_437.prev = arg_437.next) {
                  case 0:
                    if (!v_425.executing) {
                      arg_437.next = 2;
                      break;
                    }
                    return arg_437.abrupt("return");
                  case 2:
                    if (v_428 = {}, !v_425.runParametersText) {
                      arg_437.next = 14;
                      break;
                    }
                    if (arg_437.prev = 4, (v_428 = JSON.parse(v_425.runParametersText)) && "object" === Object(v_152.a)(v_428) && !Array.isArray(v_428)) {
                      arg_437.next = 8;
                      break;
                    }
                    throw new Error();
                  case 8:
                    arg_437.next = 14;
                    break;
                  case 10:
                    return arg_437.prev = 10, arg_437.t0 = arg_437.catch(4), v_425.$message.warning(v_425.$t("customReport.runtimeParamInvalid")), arg_437.abrupt("return");
                  case 14:
                    arg_437.prev = 14, v_429 = Object(v_158.b)({}, v_425.runParameterDefinitions, Object(v_155.a)(Object(v_155.a)({}, v_425.runParameterValues), v_428)), arg_437.next = 23;
                    break;
                  case 18:
                    return arg_437.prev = 18, arg_437.t1 = arg_437.catch(14), v_425.$message.warning(arg_437.t1.message || v_425.$t("customReport.runtimeParamLoading")), v_425.runParameterVisible = !0, arg_437.abrupt("return");
                  case 23:
                    return v_425.executing = !0, arg_437.prev = 24, arg_437.next = 27, Object(v_157.k)(v_425.templateUuid, {
                      format: v_425.runFormat,
                      parameters: v_429
                    });
                  case 27:
                    if (v_430 = arg_437.sent, (v_431 = v_430 && v_430.data) && 0 === Number(v_431.code)) {
                      arg_437.next = 31;
                      break;
                    }
                    throw new Error(v_425.friendlyError(v_431 && v_431.error, v_425.$t("customReport.runtimeRunFailed")));
                  case 31:
                    v_425.$message.success(v_425.$t("customReport.runtimeRunGenerateSuccess")), arg_437.next = 37;
                    break;
                  case 34:
                    arg_437.prev = 34, arg_437.t2 = arg_437.catch(24), v_425.$message.error(v_425.friendlyError(arg_437.t2, v_425.$t("customReport.runtimeRunGenerateFailed")));
                  case 37:
                    return arg_437.prev = 37, v_425.executing = !1, v_425.runsPagination.current = 1, arg_437.next = 42, v_425.loadRuns();
                  case 42:
                    return arg_437.finish(37);
                  case 43:
                  case "end":
                    return arg_437.stop();
                }
              }, v_427, null, [[4, 10], [14, 18], [24, 34, 37, 43]]);
            }))();
          },
          saveRetention: function () {
            var v_439 = this;
            return Object(v_156.a)(Object(v_154.a)().mark(function v_441() {
              var v_442, v_443, v_444;
              return Object(v_154.a)().wrap(function (arg_449) {
                for (;;) switch (arg_449.prev = arg_449.next) {
                  case 0:
                    return v_439.retentionSaving = !0, arg_449.prev = 1, v_442 = Object(v_155.a)(Object(v_155.a)({}, v_439.retention), {}, {
                      archivePath: ""
                    }), arg_449.next = 5, Object(v_157.M)(v_442);
                  case 5:
                    if (v_443 = arg_449.sent, (v_444 = v_443 && v_443.data) && 0 === Number(v_444.code)) {
                      arg_449.next = 9;
                      break;
                    }
                    throw new Error(v_444 && v_444.error ? v_444.error : v_439.$t("customReport.runtimeRetentionSaveFailed"));
                  case 9:
                    v_439.$message.success(v_439.$t("customReport.runtimeRetentionSaveSuccess")), arg_449.next = 15;
                    break;
                  case 12:
                    arg_449.prev = 12, arg_449.t0 = arg_449.catch(1), v_439.$message.error(arg_449.t0.message || v_439.$t("customReport.runtimeRetentionSaveFailed"));
                  case 15:
                    return arg_449.prev = 15, v_439.retentionSaving = !1, arg_449.finish(15);
                  case 18:
                  case "end":
                    return arg_449.stop();
                }
              }, v_441, null, [[1, 12, 15, 18]]);
            }))();
          },
          runColor: function (arg_451) {
            return "success" === arg_451 ? "green" : "running" === arg_451 ? "blue" : "red";
          },
          runText: function (arg_453) {
            return "success" === arg_453 ? this.$t("customReport.runtimeRunStatusSuccess") : "running" === arg_453 ? this.$t("customReport.runtimeRunStatusRunning") : this.$t("customReport.runtimeRunStatusFailed");
          },
          friendlyError: function (arg_455, arg_456) {
            var v_457 = arg_455 && arg_455.message || arg_455 || "";
            if (/published version/i.test(v_457)) return this.$t("customReport.runtimeRunNotPublished");
            var v_458 = v_457.match(/more than the configured (\d+) detail rows/i);
            return v_458 ? this.$t("customReport.runtimeRunLimitExceeded", {
              limit: v_458[1]
            }) : v_457 || arg_456;
          },
          openJsonHelp: function (arg_463) {
            this.jsonHelpTarget = arg_463, this.jsonHelpVisible = !0;
          },
          parameterTypeText: function (arg_465) {
            var v_466 = String(arg_465 || "text").toLowerCase();
            return {
              text: this.$t("customReport.parameterTypeText"),
              number: this.$t("customReport.parameterTypeNumber"),
              boolean: this.$t("customReport.parameterTypeBoolean"),
              date: this.$t("customReport.parameterTypeDate"),
              datetime: this.$t("customReport.parameterTypeDatetime"),
              select: this.$t("customReport.parameterTypeSelect"),
              multiselect: this.$t("customReport.parameterTypeMultiselect")
            }[v_466] || this.$t("customReport.parameterTypeText");
          },
          parameterOptionsText: function (arg_469) {
            return arg_469.options.map(function (arg_471) {
              return arg_471 && "object" === Object(v_152.a)(arg_471) ? String(void 0 !== arg_471.label ? arg_471.label : arg_471.value) : String(arg_471);
            }).join("、");
          },
          parameterDefault: function (arg_473) {
            return void 0 !== arg_473.defaultValue ? arg_473.defaultValue : arg_473.default;
          },
          parameterExampleValue: function (arg_475) {
            var v_476 = String(arg_475.type || "text").toLowerCase(),
              v_477 = Array.isArray(arg_475.options) && arg_475.options.length ? arg_475.options[0] && "object" === Object(v_152.a)(arg_475.options[0]) ? arg_475.options[0].value : arg_475.options[0] : void 0,
              v_478 = this.parameterDefault(arg_475);
            return "number" === v_476 ? "number" == typeof v_478 ? v_478 : 100 : "boolean" === v_476 ? "boolean" != typeof v_478 || v_478 : "date" === v_476 ? "string" == typeof v_478 && v_478 ? v_478 : "2026-10-23" : "datetime" === v_476 ? "string" == typeof v_478 && v_478 ? v_478 : "2026-10-23 08:00:00" : "multiselect" === v_476 ? [void 0 !== v_477 ? v_477 : this.$t("customReport.parameterValueOptionOne")] : "select" === v_476 ? void 0 !== v_477 ? v_477 : "string" == typeof v_478 && v_478 ? v_478 : this.$t("customReport.parameterValueOptionOne") : "string" == typeof v_478 && v_478 ? v_478 : this.$t("customReport.parameterValueExample");
          }
        }
      },
      v_160 = v_159,
      v_161 = (arg_151("2675"), arg_151("2877")),
      v_162 = Object(v_161.a)(v_160, function () {
        var v_483 = this,
          v_484 = v_483._self._c;
        return v_484("a-modal", {
          attrs: {
            title: v_483.$t("customReport.runtimeTitle"),
            footer: null,
            width: "min(920px, calc(100vw - 24px))",
            "wrap-class-name": "custom-report-dialog"
          },
          model: {
            value: v_483.visible,
            callback: function (arg_487) {
              v_483.visible = arg_487;
            },
            expression: "visible"
          }
        }, [v_484("a-tabs", {
          attrs: {
            size: "small"
          },
          model: {
            value: v_483.activeTab,
            callback: function (arg_489) {
              v_483.activeTab = arg_489;
            },
            expression: "activeTab"
          }
        }, [v_484("a-tab-pane", {
          key: "events",
          attrs: {
            tab: v_483.$t("customReport.runtimeTabEvents")
          }
        }, [v_484("div", {
          staticClass: "panel-toolbar"
        }, [v_484("span", [v_483._v(v_483._s(v_483.$t("customReport.runtimeEventsHint")))]), v_484("a-button", {
          attrs: {
            type: "primary",
            icon: "plus"
          },
          on: {
            click: v_483.openEvent
          }
        }, [v_483._v(v_483._s(v_483.$t("customReport.runtimeNewEvent")))])], 1), v_484("a-alert", {
          staticClass: "runtime-mail-hint",
          attrs: {
            type: "info",
            "show-icon": "",
            message: v_483.$t("customReport.runtimeMailHint")
          }
        }), v_484("a-table", {
          attrs: {
            size: "small",
            "row-key": "uuid",
            columns: v_483.eventColumns,
            "data-source": v_483.events,
            loading: v_483.eventsLoading,
            pagination: {
              pageSize: 6
            }
          },
          scopedSlots: v_483._u([{
            key: "enabled",
            fn: function (arg_491, arg_492) {
              return [v_484("a-switch", {
                attrs: {
                  checked: arg_491,
                  size: "small",
                  disabled: v_483.eventTogglingUuid === arg_492.uuid
                },
                on: {
                  change: function (arg_495) {
                    return v_483.toggleEvent(arg_492);
                  }
                }
              })];
            }
          }, {
            key: "actions",
            fn: function (arg_497, arg_498) {
              return [v_484("span", {
                staticStyle: {
                  display: "inline-flex",
                  gap: "8px",
                  "align-items": "center"
                }
              }, [v_484("a-button", {
                attrs: {
                  type: "link",
                  icon: "edit"
                },
                on: {
                  click: function (arg_501) {
                    return v_483.editEvent(arg_498);
                  }
                }
              }, [v_483._v(v_483._s(v_483.$t("customReport.edit")))]), v_484("a-popconfirm", {
                attrs: {
                  title: v_483.$t("customReport.runtimeDeleteConfirm")
                },
                on: {
                  confirm: function (arg_503) {
                    return v_483.removeEvent(arg_498);
                  }
                }
              }, [v_484("a-button", {
                attrs: {
                  type: "link",
                  danger: "",
                  icon: "delete"
                }
              }, [v_483._v(v_483._s(v_483.$t("customReport.delete")))])], 1)], 1)];
            }
          }])
        })], 1), v_484("a-tab-pane", {
          key: "runs",
          attrs: {
            tab: v_483.$t("customReport.runtimeTabRuns")
          }
        }, [v_484("div", {
          staticClass: "panel-toolbar"
        }, [v_484("span", [v_483._v(v_483._s(v_483.$t("customReport.runtimeRunsCount", {
          total: v_483.runsPagination.total
        })))]), v_484("div", {
          staticClass: "panel-actions"
        }, [v_484("a-select", {
          staticStyle: {
            width: "95px"
          },
          model: {
            value: v_483.runFormat,
            callback: function (arg_505) {
              v_483.runFormat = arg_505;
            },
            expression: "runFormat"
          }
        }, v_483._l(v_483.supportedFormats, function (arg_507) {
          return v_484("a-select-option", {
            key: arg_507,
            attrs: {
              value: arg_507
            }
          }, [v_483._v(v_483._s(arg_507.toUpperCase()))]);
        }), 1), v_484("a-button", {
          attrs: {
            icon: "setting"
          },
          on: {
            click: function (arg_509) {
              v_483.runParameterVisible = !0;
            }
          }
        }, [v_483._v(v_483._s(v_483.$t("customReport.runtimeRunParams")))]), v_484("a-button", {
          attrs: {
            type: "primary",
            icon: "play-circle",
            loading: v_483.executing
          },
          on: {
            click: v_483.execute
          }
        }, [v_483._v(v_483._s(v_483.$t("customReport.runtimeExecute")))]), v_484("a-button", {
          attrs: {
            icon: "reload",
            loading: v_483.runsLoading
          },
          on: {
            click: v_483.loadRuns
          }
        }, [v_483._v(v_483._s(v_483.$t("customReport.runtimeRefresh")))])], 1)]), v_484("a-table", {
          attrs: {
            size: "small",
            "row-key": "uuid",
            columns: v_483.runColumns,
            "data-source": v_483.runs,
            loading: v_483.runsLoading,
            pagination: v_483.runsPagination
          },
          on: {
            change: v_483.changeRunsPage
          },
          scopedSlots: v_483._u([{
            key: "status",
            fn: function (arg_511) {
              return [v_484("a-tag", {
                attrs: {
                  color: v_483.runColor(arg_511)
                }
              }, [v_483._v(v_483._s(v_483.runText(arg_511)))])];
            }
          }, {
            key: "output",
            fn: function (arg_513, arg_514) {
              return [arg_514.outputPath ? v_484("a", {
                on: {
                  click: function (arg_517) {
                    return v_483.download(arg_514);
                  }
                }
              }, [v_483._v(v_483._s(v_483.$t("customReport.runtimeDownload")))]) : v_484("span", [v_483._v("-")])];
            }
          }, {
            key: "error",
            fn: function (arg_519) {
              return [v_484("a-tooltip", {
                attrs: {
                  title: arg_519 ? String(arg_519) : ""
                }
              }, [v_484("span", {
                staticClass: "run-error"
              }, [v_483._v(v_483._s(arg_519 ? this.friendlyError(arg_519, "-") : "-"))])])];
            }
          }, {
            key: "actions",
            fn: function (arg_521, arg_522) {
              return ["failed" === arg_522.status ? v_484("a-button", {
                attrs: {
                  type: "link",
                  icon: "reload"
                },
                on: {
                  click: function (arg_525) {
                    return v_483.retry(arg_522);
                  }
                }
              }, [v_483._v(v_483._s(v_483.$t("customReport.runtimeRetry")))]) : v_483._e()];
            }
          }])
        })], 1), v_484("a-tab-pane", {
          key: "retention",
          attrs: {
            tab: v_483.$t("customReport.runtimeTabRetention")
          }
        }, [v_484("div", {
          staticClass: "retention-form"
        }, [v_484("div", {
          staticClass: "retention-row"
        }, [v_484("div", {
          staticClass: "retention-field"
        }, [v_484("span", {
          staticClass: "retention-label"
        }, [v_483._v(v_483._s(v_483.$t("customReport.runtimeRetentionOutputDays")))]), v_484("a-input-number", {
          staticClass: "retention-day-input",
          attrs: {
            min: 1,
            max: 3650
          },
          model: {
            value: v_483.retention.outputDays,
            callback: function (arg_527) {
              v_483.$set(v_483.retention, "outputDays", arg_527);
            },
            expression: "retention.outputDays"
          }
        }), v_484("span", {
          staticClass: "retention-unit"
        }, [v_483._v(v_483._s(v_483.$t("customReport.runtimeDays")))])], 1), v_484("div", {
          staticClass: "retention-field"
        }, [v_484("span", {
          staticClass: "retention-label"
        }, [v_483._v(v_483._s(v_483.$t("customReport.runtimeRetentionRunDays")))]), v_484("a-input-number", {
          staticClass: "retention-day-input",
          attrs: {
            min: 1,
            max: 3650
          },
          model: {
            value: v_483.retention.runDays,
            callback: function (arg_529) {
              v_483.$set(v_483.retention, "runDays", arg_529);
            },
            expression: "retention.runDays"
          }
        }), v_484("span", {
          staticClass: "retention-unit"
        }, [v_483._v(v_483._s(v_483.$t("customReport.runtimeDays")))])], 1), v_484("div", {
          staticClass: "retention-field"
        }, [v_484("span", {
          staticClass: "retention-label"
        }, [v_483._v(v_483._s(v_483.$t("customReport.runtimeRetentionFillDays")))]), v_484("a-input-number", {
          staticClass: "retention-day-input",
          attrs: {
            min: 1,
            max: 3650
          },
          model: {
            value: v_483.retention.fillDays,
            callback: function (arg_531) {
              v_483.$set(v_483.retention, "fillDays", arg_531);
            },
            expression: "retention.fillDays"
          }
        }), v_484("span", {
          staticClass: "retention-unit"
        }, [v_483._v(v_483._s(v_483.$t("customReport.runtimeDays")))])], 1)]), v_484("div", {
          staticClass: "retention-row"
        }, [v_484("a-checkbox", {
          model: {
            value: v_483.retention.archiveEnabled,
            callback: function (arg_533) {
              v_483.$set(v_483.retention, "archiveEnabled", arg_533);
            },
            expression: "retention.archiveEnabled"
          }
        }, [v_483._v(v_483._s(v_483.$t("customReport.runtimeArchiveEnabled")))]), v_484("a-button", {
          attrs: {
            type: "primary",
            loading: v_483.retentionSaving
          },
          on: {
            click: v_483.saveRetention
          }
        }, [v_483._v(v_483._s(v_483.$t("customReport.runtimeSavePolicy")))])], 1)])])], 1), v_484("a-modal", {
          attrs: {
            title: v_483.$t("customReport.runtimeRunParams"),
            width: "min(520px, calc(100vw - 24px))",
            "wrap-class-name": "custom-report-dialog"
          },
          on: {
            ok: function (arg_535) {
              v_483.runParameterVisible = !1;
            }
          },
          model: {
            value: v_483.runParameterVisible,
            callback: function (arg_537) {
              v_483.runParameterVisible = arg_537;
            },
            expression: "runParameterVisible"
          }
        }, [v_484("a-form", {
          staticClass: "run-parameter-form",
          attrs: {
            layout: "vertical"
          }
        }, [v_483._l(v_483.runParameterDefinitions, function (arg_539) {
          return v_484("a-form-item", {
            key: arg_539.name,
            attrs: {
              label: arg_539.label || arg_539.name,
              required: arg_539.required
            }
          }, [Array.isArray(arg_539.options) && arg_539.options.length ? v_484("a-select", {
            attrs: {
              mode: "multiselect" === String(arg_539.type || "").toLowerCase() ? "multiple" : void 0,
              "allow-clear": ""
            },
            model: {
              value: v_483.runParameterValues[arg_539.name],
              callback: function (arg_541) {
                v_483.$set(v_483.runParameterValues, arg_539.name, arg_541);
              },
              expression: "runParameterValues[parameter.name]"
            }
          }, v_483._l(arg_539.options, function (arg_543) {
            return v_484("a-select-option", {
              key: String(void 0 !== arg_543.value ? arg_543.value : arg_543),
              attrs: {
                value: void 0 !== arg_543.value ? arg_543.value : arg_543
              }
            }, [v_483._v(v_483._s(void 0 !== arg_543.label ? arg_543.label : arg_543))]);
          }), 1) : "boolean" === String(arg_539.type || "").toLowerCase() ? v_484("a-switch", {
            model: {
              value: v_483.runParameterValues[arg_539.name],
              callback: function (arg_545) {
                v_483.$set(v_483.runParameterValues, arg_539.name, arg_545);
              },
              expression: "runParameterValues[parameter.name]"
            }
          }) : "number" === String(arg_539.type || "").toLowerCase() ? v_484("a-input-number", {
            staticStyle: {
              width: "100%"
            },
            model: {
              value: v_483.runParameterValues[arg_539.name],
              callback: function (arg_547) {
                v_483.$set(v_483.runParameterValues, arg_539.name, arg_547);
              },
              expression: "runParameterValues[parameter.name]"
            }
          }) : ["date", "datetime"].includes(String(arg_539.type || "").toLowerCase()) ? v_484("a-date-picker", {
            staticStyle: {
              width: "100%"
            },
            attrs: {
              "show-time": "datetime" === arg_539.type,
              "value-format": "datetime" === arg_539.type ? "YYYY-MM-DD HH:mm:ss" : "YYYY-MM-DD"
            },
            model: {
              value: v_483.runParameterValues[arg_539.name],
              callback: function (arg_549) {
                v_483.$set(v_483.runParameterValues, arg_539.name, arg_549);
              },
              expression: "runParameterValues[parameter.name]"
            }
          }) : v_484("a-input", {
            model: {
              value: v_483.runParameterValues[arg_539.name],
              callback: function (arg_551) {
                v_483.$set(v_483.runParameterValues, arg_539.name, arg_551);
              },
              expression: "runParameterValues[parameter.name]"
            }
          })], 1);
        }), v_484("a-form-item", [v_484("template", {
          slot: "label"
        }, [v_483._v(v_483._s(v_483.$t("customReport.runtimeAdvJson")) + " "), v_484("a-icon", {
          staticClass: "json-help-trigger",
          attrs: {
            type: "question-circle",
            title: v_483.$t("customReport.runtimeViewDetail")
          },
          on: {
            click: function (arg_553) {
              return v_483.openJsonHelp("run");
            }
          }
        })], 1), v_484("a-textarea", {
          attrs: {
            rows: 3,
            placeholder: v_483.$t("customReport.runtimeAdvJsonPlaceholder")
          },
          model: {
            value: v_483.runParametersText,
            callback: function (arg_555) {
              v_483.runParametersText = "string" == typeof arg_555 ? arg_555.trim() : arg_555;
            },
            expression: "runParametersText"
          }
        })], 2)], 2)], 1), v_484("a-modal", {
          attrs: {
            title: v_483.editingEvent ? v_483.$t("customReport.runtimeEditEvent") : v_483.$t("customReport.runtimeNewEvent"),
            "confirm-loading": v_483.eventSaving,
            width: "min(640px, calc(100vw - 32px))",
            "wrap-class-name": "custom-report-dialog"
          },
          on: {
            ok: v_483.saveEvent
          },
          model: {
            value: v_483.eventVisible,
            callback: function (arg_557) {
              v_483.eventVisible = arg_557;
            },
            expression: "eventVisible"
          }
        }, [v_484("a-form", {
          staticClass: "event-form",
          attrs: {
            layout: "vertical"
          }
        }, [v_484("a-row", {
          attrs: {
            gutter: 12
          }
        }, [v_484("a-col", {
          attrs: {
            span: 14
          }
        }, [v_484("a-form-item", {
          attrs: {
            label: v_483.$t("customReport.runtimeEventName"),
            required: ""
          }
        }, [v_484("a-input", {
          model: {
            value: v_483.eventDraft.name,
            callback: function (arg_559) {
              v_483.$set(v_483.eventDraft, "name", "string" == typeof arg_559 ? arg_559.trim() : arg_559);
            },
            expression: "eventDraft.name"
          }
        })], 1)], 1), v_484("a-col", {
          attrs: {
            span: 10
          }
        }, [v_484("a-form-item", {
          attrs: {
            label: v_483.$t("customReport.runtimeEventType")
          }
        }, [v_484("a-radio-group", {
          staticClass: "event-type-group",
          model: {
            value: v_483.eventDraft.eventType,
            callback: function (arg_561) {
              v_483.$set(v_483.eventDraft, "eventType", arg_561);
            },
            expression: "eventDraft.eventType"
          }
        }, [v_484("a-radio-button", {
          attrs: {
            value: "output"
          }
        }, [v_483._v(v_483._s(v_483.$t("customReport.runtimeEventTypeOutput")))]), v_484("a-radio-button", {
          attrs: {
            value: "fill"
          }
        }, [v_483._v(v_483._s(v_483.$t("customReport.runtimeEventTypeFill")))])], 1)], 1)], 1)], 1), v_484("a-row", {
          attrs: {
            gutter: 12
          }
        }, [v_484("a-col", {
          attrs: {
            span: 8
          }
        }, [v_484("a-form-item", {
          attrs: {
            label: v_483.$t("customReport.runtimeScheduleMode")
          }
        }, [v_484("a-select", {
          model: {
            value: v_483.scheduleMode,
            callback: function (arg_563) {
              v_483.scheduleMode = arg_563;
            },
            expression: "scheduleMode"
          }
        }, [v_484("a-select-option", {
          attrs: {
            value: "daily"
          }
        }, [v_483._v(v_483._s(v_483.$t("customReport.runtimeScheduleDaily")))]), v_484("a-select-option", {
          attrs: {
            value: "weekly"
          }
        }, [v_483._v(v_483._s(v_483.$t("customReport.runtimeScheduleWeekly")))]), v_484("a-select-option", {
          attrs: {
            value: "monthly"
          }
        }, [v_483._v(v_483._s(v_483.$t("customReport.runtimeScheduleMonthly")))]), v_484("a-select-option", {
          attrs: {
            value: "interval"
          }
        }, [v_483._v(v_483._s(v_483.$t("customReport.runtimeScheduleInterval")))]), v_484("a-select-option", {
          attrs: {
            value: "advanced"
          }
        }, [v_483._v(v_483._s(v_483.$t("customReport.runtimeScheduleAdvanced")))])], 1)], 1)], 1), v_484("a-col", {
          attrs: {
            span: 16
          }
        }, ["daily" === v_483.scheduleMode ? v_484("a-form-item", {
          attrs: {
            label: v_483.$t("customReport.runtimeScheduleTime")
          }
        }, [v_484("a-input", {
          attrs: {
            placeholder: "08:00"
          },
          model: {
            value: v_483.scheduleTime,
            callback: function (arg_565) {
              v_483.scheduleTime = "string" == typeof arg_565 ? arg_565.trim() : arg_565;
            },
            expression: "scheduleTime"
          }
        })], 1) : "weekly" === v_483.scheduleMode ? v_484("a-form-item", {
          attrs: {
            label: v_483.$t("customReport.runtimeScheduleTime")
          }
        }, [v_484("a-row", {
          attrs: {
            gutter: 8
          }
        }, [v_484("a-col", {
          attrs: {
            span: 13
          }
        }, [v_484("a-select", {
          attrs: {
            mode: "multiple",
            placeholder: v_483.$t("customReport.runtimeScheduleWeekdays")
          },
          model: {
            value: v_483.scheduleWeekdays,
            callback: function (arg_567) {
              v_483.scheduleWeekdays = arg_567;
            },
            expression: "scheduleWeekdays"
          }
        }, v_483._l(v_483.weekdayOptions, function (arg_569) {
          return v_484("a-select-option", {
            key: arg_569.value,
            attrs: {
              value: arg_569.value
            }
          }, [v_483._v(v_483._s(arg_569.label))]);
        }), 1)], 1), v_484("a-col", {
          attrs: {
            span: 11
          }
        }, [v_484("a-input", {
          attrs: {
            placeholder: "08:00"
          },
          model: {
            value: v_483.scheduleTime,
            callback: function (arg_571) {
              v_483.scheduleTime = "string" == typeof arg_571 ? arg_571.trim() : arg_571;
            },
            expression: "scheduleTime"
          }
        })], 1)], 1)], 1) : "monthly" === v_483.scheduleMode ? v_484("a-form-item", {
          attrs: {
            label: v_483.$t("customReport.runtimeScheduleTime")
          }
        }, [v_484("a-row", {
          attrs: {
            gutter: 8
          }
        }, [v_484("a-col", {
          attrs: {
            span: 11
          }
        }, [v_484("a-select", {
          attrs: {
            "show-search": "",
            "option-filter-prop": "children"
          },
          model: {
            value: v_483.scheduleMonthDay,
            callback: function (arg_573) {
              v_483.scheduleMonthDay = arg_573;
            },
            expression: "scheduleMonthDay"
          }
        }, v_483._l(31, function (arg_575) {
          return v_484("a-select-option", {
            key: arg_575,
            attrs: {
              value: arg_575
            }
          }, [v_483._v(v_483._s(v_483.$t("customReport.runtimeDay", {
            day: arg_575
          })))]);
        }), 1)], 1), v_484("a-col", {
          attrs: {
            span: 13
          }
        }, [v_484("a-input", {
          attrs: {
            placeholder: "08:00"
          },
          model: {
            value: v_483.scheduleTime,
            callback: function (arg_577) {
              v_483.scheduleTime = "string" == typeof arg_577 ? arg_577.trim() : arg_577;
            },
            expression: "scheduleTime"
          }
        })], 1)], 1)], 1) : "interval" === v_483.scheduleMode ? v_484("a-form-item", {
          attrs: {
            label: v_483.$t("customReport.runtimeIntervalSeconds")
          }
        }, [v_484("a-input-number", {
          staticStyle: {
            width: "100%"
          },
          attrs: {
            min: 1,
            max: 31536000
          },
          model: {
            value: v_483.eventDraft.intervalSeconds,
            callback: function (arg_579) {
              v_483.$set(v_483.eventDraft, "intervalSeconds", arg_579);
            },
            expression: "eventDraft.intervalSeconds"
          }
        })], 1) : v_484("a-form-item", {
          attrs: {
            label: v_483.$t("customReport.runtimeCronExpression")
          }
        }, [v_484("a-input", {
          attrs: {
            placeholder: v_483.$t("customReport.runtimeCronPlaceholder")
          },
          model: {
            value: v_483.eventDraft.cronExpression,
            callback: function (arg_581) {
              v_483.$set(v_483.eventDraft, "cronExpression", "string" == typeof arg_581 ? arg_581.trim() : arg_581);
            },
            expression: "eventDraft.cronExpression"
          }
        })], 1)], 1)], 1), v_484("div", {
          staticClass: "event-form-hint"
        }, [v_483._v(v_483._s(v_483.$t("customReport.runtimeScheduleHint")))]), v_484("a-row", {
          attrs: {
            gutter: 12
          }
        }, [v_484("a-col", {
          attrs: {
            span: 14
          }
        }, [v_484("a-form-item", {
          attrs: {
            label: v_483.$t("customReport.runtimeTimeZone")
          }
        }, [v_484("a-select", {
          attrs: {
            "show-search": "",
            "allow-clear": "",
            "option-filter-prop": "children",
            "dropdown-match-select-width": !1,
            placeholder: v_483.$t("customReport.runtimeTimeZonePlaceholder")
          },
          model: {
            value: v_483.eventDraft.timeZone,
            callback: function (arg_583) {
              v_483.$set(v_483.eventDraft, "timeZone", arg_583);
            },
            expression: "eventDraft.timeZone"
          }
        }, v_483._l(v_483.timeZoneOptions, function (arg_585) {
          return v_484("a-select-option", {
            key: arg_585.value,
            attrs: {
              value: arg_585.value
            }
          }, [v_483._v(v_483._s(arg_585.label))]);
        }), 1)], 1)], 1), v_484("a-col", {
          attrs: {
            span: 10
          }
        }, [v_484("a-form-item", {
          attrs: {
            label: v_483.$t("customReport.runtimePeriod")
          }
        }, [v_484("a-select", {
          attrs: {
            "dropdown-match-select-width": !1
          },
          model: {
            value: v_483.eventPeriodOffset,
            callback: function (arg_587) {
              v_483.eventPeriodOffset = arg_587;
            },
            expression: "eventPeriodOffset"
          }
        }, [v_484("a-select-option", {
          attrs: {
            value: 0
          }
        }, [v_483._v(v_483._s(v_483.$t("customReport.runtimePeriodCurrent")))]), v_484("a-select-option", {
          attrs: {
            value: -1
          }
        }, [v_483._v(v_483._s(v_483.$t("customReport.runtimePeriodPrevious")))]), [0, -1].includes(v_483.eventPeriodOffset) ? v_483._e() : v_484("a-select-option", {
          attrs: {
            value: v_483.eventPeriodOffset
          }
        }, [v_483._v(v_483._s(v_483.$t("customReport.runtimePeriodOffsetBy", {
          n: v_483.eventPeriodOffset
        })))])], 1)], 1)], 1)], 1), v_484("div", {
          staticClass: "event-form-hint"
        }, [v_483._v(v_483._s(v_483.$t("customReport.runtimePeriodHint")))]), v_484("a-form-item", {
          attrs: {
            label: v_483.$t("customReport.runtimeOutputFormat")
          }
        }, [v_484("a-select", {
          attrs: {
            mode: "multiple"
          },
          model: {
            value: v_483.eventFormats,
            callback: function (arg_589) {
              v_483.eventFormats = arg_589;
            },
            expression: "eventFormats"
          }
        }, [v_484("a-select-option", {
          attrs: {
            value: "xlsx"
          }
        }, [v_483._v("Excel")]), v_484("a-select-option", {
          attrs: {
            value: "csv"
          }
        }, [v_483._v("CSV")]), v_484("a-select-option", {
          attrs: {
            value: "json"
          }
        }, [v_483._v("JSON")]), v_484("a-select-option", {
          attrs: {
            value: "html"
          }
        }, [v_483._v("HTML")]), v_484("a-select-option", {
          attrs: {
            value: "pdf"
          }
        }, [v_483._v("PDF")])], 1)], 1), "output" === v_483.eventDraft.eventType ? v_484("a-form-item", {
          attrs: {
            label: v_483.$t("customReport.runtimeRecipients")
          }
        }, [v_484("a-input", {
          attrs: {
            placeholder: v_483.$t("customReport.runtimeRecipientsPlaceholder")
          },
          model: {
            value: v_483.eventDraft.recipients,
            callback: function (arg_591) {
              v_483.$set(v_483.eventDraft, "recipients", "string" == typeof arg_591 ? arg_591.trim() : arg_591);
            },
            expression: "eventDraft.recipients"
          }
        })], 1) : v_483._e(), "fill" === v_483.eventDraft.eventType ? v_484("a-form-item", {
          attrs: {
            label: v_483.$t("customReport.runtimeFillOutputFile"),
            required: ""
          }
        }, [v_484("a-input", {
          attrs: {
            placeholder: v_483.$t("customReport.runtimeFillOutputFileHint")
          },
          model: {
            value: v_483.fillTargetPath,
            callback: function (arg_593) {
              v_483.fillTargetPath = "string" == typeof arg_593 ? arg_593.trim() : arg_593;
            },
            expression: "fillTargetPath"
          }
        })], 1) : v_483._e(), v_484("a-form-item", [v_484("template", {
          slot: "label"
        }, [v_483._v(v_483._s(v_483.$t("customReport.runtimeEventConfigJson")) + " "), v_484("a-icon", {
          staticClass: "json-help-trigger",
          attrs: {
            type: "question-circle",
            title: v_483.$t("customReport.runtimeViewDetail")
          },
          on: {
            click: function (arg_595) {
              return v_483.openJsonHelp("event");
            }
          }
        })], 1), v_484("a-textarea", {
          attrs: {
            rows: 3,
            placeholder: v_483.$t("customReport.runtimeEventConfigPlaceholder")
          },
          model: {
            value: v_483.eventDraft.config,
            callback: function (arg_597) {
              v_483.$set(v_483.eventDraft, "config", "string" == typeof arg_597 ? arg_597.trim() : arg_597);
            },
            expression: "eventDraft.config"
          }
        })], 2), v_484("a-checkbox", {
          model: {
            value: v_483.eventDraft.enabled,
            callback: function (arg_599) {
              v_483.$set(v_483.eventDraft, "enabled", arg_599);
            },
            expression: "eventDraft.enabled"
          }
        }, [v_483._v(v_483._s(v_483.$t("customReport.runtimeEnable")))])], 1)], 1), v_484("a-modal", {
          attrs: {
            title: v_483.$t("event" === v_483.jsonHelpTarget ? "customReport.runtimeJsonHelpTitleEvent" : "customReport.runtimeJsonHelpTitleRun"),
            footer: null,
            width: "min(640px, calc(100vw - 32px))",
            "wrap-class-name": "custom-report-dialog"
          },
          model: {
            value: v_483.jsonHelpVisible,
            callback: function (arg_601) {
              v_483.jsonHelpVisible = arg_601;
            },
            expression: "jsonHelpVisible"
          }
        }, [v_484("div", {
          staticClass: "json-help-body"
        }, ["event" === v_483.jsonHelpTarget ? [v_484("h4", [v_483._v(v_483._s(v_483.$t("customReport.runtimeJsonPurpose")))]), v_484("p", [v_483._v(v_483._s(v_483.$t("customReport.runtimeJsonPurposeEvent")))]), v_484("h4", [v_483._v(v_483._s(v_483.$t("customReport.runtimeJsonFieldDesc")))]), v_484("ul", [v_484("li", [v_483._v(v_483._s(v_483.$t("customReport.runtimeJsonFieldDescEvent1")))]), v_484("li", [v_483._v(v_483._s(v_483.$t("customReport.runtimeJsonFieldDescEvent2")))]), v_484("li", [v_483._v(v_483._s(v_483.$t("customReport.runtimeJsonFieldDescEvent3")))])]), v_484("h4", [v_483._v(v_483._s(v_483.$t("customReport.runtimeJsonExample")))]), v_483.jsonHelpExampleText ? [v_484("p", [v_483._v(v_483._s(v_483.$t("customReport.runtimeJsonExampleEvent")))]), v_484("pre", [v_483._v(v_483._s(v_483.jsonHelpExampleText))])] : [v_484("p", [v_483._v(v_483._s(v_483.$t("customReport.runtimeJsonNoParamsEvent")))])]] : [v_484("h4", [v_483._v(v_483._s(v_483.$t("customReport.runtimeJsonPurpose")))]), v_484("p", [v_483._v(v_483._s(v_483.$t("customReport.runtimeJsonPurposeRun")))]), v_484("h4", [v_483._v(v_483._s(v_483.$t("customReport.runtimeJsonPriority")))]), v_484("p", [v_483._v(v_483._s(v_483.$t("customReport.runtimeJsonPriorityDesc")))]), v_484("h4", [v_483._v(v_483._s(v_483.$t("customReport.runtimeJsonFieldDesc")))]), v_484("ul", [v_484("li", [v_483._v(v_483._s(v_483.$t("customReport.runtimeJsonFieldDescRun1")))]), v_484("li", [v_483._v(v_483._s(v_483.$t("customReport.runtimeJsonFieldDescRun2")))])]), v_484("h4", [v_483._v(v_483._s(v_483.$t("customReport.runtimeJsonExample")))]), v_483.jsonHelpExampleText ? [v_484("p", [v_483._v(v_483._s(v_483.$t("customReport.runtimeJsonExampleRun")))]), v_484("pre", [v_483._v(v_483._s(v_483.jsonHelpExampleText))])] : [v_484("p", [v_483._v(v_483._s(v_483.$t("customReport.runtimeJsonNoParamsRun")))]), v_484("pre", [v_483._v("{ \"periodOffset\": -1 }")])]], v_484("h4", [v_483._v(v_483._s(v_483.$t("customReport.runtimeJsonParamDetail")))]), v_484("div", {
          staticClass: "json-help-params"
        }, [v_484("div", {
          staticClass: "json-help-param"
        }, [v_484("div", {
          staticClass: "json-help-param-head"
        }, [v_484("b", [v_483._v(v_483._s(v_483.$t("customReport.runtimeJsonPeriodOffset")))]), v_484("span", {
          staticClass: "json-help-param-name"
        }, [v_483._v("periodOffset")]), v_484("a-tag", {
          staticClass: "json-help-param-tag",
          attrs: {
            color: "cyan"
          }
        }, [v_483._v(v_483._s(v_483.$t("customReport.runtimeJsonBuiltin")))])], 1), v_484("div", {
          staticClass: "json-help-param-desc"
        }, [v_483._v(v_483._s(v_483.$t("customReport.runtimeJsonPeriodOffsetDesc")))])]), v_483._l(v_483.runParameterDefinitions, function (arg_603) {
          return v_484("div", {
            key: arg_603.name,
            staticClass: "json-help-param"
          }, [v_484("div", {
            staticClass: "json-help-param-head"
          }, [v_484("b", [v_483._v(v_483._s(arg_603.label || arg_603.name))]), v_484("span", {
            staticClass: "json-help-param-name"
          }, [v_483._v(v_483._s(arg_603.name))]), arg_603.required ? v_484("a-tag", {
            staticClass: "json-help-param-tag",
            attrs: {
              color: "red"
            }
          }, [v_483._v(v_483._s(v_483.$t("customReport.runtimeRequired")))]) : v_483._e()], 1), v_484("div", {
            staticClass: "json-help-param-desc"
          }, [v_483._v(v_483._s(v_483.$t("customReport.runtimeJsonType")) + v_483._s(v_483.parameterTypeText(arg_603.type))), Array.isArray(arg_603.options) && arg_603.options.length ? [v_483._v("；" + v_483._s(v_483.$t("customReport.runtimeJsonOptions")) + v_483._s(v_483.parameterOptionsText(arg_603)))] : v_483._e(), void 0 !== v_483.parameterDefault(arg_603) && "" !== v_483.parameterDefault(arg_603) ? [v_483._v("；" + v_483._s(v_483.$t("customReport.runtimeJsonDefault")) + v_483._s(v_483.parameterDefault(arg_603)))] : v_483._e()], 2)]);
        })], 2), v_483.runParameterDefinitions.length ? v_483._e() : v_484("p", [v_483._v(v_483._s(v_483.$t("customReport.runtimeJsonNoCustomParams")))])], 2)])], 1);
      }, [], !1, null, "616412b6", null);
    arg_150.a = v_162.exports;
  },
  "81fe": function (arg_605, arg_606, arg_607) {},
  b6fc: function (arg_611, arg_612, arg_613) {
    'use strict';

    arg_613("b0c0"), arg_613("498a");
    var v_614 = arg_613("5530"),
      v_615 = arg_613("c7eb"),
      v_616 = arg_613("1da1"),
      v_617 = (arg_613("d9e2"), arg_613("99af"), arg_613("7db0"), arg_613("a9e3"), arg_613("d3b7"), arg_613("0643"), arg_613("fffc"), arg_613("41b1")),
      v_618 = (arg_613("8ea8"), {
        name: "CustomReportDataSourceManager",
        data: function () {
          return {
            visible: !1,
            formVisible: !1,
            loading: !1,
            saving: !1,
            testing: !1,
            sources: [],
            drivers: [],
            draft: {
              name: "",
              driver: "mysql",
              version: "2",
              host: "",
              port: "",
              database: "",
              schema: "",
              username: "",
              password: "",
              filePath: "",
              enabled: !0
            },
            editingUuid: "",
            testState: "",
            testMessage: ""
          };
        },
        computed: {
          columns: function () {
            return [{
              title: this.$t("customReport.dataSourceName"),
              dataIndex: "name",
              key: "name"
            }, {
              title: this.$t("customReport.dataSourceType"),
              dataIndex: "driver",
              key: "driver",
              scopedSlots: {
                customRender: "driver"
              },
              width: 120
            }, {
              title: this.$t("customReport.dataSourceEndpoint"),
              key: "endpoint",
              scopedSlots: {
                customRender: "endpoint"
              }
            }, {
              title: this.$t("customReport.dataSourceStatus"),
              dataIndex: "enabled",
              key: "enabled",
              scopedSlots: {
                customRender: "enabled"
              },
              width: 90
            }, {
              title: this.$t("customReport.operation"),
              key: "actions",
              scopedSlots: {
                customRender: "actions"
              },
              width: 145
            }];
          }
        },
        methods: {
          open: function () {
            var v_631 = this;
            return Object(v_616.a)(Object(v_615.a)().mark(function v_633() {
              return Object(v_615.a)().wrap(function (arg_635) {
                for (;;) switch (arg_635.prev = arg_635.next) {
                  case 0:
                    return v_631.visible = !0, arg_635.next = 3, v_631.load();
                  case 3:
                  case "end":
                    return arg_635.stop();
                }
              }, v_633);
            }))();
          },
          close: function () {
            this.visible = !1, this.formVisible = !1;
          },
          load: function () {
            var v_637 = this;
            return Object(v_616.a)(Object(v_615.a)().mark(function v_639() {
              var v_640, v_641;
              return Object(v_615.a)().wrap(function (arg_645) {
                for (;;) switch (arg_645.prev = arg_645.next) {
                  case 0:
                    return v_637.loading = !0, arg_645.prev = 1, arg_645.next = 4, Object(v_617.u)();
                  case 4:
                    if (v_640 = arg_645.sent, (v_641 = v_640 && v_640.data) && 0 === Number(v_641.code)) {
                      arg_645.next = 8;
                      break;
                    }
                    throw new Error(v_641 && v_641.error ? v_641.error : v_637.$t("customReport.operationFailed"));
                  case 8:
                    v_637.sources = Array.isArray(v_641.sources) ? v_641.sources : [], v_637.drivers = Array.isArray(v_641.drivers) ? v_641.drivers : [], arg_645.next = 15;
                    break;
                  case 12:
                    arg_645.prev = 12, arg_645.t0 = arg_645.catch(1), v_637.$message.error(arg_645.t0.message || v_637.$t("customReport.operationFailed"));
                  case 15:
                    return arg_645.prev = 15, v_637.loading = !1, arg_645.finish(15);
                  case 18:
                  case "end":
                    return arg_645.stop();
                }
              }, v_639, null, [[1, 12, 15, 18]]);
            }))();
          },
          openCreate: function () {
            this.editingUuid = "", this.draft = {
              name: "",
              driver: "mysql",
              version: "2",
              host: "",
              port: "",
              database: "",
              schema: "",
              username: "",
              password: "",
              filePath: "",
              enabled: !0
            }, this.resetTest(), this.formVisible = !0;
          },
          openEdit: function (arg_647) {
            this.editingUuid = arg_647.uuid, this.draft = Object(v_614.a)(Object(v_614.a)(Object(v_614.a)({}, {
              name: "",
              driver: "mysql",
              version: "2",
              host: "",
              port: "",
              database: "",
              schema: "",
              username: "",
              password: "",
              filePath: "",
              enabled: !0
            }), arg_647), {}, {
              password: ""
            }), this.resetTest(), this.formVisible = !0;
          },
          changeDriver: function () {
            this.resetTest();
          },
          resetTest: function () {
            this.testState = "", this.testMessage = "";
          },
          resetDraft: function () {
            this.formVisible = !1, this.draft = {
              name: "",
              driver: "mysql",
              version: "2",
              host: "",
              port: "",
              database: "",
              schema: "",
              username: "",
              password: "",
              filePath: "",
              enabled: !0
            }, this.editingUuid = "", this.resetTest();
          },
          payload: function () {
            return Object(v_614.a)(Object(v_614.a)({}, this.draft), {}, {
              uuid: this.editingUuid
            });
          },
          defaultPort: function (arg_649, arg_650) {
            return "influxdb" === arg_649 ? "3" === arg_650 ? "8181" : "8086" : {
              mysql: "3306",
              postgres: "5432",
              sqlserver: "1433",
              clickhouse: "9000",
              taos: "6041"
            }[arg_649] || "";
          },
          validate: function () {
            if (!this.draft.name) return this.$t("customReport.dataSourceNameRequired");
            if ("sqlite" === this.draft.driver) {
              if (!this.draft.filePath) return this.$t("customReport.dataSourceFilePathRequired");
            } else {
              if ("influxdb" === this.draft.driver) {
                if (!this.draft.host || !this.draft.database || "3" !== this.draft.version && !this.draft.schema || !this.draft.password && !this.editingUuid) return this.$t("customReport.dataSourceInfluxRequired");
              } else {
                if (!this.draft.host || !this.draft.database) return this.$t("customReport.dataSourceHostDbRequired");
              }
            }
            return "";
          },
          testConnection: function () {
            var v_653 = this;
            return Object(v_616.a)(Object(v_615.a)().mark(function v_655() {
              var v_656, v_657, v_658;
              return Object(v_615.a)().wrap(function (arg_663) {
                for (;;) switch (arg_663.prev = arg_663.next) {
                  case 0:
                    if (!(v_656 = v_653.validate())) {
                      arg_663.next = 4;
                      break;
                    }
                    return v_653.$message.warning(v_656), arg_663.abrupt("return");
                  case 4:
                    return v_653.testing = !0, v_653.resetTest(), arg_663.prev = 6, arg_663.next = 9, Object(v_617.H)(v_653.payload());
                  case 9:
                    if (v_657 = arg_663.sent, (v_658 = v_657 && v_657.data) && 0 === Number(v_658.code)) {
                      arg_663.next = 13;
                      break;
                    }
                    throw new Error(v_658 && v_658.error ? v_658.error : v_653.$t("customReport.dataSourceTestFailed"));
                  case 13:
                    v_653.testState = "success", v_653.testMessage = v_653.$t("customReport.dataSourceTestSuccess"), arg_663.next = 21;
                    break;
                  case 17:
                    arg_663.prev = 17, arg_663.t0 = arg_663.catch(6), v_653.testState = "error", v_653.testMessage = arg_663.t0.message || v_653.$t("customReport.dataSourceTestFailed");
                  case 21:
                    return arg_663.prev = 21, v_653.testing = !1, arg_663.finish(21);
                  case 24:
                  case "end":
                    return arg_663.stop();
                }
              }, v_655, null, [[6, 17, 21, 24]]);
            }))();
          },
          save: function () {
            var v_665 = this;
            return Object(v_616.a)(Object(v_615.a)().mark(function v_667() {
              var v_668, v_669, v_670, v_671;
              return Object(v_615.a)().wrap(function (arg_677) {
                for (;;) switch (arg_677.prev = arg_677.next) {
                  case 0:
                    if (!(v_668 = v_665.validate())) {
                      arg_677.next = 4;
                      break;
                    }
                    return v_665.$message.warning(v_668), arg_677.abrupt("return");
                  case 4:
                    if (v_665.saving = !0, arg_677.prev = 5, v_669 = v_665.payload(), !v_665.editingUuid) {
                      arg_677.next = 13;
                      break;
                    }
                    return arg_677.next = 10, Object(v_617.J)(v_665.editingUuid, v_669);
                  case 10:
                    arg_677.t0 = arg_677.sent, arg_677.next = 16;
                    break;
                  case 13:
                    return arg_677.next = 15, Object(v_617.b)(v_669);
                  case 15:
                    arg_677.t0 = arg_677.sent;
                  case 16:
                    if (v_670 = arg_677.t0, (v_671 = v_670 && v_670.data) && 0 === Number(v_671.code)) {
                      arg_677.next = 20;
                      break;
                    }
                    throw new Error(v_671 && v_671.error ? v_671.error : v_665.$t("customReport.operationFailed"));
                  case 20:
                    return v_665.$message.success(v_665.$t("customReport.dataSourceSaved")), v_665.resetDraft(), arg_677.next = 24, v_665.load();
                  case 24:
                    v_665.$emit("changed"), arg_677.next = 30;
                    break;
                  case 27:
                    arg_677.prev = 27, arg_677.t1 = arg_677.catch(5), v_665.$message.error(arg_677.t1.message || v_665.$t("customReport.operationFailed"));
                  case 30:
                    return arg_677.prev = 30, v_665.saving = !1, arg_677.finish(30);
                  case 33:
                  case "end":
                    return arg_677.stop();
                }
              }, v_667, null, [[5, 27, 30, 33]]);
            }))();
          },
          remove: function (arg_679) {
            var v_680 = this;
            return Object(v_616.a)(Object(v_615.a)().mark(function v_683() {
              var v_684, v_685;
              return Object(v_615.a)().wrap(function (arg_689) {
                for (;;) switch (arg_689.prev = arg_689.next) {
                  case 0:
                    return arg_689.prev = 0, arg_689.next = 3, Object(v_617.f)(arg_679.uuid);
                  case 3:
                    if (v_684 = arg_689.sent, (v_685 = v_684 && v_684.data) && 0 === Number(v_685.code)) {
                      arg_689.next = 7;
                      break;
                    }
                    throw new Error(v_685 && v_685.error ? v_685.error : v_680.$t("customReport.operationFailed"));
                  case 7:
                    return v_680.$message.success(v_680.$t("customReport.dataSourceDeleted")), arg_689.next = 10, v_680.load();
                  case 10:
                    v_680.$emit("changed"), arg_689.next = 16;
                    break;
                  case 13:
                    arg_689.prev = 13, arg_689.t0 = arg_689.catch(0), v_680.$message.error(arg_689.t0.message || v_680.$t("customReport.operationFailed"));
                  case 16:
                  case "end":
                    return arg_689.stop();
                }
              }, v_683, null, [[0, 13]]);
            }))();
          },
          driverLabel: function (arg_691) {
            var v_692 = this.drivers.find(function (arg_695) {
              return arg_695.value === arg_691;
            });
            return v_692 ? v_692.label : arg_691;
          },
          endpoint: function (arg_697) {
            if ("sqlite" === arg_697.driver) return arg_697.filePath || "-";
            var v_698 = "".concat(arg_697.host || "-").concat(arg_697.port ? ":".concat(arg_697.port) : "");
            return "influxdb" === arg_697.driver ? "".concat(v_698, " / ").concat(arg_697.schema || "-", " / ").concat(arg_697.database || "-") : "".concat(v_698, " / ").concat(arg_697.database || "-");
          }
        }
      }),
      v_619 = (arg_613("2578"), arg_613("2877")),
      v_620 = Object(v_619.a)(v_618, function () {
        var v_701 = this,
          v_702 = v_701._self._c;
        return v_702("div", [v_702("a-modal", {
          attrs: {
            title: v_701.$t("customReport.dataSourceManager"),
            footer: null,
            width: "min(820px, calc(100vw - 32px))",
            "wrap-class-name": "custom-report-dialog"
          },
          on: {
            cancel: v_701.close
          },
          model: {
            value: v_701.visible,
            callback: function (arg_705) {
              v_701.visible = arg_705;
            },
            expression: "visible"
          }
        }, [v_702("div", {
          staticClass: "source-manager-toolbar"
        }, [v_702("span", [v_701._v(v_701._s(v_701.$t("customReport.dataSourceDesc")))]), v_702("a-button", {
          attrs: {
            type: "primary",
            icon: "plus"
          },
          on: {
            click: v_701.openCreate
          }
        }, [v_701._v(v_701._s(v_701.$t("customReport.dataSourceNew")))])], 1), v_702("a-table", {
          attrs: {
            size: "small",
            "row-key": "uuid",
            columns: v_701.columns,
            "data-source": v_701.sources,
            loading: v_701.loading,
            pagination: {
              pageSize: 6
            }
          },
          scopedSlots: v_701._u([{
            key: "driver",
            fn: function (arg_707) {
              return [v_701._v(v_701._s(v_701.driverLabel(arg_707)))];
            }
          }, {
            key: "endpoint",
            fn: function (arg_709, arg_710) {
              return [v_702("span", [v_701._v(v_701._s(v_701.endpoint(arg_710)))])];
            }
          }, {
            key: "enabled",
            fn: function (arg_713) {
              return [v_702("a-tag", {
                attrs: {
                  color: arg_713 ? "green" : "default"
                }
              }, [v_701._v(v_701._s(arg_713 ? v_701.$t("customReport.dataSourceEnabled") : v_701.$t("customReport.dataSourceDisabled")))])];
            }
          }, {
            key: "actions",
            fn: function (arg_715, arg_716) {
              return [v_702("a-button", {
                attrs: {
                  type: "link",
                  icon: "edit"
                },
                on: {
                  click: function (arg_719) {
                    return v_701.openEdit(arg_716);
                  }
                }
              }, [v_701._v(v_701._s(v_701.$t("customReport.edit")))]), v_702("a-popconfirm", {
                attrs: {
                  title: v_701.$t("customReport.dataSourceDeleteConfirm", {
                    name: arg_716.name
                  })
                },
                on: {
                  confirm: function (arg_721) {
                    return v_701.remove(arg_716);
                  }
                }
              }, [v_702("a-button", {
                attrs: {
                  type: "link",
                  danger: "",
                  icon: "delete"
                }
              }, [v_701._v(v_701._s(v_701.$t("customReport.delete")))])], 1)];
            }
          }])
        }, [v_702("template", {
          slot: "emptyText"
        }, [v_702("a-empty", {
          attrs: {
            description: v_701.$t("customReport.dataSourceEmpty")
          }
        })], 1)], 2)], 1), v_702("a-modal", {
          attrs: {
            title: v_701.editingUuid ? v_701.$t("customReport.dataSourceEdit") : v_701.$t("customReport.dataSourceNew"),
            "confirm-loading": v_701.saving,
            width: "min(680px, calc(100vw - 32px))",
            "wrap-class-name": "custom-report-dialog"
          },
          on: {
            ok: v_701.save,
            cancel: v_701.resetDraft
          },
          model: {
            value: v_701.formVisible,
            callback: function (arg_723) {
              v_701.formVisible = arg_723;
            },
            expression: "formVisible"
          }
        }, [v_702("a-form", {
          staticClass: "source-form",
          attrs: {
            layout: "vertical"
          }
        }, [v_702("div", {
          staticClass: "source-form-grid"
        }, [v_702("a-form-item", {
          attrs: {
            label: v_701.$t("customReport.dataSourceName"),
            required: ""
          }
        }, [v_702("a-input", {
          attrs: {
            placeholder: v_701.$t("customReport.dataSourceNamePlaceholder")
          },
          model: {
            value: v_701.draft.name,
            callback: function (arg_725) {
              v_701.$set(v_701.draft, "name", "string" == typeof arg_725 ? arg_725.trim() : arg_725);
            },
            expression: "draft.name"
          }
        })], 1), v_702("a-form-item", {
          attrs: {
            label: v_701.$t("customReport.dataSourceType"),
            required: ""
          }
        }, [v_702("a-select", {
          on: {
            change: v_701.changeDriver
          },
          model: {
            value: v_701.draft.driver,
            callback: function (arg_727) {
              v_701.$set(v_701.draft, "driver", arg_727);
            },
            expression: "draft.driver"
          }
        }, v_701._l(v_701.drivers, function (arg_729) {
          return v_702("a-select-option", {
            key: arg_729.value,
            attrs: {
              value: arg_729.value
            }
          }, [v_701._v(" " + v_701._s(arg_729.label) + " ")]);
        }), 1)], 1)], 1), "sqlite" === v_701.draft.driver ? [v_702("a-form-item", {
          attrs: {
            label: v_701.$t("customReport.dataSourceFilePath"),
            required: ""
          }
        }, [v_702("a-input", {
          attrs: {
            placeholder: v_701.$t("customReport.dataSourceFilePathPlaceholder")
          },
          model: {
            value: v_701.draft.filePath,
            callback: function (arg_731) {
              v_701.$set(v_701.draft, "filePath", "string" == typeof arg_731 ? arg_731.trim() : arg_731);
            },
            expression: "draft.filePath"
          }
        })], 1)] : "influxdb" === v_701.draft.driver ? [v_702("a-form-item", {
          attrs: {
            label: "InfluxDB version"
          }
        }, [v_702("a-select", {
          model: {
            value: v_701.draft.version,
            callback: function (arg_733) {
              v_701.$set(v_701.draft, "version", arg_733);
            },
            expression: "draft.version"
          }
        }, [v_702("a-select-option", {
          attrs: {
            value: "2"
          }
        }, [v_701._v("InfluxDB 2.x (Flux)")]), v_702("a-select-option", {
          attrs: {
            value: "3"
          }
        }, [v_701._v("InfluxDB 3.x (InfluxQL)")])], 1)], 1), v_702("div", {
          staticClass: "source-form-grid"
        }, [v_702("a-form-item", {
          attrs: {
            label: v_701.$t("customReport.dataSourceHost"),
            required: ""
          }
        }, [v_702("a-input", {
          attrs: {
            placeholder: v_701.$t("customReport.dataSourceHostPlaceholder")
          },
          model: {
            value: v_701.draft.host,
            callback: function (arg_735) {
              v_701.$set(v_701.draft, "host", "string" == typeof arg_735 ? arg_735.trim() : arg_735);
            },
            expression: "draft.host"
          }
        })], 1), v_702("a-form-item", {
          attrs: {
            label: v_701.$t("customReport.dataSourcePort")
          }
        }, [v_702("a-input", {
          attrs: {
            placeholder: v_701.defaultPort(v_701.draft.driver, v_701.draft.version)
          },
          model: {
            value: v_701.draft.port,
            callback: function (arg_737) {
              v_701.$set(v_701.draft, "port", "string" == typeof arg_737 ? arg_737.trim() : arg_737);
            },
            expression: "draft.port"
          }
        })], 1)], 1), v_702("div", {
          staticClass: "source-form-grid"
        }, [v_702("a-form-item", {
          attrs: {
            label: "3" === v_701.draft.version ? "Database" : v_701.$t("customReport.dataSourceBucket"),
            required: ""
          }
        }, [v_702("a-input", {
          model: {
            value: v_701.draft.database,
            callback: function (arg_739) {
              v_701.$set(v_701.draft, "database", "string" == typeof arg_739 ? arg_739.trim() : arg_739);
            },
            expression: "draft.database"
          }
        })], 1), "3" !== v_701.draft.version ? v_702("a-form-item", {
          attrs: {
            label: v_701.$t("customReport.dataSourceOrg"),
            required: ""
          }
        }, [v_702("a-input", {
          model: {
            value: v_701.draft.schema,
            callback: function (arg_741) {
              v_701.$set(v_701.draft, "schema", "string" == typeof arg_741 ? arg_741.trim() : arg_741);
            },
            expression: "draft.schema"
          }
        })], 1) : v_701._e()], 1), v_702("a-form-item", {
          attrs: {
            label: v_701.$t("customReport.dataSourceToken"),
            required: ""
          }
        }, [v_702("a-input-password", {
          attrs: {
            placeholder: v_701.editingUuid ? v_701.$t("customReport.dataSourcePasswordKeep") : v_701.$t("customReport.dataSourceTokenPlaceholder")
          },
          model: {
            value: v_701.draft.password,
            callback: function (arg_743) {
              v_701.$set(v_701.draft, "password", arg_743);
            },
            expression: "draft.password"
          }
        })], 1)] : [v_702("div", {
          staticClass: "source-form-grid source-form-grid-3"
        }, [v_702("a-form-item", {
          attrs: {
            label: v_701.$t("customReport.dataSourceHost"),
            required: ""
          }
        }, [v_702("a-input", {
          attrs: {
            placeholder: v_701.$t("customReport.dataSourceHostPlaceholderDB")
          },
          model: {
            value: v_701.draft.host,
            callback: function (arg_745) {
              v_701.$set(v_701.draft, "host", "string" == typeof arg_745 ? arg_745.trim() : arg_745);
            },
            expression: "draft.host"
          }
        })], 1), v_702("a-form-item", {
          attrs: {
            label: "taos" === v_701.draft.driver ? v_701.$t("customReport.dataSourceWsPort") : v_701.$t("customReport.dataSourcePort")
          }
        }, [v_702("a-input", {
          attrs: {
            placeholder: v_701.defaultPort(v_701.draft.driver)
          },
          model: {
            value: v_701.draft.port,
            callback: function (arg_747) {
              v_701.$set(v_701.draft, "port", "string" == typeof arg_747 ? arg_747.trim() : arg_747);
            },
            expression: "draft.port"
          }
        })], 1), v_702("a-form-item", {
          attrs: {
            label: v_701.$t("customReport.dataSourceDatabase"),
            required: ""
          }
        }, [v_702("a-input", {
          model: {
            value: v_701.draft.database,
            callback: function (arg_749) {
              v_701.$set(v_701.draft, "database", "string" == typeof arg_749 ? arg_749.trim() : arg_749);
            },
            expression: "draft.database"
          }
        })], 1)], 1), v_702("div", {
          staticClass: "source-form-grid",
          class: {
            "source-form-grid-3": "clickhouse" !== v_701.draft.driver
          }
        }, ["clickhouse" !== v_701.draft.driver ? v_702("a-form-item", {
          attrs: {
            label: v_701.$t("customReport.dataSourceSchema")
          }
        }, [v_702("a-input", {
          model: {
            value: v_701.draft.schema,
            callback: function (arg_751) {
              v_701.$set(v_701.draft, "schema", "string" == typeof arg_751 ? arg_751.trim() : arg_751);
            },
            expression: "draft.schema"
          }
        })], 1) : v_701._e(), v_702("a-form-item", {
          attrs: {
            label: v_701.$t("customReport.dataSourceUsername")
          }
        }, [v_702("a-input", {
          model: {
            value: v_701.draft.username,
            callback: function (arg_753) {
              v_701.$set(v_701.draft, "username", "string" == typeof arg_753 ? arg_753.trim() : arg_753);
            },
            expression: "draft.username"
          }
        })], 1), v_702("a-form-item", {
          attrs: {
            label: v_701.$t("customReport.dataSourcePassword")
          }
        }, [v_702("a-input-password", {
          attrs: {
            placeholder: v_701.editingUuid ? v_701.$t("customReport.dataSourcePasswordKeep") : ""
          },
          model: {
            value: v_701.draft.password,
            callback: function (arg_755) {
              v_701.$set(v_701.draft, "password", arg_755);
            },
            expression: "draft.password"
          }
        })], 1)], 1)], v_702("a-checkbox", {
          model: {
            value: v_701.draft.enabled,
            callback: function (arg_757) {
              v_701.$set(v_701.draft, "enabled", arg_757);
            },
            expression: "draft.enabled"
          }
        }, [v_701._v(v_701._s(v_701.$t("customReport.dataSourceEnable")))])], 2), v_702("div", {
          staticClass: "source-form-footer"
        }, [v_702("span", {
          class: "success" === v_701.testState ? "test-success" : "test-error"
        }, [v_701._v(v_701._s(v_701.testMessage))]), v_702("a-button", {
          attrs: {
            icon: "api",
            loading: v_701.testing
          },
          on: {
            click: v_701.testConnection
          }
        }, [v_701._v(v_701._s(v_701.$t("customReport.dataSourceTestConnection")))])], 1)], 1)], 1);
      }, [], !1, null, "4edf2fca", null);
    arg_612.a = v_620.exports;
  }
}]);