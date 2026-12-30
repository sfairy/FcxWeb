(window.webpackJsonp = window.webpackJsonp || []).push([["chunk-4a0d9eb2"], {
  "2d1f": function (arg_1, arg_2, arg_3) {
    'use strict';

    arg_3("b876");
  },
  "6f1b": function (arg_7, arg_8, arg_9) {
    'use strict';

    arg_9.r(arg_8), arg_9("b0c0");
    var v_10 = arg_9("c7eb"),
      v_11 = arg_9("1da1"),
      v_12 = (arg_9("4de4"), arg_9("7db0"), arg_9("d81d"), arg_9("14d9"), arg_9("fb6a"), arg_9("b64b"), arg_9("d3b7"), arg_9("ac1f"), arg_9("6062"), arg_9("1e70"), arg_9("79a4"), arg_9("c1a1"), arg_9("8b00"), arg_9("a4e7"), arg_9("1e5a"), arg_9("72c3"), arg_9("3ca3"), arg_9("5319"), arg_9("498a"), arg_9("0643"), arg_9("2382"), arg_9("fffc"), arg_9("4e3e"), arg_9("a573"), arg_9("159b"), arg_9("ddb0"), arg_9("600d")),
      v_13 = arg_9("c2ec"),
      v_14 = arg_9("c1df"),
      v_15 = arg_9.n(v_14),
      v_16 = arg_9("cadb"),
      v_17 = arg_9("7278"),
      v_18 = arg_9("cf45"),
      v_19 = arg_9("e39e"),
      v_20 = (arg_9("5c3a"), arg_9("e1d3"), arg_9("90ea"), {
        name: "AlarmHistory",
        i18n: arg_9("89fe"),
        components: {
          VNodes: {
            functional: !0,
            render: function (arg_39, arg_40) {
              return arg_40.props.vnodes;
            }
          }
        },
        data: function () {
          var v_43 = this;
          return {
            moment: v_15.a,
            dataZ: [],
            valueData: "",
            treePageSize: 100,
            scrollPage: 1,
            frontDataZ: [],
            pagination: {
              pageSize: 15,
              showSizeChanger: !0
            },
            loadExecl: null,
            isLoadExecl: !1,
            exportName: "",
            json_fields_cn: {
              "名称": {
                field: "AlarmName",
                callback: function (arg_45) {
                  return v_43.$t(arg_45);
                }
              },
              "设备": "DeviceName",
              "告警时间": {
                field: "HappenTime",
                callback: function (arg_47) {
                  return Object(v_18.a)(arg_47, "yyyy-MM-dd hh:mm:ss");
                }
              },
              "告警信息": {
                field: "AlarmMessage",
                callback: function (arg_49) {
                  return v_43.$t(arg_49);
                }
              },
              "清除时间": {
                field: "ClearTime",
                callback: function (arg_51) {
                  return Object(v_18.a)(arg_51, "yyyy-MM-dd hh:mm:ss");
                }
              },
              "告警等级": {
                field: "alarmLevel",
                callback: function (arg_53) {
                  switch (arg_53) {
                    case 0:
                      return v_43.$t("dataModel.alarm.Tips");
                    case 1:
                      return v_43.$t("dataModel.alarm.Minor");
                    case 2:
                      return v_43.$t("dataModel.alarm.Importance");
                    case 3:
                      return v_43.$t("dataModel.alarm.Urgency");
                    case 4:
                      return v_43.$t("dataModel.alarm.Deadly");
                  }
                }
              },
              "保持时间": "KeepTime"
            },
            json_fields_en: {
              AlarmName: {
                field: "AlarmName",
                callback: function (arg_55) {
                  return v_43.$t(arg_55);
                }
              },
              DeviceName: "DeviceName",
              AlarmMessage: {
                field: "AlarmMessage",
                callback: function (arg_57) {
                  return v_43.$t(arg_57);
                }
              },
              HappenTime: {
                field: "HappenTime",
                callback: function (arg_59) {
                  return Object(v_18.a)(arg_59, "yyyy-MM-dd hh:mm:ss");
                }
              },
              ClearTime: {
                field: "ClearTime",
                callback: function (arg_61) {
                  return Object(v_18.a)(arg_61, "yyyy-MM-dd hh:mm:ss");
                }
              },
              AlarmLevel: {
                field: "alarmLevel",
                callback: function (arg_63) {
                  switch (arg_63) {
                    case 0:
                      return v_43.$t("dataModel.alarm.Tips");
                    case 1:
                      return v_43.$t("dataModel.alarm.Minor");
                    case 2:
                      return v_43.$t("dataModel.alarm.Importance");
                    case 3:
                      return v_43.$t("dataModel.alarm.Urgency");
                    case 4:
                      return v_43.$t("dataModel.alarm.Deadly");
                  }
                }
              },
              KeepTime: "KeepTime"
            },
            json_fields: {},
            json_meta: [[{
              " key ": " charset ",
              " value ": " utf- 8 "
            }]],
            SelectDateType: "Day",
            SelectDevice: [],
            SelectDateRange: Object(v_16.a)(Date.now(), "YYYY-MM-DD"),
            DiyDateValue: Object(v_17.b)(),
            SelectAlarmData: [],
            selectedQuerySchemeUuid: void 0,
            querySchemes: [],
            querySchemeModalVisible: !1,
            querySchemeSaving: !1,
            querySchemeName: "",
            querySchemeSaveAs: !1,
            deviceTreeData: [],
            AlarmDataTree: [],
            form: this.$form.createForm(this),
            messageShowLoad: !1,
            advanced: !0,
            refIconLoading: !1,
            columns: [{
              slotName: "reporting.AlarmHistory.DeviceName",
              width: "10%",
              scopedSlots: {
                customRender: "DeviceName",
                title: "reporting.AlarmHistory.DeviceName"
              },
              dataIndex: "DeviceName"
            }, {
              width: "10%",
              slotName: "reporting.AlarmHistory.AlarmName",
              scopedSlots: {
                customRender: "AlarmName",
                title: "reporting.AlarmHistory.AlarmName"
              },
              dataIndex: "AlarmName"
            }, {
              width: "10%",
              slotName: "dataModel.editData.AlarmMessage",
              scopedSlots: {
                customRender: "AlarmMessage",
                title: "dataModel.editData.AlarmMessage"
              },
              dataIndex: "AlarmMessage"
            }, {
              width: "10%",
              slotName: "reporting.AlarmHistory.HappenTime",
              scopedSlots: {
                customRender: "HappenTime",
                title: "reporting.AlarmHistory.HappenTime"
              },
              dataIndex: "HappenTime"
            }, {
              width: "10%",
              slotName: "reporting.AlarmHistory.ClearTime",
              scopedSlots: {
                customRender: "ClearTime",
                title: "reporting.AlarmHistory.ClearTime"
              },
              dataIndex: "ClearTime"
            }, {
              width: "7%",
              slotName: "reporting.AlarmHistory.AlarmLevel",
              scopedSlots: {
                customRender: "AlarmLevel",
                title: "reporting.AlarmHistory.AlarmLevel"
              },
              dataIndex: "AlarmLevel"
            }, {
              width: "7%",
              slotName: "reporting.AlarmHistory.KeepTime",
              scopedSlots: {
                customRender: "KeepTime",
                title: "reporting.AlarmHistory.KeepTime"
              },
              dataIndex: "KeepTime"
            }, {
              width: "12%",
              slotName: "maintenance.fields.workOrder",
              scopedSlots: {
                customRender: "WorkOrder",
                title: "maintenance.fields.workOrder"
              },
              dataIndex: "work_order_uuid"
            }],
            dataSource: [],
            conditionExpress: "",
            selectedRows: []
          };
        },
        authorize: {
          deleteQueryScheme: "delete"
        },
        mounted: function () {
          "CN" == this.$i18n.locale ? this.json_fields = this.json_fields_cn : this.json_fields = this.json_fields_en, this.exportName = this.$t("reporting.AlarmHistory.exportName") + "." + Object(v_18.a)(new Date(), "yyyy-MM-dd hh:mm:ss") + ".xls";
        },
        activated: function () {
          this._hasBeenActivated && this.getMonitorTree(), this._hasBeenActivated = !0;
        },
        filters: {
          formatDate: function (arg_65) {
            return Object(v_18.a)(arg_65, "yyyy-MM-dd hh:mm:ss");
          }
        },
        created: function () {
          this.getMonitorTree(), this.GetDeviceModelDataList(), this.getQuerySchemeList();
        },
        methods: {
          formatChartTime: v_16.a,
          chargeDateType: function (arg_67) {
            var v_68 = arg_67.target.value;
            if ("Day" == v_68) this.SelectDateRange = Object(v_16.a)(Date.now(), "YYYY-MM-DD");else {
              if ("Weekly" == v_68) this.SelectDateRange = Object(v_17.c)();else {
                if ("Month" == v_68) this.SelectDateRange = Object(v_16.a)(Date.now(), "YYYY-MM");else {
                  var v_69 = Object(v_17.d)();
                  this.SelectDateRange = [v_69.clone().subtract(1, "day"), v_69];
                }
              }
            }
          },
          handleSearch: function (arg_73) {
            var v_74 = this;
            this.valueData = arg_73, arg_73 ? (this.frontDataZ = [], this.scrollPage = 1, this.dataZ.forEach(function (arg_77) {
              arg_77.name.indexOf(arg_73) >= 0 && v_74.frontDataZ.push(arg_77);
            }), this.allDataZ = this.frontDataZ, this.frontDataZ = this.frontDataZ.slice(0, 100)) : this.GetDeviceModelDataList();
          },
          handlePopupScroll: function (arg_79) {
            var v_80 = arg_79.target,
              v_81 = v_80.scrollHeight - v_80.scrollTop,
              v_82 = v_80.clientHeight;
            if (0 === v_81 && 0 === v_82) this.scrollPage = 1;else {
              if (v_81 < v_82 + 5) {
                this.scrollPage = this.scrollPage + 1;
                var v_83 = this.scrollPage,
                  v_84 = this.treePageSize * (v_83 || 1),
                  v_85 = [],
                  v_86 = "";
                v_86 = this.dataZ.length > v_84 ? v_84 : this.dataZ.length, this.valueData ? this.allDataZ.forEach(function (arg_95, arg_96) {
                  arg_96 < v_86 && v_85.push(arg_95);
                }) : this.dataZ.forEach(function (arg_99, arg_100) {
                  arg_100 < v_86 && v_85.push(arg_99);
                }), this.frontDataZ = v_85;
              }
            }
          },
          handleExport: function () {
            var v_103 = this;
            return Object(v_11.a)(Object(v_10.a)().mark(function v_105() {
              return Object(v_10.a)().wrap(function (arg_107) {
                for (;;) switch (arg_107.prev = arg_107.next) {
                  case 0:
                    return v_103.isLoadExecl = !0, v_103.loadExecl = v_103.$message.loading(v_103.$t("reporting.DataHistory.LoadingExecl"), 0), arg_107.prev = 2, arg_107.next = 5, Object(v_19.a)(v_103.dataSource, v_103.json_fields, v_103.exportName.replace(".xls", ""));
                  case 5:
                    return arg_107.prev = 5, v_103.$message.destroy(v_103.loadExecl), v_103.isLoadExecl = !1, arg_107.finish(5);
                  case 9:
                  case "end":
                    return arg_107.stop();
                }
              }, v_105, null, [[2,, 5, 9]]);
            }))();
          },
          filterOption: function (arg_109, arg_110) {
            return arg_110.componentOptions.children[0].text.toLowerCase().indexOf(arg_109.toLowerCase()) >= 0;
          },
          parseSchemeList: function (arg_113) {
            if (Array.isArray(arg_113)) return arg_113;
            if ("string" != typeof arg_113 || "" === arg_113) return [];
            try {
              var v_114 = JSON.parse(arg_113);
              return Array.isArray(v_114) ? v_114 : [];
            } catch (v_117) {
              return [];
            }
          },
          getQuerySchemeList: function () {
            var v_119 = this;
            Object(v_13.o)({
              reportType: "alarm_history"
            }).then(function (arg_121) {
              0 === arg_121.data.code && (v_119.querySchemes = arg_121.data.list || []);
            });
          },
          getSelectedQueryScheme: function () {
            var v_123 = this;
            return this.querySchemes.find(function (arg_125) {
              return arg_125.uuid === v_123.selectedQuerySchemeUuid;
            });
          },
          applyQueryScheme: function (arg_127) {
            this.selectedQuerySchemeUuid = arg_127, this.handleQuerySchemeChange(arg_127);
          },
          handleQuerySchemeChange: function (arg_129) {
            var v_130 = this;
            return Object(v_11.a)(Object(v_10.a)().mark(function v_133() {
              var v_134;
              return Object(v_10.a)().wrap(function (arg_137) {
                for (;;) switch (arg_137.prev = arg_137.next) {
                  case 0:
                    if (arg_129) {
                      arg_137.next = 2;
                      break;
                    }
                    return arg_137.abrupt("return");
                  case 2:
                    if (v_134 = v_130.getSelectedQueryScheme()) {
                      arg_137.next = 5;
                      break;
                    }
                    return arg_137.abrupt("return");
                  case 5:
                    return v_130.SelectDevice = v_130.parseSchemeList(v_134.deviceList), v_130.SelectDateType = v_134.dateType || v_130.SelectDateType, arg_137.next = 9, v_130.GetDeviceModelDataList(!0);
                  case 9:
                    v_130.SelectAlarmData = v_130.parseSchemeList(v_134.dataList);
                  case 10:
                  case "end":
                    return arg_137.stop();
                }
              }, v_133);
            }))();
          },
          cleanSelectedAlarmData: function () {
            if (Array.isArray(this.SelectAlarmData) && 0 !== this.SelectAlarmData.length) {
              var v_139 = new Set(this.dataZ.map(function (arg_141) {
                return arg_141.uuid;
              }));
              this.SelectAlarmData = this.SelectAlarmData.filter(function (arg_143) {
                return v_139.has(arg_143);
              });
            }
          },
          openSaveQuerySchemeModal: function (arg_145) {
            if (this.SelectAlarmData && 0 !== this.SelectAlarmData.length) {
              var v_146 = arg_145 ? null : this.getSelectedQueryScheme();
              this.querySchemeSaveAs = arg_145, this.querySchemeName = v_146 ? v_146.name : "", this.querySchemeModalVisible = !0;
            } else this.$message.error(this.$t("status.msgPleaseSelectData"));
          },
          saveQueryScheme: function () {
            if (this.querySchemeName && "" !== this.querySchemeName.trim()) {
              var v_149 = this.querySchemeSaveAs ? null : this.getSelectedQueryScheme(),
                v_150 = {
                  uuid: v_149 ? v_149.uuid : "",
                  name: this.querySchemeName.trim(),
                  reportType: "alarm_history",
                  deviceList: this.SelectDevice,
                  dataList: this.SelectAlarmData,
                  dateType: this.SelectDateType
                },
                v_151 = this;
              this.querySchemeSaving = !0, Object(v_13.r)(v_150).then(function (arg_155) {
                0 === arg_155.data.code ? (v_151.$message.success(v_151.$t("status.msgSaveSuccess")), v_151.querySchemeModalVisible = !1, v_151.selectedQuerySchemeUuid = arg_155.data.data.uuid, v_151.getQuerySchemeList()) : v_151.$message.error(v_151.$t("status.msgSaveFailed"));
              }).finally(function () {
                v_151.querySchemeSaving = !1;
              });
            } else this.$message.error(this.$t("status.msgPleaseInputSchemeName"));
          },
          deleteQueryScheme: function () {
            var v_157 = this.getSelectedQueryScheme();
            if (v_157) {
              var v_158 = this;
              this.$confirm({
                title: v_158.$t("dataHistoryReport.confirmDeleteScheme"),
                onOk: function () {
                  return Object(v_13.a)({
                    uuid: v_157.uuid
                  }).then(function (arg_161) {
                    0 === arg_161.data.code ? (v_158.$message.success(v_158.$t("dataModel.deleteSuccess")), v_158.selectedQuerySchemeUuid = void 0, v_158.getQuerySchemeList()) : v_158.$message.error(v_158.$t("status.msgDeleteFailed"));
                  });
                }
              });
            }
          },
          SelectTreeDevice: function (arg_163, arg_164, arg_165) {
            this.GetDeviceModelDataList();
          },
          GetDeviceModelDataList: function (arg_169) {
            var v_170 = this;
            this.AlarmDataTree = [], v_170.dataZ = [], v_170.frontDataZ = [];
            var v_171 = {
              SelectDevice: this.SelectDevice,
              getType: 1
            };
            return Object(v_12.b)(v_171).then(function (arg_175) {
              if (0 == arg_175.data.code) {
                for (var v_176 = 0; v_176 < arg_175.data.list.length; v_176++) if (void 0 !== arg_175.data.list[v_176].DataList && null != arg_175.data.list[v_176].DataList) {
                  for (var v_177 = 0; v_177 < arg_175.data.list[v_176].DataList.length; v_177++) v_170.dataZ.push(arg_175.data.list[v_176].DataList[v_177]), v_170.AlarmDataTree.push(arg_175.data.list[v_176].DataList[v_177]);
                }
                v_170.frontDataZ = v_170.dataZ.slice(0, 100), arg_169 || v_170.cleanSelectedAlarmData();
              }
            });
          },
          onDateChange: function (arg_181, arg_182) {
            this.SelectDateRange = arg_182;
          },
          onCustomDateChange: function (arg_185) {
            this.DiyDateValue = Array.isArray(arg_185) ? arg_185 : [], this.SelectDateRange = Object(v_17.a)(this.DiyDateValue);
          },
          onWeeklyDateChange: function (arg_187, arg_188) {
            this.SelectDateRange = arg_187 ? Object(v_17.c)(arg_187) : [];
          },
          getMonitorTree: function () {
            var v_191 = this;
            this.deviceTreeData = [], Object(v_12.j)().then(function (arg_193) {
              0 == arg_193.data.code && (v_191.deviceTreeData = arg_193.data.list);
            });
          },
          QueryAlarmList: function () {
            var v_195 = this;
            v_195.dataSource = [];
            var v_196 = {
              deviceList: this.SelectDevice,
              dataList: this.SelectAlarmData,
              dateType: this.SelectDateType,
              dateRange: "Diy" === this.SelectDateType ? Object(v_17.a)(this.DiyDateValue) : this.SelectDateRange
            };
            "" != v_196.dateRange && "" != v_196.dateRange[0] ? (this.messageShowLoad = !0, Object(v_13.b)(v_196).then(function (arg_199) {
              0 == arg_199.data.code && (v_195.dataSource = arg_199.data.list), v_195.messageShowLoad = !1;
            })) : this.$message.error(this.$t("reporting.AlarmHistory.SelectDateError"));
          }
        }
      }),
      v_21 = (arg_9("2d1f"), arg_9("2877")),
      v_22 = Object(v_21.a)(v_20, function () {
        var v_201 = this,
          v_202 = v_201._self._c;
        return v_202("a-card", [v_202("div", [v_202("a-form", {
          attrs: {
            layout: "horizontal"
          }
        }, [v_202("div", {
          class: v_201.advanced ? null : "fold"
        }, [v_202("a-row", [v_202("a-col", {
          attrs: {
            md: 8,
            sm: 24
          }
        }, [v_202("a-form-item", {
          attrs: {
            label: v_201.$t("reporting.AlarmHistory.DeviceList"),
            labelCol: {
              span: 5
            },
            wrapperCol: {
              span: 18,
              offset: 1
            }
          }
        }, [v_202("a-tree-select", {
          staticStyle: {
            width: "100%"
          },
          attrs: {
            "tree-node-filter-prop": "title",
            "show-search": "",
            "tree-checkable": "",
            "allow-clear": "",
            "dropdown-style": {
              maxHeight: "400px",
              overflow: "auto"
            },
            "tree-data": v_201.deviceTreeData,
            "replace-fields": {
              value: "key",
              title: "text"
            },
            placeholder: v_201.$t("reporting.AlarmHistory.DeviceList"),
            "tree-default-expand-all": ""
          },
          on: {
            change: v_201.SelectTreeDevice
          },
          model: {
            value: v_201.SelectDevice,
            callback: function (arg_205) {
              v_201.SelectDevice = arg_205;
            },
            expression: "SelectDevice"
          }
        })], 1)], 1), v_202("a-col", {
          attrs: {
            md: 8,
            sm: 24
          }
        }, [v_202("a-form-item", {
          attrs: {
            label: v_201.$t("reporting.AlarmHistory.DataList"),
            labelCol: {
              span: 5
            },
            wrapperCol: {
              span: 18,
              offset: 1
            }
          }
        }, [v_202("a-select", {
          staticStyle: {
            width: "100%"
          },
          attrs: {
            allowClear: "",
            "show-search": "",
            optionFilterProp: "children",
            mode: "multiple",
            "token-separators": [","]
          },
          on: {
            dropdownVisibleChange: v_201.GetDeviceModelDataList,
            popupScroll: v_201.handlePopupScroll,
            search: v_201.handleSearch
          },
          scopedSlots: v_201._u([{
            key: "dropdownRender",
            fn: function (arg_207) {
              return v_202("div", {}, [v_202("div", {
                staticClass: "data-query-scheme-bar",
                on: {
                  mousedown: function (arg_209) {
                    arg_209.stopPropagation();
                  },
                  click: function (arg_211) {
                    arg_211.stopPropagation();
                  }
                }
              }, [v_202("span", {
                staticClass: "data-query-scheme-label"
              }, [v_201._v(v_201._s(v_201.$t("dataHistoryReport.queryScheme")))]), v_202("a-button", {
                staticClass: "data-query-scheme-action",
                attrs: {
                  size: "small",
                  type: "default",
                  icon: "save"
                },
                on: {
                  click: function (arg_213) {
                    arg_213.stopPropagation();
                  }
                }
              }), v_202("a-dropdown", [v_202("a-button", {
                staticClass: "data-query-scheme-more",
                attrs: {
                  size: "small",
                  type: "default",
                  icon: "more"
                },
                on: {
                  click: function (arg_215) {
                    arg_215.stopPropagation();
                  }
                }
              }), v_202("a-menu", {
                attrs: {
                  slot: "overlay"
                },
                slot: "overlay"
              }, [v_202("a-menu-item", {
                on: {
                  click: function (arg_217) {
                    return v_201.openSaveQuerySchemeModal(!0);
                  }
                }
              }, [v_201._v(v_201._s(v_201.$t("dataHistoryReport.saveAs")))]), v_202("a-menu-item", {
                attrs: {
                  disabled: !v_201.selectedQuerySchemeUuid
                },
                on: {
                  click: v_201.deleteQueryScheme
                }
              }, [v_201._v(v_201._s(v_201.$t("dataHistoryReport.deleteScheme")))])], 1)], 1)], 1), v_201.querySchemes.length > 0 ? v_202("div", {
                staticClass: "data-query-scheme-list",
                on: {
                  mousedown: function (arg_219) {
                    arg_219.stopPropagation();
                  },
                  click: function (arg_221) {
                    arg_221.stopPropagation();
                  }
                }
              }, v_201._l(v_201.querySchemes, function (arg_223) {
                return v_202("div", {
                  key: arg_223.uuid,
                  class: ["data-query-scheme-option", v_201.selectedQuerySchemeUuid === arg_223.uuid ? "active" : ""],
                  on: {
                    mousedown: function (arg_225) {
                      arg_225.preventDefault(), arg_225.stopPropagation();
                    },
                    click: function (arg_227) {
                      return arg_227.stopPropagation(), v_201.applyQueryScheme(arg_223.uuid);
                    }
                  }
                }, [v_202("a-icon", {
                  attrs: {
                    type: "profile"
                  }
                }), v_202("span", [v_201._v(v_201._s(arg_223.name))])], 1);
              }), 0) : v_202("div", {
                staticClass: "data-query-scheme-empty",
                on: {
                  mousedown: function (arg_229) {
                    arg_229.preventDefault(), arg_229.stopPropagation();
                  }
                }
              }, [v_201._v(v_201._s(v_201.$t("dataHistoryReport.noQueryScheme")))]), v_202("a-divider", {
                staticClass: "data-query-scheme-divider"
              }), v_202("v-nodes", {
                attrs: {
                  vnodes: arg_207
                }
              })], 1);
            }
          }]),
          model: {
            value: v_201.SelectAlarmData,
            callback: function (arg_231) {
              v_201.SelectAlarmData = arg_231;
            },
            expression: "SelectAlarmData"
          }
        }, v_201._l(v_201.frontDataZ, function (arg_233, arg_234) {
          return v_202("a-select-option", {
            key: arg_234,
            attrs: {
              value: arg_233.uuid
            }
          }, [v_201._v(" " + v_201._s(v_201.$t(arg_233.name)) + " ")]);
        }), 1)], 1)], 1), v_202("a-col", {
          attrs: {
            md: 8,
            sm: 24
          }
        }, [v_202("a-form-item", {
          attrs: {
            label: v_201.$t("reporting.AlarmHistory.DateType"),
            labelCol: {
              span: 5
            },
            wrapperCol: {
              span: 18,
              offset: 1
            }
          }
        }, [v_202("a-radio-group", {
          on: {
            change: v_201.chargeDateType
          },
          model: {
            value: v_201.SelectDateType,
            callback: function (arg_237) {
              v_201.SelectDateType = arg_237;
            },
            expression: "SelectDateType"
          }
        }, [v_202("a-radio-button", {
          attrs: {
            value: "Day"
          }
        }, [v_201._v(" " + v_201._s(v_201.$t("reporting.AlarmHistory.DateDayType")) + " ")]), v_202("a-radio-button", {
          attrs: {
            value: "Weekly"
          }
        }, [v_201._v(" " + v_201._s(v_201.$t("reporting.AlarmHistory.DateWeeklyType")) + " ")]), v_202("a-radio-button", {
          attrs: {
            value: "Month"
          }
        }, [v_201._v(" " + v_201._s(v_201.$t("reporting.AlarmHistory.DateMonthType")) + " ")]), v_202("a-radio-button", {
          attrs: {
            value: "Diy"
          }
        }, [v_201._v(" " + v_201._s(v_201.$t("reporting.AlarmHistory.DateDiyType")) + " ")])], 1)], 1)], 1)], 1), v_202("a-row", [v_202("a-col", {
          attrs: {
            md: 8,
            sm: 24
          }
        }, [v_202("a-form-item", {
          attrs: {
            label: v_201.$t("reporting.AlarmHistory.SelectDate"),
            labelCol: {
              span: 5
            },
            wrapperCol: {
              span: 18,
              offset: 1
            }
          }
        }, ["Day" == v_201.SelectDateType ? v_202("a-date-picker", {
          staticStyle: {
            width: "100%"
          },
          attrs: {
            defaultValue: v_201.moment(v_201.formatChartTime(Date.now(), "YYYY-MM-DD"), "YYYY-MM-DD"),
            size: "default",
            placeholder: v_201.$t("reporting.AlarmHistory.DateDayType")
          },
          on: {
            change: v_201.onDateChange
          }
        }) : v_201._e(), "Month" == v_201.SelectDateType ? v_202("a-month-picker", {
          staticStyle: {
            width: "100%"
          },
          attrs: {
            defaultValue: v_201.moment(v_201.formatChartTime(Date.now(), "YYYY-MM-DD"), "YYYY-MM-DD"),
            size: "default",
            placeholder: v_201.$t("reporting.AlarmHistory.DateMonthType")
          },
          on: {
            change: v_201.onDateChange
          }
        }) : v_201._e(), "Weekly" == v_201.SelectDateType ? v_202("a-week-picker", {
          staticStyle: {
            width: "100%"
          },
          attrs: {
            defaultValue: v_201.moment(v_201.formatChartTime(Date.now(), "YYYY-MM-DD"), "YYYY-MM-DD"),
            size: "default",
            placeholder: v_201.$t("reporting.AlarmHistory.DateWeeklyType")
          },
          on: {
            change: v_201.onWeeklyDateChange
          }
        }) : v_201._e(), "Diy" == v_201.SelectDateType ? v_202("a-range-picker", {
          attrs: {
            dropdownClassName: "report-date-picker-dropdown",
            showTime: {
              defaultValue: [v_201.moment("00:00:00", "HH:mm:ss"), v_201.moment("23:59:59", "HH:mm:ss")]
            },
            format: "YYYY-MM-DD HH:mm:ss",
            size: "default"
          },
          on: {
            change: v_201.onCustomDateChange
          },
          model: {
            value: v_201.DiyDateValue,
            callback: function (arg_239) {
              v_201.DiyDateValue = arg_239;
            },
            expression: "DiyDateValue"
          }
        }) : v_201._e()], 1)], 1), "Diy" == v_201.SelectDateType ? v_202("a-col", {
          attrs: {
            md: 3,
            sm: 24
          }
        }, [v_202("span", {
          staticStyle: {
            float: "right",
            "margin-top": "3px"
          }
        }, [v_202("a-button", {
          attrs: {
            disabled: v_201.messageShowLoad,
            type: "primary"
          },
          on: {
            click: v_201.QueryAlarmList
          }
        }, [v_201._v(v_201._s(v_201.$t("reporting.AlarmHistory.Query")))])], 1)]) : v_202("a-col", {
          attrs: {
            md: 2,
            sm: 24
          }
        }, [v_202("span", {
          staticStyle: {
            float: "right",
            "margin-top": "3px"
          }
        }, [v_202("a-button", {
          attrs: {
            disabled: v_201.messageShowLoad,
            type: "primary"
          },
          on: {
            click: v_201.QueryAlarmList
          }
        }, [v_201._v(v_201._s(v_201.$t("reporting.AlarmHistory.Query")))])], 1)]), v_202("a-col", {
          attrs: {
            md: 2,
            sm: 24
          }
        }, [v_202("span", {
          staticStyle: {
            float: "left",
            "margin-top": "3px"
          }
        }, [v_202("a-button", {
          staticStyle: {
            "margin-left": "5px"
          },
          attrs: {
            disabled: v_201.isLoadExecl,
            type: "default"
          },
          on: {
            click: v_201.handleExport
          }
        }, [v_201._v(v_201._s(v_201.$t("reporting.AlarmHistory.Export")))])], 1)])], 1)], 1)])], 1), v_202("a-spin", {
          staticStyle: {
            padding: "1px"
          },
          attrs: {
            spinning: v_201.messageShowLoad,
            tip: "Loading..."
          }
        }, [v_202("a-table", {
          attrs: {
            pagination: v_201.pagination,
            columns: v_201.columns,
            "data-source": v_201.dataSource,
            rowKey: "ID"
          },
          scopedSlots: v_201._u([{
            key: "AlarmName",
            fn: function (arg_241) {
              return v_202("span", {}, [v_201._v(" " + v_201._s(v_201.$t(arg_241)) + " ")]);
            }
          }, {
            key: "HappenTime",
            fn: function (arg_243) {
              return v_202("span", {}, [v_201._v(" " + v_201._s(v_201._f("formatDate")(arg_243)) + " ")]);
            }
          }, {
            key: "ClearTime",
            fn: function (arg_245) {
              return v_202("span", {}, [v_201._v(" " + v_201._s(v_201._f("formatDate")(arg_245)) + " ")]);
            }
          }, {
            key: "AlarmMessage",
            fn: function (arg_247) {
              return v_202("span", {}, [v_201._v(" " + v_201._s(v_201.$t(arg_247)) + " ")]);
            }
          }, {
            key: "AlarmLevel",
            fn: function (arg_249) {
              return v_202("span", {}, [0 == arg_249 ? v_202("a-tag", {
                staticStyle: {
                  "background-color": "#0099FF"
                }
              }, [v_201._v(" " + v_201._s(v_201.$t("dataModel.alarm.Tips")) + " ")]) : v_201._e(), 1 == arg_249 ? v_202("a-tag", {
                staticStyle: {
                  "background-color": "#0099FF"
                }
              }, [v_201._v(" " + v_201._s(v_201.$t("dataModel.alarm.Minor")) + " ")]) : v_201._e(), 2 == arg_249 ? v_202("a-tag", {
                staticStyle: {
                  "background-color": "yellow"
                }
              }, [v_201._v(" " + v_201._s(v_201.$t("dataModel.alarm.Importance")) + " ")]) : v_201._e(), 3 == arg_249 ? v_202("a-tag", {
                staticStyle: {
                  "background-color": "orange"
                }
              }, [v_201._v(" " + v_201._s(v_201.$t("dataModel.alarm.Urgency")) + " ")]) : 4 == arg_249 ? v_202("a-tag", {
                staticStyle: {
                  "background-color": "red"
                }
              }, [v_201._v(" " + v_201._s(v_201.$t("dataModel.alarm.Deadly")) + " ")]) : v_201._e()], 1);
            }
          }, {
            key: "WorkOrder",
            fn: function (arg_251, arg_252) {
              return v_202("span", {}, [v_201._v(" " + v_201._s(arg_252.work_order_title || arg_251 || "-") + " ")]);
            }
          }])
        }, [v_201._l(v_201.columns, function (arg_255, arg_256) {
          return v_202("template", {
            slot: arg_255.slotName
          }, [v_202("span", {
            key: arg_256
          }, [v_201._v(v_201._s(v_201.$t(arg_255.slotName)))])]);
        })], 2)], 1), v_202("a-modal", {
          attrs: {
            title: v_201.$t("dataHistoryReport.saveQueryScheme"),
            confirmLoading: v_201.querySchemeSaving
          },
          on: {
            ok: v_201.saveQueryScheme
          },
          model: {
            value: v_201.querySchemeModalVisible,
            callback: function (arg_259) {
              v_201.querySchemeModalVisible = arg_259;
            },
            expression: "querySchemeModalVisible"
          }
        }, [v_202("a-input", {
          attrs: {
            placeholder: v_201.$t("dataHistoryReport.inputSchemeName")
          },
          model: {
            value: v_201.querySchemeName,
            callback: function (arg_261) {
              v_201.querySchemeName = arg_261;
            },
            expression: "querySchemeName"
          }
        })], 1)], 1);
      }, [], !1, null, null, null);
    arg_8.default = v_22.exports;
  },
  7278: function (arg_263, arg_264, arg_265) {
    'use strict';

    arg_265.d(arg_264, "d", function () {
      return v_272;
    }), arg_265.d(arg_264, "c", function () {
      return v_274;
    }), arg_265.d(arg_264, "b", function () {
      return v_275;
    }), arg_265.d(arg_264, "a", function () {
      return v_276;
    });
    var v_266 = arg_265("7f45"),
      v_267 = arg_265.n(v_266),
      v_268 = arg_265("cadb"),
      v_269 = "YYYY-MM-DD",
      v_270 = "YYYY-MM-DD HH:mm:ss";
    function v_271() {
      return v_267.a.tz(Object(v_268.e)()).startOf("day");
    }
    function v_272() {
      return v_267.a.tz(Object(v_268.e)());
    }
    function v_273(arg_291) {
      var v_292 = Object(v_268.e)();
      return v_267.a.isMoment(arg_291) ? v_267.a.tz([arg_291.year(), arg_291.month(), arg_291.date(), arg_291.hour(), arg_291.minute(), arg_291.second(), arg_291.millisecond()], v_292) : arg_291 instanceof Date ? v_267.a.tz([arg_291.getFullYear(), arg_291.getMonth(), arg_291.getDate(), arg_291.getHours(), arg_291.getMinutes(), arg_291.getSeconds(), arg_291.getMilliseconds()], v_292) : v_267.a.tz(arg_291, [v_270, v_269], !0, v_292);
    }
    function v_274(arg_295) {
      var v_296 = null == arg_295 ? v_271() : v_273(arg_295);
      return v_296.isValid() ? [v_296.clone().startOf("isoWeek").format(v_269), v_296.clone().endOf("isoWeek").format(v_269)] : [];
    }
    function v_275(arg_299) {
      var v_300 = null == arg_299 ? v_271() : v_273(arg_299);
      return v_300.isValid() ? [v_300.clone().subtract(1, "day").startOf("day"), v_300.clone().endOf("day")] : [];
    }
    function v_276(arg_303) {
      if (!Array.isArray(arg_303) || 2 !== arg_303.length) return [];
      var v_304 = v_273(arg_303[0]),
        v_305 = v_273(arg_303[1]);
      return v_304.isValid() && v_305.isValid() ? [v_304.format(v_270), v_305.format(v_270)] : [];
    }
  },
  b876: function (arg_309, arg_310, arg_311) {},
  c2ec: function (arg_315, arg_316, arg_317) {
    'use strict';

    arg_317.d(arg_316, "b", function () {
      return v_322;
    }), arg_317.d(arg_316, "p", function () {
      return v_324;
    }), arg_317.d(arg_316, "f", function () {
      return v_326;
    }), arg_317.d(arg_316, "q", function () {
      return v_328;
    }), arg_317.d(arg_316, "r", function () {
      return v_330;
    }), arg_317.d(arg_316, "a", function () {
      return v_332;
    }), arg_317.d(arg_316, "o", function () {
      return v_334;
    }), arg_317.d(arg_316, "g", function () {
      return v_336;
    }), arg_317.d(arg_316, "h", function () {
      return v_338;
    }), arg_317.d(arg_316, "c", function () {
      return v_340;
    }), arg_317.d(arg_316, "e", function () {
      return v_342;
    }), arg_317.d(arg_316, "k", function () {
      return v_344;
    }), arg_317.d(arg_316, "i", function () {
      return v_346;
    }), arg_317.d(arg_316, "m", function () {
      return v_348;
    }), arg_317.d(arg_316, "l", function () {
      return v_350;
    }), arg_317.d(arg_316, "n", function () {
      return v_352;
    }), arg_317.d(arg_316, "j", function () {
      return v_354;
    }), arg_317.d(arg_316, "d", function () {
      return v_356;
    });
    var v_318 = arg_317("c7eb"),
      v_319 = arg_317("1da1"),
      v_320 = arg_317("7424"),
      v_321 = arg_317("b775");
    function v_322(arg_401) {
      return v_323.apply(this, arguments);
    }
    function v_323() {
      return (v_323 = Object(v_319.a)(Object(v_318.a)().mark(function v_404(arg_403) {
        return Object(v_318.a)().wrap(function (arg_407) {
          for (;;) switch (arg_407.prev = arg_407.next) {
            case 0:
              return arg_407.abrupt("return", Object(v_321.g)(v_320.GETHISTORYALARMLIST, v_321.b.POST, arg_403, {
                timeout: 600000000
              }));
            case 1:
            case "end":
              return arg_407.stop();
          }
        }, v_404);
      }))).apply(this, arguments);
    }
    function v_324(arg_409) {
      return v_325.apply(this, arguments);
    }
    function v_325() {
      return (v_325 = Object(v_319.a)(Object(v_318.a)().mark(function v_412(arg_411) {
        return Object(v_318.a)().wrap(function (arg_415) {
          for (;;) switch (arg_415.prev = arg_415.next) {
            case 0:
              return arg_415.abrupt("return", Object(v_321.g)(v_320.GETVIDEOALARMHISTORYLIST, v_321.b.POST, arg_411, {
                timeout: 600000
              }));
            case 1:
            case "end":
              return arg_415.stop();
          }
        }, v_412);
      }))).apply(this, arguments);
    }
    function v_326(arg_417) {
      return v_327.apply(this, arguments);
    }
    function v_327() {
      return (v_327 = Object(v_319.a)(Object(v_318.a)().mark(function v_420(arg_419) {
        return Object(v_318.a)().wrap(function (arg_423) {
          for (;;) switch (arg_423.prev = arg_423.next) {
            case 0:
              return arg_423.abrupt("return", Object(v_321.g)(v_320.GETHISTORYDATALIST, v_321.b.POST, arg_419, {
                timeout: 600000000
              }));
            case 1:
            case "end":
              return arg_423.stop();
          }
        }, v_420);
      }))).apply(this, arguments);
    }
    function v_328(arg_425) {
      return v_329.apply(this, arguments);
    }
    function v_329() {
      return (v_329 = Object(v_319.a)(Object(v_318.a)().mark(function v_428(arg_427) {
        return Object(v_318.a)().wrap(function (arg_431) {
          for (;;) switch (arg_431.prev = arg_431.next) {
            case 0:
              return arg_431.abrupt("return", Object(v_321.g)(v_320.GETHISTORYDATALIST, v_321.b.POST, arg_427, {
                timeout: 30000
              }));
            case 1:
            case "end":
              return arg_431.stop();
          }
        }, v_428);
      }))).apply(this, arguments);
    }
    function v_330(arg_433) {
      return v_331.apply(this, arguments);
    }
    function v_331() {
      return (v_331 = Object(v_319.a)(Object(v_318.a)().mark(function v_436(arg_435) {
        return Object(v_318.a)().wrap(function (arg_439) {
          for (;;) switch (arg_439.prev = arg_439.next) {
            case 0:
              return arg_439.abrupt("return", Object(v_321.g)(v_320.SAVEREPORTQUERYSCHEME, v_321.b.POST, arg_435));
            case 1:
            case "end":
              return arg_439.stop();
          }
        }, v_436);
      }))).apply(this, arguments);
    }
    function v_332(arg_441) {
      return v_333.apply(this, arguments);
    }
    function v_333() {
      return (v_333 = Object(v_319.a)(Object(v_318.a)().mark(function v_444(arg_443) {
        return Object(v_318.a)().wrap(function (arg_447) {
          for (;;) switch (arg_447.prev = arg_447.next) {
            case 0:
              return arg_447.abrupt("return", Object(v_321.g)(v_320.DELETEREPORTQUERYSCHEME, v_321.b.POST, arg_443));
            case 1:
            case "end":
              return arg_447.stop();
          }
        }, v_444);
      }))).apply(this, arguments);
    }
    function v_334(arg_449) {
      return v_335.apply(this, arguments);
    }
    function v_335() {
      return (v_335 = Object(v_319.a)(Object(v_318.a)().mark(function v_452(arg_451) {
        return Object(v_318.a)().wrap(function (arg_455) {
          for (;;) switch (arg_455.prev = arg_455.next) {
            case 0:
              return arg_455.abrupt("return", Object(v_321.g)(v_320.GETREPORTQUERYSCHEMELIST, v_321.b.POST, arg_451));
            case 1:
            case "end":
              return arg_455.stop();
          }
        }, v_452);
      }))).apply(this, arguments);
    }
    function v_336(arg_457) {
      return v_337.apply(this, arguments);
    }
    function v_337() {
      return (v_337 = Object(v_319.a)(Object(v_318.a)().mark(function v_460(arg_459) {
        return Object(v_318.a)().wrap(function (arg_463) {
          for (;;) switch (arg_463.prev = arg_463.next) {
            case 0:
              return arg_463.abrupt("return", Object(v_321.g)(v_320.GETHISTORYDATAREPORT, v_321.b.POST, arg_459, {
                timeout: 600000000
              }));
            case 1:
            case "end":
              return arg_463.stop();
          }
        }, v_460);
      }))).apply(this, arguments);
    }
    function v_338(arg_465) {
      return v_339.apply(this, arguments);
    }
    function v_339() {
      return (v_339 = Object(v_319.a)(Object(v_318.a)().mark(function v_468(arg_467) {
        return Object(v_318.a)().wrap(function (arg_471) {
          for (;;) switch (arg_471.prev = arg_471.next) {
            case 0:
              return arg_471.abrupt("return", Object(v_321.g)(v_320.GETDIYHISTORYDATALIST, v_321.b.POST, arg_467, {
                timeout: 600000000
              }));
            case 1:
            case "end":
              return arg_471.stop();
          }
        }, v_468);
      }))).apply(this, arguments);
    }
    function v_340(arg_473) {
      return v_341.apply(this, arguments);
    }
    function v_341() {
      return (v_341 = Object(v_319.a)(Object(v_318.a)().mark(function v_476(arg_475) {
        return Object(v_318.a)().wrap(function (arg_479) {
          for (;;) switch (arg_479.prev = arg_479.next) {
            case 0:
              return arg_479.abrupt("return", Object(v_321.g)(v_320.GETCHARTHISTORYDATALIST, v_321.b.POST, arg_475, {
                timeout: 600000000
              }));
            case 1:
            case "end":
              return arg_479.stop();
          }
        }, v_476);
      }))).apply(this, arguments);
    }
    function v_342(arg_481) {
      return v_343.apply(this, arguments);
    }
    function v_343() {
      return (v_343 = Object(v_319.a)(Object(v_318.a)().mark(function v_484(arg_483) {
        return Object(v_318.a)().wrap(function (arg_487) {
          for (;;) switch (arg_487.prev = arg_487.next) {
            case 0:
              return arg_487.abrupt("return", Object(v_321.g)(v_320.GETCHARTHISTORYTRENDDATALIST, v_321.b.POST, arg_483, {
                timeout: 600000000
              }));
            case 1:
            case "end":
              return arg_487.stop();
          }
        }, v_484);
      }))).apply(this, arguments);
    }
    function v_344(arg_489) {
      return v_345.apply(this, arguments);
    }
    function v_345() {
      return (v_345 = Object(v_319.a)(Object(v_318.a)().mark(function v_492(arg_491) {
        return Object(v_318.a)().wrap(function (arg_495) {
          for (;;) switch (arg_495.prev = arg_495.next) {
            case 0:
              return arg_495.abrupt("return", Object(v_321.g)(v_320.GETHISTORYHOUR, v_321.b.POST, arg_491, {
                timeout: 600000000
              }));
            case 1:
            case "end":
              return arg_495.stop();
          }
        }, v_492);
      }))).apply(this, arguments);
    }
    function v_346(arg_497) {
      return v_347.apply(this, arguments);
    }
    function v_347() {
      return (v_347 = Object(v_319.a)(Object(v_318.a)().mark(function v_500(arg_499) {
        return Object(v_318.a)().wrap(function (arg_503) {
          for (;;) switch (arg_503.prev = arg_503.next) {
            case 0:
              return arg_503.abrupt("return", Object(v_321.g)(v_320.GETHISTORYDIFFERENCEDAY, v_321.b.POST, arg_499, {
                timeout: 600000000
              }));
            case 1:
            case "end":
              return arg_503.stop();
          }
        }, v_500);
      }))).apply(this, arguments);
    }
    function v_348(arg_505) {
      return v_349.apply(this, arguments);
    }
    function v_349() {
      return (v_349 = Object(v_319.a)(Object(v_318.a)().mark(function v_508(arg_507) {
        return Object(v_318.a)().wrap(function (arg_511) {
          for (;;) switch (arg_511.prev = arg_511.next) {
            case 0:
              return arg_511.abrupt("return", Object(v_321.g)(v_320.GETHISTORYDIFFERENCEWEEKLY, v_321.b.POST, arg_507, {
                timeout: 600000000
              }));
            case 1:
            case "end":
              return arg_511.stop();
          }
        }, v_508);
      }))).apply(this, arguments);
    }
    function v_350(arg_513) {
      return v_351.apply(this, arguments);
    }
    function v_351() {
      return (v_351 = Object(v_319.a)(Object(v_318.a)().mark(function v_516(arg_515) {
        return Object(v_318.a)().wrap(function (arg_519) {
          for (;;) switch (arg_519.prev = arg_519.next) {
            case 0:
              return arg_519.abrupt("return", Object(v_321.g)(v_320.GETHISTORYDIFFERENCEMONTH, v_321.b.POST, arg_515, {
                timeout: 600000000
              }));
            case 1:
            case "end":
              return arg_519.stop();
          }
        }, v_516);
      }))).apply(this, arguments);
    }
    function v_352(arg_521) {
      return v_353.apply(this, arguments);
    }
    function v_353() {
      return (v_353 = Object(v_319.a)(Object(v_318.a)().mark(function v_524(arg_523) {
        return Object(v_318.a)().wrap(function (arg_527) {
          for (;;) switch (arg_527.prev = arg_527.next) {
            case 0:
              return arg_527.abrupt("return", Object(v_321.g)(v_320.GETHISTORYDIFFERENCEYEAR, v_321.b.POST, arg_523, {
                timeout: 600000000
              }));
            case 1:
            case "end":
              return arg_527.stop();
          }
        }, v_524);
      }))).apply(this, arguments);
    }
    function v_354(arg_529) {
      return v_355.apply(this, arguments);
    }
    function v_355() {
      return (v_355 = Object(v_319.a)(Object(v_318.a)().mark(function v_532(arg_531) {
        return Object(v_318.a)().wrap(function (arg_535) {
          for (;;) switch (arg_535.prev = arg_535.next) {
            case 0:
              return arg_535.abrupt("return", Object(v_321.g)(v_320.GETHISTORYDIYDIFFERENCEREPORT, v_321.b.POST, arg_531, {
                timeout: 600000000
              }));
            case 1:
            case "end":
              return arg_535.stop();
          }
        }, v_532);
      }))).apply(this, arguments);
    }
    function v_356(arg_537) {
      return v_357.apply(this, arguments);
    }
    function v_357() {
      return (v_357 = Object(v_319.a)(Object(v_318.a)().mark(function v_540(arg_539) {
        return Object(v_318.a)().wrap(function (arg_543) {
          for (;;) switch (arg_543.prev = arg_543.next) {
            case 0:
              return arg_543.abrupt("return", Object(v_321.g)(v_320.GETCHARTHISTORYTRENDDATABYDATE, v_321.b.POST, arg_539, {
                timeout: 600000000
              }));
            case 1:
            case "end":
              return arg_543.stop();
          }
        }, v_540);
      }))).apply(this, arguments);
    }
  }
}]);