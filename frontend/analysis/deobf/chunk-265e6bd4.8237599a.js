var a37_0x16a68e = function () {
    var _0x57ad31 = !![];
    return function (_0x1a41f2, _0x159c55) {
      var _0x4cffa2 = _0x57ad31 ? function () {
        if (_0x159c55) {
          var _0x44cad5 = _0x159c55["apply"](_0x1a41f2, arguments);
          return _0x159c55 = null, _0x44cad5;
        }
      } : function () {};
      return _0x57ad31 = ![], _0x4cffa2;
    };
  }(),
  a37_0x3ead8b = a37_0x16a68e(this, function () {
    var _0x56a91a = a37_0x4cf5,
      _0x50c5e0;
    try {
      var _0x3e7b85 = Function("return (function() " + "{}.constructor(\"return this\")( )" + ");");
      _0x50c5e0 = _0x3e7b85();
    } catch (_0x4866ef) {
      _0x50c5e0 = window;
    }
    var _0x3ab7e0 = _0x50c5e0["console"] = _0x50c5e0["console"] || {},
      _0x3b0aad = ["log", "warn", "info", "error", "exception", "table", "trace"];
    for (var _0x1256e7 = 0x0; _0x1256e7 < _0x3b0aad["length"]; _0x1256e7++) {
      var _0x24d832 = a37_0x16a68e["constructor"]["prototype"]["bind"](a37_0x16a68e),
        _0x26c1ae = _0x3b0aad[_0x1256e7],
        _0x17b825 = _0x3ab7e0[_0x26c1ae] || _0x24d832;
      _0x24d832["__proto__"] = a37_0x16a68e["bind"](a37_0x16a68e), _0x24d832["toString"] = _0x17b825["toString"]["bind"](_0x17b825), _0x3ab7e0[_0x26c1ae] = _0x24d832;
    }
  });
a37_0x3ead8b(), (window["webpackJsonp"] = window["webpackJsonp"] || [])["push"]([["chunk-265e6bd4"], {
  "d458": function (_0x45501d, _0x306113, _0x7c31db) {
    'use strict';

    var _0x3d8a2a = a37_0xcf4f5f;
    _0x7c31db("e362");
  },
  "e263b": function (_0xe7b788, _0x5e527d, _0xe874f) {
    'use strict';

    var _0x498156 = a37_0xcf4f5f;
    _0xe874f["r"](_0x5e527d), _0xe874f("d3b7");
    var _0x381249 = _0xe874f("1d40"),
      _0x3f153a = {
        "i18n": _0xe874f("89fe"),
        "data": function () {
          var _0x323a8c = _0x498156;
          return {
            "messageShowLoad": !0x1,
            "DbType": "1",
            "OnceWriteHistoryCounts": 0x64,
            "PartitionType": 0x1,
            "td": {
              "TDengineHost": "127.0.0.1",
              "TDenginePassWord": "taosdata",
              "TDenginePort": 0x1799,
              "TDengineUserName": "root"
            },
            "ChickHouse": {
              "ChickHousePort": 0x2328,
              "ChickHouseHost": "",
              "ChickHouseUserName": "",
              "ChickHousePassWord": "",
              "ChickHouseDataBase": "",
              "ChickHouseConnectTimeout": "",
              "ChickHouseReadTimeout": ""
            },
            "Influxdb": {
              "InfluxdbVersion": "2",
              "InfluxdbUrl": "",
              "InfluxdbToken": "",
              "InfluxdbOrg": "",
              "InfluxdbBucket": ""
            },
            "pg": {
              "PGHost": "",
              "PGPort": 0x1538,
              "PGDbName": "",
              "PGUser": "",
              "PGPassWord": ""
            }
          };
        },
        "components": {},
        "mounted": function () {
          var _0x3e16f2 = _0x498156;
          this["GetDbConfig"]();
        },
        "methods": {
          "chargeDb": function (_0x2e5190) {
            var _0x4b6491 = _0x498156;
            this["DbType"] = _0x2e5190;
          },
          "GetDbConfig": function () {
            var _0x4e9122 = _0x498156,
              _0x7cf262 = this;
            this["messageShowLoad"] = !0x0, Object(_0x381249["y"])({})["then"](function (_0x15b663) {
              var _0x38c448 = _0x4e9122;
              _0x7cf262["messageShowLoad"] = !0x1, _0x7cf262["OnceWriteHistoryCounts"] = _0x15b663["data"]["result"]["OnceWriteHistoryCounts"], _0x7cf262["DbType"] = _0x15b663["data"]["result"]["HistoryRecordDbType"], _0x7cf262["PartitionType"] = _0x15b663["data"]["result"]["PartitionType"], _0x7cf262["td"]["TDengineHost"] = _0x15b663["data"]["result"]["TDengineHost"], _0x7cf262["td"]["TDenginePassWord"] = _0x15b663["data"]["result"]["TDenginePassWord"], _0x7cf262["td"]["TDengineUserName"] = _0x15b663["data"]["result"]["TDengineUserName"], _0x7cf262["td"]["TDenginePort"] = _0x15b663["data"]["result"]["TDenginePort"], _0x7cf262["ChickHouse"]["ChickHousePort"] = _0x15b663["data"]["result"]["ChickHousePort"], _0x7cf262["ChickHouse"]["ChickHouseHost"] = _0x15b663["data"]["result"]["ChickHouseHost"], _0x7cf262["ChickHouse"]["ChickHouseUserName"] = _0x15b663["data"]["result"]["ChickHouseUserName"], _0x7cf262["ChickHouse"]["ChickHousePassWord"] = _0x15b663["data"]["result"]["ChickHousePassWord"], _0x7cf262["ChickHouse"]["ChickHouseDataBase"] = _0x15b663["data"]["result"]["ChickHouseDataBase"], _0x7cf262["ChickHouse"]["ChickHouseConnectTimeout"] = _0x15b663["data"]["result"]["ChickHouseConnectTimeout"], _0x7cf262["ChickHouse"]["ChickHouseReadTimeout"] = _0x15b663["data"]["result"]["ChickHouseReadTimeout"], _0x7cf262["Influxdb"]["InfluxdbUrl"] = _0x15b663["data"]["result"]["InfluxdbUrl"], _0x7cf262["Influxdb"]["InfluxdbVersion"] = _0x15b663["data"]["result"]["InfluxdbVersion"] || "2", _0x7cf262["Influxdb"]["InfluxdbToken"] = _0x15b663["data"]["result"]["InfluxdbToken"], _0x7cf262["Influxdb"]["InfluxdbOrg"] = _0x15b663["data"]["result"]["InfluxdbOrg"], _0x7cf262["Influxdb"]["InfluxdbBucket"] = _0x15b663["data"]["result"]["InfluxdbBucket"], _0x7cf262["pg"]["PGHost"] = _0x15b663["data"]["result"]["PGHost"], _0x7cf262["pg"]["PGPort"] = _0x15b663["data"]["result"]["PGPort"], _0x7cf262["pg"]["PGDbName"] = _0x15b663["data"]["result"]["PGDbName"], _0x7cf262["pg"]["PGUser"] = _0x15b663["data"]["result"]["PGUser"], _0x7cf262["pg"]["PGPassWord"] = _0x15b663["data"]["result"]["PGPassWord"];
            })["catch"](function (_0x415650) {
              var _0x1070ed = _0x4e9122;
              _0x7cf262["messageShowLoad"] = !0x1;
            });
          },
          "SetDbConfig": function () {
            var _0x2682a3 = _0x498156,
              _0x3f847f = this,
              _0x245fae = {
                "HistoryRecordDbType": _0x3f847f["DbType"],
                "PartitionType": _0x3f847f["PartitionType"],
                "OnceWriteHistoryCounts": _0x3f847f["OnceWriteHistoryCounts"],
                "TDengineHost": _0x3f847f["td"]["TDengineHost"],
                "TDenginePassWord": _0x3f847f["td"]["TDenginePassWord"],
                "TDenginePort": _0x3f847f["td"]["TDenginePort"],
                "TDengineUserName": _0x3f847f["td"]["TDengineUserName"],
                "ChickHousePort": _0x3f847f["ChickHouse"]["ChickHousePort"],
                "ChickHouseHost": _0x3f847f["ChickHouse"]["ChickHouseHost"],
                "ChickHouseUserName": _0x3f847f["ChickHouse"]["ChickHouseUserName"],
                "ChickHousePassWord": _0x3f847f["ChickHouse"]["ChickHousePassWord"],
                "ChickHouseDataBase": _0x3f847f["ChickHouse"]["ChickHouseDataBase"],
                "ChickHouseConnectTimeout": _0x3f847f["ChickHouse"]["ChickHouseConnectTimeout"],
                "ChickHouseReadTimeout": _0x3f847f["ChickHouse"]["ChickHouseReadTimeout"],
                "InfluxdbUrl": _0x3f847f["Influxdb"]["InfluxdbUrl"],
                "InfluxdbVersion": _0x3f847f["Influxdb"]["InfluxdbVersion"],
                "InfluxdbToken": _0x3f847f["Influxdb"]["InfluxdbToken"],
                "InfluxdbOrg": _0x3f847f["Influxdb"]["InfluxdbOrg"],
                "InfluxdbBucket": _0x3f847f["Influxdb"]["InfluxdbBucket"],
                "PGHost": _0x3f847f["pg"]["PGHost"],
                "PGPort": _0x3f847f["pg"]["PGPort"],
                "PGDbName": _0x3f847f["pg"]["PGDbName"],
                "PGUser": _0x3f847f["pg"]["PGUser"],
                "PGPassWord": _0x3f847f["pg"]["PGPassWord"]
              };
            this["Configuring"] = !0x0, Object(_0x381249["O"])(_0x245fae)["then"](function (_0x515d51) {
              var _0x1cbca7 = _0x2682a3;
              0x0 == _0x515d51["data"]["code"] ? _0x3f847f["$message"]["success"](_0x3f847f["$t"]("DbBack.ConfigureSuccess")) : -0x3 == _0x515d51["data"]["code"] ? _0x3f847f["$message"]["error"](_0x3f847f["$t"]("DbBack.DbConnectError")) : _0x3f847f["$message"]["error"](_0x3f847f["$t"]("DbBack.ConfigureFailed"));
            })["finally"](function (_0xace802) {
              var _0x15954f = _0x2682a3;
              _0x3f847f["Configuring"] = !0x1;
            });
          }
        },
        "watch": {}
      },
      _0x58521f = (_0xe874f("d458"), _0xe874f("2877")),
      _0x21b0f9 = Object(_0x58521f["a"])(_0x3f153a, function () {
        var _0x17c7cd = _0x498156,
          _0xc16fb5 = this,
          _0x5168b6 = _0xc16fb5["_self"]["_c"];
        return _0x5168b6("div", {
          "staticClass": "page-header-index-wide"
        }, [_0x5168b6("a-card", {
          "style": {
            "height": "100%"
          },
          "attrs": {
            "bordered": !0x1,
            "bodyStyle": {
              "padding": "16px",
              "height": "100%"
            }
          }
        }, [_0x5168b6("a-tabs", {
          "attrs": {
            "default-active-key": "3"
          }
        }, [_0x5168b6("a-tab-pane", {
          "key": "1",
          "attrs": {
            "tab": _0xc16fb5["$t"]("DbBack.DbConfig")
          }
        }, [_0x5168b6("a-spin", {
          "attrs": {
            "tip": _0xc16fb5["$t"]("DbBack.Loading"),
            "spinning": _0xc16fb5["messageShowLoad"]
          }
        }, [_0x5168b6("a-form", {
          "attrs": {
            "label-col": {
              "span": 0x5
            },
            "wrapper-col": {
              "span": 0xc
            }
          }
        }, [_0x5168b6("a-form-item", {
          "attrs": {
            "label": _0xc16fb5["$t"]("DbBack.DbType")
          }
        }, [_0x5168b6("a-select", {
          "on": {
            "select": _0xc16fb5["chargeDb"]
          },
          "model": {
            "value": _0xc16fb5["DbType"],
            "callback": function (_0x31e230) {
              var _0x2b6f9a = _0x17c7cd;
              _0xc16fb5["DbType"] = _0x31e230;
            },
            "expression": "DbType"
          }
        }, [_0x5168b6("a-select-option", {
          "attrs": {
            "value": "1"
          }
        }, [_0xc16fb5["_v"](" " + _0xc16fb5["_s"](_0xc16fb5["$t"]("DbBack.BuiltIn")) + " ")]), _0x5168b6("a-select-option", {
          "attrs": {
            "value": "2"
          }
        }, [_0xc16fb5["_v"](" TDengine ")]), _0x5168b6("a-select-option", {
          "attrs": {
            "value": "3"
          }
        }, [_0xc16fb5["_v"](" ClickHouse ")]), _0x5168b6("a-select-option", {
          "attrs": {
            "value": "4"
          }
        }, [_0xc16fb5["_v"](" Influxdb ")]), _0x5168b6("a-select-option", {
          "attrs": {
            "value": "5"
          }
        }, [_0xc16fb5["_v"](" PostgreSQL ")])], 0x1)], 0x1), 0x2 == _0xc16fb5["DbType"] ? _0x5168b6("div", [_0x5168b6("a-form-item", {
          "attrs": {
            "label": _0xc16fb5["$t"]("DbBack.DbServer")
          }
        }, [_0x5168b6("a-input", {
          "model": {
            "value": _0xc16fb5["td"]["TDengineHost"],
            "callback": function (_0x318bc2) {
              var _0x4b205c = _0x17c7cd;
              _0xc16fb5["$set"](_0xc16fb5["td"], "TDengineHost", _0x318bc2);
            },
            "expression": "td.TDengineHost"
          }
        })], 0x1), _0x5168b6("a-form-item", {
          "attrs": {
            "label": _0xc16fb5["$t"]("DbBack.DbServerPort")
          }
        }, [_0x5168b6("a-input", {
          "model": {
            "value": _0xc16fb5["td"]["TDenginePort"],
            "callback": function (_0xf6a606) {
              var _0xdda8df = _0x17c7cd;
              _0xc16fb5["$set"](_0xc16fb5["td"], "TDenginePort", _0xf6a606);
            },
            "expression": "td.TDenginePort"
          }
        })], 0x1), _0x5168b6("a-form-item", {
          "attrs": {
            "label": _0xc16fb5["$t"]("DbBack.DbUserName")
          }
        }, [_0x5168b6("a-input", {
          "model": {
            "value": _0xc16fb5["td"]["TDengineUserName"],
            "callback": function (_0x4661f8) {
              var _0x1e4c4b = _0x17c7cd;
              _0xc16fb5["$set"](_0xc16fb5["td"], "TDengineUserName", _0x4661f8);
            },
            "expression": "td.TDengineUserName"
          }
        })], 0x1), _0x5168b6("a-form-item", {
          "attrs": {
            "label": _0xc16fb5["$t"]("DbBack.DbPassword")
          }
        }, [_0x5168b6("a-input", {
          "model": {
            "value": _0xc16fb5["td"]["TDenginePassWord"],
            "callback": function (_0x822ba8) {
              var _0x550641 = _0x17c7cd;
              _0xc16fb5["$set"](_0xc16fb5["td"], "TDenginePassWord", _0x822ba8);
            },
            "expression": "td.TDenginePassWord"
          }
        })], 0x1)], 0x1) : _0xc16fb5["_e"](), 0x3 == _0xc16fb5["DbType"] ? _0x5168b6("div", [_0x5168b6("a-form-item", {
          "attrs": {
            "label": _0xc16fb5["$t"]("DbBack.DbServer")
          }
        }, [_0x5168b6("a-input", {
          "model": {
            "value": _0xc16fb5["ChickHouse"]["ChickHouseHost"],
            "callback": function (_0x3316ea) {
              var _0x3c8de9 = _0x17c7cd;
              _0xc16fb5["$set"](_0xc16fb5["ChickHouse"], "ChickHouseHost", _0x3316ea);
            },
            "expression": "ChickHouse.ChickHouseHost"
          }
        })], 0x1), _0x5168b6("a-form-item", {
          "attrs": {
            "label": _0xc16fb5["$t"]("DbBack.DbServerPort")
          }
        }, [_0x5168b6("a-input", {
          "model": {
            "value": _0xc16fb5["ChickHouse"]["ChickHousePort"],
            "callback": function (_0x556c7a) {
              var _0x3a091a = _0x17c7cd;
              _0xc16fb5["$set"](_0xc16fb5["ChickHouse"], "ChickHousePort", _0x556c7a);
            },
            "expression": "ChickHouse.ChickHousePort"
          }
        })], 0x1), _0x5168b6("a-form-item", {
          "attrs": {
            "label": _0xc16fb5["$t"]("DbBack.DbName")
          }
        }, [_0x5168b6("a-input", {
          "model": {
            "value": _0xc16fb5["ChickHouse"]["ChickHouseDataBase"],
            "callback": function (_0x326d1d) {
              var _0x3cc384 = _0x17c7cd;
              _0xc16fb5["$set"](_0xc16fb5["ChickHouse"], "ChickHouseDataBase", _0x326d1d);
            },
            "expression": "ChickHouse.ChickHouseDataBase"
          }
        })], 0x1), _0x5168b6("a-form-item", {
          "attrs": {
            "label": _0xc16fb5["$t"]("DbBack.DbUserName")
          }
        }, [_0x5168b6("a-input", {
          "model": {
            "value": _0xc16fb5["ChickHouse"]["ChickHouseUserName"],
            "callback": function (_0x4b4076) {
              var _0x349522 = _0x17c7cd;
              _0xc16fb5["$set"](_0xc16fb5["ChickHouse"], "ChickHouseUserName", _0x4b4076);
            },
            "expression": "ChickHouse.ChickHouseUserName"
          }
        })], 0x1), _0x5168b6("a-form-item", {
          "attrs": {
            "label": _0xc16fb5["$t"]("DbBack.DbPassword")
          }
        }, [_0x5168b6("a-input", {
          "model": {
            "value": _0xc16fb5["ChickHouse"]["ChickHousePassWord"],
            "callback": function (_0xf4e076) {
              var _0x124ae7 = _0x17c7cd;
              _0xc16fb5["$set"](_0xc16fb5["ChickHouse"], "ChickHousePassWord", _0xf4e076);
            },
            "expression": "ChickHouse.ChickHousePassWord"
          }
        })], 0x1), _0x5168b6("a-form-item", {
          "attrs": {
            "label": _0xc16fb5["$t"]("DbBack.ConnOutTime")
          }
        }, [_0x5168b6("a-input", {
          "model": {
            "value": _0xc16fb5["ChickHouse"]["ChickHouseConnectTimeout"],
            "callback": function (_0x130e78) {
              var _0x404af8 = _0x17c7cd;
              _0xc16fb5["$set"](_0xc16fb5["ChickHouse"], "ChickHouseConnectTimeout", _0x130e78);
            },
            "expression": "ChickHouse.ChickHouseConnectTimeout"
          }
        })], 0x1), _0x5168b6("a-form-item", {
          "attrs": {
            "label": _0xc16fb5["$t"]("DbBack.ReadOutTime")
          }
        }, [_0x5168b6("a-input", {
          "model": {
            "value": _0xc16fb5["ChickHouse"]["ChickHouseReadTimeout"],
            "callback": function (_0x13042e) {
              var _0x3a7c2b = _0x17c7cd;
              _0xc16fb5["$set"](_0xc16fb5["ChickHouse"], "ChickHouseReadTimeout", _0x13042e);
            },
            "expression": "ChickHouse.ChickHouseReadTimeout"
          }
        })], 0x1)], 0x1) : _0xc16fb5["_e"](), 0x4 == _0xc16fb5["DbType"] ? _0x5168b6("div", [_0x5168b6("a-form-item", {
          "attrs": {
            "label": "InfluxDB Version"
          }
        }, [_0x5168b6("a-select", {
          "model": {
            "value": _0xc16fb5["Influxdb"]["InfluxdbVersion"],
            "callback": function (_0x5b1d44) {
              var _0x79c8f = _0x17c7cd;
              _0xc16fb5["$set"](_0xc16fb5["Influxdb"], "InfluxdbVersion", _0x5b1d44);
            },
            "expression": "Influxdb.InfluxdbVersion"
          }
        }, [_0x5168b6("a-select-option", {
          "attrs": {
            "value": "2"
          }
        }, [_0xc16fb5["_v"]("InfluxDB 2.x")]), _0x5168b6("a-select-option", {
          "attrs": {
            "value": "3"
          }
        }, [_0xc16fb5["_v"]("InfluxDB 3.x")])], 0x1)], 0x1), _0x5168b6("a-form-item", {
          "attrs": {
            "label": _0xc16fb5["$t"]("DbBack.InfluxdbUrl")
          }
        }, [_0x5168b6("a-input", {
          "model": {
            "value": _0xc16fb5["Influxdb"]["InfluxdbUrl"],
            "callback": function (_0x16566e) {
              var _0x3b865e = _0x17c7cd;
              _0xc16fb5["$set"](_0xc16fb5["Influxdb"], "InfluxdbUrl", _0x16566e);
            },
            "expression": "Influxdb.InfluxdbUrl"
          }
        })], 0x1), _0x5168b6("a-form-item", {
          "attrs": {
            "label": _0xc16fb5["$t"]("DbBack.InfluxdbToken")
          }
        }, [_0x5168b6("a-input", {
          "model": {
            "value": _0xc16fb5["Influxdb"]["InfluxdbToken"],
            "callback": function (_0x152fa6) {
              var _0x399925 = _0x17c7cd;
              _0xc16fb5["$set"](_0xc16fb5["Influxdb"], "InfluxdbToken", _0x152fa6);
            },
            "expression": "Influxdb.InfluxdbToken"
          }
        })], 0x1), 0x2 == _0xc16fb5["Influxdb"]["InfluxdbVersion"] ? _0x5168b6("a-form-item", {
          "attrs": {
            "label": _0xc16fb5["$t"]("DbBack.InfluxdbOrg")
          }
        }, [_0x5168b6("a-input", {
          "model": {
            "value": _0xc16fb5["Influxdb"]["InfluxdbOrg"],
            "callback": function (_0xb628da) {
              var _0x12a351 = _0x17c7cd;
              _0xc16fb5["$set"](_0xc16fb5["Influxdb"], "InfluxdbOrg", _0xb628da);
            },
            "expression": "Influxdb.InfluxdbOrg"
          }
        })], 0x1) : _0xc16fb5["_e"](), _0x5168b6("a-form-item", {
          "attrs": {
            "label": 0x3 == _0xc16fb5["Influxdb"]["InfluxdbVersion"] ? "InfluxDB Database" : _0xc16fb5["$t"]("DbBack.InfluxdbBucket")
          }
        }, [_0x5168b6("a-input", {
          "model": {
            "value": _0xc16fb5["Influxdb"]["InfluxdbBucket"],
            "callback": function (_0x3b0dc2) {
              var _0x583590 = _0x17c7cd;
              _0xc16fb5["$set"](_0xc16fb5["Influxdb"], "InfluxdbBucket", _0x3b0dc2);
            },
            "expression": "Influxdb.InfluxdbBucket"
          }
        })], 0x1)], 0x1) : _0xc16fb5["_e"](), 0x5 == _0xc16fb5["DbType"] ? _0x5168b6("div", [_0x5168b6("a-form-item", {
          "attrs": {
            "label": _0xc16fb5["$t"]("DbBack.DbServer")
          }
        }, [_0x5168b6("a-input", {
          "model": {
            "value": _0xc16fb5["pg"]["PGHost"],
            "callback": function (_0x5a5743) {
              var _0x4f0f70 = _0x17c7cd;
              _0xc16fb5["$set"](_0xc16fb5["pg"], "PGHost", _0x5a5743);
            },
            "expression": "pg.PGHost"
          }
        })], 0x1), _0x5168b6("a-form-item", {
          "attrs": {
            "label": _0xc16fb5["$t"]("DbBack.DbServerPort")
          }
        }, [_0x5168b6("a-input", {
          "model": {
            "value": _0xc16fb5["pg"]["PGPort"],
            "callback": function (_0x2bf342) {
              var _0x2bf012 = _0x17c7cd;
              _0xc16fb5["$set"](_0xc16fb5["pg"], "PGPort", _0x2bf342);
            },
            "expression": "pg.PGPort"
          }
        })], 0x1), _0x5168b6("a-form-item", {
          "attrs": {
            "label": _0xc16fb5["$t"]("DbBack.DbName")
          }
        }, [_0x5168b6("a-input", {
          "model": {
            "value": _0xc16fb5["pg"]["PGDbName"],
            "callback": function (_0x4b0f40) {
              var _0x486650 = _0x17c7cd;
              _0xc16fb5["$set"](_0xc16fb5["pg"], "PGDbName", _0x4b0f40);
            },
            "expression": "pg.PGDbName"
          }
        })], 0x1), _0x5168b6("a-form-item", {
          "attrs": {
            "label": _0xc16fb5["$t"]("DbBack.DbUserName")
          }
        }, [_0x5168b6("a-input", {
          "model": {
            "value": _0xc16fb5["pg"]["PGUser"],
            "callback": function (_0x43dafc) {
              var _0x387265 = _0x17c7cd;
              _0xc16fb5["$set"](_0xc16fb5["pg"], "PGUser", _0x43dafc);
            },
            "expression": "pg.PGUser"
          }
        })], 0x1), _0x5168b6("a-form-item", {
          "attrs": {
            "label": _0xc16fb5["$t"]("DbBack.DbPassword")
          }
        }, [_0x5168b6("a-input", {
          "attrs": {
            "type": "password"
          },
          "model": {
            "value": _0xc16fb5["pg"]["PGPassWord"],
            "callback": function (_0x2e653e) {
              var _0x27b9af = _0x17c7cd;
              _0xc16fb5["$set"](_0xc16fb5["pg"], "PGPassWord", _0x2e653e);
            },
            "expression": "pg.PGPassWord"
          }
        })], 0x1)], 0x1) : _0xc16fb5["_e"](), _0x5168b6("a-form-item", {
          "attrs": {
            "wrapper-col": {
              "span": 0xc,
              "offset": 0x5
            }
          }
        }, [_0x5168b6("a-button", {
          "attrs": {
            "type": "primary",
            "html-type": "submit"
          },
          "on": {
            "click": _0xc16fb5["SetDbConfig"]
          }
        }, [_0xc16fb5["_v"](" " + _0xc16fb5["_s"](_0xc16fb5["$t"]("DbBack.Sure")) + " ")])], 0x1)], 0x1)], 0x1)], 0x1), _0x5168b6("a-tab-pane", {
          "key": "2",
          "attrs": {
            "tab": _0xc16fb5["$t"]("DbBack.Partition")
          }
        }, [_0x5168b6("a-spin", {
          "attrs": {
            "tip": _0xc16fb5["$t"]("DbBack.Loading"),
            "spinning": _0xc16fb5["messageShowLoad"]
          }
        }, [_0x5168b6("a-form", {
          "attrs": {
            "label-col": {
              "span": 0x5
            },
            "wrapper-col": {
              "span": 0xc
            }
          }
        }, [_0x5168b6("a-form-item", {
          "attrs": {
            "label": _0xc16fb5["$t"]("DbBack.OneWriteNumbers")
          }
        }, [_0x5168b6("a-input", {
          "model": {
            "value": _0xc16fb5["OnceWriteHistoryCounts"],
            "callback": function (_0xbcda7f) {
              var _0x3daa37 = _0x17c7cd;
              _0xc16fb5["OnceWriteHistoryCounts"] = _0xbcda7f;
            },
            "expression": "OnceWriteHistoryCounts"
          }
        })], 0x1), 0x1 == _0xc16fb5["DbType"] || 0x5 == _0xc16fb5["DbType"] ? _0x5168b6("a-form-item", {
          "attrs": {
            "label": _0xc16fb5["$t"]("DbBack.PartitionType")
          }
        }, [_0x5168b6("a-select", {
          "model": {
            "value": _0xc16fb5["PartitionType"],
            "callback": function (_0x505678) {
              var _0x3fd199 = _0x17c7cd;
              _0xc16fb5["PartitionType"] = _0x505678;
            },
            "expression": "PartitionType"
          }
        }, [_0x5168b6("a-select-option", {
          "attrs": {
            "value": "0"
          }
        }, [_0xc16fb5["_v"](" " + _0xc16fb5["_s"](_0xc16fb5["$t"]("DbBack.PartitionNo")) + " ")]), _0x5168b6("a-select-option", {
          "attrs": {
            "value": "1"
          }
        }, [_0xc16fb5["_v"](" " + _0xc16fb5["_s"](_0xc16fb5["$t"]("DbBack.PartitionYear")) + " ")]), _0x5168b6("a-select-option", {
          "attrs": {
            "value": "2"
          }
        }, [_0xc16fb5["_v"](" " + _0xc16fb5["_s"](_0xc16fb5["$t"]("DbBack.PartitionMonth")) + " ")]), _0x5168b6("a-select-option", {
          "attrs": {
            "value": "3"
          }
        }, [_0xc16fb5["_v"](" " + _0xc16fb5["_s"](_0xc16fb5["$t"]("DbBack.PartitionDay")) + " ")]), _0x5168b6("a-select-option", {
          "attrs": {
            "value": "4"
          }
        }, [_0xc16fb5["_v"](" " + _0xc16fb5["_s"](_0xc16fb5["$t"]("DbBack.PartitionHour")) + " ")])], 0x1)], 0x1) : _0xc16fb5["_e"](), _0x5168b6("a-form-item", {
          "attrs": {
            "wrapper-col": {
              "span": 0xc,
              "offset": 0x5
            }
          }
        }, [_0x5168b6("a-button", {
          "attrs": {
            "type": "primary",
            "html-type": "submit"
          },
          "on": {
            "click": _0xc16fb5["SetDbConfig"]
          }
        }, [_0xc16fb5["_v"](" " + _0xc16fb5["_s"](_0xc16fb5["$t"]("DbBack.Sure")) + " ")])], 0x1)], 0x1)], 0x1)], 0x1)], 0x1)], 0x1)], 0x1);
      }, [], !0x1, null, "26e376cb", null);
    _0x5e527d["default"] = _0x21b0f9["exports"];
  },
  "e362": function (_0x55141b, _0x46d209, _0xc416b3) {}
}]);