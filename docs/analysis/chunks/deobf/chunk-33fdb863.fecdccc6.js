(window.webpackJsonp = window.webpackJsonp || []).push([["chunk-33fdb863"], {
  "20b6": function (arg_1, arg_2, arg_3) {
    'use strict';

    arg_3("c209");
  },
  7278: function (arg_7, arg_8, arg_9) {
    'use strict';

    arg_9.d(arg_8, "d", function () {
      return v_16;
    }), arg_9.d(arg_8, "c", function () {
      return v_18;
    }), arg_9.d(arg_8, "b", function () {
      return v_19;
    }), arg_9.d(arg_8, "a", function () {
      return v_20;
    });
    var v_10 = arg_9("7f45"),
      v_11 = arg_9.n(v_10),
      v_12 = arg_9("cadb"),
      v_13 = "YYYY-MM-DD",
      v_14 = "YYYY-MM-DD HH:mm:ss";
    function v_15() {
      return v_11.a.tz(Object(v_12.e)()).startOf("day");
    }
    function v_16() {
      return v_11.a.tz(Object(v_12.e)());
    }
    function v_17(arg_35) {
      var v_36 = Object(v_12.e)();
      return v_11.a.isMoment(arg_35) ? v_11.a.tz([arg_35.year(), arg_35.month(), arg_35.date(), arg_35.hour(), arg_35.minute(), arg_35.second(), arg_35.millisecond()], v_36) : arg_35 instanceof Date ? v_11.a.tz([arg_35.getFullYear(), arg_35.getMonth(), arg_35.getDate(), arg_35.getHours(), arg_35.getMinutes(), arg_35.getSeconds(), arg_35.getMilliseconds()], v_36) : v_11.a.tz(arg_35, [v_14, v_13], !0, v_36);
    }
    function v_18(arg_39) {
      var v_40 = null == arg_39 ? v_15() : v_17(arg_39);
      return v_40.isValid() ? [v_40.clone().startOf("isoWeek").format(v_13), v_40.clone().endOf("isoWeek").format(v_13)] : [];
    }
    function v_19(arg_43) {
      var v_44 = null == arg_43 ? v_15() : v_17(arg_43);
      return v_44.isValid() ? [v_44.clone().subtract(1, "day").startOf("day"), v_44.clone().endOf("day")] : [];
    }
    function v_20(arg_47) {
      if (!Array.isArray(arg_47) || 2 !== arg_47.length) return [];
      var v_48 = v_17(arg_47[0]),
        v_49 = v_17(arg_47[1]);
      return v_48.isValid() && v_49.isValid() ? [v_48.format(v_14), v_49.format(v_14)] : [];
    }
  },
  "9f9d": function (arg_53, arg_54, arg_55) {
    'use strict';

    arg_55.r(arg_54), arg_55("b0c0");
    var v_56 = arg_55("c7eb"),
      v_57 = arg_55("1da1"),
      v_58 = arg_55("2909"),
      v_59 = arg_55("5530"),
      v_60 = (arg_55("99af"), arg_55("7db0"), arg_55("5db7"), arg_55("a630"), arg_55("d81d"), arg_55("14d9"), arg_55("fb6a"), arg_55("4e82"), arg_55("73d9"), arg_55("a9e3"), arg_55("d3b7"), arg_55("ac1f"), arg_55("6062"), arg_55("1e70"), arg_55("79a4"), arg_55("c1a1"), arg_55("8b00"), arg_55("a4e7"), arg_55("1e5a"), arg_55("72c3"), arg_55("3ca3"), arg_55("5319"), arg_55("0643"), arg_55("fffc"), arg_55("cd1a"), arg_55("4e3e"), arg_55("a573"), arg_55("159b"), arg_55("ddb0"), arg_55("600d")),
      v_61 = arg_55("c2ec"),
      v_62 = arg_55("c1df"),
      v_63 = arg_55.n(v_62),
      v_64 = arg_55("cadb"),
      v_65 = arg_55("7278"),
      v_66 = arg_55("cf45"),
      v_67 = arg_55("e39e"),
      v_68 = (arg_55("5c3a"), arg_55("e1d3"), arg_55("90ea"), {
        mixins: [arg_55("b1a4").a],
        name: "DataHistoryQueryReport",
        i18n: arg_55("89fe"),
        components: {},
        props: {
          tablePagination: {
            type: Object,
            default: function () {
              return {
                pageSize: 15,
                showSizeChanger: !0,
                showTotal: function (arg_91) {
                  return "".concat(arg_91);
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
            var v_93 = this.fitHeight > 0 ? this.fitScrollY : 0;
            return Object(v_59.a)(Object(v_59.a)({
              x: "max-content"
            }, v_93 > 0 ? {
              y: v_93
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
            moment: v_63.a,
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
                callback: function (arg_95) {
                  return Object(v_66.a)(arg_95, "yyyy-MM-dd hh:mm:ss");
                }
              }
            },
            json_fields_en: {
              "Record Time": {
                field: "MainTime",
                callback: function (arg_97) {
                  return Object(v_66.a)(arg_97, "yyyy-MM-dd hh:mm:ss");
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
            SelectDateRange: Object(v_64.a)(Date.now(), "YYYY-MM-DD"),
            DiyDateValue: Object(v_65.b)(),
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
          var v_99 = this;
          this.pagination.showTotal = function (arg_101) {
            return "".concat(v_99.$t("reporting.AlarmHistory.Total"), " ").concat(arg_101, " ").concat(v_99.$t("reporting.AlarmHistory.Records"));
          }, this.json_fields = "CN" === this.$i18n.locale ? Object(v_59.a)({}, this.json_fields_cn) : Object(v_59.a)({}, this.json_fields_en), this.exportName = "".concat(this.$t("reporting.AlarmHistory.exportName"), "_").concat(Object(v_66.a)(new Date(), "yyyy-MM-dd hh:mm:ss"), ".xls"), this.fitHeight > 0 && (this.$nextTick(function () {
            return v_99.updateFitScrollY();
          }), "undefined" != typeof ResizeObserver && (this._fitResizeObserver = new ResizeObserver(function () {
            return v_99.updateFitScrollY();
          }), this.$el && this._fitResizeObserver.observe(this.$el)), window.addEventListener("resize", this.updateFitScrollY));
        },
        activated: function () {
          this._hasBeenActivated && this.getMonitorTree(), this._hasBeenActivated = !0;
        },
        filters: {
          formatDate: function (arg_103) {
            return Object(v_66.a)(arg_103, "yyyy-MM-dd hh:mm:ss");
          }
        },
        created: function () {
          this.getMonitorTree(), this.columns = Object(v_58.a)(this.baseColumns);
        },
        updated: function () {
          this.fitHeight > 0 && this.updateFitScrollY();
        },
        beforeDestroy: function () {
          this._fitResizeObserver && (this._fitResizeObserver.disconnect(), this._fitResizeObserver = null), window.removeEventListener("resize", this.updateFitScrollY);
        },
        watch: {
          fitHeight: function () {
            var v_105 = this;
            this.$nextTick(function () {
              return v_105.updateFitScrollY();
            });
          },
          "$i18n.locale": function (arg_107) {
            this.json_fields = "CN" === arg_107 ? Object(v_59.a)({}, this.json_fields_cn) : Object(v_59.a)({}, this.json_fields_en), this.syncExportFields();
          }
        },
        methods: {
          formatChartTime: v_64.a,
          updateFitScrollY: function () {
            var v_109 = this;
            if (this.fitHeight > 0 && this.$el && !this._fitUpdating) {
              this._fitUpdating = !0, this.$nextTick(function () {
                v_109._fitUpdating = !1;
              });
              var v_110 = this.$el,
                v_111 = v_110.querySelector(".hist-query-form"),
                v_112 = v_110.querySelector(".ant-pagination"),
                v_113 = v_110.querySelector(".ant-card-body"),
                v_114 = 0;
              if (v_113) {
                var v_115 = window.getComputedStyle(v_113);
                v_114 = (parseFloat(v_115.paddingTop) || 0) + (parseFloat(v_115.paddingBottom) || 0);
              }
              var v_116 = v_111 ? v_111.offsetHeight : 0,
                v_117 = v_112 ? v_112.offsetHeight : 0,
                v_118 = v_110.querySelector(".ant-table-thead"),
                v_119 = v_118 ? v_118.offsetHeight : 39,
                v_120 = Math.floor(this.fitHeight - v_114 - v_116 - v_119 - v_117 - 14),
                v_121 = v_120 > 40 ? v_120 : 0;
              v_121 !== this.fitScrollY && (this.fitScrollY = v_121);
            }
          },
          getPopupContainer: function (arg_135) {
            return this.getUnscaledPopupContainer(arg_135);
          },
          chargeDateType: function (arg_137) {
            var v_138 = arg_137.target.value;
            "Day" === v_138 ? this.SelectDateRange = Object(v_64.a)(Date.now(), "YYYY-MM-DD") : "Weekly" === v_138 ? this.SelectDateRange = Object(v_65.c)() : "Month" === v_138 ? this.SelectDateRange = Object(v_64.a)(Date.now(), "YYYY-MM") : (this.DiyDateValue = Object(v_65.b)(), this.SelectDateRange = Object(v_65.a)(this.DiyDateValue));
          },
          SelectTreeDevice: function (arg_141, arg_142, arg_143) {
            this.GetDeviceModelDataList();
          },
          handleSearch: function (arg_147) {
            var v_148 = this;
            this.valueData = arg_147, arg_147 ? (this.frontDataZ = [], this.scrollPage = 1, this.dataZ.forEach(function (arg_151) {
              arg_151.name.indexOf(arg_147) >= 0 && v_148.frontDataZ.push(arg_151);
            }), this.allDataZ = this.frontDataZ, this.frontDataZ = this.frontDataZ.slice(0, 100)) : this.GetDeviceModelDataList();
          },
          handlePopupScroll: function (arg_153) {
            var v_154 = arg_153.target,
              v_155 = v_154.scrollHeight - v_154.scrollTop,
              v_156 = v_154.clientHeight;
            if (0 === v_155 && 0 === v_156) this.scrollPage = 1;else {
              if (v_155 < v_156 + 5) {
                this.scrollPage += 1;
                var v_157 = Math.min(this.treePageSize * this.scrollPage, this.dataZ.length),
                  v_158 = this.valueData ? this.allDataZ.slice(0, v_157) : this.dataZ.slice(0, v_157);
                this.frontDataZ = v_158;
              }
            }
          },
          handleExport: function () {
            var v_165 = this;
            return Object(v_57.a)(Object(v_56.a)().mark(function v_167() {
              return Object(v_56.a)().wrap(function (arg_169) {
                for (;;) switch (arg_169.prev = arg_169.next) {
                  case 0:
                    return v_165.isLoadExecl = !0, v_165.loadExecl = v_165.$message.loading(v_165.$t("reporting.AlarmHistory.LoadingExecl"), 0), arg_169.prev = 2, arg_169.next = 5, Object(v_67.a)(v_165.dataSource, v_165.json_fields, v_165.exportName.replace(".xls", ""));
                  case 5:
                    return arg_169.prev = 5, v_165.$message.destroy(v_165.loadExecl), v_165.isLoadExecl = !1, arg_169.finish(5);
                  case 9:
                  case "end":
                    return arg_169.stop();
                }
              }, v_167, null, [[2,, 5, 9]]);
            }))();
          },
          filterOption: function (arg_171, arg_172) {
            return arg_172.componentOptions.children[0].text.toLowerCase().indexOf(arg_171.toLowerCase()) >= 0;
          },
          GetDeviceModelDataList: function (arg_175) {
            var v_176 = this;
            this.AlarmDataTree = [], v_176.dataZ = [], v_176.frontDataZ = [];
            var v_177 = {
              SelectDevice: this.SelectDevice,
              getType: 2
            };
            Object(v_60.b)(v_177).then(function (arg_181) {
              0 === arg_181.data.code && (arg_181.data.list.forEach(function (arg_183) {
                arg_183.DataList && arg_183.DataList.length && arg_183.DataList.forEach(function (arg_185) {
                  v_176.dataZ.push(arg_185), v_176.AlarmDataTree.push(arg_185);
                });
              }), v_176.frontDataZ = v_176.dataZ.slice(0, 100));
            });
          },
          onDateChange: function (arg_187, arg_188) {
            this.SelectDateRange = arg_188;
          },
          onCustomDateChange: function (arg_191) {
            this.DiyDateValue = Array.isArray(arg_191) ? arg_191 : [], this.SelectDateRange = Object(v_65.a)(this.DiyDateValue);
          },
          onWeeklyDateChange: function (arg_193, arg_194) {
            this.SelectDateRange = arg_193 ? Object(v_65.c)(arg_193) : [];
          },
          getMonitorTree: function () {
            var v_197 = this;
            this.deviceTreeData = [], Object(v_60.j)().then(function (arg_199) {
              0 === arg_199.data.code && (v_197.deviceTreeData = arg_199.data.list);
            });
          },
          handleApiData: function (arg_201) {
            if (!arg_201 || !arg_201.length) return {
              tableData: [],
              deviceNames: [],
              dataNames: []
            };
            var v_202 = Array.from(new Set(arg_201.flatMap(function (arg_209) {
                return arg_209.Items.map(function (arg_211) {
                  return arg_211.DeviceName;
                });
              }))),
              v_203 = Array.from(new Set(arg_201.flatMap(function (arg_213) {
                return arg_213.Items.map(function (arg_215) {
                  return arg_215.DataName;
                });
              }))).sort(),
              v_204 = arg_201.map(function (arg_217, arg_218) {
                var v_219 = {
                  key: "row_".concat(arg_218, "_").concat(arg_217.MainTime),
                  MainTime: arg_217.MainTime
                };
                return v_202.forEach(function (arg_223) {
                  v_203.forEach(function (arg_225) {
                    var v_226 = arg_217.Items.find(function (arg_229) {
                      return arg_229.DeviceName === arg_223 && arg_229.DataName === arg_225;
                    });
                    v_219["".concat(arg_223, "_").concat(arg_225)] = v_226 ? v_226.DataValue : "-";
                  });
                }), v_219;
              });
            return {
              tableData: v_204,
              deviceNames: v_202,
              dataNames: v_203
            };
          },
          generateDynamicColumns: function (arg_231, arg_232) {
            return arg_231.length && arg_232.length ? arg_231.flatMap(function (arg_235) {
              return arg_232.map(function (arg_237) {
                return {
                  width: "".concat(88 / (arg_231.length * arg_232.length), "%"),
                  dataIndex: "".concat(arg_235, "_").concat(arg_237),
                  key: "".concat(arg_235, "_").concat(arg_237),
                  title: "".concat(arg_235, "(").concat(arg_237, ")"),
                  ellipsis: !0,
                  tooltip: !0,
                  sortable: !0,
                  align: "center",
                  sortMethod: function (arg_239, arg_240) {
                    return ("-" === arg_239 ? 0 : Number(arg_239)) - ("-" === arg_240 ? 0 : Number(arg_240));
                  }
                };
              });
            }) : [];
          },
          syncExportFields: function () {
            var v_243 = this;
            if (this.cacheDeviceNames.length && this.cacheDataNames.length) {
              var v_244 = "CN" === this.$i18n.locale;
              this.json_fields = v_244 ? Object(v_59.a)({}, this.json_fields_cn) : Object(v_59.a)({}, this.json_fields_en), this.cacheDeviceNames.forEach(function (arg_247) {
                v_243.cacheDataNames.forEach(function (arg_249) {
                  var v_250 = "".concat(arg_247, "_").concat(arg_249),
                    v_251 = "".concat(arg_247, "(").concat(arg_249, ")");
                  v_243.json_fields[v_251] = v_250;
                });
              });
            }
          },
          QueryHistoryDataList: function () {
            var v_255 = this;
            v_255.dataSource = [], v_255.columns = Object(v_58.a)(v_255.baseColumns);
            var v_256 = {
              deviceList: this.SelectDevice,
              dataList: this.SelectAlarmData,
              dateType: this.SelectDateType,
              dateRange: "Diy" === this.SelectDateType ? Object(v_65.a)(this.DiyDateValue) : this.SelectDateRange,
              dataWindows: parseInt(this.dataWindows)
            };
            "" === v_256.dateRange || Array.isArray(v_256.dateRange) && !v_256.dateRange[0] ? this.$message.error(this.$t("reporting.AlarmHistory.SelectDateError")) : (this.messageShowLoad = !0, Object(v_61.g)(v_256).then(function (arg_259) {
              if (0 === arg_259.data.code) {
                v_255.rawApiData = arg_259.data.list;
                var v_260 = v_255.handleApiData(v_255.rawApiData),
                  v_261 = v_260.tableData,
                  v_262 = v_260.deviceNames,
                  v_263 = v_260.dataNames;
                v_255.cacheDeviceNames = v_262, v_255.cacheDataNames = v_263, v_255.dataSource = v_261;
                var v_264 = v_255.generateDynamicColumns(v_262, v_263);
                v_255.columns = [].concat(Object(v_58.a)(v_255.baseColumns), Object(v_58.a)(v_264)), v_255.syncExportFields(), v_255.pagination.total = v_255.dataSource.length, v_255.exportName = "".concat(v_255.$t("reporting.DataHistory.exportName"), "_").concat(Object(v_66.a)(new Date(), "yyyy-MM-dd hh:mm:ss"), ".xls");
              } else v_255.$message.error(arg_259.data.msg || v_255.$t("reporting.AlarmHistory.QueryFail"));
              v_255.messageShowLoad = !1;
            }).catch(function (arg_271) {
              v_255.messageShowLoad = !1, v_255.$message.error(v_255.$t("reporting.AlarmHistory.QueryFail"));
            }));
          }
        }
      }),
      v_69 = v_68,
      v_70 = (arg_55("20b6"), arg_55("2877")),
      v_71 = Object(v_70.a)(v_69, function () {
        var v_273 = this,
          v_274 = v_273._self._c;
        return v_274("a-card", [v_274("div", {
          staticClass: "hist-query-form"
        }, [v_274("a-form", {
          attrs: {
            layout: "horizontal"
          }
        }, [v_274("div", {
          class: v_273.advanced ? null : "fold"
        }, [v_274("a-row", [v_274("a-col", {
          attrs: {
            md: 8,
            sm: 24
          }
        }, [v_274("a-form-item", {
          attrs: {
            label: v_273.$t("reporting.AlarmHistory.DeviceList"),
            labelCol: {
              span: 5
            },
            wrapperCol: {
              span: 18,
              offset: 1
            }
          }
        }, [v_274("a-tree-select", {
          staticStyle: {
            width: "100%"
          },
          attrs: {
            "show-search": "",
            "tree-node-filter-prop": "title",
            getPopupContainer: v_273.getPopupContainer,
            "tree-checkable": "",
            "allow-clear": "",
            "dropdown-style": {
              maxHeight: "400px",
              overflow: "auto"
            },
            "tree-data": v_273.deviceTreeData,
            "replace-fields": {
              value: "key",
              title: "text"
            },
            placeholder: v_273.$t("reporting.AlarmHistory.DeviceList"),
            "tree-default-expand-all": ""
          },
          on: {
            change: v_273.SelectTreeDevice
          },
          model: {
            value: v_273.SelectDevice,
            callback: function (arg_277) {
              v_273.SelectDevice = arg_277;
            },
            expression: "SelectDevice"
          }
        })], 1)], 1), v_274("a-col", {
          attrs: {
            md: 8,
            sm: 24
          }
        }, [v_274("a-form-item", {
          attrs: {
            label: v_273.$t("reporting.AlarmHistory.DataList"),
            labelCol: {
              span: 5
            },
            wrapperCol: {
              span: 18,
              offset: 1
            }
          }
        }, [v_274("a-select", {
          staticStyle: {
            width: "100%"
          },
          attrs: {
            getPopupContainer: v_273.getPopupContainer,
            allowClear: "",
            "show-search": "",
            optionFilterProp: "children",
            mode: "multiple",
            "token-separators": [","]
          },
          on: {
            dropdownVisibleChange: v_273.GetDeviceModelDataList,
            popupScroll: v_273.handlePopupScroll,
            search: v_273.handleSearch
          },
          model: {
            value: v_273.SelectAlarmData,
            callback: function (arg_279) {
              v_273.SelectAlarmData = arg_279;
            },
            expression: "SelectAlarmData"
          }
        }, v_273._l(v_273.frontDataZ, function (arg_281, arg_282) {
          return v_274("a-select-option", {
            key: arg_282,
            attrs: {
              value: arg_281.uuid
            }
          }, [v_273._v(" " + v_273._s(v_273.$t(arg_281.name)) + " ")]);
        }), 1)], 1)], 1), v_274("a-col", {
          attrs: {
            md: 8,
            sm: 24
          }
        }, [v_274("a-form-item", {
          attrs: {
            label: v_273.$t("reporting.AlarmHistory.DateType"),
            labelCol: {
              span: 5
            },
            wrapperCol: {
              span: 18,
              offset: 1
            }
          }
        }, [v_274("a-radio-group", {
          on: {
            change: v_273.chargeDateType
          },
          model: {
            value: v_273.SelectDateType,
            callback: function (arg_285) {
              v_273.SelectDateType = arg_285;
            },
            expression: "SelectDateType"
          }
        }, [v_274("a-radio-button", {
          attrs: {
            value: "Day"
          }
        }, [v_273._v(" " + v_273._s(v_273.$t("reporting.AlarmHistory.DateDayType")) + " ")]), v_274("a-radio-button", {
          attrs: {
            value: "Weekly"
          }
        }, [v_273._v(" " + v_273._s(v_273.$t("reporting.AlarmHistory.DateWeeklyType")) + " ")]), v_274("a-radio-button", {
          attrs: {
            value: "Month"
          }
        }, [v_273._v(" " + v_273._s(v_273.$t("reporting.AlarmHistory.DateMonthType")) + " ")]), v_274("a-radio-button", {
          attrs: {
            value: "Diy"
          }
        }, [v_273._v(" " + v_273._s(v_273.$t("reporting.AlarmHistory.DateDiyType")) + " ")])], 1)], 1)], 1)], 1), v_274("a-row", [v_274("a-col", {
          attrs: {
            md: 8,
            sm: 24
          }
        }, [v_274("a-form-item", {
          attrs: {
            label: v_273.$t("reporting.AlarmHistory.SelectDate"),
            labelCol: {
              span: 5
            },
            wrapperCol: {
              span: 18,
              offset: 1
            }
          }
        }, ["Day" == v_273.SelectDateType ? v_274("a-date-picker", {
          staticStyle: {
            width: "100%"
          },
          attrs: {
            defaultValue: v_273.moment(v_273.formatChartTime(Date.now(), "YYYY-MM-DD"), "YYYY-MM-DD"),
            getCalendarContainer: v_273.getPopupContainer,
            size: "default",
            placeholder: v_273.$t("reporting.AlarmHistory.DateDayType")
          },
          on: {
            change: v_273.onDateChange
          }
        }) : v_273._e(), "Month" == v_273.SelectDateType ? v_274("a-month-picker", {
          staticStyle: {
            width: "100%"
          },
          attrs: {
            defaultValue: v_273.moment(v_273.formatChartTime(Date.now(), "YYYY-MM-DD"), "YYYY-MM-DD"),
            getCalendarContainer: v_273.getPopupContainer,
            size: "default",
            placeholder: v_273.$t("reporting.AlarmHistory.DateMonthType")
          },
          on: {
            change: v_273.onDateChange
          }
        }) : v_273._e(), "Weekly" == v_273.SelectDateType ? v_274("a-week-picker", {
          staticStyle: {
            width: "100%"
          },
          attrs: {
            defaultValue: v_273.moment(v_273.formatChartTime(Date.now(), "YYYY-MM-DD"), "YYYY-MM-DD"),
            getCalendarContainer: v_273.getPopupContainer,
            size: "default",
            placeholder: v_273.$t("reporting.AlarmHistory.DateWeeklyType")
          },
          on: {
            change: v_273.onWeeklyDateChange
          }
        }) : v_273._e(), "Diy" == v_273.SelectDateType ? v_274("a-range-picker", {
          attrs: {
            dropdownClassName: "data-history-date-picker-dropdown",
            getCalendarContainer: v_273.getPopupContainer,
            showTime: {
              defaultValue: [v_273.moment("00:00:00", "HH:mm:ss"), v_273.moment("23:59:59", "HH:mm:ss")]
            },
            format: "YYYY-MM-DD HH:mm:ss",
            size: "default"
          },
          on: {
            change: v_273.onCustomDateChange
          },
          model: {
            value: v_273.DiyDateValue,
            callback: function (arg_287) {
              v_273.DiyDateValue = arg_287;
            },
            expression: "DiyDateValue"
          }
        }) : v_273._e()], 1)], 1), v_274("a-col", {
          staticStyle: {
            "margin-left": "10px"
          },
          attrs: {
            md: v_273.getWindowColMd,
            sm: 24
          }
        }, [v_274("a-form-item", {
          attrs: {
            label: v_273.$t("reporting.AlarmHistory.TimeWindows"),
            labelCol: {
              span: 6
            },
            wrapperCol: {
              span: 10,
              offset: 1
            }
          }
        }, [v_274("a-input", {
          model: {
            value: v_273.dataWindows,
            callback: function (arg_289) {
              v_273.dataWindows = arg_289;
            },
            expression: "dataWindows"
          }
        })], 1)], 1), "Diy" == v_273.SelectDateType ? v_274("a-col", {
          attrs: {
            md: 3,
            sm: 24
          }
        }, [v_274("span", {
          staticStyle: {
            float: "right",
            "margin-top": "3px"
          }
        }, [v_274("a-button", {
          attrs: {
            disabled: v_273.messageShowLoad,
            type: "primary"
          },
          on: {
            click: v_273.QueryHistoryDataList
          }
        }, [v_273._v(v_273._s(v_273.$t("reporting.AlarmHistory.Query")))])], 1)]) : v_274("a-col", {
          attrs: {
            md: 2,
            sm: 24
          }
        }, [v_274("span", {
          staticStyle: {
            float: "right",
            "margin-top": "3px"
          }
        }, [v_274("a-button", {
          attrs: {
            disabled: v_273.messageShowLoad,
            type: "primary"
          },
          on: {
            click: v_273.QueryHistoryDataList
          }
        }, [v_273._v(v_273._s(v_273.$t("reporting.AlarmHistory.Query")))])], 1)]), v_274("a-col", {
          attrs: {
            md: 2,
            sm: 24
          }
        }, [v_274("span", {
          staticStyle: {
            float: "left",
            "margin-top": "3px"
          }
        }, [v_274("a-button", {
          staticStyle: {
            "margin-left": "5px"
          },
          attrs: {
            disabled: v_273.isLoadExecl || !v_273.dataSource.length,
            type: "default"
          },
          on: {
            click: v_273.handleExport
          }
        }, [v_273._v(v_273._s(v_273.$t("reporting.AlarmHistory.Export")))])], 1)])], 1)], 1)])], 1), v_274("a-spin", {
          staticStyle: {
            padding: "1px"
          },
          attrs: {
            spinning: v_273.messageShowLoad,
            tip: v_273.$t("diyReport.QueryLoading")
          }
        }, [v_273.dataSource.length || v_273.messageShowLoad ? v_274("a-table", {
          attrs: {
            pagination: v_273.tablePagination,
            columns: v_273.columns,
            "data-source": v_273.dataSource,
            rowKey: function (arg_291) {
              return arg_291.key;
            },
            scroll: v_273.tableScroll,
            bo: ""
          },
          scopedSlots: v_273._u([{
            key: "MainTime",
            fn: function (arg_293) {
              return v_274("span", {}, [v_273._v(" " + v_273._s(v_273._f("formatDate")(arg_293)) + " ")]);
            }
          }])
        }, [v_273._l(v_273.columns, function (arg_295, arg_296) {
          return v_274("template", {
            slot: arg_295.slotName
          }, [v_274("span", {
            key: arg_296
          }, [v_273._v(v_273._s(v_273.$t(arg_295.slotName)))])]);
        })], 2) : v_274("div", {
          staticStyle: {
            "text-align": "center",
            padding: "40px",
            color: "#999"
          }
        }, [v_273._v(" " + v_273._s(v_273.$t("reporting.AlarmHistory.NoData")) + " ")])], 1)], 1);
      }, [], !1, null, null, null);
    arg_54.default = v_71.exports;
  },
  b1a4: function (arg_299, arg_300, arg_301) {
    'use strict';

    var v_302 = arg_301("53ca");
    arg_301("b0c0"), arg_301("b64b"), arg_301("d3b7"), arg_301("0643"), arg_301("4e3e"), arg_301("159b"), arg_300.a = {
      data: function () {
        return {
          ismUnscaledPopupContainer: null
        };
      },
      methods: {
        getUnscaledPopupContainer: function (arg_307) {
          if ("undefined" == typeof document || !document.body) return arg_307 && arg_307.parentNode || this.$el;
          var v_308 = this.ismUnscaledPopupContainer;
          return v_308 && document.body.contains(v_308) || ((v_308 = document.createElement("div")).className = "ism-unscaled-popup-container", v_308.style.position = "absolute", v_308.style.left = "0", v_308.style.top = "0", v_308.style.width = "100%", v_308.style.height = "0", v_308.style.overflow = "visible", this.$el && this.$el.attributes && Array.prototype.forEach.call(this.$el.attributes, function (arg_311) {
            0 === arg_311.name.indexOf("data-v-") && v_308.setAttribute(arg_311.name, "");
          }), document.body.appendChild(v_308), this.ismUnscaledPopupContainer = v_308), this.syncUnscaledPopupTheme(), v_308;
        },
        syncUnscaledPopupTheme: function () {
          var v_313 = this.ismUnscaledPopupContainer;
          if (v_313) {
            for (var v_314 = {}, v_315 = this.$el; v_315 && 1 === v_315.nodeType;) v_315.style && Array.prototype.forEach.call(v_315.style, function (arg_321) {
              0 !== arg_321.indexOf("--") || Object.prototype.hasOwnProperty.call(v_314, arg_321) || (v_314[arg_321] = v_315.style.getPropertyValue(arg_321));
            }), v_315 = v_315.parentElement;
            Object.keys(v_314).forEach(function (arg_323) {
              v_313.style.setProperty(arg_323, v_314[arg_323]);
            });
            var v_316 = this.styleVar;
            v_316 && "object" === Object(v_302.a)(v_316) && Object.keys(v_316).forEach(function (arg_325) {
              0 === arg_325.indexOf("--") && v_313.style.setProperty(arg_325, v_316[arg_325]);
            });
          }
        },
        removeUnscaledPopupContainer: function () {
          var v_327 = this.ismUnscaledPopupContainer;
          v_327 && v_327.parentNode && v_327.parentNode.removeChild(v_327), this.ismUnscaledPopupContainer = null;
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
  c209: function (arg_329, arg_330, arg_331) {},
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