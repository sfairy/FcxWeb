var a9_0x4b8ebd = function () {
    var _0xb11df0 = !![];
    return function (_0x24e94c, _0x5273f9) {
      var _0x230a00 = _0xb11df0 ? function () {
        var _0x257219 = a9_0x396e;
        if (_0x5273f9) {
          var _0x3d7572 = _0x5273f9["apply"](_0x24e94c, arguments);
          return _0x5273f9 = null, _0x3d7572;
        }
      } : function () {};
      return _0xb11df0 = ![], _0x230a00;
    };
  }(),
  a9_0x46981d = a9_0x4b8ebd(this, function () {
    var _0x3c5e04 = a9_0x396e,
      _0x132215;
    try {
      var _0x10374a = Function("return (function() " + "{}.constructor(\"return this\")( )" + ");");
      _0x132215 = _0x10374a();
    } catch (_0x37c3c8) {
      _0x132215 = window;
    }
    var _0xdd733 = _0x132215["console"] = _0x132215["console"] || {},
      _0x30430a = ["log", "warn", "info", "error", "exception", "table", "trace"];
    for (var _0x4a4e21 = 0x0; _0x4a4e21 < _0x30430a["length"]; _0x4a4e21++) {
      var _0x7203fd = a9_0x4b8ebd["constructor"]["prototype"]["bind"](a9_0x4b8ebd),
        _0x4afdec = _0x30430a[_0x4a4e21],
        _0x5904ef = _0xdd733[_0x4afdec] || _0x7203fd;
      _0x7203fd["__proto__"] = a9_0x4b8ebd["bind"](a9_0x4b8ebd), _0x7203fd["toString"] = _0x5904ef["toString"]["bind"](_0x5904ef), _0xdd733[_0x4afdec] = _0x7203fd;
    }
  });
a9_0x46981d(), (window["webpackJsonp"] = window["webpackJsonp"] || [])["push"]([["chunk-0c748950"], {
  "c160": function (_0x562793, _0x288d9d, _0x1f6153) {
    'use strict';

    var _0x53bb9e = a9_0x141ddb;
    _0x1f6153["r"](_0x288d9d), _0x1f6153("b0c0");
    var _0x41626e = _0x1f6153("c7eb"),
      _0x59dec1 = _0x1f6153("1da1"),
      _0x3c08c2 = (_0x1f6153("d9e2"), _0x1f6153("4de4"), _0x1f6153("d81d"), _0x1f6153("fb6a"), _0x1f6153("a9e3"), _0x1f6153("d3b7"), _0x1f6153("0643"), _0x1f6153("2382"), _0x1f6153("a573"), _0x1f6153("9a9a"), _0x1f6153("1432")),
      _0x50dc46 = {
        "enabled": !0x0,
        "apiKey": "",
        "baseUrl": "",
        "model": "",
        "mcpEnabled": !0x1,
        "mcpUrl": "",
        "mcpApiKey": "",
        "mcpToolName": "",
        "mcpToolArgs": "{}",
        "timeoutSeconds": 0x78,
        "helpPromptBudget": 0x0
      },
      _0x1aaea2 = {
        "name": "AIConfig",
        "data": function () {
          var _0xc9d972 = _0x53bb9e;
          return {
            "loading": !0x1,
            "saving": !0x1,
            "errorMsg": "",
            "apiKeyConfigured": !0x1,
            "modelLoading": !0x1,
            "modelError": "",
            "modelOptions": [],
            "form": Object["assign"]({}, _0x50dc46)
          };
        },
        "watch": {
          "form.baseUrl": "resetModelOptions",
          "form.apiKey": "resetModelOptions"
        },
        "mounted": function () {
          var _0x2d413a = _0x53bb9e;
          this["load"]();
        },
        "methods": {
          "load": function () {
            var _0x13ba73 = _0x53bb9e,
              _0x387dd3 = this;
            return Object(_0x59dec1["a"])(Object(_0x41626e["a"])()["mark"](function _0x53ecbd() {
              var _0x46b942 = _0x13ba73,
                _0x460549,
                _0x384e2f,
                _0x25ecab;
              return Object(_0x41626e["a"])()["wrap"](function (_0x1983c0) {
                var _0x50c5e4 = _0x46b942;
                for (;;) switch (_0x1983c0["prev"] = _0x1983c0["next"]) {
                  case 0x0:
                    return _0x387dd3["loading"] = !0x0, _0x387dd3["errorMsg"] = "", _0x1983c0["prev"] = 0x2, _0x1983c0["next"] = 0x5, Object(_0x3c08c2["h"])({});
                  case 0x5:
                    if (_0x460549 = _0x1983c0["sent"], !(_0x384e2f = _0x460549 && _0x460549["data"] ? _0x460549["data"] : _0x460549)["code"] || 0x0 === _0x384e2f["code"]) {
                      _0x1983c0["next"] = 0xa;
                      break;
                    }
                    return _0x387dd3["errorMsg"] = _0x384e2f["msg"] || "读取配置失败", _0x1983c0["abrupt"]("return");
                  case 0xa:
                    _0x25ecab = _0x384e2f["result"] || {}, _0x387dd3["form"]["enabled"] = !0x1 !== _0x25ecab["enabled"], _0x387dd3["form"]["apiKey"] = _0x25ecab["apiKey"] || "", _0x387dd3["form"]["baseUrl"] = _0x25ecab["baseUrl"] || "", _0x387dd3["form"]["model"] = _0x25ecab["model"] || "", _0x387dd3["form"]["mcpEnabled"] = !0x0 === _0x25ecab["mcpEnabled"], _0x387dd3["form"]["mcpUrl"] = _0x25ecab["mcpUrl"] || "", _0x387dd3["form"]["mcpApiKey"] = _0x25ecab["mcpApiKey"] || "", _0x387dd3["form"]["mcpToolName"] = _0x25ecab["mcpToolName"] || "", _0x387dd3["form"]["mcpToolArgs"] = _0x25ecab["mcpToolArgs"] || "{}", _0x387dd3["form"]["timeoutSeconds"] = _0x25ecab["timeoutSeconds"] || 0x78, _0x387dd3["form"]["helpPromptBudget"] = _0x25ecab["helpPromptBudget"] || 0x0, _0x387dd3["apiKeyConfigured"] = !0x0 === _0x25ecab["apiKeyConfigured"], _0x387dd3["modelOptions"] = _0x387dd3["builtinModelOptions"](_0x25ecab["model"]), _0x1983c0["next"] = 0x1d;
                    break;
                  case 0x1a:
                    _0x1983c0["prev"] = 0x1a, _0x1983c0["t0"] = _0x1983c0["catch"](0x2), _0x387dd3["errorMsg"] = "读取配置失败：" + (_0x1983c0["t0"] && _0x1983c0["t0"]["message"] ? _0x1983c0["t0"]["message"] : _0x1983c0["t0"]);
                  case 0x1d:
                    return _0x1983c0["prev"] = 0x1d, _0x387dd3["loading"] = !0x1, _0x1983c0["finish"](0x1d);
                  case 0x20:
                  case "end":
                    return _0x1983c0["stop"]();
                }
              }, _0x53ecbd, null, [[0x2, 0x1a, 0x1d, 0x20]]);
            }))();
          },
          "save": function () {
            var _0x29bb34 = this;
            return Object(_0x59dec1["a"])(Object(_0x41626e["a"])()["mark"](function _0x147713() {
              var _0x1a7222 = a9_0x396e,
                _0x39c950,
                _0x3bf704,
                _0x546901,
                _0xb89f52;
              return Object(_0x41626e["a"])()["wrap"](function (_0xab1abc) {
                var _0x1c0d5d = _0x1a7222;
                for (;;) switch (_0xab1abc["prev"] = _0xab1abc["next"]) {
                  case 0x0:
                    if (_0x29bb34["form"]["model"]) {
                      _0xab1abc["next"] = 0x3;
                      break;
                    }
                    return _0x29bb34["errorMsg"] = "请先获取模型列表并选择模型", _0xab1abc["abrupt"]("return");
                  case 0x3:
                    if (0x0 === (_0x39c950 = Number(_0x29bb34["form"]["helpPromptBudget"]) || 0x0) || !(_0x39c950 < 0x7d0 || _0x39c950 > 0x30d40)) {
                      _0xab1abc["next"] = 0x7;
                      break;
                    }
                    return _0x29bb34["errorMsg"] = "帮助提示词预算应为 0（不限制）或 2000 ~ 200000 之间", _0xab1abc["abrupt"]("return");
                  case 0x7:
                    return _0x29bb34["saving"] = !0x0, _0x29bb34["errorMsg"] = "", _0xab1abc["prev"] = 0x9, _0xab1abc["next"] = 0xc, Object(_0x3c08c2["j"])({
                      "enabled": _0x29bb34["form"]["enabled"],
                      "apiKey": _0x29bb34["form"]["apiKey"],
                      "baseUrl": _0x29bb34["form"]["baseUrl"],
                      "model": _0x29bb34["form"]["model"],
                      "mcpEnabled": _0x29bb34["form"]["mcpEnabled"],
                      "mcpUrl": _0x29bb34["form"]["mcpUrl"],
                      "mcpApiKey": _0x29bb34["form"]["mcpApiKey"],
                      "mcpToolName": _0x29bb34["form"]["mcpToolName"],
                      "mcpToolArgs": _0x29bb34["form"]["mcpToolArgs"],
                      "timeoutSeconds": _0x29bb34["form"]["timeoutSeconds"],
                      "helpPromptBudget": _0x39c950
                    });
                  case 0xc:
                    if (_0x3bf704 = _0xab1abc["sent"], !(_0x546901 = _0x3bf704 && _0x3bf704["data"] ? _0x3bf704["data"] : _0x3bf704)["code"] || 0x0 === _0x546901["code"]) {
                      _0xab1abc["next"] = 0x12;
                      break;
                    }
                    _0x29bb34["errorMsg"] = _0x546901["msg"] || "保存失败", _0xab1abc["next"] = 0x17;
                    break;
                  case 0x12:
                    return _0x29bb34["$message"]["success"]("AI 配置已保存"), _0xb89f52 = _0x29bb34["modelOptions"]["slice"](), _0xab1abc["next"] = 0x16, _0x29bb34["load"]();
                  case 0x16:
                    _0x29bb34["modelOptions"] = _0xb89f52;
                  case 0x17:
                    _0xab1abc["next"] = 0x1c;
                    break;
                  case 0x19:
                    _0xab1abc["prev"] = 0x19, _0xab1abc["t0"] = _0xab1abc["catch"](0x9), _0x29bb34["errorMsg"] = "保存失败：" + (_0xab1abc["t0"] && _0xab1abc["t0"]["message"] ? _0xab1abc["t0"]["message"] : _0xab1abc["t0"]);
                  case 0x1c:
                    return _0xab1abc["prev"] = 0x1c, _0x29bb34["saving"] = !0x1, _0xab1abc["finish"](0x1c);
                  case 0x1f:
                  case "end":
                    return _0xab1abc["stop"]();
                }
              }, _0x147713, null, [[0x9, 0x19, 0x1c, 0x1f]]);
            }))();
          },
          "fetchModels": function () {
            var _0x31b1e1 = _0x53bb9e,
              _0x3ed83c = this;
            return Object(_0x59dec1["a"])(Object(_0x41626e["a"])()["mark"](function _0x4a1059() {
              var _0x1388c3 = _0x31b1e1,
                _0x15b739,
                _0x594881,
                _0x40e0df,
                _0x295bdd,
                _0x588142,
                _0x43c13c;
              return Object(_0x41626e["a"])()["wrap"](function (_0x1aa7ec) {
                var _0xefbebb = _0x1388c3;
                for (;;) switch (_0x1aa7ec["prev"] = _0x1aa7ec["next"]) {
                  case 0x0:
                    return _0x3ed83c["modelLoading"] = !0x0, _0x3ed83c["modelError"] = "", _0x15b739 = _0x3ed83c["form"]["baseUrl"], _0x594881 = _0x3ed83c["form"]["apiKey"], _0x1aa7ec["prev"] = 0x4, _0x1aa7ec["next"] = 0x7, Object(_0x3c08c2["b"])({
                      "baseUrl": _0x15b739,
                      "apiKey": _0x594881,
                      "timeoutSeconds": _0x3ed83c["form"]["timeoutSeconds"]
                    });
                  case 0x7:
                    if (_0x40e0df = _0x1aa7ec["sent"], _0x15b739 === _0x3ed83c["form"]["baseUrl"] && _0x594881 === _0x3ed83c["form"]["apiKey"]) {
                      _0x1aa7ec["next"] = 0xa;
                      break;
                    }
                    throw new Error("接口地址或 API Key 已变化，请重新获取模型列表");
                  case 0xa:
                    if (!(_0x295bdd = _0x40e0df && _0x40e0df["data"] ? _0x40e0df["data"] : _0x40e0df)["code"] || 0x0 === _0x295bdd["code"]) {
                      _0x1aa7ec["next"] = 0xd;
                      break;
                    }
                    throw new Error(_0x295bdd["msg"] || "获取模型列表失败");
                  case 0xd:
                    if ((_0x588142 = Array["isArray"](_0x295bdd["result"]) ? _0x295bdd["result"] : [])["length"]) {
                      _0x1aa7ec["next"] = 0x10;
                      break;
                    }
                    throw new Error("服务商没有返回可用模型");
                  case 0x10:
                    _0x43c13c = _0x588142["filter"](function (_0xe915f3) {
                      return _0xe915f3 && _0xe915f3["id"];
                    })["map"](function (_0x1141aa) {
                      var _0x16a0ec = _0x1141aa["name"] || _0x1141aa["id"];
                      return {
                        "id": _0x1141aa["id"],
                        "name": _0x16a0ec,
                        "label": _0x16a0ec === _0x1141aa["id"] ? _0x1141aa["id"] : _0x16a0ec + " (" + _0x1141aa["id"] + ")"
                      };
                    }), _0x3ed83c["form"]["model"] && !_0x43c13c["some"](function (_0x52efce) {
                      var _0x197055 = _0xefbebb;
                      return _0x52efce["id"] === _0x3ed83c["form"]["model"];
                    }) && (_0x3ed83c["form"]["model"] = "", _0x3ed83c["modelError"] = "当前配置的模型不在服务商清单中，请重新选择"), _0x3ed83c["modelOptions"] = _0x43c13c, _0x3ed83c["$message"]["success"]("已获取 " + _0x43c13c["length"] + " 个模型"), _0x1aa7ec["next"] = 0x19;
                    break;
                  case 0x16:
                    _0x1aa7ec["prev"] = 0x16, _0x1aa7ec["t0"] = _0x1aa7ec["catch"](0x4), _0x3ed83c["modelError"] = _0x1aa7ec["t0"] && _0x1aa7ec["t0"]["message"] ? _0x1aa7ec["t0"]["message"] : String(_0x1aa7ec["t0"]);
                  case 0x19:
                    return _0x1aa7ec["prev"] = 0x19, _0x3ed83c["modelLoading"] = !0x1, _0x1aa7ec["finish"](0x19);
                  case 0x1c:
                  case "end":
                    return _0x1aa7ec["stop"]();
                }
              }, _0x4a1059, null, [[0x4, 0x16, 0x19, 0x1c]]);
            }))();
          },
          "resetModelOptions": function () {
            var _0x312d33 = _0x53bb9e;
            this["saving"] || (this["modelOptions"] = this["builtinModelOptions"](this["form"]["model"]), this["modelError"] = "");
          },
          "builtinModelOptions": function (_0x14b595) {
            var _0x22bb54 = _0x53bb9e,
              _0x58605d = [];
            return _0x14b595 && !_0x58605d["some"](function (_0x308b86) {
              return _0x308b86["id"] === _0x14b595;
            }) && _0x58605d["unshift"]({
              "id": _0x14b595,
              "name": _0x14b595,
              "label": _0x14b595 + "（当前配置）"
            }), _0x58605d;
          }
        }
      },
      _0x3eb645 = (_0x1f6153("ebcd"), _0x1f6153("2877")),
      _0x42ed9d = Object(_0x3eb645["a"])(_0x1aaea2, function () {
        var _0x205762 = _0x53bb9e,
          _0x103656 = this,
          _0x53ef92 = _0x103656["_self"]["_c"];
        return _0x53ef92("div", {
          "staticClass": "ai-config-page"
        }, [_0x53ef92("a-card", {
          "attrs": {
            "title": "AI 服务配置"
          }
        }, [_0x53ef92("a-alert", {
          "staticClass": "page-alert",
          "attrs": {
            "type": "info",
            "show-icon": "",
            "message": "配置大模型服务后，「智创中心」才能生成 2D/3D 画面与脚本。API Key 保存后不会明文回显，只显示后 4 位。"
          }
        }), _0x53ef92("a-spin", {
          "attrs": {
            "spinning": _0x103656["loading"]
          }
        }, [_0x53ef92("a-form", {
          "staticClass": "ai-config-form",
          "attrs": {
            "label-col": {
              "span": 0x5
            },
            "wrapper-col": {
              "span": 0x13
            }
          }
        }, [_0x53ef92("a-divider", {
          "staticClass": "section-divider",
          "attrs": {
            "orientation": "left"
          }
        }, [_0x103656["_v"]("基础配置")]), _0x53ef92("a-row", {
          "staticClass": "basic-config-row",
          "attrs": {
            "gutter": 0x10
          }
        }, [_0x53ef92("a-col", {
          "attrs": {
            "xs": 0x18,
            "sm": 0x18,
            "md": 0xc,
            "lg": 0x8,
            "xl": 0x7
          }
        }, [_0x53ef92("a-form-item", {
          "attrs": {
            "label": "启用 AI 服务",
            "label-col": {
              "span": 0x9
            },
            "wrapper-col": {
              "span": 0xf
            }
          }
        }, [_0x53ef92("a-switch", {
          "attrs": {
            "checked-children": "开",
            "un-checked-children": "关"
          },
          "model": {
            "value": _0x103656["form"]["enabled"],
            "callback": function (_0x173993) {
              var _0x456e9b = _0x205762;
              _0x103656["$set"](_0x103656["form"], "enabled", _0x173993);
            },
            "expression": "form.enabled"
          }
        })], 0x1)], 0x1), _0x53ef92("a-col", {
          "attrs": {
            "xs": 0x18,
            "sm": 0x18,
            "md": 0xc,
            "lg": 0x8,
            "xl": 0x8
          }
        }, [_0x53ef92("a-form-item", {
          "attrs": {
            "label": "超时（秒）",
            "label-col": {
              "span": 0x9
            },
            "wrapper-col": {
              "span": 0xf
            }
          }
        }, [_0x53ef92("a-input-number", {
          "staticClass": "timeout-input",
          "attrs": {
            "min": 0xa,
            "max": 0x258
          },
          "model": {
            "value": _0x103656["form"]["timeoutSeconds"],
            "callback": function (_0x3138ea) {
              var _0x421c54 = _0x205762;
              _0x103656["$set"](_0x103656["form"], "timeoutSeconds", _0x3138ea);
            },
            "expression": "form.timeoutSeconds"
          }
        })], 0x1)], 0x1), _0x53ef92("a-col", {
          "attrs": {
            "xs": 0x18,
            "sm": 0x18,
            "md": 0x18,
            "lg": 0x8,
            "xl": 0x9
          }
        }, [_0x53ef92("a-form-item", {
          "attrs": {
            "label": "提示词预算",
            "label-col": {
              "span": 0x8
            },
            "wrapper-col": {
              "span": 0x10
            }
          }
        }, [_0x53ef92("a-input-number", {
          "staticClass": "timeout-input",
          "attrs": {
            "min": 0x0,
            "max": 0x30d40,
            "step": 0x3e8
          },
          "model": {
            "value": _0x103656["form"]["helpPromptBudget"],
            "callback": function (_0x1ac8a9) {
              var _0x320e18 = _0x205762;
              _0x103656["$set"](_0x103656["form"], "helpPromptBudget", _0x1ac8a9);
            },
            "expression": "form.helpPromptBudget"
          }
        })], 0x1)], 0x1)], 0x1), _0x53ef92("div", {
          "staticClass": "field-hints"
        }, [_0x53ef92("span", [_0x103656["_v"]("超时 10 ~ 600 秒，超出范围保持原值。")]), _0x53ef92("span", [_0x103656["_v"]("提示词预算：0 = 不限制；8K 模型 4000 ~ 5000，16K 模型 8000 ~ 10000。")]), _0x53ef92("span", [_0x103656["_v"]("预算保存后立即生效；修改提示词文件需重启服务。")])]), _0x53ef92("div", {
          "staticClass": "ai-budget-note"
        }, [_0x103656["_v"](" 配置预算后，帮助提示词按预算分片注入：数据查询与操作指令协议、回答规范、平台概述始终保留，功能章节按提问命中；历史对话、本次提问与数据回注额度按比例同步缩放。填 0 或留空表示使用全量提示词。 ")]), _0x53ef92("a-form-item", {
          "attrs": {
            "label": "接口地址 BaseURL"
          }
        }, [_0x53ef92("a-input", {
          "attrs": {
            "placeholder": "https://ark.cn-beijing.volces.com/api/v3/responses"
          },
          "model": {
            "value": _0x103656["form"]["baseUrl"],
            "callback": function (_0x2728d7) {
              var _0x37a985 = _0x205762;
              _0x103656["$set"](_0x103656["form"], "baseUrl", _0x2728d7);
            },
            "expression": "form.baseUrl"
          }
        })], 0x1), _0x53ef92("a-form-item", {
          "attrs": {
            "label": "API Key"
          }
        }, [_0x53ef92("a-input", {
          "attrs": {
            "type": "password",
            "placeholder": "填写后保存；留空或保持掩码表示不修改"
          },
          "model": {
            "value": _0x103656["form"]["apiKey"],
            "callback": function (_0x510726) {
              var _0x1627b3 = _0x205762;
              _0x103656["$set"](_0x103656["form"], "apiKey", _0x510726);
            },
            "expression": "form.apiKey"
          }
        }), _0x103656["apiKeyConfigured"] ? _0x53ef92("div", {
          "staticClass": "hint"
        }, [_0x103656["_v"]("已配置，当前显示为掩码：" + _0x103656["_s"](_0x103656["form"]["apiKey"]))]) : _0x53ef92("div", {
          "staticClass": "hint warn"
        }, [_0x103656["_v"]("尚未配置 API Key")])], 0x1), _0x53ef92("a-form-item", {
          "attrs": {
            "label": "模型 Model"
          }
        }, [_0x53ef92("div", {
          "staticClass": "model-selector"
        }, [_0x53ef92("a-select", {
          "attrs": {
            "show-search": "",
            "option-filter-prop": "children",
            "placeholder": _0x103656["modelOptions"]["length"] ? "请选择模型" : "请先获取模型列表",
            "not-found-content": _0x103656["modelLoading"] ? "正在获取模型列表…" : "没有匹配的模型"
          },
          "model": {
            "value": _0x103656["form"]["model"],
            "callback": function (_0x178a94) {
              var _0x462479 = _0x205762;
              _0x103656["$set"](_0x103656["form"], "model", _0x178a94);
            },
            "expression": "form.model"
          }
        }, _0x103656["_l"](_0x103656["modelOptions"], function (_0x105fca) {
          var _0x25c5a1 = _0x205762;
          return _0x53ef92("a-select-option", {
            "key": _0x105fca["id"],
            "attrs": {
              "value": _0x105fca["id"]
            }
          }, [_0x103656["_v"](" " + _0x103656["_s"](_0x105fca["label"] || _0x105fca["name"] || _0x105fca["id"]) + " ")]);
        }), 0x1), _0x53ef92("a-button", {
          "attrs": {
            "loading": _0x103656["modelLoading"],
            "disabled": !_0x103656["form"]["baseUrl"] || !_0x103656["form"]["apiKey"]
          },
          "on": {
            "click": _0x103656["fetchModels"]
          }
        }, [_0x103656["_v"](" 获取模型列表 ")])], 0x1), _0x53ef92("div", {
          "staticClass": "hint"
        }, [_0x103656["_v"]("默认提供智谱免费模型；也可通过服务商 API 获取完整模型列表，地址或 API Key 修改后请重新获取。")]), _0x103656["modelError"] ? _0x53ef92("a-alert", {
          "staticStyle": {
            "margin-top": "6px"
          },
          "attrs": {
            "type": "error",
            "message": _0x103656["modelError"],
            "show-icon": ""
          }
        }) : _0x103656["_e"]()], 0x1), _0x53ef92("a-divider", {
          "staticClass": "section-divider",
          "attrs": {
            "orientation": "left"
          }
        }, [_0x103656["_v"]("MCP 上下文（可选）")]), _0x53ef92("a-form-item", {
          "attrs": {
            "label": "启用 MCP"
          }
        }, [_0x53ef92("a-switch", {
          "attrs": {
            "checked-children": "开",
            "un-checked-children": "关"
          },
          "model": {
            "value": _0x103656["form"]["mcpEnabled"],
            "callback": function (_0x3dc440) {
              var _0x59feb3 = _0x205762;
              _0x103656["$set"](_0x103656["form"], "mcpEnabled", _0x3dc440);
            },
            "expression": "form.mcpEnabled"
          }
        })], 0x1), _0x53ef92("a-form-item", {
          "attrs": {
            "label": "MCP 工具名"
          }
        }, [_0x53ef92("a-input", {
          "model": {
            "value": _0x103656["form"]["mcpToolName"],
            "callback": function (_0x5d01b0) {
              var _0x205921 = _0x205762;
              _0x103656["$set"](_0x103656["form"], "mcpToolName", _0x5d01b0);
            },
            "expression": "form.mcpToolName"
          }
        })], 0x1), _0x53ef92("a-form-item", {
          "attrs": {
            "label": "MCP 地址"
          }
        }, [_0x53ef92("a-input", {
          "attrs": {
            "placeholder": "https://your-mcp-server"
          },
          "model": {
            "value": _0x103656["form"]["mcpUrl"],
            "callback": function (_0x512cc6) {
              var _0x1a3a64 = _0x205762;
              _0x103656["$set"](_0x103656["form"], "mcpUrl", _0x512cc6);
            },
            "expression": "form.mcpUrl"
          }
        })], 0x1), _0x53ef92("a-form-item", {
          "attrs": {
            "label": "MCP API Key"
          }
        }, [_0x53ef92("a-input", {
          "attrs": {
            "type": "password",
            "placeholder": "留空或保持掩码表示不修改"
          },
          "model": {
            "value": _0x103656["form"]["mcpApiKey"],
            "callback": function (_0x29f968) {
              var _0x18dc78 = _0x205762;
              _0x103656["$set"](_0x103656["form"], "mcpApiKey", _0x29f968);
            },
            "expression": "form.mcpApiKey"
          }
        })], 0x1), _0x53ef92("a-form-item", {
          "attrs": {
            "label": "MCP 工具参数"
          }
        }, [_0x53ef92("a-textarea", {
          "attrs": {
            "rows": 0x3,
            "placeholder": "必须是合法 JSON，例如 {\"key\":\"value\"}"
          },
          "model": {
            "value": _0x103656["form"]["mcpToolArgs"],
            "callback": function (_0x5f0c2c) {
              var _0x6df1b2 = _0x205762;
              _0x103656["$set"](_0x103656["form"], "mcpToolArgs", _0x5f0c2c);
            },
            "expression": "form.mcpToolArgs"
          }
        })], 0x1), _0x53ef92("a-form-item", {
          "staticClass": "actions",
          "attrs": {
            "wrapper-col": {
              "span": 0x13,
              "offset": 0x5
            }
          }
        }, [_0x53ef92("a-button", {
          "attrs": {
            "type": "primary",
            "loading": _0x103656["saving"]
          },
          "on": {
            "click": _0x103656["save"]
          }
        }, [_0x103656["_v"]("保存配置")]), _0x53ef92("a-button", {
          "staticStyle": {
            "margin-left": "8px"
          },
          "on": {
            "click": _0x103656["load"]
          }
        }, [_0x103656["_v"]("重新加载")])], 0x1)], 0x1)], 0x1), _0x103656["errorMsg"] ? _0x53ef92("a-alert", {
          "staticStyle": {
            "margin-top": "12px"
          },
          "attrs": {
            "type": "error",
            "message": _0x103656["errorMsg"],
            "show-icon": ""
          }
        }) : _0x103656["_e"]()], 0x1)], 0x1);
      }, [], !0x1, null, "be04cdec", null);
    _0x288d9d["default"] = _0x42ed9d["exports"];
  },
  "df8c": function (_0x207775, _0x3fe7bb, _0x482e81) {},
  "ebcd": function (_0x1465d8, _0x256b25, _0x555025) {
    'use strict';

    var _0x1cf93d = a9_0x141ddb;
    _0x555025("df8c");
  }
}]);