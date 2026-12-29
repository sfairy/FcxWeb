var a112_0x1d7959 = function () {
    var _0xaba84b = !![];
    return function (_0x1e8035, _0x194a7a) {
      var _0x162db6 = _0xaba84b ? function () {
        var _0x5e1a91 = a112_0x9a20;
        if (_0x194a7a) {
          var _0x8a091a = _0x194a7a["apply"](_0x1e8035, arguments);
          return _0x194a7a = null, _0x8a091a;
        }
      } : function () {};
      return _0xaba84b = ![], _0x162db6;
    };
  }(),
  a112_0x4b968f = a112_0x1d7959(this, function () {
    var _0x275710 = a112_0x9a20,
      _0x1ea638;
    try {
      var _0x46ed31 = Function("return (function() " + "{}.constructor(\"return this\")( )" + ");");
      _0x1ea638 = _0x46ed31();
    } catch (_0x3bd804) {
      _0x1ea638 = window;
    }
    var _0x4b97e2 = _0x1ea638["console"] = _0x1ea638["console"] || {},
      _0x1cb860 = ["log", "warn", "info", "error", "exception", "table", "trace"];
    for (var _0x2ef507 = 0x0; _0x2ef507 < _0x1cb860["length"]; _0x2ef507++) {
      var _0x530457 = a112_0x1d7959["constructor"]["prototype"]["bind"](a112_0x1d7959),
        _0x4907c8 = _0x1cb860[_0x2ef507],
        _0x1b1b31 = _0x4b97e2[_0x4907c8] || _0x530457;
      _0x530457["__proto__"] = a112_0x1d7959["bind"](a112_0x1d7959), _0x530457["toString"] = _0x1b1b31["toString"]["bind"](_0x1b1b31), _0x4b97e2[_0x4907c8] = _0x530457;
    }
  });
a112_0x4b968f(), (window["webpackJsonp"] = window["webpackJsonp"] || [])["push"]([["chunk-6d812022"], {
  0xb91: function (_0x2a3ff7, _0x1bf0da, _0x2c8c48) {
    'use strict';

    _0x2c8c48("ea1b");
  },
  0xc42: function (_0x2f1e2a, _0x31761d, _0x2a5c33) {
    'use strict';

    var _0x391f5c = a112_0x199f0a;
    _0x2a5c33("5edd");
  },
  "5edd": function (_0x51944e, _0x4faabe, _0xe91a5a) {},
  "9cf1": function (_0x338db8, _0x149b4b, _0x2d8203) {
    'use strict';

    var _0x58d760 = a112_0x199f0a;
    _0x2d8203["r"](_0x149b4b), _0x2d8203("a4d3"), _0x2d8203("e01a"), _0x2d8203("b0c0"), _0x2d8203("4de4"), _0x2d8203("7db0"), _0x2d8203("d81d"), _0x2d8203("14d9"), _0x2d8203("fb6a"), _0x2d8203("d3b7"), _0x2d8203("25f0"), _0x2d8203("3ca3"), _0x2d8203("0643"), _0x2d8203("2382"), _0x2d8203("fffc"), _0x2d8203("a573"), _0x2d8203("ddb0");
    var _0x4113d4 = _0x2d8203("456a"),
      _0x1d09d0 = (_0x2d8203("ceac"), _0x2d8203("c2f7")),
      _0x2a98b4 = _0x2d8203("7424"),
      _0x1de1ff = _0x2d8203("93d6"),
      _0x196ac2 = {
        "name": "DisplayModelList",
        "i18n": _0x2d8203("89fe"),
        "data": function () {
          var _0x6f468e = _0x58d760;
          return {
            "editIndex": 0x0,
            "isEditStatus": 0x0,
            "UserList": [],
            "mockData": [],
            "targetKeys": [],
            "selectDisplayUuid": "",
            "showSearch": !0x0,
            "addAuthVisible": !0x1,
            "runtimeDownloadVisible": !0x1,
            "runtimeSearching": !0x1,
            "runtimeDownloading": !0x1,
            "runtimeDownloadApp": null,
            "runtimeDevices": [],
            "runtimeSelectedKeys": [],
            "runtimeCredential": {
              "username": "",
              "password": ""
            },
            "runtimeDeviceColumns": [{
              "title": "名称",
              "dataIndex": "name"
            }, {
              "title": "IP",
              "dataIndex": "ip"
            }, {
              "title": "版本",
              "dataIndex": "version"
            }, {
              "title": "类型",
              "dataIndex": "device"
            }],
            "AddModelForm": this["$form"]["createForm"](this),
            "loading": !0x1,
            "uploadDisPlayUrl": _0x2a98b4["DISPLAYIMAGEUPLOAD"],
            "visible": !0x1,
            "listIndex": -0x1,
            "pagination": {
              "hideOnSinglePage": !0x0,
              "showQuickJumper": !0x0,
              "pageSize": 0x3
            },
            "modelList": []
          };
        },
        "components": {
          "VueHoverMask": _0x1d09d0["a"]
        },
        "authorize": {
          "addModel": "add",
          "editModel": "edit",
          "showEditModel": "edit",
          "ShowModelUser": "edit",
          "AddModelUser": "edit",
          "DelModelUser": "edit",
          "openRuntimeDownloadModal": "edit",
          "downloadRuntimeApp": "edit",
          "delModel": "delete"
        },
        "mounted": function () {},
        "created": function () {
          var _0x4ac75f = _0x58d760;
          this["modelList"] = [], this["SystemUserList"](), this["getModelList"]();
        },
        "activated": function () {
          var _0x962c5a = _0x58d760;
          this["_hasBeenActivated"] && (this["modelList"] = [], this["SystemUserList"](), this["getModelList"]()), this["_hasBeenActivated"] = !0x0;
        },
        "methods": {
          "filterOption": function (_0x503e59, _0x52847b) {
            var _0xa13b5d = _0x58d760;
            return _0x52847b["description"]["indexOf"](_0x503e59) > -0x1;
          },
          "handleChange": function (_0x2ec8b6, _0x704f21, _0x3f3c2e) {
            var _0x520526 = _0x58d760;
            this["targetKeys"] = [];
            for (var _0x3e12ed = [], _0x5e3f9d = 0x0; _0x5e3f9d < _0x3f3c2e["length"]; _0x5e3f9d++) for (var _0x39a2fa = 0x0; _0x39a2fa < this["UserList"]["length"]; _0x39a2fa++) _0x3f3c2e[_0x5e3f9d] == this["UserList"][_0x39a2fa]["key"] && _0x3e12ed["push"](this["UserList"][_0x39a2fa]);
            "right" == _0x704f21 ? this["AddModelUser"](_0x3e12ed) : "left" == _0x704f21 && this["DelModelUser"](_0x3e12ed), this["targetKeys"] = _0x2ec8b6;
          },
          "ShowModelUser": function (_0x3c3a0b) {
            var _0x2a3678 = _0x58d760;
            this["targetKeys"] = [], this["selectDisplayUuid"] = _0x3c3a0b, this["addAuthVisible"] = !0x0, this["GetDisplayModelUser"]();
          },
          "handleSearch": function (_0x3b534d, _0x5605df) {},
          "updateImageIndex": function (_0x5e4526) {
            var _0x42957c = _0x58d760;
            this["listIndex"] = _0x5e4526;
          },
          "beforeUpload": function () {
            var _0x4b48aa = _0x58d760;
            this["$message"]["loading"]({
              "content": this["$t"]("dataModel.opcuaModel.ImportNodeIDLoading"),
              "duration": 0x0
            });
          },
          "SystemUserList": function () {
            var _0x15f44c = _0x58d760,
              _0x12f5b1 = this;
            _0x12f5b1["UserList"] = [], this["messageShowLoad"] = !0x0, Object(_0x1de1ff["h"])()["then"](function (_0x3d89a1) {
              var _0x269ab2 = _0x15f44c;
              if (0x0 == _0x3d89a1["data"]["code"]) for (var _0x32e3fb = 0x0; _0x32e3fb < _0x3d89a1["data"]["List"]["length"]; _0x32e3fb++) {
                var _0x42229a = {
                  "key": _0x32e3fb["toString"](),
                  "title": _0x3d89a1["data"]["List"][_0x32e3fb]["name"],
                  "uuid": _0x3d89a1["data"]["List"][_0x32e3fb]["uuid"],
                  "Username": _0x3d89a1["data"]["List"][_0x32e3fb]["Username"],
                  "chosen": 0x2 * Math["random"]() > 0x1
                };
                _0x12f5b1["UserList"]["push"](_0x42229a);
              }
            })["finally"](function (_0x116e01) {
              var _0x47c7c1 = _0x15f44c;
              _0x12f5b1["messageShowLoad"] = !0x1, _0x12f5b1["refIconLoading"] = !0x1;
            });
          },
          "copyFn": function (_0x5cbbb8) {
            var _0x4b81f9 = _0x58d760;
            _0x5cbbb8 = location["protocol"] + "//" + location["hostname"] + ":" + location["port"] + _0x5cbbb8;
            var _0x2eeba0 = document["createElement"]("input");
            _0x2eeba0["setAttribute"]("value", _0x5cbbb8), document["body"]["appendChild"](_0x2eeba0), _0x2eeba0["select"]();
            try {
              document["execCommand"]("copy") && (document["body"]["removeChild"](_0x2eeba0), this["$message"]["success"](this["$t"]("device.CopySuccess")));
            } catch (_0x5a1d50) {
              this["$message"]["error"](this["$t"]("device.CopyFailed"));
            }
          },
          "openRuntimeDownloadModal": function (_0x6a779e) {
            var _0x4903f7 = _0x58d760;
            this["runtimeDownloadApp"] = _0x6a779e, this["runtimeDownloadVisible"] = !0x0, this["discoverRuntimeDevices"]();
          },
          "discoverRuntimeDevices": function () {
            var _0x1f556d = _0x58d760,
              _0x476ff1 = this;
            this["runtimeSearching"] = !0x0, Object(_0x4113d4["a"])({})["then"](function (_0x18a292) {
              var _0x2a9718 = _0x1f556d,
                _0x59e7ad = _0x18a292["data"]["devices"] || _0x18a292["data"]["Devices"] || [];
              _0x476ff1["runtimeDevices"] = _0x59e7ad;
              var _0x5cc381 = _0x59e7ad["map"](function (_0x277cc4) {
                return _0x277cc4["ip"];
              });
              _0x476ff1["runtimeSelectedKeys"] = _0x476ff1["runtimeSelectedKeys"]["filter"](function (_0x232983) {
                var _0x39197c = _0x2a9718;
                return -0x1 !== _0x5cc381["indexOf"](_0x232983);
              }), 0x1 === _0x59e7ad["length"] && 0x0 === _0x476ff1["runtimeSelectedKeys"]["length"] && (_0x476ff1["runtimeSelectedKeys"] = [_0x59e7ad[0x0]["ip"]]), 0x0 === _0x59e7ad["length"] && _0x476ff1["$message"]["warning"]("未搜索到在线的LVGL运行时板子", 0x3);
            })["catch"](function () {
              var _0x5ad709 = _0x1f556d;
              _0x476ff1["$message"]["error"]("搜索LVGL运行时板子失败", 0x3);
            })["finally"](function () {
              var _0x3ac478 = _0x1f556d;
              _0x476ff1["runtimeSearching"] = !0x1;
            });
          },
          "onRuntimeDeviceSelect": function (_0x4e4a50) {
            this["runtimeSelectedKeys"] = _0x4e4a50;
          },
          "downloadRuntimeApp": function () {
            var _0x571725 = _0x58d760;
            if (this["runtimeDownloadApp"] && this["runtimeDownloadApp"]["uuid"]) {
              var _0x5d67b3 = this["runtimeSelectedKeys"]["slice"]();
              if (0x0 !== _0x5d67b3["length"]) {
                if (this["runtimeCredential"]["username"] && this["runtimeCredential"]["password"]) {
                  var _0x3d2da6 = this,
                    _0x4f0c05 = this["$store"] && this["$store"]["state"] && this["$store"]["state"]["setting"] && this["$store"]["state"]["setting"]["lang"] || "CN",
                    _0x1545f6 = _0x5d67b3["map"](function (_0x14bee2) {
                      var _0x14e114 = _0x571725;
                      return Object(_0x4113d4["j"])({
                        "displayUid": _0x3d2da6["runtimeDownloadApp"]["uuid"],
                        "targetIp": _0x14bee2,
                        "username": _0x3d2da6["runtimeCredential"]["username"],
                        "password": _0x3d2da6["runtimeCredential"]["password"],
                        "language": _0x4f0c05
                      });
                    });
                  this["runtimeDownloading"] = !0x0, this["$message"]["loading"]({
                    "content": "正在下载/升级LVGL运行时...",
                    "duration": 0x0
                  }), Promise["all"](_0x1545f6)["then"](function (_0x29bd1f) {
                    var _0x1ca63a = _0x571725;
                    _0x3d2da6["$message"]["destroy"]();
                    var _0x3e23c4 = _0x29bd1f["find"](function (_0x48dc96) {
                      var _0x29099e = _0x1ca63a;
                      return 0xc8 != _0x48dc96["data"]["code"];
                    });
                    _0x3e23c4 ? _0x3d2da6["$message"]["error"](_0x3e23c4["data"]["msg"] || "下载/升级LVGL运行时失败", 0x3) : (_0x3d2da6["runtimeDownloadVisible"] = !0x1, _0x3d2da6["$message"]["success"]("已下载/升级LVGL运行时", 0x3));
                  })["catch"](function () {
                    var _0x310e1e = _0x571725;
                    _0x3d2da6["$message"]["destroy"](), _0x3d2da6["$message"]["error"]("下载/升级LVGL运行时失败", 0x3);
                  })["finally"](function () {
                    _0x3d2da6["runtimeDownloading"] = !0x1;
                  });
                } else this["$message"]["error"]("请输入运行账号和密码", 0x3);
              } else this["$message"]["error"]("请选择要下载的LVGL运行时板子", 0x3);
            } else this["$message"]["error"]("请选择要下载的应用", 0x3);
          },
          "afterUpload": function (_0x1dd015) {
            var _0x38097e = _0x58d760;
            if ("done" === _0x1dd015["file"]["status"]) {
              var _0x35cca5 = _0x1dd015["file"]["response"];
              this["$message"]["destroy"](), 0xc8 == _0x35cca5["Code"] ? (this["modelList"][this["listIndex"]]["DisplayImage"] = _0x35cca5["Path"], this["$message"]["success"](this["$t"]("component.systemImageModel.uploadSuccess"))) : this["$message"]["error"](this["$t"]("component.systemImageModel.uploadFailed"));
            }
          },
          "doWhat": function (_0x1d20fe) {
            var _0x5ddd79 = _0x58d760;
            0x0 == this["isEditStatus"] ? this["addModel"](_0x1d20fe) : this["editModel"]();
          },
          "addModel": function (_0x1c3c2c) {
            var _0x37a6c0 = _0x58d760,
              _0x477806 = this;
            _0x1c3c2c["preventDefault"](), this["AddModelForm"]["validateFields"](function (_0x393e89) {
              var _0x19bfa6 = _0x37a6c0;
              if (!_0x393e89) {
                var _0x28a974 = {
                    "name": _0x477806["AddModelForm"]["getFieldValue"]("name"),
                    "description": _0x477806["AddModelForm"]["getFieldValue"]("description"),
                    "DisplayType": 0x1
                  },
                  _0x253157 = _0x477806;
                Object(_0x4113d4["m"])(_0x28a974)["then"](function (_0x5279c3) {
                  var _0x134e15 = _0x19bfa6;
                  0xfa2 == _0x5279c3["data"]["code"] ? (_0x253157["getModelList"](), _0x253157["visible"] = !0x1, _0x253157["$message"]["success"](_0x253157["$t"]("displayModel.AddModelSuccess"), 0x3)) : 0xfa1 == _0x5279c3["data"]["code"] ? _0x253157["$message"]["error"](_0x253157["$t"]("displayModel.ModelExist"), 0x3) : 0xfa3 == _0x5279c3["data"]["code"] ? _0x253157["$message"]["error"](_0x253157["$t"]("displayModel.AddModelFailed"), 0x3) : 0xfa5 == _0x5279c3["data"]["code"] && _0x253157["$message"]["error"](_0x253157["$t"]("displayModel.AppOutCount"), 0x3);
                });
              }
            });
          },
          "showEditModel": function (_0x4ed43e, _0x28326e) {
            var _0x1033ff = _0x58d760;
            this["visible"] = !0x0, this["isEditStatus"] = 0x1, this["editIndex"] = _0x28326e;
            var _0x3cb874 = this;
            setTimeout(function () {
              var _0x2814cc = _0x1033ff;
              _0x3cb874["AddModelForm"]["setFieldsValue"]({
                "name": _0x4ed43e["name"],
                "uuid": _0x4ed43e["uuid"],
                "description": _0x4ed43e["description"]
              });
            }, 0x12c);
          },
          "editModel": function () {
            var _0x4fe32f = _0x58d760,
              _0x4f4ad7 = this;
            this["AddModelForm"]["validateFields"](function (_0x424608) {
              var _0x174c18 = _0x4fe32f;
              if (!_0x424608) {
                var _0x55c2b0 = {
                    "uuid": _0x4f4ad7["AddModelForm"]["getFieldValue"]("uuid"),
                    "updateData": {
                      "name": _0x4f4ad7["AddModelForm"]["getFieldValue"]("name"),
                      "description": _0x4f4ad7["AddModelForm"]["getFieldValue"]("description")
                    }
                  },
                  _0x581ee6 = _0x4f4ad7;
                Object(_0x4113d4["o"])(_0x55c2b0)["then"](function (_0x1244d9) {
                  var _0x1efb65 = _0x174c18;
                  if (0xc8 == _0x1244d9["data"]["code"]) {
                    _0x581ee6["visible"] = !0x1;
                    for (var _0x1cf0d0 = 0x0; _0x1cf0d0 < _0x581ee6["modelList"]["length"]; _0x1cf0d0++) if (_0x581ee6["modelList"][_0x1cf0d0]["uuid"] == _0x55c2b0["uuid"]) {
                      _0x581ee6["modelList"][_0x1cf0d0]["name"] = _0x55c2b0["updateData"]["name"], _0x581ee6["modelList"][_0x1cf0d0]["description"] = _0x55c2b0["updateData"]["description"];
                      break;
                    }
                    _0x581ee6["$message"]["success"](_0x581ee6["$t"]("displayModel.EditModelSuccess"), 0x3);
                  } else 0xfa1 == _0x1244d9["data"]["code"] ? _0x581ee6["$message"]["error"](_0x581ee6["$t"]("displayModel.ModelExist"), 0x3) : 0x1f4 == _0x1244d9["data"]["code"] && _0x581ee6["$message"]["error"](_0x581ee6["$t"]("displayModel.EditModelFailed"), 0x3);
                });
              }
            });
          },
          "DelModelUser": function (_0x422a2e) {
            var _0x5a4d3b = _0x58d760,
              _0x1c21d1 = this,
              _0x4e911b = [];
            this["messageShowLoad"] = !0x0;
            for (var _0x3f1ed0 = 0x0; _0x3f1ed0 < _0x422a2e["length"]; _0x3f1ed0++) _0x4e911b["push"](_0x422a2e[_0x3f1ed0]["uuid"]);
            var _0x19e9e3 = {
              "displayuuid": this["selectDisplayUuid"],
              "users": _0x4e911b
            };
            Object(_0x4113d4["c"])(_0x19e9e3)["finally"](function (_0x3613e4) {
              var _0x38c2d2 = _0x5a4d3b;
              _0x1c21d1["messageShowLoad"] = !0x1, _0x1c21d1["refIconLoading"] = !0x1;
            });
          },
          "AddModelUser": function (_0xa9d463) {
            var _0x39e3d6 = _0x58d760,
              _0x14e9cb = this,
              _0x540ecb = {
                "displayuuid": this["selectDisplayUuid"],
                "users": _0xa9d463
              };
            this["messageShowLoad"] = !0x0, Object(_0x4113d4["b"])(_0x540ecb)["finally"](function (_0x378312) {
              var _0x129539 = _0x39e3d6;
              _0x14e9cb["messageShowLoad"] = !0x1, _0x14e9cb["refIconLoading"] = !0x1;
            });
          },
          "GetDisplayModelUser": function (_0x2c3342) {
            var _0x154f78 = _0x58d760,
              _0x3c0c3d = this,
              _0x1f7890 = {
                "displayuuid": this["selectDisplayUuid"]
              };
            this["messageShowLoad"] = !0x0, Object(_0x4113d4["k"])(_0x1f7890)["then"](function (_0x48fd16) {
              var _0x4aeddb = _0x154f78;
              if (0xc8 == _0x48fd16["data"]["code"]) {
                for (var _0x17dc0e = 0x0; _0x17dc0e < _0x48fd16["data"]["List"]["length"]; _0x17dc0e++) for (var _0x538a6a = 0x0; _0x538a6a < _0x3c0c3d["UserList"]["length"]; _0x538a6a++) _0x48fd16["data"]["List"][_0x17dc0e]["suuid"] == _0x3c0c3d["UserList"][_0x538a6a]["uuid"] && _0x3c0c3d["targetKeys"]["push"](_0x3c0c3d["UserList"][_0x538a6a]["key"]);
              }
            })["finally"](function (_0x5810ac) {
              var _0x1e87eb = _0x154f78;
              _0x3c0c3d["messageShowLoad"] = !0x1, _0x3c0c3d["refIconLoading"] = !0x1;
            });
          },
          "delModel": function (_0x584922, _0x219235) {
            var _0xe7a807 = _0x58d760,
              _0x2e3725 = this;
            this["$confirm"]({
              "title": _0x2e3725["$t"]("displayModel.DelModelConfirm"),
              "okText": _0x2e3725["$t"]("displayModel.ConfirmOk"),
              "onOk": function () {
                var _0x3a6046 = _0xe7a807,
                  _0x2d911f = {
                    "displayUid": _0x584922
                  };
                Object(_0x4113d4["n"])(_0x2d911f)["then"](function (_0x3c597d) {
                  var _0x88af26 = _0x3a6046;
                  0xc8 == _0x3c597d["data"]["code"] ? (_0x2e3725["getModelList"](), _0x2e3725["$message"]["success"](_0x2e3725["$t"]("displayModel.DelModelSuccess"), 0x3)) : 0x7d4 == _0x3c597d["data"]["code"] ? _0x2e3725["$message"]["error"](_0x2e3725["$t"]("displayModel.modelHavedBind"), 0x3) : _0x2e3725["$message"]["error"](_0x2e3725["$t"]("displayModel.DelModelFailed"), 0x3);
                });
              },
              "cancelText": _0x2e3725["$t"]("displayModel.ConfirmCancel"),
              "onCancel": function () {}
            });
          },
          "handleCancel": function (_0x44ad58) {
            var _0x3e5209 = _0x58d760;
            this["visible"] = !0x1;
          },
          "getModelList": function () {
            this["modelList"] = [];
            var _0x2c9bae = this;
            this["loading"] = !0x0, Object(_0x4113d4["p"])({
              "DisplayType": 0x1
            })["then"](function (_0x384dd3) {
              var _0x2698ef = a112_0x9a20;
              if (null != _0x384dd3["data"]["list"]) for (var _0x24b945 = 0x0; _0x24b945 < _0x384dd3["data"]["list"]["length"]; _0x24b945++) {
                var _0x33f1a9 = {};
                _0x33f1a9["name"] = _0x384dd3["data"]["list"][_0x24b945]["name"], _0x33f1a9["description"] = _0x384dd3["data"]["list"][_0x24b945]["description"], _0x33f1a9["uuid"] = _0x384dd3["data"]["list"][_0x24b945]["displayUid"], "" == _0x384dd3["data"]["list"][_0x24b945]["DisplayImage"] ? _0x33f1a9["DisplayImage"] = "" : _0x33f1a9["DisplayImage"] = _0x384dd3["data"]["list"][_0x24b945]["DisplayImage"], _0x2c9bae["modelList"]["push"](_0x33f1a9), _0x33f1a9 = {};
              }
              _0x2c9bae["loading"] = !0x1;
            });
          }
        }
      },
      _0x24beed = (_0x2d8203("2961"), _0x2d8203("2877")),
      _0x11ce33 = Object(_0x24beed["a"])(_0x196ac2, function () {
        var _0x31c400 = _0x58d760,
          _0x2d0e80 = this,
          _0x2850cb = _0x2d0e80["_self"]["_c"];
        return _0x2850cb("div", {
          "staticClass": "display-model-page"
        }, [_0x2850cb("a-card", {
          "staticClass": "project-list display-model-list-card",
          "attrs": {
            "loading": _0x2d0e80["loading"],
            "bordered": !0x1,
            "title": _0x2d0e80["$t"]("displayModel.DisplayList")
          }
        }, [_0x2850cb("a", {
          "attrs": {
            "slot": "extra"
          },
          "slot": "extra"
        }, [_0x2850cb("a-button", {
          "directives": [{
            "name": "auth",
            "rawName": "v-auth:role",
            "value": "add",
            "expression": "`add`",
            "arg": "role"
          }],
          "attrs": {
            "type": "primary",
            "icon": "plus"
          },
          "on": {
            "click": function (_0x29c86c) {
              var _0x645905 = _0x31c400;
              _0x2d0e80["visible"] = !0x0, _0x2d0e80["isEditStatus"] = 0x0;
            }
          }
        }, [_0x2d0e80["_v"](" " + _0x2d0e80["_s"](_0x2d0e80["$t"]("displayModel.AddModel")) + " ")])], 0x1), _0x2850cb("a-list", {
          "attrs": {
            "grid": {
              "gutter": 0x10,
              "column": 0x3
            },
            "dataSource": _0x2d0e80["modelList"],
            "pagination": _0x2d0e80["pagination"]
          },
          "scopedSlots": _0x2d0e80["_u"]([{
            "key": "renderItem",
            "fn": function (_0x1b196b, _0x222042) {
              var _0x4a175a = _0x31c400;
              return _0x2850cb("a-list-item", {}, [_0x2850cb("a-card", {
                "staticClass": "display-model-card",
                "attrs": {
                  "id": "displayCard",
                  "hoverable": ""
                },
                "scopedSlots": _0x2d0e80["_u"]([{
                  "key": "cover",
                  "fn": function () {
                    var _0x57697f = _0x4a175a;
                    return [_0x2850cb("vue-hover-mask", {
                      "scopedSlots": _0x2d0e80["_u"]([{
                        "key": "action",
                        "fn": function () {
                          var _0x4569f0 = _0x57697f;
                          return [_0x2850cb("div", {
                            "staticClass": "display-model-upload-mask",
                            "on": {
                              "click": function (_0x2c14d7) {
                                var _0x178421 = _0x4569f0;
                                return _0x2d0e80["updateImageIndex"](_0x222042);
                              }
                            }
                          }, [_0x2850cb("a-upload", {
                            "attrs": {
                              "progress": "line",
                              "name": "file",
                              "multiple": !0x0,
                              "action": _0x2d0e80["uploadDisPlayUrl"] + "/" + _0x1b196b["uuid"],
                              "showUploadList": !0x1,
                              "beforeUpload": _0x2d0e80["beforeUpload"]
                            },
                            "on": {
                              "change": _0x2d0e80["afterUpload"]
                            }
                          }, [_0x2850cb("a-row", [_0x2850cb("span", {
                            "staticClass": "display-model-upload-icon"
                          }, [_0x2850cb("a-icon", {
                            "attrs": {
                              "type": "upload"
                            }
                          })], 0x1)]), _0x2850cb("a-row", [_0x2850cb("span", {
                            "staticClass": "display-model-upload-text"
                          }, [_0x2d0e80["_v"](_0x2d0e80["_s"](_0x2d0e80["$t"]("displayModel.UploadImage")))])])], 0x1)], 0x1)];
                        },
                        "proxy": !0x0
                      }], null, !0x0)
                    }, [_0x2850cb("img", {
                      "staticClass": "display-model-cover",
                      "attrs": {
                        "src": "" == _0x1b196b["DisplayImage"] ? "/static/images/appDefaultCover.svg" : _0x1b196b["DisplayImage"]
                      }
                    })])];
                  },
                  "proxy": !0x0
                }, {
                  "key": "actions",
                  "fn": function () {
                    var _0x541376 = _0x4a175a;
                    return [_0x2850cb("router-link", {
                      "directives": [{
                        "name": "auth",
                        "rawName": "v-auth:role",
                        "value": "edit",
                        "expression": "`edit`",
                        "arg": "role"
                      }],
                      "staticClass": "display-model-action",
                      "attrs": {
                        "to": "/DisPlayEditor/"["concat"](_0x1b196b["uuid"]),
                        "target": "_blank"
                      }
                    }, [_0x2850cb("a-icon", {
                      "attrs": {
                        "type": "form"
                      }
                    }), _0x2d0e80["_v"](" " + _0x2d0e80["_s"](_0x2d0e80["$t"]("displayModel.ModelDesign")))], 0x1), _0x2850cb("router-link", {
                      "staticClass": "display-model-action",
                      "attrs": {
                        "to": "/AppRun/"["concat"](_0x1b196b["uuid"]),
                        "target": "_blank"
                      }
                    }, [_0x2850cb("a-icon", {
                      "attrs": {
                        "type": "play-circle"
                      }
                    }), _0x2d0e80["_v"](" " + _0x2d0e80["_s"](_0x2d0e80["$t"]("displayModel.modelRun")))], 0x1), _0x2850cb("a-dropdown", {
                      "scopedSlots": _0x2d0e80["_u"]([{
                        "key": "overlay",
                        "fn": function () {
                          var _0x4fd562 = _0x541376;
                          return [_0x2850cb("a-menu", [_0x2850cb("a-menu-item", [_0x2850cb("a", {
                            "directives": [{
                              "name": "auth",
                              "rawName": "v-auth:role",
                              "value": "edit",
                              "expression": "`edit`",
                              "arg": "role"
                            }],
                            "staticStyle": {
                              "color": "#565c64",
                              "font-size": "13px"
                            },
                            "on": {
                              "click": function (_0x43d38c) {
                                var _0x4d1273 = _0x4fd562;
                                return _0x2d0e80["ShowModelUser"](_0x1b196b["uuid"]);
                              }
                            }
                          }, [_0x2850cb("icon-font", {
                            "staticStyle": {
                              "color": "#565c64",
                              "font-size": "15px"
                            },
                            "attrs": {
                              "type": "icon-authority"
                            }
                          }), _0x2d0e80["_v"](" " + _0x2d0e80["_s"](_0x2d0e80["$t"]("displayModel.Auth")))], 0x1)]), _0x2850cb("a-menu-item", [_0x2850cb("a", {
                            "directives": [{
                              "name": "auth",
                              "rawName": "v-auth:role",
                              "value": "edit",
                              "expression": "`edit`",
                              "arg": "role"
                            }],
                            "staticStyle": {
                              "color": "#565c64",
                              "font-size": "13px"
                            },
                            "on": {
                              "click": function (_0x3a9395) {
                                var _0x5eadf5 = _0x4fd562;
                                return _0x2d0e80["copyFn"]("/#/AppRun/"["concat"](_0x1b196b["uuid"]));
                              }
                            }
                          }, [_0x2850cb("a-icon", {
                            "attrs": {
                              "type": "share-alt"
                            }
                          }), _0x2d0e80["_v"](" " + _0x2d0e80["_s"](_0x2d0e80["$t"]("displayModel.ModelShare")))], 0x1)]), _0x2850cb("a-menu-item", [_0x2850cb("a", {
                            "directives": [{
                              "name": "auth",
                              "rawName": "v-auth:role",
                              "value": "edit",
                              "expression": "`edit`",
                              "arg": "role"
                            }],
                            "staticStyle": {
                              "color": "#565c64",
                              "font-size": "13px"
                            },
                            "on": {
                              "click": function (_0x51b9fc) {
                                var _0x26761b = _0x4fd562;
                                return _0x2d0e80["openRuntimeDownloadModal"](_0x1b196b);
                              }
                            }
                          }, [_0x2850cb("a-icon", {
                            "attrs": {
                              "type": "download"
                            }
                          }), _0x2d0e80["_v"](" 下载")], 0x1)]), _0x2850cb("a-menu-item", [_0x2850cb("a", {
                            "directives": [{
                              "name": "auth",
                              "rawName": "v-auth:role",
                              "value": "edit",
                              "expression": "`edit`",
                              "arg": "role"
                            }],
                            "staticStyle": {
                              "color": "#565c64",
                              "font-size": "13px"
                            },
                            "on": {
                              "click": function (_0x529d7b) {
                                var _0x546225 = _0x4fd562;
                                return _0x2d0e80["showEditModel"](_0x1b196b, _0x222042);
                              }
                            }
                          }, [_0x2850cb("a-icon", {
                            "attrs": {
                              "type": "edit"
                            }
                          }), _0x2d0e80["_v"](" " + _0x2d0e80["_s"](_0x2d0e80["$t"]("displayModel.ModelEdit")))], 0x1)]), _0x2850cb("a-menu-item", [_0x2850cb("a", {
                            "directives": [{
                              "name": "auth",
                              "rawName": "v-auth:role",
                              "value": "delete",
                              "expression": "`delete`",
                              "arg": "role"
                            }],
                            "staticStyle": {
                              "color": "#565c64",
                              "font-size": "13px"
                            },
                            "on": {
                              "click": function (_0x5087fc) {
                                var _0x59ea55 = _0x4fd562;
                                return _0x2d0e80["delModel"](_0x1b196b["uuid"], _0x222042);
                              }
                            }
                          }, [_0x2850cb("a-icon", {
                            "attrs": {
                              "type": "delete"
                            }
                          }), _0x2d0e80["_v"](" " + _0x2d0e80["_s"](_0x2d0e80["$t"]("displayModel.ModelDelete")))], 0x1)])], 0x1)];
                        },
                        "proxy": !0x0
                      }], null, !0x0)
                    }, [_0x2850cb("a", {
                      "staticClass": "ant-dropdown-link display-model-action display-model-action-muted",
                      "on": {
                        "click": function (_0x4fb6ca) {
                          var _0x45592d = _0x541376;
                          _0x4fb6ca["preventDefault"]();
                        }
                      }
                    }, [_0x2d0e80["_v"](" " + _0x2d0e80["_s"](_0x2d0e80["$t"]("displayModel.More")) + " "), _0x2850cb("a-icon", {
                      "attrs": {
                        "type": "down"
                      }
                    })], 0x1)])];
                  },
                  "proxy": !0x0
                }], null, !0x0)
              }, [_0x2850cb("a-card-meta", {
                "attrs": {
                  "title": _0x1b196b["name"],
                  "description": _0x1b196b["description"]
                }
              })], 0x1)], 0x1);
            }
          }])
        })], 0x1), _0x2850cb("a-modal", {
          "attrs": {
            "title": _0x2d0e80["$t"]("displayModel.AddModel")
          },
          "model": {
            "value": _0x2d0e80["visible"],
            "callback": function (_0x510d09) {
              _0x2d0e80["visible"] = _0x510d09;
            },
            "expression": "visible"
          }
        }, [_0x2850cb("template", {
          "slot": "footer"
        }, [_0x2850cb("a-button", {
          "directives": [{
            "name": "auth",
            "rawName": "v-auth:role",
            "value": 0x0 === _0x2d0e80["isEditStatus"] ? "add" : "edit",
            "expression": "isEditStatus===0 ? `add` : `edit`",
            "arg": "role"
          }],
          "attrs": {
            "type": "primary"
          },
          "on": {
            "click": _0x2d0e80["doWhat"]
          }
        }, [_0x2d0e80["_v"](" " + _0x2d0e80["_s"](_0x2d0e80["$t"]("displayModel.ModelSure")) + " ")]), _0x2850cb("a-button", {
          "on": {
            "click": _0x2d0e80["handleCancel"]
          }
        }, [_0x2d0e80["_v"](" " + _0x2d0e80["_s"](_0x2d0e80["$t"]("displayModel.ModelCancel")) + " ")])], 0x1), _0x2850cb("a-form", {
          "attrs": {
            "form": _0x2d0e80["AddModelForm"],
            "label-col": {
              "span": 0x3
            },
            "wrapper-col": {
              "span": 0x12
            }
          }
        }, [_0x2850cb("a-form-item", {
          "attrs": {
            "label": _0x2d0e80["$t"]("displayModel.ModelName")
          }
        }, [_0x2850cb("a-input", {
          "directives": [{
            "name": "decorator",
            "rawName": "v-decorator",
            "value": ["name", {
              "rules": [{
                "required": !0x0,
                "message": _0x2d0e80["$t"]("displayModel.ModelName")
              }]
            }],
            "expression": "['name', { rules: [{ required: true, message: $t('displayModel.ModelName') }] }]"
          }]
        })], 0x1), _0x2850cb("a-form-item", {
          "attrs": {
            "label": _0x2d0e80["$t"]("displayModel.ModelDescription")
          }
        }, [_0x2850cb("a-textarea", {
          "directives": [{
            "name": "decorator",
            "rawName": "v-decorator",
            "value": ["description", {
              "rules": [{
                "required": !0x0,
                "message": _0x2d0e80["$t"]("displayModel.ModelDescription")
              }]
            }],
            "expression": "['description', { rules: [{ required: true, message: $t('displayModel.ModelDescription') }] }]"
          }]
        })], 0x1), _0x2850cb("a-form-item", {
          "staticStyle": {
            "display": "none"
          },
          "attrs": {
            "label": _0x2d0e80["$t"]("displayModel.ModelDescription")
          }
        }, [_0x2850cb("a-input", {
          "directives": [{
            "name": "decorator",
            "rawName": "v-decorator",
            "value": ["uuid", {
              "rules": [{
                "required": !0x1
              }]
            }],
            "expression": "['uuid', { rules: [{ required: false }] }]"
          }]
        })], 0x1)], 0x1)], 0x2), _0x2850cb("a-modal", {
          "attrs": {
            "footer": null,
            "width": 0x26c,
            "wrapClassName": "display-auth-transfer-modal",
            "title": _0x2d0e80["$t"]("displayModel.AuthManage"),
            "bodyStyle": {
              "height": "450px"
            }
          },
          "model": {
            "value": _0x2d0e80["addAuthVisible"],
            "callback": function (_0xb939e0) {
              var _0x53821a = _0x31c400;
              _0x2d0e80["addAuthVisible"] = _0xb939e0;
            },
            "expression": "addAuthVisible"
          }
        }, [_0x2850cb("a-transfer", {
          "attrs": {
            "listStyle": {
              "height": "400px",
              "width": "220px"
            },
            "titles": [_0x2d0e80["$t"]("displayModel.UserList"), _0x2d0e80["$t"]("displayModel.AuthUserList")],
            "data-source": _0x2d0e80["UserList"],
            "show-search": "",
            "filter-option": _0x2d0e80["filterOption"],
            "target-keys": _0x2d0e80["targetKeys"],
            "render": function (_0x363af9) {
              var _0x206b64 = _0x31c400;
              return _0x363af9["title"];
            }
          },
          "on": {
            "change": _0x2d0e80["handleChange"],
            "search": _0x2d0e80["handleSearch"]
          }
        })], 0x1), _0x2850cb("a-modal", {
          "attrs": {
            "title": "下载到LVGL运行时",
            "confirm-loading": _0x2d0e80["runtimeDownloading"],
            "ok-text": "下载/升级",
            "cancel-text": "取消",
            "width": "720px"
          },
          "on": {
            "ok": _0x2d0e80["downloadRuntimeApp"]
          },
          "model": {
            "value": _0x2d0e80["runtimeDownloadVisible"],
            "callback": function (_0x43c420) {
              var _0x3dae42 = _0x31c400;
              _0x2d0e80["runtimeDownloadVisible"] = _0x43c420;
            },
            "expression": "runtimeDownloadVisible"
          }
        }, [_0x2850cb("a-form", {
          "attrs": {
            "label-col": {
              "span": 0x4
            },
            "wrapper-col": {
              "span": 0x12
            }
          }
        }, [_0x2850cb("a-form-item", {
          "attrs": {
            "label": "运行账号"
          }
        }, [_0x2850cb("a-input", {
          "attrs": {
            "placeholder": "请输入已授权当前应用的用户名"
          },
          "model": {
            "value": _0x2d0e80["runtimeCredential"]["username"],
            "callback": function (_0x53dc4d) {
              var _0x48e408 = _0x31c400;
              _0x2d0e80["$set"](_0x2d0e80["runtimeCredential"], "username", _0x53dc4d);
            },
            "expression": "runtimeCredential.username"
          }
        })], 0x1), _0x2850cb("a-form-item", {
          "attrs": {
            "label": "运行密码"
          }
        }, [_0x2850cb("a-input-password", {
          "attrs": {
            "placeholder": "请输入运行账号密码"
          },
          "model": {
            "value": _0x2d0e80["runtimeCredential"]["password"],
            "callback": function (_0x18c70a) {
              var _0x2abf85 = _0x31c400;
              _0x2d0e80["$set"](_0x2d0e80["runtimeCredential"], "password", _0x18c70a);
            },
            "expression": "runtimeCredential.password"
          }
        })], 0x1), _0x2850cb("a-form-item", {
          "attrs": {
            "label": "目标板子"
          }
        }, [_0x2850cb("a-button", {
          "attrs": {
            "size": "small",
            "icon": "reload",
            "loading": _0x2d0e80["runtimeSearching"]
          },
          "on": {
            "click": _0x2d0e80["discoverRuntimeDevices"]
          }
        }, [_0x2d0e80["_v"]("重新搜索")]), _0x2850cb("span", {
          "staticClass": "runtime-download-hint"
        }, [_0x2d0e80["_v"]("可选择一块或多块在线板子")])], 0x1)], 0x1), _0x2850cb("a-table", {
          "attrs": {
            "size": "small",
            "rowKey": "ip",
            "pagination": !0x1,
            "loading": _0x2d0e80["runtimeSearching"],
            "columns": _0x2d0e80["runtimeDeviceColumns"],
            "dataSource": _0x2d0e80["runtimeDevices"],
            "row-selection": {
              "selectedRowKeys": _0x2d0e80["runtimeSelectedKeys"],
              "onChange": _0x2d0e80["onRuntimeDeviceSelect"]
            }
          }
        })], 0x1)], 0x1);
      }, [], !0x1, null, "679534e3", null);
    _0x149b4b["default"] = _0x11ce33["exports"];
  },
  "c2f7": function (_0xace513, _0x54c11f, _0x1181fc) {
    'use strict';

    var _0x453934 = a112_0x199f0a;
    var _0x382577 = {
        "name": "VueHoverMask",
        "methods": {
          "handleClick": function () {
            var _0x30ebab = _0x453934;
            this["$emit"]("click");
          }
        }
      },
      _0x22b40a = (_0x1181fc("3138"), _0x1181fc("2877")),
      _0x3ee963 = Object(_0x22b40a["a"])(_0x382577, function () {
        var _0xe87703 = _0x453934,
          _0x513289 = this,
          _0x32512e = _0x513289["_self"]["_c"];
        return _0x32512e("div", {
          "staticClass": "vue-hover-mask"
        }, [_0x513289["_t"]("default"), _0x32512e("span", {
          "staticClass": "vue-hover-mask_action",
          "on": {
            "click": _0x513289["handleClick"]
          }
        }, [_0x513289["_t"]("action")], 0x2)], 0x2);
      }, [], !0x1, null, null, null);
    _0x54c11f["a"] = _0x3ee963["exports"];
  },
  "ea1b": function (_0x16c122, _0x49700f, _0x498adf) {}
}]);