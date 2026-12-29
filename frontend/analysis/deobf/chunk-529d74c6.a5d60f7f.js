var a88_0x286fd7 = function () {
    var _0x374add = !![];
    return function (_0x303907, _0x5db54f) {
      var _0x2b77da = _0x374add ? function () {
        var _0x3315f1 = a88_0x1ccf;
        if (_0x5db54f) {
          var _0x314784 = _0x5db54f["apply"](_0x303907, arguments);
          return _0x5db54f = null, _0x314784;
        }
      } : function () {};
      return _0x374add = ![], _0x2b77da;
    };
  }(),
  a88_0xae2aea = a88_0x286fd7(this, function () {
    var _0x377a81 = a88_0x1ccf,
      _0x7b215f;
    try {
      var _0x35bb62 = Function("return (function() " + "{}.constructor(\"return this\")( )" + ");");
      _0x7b215f = _0x35bb62();
    } catch (_0x5299be) {
      _0x7b215f = window;
    }
    var _0x2edc2a = _0x7b215f["console"] = _0x7b215f["console"] || {},
      _0x5c09ff = ["log", "warn", "info", "error", "exception", "table", "trace"];
    for (var _0x5668b8 = 0x0; _0x5668b8 < _0x5c09ff["length"]; _0x5668b8++) {
      var _0x3b3a65 = a88_0x286fd7["constructor"]["prototype"]["bind"](a88_0x286fd7),
        _0x50e733 = _0x5c09ff[_0x5668b8],
        _0x5a3535 = _0x2edc2a[_0x50e733] || _0x3b3a65;
      _0x3b3a65["__proto__"] = a88_0x286fd7["bind"](a88_0x286fd7), _0x3b3a65["toString"] = _0x5a3535["toString"]["bind"](_0x5a3535), _0x2edc2a[_0x50e733] = _0x3b3a65;
    }
  });
a88_0xae2aea(), (window["webpackJsonp"] = window["webpackJsonp"] || [])["push"]([["chunk-529d74c6"], {
  "076f": function (_0xaa8d19, _0x441cbd, _0xa558b4) {
    'use strict';

    var _0x2cd94a = a88_0x10fa60;
    _0xa558b4["r"](_0x441cbd), _0xa558b4("a4d3"), _0xa558b4("e01a"), _0xa558b4("b0c0"), _0xa558b4("14d9"), _0xa558b4("d3b7"), _0xa558b4("25f0");
    var _0x561a38 = _0xa558b4("456a"),
      _0x4542a3 = _0xa558b4("c2f7"),
      _0x5656c4 = _0xa558b4("7424"),
      _0x4202f2 = _0xa558b4("93d6"),
      _0x2f35c3 = {
        "name": "ISM3DAppList",
        "i18n": _0xa558b4("89fe"),
        "data": function () {
          var _0x5efd45 = _0x2cd94a;
          return {
            "editIndex": 0x0,
            "isEditStatus": 0x0,
            "UserList": [],
            "mockData": [],
            "targetKeys": [],
            "selectDisplayUuid": "",
            "showSearch": !0x0,
            "addAuthVisible": !0x1,
            "AddModelForm": this["$form"]["createForm"](this),
            "loading": !0x1,
            "uploadDisPlayUrl": _0x5656c4["DISPLAYIMAGEUPLOAD"],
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
          "VueHoverMask": _0x4542a3["a"]
        },
        "authorize": {
          "addModel": "add",
          "editModel": "edit",
          "showEditModel": "edit",
          "ShowModelUser": "edit",
          "AddModelUser": "edit",
          "DelModelUser": "edit",
          "delModel": "delete"
        },
        "created": function () {
          var _0x48ca91 = _0x2cd94a;
          this["modelList"] = [], this["SystemUserList"](), this["getModelList"]();
        },
        "activated": function () {
          var _0x14c389 = _0x2cd94a;
          this["_hasBeenActivated"] && (this["modelList"] = [], this["SystemUserList"](), this["getModelList"]()), this["_hasBeenActivated"] = !0x0;
        },
        "methods": {
          "filterOption": function (_0x4ffc33, _0x291ada) {
            var _0x5145e6 = _0x2cd94a;
            return _0x291ada["description"]["indexOf"](_0x4ffc33) > -0x1;
          },
          "handleChange": function (_0x4ee047, _0x35562f, _0x3f1cc7) {
            var _0x415d69 = _0x2cd94a;
            this["targetKeys"] = [];
            for (var _0x16562c = [], _0x1b5b32 = 0x0; _0x1b5b32 < _0x3f1cc7["length"]; _0x1b5b32++) for (var _0x4862ef = 0x0; _0x4862ef < this["UserList"]["length"]; _0x4862ef++) _0x3f1cc7[_0x1b5b32] == this["UserList"][_0x4862ef]["key"] && _0x16562c["push"](this["UserList"][_0x4862ef]);
            "right" == _0x35562f ? this["AddModelUser"](_0x16562c) : "left" == _0x35562f && this["DelModelUser"](_0x16562c), this["targetKeys"] = _0x4ee047;
          },
          "ShowModelUser": function (_0x4ca832) {
            var _0x5beb40 = _0x2cd94a;
            this["targetKeys"] = [], this["selectDisplayUuid"] = _0x4ca832, this["addAuthVisible"] = !0x0, this["GetDisplayModelUser"]();
          },
          "handleSearch": function (_0x1e62af, _0x40ccb8) {},
          "updateImageIndex": function (_0x5a8d89) {
            this["listIndex"] = _0x5a8d89;
          },
          "beforeUpload": function () {
            var _0x2b6119 = _0x2cd94a;
            this["$message"]["loading"]({
              "content": this["$t"]("configComponent.uploading"),
              "duration": 0x0
            });
          },
          "SystemUserList": function () {
            var _0x1b4eb3 = _0x2cd94a,
              _0x46e1b0 = this;
            _0x46e1b0["UserList"] = [], Object(_0x4202f2["h"])()["then"](function (_0xcad07) {
              var _0x4dfcf8 = _0x1b4eb3;
              if (0x0 == _0xcad07["data"]["code"]) for (var _0x2c178b = 0x0; _0x2c178b < _0xcad07["data"]["List"]["length"]; _0x2c178b++) {
                var _0x4a7f6b = {
                  "key": _0x2c178b["toString"](),
                  "title": _0xcad07["data"]["List"][_0x2c178b]["name"],
                  "uuid": _0xcad07["data"]["List"][_0x2c178b]["uuid"],
                  "Username": _0xcad07["data"]["List"][_0x2c178b]["Username"],
                  "chosen": 0x2 * Math["random"]() > 0x1
                };
                _0x46e1b0["UserList"]["push"](_0x4a7f6b);
              }
            })["finally"](function () {
              var _0x1d7a15 = _0x1b4eb3;
              _0x46e1b0["messageShowLoad"] = !0x1, _0x46e1b0["refIconLoading"] = !0x1;
            });
          },
          "copyFn": function (_0x674f2) {
            var _0x41db31 = _0x2cd94a;
            _0x674f2 = location["protocol"] + "//" + location["hostname"] + ":" + location["port"] + _0x674f2;
            var _0x34aa04 = document["createElement"]("input");
            _0x34aa04["setAttribute"]("value", _0x674f2), document["body"]["appendChild"](_0x34aa04), _0x34aa04["select"]();
            try {
              document["execCommand"]("copy") && (document["body"]["removeChild"](_0x34aa04), this["$message"]["success"](this["$t"]("device.CopySuccess")));
            } catch (_0x43e109) {
              this["$message"]["error"](this["$t"]("device.CopyFailed"));
            }
          },
          "afterUpload": function (_0x41bee3) {
            var _0x1ad93f = _0x2cd94a;
            if ("done" === _0x41bee3["file"]["status"]) {
              var _0x142078 = _0x41bee3["file"]["response"];
              this["$message"]["destroy"](), 0xc8 == _0x142078["Code"] ? (this["modelList"][this["listIndex"]]["DisplayImage"] = _0x142078["Path"], this["$message"]["success"](this["$t"]("component.systemImageModel.uploadSuccess"))) : this["$message"]["error"](this["$t"]("component.systemImageModel.uploadFailed"));
            }
          },
          "doWhat": function (_0x4a9686) {
            var _0x4cc17e = _0x2cd94a;
            0x0 == this["isEditStatus"] ? this["addModel"](_0x4a9686) : this["editModel"]();
          },
          "addModel": function (_0x55e7a8) {
            var _0x1ef553 = _0x2cd94a,
              _0x476ad0 = this;
            _0x55e7a8["preventDefault"](), this["AddModelForm"]["validateFields"](function (_0x23e77a) {
              var _0x54de76 = _0x1ef553;
              if (!_0x23e77a) {
                var _0x6a3460 = {
                    "name": _0x476ad0["AddModelForm"]["getFieldValue"]("name"),
                    "description": _0x476ad0["AddModelForm"]["getFieldValue"]("description"),
                    "DisplayType": 0x2
                  },
                  _0x32bf02 = _0x476ad0;
                Object(_0x561a38["m"])(_0x6a3460)["then"](function (_0x32c807) {
                  var _0x28ef35 = _0x54de76;
                  0xfa2 == _0x32c807["data"]["code"] ? (_0x32bf02["getModelList"](), _0x32bf02["visible"] = !0x1, _0x32bf02["$message"]["success"](_0x32bf02["$t"]("displayModel3D.AddModelSuccess"), 0x3)) : 0xfa1 == _0x32c807["data"]["code"] ? _0x32bf02["$message"]["error"](_0x32bf02["$t"]("displayModel3D.ModelExist"), 0x3) : 0xfa3 == _0x32c807["data"]["code"] ? _0x32bf02["$message"]["error"](_0x32bf02["$t"]("displayModel3D.AddModelFailed"), 0x3) : 0xfa5 == _0x32c807["data"]["code"] && _0x32bf02["$message"]["error"](_0x32bf02["$t"]("displayModel3D.AppOutCount"), 0x3);
                });
              }
            });
          },
          "showEditModel": function (_0x1b12cf, _0x5db1cc) {
            var _0x3801db = _0x2cd94a;
            this["visible"] = !0x0, this["isEditStatus"] = 0x1, this["editIndex"] = _0x5db1cc;
            var _0x46b48b = this;
            setTimeout(function () {
              var _0x22d29d = _0x3801db;
              _0x46b48b["AddModelForm"]["setFieldsValue"]({
                "name": _0x1b12cf["name"],
                "uuid": _0x1b12cf["uuid"],
                "description": _0x1b12cf["description"]
              });
            }, 0x12c);
          },
          "editModel": function () {
            var _0x45814f = _0x2cd94a,
              _0x20f386 = this;
            this["AddModelForm"]["validateFields"](function (_0x502623) {
              var _0x49f677 = _0x45814f;
              if (!_0x502623) {
                var _0x4f2096 = {
                    "uuid": _0x20f386["AddModelForm"]["getFieldValue"]("uuid"),
                    "updateData": {
                      "name": _0x20f386["AddModelForm"]["getFieldValue"]("name"),
                      "description": _0x20f386["AddModelForm"]["getFieldValue"]("description")
                    }
                  },
                  _0x4f211f = _0x20f386;
                Object(_0x561a38["o"])(_0x4f2096)["then"](function (_0x214723) {
                  var _0x33a367 = _0x49f677;
                  if (0xc8 == _0x214723["data"]["code"]) {
                    _0x4f211f["visible"] = !0x1;
                    for (var _0x1eba14 = 0x0; _0x1eba14 < _0x4f211f["modelList"]["length"]; _0x1eba14++) if (_0x4f211f["modelList"][_0x1eba14]["uuid"] == _0x4f2096["uuid"]) {
                      _0x4f211f["modelList"][_0x1eba14]["name"] = _0x4f2096["updateData"]["name"], _0x4f211f["modelList"][_0x1eba14]["description"] = _0x4f2096["updateData"]["description"];
                      break;
                    }
                    _0x4f211f["$message"]["success"](_0x4f211f["$t"]("displayModel3D.EditModelSuccess"), 0x3);
                  } else 0xfa1 == _0x214723["data"]["code"] ? _0x4f211f["$message"]["error"](_0x4f211f["$t"]("displayModel3D.ModelExist"), 0x3) : 0x1f4 == _0x214723["data"]["code"] && _0x4f211f["$message"]["error"](_0x4f211f["$t"]("displayModel3D.EditModelFailed"), 0x3);
                });
              }
            });
          },
          "DelModelUser": function (_0x367875) {
            var _0x108004 = _0x2cd94a;
            for (var _0x4b1990 = this, _0x88d0e2 = [], _0x396563 = 0x0; _0x396563 < _0x367875["length"]; _0x396563++) _0x88d0e2["push"](_0x367875[_0x396563]["uuid"]);
            var _0x7b6741 = {
              "displayuuid": this["selectDisplayUuid"],
              "users": _0x88d0e2
            };
            Object(_0x561a38["c"])(_0x7b6741)["finally"](function () {
              var _0x52496e = _0x108004;
              _0x4b1990["messageShowLoad"] = !0x1, _0x4b1990["refIconLoading"] = !0x1;
            });
          },
          "AddModelUser": function (_0x4f2ef1) {
            var _0x19fcdb = _0x2cd94a,
              _0x1df0ff = this,
              _0x391d3a = {
                "displayuuid": this["selectDisplayUuid"],
                "users": _0x4f2ef1
              };
            Object(_0x561a38["b"])(_0x391d3a)["finally"](function () {
              var _0x314b38 = _0x19fcdb;
              _0x1df0ff["messageShowLoad"] = !0x1, _0x1df0ff["refIconLoading"] = !0x1;
            });
          },
          "GetDisplayModelUser": function () {
            var _0x25ee43 = _0x2cd94a,
              _0x2c8267 = this,
              _0x443895 = {
                "displayuuid": this["selectDisplayUuid"]
              };
            Object(_0x561a38["k"])(_0x443895)["then"](function (_0x55e66c) {
              var _0x2585a6 = _0x25ee43;
              if (0xc8 == _0x55e66c["data"]["code"]) {
                for (var _0x55a3e9 = 0x0; _0x55a3e9 < _0x55e66c["data"]["List"]["length"]; _0x55a3e9++) for (var _0x5ac0bf = 0x0; _0x5ac0bf < _0x2c8267["UserList"]["length"]; _0x5ac0bf++) _0x55e66c["data"]["List"][_0x55a3e9]["suuid"] == _0x2c8267["UserList"][_0x5ac0bf]["uuid"] && _0x2c8267["targetKeys"]["push"](_0x2c8267["UserList"][_0x5ac0bf]["key"]);
              }
            })["finally"](function () {
              var _0x4c6351 = _0x25ee43;
              _0x2c8267["messageShowLoad"] = !0x1, _0x2c8267["refIconLoading"] = !0x1;
            });
          },
          "delModel": function (_0x599660, _0x48df3d) {
            var _0x9d3cbb = _0x2cd94a,
              _0x4ed0da = this;
            this["$confirm"]({
              "title": _0x4ed0da["$t"]("displayModel3D.DelModelConfirm"),
              "okText": _0x4ed0da["$t"]("displayModel3D.ConfirmOk"),
              "onOk": function () {
                var _0x5c2ceb = _0x9d3cbb,
                  _0x499be9 = {
                    "displayUid": _0x599660
                  };
                Object(_0x561a38["n"])(_0x499be9)["then"](function (_0x49fc9e) {
                  var _0x14624e = _0x5c2ceb;
                  0xc8 == _0x49fc9e["data"]["code"] ? (_0x4ed0da["getModelList"](), _0x4ed0da["$message"]["success"](_0x4ed0da["$t"]("displayModel3D.DelModelSuccess"), 0x3)) : 0x7d4 == _0x49fc9e["data"]["code"] ? _0x4ed0da["$message"]["error"](_0x4ed0da["$t"]("displayModel3D.modelHavedBind"), 0x3) : _0x4ed0da["$message"]["error"](_0x4ed0da["$t"]("displayModel3D.DelModelFailed"), 0x3);
                });
              },
              "cancelText": _0x4ed0da["$t"]("displayModel3D.ConfirmCancel"),
              "onCancel": function () {}
            });
          },
          "handleCancel": function () {
            var _0x18d26f = _0x2cd94a;
            this["visible"] = !0x1;
          },
          "getModelList": function () {
            var _0x20694b = _0x2cd94a;
            this["modelList"] = [];
            var _0x12e1a1 = this;
            this["loading"] = !0x0, Object(_0x561a38["p"])({
              "DisplayType": 0x2
            })["then"](function (_0x10aa28) {
              var _0x11c791 = _0x20694b;
              if (null != _0x10aa28["data"]["list"]) for (var _0x144e1b = 0x0; _0x144e1b < _0x10aa28["data"]["list"]["length"]; _0x144e1b++) {
                var _0x593148 = {};
                _0x593148["name"] = _0x10aa28["data"]["list"][_0x144e1b]["name"], _0x593148["description"] = _0x10aa28["data"]["list"][_0x144e1b]["description"], _0x593148["uuid"] = _0x10aa28["data"]["list"][_0x144e1b]["displayUid"], "" == _0x10aa28["data"]["list"][_0x144e1b]["DisplayImage"] ? _0x593148["DisplayImage"] = "" : _0x593148["DisplayImage"] = _0x10aa28["data"]["list"][_0x144e1b]["DisplayImage"], _0x12e1a1["modelList"]["push"](_0x593148), _0x593148 = {};
              }
              _0x12e1a1["loading"] = !0x1;
            });
          }
        }
      },
      _0x10ed74 = (_0xa558b4("e3249"), _0xa558b4("2877")),
      _0x383047 = Object(_0x10ed74["a"])(_0x2f35c3, function () {
        var _0x4c0f27 = _0x2cd94a,
          _0x5e9307 = this,
          _0x5e37c0 = _0x5e9307["_self"]["_c"];
        return _0x5e37c0("div", {
          "staticClass": "digital-twin-page"
        }, [_0x5e37c0("a-card", {
          "staticClass": "project-list digital-twin-list-card",
          "attrs": {
            "loading": _0x5e9307["loading"],
            "bordered": !0x1,
            "title": _0x5e9307["$t"]("displayModel3D.DisplayList")
          }
        }, [_0x5e37c0("a", {
          "attrs": {
            "slot": "extra"
          },
          "slot": "extra"
        }, [_0x5e37c0("a-button", {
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
            "click": function (_0x330fe8) {
              var _0x35dca3 = _0x4c0f27;
              _0x5e9307["visible"] = !0x0, _0x5e9307["isEditStatus"] = 0x0;
            }
          }
        }, [_0x5e9307["_v"](" " + _0x5e9307["_s"](_0x5e9307["$t"]("displayModel3D.AddModel")) + " ")])], 0x1), _0x5e37c0("a-list", {
          "attrs": {
            "grid": {
              "gutter": 0x10,
              "column": 0x3
            },
            "dataSource": _0x5e9307["modelList"],
            "pagination": _0x5e9307["pagination"]
          },
          "scopedSlots": _0x5e9307["_u"]([{
            "key": "renderItem",
            "fn": function (_0x5b6c5c, _0x21ebc8) {
              var _0x4dcd7d = _0x4c0f27;
              return _0x5e37c0("a-list-item", {}, [_0x5e37c0("a-card", {
                "staticClass": "digital-twin-card",
                "attrs": {
                  "id": "display3dCard",
                  "hoverable": ""
                },
                "scopedSlots": _0x5e9307["_u"]([{
                  "key": "cover",
                  "fn": function () {
                    var _0xa115b4 = _0x4dcd7d;
                    return [_0x5e37c0("vue-hover-mask", {
                      "scopedSlots": _0x5e9307["_u"]([{
                        "key": "action",
                        "fn": function () {
                          var _0x2a8f62 = _0xa115b4;
                          return [_0x5e37c0("div", {
                            "staticClass": "digital-twin-upload-mask",
                            "on": {
                              "click": function (_0x424796) {
                                var _0x376af4 = _0x2a8f62;
                                return _0x5e9307["updateImageIndex"](_0x21ebc8);
                              }
                            }
                          }, [_0x5e37c0("a-upload", {
                            "attrs": {
                              "progress": "line",
                              "name": "file",
                              "multiple": !0x0,
                              "action": _0x5e9307["uploadDisPlayUrl"] + "/" + _0x5b6c5c["uuid"],
                              "showUploadList": !0x1,
                              "beforeUpload": _0x5e9307["beforeUpload"]
                            },
                            "on": {
                              "change": _0x5e9307["afterUpload"]
                            }
                          }, [_0x5e37c0("a-row", [_0x5e37c0("span", {
                            "staticClass": "digital-twin-upload-icon"
                          }, [_0x5e37c0("a-icon", {
                            "attrs": {
                              "type": "upload"
                            }
                          })], 0x1)]), _0x5e37c0("a-row", [_0x5e37c0("span", {
                            "staticClass": "digital-twin-upload-text"
                          }, [_0x5e9307["_v"](_0x5e9307["_s"](_0x5e9307["$t"]("displayModel3D.UploadImage")))])])], 0x1)], 0x1)];
                        },
                        "proxy": !0x0
                      }], null, !0x0)
                    }, [_0x5e37c0("img", {
                      "staticClass": "digital-twin-cover",
                      "attrs": {
                        "src": "" == _0x5b6c5c["DisplayImage"] ? "/static/images/appDefaultCover.svg" : _0x5b6c5c["DisplayImage"]
                      }
                    })])];
                  },
                  "proxy": !0x0
                }, {
                  "key": "actions",
                  "fn": function () {
                    var _0x3f802d = _0x4dcd7d;
                    return [_0x5e37c0("router-link", {
                      "directives": [{
                        "name": "auth",
                        "rawName": "v-auth:role",
                        "value": "edit",
                        "expression": "`edit`",
                        "arg": "role"
                      }],
                      "staticClass": "digital-twin-action",
                      "attrs": {
                        "to": "/DisPlay3DEditor/"["concat"](_0x5b6c5c["uuid"]),
                        "target": "_blank"
                      }
                    }, [_0x5e37c0("a-icon", {
                      "attrs": {
                        "type": "form"
                      }
                    }), _0x5e9307["_v"](" " + _0x5e9307["_s"](_0x5e9307["$t"]("displayModel3D.ModelDesign")))], 0x1), _0x5e37c0("router-link", {
                      "staticClass": "digital-twin-action",
                      "attrs": {
                        "to": "/DisPlay3DRunApp/"["concat"](_0x5b6c5c["uuid"]),
                        "target": "_blank"
                      }
                    }, [_0x5e37c0("a-icon", {
                      "attrs": {
                        "type": "play-circle"
                      }
                    }), _0x5e9307["_v"](" " + _0x5e9307["_s"](_0x5e9307["$t"]("displayModel3D.modelRun")))], 0x1), _0x5e37c0("a-dropdown", {
                      "scopedSlots": _0x5e9307["_u"]([{
                        "key": "overlay",
                        "fn": function () {
                          var _0x670c66 = _0x3f802d;
                          return [_0x5e37c0("a-menu", [_0x5e37c0("a-menu-item", [_0x5e37c0("a", {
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
                              "click": function (_0x1c89b3) {
                                var _0x28f52e = _0x670c66;
                                return _0x5e9307["ShowModelUser"](_0x5b6c5c["uuid"]);
                              }
                            }
                          }, [_0x5e37c0("icon-font", {
                            "staticStyle": {
                              "color": "#565c64",
                              "font-size": "15px"
                            },
                            "attrs": {
                              "type": "icon-authority"
                            }
                          }), _0x5e9307["_v"](" " + _0x5e9307["_s"](_0x5e9307["$t"]("displayModel3D.Auth")))], 0x1)]), _0x5e37c0("a-menu-item", [_0x5e37c0("a", {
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
                              "click": function (_0x244185) {
                                var _0x4c8faf = _0x670c66;
                                return _0x5e9307["copyFn"]("/#/DisPlay3DRunApp/"["concat"](_0x5b6c5c["uuid"]));
                              }
                            }
                          }, [_0x5e37c0("a-icon", {
                            "attrs": {
                              "type": "share-alt"
                            }
                          }), _0x5e9307["_v"](" " + _0x5e9307["_s"](_0x5e9307["$t"]("displayModel3D.ModelShare")))], 0x1)]), _0x5e37c0("a-menu-item", [_0x5e37c0("a", {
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
                              "click": function (_0x9a0421) {
                                var _0x2400cd = _0x670c66;
                                return _0x5e9307["showEditModel"](_0x5b6c5c, _0x21ebc8);
                              }
                            }
                          }, [_0x5e37c0("a-icon", {
                            "attrs": {
                              "type": "edit"
                            }
                          }), _0x5e9307["_v"](" " + _0x5e9307["_s"](_0x5e9307["$t"]("displayModel3D.ModelEdit")))], 0x1)]), _0x5e37c0("a-menu-item", [_0x5e37c0("a", {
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
                              "click": function (_0x1db9f7) {
                                var _0x3b3936 = _0x670c66;
                                return _0x5e9307["delModel"](_0x5b6c5c["uuid"], _0x21ebc8);
                              }
                            }
                          }, [_0x5e37c0("a-icon", {
                            "attrs": {
                              "type": "delete"
                            }
                          }), _0x5e9307["_v"](" " + _0x5e9307["_s"](_0x5e9307["$t"]("displayModel3D.ModelDelete")))], 0x1)])], 0x1)];
                        },
                        "proxy": !0x0
                      }], null, !0x0)
                    }, [_0x5e37c0("a", {
                      "staticClass": "ant-dropdown-link digital-twin-action digital-twin-action-muted",
                      "on": {
                        "click": function (_0x50123c) {
                          var _0x894fb4 = _0x3f802d;
                          _0x50123c["preventDefault"]();
                        }
                      }
                    }, [_0x5e9307["_v"](" " + _0x5e9307["_s"](_0x5e9307["$t"]("displayModel3D.More")) + " "), _0x5e37c0("a-icon", {
                      "attrs": {
                        "type": "down"
                      }
                    })], 0x1)])];
                  },
                  "proxy": !0x0
                }], null, !0x0)
              }, [_0x5e37c0("a-card-meta", {
                "attrs": {
                  "title": _0x5b6c5c["name"],
                  "description": _0x5b6c5c["description"]
                }
              })], 0x1)], 0x1);
            }
          }])
        })], 0x1), _0x5e37c0("a-modal", {
          "attrs": {
            "title": 0x0 === _0x5e9307["isEditStatus"] ? _0x5e9307["$t"]("displayModel3D.AddModel") : _0x5e9307["$t"]("displayModel3D.EditModelTitle")
          },
          "model": {
            "value": _0x5e9307["visible"],
            "callback": function (_0x19c952) {
              var _0x20b3d8 = _0x4c0f27;
              _0x5e9307["visible"] = _0x19c952;
            },
            "expression": "visible"
          }
        }, [_0x5e37c0("template", {
          "slot": "footer"
        }, [_0x5e37c0("a-button", {
          "directives": [{
            "name": "auth",
            "rawName": "v-auth:role",
            "value": 0x0 === _0x5e9307["isEditStatus"] ? "add" : "edit",
            "expression": "isEditStatus===0 ? `add` : `edit`",
            "arg": "role"
          }],
          "attrs": {
            "type": "primary"
          },
          "on": {
            "click": _0x5e9307["doWhat"]
          }
        }, [_0x5e9307["_v"](" " + _0x5e9307["_s"](_0x5e9307["$t"]("displayModel3D.ModelSure")) + " ")]), _0x5e37c0("a-button", {
          "on": {
            "click": _0x5e9307["handleCancel"]
          }
        }, [_0x5e9307["_v"](" " + _0x5e9307["_s"](_0x5e9307["$t"]("displayModel3D.ModelCancel")) + " ")])], 0x1), _0x5e37c0("a-form", {
          "attrs": {
            "form": _0x5e9307["AddModelForm"],
            "label-col": {
              "span": 0x3
            },
            "wrapper-col": {
              "span": 0x12
            }
          }
        }, [_0x5e37c0("a-form-item", {
          "attrs": {
            "label": _0x5e9307["$t"]("displayModel3D.ModelName")
          }
        }, [_0x5e37c0("a-input", {
          "directives": [{
            "name": "decorator",
            "rawName": "v-decorator",
            "value": ["name", {
              "rules": [{
                "required": !0x0,
                "message": _0x5e9307["$t"]("displayModel3D.ModelName")
              }]
            }],
            "expression": "['name', { rules: [{ required: true, message: $t('displayModel3D.ModelName') }] }]"
          }]
        })], 0x1), _0x5e37c0("a-form-item", {
          "attrs": {
            "label": _0x5e9307["$t"]("displayModel3D.ModelDescription")
          }
        }, [_0x5e37c0("a-textarea", {
          "directives": [{
            "name": "decorator",
            "rawName": "v-decorator",
            "value": ["description", {
              "rules": [{
                "required": !0x0,
                "message": _0x5e9307["$t"]("displayModel3D.ModelDescription")
              }]
            }],
            "expression": "['description', { rules: [{ required: true, message: $t('displayModel3D.ModelDescription') }] }]"
          }]
        })], 0x1), _0x5e37c0("a-form-item", {
          "staticStyle": {
            "display": "none"
          },
          "attrs": {
            "label": _0x5e9307["$t"]("displayModel3D.ModelDescription")
          }
        }, [_0x5e37c0("a-input", {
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
        })], 0x1)], 0x1)], 0x2), _0x5e37c0("a-modal", {
          "attrs": {
            "footer": null,
            "width": 0x26c,
            "wrapClassName": "display-auth-transfer-modal",
            "title": _0x5e9307["$t"]("displayModel3D.AuthManage"),
            "bodyStyle": {
              "height": "450px"
            }
          },
          "model": {
            "value": _0x5e9307["addAuthVisible"],
            "callback": function (_0xac741a) {
              var _0x129bdd = _0x4c0f27;
              _0x5e9307["addAuthVisible"] = _0xac741a;
            },
            "expression": "addAuthVisible"
          }
        }, [_0x5e37c0("a-transfer", {
          "attrs": {
            "listStyle": {
              "height": "400px",
              "width": "220px"
            },
            "titles": [_0x5e9307["$t"]("displayModel3D.UserList"), _0x5e9307["$t"]("displayModel3D.AuthUserList")],
            "data-source": _0x5e9307["UserList"],
            "show-search": "",
            "filter-option": _0x5e9307["filterOption"],
            "target-keys": _0x5e9307["targetKeys"],
            "render": function (_0xcf8d63) {
              return _0xcf8d63["title"];
            }
          },
          "on": {
            "change": _0x5e9307["handleChange"],
            "search": _0x5e9307["handleSearch"]
          }
        })], 0x1)], 0x1);
      }, [], !0x1, null, "d814995c", null);
    _0x441cbd["default"] = _0x383047["exports"];
  },
  0xc42: function (_0x406288, _0x57821b, _0xc3acf) {
    'use strict';

    var _0x30b7e4 = a88_0x10fa60;
    _0xc3acf("5edd");
  },
  "5edd": function (_0x2ca942, _0x4f6270, _0x46eec6) {},
  0x107bf: function (_0x40767e, _0x476bf5, _0x523e9a) {},
  "c2f7": function (_0x19321c, _0x31c67f, _0x41aeca) {
    'use strict';

    var _0x32c441 = a88_0x10fa60;
    var _0x3e9477 = {
        "name": "VueHoverMask",
        "methods": {
          "handleClick": function () {
            var _0xd90189 = _0x32c441;
            this["$emit"]("click");
          }
        }
      },
      _0x45ec32 = (_0x41aeca("3138"), _0x41aeca("2877")),
      _0x4f9531 = Object(_0x45ec32["a"])(_0x3e9477, function () {
        var _0x243be3 = _0x32c441,
          _0x199416 = this,
          _0x20b9db = _0x199416["_self"]["_c"];
        return _0x20b9db("div", {
          "staticClass": "vue-hover-mask"
        }, [_0x199416["_t"]("default"), _0x20b9db("span", {
          "staticClass": "vue-hover-mask_action",
          "on": {
            "click": _0x199416["handleClick"]
          }
        }, [_0x199416["_t"]("action")], 0x2)], 0x2);
      }, [], !0x1, null, null, null);
    _0x31c67f["a"] = _0x4f9531["exports"];
  },
  "e3249": function (_0x38efb3, _0x36081d, _0xce7fb5) {
    'use strict';

    _0xce7fb5("67519");
  }
}]);