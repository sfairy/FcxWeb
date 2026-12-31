(window.webpackJsonp = window.webpackJsonp || []).push([["chunk-39bd376d"], {
  "0123": function (arg_1, arg_2, arg_3) {
    'use strict';

    arg_3("ecff");
  },
  "32f1": function (arg_7, arg_8, arg_9) {
    'use strict';

    arg_9.r(arg_8), arg_9("b0c0"), arg_9("a4d3"), arg_9("e01a"), arg_9("14d9");
    var v_10 = arg_9("63c5"),
      v_11 = arg_9("456a"),
      v_12 = {
        name: "ModbusModelAdd",
        i18n: arg_9("89fe"),
        data: function () {
          return {
            error: "",
            COMList: [],
            configurationModel: [],
            displayPageList: [],
            BaudList: ["1200", "2400", "4800", "9600", "19200", "38400", "115200"],
            SerialDataBitList: ["5", "6", "7", "8"],
            SerialStopBitList: ["1", "2", "1.5"],
            SerialFlowList: ["None", "XOn/XOff", "RTS/CTS"],
            ModbusSerialMode: ["RTU", "ASCII"],
            ModbusTCPMode: ["RTU", "ASCII", "TCP/IP"],
            SerialVerifyList: ["None", "Even", "Odd"],
            modbusConnectType: "Serial",
            messageShowLoad: !1,
            form: this.$form.createForm(this),
            version: 1,
            value: 1
          };
        },
        mounted: function () {
          this.getConfigurationModel(), this.getCommList();
        },
        computed: {
          desc: function () {
            return this.$t("pageDesc");
          }
        },
        methods: {
          getConfigurationModel: function () {
            this.configurationModel = [];
            var v_23 = this;
            Object(v_11.p)({
              DisplayType: 1
            }).then(function (arg_25) {
              var v_26 = {};
              if (null != arg_25.data.list) {
                for (var v_27 = 0; v_27 < arg_25.data.list.length; v_27++) v_26.name = arg_25.data.list[v_27].name, v_26.description = arg_25.data.list[v_27].description, v_26.uuid = arg_25.data.list[v_27].displayUid, v_23.configurationModel.push(v_26), v_26 = {};
              }
            });
          },
          GetDisplayPage: function (arg_31) {
            var v_32 = {
                muid: arg_31
              },
              v_33 = this;
            Object(v_11.q)(v_32).then(function (arg_37) {
              if (v_33.displayPageList = [], 0 == arg_37.data.code) {
                var v_38 = arg_37.data.layer;
                if (v_38.length > 0) for (var v_39 = 0; v_39 < v_38.length; v_39++) {
                  var v_40 = {};
                  v_40.label = v_38[v_39].PageName, v_40.value = v_38[v_39].PageId, v_40.pageType = v_38[v_39].PageType, v_40.pageModelUuid = v_38[v_39].modelId, v_33.displayPageList.push(v_40);
                }
              }
            });
          },
          onSubmit: function (arg_45) {
            var v_46 = this;
            arg_45.preventDefault();
            var v_47 = this;
            this.form.validateFields(function (arg_51) {
              if (!arg_51) {
                v_46.messageShowLoad = !0;
                var v_52 = {
                  name: v_46.form.getFieldValue("name"),
                  dec: v_46.form.getFieldValue("dec"),
                  type: 30,
                  gatherNumber: 0,
                  port: parseInt(v_46.form.getFieldValue("Port")),
                  DLT645Timeout: parseInt(v_46.form.getFieldValue("timeout")),
                  DLT645DataFormat: v_46.form.getFieldValue("DataFormat"),
                  configUid: v_46.form.getFieldValue("configurationModel"),
                  PageUUID: v_46.form.getFieldValue("configurationPageUUID"),
                  DLT645TCPClientIpaddress: v_46.form.getFieldValue("IpAddress"),
                  DLT645ConnectType: v_46.form.getFieldValue("modbusConnectType"),
                  DLT645ConnectMode: v_46.form.getFieldValue("ModbusType"),
                  DLT645ConnectCOMName: v_46.form.getFieldValue("SerialPort"),
                  DLT645SerialBaud: parseInt(v_46.form.getFieldValue("SerialPortBaud")),
                  DLT645SerialBits: parseInt(v_46.form.getFieldValue("SerialPortDataBit")),
                  DLT645SerialParity: v_46.form.getFieldValue("SerialPortVerifyBit"),
                  DLT645SerialStopBits: v_46.form.getFieldValue("SerialPortStopBit"),
                  DLT645SerialFlow: v_46.form.getFieldValue("SerialPortFlow")
                };
                Object(v_10.c)(v_52).then(function (arg_55) {
                  v_47.messageShowLoad = !1, 2002 == arg_55.data.code && (v_47.$message.success(v_47.$t("dataModel.modelAddSuccess"), 3), v_47.$router.push("/DeviceModel/DLT645Model"));
                }).catch(function () {
                  v_47.messageShowLoad = !1, v_47.$message.error(v_47.$t("loginPage.serverError"), 3);
                });
              }
            });
          },
          onBlackCLK: function () {
            this.$router.push("/DeviceModel/DLT645Model");
          },
          getCommList: function () {
            var v_57 = this;
            v_57.messageShowLoad = !0, this.$nextTick(function () {
              v_57.form.setFieldsValue({
                timeout: "1000",
                modbusConnectType: v_57.modbusConnectType,
                ModbusType: "RTU",
                DataFormat: "BigEndian",
                SerialPort: v_57.COMList[0],
                SerialPortBaud: "9600",
                SerialPortDataBit: "8",
                SerialPortVerifyBit: "None",
                SerialPortStopBit: "1",
                SerialPortFlow: "None"
              });
            }), Object(v_10.a)().then(function (arg_59) {
              v_57.COMList = arg_59.data, v_57.form.setFieldsValue({
                modbusConnectType: v_57.modbusConnectType,
                ModbusType: "RTU",
                SerialPort: v_57.COMList[0],
                SerialPortBaud: "9600",
                SerialPortDataBit: "8",
                SerialPortVerifyBit: "None",
                SerialPortStopBit: "1",
                SerialPortFlow: "None"
              }), v_57.messageShowLoad = !1;
            });
          },
          handleSelectChange: function (arg_61) {
            this.modbusConnectType = arg_61;
          }
        }
      },
      v_13 = (arg_9("0123"), arg_9("2877")),
      v_14 = Object(v_13.a)(v_12, function () {
        var v_63 = this,
          v_64 = v_63._self._c;
        return v_64("a-spin", {
          staticStyle: {
            padding: "1px"
          },
          attrs: {
            spinning: v_63.messageShowLoad,
            tip: "Loading..."
          }
        }, [v_64("a-card", {
          attrs: {
            "body-style": {
              padding: "24px 32px"
            },
            bordered: !1
          }
        }, [v_64("a-form", {
          attrs: {
            form: v_63.form
          },
          on: {
            submit: v_63.onSubmit
          }
        }, [v_64("a-alert", {
          directives: [{
            name: "show",
            rawName: "v-show",
            value: v_63.error,
            expression: "error"
          }],
          staticStyle: {
            "margin-bottom": "24px"
          },
          attrs: {
            type: "error",
            closable: !0,
            message: v_63.error,
            showIcon: ""
          }
        }), v_64("a-form-item", {
          attrs: {
            label: v_63.$t("dataModel.modelName"),
            labelCol: {
              span: 7
            },
            wrapperCol: {
              span: 10
            }
          }
        }, [v_64("a-input", {
          directives: [{
            name: "decorator",
            rawName: "v-decorator",
            value: ["name", {
              rules: [{
                required: !0,
                message: v_63.$t("dataModel.modelName"),
                whitespace: !0
              }]
            }],
            expression: "['name', {rules: [{ required: true, message: $t('dataModel.modelName'), whitespace: true}]}]"
          }],
          attrs: {
            autocomplete: "autocomplete"
          }
        })], 1), v_64("a-form-item", {
          attrs: {
            label: v_63.$t("dataModel.modelDec"),
            labelCol: {
              span: 7
            },
            wrapperCol: {
              span: 10
            }
          }
        }, [v_64("a-textarea", {
          directives: [{
            name: "decorator",
            rawName: "v-decorator",
            value: ["dec", {
              rules: [{
                required: !0,
                message: v_63.$t("dataModel.modelDec"),
                whitespace: !0
              }]
            }],
            expression: "['dec', {rules: [{ required: true, message: $t('dataModel.modelDec'), whitespace: true}]}]"
          }],
          attrs: {
            autocomplete: "autocomplete"
          }
        })], 1), v_64("a-form-item", {
          attrs: {
            label: v_63.$t("device.deviceConfigurationModelName"),
            labelCol: {
              span: 7
            },
            wrapperCol: {
              span: 10
            }
          }
        }, [v_64("a-select", {
          directives: [{
            name: "decorator",
            rawName: "v-decorator",
            value: ["configurationModel", {
              rules: [{
                required: !1,
                message: v_63.$t("device.deviceConfigurationModelName")
              }]
            }],
            expression: "[\n                'configurationModel',\n                {\n                  rules: [{ required: false, message: $t('device.deviceConfigurationModelName') }],\n                },\n              ]"
          }],
          on: {
            select: v_63.GetDisplayPage
          }
        }, v_63._l(v_63.configurationModel, function (arg_67, arg_68) {
          return v_64("a-select-option", {
            key: arg_68,
            attrs: {
              value: arg_67.uuid
            }
          }, [v_63._v(" " + v_63._s(arg_67.name) + " ")]);
        }), 1)], 1), v_64("a-form-item", {
          attrs: {
            label: v_63.$t("device.deviceConfigurationPageName"),
            labelCol: {
              span: 7
            },
            wrapperCol: {
              span: 10
            }
          }
        }, [v_64("a-select", {
          directives: [{
            name: "decorator",
            rawName: "v-decorator",
            value: ["configurationPageUUID", {
              rules: [{
                required: !1,
                message: v_63.$t("device.deviceConfigurationPageName")
              }]
            }],
            expression: "[\n                'configurationPageUUID',\n                {\n                  rules: [{ required: false, message: $t('device.deviceConfigurationPageName') }],\n                },\n              ]"
          }]
        }, v_63._l(v_63.displayPageList, function (arg_71, arg_72) {
          return v_64("a-select-option", {
            key: arg_72,
            attrs: {
              value: arg_71.value
            }
          }, [v_63._v(" " + v_63._s(arg_71.label) + " ")]);
        }), 1)], 1), v_64("a-form-item", {
          attrs: {
            label: v_63.$t("dataModel.modbusModel.connection"),
            labelCol: {
              span: 7
            },
            wrapperCol: {
              span: 10
            }
          }
        }, [v_64("a-select", {
          directives: [{
            name: "decorator",
            rawName: "v-decorator",
            value: ["modbusConnectType", {
              rules: [{
                required: !0,
                message: v_63.$t("dataModel.modbusModel.connection"),
                whitespace: !0
              }]
            }],
            expression: "['modbusConnectType', {rules: [{ required: true, message: $t('dataModel.modbusModel.connection'), whitespace: true}]}]"
          }],
          attrs: {
            autocomplete: "autocomplete"
          },
          on: {
            change: v_63.handleSelectChange
          }
        }, [v_64("a-select-option", {
          attrs: {
            value: "Serial"
          }
        }, [v_63._v(v_63._s(v_63.$t("dataModel.modbusModel.SerialConnection")))]), v_64("a-select-option", {
          attrs: {
            value: "TCPClient"
          }
        }, [v_63._v(v_63._s(v_63.$t("dataModel.modbusModel.TCPClientConnection")))]), v_64("a-select-option", {
          attrs: {
            value: "TCPServer"
          }
        }, [v_63._v(v_63._s(v_63.$t("dataModel.modbusModel.TCPServerConnection")))])], 1)], 1), v_64("a-form-item", {
          attrs: {
            label: v_63.$t("dataModel.TimeOut"),
            labelCol: {
              span: 7
            },
            wrapperCol: {
              span: 10
            }
          }
        }, [v_64("a-input", {
          directives: [{
            name: "decorator",
            rawName: "v-decorator",
            value: ["timeout", {
              rules: [{
                required: !0,
                message: v_63.$t("dataModel.TimeOut"),
                whitespace: !0,
                initialValue: "1000"
              }]
            }],
            expression: "['timeout', {rules: [{ required: true, message: $t('dataModel.TimeOut'), whitespace: true,initialValue:'1000'}]}]"
          }]
        })], 1), v_64("a-form-item", {
          attrs: {
            labelCol: {
              span: 7
            },
            wrapperCol: {
              span: 10
            }
          }
        }, [v_64("span", {
          attrs: {
            slot: "label"
          },
          slot: "label"
        }, [v_63._v(" " + v_63._s(v_63.$t("dataModel.DataFormat")) + "\xA0 "), v_64("a-tooltip", {
          attrs: {
            title: v_63.$t("dataModel.DataFormatTips")
          }
        }, [v_64("a-icon", {
          attrs: {
            type: "question-circle-o"
          }
        })], 1)], 1), v_64("a-select", {
          directives: [{
            name: "decorator",
            rawName: "v-decorator",
            value: ["DataFormat", {
              rules: [{
                required: !0,
                message: v_63.$t("dataModel.DataFormat"),
                whitespace: !0
              }]
            }],
            expression: "['DataFormat', {rules: [{ required: true, message: $t('dataModel.DataFormat'), whitespace: true}]}]"
          }],
          attrs: {
            autocomplete: "autocomplete"
          }
        }, [v_64("a-select-option", {
          attrs: {
            value: "BigEndian"
          }
        }, [v_63._v(v_63._s(v_63.$t("dataModel.DataFormatBigEndian")))]), v_64("a-select-option", {
          attrs: {
            value: "LittleEndian"
          }
        }, [v_63._v(v_63._s(v_63.$t("dataModel.DataFormatLittleEndian")))])], 1)], 1), "Serial" == v_63.modbusConnectType ? v_64("div", [v_64("a-form-item", {
          attrs: {
            label: v_63.$t("dataModel.modbusModel.SerialConnection"),
            labelCol: {
              span: 7
            },
            wrapperCol: {
              span: 10
            }
          }
        }, [v_64("a-select", {
          directives: [{
            name: "decorator",
            rawName: "v-decorator",
            value: ["SerialPort", {
              rules: [{
                required: !0,
                message: v_63.$t("dataModel.modbusModel.SerialConnection"),
                whitespace: !0
              }]
            }],
            expression: "['SerialPort', {rules: [{ required: true, message: $t('dataModel.modbusModel.SerialConnection'), whitespace: true}]}]"
          }]
        }, v_63._l(v_63.COMList, function (arg_75) {
          return v_64("a-select-option", {
            key: arg_75,
            attrs: {
              value: arg_75
            }
          }, [v_63._v(" " + v_63._s(arg_75) + " ")]);
        }), 1)], 1), v_64("a-form-item", {
          attrs: {
            label: v_63.$t("dataModel.modbusModel.SerialBaud"),
            labelCol: {
              span: 7
            },
            wrapperCol: {
              span: 10
            }
          }
        }, [v_64("a-select", {
          directives: [{
            name: "decorator",
            rawName: "v-decorator",
            value: ["SerialPortBaud", {
              rules: [{
                required: !0,
                message: v_63.$t("dataModel.modbusModel.SerialBaud"),
                whitespace: !0
              }]
            }],
            expression: "['SerialPortBaud', {rules: [{ required: true, message: $t('dataModel.modbusModel.SerialBaud'), whitespace: true}]}]"
          }]
        }, v_63._l(v_63.BaudList, function (arg_77) {
          return v_64("a-select-option", {
            key: arg_77,
            attrs: {
              value: arg_77
            }
          }, [v_63._v(" " + v_63._s(arg_77) + " ")]);
        }), 1)], 1), v_64("a-form-item", {
          attrs: {
            label: v_63.$t("dataModel.modbusModel.SerialPortDataBit"),
            labelCol: {
              span: 7
            },
            wrapperCol: {
              span: 10
            }
          }
        }, [v_64("a-select", {
          directives: [{
            name: "decorator",
            rawName: "v-decorator",
            value: ["SerialPortDataBit", {
              rules: [{
                required: !0,
                message: v_63.$t("dataModel.modbusModel.SerialPortDataBit"),
                whitespace: !0
              }]
            }],
            expression: "['SerialPortDataBit', {rules: [{ required: true, message: $t('dataModel.modbusModel.SerialPortDataBit'), whitespace: true}]}]"
          }]
        }, v_63._l(v_63.SerialDataBitList, function (arg_79) {
          return v_64("a-select-option", {
            key: arg_79,
            attrs: {
              value: arg_79
            }
          }, [v_63._v(" " + v_63._s(arg_79) + " ")]);
        }), 1)], 1), v_64("a-form-item", {
          attrs: {
            label: v_63.$t("dataModel.modbusModel.SerialPortVerifyBit"),
            labelCol: {
              span: 7
            },
            wrapperCol: {
              span: 10
            }
          }
        }, [v_64("a-select", {
          directives: [{
            name: "decorator",
            rawName: "v-decorator",
            value: ["SerialPortVerifyBit", {
              rules: [{
                required: !0,
                message: v_63.$t("dataModel.modbusModel.SerialPortVerifyBit"),
                whitespace: !0
              }]
            }],
            expression: "['SerialPortVerifyBit', {rules: [{ required: true, message: $t('dataModel.modbusModel.SerialPortVerifyBit'), whitespace: true}]}]"
          }]
        }, v_63._l(v_63.SerialVerifyList, function (arg_81) {
          return v_64("a-select-option", {
            key: arg_81,
            attrs: {
              value: arg_81
            }
          }, [v_63._v(" " + v_63._s(arg_81) + " ")]);
        }), 1)], 1), v_64("a-form-item", {
          attrs: {
            label: v_63.$t("dataModel.modbusModel.SerialPortStopBit"),
            labelCol: {
              span: 7
            },
            wrapperCol: {
              span: 10
            }
          }
        }, [v_64("a-select", {
          directives: [{
            name: "decorator",
            rawName: "v-decorator",
            value: ["SerialPortStopBit", {
              rules: [{
                required: !0,
                message: v_63.$t("dataModel.modbusModel.SerialPortStopBit"),
                whitespace: !0
              }]
            }],
            expression: "['SerialPortStopBit', {rules: [{ required: true, message: $t('dataModel.modbusModel.SerialPortStopBit'), whitespace: true}]}]"
          }]
        }, v_63._l(v_63.SerialStopBitList, function (arg_83) {
          return v_64("a-select-option", {
            key: arg_83,
            attrs: {
              value: arg_83
            }
          }, [v_63._v(" " + v_63._s(arg_83) + " ")]);
        }), 1)], 1), v_64("a-form-item", {
          attrs: {
            label: v_63.$t("dataModel.modbusModel.SerialPortFlow"),
            labelCol: {
              span: 7
            },
            wrapperCol: {
              span: 10
            }
          }
        }, [v_64("a-select", {
          directives: [{
            name: "decorator",
            rawName: "v-decorator",
            value: ["SerialPortFlow", {
              rules: [{
                required: !0,
                message: v_63.$t("dataModel.modbusModel.SerialPortFlow"),
                whitespace: !0
              }]
            }],
            expression: "['SerialPortFlow', {rules: [{ required: true, message: $t('dataModel.modbusModel.SerialPortFlow'), whitespace: true}]}]"
          }]
        }, v_63._l(v_63.SerialFlowList, function (arg_85) {
          return v_64("a-select-option", {
            key: arg_85,
            attrs: {
              value: arg_85
            }
          }, [v_63._v(" " + v_63._s(arg_85) + " ")]);
        }), 1)], 1)], 1) : v_63._e(), v_64("a-form-item", {
          staticStyle: {
            "margin-top": "24px"
          },
          attrs: {
            wrapperCol: {
              span: 10,
              offset: 7
            }
          }
        }, [v_64("a-button", {
          attrs: {
            type: "primary",
            htmlType: "submit"
          }
        }, [v_63._v(v_63._s(v_63.$t("dataModel.add")))]), v_64("a-button", {
          staticStyle: {
            "margin-left": "8px"
          },
          on: {
            click: function (arg_87) {
              return v_63.onBlackCLK();
            }
          }
        }, [v_63._v(v_63._s(v_63.$t("dataModel.back")))])], 1)], 1)], 1)], 1);
      }, [], !1, null, "6b86712a", null);
    arg_8.default = v_14.exports;
  },
  "63c5": function (arg_89, arg_90, arg_91) {
    'use strict';

    arg_91.d(arg_90, "a", function () {
      return v_96;
    }), arg_91.d(arg_90, "c", function () {
      return v_98;
    }), arg_91.d(arg_90, "b", function () {
      return v_100;
    }), arg_91.d(arg_90, "d", function () {
      return v_102;
    }), arg_91.d(arg_90, "e", function () {
      return v_104;
    }), arg_91.d(arg_90, "f", function () {
      return v_106;
    }), arg_91.d(arg_90, "h", function () {
      return v_108;
    }), arg_91.d(arg_90, "g", function () {
      return v_110;
    }), arg_91.d(arg_90, "i", function () {
      return v_112;
    }), arg_91.d(arg_90, "m", function () {
      return v_114;
    }), arg_91.d(arg_90, "l", function () {
      return v_116;
    }), arg_91.d(arg_90, "j", function () {
      return v_118;
    }), arg_91.d(arg_90, "k", function () {
      return v_120;
    });
    var v_92 = arg_91("c7eb"),
      v_93 = arg_91("1da1"),
      v_94 = arg_91("7424"),
      v_95 = arg_91("b775");
    function v_96() {
      return v_97.apply(this, arguments);
    }
    function v_97() {
      return (v_97 = Object(v_93.a)(Object(v_92.a)().mark(function v_155() {
        return Object(v_92.a)().wrap(function (arg_157) {
          for (;;) switch (arg_157.prev = arg_157.next) {
            case 0:
              return arg_157.abrupt("return", Object(v_95.g)(v_94.COMLIST, v_95.b.POST));
            case 1:
            case "end":
              return arg_157.stop();
          }
        }, v_155);
      }))).apply(this, arguments);
    }
    function v_98(arg_159) {
      return v_99.apply(this, arguments);
    }
    function v_99() {
      return (v_99 = Object(v_93.a)(Object(v_92.a)().mark(function v_162(arg_161) {
        return Object(v_92.a)().wrap(function (arg_165) {
          for (;;) switch (arg_165.prev = arg_165.next) {
            case 0:
              return arg_165.abrupt("return", Object(v_95.g)(v_94.MODBUSMODELADD, v_95.b.POST, arg_161));
            case 1:
            case "end":
              return arg_165.stop();
          }
        }, v_162);
      }))).apply(this, arguments);
    }
    function v_100(arg_167) {
      return v_101.apply(this, arguments);
    }
    function v_101() {
      return (v_101 = Object(v_93.a)(Object(v_92.a)().mark(function v_170(arg_169) {
        return Object(v_92.a)().wrap(function (arg_173) {
          for (;;) switch (arg_173.prev = arg_173.next) {
            case 0:
              return arg_173.abrupt("return", Object(v_95.g)(v_94.MODBUSMODELLIST, v_95.b.POST, arg_169));
            case 1:
            case "end":
              return arg_173.stop();
          }
        }, v_170);
      }))).apply(this, arguments);
    }
    function v_102(arg_175) {
      return v_103.apply(this, arguments);
    }
    function v_103() {
      return (v_103 = Object(v_93.a)(Object(v_92.a)().mark(function v_178(arg_177) {
        return Object(v_92.a)().wrap(function (arg_181) {
          for (;;) switch (arg_181.prev = arg_181.next) {
            case 0:
              return arg_181.abrupt("return", Object(v_95.g)(v_94.MODBUSMODELDEL, v_95.b.POST, arg_177));
            case 1:
            case "end":
              return arg_181.stop();
          }
        }, v_178);
      }))).apply(this, arguments);
    }
    function v_104(arg_183) {
      return v_105.apply(this, arguments);
    }
    function v_105() {
      return (v_105 = Object(v_93.a)(Object(v_92.a)().mark(function v_186(arg_185) {
        return Object(v_92.a)().wrap(function (arg_189) {
          for (;;) switch (arg_189.prev = arg_189.next) {
            case 0:
              return arg_189.abrupt("return", Object(v_95.g)(v_94.MODBUSMODELEDIT, v_95.b.POST, arg_185));
            case 1:
            case "end":
              return arg_189.stop();
          }
        }, v_186);
      }))).apply(this, arguments);
    }
    function v_106(arg_191) {
      return v_107.apply(this, arguments);
    }
    function v_107() {
      return (v_107 = Object(v_93.a)(Object(v_92.a)().mark(function v_194(arg_193) {
        return Object(v_92.a)().wrap(function (arg_197) {
          for (;;) switch (arg_197.prev = arg_197.next) {
            case 0:
              return arg_197.abrupt("return", Object(v_95.g)(v_94.MODBUSMODELGROUPADD, v_95.b.POST, arg_193));
            case 1:
            case "end":
              return arg_197.stop();
          }
        }, v_194);
      }))).apply(this, arguments);
    }
    function v_108(arg_199) {
      return v_109.apply(this, arguments);
    }
    function v_109() {
      return (v_109 = Object(v_93.a)(Object(v_92.a)().mark(function v_202(arg_201) {
        return Object(v_92.a)().wrap(function (arg_205) {
          for (;;) switch (arg_205.prev = arg_205.next) {
            case 0:
              return arg_205.abrupt("return", Object(v_95.g)(v_94.MODBUSMODELGROUPEDIT, v_95.b.POST, arg_201));
            case 1:
            case "end":
              return arg_205.stop();
          }
        }, v_202);
      }))).apply(this, arguments);
    }
    function v_110(arg_207) {
      return v_111.apply(this, arguments);
    }
    function v_111() {
      return (v_111 = Object(v_93.a)(Object(v_92.a)().mark(function v_210(arg_209) {
        return Object(v_92.a)().wrap(function (arg_213) {
          for (;;) switch (arg_213.prev = arg_213.next) {
            case 0:
              return arg_213.abrupt("return", Object(v_95.g)(v_94.MODBUSMODELGROUPDEL, v_95.b.POST, arg_209));
            case 1:
            case "end":
              return arg_213.stop();
          }
        }, v_210);
      }))).apply(this, arguments);
    }
    function v_112(arg_215) {
      return v_113.apply(this, arguments);
    }
    function v_113() {
      return (v_113 = Object(v_93.a)(Object(v_92.a)().mark(function v_218(arg_217) {
        return Object(v_92.a)().wrap(function (arg_221) {
          for (;;) switch (arg_221.prev = arg_221.next) {
            case 0:
              return arg_221.abrupt("return", Object(v_95.g)(v_94.MODBUSMODELGROUPLIST, v_95.b.POST, arg_217));
            case 1:
            case "end":
              return arg_221.stop();
          }
        }, v_218);
      }))).apply(this, arguments);
    }
    function v_114(arg_223) {
      return v_115.apply(this, arguments);
    }
    function v_115() {
      return (v_115 = Object(v_93.a)(Object(v_92.a)().mark(function v_226(arg_225) {
        return Object(v_92.a)().wrap(function (arg_229) {
          for (;;) switch (arg_229.prev = arg_229.next) {
            case 0:
              return arg_229.abrupt("return", Object(v_95.g)(v_94.MODBUSMODELREGISTERADDRESSLIST, v_95.b.POST, arg_225));
            case 1:
            case "end":
              return arg_229.stop();
          }
        }, v_226);
      }))).apply(this, arguments);
    }
    function v_116(arg_231) {
      return v_117.apply(this, arguments);
    }
    function v_117() {
      return (v_117 = Object(v_93.a)(Object(v_92.a)().mark(function v_234(arg_233) {
        return Object(v_92.a)().wrap(function (arg_237) {
          for (;;) switch (arg_237.prev = arg_237.next) {
            case 0:
              return arg_237.abrupt("return", Object(v_95.g)(v_94.MODBUSMODELREGISTERADDRESSEDIT, v_95.b.POST, arg_233));
            case 1:
            case "end":
              return arg_237.stop();
          }
        }, v_234);
      }))).apply(this, arguments);
    }
    function v_118(arg_239) {
      return v_119.apply(this, arguments);
    }
    function v_119() {
      return (v_119 = Object(v_93.a)(Object(v_92.a)().mark(function v_242(arg_241) {
        return Object(v_92.a)().wrap(function (arg_245) {
          for (;;) switch (arg_245.prev = arg_245.next) {
            case 0:
              return arg_245.abrupt("return", Object(v_95.g)(v_94.MODBUSMODELREGISTERADDRESSADD, v_95.b.POST, arg_241));
            case 1:
            case "end":
              return arg_245.stop();
          }
        }, v_242);
      }))).apply(this, arguments);
    }
    function v_120(arg_247) {
      return v_121.apply(this, arguments);
    }
    function v_121() {
      return (v_121 = Object(v_93.a)(Object(v_92.a)().mark(function v_250(arg_249) {
        return Object(v_92.a)().wrap(function (arg_253) {
          for (;;) switch (arg_253.prev = arg_253.next) {
            case 0:
              return arg_253.abrupt("return", Object(v_95.g)(v_94.MODBUSMODELREGISTERADDRESSDEL, v_95.b.POST, arg_249));
            case 1:
            case "end":
              return arg_253.stop();
          }
        }, v_250);
      }))).apply(this, arguments);
    }
  },
  ecff: function (arg_255, arg_256, arg_257) {}
}]);