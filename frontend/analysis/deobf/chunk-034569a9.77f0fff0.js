var a4_0x4a44ad = function () {
    var _0x40da2b = !![];
    return function (_0x3bb6e8, _0x41a6a8) {
      var _0xc65104 = _0x40da2b ? function () {
        if (_0x41a6a8) {
          var _0x3f8110 = _0x41a6a8["apply"](_0x3bb6e8, arguments);
          return _0x41a6a8 = null, _0x3f8110;
        }
      } : function () {};
      return _0x40da2b = ![], _0xc65104;
    };
  }(),
  a4_0x46f87f = a4_0x4a44ad(this, function () {
    var _0x10c38a = a4_0x2d42,
      _0x230809;
    try {
      var _0x57520f = Function("return (function() " + "{}.constructor(\"return this\")( )" + ");");
      _0x230809 = _0x57520f();
    } catch (_0x10576b) {
      _0x230809 = window;
    }
    var _0x190aab = _0x230809["console"] = _0x230809["console"] || {},
      _0x93caa1 = ["log", "warn", "info", "error", "exception", "table", "trace"];
    for (var _0x2362de = 0x0; _0x2362de < _0x93caa1["length"]; _0x2362de++) {
      var _0xac389e = a4_0x4a44ad["constructor"]["prototype"]["bind"](a4_0x4a44ad),
        _0x256b72 = _0x93caa1[_0x2362de],
        _0x5c27e6 = _0x190aab[_0x256b72] || _0xac389e;
      _0xac389e["__proto__"] = a4_0x4a44ad["bind"](a4_0x4a44ad), _0xac389e["toString"] = _0x5c27e6["toString"]["bind"](_0x5c27e6), _0x190aab[_0x256b72] = _0xac389e;
    }
  });
a4_0x46f87f(), (window["webpackJsonp"] = window["webpackJsonp"] || [])["push"]([["chunk-034569a9"], {
  "028b": function (_0x25fda2, _0x5bcf3d, _0x177d8d) {
    'use strict';

    var _0x43ab53 = a4_0x21c439;
    var _0x34b5f3 = _0x177d8d("b85c"),
      _0x3a33a2 = _0x177d8d("5530"),
      _0x1394d4 = (_0x177d8d("99af"), _0x177d8d("c740"), _0x177d8d("fb6a"), _0x177d8d("b0c0"), _0x177d8d("7db0"), _0x177d8d("a15b"), _0x177d8d("14d9"), _0x177d8d("b64b"), _0x177d8d("d3b7"), _0x177d8d("0643"), _0x177d8d("fffc"), _0x177d8d("2b49")),
      _0x1a3d6a = _0x177d8d("301a"),
      _0x1466d9 = _0x177d8d("2f62"),
      _0x2be8fd = _0x177d8d("cf45"),
      _0x3c0df2 = _0x177d8d("3266"),
      _0x4a51a4 = _0x177d8d("4761"),
      _0xe004a0 = {
        "name": "ProjectHeader",
        "components": {
          "IMenu": _0x1a3d6a["a"],
          "HeaderAvatar": _0x1394d4["a"]
        },
        "props": ["collapsed", "menuData"],
        "i18n": _0x177d8d("89fe"),
        "data": function () {
          return {
            "searchActive": !0x1
          };
        },
        "created": function () {
          var _0xf117a3 = _0x43ab53,
            _0x42c7e9 = this,
            _0x31d6c7 = this["$createElement"],
            _0xa4c8f2 = this;
          this["_alarmCardAggregator"] = new _0x4a51a4["a"](this["$notification"]), this["$EventBus"]["$off"]("RealAlarm"), this["$EventBus"]["$on"]("RealAlarm", function (_0x514cfc) {
            var _0x30ed39 = _0xf117a3,
              _0x473955 = _0x514cfc,
              _0x2eb67b = "",
              _0x299e14 = "",
              _0x5b50ba = "",
              _0x302762 = "",
              _0x1a17a2 = _0xa4c8f2["formatDateTime"](_0x473955["HappenTime"]);
            if ("1" == _0x473955["Value"]) {
              _0x2eb67b = _0xa4c8f2["$t"]("monitor.Notification.MessageAlarmTitle");
              var _0x252519 = Object(_0x3c0df2["a"])(_0x473955["AlarmMessage"], _0xa4c8f2["$i18n"]["locale"]);
              _0x299e14 = _0x252519 === _0x473955["AlarmMessage"] ? _0x42c7e9["$t"](_0x473955["AlarmMessage"]) : _0x252519, _0x302762 = _0xa4c8f2["$t"]("alarm.Speech.tips");
            } else {
              _0x2eb67b = _0xa4c8f2["$t"]("monitor.Notification.MessageClearAlarmTitle");
              var _0x407f69 = Object(_0x3c0df2["a"])(_0x473955["AlarmClearMessage"], _0xa4c8f2["$i18n"]["locale"]);
              _0x299e14 = _0x407f69 === _0x473955["AlarmClearMessage"] ? _0x42c7e9["$t"](_0x473955["AlarmClearMessage"]) : _0x407f69;
            }
            "videoConnectStatusAlarm" == _0x473955["DataUuid"] && (_0x473955["AlarmLevel"] = 0x3, _0x473955["DataName"] = _0xa4c8f2["$t"]("monitor.Notification.public.videoDataName"), _0x299e14 = "1" == _0x473955["Value"] ? _0xa4c8f2["$t"]("monitor.Notification.public.videoOffline") : _0xa4c8f2["$t"]("monitor.Notification.public.videoOnline"));
            var _0x544bc7 = Object(_0x3c0df2["b"])(_0xa4c8f2["$t"](_0x473955["DataName"]), _0xa4c8f2["$i18n"]["locale"]);
            0x0 == _0x473955["AlarmLevel"] ? _0x5b50ba = _0xa4c8f2["$t"]("dataModel.alarm.Tips") : 0x1 == _0x473955["AlarmLevel"] ? _0x5b50ba = _0xa4c8f2["$t"]("dataModel.alarm.Minor") : 0x2 == _0x473955["AlarmLevel"] ? _0x5b50ba = _0xa4c8f2["$t"]("dataModel.alarm.Importance") : 0x3 == _0x473955["AlarmLevel"] ? _0x5b50ba = _0xa4c8f2["$t"]("dataModel.alarm.Urgency") : 0x4 == _0x473955["AlarmLevel"] && (_0x5b50ba = _0xa4c8f2["$t"]("dataModel.alarm.Deadly")), _0x302762 += _0xa4c8f2["$t"]("monitor.Notification.DeviceTitle"), _0x302762 += _0xa4c8f2["$t"](_0x473955["DeviceName"]), _0x302762 += _0xa4c8f2["$t"]("monitor.Notification.DataTitle"), _0x302762 += _0x544bc7, _0x302762 += _0xa4c8f2["$t"]("dataModel.AlarmLevel"), _0x302762 += _0x5b50ba, _0x302762 += _0xa4c8f2["$t"]("monitor.Notification.HappenTime"), _0x302762 += _0x1a17a2, _0x302762 += _0xa4c8f2["$t"]("monitor.Notification.Message"), _0x302762 += _0x299e14;
            var _0x41957b = localStorage["getItem"]("AlarmWindow");
            if ("null" == _0x41957b || null == _0x41957b || "" == _0x41957b ? ((_0x41957b = {})["enable"] = !0x0, _0x41957b["isClose"] = !0x0) : _0x41957b = JSON["parse"](_0x41957b), _0x41957b["enable"]) {
              var _0x431115 = !0x1;
              void 0x0 !== _0x41957b["Level"] ? (_0x431115 = _0x41957b["Level"]["find"](function (_0x22de10) {
                var _0x3400a9 = _0x30ed39;
                return _0x22de10 == _0x473955["AlarmLevel"];
              }), 0x0 == _0x41957b["Level"]["length"] && (_0x431115 = !0x0)) : _0x431115 = !0x0, _0x431115 && (_0xa4c8f2["_alarmCardAggregator"]["push"]({
                "groupKey": [_0x2eb67b, _0x544bc7, _0x5b50ba, _0x299e14]["join"]("|"),
                "messageTitle": _0x2eb67b,
                "record": {
                  "deviceName": _0xa4c8f2["$t"](_0x473955["DeviceName"]),
                  "happenTime": _0x1a17a2
                },
                "resetMs": _0x41957b["isClose"] ? 0x1388 : 0x0,
                "labels": {
                  "mergedPrefix": _0xa4c8f2["$t"]("monitor.Notification.AggregateMerged"),
                  "mergedSuffix": _0xa4c8f2["$t"]("monitor.Notification.AggregateMergedSuffix"),
                  "viewAll": _0xa4c8f2["$t"]("monitor.Notification.AggregateViewAll")
                },
                "onOpenDetail": function () {
                  var _0x409680 = _0x30ed39;
                  _0xa4c8f2["$router"]["push"]({
                    "name": "实时告警"
                  })["catch"](function () {});
                },
                "notice": {
                  "message": _0x31d6c7("span", [_0x2eb67b]),
                  "description": _0x31d6c7("div", [_0x31d6c7("span", {
                    "style": "font-size: 14px;font-weight: bold;"
                  }, [_0xa4c8f2["$t"]("monitor.Notification.DeviceTitle"), ":"]), _0x31d6c7("span", [_0xa4c8f2["$t"](_0x473955["DeviceName"])]), _0x31d6c7("br"), _0x31d6c7("span", {
                    "style": "font-size: 14px;font-weight: bold;"
                  }, [_0xa4c8f2["$t"]("monitor.Notification.DataTitle"), ":"]), _0x31d6c7("span", [_0x544bc7]), _0x31d6c7("br"), _0x31d6c7("span", {
                    "style": "font-size: 14px;font-weight: bold;"
                  }, [_0xa4c8f2["$t"]("dataModel.AlarmLevel"), ":"]), _0x31d6c7("span", [_0x5b50ba]), _0x31d6c7("br"), _0x31d6c7("span", {
                    "style": "font-size: 14px;font-weight: bold;"
                  }, [_0xa4c8f2["$t"]("monitor.Notification.HappenTime"), ":"]), _0x31d6c7("span", [_0x1a17a2]), _0x31d6c7("br"), _0x31d6c7("span", {
                    "style": "font-size: 14px;font-weight: bold;"
                  }, [_0xa4c8f2["$t"]("monitor.Notification.Message"), ":"]), _0x31d6c7("span", [_0x299e14]), _0x31d6c7("br")]),
                  "class": "fancy-notification",
                  "placement": "bottomRight",
                  "duration": _0x41957b["isClose"] ? 0x5 : null,
                  "icon": _0x31d6c7("a-icon", {
                    "attrs": {
                      "type": "alert",
                      "theme": "filled"
                    },
                    "style": {
                      "position": "absolute",
                      "margin-left": "4px",
                      "font-size": "24px",
                      "line-height": "24px",
                      "color": "red"
                    }
                  }),
                  "style": {
                    "padding": "10px 5px"
                  }
                }
              }), _0xa4c8f2["alarmSoundSpeech"]()["start"]({
                "container": "#sppekContent",
                "Lang": _0xa4c8f2["$i18n"]["locale"],
                "rate": 0x1
              }, _0x302762));
            }
          }), this["$EventBus"]["$off"]("PlayVoice"), this["$EventBus"]["$on"]("PlayVoice", function (_0x3451f6) {
            var _0x2ac5d8 = _0xf117a3,
              _0x59def1 = _0x3451f6;
            _0xa4c8f2["alarmSoundSpeech"]()["start"]({
              "container": "#sppekContent",
              "Lang": _0xa4c8f2["$i18n"]["locale"],
              "rate": 0x1
            }, _0x59def1["VoiceString"]);
          });
        },
        "computed": Object(_0x3a33a2["a"])(Object(_0x3a33a2["a"])({}, Object(_0x1466d9["e"])("setting", ["langList", "theme", "isMobile", "layout", "systemName", "lang", "pageWidth"])), {}, {
          "headerTheme": function () {
            var _0x5142a9 = _0x43ab53;
            return "side" != this["layout"] || "dark" != this["theme"]["mode"] || this["isMobile"] ? this["theme"]["mode"] : "light";
          },
          "systemLogo": function () {
            var _0x2b0b46 = _0x43ab53;
            return this["$store"]["state"]["setting"]["SystemLogo"];
          },
          "langAlias": function () {
            var _0x37776c = _0x43ab53,
              _0xc2eaa3 = this;
            return this["langList"]["find"](function (_0x1d2f9c) {
              var _0x203003 = _0x37776c;
              return _0x1d2f9c["key"] == _0xc2eaa3["lang"];
            })["alias"];
          },
          "menuWidth": function () {
            var _0x219017 = _0x43ab53,
              _0x4610eb = this["layout"],
              _0x39c438 = this["searchActive"] ? "600px" : "400px";
            return "calc("["concat"]("head" === _0x4610eb ? "100% - 188px" : "100%", " - ")["concat"](_0x39c438, ")");
          }
        }),
        "methods": Object(_0x3a33a2["a"])({
          "formatDateTime": function (_0x292099) {
            var _0x356292 = _0x43ab53;
            return Object(_0x2be8fd["a"])(_0x292099, "yyyy-MM-dd hh:mm:ss");
          },
          "toggleCollapse": function () {
            var _0x1511ca = _0x43ab53;
            this["$emit"]("toggleCollapse");
          },
          "onSelect": function (_0x15dc7b) {
            var _0x372b57 = _0x43ab53;
            this["$emit"]("menuSelect", _0x15dc7b);
          }
        }, Object(_0x1466d9["d"])("setting", ["setLang"])),
        "beforeDestroy": function () {
          var _0x12e0fc = _0x43ab53;
          speechSynthesis["cancel"](), this["_alarmCardAggregator"] && this["_alarmCardAggregator"]["destroy"](), this["$notification"]["destroy"]();
        }
      },
      _0x4018b5 = (_0x177d8d("996c"), _0x177d8d("a95e"), _0x177d8d("2877")),
      _0x316e77 = Object(_0x4018b5["a"])(_0xe004a0, function () {
        var _0x24d8eb = _0x43ab53,
          _0x35e5d5 = this,
          _0x16b602 = _0x35e5d5["_self"]["_c"];
        return _0x16b602("a-layout-header", {
          "class": [_0x35e5d5["headerTheme"], "admin-header"]
        }, [_0x16b602("div", {
          "class": ["admin-header-wide", _0x35e5d5["layout"], _0x35e5d5["pageWidth"]],
          "staticStyle": {
            "position": "relative"
          }
        }, [_0x16b602("router-link", {
          "class": ["logo", _0x35e5d5["isMobile"] ? null : "pc", _0x35e5d5["headerTheme"]],
          "attrs": {
            "to": "/Project"
          }
        }, [_0x16b602("img", {
          "attrs": {
            "width": "32",
            "src": _0x35e5d5["systemLogo"]
          }
        }), _0x16b602("h1", [_0x35e5d5["_v"](_0x35e5d5["_s"](_0x35e5d5["systemName"]))])]), _0x35e5d5["isMobile"] ? _0x16b602("a-divider", {
          "attrs": {
            "type": "vertical"
          }
        }) : _0x35e5d5["_e"](), "side" === _0x35e5d5["layout"] || _0x35e5d5["isMobile"] ? _0x35e5d5["_e"]() : _0x16b602("div", {
          "staticClass": "admin-header-menu",
          "style": "width: "["concat"](_0x35e5d5["menuWidth"], ";")
        }, [_0x16b602("i-menu", {
          "staticClass": "head-menu",
          "attrs": {
            "theme": _0x35e5d5["headerTheme"],
            "mode": "horizontal",
            "options": _0x35e5d5["menuData"]
          },
          "on": {
            "select": _0x35e5d5["onSelect"]
          }
        })], 0x1), _0x16b602("div", {
          "class": ["admin-header-right", _0x35e5d5["headerTheme"]]
        }, [_0x16b602("header-avatar", {
          "staticClass": "header-item"
        }), _0x16b602("a-dropdown", {
          "staticClass": "lang header-item"
        }, [_0x16b602("div", [_0x16b602("a-icon", {
          "attrs": {
            "type": "global"
          }
        }), _0x35e5d5["_v"](" " + _0x35e5d5["_s"](_0x35e5d5["langAlias"]) + " ")], 0x1), _0x16b602("a-menu", {
          "attrs": {
            "slot": "overlay",
            "selected-keys": [_0x35e5d5["lang"]]
          },
          "on": {
            "click": function (_0x2b0057) {
              var _0x405f3c = _0x24d8eb;
              return _0x35e5d5["setLang"](_0x2b0057["key"]);
            }
          },
          "slot": "overlay"
        }, _0x35e5d5["_l"](_0x35e5d5["langList"], function (_0x498053) {
          var _0x334f90 = _0x24d8eb;
          return _0x16b602("a-menu-item", {
            "key": _0x498053["key"]
          }, [_0x35e5d5["_v"](" " + _0x35e5d5["_s"](_0x498053["name"]))]);
        }), 0x1)], 0x1)], 0x1)], 0x1)]);
      }, [], !0x1, null, "302fd1a3", null)["exports"],
      _0x3725f5 = _0x177d8d("613e"),
      _0x2adaf2 = (_0x177d8d("a41c"), _0x177d8d("e5f9"), _0x177d8d("060e"), {
        "name": "ProjectLayout",
        "components": {
          "PageFooter": _0x3725f5["a"],
          "ProjectHeader": _0x316e77
        },
        "data": function () {
          var _0x5ae805 = _0x43ab53;
          return {
            "minHeight": window["innerHeight"] - 0x40 - 0x7a,
            "collapsed": !0x1,
            "showSetting": !0x1,
            "drawerOpen": !0x1
          };
        },
        "provide": function () {
          return {
            "adminLayout": this
          };
        },
        "watch": {
          "$route": function (_0x402dc4) {
            var _0x1b1bc4 = _0x43ab53;
            this["setActivated"](_0x402dc4);
          },
          "layout": function () {
            var _0x477b98 = _0x43ab53;
            this["setActivated"](this["$route"]);
          },
          "isMobile": function (_0xf97a7b) {
            var _0x562c00 = _0x43ab53;
            _0xf97a7b || (this["drawerOpen"] = !0x1);
          }
        },
        "computed": Object(_0x3a33a2["a"])(Object(_0x3a33a2["a"])(Object(_0x3a33a2["a"])({}, Object(_0x1466d9["e"])("setting", ["isMobile", "theme", "layout", "footerLinks", "copyright", "fixedHeader", "fixedSideBar", "fixedTabs", "hideSetting", "multiPage", "systemVersion"])), Object(_0x1466d9["c"])("setting", ["firstMenu", "subMenu", "menuData"])), {}, {
          "sideMenuWidth": function () {
            var _0x147ed6 = _0x43ab53;
            return this["collapsed"] ? "80px" : "256px";
          },
          "headerStyle": function () {
            var _0x43c3f6 = _0x43ab53,
              _0x2cefd2 = this["fixedHeader"] && "head" !== this["layout"] && !this["isMobile"] ? "calc(100% - "["concat"](this["sideMenuWidth"], ")") : "100%",
              _0x291325 = this["fixedHeader"] ? "fixed" : "static";
            return "width: "["concat"](_0x2cefd2, "; position: ")["concat"](_0x291325, ";");
          },
          "headMenuData": function () {
            var _0x46b1c5 = _0x43ab53,
              _0x4daa8c = this["layout"],
              _0xc5a3cc = this["menuData"],
              _0x237bbc = this["firstMenu"];
            return "mix" === _0x4daa8c ? _0x237bbc : _0xc5a3cc;
          },
          "sideMenuData": function () {
            var _0x30684a = _0x43ab53,
              _0x461d4b = this["layout"],
              _0x3c3d5c = this["menuData"],
              _0xe4e3eb = this["subMenu"];
            return "mix" === _0x461d4b ? _0xe4e3eb : _0x3c3d5c;
          }
        }),
        "methods": Object(_0x3a33a2["a"])(Object(_0x3a33a2["a"])({}, Object(_0x1466d9["d"])("setting", ["correctPageMinHeight", "setActivatedFirst"])), {}, {
          "toggleCollapse": function () {
            var _0x460078 = _0x43ab53;
            this["collapsed"] = !this["collapsed"];
          },
          "onMenuSelect": function () {
            var _0x147d86 = _0x43ab53;
            this["toggleCollapse"]();
          },
          "setActivated": function (_0x37fd10) {
            var _0x3a3e1e = _0x43ab53,
              _0x4c3c62 = this;
            if ("mix" === this["layout"]) {
              var _0x195592 = _0x37fd10["matched"];
              _0x195592 = _0x195592["slice"](0x0, _0x195592["length"] - 0x1);
              var _0x3033e5,
                _0x2d5f8b = this["firstMenu"],
                _0x3552d9 = Object(_0x34b5f3["a"])(_0x2d5f8b);
              try {
                var _0x13f4b5 = function () {
                  var _0x48a2c9 = _0x3a3e1e,
                    _0x39ff82 = _0x3033e5["value"];
                  if (-0x1 !== _0x195592["findIndex"](function (_0x8efba9) {
                    var _0x54d211 = _0x48a2c9;
                    return _0x8efba9["path"] === _0x39ff82["fullPath"];
                  })) return _0x4c3c62["setActivatedFirst"](_0x39ff82["fullPath"]), 0x1;
                };
                for (_0x3552d9["s"](); !(_0x3033e5 = _0x3552d9["n"]())["done"] && !_0x13f4b5(););
              } catch (_0x148814) {
                _0x3552d9["e"](_0x148814);
              } finally {
                _0x3552d9["f"]();
              }
            }
          }
        }),
        "created": function () {
          var _0x5bfab7 = _0x43ab53;
          this["correctPageMinHeight"](this["minHeight"] - 0x18), this["setActivated"](this["$route"]);
        },
        "beforeDestroy": function () {
          var _0x3ed60a = _0x43ab53;
          this["correctPageMinHeight"](0x18 - this["minHeight"]);
        }
      }),
      _0x577d8c = _0x2adaf2,
      _0x58fd9c = (_0x177d8d("6ed2"), Object(_0x4018b5["a"])(_0x577d8c, function () {
        var _0x58f62 = _0x43ab53,
          _0xe4f894 = this,
          _0x41d51e = _0xe4f894["_self"]["_c"];
        return _0x41d51e("a-layout", {
          "class": ["admin-layout", "beauty-scroll"]
        }, [_0x41d51e("a-layout", {
          "staticClass": "admin-layout-main beauty-scroll"
        }, [_0x41d51e("project-header", {
          "class": [{
            "fixed-tabs": _0xe4f894["fixedTabs"],
            "fixed-header": _0xe4f894["fixedHeader"],
            "multi-page": _0xe4f894["multiPage"]
          }],
          "style": _0xe4f894["headerStyle"],
          "attrs": {
            "menuData": _0xe4f894["headMenuData"]
          }
        }), _0x41d51e("a-layout-content", {
          "staticClass": "admin-layout-content",
          "staticStyle": {
            "min-height": "100vh",
            "margin": "10px 0px 20px 15px"
          }
        }, [_0x41d51e("div", {
          "staticStyle": {
            "position": "relative"
          }
        }, [_0xe4f894["_t"]("default")], 0x2)]), _0x41d51e("a-layout-footer", {
          "staticStyle": {
            "padding": "0px"
          }
        }, [_0x41d51e("page-footer", {
          "attrs": {
            "link-list": _0xe4f894["footerLinks"],
            "copyright": _0xe4f894["copyright"],
            "version": _0xe4f894["systemVersion"]
          }
        })], 0x1)], 0x1)], 0x1);
      }, [], !0x1, null, "17a11d2e", null));
    _0x5bcf3d["a"] = _0x58fd9c["exports"];
  },
  "1c0fc": function (_0x374fcd, _0x21d4f2, _0x1ae697) {},
  "4ff0": function (_0xda1f25, _0x3bbaf, _0xfa5097) {},
  "6ed2": function (_0x2f3236, _0x258b5c, _0x5c44ae) {
    'use strict';

    var _0x4687db = a4_0x21c439;
    _0x5c44ae("1c0fc");
  },
  "996c": function (_0x462522, _0x41b24a, _0x20b9e8) {
    'use strict';

    var _0x2173b9 = a4_0x21c439;
    _0x20b9e8("4ff0");
  },
  "a95e": function (_0x1346ea, _0xcfa87a, _0x601b42) {
    'use strict';

    var _0x4225f8 = a4_0x21c439;
    _0x601b42("ecab");
  },
  "ecab": function (_0x4d9028, _0xcbee2d, _0x33a462) {}
}]);