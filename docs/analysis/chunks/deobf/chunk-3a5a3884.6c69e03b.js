(window.webpackJsonp = window.webpackJsonp || []).push([["chunk-3a5a3884"], {
  1817: function (arg_1, arg_2, arg_3) {
    'use strict';

    arg_3("60f73");
  },
  "60f73": function (arg_7, arg_8, arg_9) {},
  7278: function (arg_13, arg_14, arg_15) {
    'use strict';

    arg_15.d(arg_14, "d", function () {
      return v_22;
    }), arg_15.d(arg_14, "c", function () {
      return v_24;
    }), arg_15.d(arg_14, "b", function () {
      return v_25;
    }), arg_15.d(arg_14, "a", function () {
      return v_26;
    });
    var v_16 = arg_15("7f45"),
      v_17 = arg_15.n(v_16),
      v_18 = arg_15("cadb"),
      v_19 = "YYYY-MM-DD",
      v_20 = "YYYY-MM-DD HH:mm:ss";
    function v_21() {
      return v_17.a.tz(Object(v_18.e)()).startOf("day");
    }
    function v_22() {
      return v_17.a.tz(Object(v_18.e)());
    }
    function v_23(arg_41) {
      var v_42 = Object(v_18.e)();
      return v_17.a.isMoment(arg_41) ? v_17.a.tz([arg_41.year(), arg_41.month(), arg_41.date(), arg_41.hour(), arg_41.minute(), arg_41.second(), arg_41.millisecond()], v_42) : arg_41 instanceof Date ? v_17.a.tz([arg_41.getFullYear(), arg_41.getMonth(), arg_41.getDate(), arg_41.getHours(), arg_41.getMinutes(), arg_41.getSeconds(), arg_41.getMilliseconds()], v_42) : v_17.a.tz(arg_41, [v_20, v_19], !0, v_42);
    }
    function v_24(arg_45) {
      var v_46 = null == arg_45 ? v_21() : v_23(arg_45);
      return v_46.isValid() ? [v_46.clone().startOf("isoWeek").format(v_19), v_46.clone().endOf("isoWeek").format(v_19)] : [];
    }
    function v_25(arg_49) {
      var v_50 = null == arg_49 ? v_21() : v_23(arg_49);
      return v_50.isValid() ? [v_50.clone().subtract(1, "day").startOf("day"), v_50.clone().endOf("day")] : [];
    }
    function v_26(arg_53) {
      if (!Array.isArray(arg_53) || 2 !== arg_53.length) return [];
      var v_54 = v_23(arg_53[0]),
        v_55 = v_23(arg_53[1]);
      return v_54.isValid() && v_55.isValid() ? [v_54.format(v_20), v_55.format(v_20)] : [];
    }
  },
  "9f9d": function (arg_59, arg_60, arg_61) {
    'use strict';

    arg_61.r(arg_60), arg_61("b0c0");
    var v_62 = arg_61("c7eb"),
      v_63 = arg_61("1da1"),
      v_64 = arg_61("2909"),
      v_65 = arg_61("5530"),
      v_66 = (arg_61("99af"), arg_61("7db0"), arg_61("5db7"), arg_61("a630"), arg_61("d81d"), arg_61("14d9"), arg_61("fb6a"), arg_61("4e82"), arg_61("73d9"), arg_61("a9e3"), arg_61("d3b7"), arg_61("ac1f"), arg_61("6062"), arg_61("1e70"), arg_61("79a4"), arg_61("c1a1"), arg_61("8b00"), arg_61("a4e7"), arg_61("1e5a"), arg_61("72c3"), arg_61("3ca3"), arg_61("5319"), arg_61("0643"), arg_61("fffc"), arg_61("cd1a"), arg_61("4e3e"), arg_61("a573"), arg_61("159b"), arg_61("ddb0"), arg_61("600d")),
      v_67 = arg_61("c2ec"),
      v_68 = arg_61("c1df"),
      v_69 = arg_61.n(v_68),
      v_70 = arg_61("cadb"),
      v_71 = arg_61("7278"),
      v_72 = arg_61("cf45"),
      v_73 = arg_61("e39e"),
      v_74 = (arg_61("5c3a"), {
        mixins: [arg_61("b1a4").a],
        name: "DataHistoryQueryReport",
        i18n: arg_61("89fe"),
        components: {},
        props: {
          tablePagination: {
            type: Object,
            default: function () {
              return {
                pageSize: 15,
                showSizeChanger: !0,
                showTotal: function (arg_97) {
                  return "".concat(arg_97);
                }
              };
            },
            required: !0
          },
          fitHeight: {
            type: Number,
            default: 0
          }
        },
        computed: {
          tableScroll: function () {
            var v_99 = this.fitHeight > 0 ? this.fitScrollY : 0;
            return Object(v_65.a)(Object(v_65.a)({
              x: "max-content"
            }, v_99 > 0 ? {
              y: v_99
            } : {}), {}, {
              scrollToFirstRowOnChange: !0
            });
          },
          getWindowColMd: function () {
            return "Diy" === this.SelectDateType ? 10 : 8;
          },
          getWindowInputWidth: function () {
            return window.innerWidth < 992 ? "100%" : "Diy" === this.SelectDateType ? "180px" : "100%";
          }
        },
        data: function () {
          return {
            moment: v_69.a,
            dataWindows: 30,
            pagination: {
              pageSize: 15,
              showSizeChanger: !0,
              showTotal: null
            },
            dataZ: [],
            valueData: "",
            treePageSize: 100,
            scrollPage: 1,
            frontDataZ: [],
            fitScrollY: 0,
            loadExecl: null,
            isLoadExecl: !1,
            exportName: "",
            json_fields_cn: {
              "记录时间": {
                field: "MainTime",
                callback: function (arg_101) {
                  return Object(v_72.a)(arg_101, "yyyy-MM-dd hh:mm:ss");
                }
              }
            },
            json_fields_en: {
              "Record Time": {
                field: "MainTime",
                callback: function (arg_103) {
                  return Object(v_72.a)(arg_103, "yyyy-MM-dd hh:mm:ss");
                }
              }
            },
            json_fields: {},
            json_meta: [[{
              key: "charset",
              value: "utf-8"
            }]],
            SelectDateType: "Day",
            SelectDevice: [],
            SelectDateRange: Object(v_70.a)(Date.now(), "YYYY-MM-DD"),
            DiyDateValue: Object(v_71.b)(),
            SelectAlarmData: [],
            deviceTreeData: [],
            AlarmDataTree: [],
            form: this.$form.createForm(this),
            messageShowLoad: !1,
            advanced: !0,
            refIconLoading: !1,
            baseColumns: [{
              width: "180px",
              slotName: "reporting.DataHistory.RecordTime",
              scopedSlots: {
                customRender: "MainTime",
                title: "reporting.DataHistory.RecordTime"
              },
              dataIndex: "MainTime",
              fixed: "left",
              align: "center",
              customCell: function () {
                return {
                  style: {
                    whiteSpace: "nowrap",
                    overflow: "hidden",
                    textOverflow: "ellipsis"
                  }
                };
              }
            }],
            columns: [],
            dataSource: [],
            conditionExpress: "",
            selectedRows: [],
            rawApiData: [],
            cacheDeviceNames: [],
            cacheDataNames: []
          };
        },
        authorize: {
          deleteRecord: "delete"
        },
        mounted: function () {
          var v_105 = this;
          this.pagination.showTotal = function (arg_107) {
            return "".concat(v_105.$t("reporting.AlarmHistory.Total"), " ").concat(arg_107, " ").concat(v_105.$t("reporting.AlarmHistory.Records"));
          }, this.json_fields = "CN" === this.$i18n.locale ? Object(v_65.a)({}, this.json_fields_cn) : Object(v_65.a)({}, this.json_fields_en), this.exportName = "".concat(this.$t("reporting.AlarmHistory.exportName"), "_").concat(Object(v_72.a)(new Date(), "yyyy-MM-dd hh:mm:ss"), ".xls"), this.fitHeight > 0 && (this.$nextTick(function () {
            return v_105.updateFitScrollY();
          }), "undefined" != typeof ResizeObserver && (this._fitResizeObserver = new ResizeObserver(function () {
            return v_105.updateFitScrollY();
          }), this.$el && this._fitResizeObserver.observe(this.$el)), window.addEventListener("resize", this.updateFitScrollY));
        },
        activated: function () {
          this._hasBeenActivated && this.getMonitorTree(), this._hasBeenActivated = !0;
        },
        filters: {
          formatDate: function (arg_109) {
            return Object(v_72.a)(arg_109, "yyyy-MM-dd hh:mm:ss");
          }
        },
        created: function () {
          this.getMonitorTree(), this.columns = Object(v_64.a)(this.baseColumns);
        },
        updated: function () {
          this.fitHeight > 0 && this.updateFitScrollY();
        },
        beforeDestroy: function () {
          this._fitResizeObserver && (this._fitResizeObserver.disconnect(), this._fitResizeObserver = null), window.removeEventListener("resize", this.updateFitScrollY);
        },
        watch: {
          fitHeight: function () {
            var v_111 = this;
            this.$nextTick(function () {
              return v_111.updateFitScrollY();
            });
          },
          "$i18n.locale": function (arg_113) {
            this.json_fields = "CN" === arg_113 ? Object(v_65.a)({}, this.json_fields_cn) : Object(v_65.a)({}, this.json_fields_en), this.syncExportFields();
          }
        },
        methods: {
          formatChartTime: v_70.a,
          updateFitScrollY: function () {
            var v_115 = this;
            if (this.fitHeight > 0 && this.$el && !this._fitUpdating) {
              this._fitUpdating = !0, this.$nextTick(function () {
                v_115._fitUpdating = !1;
              });
              var v_116 = this.$el,
                v_117 = v_116.querySelector(".hist-query-form"),
                v_118 = v_116.querySelector(".ant-pagination"),
                v_119 = v_116.querySelector(".ant-card-body"),
                v_120 = 0;
              if (v_119) {
                var v_121 = window.getComputedStyle(v_119);
                v_120 = (parseFloat(v_121.paddingTop) || 0) + (parseFloat(v_121.paddingBottom) || 0);
              }
              var v_122 = v_117 ? v_117.offsetHeight : 0,
                v_123 = v_118 ? v_118.offsetHeight : 0,
                v_124 = v_116.querySelector(".ant-table-thead"),
                v_125 = v_124 ? v_124.offsetHeight : 39,
                v_126 = Math.floor(this.fitHeight - v_120 - v_122 - v_125 - v_123 - 14),
                v_127 = v_126 > 40 ? v_126 : 0;
              v_127 !== this.fitScrollY && (this.fitScrollY = v_127);
            }
          },
          getPopupContainer: function (arg_141) {
            return this.getUnscaledPopupContainer(arg_141);
          },
          chargeDateType: function (arg_143) {
            var v_144 = arg_143.target.value;
            "Day" === v_144 ? this.SelectDateRange = Object(v_70.a)(Date.now(), "YYYY-MM-DD") : "Weekly" === v_144 ? this.SelectDateRange = Object(v_71.c)() : "Month" === v_144 ? this.SelectDateRange = Object(v_70.a)(Date.now(), "YYYY-MM") : (this.DiyDateValue = Object(v_71.b)(), this.SelectDateRange = Object(v_71.a)(this.DiyDateValue));
          },
          SelectTreeDevice: function (arg_147, arg_148, arg_149) {
            this.GetDeviceModelDataList();
          },
          handleSearch: function (arg_153) {
            var v_154 = this;
            this.valueData = arg_153, arg_153 ? (this.frontDataZ = [], this.scrollPage = 1, this.dataZ.forEach(function (arg_157) {
              arg_157.name.indexOf(arg_153) >= 0 && v_154.frontDataZ.push(arg_157);
            }), this.allDataZ = this.frontDataZ, this.frontDataZ = this.frontDataZ.slice(0, 100)) : this.GetDeviceModelDataList();
          },
          handlePopupScroll: function (arg_159) {
            var v_160 = arg_159.target,
              v_161 = v_160.scrollHeight - v_160.scrollTop,
              v_162 = v_160.clientHeight;
            if (0 === v_161 && 0 === v_162) this.scrollPage = 1;else {
              if (v_161 < v_162 + 5) {
                this.scrollPage += 1;
                var v_163 = Math.min(this.treePageSize * this.scrollPage, this.dataZ.length),
                  v_164 = this.valueData ? this.allDataZ.slice(0, v_163) : this.dataZ.slice(0, v_163);
                this.frontDataZ = v_164;
              }
            }
          },
          handleExport: function () {
            var v_171 = this;
            return Object(v_63.a)(Object(v_62.a)().mark(function v_173() {
              return Object(v_62.a)().wrap(function (arg_175) {
                for (;;) switch (arg_175.prev = arg_175.next) {
                  case 0:
                    return v_171.isLoadExecl = !0, v_171.loadExecl = v_171.$message.loading(v_171.$t("reporting.AlarmHistory.LoadingExecl"), 0), arg_175.prev = 2, arg_175.next = 5, Object(v_73.a)(v_171.dataSource, v_171.json_fields, v_171.exportName.replace(".xls", ""));
                  case 5:
                    return arg_175.prev = 5, v_171.$message.destroy(v_171.loadExecl), v_171.isLoadExecl = !1, arg_175.finish(5);
                  case 9:
                  case "end":
                    return arg_175.stop();
                }
              }, v_173, null, [[2,, 5, 9]]);
            }))();
          },
          filterOption: function (arg_177, arg_178) {
            return arg_178.componentOptions.children[0].text.toLowerCase().indexOf(arg_177.toLowerCase()) >= 0;
          },
          GetDeviceModelDataList: function (arg_181) {
            var v_182 = this;
            this.AlarmDataTree = [], v_182.dataZ = [], v_182.frontDataZ = [];
            var v_183 = {
              SelectDevice: this.SelectDevice,
              getType: 2
            };
            Object(v_66.b)(v_183).then(function (arg_187) {
              0 === arg_187.data.code && (arg_187.data.list.forEach(function (arg_189) {
                arg_189.DataList && arg_189.DataList.length && arg_189.DataList.forEach(function (arg_191) {
                  v_182.dataZ.push(arg_191), v_182.AlarmDataTree.push(arg_191);
                });
              }), v_182.frontDataZ = v_182.dataZ.slice(0, 100));
            });
          },
          onDateChange: function (arg_193, arg_194) {
            this.SelectDateRange = arg_194;
          },
          onCustomDateChange: function (arg_197) {
            this.DiyDateValue = Array.isArray(arg_197) ? arg_197 : [], this.SelectDateRange = Object(v_71.a)(this.DiyDateValue);
          },
          onWeeklyDateChange: function (arg_199, arg_200) {
            this.SelectDateRange = arg_199 ? Object(v_71.c)(arg_199) : [];
          },
          getMonitorTree: function () {
            var v_203 = this;
            this.deviceTreeData = [], Object(v_66.j)().then(function (arg_205) {
              0 === arg_205.data.code && (v_203.deviceTreeData = arg_205.data.list);
            });
          },
          handleApiData: function (arg_207) {
            if (!arg_207 || !arg_207.length) return {
              tableData: [],
              deviceNames: [],
              dataNames: []
            };
            var v_208 = Array.from(new Set(arg_207.flatMap(function (arg_215) {
                return arg_215.Items.map(function (arg_217) {
                  return arg_217.DeviceName;
                });
              }))),
              v_209 = Array.from(new Set(arg_207.flatMap(function (arg_219) {
                return arg_219.Items.map(function (arg_221) {
                  return arg_221.DataName;
                });
              }))).sort(),
              v_210 = arg_207.map(function (arg_223, arg_224) {
                var v_225 = {
                  key: "row_".concat(arg_224, "_").concat(arg_223.MainTime),
                  MainTime: arg_223.MainTime
                };
                return v_208.forEach(function (arg_229) {
                  v_209.forEach(function (arg_231) {
                    var v_232 = arg_223.Items.find(function (arg_235) {
                      return arg_235.DeviceName === arg_229 && arg_235.DataName === arg_231;
                    });
                    v_225["".concat(arg_229, "_").concat(arg_231)] = v_232 ? v_232.DataValue : "-";
                  });
                }), v_225;
              });
            return {
              tableData: v_210,
              deviceNames: v_208,
              dataNames: v_209
            };
          },
          generateDynamicColumns: function (arg_237, arg_238) {
            return arg_237.length && arg_238.length ? arg_237.flatMap(function (arg_241) {
              return arg_238.map(function (arg_243) {
                return {
                  width: "".concat(88 / (arg_237.length * arg_238.length), "%"),
                  dataIndex: "".concat(arg_241, "_").concat(arg_243),
                  key: "".concat(arg_241, "_").concat(arg_243),
                  title: "".concat(arg_241, "(").concat(arg_243, ")"),
                  ellipsis: !0,
                  tooltip: !0,
                  sortable: !0,
                  align: "center",
                  sortMethod: function (arg_245, arg_246) {
                    return ("-" === arg_245 ? 0 : Number(arg_245)) - ("-" === arg_246 ? 0 : Number(arg_246));
                  }
                };
              });
            }) : [];
          },
          syncExportFields: function () {
            var v_249 = this;
            if (this.cacheDeviceNames.length && this.cacheDataNames.length) {
              var v_250 = "CN" === this.$i18n.locale;
              this.json_fields = v_250 ? Object(v_65.a)({}, this.json_fields_cn) : Object(v_65.a)({}, this.json_fields_en), this.cacheDeviceNames.forEach(function (arg_253) {
                v_249.cacheDataNames.forEach(function (arg_255) {
                  var v_256 = "".concat(arg_253, "_").concat(arg_255),
                    v_257 = "".concat(arg_253, "(").concat(arg_255, ")");
                  v_249.json_fields[v_257] = v_256;
                });
              });
            }
          },
          QueryHistoryDataList: function () {
            var v_261 = this;
            v_261.dataSource = [], v_261.columns = Object(v_64.a)(v_261.baseColumns);
            var v_262 = {
              deviceList: this.SelectDevice,
              dataList: this.SelectAlarmData,
              dateType: this.SelectDateType,
              dateRange: "Diy" === this.SelectDateType ? Object(v_71.a)(this.DiyDateValue) : this.SelectDateRange,
              dataWindows: parseInt(this.dataWindows)
            };
            "" === v_262.dateRange || Array.isArray(v_262.dateRange) && !v_262.dateRange[0] ? this.$message.error(this.$t("reporting.AlarmHistory.SelectDateError")) : (this.messageShowLoad = !0, Object(v_67.g)(v_262).then(function (arg_265) {
              if (0 === arg_265.data.code) {
                v_261.rawApiData = arg_265.data.list;
                var v_266 = v_261.handleApiData(v_261.rawApiData),
                  v_267 = v_266.tableData,
                  v_268 = v_266.deviceNames,
                  v_269 = v_266.dataNames;
                v_261.cacheDeviceNames = v_268, v_261.cacheDataNames = v_269, v_261.dataSource = v_267;
                var v_270 = v_261.generateDynamicColumns(v_268, v_269);
                v_261.columns = [].concat(Object(v_64.a)(v_261.baseColumns), Object(v_64.a)(v_270)), v_261.syncExportFields(), v_261.pagination.total = v_261.dataSource.length, v_261.exportName = "".concat(v_261.$t("reporting.DataHistory.exportName"), "_").concat(Object(v_72.a)(new Date(), "yyyy-MM-dd hh:mm:ss"), ".xls");
              } else v_261.$message.error(arg_265.data.msg || v_261.$t("reporting.AlarmHistory.QueryFail"));
              v_261.messageShowLoad = !1;
            }).catch(function (arg_277) {
              v_261.messageShowLoad = !1, v_261.$message.error(v_261.$t("reporting.AlarmHistory.QueryFail"));
            }));
          }
        }
      }),
      v_75 = v_74,
      v_76 = (arg_61("1817"), arg_61("2877")),
      v_77 = Object(v_76.a)(v_75, function () {
        var v_279 = this,
          v_280 = v_279._self._c;
        return v_280("a-card", [v_280("div", {
          staticClass: "hist-query-form"
        }, [v_280("a-form", {
          attrs: {
            layout: "horizontal"
          }
        }, [v_280("div", {
          class: v_279.advanced ? null : "fold"
        }, [v_280("a-row", [v_280("a-col", {
          attrs: {
            md: 8,
            sm: 24
          }
        }, [v_280("a-form-item", {
          attrs: {
            label: v_279.$t("reporting.AlarmHistory.DeviceList"),
            labelCol: {
              span: 5
            },
            wrapperCol: {
              span: 18,
              offset: 1
            }
          }
        }, [v_280("a-tree-select", {
          staticStyle: {
            width: "100%"
          },
          attrs: {
            "show-search": "",
            "tree-node-filter-prop": "title",
            getPopupContainer: v_279.getPopupContainer,
            "tree-checkable": "",
            "allow-clear": "",
            "dropdown-style": {
              maxHeight: "400px",
              overflow: "auto"
            },
            "tree-data": v_279.deviceTreeData,
            "replace-fields": {
              value: "key",
              title: "text"
            },
            placeholder: v_279.$t("reporting.AlarmHistory.DeviceList"),
            "tree-default-expand-all": ""
          },
          on: {
            change: v_279.SelectTreeDevice
          },
          model: {
            value: v_279.SelectDevice,
            callback: function (arg_283) {
              v_279.SelectDevice = arg_283;
            },
            expression: "SelectDevice"
          }
        })], 1)], 1), v_280("a-col", {
          attrs: {
            md: 8,
            sm: 24
          }
        }, [v_280("a-form-item", {
          attrs: {
            label: v_279.$t("reporting.AlarmHistory.DataList"),
            labelCol: {
              span: 5
            },
            wrapperCol: {
              span: 18,
              offset: 1
            }
          }
        }, [v_280("a-select", {
          staticStyle: {
            width: "100%"
          },
          attrs: {
            getPopupContainer: v_279.getPopupContainer,
            allowClear: "",
            "show-search": "",
            optionFilterProp: "children",
            mode: "multiple",
            "token-separators": [","]
          },
          on: {
            dropdownVisibleChange: v_279.GetDeviceModelDataList,
            popupScroll: v_279.handlePopupScroll,
            search: v_279.handleSearch
          },
          model: {
            value: v_279.SelectAlarmData,
            callback: function (arg_285) {
              v_279.SelectAlarmData = arg_285;
            },
            expression: "SelectAlarmData"
          }
        }, v_279._l(v_279.frontDataZ, function (arg_287, arg_288) {
          return v_280("a-select-option", {
            key: arg_288,
            attrs: {
              value: arg_287.uuid
            }
          }, [v_279._v(" " + v_279._s(v_279.$t(arg_287.name)) + " ")]);
        }), 1)], 1)], 1), v_280("a-col", {
          attrs: {
            md: 8,
            sm: 24
          }
        }, [v_280("a-form-item", {
          attrs: {
            label: v_279.$t("reporting.AlarmHistory.DateType"),
            labelCol: {
              span: 5
            },
            wrapperCol: {
              span: 18,
              offset: 1
            }
          }
        }, [v_280("a-radio-group", {
          on: {
            change: v_279.chargeDateType
          },
          model: {
            value: v_279.SelectDateType,
            callback: function (arg_291) {
              v_279.SelectDateType = arg_291;
            },
            expression: "SelectDateType"
          }
        }, [v_280("a-radio-button", {
          attrs: {
            value: "Day"
          }
        }, [v_279._v(" " + v_279._s(v_279.$t("reporting.AlarmHistory.DateDayType")) + " ")]), v_280("a-radio-button", {
          attrs: {
            value: "Weekly"
          }
        }, [v_279._v(" " + v_279._s(v_279.$t("reporting.AlarmHistory.DateWeeklyType")) + " ")]), v_280("a-radio-button", {
          attrs: {
            value: "Month"
          }
        }, [v_279._v(" " + v_279._s(v_279.$t("reporting.AlarmHistory.DateMonthType")) + " ")]), v_280("a-radio-button", {
          attrs: {
            value: "Diy"
          }
        }, [v_279._v(" " + v_279._s(v_279.$t("reporting.AlarmHistory.DateDiyType")) + " ")])], 1)], 1)], 1)], 1), v_280("a-row", [v_280("a-col", {
          attrs: {
            md: 8,
            sm: 24
          }
        }, [v_280("a-form-item", {
          attrs: {
            label: v_279.$t("reporting.AlarmHistory.SelectDate"),
            labelCol: {
              span: 5
            },
            wrapperCol: {
              span: 18,
              offset: 1
            }
          }
        }, ["Day" == v_279.SelectDateType ? v_280("a-date-picker", {
          staticStyle: {
            width: "100%"
          },
          attrs: {
            defaultValue: v_279.moment(v_279.formatChartTime(Date.now(), "YYYY-MM-DD"), "YYYY-MM-DD"),
            getCalendarContainer: v_279.getPopupContainer,
            size: "default",
            placeholder: v_279.$t("reporting.AlarmHistory.DateDayType")
          },
          on: {
            change: v_279.onDateChange
          }
        }) : v_279._e(), "Month" == v_279.SelectDateType ? v_280("a-month-picker", {
          staticStyle: {
            width: "100%"
          },
          attrs: {
            defaultValue: v_279.moment(v_279.formatChartTime(Date.now(), "YYYY-MM-DD"), "YYYY-MM-DD"),
            getCalendarContainer: v_279.getPopupContainer,
            size: "default",
            placeholder: v_279.$t("reporting.AlarmHistory.DateMonthType")
          },
          on: {
            change: v_279.onDateChange
          }
        }) : v_279._e(), "Weekly" == v_279.SelectDateType ? v_280("a-week-picker", {
          staticStyle: {
            width: "100%"
          },
          attrs: {
            defaultValue: v_279.moment(v_279.formatChartTime(Date.now(), "YYYY-MM-DD"), "YYYY-MM-DD"),
            getCalendarContainer: v_279.getPopupContainer,
            size: "default",
            placeholder: v_279.$t("reporting.AlarmHistory.DateWeeklyType")
          },
          on: {
            change: v_279.onWeeklyDateChange
          }
        }) : v_279._e(), "Diy" == v_279.SelectDateType ? v_280("a-range-picker", {
          attrs: {
            dropdownClassName: "data-history-date-picker-dropdown",
            getCalendarContainer: v_279.getPopupContainer,
            showTime: {
              defaultValue: [v_279.moment("00:00:00", "HH:mm:ss"), v_279.moment("23:59:59", "HH:mm:ss")]
            },
            format: "YYYY-MM-DD HH:mm:ss",
            size: "default"
          },
          on: {
            change: v_279.onCustomDateChange
          },
          model: {
            value: v_279.DiyDateValue,
            callback: function (arg_293) {
              v_279.DiyDateValue = arg_293;
            },
            expression: "DiyDateValue"
          }
        }) : v_279._e()], 1)], 1), v_280("a-col", {
          staticStyle: {
            "margin-left": "10px"
          },
          attrs: {
            md: v_279.getWindowColMd,
            sm: 24
          }
        }, [v_280("a-form-item", {
          attrs: {
            label: v_279.$t("reporting.AlarmHistory.TimeWindows"),
            labelCol: {
              span: 6
            },
            wrapperCol: {
              span: 10,
              offset: 1
            }
          }
        }, [v_280("a-input", {
          model: {
            value: v_279.dataWindows,
            callback: function (arg_295) {
              v_279.dataWindows = arg_295;
            },
            expression: "dataWindows"
          }
        })], 1)], 1), "Diy" == v_279.SelectDateType ? v_280("a-col", {
          attrs: {
            md: 3,
            sm: 24
          }
        }, [v_280("span", {
          staticStyle: {
            float: "right",
            "margin-top": "3px"
          }
        }, [v_280("a-button", {
          attrs: {
            disabled: v_279.messageShowLoad,
            type: "primary"
          },
          on: {
            click: v_279.QueryHistoryDataList
          }
        }, [v_279._v(v_279._s(v_279.$t("reporting.AlarmHistory.Query")))])], 1)]) : v_280("a-col", {
          attrs: {
            md: 2,
            sm: 24
          }
        }, [v_280("span", {
          staticStyle: {
            float: "right",
            "margin-top": "3px"
          }
        }, [v_280("a-button", {
          attrs: {
            disabled: v_279.messageShowLoad,
            type: "primary"
          },
          on: {
            click: v_279.QueryHistoryDataList
          }
        }, [v_279._v(v_279._s(v_279.$t("reporting.AlarmHistory.Query")))])], 1)]), v_280("a-col", {
          attrs: {
            md: 2,
            sm: 24
          }
        }, [v_280("span", {
          staticStyle: {
            float: "left",
            "margin-top": "3px"
          }
        }, [v_280("a-button", {
          staticStyle: {
            "margin-left": "5px"
          },
          attrs: {
            disabled: v_279.isLoadExecl || !v_279.dataSource.length,
            type: "default"
          },
          on: {
            click: v_279.handleExport
          }
        }, [v_279._v(v_279._s(v_279.$t("reporting.AlarmHistory.Export")))])], 1)])], 1)], 1)])], 1), v_280("a-spin", {
          staticStyle: {
            padding: "1px"
          },
          attrs: {
            spinning: v_279.messageShowLoad,
            tip: v_279.$t("diyReport.QueryLoading")
          }
        }, [v_279.dataSource.length || v_279.messageShowLoad ? v_280("a-table", {
          attrs: {
            pagination: v_279.tablePagination,
            columns: v_279.columns,
            "data-source": v_279.dataSource,
            rowKey: function (arg_297) {
              return arg_297.key;
            },
            scroll: v_279.tableScroll,
            bo: ""
          },
          scopedSlots: v_279._u([{
            key: "MainTime",
            fn: function (arg_299) {
              return v_280("span", {}, [v_279._v(" " + v_279._s(v_279._f("formatDate")(arg_299)) + " ")]);
            }
          }])
        }, [v_279._l(v_279.columns, function (arg_301, arg_302) {
          return v_280("template", {
            slot: arg_301.slotName
          }, [v_280("span", {
            key: arg_302
          }, [v_279._v(v_279._s(v_279.$t(arg_301.slotName)))])]);
        })], 2) : v_280("div", {
          staticStyle: {
            "text-align": "center",
            padding: "40px",
            color: "#999"
          }
        }, [v_279._v(" " + v_279._s(v_279.$t("reporting.AlarmHistory.NoData")) + " ")])], 1)], 1);
      }, [], !1, null, null, null);
    arg_60.default = v_77.exports;
  },
  b1a4: function (arg_305, arg_306, arg_307) {
    'use strict';

    var v_308 = arg_307("53ca");
    arg_307("b0c0"), arg_307("b64b"), arg_307("d3b7"), arg_307("0643"), arg_307("4e3e"), arg_307("159b"), arg_306.a = {
      data: function () {
        return {
          ismUnscaledPopupContainer: null
        };
      },
      methods: {
        getUnscaledPopupContainer: function (arg_313) {
          if ("undefined" == typeof document || !document.body) return arg_313 && arg_313.parentNode || this.$el;
          var v_314 = this.ismUnscaledPopupContainer;
          return v_314 && document.body.contains(v_314) || ((v_314 = document.createElement("div")).className = "ism-unscaled-popup-container", v_314.style.position = "absolute", v_314.style.left = "0", v_314.style.top = "0", v_314.style.width = "100%", v_314.style.height = "0", v_314.style.overflow = "visible", this.$el && this.$el.attributes && Array.prototype.forEach.call(this.$el.attributes, function (arg_317) {
            0 === arg_317.name.indexOf("data-v-") && v_314.setAttribute(arg_317.name, "");
          }), document.body.appendChild(v_314), this.ismUnscaledPopupContainer = v_314), this.syncUnscaledPopupTheme(), v_314;
        },
        syncUnscaledPopupTheme: function () {
          var v_319 = this.ismUnscaledPopupContainer;
          if (v_319) {
            for (var v_320 = {}, v_321 = this.$el; v_321 && 1 === v_321.nodeType;) v_321.style && Array.prototype.forEach.call(v_321.style, function (arg_327) {
              0 !== arg_327.indexOf("--") || Object.prototype.hasOwnProperty.call(v_320, arg_327) || (v_320[arg_327] = v_321.style.getPropertyValue(arg_327));
            }), v_321 = v_321.parentElement;
            Object.keys(v_320).forEach(function (arg_329) {
              v_319.style.setProperty(arg_329, v_320[arg_329]);
            });
            var v_322 = this.styleVar;
            v_322 && "object" === Object(v_308.a)(v_322) && Object.keys(v_322).forEach(function (arg_331) {
              0 === arg_331.indexOf("--") && v_319.style.setProperty(arg_331, v_322[arg_331]);
            });
          }
        },
        removeUnscaledPopupContainer: function () {
          var v_333 = this.ismUnscaledPopupContainer;
          v_333 && v_333.parentNode && v_333.parentNode.removeChild(v_333), this.ismUnscaledPopupContainer = null;
        }
      },
      beforeDestroy: function () {
        this.removeUnscaledPopupContainer();
      },
      updated: function () {
        this.syncUnscaledPopupTheme();
      }
    };
  },
  c2ec: function (arg_335, arg_336, arg_337) {
    'use strict';

    arg_337.d(arg_336, "b", function () {
      return v_342;
    }), arg_337.d(arg_336, "p", function () {
      return v_344;
    }), arg_337.d(arg_336, "f", function () {
      return v_346;
    }), arg_337.d(arg_336, "q", function () {
      return v_348;
    }), arg_337.d(arg_336, "r", function () {
      return v_350;
    }), arg_337.d(arg_336, "a", function () {
      return v_352;
    }), arg_337.d(arg_336, "o", function () {
      return v_354;
    }), arg_337.d(arg_336, "g", function () {
      return v_356;
    }), arg_337.d(arg_336, "h", function () {
      return v_358;
    }), arg_337.d(arg_336, "c", function () {
      return v_360;
    }), arg_337.d(arg_336, "e", function () {
      return v_362;
    }), arg_337.d(arg_336, "k", function () {
      return v_364;
    }), arg_337.d(arg_336, "i", function () {
      return v_366;
    }), arg_337.d(arg_336, "m", function () {
      return v_368;
    }), arg_337.d(arg_336, "l", function () {
      return v_370;
    }), arg_337.d(arg_336, "n", function () {
      return v_372;
    }), arg_337.d(arg_336, "j", function () {
      return v_374;
    }), arg_337.d(arg_336, "d", function () {
      return v_376;
    });
    var v_338 = arg_337("c7eb"),
      v_339 = arg_337("1da1"),
      v_340 = arg_337("7424"),
      v_341 = arg_337("b775");
    function v_342(arg_421) {
      return v_343.apply(this, arguments);
    }
    function v_343() {
      return (v_343 = Object(v_339.a)(Object(v_338.a)().mark(function v_424(arg_423) {
        return Object(v_338.a)().wrap(function (arg_427) {
          for (;;) switch (arg_427.prev = arg_427.next) {
            case 0:
              return arg_427.abrupt("return", Object(v_341.g)(v_340.GETHISTORYALARMLIST, v_341.b.POST, arg_423, {
                timeout: 600000000
              }));
            case 1:
            case "end":
              return arg_427.stop();
          }
        }, v_424);
      }))).apply(this, arguments);
    }
    function v_344(arg_429) {
      return v_345.apply(this, arguments);
    }
    function v_345() {
      return (v_345 = Object(v_339.a)(Object(v_338.a)().mark(function v_432(arg_431) {
        return Object(v_338.a)().wrap(function (arg_435) {
          for (;;) switch (arg_435.prev = arg_435.next) {
            case 0:
              return arg_435.abrupt("return", Object(v_341.g)(v_340.GETVIDEOALARMHISTORYLIST, v_341.b.POST, arg_431, {
                timeout: 600000
              }));
            case 1:
            case "end":
              return arg_435.stop();
          }
        }, v_432);
      }))).apply(this, arguments);
    }
    function v_346(arg_437) {
      return v_347.apply(this, arguments);
    }
    function v_347() {
      return (v_347 = Object(v_339.a)(Object(v_338.a)().mark(function v_440(arg_439) {
        return Object(v_338.a)().wrap(function (arg_443) {
          for (;;) switch (arg_443.prev = arg_443.next) {
            case 0:
              return arg_443.abrupt("return", Object(v_341.g)(v_340.GETHISTORYDATALIST, v_341.b.POST, arg_439, {
                timeout: 600000000
              }));
            case 1:
            case "end":
              return arg_443.stop();
          }
        }, v_440);
      }))).apply(this, arguments);
    }
    function v_348(arg_445) {
      return v_349.apply(this, arguments);
    }
    function v_349() {
      return (v_349 = Object(v_339.a)(Object(v_338.a)().mark(function v_448(arg_447) {
        return Object(v_338.a)().wrap(function (arg_451) {
          for (;;) switch (arg_451.prev = arg_451.next) {
            case 0:
              return arg_451.abrupt("return", Object(v_341.g)(v_340.GETHISTORYDATALIST, v_341.b.POST, arg_447, {
                timeout: 30000
              }));
            case 1:
            case "end":
              return arg_451.stop();
          }
        }, v_448);
      }))).apply(this, arguments);
    }
    function v_350(arg_453) {
      return v_351.apply(this, arguments);
    }
    function v_351() {
      return (v_351 = Object(v_339.a)(Object(v_338.a)().mark(function v_456(arg_455) {
        return Object(v_338.a)().wrap(function (arg_459) {
          for (;;) switch (arg_459.prev = arg_459.next) {
            case 0:
              return arg_459.abrupt("return", Object(v_341.g)(v_340.SAVEREPORTQUERYSCHEME, v_341.b.POST, arg_455));
            case 1:
            case "end":
              return arg_459.stop();
          }
        }, v_456);
      }))).apply(this, arguments);
    }
    function v_352(arg_461) {
      return v_353.apply(this, arguments);
    }
    function v_353() {
      return (v_353 = Object(v_339.a)(Object(v_338.a)().mark(function v_464(arg_463) {
        return Object(v_338.a)().wrap(function (arg_467) {
          for (;;) switch (arg_467.prev = arg_467.next) {
            case 0:
              return arg_467.abrupt("return", Object(v_341.g)(v_340.DELETEREPORTQUERYSCHEME, v_341.b.POST, arg_463));
            case 1:
            case "end":
              return arg_467.stop();
          }
        }, v_464);
      }))).apply(this, arguments);
    }
    function v_354(arg_469) {
      return v_355.apply(this, arguments);
    }
    function v_355() {
      return (v_355 = Object(v_339.a)(Object(v_338.a)().mark(function v_472(arg_471) {
        return Object(v_338.a)().wrap(function (arg_475) {
          for (;;) switch (arg_475.prev = arg_475.next) {
            case 0:
              return arg_475.abrupt("return", Object(v_341.g)(v_340.GETREPORTQUERYSCHEMELIST, v_341.b.POST, arg_471));
            case 1:
            case "end":
              return arg_475.stop();
          }
        }, v_472);
      }))).apply(this, arguments);
    }
    function v_356(arg_477) {
      return v_357.apply(this, arguments);
    }
    function v_357() {
      return (v_357 = Object(v_339.a)(Object(v_338.a)().mark(function v_480(arg_479) {
        return Object(v_338.a)().wrap(function (arg_483) {
          for (;;) switch (arg_483.prev = arg_483.next) {
            case 0:
              return arg_483.abrupt("return", Object(v_341.g)(v_340.GETHISTORYDATAREPORT, v_341.b.POST, arg_479, {
                timeout: 600000000
              }));
            case 1:
            case "end":
              return arg_483.stop();
          }
        }, v_480);
      }))).apply(this, arguments);
    }
    function v_358(arg_485) {
      return v_359.apply(this, arguments);
    }
    function v_359() {
      return (v_359 = Object(v_339.a)(Object(v_338.a)().mark(function v_488(arg_487) {
        return Object(v_338.a)().wrap(function (arg_491) {
          for (;;) switch (arg_491.prev = arg_491.next) {
            case 0:
              return arg_491.abrupt("return", Object(v_341.g)(v_340.GETDIYHISTORYDATALIST, v_341.b.POST, arg_487, {
                timeout: 600000000
              }));
            case 1:
            case "end":
              return arg_491.stop();
          }
        }, v_488);
      }))).apply(this, arguments);
    }
    function v_360(arg_493) {
      return v_361.apply(this, arguments);
    }
    function v_361() {
      return (v_361 = Object(v_339.a)(Object(v_338.a)().mark(function v_496(arg_495) {
        return Object(v_338.a)().wrap(function (arg_499) {
          for (;;) switch (arg_499.prev = arg_499.next) {
            case 0:
              return arg_499.abrupt("return", Object(v_341.g)(v_340.GETCHARTHISTORYDATALIST, v_341.b.POST, arg_495, {
                timeout: 600000000
              }));
            case 1:
            case "end":
              return arg_499.stop();
          }
        }, v_496);
      }))).apply(this, arguments);
    }
    function v_362(arg_501) {
      return v_363.apply(this, arguments);
    }
    function v_363() {
      return (v_363 = Object(v_339.a)(Object(v_338.a)().mark(function v_504(arg_503) {
        return Object(v_338.a)().wrap(function (arg_507) {
          for (;;) switch (arg_507.prev = arg_507.next) {
            case 0:
              return arg_507.abrupt("return", Object(v_341.g)(v_340.GETCHARTHISTORYTRENDDATALIST, v_341.b.POST, arg_503, {
                timeout: 600000000
              }));
            case 1:
            case "end":
              return arg_507.stop();
          }
        }, v_504);
      }))).apply(this, arguments);
    }
    function v_364(arg_509) {
      return v_365.apply(this, arguments);
    }
    function v_365() {
      return (v_365 = Object(v_339.a)(Object(v_338.a)().mark(function v_512(arg_511) {
        return Object(v_338.a)().wrap(function (arg_515) {
          for (;;) switch (arg_515.prev = arg_515.next) {
            case 0:
              return arg_515.abrupt("return", Object(v_341.g)(v_340.GETHISTORYHOUR, v_341.b.POST, arg_511, {
                timeout: 600000000
              }));
            case 1:
            case "end":
              return arg_515.stop();
          }
        }, v_512);
      }))).apply(this, arguments);
    }
    function v_366(arg_517) {
      return v_367.apply(this, arguments);
    }
    function v_367() {
      return (v_367 = Object(v_339.a)(Object(v_338.a)().mark(function v_520(arg_519) {
        return Object(v_338.a)().wrap(function (arg_523) {
          for (;;) switch (arg_523.prev = arg_523.next) {
            case 0:
              return arg_523.abrupt("return", Object(v_341.g)(v_340.GETHISTORYDIFFERENCEDAY, v_341.b.POST, arg_519, {
                timeout: 600000000
              }));
            case 1:
            case "end":
              return arg_523.stop();
          }
        }, v_520);
      }))).apply(this, arguments);
    }
    function v_368(arg_525) {
      return v_369.apply(this, arguments);
    }
    function v_369() {
      return (v_369 = Object(v_339.a)(Object(v_338.a)().mark(function v_528(arg_527) {
        return Object(v_338.a)().wrap(function (arg_531) {
          for (;;) switch (arg_531.prev = arg_531.next) {
            case 0:
              return arg_531.abrupt("return", Object(v_341.g)(v_340.GETHISTORYDIFFERENCEWEEKLY, v_341.b.POST, arg_527, {
                timeout: 600000000
              }));
            case 1:
            case "end":
              return arg_531.stop();
          }
        }, v_528);
      }))).apply(this, arguments);
    }
    function v_370(arg_533) {
      return v_371.apply(this, arguments);
    }
    function v_371() {
      return (v_371 = Object(v_339.a)(Object(v_338.a)().mark(function v_536(arg_535) {
        return Object(v_338.a)().wrap(function (arg_539) {
          for (;;) switch (arg_539.prev = arg_539.next) {
            case 0:
              return arg_539.abrupt("return", Object(v_341.g)(v_340.GETHISTORYDIFFERENCEMONTH, v_341.b.POST, arg_535, {
                timeout: 600000000
              }));
            case 1:
            case "end":
              return arg_539.stop();
          }
        }, v_536);
      }))).apply(this, arguments);
    }
    function v_372(arg_541) {
      return v_373.apply(this, arguments);
    }
    function v_373() {
      return (v_373 = Object(v_339.a)(Object(v_338.a)().mark(function v_544(arg_543) {
        return Object(v_338.a)().wrap(function (arg_547) {
          for (;;) switch (arg_547.prev = arg_547.next) {
            case 0:
              return arg_547.abrupt("return", Object(v_341.g)(v_340.GETHISTORYDIFFERENCEYEAR, v_341.b.POST, arg_543, {
                timeout: 600000000
              }));
            case 1:
            case "end":
              return arg_547.stop();
          }
        }, v_544);
      }))).apply(this, arguments);
    }
    function v_374(arg_549) {
      return v_375.apply(this, arguments);
    }
    function v_375() {
      return (v_375 = Object(v_339.a)(Object(v_338.a)().mark(function v_552(arg_551) {
        return Object(v_338.a)().wrap(function (arg_555) {
          for (;;) switch (arg_555.prev = arg_555.next) {
            case 0:
              return arg_555.abrupt("return", Object(v_341.g)(v_340.GETHISTORYDIYDIFFERENCEREPORT, v_341.b.POST, arg_551, {
                timeout: 600000000
              }));
            case 1:
            case "end":
              return arg_555.stop();
          }
        }, v_552);
      }))).apply(this, arguments);
    }
    function v_376(arg_557) {
      return v_377.apply(this, arguments);
    }
    function v_377() {
      return (v_377 = Object(v_339.a)(Object(v_338.a)().mark(function v_560(arg_559) {
        return Object(v_338.a)().wrap(function (arg_563) {
          for (;;) switch (arg_563.prev = arg_563.next) {
            case 0:
              return arg_563.abrupt("return", Object(v_341.g)(v_340.GETCHARTHISTORYTRENDDATABYDATE, v_341.b.POST, arg_559, {
                timeout: 600000000
              }));
            case 1:
            case "end":
              return arg_563.stop();
          }
        }, v_560);
      }))).apply(this, arguments);
    }
  }
}]);