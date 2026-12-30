(window.webpackJsonp = window.webpackJsonp || []).push([["chunk-5b3be599"], {
  1447: function (arg_1, arg_2, arg_3) {
    'use strict';

    arg_3.r(arg_2), arg_3("99af"), arg_3("d3b7"), arg_3("4d63"), arg_3("c607"), arg_3("ac1f"), arg_3("2c3e"), arg_3("25f0"), arg_3("1276");
    var v_4 = arg_3("2909"),
      v_5 = arg_3("c7eb"),
      v_6 = arg_3("53ca"),
      v_7 = arg_3("1da1"),
      v_8 = (arg_3("d9e2"), arg_3("4de4"), arg_3("caad"), arg_3("d81d"), arg_3("14d9"), arg_3("b0c0"), arg_3("00b4"), arg_3("2532"), arg_3("0643"), arg_3("2382"), arg_3("a573"), arg_3("684f")),
      v_9 = arg_3("7424"),
      v_10 = arg_3("e39e"),
      v_11 = [],
      v_12 = {
        name: "VirtualDeviceDataList",
        i18n: arg_3("89fe"),
        data: function () {
          var v_29 = this;
          return {
            isEdit: !1,
            pagination: {
              pageSize: 15,
              showSizeChanger: !0
            },
            localUpgradeUrl: v_9.LOCALUPGATEDATAMODEL + "/" + this.$route.params.uid,
            DataRecordType: 0,
            registerGroupListTable: !0,
            error: "",
            NodeIDAccessLevel: [],
            ShowRegisterLoading: !1,
            alarmStatus: 0,
            recordStatus: 0,
            searchText: "",
            searchInput: null,
            searchedColumn: "",
            EditForm: this.$form.createForm(this),
            RegisterForm: this.$form.createForm(this),
            selectDataTableUuid: [],
            rowSelection: {
              onSelect: this.onDataTableSelect,
              onSelectAll: this.onDataTableSelectAll
            },
            RegisterVisible: !1,
            editVisible: !1,
            messageShowLoad: !1,
            RegisterMessageShowLoad: !1,
            exportName: "VirtualDeviceDataModel",
            json_fields_cn: {
              "数据名称": "name",
              "数据类型": {
                field: "type",
                callback: function (arg_31) {
                  return v_29.getDataTypeText(arg_31);
                }
              },
              "读写权限": "auth",
              "数据单位": "unit",
              "转换表达式": "conversionExpression",
              "是否告警": {
                field: "alarm",
                callback: function (arg_33) {
                  return v_29.getYesNoText(arg_33);
                }
              },
              "告警等级": {
                field: "alarmLevel",
                callback: function (arg_35) {
                  return v_29.getAlarmLevelText(arg_35);
                }
              },
              "告警显示信息": "AlarmMessage",
              "告警消除信息": "AlarmClearMessage",
              "是否存储": {
                field: "record",
                callback: function (arg_37) {
                  return v_29.getYesNoText(arg_37);
                }
              },
              "存储类型(变化存储、定时存储、即时存储)": {
                field: "RecordType",
                callback: function (arg_39) {
                  return v_29.getRecordTypeText(arg_39);
                }
              },
              "定时时间": "recordInterval",
              "变化值": "RecordDataCharge",
              "描述": "Description",
              "模型类型(勿修改)": "modeltype",
              "数据ID(勿修改，留空即可新增)": "uuid"
            },
            registerGroupColumns: [{
              slotName: this.$t("dataModel.opcuaModel.NodeIDName"),
              scopedSlots: {
                filterDropdown: "filterDropdown",
                filterIcon: "filterIcon",
                customRender: "oidName",
                title: this.$t("dataModel.opcuaModel.NodeIDName")
              },
              width: "20%",
              dataIndex: "name",
              onFilter: function (arg_41, arg_42) {
                return arg_42.name.toString().toLowerCase().includes(arg_41.toLowerCase());
              },
              onFilterDropdownVisibleChange: function (arg_45) {
                arg_45 && setTimeout(function () {
                  v_29.searchInput.focus();
                }, 0);
              }
            }, {
              slotName: this.$t("dataModel.opcuaModel.NodeIDDataType"),
              scopedSlots: {
                customRender: "NodeIDDataType",
                title: this.$t("dataModel.opcuaModel.NodeIDDataType")
              },
              width: "10%",
              align: "center",
              dataIndex: "type"
            }, {
              slotName: this.$t("dataModel.opcuaModel.NodeIDAccessLevel"),
              scopedSlots: {
                customRender: "NodeIDAccessLevel",
                title: this.$t("dataModel.opcuaModel.NodeIDAccessLevel")
              },
              width: "15%",
              align: "center",
              dataIndex: "auth"
            }, {
              title: this.$t("dataModel.modelTableOpt"),
              width: "15%",
              scopedSlots: {
                customRender: "action"
              }
            }],
            dataSource: v_11,
            registerGroupDataSource: [],
            selectedRows: []
          };
        },
        created: function () {
          this.RESTFulDataList(), this.registerGroupListTable = !0;
        },
        activated: function () {},
        mounted: function () {},
        authorize: {
          deleteRecord: "delete"
        },
        methods: {
          handleExport: function () {
            var v_47 = this;
            return Object(v_7.a)(Object(v_5.a)().mark(function v_49() {
              var v_50;
              return Object(v_5.a)().wrap(function (arg_53) {
                for (;;) switch (arg_53.prev = arg_53.next) {
                  case 0:
                    return v_50 = v_47.registerGroupDataSource.map(function (arg_55) {
                      var v_56 = {};
                      for (var v_57 in v_47.json_fields_cn) {
                        var v_58 = v_47.json_fields_cn[v_57];
                        if ("string" == typeof v_58) v_56[v_57] = arg_55[v_58];else {
                          if ("object" === Object(v_6.a)(v_58) && v_58.field) {
                            var v_59 = arg_55[v_58.field];
                            v_56[v_57] = v_58.callback ? v_58.callback(v_59) : v_59;
                          }
                        }
                      }
                      return v_56["模型类型(勿修改)"] = 480, v_56;
                    }), arg_53.next = 3, Object(v_10.b)(v_50, v_47.json_fields_cn, v_47.exportName, "", !1);
                  case 3:
                  case "end":
                    return arg_53.stop();
                }
              }, v_49);
            }))();
          },
          beforeUpload: function () {
            this.$message.loading({
              content: this.$t("dataModel.opcuaModel.ImportNodeIDLoading"),
              loadingKey: "updatable",
              duration: 0
            });
          },
          localUpgradeCharge: function (arg_65) {
            if (this.messageShowLoad = !0, "done" === arg_65.file.status) {
              var v_66 = arg_65.file.response;
              this.$message.destroy(), 0 == v_66.Code ? (this.$message.success("".concat(arg_65.file.name, " ") + this.$t("dataModel.importSuccess")), this.RESTFulDataList()) : -2 == v_66.Code ? this.$message.error("".concat(arg_65.file.name, " ") + this.$t("dataModel.FormatError")) : this.$message.error("".concat(arg_65.file.name, " ") + this.$t("SystemUpgrade.UpgradeFileSaveError"));
            } else {
              if ("uploading" === arg_65.file.status) return;
            }
            this.messageShowLoad = !1;
          },
          getDataTypeText: function (arg_69) {
            return {
              1: "Boolean",
              2: "SByte",
              3: "Byte",
              4: "Int16",
              5: "UInt16",
              6: "Int32",
              7: "UInt32",
              8: "Int64",
              9: "UInt64",
              10: "Float",
              11: "Double",
              12: "String"
            }[arg_69 && arg_69.toString()] || arg_69;
          },
          getYesNoText: function (arg_71) {
            return 1 === parseInt(arg_71, 10) ? "是" : "否";
          },
          getAlarmLevelText: function (arg_73) {
            return {
              0: "提示",
              1: "次要",
              2: "重要",
              3: "严重",
              4: "致命"
            }[parseInt(arg_73, 10)] || "提示";
          },
          getRecordTypeText: function (arg_75) {
            return {
              0: "变化存储",
              1: "定时存储",
              2: "即时存储"
            }[parseInt(arg_75, 10)] || "变化存储";
          },
          isSpec: function (arg_77) {
            return /[~!@#$%^&*<>|'-]/gi.test(arg_77);
          },
          isValidateTxtNonSpec: function (arg_79, arg_80, arg_81) {
            if (null != arg_80 && "" !== arg_80) {
              var v_82 = arg_80.charAt(0);
              this.isSpec(arg_80) || -1 !== arg_80.indexOf(" ") || !isNaN(parseFloat(v_82)) && isFinite(v_82) ? arg_81(new Error(this.$t("status.noSpecialCharOrSpace"))) : arg_81();
            } else arg_81();
          },
          handleSearch: function (arg_87, arg_88, arg_89) {
            arg_88(), this.searchText = arg_87[0], this.searchedColumn = arg_89;
          },
          handleReset: function (arg_93) {
            arg_93(), this.searchText = "";
          },
          chargeDataRecordType: function (arg_95) {
            this.DataRecordType = parseInt(arg_95);
          },
          onClose: function () {
            this.RegisterVisible = !1;
          },
          edit: function (arg_97) {
            var v_98 = this;
            this.isEdit = !0, this.RegisterVisible = !0, this.editingKey = arg_97.uuid, this.alarmStatus = arg_97.alarm, this.recordStatus = arg_97.record, this.ShowRegisterLoading = !0, this.DataRecordType = arg_97.RecordType, 0 == arg_97.recordInterval && (arg_97.recordInterval = 1), setTimeout(function () {
              v_98.RegisterForm.setFieldsValue({
                NodeIDName: arg_97.name,
                NodeIDPath: arg_97.NodeIDPath,
                NodeIDDataType: arg_97.type,
                NodeIDAccessLevel: arg_97.auth,
                dataUnit: arg_97.unit,
                ConversionExpression: arg_97.conversionExpression
              }), 1 == arg_97.alarm ? v_98.RegisterForm.setFieldsValue({
                dataAlarm: arg_97.alarm.toString(),
                AlarmLevel: arg_97.alarmLevel.toString(),
                dataRecord: arg_97.record.toString(),
                AlarmMessage: arg_97.AlarmMessage,
                AlarmClearMessage: arg_97.AlarmClearMessage
              }) : 1 == arg_97.record ? v_98.RegisterForm.setFieldsValue({
                dataAlarm: arg_97.alarm.toString(),
                dataRecord: arg_97.record.toString(),
                dataRecordType: arg_97.RecordType.toString(),
                dataRecordChargeValue: arg_97.RecordDataCharge.toString(),
                dataRecordTime: arg_97.recordInterval.toString()
              }) : v_98.RegisterForm.setFieldsValue({
                dataRecord: arg_97.record.toString(),
                dataAlarm: arg_97.alarm.toString()
              }), v_98.ShowRegisterLoading = !1;
            }, 500), this.editVisible = !0;
          },
          save: function () {
            var v_101 = this;
            this.RegisterForm.validateFields(function (arg_103) {
              if (!arg_103) {
                var v_104 = {
                  uuid: v_101.editingKey,
                  muid: v_101.$route.params.uid,
                  data: {
                    name: v_101.RegisterForm.getFieldValue("NodeIDName"),
                    NodeIDPath: v_101.RegisterForm.getFieldValue("NodeIDPath"),
                    auth: v_101.RegisterForm.getFieldValue("NodeIDAccessLevel"),
                    type: v_101.RegisterForm.getFieldValue("NodeIDDataType"),
                    unit: v_101.RegisterForm.getFieldValue("dataUnit"),
                    conversionExpression: v_101.RegisterForm.getFieldValue("ConversionExpression"),
                    alarm: parseInt(v_101.RegisterForm.getFieldValue("dataAlarm")),
                    record: parseInt(v_101.RegisterForm.getFieldValue("dataRecord")),
                    Description: v_101.RegisterForm.getFieldValue("NodeIDDec")
                  }
                };
                1 == v_104.data.alarm && (v_104.data.alarmLevel = parseInt(v_101.RegisterForm.getFieldValue("AlarmLevel")), v_104.data.AlarmMessage = v_101.RegisterForm.getFieldValue("AlarmMessage"), v_104.data.AlarmClearMessage = v_101.RegisterForm.getFieldValue("AlarmClearMessage")), 1 == v_104.data.record && (v_104.data.recordInterval = parseInt(v_101.RegisterForm.getFieldValue("dataRecordTime")), v_104.data.RecordType = parseInt(v_101.RegisterForm.getFieldValue("dataRecordType")), v_104.data.recordInterval = parseInt(v_101.RegisterForm.getFieldValue("dataRecordTime")), v_104.data.RecordDataCharge = v_101.RegisterForm.getFieldValue("dataRecordChargeValue") ? v_101.RegisterForm.getFieldValue("dataRecordChargeValue").toString() : "");
                var v_105 = v_101;
                Object(v_8.d)(v_104).then(function (arg_109) {
                  if (2002 == arg_109.data.code) {
                    var v_110 = Object(v_4.a)(v_105.registerGroupDataSource),
                      v_111 = v_110.filter(function (arg_115) {
                        return v_105.editingKey === arg_115.uuid;
                      })[0];
                    v_111 && (v_111.name = v_105.RegisterForm.getFieldValue("NodeIDName"), v_111.NodeIDPath = v_105.RegisterForm.getFieldValue("NodeIDPath"), v_111.auth = v_105.RegisterForm.getFieldValue("NodeIDAccessLevel"), v_111.type = v_105.RegisterForm.getFieldValue("NodeIDDataType"), v_111.unit = v_105.RegisterForm.getFieldValue("dataUnit"), v_111.conversionExpression = v_105.RegisterForm.getFieldValue("ConversionExpression"), v_111.alarm = parseInt(v_105.RegisterForm.getFieldValue("dataAlarm")), v_111.alarmLevel = parseInt(v_105.RegisterForm.getFieldValue("AlarmLevel")), v_111.AlarmMessage = v_105.RegisterForm.getFieldValue("AlarmMessage"), v_111.AlarmClearMessage = v_105.RegisterForm.getFieldValue("AlarmClearMessage"), v_111.record = parseInt(v_105.RegisterForm.getFieldValue("dataRecord")), v_111.RecordType = parseInt(v_105.RegisterForm.getFieldValue("dataRecordType")), v_111.recordInterval = parseInt(v_105.RegisterForm.getFieldValue("dataRecordTime")), v_111.RecordDataCharge = v_105.RegisterForm.getFieldValue("dataRecordChargeValue") ? v_105.RegisterForm.getFieldValue("dataRecordChargeValue").toString() : "", v_105.registerGroupDataSource = v_110), v_105.$message.success(v_105.$t("dataModel.saveSuccess")), v_105.RegisterVisible = !1;
                  } else 2001 == arg_109.data.code ? v_105.$message.error(v_105.$t("dataModel.RESTFulData.RegisterExist")) : v_105.$message.error(v_105.$t("dataModel.saveFailed"));
                });
              }
            });
          },
          RESTFulDataList: function () {
            this.messageShowLoad = !0;
            var v_117 = {
              muid: this.$route.params.uid
            };
            this.RegisterVisible = !1;
            var v_118 = this;
            v_118.registerGroupDataSource = [], Object(v_8.e)(v_117).then(function (arg_121) {
              v_118.messageShowLoad = !1, 0 == arg_121.data.code && (v_118.registerGroupDataSource = arg_121.data.list);
            }).catch(function () {
              v_118.messageShowLoad = !1, v_118.$message.error(v_118.$t("loginPage.serverError"), 3);
            });
          },
          AddNodeId: function () {
            var v_123 = this;
            this.RegisterForm.validateFields(function (arg_125) {
              if (!arg_125) {
                v_123.messageShowLoad = !0;
                var v_126 = {
                  muid: v_123.$route.params.uid,
                  modeltype: 3,
                  name: v_123.RegisterForm.getFieldValue("NodeIDName"),
                  NodeIDPath: v_123.RegisterForm.getFieldValue("NodeIDPath"),
                  auth: v_123.RegisterForm.getFieldValue("NodeIDAccessLevel"),
                  type: v_123.RegisterForm.getFieldValue("NodeIDDataType"),
                  unit: v_123.RegisterForm.getFieldValue("dataUnit"),
                  conversionExpression: v_123.RegisterForm.getFieldValue("ConversionExpression"),
                  alarm: parseInt(v_123.RegisterForm.getFieldValue("dataAlarm")),
                  alarmLevel: parseInt(v_123.RegisterForm.getFieldValue("AlarmLevel")),
                  AlarmMessage: v_123.RegisterForm.getFieldValue("AlarmMessage"),
                  AlarmClearMessage: v_123.RegisterForm.getFieldValue("AlarmClearMessage"),
                  record: parseInt(v_123.RegisterForm.getFieldValue("dataRecord")),
                  RecordType: v_123.RegisterForm.getFieldValue("dataRecordType") ? parseInt(v_123.RegisterForm.getFieldValue("dataRecordType")) : 0,
                  recordInterval: v_123.RegisterForm.getFieldValue("dataRecordTime") ? parseInt(v_123.RegisterForm.getFieldValue("dataRecordTime")) : 0,
                  RecordDataCharge: v_123.RegisterForm.getFieldValue("dataRecordChargeValue") ? v_123.RegisterForm.getFieldValue("dataRecordChargeValue").toString() : "",
                  Description: v_123.RegisterForm.getFieldValue("NodeIDDec")
                };
                v_123.RegisterVisible = !1;
                var v_127 = v_123;
                Object(v_8.b)(v_126).then(function (arg_131) {
                  v_127.messageShowLoad = !1, 2002 == arg_131.data.code ? (v_127.RESTFulDataList(), v_127.$message.success(v_127.$t("dataModel.saveSuccess"))) : 2001 == arg_131.data.code ? v_127.$message.error(v_127.$t("dataModel.RESTFulData.RegisterExist")) : v_127.$message.error(v_127.$t("dataModel.saveFailed"));
                }).catch(function () {
                  v_127.messageShowLoad = !1, v_127.$message.error(v_127.$t("loginPage.serverError"), 3);
                });
              }
            });
          },
          deleteRecord: function (arg_133, arg_134) {
            var v_135 = this,
              v_136 = {
                uuid: arg_133,
                muid: arg_134
              };
            Object(v_8.c)(v_136).then(function (arg_141) {
              200 == arg_141.data.code ? (v_135.$message.success(v_135.$t("dataModel.deleteSuccess")), v_135.RESTFulDataList()) : v_135.$message.error(v_135.$t("dataModel.deleteFailed"));
            });
          },
          onBlackCLK: function () {
            this.$router.push("/DeviceModel/VirtualDevice");
          },
          alarmCharge: function (arg_143) {
            this.alarmStatus = parseInt(arg_143);
            var v_144 = this;
            this.$nextTick(function () {
              v_144.RegisterForm.setFieldsValue({
                AlarmLevel: "0"
              });
            });
          },
          recordCharge: function (arg_147) {
            this.recordStatus = parseInt(arg_147);
          }
        }
      },
      v_13 = (arg_3("17623"), arg_3("2877")),
      v_14 = Object(v_13.a)(v_12, function () {
        var v_149 = this,
          v_150 = v_149._self._c;
        return v_150("div", [v_150("a-card", {
          staticStyle: {
            "min-height": "400px"
          }
        }, [v_150("a-space", {
          staticClass: "operator"
        }, [v_150("a-button", {
          attrs: {
            type: "primary"
          },
          on: {
            click: function (arg_153) {
              v_149.RegisterVisible = !0, v_149.isEdit = !1;
            }
          }
        }, [v_150("a-icon", {
          attrs: {
            type: "plus"
          }
        }), v_149._v(" " + v_149._s(v_149.$t("dataModel.RESTFulData.AddModelData")))], 1), v_150("a-button", {
          attrs: {
            type: "link"
          },
          on: {
            click: v_149.handleExport
          }
        }, [v_150("a-icon", {
          attrs: {
            type: "export"
          }
        }), v_149._v(v_149._s(v_149.$t("dataModel.export")))], 1), v_150("a-upload", {
          attrs: {
            accept: ".xlsx",
            multiple: !1,
            action: v_149.localUpgradeUrl,
            showUploadList: !1,
            beforeUpload: v_149.beforeUpload
          },
          on: {
            change: v_149.localUpgradeCharge
          }
        }, [v_150("a-button", {
          attrs: {
            type: "link"
          }
        }, [v_150("a-icon", {
          attrs: {
            type: "import"
          }
        }), v_149._v(" " + v_149._s(v_149.$t("dataModel.import")) + " ")], 1)], 1), v_150("a-button", {
          attrs: {
            type: "default"
          },
          on: {
            click: function (arg_155) {
              return v_149.onBlackCLK();
            }
          }
        }, [v_150("a-icon", {
          attrs: {
            type: "backward"
          }
        }), v_149._v(" " + v_149._s(v_149.$t("dataModel.opcuaModel.Back")))], 1)], 1), v_150("a-spin", {
          staticStyle: {
            padding: "1px"
          },
          attrs: {
            spinning: v_149.messageShowLoad,
            tip: "Loading..."
          }
        }, [v_150("a-table", {
          staticClass: "ant-table-tbody",
          attrs: {
            pagination: v_149.pagination,
            rowKey: "name",
            columns: v_149.registerGroupColumns,
            "data-source": v_149.registerGroupDataSource
          },
          scopedSlots: v_149._u([{
            key: "filterDropdown",
            fn: function (arg_157) {
              var v_158 = arg_157.setSelectedKeys,
                v_159 = arg_157.selectedKeys,
                v_160 = arg_157.confirm,
                v_161 = arg_157.clearFilters,
                v_162 = arg_157.column;
              return v_150("div", {
                staticStyle: {
                  padding: "8px"
                }
              }, [v_150("a-input", {
                directives: [{
                  name: "ant-ref",
                  rawName: "v-ant-ref",
                  value: function (arg_169) {
                    return v_149.searchInput = arg_169;
                  },
                  expression: "c => (searchInput = c)"
                }],
                staticStyle: {
                  width: "188px",
                  "margin-bottom": "8px",
                  display: "block"
                },
                attrs: {
                  placeholder: "Search ".concat(v_162.dataIndex),
                  value: v_159[0]
                },
                on: {
                  change: function (arg_171) {
                    return v_158(arg_171.target.value ? [arg_171.target.value] : []);
                  },
                  pressEnter: function () {
                    return v_149.handleSearch(v_159, v_160, v_162.dataIndex);
                  }
                }
              }), v_150("a-button", {
                staticStyle: {
                  width: "90px",
                  "margin-right": "8px"
                },
                attrs: {
                  type: "primary",
                  icon: "search",
                  size: "small"
                },
                on: {
                  click: function () {
                    return v_149.handleSearch(v_159, v_160, v_162.dataIndex);
                  }
                }
              }, [v_149._v(" " + v_149._s(v_149.$t("readData.Search")) + " ")]), v_150("a-button", {
                staticStyle: {
                  width: "90px"
                },
                attrs: {
                  size: "small"
                },
                on: {
                  click: function () {
                    return v_149.handleReset(v_161);
                  }
                }
              }, [v_149._v(" " + v_149._s(v_149.$t("readData.Reset")) + " ")])], 1);
            }
          }, {
            key: "filterIcon",
            fn: function (arg_173) {
              return v_150("a-icon", {
                style: {
                  color: arg_173 ? "#108ee9" : void 0
                },
                attrs: {
                  type: "search"
                }
              });
            }
          }, {
            key: "oidName",
            fn: function (arg_175, arg_176, arg_177, arg_178) {
              return [v_149.searchText && v_149.searchedColumn === arg_178.dataIndex ? v_150("span", [v_149._l(arg_175.toString().split(new RegExp("(?<=".concat(v_149.searchText, ")|(?=").concat(v_149.searchText, ")"), "i")), function (arg_183, arg_184) {
                return [arg_183.toLowerCase() === v_149.searchText.toLowerCase() ? v_150("mark", {
                  key: arg_184,
                  staticClass: "highlight"
                }, [v_149._v(v_149._s(v_149.$t(arg_183)))]) : [v_149._v(v_149._s(v_149.$t(arg_183)))]];
              })], 2) : [v_149._v(" " + v_149._s(v_149.$t(arg_175)) + " ")]];
            }
          }, {
            key: "NodeIDDataType",
            fn: function (arg_187) {
              return [1 == arg_187 ? v_150("span", [v_149._v(" Boolean")]) : 2 == arg_187 ? v_150("span", [v_149._v(" SByte")]) : 3 == arg_187 ? v_150("span", [v_149._v(" Byte ")]) : 4 == arg_187 ? v_150("span", [v_149._v(" Int16")]) : 5 == arg_187 ? v_150("span", [v_149._v(" UInt16")]) : 6 == arg_187 ? v_150("span", [v_149._v(" Int32")]) : 7 == arg_187 ? v_150("span", [v_149._v(" UInt32")]) : 8 == arg_187 ? v_150("span", [v_149._v(" Int64")]) : 9 == arg_187 ? v_150("span", [v_149._v(" UInt64")]) : 10 == arg_187 ? v_150("span", [v_149._v(" Float")]) : 11 == arg_187 ? v_150("span", [v_149._v(" Double")]) : 12 == arg_187 ? v_150("span", [v_149._v(" String")]) : v_149._e()];
            }
          }, {
            key: "auth",
            fn: function (arg_189) {
              return ["ReadOnly" == arg_189 ? v_150("span", [v_149._v(" ReadOnly")]) : "ReadWrite" == arg_189 ? v_150("span", [v_149._v(" ReadWrite")]) : "WriteOnly" == arg_189 ? v_150("span", [v_149._v(" WriteOnly")]) : v_149._e()];
            }
          }, {
            key: "action",
            fn: function (arg_191, arg_192) {
              return [v_150("div", {
                staticClass: "editable-row-operations"
              }, [v_150("span", [v_150("a", {
                on: {
                  click: function () {
                    return v_149.edit(arg_192);
                  }
                }
              }, [v_150("a-icon", {
                attrs: {
                  type: "edit"
                }
              }), v_149._v(" " + v_149._s(v_149.$t("dataModel.opcuaModel.NodeIDEdit")))], 1)]), v_150("a-popconfirm", {
                attrs: {
                  title: v_149.$t("dataModel.deleteConfirm")
                },
                on: {
                  confirm: function (arg_195) {
                    return v_149.deleteRecord(arg_192.uuid, arg_192.muid);
                  }
                }
              }, [v_150("a-icon", {
                staticStyle: {
                  color: "red"
                },
                attrs: {
                  slot: "icon",
                  type: "question-circle-o"
                },
                slot: "icon"
              }), v_150("a-icon", {
                attrs: {
                  type: "delete",
                  theme: "twoTone",
                  "two-tone-color": "#eb2f96"
                }
              }), v_150("a", {
                staticStyle: {
                  color: "#eb2f96"
                }
              }, [v_149._v(v_149._s(v_149.$t("dataModel.delete")))])], 1)], 1)];
            }
          }])
        }, [v_149._l(v_149.registerGroupColumns, function (arg_197, arg_198) {
          return v_150("template", {
            slot: arg_197.slotName
          }, [v_150("span", {
            key: arg_198
          }, [v_149._v(v_149._s(v_149.$t(arg_197.slotName)))])]);
        })], 2)], 1)], 1), v_150("a-drawer", {
          attrs: {
            title: v_149.isEdit ? v_149.$t("dataModel.opcuaModel.EditNodeID") : v_149.$t("dataModel.opcuaModel.AddNodeID"),
            width: 720,
            visible: v_149.RegisterVisible,
            "body-style": {
              paddingBottom: "80px"
            }
          },
          on: {
            close: v_149.onClose
          }
        }, [v_150("a-spin", {
          staticStyle: {
            padding: "1px"
          },
          attrs: {
            spinning: v_149.ShowRegisterLoading,
            tip: "Loading..."
          }
        }, [v_150("a-form", {
          attrs: {
            form: v_149.RegisterForm,
            layout: "vertical"
          },
          on: {
            submit: v_149.AddNodeId
          }
        }, [v_150("a-alert", {
          directives: [{
            name: "show",
            rawName: "v-show",
            value: v_149.error,
            expression: "error"
          }],
          staticStyle: {
            "margin-bottom": "24px"
          },
          attrs: {
            type: "error",
            closable: !0,
            message: v_149.error,
            showIcon: ""
          }
        }), v_150("a-row", {
          attrs: {
            gutter: 16
          }
        }, [v_150("a-col", {
          attrs: {
            span: 12
          }
        }, [v_150("a-form-item", {
          attrs: {
            label: v_149.$t("dataModel.opcuaModel.NodeIDName")
          }
        }, [v_150("a-input", {
          directives: [{
            name: "decorator",
            rawName: "v-decorator",
            value: ["NodeIDName", {
              rules: [{
                required: !0,
                validator: v_149.isValidateTxtNonSpec,
                message: v_149.$t("device.deviceNameVal"),
                whitespace: !0
              }]
            }],
            expression: "['NodeIDName', {rules: [{ required: true, validator: isValidateTxtNonSpec, message: $t('device.deviceNameVal'), whitespace: true}]}]"
          }],
          attrs: {
            autocomplete: "autocomplete"
          }
        })], 1)], 1), v_150("a-col", {
          staticStyle: {
            display: "none"
          },
          attrs: {
            span: 12
          }
        }, [v_150("a-form-item", {
          attrs: {
            label: v_149.$t("dataModel.RESTFulData.NodeIDPath")
          }
        }, [v_150("a-input", {
          directives: [{
            name: "decorator",
            rawName: "v-decorator",
            value: ["NodeIDPath", {
              rules: [{
                required: !1,
                message: v_149.$t("dataModel.opcuaModel.NodeIDPath"),
                whitespace: !0
              }]
            }],
            expression: "['NodeIDPath', {rules: [{ required: false, message: $t('dataModel.opcuaModel.NodeIDPath'), whitespace: true}]}]"
          }],
          attrs: {
            autocomplete: "autocomplete"
          }
        })], 1)], 1), v_150("a-col", {
          attrs: {
            span: 12
          }
        }, [v_150("a-form-item", {
          attrs: {
            label: v_149.$t("dataModel.opcuaModel.NodeIDDataType")
          }
        }, [v_150("a-select", {
          directives: [{
            name: "decorator",
            rawName: "v-decorator",
            value: ["NodeIDDataType", {
              rules: [{
                required: !0,
                message: v_149.$t("dataModel.opcuaModel.NodeIDDataType"),
                whitespace: !0
              }]
            }],
            expression: "['NodeIDDataType', {rules: [{ required: true, message: $t('dataModel.opcuaModel.NodeIDDataType'), whitespace: true}]}]"
          }],
          staticClass: "DataType",
          attrs: {
            autocomplete: "autocomplete"
          }
        }, [v_150("a-select-option", {
          attrs: {
            value: "1"
          }
        }, [v_149._v("Boolean")]), v_150("a-select-option", {
          attrs: {
            value: "3"
          }
        }, [v_149._v("Byte")]), v_150("a-select-option", {
          attrs: {
            value: "4"
          }
        }, [v_149._v("Int16")]), v_150("a-select-option", {
          attrs: {
            value: "5"
          }
        }, [v_149._v("UInt16")]), v_150("a-select-option", {
          attrs: {
            value: "6"
          }
        }, [v_149._v("Int32")]), v_150("a-select-option", {
          attrs: {
            value: "7"
          }
        }, [v_149._v("UInt32")]), v_150("a-select-option", {
          attrs: {
            value: "8"
          }
        }, [v_149._v("Int64")]), v_150("a-select-option", {
          attrs: {
            value: "9"
          }
        }, [v_149._v("UInt64")]), v_150("a-select-option", {
          attrs: {
            value: "10"
          }
        }, [v_149._v("Float")]), v_150("a-select-option", {
          attrs: {
            value: "11"
          }
        }, [v_149._v("Double")]), v_150("a-select-option", {
          attrs: {
            value: "12"
          }
        }, [v_149._v("String")])], 1)], 1)], 1), v_150("a-col", {
          attrs: {
            span: 12
          }
        }, [v_150("a-form-item", {
          attrs: {
            label: v_149.$t("dataModel.opcuaModel.NodeIDAccessLevel")
          }
        }, [v_150("a-select", {
          directives: [{
            name: "decorator",
            rawName: "v-decorator",
            value: ["NodeIDAccessLevel", {
              rules: [{
                required: !0,
                message: v_149.$t("dataModel.opcuaModel.NodeIDAccessLevel"),
                whitespace: !0
              }]
            }],
            expression: "['NodeIDAccessLevel', {rules: [{ required: true, message: $t('dataModel.opcuaModel.NodeIDAccessLevel'), whitespace: true}]}]"
          }],
          staticClass: "DataType",
          attrs: {
            autocomplete: "autocomplete"
          }
        }, [v_150("a-select-option", {
          attrs: {
            value: "ReadOnly"
          }
        }, [v_149._v("ReadOnly")]), v_150("a-select-option", {
          attrs: {
            value: "ReadWrite"
          }
        }, [v_149._v("ReadWrite")]), v_150("a-select-option", {
          attrs: {
            value: "WriteOnly"
          }
        }, [v_149._v("WriteOnly")])], 1)], 1)], 1), v_150("a-col", {
          attrs: {
            span: 12
          }
        }, [v_150("a-form-item", {
          attrs: {
            label: v_149.$t("dataModel.modbusModel.ConversionExpression")
          }
        }, [v_150("a-tooltip", {
          attrs: {
            placement: "top"
          }
        }, [v_150("template", {
          slot: "title"
        }, [v_150("span", [v_149._v(v_149._s(v_149.$t("dataModel.modbusModel.ConversionExpressionTips")))])]), v_150("a-input", {
          directives: [{
            name: "decorator",
            rawName: "v-decorator",
            value: ["ConversionExpression", {
              rules: [{
                required: !1,
                message: v_149.$t("dataModel.modbusModel.ConversionExpression")
              }]
            }],
            expression: "[\n                      'ConversionExpression',\n                      {\n                        rules: [{ required: false, message: $t('dataModel.modbusModel.ConversionExpression') }],\n                      },\n                    ]"
          }],
          attrs: {
            autocomplete: "autocomplete"
          }
        })], 2)], 1)], 1), v_150("a-col", {
          attrs: {
            span: 12
          }
        }, [v_150("a-form-item", {
          attrs: {
            label: v_149.$t("dataModel.editData.dataUnit")
          }
        }, [v_150("a-input", {
          directives: [{
            name: "decorator",
            rawName: "v-decorator",
            value: ["dataUnit", {
              rules: [{
                required: !1,
                message: v_149.$t("dataModel.editData.dataUnit")
              }]
            }],
            expression: "[\n                    'dataUnit',\n                    {\n                      rules: [{ required: false, message: $t('dataModel.editData.dataUnit') }],\n                    },\n                  ]"
          }],
          attrs: {
            autocomplete: "autocomplete"
          }
        })], 1)], 1), v_150("a-col", {
          attrs: {
            span: 12
          }
        }, [v_150("a-form-item", {
          attrs: {
            label: v_149.$t("dataModel.editData.dataAlarm")
          }
        }, [v_150("a-tooltip", {
          attrs: {
            placement: "top"
          }
        }, [v_150("template", {
          slot: "title"
        }, [v_150("span", [v_149._v(v_149._s(v_149.$t("dataModel.editData.dataAlarmTips")))])]), v_150("a-select", {
          directives: [{
            name: "decorator",
            rawName: "v-decorator",
            value: ["dataAlarm", {
              rules: [{
                required: !0,
                message: v_149.$t("dataModel.editData.dataAlarm")
              }]
            }],
            expression: "[\n                        'dataAlarm',\n                        {\n                          rules: [{ required: true, message: $t('dataModel.editData.dataAlarm') }],\n                        },\n                      ]"
          }],
          attrs: {
            autocomplete: "autocomplete"
          },
          on: {
            change: v_149.alarmCharge
          }
        }, [v_150("a-select-option", {
          attrs: {
            value: "1"
          }
        }, [v_149._v(v_149._s(v_149.$t("dataModel.editData.dataAlarmYes")))]), v_150("a-select-option", {
          attrs: {
            value: "0"
          }
        }, [v_149._v(v_149._s(v_149.$t("dataModel.editData.dataAlarmNo")))])], 1)], 2)], 1)], 1), v_149.alarmStatus ? v_149._e() : v_150("a-col", {
          attrs: {
            span: 12
          }
        }, [v_150("a-form-item", {
          attrs: {
            label: v_149.$t("dataModel.editData.dataRecord")
          }
        }, [v_150("a-select", {
          directives: [{
            name: "decorator",
            rawName: "v-decorator",
            value: ["dataRecord", {
              rules: [{
                required: !0,
                message: v_149.$t("dataModel.editData.dataRecord")
              }]
            }],
            expression: "[\n                    'dataRecord',\n                    {\n                      rules: [{ required: true, message: $t('dataModel.editData.dataRecord') }],\n                    },\n                  ]"
          }],
          attrs: {
            autocomplete: "autocomplete"
          },
          on: {
            change: v_149.recordCharge
          }
        }, [v_150("a-select-option", {
          attrs: {
            value: "1",
            selectd: ""
          }
        }, [v_149._v(v_149._s(v_149.$t("dataModel.editData.dataAlarmYes")))]), v_150("a-select-option", {
          attrs: {
            value: "0"
          }
        }, [v_149._v(v_149._s(v_149.$t("dataModel.editData.dataAlarmNo")))])], 1)], 1)], 1), v_149.alarmStatus ? v_150("div", [v_150("a-col", {
          attrs: {
            span: 12
          }
        }, [v_150("a-form-item", {
          attrs: {
            label: v_149.$t("dataModel.AlarmLevel")
          }
        }, [v_150("a-select", {
          directives: [{
            name: "decorator",
            rawName: "v-decorator",
            value: ["AlarmLevel", {
              rules: [{
                required: !0,
                message: v_149.$t("dataModel.AlarmLevel")
              }]
            }],
            expression: "[\n                    'AlarmLevel',\n                    {\n                      rules: [{ required: true, message: $t('dataModel.AlarmLevel') }],\n                    },\n                  ]"
          }],
          attrs: {
            autocomplete: "autocomplete"
          }
        }, [v_150("a-select-option", {
          attrs: {
            value: "0"
          }
        }, [v_149._v(v_149._s(v_149.$t("dataModel.alarm.Tips")))]), v_150("a-select-option", {
          attrs: {
            value: "1"
          }
        }, [v_149._v(v_149._s(v_149.$t("dataModel.alarm.Minor")))]), v_150("a-select-option", {
          attrs: {
            value: "2"
          }
        }, [v_149._v(v_149._s(v_149.$t("dataModel.alarm.Importance")))]), v_150("a-select-option", {
          attrs: {
            value: "3"
          }
        }, [v_149._v(v_149._s(v_149.$t("dataModel.alarm.Urgency")))]), v_150("a-select-option", {
          attrs: {
            value: "4"
          }
        }, [v_149._v(v_149._s(v_149.$t("dataModel.alarm.Deadly")))])], 1)], 1)], 1), v_150("a-col", {
          attrs: {
            span: 12
          }
        }, [v_150("a-form-item", {
          attrs: {
            label: v_149.$t("dataModel.editData.AlarmMessage")
          }
        }, [v_150("a-input", {
          directives: [{
            name: "decorator",
            rawName: "v-decorator",
            value: ["AlarmMessage", {
              rules: [{
                required: !0,
                message: v_149.$t("dataModel.editData.AlarmMessage")
              }]
            }],
            expression: "[\n                      'AlarmMessage',\n                      {\n                        rules: [{ required: true, message: $t('dataModel.editData.AlarmMessage') }],\n                      },\n                    ]"
          }],
          attrs: {
            autocomplete: "autocomplete"
          }
        })], 1)], 1), v_150("a-col", {
          attrs: {
            span: 12
          }
        }, [v_150("a-form-item", {
          attrs: {
            label: v_149.$t("dataModel.editData.AlarmClearMessage")
          }
        }, [v_150("a-input", {
          directives: [{
            name: "decorator",
            rawName: "v-decorator",
            value: ["AlarmClearMessage", {
              rules: [{
                required: !1,
                message: v_149.$t("dataModel.editData.AlarmClearMessage")
              }]
            }],
            expression: "[\n                    'AlarmClearMessage',\n                    {\n                      rules: [{ required: false, message: $t('dataModel.editData.AlarmClearMessage') }],\n                    },\n                  ]"
          }],
          attrs: {
            autocomplete: "autocomplete"
          }
        })], 1)], 1)], 1) : v_150("div", [v_149.recordStatus ? v_150("a-col", {
          attrs: {
            span: 12
          }
        }, [v_150("a-form-item", {
          attrs: {
            label: v_149.$t("dataModel.dataRecordType")
          }
        }, [v_150("a-select", {
          directives: [{
            name: "decorator",
            rawName: "v-decorator",
            value: ["dataRecordType", {
              rules: [{
                required: !0,
                message: v_149.$t("dataModel.dataRecordType")
              }],
              initialValue: "0"
            }],
            expression: "[\n                'dataRecordType',\n                {\n                  rules: [{ required: true, message: $t('dataModel.dataRecordType') }],\n                  initialValue: '0'\n                },\n              ]"
          }],
          attrs: {
            autocomplete: "autocomplete"
          },
          on: {
            change: v_149.chargeDataRecordType
          }
        }, [v_150("a-select-option", {
          attrs: {
            value: "1"
          }
        }, [v_149._v(v_149._s(v_149.$t("dataModel.dataRecordTimely")))]), v_150("a-select-option", {
          attrs: {
            value: "0"
          }
        }, [v_149._v(v_149._s(v_149.$t("dataModel.dataRecordCharge")))]), v_150("a-select-option", {
          attrs: {
            value: "2"
          }
        }, [v_149._v(v_149._s(v_149.$t("dataModel.dataRecordNow")))]), v_150("a-select-option", {
          attrs: {
            value: "3"
          }
        }, [v_149._v(v_149._s(v_149.$t("dataModel.dataRecordChangeRate")))])], 1)], 1)], 1) : v_149._e(), !v_149.recordStatus || 0 != v_149.DataRecordType && 3 != v_149.DataRecordType ? v_149._e() : v_150("a-col", {
          attrs: {
            span: 12
          }
        }, [v_150("a-form-item", {
          attrs: {
            label: 0 == v_149.DataRecordType ? v_149.$t("dataModel.dataRecordChargeValue") : v_149.$t("dataModel.dataRecordChangeRateValue")
          }
        }, [v_150("a-input", {
          directives: [{
            name: "decorator",
            rawName: "v-decorator",
            value: ["dataRecordChargeValue", {
              rules: [{
                required: !0,
                message: v_149.$t("dataModel.dataRecordChargeValue")
              }]
            }],
            expression: "[\n                'dataRecordChargeValue',\n                {\n                  rules: [{ required: true, message: $t('dataModel.dataRecordChargeValue') }],\n                },\n              ]"
          }],
          staticStyle: {
            width: "100%"
          },
          attrs: {
            min: 1,
            autocomplete: "autocomplete"
          }
        })], 1)], 1), v_149.recordStatus && 1 == v_149.DataRecordType ? v_150("a-col", {
          attrs: {
            span: 12
          }
        }, [v_150("a-form-item", {
          attrs: {
            label: v_149.$t("dataModel.editData.dataRecordTime")
          }
        }, [v_150("a-input-number", {
          directives: [{
            name: "decorator",
            rawName: "v-decorator",
            value: ["dataRecordTime", {
              rules: [{
                required: !0,
                message: v_149.$t("dataModel.editData.dataRecordTime")
              }]
            }],
            expression: "[\n                'dataRecordTime',\n                {\n                  rules: [{ required: true, message: $t('dataModel.editData.dataRecordTime') }],\n                },\n              ]"
          }],
          staticStyle: {
            width: "100%"
          },
          attrs: {
            min: 1,
            autocomplete: "autocomplete"
          }
        })], 1)], 1) : v_149._e()], 1)], 1), v_150("a-row", {
          attrs: {
            gutter: 16
          }
        }, [v_150("a-col", {
          attrs: {
            span: 24
          }
        }, [v_150("a-form-item", {
          attrs: {
            label: v_149.$t("dataModel.opcuaModel.NodeIDDec")
          }
        }, [v_150("a-textarea", {
          directives: [{
            name: "decorator",
            rawName: "v-decorator",
            value: ["NodeIDDec", {
              rules: [{
                required: !1,
                message: v_149.$t("dataModel.opcuaModel.NodeIDDec"),
                whitespace: !0
              }]
            }],
            expression: "['NodeIDDec', {rules: [{ required: false, message: $t('dataModel.opcuaModel.NodeIDDec'), whitespace: true}]}]"
          }],
          attrs: {
            autocomplete: "autocomplete"
          }
        })], 1)], 1)], 1)], 1)], 1), v_150("div", {
          style: {
            position: "absolute",
            right: 0,
            bottom: 0,
            width: "100%",
            borderTop: "1px solid #e9e9e9",
            padding: "10px 16px",
            background: "#fff",
            textAlign: "right",
            zIndex: 1
          }
        }, [v_149.isEdit ? v_150("a-button", {
          key: "submit",
          style: {
            marginRight: "8px"
          },
          attrs: {
            type: "primary"
          },
          on: {
            click: v_149.save
          }
        }, [v_149._v(" " + v_149._s(v_149.$t("component.deviceDataModel.Edit")) + " ")]) : v_150("a-button", {
          key: "submit",
          style: {
            marginRight: "8px"
          },
          attrs: {
            type: "primary"
          },
          on: {
            click: v_149.AddNodeId
          }
        }, [v_149._v(" " + v_149._s(v_149.$t("component.deviceDataModel.submit")) + " ")]), v_150("a-button", {
          key: "back",
          on: {
            click: function (arg_201) {
              v_149.RegisterVisible = !1;
            }
          }
        }, [v_149._v(" " + v_149._s(v_149.$t("component.deviceDataModel.cancel")) + " ")])], 1)], 1)], 1);
      }, [], !1, null, null, null);
    arg_2.default = v_14.exports;
  },
  17623: function (arg_203, arg_204, arg_205) {
    'use strict';

    arg_205("569d");
  },
  "569d": function (arg_209, arg_210, arg_211) {},
  "684f": function (arg_215, arg_216, arg_217) {
    'use strict';

    arg_217.d(arg_216, "a", function () {
      return v_222;
    }), arg_217.d(arg_216, "f", function () {
      return v_224;
    }), arg_217.d(arg_216, "g", function () {
      return v_226;
    }), arg_217.d(arg_216, "h", function () {
      return v_228;
    }), arg_217.d(arg_216, "b", function () {
      return v_230;
    }), arg_217.d(arg_216, "c", function () {
      return v_232;
    }), arg_217.d(arg_216, "d", function () {
      return v_234;
    }), arg_217.d(arg_216, "e", function () {
      return v_236;
    });
    var v_218 = arg_217("c7eb"),
      v_219 = arg_217("1da1"),
      v_220 = arg_217("7424"),
      v_221 = arg_217("b775");
    function v_222(arg_261) {
      return v_223.apply(this, arguments);
    }
    function v_223() {
      return (v_223 = Object(v_219.a)(Object(v_218.a)().mark(function v_264(arg_263) {
        return Object(v_218.a)().wrap(function (arg_267) {
          for (;;) switch (arg_267.prev = arg_267.next) {
            case 0:
              return arg_267.abrupt("return", Object(v_221.g)(v_220.VIRTUALDEVICEMODELADD, v_221.b.POST, arg_263));
            case 1:
            case "end":
              return arg_267.stop();
          }
        }, v_264);
      }))).apply(this, arguments);
    }
    function v_224(arg_269) {
      return v_225.apply(this, arguments);
    }
    function v_225() {
      return (v_225 = Object(v_219.a)(Object(v_218.a)().mark(function v_272(arg_271) {
        return Object(v_218.a)().wrap(function (arg_275) {
          for (;;) switch (arg_275.prev = arg_275.next) {
            case 0:
              return arg_275.abrupt("return", Object(v_221.g)(v_220.VIRTUALDEVICEMODELDEL, v_221.b.POST, arg_271));
            case 1:
            case "end":
              return arg_275.stop();
          }
        }, v_272);
      }))).apply(this, arguments);
    }
    function v_226(arg_277) {
      return v_227.apply(this, arguments);
    }
    function v_227() {
      return (v_227 = Object(v_219.a)(Object(v_218.a)().mark(function v_280(arg_279) {
        return Object(v_218.a)().wrap(function (arg_283) {
          for (;;) switch (arg_283.prev = arg_283.next) {
            case 0:
              return arg_283.abrupt("return", Object(v_221.g)(v_220.VIRTUALDEVICEMODELEDIT, v_221.b.POST, arg_279));
            case 1:
            case "end":
              return arg_283.stop();
          }
        }, v_280);
      }))).apply(this, arguments);
    }
    function v_228(arg_285) {
      return v_229.apply(this, arguments);
    }
    function v_229() {
      return (v_229 = Object(v_219.a)(Object(v_218.a)().mark(function v_288(arg_287) {
        return Object(v_218.a)().wrap(function (arg_291) {
          for (;;) switch (arg_291.prev = arg_291.next) {
            case 0:
              return arg_291.abrupt("return", Object(v_221.g)(v_220.VIRTUALDEVICEMODELLIST, v_221.b.POST, arg_287));
            case 1:
            case "end":
              return arg_291.stop();
          }
        }, v_288);
      }))).apply(this, arguments);
    }
    function v_230(arg_293) {
      return v_231.apply(this, arguments);
    }
    function v_231() {
      return (v_231 = Object(v_219.a)(Object(v_218.a)().mark(function v_296(arg_295) {
        return Object(v_218.a)().wrap(function (arg_299) {
          for (;;) switch (arg_299.prev = arg_299.next) {
            case 0:
              return arg_299.abrupt("return", Object(v_221.g)(v_220.VIRTUALDEVICEMODELDATAADD, v_221.b.POST, arg_295));
            case 1:
            case "end":
              return arg_299.stop();
          }
        }, v_296);
      }))).apply(this, arguments);
    }
    function v_232(arg_301) {
      return v_233.apply(this, arguments);
    }
    function v_233() {
      return (v_233 = Object(v_219.a)(Object(v_218.a)().mark(function v_304(arg_303) {
        return Object(v_218.a)().wrap(function (arg_307) {
          for (;;) switch (arg_307.prev = arg_307.next) {
            case 0:
              return arg_307.abrupt("return", Object(v_221.g)(v_220.VIRTUALDEVICEMODELDATADEL, v_221.b.POST, arg_303));
            case 1:
            case "end":
              return arg_307.stop();
          }
        }, v_304);
      }))).apply(this, arguments);
    }
    function v_234(arg_309) {
      return v_235.apply(this, arguments);
    }
    function v_235() {
      return (v_235 = Object(v_219.a)(Object(v_218.a)().mark(function v_312(arg_311) {
        return Object(v_218.a)().wrap(function (arg_315) {
          for (;;) switch (arg_315.prev = arg_315.next) {
            case 0:
              return arg_315.abrupt("return", Object(v_221.g)(v_220.VIRTUALDEVICEMODELDATAEDIT, v_221.b.POST, arg_311));
            case 1:
            case "end":
              return arg_315.stop();
          }
        }, v_312);
      }))).apply(this, arguments);
    }
    function v_236(arg_317) {
      return v_237.apply(this, arguments);
    }
    function v_237() {
      return (v_237 = Object(v_219.a)(Object(v_218.a)().mark(function v_320(arg_319) {
        return Object(v_218.a)().wrap(function (arg_323) {
          for (;;) switch (arg_323.prev = arg_323.next) {
            case 0:
              return arg_323.abrupt("return", Object(v_221.g)(v_220.VIRTUALDEVICEMODELDATALIST, v_221.b.POST, arg_319));
            case 1:
            case "end":
              return arg_323.stop();
          }
        }, v_320);
      }))).apply(this, arguments);
    }
  }
}]);