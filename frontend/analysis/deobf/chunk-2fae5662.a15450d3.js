(window.webpackJsonp = window.webpackJsonp || []).push([["chunk-2fae5662"], {
  "0f3c": function (arg_1, arg_2, arg_3) {
    'use strict';

    arg_3.r(arg_2);
    var v_4 = arg_3("2909"),
      v_5 = (arg_3("d9e2"), arg_3("4de4"), arg_3("14d9"), arg_3("b0c0"), arg_3("d3b7"), arg_3("ac1f"), arg_3("00b4"), arg_3("25f0"), arg_3("0643"), arg_3("2382"), arg_3("c7eb")),
      v_6 = arg_3("1da1"),
      v_7 = arg_3("7424"),
      v_8 = arg_3("b775");
    function v_9(arg_41) {
      return v_10.apply(this, arguments);
    }
    function v_10() {
      return (v_10 = Object(v_6.a)(Object(v_5.a)().mark(function v_44(arg_43) {
        return Object(v_5.a)().wrap(function (arg_47) {
          for (;;) switch (arg_47.prev = arg_47.next) {
            case 0:
              return arg_47.abrupt("return", Object(v_8.g)(v_7.CJT188MODELNODEIDADD, v_8.b.POST, arg_43));
            case 1:
            case "end":
              return arg_47.stop();
          }
        }, v_44);
      }))).apply(this, arguments);
    }
    function v_11(arg_49) {
      return v_12.apply(this, arguments);
    }
    function v_12() {
      return (v_12 = Object(v_6.a)(Object(v_5.a)().mark(function v_52(arg_51) {
        return Object(v_5.a)().wrap(function (arg_55) {
          for (;;) switch (arg_55.prev = arg_55.next) {
            case 0:
              return arg_55.abrupt("return", Object(v_8.g)(v_7.CJT188MODELNODEIDDEL, v_8.b.POST, arg_51));
            case 1:
            case "end":
              return arg_55.stop();
          }
        }, v_52);
      }))).apply(this, arguments);
    }
    function v_13(arg_57) {
      return v_14.apply(this, arguments);
    }
    function v_14() {
      return (v_14 = Object(v_6.a)(Object(v_5.a)().mark(function v_60(arg_59) {
        return Object(v_5.a)().wrap(function (arg_63) {
          for (;;) switch (arg_63.prev = arg_63.next) {
            case 0:
              return arg_63.abrupt("return", Object(v_8.g)(v_7.CJT188MODELNODEIDEDIT, v_8.b.POST, arg_59));
            case 1:
            case "end":
              return arg_63.stop();
          }
        }, v_60);
      }))).apply(this, arguments);
    }
    function v_15(arg_65) {
      return v_16.apply(this, arguments);
    }
    function v_16() {
      return (v_16 = Object(v_6.a)(Object(v_5.a)().mark(function v_68(arg_67) {
        return Object(v_5.a)().wrap(function (arg_71) {
          for (;;) switch (arg_71.prev = arg_71.next) {
            case 0:
              return arg_71.abrupt("return", Object(v_8.g)(v_7.CJT188MODELNODEIDLIST, v_8.b.POST, arg_67));
            case 1:
            case "end":
              return arg_71.stop();
          }
        }, v_68);
      }))).apply(this, arguments);
    }
    var v_17 = [],
      v_18 = {
        name: "DLT645ModelNodeID",
        i18n: arg_3("89fe"),
        data: function () {
          return {
            isEdit: !1,
            pagination: {
              pageSize: 15,
              showSizeChanger: !0
            },
            DataRecordType: 0,
            importUrl: v_7.ImportNodeID + "/" + this.$route.params.uid,
            registerGroupListTable: !0,
            error: "",
            NodeIDAccessLevel: [],
            ShowRegisterLoading: !1,
            alarmStatus: 0,
            recordStatus: 0,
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
            json_fields_cn: {
              "数据名称": "name",
              "信息点地址": "DataIdentification",
              "权限(ReadOnly,ReadWrite)": "auth",
              "类型": {
                field: "type",
                callback: function (arg_73) {
                  switch (arg_73) {
                    case "1":
                      return "Boolean";
                    case "2":
                      return "SByte";
                    case "3":
                      return "Byte";
                    case "4":
                      return "Int16";
                    case "5":
                      return "UInt16";
                    case "6":
                      return "Int32";
                    case "7":
                      return "UInt32";
                    case "8":
                      return "Int64";
                    case "9":
                      return "UInt64";
                    case "10":
                      return "Float";
                    case "11":
                      return "Double";
                    case "12":
                      return "String";
                  }
                }
              },
              "单位": "unit",
              "转换关系": "conversionExpression",
              "是否告警(是,否)": {
                field: "alarm",
                callback: function (arg_75) {
                  switch (arg_75) {
                    case 0:
                      return "否";
                    case 1:
                      return "是";
                  }
                }
              },
              "告警等级(提示、次要、重要、紧急、致命)": {
                field: "alarmLevel",
                callback: function (arg_77) {
                  switch (arg_77) {
                    case 0:
                      return "提示";
                    case 1:
                      return "次要";
                    case 2:
                      return "重要";
                    case 3:
                      return "紧急";
                    case 4:
                      return "致命";
                  }
                }
              },
              "告警消息": "AlarmMessage",
              "告警消除消息": "AlarmClearMessage",
              "是否存储(是,否)": {
                field: "record",
                callback: function (arg_79) {
                  switch (arg_79) {
                    case 0:
                      return "否";
                    case 1:
                      return "是";
                  }
                }
              },
              "存储类型(变化存储、定时存储、即时存储)": {
                field: "RecordType",
                callback: function (arg_81) {
                  switch (arg_81) {
                    case 0:
                      return "变化存储";
                    case 1:
                      return "定时存储";
                    case 2:
                      return "即时存储";
                  }
                }
              },
              "定时时间": "recordInterval",
              "变化值": "RecordDataCharge",
              "保留小数": "FloatAccuracy",
              "模型类型(勿修改)": "modeltype",
              "数据ID(勿修改)": "uuid"
            },
            json_meta: [[{
              " key ": " charset ",
              " value ": " utf- 8 "
            }]],
            exportName: "CJT188数据模板",
            localUpgradeUrl: v_7.LOCALUPGATEDATAMODEL + "/" + this.$route.params.uid,
            registerGroupColumns: [{
              slotName: this.$t("dataModel.opcuaModel.NodeIDName"),
              scopedSlots: {
                customRender: "name",
                title: this.$t("dataModel.opcuaModel.NodeIDName")
              },
              width: "15%",
              dataIndex: "name"
            }, {
              slotName: this.$t("dataModel.DLT645Model.DataFlag"),
              scopedSlots: {
                customRender: "DataIdentification",
                title: this.$t("dataModel.DLT645Model.DataFlag")
              },
              width: "15%",
              align: "left",
              dataIndex: "DataIdentification"
            }, {
              slotName: this.$t("dataModel.opcuaModel.NodeIDDataType"),
              scopedSlots: {
                customRender: "NodeIDDataType",
                title: this.$t("dataModel.opcuaModel.NodeIDDataType")
              },
              width: "15%",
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
            dataSource: v_17,
            registerGroupDataSource: [],
            selectedRows: []
          };
        },
        created: function () {
          this.NodeIdList(), this.registerGroupListTable = !0;
        },
        activated: function () {},
        mounted: function () {},
        computed: {},
        authorize: {
          deleteRecord: "delete"
        },
        methods: {
          isSpec: function (arg_83) {
            return /[~!@#$%^&*<>|'-]/gi.test(arg_83);
          },
          isValidateTxtNonSpec: function (arg_85, arg_86, arg_87) {
            if (null != arg_86 && "" !== arg_86) {
              var v_88 = arg_86.charAt(0);
              this.isSpec(arg_86) || -1 !== arg_86.indexOf(" ") || !isNaN(parseFloat(v_88)) && isFinite(v_88) ? arg_87(new Error(this.$t("status.noSpecialCharOrSpace"))) : arg_87();
            } else arg_87();
          },
          localUpgradeCharge: function (arg_93) {
            if (this.dataSource = [], this.messageShowLoad = !0, "done" === arg_93.file.status) {
              var v_94 = arg_93.file.response;
              this.$message.destroy(), 0 == v_94.Code ? (this.$message.success("".concat(arg_93.file.name, " ") + this.$t("dataModel.importSuccess")), this.NodeIdList()) : -2 == v_94.Code ? this.$message.error("".concat(arg_93.file.name, " ") + this.$t("dataModel.FormatError")) : this.$message.error("".concat(arg_93.file.name, " ") + this.$t("SystemUpgrade.UpgradeFileSaveError"));
            } else arg_93.file.status;
            this.messageShowLoad = !1;
          },
          chargeDataRecordType: function (arg_97) {
            this.DataRecordType = parseInt(arg_97);
          },
          beforeUpload: function () {
            this.$message.loading({
              content: this.$t("dataModel.opcuaModel.ImportNodeIDLoading"),
              loadingKey: "updatable",
              duration: 0
            });
          },
          nodeidImport: function (arg_99) {
            this.dataSource = [];
            var v_100 = this;
            (this.messageShowLoad = !0, "done" === arg_99.file.status) && (0 == arg_99.file.response.Code ? (this.NodeIdList(), this.$message.success(this.$t("dataModel.opcuaModel.ImportNodeIDSuccess")), setTimeout(function () {
              v_100.$message.destroy();
            }, 1000)) : (this.$message.error(this.$t("dataModel.opcuaModel.ImportNodeIDFailed")), setTimeout(function () {
              v_100.$message.destroy();
            }, 1000))), this.messageShowLoad = !1;
          },
          onClose: function () {
            this.RegisterVisible = !1;
          },
          edit: function (arg_103) {
            var v_104 = this;
            this.isEdit = !0, this.RegisterVisible = !0, this.editingKey = arg_103.uuid, this.alarmStatus = arg_103.alarm, this.recordStatus = arg_103.record, this.ShowRegisterLoading = !0, this.DataRecordType = arg_103.RecordType, 0 == arg_103.recordInterval && (arg_103.recordInterval = 1), setTimeout(function () {
              v_104.RegisterForm.setFieldsValue({
                NodeIDName: arg_103.name,
                DataFlag: arg_103.DataIdentification,
                NodeIDDataType: arg_103.type,
                NodeIDAccessLevel: arg_103.auth,
                dataUnit: arg_103.unit,
                NodeIDDec: arg_103.Description,
                ConversionExpression: arg_103.conversionExpression
              }), 1 == arg_103.alarm ? v_104.RegisterForm.setFieldsValue({
                dataAlarm: arg_103.alarm.toString(),
                AlarmLevel: arg_103.alarmLevel.toString(),
                dataRecord: arg_103.record.toString(),
                AlarmMessage: arg_103.AlarmMessage,
                AlarmClearMessage: arg_103.AlarmClearMessage
              }) : 1 == arg_103.record ? v_104.RegisterForm.setFieldsValue({
                dataAlarm: arg_103.alarm.toString(),
                dataRecord: arg_103.record.toString(),
                dataRecordType: arg_103.RecordType.toString(),
                dataRecordChargeValue: arg_103.RecordDataCharge.toString(),
                dataRecordTime: arg_103.recordInterval.toString()
              }) : v_104.RegisterForm.setFieldsValue({
                dataRecord: arg_103.record.toString(),
                dataAlarm: arg_103.alarm.toString()
              }), v_104.ShowRegisterLoading = !1;
            }, 500), this.editVisible = !0;
          },
          save: function () {
            var v_107 = this;
            this.RegisterForm.validateFields(function (arg_109) {
              if (!arg_109) {
                var v_110 = {
                  uuid: v_107.editingKey,
                  muid: v_107.$route.params.uid,
                  data: {
                    name: v_107.RegisterForm.getFieldValue("NodeIDName"),
                    DataIdentification: v_107.RegisterForm.getFieldValue("DataFlag"),
                    auth: v_107.RegisterForm.getFieldValue("NodeIDAccessLevel"),
                    type: v_107.RegisterForm.getFieldValue("NodeIDDataType"),
                    unit: v_107.RegisterForm.getFieldValue("dataUnit"),
                    conversionExpression: v_107.RegisterForm.getFieldValue("ConversionExpression"),
                    alarm: parseInt(v_107.RegisterForm.getFieldValue("dataAlarm")),
                    record: parseInt(v_107.RegisterForm.getFieldValue("dataRecord")),
                    Description: v_107.RegisterForm.getFieldValue("NodeIDDec")
                  }
                };
                1 == v_110.data.alarm && (v_110.data.alarmLevel = parseInt(v_107.RegisterForm.getFieldValue("AlarmLevel")), v_110.data.AlarmMessage = v_107.RegisterForm.getFieldValue("AlarmMessage"), v_110.data.AlarmClearMessage = v_107.RegisterForm.getFieldValue("AlarmClearMessage")), 1 == v_110.data.record && (v_110.data.recordInterval = parseInt(v_107.RegisterForm.getFieldValue("dataRecordTime")), v_110.data.RecordType = parseInt(v_107.RegisterForm.getFieldValue("dataRecordType")), v_110.data.recordInterval = parseInt(v_107.RegisterForm.getFieldValue("dataRecordTime")), v_110.data.RecordDataCharge = v_107.RegisterForm.getFieldValue("dataRecordChargeValue") ? v_107.RegisterForm.getFieldValue("dataRecordChargeValue").toString() : "");
                var v_111 = v_107;
                v_13(v_110).then(function (arg_115) {
                  if (2002 == arg_115.data.code) {
                    var v_116 = Object(v_4.a)(v_111.registerGroupDataSource),
                      v_117 = v_116.filter(function (arg_121) {
                        return v_111.editingKey === arg_121.uuid;
                      })[0];
                    v_117 && (v_117.name = v_111.RegisterForm.getFieldValue("NodeIDName"), v_117.DataIdentification = v_111.RegisterForm.getFieldValue("DataFlag"), v_117.auth = v_111.RegisterForm.getFieldValue("NodeIDAccessLevel"), v_117.type = v_111.RegisterForm.getFieldValue("NodeIDDataType"), v_117.unit = v_111.RegisterForm.getFieldValue("dataUnit"), v_117.conversionExpression = v_111.RegisterForm.getFieldValue("ConversionExpression"), v_117.alarm = parseInt(v_111.RegisterForm.getFieldValue("dataAlarm")), v_117.alarmLevel = parseInt(v_111.RegisterForm.getFieldValue("AlarmLevel")), v_117.AlarmMessage = v_111.RegisterForm.getFieldValue("AlarmMessage"), v_117.AlarmClearMessage = v_111.RegisterForm.getFieldValue("AlarmClearMessage"), v_117.record = parseInt(v_111.RegisterForm.getFieldValue("dataRecord")), v_117.RecordType = parseInt(v_111.RegisterForm.getFieldValue("dataRecordType")), v_117.recordInterval = parseInt(v_111.RegisterForm.getFieldValue("dataRecordTime")), v_117.RecordDataCharge = v_111.RegisterForm.getFieldValue("dataRecordChargeValue") ? v_111.RegisterForm.getFieldValue("dataRecordChargeValue").toString() : "", v_111.registerGroupDataSource = v_116), v_111.$message.success(v_111.$t("dataModel.saveSuccess")), v_111.RegisterVisible = !1;
                  } else v_111.$message.error(v_111.$t("dataModel.saveFailed"));
                });
              }
            });
          },
          NodeIdList: function () {
            this.messageShowLoad = !0;
            var v_123 = {
              muid: this.$route.params.uid
            };
            this.RegisterVisible = !1;
            var v_124 = this;
            v_124.registerGroupDataSource = [], v_15(v_123).then(function (arg_127) {
              v_124.messageShowLoad = !1, 0 == arg_127.data.code && (v_124.registerGroupDataSource = arg_127.data.list);
            }).catch(function (arg_129) {
              v_124.messageShowLoad = !1, v_124.$message.error(v_124.$t("loginPage.serverError"), 3);
            });
          },
          AddNodeId: function () {
            var v_131 = this;
            this.RegisterForm.validateFields(function (arg_133) {
              if (!arg_133) {
                v_131.messageShowLoad = !0;
                var v_134 = {
                  muid: v_131.$route.params.uid,
                  modeltype: 490,
                  name: v_131.RegisterForm.getFieldValue("NodeIDName"),
                  DataIdentification: v_131.RegisterForm.getFieldValue("DataFlag"),
                  auth: v_131.RegisterForm.getFieldValue("NodeIDAccessLevel"),
                  type: v_131.RegisterForm.getFieldValue("NodeIDDataType"),
                  unit: v_131.RegisterForm.getFieldValue("dataUnit"),
                  conversionExpression: v_131.RegisterForm.getFieldValue("ConversionExpression"),
                  alarm: parseInt(v_131.RegisterForm.getFieldValue("dataAlarm")),
                  alarmLevel: parseInt(v_131.RegisterForm.getFieldValue("AlarmLevel")),
                  AlarmMessage: v_131.RegisterForm.getFieldValue("AlarmMessage"),
                  AlarmClearMessage: v_131.RegisterForm.getFieldValue("AlarmClearMessage"),
                  record: parseInt(v_131.RegisterForm.getFieldValue("dataRecord")),
                  RecordType: v_131.RegisterForm.getFieldValue("dataRecordType") ? parseInt(v_131.RegisterForm.getFieldValue("dataRecordType")) : 0,
                  recordInterval: v_131.RegisterForm.getFieldValue("dataRecordTime") ? parseInt(v_131.RegisterForm.getFieldValue("dataRecordTime")) : 0,
                  RecordDataCharge: v_131.RegisterForm.getFieldValue("dataRecordChargeValue") ? v_131.RegisterForm.getFieldValue("dataRecordChargeValue").toString() : "",
                  Description: v_131.RegisterForm.getFieldValue("NodeIDDec")
                };
                v_131.RegisterVisible = !1;
                var v_135 = v_131;
                v_9(v_134).then(function (arg_139) {
                  v_135.messageShowLoad = !1, 2002 == arg_139.data.code ? (v_135.NodeIdList(), v_135.$message.success(v_135.$t("dataModel.saveSuccess"))) : 2001 == arg_139.data.code ? v_135.$message.error(v_135.$t("dataModel.modbusModel.RegisterExist")) : v_135.$message.error(v_135.$t("dataModel.saveFailed"));
                }).catch(function () {
                  v_135.messageShowLoad = !1, v_135.$message.error(v_135.$t("loginPage.serverError"), 3);
                });
              }
            });
          },
          deleteRecord: function (arg_141, arg_142) {
            var v_143 = this;
            v_11({
              uuid: arg_141,
              muid: arg_142
            }).then(function (arg_147) {
              200 == arg_147.data.code ? (v_143.$message.success(v_143.$t("dataModel.deleteSuccess")), v_143.NodeIdList()) : v_143.$message.error(v_143.$t("dataModel.deleteFailed"));
            });
          },
          onBlackCLK: function () {
            this.$router.push("/DeviceModel/CJT188Model");
          },
          alarmCharge: function (arg_149) {
            this.alarmStatus = parseInt(arg_149);
            var v_150 = this;
            this.$nextTick(function () {
              v_150.RegisterForm.setFieldsValue({
                AlarmLevel: "0"
              });
            });
          },
          recordCharge: function (arg_153) {
            this.recordStatus = parseInt(arg_153);
          }
        }
      },
      v_19 = (arg_3("6edf"), arg_3("2877")),
      v_20 = Object(v_19.a)(v_18, function () {
        var v_155 = this,
          v_156 = v_155._self._c;
        return v_156("div", [v_156("a-card", {
          staticStyle: {
            "min-height": "400px"
          }
        }, [v_156("a-space", {
          staticClass: "operator"
        }, [v_156("a-button", {
          attrs: {
            type: "primary"
          },
          on: {
            click: function (arg_159) {
              v_155.RegisterVisible = !0, v_155.isEdit = !1;
            }
          }
        }, [v_156("a-icon", {
          attrs: {
            type: "plus"
          }
        }), v_155._v(" " + v_155._s(v_155.$t("dataModel.DLT645Model.AddData")))], 1), v_156("a-button", {
          attrs: {
            type: "link"
          },
          on: {
            click: function (arg_161) {
              return v_155.onBlackCLK();
            }
          }
        }, [v_156("a-icon", {
          attrs: {
            type: "backward"
          }
        }), v_155._v(" " + v_155._s(v_155.$t("dataModel.opcuaModel.Back")))], 1)], 1), v_156("a-spin", {
          staticStyle: {
            padding: "1px"
          },
          attrs: {
            spinning: v_155.messageShowLoad,
            tip: "Loading..."
          }
        }, [v_156("a-table", {
          staticClass: "ant-table-tbody",
          attrs: {
            pagination: v_155.pagination,
            rowKey: "name",
            columns: v_155.registerGroupColumns,
            "data-source": v_155.registerGroupDataSource
          },
          scopedSlots: v_155._u([{
            key: "NodeIDDataType",
            fn: function (arg_163) {
              return [1 == arg_163 ? v_156("span", [v_155._v(" Boolean")]) : 2 == arg_163 ? v_156("span", [v_155._v(" SByte")]) : 3 == arg_163 ? v_156("span", [v_155._v(" Byte ")]) : 4 == arg_163 ? v_156("span", [v_155._v(" Int16")]) : 5 == arg_163 ? v_156("span", [v_155._v(" UInt16")]) : 6 == arg_163 ? v_156("span", [v_155._v(" Int32")]) : 7 == arg_163 ? v_156("span", [v_155._v(" UInt32")]) : 8 == arg_163 ? v_156("span", [v_155._v(" Int64")]) : 9 == arg_163 ? v_156("span", [v_155._v(" UInt64")]) : 10 == arg_163 ? v_156("span", [v_155._v(" Float")]) : 11 == arg_163 ? v_156("span", [v_155._v(" Double")]) : 12 == arg_163 ? v_156("span", [v_155._v(" String")]) : v_155._e()];
            }
          }, {
            key: "auth",
            fn: function (arg_165) {
              return ["ReadOnly" == arg_165 ? v_156("span", [v_155._v(" ReadOnly")]) : "ReadWrite" == arg_165 ? v_156("span", [v_155._v(" ReadWrite")]) : "WriteOnly" == arg_165 ? v_156("span", [v_155._v(" WriteOnly")]) : v_155._e()];
            }
          }, {
            key: "action",
            fn: function (arg_167, arg_168) {
              return [v_156("div", {
                staticClass: "editable-row-operations"
              }, [v_156("span", [v_156("a", {
                on: {
                  click: function () {
                    return v_155.edit(arg_168);
                  }
                }
              }, [v_156("a-icon", {
                attrs: {
                  type: "edit"
                }
              }), v_155._v(" " + v_155._s(v_155.$t("dataModel.opcuaModel.NodeIDEdit")))], 1)]), v_156("a-popconfirm", {
                attrs: {
                  title: v_155.$t("dataModel.deleteConfirm")
                },
                on: {
                  confirm: function (arg_171) {
                    return v_155.deleteRecord(arg_168.uuid, arg_168.muid);
                  }
                }
              }, [v_156("a-icon", {
                staticStyle: {
                  color: "red"
                },
                attrs: {
                  slot: "icon",
                  type: "question-circle-o"
                },
                slot: "icon"
              }), v_156("a-icon", {
                attrs: {
                  type: "delete",
                  theme: "twoTone",
                  "two-tone-color": "#eb2f96"
                }
              }), v_156("a", {
                staticStyle: {
                  color: "#eb2f96"
                }
              }, [v_155._v(v_155._s(v_155.$t("dataModel.delete")))])], 1)], 1)];
            }
          }])
        }, [v_155._l(v_155.registerGroupColumns, function (arg_173, arg_174) {
          return v_156("template", {
            slot: arg_173.slotName
          }, [v_156("span", {
            key: arg_174
          }, [v_155._v(v_155._s(v_155.$t(arg_173.slotName)))])]);
        })], 2)], 1)], 1), v_156("a-drawer", {
          attrs: {
            title: v_155.isEdit ? v_155.$t("dataModel.opcuaModel.EditNodeID") : v_155.$t("dataModel.opcuaModel.AddNodeID"),
            width: 720,
            visible: v_155.RegisterVisible,
            "body-style": {
              paddingBottom: "80px"
            }
          },
          on: {
            close: v_155.onClose
          }
        }, [v_156("a-spin", {
          staticStyle: {
            padding: "1px"
          },
          attrs: {
            spinning: v_155.ShowRegisterLoading,
            tip: "Loading..."
          }
        }, [v_156("a-form", {
          attrs: {
            form: v_155.RegisterForm,
            layout: "vertical"
          },
          on: {
            submit: v_155.AddNodeId
          }
        }, [v_156("a-alert", {
          directives: [{
            name: "show",
            rawName: "v-show",
            value: v_155.error,
            expression: "error"
          }],
          staticStyle: {
            "margin-bottom": "24px"
          },
          attrs: {
            type: "error",
            closable: !0,
            message: v_155.error,
            showIcon: ""
          }
        }), v_156("a-row", {
          attrs: {
            gutter: 16
          }
        }, [v_156("a-col", {
          attrs: {
            span: 12
          }
        }, [v_156("a-form-item", {
          attrs: {
            label: v_155.$t("dataModel.opcuaModel.NodeIDName")
          }
        }, [v_156("a-input", {
          directives: [{
            name: "decorator",
            rawName: "v-decorator",
            value: ["NodeIDName", {
              rules: [{
                required: !0,
                validator: v_155.isValidateTxtNonSpec,
                message: v_155.$t("device.deviceNameVal"),
                whitespace: !0
              }]
            }],
            expression: "['NodeIDName', {rules: [{ required: true, validator: isValidateTxtNonSpec, message: $t('device.deviceNameVal'), whitespace: true}]}]"
          }],
          attrs: {
            autocomplete: "autocomplete"
          }
        })], 1)], 1), v_156("a-col", {
          attrs: {
            span: 12
          }
        }, [v_156("a-form-item", {
          attrs: {
            label: v_155.$t("dataModel.DLT645Model.DataFlag")
          }
        }, [v_156("a-input", {
          directives: [{
            name: "decorator",
            rawName: "v-decorator",
            value: ["DataFlag", {
              rules: [{
                required: !0,
                message: v_155.$t("dataModel.DLT645Model.DataFlag"),
                whitespace: !0
              }]
            }],
            expression: "['DataFlag', {rules: [{ required: true, message: $t('dataModel.DLT645Model.DataFlag'), whitespace: true}]}]"
          }],
          attrs: {
            autocomplete: "autocomplete"
          }
        })], 1)], 1)], 1), v_156("a-row", {
          attrs: {
            gutter: 16
          }
        }, [v_156("a-col", {
          attrs: {
            span: 12
          }
        }, [v_156("a-form-item", {
          attrs: {
            label: v_155.$t("dataModel.opcuaModel.NodeIDDataType")
          }
        }, [v_156("a-select", {
          directives: [{
            name: "decorator",
            rawName: "v-decorator",
            value: ["NodeIDDataType", {
              initialValue: "10",
              rules: [{
                required: !0,
                message: v_155.$t("dataModel.opcuaModel.NodeIDDataType"),
                whitespace: !0
              }]
            }],
            expression: "['NodeIDDataType', {initialValue:'10',rules: [{ required: true, message: $t('dataModel.opcuaModel.NodeIDDataType'), whitespace: true}]}]"
          }],
          staticClass: "DataType",
          attrs: {
            autocomplete: "autocomplete"
          }
        }, [v_156("a-select-option", {
          attrs: {
            value: "8"
          }
        }, [v_155._v("Int64")]), v_156("a-select-option", {
          attrs: {
            value: "9"
          }
        }, [v_155._v("UInt64")]), v_156("a-select-option", {
          attrs: {
            value: "10"
          }
        }, [v_155._v("Float")]), v_156("a-select-option", {
          attrs: {
            value: "11"
          }
        }, [v_155._v("Double")])], 1)], 1)], 1), v_156("a-col", {
          attrs: {
            span: 12
          }
        }, [v_156("a-form-item", {
          attrs: {
            label: v_155.$t("dataModel.opcuaModel.NodeIDAccessLevel")
          }
        }, [v_156("a-select", {
          directives: [{
            name: "decorator",
            rawName: "v-decorator",
            value: ["NodeIDAccessLevel", {
              initialValue: "ReadWrite",
              rules: [{
                required: !0,
                message: v_155.$t("dataModel.opcuaModel.NodeIDAccessLevel"),
                whitespace: !0
              }]
            }],
            expression: "['NodeIDAccessLevel', {initialValue:'ReadWrite',rules: [{ required: true, message: $t('dataModel.opcuaModel.NodeIDAccessLevel'), whitespace: true}]}]"
          }],
          staticClass: "DataType",
          attrs: {
            autocomplete: "autocomplete"
          }
        }, [v_156("a-select-option", {
          attrs: {
            value: "ReadOnly"
          }
        }, [v_155._v("ReadOnly")]), v_156("a-select-option", {
          attrs: {
            value: "ReadWrite"
          }
        }, [v_155._v("ReadWrite")]), v_156("a-select-option", {
          attrs: {
            value: "WriteOnly"
          }
        }, [v_155._v("WriteOnly")])], 1)], 1)], 1)], 1), v_156("a-row", {
          attrs: {
            gutter: 16
          }
        }, [v_156("a-col", {
          attrs: {
            span: 12
          }
        }, [v_156("a-form-item", {
          attrs: {
            label: v_155.$t("dataModel.modbusModel.ConversionExpression")
          }
        }, [v_156("a-tooltip", {
          attrs: {
            placement: "top"
          }
        }, [v_156("template", {
          slot: "title"
        }, [v_156("span", [v_155._v(v_155._s(v_155.$t("dataModel.modbusModel.ConversionExpressionTips")))])]), v_156("a-input", {
          directives: [{
            name: "decorator",
            rawName: "v-decorator",
            value: ["ConversionExpression", {
              rules: [{
                required: !1,
                message: v_155.$t("dataModel.modbusModel.ConversionExpression")
              }]
            }],
            expression: "[\n                      'ConversionExpression',\n                      {\n                        rules: [{ required: false, message: $t('dataModel.modbusModel.ConversionExpression') }],\n                      },\n                    ]"
          }],
          attrs: {
            autocomplete: "autocomplete"
          }
        })], 2)], 1)], 1), v_156("a-col", {
          attrs: {
            span: 12
          }
        }, [v_156("a-form-item", {
          attrs: {
            label: v_155.$t("dataModel.editData.dataUnit")
          }
        }, [v_156("a-input", {
          directives: [{
            name: "decorator",
            rawName: "v-decorator",
            value: ["dataUnit", {
              rules: [{
                required: !1,
                message: v_155.$t("dataModel.editData.dataUnit")
              }]
            }],
            expression: "[\n                    'dataUnit',\n                    {\n                      rules: [{ required: false, message: $t('dataModel.editData.dataUnit') }],\n                    },\n                  ]"
          }],
          attrs: {
            autocomplete: "autocomplete"
          }
        })], 1)], 1)], 1), v_156("a-row", {
          attrs: {
            gutter: 16
          }
        }, [v_156("a-col", {
          attrs: {
            span: 12
          }
        }, [v_156("a-form-item", {
          attrs: {
            label: v_155.$t("dataModel.editData.dataAlarm")
          }
        }, [v_156("a-tooltip", {
          attrs: {
            placement: "top"
          }
        }, [v_156("template", {
          slot: "title"
        }, [v_156("span", [v_155._v(v_155._s(v_155.$t("dataModel.editData.dataAlarmTips")))])]), v_156("a-select", {
          directives: [{
            name: "decorator",
            rawName: "v-decorator",
            value: ["dataAlarm", {
              initialValue: "0",
              rules: [{
                required: !0,
                message: v_155.$t("dataModel.editData.dataAlarm")
              }]
            }],
            expression: "[\n                        'dataAlarm',\n                        {\n                         initialValue:'0', rules: [{ required: true, message: $t('dataModel.editData.dataAlarm') }],\n                        },\n                      ]"
          }],
          attrs: {
            autocomplete: "autocomplete"
          },
          on: {
            change: v_155.alarmCharge
          }
        }, [v_156("a-select-option", {
          attrs: {
            value: "1"
          }
        }, [v_155._v(v_155._s(v_155.$t("dataModel.editData.dataAlarmYes")))]), v_156("a-select-option", {
          attrs: {
            value: "0"
          }
        }, [v_155._v(v_155._s(v_155.$t("dataModel.editData.dataAlarmNo")))])], 1)], 2)], 1)], 1), v_156("a-col", {
          attrs: {
            span: 12
          }
        }, [v_156("a-form-item", {
          attrs: {
            label: v_155.$t("dataModel.editData.dataRecord")
          }
        }, [v_156("a-select", {
          directives: [{
            name: "decorator",
            rawName: "v-decorator",
            value: ["dataRecord", {
              initialValue: "0",
              rules: [{
                required: !0,
                message: v_155.$t("dataModel.editData.dataRecord")
              }]
            }],
            expression: "[\n                    'dataRecord',\n                    {\n                     initialValue:'0', rules: [{ required: true, message: $t('dataModel.editData.dataRecord') }],\n                    },\n                  ]"
          }],
          attrs: {
            autocomplete: "autocomplete"
          },
          on: {
            change: v_155.recordCharge
          }
        }, [v_156("a-select-option", {
          attrs: {
            value: "1",
            selectd: ""
          }
        }, [v_155._v(v_155._s(v_155.$t("dataModel.editData.dataAlarmYes")))]), v_156("a-select-option", {
          attrs: {
            value: "0"
          }
        }, [v_155._v(v_155._s(v_155.$t("dataModel.editData.dataAlarmNo")))])], 1)], 1)], 1)], 1), v_155.alarmStatus ? v_156("div", [v_156("a-row", {
          attrs: {
            gutter: 16
          }
        }, [v_156("a-col", {
          attrs: {
            span: 12
          }
        }, [v_156("a-form-item", {
          attrs: {
            label: v_155.$t("dataModel.AlarmLevel")
          }
        }, [v_156("a-select", {
          directives: [{
            name: "decorator",
            rawName: "v-decorator",
            value: ["AlarmLevel", {
              rules: [{
                required: !0,
                message: v_155.$t("dataModel.AlarmLevel")
              }]
            }],
            expression: "[\n                    'AlarmLevel',\n                    {\n                      rules: [{ required: true, message: $t('dataModel.AlarmLevel') }],\n                    },\n                  ]"
          }],
          attrs: {
            autocomplete: "autocomplete"
          }
        }, [v_156("a-select-option", {
          attrs: {
            value: "0"
          }
        }, [v_155._v(v_155._s(v_155.$t("dataModel.alarm.Tips")))]), v_156("a-select-option", {
          attrs: {
            value: "1"
          }
        }, [v_155._v(v_155._s(v_155.$t("dataModel.alarm.Minor")))]), v_156("a-select-option", {
          attrs: {
            value: "2"
          }
        }, [v_155._v(v_155._s(v_155.$t("dataModel.alarm.Importance")))]), v_156("a-select-option", {
          attrs: {
            value: "3"
          }
        }, [v_155._v(v_155._s(v_155.$t("dataModel.alarm.Urgency")))]), v_156("a-select-option", {
          attrs: {
            value: "4"
          }
        }, [v_155._v(v_155._s(v_155.$t("dataModel.alarm.Deadly")))])], 1)], 1)], 1), v_156("a-col", {
          attrs: {
            span: 12
          }
        }, [v_156("a-form-item", {
          attrs: {
            label: v_155.$t("dataModel.editData.AlarmMessage")
          }
        }, [v_156("a-input", {
          directives: [{
            name: "decorator",
            rawName: "v-decorator",
            value: ["AlarmMessage", {
              rules: [{
                required: !0,
                message: v_155.$t("dataModel.editData.AlarmMessage")
              }]
            }],
            expression: "[\n                      'AlarmMessage',\n                      {\n                        rules: [{ required: true, message: $t('dataModel.editData.AlarmMessage') }],\n                      },\n                    ]"
          }],
          attrs: {
            autocomplete: "autocomplete"
          }
        })], 1)], 1), v_156("a-col", {
          attrs: {
            span: 12
          }
        }, [v_156("a-form-item", {
          attrs: {
            label: v_155.$t("dataModel.editData.AlarmClearMessage")
          }
        }, [v_156("a-input", {
          directives: [{
            name: "decorator",
            rawName: "v-decorator",
            value: ["AlarmClearMessage", {
              rules: [{
                required: !1,
                message: v_155.$t("dataModel.editData.AlarmClearMessage")
              }]
            }],
            expression: "[\n                    'AlarmClearMessage',\n                    {\n                      rules: [{ required: false, message: $t('dataModel.editData.AlarmClearMessage') }],\n                    },\n                  ]"
          }],
          attrs: {
            autocomplete: "autocomplete"
          }
        })], 1)], 1)], 1)], 1) : v_156("div", [v_156("a-row", {
          attrs: {
            gutter: 16
          }
        }, [v_155.recordStatus ? v_156("a-col", {
          attrs: {
            span: 12
          }
        }, [v_156("a-form-item", {
          attrs: {
            label: v_155.$t("dataModel.dataRecordType")
          }
        }, [v_156("a-select", {
          directives: [{
            name: "decorator",
            rawName: "v-decorator",
            value: ["dataRecordType", {
              rules: [{
                required: !0,
                message: v_155.$t("dataModel.dataRecordType")
              }],
              initialValue: "0"
            }],
            expression: "[\n                'dataRecordType',\n                {\n                  rules: [{ required: true, message: $t('dataModel.dataRecordType') }],\n                  initialValue: '0'\n                },\n              ]"
          }],
          attrs: {
            autocomplete: "autocomplete"
          },
          on: {
            change: v_155.chargeDataRecordType
          }
        }, [v_156("a-select-option", {
          attrs: {
            value: "1"
          }
        }, [v_155._v(v_155._s(v_155.$t("dataModel.dataRecordTimely")))]), v_156("a-select-option", {
          attrs: {
            value: "0"
          }
        }, [v_155._v(v_155._s(v_155.$t("dataModel.dataRecordCharge")))]), v_156("a-select-option", {
          attrs: {
            value: "2"
          }
        }, [v_155._v(v_155._s(v_155.$t("dataModel.dataRecordNow")))]), v_156("a-select-option", {
          attrs: {
            value: "3"
          }
        }, [v_155._v(v_155._s(v_155.$t("dataModel.dataRecordChangeRate")))])], 1)], 1)], 1) : v_155._e(), !v_155.recordStatus || 0 != v_155.DataRecordType && 3 != v_155.DataRecordType ? v_155._e() : v_156("a-col", {
          attrs: {
            span: 12
          }
        }, [v_156("a-form-item", {
          attrs: {
            label: 0 == v_155.DataRecordType ? v_155.$t("dataModel.dataRecordChargeValue") : v_155.$t("dataModel.dataRecordChangeRateValue")
          }
        }, [v_156("a-input", {
          directives: [{
            name: "decorator",
            rawName: "v-decorator",
            value: ["dataRecordChargeValue", {
              rules: [{
                required: !0,
                message: v_155.$t("dataModel.dataRecordChargeValue")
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
        })], 1)], 1), v_155.recordStatus && 1 == v_155.DataRecordType ? v_156("a-col", {
          attrs: {
            span: 12
          }
        }, [v_156("a-form-item", {
          attrs: {
            label: v_155.$t("dataModel.editData.dataRecordTime")
          }
        }, [v_156("a-input-number", {
          directives: [{
            name: "decorator",
            rawName: "v-decorator",
            value: ["dataRecordTime", {
              rules: [{
                required: !0,
                message: v_155.$t("dataModel.editData.dataRecordTime")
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
        })], 1)], 1) : v_155._e()], 1)], 1), v_156("a-row", {
          attrs: {
            gutter: 16
          }
        }, [v_156("a-col", {
          attrs: {
            span: 24
          }
        }, [v_156("a-form-item", {
          attrs: {
            label: v_155.$t("dataModel.opcuaModel.NodeIDDec")
          }
        }, [v_156("a-textarea", {
          directives: [{
            name: "decorator",
            rawName: "v-decorator",
            value: ["NodeIDDec", {
              rules: [{
                required: !1,
                message: v_155.$t("dataModel.opcuaModel.NodeIDDec"),
                whitespace: !0
              }]
            }],
            expression: "['NodeIDDec', {rules: [{ required: false, message: $t('dataModel.opcuaModel.NodeIDDec'), whitespace: true}]}]"
          }],
          attrs: {
            autocomplete: "autocomplete"
          }
        })], 1)], 1)], 1)], 1)], 1), v_156("div", {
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
        }, [v_155.isEdit ? v_156("a-button", {
          key: "submit",
          style: {
            marginRight: "8px"
          },
          attrs: {
            type: "primary"
          },
          on: {
            click: v_155.save
          }
        }, [v_155._v(" " + v_155._s(v_155.$t("component.deviceDataModel.Edit")) + " ")]) : v_156("a-button", {
          key: "submit",
          style: {
            marginRight: "8px"
          },
          attrs: {
            type: "primary"
          },
          on: {
            click: v_155.AddNodeId
          }
        }, [v_155._v(" " + v_155._s(v_155.$t("component.deviceDataModel.submit")) + " ")]), v_156("a-button", {
          key: "back",
          on: {
            click: function (arg_177) {
              v_155.RegisterVisible = !1;
            }
          }
        }, [v_155._v(" " + v_155._s(v_155.$t("component.deviceDataModel.cancel")) + " ")])], 1)], 1)], 1);
      }, [], !1, null, null, null);
    arg_2.default = v_20.exports;
  },
  "6edf": function (arg_179, arg_180, arg_181) {
    'use strict';

    arg_181("c2e3");
  },
  c2e3: function (arg_185, arg_186, arg_187) {}
}]);