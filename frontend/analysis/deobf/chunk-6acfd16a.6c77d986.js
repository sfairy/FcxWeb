(window.webpackJsonp = window.webpackJsonp || []).push([["chunk-6acfd16a"], {
  "380e": function (arg_1, arg_2, arg_3) {
    'use strict';

    arg_3.r(arg_2), arg_3("b0c0"), arg_3("14d9"), arg_3("fb6a"), arg_3("d3b7"), arg_3("0643"), arg_3("4e3e"), arg_3("159b");
    var v_4 = arg_3("600d"),
      v_5 = arg_3("3d15"),
      v_6 = (arg_3("c1df"), arg_3("cf45")),
      v_7 = {
        name: "CurrentAlarm",
        i18n: arg_3("89fe"),
        components: {},
        data: function () {
          return {
            dataZ: [],
            valueData: "",
            treePageSize: 100,
            scrollPage: 1,
            frontDataZ: [],
            pagination: {
              pageSize: 15,
              showSizeChanger: !0
            },
            SelectDateType: "Day",
            SelectDevice: [],
            SelectDateRange: "",
            SelectAlarmData: [],
            deviceTreeData: [],
            AlarmDataTree: [],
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
                customRender: "name",
                title: "reporting.AlarmHistory.AlarmName"
              },
              dataIndex: "name"
            }, {
              width: "10%",
              slotName: "alarm.current.ShieldTime",
              scopedSlots: {
                customRender: "UpdatedAt",
                title: "alarm.current.ShieldTime"
              },
              dataIndex: "UpdatedAt"
            }, {
              width: "10%",
              slotName: "reporting.AlarmHistory.AlarmLevel",
              scopedSlots: {
                customRender: "AlarmLevel",
                title: "reporting.AlarmHistory.AlarmLevel"
              },
              dataIndex: "alarmLevel"
            }, {
              slotName: "dataModel.modelTableOpt",
              width: "10%",
              scopedSlots: {
                customRender: "action",
                title: "dataModel.modelTableOpt"
              }
            }],
            dataSource: [],
            conditionExpress: "",
            selectedRows: []
          };
        },
        authorize: {
          deleteRecord: "delete"
        },
        mounted: function () {
          this.getMonitorTree();
        },
        activated: function () {
          this._hasBeenActivated && this.getMonitorTree(), this._hasBeenActivated = !0;
        },
        filters: {
          formatDate: function (arg_19) {
            return Object(v_6.a)(arg_19, "yyyy-MM-dd hh:mm:ss");
          }
        },
        created: function () {
          this.GetDeviceModelDataList(), this.QueryAlarmList();
        },
        methods: {
          ShieldAlarm: function (arg_21, arg_22) {
            var v_23 = this;
            v_23.dataSource = [];
            var v_24 = {
              type: 2,
              update: {
                duid: arg_21.duid,
                uuid: arg_21.uuid,
                AlarmShield: arg_22
              }
            };
            this.messageShowLoad = !0, Object(v_5.g)(v_24).then(function (arg_29) {
              0 == arg_29.data.code && v_23.QueryAlarmList(), v_23.messageShowLoad = !1;
            }).catch(function () {
              v_23.$message.error(v_23.$t("loginPage.serverError"), 3);
            });
          },
          filterOption: function (arg_31, arg_32) {
            return arg_32.componentOptions.children[0].text.toLowerCase().indexOf(arg_31.toLowerCase()) >= 0;
          },
          handleSearch: function (arg_35) {
            var v_36 = this;
            this.valueData = arg_35, arg_35 ? (this.frontDataZ = [], this.scrollPage = 1, this.dataZ.forEach(function (arg_39) {
              arg_39.name.indexOf(arg_35) >= 0 && v_36.frontDataZ.push(arg_39);
            }), this.allDataZ = this.frontDataZ, this.frontDataZ = this.frontDataZ.slice(0, 100)) : this.GetDeviceModelDataList();
          },
          handlePopupScroll: function (arg_41) {
            var v_42 = arg_41.target,
              v_43 = v_42.scrollHeight - v_42.scrollTop,
              v_44 = v_42.clientHeight;
            if (0 === v_43 && 0 === v_44) this.scrollPage = 1;else {
              if (v_43 < v_44 + 5) {
                this.scrollPage = this.scrollPage + 1;
                var v_45 = this.scrollPage,
                  v_46 = this.treePageSize * (v_45 || 1),
                  v_47 = [],
                  v_48 = "";
                v_48 = this.dataZ.length > v_46 ? v_46 : this.dataZ.length, this.valueData ? this.allDataZ.forEach(function (arg_57, arg_58) {
                  arg_58 < v_48 && v_47.push(arg_57);
                }) : this.dataZ.forEach(function (arg_61, arg_62) {
                  arg_62 < v_48 && v_47.push(arg_61);
                }), this.frontDataZ = v_47;
              }
            }
          },
          SelectTreeDevice: function (arg_65, arg_66, arg_67) {
            this.GetDeviceModelDataList();
          },
          GetDeviceModelDataList: function () {
            var v_71 = this;
            this.AlarmDataTree = [], v_71.dataZ = [], v_71.frontDataZ = [];
            var v_72 = {
              SelectDevice: this.SelectDevice,
              getType: 1
            };
            Object(v_4.b)(v_72).then(function (arg_75) {
              if (0 == arg_75.data.code) {
                for (var v_76 = 0; v_76 < arg_75.data.list.length; v_76++) if (void 0 !== arg_75.data.list[v_76].DataList && null != arg_75.data.list[v_76].DataList) {
                  for (var v_77 = 0; v_77 < arg_75.data.list[v_76].DataList.length; v_77++) v_71.dataZ.push(arg_75.data.list[v_76].DataList[v_77]), v_71.AlarmDataTree.push(arg_75.data.list[v_76].DataList[v_77]);
                }
                v_71.frontDataZ = v_71.dataZ.slice(0, 100);
              }
            });
          },
          getMonitorTree: function () {
            var v_81 = this;
            this.deviceTreeData = [], Object(v_4.j)().then(function (arg_83) {
              0 == arg_83.data.code && (v_81.deviceTreeData = arg_83.data.list);
            });
          },
          QueryAlarmList: function () {
            var v_85 = this;
            v_85.dataSource = [];
            var v_86 = {
              deviceList: this.SelectDevice,
              dataList: this.SelectAlarmData
            };
            this.messageShowLoad = !0, Object(v_5.f)(v_86).then(function (arg_89) {
              0 == arg_89.data.code && (v_85.dataSource = arg_89.data.list), v_85.messageShowLoad = !1;
            }).catch(function () {
              v_85.$message.error(v_85.$t("loginPage.serverError"), 3);
            });
          }
        }
      },
      v_8 = (arg_3("d589"), arg_3("2877")),
      v_9 = Object(v_8.a)(v_7, function () {
        var v_91 = this,
          v_92 = v_91._self._c;
        return v_92("a-card", [v_92("div", [v_92("a-form", {
          attrs: {
            layout: "horizontal"
          }
        }, [v_92("div", {
          class: v_91.advanced ? null : "fold"
        }, [v_92("a-row", [v_92("a-col", {
          attrs: {
            md: 8,
            sm: 24
          }
        }, [v_92("a-form-item", {
          attrs: {
            label: v_91.$t("reporting.AlarmHistory.DeviceList"),
            labelCol: {
              span: 5
            },
            wrapperCol: {
              span: 18,
              offset: 1
            }
          }
        }, [v_92("a-tree-select", {
          staticStyle: {
            width: "100%"
          },
          attrs: {
            "show-search": "",
            "tree-node-filter-prop": "title",
            "tree-checkable": "",
            "allow-clear": "",
            "dropdown-style": {
              maxHeight: "400px",
              overflow: "auto"
            },
            "tree-data": v_91.deviceTreeData,
            "replace-fields": {
              value: "key",
              title: "text"
            },
            placeholder: v_91.$t("reporting.AlarmHistory.DeviceList"),
            "tree-default-expand-all": ""
          },
          on: {
            change: v_91.SelectTreeDevice
          },
          model: {
            value: v_91.SelectDevice,
            callback: function (arg_95) {
              v_91.SelectDevice = arg_95;
            },
            expression: "SelectDevice"
          }
        })], 1)], 1), v_92("a-col", {
          attrs: {
            md: 8,
            sm: 24
          }
        }, [v_92("a-form-item", {
          attrs: {
            label: v_91.$t("reporting.AlarmHistory.DataList"),
            labelCol: {
              span: 5
            },
            wrapperCol: {
              span: 18,
              offset: 1
            }
          }
        }, [v_92("a-select", {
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
            dropdownVisibleChange: v_91.GetDeviceModelDataList,
            popupScroll: v_91.handlePopupScroll,
            search: v_91.handleSearch
          },
          model: {
            value: v_91.SelectAlarmData,
            callback: function (arg_97) {
              v_91.SelectAlarmData = arg_97;
            },
            expression: "SelectAlarmData"
          }
        }, v_91._l(v_91.frontDataZ, function (arg_99, arg_100) {
          return v_92("a-select-option", {
            key: arg_100,
            attrs: {
              value: arg_99.uuid
            }
          }, [v_91._v(" " + v_91._s(v_91.$t(arg_99.name)) + " ")]);
        }), 1)], 1)], 1), v_92("a-col", {
          attrs: {
            md: 2,
            sm: 24
          }
        }, [v_92("span", {
          staticStyle: {
            float: "right",
            "margin-top": "3px"
          }
        }, [v_92("a-button", {
          attrs: {
            disabled: v_91.messageShowLoad,
            type: "primary"
          },
          on: {
            click: v_91.QueryAlarmList
          }
        }, [v_91._v(v_91._s(v_91.$t("reporting.AlarmHistory.Query")))])], 1)])], 1), v_92("a-row")], 1)])], 1), v_92("a-spin", {
          staticStyle: {
            padding: "1px"
          },
          attrs: {
            spinning: v_91.messageShowLoad,
            tip: "Loading..."
          }
        }, [v_92("a-table", {
          attrs: {
            pagination: v_91.pagination,
            columns: v_91.columns,
            "data-source": v_91.dataSource,
            rowKey: "ID"
          },
          scopedSlots: v_91._u([{
            key: "UpdatedAt",
            fn: function (arg_103) {
              return v_92("span", {}, [v_91._v(" " + v_91._s(v_91._f("formatDate")(arg_103)) + " ")]);
            }
          }, {
            key: "name",
            fn: function (arg_105) {
              return v_92("span", {}, [v_91._v(" " + v_91._s(v_91.$t(arg_105)) + " ")]);
            }
          }, {
            key: "AlarmLevel",
            fn: function (arg_107) {
              return v_92("span", {}, [0 == arg_107 ? v_92("a-tag", {
                staticStyle: {
                  "background-color": "#0099FF"
                }
              }, [v_91._v(" " + v_91._s(v_91.$t("dataModel.alarm.Tips")) + " ")]) : v_91._e(), 1 == arg_107 ? v_92("a-tag", {
                staticStyle: {
                  "background-color": "#0099FF"
                }
              }, [v_91._v(" " + v_91._s(v_91.$t("dataModel.alarm.Minor")) + " ")]) : v_91._e(), 2 == arg_107 ? v_92("a-tag", {
                staticStyle: {
                  "background-color": "yellow"
                }
              }, [v_91._v(" " + v_91._s(v_91.$t("dataModel.alarm.Importance")) + " ")]) : v_91._e(), 3 == arg_107 ? v_92("a-tag", {
                staticStyle: {
                  "background-color": "orange"
                }
              }, [v_91._v(" " + v_91._s(v_91.$t("dataModel.alarm.Urgency")) + " ")]) : 4 == arg_107 ? v_92("a-tag", {
                staticStyle: {
                  "background-color": "red"
                }
              }, [v_91._v(" " + v_91._s(v_91.$t("dataModel.alarm.Deadly")) + " ")]) : v_91._e()], 1);
            }
          }, {
            key: "action",
            fn: function (arg_109, arg_110) {
              return v_92("div", {}, [v_92("a-popconfirm", {
                attrs: {
                  title: v_91.$t("alarm.current.RestoreTips")
                },
                on: {
                  confirm: function (arg_113) {
                    return v_91.ShieldAlarm(arg_110, 0);
                  }
                }
              }, [v_92("a-icon", {
                staticStyle: {
                  color: "red"
                },
                attrs: {
                  slot: "icon",
                  type: "question-circle-o"
                },
                slot: "icon"
              }), v_92("a", {}, [v_92("a-icon", {
                attrs: {
                  type: "alert"
                }
              }), v_91._v(v_91._s(v_91.$t("alarm.current.Restore")))], 1)], 1)], 1);
            }
          }])
        }, [v_91._l(v_91.columns, function (arg_115, arg_116) {
          return v_92("template", {
            slot: arg_115.slotName
          }, [v_92("span", {
            key: arg_116
          }, [v_91._v(v_91._s(v_91.$t(arg_115.slotName)))])]);
        })], 2)], 1)], 1);
      }, [], !1, null, null, null);
    arg_2.default = v_9.exports;
  },
  d589: function (arg_119, arg_120, arg_121) {
    'use strict';

    arg_121("ec5e");
  },
  ec5e: function (arg_125, arg_126, arg_127) {}
}]);