(window.webpackJsonp = window.webpackJsonp || []).push([["chunk-265e6bd4"], {
  d458: function (arg_1, arg_2, arg_3) {
    'use strict';

    arg_3("e362");
  },
  e263b: function (arg_7, arg_8, arg_9) {
    'use strict';

    arg_9.r(arg_8), arg_9("d3b7");
    var v_10 = arg_9("1d40"),
      v_11 = {
        i18n: arg_9("89fe"),
        data: function () {
          return {
            messageShowLoad: !1,
            DbType: "1",
            OnceWriteHistoryCounts: 100,
            PartitionType: 1,
            td: {
              TDengineHost: "127.0.0.1",
              TDenginePassWord: "taosdata",
              TDenginePort: 6041,
              TDengineUserName: "root"
            },
            ChickHouse: {
              ChickHousePort: 9000,
              ChickHouseHost: "",
              ChickHouseUserName: "",
              ChickHousePassWord: "",
              ChickHouseDataBase: "",
              ChickHouseConnectTimeout: "",
              ChickHouseReadTimeout: ""
            },
            Influxdb: {
              InfluxdbVersion: "2",
              InfluxdbUrl: "",
              InfluxdbToken: "",
              InfluxdbOrg: "",
              InfluxdbBucket: ""
            },
            pg: {
              PGHost: "",
              PGPort: 5432,
              PGDbName: "",
              PGUser: "",
              PGPassWord: ""
            }
          };
        },
        components: {},
        mounted: function () {
          this.GetDbConfig();
        },
        methods: {
          chargeDb: function (arg_21) {
            this.DbType = arg_21;
          },
          GetDbConfig: function () {
            var v_23 = this;
            this.messageShowLoad = !0, Object(v_10.y)({}).then(function (arg_25) {
              v_23.messageShowLoad = !1, v_23.OnceWriteHistoryCounts = arg_25.data.result.OnceWriteHistoryCounts, v_23.DbType = arg_25.data.result.HistoryRecordDbType, v_23.PartitionType = arg_25.data.result.PartitionType, v_23.td.TDengineHost = arg_25.data.result.TDengineHost, v_23.td.TDenginePassWord = arg_25.data.result.TDenginePassWord, v_23.td.TDengineUserName = arg_25.data.result.TDengineUserName, v_23.td.TDenginePort = arg_25.data.result.TDenginePort, v_23.ChickHouse.ChickHousePort = arg_25.data.result.ChickHousePort, v_23.ChickHouse.ChickHouseHost = arg_25.data.result.ChickHouseHost, v_23.ChickHouse.ChickHouseUserName = arg_25.data.result.ChickHouseUserName, v_23.ChickHouse.ChickHousePassWord = arg_25.data.result.ChickHousePassWord, v_23.ChickHouse.ChickHouseDataBase = arg_25.data.result.ChickHouseDataBase, v_23.ChickHouse.ChickHouseConnectTimeout = arg_25.data.result.ChickHouseConnectTimeout, v_23.ChickHouse.ChickHouseReadTimeout = arg_25.data.result.ChickHouseReadTimeout, v_23.Influxdb.InfluxdbUrl = arg_25.data.result.InfluxdbUrl, v_23.Influxdb.InfluxdbVersion = arg_25.data.result.InfluxdbVersion || "2", v_23.Influxdb.InfluxdbToken = arg_25.data.result.InfluxdbToken, v_23.Influxdb.InfluxdbOrg = arg_25.data.result.InfluxdbOrg, v_23.Influxdb.InfluxdbBucket = arg_25.data.result.InfluxdbBucket, v_23.pg.PGHost = arg_25.data.result.PGHost, v_23.pg.PGPort = arg_25.data.result.PGPort, v_23.pg.PGDbName = arg_25.data.result.PGDbName, v_23.pg.PGUser = arg_25.data.result.PGUser, v_23.pg.PGPassWord = arg_25.data.result.PGPassWord;
            }).catch(function (arg_27) {
              v_23.messageShowLoad = !1;
            });
          },
          SetDbConfig: function () {
            var v_29 = this,
              v_30 = {
                HistoryRecordDbType: v_29.DbType,
                PartitionType: v_29.PartitionType,
                OnceWriteHistoryCounts: v_29.OnceWriteHistoryCounts,
                TDengineHost: v_29.td.TDengineHost,
                TDenginePassWord: v_29.td.TDenginePassWord,
                TDenginePort: v_29.td.TDenginePort,
                TDengineUserName: v_29.td.TDengineUserName,
                ChickHousePort: v_29.ChickHouse.ChickHousePort,
                ChickHouseHost: v_29.ChickHouse.ChickHouseHost,
                ChickHouseUserName: v_29.ChickHouse.ChickHouseUserName,
                ChickHousePassWord: v_29.ChickHouse.ChickHousePassWord,
                ChickHouseDataBase: v_29.ChickHouse.ChickHouseDataBase,
                ChickHouseConnectTimeout: v_29.ChickHouse.ChickHouseConnectTimeout,
                ChickHouseReadTimeout: v_29.ChickHouse.ChickHouseReadTimeout,
                InfluxdbUrl: v_29.Influxdb.InfluxdbUrl,
                InfluxdbVersion: v_29.Influxdb.InfluxdbVersion,
                InfluxdbToken: v_29.Influxdb.InfluxdbToken,
                InfluxdbOrg: v_29.Influxdb.InfluxdbOrg,
                InfluxdbBucket: v_29.Influxdb.InfluxdbBucket,
                PGHost: v_29.pg.PGHost,
                PGPort: v_29.pg.PGPort,
                PGDbName: v_29.pg.PGDbName,
                PGUser: v_29.pg.PGUser,
                PGPassWord: v_29.pg.PGPassWord
              };
            this.Configuring = !0, Object(v_10.O)(v_30).then(function (arg_33) {
              0 == arg_33.data.code ? v_29.$message.success(v_29.$t("DbBack.ConfigureSuccess")) : -3 == arg_33.data.code ? v_29.$message.error(v_29.$t("DbBack.DbConnectError")) : v_29.$message.error(v_29.$t("DbBack.ConfigureFailed"));
            }).finally(function (arg_35) {
              v_29.Configuring = !1;
            });
          }
        },
        watch: {}
      },
      v_12 = (arg_9("d458"), arg_9("2877")),
      v_13 = Object(v_12.a)(v_11, function () {
        var v_37 = this,
          v_38 = v_37._self._c;
        return v_38("div", {
          staticClass: "page-header-index-wide"
        }, [v_38("a-card", {
          style: {
            height: "100%"
          },
          attrs: {
            bordered: !1,
            bodyStyle: {
              padding: "16px",
              height: "100%"
            }
          }
        }, [v_38("a-tabs", {
          attrs: {
            "default-active-key": "3"
          }
        }, [v_38("a-tab-pane", {
          key: "1",
          attrs: {
            tab: v_37.$t("DbBack.DbConfig")
          }
        }, [v_38("a-spin", {
          attrs: {
            tip: v_37.$t("DbBack.Loading"),
            spinning: v_37.messageShowLoad
          }
        }, [v_38("a-form", {
          attrs: {
            "label-col": {
              span: 5
            },
            "wrapper-col": {
              span: 12
            }
          }
        }, [v_38("a-form-item", {
          attrs: {
            label: v_37.$t("DbBack.DbType")
          }
        }, [v_38("a-select", {
          on: {
            select: v_37.chargeDb
          },
          model: {
            value: v_37.DbType,
            callback: function (arg_41) {
              v_37.DbType = arg_41;
            },
            expression: "DbType"
          }
        }, [v_38("a-select-option", {
          attrs: {
            value: "1"
          }
        }, [v_37._v(" " + v_37._s(v_37.$t("DbBack.BuiltIn")) + " ")]), v_38("a-select-option", {
          attrs: {
            value: "2"
          }
        }, [v_37._v(" TDengine ")]), v_38("a-select-option", {
          attrs: {
            value: "3"
          }
        }, [v_37._v(" ClickHouse ")]), v_38("a-select-option", {
          attrs: {
            value: "4"
          }
        }, [v_37._v(" Influxdb ")]), v_38("a-select-option", {
          attrs: {
            value: "5"
          }
        }, [v_37._v(" PostgreSQL ")])], 1)], 1), 2 == v_37.DbType ? v_38("div", [v_38("a-form-item", {
          attrs: {
            label: v_37.$t("DbBack.DbServer")
          }
        }, [v_38("a-input", {
          model: {
            value: v_37.td.TDengineHost,
            callback: function (arg_43) {
              v_37.$set(v_37.td, "TDengineHost", arg_43);
            },
            expression: "td.TDengineHost"
          }
        })], 1), v_38("a-form-item", {
          attrs: {
            label: v_37.$t("DbBack.DbServerPort")
          }
        }, [v_38("a-input", {
          model: {
            value: v_37.td.TDenginePort,
            callback: function (arg_45) {
              v_37.$set(v_37.td, "TDenginePort", arg_45);
            },
            expression: "td.TDenginePort"
          }
        })], 1), v_38("a-form-item", {
          attrs: {
            label: v_37.$t("DbBack.DbUserName")
          }
        }, [v_38("a-input", {
          model: {
            value: v_37.td.TDengineUserName,
            callback: function (arg_47) {
              v_37.$set(v_37.td, "TDengineUserName", arg_47);
            },
            expression: "td.TDengineUserName"
          }
        })], 1), v_38("a-form-item", {
          attrs: {
            label: v_37.$t("DbBack.DbPassword")
          }
        }, [v_38("a-input", {
          model: {
            value: v_37.td.TDenginePassWord,
            callback: function (arg_49) {
              v_37.$set(v_37.td, "TDenginePassWord", arg_49);
            },
            expression: "td.TDenginePassWord"
          }
        })], 1)], 1) : v_37._e(), 3 == v_37.DbType ? v_38("div", [v_38("a-form-item", {
          attrs: {
            label: v_37.$t("DbBack.DbServer")
          }
        }, [v_38("a-input", {
          model: {
            value: v_37.ChickHouse.ChickHouseHost,
            callback: function (arg_51) {
              v_37.$set(v_37.ChickHouse, "ChickHouseHost", arg_51);
            },
            expression: "ChickHouse.ChickHouseHost"
          }
        })], 1), v_38("a-form-item", {
          attrs: {
            label: v_37.$t("DbBack.DbServerPort")
          }
        }, [v_38("a-input", {
          model: {
            value: v_37.ChickHouse.ChickHousePort,
            callback: function (arg_53) {
              v_37.$set(v_37.ChickHouse, "ChickHousePort", arg_53);
            },
            expression: "ChickHouse.ChickHousePort"
          }
        })], 1), v_38("a-form-item", {
          attrs: {
            label: v_37.$t("DbBack.DbName")
          }
        }, [v_38("a-input", {
          model: {
            value: v_37.ChickHouse.ChickHouseDataBase,
            callback: function (arg_55) {
              v_37.$set(v_37.ChickHouse, "ChickHouseDataBase", arg_55);
            },
            expression: "ChickHouse.ChickHouseDataBase"
          }
        })], 1), v_38("a-form-item", {
          attrs: {
            label: v_37.$t("DbBack.DbUserName")
          }
        }, [v_38("a-input", {
          model: {
            value: v_37.ChickHouse.ChickHouseUserName,
            callback: function (arg_57) {
              v_37.$set(v_37.ChickHouse, "ChickHouseUserName", arg_57);
            },
            expression: "ChickHouse.ChickHouseUserName"
          }
        })], 1), v_38("a-form-item", {
          attrs: {
            label: v_37.$t("DbBack.DbPassword")
          }
        }, [v_38("a-input", {
          model: {
            value: v_37.ChickHouse.ChickHousePassWord,
            callback: function (arg_59) {
              v_37.$set(v_37.ChickHouse, "ChickHousePassWord", arg_59);
            },
            expression: "ChickHouse.ChickHousePassWord"
          }
        })], 1), v_38("a-form-item", {
          attrs: {
            label: v_37.$t("DbBack.ConnOutTime")
          }
        }, [v_38("a-input", {
          model: {
            value: v_37.ChickHouse.ChickHouseConnectTimeout,
            callback: function (arg_61) {
              v_37.$set(v_37.ChickHouse, "ChickHouseConnectTimeout", arg_61);
            },
            expression: "ChickHouse.ChickHouseConnectTimeout"
          }
        })], 1), v_38("a-form-item", {
          attrs: {
            label: v_37.$t("DbBack.ReadOutTime")
          }
        }, [v_38("a-input", {
          model: {
            value: v_37.ChickHouse.ChickHouseReadTimeout,
            callback: function (arg_63) {
              v_37.$set(v_37.ChickHouse, "ChickHouseReadTimeout", arg_63);
            },
            expression: "ChickHouse.ChickHouseReadTimeout"
          }
        })], 1)], 1) : v_37._e(), 4 == v_37.DbType ? v_38("div", [v_38("a-form-item", {
          attrs: {
            label: "InfluxDB Version"
          }
        }, [v_38("a-select", {
          model: {
            value: v_37.Influxdb.InfluxdbVersion,
            callback: function (arg_65) {
              v_37.$set(v_37.Influxdb, "InfluxdbVersion", arg_65);
            },
            expression: "Influxdb.InfluxdbVersion"
          }
        }, [v_38("a-select-option", {
          attrs: {
            value: "2"
          }
        }, [v_37._v("InfluxDB 2.x")]), v_38("a-select-option", {
          attrs: {
            value: "3"
          }
        }, [v_37._v("InfluxDB 3.x")])], 1)], 1), v_38("a-form-item", {
          attrs: {
            label: v_37.$t("DbBack.InfluxdbUrl")
          }
        }, [v_38("a-input", {
          model: {
            value: v_37.Influxdb.InfluxdbUrl,
            callback: function (arg_67) {
              v_37.$set(v_37.Influxdb, "InfluxdbUrl", arg_67);
            },
            expression: "Influxdb.InfluxdbUrl"
          }
        })], 1), v_38("a-form-item", {
          attrs: {
            label: v_37.$t("DbBack.InfluxdbToken")
          }
        }, [v_38("a-input", {
          model: {
            value: v_37.Influxdb.InfluxdbToken,
            callback: function (arg_69) {
              v_37.$set(v_37.Influxdb, "InfluxdbToken", arg_69);
            },
            expression: "Influxdb.InfluxdbToken"
          }
        })], 1), 2 == v_37.Influxdb.InfluxdbVersion ? v_38("a-form-item", {
          attrs: {
            label: v_37.$t("DbBack.InfluxdbOrg")
          }
        }, [v_38("a-input", {
          model: {
            value: v_37.Influxdb.InfluxdbOrg,
            callback: function (arg_71) {
              v_37.$set(v_37.Influxdb, "InfluxdbOrg", arg_71);
            },
            expression: "Influxdb.InfluxdbOrg"
          }
        })], 1) : v_37._e(), v_38("a-form-item", {
          attrs: {
            label: 3 == v_37.Influxdb.InfluxdbVersion ? "InfluxDB Database" : v_37.$t("DbBack.InfluxdbBucket")
          }
        }, [v_38("a-input", {
          model: {
            value: v_37.Influxdb.InfluxdbBucket,
            callback: function (arg_73) {
              v_37.$set(v_37.Influxdb, "InfluxdbBucket", arg_73);
            },
            expression: "Influxdb.InfluxdbBucket"
          }
        })], 1)], 1) : v_37._e(), 5 == v_37.DbType ? v_38("div", [v_38("a-form-item", {
          attrs: {
            label: v_37.$t("DbBack.DbServer")
          }
        }, [v_38("a-input", {
          model: {
            value: v_37.pg.PGHost,
            callback: function (arg_75) {
              v_37.$set(v_37.pg, "PGHost", arg_75);
            },
            expression: "pg.PGHost"
          }
        })], 1), v_38("a-form-item", {
          attrs: {
            label: v_37.$t("DbBack.DbServerPort")
          }
        }, [v_38("a-input", {
          model: {
            value: v_37.pg.PGPort,
            callback: function (arg_77) {
              v_37.$set(v_37.pg, "PGPort", arg_77);
            },
            expression: "pg.PGPort"
          }
        })], 1), v_38("a-form-item", {
          attrs: {
            label: v_37.$t("DbBack.DbName")
          }
        }, [v_38("a-input", {
          model: {
            value: v_37.pg.PGDbName,
            callback: function (arg_79) {
              v_37.$set(v_37.pg, "PGDbName", arg_79);
            },
            expression: "pg.PGDbName"
          }
        })], 1), v_38("a-form-item", {
          attrs: {
            label: v_37.$t("DbBack.DbUserName")
          }
        }, [v_38("a-input", {
          model: {
            value: v_37.pg.PGUser,
            callback: function (arg_81) {
              v_37.$set(v_37.pg, "PGUser", arg_81);
            },
            expression: "pg.PGUser"
          }
        })], 1), v_38("a-form-item", {
          attrs: {
            label: v_37.$t("DbBack.DbPassword")
          }
        }, [v_38("a-input", {
          attrs: {
            type: "password"
          },
          model: {
            value: v_37.pg.PGPassWord,
            callback: function (arg_83) {
              v_37.$set(v_37.pg, "PGPassWord", arg_83);
            },
            expression: "pg.PGPassWord"
          }
        })], 1)], 1) : v_37._e(), v_38("a-form-item", {
          attrs: {
            "wrapper-col": {
              span: 12,
              offset: 5
            }
          }
        }, [v_38("a-button", {
          attrs: {
            type: "primary",
            "html-type": "submit"
          },
          on: {
            click: v_37.SetDbConfig
          }
        }, [v_37._v(" " + v_37._s(v_37.$t("DbBack.Sure")) + " ")])], 1)], 1)], 1)], 1), v_38("a-tab-pane", {
          key: "2",
          attrs: {
            tab: v_37.$t("DbBack.Partition")
          }
        }, [v_38("a-spin", {
          attrs: {
            tip: v_37.$t("DbBack.Loading"),
            spinning: v_37.messageShowLoad
          }
        }, [v_38("a-form", {
          attrs: {
            "label-col": {
              span: 5
            },
            "wrapper-col": {
              span: 12
            }
          }
        }, [v_38("a-form-item", {
          attrs: {
            label: v_37.$t("DbBack.OneWriteNumbers")
          }
        }, [v_38("a-input", {
          model: {
            value: v_37.OnceWriteHistoryCounts,
            callback: function (arg_85) {
              v_37.OnceWriteHistoryCounts = arg_85;
            },
            expression: "OnceWriteHistoryCounts"
          }
        })], 1), 1 == v_37.DbType || 5 == v_37.DbType ? v_38("a-form-item", {
          attrs: {
            label: v_37.$t("DbBack.PartitionType")
          }
        }, [v_38("a-select", {
          model: {
            value: v_37.PartitionType,
            callback: function (arg_87) {
              v_37.PartitionType = arg_87;
            },
            expression: "PartitionType"
          }
        }, [v_38("a-select-option", {
          attrs: {
            value: "0"
          }
        }, [v_37._v(" " + v_37._s(v_37.$t("DbBack.PartitionNo")) + " ")]), v_38("a-select-option", {
          attrs: {
            value: "1"
          }
        }, [v_37._v(" " + v_37._s(v_37.$t("DbBack.PartitionYear")) + " ")]), v_38("a-select-option", {
          attrs: {
            value: "2"
          }
        }, [v_37._v(" " + v_37._s(v_37.$t("DbBack.PartitionMonth")) + " ")]), v_38("a-select-option", {
          attrs: {
            value: "3"
          }
        }, [v_37._v(" " + v_37._s(v_37.$t("DbBack.PartitionDay")) + " ")]), v_38("a-select-option", {
          attrs: {
            value: "4"
          }
        }, [v_37._v(" " + v_37._s(v_37.$t("DbBack.PartitionHour")) + " ")])], 1)], 1) : v_37._e(), v_38("a-form-item", {
          attrs: {
            "wrapper-col": {
              span: 12,
              offset: 5
            }
          }
        }, [v_38("a-button", {
          attrs: {
            type: "primary",
            "html-type": "submit"
          },
          on: {
            click: v_37.SetDbConfig
          }
        }, [v_37._v(" " + v_37._s(v_37.$t("DbBack.Sure")) + " ")])], 1)], 1)], 1)], 1)], 1)], 1)], 1);
      }, [], !1, null, "26e376cb", null);
    arg_8.default = v_13.exports;
  },
  e362: function (arg_89, arg_90, arg_91) {}
}]);