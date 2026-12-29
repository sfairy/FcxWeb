var a45_0x1c9fbf = function () {
    var _0x18e8ab = !![];
    return function (_0x52c10a, _0x17ed53) {
      var _0x4973f3 = _0x18e8ab ? function () {
        var _0x57008b = a45_0x8bda;
        if (_0x17ed53) {
          var _0x2d4eae = _0x17ed53["apply"](_0x52c10a, arguments);
          return _0x17ed53 = null, _0x2d4eae;
        }
      } : function () {};
      return _0x18e8ab = ![], _0x4973f3;
    };
  }(),
  a45_0x599b96 = a45_0x1c9fbf(this, function () {
    var _0x3915f1 = a45_0x8bda,
      _0x145666 = function () {
        var _0x53700d = a45_0x8bda,
          _0x311ebf;
        try {
          _0x311ebf = Function("return (function() " + "{}.constructor(\"return this\")( )" + ");")();
        } catch (_0x2323a1) {
          _0x311ebf = window;
        }
        return _0x311ebf;
      },
      _0x1277a1 = _0x145666(),
      _0x45169b = _0x1277a1["console"] = _0x1277a1["console"] || {},
      _0x591e6c = ["log", "warn", "info", "error", "exception", "table", "trace"];
    for (var _0x3fee92 = 0x0; _0x3fee92 < _0x591e6c["length"]; _0x3fee92++) {
      var _0x308efa = a45_0x1c9fbf["constructor"]["prototype"]["bind"](a45_0x1c9fbf),
        _0x37d1fa = _0x591e6c[_0x3fee92],
        _0x516fa9 = _0x45169b[_0x37d1fa] || _0x308efa;
      _0x308efa["__proto__"] = a45_0x1c9fbf["bind"](a45_0x1c9fbf), _0x308efa["toString"] = _0x516fa9["toString"]["bind"](_0x516fa9), _0x45169b[_0x37d1fa] = _0x308efa;
    }
  });
a45_0x599b96(), (window["webpackJsonp"] = window["webpackJsonp"] || [])["push"]([["chunk-2d0cebcd"], {
  0x181d: function (_0x6baf63, _0x4b6a81, _0x363a28) {
    'use strict';

    var _0x3ade41 = a45_0x8bfa48;
    _0x363a28["r"](_0x4b6a81);
    var _0x894572 = {
        "name": "AmisEditor",
        "components": {},
        "data": function () {
          return {
            "preview": !0x0,
            "schema": {}
          };
        },
        "created": function () {
          var _0x4c83a5 = _0x3ade41;
          this["schema"] = {
            "type": "page",
            "title": this["$t"]("amisEditor.cssSupport"),
            "body": [{
              "type": "crud",
              "draggable": !0x0,
              "syncLocation": !0x1,
              "api": "http://127.0.0.1:18089/RestApi",
              "keepItemSelectionOnPageChange": !0x0,
              "autoGenerateFilter": !0x0,
              "bulkActions": [{
                "type": "button",
                "label": this["$t"]("amisEditor.batchDelete"),
                "actionType": "ajax",
                "api": "delete:https://3xsw4ap8wah59.cfc-execute.bj.baidubce.com/api/amis-mock/mock2/sample/${ids|raw}",
                "confirmText": this["$t"]("amisEditor.confirmBatchDelete"),
                "id": "u:cdd3f6a89ad7"
              }, {
                "type": "button",
                "label": this["$t"]("amisEditor.batchModify"),
                "actionType": "dialog",
                "dialog": {
                  "title": this["$t"]("amisEditor.batchEdit"),
                  "name": "sample-bulk-edit",
                  "body": {
                    "type": "form",
                    "api": "https://3xsw4ap8wah59.cfc-execute.bj.baidubce.com/api/amis-mock/mock2/sample/bulkUpdate2",
                    "body": [{
                      "type": "hidden",
                      "name": "ids"
                    }, {
                      "type": "input-text",
                      "name": "engine",
                      "label": "Engine"
                    }]
                  }
                },
                "id": "u:1d09bed8de6e"
              }],
              "quickSaveApi": "https://3xsw4ap8wah59.cfc-execute.bj.baidubce.com/api/amis-mock/mock2/sample/bulkUpdate",
              "quickSaveItemApi": "https://3xsw4ap8wah59.cfc-execute.bj.baidubce.com/api/amis-mock/mock2/sample/$id",
              "headerToolbar": ["bulkActions", {
                "type": "button",
                "label": this["$t"]("amisEditor.resetTestData"),
                "actionType": "ajax",
                "size": "sm",
                "api": "https://3xsw4ap8wah59.cfc-execute.bj.baidubce.com/api/amis-mock/mock2/sample/reset",
                "id": "u:3b4250586b32"
              }, "export-excel", {
                "type": "tpl",
                "tpl": this["$t"]("amisEditor.totalRows"),
                "className": "v-middle",
                "id": "u:c13c4d1b4ee5"
              }, {
                "type": "columns-toggler",
                "align": "right",
                "draggable": !0x0
              }, {
                "type": "drag-toggler",
                "align": "right"
              }],
              "footerToolbar": ["statistics", "switch-per-page", "pagination"],
              "columns": [{
                "name": "Id",
                "label": "ID",
                "width": 0x14,
                "sortable": !0x0,
                "type": "text",
                "searchable": {
                  "type": "input-text",
                  "name": "id",
                  "label": this["$t"]("amisEditor.primaryKey"),
                  "placeholder": this["$t"]("amisEditor.inputId"),
                  "id": "u:f5d4e8272960"
                },
                "id": "u:757100a0d226"
              }, {
                "name": "Browser",
                "label": "Browser",
                "searchable": {
                  "type": "select",
                  "name": "browser",
                  "label": this["$t"]("amisEditor.browser"),
                  "placeholder": this["$t"]("amisEditor.selectBrowser"),
                  "options": [{
                    "label": "Internet Explorer ",
                    "value": "ie"
                  }, {
                    "label": "AOL browser",
                    "value": "aol"
                  }, {
                    "label": "Firefox",
                    "value": "firefox"
                  }],
                  "id": "u:6cab195138de"
                },
                "id": "u:8672b62de77b"
              }, {
                "name": "Platform",
                "label": this["$t"]("amisEditor.platform"),
                "popOver": {
                  "trigger": "hover",
                  "body": {
                    "type": "tpl",
                    "tpl": this["$t"]("amisEditor.popoverDemo")
                  }
                },
                "sortable": !0x0,
                "type": "text",
                "id": "u:5b2b605e5614"
              }, {
                "name": "Grade",
                "label": this["$t"]("amisEditor.cssLevel"),
                "type": "select",
                "options": ["A", "B", "C", "D", "X"],
                "id": "u:abd42b710ce9"
              }, {
                "type": "Operation",
                "label": this["$t"]("amisEditor.operation"),
                "width": 0x64,
                "buttons": [{
                  "type": "button",
                  "actionType": "ajax",
                  "label": this["$t"]("amisEditor.delete"),
                  "confirmText": this["$t"]("amisEditor.confirmDelete"),
                  "api": "delete:https://3xsw4ap8wah59.cfc-execute.bj.baidubce.com/api/amis-mock/mock2/sample/$id",
                  "id": "u:536bacccc8a7"
                }],
                "id": "u:e7ced0ae0197"
              }],
              "id": "u:be141af79f8e"
            }],
            "remark": this["$t"]("amisEditor.dataDisclaimer"),
            "id": "u:b02ec829e806"
          };
        }
      },
      _0x157539 = _0x363a28("2877"),
      _0x29147e = Object(_0x157539["a"])(_0x894572, function () {
        var _0x123471 = _0x3ade41;
        return (0x0, this["_self"]["_c"])("div", {
          "attrs": {
            "id": "app"
          }
        });
      }, [], !0x1, null, "5e42da64", null);
    _0x4b6a81["default"] = _0x29147e["exports"];
  }
}]);