var a104_0x46fa29 = function () {
    var _0x37014c = !![];
    return function (_0x449a27, _0x4f66ed) {
      var _0x51295a = _0x37014c ? function () {
        var _0x105ce7 = a104_0x1a02;
        if (_0x4f66ed) {
          var _0x220758 = _0x4f66ed["apply"](_0x449a27, arguments);
          return _0x4f66ed = null, _0x220758;
        }
      } : function () {};
      return _0x37014c = ![], _0x51295a;
    };
  }(),
  a104_0x141c15 = a104_0x46fa29(this, function () {
    var _0x223f3c = a104_0x1a02,
      _0x1d8941;
    try {
      var _0x11e0d9 = Function("return (function() " + "{}.constructor(\"return this\")( )" + ");");
      _0x1d8941 = _0x11e0d9();
    } catch (_0x271cc3) {
      _0x1d8941 = window;
    }
    var _0x243af3 = _0x1d8941["console"] = _0x1d8941["console"] || {},
      _0x519b0f = ["log", "warn", "info", "error", "exception", "table", "trace"];
    for (var _0x4f5d2a = 0x0; _0x4f5d2a < _0x519b0f["length"]; _0x4f5d2a++) {
      var _0x28783e = a104_0x46fa29["constructor"]["prototype"]["bind"](a104_0x46fa29),
        _0x11c7b2 = _0x519b0f[_0x4f5d2a],
        _0x39378d = _0x243af3[_0x11c7b2] || _0x28783e;
      _0x28783e["__proto__"] = a104_0x46fa29["bind"](a104_0x46fa29), _0x28783e["toString"] = _0x39378d["toString"]["bind"](_0x39378d), _0x243af3[_0x11c7b2] = _0x28783e;
    }
  });
a104_0x141c15(), (window["webpackJsonp"] = window["webpackJsonp"] || [])["push"]([["chunk-61158677"], {
  0x130a: function (_0x11fe7c, _0x333654, _0x1122f1) {
    'use strict';

    var _0x4ed5f4 = a104_0x190299;
    _0x1122f1["r"](_0x333654), _0x1122f1("b0c0"), _0x1122f1("4de4"), _0x1122f1("a15b"), _0x1122f1("d3b7"), _0x1122f1("4d63"), _0x1122f1("c607"), _0x1122f1("ac1f"), _0x1122f1("2c3e"), _0x1122f1("00b4"), _0x1122f1("25f0"), _0x1122f1("1276"), _0x1122f1("0643"), _0x1122f1("2382");
    var _0x1da22c = _0x1122f1("1d40"),
      _0x3e7e79 = {
        "name": "GB28181ServerConfig",
        "data": function () {
          var _0x4a0b58 = _0x4ed5f4;
          return {
            "messageShowLoad": !0x1,
            "labelCol": {
              "span": 0x4
            },
            "wrapperCol": {
              "span": 0xe
            },
            "allowIpsText": "",
            "gb28181Server": {
              "enable": !0x0,
              "sipIp": "0.0.0.0",
              "sipPort": 0x13c4,
              "serverId": "34020000002000000001",
              "realm": "3402000000",
              "username": "",
              "password": "",
              "mediaIp": "",
              "mediaPortStart": 0xe358,
              "mediaPortEnd": 0xe740,
              "inviteMode": "ondemand",
              "registerExpire": 0xe10,
              "keepaliveFactor": 0x3,
              "recordEnable": !0x1,
              "recordPath": "./record",
              "httpFlvPrefix": "/gb28181/hdl/",
              "sipTransport": "both",
              "sipVersion": "auto",
              "replayGuard": !0x0,
              "mediaTransport": "AUTO",
              "audioEnable": !0x0,
              "gopCache": !0x0,
              "wsEnable": !0x1,
              "hlosEnable": !0x1,
              "rtmpEnable": !0x1,
              "webrtcEnable": !0x1,
              "rtmpListenAddr": "",
              "playTokenTTL": 0x0,
              "playTokenSecret": "",
              "persistPath": "./conf/gb28181Server.persist.json",
              "traceEnable": !0x1,
              "recordPlan": !0x1,
              "recordRetainDay": 0x7,
              "controlAckWait": 0x5,
              "cascade": {
                "enable": !0x1,
                "name": "ISM级联平台",
                "manufacturer": "ISM",
                "parentId": "",
                "parentIp": "",
                "parentPort": 0x13c4,
                "serverId": "",
                "realm": "",
                "username": "",
                "password": "",
                "catalogCycle": 0x3c
              }
            },
            "gbServerStatus": {
              "running": !0x1,
              "lastError": "",
              "onlineDevices": 0x0,
              "health": {}
            },
            "gbServerStatusTimer": null,
            "gbHealthLoading": !0x1,
            "gbVisibilityHandler": null
          };
        },
        "computed": {
          "health": function () {
            var _0x81fcc2 = _0x4ed5f4;
            return this["gbServerStatus"] && this["gbServerStatus"]["health"] || {};
          },
          "cascadeState": function () {
            var _0x23a615 = _0x4ed5f4,
              _0x1f1158 = this["health"]["cascade"];
            if (!_0x1f1158) return "-";
            var _0x485fa7 = void 0x0 !== _0x1f1158["enabled"] ? _0x1f1158["enabled"] : _0x1f1158["Enabled"],
              _0x4db77c = void 0x0 !== _0x1f1158["registered"] ? _0x1f1158["registered"] : _0x1f1158["Registered"];
            return _0x485fa7 ? _0x4db77c ? "OK" : "Registering" : "Disabled";
          }
        },
        "created": function () {
          var _0x5e05ef = _0x4ed5f4,
            _0x17992a = this;
          this["GetSystemGB28181Server"](), this["loadGB28181ServerStatus"](!0x0), this["gbServerStatusTimer"] = setInterval(function () {
            var _0x3a990f = _0x5e05ef;
            return _0x17992a["loadGB28181ServerStatus"]();
          }, 0x3a98), this["gbVisibilityHandler"] = function () {
            var _0x1d230f = _0x5e05ef;
            "undefined" == typeof document || document["hidden"] || _0x17992a["loadGB28181ServerStatus"](!0x0);
          }, "undefined" != typeof document && document["addEventListener"]("visibilitychange", this["gbVisibilityHandler"]);
        },
        "beforeDestroy": function () {
          var _0x292dd2 = _0x4ed5f4;
          this["gbServerStatusTimer"] && (clearInterval(this["gbServerStatusTimer"]), this["gbServerStatusTimer"] = null), this["gbVisibilityHandler"] && "undefined" != typeof document && (document["removeEventListener"]("visibilitychange", this["gbVisibilityHandler"]), this["gbVisibilityHandler"] = null);
        },
        "methods": {
          "loadGB28181ServerStatus": function (_0x824234) {
            var _0x3f5ce3 = _0x4ed5f4,
              _0x1870b6 = this;
            this["gbHealthLoading"] || !_0x824234 && "undefined" != typeof document && document["hidden"] || (this["gbHealthLoading"] = !0x0, Object(_0x1da22c["r"])()["then"](function (_0x1c0502) {
              var _0x2397a5 = _0x3f5ce3,
                _0x86406c = _0x1c0502 && void 0x0 !== _0x1c0502["data"] ? _0x1c0502["data"] : _0x1c0502;
              if (_0x86406c && 0x0 === _0x86406c["code"] && _0x86406c["result"]) {
                var _0x437288 = _0x86406c["result"];
                _0x1870b6["gbServerStatus"] = {
                  "running": !!_0x437288["running"],
                  "lastError": _0x1870b6["gbServerStatus"]["lastError"],
                  "onlineDevices": _0x437288["onlineDevices"] || 0x0,
                  "health": _0x437288
                }, _0x437288["running"] ? _0x1870b6["gbServerStatus"]["lastError"] = "" : _0x1870b6["loadGB28181LastError"]();
              }
            })["catch"](function () {})["then"](function () {
              var _0xeb2d2c = _0x3f5ce3;
              _0x1870b6["gbHealthLoading"] = !0x1;
            }));
          },
          "loadGB28181LastError": function () {
            var _0x459875 = _0x4ed5f4,
              _0x2ca5b7 = this;
            Object(_0x1da22c["s"])({
              "channelLimit": 0x1
            })["then"](function (_0x3b3078) {
              var _0x54d9a2 = _0x459875,
                _0x2fc2f2 = _0x3b3078 && void 0x0 !== _0x3b3078["data"] ? _0x3b3078["data"] : _0x3b3078;
              _0x2fc2f2 && 0x0 === _0x2fc2f2["code"] && _0x2fc2f2["result"] && (_0x2ca5b7["gbServerStatus"]["lastError"] = _0x2fc2f2["result"]["lastError"] || "");
            })["catch"](function () {});
          },
          "GetSystemGB28181Server": function () {
            var _0x3cda23 = _0x4ed5f4,
              _0x418134 = this;
            this["messageShowLoad"] = !0x0, Object(_0x1da22c["q"])()["then"](function (_0x1a412b) {
              var _0x584e48 = _0x3cda23;
              if (_0x418134["messageShowLoad"] = !0x1, _0x1a412b && _0x1a412b["data"] && 0x0 === _0x1a412b["data"]["code"] && _0x1a412b["data"]["result"]) {
                var _0x1d6f42 = _0x1a412b["data"]["result"],
                  _0x3f86b7 = _0x418134["gb28181Server"];
                _0x3f86b7["enable"] = !0x0 === _0x1d6f42["enable"], _0x3f86b7["sipIp"] = _0x1d6f42["sipIp"] || "0.0.0.0", _0x3f86b7["sipPort"] = _0x1d6f42["sipPort"] || 0x13c4, _0x3f86b7["serverId"] = _0x1d6f42["serverId"] || "", _0x3f86b7["realm"] = _0x1d6f42["realm"] || "", _0x3f86b7["username"] = _0x1d6f42["username"] || "", _0x3f86b7["password"] = _0x1d6f42["password"] || "", _0x3f86b7["mediaIp"] = _0x1d6f42["mediaIp"] || "", _0x3f86b7["mediaPortStart"] = _0x1d6f42["mediaPortStart"] || 0xe358, _0x3f86b7["mediaPortEnd"] = _0x1d6f42["mediaPortEnd"] || 0xe740, _0x3f86b7["inviteMode"] = _0x1d6f42["inviteMode"] || "ondemand", _0x3f86b7["registerExpire"] = _0x1d6f42["registerExpire"] || 0xe10, _0x3f86b7["keepaliveFactor"] = _0x1d6f42["keepaliveFactor"] || 0x3, _0x3f86b7["recordEnable"] = !0x0 === _0x1d6f42["recordEnable"], _0x3f86b7["recordPath"] = _0x1d6f42["recordPath"] || "./record", _0x3f86b7["httpFlvPrefix"] = _0x1d6f42["httpFlvPrefix"] || "/gb28181/hdl/", _0x3f86b7["sipTransport"] = _0x1d6f42["sipTransport"] || "both", _0x3f86b7["sipVersion"] = _0x1d6f42["sipVersion"] || "auto", _0x3f86b7["replayGuard"] = !0x1 !== _0x1d6f42["replayGuard"], _0x418134["allowIpsText"] = Array["isArray"](_0x1d6f42["allowIps"]) ? _0x1d6f42["allowIps"]["join"](", ") : "", _0x3f86b7["mediaTransport"] = _0x1d6f42["mediaTransport"] || "AUTO", _0x3f86b7["audioEnable"] = !0x1 !== _0x1d6f42["audioEnable"], _0x3f86b7["gopCache"] = !0x1 !== _0x1d6f42["gopCache"], _0x3f86b7["wsEnable"] = !0x0 === _0x1d6f42["wsEnable"], _0x3f86b7["hlosEnable"] = !0x0 === _0x1d6f42["hlosEnable"], _0x3f86b7["rtmpEnable"] = !0x0 === _0x1d6f42["rtmpEnable"], _0x3f86b7["webrtcEnable"] = !0x0 === _0x1d6f42["webrtcEnable"], _0x3f86b7["rtmpListenAddr"] = _0x1d6f42["rtmpListenAddr"] || "", _0x3f86b7["playTokenTTL"] = _0x1d6f42["playTokenTTL"] || 0x0, _0x3f86b7["playTokenSecret"] = _0x1d6f42["playTokenSecret"] || "", _0x3f86b7["persistPath"] = _0x1d6f42["persistPath"] || "./conf/gb28181Server.persist.json", _0x3f86b7["traceEnable"] = !0x0 === _0x1d6f42["traceEnable"], _0x3f86b7["recordPlan"] = !0x0 === _0x1d6f42["recordPlan"], _0x3f86b7["recordRetainDay"] = _0x1d6f42["recordRetainDay"] || 0x7, _0x3f86b7["controlAckWait"] = _0x1d6f42["controlAckWait"] || 0x5;
                var _0x1e28a4 = _0x1d6f42["cascade"] || {};
                _0x3f86b7["cascade"] = {
                  "enable": !0x0 === _0x1e28a4["enable"],
                  "name": _0x1e28a4["name"] || "",
                  "manufacturer": _0x1e28a4["manufacturer"] || "",
                  "parentId": _0x1e28a4["parentId"] || "",
                  "parentIp": _0x1e28a4["parentIp"] || "",
                  "parentPort": _0x1e28a4["parentPort"] || 0x13c4,
                  "serverId": _0x1e28a4["serverId"] || "",
                  "realm": _0x1e28a4["realm"] || "",
                  "username": _0x1e28a4["username"] || "",
                  "password": _0x1e28a4["password"] || "",
                  "catalogCycle": _0x1e28a4["catalogCycle"] || 0x3c
                };
              } else _0x1a412b && _0x1a412b["data"] && _0x1a412b["data"]["result"] && _0x418134["$message"]["error"](String(_0x1a412b["data"]["result"]), 0x5);
            })["catch"](function (_0x1d0b26) {
              var _0x582174 = _0x3cda23;
              _0x418134["messageShowLoad"] = !0x1, _0x418134["$message"]["error"](_0x418134["$t"]("loginPage.serverError"), 0x3);
            });
          },
          "SaveSystemGB28181Server": function () {
            var _0xb0c181 = _0x4ed5f4,
              _0x400aa7 = this,
              _0x1cc9b7 = _0x400aa7["gb28181Server"],
              _0x4a3189 = _0x1cc9b7["cascade"];
            if (_0x4a3189["enable"]) {
              var _0x242d8f = function (_0x305eaf, _0x3f262b) {
                var _0x4c6eb4 = _0xb0c181;
                return new RegExp("^\\d{" + _0x3f262b + "}$")["test"](_0x305eaf || "");
              };
              if (!(_0x242d8f(_0x4a3189["parentId"], 0x14) && _0x242d8f(_0x4a3189["serverId"], 0x14) && _0x242d8f(_0x4a3189["realm"], 0xa) && _0x4a3189["parentIp"])) return void _0x400aa7["$message"]["error"](_0x400aa7["$t"]("SystemParams.GB28181Server.CascadeInvalid"), 0x5);
            }
            var _0x39956f = {
              "enable": _0x1cc9b7["enable"],
              "sipIp": _0x1cc9b7["sipIp"],
              "sipPort": parseInt(_0x1cc9b7["sipPort"]),
              "serverId": _0x1cc9b7["serverId"],
              "realm": _0x1cc9b7["realm"],
              "username": _0x1cc9b7["username"],
              "password": _0x1cc9b7["password"],
              "mediaIp": _0x1cc9b7["mediaIp"],
              "mediaPortStart": parseInt(_0x1cc9b7["mediaPortStart"]),
              "mediaPortEnd": parseInt(_0x1cc9b7["mediaPortEnd"]),
              "inviteMode": _0x1cc9b7["inviteMode"],
              "registerExpire": parseInt(_0x1cc9b7["registerExpire"]),
              "keepaliveFactor": parseInt(_0x1cc9b7["keepaliveFactor"]),
              "recordEnable": _0x1cc9b7["recordEnable"],
              "recordPath": _0x1cc9b7["recordPath"],
              "httpFlvPrefix": _0x1cc9b7["httpFlvPrefix"],
              "sipTransport": _0x1cc9b7["sipTransport"],
              "sipVersion": _0x1cc9b7["sipVersion"],
              "replayGuard": _0x1cc9b7["replayGuard"],
              "allowIps": (_0x400aa7["allowIpsText"] || "")["split"](/[,，\s]+/)["filter"](Boolean),
              "mediaTransport": _0x1cc9b7["mediaTransport"],
              "audioEnable": _0x1cc9b7["audioEnable"],
              "gopCache": _0x1cc9b7["gopCache"],
              "wsEnable": _0x1cc9b7["wsEnable"],
              "hlosEnable": _0x1cc9b7["hlosEnable"],
              "rtmpEnable": _0x1cc9b7["rtmpEnable"],
              "webrtcEnable": _0x1cc9b7["webrtcEnable"],
              "rtmpListenAddr": _0x1cc9b7["rtmpListenAddr"],
              "playTokenTTL": parseInt(_0x1cc9b7["playTokenTTL"]) || 0x0,
              "playTokenSecret": _0x1cc9b7["playTokenSecret"],
              "persistPath": _0x1cc9b7["persistPath"],
              "traceEnable": _0x1cc9b7["traceEnable"],
              "recordPlan": _0x1cc9b7["recordPlan"],
              "recordRetainDay": parseInt(_0x1cc9b7["recordRetainDay"]) || 0x7,
              "controlAckWait": parseInt(_0x1cc9b7["controlAckWait"]) || 0x5,
              "cascade": {
                "enable": _0x4a3189["enable"],
                "name": _0x4a3189["name"] || "",
                "manufacturer": _0x4a3189["manufacturer"] || "",
                "parentId": _0x4a3189["parentId"],
                "parentIp": _0x4a3189["parentIp"],
                "parentPort": parseInt(_0x4a3189["parentPort"]),
                "serverId": _0x4a3189["serverId"],
                "realm": _0x4a3189["realm"],
                "username": _0x4a3189["username"],
                "password": _0x4a3189["password"],
                "catalogCycle": parseInt(_0x4a3189["catalogCycle"])
              }
            };
            this["messageShowLoad"] = !0x0, Object(_0x1da22c["N"])(_0x39956f)["then"](function (_0x33025c) {
              var _0x1d0de = _0xb0c181;
              if (_0x400aa7["messageShowLoad"] = !0x1, _0x33025c && _0x33025c["data"] && 0x0 === _0x33025c["data"]["code"]) _0x400aa7["$message"]["success"](_0x400aa7["$t"]("NetWork.SystemNetwork.SaveSuccess"), 0x3), _0x400aa7["loadGB28181ServerStatus"]();else {
                var _0x3c8c05 = _0x33025c && _0x33025c["data"] && _0x33025c["data"]["result"] ? _0x33025c["data"]["result"] : "";
                _0x400aa7["$message"]["error"](_0x3c8c05 || _0x400aa7["$t"]("NetWork.SystemNetwork.SaveFailed"), 0x5);
              }
            })["catch"](function (_0x538762) {
              var _0x2bc686 = _0xb0c181;
              _0x400aa7["messageShowLoad"] = !0x1, _0x400aa7["$message"]["error"](_0x400aa7["$t"]("loginPage.serverError"), 0x3);
            });
          }
        }
      },
      _0x4eb6b7 = (_0x1122f1("5eb7"), _0x1122f1("2877")),
      _0x36d55d = Object(_0x4eb6b7["a"])(_0x3e7e79, function () {
        var _0x9a5898 = _0x4ed5f4,
          _0x4b5f80 = this,
          _0x41acc9 = _0x4b5f80["_self"]["_c"];
        return _0x41acc9("a-card", [_0x41acc9("a-spin", {
          "attrs": {
            "spinning": _0x4b5f80["messageShowLoad"]
          }
        }, [_0x41acc9("a-tabs", {
          "attrs": {
            "default-active-key": "basic",
            "size": "large"
          }
        }, [_0x41acc9("a-tab-pane", {
          "key": "basic"
        }, [_0x41acc9("span", {
          "attrs": {
            "slot": "tab"
          },
          "slot": "tab"
        }, [_0x4b5f80["_v"](_0x4b5f80["_s"](_0x4b5f80["$t"]("SystemParams.GB28181Server.TabBasic")))]), _0x41acc9("a-form", {
          "staticClass": "gb28181-form",
          "attrs": {
            "layout": "vertical"
          }
        }, [_0x41acc9("a-form-item", {
          "attrs": {
            "label-col": _0x4b5f80["labelCol"],
            "wrapper-col": _0x4b5f80["wrapperCol"],
            "label": _0x4b5f80["$t"]("SystemParams.GB28181Server.Enable")
          }
        }, [_0x41acc9("a-switch", {
          "attrs": {
            "checked-children": _0x4b5f80["$t"]("AlarmTips.WEBSpeech.Enable"),
            "un-checked-children": _0x4b5f80["$t"]("AlarmTips.WEBSpeech.Disable")
          },
          "model": {
            "value": _0x4b5f80["gb28181Server"]["enable"],
            "callback": function (_0xb0248c) {
              var _0x2d059b = _0x9a5898;
              _0x4b5f80["$set"](_0x4b5f80["gb28181Server"], "enable", _0xb0248c);
            },
            "expression": "gb28181Server.enable"
          }
        })], 0x1), _0x41acc9("a-form-item", {
          "attrs": {
            "label-col": _0x4b5f80["labelCol"],
            "wrapper-col": _0x4b5f80["wrapperCol"],
            "label": _0x4b5f80["$t"]("SystemParams.GB28181Server.EnableTip")
          }
        }, [_0x41acc9("span", {
          "staticStyle": {
            "color": "#999"
          }
        }, [_0x4b5f80["_v"](_0x4b5f80["_s"](_0x4b5f80["$t"]("SystemParams.GB28181Server.EnableTipDesc")))])]), _0x41acc9("a-form-item", {
          "attrs": {
            "label-col": _0x4b5f80["labelCol"],
            "wrapper-col": _0x4b5f80["wrapperCol"],
            "label": _0x4b5f80["$t"]("SystemParams.GB28181Server.SIPIP")
          }
        }, [_0x41acc9("a-input", {
          "model": {
            "value": _0x4b5f80["gb28181Server"]["sipIp"],
            "callback": function (_0x345e13) {
              var _0x39af36 = _0x9a5898;
              _0x4b5f80["$set"](_0x4b5f80["gb28181Server"], "sipIp", _0x345e13);
            },
            "expression": "gb28181Server.sipIp"
          }
        })], 0x1), _0x41acc9("a-form-item", {
          "attrs": {
            "label-col": _0x4b5f80["labelCol"],
            "wrapper-col": _0x4b5f80["wrapperCol"],
            "label": _0x4b5f80["$t"]("SystemParams.GB28181Server.SIPPort")
          }
        }, [_0x41acc9("a-input-number", {
          "staticStyle": {
            "width": "100%"
          },
          "attrs": {
            "min": 0x1,
            "max": 0xffff
          },
          "model": {
            "value": _0x4b5f80["gb28181Server"]["sipPort"],
            "callback": function (_0x42303f) {
              var _0x481525 = _0x9a5898;
              _0x4b5f80["$set"](_0x4b5f80["gb28181Server"], "sipPort", _0x42303f);
            },
            "expression": "gb28181Server.sipPort"
          }
        })], 0x1), _0x41acc9("a-form-item", {
          "attrs": {
            "label-col": _0x4b5f80["labelCol"],
            "wrapper-col": _0x4b5f80["wrapperCol"],
            "label": _0x4b5f80["$t"]("SystemParams.GB28181Server.ServerID")
          }
        }, [_0x41acc9("a-input", {
          "attrs": {
            "placeholder": _0x4b5f80["$t"]("SystemParams.GB28181Server.ServerIDTip")
          },
          "model": {
            "value": _0x4b5f80["gb28181Server"]["serverId"],
            "callback": function (_0x1ef51d) {
              var _0x41390d = _0x9a5898;
              _0x4b5f80["$set"](_0x4b5f80["gb28181Server"], "serverId", _0x1ef51d);
            },
            "expression": "gb28181Server.serverId"
          }
        })], 0x1), _0x41acc9("a-form-item", {
          "attrs": {
            "label-col": _0x4b5f80["labelCol"],
            "wrapper-col": _0x4b5f80["wrapperCol"],
            "label": _0x4b5f80["$t"]("SystemParams.GB28181Server.Realm")
          }
        }, [_0x41acc9("a-input", {
          "attrs": {
            "placeholder": _0x4b5f80["$t"]("SystemParams.GB28181Server.RealmTip")
          },
          "model": {
            "value": _0x4b5f80["gb28181Server"]["realm"],
            "callback": function (_0x1bf1d2) {
              var _0x1005bc = _0x9a5898;
              _0x4b5f80["$set"](_0x4b5f80["gb28181Server"], "realm", _0x1bf1d2);
            },
            "expression": "gb28181Server.realm"
          }
        })], 0x1), _0x41acc9("a-form-item", {
          "attrs": {
            "label-col": _0x4b5f80["labelCol"],
            "wrapper-col": _0x4b5f80["wrapperCol"],
            "label": _0x4b5f80["$t"]("SystemParams.GB28181Server.UserName")
          }
        }, [_0x41acc9("a-input", {
          "model": {
            "value": _0x4b5f80["gb28181Server"]["username"],
            "callback": function (_0x230008) {
              var _0x157515 = _0x9a5898;
              _0x4b5f80["$set"](_0x4b5f80["gb28181Server"], "username", _0x230008);
            },
            "expression": "gb28181Server.username"
          }
        })], 0x1), _0x41acc9("a-form-item", {
          "attrs": {
            "label-col": _0x4b5f80["labelCol"],
            "wrapper-col": _0x4b5f80["wrapperCol"],
            "label": _0x4b5f80["$t"]("SystemParams.GB28181Server.Password")
          }
        }, [_0x41acc9("a-input", {
          "attrs": {
            "type": "password"
          },
          "model": {
            "value": _0x4b5f80["gb28181Server"]["password"],
            "callback": function (_0x59faf9) {
              var _0x3a772c = _0x9a5898;
              _0x4b5f80["$set"](_0x4b5f80["gb28181Server"], "password", _0x59faf9);
            },
            "expression": "gb28181Server.password"
          }
        })], 0x1), _0x41acc9("a-form-item", {
          "attrs": {
            "label-col": _0x4b5f80["labelCol"],
            "wrapper-col": _0x4b5f80["wrapperCol"],
            "label": _0x4b5f80["$t"]("SystemParams.GB28181Server.RegisterExpire")
          }
        }, [_0x41acc9("a-input-number", {
          "staticStyle": {
            "width": "100%"
          },
          "attrs": {
            "min": 0x3c
          },
          "model": {
            "value": _0x4b5f80["gb28181Server"]["registerExpire"],
            "callback": function (_0x25504e) {
              var _0x4417fb = _0x9a5898;
              _0x4b5f80["$set"](_0x4b5f80["gb28181Server"], "registerExpire", _0x25504e);
            },
            "expression": "gb28181Server.registerExpire"
          }
        })], 0x1), _0x41acc9("a-form-item", {
          "attrs": {
            "label-col": _0x4b5f80["labelCol"],
            "wrapper-col": _0x4b5f80["wrapperCol"],
            "label": _0x4b5f80["$t"]("SystemParams.GB28181Server.KeepaliveFactor")
          }
        }, [_0x41acc9("a-input-number", {
          "staticStyle": {
            "width": "100%"
          },
          "attrs": {
            "min": 0x1,
            "max": 0xa
          },
          "model": {
            "value": _0x4b5f80["gb28181Server"]["keepaliveFactor"],
            "callback": function (_0x1e68a0) {
              _0x4b5f80["$set"](_0x4b5f80["gb28181Server"], "keepaliveFactor", _0x1e68a0);
            },
            "expression": "gb28181Server.keepaliveFactor"
          }
        })], 0x1)], 0x1)], 0x1), _0x41acc9("a-tab-pane", {
          "key": "media"
        }, [_0x41acc9("span", {
          "attrs": {
            "slot": "tab"
          },
          "slot": "tab"
        }, [_0x4b5f80["_v"](_0x4b5f80["_s"](_0x4b5f80["$t"]("SystemParams.GB28181Server.TabMedia")))]), _0x41acc9("a-form", {
          "staticClass": "gb28181-form",
          "attrs": {
            "layout": "vertical"
          }
        }, [_0x41acc9("a-form-item", {
          "attrs": {
            "label-col": _0x4b5f80["labelCol"],
            "wrapper-col": _0x4b5f80["wrapperCol"],
            "label": _0x4b5f80["$t"]("SystemParams.GB28181Server.MediaIP")
          }
        }, [_0x41acc9("a-input", {
          "attrs": {
            "placeholder": _0x4b5f80["$t"]("SystemParams.GB28181Server.MediaIPTip")
          },
          "model": {
            "value": _0x4b5f80["gb28181Server"]["mediaIp"],
            "callback": function (_0x33f26f) {
              var _0x379f8b = _0x9a5898;
              _0x4b5f80["$set"](_0x4b5f80["gb28181Server"], "mediaIp", _0x33f26f);
            },
            "expression": "gb28181Server.mediaIp"
          }
        })], 0x1), _0x41acc9("a-form-item", {
          "attrs": {
            "label-col": _0x4b5f80["labelCol"],
            "wrapper-col": _0x4b5f80["wrapperCol"],
            "label": _0x4b5f80["$t"]("SystemParams.GB28181Server.MediaPortRange")
          }
        }, [_0x41acc9("a-row", {
          "attrs": {
            "gutter": 0x8
          }
        }, [_0x41acc9("a-col", {
          "attrs": {
            "span": 0xb
          }
        }, [_0x41acc9("a-input-number", {
          "staticStyle": {
            "width": "100%"
          },
          "attrs": {
            "min": 0x1,
            "max": 0xffff
          },
          "model": {
            "value": _0x4b5f80["gb28181Server"]["mediaPortStart"],
            "callback": function (_0x21f55f) {
              var _0x216916 = _0x9a5898;
              _0x4b5f80["$set"](_0x4b5f80["gb28181Server"], "mediaPortStart", _0x21f55f);
            },
            "expression": "gb28181Server.mediaPortStart"
          }
        })], 0x1), _0x41acc9("a-col", {
          "staticStyle": {
            "text-align": "center"
          },
          "attrs": {
            "span": 0x2
          }
        }, [_0x4b5f80["_v"]("~")]), _0x41acc9("a-col", {
          "attrs": {
            "span": 0xb
          }
        }, [_0x41acc9("a-input-number", {
          "staticStyle": {
            "width": "100%"
          },
          "attrs": {
            "min": 0x1,
            "max": 0xffff
          },
          "model": {
            "value": _0x4b5f80["gb28181Server"]["mediaPortEnd"],
            "callback": function (_0x20fb3e) {
              var _0x4d7845 = _0x9a5898;
              _0x4b5f80["$set"](_0x4b5f80["gb28181Server"], "mediaPortEnd", _0x20fb3e);
            },
            "expression": "gb28181Server.mediaPortEnd"
          }
        })], 0x1)], 0x1)], 0x1), _0x41acc9("a-form-item", {
          "attrs": {
            "label-col": _0x4b5f80["labelCol"],
            "wrapper-col": _0x4b5f80["wrapperCol"],
            "label": _0x4b5f80["$t"]("SystemParams.GB28181Server.InviteMode")
          }
        }, [_0x41acc9("a-select", {
          "model": {
            "value": _0x4b5f80["gb28181Server"]["inviteMode"],
            "callback": function (_0x23c16b) {
              var _0xa107e1 = _0x9a5898;
              _0x4b5f80["$set"](_0x4b5f80["gb28181Server"], "inviteMode", _0x23c16b);
            },
            "expression": "gb28181Server.inviteMode"
          }
        }, [_0x41acc9("a-select-option", {
          "attrs": {
            "value": "ondemand"
          }
        }, [_0x4b5f80["_v"](_0x4b5f80["_s"](_0x4b5f80["$t"]("SystemParams.GB28181Server.InviteOnDemand")))]), _0x41acc9("a-select-option", {
          "attrs": {
            "value": "auto"
          }
        }, [_0x4b5f80["_v"](_0x4b5f80["_s"](_0x4b5f80["$t"]("SystemParams.GB28181Server.InviteAuto")))])], 0x1)], 0x1), _0x41acc9("a-form-item", {
          "attrs": {
            "label-col": _0x4b5f80["labelCol"],
            "wrapper-col": _0x4b5f80["wrapperCol"],
            "label": _0x4b5f80["$t"]("SystemParams.GB28181Server.HTTPFLVPrefix")
          }
        }, [_0x41acc9("a-input", {
          "model": {
            "value": _0x4b5f80["gb28181Server"]["httpFlvPrefix"],
            "callback": function (_0x2734aa) {
              var _0xa6327e = _0x9a5898;
              _0x4b5f80["$set"](_0x4b5f80["gb28181Server"], "httpFlvPrefix", _0x2734aa);
            },
            "expression": "gb28181Server.httpFlvPrefix"
          }
        })], 0x1), _0x41acc9("a-form-item", {
          "attrs": {
            "label-col": _0x4b5f80["labelCol"],
            "wrapper-col": _0x4b5f80["wrapperCol"],
            "label": _0x4b5f80["$t"]("SystemParams.GB28181Server.RecordEnable")
          }
        }, [_0x41acc9("a-switch", {
          "model": {
            "value": _0x4b5f80["gb28181Server"]["recordEnable"],
            "callback": function (_0x83c0fb) {
              var _0x580e7f = _0x9a5898;
              _0x4b5f80["$set"](_0x4b5f80["gb28181Server"], "recordEnable", _0x83c0fb);
            },
            "expression": "gb28181Server.recordEnable"
          }
        })], 0x1), _0x41acc9("a-form-item", {
          "attrs": {
            "label-col": _0x4b5f80["labelCol"],
            "wrapper-col": _0x4b5f80["wrapperCol"],
            "label": _0x4b5f80["$t"]("SystemParams.GB28181Server.RecordPath")
          }
        }, [_0x41acc9("a-input", {
          "model": {
            "value": _0x4b5f80["gb28181Server"]["recordPath"],
            "callback": function (_0x55f51a) {
              var _0x4c5607 = _0x9a5898;
              _0x4b5f80["$set"](_0x4b5f80["gb28181Server"], "recordPath", _0x55f51a);
            },
            "expression": "gb28181Server.recordPath"
          }
        })], 0x1)], 0x1)], 0x1), _0x41acc9("a-tab-pane", {
          "key": "compat"
        }, [_0x41acc9("span", {
          "attrs": {
            "slot": "tab"
          },
          "slot": "tab"
        }, [_0x4b5f80["_v"](_0x4b5f80["_s"](_0x4b5f80["$t"]("SystemParams.GB28181Server.TabCompat")))]), _0x41acc9("a-form", {
          "staticClass": "gb28181-form",
          "attrs": {
            "layout": "vertical"
          }
        }, [_0x41acc9("a-form-item", {
          "attrs": {
            "label-col": _0x4b5f80["labelCol"],
            "wrapper-col": _0x4b5f80["wrapperCol"],
            "label": _0x4b5f80["$t"]("SystemParams.GB28181Server.SIPTransport")
          }
        }, [_0x41acc9("a-select", {
          "model": {
            "value": _0x4b5f80["gb28181Server"]["sipTransport"],
            "callback": function (_0x2fd7f2) {
              var _0x886089 = _0x9a5898;
              _0x4b5f80["$set"](_0x4b5f80["gb28181Server"], "sipTransport", _0x2fd7f2);
            },
            "expression": "gb28181Server.sipTransport"
          }
        }, [_0x41acc9("a-select-option", {
          "attrs": {
            "value": "both"
          }
        }, [_0x4b5f80["_v"]("UDP + TCP")]), _0x41acc9("a-select-option", {
          "attrs": {
            "value": "udp"
          }
        }, [_0x4b5f80["_v"]("UDP")]), _0x41acc9("a-select-option", {
          "attrs": {
            "value": "tcp"
          }
        }, [_0x4b5f80["_v"]("TCP")])], 0x1)], 0x1), _0x41acc9("a-form-item", {
          "attrs": {
            "label-col": _0x4b5f80["labelCol"],
            "wrapper-col": _0x4b5f80["wrapperCol"],
            "label": _0x4b5f80["$t"]("SystemParams.GB28181Server.SIPVersion")
          }
        }, [_0x41acc9("a-select", {
          "model": {
            "value": _0x4b5f80["gb28181Server"]["sipVersion"],
            "callback": function (_0x3981f8) {
              var _0x53540a = _0x9a5898;
              _0x4b5f80["$set"](_0x4b5f80["gb28181Server"], "sipVersion", _0x3981f8);
            },
            "expression": "gb28181Server.sipVersion"
          }
        }, [_0x41acc9("a-select-option", {
          "attrs": {
            "value": "auto"
          }
        }, [_0x4b5f80["_v"]("Auto")]), _0x41acc9("a-select-option", {
          "attrs": {
            "value": "2016"
          }
        }, [_0x4b5f80["_v"]("GB/T 28181-2016")]), _0x41acc9("a-select-option", {
          "attrs": {
            "value": "2022"
          }
        }, [_0x4b5f80["_v"]("GB/T 28181-2022")])], 0x1)], 0x1), _0x41acc9("a-form-item", {
          "attrs": {
            "label-col": _0x4b5f80["labelCol"],
            "wrapper-col": _0x4b5f80["wrapperCol"],
            "label": _0x4b5f80["$t"]("SystemParams.GB28181Server.ReplayGuard")
          }
        }, [_0x41acc9("a-switch", {
          "model": {
            "value": _0x4b5f80["gb28181Server"]["replayGuard"],
            "callback": function (_0x624e67) {
              var _0x49f68c = _0x9a5898;
              _0x4b5f80["$set"](_0x4b5f80["gb28181Server"], "replayGuard", _0x624e67);
            },
            "expression": "gb28181Server.replayGuard"
          }
        })], 0x1), _0x41acc9("a-form-item", {
          "attrs": {
            "label-col": _0x4b5f80["labelCol"],
            "wrapper-col": _0x4b5f80["wrapperCol"],
            "label": _0x4b5f80["$t"]("SystemParams.GB28181Server.AllowIPs")
          }
        }, [_0x41acc9("a-input", {
          "attrs": {
            "placeholder": _0x4b5f80["$t"]("SystemParams.GB28181Server.AllowIPsTip")
          },
          "model": {
            "value": _0x4b5f80["allowIpsText"],
            "callback": function (_0x12d8fd) {
              _0x4b5f80["allowIpsText"] = _0x12d8fd;
            },
            "expression": "allowIpsText"
          }
        })], 0x1), _0x41acc9("a-form-item", {
          "attrs": {
            "label-col": _0x4b5f80["labelCol"],
            "wrapper-col": _0x4b5f80["wrapperCol"],
            "label": _0x4b5f80["$t"]("SystemParams.GB28181Server.MediaTransport")
          }
        }, [_0x41acc9("a-select", {
          "model": {
            "value": _0x4b5f80["gb28181Server"]["mediaTransport"],
            "callback": function (_0x4c1c99) {
              var _0x14e085 = _0x9a5898;
              _0x4b5f80["$set"](_0x4b5f80["gb28181Server"], "mediaTransport", _0x4c1c99);
            },
            "expression": "gb28181Server.mediaTransport"
          }
        }, [_0x41acc9("a-select-option", {
          "attrs": {
            "value": "AUTO"
          }
        }, [_0x4b5f80["_v"]("AUTO")]), _0x41acc9("a-select-option", {
          "attrs": {
            "value": "UDP"
          }
        }, [_0x4b5f80["_v"]("UDP")]), _0x41acc9("a-select-option", {
          "attrs": {
            "value": "TCP-PASSIVE"
          }
        }, [_0x4b5f80["_v"]("TCP-PASSIVE")]), _0x41acc9("a-select-option", {
          "attrs": {
            "value": "TCP-ACTIVE"
          }
        }, [_0x4b5f80["_v"]("TCP-ACTIVE")])], 0x1)], 0x1), _0x41acc9("a-form-item", {
          "attrs": {
            "label-col": _0x4b5f80["labelCol"],
            "wrapper-col": _0x4b5f80["wrapperCol"],
            "label": _0x4b5f80["$t"]("SystemParams.GB28181Server.AudioEnable")
          }
        }, [_0x41acc9("a-switch", {
          "model": {
            "value": _0x4b5f80["gb28181Server"]["audioEnable"],
            "callback": function (_0x5a2988) {
              var _0x1c73e7 = _0x9a5898;
              _0x4b5f80["$set"](_0x4b5f80["gb28181Server"], "audioEnable", _0x5a2988);
            },
            "expression": "gb28181Server.audioEnable"
          }
        })], 0x1), _0x41acc9("a-form-item", {
          "attrs": {
            "label-col": _0x4b5f80["labelCol"],
            "wrapper-col": _0x4b5f80["wrapperCol"],
            "label": _0x4b5f80["$t"]("SystemParams.GB28181Server.GOPCache")
          }
        }, [_0x41acc9("a-switch", {
          "model": {
            "value": _0x4b5f80["gb28181Server"]["gopCache"],
            "callback": function (_0x880d72) {
              var _0x507933 = _0x9a5898;
              _0x4b5f80["$set"](_0x4b5f80["gb28181Server"], "gopCache", _0x880d72);
            },
            "expression": "gb28181Server.gopCache"
          }
        })], 0x1)], 0x1)], 0x1), _0x41acc9("a-tab-pane", {
          "key": "outputs"
        }, [_0x41acc9("span", {
          "attrs": {
            "slot": "tab"
          },
          "slot": "tab"
        }, [_0x4b5f80["_v"](_0x4b5f80["_s"](_0x4b5f80["$t"]("SystemParams.GB28181Server.TabOutputs")))]), _0x41acc9("a-form", {
          "staticClass": "gb28181-form",
          "attrs": {
            "layout": "vertical"
          }
        }, [_0x41acc9("a-form-item", {
          "attrs": {
            "label-col": _0x4b5f80["labelCol"],
            "wrapper-col": _0x4b5f80["wrapperCol"],
            "label": _0x4b5f80["$t"]("SystemParams.GB28181Server.WSEnable")
          }
        }, [_0x41acc9("a-switch", {
          "model": {
            "value": _0x4b5f80["gb28181Server"]["wsEnable"],
            "callback": function (_0x39515d) {
              var _0x25b00d = _0x9a5898;
              _0x4b5f80["$set"](_0x4b5f80["gb28181Server"], "wsEnable", _0x39515d);
            },
            "expression": "gb28181Server.wsEnable"
          }
        })], 0x1), _0x41acc9("a-form-item", {
          "attrs": {
            "label-col": _0x4b5f80["labelCol"],
            "wrapper-col": _0x4b5f80["wrapperCol"],
            "label": _0x4b5f80["$t"]("SystemParams.GB28181Server.HLOSEnable")
          }
        }, [_0x41acc9("a-switch", {
          "model": {
            "value": _0x4b5f80["gb28181Server"]["hlosEnable"],
            "callback": function (_0x205809) {
              var _0x8670b = _0x9a5898;
              _0x4b5f80["$set"](_0x4b5f80["gb28181Server"], "hlosEnable", _0x205809);
            },
            "expression": "gb28181Server.hlosEnable"
          }
        })], 0x1), _0x41acc9("a-form-item", {
          "attrs": {
            "label-col": _0x4b5f80["labelCol"],
            "wrapper-col": _0x4b5f80["wrapperCol"],
            "label": _0x4b5f80["$t"]("SystemParams.GB28181Server.RTMPEnable")
          }
        }, [_0x41acc9("a-switch", {
          "model": {
            "value": _0x4b5f80["gb28181Server"]["rtmpEnable"],
            "callback": function (_0x319c10) {
              var _0x368d78 = _0x9a5898;
              _0x4b5f80["$set"](_0x4b5f80["gb28181Server"], "rtmpEnable", _0x319c10);
            },
            "expression": "gb28181Server.rtmpEnable"
          }
        })], 0x1), _0x41acc9("a-form-item", {
          "attrs": {
            "label-col": _0x4b5f80["labelCol"],
            "wrapper-col": _0x4b5f80["wrapperCol"],
            "label": _0x4b5f80["$t"]("SystemParams.GB28181Server.WebRTCEnable")
          }
        }, [_0x41acc9("a-switch", {
          "model": {
            "value": _0x4b5f80["gb28181Server"]["webrtcEnable"],
            "callback": function (_0x4cd8b8) {
              var _0x1eb451 = _0x9a5898;
              _0x4b5f80["$set"](_0x4b5f80["gb28181Server"], "webrtcEnable", _0x4cd8b8);
            },
            "expression": "gb28181Server.webrtcEnable"
          }
        })], 0x1), _0x41acc9("a-form-item", {
          "attrs": {
            "label-col": _0x4b5f80["labelCol"],
            "wrapper-col": _0x4b5f80["wrapperCol"],
            "label": _0x4b5f80["$t"]("SystemParams.GB28181Server.RTMPListenAddr")
          }
        }, [_0x41acc9("a-input", {
          "attrs": {
            "placeholder": ":1935"
          },
          "model": {
            "value": _0x4b5f80["gb28181Server"]["rtmpListenAddr"],
            "callback": function (_0x4938c3) {
              var _0x26da18 = _0x9a5898;
              _0x4b5f80["$set"](_0x4b5f80["gb28181Server"], "rtmpListenAddr", _0x4938c3);
            },
            "expression": "gb28181Server.rtmpListenAddr"
          }
        })], 0x1), _0x41acc9("a-divider", {
          "attrs": {
            "orientation": "left"
          }
        }, [_0x4b5f80["_v"](_0x4b5f80["_s"](_0x4b5f80["$t"]("SystemParams.GB28181Server.GroupToken")))]), _0x41acc9("a-form-item", {
          "attrs": {
            "label-col": _0x4b5f80["labelCol"],
            "wrapper-col": _0x4b5f80["wrapperCol"],
            "label": _0x4b5f80["$t"]("SystemParams.GB28181Server.PlayTokenTTL")
          }
        }, [_0x41acc9("a-input-number", {
          "staticStyle": {
            "width": "100%"
          },
          "attrs": {
            "min": 0x0
          },
          "model": {
            "value": _0x4b5f80["gb28181Server"]["playTokenTTL"],
            "callback": function (_0x2aa120) {
              var _0x23dd11 = _0x9a5898;
              _0x4b5f80["$set"](_0x4b5f80["gb28181Server"], "playTokenTTL", _0x2aa120);
            },
            "expression": "gb28181Server.playTokenTTL"
          }
        })], 0x1), _0x41acc9("a-form-item", {
          "attrs": {
            "label-col": _0x4b5f80["labelCol"],
            "wrapper-col": _0x4b5f80["wrapperCol"],
            "label": _0x4b5f80["$t"]("SystemParams.GB28181Server.PlayTokenSecret")
          }
        }, [_0x41acc9("a-input", {
          "attrs": {
            "type": "password"
          },
          "model": {
            "value": _0x4b5f80["gb28181Server"]["playTokenSecret"],
            "callback": function (_0x550143) {
              var _0x47ab3e = _0x9a5898;
              _0x4b5f80["$set"](_0x4b5f80["gb28181Server"], "playTokenSecret", _0x550143);
            },
            "expression": "gb28181Server.playTokenSecret"
          }
        })], 0x1)], 0x1)], 0x1), _0x41acc9("a-tab-pane", {
          "key": "ops"
        }, [_0x41acc9("span", {
          "attrs": {
            "slot": "tab"
          },
          "slot": "tab"
        }, [_0x4b5f80["_v"](_0x4b5f80["_s"](_0x4b5f80["$t"]("SystemParams.GB28181Server.TabOps")))]), _0x41acc9("a-form", {
          "staticClass": "gb28181-form",
          "attrs": {
            "layout": "vertical"
          }
        }, [_0x41acc9("a-form-item", {
          "attrs": {
            "label-col": _0x4b5f80["labelCol"],
            "wrapper-col": _0x4b5f80["wrapperCol"],
            "label": _0x4b5f80["$t"]("SystemParams.GB28181Server.PersistPath")
          }
        }, [_0x41acc9("a-input", {
          "model": {
            "value": _0x4b5f80["gb28181Server"]["persistPath"],
            "callback": function (_0x4c8e67) {
              var _0x612e4e = _0x9a5898;
              _0x4b5f80["$set"](_0x4b5f80["gb28181Server"], "persistPath", _0x4c8e67);
            },
            "expression": "gb28181Server.persistPath"
          }
        })], 0x1), _0x41acc9("a-form-item", {
          "attrs": {
            "label-col": _0x4b5f80["labelCol"],
            "wrapper-col": _0x4b5f80["wrapperCol"],
            "label": _0x4b5f80["$t"]("SystemParams.GB28181Server.TraceEnable")
          }
        }, [_0x41acc9("a-switch", {
          "model": {
            "value": _0x4b5f80["gb28181Server"]["traceEnable"],
            "callback": function (_0x547398) {
              var _0x117ffd = _0x9a5898;
              _0x4b5f80["$set"](_0x4b5f80["gb28181Server"], "traceEnable", _0x547398);
            },
            "expression": "gb28181Server.traceEnable"
          }
        })], 0x1), _0x41acc9("a-form-item", {
          "attrs": {
            "label-col": _0x4b5f80["labelCol"],
            "wrapper-col": _0x4b5f80["wrapperCol"],
            "label": _0x4b5f80["$t"]("SystemParams.GB28181Server.RecordPlan")
          }
        }, [_0x41acc9("a-switch", {
          "model": {
            "value": _0x4b5f80["gb28181Server"]["recordPlan"],
            "callback": function (_0x4ec329) {
              var _0x1df580 = _0x9a5898;
              _0x4b5f80["$set"](_0x4b5f80["gb28181Server"], "recordPlan", _0x4ec329);
            },
            "expression": "gb28181Server.recordPlan"
          }
        })], 0x1), _0x41acc9("a-form-item", {
          "attrs": {
            "label-col": _0x4b5f80["labelCol"],
            "wrapper-col": _0x4b5f80["wrapperCol"],
            "label": _0x4b5f80["$t"]("SystemParams.GB28181Server.RecordRetainDay")
          }
        }, [_0x41acc9("a-input-number", {
          "staticStyle": {
            "width": "100%"
          },
          "attrs": {
            "min": 0x1
          },
          "model": {
            "value": _0x4b5f80["gb28181Server"]["recordRetainDay"],
            "callback": function (_0x2179db) {
              var _0x3008d0 = _0x9a5898;
              _0x4b5f80["$set"](_0x4b5f80["gb28181Server"], "recordRetainDay", _0x2179db);
            },
            "expression": "gb28181Server.recordRetainDay"
          }
        })], 0x1), _0x41acc9("a-form-item", {
          "attrs": {
            "label-col": _0x4b5f80["labelCol"],
            "wrapper-col": _0x4b5f80["wrapperCol"],
            "label": _0x4b5f80["$t"]("SystemParams.GB28181Server.ControlAckWait")
          }
        }, [_0x41acc9("a-input-number", {
          "staticStyle": {
            "width": "100%"
          },
          "attrs": {
            "min": 0x1
          },
          "model": {
            "value": _0x4b5f80["gb28181Server"]["controlAckWait"],
            "callback": function (_0x36986f) {
              var _0x37f51f = _0x9a5898;
              _0x4b5f80["$set"](_0x4b5f80["gb28181Server"], "controlAckWait", _0x36986f);
            },
            "expression": "gb28181Server.controlAckWait"
          }
        })], 0x1)], 0x1)], 0x1), _0x41acc9("a-tab-pane", {
          "key": "cascade"
        }, [_0x41acc9("span", {
          "attrs": {
            "slot": "tab"
          },
          "slot": "tab"
        }, [_0x4b5f80["_v"](_0x4b5f80["_s"](_0x4b5f80["$t"]("SystemParams.GB28181Server.TabCascade")))]), _0x41acc9("a-form", {
          "staticClass": "gb28181-form",
          "attrs": {
            "layout": "vertical"
          }
        }, [_0x41acc9("a-form-item", {
          "attrs": {
            "label-col": _0x4b5f80["labelCol"],
            "wrapper-col": _0x4b5f80["wrapperCol"],
            "label": _0x4b5f80["$t"]("SystemParams.GB28181Server.CascadeEnable")
          }
        }, [_0x41acc9("a-switch", {
          "model": {
            "value": _0x4b5f80["gb28181Server"]["cascade"]["enable"],
            "callback": function (_0x12c45d) {
              var _0x5b6383 = _0x9a5898;
              _0x4b5f80["$set"](_0x4b5f80["gb28181Server"]["cascade"], "enable", _0x12c45d);
            },
            "expression": "gb28181Server.cascade.enable"
          }
        })], 0x1), _0x41acc9("a-form-item", {
          "attrs": {
            "label-col": _0x4b5f80["labelCol"],
            "wrapper-col": _0x4b5f80["wrapperCol"],
            "label": _0x4b5f80["$t"]("SystemParams.GB28181Server.CascadeName")
          }
        }, [_0x41acc9("a-input", {
          "attrs": {
            "placeholder": _0x4b5f80["$t"]("SystemParams.GB28181Server.CascadeNameTip")
          },
          "model": {
            "value": _0x4b5f80["gb28181Server"]["cascade"]["name"],
            "callback": function (_0xe796a4) {
              var _0x44fe13 = _0x9a5898;
              _0x4b5f80["$set"](_0x4b5f80["gb28181Server"]["cascade"], "name", _0xe796a4);
            },
            "expression": "gb28181Server.cascade.name"
          }
        })], 0x1), _0x41acc9("a-form-item", {
          "attrs": {
            "label-col": _0x4b5f80["labelCol"],
            "wrapper-col": _0x4b5f80["wrapperCol"],
            "label": _0x4b5f80["$t"]("SystemParams.GB28181Server.CascadeManufacturer")
          }
        }, [_0x41acc9("a-input", {
          "attrs": {
            "placeholder": _0x4b5f80["$t"]("SystemParams.GB28181Server.CascadeManufacturerTip")
          },
          "model": {
            "value": _0x4b5f80["gb28181Server"]["cascade"]["manufacturer"],
            "callback": function (_0x20444a) {
              var _0x43a470 = _0x9a5898;
              _0x4b5f80["$set"](_0x4b5f80["gb28181Server"]["cascade"], "manufacturer", _0x20444a);
            },
            "expression": "gb28181Server.cascade.manufacturer"
          }
        })], 0x1), _0x41acc9("a-form-item", {
          "attrs": {
            "label-col": _0x4b5f80["labelCol"],
            "wrapper-col": _0x4b5f80["wrapperCol"],
            "label": _0x4b5f80["$t"]("SystemParams.GB28181Server.ParentID")
          }
        }, [_0x41acc9("a-input", {
          "attrs": {
            "placeholder": _0x4b5f80["$t"]("SystemParams.GB28181Server.TwentyDigits")
          },
          "model": {
            "value": _0x4b5f80["gb28181Server"]["cascade"]["parentId"],
            "callback": function (_0x4fc540) {
              var _0x39f526 = _0x9a5898;
              _0x4b5f80["$set"](_0x4b5f80["gb28181Server"]["cascade"], "parentId", _0x4fc540);
            },
            "expression": "gb28181Server.cascade.parentId"
          }
        })], 0x1), _0x41acc9("a-form-item", {
          "attrs": {
            "label-col": _0x4b5f80["labelCol"],
            "wrapper-col": _0x4b5f80["wrapperCol"],
            "label": _0x4b5f80["$t"]("SystemParams.GB28181Server.ParentAddr")
          }
        }, [_0x41acc9("a-row", {
          "attrs": {
            "gutter": 0x8
          }
        }, [_0x41acc9("a-col", {
          "attrs": {
            "span": 0x10
          }
        }, [_0x41acc9("a-input", {
          "attrs": {
            "placeholder": _0x4b5f80["$t"]("SystemParams.GB28181Server.ParentIPTip")
          },
          "model": {
            "value": _0x4b5f80["gb28181Server"]["cascade"]["parentIp"],
            "callback": function (_0x2d3fb2) {
              var _0xc9a5e1 = _0x9a5898;
              _0x4b5f80["$set"](_0x4b5f80["gb28181Server"]["cascade"], "parentIp", _0x2d3fb2);
            },
            "expression": "gb28181Server.cascade.parentIp"
          }
        })], 0x1), _0x41acc9("a-col", {
          "attrs": {
            "span": 0x8
          }
        }, [_0x41acc9("a-input-number", {
          "staticStyle": {
            "width": "100%"
          },
          "attrs": {
            "min": 0x1,
            "max": 0xffff
          },
          "model": {
            "value": _0x4b5f80["gb28181Server"]["cascade"]["parentPort"],
            "callback": function (_0x3a7242) {
              var _0xd3b724 = _0x9a5898;
              _0x4b5f80["$set"](_0x4b5f80["gb28181Server"]["cascade"], "parentPort", _0x3a7242);
            },
            "expression": "gb28181Server.cascade.parentPort"
          }
        })], 0x1)], 0x1)], 0x1), _0x41acc9("a-form-item", {
          "attrs": {
            "label-col": _0x4b5f80["labelCol"],
            "wrapper-col": _0x4b5f80["wrapperCol"],
            "label": _0x4b5f80["$t"]("SystemParams.GB28181Server.CascadeServerID")
          }
        }, [_0x41acc9("a-input", {
          "attrs": {
            "placeholder": _0x4b5f80["$t"]("SystemParams.GB28181Server.TwentyDigits")
          },
          "model": {
            "value": _0x4b5f80["gb28181Server"]["cascade"]["serverId"],
            "callback": function (_0xffc86c) {
              var _0x3d7fb4 = _0x9a5898;
              _0x4b5f80["$set"](_0x4b5f80["gb28181Server"]["cascade"], "serverId", _0xffc86c);
            },
            "expression": "gb28181Server.cascade.serverId"
          }
        })], 0x1), _0x41acc9("a-form-item", {
          "attrs": {
            "label-col": _0x4b5f80["labelCol"],
            "wrapper-col": _0x4b5f80["wrapperCol"],
            "label": _0x4b5f80["$t"]("SystemParams.GB28181Server.CascadeRealm")
          }
        }, [_0x41acc9("a-input", {
          "attrs": {
            "placeholder": _0x4b5f80["$t"]("SystemParams.GB28181Server.TenDigits")
          },
          "model": {
            "value": _0x4b5f80["gb28181Server"]["cascade"]["realm"],
            "callback": function (_0x292ac1) {
              var _0x54a2c0 = _0x9a5898;
              _0x4b5f80["$set"](_0x4b5f80["gb28181Server"]["cascade"], "realm", _0x292ac1);
            },
            "expression": "gb28181Server.cascade.realm"
          }
        })], 0x1), _0x41acc9("a-form-item", {
          "attrs": {
            "label-col": _0x4b5f80["labelCol"],
            "wrapper-col": _0x4b5f80["wrapperCol"],
            "label": _0x4b5f80["$t"]("SystemParams.GB28181Server.CascadeUserName")
          }
        }, [_0x41acc9("a-input", {
          "model": {
            "value": _0x4b5f80["gb28181Server"]["cascade"]["username"],
            "callback": function (_0x1eda5c) {
              var _0x1a68f6 = _0x9a5898;
              _0x4b5f80["$set"](_0x4b5f80["gb28181Server"]["cascade"], "username", _0x1eda5c);
            },
            "expression": "gb28181Server.cascade.username"
          }
        })], 0x1), _0x41acc9("a-form-item", {
          "attrs": {
            "label-col": _0x4b5f80["labelCol"],
            "wrapper-col": _0x4b5f80["wrapperCol"],
            "label": _0x4b5f80["$t"]("SystemParams.GB28181Server.CascadePassword")
          }
        }, [_0x41acc9("a-input", {
          "attrs": {
            "type": "password"
          },
          "model": {
            "value": _0x4b5f80["gb28181Server"]["cascade"]["password"],
            "callback": function (_0x5e8741) {
              var _0x263b3b = _0x9a5898;
              _0x4b5f80["$set"](_0x4b5f80["gb28181Server"]["cascade"], "password", _0x5e8741);
            },
            "expression": "gb28181Server.cascade.password"
          }
        })], 0x1), _0x41acc9("a-form-item", {
          "attrs": {
            "label-col": _0x4b5f80["labelCol"],
            "wrapper-col": _0x4b5f80["wrapperCol"],
            "label": _0x4b5f80["$t"]("SystemParams.GB28181Server.CatalogCycle")
          }
        }, [_0x41acc9("a-input-number", {
          "staticStyle": {
            "width": "100%"
          },
          "attrs": {
            "min": 0xa
          },
          "model": {
            "value": _0x4b5f80["gb28181Server"]["cascade"]["catalogCycle"],
            "callback": function (_0x37fb66) {
              var _0x166ad8 = _0x9a5898;
              _0x4b5f80["$set"](_0x4b5f80["gb28181Server"]["cascade"], "catalogCycle", _0x37fb66);
            },
            "expression": "gb28181Server.cascade.catalogCycle"
          }
        })], 0x1)], 0x1)], 0x1), _0x41acc9("a-tab-pane", {
          "key": "status"
        }, [_0x41acc9("span", {
          "attrs": {
            "slot": "tab"
          },
          "slot": "tab"
        }, [_0x4b5f80["_v"](_0x4b5f80["_s"](_0x4b5f80["$t"]("SystemParams.GB28181Server.TabStatus")))]), _0x41acc9("div", {
          "staticClass": "gb28181-form"
        }, [_0x41acc9("a-form", {
          "attrs": {
            "layout": "vertical"
          }
        }, [_0x41acc9("a-form-item", {
          "attrs": {
            "label-col": _0x4b5f80["labelCol"],
            "wrapper-col": {
              "span": 0x14
            },
            "label": _0x4b5f80["$t"]("SystemParams.GB28181Server.Status")
          }
        }, [_0x41acc9("a-tag", {
          "attrs": {
            "color": _0x4b5f80["gbServerStatus"]["running"] ? "green" : "red"
          }
        }, [_0x4b5f80["_v"](" " + _0x4b5f80["_s"](_0x4b5f80["gbServerStatus"]["running"] ? _0x4b5f80["$t"]("SystemParams.GB28181Server.Running") : _0x4b5f80["$t"]("SystemParams.GB28181Server.Stopped")) + " ")]), _0x41acc9("span", {
          "staticStyle": {
            "margin-left": "12px"
          }
        }, [_0x4b5f80["_v"](_0x4b5f80["_s"](_0x4b5f80["$t"]("SystemParams.GB28181Server.OnlineDevices")) + ": " + _0x4b5f80["_s"](_0x4b5f80["health"]["onlineDevices"] || 0x0) + " / " + _0x4b5f80["_s"](_0x4b5f80["health"]["totalDevices"] || 0x0))]), !_0x4b5f80["gbServerStatus"]["running"] && _0x4b5f80["gbServerStatus"]["lastError"] ? _0x41acc9("div", {
          "staticStyle": {
            "color": "#f5222d",
            "margin-top": "4px"
          }
        }, [_0x4b5f80["_v"](" " + _0x4b5f80["_s"](_0x4b5f80["$t"]("SystemParams.GB28181Server.StartError")) + ": " + _0x4b5f80["_s"](_0x4b5f80["gbServerStatus"]["lastError"]) + " ")]) : _0x4b5f80["_e"](), _0x41acc9("div", {
          "staticStyle": {
            "color": "#999",
            "margin-top": "4px"
          }
        }, [_0x4b5f80["_v"](" " + _0x4b5f80["_s"](_0x4b5f80["$t"]("SystemParams.GB28181Server.HealthSummary")) + ": " + _0x4b5f80["_s"](_0x4b5f80["health"]["sipAddr"] || "-") + " (" + _0x4b5f80["_s"](_0x4b5f80["health"]["sipProtocol"] || "-") + ") · " + _0x4b5f80["_s"](_0x4b5f80["$t"]("SystemParams.GB28181Server.ActiveSessions")) + ": " + _0x4b5f80["_s"](_0x4b5f80["health"]["activeSessions"] || 0x0) + " · " + _0x4b5f80["_s"](_0x4b5f80["$t"]("SystemParams.GB28181Server.Streams")) + ": " + _0x4b5f80["_s"]((_0x4b5f80["health"]["streams"] || [])["length"]) + " · " + _0x4b5f80["_s"](_0x4b5f80["$t"]("SystemParams.GB28181Server.CascadeStatus")) + ": " + _0x4b5f80["_s"](_0x4b5f80["cascadeState"]) + " ")]), _0x4b5f80["health"]["cascade"] && _0x4b5f80["health"]["cascade"]["lastError"] ? _0x41acc9("div", {
          "staticStyle": {
            "color": "#f5222d",
            "margin-top": "4px"
          }
        }, [_0x4b5f80["_v"](" " + _0x4b5f80["_s"](_0x4b5f80["$t"]("SystemParams.GB28181Server.CascadeError")) + ": " + _0x4b5f80["_s"](_0x4b5f80["health"]["cascade"]["lastError"]) + " ")]) : _0x4b5f80["_e"]()], 0x1)], 0x1), _0x41acc9("div", {
          "staticStyle": {
            "color": "#999",
            "margin-top": "8px"
          }
        }, [_0x4b5f80["_v"](_0x4b5f80["_s"](_0x4b5f80["$t"]("SystemParams.GB28181Server.StatusTip")))])], 0x1)])], 0x1), _0x41acc9("a-divider", {
          "staticStyle": {
            "margin": "12px 0"
          }
        }), _0x41acc9("div", {
          "staticClass": "gb28181-form",
          "staticStyle": {
            "padding-top": "0"
          }
        }, [_0x41acc9("a-button", {
          "attrs": {
            "type": "primary"
          },
          "on": {
            "click": _0x4b5f80["SaveSystemGB28181Server"]
          }
        }, [_0x4b5f80["_v"](" " + _0x4b5f80["_s"](_0x4b5f80["$t"]("AlarmTips.Save")) + " ")])], 0x1)], 0x1)], 0x1);
      }, [], !0x1, null, "51ca2487", null);
    _0x333654["default"] = _0x36d55d["exports"];
  },
  "5eb7": function (_0x219df7, _0x212a14, _0x1a257a) {
    'use strict';

    var _0x2af4f0 = a104_0x190299;
    _0x1a257a("e6be");
  },
  "e6be": function (_0x4b05fb, _0x4da178, _0x38d95c) {}
}]);