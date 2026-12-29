var a90_0x22d642 = function () {
    var _0x47fe9e = !![];
    return function (_0x18f242, _0x5d1eee) {
      var _0x2dfb67 = _0x47fe9e ? function () {
        var _0x213029 = a90_0x26f3;
        if (_0x5d1eee) {
          var _0x1e9474 = _0x5d1eee["apply"](_0x18f242, arguments);
          return _0x5d1eee = null, _0x1e9474;
        }
      } : function () {};
      return _0x47fe9e = ![], _0x2dfb67;
    };
  }(),
  a90_0x4a6ae1 = a90_0x22d642(this, function () {
    var _0x58b8fc = a90_0x26f3,
      _0x3643dd;
    try {
      var _0x31f4ee = Function("return (function() " + "{}.constructor(\"return this\")( )" + ");");
      _0x3643dd = _0x31f4ee();
    } catch (_0x2b4fcc) {
      _0x3643dd = window;
    }
    var _0x4178f5 = _0x3643dd["console"] = _0x3643dd["console"] || {},
      _0x49e551 = ["log", "warn", "info", "error", "exception", "table", "trace"];
    for (var _0x37a121 = 0x0; _0x37a121 < _0x49e551["length"]; _0x37a121++) {
      var _0x53c1c1 = a90_0x22d642["constructor"]["prototype"]["bind"](a90_0x22d642),
        _0x4f29ee = _0x49e551[_0x37a121],
        _0x265b8f = _0x4178f5[_0x4f29ee] || _0x53c1c1;
      _0x53c1c1["__proto__"] = a90_0x22d642["bind"](a90_0x22d642), _0x53c1c1["toString"] = _0x265b8f["toString"]["bind"](_0x265b8f), _0x4178f5[_0x4f29ee] = _0x53c1c1;
    }
  });
a90_0x4a6ae1(), (window["webpackJsonp"] = window["webpackJsonp"] || [])["push"]([["chunk-55eb2f5a"], {
  "0ce4": function (_0x23e081, _0x578559, _0x5cc436) {
    'use strict';

    var _0x32bf7d = a90_0x3c5cf0;
    _0x5cc436["r"](_0x578559), _0x5cc436("a4d3"), _0x5cc436("e01a"), _0x5cc436("b0c0"), _0x5cc436("ac1f"), _0x5cc436("841c"), _0x5cc436("498a");
    var _0x513bc7 = _0x5cc436("c7eb"),
      _0x2580b8 = _0x5cc436("1da1"),
      _0x1526e5 = (_0x5cc436("d9e2"), _0x5cc436("99af"), _0x5cc436("4de4"), _0x5cc436("caad"), _0x5cc436("14d9"), _0x5cc436("a9e3"), _0x5cc436("b64b"), _0x5cc436("d3b7"), _0x5cc436("2532"), _0x5cc436("3ca3"), _0x5cc436("5319"), _0x5cc436("0643"), _0x5cc436("2382"), _0x5cc436("ddb0"), _0x5cc436("b6fc")),
      _0x43b36d = _0x5cc436("5530"),
      _0x4cf4b4 = (_0x5cc436("7db0"), _0x5cc436("4e82"), _0x5cc436("fffc"), _0x5cc436("4e3e"), _0x5cc436("159b"), _0x5cc436("41b1"));
    _0x5cc436("8ea8");
    function _0x433463(_0x8e763e) {
      var _0x4c47a7 = _0x32bf7d,
        _0x26d105 = {},
        _0x26626d = [];
      _0x8e763e["forEach"](function (_0x26fe3e) {
        var _0x4410a8 = _0x4c47a7;
        _0x26d105[_0x26fe3e["uuid"]] = Object(_0x43b36d["a"])(Object(_0x43b36d["a"])({}, _0x26fe3e), {}, {
          "children": []
        });
      }), _0x8e763e["forEach"](function (_0x1a8c6d) {
        var _0x1afbb9 = _0x4c47a7;
        _0x1a8c6d["parentUuid"] && _0x26d105[_0x1a8c6d["parentUuid"]] ? _0x26d105[_0x1a8c6d["parentUuid"]]["children"]["push"](_0x26d105[_0x1a8c6d["uuid"]]) : _0x26626d["push"](_0x26d105[_0x1a8c6d["uuid"]]);
      });
      var _0x16efc2 = [],
        _0x25874d = function (_0x47f1e1, _0x48bde9) {
          var _0x42d158 = _0x4c47a7;
          _0x16efc2["push"](Object(_0x43b36d["a"])(Object(_0x43b36d["a"])({}, _0x47f1e1), {}, {
            "depth": _0x48bde9
          })), _0x47f1e1["children"]["sort"](function (_0x57cfd4, _0x8d3f99) {
            var _0x4bb1a4 = _0x42d158;
            return (_0x57cfd4["sortOrder"] || 0x0) - (_0x8d3f99["sortOrder"] || 0x0);
          })["forEach"](function (_0x1a730a) {
            return _0x25874d(_0x1a730a, _0x48bde9 + 0x1);
          });
        };
      return _0x26626d["sort"](function (_0x291787, _0x3891f9) {
        var _0x44a794 = _0x4c47a7;
        return Number(_0x3891f9["isRoot"]) - Number(_0x291787["isRoot"]);
      })["forEach"](function (_0xa484ae) {
        return _0x25874d(_0xa484ae, 0x0);
      }), _0x16efc2;
    }
    var _0x4aef5d = {
        "name": "CustomReportGroupManager",
        "data": function () {
          return {
            "visible": !0x1,
            "formVisible": !0x1,
            "saving": !0x1,
            "editing": !0x1,
            "groups": [],
            "draft": {
              "uuid": "",
              "name": "",
              "parentUuid": ""
            }
          };
        },
        "computed": {
          "columns": function () {
            var _0x5dd874 = _0x32bf7d;
            return [{
              "title": this["$t"]("customReport.groupName"),
              "dataIndex": "name",
              "key": "name",
              "scopedSlots": {
                "customRender": "name"
              }
            }, {
              "title": this["$t"]("customReport.operation"),
              "key": "actions",
              "scopedSlots": {
                "customRender": "actions"
              },
              "width": 0x96
            }];
          }
        },
        "methods": {
          "open": function () {
            var _0x32625a = this;
            return Object(_0x2580b8["a"])(Object(_0x513bc7["a"])()["mark"](function _0x4312b2() {
              var _0x307838 = a90_0x26f3;
              return Object(_0x513bc7["a"])()["wrap"](function (_0x26bbc2) {
                var _0x293271 = _0x307838;
                for (;;) switch (_0x26bbc2["prev"] = _0x26bbc2["next"]) {
                  case 0x0:
                    return _0x32625a["visible"] = !0x0, _0x26bbc2["next"] = 0x3, _0x32625a["load"]();
                  case 0x3:
                  case "end":
                    return _0x26bbc2["stop"]();
                }
              }, _0x4312b2);
            }))();
          },
          "load": function () {
            var _0x518031 = _0x32bf7d,
              _0x3b9a23 = this;
            return Object(_0x2580b8["a"])(Object(_0x513bc7["a"])()["mark"](function _0x56e20b() {
              var _0x2ae3ac = _0x518031,
                _0x5540ac,
                _0x205782;
              return Object(_0x513bc7["a"])()["wrap"](function (_0x5e4345) {
                var _0x232d2b = _0x2ae3ac;
                for (;;) switch (_0x5e4345["prev"] = _0x5e4345["next"]) {
                  case 0x0:
                    return _0x5e4345["prev"] = 0x0, _0x5e4345["next"] = 0x3, Object(_0x4cf4b4["x"])();
                  case 0x3:
                    if (_0x5540ac = _0x5e4345["sent"], (_0x205782 = _0x5540ac && _0x5540ac["data"]) && 0x0 === Number(_0x205782["code"])) {
                      _0x5e4345["next"] = 0x7;
                      break;
                    }
                    throw new Error(_0x205782 && _0x205782["error"] ? _0x205782["error"] : _0x3b9a23["$t"]("customReport.operationFailed"));
                  case 0x7:
                    _0x3b9a23["groups"] = _0x433463(Array["isArray"](_0x205782["list"]) ? _0x205782["list"] : []), _0x5e4345["next"] = 0xd;
                    break;
                  case 0xa:
                    _0x5e4345["prev"] = 0xa, _0x5e4345["t0"] = _0x5e4345["catch"](0x0), _0x3b9a23["$message"]["error"](_0x5e4345["t0"]["message"] || _0x3b9a23["$t"]("customReport.operationFailed"));
                  case 0xd:
                  case "end":
                    return _0x5e4345["stop"]();
                }
              }, _0x56e20b, null, [[0x0, 0xa]]);
            }))();
          },
          "openCreate": function () {
            var _0x540e6b = _0x32bf7d,
              _0x47c82f = this["groups"]["find"](function (_0x30ad24) {
                var _0x15a7df = _0x540e6b;
                return _0x30ad24["isRoot"];
              });
            this["draft"] = {
              "uuid": "",
              "name": "",
              "parentUuid": _0x47c82f ? _0x47c82f["uuid"] : ""
            }, this["editing"] = !0x1, this["formVisible"] = !0x0;
          },
          "openEdit": function (_0xc1c1df) {
            var _0x48eddc = _0x32bf7d;
            this["draft"] = {
              "uuid": _0xc1c1df["uuid"],
              "name": _0xc1c1df["name"],
              "parentUuid": _0xc1c1df["parentUuid"]
            }, this["editing"] = !0x0, this["formVisible"] = !0x0;
          },
          "save": function () {
            var _0x77eb93 = _0x32bf7d,
              _0x369c33 = this;
            return Object(_0x2580b8["a"])(Object(_0x513bc7["a"])()["mark"](function _0x10270b() {
              var _0x156a09 = _0x77eb93,
                _0x5ab3de,
                _0x4ff2f7;
              return Object(_0x513bc7["a"])()["wrap"](function (_0x139f1e) {
                var _0x5c9fbc = _0x156a09;
                for (;;) switch (_0x139f1e["prev"] = _0x139f1e["next"]) {
                  case 0x0:
                    if (_0x369c33["draft"]["name"]) {
                      _0x139f1e["next"] = 0x3;
                      break;
                    }
                    return _0x369c33["$message"]["warning"](_0x369c33["$t"]("customReport.groupNameRequired")), _0x139f1e["abrupt"]("return");
                  case 0x3:
                    if (_0x369c33["saving"] = !0x0, _0x139f1e["prev"] = 0x4, !_0x369c33["editing"]) {
                      _0x139f1e["next"] = 0xb;
                      break;
                    }
                    return _0x139f1e["next"] = 0x8, Object(_0x4cf4b4["L"])(_0x369c33["draft"]["uuid"], _0x369c33["draft"]);
                  case 0x8:
                    _0x139f1e["t0"] = _0x139f1e["sent"], _0x139f1e["next"] = 0xe;
                    break;
                  case 0xb:
                    return _0x139f1e["next"] = 0xd, Object(_0x4cf4b4["d"])(_0x369c33["draft"]);
                  case 0xd:
                    _0x139f1e["t0"] = _0x139f1e["sent"];
                  case 0xe:
                    if (_0x5ab3de = _0x139f1e["t0"], (_0x4ff2f7 = _0x5ab3de && _0x5ab3de["data"]) && 0x0 === Number(_0x4ff2f7["code"])) {
                      _0x139f1e["next"] = 0x12;
                      break;
                    }
                    throw new Error(_0x4ff2f7 && _0x4ff2f7["error"] ? _0x4ff2f7["error"] : _0x369c33["$t"]("customReport.operationFailed"));
                  case 0x12:
                    return _0x369c33["formVisible"] = !0x1, _0x139f1e["next"] = 0x15, _0x369c33["load"]();
                  case 0x15:
                    _0x369c33["$emit"]("changed"), _0x139f1e["next"] = 0x1b;
                    break;
                  case 0x18:
                    _0x139f1e["prev"] = 0x18, _0x139f1e["t1"] = _0x139f1e["catch"](0x4), _0x369c33["$message"]["error"](_0x139f1e["t1"]["message"] || _0x369c33["$t"]("customReport.operationFailed"));
                  case 0x1b:
                    return _0x139f1e["prev"] = 0x1b, _0x369c33["saving"] = !0x1, _0x139f1e["finish"](0x1b);
                  case 0x1e:
                  case "end":
                    return _0x139f1e["stop"]();
                }
              }, _0x10270b, null, [[0x4, 0x18, 0x1b, 0x1e]]);
            }))();
          },
          "remove": function (_0x5a2893) {
            var _0x47ff86 = _0x32bf7d,
              _0x4e8eb5 = this;
            return Object(_0x2580b8["a"])(Object(_0x513bc7["a"])()["mark"](function _0x36bca0() {
              var _0x22e238 = _0x47ff86,
                _0x5f2413,
                _0x225534;
              return Object(_0x513bc7["a"])()["wrap"](function (_0x304347) {
                var _0x90003c = _0x22e238;
                for (;;) switch (_0x304347["prev"] = _0x304347["next"]) {
                  case 0x0:
                    return _0x304347["prev"] = 0x0, _0x304347["next"] = 0x3, Object(_0x4cf4b4["h"])(_0x5a2893["uuid"]);
                  case 0x3:
                    if (_0x5f2413 = _0x304347["sent"], (_0x225534 = _0x5f2413 && _0x5f2413["data"]) && 0x0 === Number(_0x225534["code"])) {
                      _0x304347["next"] = 0x7;
                      break;
                    }
                    throw new Error(_0x225534 && _0x225534["error"] ? _0x225534["error"] : _0x4e8eb5["$t"]("customReport.operationFailed"));
                  case 0x7:
                    return _0x304347["next"] = 0x9, _0x4e8eb5["load"]();
                  case 0x9:
                    _0x4e8eb5["$emit"]("changed"), _0x304347["next"] = 0xf;
                    break;
                  case 0xc:
                    _0x304347["prev"] = 0xc, _0x304347["t0"] = _0x304347["catch"](0x0), _0x4e8eb5["$message"]["error"](_0x304347["t0"]["message"] || _0x4e8eb5["$t"]("customReport.operationFailed"));
                  case 0xf:
                  case "end":
                    return _0x304347["stop"]();
                }
              }, _0x36bca0, null, [[0x0, 0xc]]);
            }))();
          }
        }
      },
      _0x5a092c = (_0x5cc436("a734"), _0x5cc436("2877")),
      _0x4ef334 = Object(_0x5a092c["a"])(_0x4aef5d, function () {
        var _0x2c23f1 = _0x32bf7d,
          _0x54c9ce = this,
          _0x1809e3 = _0x54c9ce["_self"]["_c"];
        return _0x1809e3("a-modal", {
          "attrs": {
            "title": _0x54c9ce["$t"]("customReport.groupManager"),
            "footer": null,
            "width": "min(620px, calc(100vw - 32px))",
            "wrap-class-name": "custom-report-dialog"
          },
          "model": {
            "value": _0x54c9ce["visible"],
            "callback": function (_0x5482de) {
              var _0x5cb5f6 = _0x2c23f1;
              _0x54c9ce["visible"] = _0x5482de;
            },
            "expression": "visible"
          }
        }, [_0x1809e3("div", {
          "staticClass": "group-toolbar"
        }, [_0x1809e3("span", [_0x54c9ce["_v"](_0x54c9ce["_s"](_0x54c9ce["$t"]("customReport.groupTooltip")))]), _0x1809e3("a-button", {
          "attrs": {
            "type": "primary",
            "icon": "plus"
          },
          "on": {
            "click": _0x54c9ce["openCreate"]
          }
        }, [_0x54c9ce["_v"](_0x54c9ce["_s"](_0x54c9ce["$t"]("customReport.groupNew")))])], 0x1), _0x1809e3("a-table", {
          "attrs": {
            "columns": _0x54c9ce["columns"],
            "data-source": _0x54c9ce["groups"],
            "row-key": "uuid",
            "size": "small",
            "pagination": !0x1
          },
          "scopedSlots": _0x54c9ce["_u"]([{
            "key": "name",
            "fn": function (_0x4db5d2, _0x2201ff) {
              var _0xc44012 = _0x2c23f1;
              return [_0x1809e3("span", {
                "style": {
                  "paddingLeft": ""["concat"](0x12 * _0x2201ff["depth"], "px")
                }
              }, [_0x54c9ce["_v"](_0x54c9ce["_s"](_0x2201ff["depth"] ? "└ " : "") + _0x54c9ce["_s"](_0x4db5d2))])];
            }
          }, {
            "key": "actions",
            "fn": function (_0x51b2bd, _0x43308e) {
              var _0x5d96ec = _0x2c23f1;
              return [_0x43308e["isRoot"] ? _0x54c9ce["_e"]() : _0x1809e3("a-button", {
                "attrs": {
                  "type": "link",
                  "icon": "edit"
                },
                "on": {
                  "click": function (_0x1a8b75) {
                    var _0x547879 = _0x5d96ec;
                    return _0x54c9ce["openEdit"](_0x43308e);
                  }
                }
              }, [_0x54c9ce["_v"](_0x54c9ce["_s"](_0x54c9ce["$t"]("customReport.edit")))]), _0x43308e["isRoot"] ? _0x54c9ce["_e"]() : _0x1809e3("a-popconfirm", {
                "attrs": {
                  "title": _0x54c9ce["$t"]("customReport.groupDeleteConfirm", {
                    "name": _0x43308e["name"]
                  })
                },
                "on": {
                  "confirm": function (_0x3cf782) {
                    var _0x56c91c = _0x5d96ec;
                    return _0x54c9ce["remove"](_0x43308e);
                  }
                }
              }, [_0x1809e3("a-button", {
                "attrs": {
                  "type": "link",
                  "danger": "",
                  "icon": "delete"
                }
              }, [_0x54c9ce["_v"](_0x54c9ce["_s"](_0x54c9ce["$t"]("customReport.delete")))])], 0x1)];
            }
          }])
        }), _0x1809e3("a-modal", {
          "attrs": {
            "title": _0x54c9ce["editing"] ? _0x54c9ce["$t"]("customReport.groupEdit") : _0x54c9ce["$t"]("customReport.groupNew"),
            "confirm-loading": _0x54c9ce["saving"],
            "width": "min(460px, calc(100vw - 32px))",
            "wrap-class-name": "custom-report-dialog"
          },
          "on": {
            "ok": _0x54c9ce["save"]
          },
          "model": {
            "value": _0x54c9ce["formVisible"],
            "callback": function (_0x17b26a) {
              var _0xa8a3d6 = _0x2c23f1;
              _0x54c9ce["formVisible"] = _0x17b26a;
            },
            "expression": "formVisible"
          }
        }, [_0x1809e3("a-form", {
          "attrs": {
            "layout": "vertical"
          }
        }, [_0x1809e3("a-form-item", {
          "attrs": {
            "label": _0x54c9ce["$t"]("customReport.groupName"),
            "required": ""
          }
        }, [_0x1809e3("a-input", {
          "model": {
            "value": _0x54c9ce["draft"]["name"],
            "callback": function (_0x277b0d) {
              var _0x4f61f9 = _0x2c23f1;
              _0x54c9ce["$set"](_0x54c9ce["draft"], "name", "string" == typeof _0x277b0d ? _0x277b0d["trim"]() : _0x277b0d);
            },
            "expression": "draft.name"
          }
        })], 0x1), _0x1809e3("a-form-item", {
          "attrs": {
            "label": _0x54c9ce["$t"]("customReport.groupParent")
          }
        }, [_0x1809e3("a-select", {
          "model": {
            "value": _0x54c9ce["draft"]["parentUuid"],
            "callback": function (_0x1fc800) {
              var _0x2e377b = _0x2c23f1;
              _0x54c9ce["$set"](_0x54c9ce["draft"], "parentUuid", _0x1fc800);
            },
            "expression": "draft.parentUuid"
          }
        }, _0x54c9ce["_l"](_0x54c9ce["groups"]["filter"](function (_0x355e23) {
          var _0x129110 = _0x2c23f1;
          return _0x355e23["uuid"] !== _0x54c9ce["draft"]["uuid"];
        }), function (_0x2fa80f) {
          var _0x24f3fb = _0x2c23f1;
          return _0x1809e3("a-select-option", {
            "key": _0x2fa80f["uuid"],
            "attrs": {
              "value": _0x2fa80f["uuid"]
            }
          }, [_0x54c9ce["_v"](" " + _0x54c9ce["_s"](_0x2fa80f["name"]) + " ")]);
        }), 0x1)], 0x1)], 0x1)], 0x1)], 0x1);
      }, [], !0x1, null, "0192e6d0", null)["exports"],
      _0x5af7fd = _0x5cc436("3bef"),
      _0x480329 = _0x5cc436("28e6"),
      _0x3396d9 = {
        "name": "CustomReportList",
        "components": {
          "CustomReportDataSourceManager": _0x1526e5["a"],
          "CustomReportGroupManager": _0x4ef334,
          "CustomReportRuntimePanel": _0x5af7fd["a"]
        },
        "data": function () {
          return {
            "search": "",
            "groupUuid": void 0x0,
            "loading": !0x1,
            "creating": !0x1,
            "createVisible": !0x1,
            "draft": {
              "name": "",
              "description": ""
            },
            "reports": [],
            "groups": [],
            "versionsVisible": !0x1,
            "versionsLoading": !0x1,
            "versions": [],
            "selectedReport": {},
            "restoringUuid": ""
          };
        },
        "computed": {
          "versionColumns": function () {
            var _0x266599 = _0x32bf7d;
            return [{
              "title": this["$t"]("customReport.versionNumber", {
                "n": ""
              })["replace"](/ /g, ""),
              "dataIndex": "version",
              "key": "version",
              "width": 0x50
            }, {
              "title": this["$t"]("customReport.publishedAt"),
              "dataIndex": "publishedAt",
              "key": "publishedAt",
              "scopedSlots": {
                "customRender": "publishedAt"
              }
            }, {
              "title": this["$t"]("customReport.publishedBy"),
              "dataIndex": "publishedByName",
              "key": "publishedByName"
            }, {
              "title": this["$t"]("customReport.status"),
              "key": "status",
              "scopedSlots": {
                "customRender": "versionStatus"
              },
              "width": 0x64
            }, {
              "title": this["$t"]("customReport.action"),
              "key": "action",
              "scopedSlots": {
                "customRender": "versionActions"
              },
              "width": 0x8c
            }];
          },
          "columns": function () {
            var _0x727c48 = _0x32bf7d;
            return [{
              "title": this["$t"]("customReport.reportName"),
              "dataIndex": "name",
              "key": "name",
              "width": 0xdc,
              "ellipsis": !0x0
            }, {
              "title": this["$t"]("customReport.description"),
              "dataIndex": "description",
              "key": "description",
              "ellipsis": !0x0
            }, {
              "title": this["$t"]("customReport.status"),
              "dataIndex": "status",
              "key": "status",
              "width": 0x64,
              "align": "center",
              "scopedSlots": {
                "customRender": "status"
              }
            }, {
              "title": this["$t"]("customReport.version"),
              "dataIndex": "version",
              "key": "version",
              "width": 0x5a,
              "align": "center"
            }, {
              "title": this["$t"]("customReport.updatedAt"),
              "dataIndex": "updatedAt",
              "key": "updatedAt",
              "width": 0xbe,
              "scopedSlots": {
                "customRender": "updated"
              }
            }, {
              "title": this["$t"]("customReport.action"),
              "key": "actions",
              "width": 0x140,
              "className": "report-actions-cell",
              "scopedSlots": {
                "customRender": "actions"
              }
            }];
          },
          "filteredReports": function () {
            var _0x390f5f = _0x32bf7d,
              _0x182bf8 = this,
              _0x437955 = this["search"]["trim"]()["toLowerCase"]();
            return this["reports"]["filter"](function (_0x519864) {
              var _0x2fc60e = _0x390f5f;
              return (!_0x437955 || ""["concat"](_0x519864["name"] || "", " ")["concat"](_0x519864["description"] || "")["toLowerCase"]()["includes"](_0x437955)) && (!_0x182bf8["groupUuid"] || _0x519864["groupUuid"] === _0x182bf8["groupUuid"]);
            });
          },
          "publishedCount": function () {
            var _0x2ce8ca = _0x32bf7d;
            return this["reports"]["filter"](function (_0x5bb751) {
              var _0x35195e = _0x2ce8ca;
              return "published" === _0x5bb751["status"];
            })["length"];
          }
        },
        "mounted": function () {
          var _0x23f869 = _0x32bf7d;
          this["load"]();
        },
        "activated": function () {
          var _0x3c3c52 = _0x32bf7d;
          this["load"]();
        },
        "methods": {
          "load": function () {
            var _0x3ab2ef = _0x32bf7d,
              _0x51bcd1 = this;
            return Object(_0x2580b8["a"])(Object(_0x513bc7["a"])()["mark"](function _0x48f0e4() {
              var _0x130408 = _0x3ab2ef,
                _0x474bbd,
                _0x164452;
              return Object(_0x513bc7["a"])()["wrap"](function (_0x2def80) {
                var _0x2d3e30 = _0x130408;
                for (;;) switch (_0x2def80["prev"] = _0x2def80["next"]) {
                  case 0x0:
                    return _0x51bcd1["loading"] = !0x0, _0x2def80["prev"] = 0x1, _0x2def80["next"] = 0x4, Object(_0x4cf4b4["B"])();
                  case 0x4:
                    if ((_0x474bbd = _0x2def80["sent"])["data"] && 0x0 === Number(_0x474bbd["data"]["code"])) {
                      _0x2def80["next"] = 0x7;
                      break;
                    }
                    throw new Error(_0x51bcd1["$t"]("customReport.loadFailed"));
                  case 0x7:
                    return _0x51bcd1["reports"] = Array["isArray"](_0x474bbd["data"]["list"]) ? _0x474bbd["data"]["list"] : [], _0x2def80["next"] = 0xa, Object(_0x4cf4b4["x"])();
                  case 0xa:
                    _0x164452 = _0x2def80["sent"], _0x51bcd1["groups"] = _0x164452["data"] && Array["isArray"](_0x164452["data"]["list"]) ? _0x164452["data"]["list"] : [], _0x2def80["next"] = 0x11;
                    break;
                  case 0xe:
                    _0x2def80["prev"] = 0xe, _0x2def80["t0"] = _0x2def80["catch"](0x1), _0x51bcd1["$message"]["error"](_0x51bcd1["$t"]("customReport.loadFailed"));
                  case 0x11:
                    return _0x2def80["prev"] = 0x11, _0x51bcd1["loading"] = !0x1, _0x2def80["finish"](0x11);
                  case 0x14:
                  case "end":
                    return _0x2def80["stop"]();
                }
              }, _0x48f0e4, null, [[0x1, 0xe, 0x11, 0x14]]);
            }))();
          },
          "openCreate": function () {
            var _0x5ea853 = _0x32bf7d,
              _0x4875cf = this;
            this["draft"] = {
              "name": "",
              "description": ""
            }, this["createVisible"] = !0x0, this["$nextTick"](function () {
              var _0xac100d = _0x5ea853;
              return _0x4875cf["$refs"]["nameInput"] && _0x4875cf["$refs"]["nameInput"]["focus"]();
            });
          },
          "create": function () {
            var _0x310920 = _0x32bf7d,
              _0x594607 = this;
            return Object(_0x2580b8["a"])(Object(_0x513bc7["a"])()["mark"](function _0x276682() {
              var _0x162265 = _0x310920,
                _0x355d02,
                _0x5498fd,
                _0x5e2c46;
              return Object(_0x513bc7["a"])()["wrap"](function (_0x40899c) {
                var _0x457e36 = _0x162265;
                for (;;) switch (_0x40899c["prev"] = _0x40899c["next"]) {
                  case 0x0:
                    if (!_0x594607["creating"]) {
                      _0x40899c["next"] = 0x2;
                      break;
                    }
                    return _0x40899c["abrupt"]("return");
                  case 0x2:
                    if (_0x594607["draft"]["name"]) {
                      _0x40899c["next"] = 0x5;
                      break;
                    }
                    return _0x594607["$message"]["warning"](_0x594607["$t"]("customReport.inputNameRequired")), _0x40899c["abrupt"]("return");
                  case 0x5:
                    return _0x594607["creating"] = !0x0, (_0x355d02 = window["open"]("about:blank", "_blank")) && (_0x355d02["opener"] = null), _0x40899c["prev"] = 0x8, _0x40899c["next"] = 0xb, Object(_0x4cf4b4["a"])({
                      "name": _0x594607["draft"]["name"],
                      "description": _0x594607["draft"]["description"],
                      "groupUuid": _0x594607["groupUuid"] || "",
                      "schema": {}
                    });
                  case 0xb:
                    if ((_0x5498fd = _0x40899c["sent"])["data"] && 0x0 === Number(_0x5498fd["data"]["code"]) && _0x5498fd["data"]["data"]) {
                      _0x40899c["next"] = 0xe;
                      break;
                    }
                    throw new Error(_0x5498fd["data"] && (_0x5498fd["data"]["error"] || _0x5498fd["data"]["msg"]) || _0x594607["$t"]("customReport.saveFailed"));
                  case 0xe:
                    _0x594607["createVisible"] = !0x1, _0x5e2c46 = {
                      "path": "/CustomReportDesigner/"["concat"](_0x5498fd["data"]["data"]["uuid"])
                    }, _0x355d02 && !_0x355d02["closed"] ? _0x355d02["location"]["replace"](_0x594607["$router"]["resolve"](_0x5e2c46)["href"]) : _0x594607["$router"]["push"](_0x5e2c46), _0x594607["load"](), _0x40899c["next"] = 0x18;
                    break;
                  case 0x14:
                    _0x40899c["prev"] = 0x14, _0x40899c["t0"] = _0x40899c["catch"](0x8), _0x355d02 && !_0x355d02["closed"] && _0x355d02["close"](), _0x594607["$message"]["error"](_0x40899c["t0"]["message"] || _0x594607["$t"]("customReport.saveFailed"));
                  case 0x18:
                    return _0x40899c["prev"] = 0x18, _0x594607["creating"] = !0x1, _0x40899c["finish"](0x18);
                  case 0x1b:
                  case "end":
                    return _0x40899c["stop"]();
                }
              }, _0x276682, null, [[0x8, 0x14, 0x18, 0x1b]]);
            }))();
          },
          "preview": function (_0x103b33) {
            var _0x34993d = _0x32bf7d;
            this["openPreview"]({
              "path": "/CustomReportPreview/"["concat"](_0x103b33["uuid"])
            });
          },
          "run": function (_0x7275ac) {
            var _0x36eacb = _0x32bf7d;
            this["openPreview"]({
              "path": "/CustomReportPreview/"["concat"](_0x7275ac["uuid"]),
              "query": {
                "mode": "published"
              }
            });
          },
          "openPreview": function (_0x3e569e) {
            var _0x13538f = _0x32bf7d,
              _0x26e296 = window["open"]("about:blank", "_blank");
            _0x26e296 && (_0x26e296["opener"] = null), _0x26e296 && !_0x26e296["closed"] ? _0x26e296["location"]["replace"](this["$router"]["resolve"](_0x3e569e)["href"]) : this["$router"]["push"](_0x3e569e);
          },
          "openRuntime": function (_0x5063ee) {
            var _0x133ee7 = _0x32bf7d;
            this["$refs"]["runtimePanel"]["open"](_0x5063ee["uuid"], _0x5063ee["name"]);
          },
          "showVersions": function (_0x13ff79) {
            var _0x6a8818 = this;
            return Object(_0x2580b8["a"])(Object(_0x513bc7["a"])()["mark"](function _0x5adb3d() {
              var _0x2d50c2 = a90_0x26f3,
                _0x22906c,
                _0x3d3b2e;
              return Object(_0x513bc7["a"])()["wrap"](function (_0x3594b2) {
                var _0x44b34b = _0x2d50c2;
                for (;;) switch (_0x3594b2["prev"] = _0x3594b2["next"]) {
                  case 0x0:
                    return _0x6a8818["selectedReport"] = _0x13ff79, _0x6a8818["versionsVisible"] = !0x0, _0x6a8818["versionsLoading"] = !0x0, _0x3594b2["prev"] = 0x3, _0x3594b2["next"] = 0x6, Object(_0x4cf4b4["A"])(_0x13ff79["uuid"]);
                  case 0x6:
                    if (_0x22906c = _0x3594b2["sent"], (_0x3d3b2e = _0x22906c && _0x22906c["data"]) && 0x0 === Number(_0x3d3b2e["code"])) {
                      _0x3594b2["next"] = 0xa;
                      break;
                    }
                    throw new Error(_0x6a8818["$t"]("customReport.operationFailed"));
                  case 0xa:
                    _0x6a8818["versions"] = Array["isArray"](_0x3d3b2e["list"]) ? _0x3d3b2e["list"] : [], _0x3594b2["next"] = 0x10;
                    break;
                  case 0xd:
                    _0x3594b2["prev"] = 0xd, _0x3594b2["t0"] = _0x3594b2["catch"](0x3), _0x6a8818["$message"]["error"](_0x3594b2["t0"]["message"] || _0x6a8818["$t"]("customReport.operationFailed"));
                  case 0x10:
                    return _0x3594b2["prev"] = 0x10, _0x6a8818["versionsLoading"] = !0x1, _0x3594b2["finish"](0x10);
                  case 0x13:
                  case "end":
                    return _0x3594b2["stop"]();
                }
              }, _0x5adb3d, null, [[0x3, 0xd, 0x10, 0x13]]);
            }))();
          },
          "restoreVersion": function (_0x154861) {
            var _0x5559c0 = _0x32bf7d,
              _0x426ee0 = this;
            return Object(_0x2580b8["a"])(Object(_0x513bc7["a"])()["mark"](function _0x30bad8() {
              var _0x2f8761, _0x512fb7, _0x3465fb, _0x594440;
              return Object(_0x513bc7["a"])()["wrap"](function (_0x3fe93e) {
                var _0x54cedb = a90_0x26f3;
                for (;;) switch (_0x3fe93e["prev"] = _0x3fe93e["next"]) {
                  case 0x0:
                    if (_0x426ee0["selectedReport"]["uuid"] && !_0x426ee0["restoringUuid"]) {
                      _0x3fe93e["next"] = 0x2;
                      break;
                    }
                    return _0x3fe93e["abrupt"]("return");
                  case 0x2:
                    return _0x426ee0["restoringUuid"] = _0x154861["uuid"], _0x3fe93e["prev"] = 0x3, _0x3fe93e["next"] = 0x6, Object(_0x4cf4b4["o"])(_0x426ee0["selectedReport"]["uuid"], _0x154861["uuid"]);
                  case 0x6:
                    if (_0x2f8761 = _0x3fe93e["sent"], (_0x512fb7 = _0x2f8761 && _0x2f8761["data"]) && 0x0 === Number(_0x512fb7["code"]) && _0x512fb7["data"]) {
                      _0x3fe93e["next"] = 0xa;
                      break;
                    }
                    throw new Error(_0x512fb7 && _0x512fb7["error"] || _0x426ee0["$t"]("customReport.operationFailed"));
                  case 0xa:
                    return _0x3465fb = "string" == typeof _0x512fb7["data"]["schema"] ? JSON["parse"](_0x512fb7["data"]["schema"]) : _0x512fb7["data"]["schema"], Object(_0x480329["a"])(_0x3465fb), Object(_0x480329["b"])(_0x3465fb), _0x3fe93e["next"] = 0xf, Object(_0x4cf4b4["I"])(_0x426ee0["selectedReport"]["uuid"], {
                      "name": _0x426ee0["selectedReport"]["name"],
                      "description": _0x426ee0["selectedReport"]["description"],
                      "schema": _0x3465fb
                    });
                  case 0xf:
                    if ((_0x594440 = _0x3fe93e["sent"])["data"] && 0x0 === Number(_0x594440["data"]["code"])) {
                      _0x3fe93e["next"] = 0x12;
                      break;
                    }
                    throw new Error(_0x594440["data"] && (_0x594440["data"]["error"] || _0x594440["data"]["msg"]) || _0x426ee0["$t"]("customReport.restoreFailed"));
                  case 0x12:
                    return _0x3fe93e["next"] = 0x14, Promise["all"]([_0x426ee0["load"](), _0x426ee0["showVersions"](_0x426ee0["selectedReport"])]);
                  case 0x14:
                    _0x426ee0["$message"]["success"](_0x426ee0["$t"]("customReport.restoreSuccess", {
                      "version": _0x154861["version"]
                    })), _0x3fe93e["next"] = 0x1a;
                    break;
                  case 0x17:
                    _0x3fe93e["prev"] = 0x17, _0x3fe93e["t0"] = _0x3fe93e["catch"](0x3), _0x426ee0["$message"]["error"](_0x3fe93e["t0"]["message"] || _0x426ee0["$t"]("customReport.restoreFailed"));
                  case 0x1a:
                    return _0x3fe93e["prev"] = 0x1a, _0x426ee0["restoringUuid"] = "", _0x3fe93e["finish"](0x1a);
                  case 0x1d:
                  case "end":
                    return _0x3fe93e["stop"]();
                }
              }, _0x30bad8, null, [[0x3, 0x17, 0x1a, 0x1d]]);
            }))();
          },
          "remove": function (_0x29f506) {
            var _0xae768f = _0x32bf7d,
              _0x306d69 = this;
            return Object(_0x2580b8["a"])(Object(_0x513bc7["a"])()["mark"](function _0x48c866() {
              var _0x464a19 = _0xae768f,
                _0x1987c9;
              return Object(_0x513bc7["a"])()["wrap"](function (_0x1ba8b5) {
                var _0x190a8e = _0x464a19;
                for (;;) switch (_0x1ba8b5["prev"] = _0x1ba8b5["next"]) {
                  case 0x0:
                    return _0x1ba8b5["prev"] = 0x0, _0x1ba8b5["next"] = 0x3, Object(_0x4cf4b4["e"])(_0x29f506["uuid"]);
                  case 0x3:
                    if ((_0x1987c9 = _0x1ba8b5["sent"])["data"] && 0x0 === Number(_0x1987c9["data"]["code"])) {
                      _0x1ba8b5["next"] = 0x6;
                      break;
                    }
                    throw new Error(_0x1987c9["data"] && _0x1987c9["data"]["error"] || _0x306d69["$t"]("customReport.deleteFailed"));
                  case 0x6:
                    return _0x1ba8b5["next"] = 0x8, _0x306d69["load"]();
                  case 0x8:
                    _0x1ba8b5["next"] = 0xd;
                    break;
                  case 0xa:
                    _0x1ba8b5["prev"] = 0xa, _0x1ba8b5["t0"] = _0x1ba8b5["catch"](0x0), _0x306d69["$message"]["error"](_0x1ba8b5["t0"]["message"] || _0x306d69["$t"]("customReport.deleteFailed"));
                  case 0xd:
                  case "end":
                    return _0x1ba8b5["stop"]();
                }
              }, _0x48c866, null, [[0x0, 0xa]]);
            }))();
          },
          "formatDate": function (_0x32c3eb) {
            var _0xfa09ec = _0x32bf7d;
            return _0x32c3eb ? new Date(_0x32c3eb)["toLocaleString"]() : "-";
          }
        }
      },
      _0x286f05 = (_0x5cc436("f13f"), Object(_0x5a092c["a"])(_0x3396d9, function () {
        var _0x1c91d9 = _0x32bf7d,
          _0x2a386f = this,
          _0x2b44bd = _0x2a386f["_self"]["_c"];
        return _0x2b44bd("div", {
          "staticClass": "custom-report-list"
        }, [_0x2b44bd("div", {
          "staticClass": "report-list-toolbar"
        }, [_0x2b44bd("div", {
          "staticClass": "report-list-heading"
        }, [_0x2b44bd("h2", [_0x2a386f["_v"](_0x2a386f["_s"](_0x2a386f["$t"]("customReport.reportList")))]), _0x2b44bd("span", {
          "staticClass": "report-list-subtitle"
        }, [_0x2a386f["_v"](_0x2a386f["_s"](_0x2a386f["$t"]("customReport.reportListDesc")))])]), _0x2b44bd("div", {
          "staticClass": "report-list-actions"
        }, [_0x2b44bd("a-input-search", {
          "staticClass": "report-search",
          "attrs": {
            "placeholder": _0x2a386f["$t"]("customReport.searchReport"),
            "allow-clear": ""
          },
          "model": {
            "value": _0x2a386f["search"],
            "callback": function (_0x1612a9) {
              var _0x4f07d2 = _0x1c91d9;
              _0x2a386f["search"] = _0x1612a9;
            },
            "expression": "search"
          }
        }), _0x2b44bd("a-button", {
          "attrs": {
            "icon": "folder"
          },
          "on": {
            "click": function (_0x57440b) {
              var _0x65f8f = _0x1c91d9;
              return _0x2a386f["$refs"]["groupManager"]["open"]();
            }
          }
        }, [_0x2a386f["_v"](_0x2a386f["_s"](_0x2a386f["$t"]("customReport.groups")))]), _0x2b44bd("a-button", {
          "attrs": {
            "icon": "database"
          },
          "on": {
            "click": function (_0x3f2706) {
              var _0x258dc8 = _0x1c91d9;
              return _0x2a386f["$refs"]["dataSourceManager"]["open"]();
            }
          }
        }, [_0x2a386f["_v"](_0x2a386f["_s"](_0x2a386f["$t"]("customReport.dataSources")))]), _0x2b44bd("a-button", {
          "attrs": {
            "type": "primary",
            "icon": "plus"
          },
          "on": {
            "click": _0x2a386f["openCreate"]
          }
        }, [_0x2a386f["_v"](_0x2a386f["_s"](_0x2a386f["$t"]("customReport.newReport")))])], 0x1)]), _0x2b44bd("div", {
          "staticClass": "report-list-meta"
        }, [_0x2b44bd("div", {
          "staticClass": "report-filter-row"
        }, [_0x2b44bd("a-select", {
          "staticClass": "group-filter",
          "attrs": {
            "allow-clear": "",
            "placeholder": _0x2a386f["$t"]("customReport.allGroups")
          },
          "model": {
            "value": _0x2a386f["groupUuid"],
            "callback": function (_0x1bd6e5) {
              var _0xb54ec5 = _0x1c91d9;
              _0x2a386f["groupUuid"] = _0x1bd6e5;
            },
            "expression": "groupUuid"
          }
        }, _0x2a386f["_l"](_0x2a386f["groups"], function (_0x348419) {
          var _0x418c48 = _0x1c91d9;
          return _0x2b44bd("a-select-option", {
            "key": _0x348419["uuid"],
            "attrs": {
              "value": _0x348419["uuid"]
            }
          }, [_0x2a386f["_v"](_0x2a386f["_s"](_0x348419["name"]))]);
        }), 0x1), _0x2b44bd("span", {
          "staticClass": "muted"
        }, [_0x2a386f["_v"](_0x2a386f["_s"](_0x2a386f["$t"]("customReport.recordCount", {
          "total": _0x2a386f["filteredReports"]["length"]
        })))])], 0x1), _0x2b44bd("div", {
          "staticClass": "report-summary"
        }, [_0x2b44bd("span", [_0x2b44bd("strong", [_0x2a386f["_v"](_0x2a386f["_s"](_0x2a386f["reports"]["length"]))]), _0x2a386f["_v"](" " + _0x2a386f["_s"](_0x2a386f["$t"]("customReport.reportCount", {
          "count": _0x2a386f["reports"]["length"]
        })))]), _0x2b44bd("span", [_0x2b44bd("i", {
          "staticClass": "status-dot is-published"
        }), _0x2a386f["_v"](_0x2a386f["_s"](_0x2a386f["$t"]("customReport.publishedCount", {
          "count": _0x2a386f["publishedCount"]
        })))]), _0x2b44bd("span", [_0x2b44bd("i", {
          "staticClass": "status-dot is-draft"
        }), _0x2a386f["_v"](_0x2a386f["_s"](_0x2a386f["$t"]("customReport.draftCount", {
          "count": _0x2a386f["reports"]["length"] - _0x2a386f["publishedCount"]
        })))])])]), _0x2b44bd("a-table", {
          "staticClass": "report-list-table",
          "attrs": {
            "columns": _0x2a386f["columns"],
            "data-source": _0x2a386f["filteredReports"],
            "loading": _0x2a386f["loading"],
            "row-key": "uuid",
            "pagination": {
              "pageSize": 0xc,
              "showSizeChanger": !0x0,
              "pageSizeOptions": ["12", "24", "48"]
            },
            "scroll": {
              "x": 0x438
            }
          },
          "scopedSlots": _0x2a386f["_u"]([{
            "key": "status",
            "fn": function (_0x12de29) {
              var _0xed4e6 = _0x1c91d9;
              return [_0x2b44bd("a-tag", {
                "attrs": {
                  "color": "published" === _0x12de29 ? "green" : "orange"
                }
              }, [_0x2a386f["_v"](_0x2a386f["_s"]("published" === _0x12de29 ? _0x2a386f["$t"]("customReport.statusPublished") : _0x2a386f["$t"]("customReport.statusDraft")))])];
            }
          }, {
            "key": "updated",
            "fn": function (_0x26a2d8) {
              return [_0x2a386f["_v"](_0x2a386f["_s"](_0x2a386f["formatDate"](_0x26a2d8)))];
            }
          }, {
            "key": "actions",
            "fn": function (_0x2cd7c9, _0x26f0a2) {
              var _0x24ed73 = _0x1c91d9;
              return [_0x2b44bd("router-link", {
                "staticClass": "report-design-link",
                "attrs": {
                  "to": {
                    "path": "/CustomReportDesigner/"["concat"](_0x26f0a2["uuid"])
                  },
                  "target": "_blank",
                  "rel": "noopener noreferrer"
                }
              }, [_0x2b44bd("a-icon", {
                "attrs": {
                  "type": "edit"
                }
              }), _0x2a386f["_v"](_0x2a386f["_s"](_0x2a386f["$t"]("customReport.actionDesign")))], 0x1), _0x2b44bd("a-button", {
                "attrs": {
                  "type": "link",
                  "icon": "eye"
                },
                "on": {
                  "click": function (_0x530ac1) {
                    var _0x4dc419 = _0x24ed73;
                    return _0x2a386f["preview"](_0x26f0a2);
                  }
                }
              }, [_0x2a386f["_v"](_0x2a386f["_s"](_0x2a386f["$t"]("customReport.actionPreview")))]), "published" === _0x26f0a2["status"] && _0x26f0a2["publishedVersion"] ? _0x2b44bd("a-button", {
                "attrs": {
                  "type": "link",
                  "icon": "play-circle"
                },
                "on": {
                  "click": function (_0x361e0a) {
                    var _0x3cfbe1 = _0x24ed73;
                    return _0x2a386f["run"](_0x26f0a2);
                  }
                }
              }, [_0x2a386f["_v"](" " + _0x2a386f["_s"](_0x2a386f["$t"]("customReport.actionRun")) + " ")]) : _0x2a386f["_e"](), _0x2b44bd("a-dropdown", {
                "attrs": {
                  "trigger": ["click"]
                }
              }, [_0x2b44bd("a-button", {
                "attrs": {
                  "type": "link",
                  "icon": "ellipsis",
                  "title": _0x2a386f["$t"]("customReport.actionMore"),
                  "aria-label": _0x2a386f["$t"]("customReport.actionMore")
                }
              }), _0x2b44bd("a-menu", {
                "attrs": {
                  "slot": "overlay"
                },
                "slot": "overlay"
              }, [_0x2b44bd("a-menu-item", {
                "key": "runtime",
                "on": {
                  "click": function (_0x1b7ecc) {
                    var _0x16e522 = _0x24ed73;
                    return _0x2a386f["openRuntime"](_0x26f0a2);
                  }
                }
              }, [_0x2b44bd("a-icon", {
                "attrs": {
                  "type": "clock-circle"
                }
              }), _0x2a386f["_v"](_0x2a386f["_s"](_0x2a386f["$t"]("customReport.menuRuntime")))], 0x1), _0x2b44bd("a-menu-item", {
                "key": "versions",
                "on": {
                  "click": function (_0x3aff7d) {
                    var _0x4e0367 = _0x24ed73;
                    return _0x2a386f["showVersions"](_0x26f0a2);
                  }
                }
              }, [_0x2b44bd("a-icon", {
                "attrs": {
                  "type": "history"
                }
              }), _0x2a386f["_v"](_0x2a386f["_s"](_0x2a386f["$t"]("customReport.reportVersions")))], 0x1)], 0x1)], 0x1), _0x2b44bd("a-popconfirm", {
                "attrs": {
                  "title": _0x2a386f["$t"]("customReport.confirmDelete")
                },
                "on": {
                  "confirm": function (_0x28a65e) {
                    var _0x42a97d = _0x24ed73;
                    return _0x2a386f["remove"](_0x26f0a2);
                  }
                }
              }, [_0x2b44bd("a-button", {
                "attrs": {
                  "type": "link",
                  "danger": "",
                  "icon": "delete"
                }
              }, [_0x2a386f["_v"](_0x2a386f["_s"](_0x2a386f["$t"]("customReport.actionDelete")))])], 0x1)];
            }
          }])
        }), _0x2b44bd("a-modal", {
          "attrs": {
            "title": _0x2a386f["$t"]("customReport.reportVersions"),
            "footer": null,
            "width": "min(640px, calc(100vw - 32px))",
            "wrap-class-name": "custom-report-dialog"
          },
          "model": {
            "value": _0x2a386f["versionsVisible"],
            "callback": function (_0x5808ec) {
              var _0x2a03c7 = _0x1c91d9;
              _0x2a386f["versionsVisible"] = _0x5808ec;
            },
            "expression": "versionsVisible"
          }
        }, [_0x2b44bd("a-table", {
          "attrs": {
            "size": "small",
            "row-key": "uuid",
            "columns": _0x2a386f["versionColumns"],
            "data-source": _0x2a386f["versions"],
            "loading": _0x2a386f["versionsLoading"],
            "pagination": {
              "pageSize": 0x6
            }
          },
          "scopedSlots": _0x2a386f["_u"]([{
            "key": "publishedAt",
            "fn": function (_0xbeeb96) {
              return [_0x2a386f["_v"](_0x2a386f["_s"](_0x2a386f["formatDate"](_0xbeeb96)))];
            }
          }, {
            "key": "versionStatus",
            "fn": function (_0xc969e1, _0x348e10) {
              var _0x4c5619 = _0x1c91d9;
              return [_0x2b44bd("a-tag", {
                "attrs": {
                  "color": _0x348e10["version"] === _0x2a386f["selectedReport"]["publishedVersion"] ? "green" : "default"
                }
              }, [_0x2a386f["_v"](" " + _0x2a386f["_s"](_0x348e10["version"] === _0x2a386f["selectedReport"]["publishedVersion"] ? _0x2a386f["$t"]("customReport.currentPublished") : _0x2a386f["$t"]("customReport.historicalVersions")) + " ")])];
            }
          }, {
            "key": "versionActions",
            "fn": function (_0x5d4571) {
              var _0x5b8d26 = _0x1c91d9;
              return [_0x2b44bd("a-popconfirm", {
                "attrs": {
                  "title": _0x2a386f["$t"]("customReport.restoreConfirm")
                },
                "on": {
                  "confirm": function (_0x212e14) {
                    var _0x29821d = _0x5b8d26;
                    return _0x2a386f["restoreVersion"](_0x5d4571);
                  }
                }
              }, [_0x2b44bd("a-button", {
                "attrs": {
                  "type": "link",
                  "loading": _0x2a386f["restoringUuid"] === _0x5d4571["uuid"],
                  "icon": "rollback"
                }
              }, [_0x2a386f["_v"](_0x2a386f["_s"](_0x2a386f["$t"]("customReport.restoreVersion")))])], 0x1)];
            }
          }])
        })], 0x1), _0x2b44bd("a-modal", {
          "attrs": {
            "title": _0x2a386f["$t"]("customReport.modalCreateReport"),
            "confirm-loading": _0x2a386f["creating"],
            "width": "min(520px, calc(100vw - 32px))",
            "wrap-class-name": "custom-report-dialog"
          },
          "on": {
            "ok": _0x2a386f["create"]
          },
          "model": {
            "value": _0x2a386f["createVisible"],
            "callback": function (_0x543c5a) {
              _0x2a386f["createVisible"] = _0x543c5a;
            },
            "expression": "createVisible"
          }
        }, [_0x2b44bd("a-form", {
          "attrs": {
            "layout": "vertical"
          }
        }, [_0x2b44bd("a-form-item", {
          "attrs": {
            "label": _0x2a386f["$t"]("customReport.reportName"),
            "required": ""
          }
        }, [_0x2b44bd("a-input", {
          "ref": "nameInput",
          "attrs": {
            "placeholder": _0x2a386f["$t"]("customReport.reportNamePlaceholder")
          },
          "on": {
            "pressEnter": _0x2a386f["create"]
          },
          "model": {
            "value": _0x2a386f["draft"]["name"],
            "callback": function (_0x125120) {
              var _0x547bde = _0x1c91d9;
              _0x2a386f["$set"](_0x2a386f["draft"], "name", "string" == typeof _0x125120 ? _0x125120["trim"]() : _0x125120);
            },
            "expression": "draft.name"
          }
        })], 0x1), _0x2b44bd("a-form-item", {
          "attrs": {
            "label": _0x2a386f["$t"]("customReport.description")
          }
        }, [_0x2b44bd("a-textarea", {
          "attrs": {
            "rows": 0x3,
            "placeholder": _0x2a386f["$t"]("customReport.reportDescPlaceholder")
          },
          "model": {
            "value": _0x2a386f["draft"]["description"],
            "callback": function (_0x311d8c) {
              var _0x4d5906 = _0x1c91d9;
              _0x2a386f["$set"](_0x2a386f["draft"], "description", "string" == typeof _0x311d8c ? _0x311d8c["trim"]() : _0x311d8c);
            },
            "expression": "draft.description"
          }
        })], 0x1)], 0x1)], 0x1), _0x2b44bd("custom-report-data-source-manager", {
          "ref": "dataSourceManager"
        }), _0x2b44bd("custom-report-group-manager", {
          "ref": "groupManager",
          "on": {
            "changed": _0x2a386f["load"]
          }
        }), _0x2b44bd("custom-report-runtime-panel", {
          "ref": "runtimePanel"
        })], 0x1);
      }, [], !0x1, null, "652db624", null));
    _0x578559["default"] = _0x286f05["exports"];
  },
  "69bf": function (_0x12248c, _0x27726d, _0x31db55) {},
  0x2614: function (_0x8623f2, _0x21afaa, _0x1ff425) {},
  "a734": function (_0x58bf4b, _0x14e82d, _0x1a02cc) {
    'use strict';

    var _0x48a601 = a90_0x3c5cf0;
    _0x1a02cc("69bf");
  },
  "f13f": function (_0x2a7c41, _0x151634, _0x2bb30b) {
    'use strict';

    var _0x1dc20a = a90_0x3c5cf0;
    _0x2bb30b("9748");
  }
}]);