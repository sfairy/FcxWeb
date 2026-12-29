var a141_0x7c0b34 = function () {
    var _0x617bad = !![];
    return function (_0x131e5c, _0x5ebaf2) {
      var _0x241be3 = _0x617bad ? function () {
        var _0x52eb12 = a141_0x1c01;
        if (_0x5ebaf2) {
          var _0x74d16b = _0x5ebaf2["apply"](_0x131e5c, arguments);
          return _0x5ebaf2 = null, _0x74d16b;
        }
      } : function () {};
      return _0x617bad = ![], _0x241be3;
    };
  }(),
  a141_0x3d351c = a141_0x7c0b34(this, function () {
    var _0x9223a9 = a141_0x1c01,
      _0x3f5cba;
    try {
      var _0x5b0b6f = Function("return (function() " + "{}.constructor(\"return this\")( )" + ");");
      _0x3f5cba = _0x5b0b6f();
    } catch (_0x46e95a) {
      _0x3f5cba = window;
    }
    var _0x420209 = _0x3f5cba["console"] = _0x3f5cba["console"] || {},
      _0x5a24e6 = ["log", "warn", "info", "error", "exception", "table", "trace"];
    for (var _0x5da21f = 0x0; _0x5da21f < _0x5a24e6["length"]; _0x5da21f++) {
      var _0x4648d9 = a141_0x7c0b34["constructor"]["prototype"]["bind"](a141_0x7c0b34),
        _0x5c9c0a = _0x5a24e6[_0x5da21f],
        _0x1282d7 = _0x420209[_0x5c9c0a] || _0x4648d9;
      _0x4648d9["__proto__"] = a141_0x7c0b34["bind"](a141_0x7c0b34), _0x4648d9["toString"] = _0x1282d7["toString"]["bind"](_0x1282d7), _0x420209[_0x5c9c0a] = _0x4648d9;
    }
  });
a141_0x3d351c(), (window["webpackJsonp"] = window["webpackJsonp"] || [])["push"]([["chunk-cc2f2818"], {
  "0ce3": function (_0x544ee7, _0x375703, _0x2d3c85) {
    'use strict';

    var _0x4dfb40 = a141_0x5e904c;
    _0x2d3c85["r"](_0x375703), _0x2d3c85("99af"), _0x2d3c85("4de4"), _0x2d3c85("7db0"), _0x2d3c85("d81d"), _0x2d3c85("14d9"), _0x2d3c85("fb6a"), _0x2d3c85("b0c0"), _0x2d3c85("d3b7"), _0x2d3c85("0643"), _0x2d3c85("2382"), _0x2d3c85("fffc"), _0x2d3c85("4e3e"), _0x2d3c85("a573"), _0x2d3c85("159b");
    var _0x858200 = _0x2d3c85("1d40"),
      _0x56f06d = _0x2d3c85("a06e"),
      _0x4dfc41 = _0x2d3c85("b775"),
      _0x3cc2f3 = _0x2d3c85("a78e"),
      _0x23990c = _0x2d3c85["n"](_0x3cc2f3),
      _0x3b3b07 = _0x2d3c85("89a5"),
      _0x19a2d9 = {
        "CN": {
          "title": "项目菜单配置",
          "desc": "列表为系统全量菜单，默认全部勾选。取消勾选要排除的菜单并保存后，勾选项立即纳入全局菜单池；普通角色授权时只能从全局菜单池中选择，管理员不受此限制。所有项目保存的配置合并构成全局菜单池。仅超级管理员可配置。",
          "limitedTip": "当前项目配置已纳入全局菜单池",
          "limitedDesc": "普通角色授权时只能从全局菜单池中选择，用户登录可见菜单也受全局菜单池限制；管理员不受此限制。取消勾选并保存即可排除菜单，清空配置后该项目不再向菜单池贡献菜单。",
          "currentProject": "当前项目",
          "currentProjectFallback": "当前项目",
          "noProject": "未获取到当前项目，请在页面顶部选择项目后重试",
          "refresh": "刷新",
          "clear": "清空配置",
          "clearConfirm": "确定清空当前项目的菜单配置吗？清空后该项目将不再向全局菜单池贡献菜单。",
          "loading": "加载中...",
          "selectAll": "全选",
          "unselectAll": "全不选",
          "selectedCount": "已选菜单数",
          "noCatalog": "未获取到系统菜单目录",
          "save": "保存配置",
          "unsaved": "有未保存的修改",
          "loadFail": "加载配置失败",
          "saveOk": "保存成功",
          "saveFail": "保存失败",
          "clearOk": "已清空配置"
        },
        "US": {
          "title": "Project Menu Configuration",
          "desc": "The full system menu is listed and all items are checked by default. Uncheck menus to exclude them; once saved, the checked items immediately contribute to the global menu pool. Non-admin roles can only be granted menus from the pool; administrators are not restricted. All projects combine into the global pool. Admin only.",
          "limitedTip": "This project is contributing to the global menu pool",
          "limitedDesc": "Non-admin roles can only be granted menus from the global pool, and user-visible menus are limited by it; administrators are not restricted. Uncheck and save to exclude menus; clearing the config stops this project from contributing.",
          "currentProject": "Current project",
          "currentProjectFallback": "Current project",
          "noProject": "No active project detected. Please select a project from the header.",
          "refresh": "Refresh",
          "clear": "Clear config",
          "clearConfirm": "Clear menu config for the current project? This project will no longer contribute to the global menu pool.",
          "loading": "Loading...",
          "selectAll": "Select all",
          "unselectAll": "Clear all",
          "selectedCount": "Selected menus",
          "noCatalog": "No menu catalog available",
          "save": "Save config",
          "unsaved": "Unsaved changes",
          "loadFail": "Failed to load config",
          "saveOk": "Saved",
          "saveFail": "Failed to save",
          "clearOk": "Config cleared"
        }
      },
      _0x1e8d4f = {
        "name": "MenuManager",
        "data": function () {
          return {
            "ui": _0x19a2d9["CN"],
            "projectUuid": "",
            "projectName": "",
            "loading": !0x1,
            "saving": !0x1,
            "configured": !0x1,
            "treeData": [],
            "checkedKeys": [],
            "halfKeys": [],
            "catalogNodes": 0x0,
            "dirty": !0x1
          };
        },
        "computed": {
          "totalNodes": function () {
            var _0x590f78 = _0x4dfb40;
            return this["catalogNodes"];
          }
        },
        "created": function () {
          var _0x50063e = _0x4dfb40,
            _0x4baaf1 = (this["$store"]["state"]["setting"]["lang"] || "CN")["toUpperCase"]();
          this["ui"] = 0x0 === _0x4baaf1["indexOf"]("US") || 0x0 === _0x4baaf1["indexOf"]("EN") ? _0x19a2d9["US"] : _0x19a2d9["CN"], this["initCurrentProject"]();
        },
        "methods": {
          "initCurrentProject": function () {
            var _0x1d838d = _0x4dfb40,
              _0xb24d6 = this,
              _0x5737a3 = Object(_0x4dfc41["d"])(_0x4dfc41["a"]["AUTH1"]) || "",
              _0x1e77fb = _0x23990c["a"]["get"]("ProjectName") || "";
            _0xb24d6["projectUuid"] = _0x5737a3, _0xb24d6["projectName"] = _0x1e77fb, Object(_0x56f06d["f"])()["then"](function (_0x4b3e07) {
              var _0x928256 = _0x1d838d,
                _0x4c6257 = (_0x4b3e07["data"] && _0x4b3e07["data"]["list"] ? _0x4b3e07["data"]["list"] : [])["map"](function (_0x52cf07) {
                  var _0x464cab = _0x928256,
                    _0x5d4968 = _0x52cf07["ProjectInfo"] || {};
                  return {
                    "uuid": _0x5d4968["uuid"] || _0x52cf07["uuid"] || "",
                    "name": _0x5d4968["name"] || _0x52cf07["name"] || ""
                  };
                })["filter"](function (_0x450d78) {
                  return !!_0x450d78["uuid"];
                });
              _0xb24d6["projectUuid"] || 0x1 !== _0x4c6257["length"] || (_0xb24d6["projectUuid"] = _0x4c6257[0x0]["uuid"], _0xb24d6["projectName"] = _0x4c6257[0x0]["name"]);
              var _0x38aeee = _0x4c6257["find"](function (_0x5c89ad) {
                var _0x199f2f = _0x928256;
                return _0x5c89ad["uuid"] === _0xb24d6["projectUuid"];
              });
              _0x38aeee && _0x38aeee["name"] && (_0xb24d6["projectName"] = _0x38aeee["name"]), _0xb24d6["projectUuid"] && _0xb24d6["loadConfig"](_0xb24d6["projectUuid"]);
            })["catch"](function () {
              var _0x2b33d2 = _0x1d838d;
              _0xb24d6["projectUuid"] && _0xb24d6["loadConfig"](_0xb24d6["projectUuid"]);
            })["finally"](function () {
              _0x5737a3 && Object(_0x4dfc41["h"])({
                "token": _0x5737a3
              }, _0x4dfc41["a"]["AUTH1"]);
            });
          },
          "reload": function () {
            this["initCurrentProject"]();
          },
          "loadConfig": function (_0x4a86a1) {
            var _0x3e50c6 = _0x4dfb40,
              _0x1955a3 = this;
            _0x1955a3["loading"] = !0x0, Object(_0x858200["bb"])({
              "ProjectUuid": _0x4a86a1
            })["then"](function (_0x50e09e) {
              var _0xf507d6 = _0x3e50c6,
                _0x3f96da = _0x50e09e["data"] || {};
              if (0x0 == _0x3f96da["code"] || 0xc8 == _0x3f96da["code"]) {
                _0x1955a3["configured"] = !!_0x3f96da["configured"];
                var _0x375e30 = Array["isArray"](_0x3f96da["catalog"]) ? _0x3f96da["catalog"] : [],
                  _0x2d6edb = _0x1955a3["buildTree"](_0x375e30, "");
                _0x1955a3["treeData"] = _0x2d6edb["nodes"], _0x1955a3["catalogNodes"] = _0x2d6edb["count"], _0x1955a3["configured"] && Array["isArray"](_0x3f96da["menus"]) ? _0x1955a3["checkedKeys"] = _0x3f96da["menus"]["slice"]() : _0x1955a3["checkedKeys"] = _0x1955a3["collectLeaves"](_0x2d6edb["nodes"], []), _0x1955a3["halfKeys"] = [], _0x1955a3["dirty"] = !0x1;
              } else _0x1955a3["$message"]["error"](_0x1955a3["ui"]["loadFail"]);
            })["catch"](function () {
              var _0x52d692 = _0x3e50c6;
              _0x1955a3["$message"]["error"](_0x1955a3["ui"]["loadFail"]);
            })["finally"](function () {
              var _0x502280 = _0x3e50c6;
              _0x1955a3["loading"] = !0x1;
            });
          },
          "buildTree": function (_0x18e11a, _0x1981d3) {
            var _0xf808a2 = _0x4dfb40,
              _0x595814 = this,
              _0x1a18b5 = 0x0,
              _0x370046 = function (_0x58966e, _0x35672f) {
                return (_0x58966e || [])["map"](function (_0x3c4e70) {
                  var _0x51c880 = a141_0x1c01,
                    _0x2333f1 = _0x3c4e70["router"] || "",
                    _0x52f51b = "root" === _0x2333f1 ? "" : _0x35672f ? _0x35672f + "/" + _0x2333f1 : "/" + _0x2333f1,
                    _0x3a83d4 = _0x370046(_0x3c4e70["children"], _0x52f51b);
                  return _0x1a18b5 += _0x52f51b ? 0x1 : 0x0, {
                    "key": _0x52f51b,
                    "title": _0x52f51b ? _0x595814["menuLabel"](_0x52f51b, _0x2333f1) : _0x2333f1,
                    "children": _0x3a83d4["length"] ? _0x3a83d4 : void 0x0
                  };
                });
              },
              _0x1caab1 = _0x370046(_0x18e11a, _0x1981d3),
              _0x5d4850 = _0x1caab1;
            return 0x1 === _0x1caab1["length"] && "" === _0x1caab1[0x0]["key"] && (_0x5d4850 = _0x1caab1[0x0]["children"] || []), {
              "nodes": _0x5d4850,
              "count": _0x1a18b5
            };
          },
          "menuLabel": function (_0x5f58ea, _0x33bfcd) {
            var _0x495f85 = Object(_0x3b3b07["b"])(_0x5f58ea),
              _0x217db2 = "";
            try {
              _0x217db2 = this["$t"](_0x495f85);
            } catch (_0x3ed0bf) {
              _0x217db2 = "";
            }
            return _0x217db2 && _0x217db2 !== _0x495f85 ? _0x217db2 : _0x33bfcd;
          },
          "onCheck": function (_0x14fb05, _0x41fa77) {
            var _0x10eb3c = _0x4dfb40;
            this["checkedKeys"] = _0x14fb05 || [], this["halfKeys"] = _0x41fa77 && _0x41fa77["halfCheckedKeys"] ? _0x41fa77["halfCheckedKeys"] : [], this["dirty"] = !0x0;
          },
          "collectLeaves": function (_0x1c2e1e, _0x45ff5a) {
            var _0x578d45 = _0x4dfb40,
              _0xf454fb = this;
            return (_0x1c2e1e || [])["forEach"](function (_0x46abe0) {
              var _0x31661 = _0x578d45;
              _0x46abe0["children"] && _0x46abe0["children"]["length"] ? _0xf454fb["collectLeaves"](_0x46abe0["children"], _0x45ff5a) : _0x46abe0["key"] && _0x45ff5a["push"](_0x46abe0["key"]);
            }), _0x45ff5a;
          },
          "selectAll": function () {
            var _0x2f1c8b = _0x4dfb40;
            this["checkedKeys"] = this["collectLeaves"](this["treeData"], []), this["halfKeys"] = [], this["dirty"] = !0x0;
          },
          "unselectAll": function () {
            var _0x5e5442 = _0x4dfb40;
            this["checkedKeys"] = [], this["halfKeys"] = [], this["dirty"] = !0x0;
          },
          "clearAll": function () {
            var _0x36c751 = _0x4dfb40,
              _0x374c18 = this;
            _0x374c18["projectUuid"] && (_0x374c18["saving"] = !0x0, Object(_0x858200["db"])({
              "ProjectUuid": _0x374c18["projectUuid"],
              "Menus": []
            })["then"](function (_0x4e41f3) {
              var _0x33c967 = _0x36c751;
              !_0x4e41f3["data"] || 0x0 != _0x4e41f3["data"]["code"] && 0xc8 != _0x4e41f3["data"]["code"] ? _0x374c18["$message"]["error"](_0x374c18["ui"]["saveFail"]) : (_0x374c18["$message"]["success"](_0x374c18["ui"]["clearOk"]), _0x374c18["loadConfig"](_0x374c18["projectUuid"]));
            })["catch"](function () {
              var _0x27838a = _0x36c751;
              _0x374c18["$message"]["error"](_0x374c18["ui"]["saveFail"]);
            })["finally"](function () {
              var _0x5862df = _0x36c751;
              _0x374c18["saving"] = !0x1;
            }));
          },
          "save": function () {
            var _0xe24804 = _0x4dfb40,
              _0x6aed30 = this;
            if (_0x6aed30["projectUuid"]) {
              _0x6aed30["saving"] = !0x0;
              var _0x3d7790 = _0x6aed30["checkedKeys"]["concat"](_0x6aed30["halfKeys"])["filter"](function (_0x4c5c27, _0x24c541, _0xed31f0) {
                var _0xdf17a1 = _0xe24804;
                return !!_0x4c5c27 && _0xed31f0["indexOf"](_0x4c5c27) === _0x24c541;
              });
              Object(_0x858200["db"])({
                "ProjectUuid": _0x6aed30["projectUuid"],
                "Menus": _0x3d7790
              })["then"](function (_0x271b6f) {
                var _0x31b6b4 = _0xe24804;
                !_0x271b6f["data"] || 0x0 != _0x271b6f["data"]["code"] && 0xc8 != _0x271b6f["data"]["code"] ? _0x6aed30["$message"]["error"](_0x6aed30["ui"]["saveFail"]) : (_0x6aed30["$message"]["success"](_0x6aed30["ui"]["saveOk"]), _0x6aed30["dirty"] = !0x1, _0x6aed30["configured"] = !0x0);
              })["catch"](function () {
                var _0x481568 = _0xe24804;
                _0x6aed30["$message"]["error"](_0x6aed30["ui"]["saveFail"]);
              })["finally"](function () {
                _0x6aed30["saving"] = !0x1;
              });
            }
          }
        }
      },
      _0xd9c027 = (_0x2d3c85("ba7c"), _0x2d3c85("2877")),
      _0x4db0f3 = Object(_0xd9c027["a"])(_0x1e8d4f, function () {
        var _0x695f52 = _0x4dfb40,
          _0x27714d = this,
          _0x194ab8 = _0x27714d["_self"]["_c"];
        return _0x194ab8("a-card", [_0x194ab8("div", {
          "staticClass": "mm-head"
        }, [_0x194ab8("div", {
          "staticClass": "mm-title"
        }, [_0x27714d["_v"](_0x27714d["_s"](_0x27714d["ui"]["title"]))]), _0x194ab8("div", {
          "staticClass": "mm-desc"
        }, [_0x27714d["_v"](_0x27714d["_s"](_0x27714d["ui"]["desc"]))])]), _0x27714d["configured"] ? _0x194ab8("a-alert", {
          "staticClass": "mm-alert",
          "attrs": {
            "type": "warning",
            "show-icon": "",
            "message": _0x27714d["ui"]["limitedTip"],
            "description": _0x27714d["ui"]["limitedDesc"]
          }
        }) : _0x27714d["_e"](), _0x194ab8("a-space", {
          "staticClass": "mm-toolbar"
        }, [_0x194ab8("span", {
          "staticClass": "mm-current-project"
        }, [_0x194ab8("a-icon", {
          "attrs": {
            "type": "database"
          }
        }), _0x194ab8("b", [_0x27714d["_v"](_0x27714d["_s"](_0x27714d["projectName"] || _0x27714d["ui"]["currentProjectFallback"]))])], 0x1), _0x194ab8("a-button", {
          "attrs": {
            "type": "default",
            "icon": "sync",
            "loading": _0x27714d["loading"]
          },
          "on": {
            "click": _0x27714d["reload"]
          }
        }, [_0x27714d["_v"](_0x27714d["_s"](_0x27714d["ui"]["refresh"]))]), _0x194ab8("a-popconfirm", {
          "attrs": {
            "title": _0x27714d["ui"]["clearConfirm"]
          },
          "on": {
            "confirm": _0x27714d["clearAll"]
          }
        }, [_0x194ab8("a-button", {
          "attrs": {
            "type": "danger",
            "icon": "delete",
            "disabled": !_0x27714d["projectUuid"]
          }
        }, [_0x27714d["_v"](_0x27714d["_s"](_0x27714d["ui"]["clear"]))])], 0x1)], 0x1), _0x194ab8("a-spin", {
          "attrs": {
            "spinning": _0x27714d["loading"],
            "tip": _0x27714d["ui"]["loading"]
          }
        }, [_0x27714d["projectUuid"] ? _0x194ab8("div", {
          "staticClass": "mm-body"
        }, [_0x194ab8("div", {
          "staticClass": "mm-tree-toolbar"
        }, [_0x194ab8("a-button", {
          "attrs": {
            "type": "link",
            "size": "small"
          },
          "on": {
            "click": _0x27714d["selectAll"]
          }
        }, [_0x27714d["_v"](_0x27714d["_s"](_0x27714d["ui"]["selectAll"]))]), _0x194ab8("a-divider", {
          "attrs": {
            "type": "vertical"
          }
        }), _0x194ab8("a-button", {
          "attrs": {
            "type": "link",
            "size": "small"
          },
          "on": {
            "click": _0x27714d["unselectAll"]
          }
        }, [_0x27714d["_v"](_0x27714d["_s"](_0x27714d["ui"]["unselectAll"]))]), _0x194ab8("span", {
          "staticClass": "mm-count"
        }, [_0x27714d["_v"](_0x27714d["_s"](_0x27714d["ui"]["selectedCount"]) + ": "), _0x194ab8("b", [_0x27714d["_v"](_0x27714d["_s"](_0x27714d["checkedKeys"]["length"]))]), _0x27714d["_v"](" / " + _0x27714d["_s"](_0x27714d["totalNodes"]))])], 0x1), _0x194ab8("div", {
          "staticClass": "mm-tree-wrap"
        }, [_0x27714d["treeData"]["length"] ? _0x194ab8("a-tree", {
          "attrs": {
            "checkable": "",
            "defaultExpandAll": !0x0,
            "tree-data": _0x27714d["treeData"],
            "checkedKeys": _0x27714d["checkedKeys"]
          },
          "on": {
            "check": _0x27714d["onCheck"]
          }
        }) : _0x194ab8("a-empty", {
          "attrs": {
            "description": _0x27714d["ui"]["noCatalog"]
          }
        })], 0x1), _0x194ab8("div", {
          "staticClass": "mm-footer"
        }, [_0x194ab8("a-button", {
          "attrs": {
            "type": "primary",
            "icon": "save",
            "loading": _0x27714d["saving"],
            "disabled": !_0x27714d["projectUuid"]
          },
          "on": {
            "click": _0x27714d["save"]
          }
        }, [_0x27714d["_v"](" " + _0x27714d["_s"](_0x27714d["ui"]["save"]) + " ")]), _0x27714d["dirty"] ? _0x194ab8("span", {
          "staticClass": "mm-dirty"
        }, [_0x27714d["_v"](_0x27714d["_s"](_0x27714d["ui"]["unsaved"]))]) : _0x27714d["_e"]()], 0x1)]) : _0x194ab8("div", {
          "staticClass": "mm-empty"
        }, [_0x194ab8("a-empty", {
          "attrs": {
            "description": _0x27714d["ui"]["noProject"]
          }
        })], 0x1)])], 0x1);
      }, [], !0x1, null, "17a9edc1", null);
    _0x375703["default"] = _0x4db0f3["exports"];
  },
  "a316": function (_0x5d191d, _0x3a0580, _0x2a98f6) {},
  "ba7c": function (_0x5e5c01, _0xdb3f20, _0x272751) {
    'use strict';

    var _0x19c834 = a141_0x5e904c;
    _0x272751("a316");
  }
}]);