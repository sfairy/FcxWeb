(window.webpackJsonp = window.webpackJsonp || []).push([["chunk-2c16622c"], {
  3982: function (arg_1, arg_2, arg_3) {
    'use strict';

    arg_3("a5aa");
  },
  "75d7": function (arg_7, arg_8, arg_9) {
    'use strict';

    arg_9.r(arg_8), arg_9("99af"), arg_9("caad"), arg_9("14d9"), arg_9("b0c0");
    var v_10 = arg_9("ade3"),
      v_11 = arg_9("c7eb"),
      v_12 = arg_9("1da1"),
      v_13 = arg_9("2909"),
      v_14 = arg_9("5530"),
      v_15 = arg_9("53ca"),
      v_16 = (arg_9("a4d3"), arg_9("e01a"), arg_9("d9e2"), arg_9("4de4"), arg_9("7db0"), arg_9("a630"), arg_9("a15b"), arg_9("d81d"), arg_9("13d5"), arg_9("4e82"), arg_9("e9c4"), arg_9("a9e3"), arg_9("f00c"), arg_9("b64b"), arg_9("d3b7"), arg_9("ac1f"), arg_9("6062"), arg_9("1e70"), arg_9("79a4"), arg_9("c1a1"), arg_9("8b00"), arg_9("a4e7"), arg_9("1e5a"), arg_9("72c3"), arg_9("3ca3"), arg_9("5319"), arg_9("1276"), arg_9("2ca0"), arg_9("498a"), arg_9("18a5"), arg_9("cc71"), arg_9("0643"), arg_9("2382"), arg_9("fffc"), arg_9("4e3e"), arg_9("a573"), arg_9("9d4a"), arg_9("159b"), arg_9("ddb0"), arg_9("2b3d"), arg_9("bf19"), arg_9("9861"), arg_9("88a7"), arg_9("271a"), arg_9("5494"), arg_9("8f16")),
      v_17 = arg_9("913d"),
      v_18 = (arg_9("8ea8"), arg_9("41b1")),
      v_19 = arg_9("1f00"),
      v_20 = arg_9("45d4"),
      v_21 = arg_9("2a66"),
      v_22 = arg_9("18df");
    arg_9("2e97");
    function v_23(arg_65) {
      return String(null == arg_65 ? "" : arg_65).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;").replace(/'/g, "&#39;");
    }
    function v_24(arg_67) {
      var v_68 = arg_67 && "object" === Object(v_15.a)(arg_67) ? arg_67.rgb : arg_67;
      return "string" == typeof v_68 ? v_68 : "";
    }
    var v_25 = {
        A2: 420,
        A3: 297,
        A4: 210,
        A5: 148,
        A6: 105,
        Letter: 216
      },
      v_26 = {
        A2: 594,
        A3: 420,
        A4: 297,
        A5: 210,
        A6: 148,
        Letter: 279
      };
    function v_27(arg_71) {
      var v_72 = arg_71 && arg_71.columnData ? arg_71.columnData : {},
        v_73 = -1;
      return Object.keys(arg_71 && arg_71.cellData ? arg_71.cellData : {}).forEach(function (arg_77) {
        Object.keys(arg_71.cellData[arg_77] || {}).forEach(function (arg_79) {
          v_73 = Math.max(v_73, Number(arg_79));
        });
      }), Object.keys(v_72).forEach(function (arg_81) {
        v_73 = Math.max(v_73, Number(arg_81));
      }), (Array.isArray(arg_71 && arg_71.mergeData) ? arg_71.mergeData : []).forEach(function (arg_83) {
        v_73 = Math.max(v_73, Number(arg_83.endColumn));
      }), v_73 < 0 ? [] : Array.from({
        length: v_73 + 1
      }, function (arg_85, arg_86) {
        return Math.max(Number((v_72[arg_86] || v_72[String(arg_86)] || {}).w || arg_71 && arg_71.defaultColumnWidth || 120), 48);
      });
    }
    function v_28(arg_89, arg_90) {
      return function (arg_93, arg_94) {
        if (!arg_94) return {};
        if ("object" === Object(v_15.a)(arg_94)) return arg_94;
        var v_95 = arg_93.styles || {};
        return Array.isArray(v_95) ? v_95[Number(arg_94)] || {} : v_95[arg_94] || v_95[String(arg_94)] || v_95[Number(arg_94)] || {};
      }(arg_89, arg_90);
    }
    function v_29(arg_99, arg_100, arg_101, arg_102) {
      var v_103 = Object(v_14.a)(Object(v_14.a)(Object(v_14.a)({}, v_28(arg_99, arg_102)), v_28(arg_99, arg_101)), v_28(arg_99, arg_100)),
        v_104 = [],
        v_105 = v_103.ff || v_103.eastAsiaFontFamily,
        v_106 = v_24(v_103.cl),
        v_107 = v_24(v_103.bg),
        v_108 = {
          1: "left",
          2: "center",
          3: "right"
        }[v_103.ht],
        v_109 = {
          1: "top",
          2: "middle",
          3: "bottom"
        }[v_103.vt];
      v_105 && v_104.push("font-family:".concat(v_23(v_105))), v_103.fs && v_104.push("font-size:".concat(Number(v_103.fs), "pt")), 1 === v_103.bl && v_104.push("font-weight:700"), 1 === v_103.it && v_104.push("font-style:italic"), v_106 && v_104.push("color:".concat(v_23(v_106))), v_107 && v_104.push("background-color:".concat(v_23(v_107))), v_108 && v_104.push("text-align:".concat(v_108)), v_109 && v_104.push("vertical-align:".concat(v_109)), 3 === v_103.tb && v_104.push("white-space:normal;word-break:break-word"), v_103.ul && 1 === v_103.ul.s && v_104.push("text-decoration:underline"), v_103.st && 1 === v_103.st.s && v_104.push("text-decoration:line-through");
      var v_110 = {
        t: "top",
        r: "right",
        b: "bottom",
        l: "left"
      };
      return Object.keys(v_110).forEach(function (arg_123) {
        var v_124 = v_103.bd && v_103.bd[arg_123];
        if (v_124 && v_124.s) {
          var v_125 = v_24(v_124.cl) || "#d9dfe8";
          v_104.push("border-".concat(v_110[arg_123], ":1px solid ").concat(v_23(v_125)));
        }
      }), v_104.join(";");
    }
    function v_30(arg_129) {
      return arg_129 ? Object.prototype.hasOwnProperty.call(arg_129, "v") && null !== arg_129.v && void 0 !== arg_129.v ? "object" === Object(v_15.a)(arg_129.v) ? JSON.stringify(arg_129.v) : String(arg_129.v) : arg_129.p && arg_129.p.body && "string" == typeof arg_129.p.body.dataStream ? arg_129.p.body.dataStream.replace(/\r\n$/, "") : arg_129.f || "" : "";
    }
    function v_31(arg_131, arg_132, arg_133, arg_134, arg_135, arg_136) {
      var v_137 = arguments.length > 6 && void 0 !== arguments[6] && arguments[6];
      if (!arg_132 || arg_132.freeform) {
        if (!arg_132) return "left:0;top:0;width:".concat(arg_135, "px;height:").concat(arg_136, "px");
        var v_138 = Math.max(Number(arg_131.rowHeader && arg_131.rowHeader.width) || 46, 0),
          v_139 = Math.max(Number(arg_131.columnHeader && arg_131.columnHeader.height) || 20, 0),
          v_140 = Number(arg_132.left) - v_138,
          v_141 = Number(arg_132.top) - v_139,
          v_142 = Number(arg_132.width) || arg_135,
          v_143 = Number(arg_132.height) || arg_136;
        return "left:".concat(v_140, "px;top:").concat(v_141, "px;width:").concat(v_142, "px;height:").concat(v_143, "px");
      }
      var v_144 = arg_131.rowData || {},
        v_145 = arg_131.columnData || {},
        v_146 = Math.max(Number(arg_132.row) || 0, 0),
        v_147 = Math.max(Number(arg_133) || 0, 0);
      !v_137 && v_146 > v_147 && (v_146 += Math.max((Number(arg_134) || 1) - 1, 0));
      for (var v_148 = Math.max(Number(arg_132.column) || 0, 0), v_149 = Math.max(Number(arg_132.rowSpan) || 1, 1), v_150 = Math.max(Number(arg_132.columnSpan) || 1, 1), v_151 = function (arg_195) {
          var v_196 = v_144[arg_195] || v_144[String(arg_195)] || {};
          return 1 === Number(v_196.hd) ? 0 : Math.max(Number(v_196.h || arg_131.defaultRowHeight) || 28, 1);
        }, v_152 = function (arg_199) {
          return Math.max(Number((v_145[arg_199] || {}).w || arg_131.defaultColumnWidth) || 120, 1);
        }, v_153 = 0, v_154 = 0, v_155 = 0, v_156 = 0, v_157 = 0; v_157 < v_146; v_157 += 1) v_153 += v_151(v_157);
      for (var v_158 = 0; v_158 < v_149; v_158 += 1) v_155 += v_151(v_146 + v_158);
      for (var v_159 = 0; v_159 < v_148; v_159 += 1) v_154 += v_152(v_159);
      for (var v_160 = 0; v_160 < v_150; v_160 += 1) v_156 += v_152(v_148 + v_160);
      var v_161 = Number(arg_132.width) || v_156 || arg_135,
        v_162 = Number(arg_132.height) || v_155 || arg_136;
      return "left:".concat(v_154, "px;top:").concat(v_153, "px;width:").concat(v_161, "px;height:").concat(v_162, "px");
    }
    var v_32 = {
        name: "CustomReportPreview",
        components: {
          ReportQueryControls: v_16.a,
          CustomReportExternalControls: v_17.a
        },
        data: function () {
          return {
            report: {},
            schema: {},
            fieldCatalog: [],
            rawRows: [],
            rows: [],
            dataset: "history",
            loading: !1,
            exporting: !1,
            runtimeEditing: !1,
            savingLayout: !1,
            refreshTimer: null,
            univerPreviewEditor: null,
            univerReady: !1,
            previewGeneration: 0,
            reportLoaded: !1,
            reportLoadingPromise: null,
            reportLoadGeneration: 0,
            dataGeneration: 0,
            viewActive: !0,
            loadedReportKey: "",
            dataLoaded: !1,
            queryError: "",
            queryTruncated: !1,
            sourceRows: 0,
            resultSignature: "",
            runtimeWorkbook: null,
            runtimeLayoutSnapshot: null,
            runtimeLayoutBaseline: "",
            showQueryModal: !1,
            queryDialogSnapshot: null,
            query: {
              deviceUuids: [],
              dataUuids: [],
              range: "last24h",
              limit: 200,
              groupBy: "none",
              aggregate: "none",
              aggregateField: "dataValue",
              sampleIntervalSeconds: 0
            },
            parameters: {}
          };
        },
        computed: {
          queryDirty: function () {
            return this.dataLoaded && this.resultSignature !== JSON.stringify([this.query, this.parameters]);
          },
          canOutput: function () {
            return this.dataLoaded && !this.loading && !this.queryError && !this.queryDirty && !this.exporting;
          },
          queryStatus: function () {
            if (this.loading) return this.$t("customReport.previewQuerying");
            if (this.queryError) return this.$t("customReport.previewQueryFailed");
            if (!this.dataLoaded) return this.$t("customReport.previewNotQueried");
            var v_201 = this.queryTruncated ? this.$t("customReport.previewLoadedPartial") : this.$t("customReport.previewLoadedComplete"),
              v_202 = "".concat(v_201, "：").concat(this.rows.length, " ").concat(this.$t("customReport.previewRows"));
            return this.sourceRows > this.rows.length && (v_202 += "，".concat(this.$t("customReport.previewFromSource"), " ").concat(this.sourceRows, " ").concat(this.$t("customReport.previewRecords"))), v_202;
          },
          numericFields: function () {
            return this.fields.filter(function (arg_205) {
              return ["number", "numeric", "integer", "float"].includes(String(arg_205.type).toLowerCase());
            });
          },
          parameterDefinitions: function () {
            var v_207 = this,
              v_208 = this.schema.parameters || this.schema.parameterDefinitions || [];
            return Array.isArray(v_208) ? v_208.filter(function (arg_211) {
              return arg_211 && arg_211.name;
            }).map(function (arg_213) {
              return Object(v_14.a)(Object(v_14.a)({}, arg_213), {}, {
                options: v_207.normaliseParameterOptions(arg_213.options)
              });
            }) : v_208 && "object" === Object(v_15.a)(v_208) ? Object.keys(v_208).map(function (arg_215) {
              var v_216 = v_208[arg_215];
              return v_216 && "object" === Object(v_15.a)(v_216) && !Array.isArray(v_216) ? Object(v_14.a)(Object(v_14.a)({}, v_216), {}, {
                name: arg_215,
                options: v_207.normaliseParameterOptions(v_216.options)
              }) : {
                name: arg_215,
                label: arg_215,
                default: v_216,
                options: []
              };
            }) : [];
          },
          fields: function () {
            return Array.isArray(this.schema.datasetFields) ? this.schema.datasetFields : this.fieldCatalog.length ? this.fieldCatalog : this.schema.bindings && this.schema.bindings.fields || [];
          },
          isBandSchema: function () {
            return Number(this.schema.version) >= 2 && !(!this.schema.bands || !this.schema.bands.detail);
          },
          isUniverSchema: function () {
            return "univer" === this.schema.editor && !!this.schema.workbook;
          },
          publishedMode: function () {
            return "published" === this.$route.query.mode;
          },
          layoutDirty: function () {
            if (!this.runtimeLayoutSnapshot || !this.runtimeLayoutBaseline) return !1;
            try {
              return JSON.stringify(this.runtimeLayoutSnapshot) !== this.runtimeLayoutBaseline;
            } catch (v_219) {
              return !0;
            }
          },
          isExternalDataset: function () {
            return String(this.dataset || "").startsWith("external:");
          },
          header: function () {
            return Object(v_14.a)(Object(v_14.a)({}, {
              title: "",
              subtitle: ""
            }), this.schema.bands && this.schema.bands.pageHeader || {});
          },
          footer: function () {
            return Object(v_14.a)(Object(v_14.a)({}, {
              text: ""
            }), this.schema.bands && this.schema.bands.pageFooter || {});
          },
          detailColumns: function () {
            return this.isBandSchema && ((this.schema.bands || {}).detail || {}).columns || [];
          },
          staticCells: function () {
            return (this.schema.cells || []).filter(function (arg_221) {
              return "field" !== arg_221.type;
            });
          },
          sheetStyle: function () {
            var v_223 = this.schema.page || {};
            return {
              gridTemplateColumns: "repeat(".concat(v_223.columns || 12, ", ").concat(v_223.colWidth || 120, "px)"),
              gridTemplateRows: "repeat(".concat(v_223.rows || 22, ", ").concat(v_223.rowHeight || 28, "px)")
            };
          },
          legacyColumns: function () {
            return (this.schema.cells || []).filter(function (arg_225) {
              return "field" === arg_225.type && arg_225.field;
            }).sort(function (arg_227, arg_228) {
              return arg_227.col - arg_228.col;
            }).map(function (arg_231) {
              return {
                title: arg_231.field,
                dataIndex: arg_231.field,
                key: "".concat(arg_231.field, "-").concat(arg_231.col)
              };
            });
          },
          univerPreview: function () {
            return this.isUniverSchema ? Object(v_19.a)(this.runtimeSchema(), this.rows) : {
              rows: [],
              columnCount: 0
            };
          },
          exportMatrix: function () {
            var v_233 = this;
            return this.isUniverSchema ? Object(v_19.b)(this.runtimeSchema(), this.rows) : this.isBandSchema ? [[this.header.title || this.report.name || ""], this.detailColumns.map(function (arg_235) {
              return arg_235.label || arg_235.field;
            })].concat(Object(v_13.a)(this.rows.map(function (arg_237) {
              return v_233.detailColumns.map(function (arg_239) {
                return arg_237[arg_239.field];
              });
            }))) : [[this.report.name || ""], this.legacyColumns.map(function (arg_241) {
              return arg_241.title;
            })].concat(Object(v_13.a)(this.rows.map(function (arg_243) {
              return v_233.legacyColumns.map(function (arg_245) {
                return arg_243[arg_245.dataIndex];
              });
            })));
          }
        },
        mounted: function () {
          this.loadReport();
        },
        activated: function () {
          this.reportLoaded && this.loadReport();
        },
        watch: {
          "$route.params.uuid": function () {
            this.loadReport();
          },
          "$route.query.mode": function () {
            this.loadReport();
          }
        },
        beforeDestroy: function () {
          this.reportLoadGeneration += 1, this.dataGeneration += 1, this.clearRefreshTimer(), this.destroyUniverPreview();
        },
        methods: {
          loadReport: function () {
            var v_247 = this;
            return Object(v_12.a)(Object(v_11.a)().mark(function v_249() {
              var v_250, v_251;
              return Object(v_11.a)().wrap(function (arg_255) {
                for (;;) switch (arg_255.prev = arg_255.next) {
                  case 0:
                    return v_250 = v_247.reportLoadGeneration + 1, v_247.reportLoadGeneration = v_250, v_247.dataGeneration += 1, v_247.loading = !1, v_247.clearRefreshTimer(), v_247.runtimeEditing = !1, v_247.runtimeWorkbook = null, v_247.runtimeLayoutSnapshot = null, v_247.runtimeLayoutBaseline = "", v_247.showQueryModal = !1, v_247.queryDialogSnapshot = null, v_251 = Object(v_12.a)(Object(v_11.a)().mark(function v_257() {
                      var v_258, v_259, v_260, v_261, v_262;
                      return Object(v_11.a)().wrap(function (arg_269) {
                        for (;;) switch (arg_269.prev = arg_269.next) {
                          case 0:
                            return v_247.reportLoaded = !1, v_247.dataLoaded = !1, v_247.queryError = "", v_247.queryTruncated = !1, v_247.sourceRows = 0, v_247.resultSignature = "", v_247.rawRows = [], v_247.rows = [], v_247.destroyUniverPreview(), arg_269.next = 11, Object(v_18.l)(v_247.$route.params.uuid);
                          case 11:
                            if (v_258 = arg_269.sent, v_250 === v_247.reportLoadGeneration) {
                              arg_269.next = 14;
                              break;
                            }
                            return arg_269.abrupt("return");
                          case 14:
                            v_247.report = v_258.data && v_258.data.data ? v_258.data.data : {};
                            try {
                              v_247.schema = JSON.parse(v_247.report.schema || "{}");
                            } catch (v_271) {
                              v_247.schema = {};
                            }
                            if ("published" !== v_247.$route.query.mode) {
                              arg_269.next = 26;
                              break;
                            }
                            return arg_269.next = 19, Object(v_18.p)(v_247.report.uuid);
                          case 19:
                            if (v_259 = arg_269.sent, v_250 === v_247.reportLoadGeneration) {
                              arg_269.next = 22;
                              break;
                            }
                            return arg_269.abrupt("return");
                          case 22:
                            if ((v_260 = v_259 && v_259.data) && 0 === Number(v_260.code) && v_260.data) {
                              arg_269.next = 25;
                              break;
                            }
                            throw new Error(v_247.$t("customReport.previewVersionReadFailed"));
                          case 25:
                            v_247.schema = "string" == typeof v_260.data.schema ? JSON.parse(v_260.data.schema) : v_260.data.schema;
                          case 26:
                            return v_247.savedWorkbookSnapshot = "", v_261 = v_247.schema.datasetOptions || {}, v_247.dataset = v_247.schema.dataset || "history", v_247.initialiseParameters(v_261), v_247.query = Object(v_14.a)(Object(v_14.a)(Object(v_14.a)({}, v_247.query), v_261), {}, {
                              deviceUuids: v_261.deviceUuids || v_261.deviceUuidsText || [],
                              dataUuids: v_261.dataUuids || v_261.dataUuidsText || [],
                              range: v_261.range || "last24h",
                              limit: Number(v_261.limit) || 200
                            }), delete v_247.query.deviceUuidsText, delete v_247.query.dataUuidsText, arg_269.prev = 33, arg_269.next = 36, Object(v_18.m)(v_247.dataset, {
                              table: v_247.query.externalTable
                            });
                          case 36:
                            v_262 = arg_269.sent, v_247.fieldCatalog = v_262.data && Array.isArray(v_262.data.fields) ? v_262.data.fields : [], arg_269.next = 43;
                            break;
                          case 40:
                            arg_269.prev = 40, arg_269.t0 = arg_269.catch(33), v_247.fieldCatalog = [];
                          case 43:
                            if (v_250 === v_247.reportLoadGeneration) {
                              arg_269.next = 45;
                              break;
                            }
                            return arg_269.abrupt("return");
                          case 45:
                            return arg_269.next = 47, v_247.loadData();
                          case 47:
                            if (v_250 === v_247.reportLoadGeneration) {
                              arg_269.next = 49;
                              break;
                            }
                            return arg_269.abrupt("return");
                          case 49:
                            v_247.scheduleRefresh(), v_247.reportLoaded = !0;
                          case 51:
                          case "end":
                            return arg_269.stop();
                        }
                      }, v_257, null, [[33, 40]]);
                    }))(), v_247.reportLoadingPromise = v_251, arg_255.prev = 13, arg_255.next = 16, v_251;
                  case 16:
                    arg_255.next = 21;
                    break;
                  case 18:
                    arg_255.prev = 18, arg_255.t0 = arg_255.catch(13), v_247.$message.error(v_247.$t("customReport.previewLoadFailed"));
                  case 21:
                    return arg_255.prev = 21, v_247.reportLoadingPromise === v_251 && (v_247.reportLoadingPromise = null), arg_255.finish(21);
                  case 24:
                  case "end":
                    return arg_255.stop();
                }
              }, v_249, null, [[13, 18, 21, 24]]);
            }))();
          },
          normaliseParameterOptions: function (arg_273) {
            return Array.isArray(arg_273) ? arg_273.map(function (arg_275) {
              return arg_275 && "object" === Object(v_15.a)(arg_275) ? arg_275 : {
                value: arg_275,
                label: arg_275
              };
            }) : [];
          },
          initialiseParameters: function () {
            var v_277 = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {},
              v_278 = {};
            this.parameterDefinitions.forEach(function (arg_281) {
              var v_282 = void 0 !== v_277[arg_281.name] ? v_277[arg_281.name] : void 0 !== arg_281.defaultValue ? arg_281.defaultValue : void 0 !== arg_281.default ? arg_281.default : arg_281.value;
              "multiselect" === String(arg_281.type || "").toLowerCase() && "string" == typeof v_282 ? v_278[arg_281.name] = v_282.split(/[,，\n]/).map(function (arg_285) {
                return arg_285.trim();
              }).filter(Boolean) : v_278[arg_281.name] = void 0 === v_282 ? "boolean" !== String(arg_281.type || "").toLowerCase() && "" : v_282;
            }), this.parameters = v_278;
          },
          parameterizedQuery: function () {
            var v_287 = this;
            return Object.keys(this.parameters || {}).reduce(function (arg_289, arg_290) {
              var v_291 = v_287.parameters[arg_290];
              return null == v_291 || "" === v_291 ? arg_289 : Object(v_14.a)(Object(v_14.a)({}, arg_289), {}, Object(v_10.a)({}, arg_290, v_291));
            }, Object(v_14.a)({}, this.query));
          },
          openQueryDialog: function () {
            this.queryDialogSnapshot = {
              query: JSON.parse(JSON.stringify(this.query)),
              parameters: JSON.parse(JSON.stringify(this.parameters))
            }, this.showQueryModal = !0;
          },
          cancelQueryDialog: function () {
            this.loading && (this.dataGeneration += 1, this.loading = !1), this.queryDialogSnapshot && (this.query = this.queryDialogSnapshot.query, this.parameters = this.queryDialogSnapshot.parameters), this.queryDialogSnapshot = null, this.showQueryModal = !1;
          },
          applyQueryDialog: function () {
            var v_295 = this;
            return Object(v_12.a)(Object(v_11.a)().mark(function v_297() {
              var v_298;
              return Object(v_11.a)().wrap(function (arg_301) {
                for (;;) switch (arg_301.prev = arg_301.next) {
                  case 0:
                    return v_298 = v_295.queryDialogSnapshot, arg_301.next = 3, v_295.loadData();
                  case 3:
                    if (arg_301.t0 = arg_301.sent, !arg_301.t0) {
                      arg_301.next = 6;
                      break;
                    }
                    arg_301.t0 = v_295.queryDialogSnapshot === v_298;
                  case 6:
                    if (!arg_301.t0) {
                      arg_301.next = 9;
                      break;
                    }
                    v_295.queryDialogSnapshot = null, v_295.showQueryModal = !1;
                  case 9:
                  case "end":
                    return arg_301.stop();
                }
              }, v_297);
            }))();
          },
          destroyUniverPreview: function () {
            this.previewGeneration += 1, this.univerPreviewEditor && (this.univerPreviewEditor.destroy(), this.univerPreviewEditor = null), this.univerReady = !1;
          },
          mountUniverPreview: function () {
            var v_303 = this;
            return Object(v_12.a)(Object(v_11.a)().mark(function v_305() {
              var v_306, v_307, v_308, v_309;
              return Object(v_11.a)().wrap(function (arg_315) {
                for (;;) switch (arg_315.prev = arg_315.next) {
                  case 0:
                    if (v_303.isUniverSchema) {
                      arg_315.next = 2;
                      break;
                    }
                    return arg_315.abrupt("return");
                  case 2:
                    return arg_315.next = 4, v_303.$nextTick();
                  case 4:
                    if (v_303.$refs.univerPreviewContainer) {
                      arg_315.next = 6;
                      break;
                    }
                    return arg_315.abrupt("return");
                  case 6:
                    return v_306 = v_303.previewGeneration + 1, v_303.previewGeneration = v_306, v_303.univerPreviewEditor && (v_303.univerPreviewEditor.destroy(), v_303.univerPreviewEditor = null), v_303.univerReady = !1, v_303.$refs.univerPreviewContainer.innerHTML = "", arg_315.prev = 11, arg_315.next = 14, Promise.all([arg_9.e("vendor"), arg_9.e("chunk-2d0c0e80"), arg_9.e("chunk-2d2293e8")]).then(arg_9.bind(null, "447a"));
                  case 14:
                    return v_307 = arg_315.sent, v_308 = v_307.createReportPreview, arg_315.next = 18, v_308(v_303.$refs.univerPreviewContainer, v_303.runtimeLayoutSnapshot || v_303.runtimeWorkbook ? Object(v_14.a)(Object(v_14.a)(Object(v_14.a)({}, v_303.schema), v_303.runtimeLayoutSnapshot || {}), {}, {
                      workbook: v_303.runtimeWorkbook || v_303.runtimeLayoutSnapshot && v_303.runtimeLayoutSnapshot.workbook || v_303.schema.workbook,
                      previewExpanded: !0
                    }) : v_303.schema, v_303.rows, {
                      overlayContainer: v_303.$refs.univerPreviewOverlay,
                      editable: v_303.runtimeEditing,
                      onWarn: function (arg_317) {
                        return v_303.$message.warning(String(arg_317 || "").replace(/^\[Univer\] /, ""), 3);
                      }
                    });
                  case 18:
                    if (v_309 = arg_315.sent, v_306 === v_303.previewGeneration) {
                      arg_315.next = 22;
                      break;
                    }
                    return v_309.destroy(), arg_315.abrupt("return");
                  case 22:
                    v_303.univerPreviewEditor = v_309, v_303.univerReady = !0, arg_315.next = 29;
                    break;
                  case 26:
                    arg_315.prev = 26, arg_315.t0 = arg_315.catch(11), v_303.$message.error(v_303.$t("customReport.previewPreviewLoadFailed"));
                  case 29:
                  case "end":
                    return arg_315.stop();
                }
              }, v_305, null, [[11, 26]]);
            }))();
          },
          cellStyle: function (arg_319) {
            return {
              gridColumn: (arg_319.col || 0) + 1,
              gridRow: (arg_319.row || 0) + 1,
              fontSize: "".concat(arg_319.fontSize || 13, "px"),
              textAlign: arg_319.align || "left",
              fontWeight: arg_319.bold ? 700 : 400,
              color: arg_319.color || "#262626",
              background: arg_319.background || "#fff"
            };
          },
          renderCell: function (arg_321) {
            return "formula" === arg_321.type ? this.evaluate(arg_321.expression) : arg_321.text || "";
          },
          evaluate: function (arg_323) {
            var v_324 = this;
            return arg_323 ? Object(v_22.b)(arg_323, Object(v_14.a)(Object(v_14.a)({}, Object(v_22.a)(this.rows, Number(this.schema.bindings && this.schema.bindings.detailRow) || 2, {
              identityFields: [(this.schema.datasetOptions || {}).externalDataColumn]
            })), {}, {
              getName: function (arg_327) {
                var v_328 = /^(?:param|parameters)\.(.+)$/i.exec(String(arg_327 || ""));
                if (v_328) {
                  var v_329 = Object.keys(v_324.parameters || {}).find(function (arg_333) {
                    return arg_333.toLowerCase() === v_328[1].toLowerCase();
                  });
                  return void 0 === v_329 ? "#NAME?" : v_324.parameters[v_329];
                }
                return v_324.rows.map(function (arg_335) {
                  return arg_335[arg_327];
                }).filter(function (arg_337) {
                  return null != arg_337 && "" !== arg_337;
                });
              }
            })) : "";
          },
          formatValue: function (arg_339) {
            return null == arg_339 || "" === arg_339 ? "-" : "object" === Object(v_15.a)(arg_339) ? arg_339 instanceof Date ? arg_339.toLocaleString() : JSON.stringify(arg_339) : String(arg_339);
          },
          toggleRuntimeEditing: function () {
            var v_341 = this;
            return Object(v_12.a)(Object(v_11.a)().mark(function v_343() {
              var v_344;
              return Object(v_11.a)().wrap(function (arg_347) {
                for (;;) switch (arg_347.prev = arg_347.next) {
                  case 0:
                    if (v_341.runtimeEditing) {
                      arg_347.next = 13;
                      break;
                    }
                    return v_341.runtimeWorkbook = JSON.parse(JSON.stringify(v_341.schema.workbook)), v_341.runtimeLayoutSnapshot = JSON.parse(JSON.stringify(v_341.schema)), v_341.runtimeEditing = !0, arg_347.next = 6, v_341.mountUniverPreview();
                  case 6:
                    return arg_347.next = 8, v_341.captureRuntimeLayout();
                  case 8:
                    return v_344 = arg_347.sent, v_341.runtimeLayoutSnapshot = v_344, v_341.runtimeWorkbook = v_344.workbook, v_341.runtimeLayoutBaseline = JSON.stringify(v_344), arg_347.abrupt("return");
                  case 13:
                    return arg_347.next = 15, v_341.captureRuntimeLayout();
                  case 15:
                    if (v_341.runtimeLayoutSnapshot = arg_347.sent, v_341.runtimeWorkbook = v_341.runtimeLayoutSnapshot.workbook, v_341.runtimeEditing = !v_341.runtimeEditing, !v_341.isUniverSchema) {
                      arg_347.next = 21;
                      break;
                    }
                    return arg_347.next = 21, v_341.mountUniverPreview();
                  case 21:
                  case "end":
                    return arg_347.stop();
                }
              }, v_343);
            }))();
          },
          captureRuntimeLayout: function () {
            var v_349 = this;
            return Object(v_12.a)(Object(v_11.a)().mark(function v_351() {
              var v_352, v_353, v_354;
              return Object(v_11.a)().wrap(function (arg_359) {
                for (;;) switch (arg_359.prev = arg_359.next) {
                  case 0:
                    if (!v_349.univerPreviewEditor || "function" != typeof v_349.univerPreviewEditor.save) {
                      arg_359.next = 6;
                      break;
                    }
                    return arg_359.next = 3, v_349.univerPreviewEditor.save({
                      dataset: v_349.dataset,
                      datasetOptions: v_349.schema.datasetOptions,
                      parameters: v_349.schema.parameters,
                      print: v_349.schema.print,
                      runtime: v_349.schema.runtime
                    });
                  case 3:
                    if (!(v_352 = arg_359.sent) || !v_352.workbook) {
                      arg_359.next = 6;
                      break;
                    }
                    return arg_359.abrupt("return", v_352);
                  case 6:
                    return v_353 = v_349.univerPreviewEditor && v_349.univerPreviewEditor.getWorkbook(), v_354 = v_353 && "function" == typeof v_353.save ? v_353.save() : v_349.runtimeWorkbook, arg_359.abrupt("return", Object(v_14.a)(Object(v_14.a)({}, v_349.runtimeLayoutSnapshot || v_349.schema), {}, {
                      workbook: v_354
                    }));
                  case 9:
                  case "end":
                    return arg_359.stop();
                }
              }, v_351);
            }))();
          },
          saveRuntimeLayout: function () {
            var v_361 = this;
            return Object(v_12.a)(Object(v_11.a)().mark(function v_363() {
              var v_364, v_365, v_366;
              return Object(v_11.a)().wrap(function (arg_371) {
                for (;;) switch (arg_371.prev = arg_371.next) {
                  case 0:
                    if (!v_361.savingLayout && !v_361.runtimeEditing && v_361.layoutDirty && !v_361.publishedMode && v_361.report.uuid) {
                      arg_371.next = 2;
                      break;
                    }
                    return arg_371.abrupt("return");
                  case 2:
                    return delete (v_364 = Object(v_14.a)(Object(v_14.a)(Object(v_14.a)({}, v_361.schema), v_361.runtimeLayoutSnapshot || {}), {}, {
                      workbook: v_361.runtimeWorkbook
                    })).previewExpanded, v_361.savingLayout = !0, arg_371.prev = 5, arg_371.next = 8, Object(v_18.I)(v_361.report.uuid, {
                      name: v_361.report.name,
                      description: v_361.report.description || "",
                      groupUuid: v_361.report.groupUuid || "",
                      status: "draft",
                      schema: v_364
                    });
                  case 8:
                    if (v_365 = arg_371.sent, (v_366 = v_365 && v_365.data) && 0 === Number(v_366.code) && v_366.data) {
                      arg_371.next = 12;
                      break;
                    }
                    throw new Error(v_366 && (v_366.error || v_366.msg) || v_361.$t("customReport.previewLayoutSaveFailed"));
                  case 12:
                    return v_361.report = v_366.data, v_361.schema = v_364, v_361.runtimeWorkbook = null, v_361.runtimeLayoutSnapshot = null, v_361.runtimeLayoutBaseline = "", arg_371.next = 19, v_361.mountUniverPreview();
                  case 19:
                    v_361.$message.success(v_361.$t("customReport.previewLayoutSavedAsDraft")), arg_371.next = 25;
                    break;
                  case 22:
                    arg_371.prev = 22, arg_371.t0 = arg_371.catch(5), v_361.$message.error(arg_371.t0.message || v_361.$t("customReport.previewLayoutSaveFailed"));
                  case 25:
                    return arg_371.prev = 25, v_361.savingLayout = !1, arg_371.finish(25);
                  case 28:
                  case "end":
                    return arg_371.stop();
                }
              }, v_363, null, [[5, 22, 25, 28]]);
            }))();
          },
          handleExportMenu: function (arg_373) {
            "pdf" === arg_373.key ? this.printReport() : this.exportReport(arg_373.key);
          },
          runtimeSchema: function () {
            if (!this.isUniverSchema) return Object(v_14.a)(Object(v_14.a)({}, this.schema), {}, {
              parameterValues: Object(v_14.a)({}, this.parameters)
            });
            var v_375 = this.univerPreviewEditor && "function" == typeof this.univerPreviewEditor.getWorkbook ? this.univerPreviewEditor.getWorkbook() : null,
              v_376 = v_375 && "function" == typeof v_375.save ? v_375.save() : this.runtimeWorkbook;
            return v_376 ? Object(v_14.a)(Object(v_14.a)({}, this.schema), {}, {
              parameterValues: Object(v_14.a)({}, this.parameters),
              workbook: v_376,
              previewExpanded: !0
            }) : Object(v_14.a)(Object(v_14.a)({}, this.schema), {}, {
              parameterValues: Object(v_14.a)({}, this.parameters)
            });
          },
          loadData: function () {
            var v_379 = this;
            return Object(v_12.a)(Object(v_11.a)().mark(function v_381() {
              var v_382, v_383, v_384, v_385, v_386, v_387, v_388;
              return Object(v_11.a)().wrap(function (arg_397) {
                for (;;) switch (arg_397.prev = arg_397.next) {
                  case 0:
                    if (!v_379.loading) {
                      arg_397.next = 2;
                      break;
                    }
                    return arg_397.abrupt("return", !1);
                  case 2:
                    if (v_382 = ++v_379.dataGeneration, v_383 = v_379.parameterizedQuery(), !(v_384 = v_379.parameterDefinitions.find(function (arg_399) {
                      return arg_399.required && (void 0 === v_379.parameters[arg_399.name] || null === v_379.parameters[arg_399.name] || "" === v_379.parameters[arg_399.name] || Array.isArray(v_379.parameters[arg_399.name]) && 0 === v_379.parameters[arg_399.name].length);
                    }))) {
                      arg_397.next = 8;
                      break;
                    }
                    return v_379.$message.warning(v_379.$t("customReport.previewPleaseFill", {
                      name: v_384.label || v_384.name
                    })), arg_397.abrupt("return", !1);
                  case 8:
                    if (!v_379.isExternalDataset || v_383.externalTable || v_383.externalSql) {
                      arg_397.next = 11;
                      break;
                    }
                    return v_379.$message.warning(v_379.$t("customReport.previewSelectExternalTable")), arg_397.abrupt("return", !1);
                  case 11:
                    if ("realtime" === v_379.dataset || "custom" !== v_383.periodType || v_383.startTime && v_383.endTime) {
                      arg_397.next = 14;
                      break;
                    }
                    return v_379.$message.warning(v_379.$t("customReport.previewSelectTimeRange")), arg_397.abrupt("return", !1);
                  case 14:
                    if (!(v_383.sampleIntervalSeconds > 0 && v_383.aggregate && "none" !== v_383.aggregate)) {
                      arg_397.next = 17;
                      break;
                    }
                    return v_379.$message.warning(v_379.$t("customReport.previewSampleAndAggExclusive")), arg_397.abrupt("return", !1);
                  case 17:
                    return v_379.loading = !0, v_379.queryError = "", arg_397.prev = 19, arg_397.next = 22, Object(v_18.D)(Object(v_20.a)(v_379.dataset, v_383, {
                      range: v_383.range
                    }));
                  case 22:
                    if (v_385 = arg_397.sent, v_382 === v_379.dataGeneration) {
                      arg_397.next = 25;
                      break;
                    }
                    return arg_397.abrupt("return");
                  case 25:
                    if ((v_386 = v_385 && v_385.data) && 0 === Number(v_386.code)) {
                      arg_397.next = 29;
                      break;
                    }
                    throw v_387 = v_386 && void 0 !== v_386.code ? v_379.$t("customReport.previewFailedCode", {
                      code: v_386.code
                    }) : "", new Error(v_387 || v_379.$t("customReport.previewDataQueryFailed"));
                  case 29:
                    if (Array.isArray(v_386.rows)) {
                      arg_397.next = 31;
                      break;
                    }
                    throw new Error(v_379.$t("customReport.previewDataQueryNoRows"));
                  case 31:
                    if (v_388 = v_386.rows.map(function (arg_401, arg_402) {
                      return Object(v_14.a)(Object(v_14.a)({}, arg_401), {}, {
                        _row: arg_402
                      });
                    }), !v_383.aggregate || "none" === v_383.aggregate || v_386.aggregated) {
                      arg_397.next = 34;
                      break;
                    }
                    throw new Error(v_379.$t("customReport.previewStatsIncomplete"));
                  case 34:
                    if (v_379.rawRows = v_388, v_379.runtimeWorkbook = null, v_379.query = Object(v_14.a)(Object(v_14.a)({}, v_379.query), v_383), v_379.rows = v_386.aggregated ? v_388 : Object(v_21.a)(v_388, v_383), v_379.sourceRows = Number(v_386.sourceRows) || v_388.length, v_379.queryTruncated = Boolean(v_386.truncated || !1 === v_386.complete), v_379.dataLoaded = !0, v_379.resultSignature = JSON.stringify([v_379.query, v_379.parameters]), !v_379.isUniverSchema) {
                      arg_397.next = 45;
                      break;
                    }
                    return arg_397.next = 45, v_379.mountUniverPreview();
                  case 45:
                    return arg_397.abrupt("return", !0);
                  case 48:
                    if (arg_397.prev = 48, arg_397.t0 = arg_397.catch(19), v_382 === v_379.dataGeneration) {
                      arg_397.next = 52;
                      break;
                    }
                    return arg_397.abrupt("return");
                  case 52:
                    return v_379.rawRows = [], v_379.rows = [], v_379.sourceRows = 0, v_379.queryTruncated = !1, v_379.dataLoaded = !1, v_379.resultSignature = "", v_379.queryError = arg_397.t0.message || v_379.$t("customReport.previewDataQueryFailed"), v_379.isUniverSchema && v_379.destroyUniverPreview(), v_379.$message.error(arg_397.t0.message || v_379.$t("customReport.previewDataLoadFailed")), arg_397.abrupt("return", !1);
                  case 62:
                    return arg_397.prev = 62, v_382 === v_379.dataGeneration && (v_379.loading = !1), arg_397.finish(62);
                  case 65:
                  case "end":
                    return arg_397.stop();
                }
              }, v_381, null, [[19, 48, 62, 65]]);
            }))();
          },
          scheduleRefresh: function () {
            var v_405 = this;
            this.clearRefreshTimer();
            var v_406 = this.schema.runtime || {};
            if (v_406.autoRefresh) {
              var v_407 = Math.min(Math.max(Number(v_406.refreshSeconds) || 10, 1), 3600);
              this.refreshTimer = window.setInterval(function () {
                v_405.showQueryModal || v_405.loading || v_405.loadData();
              }, 1000 * v_407);
            }
          },
          clearRefreshTimer: function () {
            this.refreshTimer && (window.clearInterval(this.refreshTimer), this.refreshTimer = null);
          },
          downloadText: function (arg_411, arg_412, arg_413) {
            var v_414 = new Blob([arg_411], {
                type: arg_413
              }),
              v_415 = window.URL.createObjectURL(v_414),
              v_416 = document.createElement("a");
            v_416.href = v_415, v_416.download = "".concat((this.report.name || "custom-report").replace(/[\\/:*?"<>|]/g, "-"), ".").concat(arg_412), document.body.appendChild(v_416), v_416.click(), document.body.removeChild(v_416), window.setTimeout(function () {
              return window.URL.revokeObjectURL(v_415);
            }, 0);
          },
          exportMatrixForText: function () {
            return this.isUniverSchema ? Object(v_19.b)(this.runtimeSchema(), this.rows) : this.exportMatrix;
          },
          exportReport: function () {
            var v_423 = arguments,
              v_424 = this;
            return Object(v_12.a)(Object(v_11.a)().mark(function v_427() {
              var v_428, v_429, v_430, v_431;
              return Object(v_11.a)().wrap(function (arg_437) {
                for (;;) switch (arg_437.prev = arg_437.next) {
                  case 0:
                    if (v_428 = v_423.length > 0 && void 0 !== v_423[0] ? v_423[0] : "xlsx", v_424.exporting = !0, arg_437.prev = 2, v_429 = v_424.exportMatrixForText(), "json" !== v_428) {
                      arg_437.next = 8;
                      break;
                    }
                    return v_424.downloadText(JSON.stringify(v_429, null, 2), "json", "application/json;charset=utf-8"), v_424.$message.success(v_424.$t("customReport.previewJsonExportSuccess")), arg_437.abrupt("return");
                  case 8:
                    if ("csv" !== v_428) {
                      arg_437.next = 13;
                      break;
                    }
                    return v_430 = v_429.map(function (arg_439) {
                      return (Array.isArray(arg_439) ? arg_439 : [arg_439]).map(function (arg_441) {
                        var v_442 = null == arg_441 ? "" : String(arg_441);
                        return "\"".concat(v_442.replace(/"/g, "\"\""), "\"");
                      }).join(",");
                    }).join("\n"), v_424.downloadText("﻿".concat(v_430), "csv", "text/csv;charset=utf-8"), v_424.$message.success(v_424.$t("customReport.previewCsvExportSuccess")), arg_437.abrupt("return");
                  case 13:
                    return arg_437.next = 15, arg_9.e("chunk-2d0e506d").then(arg_9.bind(null, "9374"));
                  case 15:
                    if (v_431 = arg_437.sent, !v_424.isUniverSchema) {
                      arg_437.next = 21;
                      break;
                    }
                    return arg_437.next = 19, v_431.exportReportWorkbook(v_424.report.name || "custom-report", v_424.runtimeSchema(), v_424.rows);
                  case 19:
                    arg_437.next = 23;
                    break;
                  case 21:
                    return arg_437.next = 23, v_431.exportReportTable(v_424.report.name || "custom-report", v_424.exportMatrix);
                  case 23:
                    v_424.$message.success(v_424.$t("customReport.previewExportSuccess")), arg_437.next = 29;
                    break;
                  case 26:
                    arg_437.prev = 26, arg_437.t0 = arg_437.catch(2), v_424.$message.error(v_424.$t("customReport.previewExportFailed"));
                  case 29:
                    return arg_437.prev = 29, v_424.exporting = !1, arg_437.finish(29);
                  case 32:
                  case "end":
                    return arg_437.stop();
                }
              }, v_427, null, [[2, 26, 29, 32]]);
            }))();
          },
          printReport: function () {
            var v_445 = this,
              v_446 = this.$el.querySelector(".preview-page"),
              v_447 = window.open("", "_blank");
            if (v_447) {
              v_447.opener = null;
              var v_448 = v_447.document;
              v_448.open(), v_448.write("<!doctype html><html><head><meta charset=\"utf-8\"><title></title></head><body></body></html>"), v_448.close(), document.querySelectorAll("link[rel=\"stylesheet\"], style").forEach(function (arg_493) {
                v_448.head.appendChild(arg_493.cloneNode(!0));
              });
              var v_449 = v_448.createElement("style"),
                v_450 = new Set(["A2", "A3", "A4", "A5", "A6", "Letter"]).has(this.schema.print && this.schema.print.paperSize) ? this.schema.print.paperSize : "A4",
                v_451 = this.schema.print && "portrait" === this.schema.print.orientation ? "portrait" : "landscape",
                v_452 = function (arg_495, arg_496) {
                  var v_497 = "portrait" === arg_496 ? v_25[arg_495] || 210 : v_26[arg_495] || 297;
                  return Math.max(96 * (v_497 - 20) / 25.4, 1);
                }(v_450, v_451);
              v_449.textContent = "\n        @page { size: ".concat(v_450, " ").concat(v_451, "; margin: 0 !important; }\n        html, body { margin: 0 !important; padding: 0 !important; background: #fff !important; }\n        .preview-page { min-height: 0 !important; padding: 10mm !important; overflow: visible !important; }\n        .univer-preview, .univer-preview-container { height: auto !important; min-height: 0 !important; overflow: visible !important; }\n        html, body, .print-workbook-table, .print-workbook-table td {\n          -webkit-print-color-adjust: exact !important;\n          print-color-adjust: exact !important;\n        }\n        .print-workbook-table { width: 100%; min-width: 100%; border-collapse: collapse; table-layout: fixed; }\n        .print-workbook-table td { min-height: 28px; padding: 6px 8px; border: 1px solid #d9dfe8; white-space: nowrap; overflow: hidden; }\n        .print-sheet { position: relative; padding: 10mm; overflow: hidden; break-after: page; page-break-after: always; min-height: 100%;}\n        .print-sheet:last-child { break-after: auto; page-break-after: auto; }\n        .print-sheet-inner { position: relative; }\n        .print-chart { margin: 16px 0; break-inside: avoid; page-break-inside: avoid; text-align: center; }\n        .print-chart img { display: block; width: 100%; height: 100%; object-fit: contain; }\n        .print-page-header, .print-page-footer { color: #52606d; font-size: 10pt; text-align: center; padding-left: 10mm; padding-right: 10mm; }\n.print-page-header { padding-top: 6mm; margin-bottom: 6mm; }\n.print-page-footer { margin-top: 6mm; padding-bottom: 6mm; }\n        .print-empty { padding: 24px; color: #8c8c8c; text-align: center; }\n      "), v_448.head.appendChild(v_449);
              var v_453 = v_448.createElement("div");
              if (this.isUniverSchema) {
                var v_454 = this.runtimeSchema(),
                  v_455 = Object(v_19.c)(v_454, this.rows),
                  v_456 = v_455 && Array.isArray(v_455.sheetOrder) && v_455.sheetOrder.length ? v_455.sheetOrder : v_455 && v_455.sheets ? Object.keys(v_455.sheets) : [],
                  v_457 = Number(v_454.bindings && v_454.bindings.detailRow) || 2,
                  v_458 = !v_454.print || !1 !== v_454.print.repeatHeader,
                  v_459 = Number(v_454.print && v_454.print.rowsPerPage) || 0;
                v_453.innerHTML = v_456.length ? v_456.map(function (arg_501) {
                  var v_502 = v_455.sheets[arg_501];
                  if (!v_502) return "";
                  var v_503 = function (arg_509) {
                      return v_27(arg_509).reduce(function (arg_511, arg_512) {
                        return arg_511 + arg_512;
                      }, 0);
                    }(v_502),
                    v_504 = v_503 > 0 ? v_452 / v_503 : 1;
                  return "<section class=\"print-sheet\" data-sheet-id=\"".concat(v_23(arg_501), "\" data-scale=\"").concat(v_504, "\"><div class=\"print-sheet-inner\" style=\"width:").concat(v_503, "px\">").concat(function (arg_515, arg_516) {
                    var v_517 = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 2,
                      v_518 = !(arguments.length > 3 && void 0 !== arguments[3]) || arguments[3],
                      v_519 = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : 0,
                      v_520 = arguments.length > 5 ? arguments[5] : void 0,
                      v_521 = arg_516.cellData || {},
                      v_522 = arg_516.rowData || {},
                      v_523 = arg_516.columnData || {},
                      v_524 = arg_516.mergeData || [],
                      v_525 = {},
                      v_526 = -1,
                      v_527 = -1;
                    if (Object.keys(v_521).forEach(function (arg_579) {
                      var v_580 = Number(arg_579);
                      v_526 = Math.max(v_526, v_580), Object.keys(v_521[arg_579] || {}).forEach(function (arg_583) {
                        v_527 = Math.max(v_527, Number(arg_583));
                      });
                    }), Object.keys(v_522).forEach(function (arg_585) {
                      v_526 = Math.max(v_526, Number(arg_585));
                    }), Object.keys(v_523).forEach(function (arg_587) {
                      v_527 = Math.max(v_527, Number(arg_587));
                    }), v_524.forEach(function (arg_589) {
                      var v_590 = Number(arg_589.startRow),
                        v_591 = Number(arg_589.startColumn),
                        v_592 = Number(arg_589.endRow),
                        v_593 = Number(arg_589.endColumn);
                      if (Number.isFinite(v_590) && Number.isFinite(v_591)) {
                        v_526 = Math.max(v_526, v_592), v_527 = Math.max(v_527, v_593), v_525["".concat(v_590, ":").concat(v_591)] = {
                          rowspan: Math.max(v_592 - v_590 + 1, 1),
                          colspan: Math.max(v_593 - v_591 + 1, 1)
                        };
                        for (var v_594 = v_590; v_594 <= v_592; v_594 += 1) for (var v_595 = v_591; v_595 <= v_593; v_595 += 1) v_594 === v_590 && v_595 === v_591 || (v_525["".concat(v_594, ":").concat(v_595)] = null);
                      }
                    }), v_526 < 0 || v_527 < 0) return "<div class=\"print-empty\">".concat(v_520("customReport.previewTemplateEmpty"), "</div>");
                    var v_528 = v_27(arg_516);
                    if (!v_528.length) return "<div class=\"print-empty\">".concat(v_520("customReport.previewTemplateEmpty"), "</div>");
                    for (var v_529 = v_528.map(function (arg_603) {
                        return "<col style=\"width:".concat(arg_603, "px\">");
                      }).join(""), v_530 = [], v_531 = [], v_532 = 0; v_532 <= v_526; v_532 += 1) {
                      var v_533 = v_522[v_532] || v_522[String(v_532)] || {};
                      if (1 !== Number(v_533.hd)) {
                        for (var v_534 = v_521[v_532] || {}, v_535 = Number(v_533.h || arg_516.defaultRowHeight || 28), v_536 = [], v_537 = 0; v_537 <= v_527; v_537 += 1) {
                          var v_538 = v_525["".concat(v_532, ":").concat(v_537)];
                          if (null !== v_538) {
                            var v_539 = v_534[v_537] || v_534[String(v_537)] || {},
                              v_540 = v_523[v_537] || v_523[String(v_537)] || {},
                              v_541 = v_29(arg_515, v_539.s, v_533.s, v_540.s),
                              v_542 = v_538 || {
                                colspan: 1,
                                rowspan: 1
                              },
                              v_543 = ["style=\"".concat(v_541, "\""), v_542.colspan > 1 ? "colspan=\"".concat(v_542.colspan, "\"") : "", v_542.rowspan > 1 ? "rowspan=\"".concat(v_542.rowspan, "\"") : ""].filter(Boolean).join(" ");
                            v_536.push("<td ".concat(v_543, ">").concat(v_23(v_30(v_539)), "</td>"));
                          }
                        }
                        var v_544 = v_532 - v_517,
                          v_545 = v_532 >= v_517 && v_519 > 0 && v_544 > 0 && v_544 % v_519 == 0 ? ";break-before:page;page-break-before:always" : "",
                          v_546 = "<tr style=\"height:".concat(v_535, "px").concat(v_545, "\">").concat(v_536.join(""), "</tr>");
                        v_518 && v_532 < v_517 ? v_530.push(v_546) : v_531.push(v_546);
                      }
                    }
                    return "<table class=\"print-workbook-table\"><colgroup>".concat(v_529, "</colgroup>").concat(v_530.length ? "<thead>".concat(v_530.join(""), "</thead>") : "", "<tbody>").concat(v_531.join(""), "</tbody></table>");
                  }(v_455, v_502, v_457, v_458, v_459, v_445.$t), "</div></section>");
                }).join("") : "<div class=\"print-empty\">".concat(this.$t("customReport.previewTemplateEmpty"), "</div>");
                var v_460 = this.univerPreviewEditor && "function" == typeof this.univerPreviewEditor.getChartImages ? this.univerPreviewEditor.getChartImages() : [],
                  v_461 = function (arg_605) {
                    var v_606 = arg_605 || v_456[0];
                    return v_606 ? v_453.querySelector(".print-sheet[data-sheet-id=\"".concat(v_23(v_606), "\"] .print-sheet-inner")) : null;
                  };
                v_460.forEach(function (arg_609) {
                  if (arg_609 && arg_609.dataUrl) {
                    var v_610 = v_448.createElement("div");
                    v_610.className = "print-chart";
                    var v_611 = arg_609.sheetId ? v_455.sheets[arg_609.sheetId] : v_455.sheets[v_456[0]];
                    v_610.style.cssText = "position:absolute;margin:0;".concat(v_31(v_611 || {}, arg_609.chart && arg_609.chart.anchor, v_457, v_445.rows.length, 560, 300, v_454.previewExpanded));
                    var v_612 = v_448.createElement("img");
                    v_612.src = arg_609.dataUrl, v_612.alt = arg_609.chart && arg_609.chart.title ? arg_609.chart.title : "", v_610.appendChild(v_612), (v_461(arg_609.sheetId) || v_453).appendChild(v_610);
                  }
                }), (this.univerPreviewEditor && "function" == typeof this.univerPreviewEditor.getImages ? this.univerPreviewEditor.getImages() : []).forEach(function (arg_617) {
                  if (arg_617 && arg_617.dataUrl) {
                    var v_618 = v_448.createElement("div");
                    v_618.className = "print-chart";
                    var v_619 = arg_617.sheetId || v_456[0],
                      v_620 = v_455.sheets[v_619];
                    v_618.style.cssText = "position:absolute;margin:0;".concat(v_31(v_620 || {}, arg_617.anchor, v_457, v_445.rows.length, 360, 240, v_454.previewExpanded));
                    var v_621 = v_448.createElement("img");
                    v_621.src = arg_617.dataUrl, v_621.alt = arg_617.name || v_445.$t("customReport.previewReportImage"), v_618.appendChild(v_621), (v_461(v_619) || v_453).appendChild(v_618);
                  }
                });
              } else v_453.appendChild(v_446.cloneNode(!0));
              if (v_448.body.appendChild(v_453), this.isUniverSchema) {
                var v_462 = function (arg_627, arg_628) {
                    var v_629 = "portrait" === arg_628 ? v_26[arg_627] || 297 : v_25[arg_627] || 210;
                    return Math.max(96 * (v_629 - 20) / 25.4, 1);
                  }(v_450, v_451),
                  v_463 = [];
                Array.from(v_453.querySelectorAll(".print-sheet")).forEach(function (arg_633) {
                  var v_634 = arg_633.querySelector(".print-sheet-inner");
                  if (v_634) {
                    var v_635 = Number(arg_633.dataset.scale) || 1,
                      v_636 = Number(v_634.offsetHeight) || 0;
                    Array.from(v_634.children).forEach(function (arg_651) {
                      v_636 = Math.max(v_636, (Number(arg_651.offsetTop) || 0) + (Number(arg_651.offsetHeight) || 0));
                    });
                    var v_637 = v_462 / v_635,
                      v_638 = Math.max(Math.ceil(v_636 / v_637), 1);
                    arg_633.innerHTML = "";
                    for (var v_639 = 0; v_639 < v_638; v_639 += 1) {
                      var v_640 = v_448.createElement("section");
                      v_640.className = "print-sheet", v_640.style.height = "".concat(v_462, "px");
                      var v_641 = v_634.cloneNode(!0);
                      v_641.style.transform = "scale(".concat(v_635, ") translateY(-").concat(v_639 * v_637, "px)"), v_640.appendChild(v_641), v_463.push(v_640);
                    }
                    arg_633.remove();
                  }
                }), v_463.forEach(function (arg_653) {
                  return v_453.appendChild(arg_653);
                });
              }
              var v_464 = this.schema.print && this.schema.print.headerText,
                v_465 = this.schema.print && this.schema.print.footerText;
              if (v_464) {
                var v_466 = v_448.createElement("div");
                v_466.className = "print-page-header", v_466.textContent = v_464, v_453.insertBefore(v_466, v_453.firstChild);
              }
              if (v_465) {
                var v_467 = v_448.createElement("div");
                v_467.className = "print-page-footer", v_467.textContent = v_465, v_453.appendChild(v_467);
              }
              v_448.body.appendChild(v_453), v_447.addEventListener("afterprint", function () {
                v_447.closed || v_447.close();
              }, {
                once: !0
              });
              var v_468 = v_448.fonts && v_448.fonts.ready ? v_448.fonts.ready : Promise.resolve();
              Promise.all([v_468].concat(Object(v_13.a)(Array.from(v_448.images).map(function (arg_655) {
                return arg_655.complete ? Promise.resolve() : new Promise(function (arg_657) {
                  arg_655.addEventListener("load", arg_657, {
                    once: !0
                  }), arg_655.addEventListener("error", arg_657, {
                    once: !0
                  });
                });
              })))).then(function () {
                return window.setTimeout(function () {
                  v_447.closed || (v_447.focus(), v_447.print());
                }, 100);
              });
            } else this.$message.warning(this.$t("customReport.previewPrintBlocked"));
          }
        }
      },
      v_33 = v_32,
      v_34 = (arg_9("3982"), arg_9("2877")),
      v_35 = Object(v_34.a)(v_33, function () {
        var v_659 = this,
          v_660 = v_659._self._c;
        return v_660("div", {
          staticClass: "report-preview"
        }, [v_660("div", {
          staticClass: "preview-toolbar"
        }, [v_660("a-button", {
          attrs: {
            icon: "arrow-left"
          },
          on: {
            click: function (arg_663) {
              return v_659.$router.push("/CustomReport");
            }
          }
        }, [v_659._v(v_659._s(v_659.$t("customReport.back")))]), v_660("strong", [v_659._v(v_659._s(v_659.report.name || v_659.$t("customReport.previewTitle")))]), v_660("a-button", {
          attrs: {
            icon: "filter"
          },
          on: {
            click: v_659.openQueryDialog
          }
        }, [v_659._v(v_659._s(v_659.$t("customReport.menuData")))]), v_660("a-button", {
          attrs: {
            icon: "reload",
            loading: v_659.loading,
            disabled: v_659.showQueryModal
          },
          on: {
            click: v_659.loadData
          }
        }, [v_659._v(v_659._s(v_659.$t("customReport.previewQuery")))]), v_660("span", {
          staticClass: "preview-toolbar-divider",
          attrs: {
            "aria-hidden": "true"
          }
        }), v_659.isUniverSchema ? v_660("a-button", {
          attrs: {
            icon: v_659.runtimeEditing ? "lock" : "edit"
          },
          on: {
            click: v_659.toggleRuntimeEditing
          }
        }, [v_659._v(" " + v_659._s(v_659.runtimeEditing ? v_659.$t("customReport.previewFinishAdjust") : v_659.$t("customReport.previewAdjustLayout")) + " ")]) : v_659._e(), v_659.isUniverSchema && !v_659.publishedMode ? v_660("a-button", {
          attrs: {
            icon: "save",
            loading: v_659.savingLayout,
            disabled: v_659.runtimeEditing || !v_659.layoutDirty
          },
          on: {
            click: v_659.saveRuntimeLayout
          }
        }, [v_659._v(v_659._s(v_659.$t("customReport.previewSaveLayout")))]) : v_659._e(), v_660("a-dropdown", [v_660("a-button", {
          attrs: {
            icon: "download",
            loading: v_659.exporting,
            disabled: !v_659.canOutput
          }
        }, [v_659._v(v_659._s(v_659.$t("customReport.previewExportBtn"))), v_660("a-icon", {
          attrs: {
            type: "down"
          }
        })], 1), v_660("a-menu", {
          attrs: {
            slot: "overlay"
          },
          on: {
            click: v_659.handleExportMenu
          },
          slot: "overlay"
        }, [v_660("a-menu-item", {
          key: "xlsx"
        }, [v_659._v(v_659._s(v_659.$t("customReport.previewExportExcel")))]), v_660("a-menu-item", {
          key: "csv"
        }, [v_659._v(v_659._s(v_659.$t("customReport.previewExportCSV")))]), v_660("a-menu-item", {
          key: "json"
        }, [v_659._v(v_659._s(v_659.$t("customReport.previewExportJSON")))]), v_660("a-menu-item", {
          key: "pdf"
        }, [v_659._v(v_659._s(v_659.$t("customReport.previewExportPDF")))])], 1)], 1), v_660("a-button", {
          attrs: {
            icon: "printer",
            disabled: !v_659.canOutput
          },
          on: {
            click: v_659.printReport
          }
        }, [v_659._v(v_659._s(v_659.$t("customReport.previewPrint")))])], 1), v_660("a-modal", {
          attrs: {
            title: v_659.$t("customReport.menuData"),
            width: "min(980px, calc(100vw - 32px))",
            footer: null,
            "wrap-class-name": "custom-report-dialog"
          },
          on: {
            cancel: v_659.cancelQueryDialog
          },
          model: {
            value: v_659.showQueryModal,
            callback: function (arg_665) {
              v_659.showQueryModal = arg_665;
            },
            expression: "showQueryModal"
          }
        }, [v_659.parameterDefinitions.length ? v_660("div", {
          staticClass: "preview-parameters"
        }, [v_660("div", {
          staticClass: "preview-parameters-title"
        }, [v_659._v(v_659._s(v_659.$t("customReport.runtimeRunParams")))]), v_660("div", {
          staticClass: "preview-parameters-grid"
        }, v_659._l(v_659.parameterDefinitions, function (arg_667) {
          return v_660("div", {
            key: arg_667.name,
            staticClass: "preview-parameter"
          }, [v_660("span", {
            staticClass: "preview-parameter-label"
          }, [v_659._v(" " + v_659._s(arg_667.label || arg_667.name)), arg_667.required ? v_660("em", [v_659._v("*")]) : v_659._e()]), arg_667.options && arg_667.options.length ? v_660("a-select", {
            staticClass: "preview-parameter-control",
            attrs: {
              size: "small",
              "allow-clear": "",
              mode: "multiselect" === String(arg_667.type || "").toLowerCase() ? "multiple" : void 0
            },
            model: {
              value: v_659.parameters[arg_667.name],
              callback: function (arg_669) {
                v_659.$set(v_659.parameters, arg_667.name, arg_669);
              },
              expression: "parameters[parameter.name]"
            }
          }, v_659._l(arg_667.options, function (arg_671) {
            return v_660("a-select-option", {
              key: String(void 0 !== arg_671.value ? arg_671.value : arg_671),
              attrs: {
                value: void 0 !== arg_671.value ? arg_671.value : arg_671
              }
            }, [v_659._v(" " + v_659._s(void 0 !== arg_671.label ? arg_671.label : arg_671) + " ")]);
          }), 1) : "boolean" === String(arg_667.type || "").toLowerCase() ? v_660("a-switch", {
            attrs: {
              size: "small"
            },
            model: {
              value: v_659.parameters[arg_667.name],
              callback: function (arg_673) {
                v_659.$set(v_659.parameters, arg_667.name, arg_673);
              },
              expression: "parameters[parameter.name]"
            }
          }) : ["number", "integer", "float"].includes(String(arg_667.type || "").toLowerCase()) ? v_660("a-input-number", {
            staticClass: "preview-parameter-control",
            attrs: {
              size: "small"
            },
            model: {
              value: v_659.parameters[arg_667.name],
              callback: function (arg_675) {
                v_659.$set(v_659.parameters, arg_667.name, arg_675);
              },
              expression: "parameters[parameter.name]"
            }
          }) : ["date", "datetime", "date-time"].includes(String(arg_667.type || "").toLowerCase()) ? v_660("a-date-picker", {
            staticClass: "preview-parameter-control",
            attrs: {
              size: "small",
              "show-time": "date" !== String(arg_667.type || "").toLowerCase(),
              "value-format": "date" === String(arg_667.type || "").toLowerCase() ? "YYYY-MM-DD" : "YYYY-MM-DD HH:mm:ss"
            },
            model: {
              value: v_659.parameters[arg_667.name],
              callback: function (arg_677) {
                v_659.$set(v_659.parameters, arg_667.name, arg_677);
              },
              expression: "parameters[parameter.name]"
            }
          }) : v_660("a-input", {
            staticClass: "preview-parameter-control",
            attrs: {
              size: "small"
            },
            model: {
              value: v_659.parameters[arg_667.name],
              callback: function (arg_679) {
                v_659.$set(v_659.parameters, arg_667.name, arg_679);
              },
              expression: "parameters[parameter.name]"
            }
          })], 1);
        }), 0)]) : v_659._e(), v_660("div", {
          staticClass: "preview-filters"
        }, [v_660("report-query-controls", {
          attrs: {
            dataset: v_659.dataset
          },
          model: {
            value: v_659.query,
            callback: function (arg_681) {
              v_659.query = arg_681;
            },
            expression: "query"
          }
        })], 1), v_659.isExternalDataset ? v_660("custom-report-external-controls", {
          attrs: {
            dataset: v_659.dataset
          },
          on: {
            fields: function (arg_683) {
              v_659.fieldCatalog = arg_683;
            }
          },
          model: {
            value: v_659.query,
            callback: function (arg_685) {
              v_659.query = arg_685;
            },
            expression: "query"
          }
        }) : v_659._e(), v_659.isUniverSchema || v_659.isExternalDataset ? v_660("div", {
          staticClass: "preview-aggregation"
        }, [v_660("div", {
          staticClass: "preview-aggregate-control"
        }, [v_660("label", [v_659._v(v_659._s(v_659.$t("customReport.previewGroupBy")))]), v_660("a-select", {
          attrs: {
            size: "small",
            disabled: "none" === v_659.query.aggregate
          },
          model: {
            value: v_659.query.groupBy,
            callback: function (arg_687) {
              v_659.$set(v_659.query, "groupBy", arg_687);
            },
            expression: "query.groupBy"
          }
        }, [v_660("a-select-option", {
          attrs: {
            value: "none"
          }
        }, [v_659._v(v_659._s(v_659.$t("customReport.groupByNone")))]), v_660("a-select-option", {
          attrs: {
            value: "device"
          }
        }, [v_659._v(v_659._s(v_659.$t("customReport.previewGroupByDevice")))]), v_660("a-select-option", {
          attrs: {
            value: "data"
          }
        }, [v_659._v(v_659._s(v_659.$t("customReport.previewGroupByData")))]), v_660("a-select-option", {
          attrs: {
            value: "hour"
          }
        }, [v_659._v(v_659._s(v_659.$t("customReport.groupByHour")))]), v_660("a-select-option", {
          attrs: {
            value: "day"
          }
        }, [v_659._v(v_659._s(v_659.$t("customReport.groupByDay")))])], 1)], 1), v_660("div", {
          staticClass: "preview-aggregate-control"
        }, [v_660("label", [v_659._v(v_659._s(v_659.$t("customReport.previewAggregate")))]), v_660("a-select", {
          attrs: {
            size: "small"
          },
          model: {
            value: v_659.query.aggregate,
            callback: function (arg_689) {
              v_659.$set(v_659.query, "aggregate", arg_689);
            },
            expression: "query.aggregate"
          }
        }, [v_660("a-select-option", {
          attrs: {
            value: "none"
          }
        }, [v_659._v(v_659._s(v_659.$t("customReport.previewDetail")))]), v_660("a-select-option", {
          attrs: {
            value: "count"
          }
        }, [v_659._v(v_659._s(v_659.$t("customReport.aggregateCount")))]), v_660("a-select-option", {
          attrs: {
            value: "sum"
          }
        }, [v_659._v(v_659._s(v_659.$t("customReport.aggregateSum")))]), v_660("a-select-option", {
          attrs: {
            value: "avg"
          }
        }, [v_659._v(v_659._s(v_659.$t("customReport.aggregateAvg")))]), v_660("a-select-option", {
          attrs: {
            value: "min"
          }
        }, [v_659._v(v_659._s(v_659.$t("customReport.aggregateMin")))]), v_660("a-select-option", {
          attrs: {
            value: "max"
          }
        }, [v_659._v(v_659._s(v_659.$t("customReport.aggregateMax")))]), v_660("a-select-option", {
          attrs: {
            value: "first"
          }
        }, [v_659._v(v_659._s(v_659.$t("customReport.aggregateFirst")))]), v_660("a-select-option", {
          attrs: {
            value: "last"
          }
        }, [v_659._v(v_659._s(v_659.$t("customReport.aggregateLast")))]), v_660("a-select-option", {
          attrs: {
            value: "delta"
          }
        }, [v_659._v(v_659._s(v_659.$t("customReport.previewAggregateDelta")))])], 1)], 1), v_660("div", {
          staticClass: "preview-aggregate-control"
        }, [v_660("label", [v_659._v(v_659._s(v_659.$t("customReport.previewAggregateField")))]), v_660("a-select", {
          attrs: {
            size: "small",
            disabled: "none" === v_659.query.aggregate || "count" === v_659.query.aggregate
          },
          model: {
            value: v_659.query.aggregateField,
            callback: function (arg_691) {
              v_659.$set(v_659.query, "aggregateField", arg_691);
            },
            expression: "query.aggregateField"
          }
        }, v_659._l(v_659.numericFields, function (arg_693) {
          return v_660("a-select-option", {
            key: arg_693.name,
            attrs: {
              value: arg_693.name
            }
          }, [v_659._v(" " + v_659._s(arg_693.label || arg_693.name) + " ")]);
        }), 1)], 1)]) : v_659._e(), v_660("div", {
          staticClass: "query-modal-footer"
        }, [v_660("span", [v_659._v(v_659._s(v_659.queryStatus))]), v_660("div", {
          staticClass: "query-modal-actions"
        }, [v_660("a-button", {
          on: {
            click: v_659.cancelQueryDialog
          }
        }, [v_659._v(v_659._s(v_659.$t("customReport.cancel")))]), v_660("a-button", {
          attrs: {
            type: "primary",
            icon: "reload",
            loading: v_659.loading
          },
          on: {
            click: v_659.applyQueryDialog
          }
        }, [v_659._v(v_659._s(v_659.$t("customReport.previewQueryData")))])], 1)])], 1), v_660("div", {
          staticClass: "preview-query-status",
          attrs: {
            "aria-live": v_659.loading ? "off" : "polite"
          }
        }, [v_659._v(" " + v_659._s(v_659.queryStatus) + " ")]), v_659.queryError ? v_660("a-alert", {
          staticClass: "preview-result-alert",
          attrs: {
            type: "error",
            "show-icon": "",
            message: v_659.queryError
          }
        }) : v_659.queryTruncated ? v_660("a-alert", {
          staticClass: "preview-result-alert",
          attrs: {
            type: "warning",
            "show-icon": "",
            message: v_659.$t("customReport.previewQueryTruncated")
          }
        }) : v_659.queryDirty ? v_660("a-alert", {
          staticClass: "preview-result-alert",
          attrs: {
            type: "info",
            "show-icon": "",
            message: v_659.$t("customReport.previewQueryDirty")
          }
        }) : v_659._e(), v_660("div", {
          staticClass: "preview-page"
        }, [v_659.isBandSchema ? [v_660("section", {
          staticClass: "preview-band preview-header-band"
        }, [v_660("h1", [v_659._v(v_659._s(v_659.header.title || v_659.report.name))]), v_659.header.subtitle ? v_660("p", [v_659._v(v_659._s(v_659.header.subtitle))]) : v_659._e()]), v_660("section", {
          staticClass: "preview-band detail-preview-band"
        }, [v_659.detailColumns.length ? v_660("table", {
          staticClass: "preview-table"
        }, [v_660("thead", [v_660("tr", v_659._l(v_659.detailColumns, function (arg_695) {
          return v_660("th", {
            key: arg_695.id,
            style: {
              width: "".concat(arg_695.width, "px"),
              textAlign: arg_695.align
            }
          }, [v_659._v(" " + v_659._s(arg_695.label || arg_695.field) + " ")]);
        }), 0)]), v_660("tbody", [v_659._l(v_659.rows, function (arg_697) {
          return v_660("tr", {
            key: arg_697._row
          }, v_659._l(v_659.detailColumns, function (arg_699) {
            return v_660("td", {
              key: "".concat(arg_697._row, "-").concat(arg_699.id),
              style: {
                textAlign: arg_699.align
              }
            }, [v_659._v(" " + v_659._s(v_659.formatValue(arg_697[arg_699.field])) + " ")]);
          }), 0);
        }), v_659.rows.length ? v_659._e() : v_660("tr", [v_660("td", {
          staticClass: "empty-cell",
          attrs: {
            colspan: v_659.detailColumns.length
          }
        }, [v_659._v(v_659._s(v_659.$t("customReport.noData")))])])], 2)]) : v_660("a-empty", {
          attrs: {
            description: v_659.$t("customReport.previewNoDetailFields")
          }
        })], 1), v_659.footer.text ? v_660("section", {
          staticClass: "preview-band preview-footer-band"
        }, [v_659._v(v_659._s(v_659.footer.text))]) : v_659._e()] : v_659.isUniverSchema ? [v_660("section", {
          staticClass: "univer-preview"
        }, [v_660("div", {
          staticClass: "univer-preview-stage"
        }, [v_660("div", {
          ref: "univerPreviewContainer",
          staticClass: "univer-preview-container"
        }), v_660("div", {
          ref: "univerPreviewOverlay",
          staticClass: "univer-preview-overlay"
        })]), v_659.univerReady || v_659.loading ? v_659._e() : v_660("a-empty", {
          attrs: {
            description: v_659.$t("customReport.previewNoContent")
          }
        })], 1)] : [v_659.staticCells.length ? v_660("div", {
          staticClass: "report-sheet",
          style: v_659.sheetStyle
        }, v_659._l(v_659.staticCells, function (arg_701) {
          return v_660("div", {
            key: arg_701.key,
            staticClass: "report-cell",
            style: v_659.cellStyle(arg_701)
          }, ["line" === arg_701.type ? v_660("span", {
            staticClass: "cell-line"
          }) : v_660("span", [v_659._v(v_659._s(v_659.renderCell(arg_701)))])]);
        }), 0) : v_659._e(), v_659.legacyColumns.length ? v_660("a-table", {
          attrs: {
            bordered: "",
            size: "small",
            columns: v_659.legacyColumns,
            "data-source": v_659.rows,
            "row-key": "_row"
          }
        }) : v_659.staticCells.length ? v_659._e() : v_660("a-empty", {
          attrs: {
            description: v_659.$t("customReport.previewNoContent")
          }
        })]], 2)], 1);
      }, [], !1, null, "6f968acf", null);
    arg_8.default = v_35.exports;
  },
  a5aa: function (arg_703, arg_704, arg_705) {}
}]);