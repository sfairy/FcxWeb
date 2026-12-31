(window.webpackJsonp = window.webpackJsonp || []).push([["chunk-21af628d"], {
  1762: function (arg_1, arg_2, arg_3) {
    'use strict';

    arg_3("74d2");
  },
  "1f0c": function (arg_7, arg_8, arg_9) {
    'use strict';

    arg_9.d(arg_8, "e", function () {
      return v_12;
    }), arg_9.d(arg_8, "h", function () {
      return v_13;
    }), arg_9.d(arg_8, "f", function () {
      return v_14;
    }), arg_9.d(arg_8, "g", function () {
      return v_15;
    }), arg_9.d(arg_8, "a", function () {
      return v_16;
    }), arg_9.d(arg_8, "b", function () {
      return v_17;
    }), arg_9.d(arg_8, "c", function () {
      return v_18;
    }), arg_9.d(arg_8, "d", function () {
      return v_19;
    });
    var v_10 = arg_9("b775"),
      v_11 = arg_9("7424"),
      v_12 = function (arg_33) {
        return Object(v_10.g)(v_11.COMLI_MODEL_ADD, v_10.b.POST, arg_33);
      },
      v_13 = function (arg_35) {
        return Object(v_10.g)(v_11.COMLI_MODEL_LIST, v_10.b.POST, arg_35);
      },
      v_14 = function (arg_37) {
        return Object(v_10.g)(v_11.COMLI_MODEL_DEL, v_10.b.POST, arg_37);
      },
      v_15 = function (arg_39) {
        return Object(v_10.g)(v_11.COMLI_MODEL_EDIT, v_10.b.POST, arg_39);
      },
      v_16 = function (arg_41) {
        return Object(v_10.g)(v_11.COMLI_DATA_ADD, v_10.b.POST, arg_41);
      },
      v_17 = function (arg_43) {
        return Object(v_10.g)(v_11.COMLI_DATA_DEL, v_10.b.POST, arg_43);
      },
      v_18 = function (arg_45) {
        return Object(v_10.g)(v_11.COMLI_DATA_EDIT, v_10.b.POST, arg_45);
      },
      v_19 = function (arg_47) {
        return Object(v_10.g)(v_11.COMLI_DATA_LIST, v_10.b.POST, arg_47);
      };
  },
  "74d2": function (arg_49, arg_50, arg_51) {},
  f606: function (arg_55, arg_56, arg_57) {
    'use strict';

    arg_57.r(arg_56), arg_57("b0c0");
    var v_58 = arg_57("2909"),
      v_59 = arg_57("c7eb"),
      v_60 = arg_57("1da1"),
      v_61 = arg_57("5530"),
      v_62 = (arg_57("99af"), arg_57("caad"), arg_57("14d9"), arg_57("a9e3"), arg_57("f00c"), arg_57("8ba4"), arg_57("d3b7"), arg_57("ac1f"), arg_57("2532"), arg_57("466d"), arg_57("498a"), arg_57("1f0c")),
      v_63 = {
        name: "",
        station: 1,
        area: 0,
        address: 0,
        bit: 0,
        type: "BIT",
        endian: "",
        stringLength: 16,
        stringMode: "L",
        auth: "ReadOnly",
        unit: "",
        conversionExpression: "",
        alarmLevel: 0,
        AlarmMessage: "",
        AlarmClearMessage: "",
        RecordType: 0,
        recordInterval: 0,
        RecordDataCharge: "",
        Description: ""
      },
      v_64 = {
        name: "COMLIModelData",
        data: function () {
          return {
            rows: [],
            loading: !1,
            submitting: !1,
            visible: !1,
            editing: !1,
            alarmStatus: 0,
            recordStatus: 0,
            form: Object(v_61.a)({}, v_63),
            drawerWidth: 720
          };
        },
        computed: {
          availableTypes: function () {
            return 0 === this.form.area ? ["BIT"] : ["INT16", "UINT16", "INT32", "UINT32", "INT64", "UINT64", "FLOAT", "DOUBLE", "BIT", "STRING"];
          },
          numericType: function () {
            return !["BIT", "STRING"].includes(this.form.type);
          },
          endianOptions: function () {
            return ["INT32", "UINT32", "FLOAT"].includes(this.form.type) ? ["LL", "LB", "BB", "BL"] : ["L", "B"];
          },
          columns: function () {
            return [{
              title: this.$t("comli.name"),
              dataIndex: "name"
            }, {
              title: this.$t("comli.address"),
              key: "address",
              scopedSlots: {
                customRender: "address"
              }
            }, {
              title: this.$t("comli.dataType"),
              dataIndex: "type"
            }, {
              title: this.$t("comli.auth"),
              dataIndex: "auth",
              scopedSlots: {
                customRender: "auth"
              }
            }, {
              title: this.$t("comli.action"),
              key: "action",
              width: 130,
              scopedSlots: {
                customRender: "action"
              }
            }];
          }
        },
        created: function () {
          this.resize(), window.addEventListener("resize", this.resize), this.load();
        },
        beforeDestroy: function () {
          window.removeEventListener("resize", this.resize);
        },
        methods: {
          integerOrDefault: function (arg_79, arg_80) {
            if (null == arg_79 || "string" == typeof arg_79 && "" === arg_79.trim()) return arg_80;
            var v_81 = Number(arg_79);
            return Number.isInteger(v_81) ? v_81 : arg_80;
          },
          requiredNumber: function (arg_85) {
            return null == arg_85 || "string" == typeof arg_85 && "" === arg_85.trim() ? NaN : Number(arg_85);
          },
          resize: function () {
            this.drawerWidth = Math.min(720, Math.max(320, window.innerWidth));
          },
          load: function () {
            var v_87 = this;
            return Object(v_60.a)(Object(v_59.a)().mark(function v_89() {
              var v_90;
              return Object(v_59.a)().wrap(function (arg_93) {
                for (;;) switch (arg_93.prev = arg_93.next) {
                  case 0:
                    return v_87.loading = !0, arg_93.prev = 1, arg_93.next = 4, Object(v_62.d)({
                      muid: v_87.$route.params.uid
                    });
                  case 4:
                    v_90 = arg_93.sent, v_87.rows = v_90.data && 0 === v_90.data.code && Array.isArray(v_90.data.list) ? v_90.data.list : [], v_90.data && 0 === v_90.data.code || v_87.$message.error(v_90.data && v_90.data.msg || v_87.$t("comli.loadFailed")), arg_93.next = 13;
                    break;
                  case 9:
                    arg_93.prev = 9, arg_93.t0 = arg_93.catch(1), v_87.rows = [], v_87.$message.error(v_87.$t("comli.loadFailed"));
                  case 13:
                    return arg_93.prev = 13, v_87.loading = !1, arg_93.finish(13);
                  case 16:
                  case "end":
                    return arg_93.stop();
                }
              }, v_89, null, [[1, 9, 13, 16]]);
            }))();
          },
          open: function (arg_95) {
            var v_96 = arg_95 || {};
            this.editing = Boolean(arg_95), this.alarmStatus = arg_95 && 1 === Number(arg_95.alarm) ? 1 : 0, this.recordStatus = arg_95 && 1 === Number(arg_95.record) ? 1 : 0, this.form = Object(v_61.a)(Object(v_61.a)(Object(v_61.a)({}, v_63), v_96), {}, {
              station: this.integerOrDefault(v_96.station, v_63.station),
              area: this.integerOrDefault(v_96.area, v_63.area),
              address: this.integerOrDefault(v_96.address, v_63.address),
              bit: this.integerOrDefault(v_96.bit, v_63.bit),
              type: String(v_96.type || v_63.type).toUpperCase(),
              endian: String(v_96.endian || ""),
              stringLength: this.integerOrDefault(v_96.stringLength, v_63.stringLength),
              stringMode: String(v_96.stringMode || v_63.stringMode).toUpperCase(),
              auth: String(v_96.auth || v_63.auth),
              unit: String(v_96.unit || ""),
              conversionExpression: String(v_96.conversionExpression || ""),
              alarmLevel: this.integerOrDefault(v_96.alarmLevel, 0),
              AlarmMessage: String(v_96.AlarmMessage || ""),
              AlarmClearMessage: String(v_96.AlarmClearMessage || ""),
              RecordType: this.integerOrDefault(v_96.RecordType, 0),
              recordInterval: this.integerOrDefault(v_96.recordInterval, 0),
              RecordDataCharge: String(v_96.RecordDataCharge || ""),
              Description: String(v_96.Description || "")
            }), 0 === this.form.area && (this.form.type = "BIT"), 1 === this.form.area && "BIT" === this.form.type && (this.form.auth = "ReadOnly"), this.visible = !0;
          },
          close: function () {
            this.submitting || (this.visible = !1);
          },
          back: function () {
            this.$router.push("/DeviceModel/COMLIModel");
          },
          areaChanged: function (arg_99) {
            0 === arg_99 ? (this.form.type = "BIT", this.form.bit = 0, this.form.endian = "", this.form.conversionExpression = "") : this.availableTypes.includes(this.form.type) ? "BIT" === this.form.type && (this.form.auth = "ReadOnly") : (this.form.type = "INT16", this.form.endian = "L");
          },
          typeChanged: function (arg_101) {
            "BIT" === arg_101 ? (this.form.endian = "", this.form.conversionExpression = "", 1 === this.form.area && (this.form.auth = "ReadOnly")) : "STRING" === arg_101 ? (this.form.endian = "", this.form.conversionExpression = "", this.form.stringMode = this.form.stringMode || "L") : this.form.endian = ["INT32", "UINT32", "FLOAT"].includes(arg_101) ? "LL" : "L";
          },
          authText: function (arg_103) {
            return this.$t({
              ReadOnly: "comli.readOnly",
              ReadWrite: "comli.readWrite",
              WriteOnly: "comli.writeOnly"
            }[arg_103] || arg_103);
          },
          addressText: function (arg_105) {
            var v_106 = "".concat(arg_105.station, "!").concat(arg_105.area, ".").concat(arg_105.address);
            return 1 === arg_105.area && "BIT" === arg_105.type && (v_106 += ".".concat(arg_105.bit)), arg_105.endian && (v_106 += "#".concat(arg_105.endian)), "STRING" === arg_105.type && (v_106 += ".".concat(arg_105.stringLength).concat(arg_105.stringMode)), v_106;
          },
          payload: function () {
            var v_109 = this.recordStatus ? this.requiredNumber(this.form.RecordType) : 0;
            return {
              name: String(this.form.name || "").trim(),
              station: Number(this.form.station),
              area: Number(this.form.area),
              address: Number(this.form.address),
              bit: Number(this.form.bit || 0),
              type: this.form.type,
              endian: this.numericType ? this.form.endian : "",
              stringLength: "STRING" === this.form.type ? Number(this.form.stringLength) : 0,
              stringMode: "STRING" === this.form.type ? this.form.stringMode : "",
              auth: 1 === this.form.area && "BIT" === this.form.type ? "ReadOnly" : this.form.auth,
              muid: this.$route.params.uid,
              unit: String(this.form.unit || "").trim(),
              conversionExpression: this.numericType ? String(this.form.conversionExpression || "").trim() : "",
              alarm: this.alarmStatus ? 1 : 0,
              alarmLevel: this.alarmStatus ? this.requiredNumber(this.form.alarmLevel) : 0,
              AlarmMessage: this.alarmStatus ? String(this.form.AlarmMessage || "").trim() : "",
              AlarmClearMessage: this.alarmStatus ? String(this.form.AlarmClearMessage || "").trim() : "",
              record: this.recordStatus ? 1 : 0,
              RecordType: v_109,
              recordInterval: this.recordStatus && 1 === v_109 ? this.requiredNumber(this.form.recordInterval) : 0,
              RecordDataCharge: this.recordStatus && [0, 3].includes(v_109) ? String(this.form.RecordDataCharge || "").trim() : "",
              Description: String(this.form.Description || "").trim()
            };
          },
          valid: function (arg_111) {
            if (["name", "unit", "conversionExpression", "AlarmMessage", "AlarmClearMessage", "RecordDataCharge", "Description"].some(function (arg_119) {
              return Object(v_58.a)(String(arg_111[arg_119] || "")).length > 250;
            })) return !1;
            if (!arg_111.name || !Number.isInteger(arg_111.station) || arg_111.station < 1 || arg_111.station > 247) return !1;
            if (![0, 1].includes(arg_111.area) || !Number.isInteger(arg_111.address) || arg_111.address < 0 || arg_111.address > (0 === arg_111.area ? 16383 : 3071)) return !1;
            if (!this.availableTypes.includes(arg_111.type) || !["ReadOnly", "ReadWrite", "WriteOnly"].includes(arg_111.auth)) return !1;
            if (1 === arg_111.area && "BIT" === arg_111.type && (!Number.isInteger(arg_111.bit) || arg_111.bit < 0 || arg_111.bit > 15 || "ReadOnly" !== arg_111.auth)) return !1;
            if (this.numericType && !this.endianOptions.includes(arg_111.endian)) return !1;
            if ("STRING" === arg_111.type && (!Number.isInteger(arg_111.stringLength) || arg_111.stringLength < 1 || arg_111.stringLength > 250 || !["H", "L", "D", "E"].includes(arg_111.stringMode))) return !1;
            var v_112 = String(arg_111.conversionExpression || "").trim();
            if (v_112) {
              var v_113 = v_112.match(/^([+*/-])\s*([+-]?(?:\d+(?:\.\d*)?|\.\d+)(?:e[+-]?\d+)?)$/i),
                v_114 = v_113 ? Number(v_113[2]) : NaN;
              if (!this.numericType || !v_113 || !Number.isFinite(v_114) || "/" === v_113[1] && 0 === v_114 || "*" === v_113[1] && 0 === v_114 && "ReadOnly" !== arg_111.auth) return !1;
            }
            if (1 === arg_111.alarm && (!Number.isInteger(arg_111.alarmLevel) || arg_111.alarmLevel < 0 || arg_111.alarmLevel > 4 || !arg_111.AlarmMessage)) return !1;
            if (1 === arg_111.record) {
              if (!Number.isInteger(arg_111.RecordType) || arg_111.RecordType < 0 || arg_111.RecordType > 3) return !1;
              if (1 === arg_111.RecordType && (!Number.isInteger(arg_111.recordInterval) || arg_111.recordInterval < 1)) return !1;
              if ([0, 3].includes(arg_111.RecordType) && ("" === arg_111.RecordDataCharge || !Number.isFinite(Number(arg_111.RecordDataCharge)) || Number(arg_111.RecordDataCharge) < 0)) return !1;
            }
            return !0;
          },
          save: function () {
            var v_121 = this;
            return Object(v_60.a)(Object(v_59.a)().mark(function v_123() {
              var v_124, v_125, v_126, v_127;
              return Object(v_59.a)().wrap(function (arg_133) {
                for (;;) switch (arg_133.prev = arg_133.next) {
                  case 0:
                    if (v_124 = v_121.payload(), v_121.valid(v_124)) {
                      arg_133.next = 4;
                      break;
                    }
                    return v_121.$message.error(v_121.$t("comli.invalidPoint")), arg_133.abrupt("return");
                  case 4:
                    return v_121.submitting = !0, arg_133.prev = 5, v_125 = v_121.editing ? Object(v_62.c)({
                      muid: v_121.$route.params.uid,
                      uuid: v_121.form.uuid,
                      data: v_124
                    }) : Object(v_62.a)(v_124), arg_133.next = 9, v_125;
                  case 9:
                    if (v_126 = arg_133.sent, v_127 = v_121.editing ? 200 : 2002, v_126.data && v_126.data.code === v_127) {
                      arg_133.next = 14;
                      break;
                    }
                    return v_121.$message.error(v_126.data && v_126.data.msg || v_121.$t("comli.saveFailed")), arg_133.abrupt("return");
                  case 14:
                    return v_121.visible = !1, v_121.$message.success(v_121.$t("comli.saveSuccess")), arg_133.next = 18, v_121.load();
                  case 18:
                    arg_133.next = 23;
                    break;
                  case 20:
                    arg_133.prev = 20, arg_133.t0 = arg_133.catch(5), v_121.$message.error(v_121.$t("comli.saveFailed"));
                  case 23:
                    return arg_133.prev = 23, v_121.submitting = !1, arg_133.finish(23);
                  case 26:
                  case "end":
                    return arg_133.stop();
                }
              }, v_123, null, [[5, 20, 23, 26]]);
            }))();
          },
          remove: function (arg_135) {
            var v_136 = this;
            return Object(v_60.a)(Object(v_59.a)().mark(function v_139() {
              var v_140;
              return Object(v_59.a)().wrap(function (arg_143) {
                for (;;) switch (arg_143.prev = arg_143.next) {
                  case 0:
                    return arg_143.prev = 0, arg_143.next = 3, Object(v_62.b)({
                      uuid: arg_135
                    });
                  case 3:
                    if ((v_140 = arg_143.sent).data && 200 === v_140.data.code) {
                      arg_143.next = 7;
                      break;
                    }
                    return v_136.$message.error(v_140.data && v_140.data.msg || v_136.$t("comli.deleteFailed")), arg_143.abrupt("return");
                  case 7:
                    return v_136.$message.success(v_136.$t("comli.deleteSuccess")), arg_143.next = 10, v_136.load();
                  case 10:
                    arg_143.next = 15;
                    break;
                  case 12:
                    arg_143.prev = 12, arg_143.t0 = arg_143.catch(0), v_136.$message.error(v_136.$t("comli.deleteFailed"));
                  case 15:
                  case "end":
                    return arg_143.stop();
                }
              }, v_139, null, [[0, 12]]);
            }))();
          }
        }
      },
      v_65 = (arg_57("1762"), arg_57("2877")),
      v_66 = Object(v_65.a)(v_64, function () {
        var v_145 = this,
          v_146 = v_145._self._c;
        return v_146("a-card", {
          attrs: {
            title: v_145.$t("comli.pointList")
          }
        }, [v_146("a-space", {
          staticClass: "operator"
        }, [v_146("a-button", {
          directives: [{
            name: "auth",
            rawName: "v-auth:role",
            value: "add",
            expression: "`add`",
            arg: "role"
          }],
          attrs: {
            type: "primary",
            icon: "plus"
          },
          on: {
            click: function (arg_149) {
              return v_145.open();
            }
          }
        }, [v_145._v(v_145._s(v_145.$t("comli.addPoint")))]), v_146("a-button", {
          attrs: {
            icon: "sync",
            loading: v_145.loading
          },
          on: {
            click: v_145.load
          }
        }, [v_145._v(v_145._s(v_145.$t("comli.refresh")))]), v_146("a-button", {
          attrs: {
            icon: "arrow-left"
          },
          on: {
            click: v_145.back
          }
        }, [v_145._v(v_145._s(v_145.$t("comli.back")))])], 1), v_146("a-table", {
          attrs: {
            rowKey: "uuid",
            loading: v_145.loading,
            "data-source": v_145.rows,
            columns: v_145.columns,
            pagination: {
              pageSize: 15,
              showSizeChanger: !0
            }
          },
          scopedSlots: v_145._u([{
            key: "address",
            fn: function (arg_151, arg_152) {
              return [v_145._v(v_145._s(v_145.addressText(arg_152)))];
            }
          }, {
            key: "auth",
            fn: function (arg_155) {
              return [v_145._v(v_145._s(v_145.authText(arg_155)))];
            }
          }, {
            key: "action",
            fn: function (arg_157, arg_158) {
              return [v_146("a", {
                directives: [{
                  name: "auth",
                  rawName: "v-auth:role",
                  value: "edit",
                  expression: "`edit`",
                  arg: "role"
                }],
                on: {
                  click: function (arg_161) {
                    return v_145.open(arg_158);
                  }
                }
              }, [v_145._v(v_145._s(v_145.$t("comli.edit")))]), v_146("a-divider", {
                attrs: {
                  type: "vertical"
                }
              }), v_146("a-popconfirm", {
                directives: [{
                  name: "auth",
                  rawName: "v-auth:role",
                  value: "delete",
                  expression: "`delete`",
                  arg: "role"
                }],
                attrs: {
                  title: v_145.$t("comli.confirmPointDelete")
                },
                on: {
                  confirm: function (arg_163) {
                    return v_145.remove(arg_158.uuid);
                  }
                }
              }, [v_146("a", [v_145._v(v_145._s(v_145.$t("comli.delete")))])])];
            }
          }])
        }), v_146("a-drawer", {
          attrs: {
            visible: v_145.visible,
            title: v_145.editing ? v_145.$t("comli.editPoint") : v_145.$t("comli.addPoint"),
            width: v_145.drawerWidth,
            "body-style": {
              paddingBottom: "72px"
            }
          },
          on: {
            close: v_145.close
          }
        }, [v_146("a-form", {
          attrs: {
            layout: "vertical"
          }
        }, [v_146("a-row", {
          attrs: {
            gutter: 16
          }
        }, [v_146("a-col", {
          attrs: {
            xs: 24,
            sm: 12
          }
        }, [v_146("a-form-item", {
          attrs: {
            label: v_145.$t("comli.name")
          }
        }, [v_146("a-input", {
          attrs: {
            maxlength: 250
          },
          model: {
            value: v_145.form.name,
            callback: function (arg_165) {
              v_145.$set(v_145.form, "name", arg_165);
            },
            expression: "form.name"
          }
        })], 1)], 1), v_146("a-col", {
          attrs: {
            xs: 24,
            sm: 12
          }
        }, [v_146("a-form-item", {
          attrs: {
            label: v_145.$t("comli.station")
          }
        }, [v_146("a-input-number", {
          staticClass: "full",
          attrs: {
            min: 1,
            max: 247
          },
          model: {
            value: v_145.form.station,
            callback: function (arg_167) {
              v_145.$set(v_145.form, "station", arg_167);
            },
            expression: "form.station"
          }
        })], 1)], 1)], 1), v_146("a-row", {
          attrs: {
            gutter: 16
          }
        }, [v_146("a-col", {
          attrs: {
            xs: 24,
            sm: 12
          }
        }, [v_146("a-form-item", {
          attrs: {
            label: v_145.$t("comli.area")
          }
        }, [v_146("a-select", {
          on: {
            change: v_145.areaChanged
          },
          model: {
            value: v_145.form.area,
            callback: function (arg_169) {
              v_145.$set(v_145.form, "area", arg_169);
            },
            expression: "form.area"
          }
        }, [v_146("a-select-option", {
          attrs: {
            value: 0
          }
        }, [v_145._v(v_145._s(v_145.$t("comli.area0")))]), v_146("a-select-option", {
          attrs: {
            value: 1
          }
        }, [v_145._v(v_145._s(v_145.$t("comli.area1")))])], 1)], 1)], 1), v_146("a-col", {
          attrs: {
            xs: 24,
            sm: 12
          }
        }, [v_146("a-form-item", {
          attrs: {
            label: v_145.$t("comli.address")
          }
        }, [v_146("a-input-number", {
          staticClass: "full",
          attrs: {
            min: 0,
            max: 0 === v_145.form.area ? 16383 : 3071
          },
          model: {
            value: v_145.form.address,
            callback: function (arg_171) {
              v_145.$set(v_145.form, "address", arg_171);
            },
            expression: "form.address"
          }
        })], 1)], 1)], 1), v_146("a-row", {
          attrs: {
            gutter: 16
          }
        }, [v_146("a-col", {
          attrs: {
            xs: 24,
            sm: 12
          }
        }, [v_146("a-form-item", {
          attrs: {
            label: v_145.$t("comli.dataType")
          }
        }, [v_146("a-select", {
          on: {
            change: v_145.typeChanged
          },
          model: {
            value: v_145.form.type,
            callback: function (arg_173) {
              v_145.$set(v_145.form, "type", arg_173);
            },
            expression: "form.type"
          }
        }, v_145._l(v_145.availableTypes, function (arg_175) {
          return v_146("a-select-option", {
            key: arg_175,
            attrs: {
              value: arg_175
            }
          }, [v_145._v(v_145._s(arg_175))]);
        }), 1)], 1)], 1), 1 === v_145.form.area && "BIT" === v_145.form.type ? v_146("a-col", {
          attrs: {
            xs: 24,
            sm: 12
          }
        }, [v_146("a-form-item", {
          attrs: {
            label: v_145.$t("comli.bit")
          }
        }, [v_146("a-input-number", {
          staticClass: "full",
          attrs: {
            min: 0,
            max: 15
          },
          model: {
            value: v_145.form.bit,
            callback: function (arg_177) {
              v_145.$set(v_145.form, "bit", arg_177);
            },
            expression: "form.bit"
          }
        })], 1)], 1) : v_145.numericType ? v_146("a-col", {
          attrs: {
            xs: 24,
            sm: 12
          }
        }, [v_146("a-form-item", {
          attrs: {
            label: v_145.$t("comli.endian")
          }
        }, [v_146("a-select", {
          model: {
            value: v_145.form.endian,
            callback: function (arg_179) {
              v_145.$set(v_145.form, "endian", arg_179);
            },
            expression: "form.endian"
          }
        }, v_145._l(v_145.endianOptions, function (arg_181) {
          return v_146("a-select-option", {
            key: arg_181,
            attrs: {
              value: arg_181
            }
          }, [v_145._v("#" + v_145._s(arg_181))]);
        }), 1)], 1)], 1) : v_145._e()], 1), "STRING" === v_145.form.type ? v_146("a-row", {
          attrs: {
            gutter: 16
          }
        }, [v_146("a-col", {
          attrs: {
            xs: 24,
            sm: 12
          }
        }, [v_146("a-form-item", {
          attrs: {
            label: v_145.$t("comli.stringLength")
          }
        }, [v_146("a-input-number", {
          staticClass: "full",
          attrs: {
            min: 1,
            max: 250
          },
          model: {
            value: v_145.form.stringLength,
            callback: function (arg_183) {
              v_145.$set(v_145.form, "stringLength", arg_183);
            },
            expression: "form.stringLength"
          }
        })], 1)], 1), v_146("a-col", {
          attrs: {
            xs: 24,
            sm: 12
          }
        }, [v_146("a-form-item", {
          attrs: {
            label: v_145.$t("comli.stringMode")
          }
        }, [v_146("a-select", {
          model: {
            value: v_145.form.stringMode,
            callback: function (arg_185) {
              v_145.$set(v_145.form, "stringMode", arg_185);
            },
            expression: "form.stringMode"
          }
        }, v_145._l(["H", "L", "D", "E"], function (arg_187) {
          return v_146("a-select-option", {
            key: arg_187,
            attrs: {
              value: arg_187
            }
          }, [v_145._v(v_145._s(arg_187))]);
        }), 1)], 1)], 1)], 1) : v_145._e(), v_146("a-row", {
          attrs: {
            gutter: 16
          }
        }, [v_146("a-col", {
          attrs: {
            xs: 24,
            sm: 12
          }
        }, [v_146("a-form-item", {
          attrs: {
            label: v_145.$t("comli.auth")
          }
        }, [v_146("a-select", {
          attrs: {
            disabled: 1 === v_145.form.area && "BIT" === v_145.form.type
          },
          model: {
            value: v_145.form.auth,
            callback: function (arg_189) {
              v_145.$set(v_145.form, "auth", arg_189);
            },
            expression: "form.auth"
          }
        }, [v_146("a-select-option", {
          attrs: {
            value: "ReadOnly"
          }
        }, [v_145._v(v_145._s(v_145.$t("comli.readOnly")))]), v_146("a-select-option", {
          attrs: {
            value: "ReadWrite"
          }
        }, [v_145._v(v_145._s(v_145.$t("comli.readWrite")))]), v_146("a-select-option", {
          attrs: {
            value: "WriteOnly"
          }
        }, [v_145._v(v_145._s(v_145.$t("comli.writeOnly")))])], 1)], 1)], 1), v_146("a-col", {
          attrs: {
            xs: 24,
            sm: 12
          }
        }, [v_146("a-form-item", {
          attrs: {
            label: v_145.$t("comli.unit")
          }
        }, [v_146("a-input", {
          attrs: {
            maxlength: 250
          },
          model: {
            value: v_145.form.unit,
            callback: function (arg_191) {
              v_145.$set(v_145.form, "unit", arg_191);
            },
            expression: "form.unit"
          }
        })], 1)], 1)], 1), v_145.numericType ? v_146("a-row", {
          attrs: {
            gutter: 16
          }
        }, [v_146("a-col", {
          attrs: {
            span: 24
          }
        }, [v_146("a-form-item", {
          attrs: {
            label: v_145.$t("fins.conversion")
          }
        }, [v_146("a-input", {
          attrs: {
            maxlength: 250,
            placeholder: v_145.$t("fins.conversionPlaceholder")
          },
          model: {
            value: v_145.form.conversionExpression,
            callback: function (arg_193) {
              v_145.$set(v_145.form, "conversionExpression", arg_193);
            },
            expression: "form.conversionExpression"
          }
        })], 1)], 1)], 1) : v_145._e(), v_146("a-row", {
          attrs: {
            gutter: 16
          }
        }, [v_146("a-col", {
          attrs: {
            xs: 24,
            sm: 12
          }
        }, [v_146("a-form-item", {
          attrs: {
            label: v_145.$t("dataModel.editData.dataAlarm")
          }
        }, [v_146("a-select", {
          model: {
            value: v_145.alarmStatus,
            callback: function (arg_195) {
              v_145.alarmStatus = arg_195;
            },
            expression: "alarmStatus"
          }
        }, [v_146("a-select-option", {
          attrs: {
            value: 1
          }
        }, [v_145._v(v_145._s(v_145.$t("dataModel.editData.dataAlarmYes")))]), v_146("a-select-option", {
          attrs: {
            value: 0
          }
        }, [v_145._v(v_145._s(v_145.$t("dataModel.editData.dataAlarmNo")))])], 1)], 1)], 1), v_146("a-col", {
          attrs: {
            xs: 24,
            sm: 12
          }
        }, [v_146("a-form-item", {
          attrs: {
            label: v_145.$t("dataModel.editData.dataRecord")
          }
        }, [v_146("a-select", {
          model: {
            value: v_145.recordStatus,
            callback: function (arg_197) {
              v_145.recordStatus = arg_197;
            },
            expression: "recordStatus"
          }
        }, [v_146("a-select-option", {
          attrs: {
            value: 1
          }
        }, [v_145._v(v_145._s(v_145.$t("dataModel.editData.dataAlarmYes")))]), v_146("a-select-option", {
          attrs: {
            value: 0
          }
        }, [v_145._v(v_145._s(v_145.$t("dataModel.editData.dataAlarmNo")))])], 1)], 1)], 1)], 1), v_145.alarmStatus ? v_146("a-row", {
          attrs: {
            gutter: 16
          }
        }, [v_146("a-col", {
          attrs: {
            xs: 24,
            sm: 12
          }
        }, [v_146("a-form-item", {
          attrs: {
            label: v_145.$t("dataModel.AlarmLevel")
          }
        }, [v_146("a-select", {
          model: {
            value: v_145.form.alarmLevel,
            callback: function (arg_199) {
              v_145.$set(v_145.form, "alarmLevel", arg_199);
            },
            expression: "form.alarmLevel"
          }
        }, [v_146("a-select-option", {
          attrs: {
            value: 0
          }
        }, [v_145._v(v_145._s(v_145.$t("dataModel.alarm.Tips")))]), v_146("a-select-option", {
          attrs: {
            value: 1
          }
        }, [v_145._v(v_145._s(v_145.$t("dataModel.alarm.Minor")))]), v_146("a-select-option", {
          attrs: {
            value: 2
          }
        }, [v_145._v(v_145._s(v_145.$t("dataModel.alarm.Importance")))]), v_146("a-select-option", {
          attrs: {
            value: 3
          }
        }, [v_145._v(v_145._s(v_145.$t("dataModel.alarm.Urgency")))]), v_146("a-select-option", {
          attrs: {
            value: 4
          }
        }, [v_145._v(v_145._s(v_145.$t("dataModel.alarm.Deadly")))])], 1)], 1)], 1), v_146("a-col", {
          attrs: {
            xs: 24,
            sm: 12
          }
        }, [v_146("a-form-item", {
          attrs: {
            label: v_145.$t("dataModel.editData.AlarmMessage")
          }
        }, [v_146("a-input", {
          attrs: {
            maxlength: 250
          },
          model: {
            value: v_145.form.AlarmMessage,
            callback: function (arg_201) {
              v_145.$set(v_145.form, "AlarmMessage", arg_201);
            },
            expression: "form.AlarmMessage"
          }
        })], 1)], 1), v_146("a-col", {
          attrs: {
            span: 24
          }
        }, [v_146("a-form-item", {
          attrs: {
            label: v_145.$t("dataModel.editData.AlarmClearMessage")
          }
        }, [v_146("a-input", {
          attrs: {
            maxlength: 250
          },
          model: {
            value: v_145.form.AlarmClearMessage,
            callback: function (arg_203) {
              v_145.$set(v_145.form, "AlarmClearMessage", arg_203);
            },
            expression: "form.AlarmClearMessage"
          }
        })], 1)], 1)], 1) : v_145._e(), v_145.recordStatus ? v_146("a-row", {
          attrs: {
            gutter: 16
          }
        }, [v_146("a-col", {
          attrs: {
            xs: 24,
            sm: 12
          }
        }, [v_146("a-form-item", {
          attrs: {
            label: v_145.$t("dataModel.dataRecordType")
          }
        }, [v_146("a-select", {
          model: {
            value: v_145.form.RecordType,
            callback: function (arg_205) {
              v_145.$set(v_145.form, "RecordType", arg_205);
            },
            expression: "form.RecordType"
          }
        }, [v_146("a-select-option", {
          attrs: {
            value: 1
          }
        }, [v_145._v(v_145._s(v_145.$t("dataModel.dataRecordTimely")))]), v_146("a-select-option", {
          attrs: {
            value: 0
          }
        }, [v_145._v(v_145._s(v_145.$t("dataModel.dataRecordCharge")))]), v_146("a-select-option", {
          attrs: {
            value: 2
          }
        }, [v_145._v(v_145._s(v_145.$t("dataModel.dataRecordNow")))]), v_146("a-select-option", {
          attrs: {
            value: 3
          }
        }, [v_145._v(v_145._s(v_145.$t("dataModel.dataRecordChangeRate")))])], 1)], 1)], 1), 0 === v_145.form.RecordType || 3 === v_145.form.RecordType ? v_146("a-col", {
          attrs: {
            xs: 24,
            sm: 12
          }
        }, [v_146("a-form-item", {
          attrs: {
            label: 0 === v_145.form.RecordType ? v_145.$t("dataModel.dataRecordChargeValue") : v_145.$t("dataModel.dataRecordChangeRateValue")
          }
        }, [v_146("a-input", {
          attrs: {
            maxlength: 250
          },
          model: {
            value: v_145.form.RecordDataCharge,
            callback: function (arg_207) {
              v_145.$set(v_145.form, "RecordDataCharge", arg_207);
            },
            expression: "form.RecordDataCharge"
          }
        })], 1)], 1) : v_145._e(), 1 === v_145.form.RecordType ? v_146("a-col", {
          attrs: {
            xs: 24,
            sm: 12
          }
        }, [v_146("a-form-item", {
          attrs: {
            label: v_145.$t("dataModel.editData.dataRecordTime")
          }
        }, [v_146("a-input-number", {
          staticClass: "full",
          attrs: {
            min: 1
          },
          model: {
            value: v_145.form.recordInterval,
            callback: function (arg_209) {
              v_145.$set(v_145.form, "recordInterval", arg_209);
            },
            expression: "form.recordInterval"
          }
        })], 1)], 1) : v_145._e()], 1) : v_145._e(), v_146("a-form-item", {
          attrs: {
            label: v_145.$t("comli.description")
          }
        }, [v_146("a-textarea", {
          attrs: {
            rows: 3,
            maxlength: 250
          },
          model: {
            value: v_145.form.Description,
            callback: function (arg_211) {
              v_145.$set(v_145.form, "Description", arg_211);
            },
            expression: "form.Description"
          }
        })], 1)], 1), v_146("div", {
          staticClass: "footer"
        }, [v_146("a-button", {
          staticClass: "save",
          attrs: {
            type: "primary",
            icon: "save",
            loading: v_145.submitting
          },
          on: {
            click: v_145.save
          }
        }, [v_145._v(v_145._s(v_145.$t("comli.save")))]), v_146("a-button", {
          on: {
            click: v_145.close
          }
        }, [v_145._v(v_145._s(v_145.$t("comli.cancel")))])], 1)], 1)], 1);
      }, [], !1, null, "36545e6e", null);
    arg_56.default = v_66.exports;
  }
}]);