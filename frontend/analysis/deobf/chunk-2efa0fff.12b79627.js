var a54_0x4e8a27 = function () {
    var _0x374566 = !![];
    return function (_0x3f7b8a, _0x4a1cd5) {
      var _0x3199cd = _0x374566 ? function () {
        var _0x301bd3 = a54_0x4a72;
        if (_0x4a1cd5) {
          var _0x2f7149 = _0x4a1cd5["apply"](_0x3f7b8a, arguments);
          return _0x4a1cd5 = null, _0x2f7149;
        }
      } : function () {};
      return _0x374566 = ![], _0x3199cd;
    };
  }(),
  a54_0x1cbb61 = a54_0x4e8a27(this, function () {
    var _0x39a88c = a54_0x4a72,
      _0x113cc0 = function () {
        var _0x570b90 = a54_0x4a72,
          _0x995ece;
        try {
          _0x995ece = Function("return (function() " + "{}.constructor(\"return this\")( )" + ");")();
        } catch (_0x69fce) {
          _0x995ece = window;
        }
        return _0x995ece;
      },
      _0x49abe1 = _0x113cc0(),
      _0x1be197 = _0x49abe1["console"] = _0x49abe1["console"] || {},
      _0x3122fa = ["log", "warn", "info", "error", "exception", "table", "trace"];
    for (var _0x49e3eb = 0x0; _0x49e3eb < _0x3122fa["length"]; _0x49e3eb++) {
      var _0x5b4e52 = a54_0x4e8a27["constructor"]["prototype"]["bind"](a54_0x4e8a27),
        _0x31d95d = _0x3122fa[_0x49e3eb],
        _0x2f88f6 = _0x1be197[_0x31d95d] || _0x5b4e52;
      _0x5b4e52["__proto__"] = a54_0x4e8a27["bind"](a54_0x4e8a27), _0x5b4e52["toString"] = _0x2f88f6["toString"]["bind"](_0x2f88f6), _0x1be197[_0x31d95d] = _0x5b4e52;
    }
  });
a54_0x1cbb61(), (window["webpackJsonp"] = window["webpackJsonp"] || [])["push"]([["chunk-2efa0fff"], {
  "501b": function (_0x31e280, _0x3592c0, _0x3d4ce9) {},
  "5b3a": function (_0x2df334, _0x272060, _0x43a449) {
    'use strict';

    var _0x5b6078 = a54_0x301728;
    _0x43a449("6003");
  },
  0x1773: function (_0x2e764c, _0x3e7ffb, _0x293e25) {},
  "639e": function (_0xd324df, _0x4d1db8, _0x45bbdb) {
    'use strict';

    var _0x263c00 = a54_0x301728;
    _0x45bbdb["r"](_0x4d1db8), _0x45bbdb("99af"), _0x45bbdb("b0c0");
    var _0x5172a2 = _0x45bbdb("b85c"),
      _0x4dbd55 = _0x45bbdb("5530"),
      _0x4c823e = _0x45bbdb("c7eb"),
      _0xd99de8 = _0x45bbdb("1da1"),
      _0x275925 = _0x45bbdb("2909"),
      _0x43c675 = _0x45bbdb("53ca"),
      _0x450cc6 = (_0x45bbdb("a4d3"), _0x45bbdb("e01a"), _0x45bbdb("cb29"), _0x45bbdb("4de4"), _0x45bbdb("7db0"), _0x45bbdb("c740"), _0x45bbdb("caad"), _0x45bbdb("a15b"), _0x45bbdb("d81d"), _0x45bbdb("14d9"), _0x45bbdb("fb6a"), _0x45bbdb("4e82"), _0x45bbdb("a434"), _0x45bbdb("e9c4"), _0x45bbdb("a9e3"), _0x45bbdb("f00c"), _0x45bbdb("8ba4"), _0x45bbdb("9129"), _0x45bbdb("c35a"), _0x45bbdb("25eb"), _0x45bbdb("b64b"), _0x45bbdb("d3b7"), _0x45bbdb("4d63"), _0x45bbdb("c607"), _0x45bbdb("ac1f"), _0x45bbdb("2c3e"), _0x45bbdb("00b4"), _0x45bbdb("25f0"), _0x45bbdb("6062"), _0x45bbdb("1e70"), _0x45bbdb("79a4"), _0x45bbdb("c1a1"), _0x45bbdb("8b00"), _0x45bbdb("a4e7"), _0x45bbdb("1e5a"), _0x45bbdb("72c3"), _0x45bbdb("8a79"), _0x45bbdb("2532"), _0x45bbdb("3ca3"), _0x45bbdb("466d"), _0x45bbdb("4d90"), _0x45bbdb("5319"), _0x45bbdb("2ca0"), _0x45bbdb("498a"), _0x45bbdb("0643"), _0x45bbdb("76d6"), _0x45bbdb("2382"), _0x45bbdb("fffc"), _0x45bbdb("4e3e"), _0x45bbdb("a573"), _0x45bbdb("9a9a"), _0x45bbdb("159b"), _0x45bbdb("ddb0"), _0x45bbdb("5728")),
      _0x589631 = _0x45bbdb("a069"),
      _0xfe981f = _0x45bbdb("600d"),
      _0x354f45 = _0x45bbdb("3d15"),
      _0x1699bf = _0x45bbdb("b369"),
      _0x63ca19 = _0x45bbdb("d27a"),
      _0x54c4c1 = _0x45bbdb("ade3"),
      _0x2e0032 = _0x45bbdb("3835"),
      _0x1632f9 = (_0x45bbdb("4fad"), {
        "name": "FlowFieldEditor",
        "props": {
          "field": {
            "type": Object,
            "required": !0x0
          },
          "value": {
            "default": void 0x0
          },
          "labeler": {
            "type": Function,
            "default": null
          },
          "optionLabeler": {
            "type": Function,
            "default": null
          },
          "ruleChainOptions": {
            "type": Array,
            "default": function () {
              return [];
            }
          },
          "nodeOptions": {
            "type": Array,
            "default": function () {
              return [];
            }
          },
          "toolOptions": {
            "type": Array,
            "default": function () {
              return [];
            }
          }
        },
        "computed": {
          "component": function () {
            return this["field"]["component"] || {};
          },
          "editorType": function () {
            var _0x400f71 = _0x263c00,
              _0x4d0496 = this["component"]["type"];
            return "textarea" === this["field"]["widget"] ? "textarea" : "code" === this["field"]["widget"] || "codeEditor" === this["field"]["widget"] || "json" === this["field"]["widget"] ? "code" : "number" === this["field"]["widget"] ? "number" : "tools" === _0x4d0496 || "subAgents" === _0x4d0496 ? "tools" : "Boolean" === _0x4d0496 || "boolean" === _0x4d0496 ? "bool" : "input-number" === _0x4d0496 ? "number" : ["codeEditor", "json-editor", "jsonEditor", "sql", "SQL", "expr", "expression", "tools", "subAgents"]["includes"](_0x4d0496) ? "code" : "textarea" === _0x4d0496 ? "textarea" : "slider" === _0x4d0496 ? "slider" : "select" === _0x4d0496 ? "select" : "ruleChainSelector" === _0x4d0496 ? "ruleChainSelector" : "table" === _0x4d0496 || "switchNode" === _0x4d0496 ? "table" : "map" === _0x4d0496 ? "map" : "array" === _0x4d0496 ? "array" : "struct" === _0x4d0496 || "object" === _0x4d0496 ? "struct" : /^(bool|boolean)$/i["test"](this["field"]["type"] || "") ? "bool" : /^(u?int|float|number)/i["test"](this["field"]["type"] || "") ? "number" : /^(struct|object)$/i["test"](this["field"]["type"] || "") && this["nestedFields"]["length"] ? "struct" : /^array$/i["test"](this["field"]["type"] || "") ? this["tableFields"]["length"] ? "table" : "array" : /^map$/i["test"](this["field"]["type"] || "") ? "map" : /^json$/i["test"](this["field"]["type"] || "") ? "json" : "input";
          },
          "numberValue": function () {
            var _0x284769 = _0x263c00;
            return "" === this["value"] || null == this["value"] ? void 0x0 : Number(this["value"]);
          },
          "stringValue": function () {
            var _0x152b8e = _0x263c00;
            return null == this["value"] ? "" : "string" == typeof this["value"] ? this["value"] : JSON["stringify"](this["value"], null, 0x2);
          },
          "objectValue": function () {
            var _0x3d1025 = _0x263c00;
            return this["value"] && "object" === Object(_0x43c675["a"])(this["value"]) && !Array["isArray"](this["value"]) ? this["value"] : {};
          },
          "arrayValue": function () {
            var _0x282e4d = _0x263c00;
            return Array["isArray"](this["value"]) ? this["value"] : [];
          },
          "toolsValue": function () {
            var _0x4a43d = _0x263c00;
            return Array["isArray"](this["value"]) ? this["value"] : [];
          },
          "nestedFields": function () {
            var _0x77ebe4 = _0x263c00;
            return Array["isArray"](this["field"]["fields"]) ? this["field"]["fields"] : [];
          },
          "tableFields": function () {
            var _0x4c907d = _0x263c00;
            return Array["isArray"](this["component"]["options"]) && "table" === this["component"]["type"] ? this["component"]["options"] : "switchNode" === this["component"]["type"] ? [{
              "name": "case",
              "type": "string",
              "label": "Case",
              "labelCn": "条件",
              "required": !0x0
            }, {
              "name": "then",
              "type": "string",
              "label": "Target node",
              "labelCn": "目标节点",
              "required": !0x0
            }] : this["nestedFields"];
          },
          "selectOptions": function () {
            var _0xb1ef57 = _0x263c00;
            return Array["isArray"](this["component"]["options"]) && this["component"]["options"]["length"] ? this["component"]["options"] : null === this["component"]["loadData"] ? this["nodeOptions"] : [];
          },
          "selectMode": function () {
            var _0x7b8787 = _0x263c00;
            return this["component"]["multiple"] ? this["component"]["allowCreate"] ? "tags" : "multiple" : this["component"]["allowCreate"] ? "combobox" : "default";
          },
          "selectValue": function () {
            var _0x791f35 = _0x263c00;
            return "tags" === this["selectMode"] || "multiple" === this["selectMode"] ? Array["isArray"](this["value"]) ? this["value"] : null == this["value"] || "" === this["value"] ? [] : [this["value"]] : this["value"];
          },
          "mapEntries": function () {
            var _0x49787c = _0x263c00;
            return Object["entries"](this["objectValue"])["map"](function (_0x2d1a05) {
              var _0x4746c4 = Object(_0x2e0032["a"])(_0x2d1a05, 0x2);
              return {
                "key": _0x4746c4[0x0],
                "value": _0x4746c4[0x1]
              };
            });
          },
          "isPassword": function () {
            var _0x8d0d62 = _0x263c00;
            return /password|secret|token|apiKey|certKey/i["test"](this["field"]["name"] || "");
          },
          "addText": function () {
            var _0x509975 = _0x263c00;
            return this["optionLabeler"] ? this["optionLabeler"]({
              "label": "添加",
              "value": "Add"
            }) : "添加";
          },
          "mapKeyText": function () {
            var _0x1c8f03 = _0x263c00;
            return this["optionLabeler"] ? this["optionLabeler"]({
              "label": "键",
              "value": "Key"
            }) : "键";
          },
          "mapValueText": function () {
            var _0x5d84bf = _0x263c00;
            return this["optionLabeler"] ? this["optionLabeler"]({
              "label": "值",
              "value": "Value"
            }) : "值";
          }
        },
        "methods": {
          "emitValue": function (_0xc061d0) {
            var _0x30c853 = _0x263c00;
            this["$emit"]("input", _0xc061d0), this["$emit"]("change", _0xc061d0);
          },
          "emitStructured": function (_0x4a863d) {
            var _0x29cddb = _0x263c00;
            if (null != _0x4a863d && "" !== _0x4a863d) try {
              this["emitValue"](JSON["parse"](_0x4a863d));
            } catch (_0x59440e) {
              this["emitValue"](_0x4a863d);
            } else this["emitValue"](Array["isArray"](this["value"]) ? [] : {});
          },
          "toolOptionValue": function (_0x5b8808) {
            var _0x5fcb9a = _0x263c00;
            return String(_0x5b8808 && (_0x5b8808["value"] || _0x5b8808["name"] || _0x5b8808["type"]) || "");
          },
          "toolOptionLabel": function (_0xd37a9a) {
            var _0x28f0db = _0x263c00;
            return _0xd37a9a && (_0xd37a9a["label"] || _0xd37a9a["name"] || _0xd37a9a["type"]) || "";
          },
          "addTool": function () {
            var _0x399095 = _0x263c00;
            this["emitValue"]([]["concat"](Object(_0x275925["a"])(this["toolsValue"]), [{
              "type": "builtin",
              "name": "",
              "targetId": "",
              "description": "",
              "parameters": "{}",
              "config": {}
            }]));
          },
          "removeTool": function (_0x3f94b1) {
            var _0xd4b99d = _0x263c00;
            this["emitValue"](this["toolsValue"]["filter"](function (_0x578f94, _0x41f218) {
              return _0x41f218 !== _0x3f94b1;
            }));
          },
          "setTool": function (_0x5e7c8e, _0x3b5eae, _0x475e5c) {
            var _0x33cecc = _0x263c00,
              _0xe0c6f6 = this["toolsValue"]["map"](function (_0xd98f59, _0xcf95ed) {
                return _0xcf95ed === _0x5e7c8e ? Object(_0x4dbd55["a"])(Object(_0x4dbd55["a"])({}, _0xd98f59), {}, Object(_0x54c4c1["a"])({}, _0x3b5eae, _0x475e5c)) : Object(_0x4dbd55["a"])({}, _0xd98f59);
              });
            "type" === _0x3b5eae && "builtin" === _0x475e5c && (_0xe0c6f6[_0x5e7c8e] = {
              "type": "builtin",
              "name": "",
              "targetId": "",
              "description": "",
              "parameters": "{}",
              "config": {}
            }), "type" === _0x3b5eae && "rulechain" === _0x475e5c && (_0xe0c6f6[_0x5e7c8e] = {
              "type": "rulechain",
              "name": "",
              "targetId": "",
              "description": "",
              "parameters": "{}",
              "config": {}
            }), this["emitValue"](_0xe0c6f6);
          },
          "setBuiltinTool": function (_0x5cdbde, _0x19dc20) {
            var _0x55fa0b = _0x263c00,
              _0x4a889c = this,
              _0x339a26 = this["toolOptions"]["find"](function (_0x37aef6) {
                var _0x79ad60 = _0x55fa0b;
                return _0x4a889c["toolOptionValue"](_0x37aef6) === _0x19dc20;
              }),
              _0x405a83 = {};
            (_0x339a26 && _0x339a26["fields"] || [])["forEach"](function (_0x3b6d2c) {
              var _0x2e93bf = _0x55fa0b;
              void 0x0 !== _0x3b6d2c["defaultValue"] && (_0x405a83[_0x3b6d2c["name"]] = _0x4a889c["cloneValue"](_0x3b6d2c["defaultValue"]));
            });
            var _0x3fc0ba = this["toolDescription"](_0x339a26);
            this["emitValue"](this["toolsValue"]["map"](function (_0x57af8a, _0x362382) {
              var _0x4b9cb8 = _0x55fa0b;
              return _0x362382 === _0x5cdbde ? Object(_0x4dbd55["a"])(Object(_0x4dbd55["a"])({}, _0x57af8a), {}, {
                "type": "builtin",
                "name": _0x19dc20 || "",
                "targetId": _0x19dc20 || "",
                "description": _0x3fc0ba,
                "parameters": _0x4a889c["toolParameters"](_0x339a26),
                "config": _0x405a83
              }) : Object(_0x4dbd55["a"])({}, _0x57af8a);
            }));
          },
          "setRuleChainToolTarget": function (_0x23b09c, _0x29ea13) {
            var _0x291ac6 = _0x263c00,
              _0x467594 = this["ruleChainOptions"]["find"](function (_0x4db1f4) {
                return _0x4db1f4["value"] === _0x29ea13;
              });
            this["emitValue"](this["toolsValue"]["map"](function (_0xc941ac, _0x517b6b) {
              var _0xb52a = _0x291ac6;
              return _0x517b6b === _0x23b09c ? Object(_0x4dbd55["a"])(Object(_0x4dbd55["a"])({}, _0xc941ac), {}, {
                "type": "rulechain",
                "targetId": _0x29ea13 || "",
                "name": _0x467594 ? _0x467594["label"] : _0xc941ac["name"] || "",
                "description": _0x467594 && _0x467594["description"] || _0xc941ac["description"] || "",
                "parameters": _0x467594 && _0x467594["parameters"] || _0xc941ac["parameters"] || "{}"
              }) : Object(_0x4dbd55["a"])({}, _0xc941ac);
            }));
          },
          "toolDescription": function (_0x2410dd) {
            var _0x554c5a = _0x263c00;
            return _0x2410dd && _0x2410dd["desc"] ? String(_0x2410dd["desc"])["replace"](/<[^>]+>/g, "")["trim"]() : "";
          },
          "toolParameters": function (_0x582eab) {
            var _0xa1ec7 = _0x263c00,
              _0x2d2623 = _0x582eab && (_0x582eab["paramsOneOf"] || _0x582eab["params_one_of"]);
            try {
              return JSON["stringify"](_0x2d2623 || {}, null, 0x2);
            } catch (_0x42f499) {
              return "{}";
            }
          },
          "toolFields": function (_0x4549fc) {
            var _0x5c59cc = _0x263c00,
              _0x279909 = this;
            if (!_0x4549fc || "builtin" !== _0x4549fc["type"] || !_0x4549fc["name"]) return [];
            var _0x12d682 = this["toolOptions"]["find"](function (_0x761507) {
              var _0x1b2fad = _0x5c59cc;
              return _0x279909["toolOptionValue"](_0x761507) === _0x4549fc["name"];
            });
            return _0x12d682 && Array["isArray"](_0x12d682["fields"]) ? _0x12d682["fields"] : [];
          },
          "setToolConfigField": function (_0x4ec70d, _0x454125, _0x564dc4) {
            var _0x2422df = _0x263c00;
            this["emitValue"](this["toolsValue"]["map"](function (_0x4f8e42, _0x260175) {
              var _0x1ba14a = _0x2422df;
              return _0x260175 === _0x4ec70d ? Object(_0x4dbd55["a"])(Object(_0x4dbd55["a"])({}, _0x4f8e42), {}, {
                "config": Object(_0x4dbd55["a"])(Object(_0x4dbd55["a"])({}, _0x4f8e42["config"] || {}), {}, Object(_0x54c4c1["a"])({}, _0x454125, _0x564dc4))
              }) : Object(_0x4dbd55["a"])({}, _0x4f8e42);
            }));
          },
          "cloneValue": function (_0x2c05c6) {
            var _0x2feb69 = _0x263c00;
            if (null == _0x2c05c6 || "object" !== Object(_0x43c675["a"])(_0x2c05c6)) return _0x2c05c6;
            try {
              return JSON["parse"](JSON["stringify"](_0x2c05c6));
            } catch (_0x155ae1) {
              return _0x2c05c6;
            }
          },
          "isRequired": function (_0x9eb3f0) {
            var _0x5eb20f = _0x263c00;
            return Boolean(_0x9eb3f0 && (_0x9eb3f0["required"] || (_0x9eb3f0["rules"] || [])["some"](function (_0x12f698) {
              return _0x12f698 && _0x12f698["required"];
            })));
          },
          "handleSelect": function (_0x24bdbb) {
            var _0x17a89c = _0x263c00;
            if ("tags" !== this["selectMode"] || this["component"]["multiple"]) this["emitValue"](_0x24bdbb);else {
              var _0x33ecb8 = Array["isArray"](_0x24bdbb) ? _0x24bdbb : [_0x24bdbb];
              this["emitValue"](_0x33ecb8[_0x33ecb8["length"] - 0x1] || "");
            }
          },
          "labelText": function (_0xdc2432) {
            var _0x5c790f = _0x263c00;
            return this["labeler"] ? this["labeler"](_0xdc2432, "label") : _0xdc2432["label"] || _0xdc2432["name"];
          },
          "descText": function (_0x340121) {
            var _0x23079c = _0x263c00;
            return this["labeler"] ? this["labeler"](_0x340121, "desc") : _0x340121["desc"] || "";
          },
          "optionText": function (_0x4dbfa9) {
            var _0x51ab89 = _0x263c00;
            return this["optionLabeler"] ? this["optionLabeler"](_0x4dbfa9, this["field"]) : null == _0x4dbfa9["label"] ? _0x4dbfa9["value"] : _0x4dbfa9["label"];
          },
          "setObjectField": function (_0x3a13d1, _0x4da820) {
            var _0x37fdd5 = _0x263c00;
            this["emitValue"](Object(_0x4dbd55["a"])(Object(_0x4dbd55["a"])({}, this["objectValue"]), {}, Object(_0x54c4c1["a"])({}, _0x3a13d1, _0x4da820)));
          },
          "defaultFor": function (_0x26e088) {
            var _0xe29b9f = _0x263c00;
            return void 0x0 !== _0x26e088["defaultValue"] && null !== _0x26e088["defaultValue"] ? JSON["parse"](JSON["stringify"](_0x26e088["defaultValue"])) : !/^(bool|boolean)$/i["test"](_0x26e088["type"] || "") && (/^(u?int|float|number)/i["test"](_0x26e088["type"] || "") ? 0x0 : /^array$/i["test"](_0x26e088["type"] || "") ? [] : /^(map|struct|object)$/i["test"](_0x26e088["type"] || "") ? {} : "");
          },
          "addArrayRow": function () {
            var _0x5d440d = _0x263c00,
              _0x3b8132 = this,
              _0x2f4567 = {};
            this["tableFields"]["forEach"](function (_0xe2c7bc) {
              var _0x153274 = _0x5d440d;
              _0x2f4567[_0xe2c7bc["name"]] = _0x3b8132["defaultFor"](_0xe2c7bc);
            }), this["emitValue"]([]["concat"](Object(_0x275925["a"])(this["arrayValue"]), [_0x2f4567]));
          },
          "removeArrayRow": function (_0x18c835) {
            var _0x2c8515 = _0x263c00;
            this["emitValue"](this["arrayValue"]["filter"](function (_0x1bc07f, _0x1f736d) {
              return _0x1f736d !== _0x18c835;
            }));
          },
          "setTableCell": function (_0x3024d6, _0x2dbb11, _0x434829) {
            var _0x12842c = _0x263c00,
              _0x229d0b = this["arrayValue"]["map"](function (_0x1f8091, _0x1b0fdb) {
                return _0x1b0fdb === _0x3024d6 ? Object(_0x4dbd55["a"])(Object(_0x4dbd55["a"])({}, _0x1f8091 || {}), {}, Object(_0x54c4c1["a"])({}, _0x2dbb11, _0x434829)) : _0x1f8091;
              });
            this["emitValue"](_0x229d0b);
          },
          "setMapEntry": function (_0x36006d, _0x266b04, _0x4aadf5) {
            var _0x506595 = _0x263c00,
              _0x2213c2 = this["mapEntries"]["map"](function (_0x1d4d41) {
                return Object(_0x4dbd55["a"])({}, _0x1d4d41);
              });
            _0x2213c2[_0x36006d][_0x266b04] = _0x4aadf5;
            var _0x4f8617 = {};
            _0x2213c2["forEach"](function (_0xcb623c) {
              var _0x576fc4 = _0x506595;
              _0xcb623c["key"] && (_0x4f8617[_0xcb623c["key"]] = _0xcb623c["value"]);
            }), this["emitValue"](_0x4f8617);
          },
          "addMapEntry": function () {
            var _0x3b466d = _0x263c00;
            for (var _0x1ea522 = Object(_0x4dbd55["a"])({}, this["objectValue"]), _0x32ee33 = "key", _0x12b65a = 0x1; Object["prototype"]["hasOwnProperty"]["call"](_0x1ea522, _0x32ee33);) _0x32ee33 = "key"["concat"](_0x12b65a++);
            _0x1ea522[_0x32ee33] = "", this["emitValue"](_0x1ea522);
          },
          "removeMapEntry": function (_0x306307) {
            var _0xe9be8 = _0x263c00,
              _0xf8fcea = {};
            this["mapEntries"]["forEach"](function (_0x312bf1, _0x1d2b6a) {
              var _0x4d1fbe = _0xe9be8;
              _0x1d2b6a !== _0x306307 && (_0xf8fcea[_0x312bf1["key"]] = _0x312bf1["value"]);
            }), this["emitValue"](_0xf8fcea);
          }
        }
      }),
      _0x459805 = (_0x45bbdb("7d80"), _0x45bbdb("2877")),
      _0x45b189 = {
        "name": "FlowManager",
        "components": {
          "FlowFieldEditor": Object(_0x459805["a"])(_0x1632f9, function () {
            var _0x4b41ab = _0x263c00,
              _0x3716b1 = this,
              _0x34ab9d = _0x3716b1["_self"]["_c"];
            return _0x34ab9d("div", {
              "staticClass": "flow-field-editor",
              "class": "editor-"["concat"](_0x3716b1["editorType"])
            }, ["bool" === _0x3716b1["editorType"] ? _0x34ab9d("a-switch", {
              "attrs": {
                "checked": Boolean(_0x3716b1["value"]),
                "disabled": _0x3716b1["field"]["disabled"]
              },
              "on": {
                "change": _0x3716b1["emitValue"]
              }
            }) : "slider" === _0x3716b1["editorType"] ? _0x34ab9d("div", {
              "staticClass": "slider-editor"
            }, [_0x34ab9d("a-slider", {
              "attrs": {
                "value": _0x3716b1["numberValue"],
                "min": _0x3716b1["component"]["min"],
                "max": _0x3716b1["component"]["max"],
                "step": _0x3716b1["component"]["step"],
                "disabled": _0x3716b1["field"]["disabled"]
              },
              "on": {
                "change": _0x3716b1["emitValue"]
              }
            }), !0x1 !== _0x3716b1["component"]["showInput"] ? _0x34ab9d("a-input-number", {
              "attrs": {
                "value": _0x3716b1["numberValue"],
                "min": _0x3716b1["component"]["min"],
                "max": _0x3716b1["component"]["max"],
                "step": _0x3716b1["component"]["step"],
                "disabled": _0x3716b1["field"]["disabled"]
              },
              "on": {
                "change": _0x3716b1["emitValue"]
              }
            }) : _0x3716b1["_e"]()], 0x1) : "number" === _0x3716b1["editorType"] ? _0x34ab9d("a-input-number", {
              "staticStyle": {
                "width": "100%"
              },
              "attrs": {
                "value": _0x3716b1["numberValue"],
                "min": _0x3716b1["component"]["min"],
                "max": _0x3716b1["component"]["max"],
                "step": _0x3716b1["component"]["step"],
                "disabled": _0x3716b1["field"]["disabled"]
              },
              "on": {
                "change": _0x3716b1["emitValue"]
              }
            }) : "select" === _0x3716b1["editorType"] ? _0x34ab9d("a-select", {
              "staticStyle": {
                "width": "100%"
              },
              "attrs": {
                "value": _0x3716b1["selectValue"],
                "mode": _0x3716b1["selectMode"],
                "show-search": !0x1 !== _0x3716b1["component"]["filterable"],
                "allow-clear": !0x1 !== _0x3716b1["component"]["clearable"] && !_0x3716b1["field"]["required"],
                "disabled": _0x3716b1["field"]["disabled"],
                "placeholder": _0x3716b1["component"]["placeholder"] || _0x3716b1["field"]["label"],
                "option-filter-prop": "children"
              },
              "on": {
                "change": _0x3716b1["handleSelect"]
              }
            }, _0x3716b1["_l"](_0x3716b1["selectOptions"], function (_0x15db76) {
              var _0x2452a9 = _0x4b41ab;
              return _0x34ab9d("a-select-option", {
                "key": String(_0x15db76["value"]),
                "attrs": {
                  "value": _0x15db76["value"]
                }
              }, [_0x3716b1["_v"](" " + _0x3716b1["_s"](_0x3716b1["optionText"](_0x15db76)) + " ")]);
            }), 0x1) : "ruleChainSelector" === _0x3716b1["editorType"] ? _0x34ab9d("a-select", {
              "staticStyle": {
                "width": "100%"
              },
              "attrs": {
                "value": _0x3716b1["value"],
                "show-search": "",
                "allow-clear": "",
                "option-filter-prop": "children",
                "disabled": _0x3716b1["field"]["disabled"]
              },
              "on": {
                "change": _0x3716b1["emitValue"]
              }
            }, _0x3716b1["_l"](_0x3716b1["ruleChainOptions"], function (_0x118035) {
              var _0xde86ce = _0x4b41ab;
              return _0x34ab9d("a-select-option", {
                "key": _0x118035["value"],
                "attrs": {
                  "value": _0x118035["value"]
                }
              }, [_0x3716b1["_v"](" " + _0x3716b1["_s"](_0x118035["label"]) + " ")]);
            }), 0x1) : "textarea" === _0x3716b1["editorType"] || "code" === _0x3716b1["editorType"] || "json" === _0x3716b1["editorType"] ? _0x34ab9d("a-textarea", {
              "class": {
                "code-editor": "code" === _0x3716b1["editorType"] || "json" === _0x3716b1["editorType"]
              },
              "attrs": {
                "value": _0x3716b1["stringValue"],
                "rows": _0x3716b1["component"]["rows"] || ("code" === _0x3716b1["editorType"] || "json" === _0x3716b1["editorType"] ? 0x8 : 0x4),
                "placeholder": _0x3716b1["component"]["placeholder"],
                "disabled": _0x3716b1["field"]["disabled"]
              },
              "on": {
                "change": function (_0x170720) {
                  var _0x24cd76 = _0x4b41ab;
                  "json" === _0x3716b1["editorType"] || "json-editor" === _0x3716b1["component"]["type"] || "tools" === _0x3716b1["component"]["type"] || "subAgents" === _0x3716b1["component"]["type"] ? _0x3716b1["emitStructured"](_0x170720["target"]["value"]) : _0x3716b1["emitValue"](_0x170720["target"]["value"]);
                }
              }
            }) : "struct" === _0x3716b1["editorType"] ? _0x34ab9d("div", {
              "staticClass": "nested-editor"
            }, _0x3716b1["_l"](_0x3716b1["nestedFields"], function (_0x23ef5c) {
              var _0x9c3ecf = _0x4b41ab;
              return _0x34ab9d("div", {
                "key": _0x23ef5c["name"],
                "staticClass": "nested-field"
              }, [_0x34ab9d("label", [_0x3716b1["_v"](_0x3716b1["_s"](_0x3716b1["labelText"](_0x23ef5c))), _0x3716b1["isRequired"](_0x23ef5c) ? _0x34ab9d("span", {
                "staticClass": "required"
              }, [_0x3716b1["_v"](" *")]) : _0x3716b1["_e"]()]), _0x34ab9d("flow-field-editor", {
                "attrs": {
                  "field": _0x23ef5c,
                  "value": _0x3716b1["objectValue"][_0x23ef5c["name"]],
                  "labeler": _0x3716b1["labeler"],
                  "option-labeler": _0x3716b1["optionLabeler"],
                  "rule-chain-options": _0x3716b1["ruleChainOptions"],
                  "node-options": _0x3716b1["nodeOptions"],
                  "tool-options": _0x3716b1["toolOptions"]
                },
                "on": {
                  "input": function (_0x24f684) {
                    var _0x174c66 = _0x9c3ecf;
                    return _0x3716b1["setObjectField"](_0x23ef5c["name"], _0x24f684);
                  }
                }
              }), _0x3716b1["descText"](_0x23ef5c) ? _0x34ab9d("small", [_0x3716b1["_v"](_0x3716b1["_s"](_0x3716b1["descText"](_0x23ef5c)))]) : _0x3716b1["_e"]()], 0x1);
            }), 0x0) : "tools" === _0x3716b1["editorType"] ? _0x34ab9d("div", {
              "staticClass": "tools-editor"
            }, [_0x3716b1["_l"](_0x3716b1["toolsValue"], function (_0x4c5ef5, _0x34bdf2) {
              var _0x49f390 = _0x4b41ab;
              return _0x34ab9d("div", {
                "key": _0x34bdf2,
                "staticClass": "tool-row-card"
              }, [_0x34ab9d("div", {
                "staticClass": "tool-row-head"
              }, [_0x34ab9d("a-select", {
                "staticStyle": {
                  "width": "110px"
                },
                "attrs": {
                  "value": _0x4c5ef5["type"] || "builtin"
                },
                "on": {
                  "change": function (_0x5bf3f0) {
                    var _0x572489 = _0x49f390;
                    return _0x3716b1["setTool"](_0x34bdf2, "type", _0x5bf3f0);
                  }
                }
              }, [_0x34ab9d("a-select-option", {
                "attrs": {
                  "value": "builtin"
                }
              }, [_0x3716b1["_v"](_0x3716b1["_s"](_0x3716b1["$t"]("FlowManager.toolBuiltin")))]), _0x34ab9d("a-select-option", {
                "attrs": {
                  "value": "rulechain"
                }
              }, [_0x3716b1["_v"](_0x3716b1["_s"](_0x3716b1["$t"]("FlowManager.toolRuleChain")))])], 0x1), "builtin" === (_0x4c5ef5["type"] || "builtin") ? _0x34ab9d("a-select", {
                "staticStyle": {
                  "flex": "1"
                },
                "attrs": {
                  "value": _0x4c5ef5["name"],
                  "show-search": "",
                  "allow-clear": "",
                  "option-filter-prop": "children"
                },
                "on": {
                  "change": function (_0x5f0026) {
                    var _0x3c1fd4 = _0x49f390;
                    return _0x3716b1["setBuiltinTool"](_0x34bdf2, _0x5f0026);
                  }
                }
              }, _0x3716b1["_l"](_0x3716b1["toolOptions"], function (_0x4293b2) {
                var _0x2bf0b7 = _0x49f390;
                return _0x34ab9d("a-select-option", {
                  "key": _0x3716b1["toolOptionValue"](_0x4293b2),
                  "attrs": {
                    "value": _0x3716b1["toolOptionValue"](_0x4293b2)
                  }
                }, [_0x3716b1["_v"](_0x3716b1["_s"](_0x3716b1["toolOptionLabel"](_0x4293b2)))]);
              }), 0x1) : _0x34ab9d("a-select", {
                "staticStyle": {
                  "flex": "1"
                },
                "attrs": {
                  "value": _0x4c5ef5["targetId"],
                  "show-search": "",
                  "allow-clear": "",
                  "option-filter-prop": "children"
                },
                "on": {
                  "change": function (_0x34c183) {
                    return _0x3716b1["setRuleChainToolTarget"](_0x34bdf2, _0x34c183);
                  }
                }
              }, _0x3716b1["_l"](_0x3716b1["ruleChainOptions"], function (_0x441412) {
                var _0x163a30 = _0x49f390;
                return _0x34ab9d("a-select-option", {
                  "key": _0x441412["value"],
                  "attrs": {
                    "value": _0x441412["value"]
                  }
                }, [_0x3716b1["_v"](_0x3716b1["_s"](_0x441412["label"]))]);
              }), 0x1), _0x34ab9d("a-button", {
                "attrs": {
                  "icon": "delete"
                },
                "on": {
                  "click": function (_0x5be4a3) {
                    var _0x25594a = _0x49f390;
                    return _0x3716b1["removeTool"](_0x34bdf2);
                  }
                }
              })], 0x1), _0x34ab9d("div", {
                "staticClass": "tool-detail-fields"
              }, [_0x34ab9d("label", [_0x3716b1["_v"](_0x3716b1["_s"](_0x3716b1["$t"]("FlowManager.toolName")))]), _0x34ab9d("a-input", {
                "attrs": {
                  "value": _0x4c5ef5["name"],
                  "disabled": "builtin" === (_0x4c5ef5["type"] || "builtin")
                },
                "on": {
                  "change": function (_0x3900d6) {
                    var _0x2de736 = _0x49f390;
                    return _0x3716b1["setTool"](_0x34bdf2, "name", _0x3900d6["target"]["value"]);
                  }
                }
              }), _0x34ab9d("label", [_0x3716b1["_v"](_0x3716b1["_s"](_0x3716b1["$t"]("FlowManager.description")))]), _0x34ab9d("a-textarea", {
                "attrs": {
                  "value": _0x4c5ef5["description"],
                  "rows": 0x2
                },
                "on": {
                  "change": function (_0x22cb5f) {
                    var _0x2d9488 = _0x49f390;
                    return _0x3716b1["setTool"](_0x34bdf2, "description", _0x22cb5f["target"]["value"]);
                  }
                }
              }), "builtin" !== (_0x4c5ef5["type"] || "builtin") ? [_0x34ab9d("label", [_0x3716b1["_v"](_0x3716b1["_s"](_0x3716b1["$t"]("FlowManager.toolParameters")))]), _0x34ab9d("a-textarea", {
                "staticClass": "code-editor",
                "attrs": {
                  "value": _0x4c5ef5["parameters"] || "{}",
                  "rows": 0x5
                },
                "on": {
                  "change": function (_0x5719d4) {
                    var _0xe9af25 = _0x49f390;
                    return _0x3716b1["setTool"](_0x34bdf2, "parameters", _0x5719d4["target"]["value"]);
                  }
                }
              })] : _0x3716b1["_e"](), _0x3716b1["toolFields"](_0x4c5ef5)["length"] ? [_0x34ab9d("label", [_0x3716b1["_v"](_0x3716b1["_s"](_0x3716b1["$t"]("FlowManager.toolConfiguration")))]), _0x34ab9d("div", {
                "staticClass": "nested-editor"
              }, _0x3716b1["_l"](_0x3716b1["toolFields"](_0x4c5ef5), function (_0x593fee) {
                var _0x4cb08e = _0x49f390;
                return _0x34ab9d("div", {
                  "key": _0x593fee["name"],
                  "staticClass": "nested-field"
                }, [_0x34ab9d("label", [_0x3716b1["_v"](_0x3716b1["_s"](_0x3716b1["labelText"](_0x593fee))), _0x3716b1["isRequired"](_0x593fee) ? _0x34ab9d("span", {
                  "staticClass": "required"
                }, [_0x3716b1["_v"](" *")]) : _0x3716b1["_e"]()]), _0x34ab9d("flow-field-editor", {
                  "attrs": {
                    "field": _0x593fee,
                    "value": (_0x4c5ef5["config"] || {})[_0x593fee["name"]],
                    "labeler": _0x3716b1["labeler"],
                    "option-labeler": _0x3716b1["optionLabeler"],
                    "rule-chain-options": _0x3716b1["ruleChainOptions"],
                    "node-options": _0x3716b1["nodeOptions"],
                    "tool-options": _0x3716b1["toolOptions"]
                  },
                  "on": {
                    "input": function (_0x28625c) {
                      var _0x27739d = _0x4cb08e;
                      return _0x3716b1["setToolConfigField"](_0x34bdf2, _0x593fee["name"], _0x28625c);
                    }
                  }
                }), _0x3716b1["descText"](_0x593fee) ? _0x34ab9d("small", [_0x3716b1["_v"](_0x3716b1["_s"](_0x3716b1["descText"](_0x593fee)))]) : _0x3716b1["_e"]()], 0x1);
              }), 0x0)] : _0x3716b1["_e"]()], 0x2)]);
            }), _0x34ab9d("a-button", {
              "attrs": {
                "block": "",
                "icon": "plus"
              },
              "on": {
                "click": _0x3716b1["addTool"]
              }
            }, [_0x3716b1["_v"](_0x3716b1["_s"](_0x3716b1["addText"]))])], 0x2) : "table" === _0x3716b1["editorType"] ? _0x34ab9d("div", {
              "staticClass": "table-editor"
            }, [_0x3716b1["_l"](_0x3716b1["arrayValue"], function (_0x19f1da, _0x4a849a) {
              var _0x21bebd = _0x4b41ab;
              return _0x34ab9d("div", {
                "key": _0x4a849a,
                "staticClass": "table-row-card"
              }, [_0x34ab9d("div", {
                "staticClass": "table-row-head"
              }, [_0x34ab9d("span", [_0x3716b1["_v"](_0x3716b1["_s"](_0x4a849a + 0x1))]), _0x34ab9d("a-button", {
                "staticClass": "remove-row",
                "attrs": {
                  "type": "link",
                  "icon": "delete"
                },
                "on": {
                  "click": function (_0x2d1c6d) {
                    var _0x42b209 = _0x21bebd;
                    return _0x3716b1["removeArrayRow"](_0x4a849a);
                  }
                }
              })], 0x1), _0x3716b1["_l"](_0x3716b1["tableFields"], function (_0x95ddaa) {
                var _0x3287b8 = _0x21bebd;
                return _0x34ab9d("div", {
                  "key": _0x95ddaa["name"],
                  "staticClass": "nested-field"
                }, [_0x34ab9d("label", [_0x3716b1["_v"](_0x3716b1["_s"](_0x3716b1["labelText"](_0x95ddaa))), _0x3716b1["isRequired"](_0x95ddaa) ? _0x34ab9d("span", {
                  "staticClass": "required"
                }, [_0x3716b1["_v"](" *")]) : _0x3716b1["_e"]()]), _0x34ab9d("flow-field-editor", {
                  "attrs": {
                    "field": _0x95ddaa,
                    "value": _0x19f1da && _0x19f1da[_0x95ddaa["name"]],
                    "labeler": _0x3716b1["labeler"],
                    "option-labeler": _0x3716b1["optionLabeler"],
                    "rule-chain-options": _0x3716b1["ruleChainOptions"],
                    "node-options": _0x3716b1["nodeOptions"],
                    "tool-options": _0x3716b1["toolOptions"]
                  },
                  "on": {
                    "input": function (_0x440bbc) {
                      var _0x32538d = _0x3287b8;
                      return _0x3716b1["setTableCell"](_0x4a849a, _0x95ddaa["name"], _0x440bbc);
                    }
                  }
                }), _0x3716b1["descText"](_0x95ddaa) ? _0x34ab9d("small", [_0x3716b1["_v"](_0x3716b1["_s"](_0x3716b1["descText"](_0x95ddaa)))]) : _0x3716b1["_e"]()], 0x1);
              })], 0x2);
            }), _0x34ab9d("a-button", {
              "attrs": {
                "block": "",
                "icon": "plus"
              },
              "on": {
                "click": _0x3716b1["addArrayRow"]
              }
            }, [_0x3716b1["_v"](_0x3716b1["_s"](_0x3716b1["addText"]))])], 0x2) : "array" === _0x3716b1["editorType"] ? _0x34ab9d("a-select", {
              "staticStyle": {
                "width": "100%"
              },
              "attrs": {
                "value": _0x3716b1["arrayValue"],
                "mode": "tags",
                "disabled": _0x3716b1["field"]["disabled"]
              },
              "on": {
                "change": _0x3716b1["emitValue"]
              }
            }) : "map" === _0x3716b1["editorType"] ? _0x34ab9d("div", {
              "staticClass": "map-editor"
            }, [_0x3716b1["_l"](_0x3716b1["mapEntries"], function (_0x5aaf10, _0x5198f3) {
              var _0x4a4ace = _0x4b41ab;
              return _0x34ab9d("div", {
                "key": ""["concat"](_0x5aaf10["key"], "-")["concat"](_0x5198f3),
                "staticClass": "map-row"
              }, [_0x34ab9d("a-input", {
                "attrs": {
                  "value": _0x5aaf10["key"],
                  "placeholder": _0x3716b1["mapKeyText"]
                },
                "on": {
                  "change": function (_0x12f6d6) {
                    var _0x5e3caa = _0x4a4ace;
                    return _0x3716b1["setMapEntry"](_0x5198f3, "key", _0x12f6d6["target"]["value"]);
                  }
                }
              }), _0x34ab9d("a-input", {
                "attrs": {
                  "value": _0x5aaf10["value"],
                  "placeholder": _0x3716b1["mapValueText"]
                },
                "on": {
                  "change": function (_0x53f1db) {
                    var _0x5a532e = _0x4a4ace;
                    return _0x3716b1["setMapEntry"](_0x5198f3, "value", _0x53f1db["target"]["value"]);
                  }
                }
              }), _0x34ab9d("a-button", {
                "attrs": {
                  "icon": "delete"
                },
                "on": {
                  "click": function (_0x4197c7) {
                    var _0x5d8648 = _0x4a4ace;
                    return _0x3716b1["removeMapEntry"](_0x5198f3);
                  }
                }
              })], 0x1);
            }), _0x34ab9d("a-button", {
              "attrs": {
                "block": "",
                "icon": "plus"
              },
              "on": {
                "click": _0x3716b1["addMapEntry"]
              }
            }, [_0x3716b1["_v"](_0x3716b1["_s"](_0x3716b1["addText"]))])], 0x2) : _0x34ab9d("a-input", {
              "attrs": {
                "value": _0x3716b1["stringValue"],
                "type": _0x3716b1["isPassword"] ? "password" : "text",
                "placeholder": _0x3716b1["component"]["placeholder"],
                "disabled": _0x3716b1["field"]["disabled"]
              },
              "on": {
                "change": function (_0x2e9f64) {
                  var _0xab13b0 = _0x4b41ab;
                  return _0x3716b1["emitValue"](_0x2e9f64["target"]["value"]);
                }
              }
            })], 0x1);
          }, [], !0x1, null, "a08f70ee", null)["exports"]
        },
        "data": function () {
          var _0x2a2b57 = _0x263c00;
          return {
            "graph": null,
            "flows": [],
            "components": [],
            "current": null,
            "selectedNode": null,
            "selectedEdge": null,
            "draggingComponent": null,
            "editorVisible": this["$route"] && "FlowDesigner" === this["$route"]["name"],
            "nodeForm": {},
            "loading": !0x1,
            "saving": !0x1,
            "paletteSearch": "",
            "paletteCollapsed": !0x1,
            "selectedCategory": "ism",
            "flowDrawer": !0x1,
            "propertiesVisible": !0x1,
            "debugVisible": !0x1,
            "debugging": !0x1,
            "debugStatus": "",
            "debugEvents": [],
            "debugResponse": null,
            "debugTrace": "debug-"["concat"](Date["now"]()),
            "debugInputLoading": !0x1,
            "debugInputs": [],
            "debugInputKey": "",
            "debugPlaybackSteps": [],
            "debugPlaybackIndex": -0x1,
            "debugPlaybackState": "idle",
            "debugPlaybackTimer": null,
            "debugPlaybackActiveEdges": [],
            "nodeActionStyle": {
              "visibility": "hidden"
            },
            "nodeExecuting": !0x1,
            "nodeExecutionMode": "",
            "quickEditVisible": !0x1,
            "quickEditing": !0x1,
            "quickEditForm": {},
            "endpointRouterVisible": !0x1,
            "endpointRouterEditing": !0x1,
            "endpointRouterIndex": -0x1,
            "endpointRouterForm": {
              "id": "",
              "params": [],
              "from": {
                "path": "",
                "configuration": {},
                "processors": []
              },
              "to": {
                "path": "",
                "configuration": {},
                "processors": [],
                "wait": !0x1
              }
            },
            "devicePointVisible": !0x1,
            "deviceCatalogLoading": !0x1,
            "outputDeviceTree": [],
            "outputDataPoints": [],
            "devicePointForm": {
              "deviceUuid": "",
              "dataUuid": "",
              "dataUuids": [],
              "deviceName": "",
              "dataName": "",
              "unit": "",
              "dataPoints": []
            }
          };
        },
        "computed": {
          "standaloneDesigner": function () {
            var _0x9fffca = _0x263c00;
            return this["$route"] && "FlowDesigner" === this["$route"]["name"];
          },
          "debugDrawerWidth": function () {
            var _0xf00a8a = _0x263c00;
            return "undefined" != typeof window && window["innerWidth"] < 0x44c ? "96%" : 0x398;
          },
          "debugPlaybackLabel": function () {
            var _0xb3ae6e = _0x263c00,
              _0x1111ca = this["debugPlaybackSteps"][this["debugPlaybackIndex"]];
            if (!_0x1111ca) return this["$t"]("FlowManager.playbackReady");
            var _0x1e3268 = this["debugNodeName"](_0x1111ca["nodeId"]);
            return "completed" === this["debugPlaybackState"] ? this["$t"]("FlowManager.playbackCompleted") : "route" === _0x1111ca["type"] && _0x1111ca["relation"] ? ""["concat"](_0x1e3268, " · ")["concat"](this["relationText"](_0x1111ca["relation"], _0x1111ca["nodeId"])) : this["$t"]("FlowManager.playbackAtNode", {
              "node": _0x1e3268
            });
          },
          "debugResponseText": function () {
            var _0x53b8bb = _0x263c00;
            return this["debugResponse"] ? this["formatDebugValue"](this["debugResponse"]) : "";
          },
          "debugSelectedInput": function () {
            var _0x12aea8 = _0x263c00,
              _0x27b376 = this;
            return this["debugInputs"]["find"](function (_0x3580a4) {
              var _0x5cbf48 = _0x12aea8;
              return _0x3580a4["key"] === _0x27b376["debugInputKey"];
            }) || null;
          },
          "debugSelectedPayload": function () {
            var _0x229ac9 = _0x263c00,
              _0x1139d0 = this["debugSelectedInput"];
            return _0x1139d0 && _0x1139d0["available"] ? _0x1139d0["eventPayload"] ? _0x1139d0["eventPayload"] : {
              "deviceUuid": _0x1139d0["deviceUuid"],
              "deviceName": _0x1139d0["deviceName"] || "",
              "dataUuid": _0x1139d0["dataUuid"],
              "dataName": _0x1139d0["dataName"] || "",
              "value": _0x1139d0["value"]
            } : null;
          },
          "debugSelectedPreview": function () {
            var _0x3ba821 = _0x263c00,
              _0x2333b6 = this["debugSelectedInput"];
            return _0x2333b6 ? ["historyData", "historyAlarm"]["includes"](_0x2333b6["sourceType"]) ? {
              "sourceNodeId": _0x2333b6["nodeId"],
              "configuration": _0x2333b6["queryConfiguration"]
            } : this["debugSelectedPayload"] : null;
          },
          "debugTraceGroups": function () {
            var _0x4d544e = _0x263c00,
              _0x12e462 = [];
            return (this["debugEvents"] || [])["forEach"](function (_0x13d2dd) {
              var _0x156796 = _0x4d544e,
                _0x21fbb6 = String(_0x13d2dd["flowType"] || "")["toUpperCase"]();
              if ("IN" !== _0x21fbb6) {
                for (var _0x398998 = null, _0x1b079f = _0x12e462["length"] - 0x1; _0x1b079f >= 0x0; _0x1b079f -= 0x1) if (_0x12e462[_0x1b079f]["nodeId"] === _0x13d2dd["nodeId"] && !_0x12e462[_0x1b079f]["output"]) {
                  _0x398998 = _0x12e462[_0x1b079f];
                  break;
                }
                _0x398998 || (_0x398998 = {
                  "nodeId": _0x13d2dd["nodeId"],
                  "input": null,
                  "output": null,
                  "logs": [],
                  "relation": "",
                  "error": ""
                }, _0x12e462["push"](_0x398998)), "OUT" === _0x21fbb6 ? (_0x398998["output"] = _0x13d2dd, _0x398998["relation"] = _0x13d2dd["relation"] || "") : _0x398998["logs"]["push"](_0x13d2dd), _0x13d2dd["error"] && (_0x398998["error"] = _0x13d2dd["error"]);
              } else _0x12e462["push"]({
                "nodeId": _0x13d2dd["nodeId"],
                "input": _0x13d2dd,
                "output": null,
                "logs": [],
                "relation": "",
                "error": _0x13d2dd["error"] || ""
              });
            }), _0x12e462;
          },
          "deviceDataBindingNode": function () {
            var _0x26da93 = _0x263c00;
            return ["ism/deviceInput", "ism/deviceOutput", "ism/realtimeAlarm", "ism/historyData", "ism/historyAlarm", "ism/writeAndConfirm", "ism/deviceStatusInput", "ism/staleDetector", "ism/derivedDataOutput", "ism/alarmAction", "ism/historyStats"]["includes"](this["nodeForm"]["type"]);
          },
          "deviceDataMultiSelect": function () {
            var _0x13b8f2 = _0x263c00;
            return ["ism/deviceInput", "ism/realtimeAlarm", "ism/historyData", "ism/historyAlarm", "ism/staleDetector", "ism/historyStats"]["includes"](this["nodeForm"]["type"]);
          },
          "deviceOnlyBindingNode": function () {
            var _0x4abde6 = _0x263c00;
            return "ism/deviceStatusInput" === this["nodeForm"]["type"];
          },
          "selectedNodeIsEndpoint": function () {
            var _0x56ee20 = _0x263c00;
            return Boolean(this["selectedNode"] && "ec" === (this["selectedNode"]["getData"]() || {})["componentKind"]);
          },
          "flowRuleChainOptions": function () {
            var _0x4980e7 = _0x263c00;
            return (this["flows"] || [])["map"](function (_0x50a82a) {
              var _0x3d1fe5 = _0x4980e7,
                _0xd11fa = _0x50a82a["AdditionalInfo"] || _0x50a82a["additionalInfo"] || {},
                _0x16f1e5 = _0xd11fa["inputSchema"];
              return {
                "value": _0x50a82a["FlowUuid"],
                "label": _0x50a82a["Name"] || _0x50a82a["FlowUuid"],
                "description": _0x50a82a["Description"] || _0xd11fa["description"] || "",
                "parameters": "string" == typeof _0x16f1e5 ? _0x16f1e5 : _0x16f1e5 ? JSON["stringify"](_0x16f1e5, null, 0x2) : "{}"
              };
            });
          },
          "flowNodeOptions": function () {
            var _0xbafd51 = _0x263c00,
              _0x48b69e = this;
            return this["graph"] ? this["graph"]["getNodes"]()["filter"](function (_0x122d1f) {
              var _0x38dd2 = _0xbafd51;
              return !_0x48b69e["selectedNode"] || _0x122d1f["id"] !== _0x48b69e["selectedNode"]["id"];
            })["map"](function (_0x2c3e7d) {
              var _0x43e8b2 = _0xbafd51,
                _0x387db9 = _0x2c3e7d["getData"]() || {};
              return {
                "value": _0x2c3e7d["id"],
                "label": _0x387db9["name"] || _0x387db9["type"] || _0x2c3e7d["id"]
              };
            }) : [];
          },
          "endpointRouterFields": function () {
            var _0x396b08 = _0x263c00;
            if (!this["selectedNodeIsEndpoint"] || !this["nodeForm"]["routerForm"] || this["nodeForm"]["routerForm"]["hide"]) return [];
            var _0x273469 = this["nodeForm"]["routerForm"],
              _0x25c38f = [];
            return _0x273469["from"] && _0x273469["from"]["path"] && _0x273469["from"]["path"]["name"] && _0x25c38f["push"](_0x273469["from"]["path"]), _0x25c38f;
          },
          "nodePrimaryRefField": function () {
            var _0x49a320 = _0x263c00;
            return (this["nodeForm"]["fields"] || [])["find"](function (_0x3c366b) {
              var _0x19edab = _0x49a320;
              return _0x3c366b && "primary" === _0x3c366b["ref"];
            }) || null;
          },
          "nodeRefMode": function () {
            var _0x40a25b = _0x263c00,
              _0x1efa8b = this["nodePrimaryRefField"],
              _0x4dbab2 = _0x1efa8b && this["nodeForm"]["configuration"] && this["nodeForm"]["configuration"][_0x1efa8b["name"]];
            return _0x4dbab2 && String(_0x4dbab2)["startsWith"]("ref://") ? "shared" : "custom";
          },
          "sharedRefId": function () {
            var _0x207ad5 = _0x263c00,
              _0x4af1de = this["nodePrimaryRefField"],
              _0x10b40f = _0x4af1de && this["nodeForm"]["configuration"] && this["nodeForm"]["configuration"][_0x4af1de["name"]];
            return _0x10b40f && String(_0x10b40f)["startsWith"]("ref://") ? String(_0x10b40f)["slice"](0x6) : "";
          },
          "sharedRefOptions": function () {
            var _0x1fd265 = _0x263c00,
              _0x19c6a2 = this["nodePrimaryRefField"];
            if (!_0x19c6a2) return [];
            if (Array["isArray"](_0x19c6a2["refCanvasEndpoints"]) && _0x19c6a2["refCanvasEndpoints"]["length"]) return this["fieldNodeOptions"](_0x19c6a2);
            var _0x533b3c = _0x19c6a2["component"] && _0x19c6a2["component"]["options"];
            return Array["isArray"](_0x533b3c) ? _0x533b3c["map"](function (_0x5c90bc) {
              var _0x17843d = _0x1fd265;
              return "object" === Object(_0x43c675["a"])(_0x5c90bc) ? _0x5c90bc : {
                "label": _0x5c90bc,
                "value": _0x5c90bc
              };
            }) : [];
          },
          "endpointRouterConfiguration": function () {
            var _0x4e174e = _0x263c00,
              _0x30ec6f = this["nodeForm"]["routers"] && this["nodeForm"]["routers"][0x0] || {};
            return {
              "path": _0x30ec6f["from"] && null != _0x30ec6f["from"]["path"] ? _0x30ec6f["from"]["path"] : "",
              "params": Array["isArray"](_0x30ec6f["params"]) ? _0x30ec6f["params"] : []
            };
          },
          "endpointRouteVisible": function () {
            var _0x547663 = _0x263c00;
            return Boolean(this["selectedNodeIsEndpoint"] && this["nodeForm"]["routerForm"] && !this["nodeForm"]["routerForm"]["hide"]);
          },
          "endpointRoutePathLabel": function () {
            var _0x5576be = _0x263c00,
              _0x1f01c6 = this["nodeForm"]["routerForm"] && this["nodeForm"]["routerForm"]["from"] && this["nodeForm"]["routerForm"]["from"]["path"];
            return this["fieldText"](_0x1f01c6 || {
              "name": "path",
              "label": "Path"
            }, "label") || "Path";
          },
          "endpointHttpMethods": function () {
            var _0x4c5402 = _0x263c00;
            return ["POST", "GET", "DELETE", "PUT", "PATCH"];
          },
          "endpointMethod": function () {
            var _0x33d6d5 = _0x263c00;
            return this["endpointRouterConfiguration"]["params"][0x0] || "POST";
          },
          "endpointFromProcessors": function () {
            var _0x2010c3 = _0x263c00,
              _0x38d137 = this["nodeForm"]["routers"] && this["nodeForm"]["routers"][0x0];
            return _0x38d137 && _0x38d137["from"] && Array["isArray"](_0x38d137["from"]["processors"]) ? _0x38d137["from"]["processors"] : [];
          },
          "endpointToProcessors": function () {
            var _0x5945a7 = _0x263c00,
              _0x39030d = this["nodeForm"]["routers"] && this["nodeForm"]["routers"][0x0];
            return _0x39030d && _0x39030d["to"] && Array["isArray"](_0x39030d["to"]["processors"]) ? _0x39030d["to"]["processors"] : [];
          },
          "endpointShowFromProcessors": function () {
            var _0x1f3e6c = _0x263c00,
              _0x174554 = this["nodeForm"]["routerForm"] && this["nodeForm"]["routerForm"]["from"] && this["nodeForm"]["routerForm"]["from"]["processors"];
            return Boolean(this["endpointRouteVisible"] && (!_0x174554 || !0x0 !== _0x174554["hide"]));
          },
          "endpointShowToProcessors": function () {
            var _0x399d2e = _0x263c00,
              _0x500761 = this["nodeForm"]["routerForm"] && this["nodeForm"]["routerForm"]["to"] && this["nodeForm"]["routerForm"]["to"]["processors"];
            return Boolean(this["endpointRouteVisible"] && (!_0x500761 || !0x0 !== _0x500761["hide"]));
          },
          "endpointWait": function () {
            var _0x1df4e1 = _0x263c00,
              _0x4f11d9 = this["nodeForm"]["routers"] && this["nodeForm"]["routers"][0x0];
            return Boolean(_0x4f11d9 && _0x4f11d9["to"] && _0x4f11d9["to"]["wait"]);
          },
          "endpointScheduleMessage": function () {
            var _0x59144e = _0x263c00;
            return this["endpointRouterConfiguration"]["params"][0x0] || "";
          },
          "endpointScheduleType": function () {
            var _0x4742ff = _0x263c00;
            return this["endpointRouterConfiguration"]["params"][0x1] || "";
          },
          "endpointMcpDescription": function () {
            var _0x10fbe8 = _0x263c00,
              _0x57d6d4 = this["nodeForm"]["routers"] && this["nodeForm"]["routers"][0x0];
            return _0x57d6d4 && (Array["isArray"](_0x57d6d4["params"]) && _0x57d6d4["params"][0x0] || _0x57d6d4["from"] && _0x57d6d4["from"]["desc"] || _0x57d6d4["from"] && _0x57d6d4["from"]["configuration"] && _0x57d6d4["from"]["configuration"]["description"]) || "";
          },
          "endpointMcpInputSchema": function () {
            var _0x507c8b = _0x263c00,
              _0x49f021 = this["nodeForm"]["routers"] && this["nodeForm"]["routers"][0x0];
            return _0x49f021 && (Array["isArray"](_0x49f021["params"]) && _0x49f021["params"][0x1] || _0x49f021["from"] && _0x49f021["from"]["inputSchema"]) || "";
          },
          "fieldLabeler": function () {
            var _0x482c10 = this;
            return function (_0x161e7d, _0x47929a) {
              return _0x482c10["fieldText"](_0x161e7d, _0x47929a);
            };
          },
          "fieldOptionLabeler": function () {
            var _0x5e91ca = this;
            return function (_0x23d9b4, _0x34bbf4) {
              var _0x37687e = a54_0x4a72;
              return _0x5e91ca["fieldOptionText"](_0x23d9b4, _0x34bbf4);
            };
          },
          "deviceDataPointFieldLabel": function () {
            var _0x5641a2 = _0x263c00,
              _0x184561 = {
                "ism/deviceInput": "inputDataPoint",
                "ism/deviceOutput": "outputDataPoint",
                "ism/realtimeAlarm": "alarmDataPoint",
                "ism/historyData": "historyDataPoint",
                "ism/historyAlarm": "historyAlarmDataPoint",
                "ism/deviceStatusInput": "statusDevice",
                "ism/staleDetector": "staleDataPoint",
                "ism/historyStats": "historyStatsDataPoint"
              }[this["nodeForm"]["type"]] || "targetDataPoint";
            return this["$t"]("FlowManager."["concat"](_0x184561));
          },
          "deviceDataPointHelp": function () {
            var _0x15f5f3 = _0x263c00,
              _0x4a3df3 = {
                "ism/deviceInput": "inputDataPointHelp",
                "ism/deviceOutput": "outputDataPointHelp",
                "ism/realtimeAlarm": "alarmDataPointHelp",
                "ism/historyData": "historyDataPointHelp",
                "ism/historyAlarm": "historyAlarmDataPointHelp",
                "ism/deviceStatusInput": "statusDeviceHelp",
                "ism/staleDetector": "staleDataPointHelp",
                "ism/historyStats": "historyStatsDataPointHelp"
              }[this["nodeForm"]["type"]] || "targetDataPointHelp";
            return this["$t"]("FlowManager."["concat"](_0x4a3df3));
          },
          "deviceDataPointPlaceholder": function () {
            var _0x115dc2 = _0x263c00,
              _0x405c18 = {
                "ism/deviceInput": "selectInputDataPoint",
                "ism/deviceOutput": "selectOutputDataPoint",
                "ism/realtimeAlarm": "selectAlarmDataPoint",
                "ism/historyData": "selectHistoryDataPoint",
                "ism/historyAlarm": "selectHistoryAlarmDataPoint",
                "ism/deviceStatusInput": "selectStatusDevice",
                "ism/staleDetector": "selectStaleDataPoint",
                "ism/historyStats": "selectHistoryStatsDataPoint"
              }[this["nodeForm"]["type"]] || "selectTargetDataPoint";
            return this["$t"]("FlowManager."["concat"](_0x405c18));
          },
          "visibleNodeFields": function () {
            var _0x4b92b2 = _0x263c00,
              _0x3b6c0e = this,
              _0x1602ff = (this["nodeForm"]["fields"] || [])["filter"](function (_0x3ca8e8) {
                var _0x4514b8 = _0x4b92b2;
                return !_0x3ca8e8["hide"] && _0x3b6c0e["isFieldVisible"](_0x3ca8e8) && (!_0x3b6c0e["isPrimaryRefField"](_0x3ca8e8) || "custom" === _0x3b6c0e["nodeRefMode"]);
              });
            return this["deviceDataBindingNode"] ? _0x1602ff["filter"](function (_0xed9646) {
              var _0x39c103 = _0x4b92b2;
              return !["deviceUuid", "dataUuid", "dataUuids"]["includes"](_0xed9646["name"]);
            }) : _0x1602ff;
          },
          "deviceDataPointDisplay": function () {
            var _0x284078 = _0x263c00,
              _0x40b8a0 = this;
            if (!this["deviceDataBindingNode"]) return "";
            var _0x3ecaba = this["nodeForm"]["additionalInfo"] || {},
              _0x2494a4 = _0x3ecaba["deviceDataBinding"] || _0x3ecaba["deviceOutputBinding"] || {},
              _0x124a34 = Array["isArray"](_0x2494a4["dataPoints"]) ? _0x2494a4["dataPoints"] : [];
            if (_0x2494a4["deviceName"] && _0x124a34["length"]) return ""["concat"](_0x2494a4["deviceName"], " / ")["concat"](_0x124a34["map"](function (_0x1b5cc0) {
              var _0x1d5c36 = _0x284078;
              return _0x40b8a0["dataPointName"](_0x1b5cc0["dataName"]);
            })["filter"](Boolean)["join"]("、"));
            if (_0x2494a4["deviceName"] && _0x2494a4["dataName"]) return ""["concat"](_0x2494a4["deviceName"], " / ")["concat"](this["dataPointName"](_0x2494a4["dataName"]));
            var _0x30a94d = this["nodeForm"]["configuration"] || {};
            return this["deviceOnlyBindingNode"] && _0x30a94d["deviceUuid"] ? _0x2494a4["deviceName"] || this["$t"]("FlowManager.selectedDevice") : _0x30a94d["deviceUuid"] && Array["isArray"](_0x30a94d["dataUuids"]) && _0x30a94d["dataUuids"]["length"] ? this["$t"]("FlowManager.selectedDataPoints", {
              "count": _0x30a94d["dataUuids"]["length"]
            }) : _0x30a94d["deviceUuid"] && _0x30a94d["dataUuid"] ? this["$t"]("FlowManager.selectedDataPoint") : "";
          },
          "flowColumns": function () {
            var _0x39426e = _0x263c00;
            return [{
              "title": this["$t"]("FlowManager.flowName"),
              "dataIndex": "Name",
              "width": 0xdc
            }, {
              "title": this["$t"]("FlowManager.description"),
              "dataIndex": "Description",
              "width": 0xf0
            }, {
              "title": this["$t"]("FlowManager.version"),
              "dataIndex": "Version",
              "width": 0x64
            }, {
              "title": this["$t"]("FlowManager.status"),
              "dataIndex": "Status",
              "width": 0x78,
              "scopedSlots": {
                "customRender": "status"
              }
            }, {
              "title": this["$t"]("FlowManager.updatedAt"),
              "dataIndex": "UpdatedAt",
              "width": 0xbe,
              "scopedSlots": {
                "customRender": "updatedAt"
              }
            }, {
              "title": this["$t"]("tableCommon.operation"),
              "width": 0xfa,
              "scopedSlots": {
                "customRender": "operation"
              }
            }];
          },
          "catalogCategories": function () {
            var _0x14ce72 = _0x263c00,
              _0xb49ece = this,
              _0x4bd1d2 = {};
            this["components"]["forEach"](function (_0x18da92) {
              var _0x50f8c8 = _0x14ce72,
                _0x22dde5 = _0xb49ece["componentCategory"](_0x18da92);
              _0x4bd1d2[_0x22dde5] = (_0x4bd1d2[_0x22dde5] || 0x0) + 0x1;
            });
            var _0x28c685 = ["ism", "endpoint", "common", "filter", "transform", "flow", "action", "external", "ai", "ci", "iot", "stats", "storage", "file", "knowledge", "other"];
            return Object["keys"](_0x4bd1d2)["sort"](function (_0x234f83, _0x1afa07) {
              var _0x2c7fea = _0x14ce72,
                _0x197fd7 = _0x28c685["indexOf"](_0x234f83),
                _0x11efb6 = _0x28c685["indexOf"](_0x1afa07);
              return (_0x197fd7 < 0x0 ? _0x28c685["length"] : _0x197fd7) - (_0x11efb6 < 0x0 ? _0x28c685["length"] : _0x11efb6);
            })["map"](function (_0x4be8b9) {
              return {
                "category": _0x4be8b9,
                "count": _0x4bd1d2[_0x4be8b9]
              };
            });
          },
          "activeCatalogCategory": function () {
            var _0x527702 = _0x263c00;
            return this["selectedCategory"] || this["catalogCategories"][0x0] && this["catalogCategories"][0x0]["category"] || "other";
          },
          "activeCatalogTitle": function () {
            var _0x575df3 = _0x263c00;
            return this["paletteSearch"]["trim"]() ? this["$t"]("FlowManager.searchComponents") : this["categoryLabel"](this["activeCatalogCategory"]);
          },
          "visibleComponents": function () {
            var _0x418c71 = _0x263c00,
              _0x211be0 = this,
              _0x4832a6 = this["paletteSearch"]["trim"]()["toLowerCase"]();
            return this["components"]["filter"](function (_0x51ccaf) {
              var _0x267edd = _0x418c71;
              return !(!_0x4832a6 && _0x211be0["componentCategory"](_0x51ccaf) !== _0x211be0["activeCatalogCategory"]) && (!_0x4832a6 || ""["concat"](_0x211be0["componentLabel"](_0x51ccaf), " ")["concat"](_0x51ccaf["type"], " ")["concat"](_0x51ccaf["category"], " ")["concat"](_0x51ccaf["sourceCategory"])["toLowerCase"]()["includes"](_0x4832a6));
            })["sort"](function (_0x305a23, _0x4d7f9d) {
              var _0x332183 = _0x418c71;
              return _0x211be0["componentLabel"](_0x305a23)["localeCompare"](_0x211be0["componentLabel"](_0x4d7f9d));
            });
          },
          "edgeRelation": function () {
            var _0x5cab82 = _0x263c00;
            return this["selectedEdge"] ? (this["selectedEdge"]["getData"]() || {})["relation"] || "Success" : "";
          },
          "edgeRelations": function () {
            var _0x579283 = _0x263c00,
              _0x57139e = this;
            if (!this["selectedEdge"]) return [];
            var _0x3d8609 = this["graph"]["getCellById"](this["selectedEdge"]["getSourceCellId"]()),
              _0x4f523f = _0x3d8609 && (_0x3d8609["getData"]() || {});
            if (_0x4f523f && "ec" === _0x4f523f["componentKind"]) {
              var _0x186321 = new Set(this["graph"]["getEdges"]()["filter"](function (_0x5b01d0) {
                  var _0x383618 = _0x579283;
                  return _0x5b01d0 !== _0x57139e["selectedEdge"] && _0x5b01d0["getSourceCellId"]() === _0x3d8609["id"];
                })["map"](function (_0x850b84) {
                  var _0x4c6e92 = _0x579283;
                  return (_0x850b84["getData"]() || {})["routerId"];
                })["filter"](Boolean)),
                _0x2d539f = Array["isArray"](_0x4f523f["routers"]) ? _0x4f523f["routers"]["map"](function (_0x626dc7) {
                  return _0x626dc7 && _0x626dc7["id"];
                })["filter"](function (_0x338157) {
                  var _0xaee58a = _0x579283;
                  return _0x338157 && !_0x186321["has"](_0x338157);
                }) : [];
              return this["edgeRelation"] && !_0x2d539f["includes"](this["edgeRelation"]) && _0x2d539f["push"](this["edgeRelation"]), _0x2d539f;
            }
            var _0x4faa1a = _0x4f523f && _0x4f523f["relationTypes"],
              _0x5c8e41 = _0x4faa1a && _0x4faa1a["length"] ? Object(_0x275925["a"])(_0x4faa1a) : ["Success", "Failure"];
            return this["edgeRelation"] && !_0x5c8e41["includes"](this["edgeRelation"]) && _0x5c8e41["push"](this["edgeRelation"]), _0x5c8e41;
          },
          "edgeRelationAllowCreate": function () {
            var _0x278d33 = _0x263c00;
            if (!this["selectedEdge"] || !this["graph"]) return !0x1;
            var _0x53e7aa = this["graph"]["getCellById"](this["selectedEdge"]["getSourceCellId"]()),
              _0xab622d = _0x53e7aa && (_0x53e7aa["getData"]() || {});
            return Boolean(_0xab622d && (_0xab622d["relationTypeAllowCreate"] || !Array["isArray"](_0xab622d["relationTypes"]) || !_0xab622d["relationTypes"]["length"]));
          }
        },
        "watch": {
          "$i18n.locale": function () {
            var _0x5c7691 = _0x263c00,
              _0x37544c = this;
            this["graph"] && this["graph"]["getEdges"]()["forEach"](function (_0x534bb9) {
              var _0xfcc4dc = _0x5c7691,
                _0x55623a = (_0x534bb9["getData"]() || {})["relation"] || "Success";
              _0x37544c["updateEdgeLabel"](_0x534bb9, _0x55623a);
            });
          }
        },
        "mounted": function () {
          var _0x55eac6 = _0x263c00,
            _0x4065f1 = this;
          return Object(_0xd99de8["a"])(Object(_0x4c823e["a"])()["mark"](function _0x242b4e() {
            var _0xc371e7 = _0x55eac6,
              _0x445d50;
            return Object(_0x4c823e["a"])()["wrap"](function (_0x2d70ac) {
              var _0xf4f37 = _0xc371e7;
              for (;;) switch (_0x2d70ac["prev"] = _0x2d70ac["next"]) {
                case 0x0:
                  return window["addEventListener"]("keydown", _0x4065f1["handleFlowKeydown"]), _0x2d70ac["next"] = 0x3, _0x4065f1["loadComponents"]();
                case 0x3:
                  if (!_0x4065f1["standaloneDesigner"]) {
                    _0x2d70ac["next"] = 0xc;
                    break;
                  }
                  if ((_0x445d50 = _0x4065f1["$route"]["params"]["flowUuid"]) && "new" !== _0x445d50) {
                    _0x2d70ac["next"] = 0x9;
                    break;
                  }
                  _0x4065f1["createNewFlow"](), _0x2d70ac["next"] = 0xb;
                  break;
                case 0x9:
                  return _0x2d70ac["next"] = 0xb, _0x4065f1["loadFlow"]({
                    "FlowUuid": _0x445d50
                  });
                case 0xb:
                  return _0x2d70ac["abrupt"]("return");
                case 0xc:
                  return _0x2d70ac["next"] = 0xe, _0x4065f1["refresh"]();
                case 0xe:
                case "end":
                  return _0x2d70ac["stop"]();
              }
            }, _0x242b4e);
          }))();
        },
        "beforeDestroy": function () {
          var _0x5490c8 = _0x263c00;
          window["removeEventListener"]("keydown", this["handleFlowKeydown"]), this["stopDebugRealtimeListener"](), this["stopDebugPlaybackTimer"](), this["graph"] && this["graph"]["dispose"]();
        },
        "methods": {
          "clearGraphSelection": function () {
            var _0xfab2b4 = _0x263c00;
            (!(arguments["length"] > 0x0 && void 0x0 !== arguments[0x0]) || arguments[0x0]) && this["graph"] && this["graph"]["cleanSelection"] && this["graph"]["cleanSelection"](), this["selectedNode"] = null, this["selectedEdge"] = null, this["nodeActionStyle"] = {
              "visibility": "hidden"
            };
          },
          "getGraphSelectedCell": function (_0x4b8b3d) {
            var _0x17c878 = _0x263c00;
            if (!this["graph"] || !this["graph"]["getSelectedCells"]) return null;
            var _0x335db8 = this["graph"]["getSelectedCells"]();
            return Object(_0x275925["a"])(_0x335db8)["reverse"]()["find"](function (_0x5b7e1c) {
              var _0x48e77c = _0x17c878;
              return "node" === _0x4b8b3d ? _0x5b7e1c && _0x5b7e1c["isNode"] && _0x5b7e1c["isNode"]() : _0x5b7e1c && _0x5b7e1c["isEdge"] && _0x5b7e1c["isEdge"]();
            }) || null;
          },
          "handleFlowKeydown": function (_0x52bc61) {
            var _0xc0fa32 = _0x263c00;
            if (this["editorVisible"] && "Delete" === _0x52bc61["key"] && !(this["debugVisible"] || this["devicePointVisible"] || this["quickEditVisible"] || this["endpointRouterVisible"])) {
              var _0x1d8dae = _0x52bc61["target"],
                _0x47f623 = _0x1d8dae && _0x1d8dae["tagName"] ? _0x1d8dae["tagName"]["toLowerCase"]() : "";
              ["input", "textarea", "select"]["includes"](_0x47f623) || _0x1d8dae && _0x1d8dae["isContentEditable"] || (this["getGraphSelectedCell"]("node") || this["selectedNode"] ? (_0x52bc61["preventDefault"](), this["deleteSelected"]()) : (this["getGraphSelectedCell"]("edge") || this["selectedEdge"]) && (_0x52bc61["preventDefault"](), this["deleteSelectedEdge"]()));
            }
          },
          "initGraph": function () {
            var _0x1cdc25 = _0x263c00,
              _0x723e7c = this;
            this["graph"] = new _0x450cc6["d"]({
              "container": this["$refs"]["graph"],
              "background": {
                "color": "#f4f6f8"
              },
              "grid": {
                "visible": !0x0,
                "size": 0x10,
                "args": {
                  "color": "#e1e6eb",
                  "thickness": 0x1
                }
              },
              "autoResize": !0x0,
              "panning": !0x0,
              "mousewheel": {
                "enabled": !0x0,
                "modifiers": ["ctrl", "meta"]
              },
              "connecting": {
                "allowBlank": !0x1,
                "allowLoop": !0x1,
                "snap": !0x0,
                "highlight": !0x0,
                "connector": "rounded",
                "router": {
                  "name": "manhattan"
                },
                "createEdge": function () {
                  var _0x71c5be = _0x1cdc25;
                  return new _0x450cc6["k"]["Edge"]({
                    "attrs": {
                      "line": {
                        "stroke": "#78909c",
                        "strokeWidth": 0x2,
                        "targetMarker": {
                          "name": "block",
                          "width": 0x8,
                          "height": 0x6
                        }
                      }
                    }
                  });
                }
              }
            }), this["graph"]["use"](new _0x450cc6["j"]({
              "enabled": !0x0,
              "multiple": !0x1,
              "rubberband": !0x1,
              "movable": !0x0,
              "showNodeSelectionBox": !0x0,
              "showEdgeSelectionBox": !0x0
            })), this["graph"]["on"]("cell:selected", function (_0xbb1047) {
              var _0x22cbb4 = _0x1cdc25,
                _0xfe5872 = _0xbb1047["cell"];
              _0xfe5872 && _0xfe5872["isNode"] && _0xfe5872["isNode"]() ? _0x723e7c["selectNode"](_0xfe5872) : _0xfe5872 && _0xfe5872["isEdge"] && _0xfe5872["isEdge"]() && (_0x723e7c["selectedNode"] = null, _0x723e7c["selectedEdge"] = _0xfe5872, _0x723e7c["propertiesVisible"] = !0x0, _0x723e7c["$nextTick"](function () {
                var _0x2e5ed4 = _0x22cbb4;
                return _0x723e7c["updateNodeActionPosition"]();
              }));
            }), this["graph"]["on"]("cell:unselected", function (_0x369dbc) {
              var _0x4b3ab9 = _0x1cdc25,
                _0x19d9c3 = _0x369dbc["cell"],
                _0x536b96 = _0x19d9c3 && _0x723e7c["selectedNode"] && _0x19d9c3["id"] === _0x723e7c["selectedNode"]["id"],
                _0x925b2b = _0x19d9c3 && _0x723e7c["selectedEdge"] && _0x19d9c3["id"] === _0x723e7c["selectedEdge"]["id"];
              (_0x536b96 || _0x925b2b) && _0x723e7c["clearGraphSelection"](!0x1);
            }), this["graph"]["on"]("node:mousedown", function (_0xb41258) {
              var _0x46df57 = _0x1cdc25,
                _0x11af93 = _0xb41258["node"];
              _0x723e7c["graph"]["resetSelection"] && _0x723e7c["graph"]["resetSelection"](_0x11af93), _0x723e7c["selectedNode"] && _0x723e7c["selectedNode"]["id"] === _0x11af93["id"] || _0x723e7c["selectNode"](_0x11af93);
            }), this["graph"]["on"]("node:click", function (_0x1f8138) {
              var _0x32ba72 = _0x1cdc25,
                _0x5921cc = _0x1f8138["node"];
              _0x723e7c["selectedNode"] && _0x723e7c["selectedNode"]["id"] === _0x5921cc["id"] || _0x723e7c["selectNode"](_0x5921cc);
            }), this["graph"]["on"]("edge:click", function (_0x2f79dc) {
              var _0x165627 = _0x1cdc25,
                _0x2c9faa = _0x2f79dc["edge"];
              _0x723e7c["selectedNode"] = null, _0x723e7c["selectedEdge"] = _0x2c9faa, _0x723e7c["propertiesVisible"] = !0x0, _0x723e7c["$nextTick"](function () {
                var _0x575d78 = _0x165627;
                return _0x723e7c["updateNodeActionPosition"]();
              });
            }), this["graph"]["on"]("blank:click", function () {
              var _0x36be9a = _0x1cdc25;
              return _0x723e7c["clearGraphSelection"]();
            }), this["graph"]["on"]("node:moved", function () {
              return _0x723e7c["updateNodeActionPosition"]();
            }), this["graph"]["on"]("node:change:position", function () {
              var _0x364163 = _0x1cdc25;
              return _0x723e7c["updateNodeActionPosition"]();
            }), this["graph"]["on"]("node:removed", function (_0x5d4b0b) {
              var _0x1796b3 = _0x1cdc25,
                _0xd0b16c = _0x5d4b0b["node"];
              _0x723e7c["selectedNode"] && _0x723e7c["selectedNode"]["id"] === _0xd0b16c["id"] && _0x723e7c["clearGraphSelection"]();
            }), this["graph"]["on"]("scale", function () {
              var _0x3a9e31 = _0x1cdc25;
              return _0x723e7c["updateNodeActionPosition"]();
            }), this["graph"]["on"]("translate", function () {
              var _0x4bb2b3 = _0x1cdc25;
              return _0x723e7c["updateNodeActionPosition"]();
            }), this["graph"]["on"]("edge:connected", function (_0x7fe98) {
              var _0x201709 = _0x1cdc25,
                _0x17480e = _0x7fe98["edge"],
                _0x474d71 = _0x723e7c["graph"]["getCellById"](_0x17480e["getSourceCellId"]()),
                _0x4c08c5 = _0x474d71 && (_0x474d71["getData"]() || {});
              if (_0x4c08c5 && "ec" === _0x4c08c5["componentKind"]) _0x723e7c["ensureEndpointEdgeRouter"](_0x17480e);else {
                var _0x12a1ee = _0x4c08c5 && _0x4c08c5["relationTypes"];
                _0x723e7c["updateEdgeLabel"](_0x17480e, _0x12a1ee && _0x12a1ee["length"] ? _0x12a1ee[0x0] : "Success");
              }
            });
          },
          "loadComponents": function () {
            var _0x55f531 = _0x263c00,
              _0x43105d = this;
            return Object(_0xd99de8["a"])(Object(_0x4c823e["a"])()["mark"](function _0x5e12e6() {
              var _0x5aafb0 = _0x55f531,
                _0x5312d3;
              return Object(_0x4c823e["a"])()["wrap"](function (_0x20f2a9) {
                var _0xf22603 = _0x5aafb0;
                for (;;) switch (_0x20f2a9["prev"] = _0x20f2a9["next"]) {
                  case 0x0:
                    return _0x20f2a9["prev"] = 0x0, _0x20f2a9["next"] = 0x3, Object(_0x589631["d"])();
                  case 0x3:
                    _0x5312d3 = _0x20f2a9["sent"], _0x43105d["components"] = _0x5312d3["data"]["data"] || [], _0x43105d["catalogCategories"]["some"](function (_0x266899) {
                      var _0x6d5601 = _0xf22603;
                      return _0x266899["category"] === _0x43105d["selectedCategory"];
                    }) || (_0x43105d["selectedCategory"] = _0x43105d["catalogCategories"][0x0] && _0x43105d["catalogCategories"][0x0]["category"] || "other"), _0x20f2a9["next"] = 0xb;
                    break;
                  case 0x8:
                    _0x20f2a9["prev"] = 0x8, _0x20f2a9["t0"] = _0x20f2a9["catch"](0x0), _0x43105d["$message"]["error"](_0x43105d["$t"]("FlowManager.componentsFailed"));
                  case 0xb:
                  case "end":
                    return _0x20f2a9["stop"]();
                }
              }, _0x5e12e6, null, [[0x0, 0x8]]);
            }))();
          },
          "refresh": function () {
            var _0x56b68c = _0x263c00,
              _0x26251c = this;
            return Object(_0xd99de8["a"])(Object(_0x4c823e["a"])()["mark"](function _0x379105() {
              var _0x48d77e = _0x56b68c,
                _0x342cb4;
              return Object(_0x4c823e["a"])()["wrap"](function (_0x41babd) {
                var _0x53bc09 = _0x48d77e;
                for (;;) switch (_0x41babd["prev"] = _0x41babd["next"]) {
                  case 0x0:
                    return _0x26251c["loading"] = !0x0, _0x41babd["prev"] = 0x1, _0x41babd["next"] = 0x4, Object(_0x589631["e"])();
                  case 0x4:
                    _0x342cb4 = _0x41babd["sent"], _0x26251c["flows"] = _0x342cb4["data"]["data"] || [];
                  case 0x6:
                    return _0x41babd["prev"] = 0x6, _0x26251c["loading"] = !0x1, _0x41babd["finish"](0x6);
                  case 0x9:
                  case "end":
                    return _0x41babd["stop"]();
                }
              }, _0x379105, null, [[0x1,, 0x6, 0x9]]);
            }))();
          },
          "showEditor": function (_0x10df99) {
            var _0x36fa9f = this;
            this["editorVisible"] = !0x0, this["$nextTick"](function () {
              var _0x1de1f2 = a54_0x4a72;
              _0x36fa9f["graph"] || _0x36fa9f["initGraph"](), _0x10df99(), _0x36fa9f["resizeGraph"]();
            });
          },
          "resizeGraph": function () {
            var _0x34cf4a = _0x263c00,
              _0x4bbabf = this;
            this["$nextTick"](function () {
              var _0x16622a = _0x34cf4a;
              _0x4bbabf["graph"] && _0x4bbabf["$refs"]["graph"] && (_0x4bbabf["graph"]["resize"](_0x4bbabf["$refs"]["graph"]["clientWidth"], _0x4bbabf["$refs"]["graph"]["clientHeight"]), _0x4bbabf["updateNodeActionPosition"]());
            });
          },
          "togglePalette": function () {
            var _0x4ca8c0 = _0x263c00;
            this["paletteCollapsed"] = !this["paletteCollapsed"], this["resizeGraph"]();
          },
          "toggleProperties": function () {
            var _0x23fe0f = _0x263c00;
            this["propertiesVisible"] = !this["propertiesVisible"], this["resizeGraph"]();
          },
          "selectCategory": function (_0x580d62) {
            var _0x5a8146 = _0x263c00;
            this["selectedCategory"] = _0x580d62, this["paletteSearch"] = "";
          },
          "closeEditor": function () {
            var _0x1e620d = _0x263c00;
            if (this["clearDebugPlayback"](), this["standaloneDesigner"]) return window["opener"] && !window["opener"]["closed"] ? void window["close"]() : void this["$router"]["push"]({
              "name": "FlowManager"
            });
            this["graph"] && (this["graph"]["dispose"](), this["graph"] = null), this["editorVisible"] = !0x1, this["current"] = null, this["selectedNode"] = null, this["selectedEdge"] = null, this["refresh"]();
          },
          "newFlow": function () {
            var _0x35d807 = _0x263c00;
            this["standaloneDesigner"] ? this["createNewFlow"]() : this["openDesigner"]("new");
          },
          "createNewFlow": function () {
            var _0x161661 = _0x263c00,
              _0x5876e8 = this;
            this["showEditor"](function () {
              var _0x13750f = _0x161661;
              _0x5876e8["current"] = {
                "FlowUuid": "",
                "Name": _0x5876e8["$t"]("FlowManager.newFlowName"),
                "Description": "",
                "Status": 0x0,
                "Version": 0x0
              }, _0x5876e8["clearDebugPlayback"](), _0x5876e8["graph"]["clearCells"](), _0x5876e8["selectedNode"] = null, _0x5876e8["propertiesVisible"] = !0x1, _0x5876e8["addInput"](0xb4, 0xb4);
            });
          },
          "openFlow": function (_0x31efdd) {
            var _0x3acea9 = _0x263c00;
            if (this["standaloneDesigner"]) return this["loadFlow"](_0x31efdd);
            this["openDesigner"](_0x31efdd["FlowUuid"]);
          },
          "loadFlow": function (_0x5f4d71) {
            var _0x2801f3 = _0x263c00,
              _0x38fa1d = this;
            return Object(_0xd99de8["a"])(Object(_0x4c823e["a"])()["mark"](function _0xa20692() {
              var _0x27ba7b = _0x2801f3,
                _0x4a1bd1;
              return Object(_0x4c823e["a"])()["wrap"](function (_0x411542) {
                var _0x5cabcb = _0x27ba7b;
                for (;;) switch (_0x411542["prev"] = _0x411542["next"]) {
                  case 0x0:
                    return _0x411542["next"] = 0x2, Object(_0x589631["c"])(_0x5f4d71["FlowUuid"]);
                  case 0x2:
                    _0x4a1bd1 = _0x411542["sent"], _0x38fa1d["showEditor"](function () {
                      var _0x19c639 = _0x5cabcb;
                      _0x38fa1d["current"] = _0x4a1bd1["data"]["data"], _0x38fa1d["loadDSL"](_0x38fa1d["current"]["DraftJSON"]), _0x38fa1d["selectedNode"] = null, _0x38fa1d["propertiesVisible"] = !0x1;
                    });
                  case 0x4:
                  case "end":
                    return _0x411542["stop"]();
                }
              }, _0xa20692);
            }))();
          },
          "openDesigner": function (_0x328918) {
            var _0x1934c0 = _0x263c00,
              _0x5c9dba = this["$router"]["resolve"]({
                "name": "FlowDesigner",
                "params": {
                  "flowUuid": _0x328918 || "new"
                }
              });
            window["open"](_0x5c9dba["href"], "_blank") || (window["location"]["href"] = _0x5c9dba["href"]);
          },
          "openHelp": function () {
            var _0x503720 = _0x263c00,
              _0xf7e17a = arguments["length"] > 0x0 && void 0x0 !== arguments[0x0] ? arguments[0x0] : "",
              _0x2604cf = this["$router"]["resolve"]({
                "name": "FlowDesignerHelp",
                "query": _0xf7e17a ? {
                  "component": _0xf7e17a
                } : {}
              });
            window["open"](_0x2604cf["href"], "_blank") || (window["location"]["href"] = _0x2604cf["href"]);
          },
          "openDebug": function () {
            var _0x4b1f80 = _0x263c00,
              _0x5e3495 = this;
            return Object(_0xd99de8["a"])(Object(_0x4c823e["a"])()["mark"](function _0x1fc518() {
              var _0x35cd9d = _0x4b1f80;
              return Object(_0x4c823e["a"])()["wrap"](function (_0x47e66f) {
                var _0x1f1a58 = _0x35cd9d;
                for (;;) switch (_0x47e66f["prev"] = _0x47e66f["next"]) {
                  case 0x0:
                    return _0x5e3495["debugVisible"] = !0x0, _0x5e3495["debugTrace"] = "debug-"["concat"](Date["now"]()), _0x5e3495["debugStatus"] = "", _0x5e3495["debugEvents"] = [], _0x5e3495["debugResponse"] = null, _0x5e3495["clearDebugPlayback"](), _0x47e66f["next"] = 0x8, _0x5e3495["refreshDebugInputs"]();
                  case 0x8:
                    _0x5e3495["debugVisible"] && _0x5e3495["startDebugRealtimeListener"]();
                  case 0x9:
                  case "end":
                    return _0x47e66f["stop"]();
                }
              }, _0x1fc518);
            }))();
          },
          "closeDebug": function () {
            var _0x3d96ae = _0x263c00;
            this["debugging"] || (this["debugVisible"] = !0x1, this["stopDebugRealtimeListener"]());
          },
          "startDebugRealtimeListener": function () {
            var _0x28c079 = _0x263c00;
            this["$EventBus"] && (this["$EventBus"]["$off"]("readDataPush", this["handleDebugRealtimePush"]), this["$EventBus"]["$off"]("RealAlarm", this["handleDebugRealtimeAlarm"]), this["$EventBus"]["$on"]("readDataPush", this["handleDebugRealtimePush"]), this["$EventBus"]["$on"]("RealAlarm", this["handleDebugRealtimeAlarm"]));
          },
          "stopDebugRealtimeListener": function () {
            var _0x3502da = _0x263c00;
            this["$EventBus"] && (this["$EventBus"]["$off"]("readDataPush", this["handleDebugRealtimePush"]), this["$EventBus"]["$off"]("RealAlarm", this["handleDebugRealtimeAlarm"]));
          },
          "handleDebugRealtimePush": function (_0x5877ad) {
            var _0x643b1e = _0x263c00,
              _0x5840c1 = this,
              _0x48da38 = _0x5877ad && (_0x5877ad["DeviceUuid"] || _0x5877ad["deviceUuid"]),
              _0xb84bb = _0x5877ad && (_0x5877ad["Data"] || _0x5877ad["data"]);
            if (_0x48da38 && Array["isArray"](_0xb84bb) && this["debugInputs"]["length"]) {
              var _0x100fd6 = this["formatDateTime"](new Date());
              this["debugInputs"] = this["debugInputs"]["map"](function (_0x555dfc) {
                var _0xc4f9c6 = _0x643b1e;
                if (_0x555dfc["deviceUuid"] !== _0x48da38) return _0x555dfc;
                var _0x1e1a12 = _0xb84bb["find"](function (_0x4c032c) {
                  var _0x4388fc = _0xc4f9c6;
                  return (_0x4c032c && (_0x4c032c["ModelDataUuid"] || _0x4c032c["modelDataUuid"] || _0x4c032c["Uuid"] || _0x4c032c["uuid"])) === _0x555dfc["dataUuid"] || _0x4c032c && (_0x4c032c["Uuid"] === _0x555dfc["dataUuid"] || _0x4c032c["uuid"] === _0x555dfc["dataUuid"]);
                });
                if (!_0x1e1a12) return _0x555dfc;
                var _0x3c5b42 = Object["prototype"]["hasOwnProperty"]["call"](_0x1e1a12, "Value") ? _0x1e1a12["Value"] : _0x1e1a12["value"];
                return Object(_0x4dbd55["a"])(Object(_0x4dbd55["a"])({}, _0x555dfc), {}, {
                  "value": _0x5840c1["normalizeRealtimeValue"](_0x3c5b42),
                  "rawValue": _0x3c5b42,
                  "updatedAt": _0x100fd6,
                  "available": !0x0,
                  "error": ""
                });
              });
            }
          },
          "handleDebugRealtimeAlarm": function (_0x18d934) {
            var _0x361217 = _0x263c00,
              _0x3a73b7 = this,
              _0x32f4b0 = _0x18d934 && (_0x18d934["DeviceUuid"] || _0x18d934["deviceUuid"]),
              _0x39411a = _0x18d934 && (_0x18d934["ModelDataUuid"] || _0x18d934["modelDataUuid"] || _0x18d934["DataUuid"] || _0x18d934["dataUuid"]);
            _0x32f4b0 && _0x39411a && this["debugInputs"]["length"] && (this["debugInputs"] = this["debugInputs"]["map"](function (_0x27425d) {
              var _0x49c115 = _0x361217;
              if ("alarm" !== _0x27425d["sourceType"] || _0x27425d["deviceUuid"] !== _0x32f4b0 || _0x27425d["dataUuid"] !== _0x39411a) return _0x27425d;
              var _0x453796 = _0x3a73b7["alarmDebugPayload"](_0x18d934, _0x27425d);
              return Object(_0x4dbd55["a"])(Object(_0x4dbd55["a"])({}, _0x27425d), {}, {
                "deviceName": _0x453796["deviceName"] || _0x27425d["deviceName"],
                "dataName": _0x453796["dataName"] || _0x27425d["dataName"],
                "value": _0x3a73b7["normalizeRealtimeValue"](_0x453796["realValue"]),
                "rawValue": _0x453796["realValue"],
                "updatedAt": _0x453796["happenTime"] || _0x3a73b7["formatDateTime"](new Date()),
                "available": !0x0,
                "eventPayload": _0x453796,
                "error": ""
              });
            }));
          },
          "alarmDebugPayload": function (_0x652f01, _0x5cf26f, _0x3514a2) {
            var _0x3dc0be = _0x263c00,
              _0x1a6ab3 = function (_0x2748cd, _0x3f826c) {
                var _0x20da9d = a54_0x4a72,
                  _0x4a459e = arguments["length"] > 0x2 && void 0x0 !== arguments[0x2] ? arguments[0x2] : "";
                return _0x652f01 && Object["prototype"]["hasOwnProperty"]["call"](_0x652f01, _0x2748cd) ? _0x652f01[_0x2748cd] : _0x652f01 && Object["prototype"]["hasOwnProperty"]["call"](_0x652f01, _0x3f826c) ? _0x652f01[_0x3f826c] : _0x4a459e;
              },
              _0x58fd56 = _0x1a6ab3("ModelDataUuid", "modelDataUuid", _0x1a6ab3("DataUuid", "dataUuid", _0x5cf26f["dataUuid"])),
              _0x12b41a = _0x1a6ab3("RealValue", "realValue", null == _0x3514a2 ? "" : _0x3514a2);
            return {
              "deviceUuid": _0x1a6ab3("DeviceUuid", "deviceUuid", _0x5cf26f["deviceUuid"]),
              "deviceName": _0x1a6ab3("DeviceName", "deviceName", _0x5cf26f["deviceName"] || ""),
              "dataUuid": _0x58fd56,
              "dataName": _0x1a6ab3("DataName", "dataName", _0x5cf26f["dataName"] || ""),
              "value": String(_0x1a6ab3("Value", "value", "1")),
              "alarmId": _0x1a6ab3("ID", "id", _0x1a6ab3("AlarmID", "alarmId", 0x0)),
              "alarmLevel": _0x1a6ab3("AlarmLevel", "alarmLevel", 0x0),
              "alarmMessage": _0x1a6ab3("AlarmMessage", "alarmMessage", ""),
              "alarmClearMessage": _0x1a6ab3("AlarmClearMessage", "alarmClearMessage", ""),
              "realValue": null == _0x12b41a ? "" : String(_0x12b41a),
              "happenTime": _0x1a6ab3("HappenTime", "happenTime", "")
            };
          },
          "debugInputBindings": function () {
            var _0x39419f = _0x263c00,
              _0x42c89b = this;
            if (!this["graph"]) return [];
            var _0x5550c8 = [];
            return this["graph"]["getNodes"]()["forEach"](function (_0x11134d) {
              var _0x518c84 = _0x39419f,
                _0x4a537e = _0x11134d["getData"]() || {},
                _0x328b83 = _0x4a537e["configuration"] || {},
                _0x4b7e2b = Array["isArray"](_0x328b83["dataUuids"]) ? _0x328b83["dataUuids"] : _0x328b83["dataUuid"] ? [_0x328b83["dataUuid"]] : [],
                _0x54e981 = _0x4a537e["additionalInfo"] || {},
                _0xeb9037 = _0x54e981["deviceDataBinding"] || _0x54e981["deviceOutputBinding"] || {};
              if (["ism/historyData", "ism/historyAlarm", "ism/historyStats"]["includes"](_0x4a537e["type"])) {
                if ((_0x42c89b["graph"]["getIncomingEdges"](_0x11134d) || [])["length"] || !_0x328b83["deviceUuid"] || !_0x4b7e2b["filter"](Boolean)["length"]) return;
                _0x5550c8["push"]({
                  "key": ""["concat"](_0x11134d["id"], ":")["concat"](_0x328b83["deviceUuid"], ":query"),
                  "nodeId": _0x11134d["id"],
                  "sourceType": "ism/historyAlarm" === _0x4a537e["type"] ? "historyAlarm" : "ism/historyStats" === _0x4a537e["type"] ? "historyStats" : "historyData",
                  "deviceUuid": _0x328b83["deviceUuid"],
                  "deviceName": _0xeb9037["deviceName"] || "",
                  "dataUuid": _0x4b7e2b["filter"](Boolean)[0x0],
                  "dataUuids": _0x4b7e2b["filter"](Boolean),
                  "dataName": (_0xeb9037["dataPoints"] || [])["map"](function (_0x584748) {
                    var _0x6f3008 = _0x518c84;
                    return _0x584748 && _0x584748["dataName"];
                  })["filter"](Boolean)["join"]("、"),
                  "unit": "",
                  "queryConfiguration": Object(_0x4dbd55["a"])({}, _0x328b83)
                });
              } else "ism/deviceStatusInput" === _0x4a537e["type"] && _0x328b83["deviceUuid"] ? _0x5550c8["push"]({
                "key": ""["concat"](_0x11134d["id"], ":")["concat"](_0x328b83["deviceUuid"], ":status"),
                "nodeId": _0x11134d["id"],
                "sourceType": "status",
                "deviceUuid": _0x328b83["deviceUuid"],
                "deviceName": _0xeb9037["deviceName"] || "",
                "dataUuid": "device-status",
                "dataName": _0x42c89b["$t"]("FlowManager.deviceStatusSource"),
                "unit": ""
              }) : ["ism/deviceInput", "ism/realtimeAlarm", "ism/staleDetector"]["includes"](_0x4a537e["type"]) && _0x4b7e2b["filter"](Boolean)["forEach"](function (_0x4d877b) {
                var _0x59355f = _0x518c84,
                  _0x522d96 = (_0xeb9037["dataPoints"] || [])["find"](function (_0x41dae7) {
                    var _0x32ee42 = _0x59355f;
                    return _0x41dae7 && _0x41dae7["dataUuid"] === _0x4d877b;
                  }) || {};
                _0x5550c8["push"]({
                  "key": ""["concat"](_0x11134d["id"], ":")["concat"](_0x328b83["deviceUuid"], ":")["concat"](_0x4d877b),
                  "nodeId": _0x11134d["id"],
                  "sourceType": "ism/realtimeAlarm" === _0x4a537e["type"] ? "alarm" : "ism/staleDetector" === _0x4a537e["type"] ? "stale" : "device",
                  "deviceUuid": _0x328b83["deviceUuid"],
                  "deviceName": _0xeb9037["deviceName"] || "",
                  "dataUuid": _0x4d877b,
                  "dataName": _0x522d96["dataName"] || (0x1 === _0x4b7e2b["length"] ? _0xeb9037["dataName"] : "") || "",
                  "unit": _0x522d96["unit"] || (0x1 === _0x4b7e2b["length"] ? _0xeb9037["unit"] : "") || ""
                });
              });
            }), _0x5550c8["filter"](function (_0x4c5ffd) {
              var _0x81517e = _0x39419f;
              return _0x4c5ffd["deviceUuid"] && _0x4c5ffd["dataUuid"];
            });
          },
          "refreshDebugInputs": function () {
            var _0x55f925 = _0x263c00,
              _0x38eb38 = this;
            return Object(_0xd99de8["a"])(Object(_0x4c823e["a"])()["mark"](function _0x584a94() {
              var _0x4c26a4, _0x167eab, _0x13a6d0, _0x41655f, _0x7a43d5, _0x480233, _0x3d7e6f, _0x47ca60, _0x4e4d13, _0x252dd5, _0x4271d3, _0xd28df8, _0x220987;
              return Object(_0x4c823e["a"])()["wrap"](function (_0x296ba0) {
                var _0x199bdb = a54_0x4a72;
                for (;;) switch (_0x296ba0["prev"] = _0x296ba0["next"]) {
                  case 0x0:
                    if (!_0x38eb38["debugInputLoading"]) {
                      _0x296ba0["next"] = 0x2;
                      break;
                    }
                    return _0x296ba0["abrupt"]("return");
                  case 0x2:
                    if ((_0x4c26a4 = _0x38eb38["debugInputBindings"]())["length"]) {
                      _0x296ba0["next"] = 0x7;
                      break;
                    }
                    return _0x38eb38["debugInputs"] = [], _0x38eb38["debugInputKey"] = "", _0x296ba0["abrupt"]("return");
                  case 0x7:
                    if (_0x167eab = _0x38eb38["debugInputKey"], _0x38eb38["debugInputLoading"] = !0x0, _0x296ba0["prev"] = 0x9, _0x38eb38["outputDeviceTree"]["length"]) {
                      _0x296ba0["next"] = 0xd;
                      break;
                    }
                    return _0x296ba0["next"] = 0xd, _0x38eb38["loadOutputDeviceTree"]();
                  case 0xd:
                    return _0x13a6d0 = {}, _0x41655f = _0x4c26a4["filter"](function (_0xd0c60d) {
                      var _0x1e439d = _0x199bdb;
                      return ["device", "alarm"]["includes"](_0xd0c60d["sourceType"]);
                    }), _0x296ba0["next"] = 0x11, Promise["all"](Object(_0x275925["a"])(new Set(_0x41655f["map"](function (_0x4a5e93) {
                      var _0x473108 = _0x199bdb;
                      return _0x4a5e93["deviceUuid"];
                    })))["map"](function () {
                      var _0x346d50 = _0x199bdb,
                        _0x6ead13 = Object(_0xd99de8["a"])(Object(_0x4c823e["a"])()["mark"](function _0x4a5583(_0x507960) {
                          var _0x36c99d, _0x212268, _0x2aad2d, _0x2ffa66, _0x2351d0;
                          return Object(_0x4c823e["a"])()["wrap"](function (_0x319333) {
                            var _0x2b2bd4 = a54_0x4a72;
                            for (;;) switch (_0x319333["prev"] = _0x319333["next"]) {
                              case 0x0:
                                return _0x36c99d = _0x38eb38["findOutputDevice"](_0x38eb38["outputDeviceTree"], _0x507960), _0x212268 = _0x36c99d && _0x36c99d["value"] || {}, _0x319333["prev"] = 0x2, _0x319333["next"] = 0x5, Object(_0xfe981f["k"])({
                                  "uuid": _0x507960,
                                  "IsRemoveGW": Boolean(_0x212268["IsRemoteGw"]),
                                  "ProjectUuid": _0x212268["ProjectUUID"] || ""
                                });
                              case 0x5:
                                _0x2aad2d = _0x319333["sent"], _0x2ffa66 = _0x2aad2d["data"] && 0x0 === _0x2aad2d["data"]["code"], _0x13a6d0[_0x507960] = {
                                  "device": _0x36c99d,
                                  "data": _0x2ffa66 && _0x2aad2d["data"]["realData"] || [],
                                  "error": _0x2ffa66 ? "" : _0x2aad2d["data"] && _0x2aad2d["data"]["msg"] || _0x38eb38["$t"]("FlowManager.realtimeReadFailed")
                                }, _0x319333["next"] = 0xe;
                                break;
                              case 0xa:
                                _0x319333["prev"] = 0xa, _0x319333["t0"] = _0x319333["catch"](0x2), _0x2351d0 = _0x319333["t0"]["response"] && _0x319333["t0"]["response"]["data"], _0x13a6d0[_0x507960] = {
                                  "device": _0x36c99d,
                                  "data": [],
                                  "error": _0x2351d0 && _0x2351d0["msg"] || _0x319333["t0"]["message"] || _0x38eb38["$t"]("FlowManager.realtimeReadFailed")
                                };
                              case 0xe:
                              case "end":
                                return _0x319333["stop"]();
                            }
                          }, _0x4a5583, null, [[0x2, 0xa]]);
                        }));
                      return function (_0x2d7af3) {
                        var _0x2e90cd = _0x346d50;
                        return _0x6ead13["apply"](this, arguments);
                      };
                    }()));
                  case 0x11:
                    if (_0x7a43d5 = _0x4c26a4["filter"](function (_0x5bab88) {
                      var _0x54644d = _0x199bdb;
                      return "alarm" === _0x5bab88["sourceType"];
                    }), _0x480233 = [], _0x3d7e6f = "", !_0x7a43d5["length"]) {
                      _0x296ba0["next"] = 0x20;
                      break;
                    }
                    return _0x296ba0["prev"] = 0x15, _0x296ba0["next"] = 0x18, Object(_0x354f45["e"])({
                      "deviceList": Object(_0x275925["a"])(new Set(_0x7a43d5["map"](function (_0x22f5de) {
                        var _0x25d928 = _0x199bdb;
                        return _0x22f5de["deviceUuid"];
                      }))),
                      "dataList": Object(_0x275925["a"])(new Set(_0x7a43d5["map"](function (_0x301668) {
                        var _0x30c66b = _0x199bdb;
                        return _0x301668["dataUuid"];
                      })))
                    });
                  case 0x18:
                    (_0x47ca60 = _0x296ba0["sent"])["data"] && 0x0 === _0x47ca60["data"]["code"] ? _0x480233 = _0x47ca60["data"]["list"] || [] : _0x3d7e6f = _0x47ca60["data"] && _0x47ca60["data"]["msg"] || _0x38eb38["$t"]("FlowManager.alarmReadFailed"), _0x296ba0["next"] = 0x20;
                    break;
                  case 0x1c:
                    _0x296ba0["prev"] = 0x1c, _0x296ba0["t0"] = _0x296ba0["catch"](0x15), _0x4e4d13 = _0x296ba0["t0"]["response"] && _0x296ba0["t0"]["response"]["data"], _0x3d7e6f = _0x4e4d13 && _0x4e4d13["msg"] || _0x296ba0["t0"]["message"] || _0x38eb38["$t"]("FlowManager.alarmReadFailed");
                  case 0x20:
                    _0x38eb38["debugInputs"] = _0x4c26a4["map"](function (_0xc864c7) {
                      var _0x139e3d = _0x199bdb;
                      if (["historyData", "historyAlarm", "historyStats"]["includes"](_0xc864c7["sourceType"])) {
                        var _0x4e9d8d = _0x38eb38["findOutputDevice"](_0x38eb38["outputDeviceTree"], _0xc864c7["deviceUuid"]);
                        return Object(_0x4dbd55["a"])(Object(_0x4dbd55["a"])({}, _0xc864c7), {}, {
                          "deviceName": _0xc864c7["deviceName"] || _0x4e9d8d && _0x4e9d8d["text"] || _0xc864c7["deviceUuid"],
                          "dataName": _0xc864c7["dataName"] || _0x38eb38["$t"]("FlowManager.selectedDataPoints", {
                            "count": _0xc864c7["dataUuids"]["length"]
                          }),
                          "value": _0x38eb38["$t"]("FlowManager.queryOnExecution"),
                          "rawValue": null,
                          "updatedAt": _0x38eb38["$t"]("FlowManager.queryUsesCurrentTime"),
                          "available": !0x0,
                          "eventPayload": {},
                          "error": ""
                        });
                      }
                      if (["status", "stale"]["includes"](_0xc864c7["sourceType"])) {
                        var _0x410b27 = _0x38eb38["findOutputDevice"](_0x38eb38["outputDeviceTree"], _0xc864c7["deviceUuid"]),
                          _0xafad4c = _0xc864c7["deviceName"] || _0x410b27 && _0x410b27["text"] || _0xc864c7["deviceUuid"],
                          _0x19ca29 = "status" === _0xc864c7["sourceType"] ? {
                            "deviceUuid": _0xc864c7["deviceUuid"],
                            "deviceName": _0xafad4c,
                            "status": "online",
                            "statusCode": 0x1
                          } : {
                            "deviceUuid": _0xc864c7["deviceUuid"],
                            "deviceName": _0xafad4c,
                            "dataUuid": _0xc864c7["dataUuid"],
                            "dataName": _0xc864c7["dataName"],
                            "status": "stale"
                          };
                        return Object(_0x4dbd55["a"])(Object(_0x4dbd55["a"])({}, _0xc864c7), {}, {
                          "deviceName": _0xafad4c,
                          "value": "status" === _0xc864c7["sourceType"] ? "online" : "stale",
                          "rawValue": null,
                          "updatedAt": _0x38eb38["$t"]("FlowManager.queryUsesCurrentTime"),
                          "available": !0x0,
                          "eventPayload": _0x19ca29,
                          "error": ""
                        });
                      }
                      var _0xcd6438 = _0x13a6d0[_0xc864c7["deviceUuid"]] || {
                          "data": []
                        },
                        _0x2e8d25 = _0xcd6438["data"]["find"](function (_0x29ee41) {
                          var _0x732d2f = _0x139e3d;
                          return _0x29ee41["mduid"] === _0xc864c7["dataUuid"] || _0x29ee41["uuid"] === _0xc864c7["dataUuid"] || _0x29ee41["ModelDataUuid"] === _0xc864c7["dataUuid"];
                        }) || null,
                        _0x381448 = _0x2e8d25 && Object["prototype"]["hasOwnProperty"]["call"](_0x2e8d25, "value") ? _0x2e8d25["value"] : _0x2e8d25 && _0x2e8d25["Value"],
                        _0x1280cd = "alarm" === _0xc864c7["sourceType"] && _0x480233["find"](function (_0x7232d0) {
                          var _0x5d99a7 = _0x139e3d,
                            _0x545187 = _0x7232d0["DeviceUuid"] || _0x7232d0["deviceUuid"],
                            _0x3cf97f = _0x7232d0["ModelDataUuid"] || _0x7232d0["modelDataUuid"] || _0x7232d0["DataUuid"] || _0x7232d0["dataUuid"];
                          return _0x545187 === _0xc864c7["deviceUuid"] && _0x3cf97f === _0xc864c7["dataUuid"];
                        }) || null,
                        _0x33f89d = _0x1280cd ? _0x38eb38["alarmDebugPayload"](_0x1280cd, _0xc864c7, _0x381448) : null,
                        _0x2bfaa6 = "alarm" === _0xc864c7["sourceType"] ? Boolean(_0x1280cd) : Boolean(_0x2e8d25);
                      return Object(_0x4dbd55["a"])(Object(_0x4dbd55["a"])({}, _0xc864c7), {}, {
                        "deviceName": _0xc864c7["deviceName"] || _0xcd6438["device"] && _0xcd6438["device"]["text"] || _0xc864c7["deviceUuid"],
                        "dataName": _0x2e8d25 && (_0x2e8d25["name"] || _0x2e8d25["DataName"]) || _0xc864c7["dataName"] || _0xc864c7["dataUuid"],
                        "unit": _0x2e8d25 && (_0x2e8d25["unit"] || _0x2e8d25["Unit"]) || _0xc864c7["unit"] || "",
                        "value": _0x2e8d25 ? _0x38eb38["normalizeRealtimeValue"](_0x381448) : _0x33f89d ? _0x38eb38["normalizeRealtimeValue"](_0x33f89d["realValue"]) : null,
                        "rawValue": _0x2e8d25 ? _0x381448 : null,
                        "updatedAt": _0x33f89d ? _0x33f89d["happenTime"] : _0x2e8d25 && (_0x2e8d25["UpdatedAt"] || _0x2e8d25["updatedAt"] || _0x2e8d25["UpdateTime"]) || "",
                        "available": _0x2bfaa6,
                        "eventPayload": _0x33f89d,
                        "error": "alarm" === _0xc864c7["sourceType"] ? _0x3d7e6f || (_0x1280cd ? "" : _0x38eb38["$t"]("FlowManager.noActiveAlarm")) : _0xcd6438["error"] || ""
                      });
                    }), _0x252dd5 = _0x38eb38["debugInputs"]["find"](function (_0x3cc164) {
                      var _0xab9cf7 = _0x199bdb;
                      return _0x3cc164["key"] === _0x167eab && _0x3cc164["available"];
                    }), _0x4271d3 = _0x38eb38["debugInputs"]["find"](function (_0x36a088) {
                      var _0x2b4aa2 = _0x199bdb;
                      return _0x36a088["available"];
                    }), _0x38eb38["debugInputKey"] = (_0x252dd5 || _0x4271d3 || _0x38eb38["debugInputs"][0x0] || {})["key"] || "", _0x296ba0["next"] = 0x2c;
                    break;
                  case 0x26:
                    _0x296ba0["prev"] = 0x26, _0x296ba0["t1"] = _0x296ba0["catch"](0x9), _0xd28df8 = _0x296ba0["t1"]["response"] && _0x296ba0["t1"]["response"]["data"], _0x220987 = _0xd28df8 && _0xd28df8["msg"] || _0x296ba0["t1"]["message"] || _0x38eb38["$t"]("FlowManager.realtimeReadFailed"), _0x38eb38["debugInputs"] = _0x4c26a4["map"](function (_0x5d8147) {
                      return Object(_0x4dbd55["a"])(Object(_0x4dbd55["a"])({}, _0x5d8147), {}, {
                        "value": null,
                        "rawValue": null,
                        "updatedAt": "",
                        "available": !0x1,
                        "error": _0x220987
                      });
                    }), _0x38eb38["debugInputKey"] = (_0x38eb38["debugInputs"][0x0] || {})["key"] || "";
                  case 0x2c:
                    return _0x296ba0["prev"] = 0x2c, _0x38eb38["debugInputLoading"] = !0x1, _0x296ba0["finish"](0x2c);
                  case 0x2f:
                  case "end":
                    return _0x296ba0["stop"]();
                }
              }, _0x584a94, null, [[0x9, 0x26, 0x2c, 0x2f], [0x15, 0x1c]]);
            }))();
          },
          "normalizeRealtimeValue": function (_0xd7e4d5) {
            var _0x312335 = _0x263c00;
            if ("string" != typeof _0xd7e4d5) return _0xd7e4d5;
            var _0x3831b0 = _0xd7e4d5["trim"]();
            return "true" === _0x3831b0 || "false" !== _0x3831b0 && (/^-?\d+$/["test"](_0x3831b0) ? Number["parseInt"](_0x3831b0, 0xa) : /^-?(?:\d+\.\d*|\d*\.\d+)(?:e[+-]?\d+)?$/i["test"](_0x3831b0) ? Number["parseFloat"](_0x3831b0) : _0xd7e4d5);
          },
          "debugInputLabel": function (_0x206d3c) {
            var _0x1c775e = _0x263c00,
              _0x302dd6 = ""["concat"](_0x206d3c["deviceName"] || _0x206d3c["deviceUuid"], " / ")["concat"](_0x206d3c["dataName"] || _0x206d3c["dataUuid"]),
              _0x8a00ed = {
                "alarm": "realtimeAlarmSource",
                "historyData": "historyDataSource",
                "historyAlarm": "historyAlarmSource",
                "historyStats": "historyStatsSource",
                "status": "deviceStatusSource",
                "stale": "staleSource"
              }[_0x206d3c["sourceType"]] || "deviceDataSource",
              _0x3c912c = this["$t"]("FlowManager."["concat"](_0x8a00ed));
            return _0x206d3c["available"] ? "["["concat"](_0x3c912c, "] ")["concat"](_0x302dd6, " = ")["concat"](this["displayRealtimeValue"](_0x206d3c))["concat"](_0x206d3c["unit"] ? " "["concat"](_0x206d3c["unit"]) : "") : "["["concat"](_0x3c912c, "] ")["concat"](_0x302dd6, " (")["concat"](_0x206d3c["error"] || this["$t"]("FlowManager.realtimeUnavailable"), ")");
          },
          "displayRealtimeValue": function (_0x389bed) {
            var _0x5d8eee = _0x263c00;
            return _0x389bed && _0x389bed["available"] ? null === _0x389bed["value"] ? "null" : "object" === Object(_0x43c675["a"])(_0x389bed["value"]) ? this["formatDebugValue"](_0x389bed["value"]) : String(_0x389bed["value"]) : "-";
          },
          "debugInputValueLabel": function (_0x12a32c) {
            var _0xec046d = _0x263c00;
            return this["$t"](["historyData", "historyAlarm", "historyStats"]["includes"](_0x12a32c && _0x12a32c["sourceType"]) ? "FlowManager.realtimeInput" : "FlowManager.currentValue");
          },
          "realtimeDebugRequest": function () {
            var _0x2a5875 = _0x263c00,
              _0x4ef09b = arguments,
              _0x4705f0 = this;
            return Object(_0xd99de8["a"])(Object(_0x4c823e["a"])()["mark"](function _0x52f6c2() {
              var _0x363977 = _0x2a5875,
                _0x5cdbd3,
                _0x32d55,
                _0x34e071,
                _0x477168,
                _0x5b820a,
                _0x137875;
              return Object(_0x4c823e["a"])()["wrap"](function (_0x29502d) {
                var _0x1d52b0 = _0x363977;
                for (;;) switch (_0x29502d["prev"] = _0x29502d["next"]) {
                  case 0x0:
                    return _0x5cdbd3 = _0x4ef09b["length"] > 0x0 && void 0x0 !== _0x4ef09b[0x0] ? _0x4ef09b[0x0] : "debug", _0x29502d["next"] = 0x3, _0x4705f0["refreshDebugInputs"]();
                  case 0x3:
                    if (_0x32d55 = _0x4705f0["debugSelectedInput"]) {
                      _0x29502d["next"] = 0x7;
                      break;
                    }
                    return _0x4705f0["$message"]["warning"](_0x4705f0["$t"]("FlowManager.noConfiguredRealtimeInput")), _0x29502d["abrupt"]("return", null);
                  case 0x7:
                    if (_0x32d55["available"]) {
                      _0x29502d["next"] = 0xa;
                      break;
                    }
                    return _0x4705f0["$message"]["error"](_0x32d55["error"] || _0x4705f0["$t"]("FlowManager.realtimeUnavailable")), _0x29502d["abrupt"]("return", null);
                  case 0xa:
                    return _0x34e071 = ""["concat"](_0x5cdbd3, "-")["concat"](_0x32d55["dataUuid"], "-")["concat"](Date["now"]()), _0x4705f0["debugTrace"] = _0x34e071, _0x477168 = ["historyData", "historyAlarm", "historyStats"]["includes"](_0x32d55["sourceType"]), _0x5b820a = ["status", "stale"]["includes"](_0x32d55["sourceType"]), _0x137875 = {
                      "msgType": "alarm" === _0x32d55["sourceType"] ? "ISM_REALTIME_ALARM" : _0x477168 ? "ISM_CONFIGURED_QUERY" : "status" === _0x32d55["sourceType"] ? "ISM_DEVICE_STATUS" : "stale" === _0x32d55["sourceType"] ? "ISM_DATA_STALE" : "ISM_DEVICE_DATA",
                      "traceId": _0x34e071,
                      "deviceUuid": _0x32d55["deviceUuid"],
                      "deviceName": _0x32d55["deviceName"] || "",
                      "dataUuid": _0x32d55["dataUuid"],
                      "dataName": _0x32d55["dataName"] || "",
                      "value": _0x32d55["value"]
                    }, ("alarm" === _0x32d55["sourceType"] || _0x477168 || _0x5b820a) && (_0x137875["payload"] = _0x32d55["eventPayload"]), _0x137875["startNodeId"] = _0x32d55["nodeId"], _0x29502d["abrupt"]("return", _0x137875);
                  case 0x12:
                  case "end":
                    return _0x29502d["stop"]();
                }
              }, _0x52f6c2);
            }))();
          },
          "aggregateDebugRequests": function (_0x2c5436) {
            var _0xae9d3a = _0x263c00,
              _0x23665a = this["graph"] && this["graph"]["getNodes"]()["some"](function (_0x1f1afa) {
                var _0x5259aa = _0xae9d3a;
                return "ism/dataAggregate" === (_0x1f1afa["getData"]() || {})["type"];
              }),
              _0x20b83d = this["debugSelectedInput"];
            if (!_0x23665a || !_0x20b83d || !["device", "alarm"]["includes"](_0x20b83d["sourceType"])) return [];
            var _0xd278f8 = this["debugInputs"]["filter"](function (_0x33cf8a) {
              var _0x2d39e2 = _0xae9d3a;
              return _0x33cf8a["nodeId"] === _0x20b83d["nodeId"] && _0x33cf8a["sourceType"] === _0x20b83d["sourceType"] && _0x33cf8a["available"];
            });
            return _0xd278f8["length"] < 0x2 ? [] : _0xd278f8["map"](function (_0x4f0953) {
              var _0x3ec2db = _0xae9d3a,
                _0x1738ec = {
                  "msgType": "alarm" === _0x4f0953["sourceType"] ? "ISM_REALTIME_ALARM" : "ISM_DEVICE_DATA",
                  "traceId": _0x2c5436["traceId"],
                  "deviceUuid": _0x4f0953["deviceUuid"],
                  "deviceName": _0x4f0953["deviceName"] || "",
                  "dataUuid": _0x4f0953["dataUuid"],
                  "dataName": _0x4f0953["dataName"] || "",
                  "value": _0x4f0953["value"],
                  "startNodeId": _0x4f0953["nodeId"]
                };
              return "alarm" === _0x4f0953["sourceType"] && (_0x1738ec["payload"] = _0x4f0953["eventPayload"]), _0x1738ec;
            });
          },
          "runDebug": function () {
            var _0x5914b5 = _0x263c00,
              _0x21c51d = this;
            return Object(_0xd99de8["a"])(Object(_0x4c823e["a"])()["mark"](function _0x2d093f() {
              var _0x1b47fe, _0x2579a0, _0x2f8b7e, _0x2cfa6a, _0x4ea146, _0x2d3b45, _0x2a4cf2;
              return Object(_0x4c823e["a"])()["wrap"](function (_0x3df9ca) {
                var _0x5e5fa8 = a54_0x4a72;
                for (;;) switch (_0x3df9ca["prev"] = _0x3df9ca["next"]) {
                  case 0x0:
                    if (_0x21c51d["current"] && !_0x21c51d["debugging"]) {
                      _0x3df9ca["next"] = 0x2;
                      break;
                    }
                    return _0x3df9ca["abrupt"]("return");
                  case 0x2:
                    return _0x3df9ca["next"] = 0x4, _0x21c51d["realtimeDebugRequest"]("debug");
                  case 0x4:
                    if (_0x1b47fe = _0x3df9ca["sent"]) {
                      _0x3df9ca["next"] = 0x7;
                      break;
                    }
                    return _0x3df9ca["abrupt"]("return");
                  case 0x7:
                    return _0x21c51d["debugging"] = !0x0, _0x21c51d["debugStatus"] = "", _0x21c51d["debugEvents"] = [], _0x21c51d["debugResponse"] = null, _0x21c51d["clearDebugPlayback"](), _0x3df9ca["prev"] = 0xc, _0x2579a0 = _0x21c51d["aggregateDebugRequests"](_0x1b47fe), _0x3df9ca["next"] = 0x10, Object(_0x589631["h"])(_0x21c51d["current"]["FlowUuid"] || "", _0x1b47fe, _0x21c51d["buildDSL"](), _0x2579a0);
                  case 0x10:
                    _0x2f8b7e = _0x3df9ca["sent"], _0x2cfa6a = _0x2f8b7e["data"] || {}, _0x4ea146 = _0x2cfa6a["data"] || {}, _0x21c51d["debugEvents"] = Array["isArray"](_0x4ea146["events"]) ? _0x4ea146["events"] : [], 0x0 === _0x2cfa6a["code"] ? (_0x2d3b45 = _0x21c51d["debugEvents"]["slice"]()["reverse"]()["find"](function (_0x25dcb9) {
                      var _0x3c0524 = _0x5e5fa8;
                      return "OUT" === String(_0x25dcb9["flowType"] || "")["toUpperCase"]();
                    }), _0x21c51d["debugStatus"] = "success", _0x21c51d["debugResponse"] = {
                      "message": _0x2cfa6a["msg"] || _0x21c51d["$t"]("FlowManager.debugSuccess"),
                      "output": _0x2d3b45 ? _0x21c51d["parseDebugPayload"](_0x2d3b45["messageData"]) : null,
                      "writes": _0x4ea146["writes"] || []
                    }) : (_0x21c51d["debugStatus"] = "failed", _0x21c51d["debugResponse"] = {
                      "code": _0x2cfa6a["code"],
                      "message": _0x2cfa6a["msg"] || _0x21c51d["$t"]("FlowManager.requestFailed")
                    }), _0x3df9ca["next"] = 0x1c;
                    break;
                  case 0x17:
                    _0x3df9ca["prev"] = 0x17, _0x3df9ca["t0"] = _0x3df9ca["catch"](0xc), _0x2a4cf2 = _0x3df9ca["t0"]["response"] && _0x3df9ca["t0"]["response"]["data"], _0x21c51d["debugStatus"] = "failed", _0x21c51d["debugResponse"] = {
                      "message": _0x2a4cf2 && _0x2a4cf2["msg"] || _0x3df9ca["t0"]["message"] || _0x21c51d["$t"]("FlowManager.requestFailed")
                    };
                  case 0x1c:
                    return _0x3df9ca["prev"] = 0x1c, _0x21c51d["debugging"] = !0x1, _0x21c51d["startDebugPlayback"](), _0x3df9ca["finish"](0x1c);
                  case 0x20:
                  case "end":
                    return _0x3df9ca["stop"]();
                }
              }, _0x2d093f, null, [[0xc, 0x17, 0x1c, 0x20]]);
            }))();
          },
          "parseDebugPayload": function (_0x4da2ef) {
            var _0x32bf27 = _0x263c00;
            if (null == _0x4da2ef || "" === _0x4da2ef) return null == _0x4da2ef ? null : _0x4da2ef;
            if ("string" != typeof _0x4da2ef) return _0x4da2ef;
            try {
              return JSON["parse"](_0x4da2ef);
            } catch (_0x5f34c1) {
              return _0x4da2ef;
            }
          },
          "formatDebugPayload": function (_0x5e12b9) {
            var _0x27365f = _0x263c00;
            return null == _0x5e12b9 || "" === _0x5e12b9 ? this["$t"]("FlowManager.noData") : this["formatDebugValue"](this["parseDebugPayload"](_0x5e12b9));
          },
          "formatDebugValue": function (_0x3bf33d) {
            var _0x319c4e = _0x263c00;
            try {
              return JSON["stringify"](_0x3bf33d, null, 0x2);
            } catch (_0x400e3c) {
              return String(null == _0x3bf33d ? "" : _0x3bf33d);
            }
          },
          "debugNodeData": function (_0xb12bd9) {
            var _0x40c1bc = _0x263c00,
              _0x2e21e4 = this["graph"] && this["graph"]["getCellById"](_0xb12bd9);
            return _0x2e21e4 && _0x2e21e4["isNode"] && _0x2e21e4["isNode"]() && _0x2e21e4["getData"]() || {};
          },
          "debugNodeName": function (_0x629d99) {
            var _0x487097 = _0x263c00;
            return this["debugNodeData"](_0x629d99)["name"] || _0x629d99 || this["$t"]("FlowManager.unknownNode");
          },
          "debugNodeType": function (_0x15b4b5) {
            var _0x4c1163 = _0x263c00;
            return this["debugNodeData"](_0x15b4b5)["type"] || "";
          },
          "debugDuration": function (_0x1a06b4) {
            var _0x3ee1e3 = _0x263c00;
            return _0x1a06b4["input"] && _0x1a06b4["output"] && _0x1a06b4["input"]["timestamp"] && _0x1a06b4["output"]["timestamp"] ? Math["max"](0x0, _0x1a06b4["output"]["timestamp"] - _0x1a06b4["input"]["timestamp"]) : null;
          },
          "debugTraceIcon": function (_0x168815) {
            var _0x5d0f1c = _0x263c00;
            return _0x168815["error"] ? "close-circle" : _0x168815["output"] ? "check-circle" : "loading";
          },
          "debugTraceClass": function (_0x5bbf55) {
            var _0x573357 = _0x263c00;
            return _0x5bbf55["error"] ? "debug-trace-error" : _0x5bbf55["output"] ? "debug-trace-success" : "debug-trace-running";
          },
          "debugRelationColor": function (_0x12b628, _0x6c8377) {
            var _0x3928ac = _0x263c00;
            return _0x6c8377 || ["Failure", "False"]["includes"](_0x12b628) ? "red" : ["Success", "True"]["includes"](_0x12b628) ? "green" : "blue";
          },
          "buildDebugPlaybackSteps": function () {
            var _0x5e01a8 = _0x263c00,
              _0x47e9b0 = this;
            if (!this["graph"]) return [];
            var _0x132f8c = [];
            return this["debugTraceGroups"]["forEach"](function (_0x11bc41) {
              var _0x17f838 = _0x5e01a8,
                _0xe9be05 = _0x11bc41["relation"] || "",
                _0x5e0603 = {
                  "nodeId": _0x11bc41["nodeId"],
                  "relation": _0xe9be05,
                  "error": _0x11bc41["error"] || ""
                };
              if (_0x132f8c["push"](Object(_0x4dbd55["a"])(Object(_0x4dbd55["a"])({}, _0x5e0603), {}, {
                "type": "node"
              })), _0xe9be05) {
                var _0x6db83f = _0x47e9b0["graph"]["getEdges"]()["filter"](function (_0x1e52d3) {
                  var _0x52dfc5 = _0x17f838;
                  return _0x1e52d3["getSourceCellId"]() === _0x11bc41["nodeId"] && ((_0x1e52d3["getData"]() || {})["relation"] || "Success") === _0xe9be05;
                })["map"](function (_0x3a0bc1) {
                  return _0x3a0bc1["id"];
                });
                _0x6db83f["length"] && _0x132f8c["push"](Object(_0x4dbd55["a"])(Object(_0x4dbd55["a"])({}, _0x5e0603), {}, {
                  "type": "route",
                  "edgeIds": _0x6db83f
                }));
              }
            }), _0x132f8c;
          },
          "debugPlaybackColor": function (_0x554ffc) {
            var _0x557a80 = _0x263c00;
            return _0x554ffc ? _0x554ffc["error"] || "Failure" === _0x554ffc["relation"] ? "#f5222d" : "Pending" === _0x554ffc["relation"] ? "#d48806" : ["Success", "True"]["includes"](_0x554ffc["relation"]) ? "#52c41a" : "#1677ff" : "#1677ff";
          },
          "debugCellView": function (_0x39d88c) {
            var _0x249b7f = _0x263c00;
            return this["graph"] && _0x39d88c && this["graph"]["findViewByCell"] ? this["graph"]["findViewByCell"](_0x39d88c) : null;
          },
          "clearDebugPlaybackClasses": function () {
            var _0x56cdbd = _0x263c00,
              _0x46fb96 = this;
            this["graph"] && (this["graph"]["getNodes"]()["forEach"](function (_0x3bdf59) {
              var _0x41d9e1 = _0x56cdbd,
                _0x50e2b6 = _0x46fb96["debugCellView"](_0x3bdf59);
              _0x50e2b6 && _0x50e2b6["removeClass"](["flow-debug-node-current", "flow-debug-node-waiting", "flow-debug-node-error", "flow-debug-playback-paused"]);
            }), this["graph"]["getEdges"]()["forEach"](function (_0x44424d) {
              var _0x2172be = _0x56cdbd,
                _0x47df92 = _0x46fb96["debugCellView"](_0x44424d);
              _0x47df92 && _0x47df92["removeClass"](["flow-debug-edge-current", "flow-debug-playback-paused"]);
            }));
          },
          "resetDebugPlaybackVisuals": function () {
            var _0x49b7a1 = _0x263c00,
              _0xe0ece8 = this;
            this["graph"] && (this["clearDebugPlaybackClasses"](), this["graph"]["getNodes"]()["forEach"](function (_0x17fa28) {
              var _0xd5afe3 = _0x49b7a1,
                _0x49751b = _0x17fa28["getData"]() || {},
                _0x1179b5 = _0xe0ece8["components"]["find"](function (_0x361e07) {
                  var _0x3f5745 = _0xd5afe3;
                  return _0x361e07["type"] === _0x49751b["type"];
                }) || {},
                _0x27eae1 = _0xe0ece8["nodeColor"](_0xe0ece8["componentCategory"](_0x1179b5), _0x49751b["type"]);
              _0x17fa28["attr"]("body/stroke", _0x27eae1["stroke"]), _0x17fa28["attr"]("body/strokeWidth", 0x1);
            }), this["graph"]["getEdges"]()["forEach"](function (_0x8cea6e) {
              var _0x198a75 = _0x49b7a1;
              _0x8cea6e["attr"]("line/stroke", "#909090"), _0x8cea6e["attr"]("line/strokeWidth", 0x2), _0x8cea6e["attr"]("line/strokeDasharray", ""), _0x8cea6e["attr"]("line/targetMarker/fill", "#909090"), _0x8cea6e["attr"]("line/targetMarker/stroke", "#909090");
            }), this["debugPlaybackActiveEdges"] = []);
          },
          "stopDebugPlaybackTimer": function () {
            var _0x694e06 = _0x263c00;
            this["debugPlaybackTimer"] && (window["clearTimeout"](this["debugPlaybackTimer"]), this["debugPlaybackTimer"] = null);
          },
          "startDebugPlayback": function () {
            var _0x465110 = _0x263c00;
            this["stopDebugPlaybackTimer"](), this["resetDebugPlaybackVisuals"](), this["debugPlaybackSteps"] = this["buildDebugPlaybackSteps"](), this["debugPlaybackIndex"] = -0x1, this["debugPlaybackSteps"]["length"] ? (this["debugPlaybackState"] = "playing", this["playNextDebugStep"]()) : this["debugPlaybackState"] = "idle";
          },
          "playNextDebugStep": function () {
            var _0x566a11 = _0x263c00,
              _0x5b6fed = this;
            if (this["stopDebugPlaybackTimer"](), "playing" === this["debugPlaybackState"]) {
              this["debugPlaybackIndex"] >= 0x0 && this["settleDebugPlaybackStep"](this["debugPlaybackSteps"][this["debugPlaybackIndex"]]);
              var _0x3b93cc = this["debugPlaybackIndex"] + 0x1;
              _0x3b93cc >= this["debugPlaybackSteps"]["length"] ? this["debugPlaybackState"] = "completed" : (this["debugPlaybackIndex"] = _0x3b93cc, this["applyDebugPlaybackStep"](this["debugPlaybackSteps"][_0x3b93cc]), this["debugPlaybackTimer"] = window["setTimeout"](function () {
                var _0x4a8f7d = _0x566a11;
                return _0x5b6fed["playNextDebugStep"]();
              }, 0x352));
            }
          },
          "applyDebugPlaybackStep": function (_0x5e1a46) {
            var _0x491010 = _0x263c00,
              _0x9405df = this;
            if (this["graph"] && _0x5e1a46) {
              var _0x34e7c5 = this["debugPlaybackColor"](_0x5e1a46),
                _0xdb858b = this["graph"]["getCellById"](_0x5e1a46["nodeId"]);
              if (_0xdb858b && _0xdb858b["isNode"] && _0xdb858b["isNode"]()) {
                _0xdb858b["attr"]("body/stroke", _0x34e7c5), _0xdb858b["attr"]("body/strokeWidth", 0x4);
                var _0x3dc262 = this["debugCellView"](_0xdb858b);
                _0x3dc262 && (_0x3dc262["addClass"]("flow-debug-node-current"), "Pending" === _0x5e1a46["relation"] && _0x3dc262["addClass"]("flow-debug-node-waiting"), (_0x5e1a46["error"] || "Failure" === _0x5e1a46["relation"]) && _0x3dc262["addClass"]("flow-debug-node-error"));
              }
              "route" === _0x5e1a46["type"] && (this["debugPlaybackActiveEdges"] = _0x5e1a46["edgeIds"] || [], this["debugPlaybackActiveEdges"]["forEach"](function (_0x405f16) {
                var _0x4f63b7 = _0x491010,
                  _0x4b5741 = _0x9405df["graph"]["getCellById"](_0x405f16);
                if (_0x4b5741 && _0x4b5741["isEdge"] && _0x4b5741["isEdge"]()) {
                  _0x4b5741["attr"]("line/stroke", _0x34e7c5), _0x4b5741["attr"]("line/strokeWidth", 0x3), _0x4b5741["attr"]("line/strokeDasharray", "9 7"), _0x4b5741["attr"]("line/targetMarker/fill", _0x34e7c5), _0x4b5741["attr"]("line/targetMarker/stroke", _0x34e7c5);
                  var _0x3bc150 = _0x9405df["debugCellView"](_0x4b5741);
                  _0x3bc150 && _0x3bc150["addClass"]("flow-debug-edge-current");
                }
              }));
            }
          },
          "settleDebugPlaybackStep": function (_0x5e0e8f) {
            var _0x24792f = _0x263c00,
              _0x3c50cf = this;
            if (this["graph"] && _0x5e0e8f) {
              var _0x427338 = this["debugPlaybackColor"](_0x5e0e8f),
                _0x49c884 = this["graph"]["getCellById"](_0x5e0e8f["nodeId"]);
              if (_0x49c884 && _0x49c884["isNode"] && _0x49c884["isNode"]()) {
                _0x49c884["attr"]("body/stroke", _0x427338), _0x49c884["attr"]("body/strokeWidth", 0x3);
                var _0x26d4be = this["debugCellView"](_0x49c884);
                _0x26d4be && _0x26d4be["removeClass"](["flow-debug-node-current", "flow-debug-node-waiting", "flow-debug-node-error"]);
              }
              (_0x5e0e8f["edgeIds"] || [])["forEach"](function (_0x1402db) {
                var _0x4b4897 = _0x24792f,
                  _0x4ec148 = _0x3c50cf["graph"]["getCellById"](_0x1402db);
                if (_0x4ec148 && _0x4ec148["isEdge"] && _0x4ec148["isEdge"]()) {
                  _0x4ec148["attr"]("line/stroke", _0x427338), _0x4ec148["attr"]("line/strokeWidth", 0x3), _0x4ec148["attr"]("line/strokeDasharray", "");
                  var _0x1df976 = _0x3c50cf["debugCellView"](_0x4ec148);
                  _0x1df976 && _0x1df976["removeClass"](["flow-debug-edge-current", "flow-debug-playback-paused"]);
                }
              }), this["debugPlaybackActiveEdges"] = [];
            }
          },
          "setDebugPlaybackPaused": function (_0x1a551f) {
            var _0x39a9b4 = _0x263c00,
              _0x315927 = this,
              _0x11cc21 = this["debugPlaybackSteps"][this["debugPlaybackIndex"]];
            if (_0x11cc21 && this["graph"]) {
              var _0x208efb = this["graph"]["getCellById"](_0x11cc21["nodeId"]),
                _0x54bfa2 = _0x208efb && this["debugCellView"](_0x208efb);
              _0x54bfa2 && (_0x1a551f ? _0x54bfa2["addClass"]("flow-debug-playback-paused") : _0x54bfa2["removeClass"]("flow-debug-playback-paused")), this["debugPlaybackActiveEdges"]["forEach"](function (_0x5d7d77) {
                var _0x3e6b01 = _0x39a9b4,
                  _0x3d1dbb = _0x315927["graph"]["getCellById"](_0x5d7d77);
                if (_0x3d1dbb) {
                  var _0x3f101a = _0x315927["debugCellView"](_0x3d1dbb);
                  _0x3f101a && (_0x1a551f ? _0x3f101a["addClass"]("flow-debug-playback-paused") : _0x3f101a["removeClass"]("flow-debug-playback-paused"));
                }
              });
            }
          },
          "toggleDebugPlayback": function () {
            var _0x6aa028 = _0x263c00,
              _0x117fdd = this;
            if ("playing" === this["debugPlaybackState"]) return this["debugPlaybackState"] = "paused", this["stopDebugPlaybackTimer"](), void this["setDebugPlaybackPaused"](!0x0);
            "paused" === this["debugPlaybackState"] && (this["debugPlaybackState"] = "playing", this["setDebugPlaybackPaused"](!0x1), this["debugPlaybackTimer"] = window["setTimeout"](function () {
              var _0xfdeded = _0x6aa028;
              return _0x117fdd["playNextDebugStep"]();
            }, 0x78));
          },
          "replayDebugPlayback": function () {
            var _0x3197be = _0x263c00;
            this["debugPlaybackSteps"]["length"] && (this["stopDebugPlaybackTimer"](), this["resetDebugPlaybackVisuals"](), this["debugPlaybackIndex"] = -0x1, this["debugPlaybackState"] = "playing", this["playNextDebugStep"]());
          },
          "clearDebugPlayback": function () {
            var _0x5c4a64 = _0x263c00;
            this["stopDebugPlaybackTimer"](), this["resetDebugPlaybackVisuals"](), this["debugPlaybackSteps"] = [], this["debugPlaybackIndex"] = -0x1, this["debugPlaybackState"] = "idle";
          },
          "openQuickEdit": function (_0x19e7c0) {
            var _0x54c9d6 = _0x263c00,
              _0x5d8761 = this;
            return Object(_0xd99de8["a"])(Object(_0x4c823e["a"])()["mark"](function _0x649037() {
              var _0x3b8954;
              return Object(_0x4c823e["a"])()["wrap"](function (_0x4183dc) {
                var _0x2be127 = a54_0x4a72;
                for (;;) switch (_0x4183dc["prev"] = _0x4183dc["next"]) {
                  case 0x0:
                    return _0x4183dc["next"] = 0x2, Object(_0x589631["c"])(_0x19e7c0["FlowUuid"]);
                  case 0x2:
                    _0x3b8954 = _0x4183dc["sent"], _0x5d8761["quickEditForm"] = Object(_0x4dbd55["a"])({}, _0x3b8954["data"]["data"]), _0x5d8761["quickEditVisible"] = !0x0;
                  case 0x5:
                  case "end":
                    return _0x4183dc["stop"]();
                }
              }, _0x649037);
            }))();
          },
          "saveQuickEdit": function () {
            var _0x294944 = _0x263c00,
              _0x4b4822 = this;
            return Object(_0xd99de8["a"])(Object(_0x4c823e["a"])()["mark"](function _0x548ce3() {
              var _0x1ac329 = _0x294944,
                _0x56c0ad;
              return Object(_0x4c823e["a"])()["wrap"](function (_0x13bc26) {
                var _0xd94fc1 = _0x1ac329;
                for (;;) switch (_0x13bc26["prev"] = _0x13bc26["next"]) {
                  case 0x0:
                    if (_0x4b4822["quickEditForm"]["Name"] && _0x4b4822["quickEditForm"]["Name"]["trim"]()) {
                      _0x13bc26["next"] = 0x2;
                      break;
                    }
                    return _0x13bc26["abrupt"]("return");
                  case 0x2:
                    return _0x4b4822["quickEditing"] = !0x0, _0x13bc26["prev"] = 0x3, _0x13bc26["next"] = 0x6, Object(_0x589631["g"])(_0x4b4822["quickEditForm"]);
                  case 0x6:
                    0x0 === (_0x56c0ad = _0x13bc26["sent"])["data"]["code"] ? (_0x4b4822["quickEditVisible"] = !0x1, _0x4b4822["$message"]["success"](_0x4b4822["$t"]("FlowManager.saveDraftSuccess")), _0x4b4822["refresh"]()) : _0x4b4822["$message"]["error"](_0x56c0ad["data"]["msg"] || _0x4b4822["$t"]("FlowManager.requestFailed"));
                  case 0x8:
                    return _0x13bc26["prev"] = 0x8, _0x4b4822["quickEditing"] = !0x1, _0x13bc26["finish"](0x8);
                  case 0xb:
                  case "end":
                    return _0x13bc26["stop"]();
                }
              }, _0x548ce3, null, [[0x3,, 0x8, 0xb]]);
            }))();
          },
          "ports": function () {
            var _0x336c5a = _0x263c00,
              _0x5d048a = arguments["length"] > 0x0 && void 0x0 !== arguments[0x0] ? arguments[0x0] : {};
            return {
              "groups": {
                "in": {
                  "position": "left",
                  "attrs": {
                    "circle": {
                      "r": 0x5,
                      "magnet": "passive",
                      "stroke": "#9aa8b5",
                      "strokeWidth": 1.5,
                      "fill": "#fff"
                    }
                  }
                },
                "out": {
                  "position": "right",
                  "attrs": {
                    "circle": {
                      "r": 0x5,
                      "magnet": !0x0,
                      "stroke": "#0f9d8c",
                      "strokeWidth": 1.5,
                      "fill": "#fff"
                    }
                  }
                }
              },
              "items": []["concat"](Object(_0x275925["a"])(_0x5d048a["notInput"] || "ec" === _0x5d048a["componentKind"] ? [] : [{
                "id": "in",
                "group": "in"
              }]), Object(_0x275925["a"])(_0x5d048a["notOutput"] ? [] : [{
                "id": "out",
                "group": "out"
              }]))
            };
          },
          "addCondition": function () {
            var _0x560d7c = _0x263c00,
              _0x4f5a2b = arguments["length"] > 0x0 && void 0x0 !== arguments[0x0] ? arguments[0x0] : 0x104,
              _0x5c295d = arguments["length"] > 0x1 && void 0x0 !== arguments[0x1] ? arguments[0x1] : 0xdc;
            return this["addNode"]("exprFilter", this["$t"]("FlowManager.conditionName"), {
              "expr": "msg.value > 80"
            }, _0x4f5a2b, _0x5c295d);
          },
          "addInput": function () {
            var _0x415bcb = _0x263c00,
              _0x11db6e = arguments["length"] > 0x0 && void 0x0 !== arguments[0x0] ? arguments[0x0] : 0xb4,
              _0x476943 = arguments["length"] > 0x1 && void 0x0 !== arguments[0x1] ? arguments[0x1] : 0xdc;
            return this["addNode"]("ism/deviceInput", this["$t"]("FlowManager.inputName"), {
              "deviceUuid": "",
              "dataUuids": []
            }, _0x11db6e, _0x476943);
          },
          "addOutput": function () {
            var _0x7130fb = _0x263c00,
              _0x45725c = arguments["length"] > 0x0 && void 0x0 !== arguments[0x0] ? arguments[0x0] : 0x208,
              _0x3d0ac2 = arguments["length"] > 0x1 && void 0x0 !== arguments[0x1] ? arguments[0x1] : 0xdc;
            return this["addNode"]("ism/deviceOutput", this["$t"]("FlowManager.outputName"), {
              "deviceUuid": "",
              "dataUuid": "",
              "value": "${msg.value}"
            }, _0x45725c, _0x3d0ac2);
          },
          "loadDemo": function () {
            var _0x25ceeb = _0x263c00,
              _0xb79b48 = this,
              _0x43342b = function () {
                var _0x1dbb19 = a54_0x4a72;
                _0xb79b48["graph"]["clearCells"]();
                var _0x18ef64 = _0xb79b48["addCondition"](0xb4, 0xb4),
                  _0x295593 = _0xb79b48["components"]["find"](function (_0x4e1f0d) {
                    var _0x4e2b86 = _0x1dbb19;
                    return "metadataTransform" === _0x4e1f0d["type"];
                  }) || {},
                  _0x5b3985 = _0xb79b48["components"]["find"](function (_0x262a0c) {
                    var _0x98f165 = _0x1dbb19;
                    return "end" === _0x262a0c["type"];
                  }) || {},
                  _0x231a9c = _0xb79b48["addNode"]("metadataTransform", _0xb79b48["componentLabel"](_0x295593) || "metadataTransform", {
                    "mapping": {
                      "alarm": "\"temperature_high\""
                    },
                    "isNew": !0x1
                  }, 0x1c2, 0x78, null, _0x295593),
                  _0x20522f = _0xb79b48["addNode"]("end", _0xb79b48["$t"]("FlowManager.demoAlarmEnd"), {}, 0x2d0, 0x78, null, _0x5b3985),
                  _0x448ff1 = _0xb79b48["addNode"]("end", _0xb79b48["$t"]("FlowManager.demoNormalEnd"), {}, 0x1c2, 0x12c, null, _0x5b3985);
                _0xb79b48["addDemoEdge"](_0x18ef64, _0x231a9c, "True"), _0xb79b48["addDemoEdge"](_0x18ef64, _0x448ff1, "False"), _0xb79b48["addDemoEdge"](_0x231a9c, _0x20522f, "Success");
              };
            if (!this["graph"]["getCells"]()["length"]) return _0x43342b();
            this["$confirm"]({
              "title": this["$t"]("FlowManager.demoConfirm"),
              "onOk": _0x43342b
            });
          },
          "addDemoEdge": function (_0x2d61ae, _0x38e69b, _0x3192d8) {
            var _0x3d85c2 = _0x263c00,
              _0x328a70 = this["graph"]["addEdge"]({
                "source": {
                  "cell": _0x2d61ae["id"],
                  "port": "out"
                },
                "target": {
                  "cell": _0x38e69b["id"],
                  "port": "in"
                },
                "attrs": {
                  "line": {
                    "stroke": "#909090",
                    "strokeWidth": 0x2,
                    "targetMarker": {
                      "name": "block",
                      "width": 0x8,
                      "height": 0x6
                    }
                  }
                }
              });
            return this["updateEdgeLabel"](_0x328a70, _0x3192d8), _0x328a70;
          },
          "addCatalogNode": function (_0x5e2fb8) {
            var _0x573501 = _0x263c00,
              _0x33a845 = this,
              _0x5f0651 = {};
            return (_0x5e2fb8["fields"] || [])["forEach"](function (_0x4f803f) {
              var _0x37a09e = _0x573501;
              _0x33a845["hasOfficialDefault"](_0x4f803f["defaultValue"]) && (_0x5f0651[_0x4f803f["name"]] = _0x33a845["cloneFieldValue"](_0x4f803f["defaultValue"]));
            }), this["addNode"](_0x5e2fb8["type"], this["componentLabel"](_0x5e2fb8), _0x5f0651, 0xdc + 0x50 * Math["random"](), 0xa0 + 0x64 * Math["random"](), null, _0x5e2fb8);
          },
          "startComponentDrag": function (_0x35d4f8, _0x3bc4d6) {
            var _0x4b6aa2 = _0x263c00;
            if (_0x35d4f8["unsafe"]) return _0x3bc4d6["preventDefault"]();
            this["draggingComponent"] = _0x35d4f8, _0x3bc4d6["dataTransfer"]["effectAllowed"] = "copy", _0x3bc4d6["dataTransfer"]["setData"]("text/plain", _0x35d4f8["type"]);
          },
          "dropComponent": function (_0x52b8b5) {
            var _0x346ec9 = _0x263c00,
              _0x5315b1 = this,
              _0x3f642e = _0x52b8b5["dataTransfer"]["getData"]("text/plain"),
              _0x5180af = this["draggingComponent"] || this["components"]["find"](function (_0xdf79a8) {
                var _0x392d6d = _0x346ec9;
                return _0xdf79a8["type"] === _0x3f642e;
              });
            if (this["draggingComponent"] = null, _0x5180af && !_0x5180af["unsafe"] && this["graph"]) {
              var _0x33d23a = this["graph"]["clientToLocal"](_0x52b8b5["clientX"], _0x52b8b5["clientY"]),
                _0x5f4ac9 = {};
              (_0x5180af["fields"] || [])["forEach"](function (_0x8c208a) {
                var _0x221a37 = _0x346ec9;
                _0x5315b1["hasOfficialDefault"](_0x8c208a["defaultValue"]) && (_0x5f4ac9[_0x8c208a["name"]] = _0x5315b1["cloneFieldValue"](_0x8c208a["defaultValue"]));
              }), this["addNode"](_0x5180af["type"], this["componentLabel"](_0x5180af), _0x5f4ac9, _0x33d23a["x"] - 0x55, _0x33d23a["y"] - 0x1b, null, _0x5180af);
            }
          },
          "addNode": function (_0x55350a, _0x48a826, _0x45798b, _0x5b2f24, _0x229e81, _0x4002a9, _0x376d5b, _0x5731c0) {
            var _0x5cdcdc = _0x263c00;
            _0x376d5b = _0x376d5b || this["components"]["find"](function (_0xaa6c5c) {
              var _0x5b413c = _0x5cdcdc;
              return _0xaa6c5c["type"] === _0x55350a;
            }) || {}, _0x45798b = this["normalizeDataPointConfiguration"](_0x55350a, _0x45798b);
            var _0xf6c93a = this["resolveNodeRelationTypes"](_0x55350a, _0x45798b, _0x376d5b["relationTypes"], _0x376d5b["relationTypeDynamics"]),
              _0x1cadd1 = this["nodeColor"](this["componentCategory"](_0x376d5b), _0x55350a);
            return this["graph"]["addNode"]({
              "id": _0x4002a9,
              "x": _0x5b2f24,
              "y": _0x229e81,
              "width": 0xb8,
              "height": 0x3e,
              "shape": "rect",
              "ports": this["ports"](_0x376d5b),
              "attrs": {
                "body": {
                  "fill": _0x1cadd1["fill"],
                  "stroke": _0x1cadd1["stroke"],
                  "strokeWidth": 1.5,
                  "rx": 0xa,
                  "ry": 0xa
                },
                "label": {
                  "text": _0x48a826,
                  "fill": "#21313c",
                  "fontSize": 0xd,
                  "fontWeight": 0x258,
                  "refX": 0x5c,
                  "refY": 0x1f,
                  "textAnchor": "middle",
                  "textVerticalAnchor": "middle"
                }
              },
              "data": {
                "type": _0x55350a,
                "name": _0x48a826,
                "configuration": _0x45798b,
                "fields": _0x376d5b["fields"] || [],
                "toolOptions": _0x376d5b["toolOptions"] || [],
                "aiProviders": _0x376d5b["aiProviders"] || [],
                "aiEmbeddingProviders": _0x376d5b["aiEmbeddingProviders"] || [],
                "relationTypes": _0xf6c93a,
                "relationTypeDynamics": Boolean(_0x376d5b["relationTypeDynamics"]),
                "relationTypeAllowCreate": Boolean(_0x376d5b["relationTypeAllowCreate"]),
                "relationTypeLabels": _0x376d5b["relationTypeLabels"] || {},
                "notInput": Boolean(_0x376d5b["notInput"] || "ec" === _0x376d5b["componentKind"]),
                "notOutput": Boolean(_0x376d5b["notOutput"]),
                "nodeType": _0x376d5b["nodeType"] || ("ec" === _0x376d5b["componentKind"] ? "endpoint-node" : "simple-node"),
                "componentKind": _0x376d5b["componentKind"] || "",
                "routerForm": _0x376d5b["routerForm"] || _0x376d5b["router"] || null,
                "routers": _0x376d5b["routers"] || [],
                "additionalInfo": _0x5731c0 || {}
              }
            });
          },
          "selectNode": function (_0x370b8e) {
            var _0x4db2bc = _0x263c00,
              _0x56daed = this;
            this["selectedNode"] = _0x370b8e, this["selectedEdge"] = null;
            var _0x1de99e = _0x370b8e["getData"](),
              _0x4cb250 = Object(_0x4dbd55["a"])({}, _0x1de99e["configuration"] || {});
            (_0x1de99e["fields"] || [])["forEach"](function (_0x56f33d) {
              var _0xcfcdd1 = _0x4db2bc;
              !Object["prototype"]["hasOwnProperty"]["call"](_0x4cb250, _0x56f33d["name"]) && _0x56daed["hasOfficialDefault"](_0x56f33d["defaultValue"]) && (_0x4cb250[_0x56f33d["name"]] = _0x56daed["cloneFieldValue"](_0x56f33d["defaultValue"]));
            }), this["nodeForm"] = {
              "type": _0x1de99e["type"],
              "name": _0x1de99e["name"],
              "configuration": _0x4cb250,
              "fields": _0x1de99e["fields"] || [],
              "toolOptions": _0x1de99e["toolOptions"] || [],
              "aiProviders": _0x1de99e["aiProviders"] || [],
              "aiEmbeddingProviders": _0x1de99e["aiEmbeddingProviders"] || [],
              "relationTypes": _0x1de99e["relationTypes"] || [],
              "relationTypeDynamics": Boolean(_0x1de99e["relationTypeDynamics"]),
              "relationTypeAllowCreate": Boolean(_0x1de99e["relationTypeAllowCreate"]),
              "relationTypeLabels": _0x1de99e["relationTypeLabels"] || {},
              "componentKind": _0x1de99e["componentKind"] || "",
              "routerForm": JSON["parse"](JSON["stringify"](_0x1de99e["routerForm"] || null)),
              "routers": JSON["parse"](JSON["stringify"](_0x1de99e["routers"] || [])),
              "additionalInfo": JSON["parse"](JSON["stringify"](_0x1de99e["additionalInfo"] || {}))
            }, this["syncProviderModelOptions"](_0x4cb250["provider"]), JSON["stringify"](_0x4cb250) !== JSON["stringify"](_0x1de99e["configuration"] || {}) && _0x370b8e["setData"](Object(_0x4dbd55["a"])(Object(_0x4dbd55["a"])({}, _0x1de99e), {}, {
              "configuration": _0x4cb250
            })), this["propertiesVisible"] = !0x0, this["$nextTick"](function () {
              var _0x552ae3 = _0x4db2bc;
              return _0x56daed["updateNodeActionPosition"]();
            });
          },
          "updateNodeActionPosition": function () {
            var _0x548be5 = _0x263c00;
            if (this["graph"] && this["selectedNode"] && this["$refs"]["designer"]) {
              var _0x67ba45 = this["graph"]["localToClient"](this["selectedNode"]["getBBox"]()),
                _0x5b51f4 = this["$refs"]["designer"]["getBoundingClientRect"](),
                _0x4690df = _0x67ba45["y"] - _0x5b51f4["top"] >= 0x34;
              this["nodeActionStyle"] = {
                "visibility": "visible",
                "left": ""["concat"](_0x67ba45["x"] - _0x5b51f4["left"] + _0x67ba45["width"] / 0x2, "px"),
                "top": ""["concat"](_0x4690df ? _0x67ba45["y"] - _0x5b51f4["top"] - 0x8 : _0x67ba45["y"] - _0x5b51f4["top"] + _0x67ba45["height"] + 0x8, "px"),
                "transform": _0x4690df ? "translate(-50%, -100%)" : "translate(-50%, 0)"
              };
            } else this["nodeActionStyle"] = {
              "visibility": "hidden"
            };
          },
          "editSelectedNode": function () {
            var _0x20d332 = _0x263c00;
            this["selectedNode"] && (this["propertiesVisible"] = !0x0, this["selectNode"](this["selectedNode"]), this["resizeGraph"]());
          },
          "runSelectedNode": function (_0x50253e) {
            var _0xf7295b = _0x263c00,
              _0x4140b0 = this;
            return Object(_0xd99de8["a"])(Object(_0x4c823e["a"])()["mark"](function _0x1e0558() {
              var _0x4a4f2a = _0xf7295b,
                _0x3d9511,
                _0x24a6de,
                _0x2e4a5f,
                _0x2f4b33;
              return Object(_0x4c823e["a"])()["wrap"](function (_0x5f45ce) {
                var _0x990436 = _0x4a4f2a;
                for (;;) switch (_0x5f45ce["prev"] = _0x5f45ce["next"]) {
                  case 0x0:
                    if (_0x4140b0["current"] && _0x4140b0["selectedNode"] && !_0x4140b0["selectedNodeIsEndpoint"] && !_0x4140b0["nodeExecuting"]) {
                      _0x5f45ce["next"] = 0x2;
                      break;
                    }
                    return _0x5f45ce["abrupt"]("return");
                  case 0x2:
                    if (_0x4140b0["validateRequiredFields"]()) {
                      _0x5f45ce["next"] = 0x4;
                      break;
                    }
                    return _0x5f45ce["abrupt"]("return");
                  case 0x4:
                    return _0x4140b0["nodeExecuting"] = !0x0, _0x4140b0["nodeExecutionMode"] = _0x50253e ? "only" : "from", _0x5f45ce["prev"] = 0x6, _0x5f45ce["next"] = 0x9, _0x4140b0["realtimeDebugRequest"]("node");
                  case 0x9:
                    if (_0x3d9511 = _0x5f45ce["sent"]) {
                      _0x5f45ce["next"] = 0xc;
                      break;
                    }
                    return _0x5f45ce["abrupt"]("return");
                  case 0xc:
                    return _0x24a6de = Object(_0x4dbd55["a"])(Object(_0x4dbd55["a"])({}, _0x3d9511), {}, {
                      "startNodeId": _0x4140b0["selectedNode"]["id"],
                      "onlyNode": _0x50253e
                    }), _0x5f45ce["next"] = 0xf, Object(_0x589631["h"])(_0x4140b0["current"]["FlowUuid"] || "", _0x24a6de, _0x4140b0["buildDSL"]());
                  case 0xf:
                    0x0 === (_0x2e4a5f = _0x5f45ce["sent"])["data"]["code"] ? _0x4140b0["$message"]["success"](_0x4140b0["$t"](_0x50253e ? "FlowManager.runOnlyNodeSuccess" : "FlowManager.runFromNodeSuccess")) : _0x4140b0["$message"]["error"](_0x2e4a5f["data"]["msg"] || _0x4140b0["$t"]("FlowManager.nodeRunFailed")), _0x5f45ce["next"] = 0x17;
                    break;
                  case 0x13:
                    _0x5f45ce["prev"] = 0x13, _0x5f45ce["t0"] = _0x5f45ce["catch"](0x6), _0x2f4b33 = _0x5f45ce["t0"]["response"] && _0x5f45ce["t0"]["response"]["data"], _0x4140b0["$message"]["error"](_0x2f4b33 && _0x2f4b33["msg"] || _0x5f45ce["t0"]["message"] || _0x4140b0["$t"]("FlowManager.nodeRunFailed"));
                  case 0x17:
                    return _0x5f45ce["prev"] = 0x17, _0x4140b0["nodeExecuting"] = !0x1, _0x4140b0["nodeExecutionMode"] = "", _0x5f45ce["finish"](0x17);
                  case 0x1b:
                  case "end":
                    return _0x5f45ce["stop"]();
                }
              }, _0x1e0558, null, [[0x6, 0x13, 0x17, 0x1b]]);
            }))();
          },
          "applyNodeForm": function () {
            var _0x315d31 = _0x263c00;
            if (this["selectedNode"]) {
              var _0x343fa4 = this["nodeForm"],
                _0x2dcb1a = _0x343fa4["type"],
                _0x12107f = _0x343fa4["name"],
                _0x14d4e7 = _0x343fa4["configuration"],
                _0x320349 = _0x343fa4["fields"],
                _0x3478bb = _0x343fa4["toolOptions"],
                _0x13d1fb = _0x343fa4["aiProviders"],
                _0x40946b = _0x343fa4["aiEmbeddingProviders"],
                _0x3c6103 = _0x343fa4["additionalInfo"],
                _0x1d7331 = _0x343fa4["componentKind"],
                _0x3e7265 = _0x343fa4["routerForm"],
                _0x2e3f0a = _0x343fa4["routers"],
                _0x3f2557 = _0x343fa4["relationTypeDynamics"],
                _0xc6df54 = _0x343fa4["relationTypeAllowCreate"],
                _0x28efc1 = _0x343fa4["relationTypeLabels"],
                _0x265654 = this["selectedNode"]["getData"](),
                _0x4c3dc3 = this["resolveNodeRelationTypes"](_0x2dcb1a, _0x14d4e7, this["nodeForm"]["relationTypes"] || _0x265654["relationTypes"], _0x3f2557);
              this["nodeForm"]["relationTypes"] = _0x4c3dc3, this["selectedNode"]["setData"](Object(_0x4dbd55["a"])(Object(_0x4dbd55["a"])({}, _0x265654), {}, {
                "type": _0x2dcb1a,
                "name": _0x12107f,
                "configuration": _0x14d4e7,
                "fields": _0x320349,
                "toolOptions": _0x3478bb,
                "aiProviders": _0x13d1fb,
                "aiEmbeddingProviders": _0x40946b,
                "additionalInfo": _0x3c6103,
                "componentKind": _0x1d7331,
                "routerForm": _0x3e7265,
                "routers": _0x2e3f0a,
                "relationTypes": _0x4c3dc3,
                "relationTypeDynamics": _0x3f2557,
                "relationTypeAllowCreate": _0xc6df54,
                "relationTypeLabels": _0x28efc1
              })), this["selectedNode"]["attr"]("label/text", _0x12107f);
            }
          },
          "resolveNodeRelationTypes": function (_0x37662e, _0x3f08d6, _0x1559f6, _0x4cc2cc) {
            var _0x306ffe = _0x263c00,
              _0x2a6983 = (Array["isArray"](_0x1559f6) ? _0x1559f6 : [])["map"](function (_0x2fa152) {
                var _0x54fc8a = _0x306ffe;
                return "object" === Object(_0x43c675["a"])(_0x2fa152) ? _0x2fa152["value"] : _0x2fa152;
              })["filter"](Boolean);
            if (!_0x4cc2cc || !["switch", "inclusive"]["includes"](_0x37662e)) return Object(_0x275925["a"])(new Set(_0x2a6983));
            var _0x2d0e04 = (Array["isArray"](_0x3f08d6 && _0x3f08d6["cases"]) ? _0x3f08d6["cases"] : [])["map"](function (_0x334e5a) {
              var _0x1f98aa = _0x306ffe;
              return _0x334e5a && null != _0x334e5a["then"] ? String(_0x334e5a["then"])["trim"]() : "";
            })["filter"](Boolean);
            return Object(_0x275925["a"])(new Set([]["concat"](Object(_0x275925["a"])(_0x2d0e04), ["Default", "Failure"])));
          },
          "isMultiDataPointType": function (_0x9b779b) {
            var _0x5b6db9 = _0x263c00;
            return ["ism/deviceInput", "ism/realtimeAlarm", "ism/historyData", "ism/historyAlarm", "ism/staleDetector", "ism/historyStats"]["includes"](_0x9b779b);
          },
          "dataPointName": function (_0x4eb0a7) {
            var _0x430dc1 = _0x263c00;
            return _0x4eb0a7 && this["$te"] && this["$te"](_0x4eb0a7) ? this["$t"](_0x4eb0a7) : _0x4eb0a7 || "";
          },
          "normalizeDataPointConfiguration": function (_0x114e6f, _0x4678d6) {
            var _0x639b77 = _0x263c00,
              _0x5d2d00 = Object(_0x4dbd55["a"])({}, _0x4678d6 || {});
            if (!this["isMultiDataPointType"](_0x114e6f)) return _0x5d2d00;
            var _0x4b0cd8 = Array["isArray"](_0x5d2d00["dataUuids"]) ? _0x5d2d00["dataUuids"] : _0x5d2d00["dataUuid"] ? [_0x5d2d00["dataUuid"]] : [];
            return _0x5d2d00["dataUuids"] = Object(_0x275925["a"])(new Set(_0x4b0cd8["filter"](Boolean))), delete _0x5d2d00["dataUuid"], _0x5d2d00;
          },
          "openDevicePointSelector": function () {
            var _0x3f4c9f = _0x263c00,
              _0x46821b = this;
            return Object(_0xd99de8["a"])(Object(_0x4c823e["a"])()["mark"](function _0x10d943() {
              var _0x3524b2 = _0x3f4c9f,
                _0x712077,
                _0xfb764a,
                _0x32bf99,
                _0x44b1c1;
              return Object(_0x4c823e["a"])()["wrap"](function (_0x3281f5) {
                var _0x16d302 = _0x3524b2;
                for (;;) switch (_0x3281f5["prev"] = _0x3281f5["next"]) {
                  case 0x0:
                    if (_0x712077 = _0x46821b["nodeForm"]["configuration"] || {}, _0xfb764a = _0x46821b["nodeForm"]["additionalInfo"] || {}, _0x32bf99 = _0xfb764a["deviceDataBinding"] || _0xfb764a["deviceOutputBinding"] || {}, _0x44b1c1 = Array["isArray"](_0x712077["dataUuids"]) ? _0x712077["dataUuids"] : _0x712077["dataUuid"] ? [_0x712077["dataUuid"]] : [], _0x46821b["devicePointForm"] = {
                      "deviceUuid": _0x712077["deviceUuid"] || "",
                      "dataUuid": _0x46821b["deviceDataMultiSelect"] ? "" : _0x44b1c1[0x0] || "",
                      "dataUuids": _0x46821b["deviceDataMultiSelect"] ? Object(_0x275925["a"])(_0x44b1c1) : [],
                      "deviceName": _0x32bf99["deviceName"] || "",
                      "dataName": _0x32bf99["dataName"] || "",
                      "unit": _0x32bf99["unit"] || "",
                      "dataPoints": Array["isArray"](_0x32bf99["dataPoints"]) ? Object(_0x275925["a"])(_0x32bf99["dataPoints"]) : []
                    }, _0x46821b["devicePointVisible"] = !0x0, _0x46821b["outputDeviceTree"]["length"]) {
                      _0x3281f5["next"] = 0x9;
                      break;
                    }
                    return _0x3281f5["next"] = 0x9, _0x46821b["loadOutputDeviceTree"]();
                  case 0x9:
                    if (!_0x46821b["devicePointForm"]["deviceUuid"] || _0x46821b["deviceOnlyBindingNode"]) {
                      _0x3281f5["next"] = 0xc;
                      break;
                    }
                    return _0x3281f5["next"] = 0xc, _0x46821b["loadOutputDataPoints"](_0x46821b["devicePointForm"]["deviceUuid"]);
                  case 0xc:
                  case "end":
                    return _0x3281f5["stop"]();
                }
              }, _0x10d943);
            }))();
          },
          "loadOutputDeviceTree": function () {
            var _0x3fc8ff = this;
            return Object(_0xd99de8["a"])(Object(_0x4c823e["a"])()["mark"](function _0x4a494a() {
              var _0x2bb7f1 = a54_0x4a72,
                _0x366c27,
                _0x59a90d;
              return Object(_0x4c823e["a"])()["wrap"](function (_0x30e4f3) {
                var _0x9cd329 = _0x2bb7f1;
                for (;;) switch (_0x30e4f3["prev"] = _0x30e4f3["next"]) {
                  case 0x0:
                    return _0x3fc8ff["deviceCatalogLoading"] = !0x0, _0x30e4f3["prev"] = 0x1, _0x30e4f3["next"] = 0x4, Object(_0xfe981f["j"])();
                  case 0x4:
                    _0x366c27 = _0x30e4f3["sent"], _0x59a90d = _0x366c27["data"] && 0x0 === _0x366c27["data"]["code"] && _0x366c27["data"]["list"] || [], _0x3fc8ff["outputDeviceTree"] = _0x3fc8ff["prepareOutputDeviceTree"](_0x59a90d);
                  case 0x7:
                    return _0x30e4f3["prev"] = 0x7, _0x3fc8ff["deviceCatalogLoading"] = !0x1, _0x30e4f3["finish"](0x7);
                  case 0xa:
                  case "end":
                    return _0x30e4f3["stop"]();
                }
              }, _0x4a494a, null, [[0x1,, 0x7, 0xa]]);
            }))();
          },
          "prepareOutputDeviceTree": function (_0x1eacfc) {
            var _0x3634b7 = _0x263c00,
              _0x3c78e7 = this;
            return (_0x1eacfc || [])["map"](function (_0x173f6f) {
              var _0x3d8e49 = _0x3634b7;
              return Object(_0x4dbd55["a"])(Object(_0x4dbd55["a"])({}, _0x173f6f), {}, {
                "selectable": Boolean(_0x173f6f["value"] && 0x1 === _0x173f6f["value"]["type"]),
                "children": _0x3c78e7["prepareOutputDeviceTree"](_0x173f6f["children"] || [])
              });
            });
          },
          "findOutputDevice": function (_0x4b0ae5, _0x32764c) {
            var _0x3be413 = _0x263c00,
              _0x71084f,
              _0x15bdb9 = Object(_0x5172a2["a"])(_0x4b0ae5 || []);
            try {
              for (_0x15bdb9["s"](); !(_0x71084f = _0x15bdb9["n"]())["done"];) {
                var _0x1d8800 = _0x71084f["value"];
                if (_0x1d8800["key"] === _0x32764c) return _0x1d8800;
                var _0x3a1afc = this["findOutputDevice"](_0x1d8800["children"] || [], _0x32764c);
                if (_0x3a1afc) return _0x3a1afc;
              }
            } catch (_0xd12ba6) {
              _0x15bdb9["e"](_0xd12ba6);
            } finally {
              _0x15bdb9["f"]();
            }
            return null;
          },
          "selectOutputDevice": function (_0x5b3a3f) {
            var _0x230fef = _0x263c00,
              _0x2995fe = this;
            return Object(_0xd99de8["a"])(Object(_0x4c823e["a"])()["mark"](function _0x3803a2() {
              var _0x29b093 = _0x230fef,
                _0x1f66e4;
              return Object(_0x4c823e["a"])()["wrap"](function (_0x357fda) {
                var _0x4abd93 = _0x29b093;
                for (;;) switch (_0x357fda["prev"] = _0x357fda["next"]) {
                  case 0x0:
                    if (_0x1f66e4 = _0x2995fe["findOutputDevice"](_0x2995fe["outputDeviceTree"], _0x5b3a3f), _0x2995fe["devicePointForm"] = {
                      "deviceUuid": _0x5b3a3f || "",
                      "dataUuid": "",
                      "dataUuids": [],
                      "deviceName": _0x1f66e4 ? _0x1f66e4["text"] : "",
                      "dataName": "",
                      "unit": "",
                      "dataPoints": []
                    }, _0x2995fe["outputDataPoints"] = [], !_0x5b3a3f || _0x2995fe["deviceOnlyBindingNode"]) {
                      _0x357fda["next"] = 0x6;
                      break;
                    }
                    return _0x357fda["next"] = 0x6, _0x2995fe["loadOutputDataPoints"](_0x5b3a3f);
                  case 0x6:
                  case "end":
                    return _0x357fda["stop"]();
                }
              }, _0x3803a2);
            }))();
          },
          "loadOutputDataPoints": function (_0x458832) {
            var _0x454ee4 = _0x263c00,
              _0x2cf16c = this;
            return Object(_0xd99de8["a"])(Object(_0x4c823e["a"])()["mark"](function _0x589d83() {
              var _0x2bf5fc = _0x454ee4,
                _0x551e09,
                _0x39eeae,
                _0x1ba89e,
                _0x2a9dc9,
                _0x4a45f8,
                _0x5f6f0e;
              return Object(_0x4c823e["a"])()["wrap"](function (_0x227109) {
                var _0x30f7e3 = _0x2bf5fc;
                for (;;) switch (_0x227109["prev"] = _0x227109["next"]) {
                  case 0x0:
                    if (_0x551e09 = _0x2cf16c["findOutputDevice"](_0x2cf16c["outputDeviceTree"], _0x458832)) {
                      _0x227109["next"] = 0x3;
                      break;
                    }
                    return _0x227109["abrupt"]("return");
                  case 0x3:
                    return _0x39eeae = _0x2cf16c["deviceDataMultiSelect"] ? Object(_0x275925["a"])(_0x2cf16c["devicePointForm"]["dataUuids"] || []) : _0x2cf16c["devicePointForm"]["dataUuid"] ? [_0x2cf16c["devicePointForm"]["dataUuid"]] : [], _0x2cf16c["deviceCatalogLoading"] = !0x0, _0x227109["prev"] = 0x5, _0x1ba89e = _0x551e09["value"] || {}, _0x227109["next"] = 0x9, Object(_0xfe981f["k"])({
                      "uuid": _0x458832,
                      "IsRemoveGW": Boolean(_0x1ba89e["IsRemoteGw"]),
                      "ProjectUuid": _0x1ba89e["ProjectUUID"] || ""
                    });
                  case 0x9:
                    _0x2a9dc9 = _0x227109["sent"], _0x4a45f8 = _0x2a9dc9["data"] && 0x0 === _0x2a9dc9["data"]["code"] && _0x2a9dc9["data"]["realData"] || [], _0x2cf16c["outputDataPoints"] = _0x4a45f8["map"](function (_0x140894) {
                      var _0x236b5c = _0x30f7e3;
                      return {
                        "dataUuid": _0x140894["mduid"],
                        "name": _0x140894["name"],
                        "value": _0x140894["value"],
                        "unit": _0x140894["unit"] || ""
                      };
                    }), _0x5f6f0e = _0x2cf16c["outputDataPoints"]["filter"](function (_0x2347a4) {
                      var _0x19d71b = _0x30f7e3;
                      return _0x39eeae["includes"](_0x2347a4["dataUuid"]);
                    }), _0x2cf16c["devicePointForm"] = Object(_0x4dbd55["a"])(Object(_0x4dbd55["a"])({}, _0x2cf16c["devicePointForm"]), {}, {
                      "deviceName": _0x551e09["text"],
                      "dataUuid": _0x2cf16c["deviceDataMultiSelect"] ? "" : _0x5f6f0e[0x0] ? _0x5f6f0e[0x0]["dataUuid"] : "",
                      "dataUuids": _0x2cf16c["deviceDataMultiSelect"] ? _0x5f6f0e["map"](function (_0x44bd5b) {
                        var _0x4431c1 = _0x30f7e3;
                        return _0x44bd5b["dataUuid"];
                      }) : [],
                      "dataName": _0x5f6f0e[0x0] ? _0x5f6f0e[0x0]["name"] : "",
                      "unit": _0x5f6f0e[0x0] ? _0x5f6f0e[0x0]["unit"] : "",
                      "dataPoints": _0x5f6f0e["map"](function (_0x1a76a4) {
                        var _0x422c68 = _0x30f7e3;
                        return {
                          "dataUuid": _0x1a76a4["dataUuid"],
                          "dataName": _0x1a76a4["name"],
                          "unit": _0x1a76a4["unit"]
                        };
                      })
                    });
                  case 0xe:
                    return _0x227109["prev"] = 0xe, _0x2cf16c["deviceCatalogLoading"] = !0x1, _0x227109["finish"](0xe);
                  case 0x11:
                  case "end":
                    return _0x227109["stop"]();
                }
              }, _0x589d83, null, [[0x5,, 0xe, 0x11]]);
            }))();
          },
          "selectOutputPoint": function (_0x35ae4a) {
            var _0x3bbb6e = _0x263c00,
              _0x623fef = this["deviceDataMultiSelect"] ? Array["isArray"](_0x35ae4a) ? _0x35ae4a : [] : _0x35ae4a ? [_0x35ae4a] : [],
              _0x1e32d2 = this["outputDataPoints"]["filter"](function (_0x1a74da) {
                var _0x4f27a6 = _0x3bbb6e;
                return _0x623fef["includes"](_0x1a74da["dataUuid"]);
              });
            this["devicePointForm"] = Object(_0x4dbd55["a"])(Object(_0x4dbd55["a"])({}, this["devicePointForm"]), {}, {
              "dataUuid": this["deviceDataMultiSelect"] ? "" : _0x623fef[0x0] || "",
              "dataUuids": this["deviceDataMultiSelect"] ? _0x623fef : [],
              "dataName": _0x1e32d2[0x0] ? _0x1e32d2[0x0]["name"] : "",
              "unit": _0x1e32d2[0x0] ? _0x1e32d2[0x0]["unit"] : "",
              "dataPoints": _0x1e32d2["map"](function (_0x3bc59f) {
                var _0x23219f = _0x3bbb6e;
                return {
                  "dataUuid": _0x3bc59f["dataUuid"],
                  "dataName": _0x3bc59f["name"],
                  "unit": _0x3bc59f["unit"]
                };
              })
            });
          },
          "confirmDevicePoint": function () {
            var _0x2c9c9e = _0x263c00,
              _0x4c04f8 = this["devicePointForm"],
              _0x1ad859 = this["deviceDataMultiSelect"] ? _0x4c04f8["dataUuids"] || [] : _0x4c04f8["dataUuid"] ? [_0x4c04f8["dataUuid"]] : [];
            if (!_0x4c04f8["deviceUuid"] || !this["deviceOnlyBindingNode"] && !_0x1ad859["length"]) return this["$message"]["warning"](this["$t"](this["deviceOnlyBindingNode"] ? "FlowManager.deviceRequired" : "FlowManager.dataPointRequired"));
            this["$set"](this["nodeForm"]["configuration"], "deviceUuid", _0x4c04f8["deviceUuid"]), this["deviceOnlyBindingNode"] ? (this["$delete"](this["nodeForm"]["configuration"], "dataUuid"), this["$delete"](this["nodeForm"]["configuration"], "dataUuids")) : this["deviceDataMultiSelect"] ? (this["$set"](this["nodeForm"]["configuration"], "dataUuids", Object(_0x275925["a"])(_0x1ad859)), this["$delete"](this["nodeForm"]["configuration"], "dataUuid")) : (this["$set"](this["nodeForm"]["configuration"], "dataUuid", _0x1ad859[0x0]), this["$delete"](this["nodeForm"]["configuration"], "dataUuids")), this["nodeForm"]["additionalInfo"] || this["$set"](this["nodeForm"], "additionalInfo", {}), this["$set"](this["nodeForm"]["additionalInfo"], "deviceDataBinding", {
              "deviceName": _0x4c04f8["deviceName"],
              "dataName": _0x4c04f8["dataName"],
              "unit": _0x4c04f8["unit"],
              "dataPoints": _0x4c04f8["dataPoints"] || []
            }), this["nodeForm"]["additionalInfo"]["deviceOutputBinding"] && this["$delete"](this["nodeForm"]["additionalInfo"], "deviceOutputBinding"), this["applyNodeForm"](), this["devicePointVisible"] = !0x1;
          },
          "deleteSelected": function () {
            var _0x4505e9 = _0x263c00,
              _0x2cc9e0 = this["getGraphSelectedCell"]("node") || this["selectedNode"];
            _0x2cc9e0 && this["graph"] && this["graph"]["getCellById"](_0x2cc9e0["id"]) && (this["graph"]["removeNode"](_0x2cc9e0), this["clearGraphSelection"]());
          },
          "buildDSL": function () {
            var _0x395d3b = _0x263c00,
              _0x195dc8 = this["graph"]["getNodes"](),
              _0x47209e = this["current"]["FlowUuid"] || "draft-"["concat"](Date["now"]()),
              _0x7c69f2 = _0x195dc8["filter"](function (_0x2a64c7) {
                var _0x102ff8 = _0x395d3b;
                return "ec" !== (_0x2a64c7["getData"]() || {})["componentKind"];
              })["map"](function (_0x3685a2) {
                var _0x4c28f4 = _0x395d3b,
                  _0xafa41f = _0x3685a2["getData"](),
                  _0x228f15 = _0x3685a2["position"]();
                return {
                  "id": _0x3685a2["id"],
                  "type": _0xafa41f["type"],
                  "name": _0xafa41f["name"],
                  "debugMode": !0x0,
                  "configuration": _0xafa41f["configuration"],
                  "additionalInfo": Object(_0x4dbd55["a"])(Object(_0x4dbd55["a"])({}, _0xafa41f["additionalInfo"] || {}), {}, {
                    "layoutX": _0x228f15["x"],
                    "layoutY": _0x228f15["y"]
                  })
                };
              }),
              _0x4993ef = new Set(_0x195dc8["filter"](function (_0x2cfbd0) {
                var _0x21413a = _0x395d3b;
                return "ec" === (_0x2cfbd0["getData"]() || {})["componentKind"];
              })["map"](function (_0x4668b6) {
                return _0x4668b6["id"];
              })),
              _0xf01ec = this["graph"]["getEdges"](),
              _0x13e7a2 = _0xf01ec["filter"](function (_0x4da2df) {
                var _0x4dadd3 = _0x395d3b;
                return !_0x4993ef["has"](_0x4da2df["getSourceCellId"]()) && !_0x4993ef["has"](_0x4da2df["getTargetCellId"]());
              })["map"](function (_0xf06b8f) {
                var _0x5e8020 = _0x395d3b;
                return {
                  "fromId": _0xf06b8f["getSourceCellId"](),
                  "toId": _0xf06b8f["getTargetCellId"](),
                  "type": (_0xf06b8f["getData"]() || {})["relation"] || "Success"
                };
              }),
              _0x44651f = _0x195dc8["filter"](function (_0x816c82) {
                var _0x5024e4 = _0x395d3b;
                return _0x4993ef["has"](_0x816c82["id"]);
              })["map"](function (_0x381953) {
                var _0x5ab14d = _0x395d3b,
                  _0x4fc65a = _0x381953["getData"](),
                  _0x425c07 = _0x381953["position"](),
                  _0x89990f = _0xf01ec["filter"](function (_0x1aecb8) {
                    var _0x2f7d4f = _0x5ab14d;
                    return _0x1aecb8["getSourceCellId"]() === _0x381953["id"];
                  }),
                  _0x13bf80 = (_0x4fc65a["routers"] || [])["map"](function (_0x3b57fa) {
                    var _0xed615e = _0x5ab14d;
                    return JSON["parse"](JSON["stringify"](_0x3b57fa));
                  });
                !_0x13bf80["length"] && _0x4fc65a["routerForm"] && Array["isArray"](_0x4fc65a["routerForm"]["defaultValue"]) && (_0x13bf80 = JSON["parse"](JSON["stringify"](_0x4fc65a["routerForm"]["defaultValue"]))), _0x13bf80["length"] || (_0x13bf80 = [{
                  "id": ""["concat"](_0x381953["id"], "-router"),
                  "params": [],
                  "from": {
                    "path": _0x4fc65a["routerForm"] && _0x4fc65a["routerForm"]["hide"] ? "*" : "",
                    "configuration": {},
                    "processors": []
                  },
                  "to": {
                    "path": "",
                    "configuration": {},
                    "processors": []
                  }
                }]), "endpoint/http" !== _0x4fc65a["type"] || Array["isArray"](_0x13bf80[0x0]["params"]) && _0x13bf80[0x0]["params"]["length"] || (_0x13bf80[0x0]["params"] = ["POST"]), "endpoint/schedule" === _0x4fc65a["type"] && (!Array["isArray"](_0x13bf80[0x0]["params"]) || _0x13bf80[0x0]["params"]["length"] < 0x2) && (_0x13bf80[0x0]["params"] = ["", ""]);
                var _0xfc76f1 = new Set();
                return _0x89990f["forEach"](function (_0x5cf66c, _0x21968d) {
                  var _0x5eae74 = _0x5ab14d,
                    _0x51e16f = _0x5cf66c["getData"]() || {},
                    _0x238d24 = _0x51e16f["routerId"] || (_0x13bf80["some"](function (_0x2ceccb) {
                      var _0x45be47 = _0x5eae74;
                      return _0x2ceccb && _0x2ceccb["id"] === _0x51e16f["relation"];
                    }) ? _0x51e16f["relation"] : ""),
                    _0x5d67df = _0x13bf80["find"](function (_0x2b3744) {
                      return _0x2b3744 && _0x2b3744["id"] === _0x238d24;
                    }) || _0x13bf80[_0x21968d] || JSON["parse"](JSON["stringify"](_0x13bf80[0x0]));
                  _0x5d67df["id"] = _0x5d67df["id"] || ""["concat"](_0x381953["id"], "-router-")["concat"](_0x21968d + 0x1), _0x5d67df["from"] = _0x5d67df["from"] || {
                    "path": "",
                    "configuration": {},
                    "processors": []
                  }, _0x5d67df["to"] = _0x5d67df["to"] || {
                    "configuration": {},
                    "processors": []
                  }, "endpoint/mcpServer" === _0x4fc65a["type"] && (_0x5d67df["params"] = Array["isArray"](_0x5d67df["params"]) ? _0x5d67df["params"] : [], _0x5d67df["params"][0x0] || (_0x5d67df["params"][0x0] = _0x5d67df["from"]["desc"] || _0x5d67df["from"]["configuration"] && _0x5d67df["from"]["configuration"]["description"] || ""), _0x5d67df["params"][0x1] || (_0x5d67df["params"][0x1] = _0x5d67df["from"]["inputSchema"] || ""), delete _0x5d67df["from"]["desc"], delete _0x5d67df["from"]["inputSchema"]), _0x5d67df["to"]["path"] = ""["concat"](_0x47209e, ":")["concat"](_0x5cf66c["getTargetCellId"]());
                  var _0x4cc843 = _0x13bf80["findIndex"](function (_0x25be46) {
                    return _0x25be46 && _0x25be46["id"] === _0x5d67df["id"];
                  });
                  _0x4cc843 >= 0x0 ? _0x13bf80[_0x4cc843] = _0x5d67df : _0x13bf80["push"](_0x5d67df), _0xfc76f1["add"](_0x5d67df["id"]);
                }), _0x13bf80 = _0x13bf80["filter"](function (_0xc6d188) {
                  var _0x8347b0 = _0x5ab14d;
                  if (_0xfc76f1["has"](_0xc6d188 && _0xc6d188["id"])) return !0x0;
                  var _0x585ddc = _0xc6d188 && _0xc6d188["to"] && (_0xc6d188["to"]["path"] || _0xc6d188["to"]["to"]);
                  return Boolean(_0x585ddc && !/^node:/["test"](_0x585ddc) && !String(_0x585ddc)["startsWith"](""["concat"](_0x47209e, ":")));
                }), {
                  "id": _0x381953["id"],
                  "type": _0x4fc65a["type"],
                  "name": _0x4fc65a["name"],
                  "debugMode": !0x0,
                  "configuration": _0x4fc65a["configuration"],
                  "additionalInfo": Object(_0x4dbd55["a"])(Object(_0x4dbd55["a"])({}, _0x4fc65a["additionalInfo"] || {}), {}, {
                    "layoutX": _0x425c07["x"],
                    "layoutY": _0x425c07["y"]
                  }),
                  "processors": [],
                  "routers": _0x13bf80
                };
              });
            return JSON["stringify"]({
              "ruleChain": {
                "id": _0x47209e,
                "name": this["current"]["Name"],
                "root": !0x0
              },
              "metadata": {
                "nodes": _0x7c69f2,
                "connections": _0x13e7a2,
                "endpoints": _0x44651f
              }
            }, null, 0x2);
          },
          "loadDSL": function (_0x43fc8f) {
            var _0x2e0e96 = _0x263c00,
              _0x422261 = this;
            if (this["clearDebugPlayback"](), this["graph"]["clearCells"](), _0x43fc8f) try {
              var _0x41a64b = JSON["parse"](_0x43fc8f);
              (_0x41a64b["metadata"]["nodes"] || [])["forEach"](function (_0x28f1fd, _0x2c485c) {
                var _0x491ae8 = _0x2e0e96;
                return _0x422261["addNode"](_0x28f1fd["type"], _0x28f1fd["name"], _0x28f1fd["configuration"] || {}, null != _0x28f1fd["x"] ? _0x28f1fd["x"] : _0x28f1fd["additionalInfo"] && null != _0x28f1fd["additionalInfo"]["layoutX"] ? _0x28f1fd["additionalInfo"]["layoutX"] : 0xb4 + 0xdc * _0x2c485c, null != _0x28f1fd["y"] ? _0x28f1fd["y"] : _0x28f1fd["additionalInfo"] && null != _0x28f1fd["additionalInfo"]["layoutY"] ? _0x28f1fd["additionalInfo"]["layoutY"] : 0xb4, _0x28f1fd["id"], null, _0x28f1fd["additionalInfo"]);
              }), (_0x41a64b["metadata"]["endpoints"] || [])["forEach"](function (_0x1513bc, _0x370451) {
                var _0x1d921f = _0x2e0e96;
                return _0x422261["addNode"](_0x1513bc["type"], _0x1513bc["name"], _0x1513bc["configuration"] || {}, null != _0x1513bc["x"] ? _0x1513bc["x"] : _0x1513bc["additionalInfo"] && null != _0x1513bc["additionalInfo"]["layoutX"] ? _0x1513bc["additionalInfo"]["layoutX"] : 0x50, null != _0x1513bc["y"] ? _0x1513bc["y"] : _0x1513bc["additionalInfo"] && null != _0x1513bc["additionalInfo"]["layoutY"] ? _0x1513bc["additionalInfo"]["layoutY"] : 0x78 + 0x5a * _0x370451, _0x1513bc["id"], Object(_0x4dbd55["a"])(Object(_0x4dbd55["a"])({}, _0x422261["components"]["find"](function (_0x4aa673) {
                  var _0x3def7f = _0x1d921f;
                  return _0x4aa673["type"] === _0x1513bc["type"];
                }) || {}), {}, {
                  "componentKind": "ec",
                  "routers": _0x1513bc["routers"] || []
                }), _0x1513bc["additionalInfo"]);
              }), (_0x41a64b["metadata"]["connections"] || [])["forEach"](function (_0x4ac3a3) {
                var _0x336247 = _0x2e0e96,
                  _0x4affd1 = _0x4ac3a3["type"] || "Success",
                  _0x476578 = _0x422261["graph"]["addEdge"]({
                    "source": {
                      "cell": _0x4ac3a3["fromId"],
                      "port": "out"
                    },
                    "target": {
                      "cell": _0x4ac3a3["toId"],
                      "port": "in"
                    },
                    "data": {
                      "relation": _0x4affd1
                    },
                    "attrs": {
                      "line": {
                        "stroke": "#909090",
                        "strokeWidth": 0x2,
                        "targetMarker": {
                          "name": "block",
                          "width": 0x8,
                          "height": 0x6
                        }
                      }
                    }
                  });
                _0x422261["updateEdgeLabel"](_0x476578, _0x4affd1);
              }), (_0x41a64b["metadata"]["endpoints"] || [])["forEach"](function (_0x1db9cb) {
                var _0x1ba082 = _0x2e0e96;
                return (_0x1db9cb["routers"] || [])["forEach"](function (_0x3a3780) {
                  var _0x1a5bf2 = _0x1ba082,
                    _0x56b3bb = _0x3a3780["to"] && (_0x3a3780["to"]["path"] || _0x3a3780["to"]["to"]) || "",
                    _0x53527a = _0x56b3bb["match"](/^node:(.+)$/),
                    _0x312ff0 = _0x53527a ? _0x53527a[0x1] : _0x56b3bb["includes"](":") ? _0x56b3bb["split"](":")["pop"]() : "";
                  _0x312ff0 && _0x422261["graph"]["getCellById"](_0x312ff0) && _0x422261["graph"]["addEdge"]({
                    "source": {
                      "cell": _0x1db9cb["id"],
                      "port": "out"
                    },
                    "target": {
                      "cell": _0x312ff0,
                      "port": "in"
                    },
                    "data": {
                      "relation": _0x3a3780["id"] || "",
                      "routerId": _0x3a3780["id"] || ""
                    },
                    "labels": [{
                      "attrs": {
                        "label": {
                          "text": _0x422261["endpointRouterLabel"](_0x3a3780, _0x1db9cb["type"]),
                          "fill": "#0759a5"
                        },
                        "body": {
                          "fill": "#fff",
                          "stroke": "#0759a5",
                          "rx": 0xa,
                          "ry": 0xa
                        }
                      }
                    }],
                    "attrs": {
                      "line": {
                        "stroke": "#909090",
                        "strokeWidth": 0x2,
                        "targetMarker": {
                          "name": "block",
                          "width": 0x8,
                          "height": 0x6
                        }
                      }
                    }
                  });
                });
              });
            } catch (_0x43e182) {
              this["$message"]["error"](this["$t"]("FlowManager.parseFailed"));
            }
          },
          "saveCurrent": function () {
            var _0x18d63d = _0x263c00,
              _0x2efc42 = arguments,
              _0x47b338 = this;
            return Object(_0xd99de8["a"])(Object(_0x4c823e["a"])()["mark"](function _0x3630e9() {
              var _0x320650 = _0x18d63d,
                _0x4a3ca3,
                _0x4fe49f,
                _0x4ffe07,
                _0x18d8e1;
              return Object(_0x4c823e["a"])()["wrap"](function (_0x1e563d) {
                var _0x18c2cf = _0x320650;
                for (;;) switch (_0x1e563d["prev"] = _0x1e563d["next"]) {
                  case 0x0:
                    if (_0x4a3ca3 = _0x2efc42["length"] > 0x0 && void 0x0 !== _0x2efc42[0x0] ? _0x2efc42[0x0] : {}, _0x47b338["current"]) {
                      _0x1e563d["next"] = 0x3;
                      break;
                    }
                    return _0x1e563d["abrupt"]("return", _0x47b338["newFlow"]());
                  case 0x3:
                    return _0x4fe49f = !0x1 !== _0x4a3ca3["notifyDraft"], _0x47b338["saving"] = !0x0, _0x1e563d["prev"] = 0x5, _0x1e563d["next"] = 0x8, Object(_0x589631["g"])(Object(_0x4dbd55["a"])(Object(_0x4dbd55["a"])({}, _0x47b338["current"]), {}, {
                      "DraftJSON": _0x47b338["buildDSL"]()
                    }));
                  case 0x8:
                    if (0x0 !== (_0x4ffe07 = _0x1e563d["sent"])["data"]["code"]) {
                      _0x1e563d["next"] = 0xf;
                      break;
                    }
                    return _0x47b338["current"] = _0x4ffe07["data"]["data"], _0x4fe49f && _0x47b338["$message"]["success"](_0x47b338["$t"]("FlowManager.saveDraftSuccess")), _0x1e563d["next"] = 0xe, _0x47b338["refresh"]();
                  case 0xe:
                    return _0x1e563d["abrupt"]("return", !0x0);
                  case 0xf:
                    return _0x47b338["$message"]["error"](_0x4ffe07["data"]["msg"] || _0x47b338["$t"]("FlowManager.requestFailed")), _0x1e563d["abrupt"]("return", !0x1);
                  case 0x13:
                    return _0x1e563d["prev"] = 0x13, _0x1e563d["t0"] = _0x1e563d["catch"](0x5), _0x18d8e1 = _0x1e563d["t0"]["response"] && _0x1e563d["t0"]["response"]["data"], _0x47b338["$message"]["error"](_0x18d8e1 && _0x18d8e1["msg"] || _0x1e563d["t0"]["message"] || _0x47b338["$t"]("FlowManager.requestFailed")), _0x1e563d["abrupt"]("return", !0x1);
                  case 0x18:
                    return _0x1e563d["prev"] = 0x18, _0x47b338["saving"] = !0x1, _0x1e563d["finish"](0x18);
                  case 0x1b:
                  case "end":
                    return _0x1e563d["stop"]();
                }
              }, _0x3630e9, null, [[0x5, 0x13, 0x18, 0x1b]]);
            }))();
          },
          "validateCurrent": function () {
            var _0x2e9701 = this;
            return Object(_0xd99de8["a"])(Object(_0x4c823e["a"])()["mark"](function _0x14cd5f() {
              var _0x2bfbb0 = a54_0x4a72,
                _0x4187cd,
                _0x2562da;
              return Object(_0x4c823e["a"])()["wrap"](function (_0x424cec) {
                var _0x128629 = _0x2bfbb0;
                for (;;) switch (_0x424cec["prev"] = _0x424cec["next"]) {
                  case 0x0:
                    if (_0x2e9701["validateRequiredFields"]()) {
                      _0x424cec["next"] = 0x2;
                      break;
                    }
                    return _0x424cec["abrupt"]("return");
                  case 0x2:
                    return _0x424cec["prev"] = 0x2, _0x424cec["next"] = 0x5, Object(_0x589631["i"])(_0x2e9701["current"]["FlowUuid"], _0x2e9701["buildDSL"]());
                  case 0x5:
                    0x0 === (_0x4187cd = _0x424cec["sent"])["data"]["code"] ? _0x2e9701["$message"]["success"](_0x2e9701["$t"]("FlowManager.validateSuccess")) : _0x2e9701["$message"]["error"](_0x4187cd["data"]["msg"] || _0x2e9701["$t"]("FlowManager.requestFailed")), _0x424cec["next"] = 0xd;
                    break;
                  case 0x9:
                    _0x424cec["prev"] = 0x9, _0x424cec["t0"] = _0x424cec["catch"](0x2), _0x2562da = _0x424cec["t0"]["response"] && _0x424cec["t0"]["response"]["data"], _0x2e9701["$message"]["error"](_0x2562da && _0x2562da["msg"] || _0x424cec["t0"]["message"] || _0x2e9701["$t"]("FlowManager.requestFailed"));
                  case 0xd:
                  case "end":
                    return _0x424cec["stop"]();
                }
              }, _0x14cd5f, null, [[0x2, 0x9]]);
            }))();
          },
          "publishCurrent": function () {
            var _0x547fd6 = _0x263c00,
              _0x13b3a5 = this;
            return Object(_0xd99de8["a"])(Object(_0x4c823e["a"])()["mark"](function _0x274fd4() {
              var _0x3ec683 = _0x547fd6,
                _0xe08e34,
                _0xbef343;
              return Object(_0x4c823e["a"])()["wrap"](function (_0x118a46) {
                var _0x5016e9 = _0x3ec683;
                for (;;) switch (_0x118a46["prev"] = _0x118a46["next"]) {
                  case 0x0:
                    if (_0x13b3a5["validateRequiredFields"]()) {
                      _0x118a46["next"] = 0x2;
                      break;
                    }
                    return _0x118a46["abrupt"]("return");
                  case 0x2:
                    return _0x118a46["next"] = 0x4, _0x13b3a5["saveCurrent"]({
                      "notifyDraft": !0x1
                    });
                  case 0x4:
                    if (_0x118a46["sent"]) {
                      _0x118a46["next"] = 0x6;
                      break;
                    }
                    return _0x118a46["abrupt"]("return");
                  case 0x6:
                    return _0x118a46["prev"] = 0x6, _0x118a46["next"] = 0x9, Object(_0x589631["f"])(_0x13b3a5["current"]["FlowUuid"]);
                  case 0x9:
                    0x0 === (_0xe08e34 = _0x118a46["sent"])["data"]["code"] ? (_0x13b3a5["current"] = _0xe08e34["data"]["data"], _0x13b3a5["$message"]["success"](_0x13b3a5["$t"]("FlowManager.publishSuccess")), _0x13b3a5["refresh"]()) : _0x13b3a5["$message"]["error"](_0xe08e34["data"]["msg"] || _0x13b3a5["$t"]("FlowManager.requestFailed")), _0x118a46["next"] = 0x11;
                    break;
                  case 0xd:
                    _0x118a46["prev"] = 0xd, _0x118a46["t0"] = _0x118a46["catch"](0x6), _0xbef343 = _0x118a46["t0"]["response"] && _0x118a46["t0"]["response"]["data"], _0x13b3a5["$message"]["error"](_0xbef343 && _0xbef343["msg"] || _0x118a46["t0"]["message"] || _0x13b3a5["$t"]("FlowManager.requestFailed"));
                  case 0x11:
                  case "end":
                    return _0x118a46["stop"]();
                }
              }, _0x274fd4, null, [[0x6, 0xd]]);
            }))();
          },
          "stopCurrent": function () {
            var _0x4ea3c1 = this;
            return Object(_0xd99de8["a"])(Object(_0x4c823e["a"])()["mark"](function _0x5bb4ff() {
              var _0x21d599 = a54_0x4a72;
              return Object(_0x4c823e["a"])()["wrap"](function (_0x2e94a9) {
                var _0x40384f = _0x21d599;
                for (;;) switch (_0x2e94a9["prev"] = _0x2e94a9["next"]) {
                  case 0x0:
                    return _0x2e94a9["next"] = 0x2, Object(_0x589631["b"])(_0x4ea3c1["current"]["FlowUuid"]);
                  case 0x2:
                    0x0 === _0x2e94a9["sent"]["data"]["code"] && (_0x4ea3c1["current"]["Status"] = 0x0, _0x4ea3c1["$message"]["success"](_0x4ea3c1["$t"]("FlowManager.disableSuccess")), _0x4ea3c1["refresh"]());
                  case 0x4:
                  case "end":
                    return _0x2e94a9["stop"]();
                }
              }, _0x5bb4ff);
            }))();
          },
          "stopFlow": function (_0x14ac59) {
            var _0xeb2462 = _0x263c00,
              _0x30ec3a = this;
            return Object(_0xd99de8["a"])(Object(_0x4c823e["a"])()["mark"](function _0x127c2e() {
              return Object(_0x4c823e["a"])()["wrap"](function (_0x40180d) {
                var _0x262f3f = a54_0x4a72;
                for (;;) switch (_0x40180d["prev"] = _0x40180d["next"]) {
                  case 0x0:
                    return _0x40180d["next"] = 0x2, Object(_0x589631["b"])(_0x14ac59["FlowUuid"]);
                  case 0x2:
                    0x0 === _0x40180d["sent"]["data"]["code"] && (_0x14ac59["Status"] = 0x0, _0x30ec3a["$message"]["success"](_0x30ec3a["$t"]("FlowManager.disableSuccess")), _0x30ec3a["refresh"]());
                  case 0x4:
                  case "end":
                    return _0x40180d["stop"]();
                }
              }, _0x127c2e);
            }))();
          },
          "removeFlow": function (_0xbaa473) {
            var _0x558409 = _0x263c00,
              _0x37c552 = this;
            return Object(_0xd99de8["a"])(Object(_0x4c823e["a"])()["mark"](function _0x3f3676() {
              return Object(_0x4c823e["a"])()["wrap"](function (_0x2c0e96) {
                var _0x43cbfd = a54_0x4a72;
                for (;;) switch (_0x2c0e96["prev"] = _0x2c0e96["next"]) {
                  case 0x0:
                    return _0x2c0e96["next"] = 0x2, Object(_0x589631["a"])(_0xbaa473["FlowUuid"]);
                  case 0x2:
                    0x0 === _0x2c0e96["sent"]["data"]["code"] && (_0x37c552["current"] && _0x37c552["current"]["FlowUuid"] === _0xbaa473["FlowUuid"] && (_0x37c552["current"] = null, _0x37c552["graph"]["clearCells"]()), _0x37c552["refresh"]());
                  case 0x4:
                  case "end":
                    return _0x2c0e96["stop"]();
                }
              }, _0x3f3676);
            }))();
          },
          "componentLabel": function (_0x64ae1b) {
            var _0x980c58 = _0x263c00,
              _0x3f5cf4 = Object(_0x63ca19["a"])(this["$i18n"]["locale"], _0x64ae1b["type"]);
            if (_0x3f5cf4) return _0x3f5cf4;
            if (_0x64ae1b["labelCn"]) return Object(_0x1699bf["b"])(this["$i18n"]["locale"], _0x64ae1b["labelCn"], _0x64ae1b["label"]);
            var _0x3e8517 = "FlowManager.components."["concat"](_0x64ae1b["type"]),
              _0x42df7b = this["$t"](_0x3e8517);
            if (_0x42df7b !== _0x3e8517) return _0x42df7b;
            var _0x592865 = {
              "ai/mcpClient": "MCP Client",
              "ci/gitClone": "Git Clone",
              "ci/gitCommit": "Git Commit",
              "ci/gitCreateTag": "Git Create Tag",
              "ci/gitLog": "Git Log",
              "ci/gitPush": "Git Push",
              "ci/ps": "PowerShell",
              "x/modbus": "Modbus",
              "x/opcuaRead": "OPC UA Read",
              "x/opcuaWrite": "OPC UA Write",
              "x/serialControl": "Serial Control",
              "x/serialIn": "Serial Input",
              "x/serialOut": "Serial Output",
              "x/serialRequest": "Serial Request"
            };
            return _0x592865[_0x64ae1b["type"]] ? _0x592865[_0x64ae1b["type"]] : (String(_0x64ae1b["type"] || "")["split"]("/")["pop"]() || _0x64ae1b["label"] || _0x64ae1b["type"] || "")["replace"](/Node$/i, "")["replace"](/([a-z0-9])([A-Z])/g, "$1 $2")["replace"](/([A-Z])([A-Z][a-z])/g, "$1 $2")["replace"](/\bopcua\b/gi, "OPC UA")["replace"](/\bmcp\b/gi, "MCP")["replace"](/\bmqtt\b/gi, "MQTT")["replace"](/\bhttp\b/gi, "HTTP")["replace"](/\bgrpc\b/gi, "gRPC")["replace"](/\bapi\b/gi, "API")["replace"](/^./, function (_0x106d99) {
              var _0x51e6e0 = _0x980c58;
              return _0x106d99["toUpperCase"]();
            });
          },
          "componentCategory": function (_0x54b908) {
            var _0x33198e = _0x263c00;
            if ("ec" === _0x54b908["componentKind"]) return "endpoint";
            var _0x3deb67 = String(_0x54b908["type"] || "")["toLowerCase"](),
              _0x532fc1 = String(_0x54b908["category"] || "")["toLowerCase"](),
              _0x21205f = String(_0x54b908["sourceCategory"] || _0x532fc1)["toLowerCase"]();
            return 0x0 === _0x3deb67["indexOf"]("ism/") ? "ism" : 0x0 === _0x3deb67["indexOf"]("ai/") ? "ai" : 0x0 === _0x3deb67["indexOf"]("ci/") ? "ci" : _0x21205f["indexOf"]("iot/") >= 0x0 || 0x0 === _0x3deb67["indexOf"]("iot/") ? "iot" : 0x0 === _0x21205f["indexOf"]("stats/") ? "stats" : 0x0 === _0x21205f["indexOf"]("storage/") ? "storage" : 0x0 === _0x21205f["indexOf"]("file/") ? "file" : 0x0 === _0x21205f["indexOf"]("knowledge/") ? "knowledge" : ["filter", "transform", "action", "external", "endpoint", "ism"]["indexOf"](_0x532fc1) >= 0x0 ? _0x532fc1 : "flow" === _0x532fc1 || "common" === _0x532fc1 ? "flow" : "filter" === _0x21205f || /(^|\/)filter(\/|$)/["test"](_0x21205f) ? "filter" : "transform" === _0x21205f || /(^|\/)transform(\/|$)/["test"](_0x21205f) ? "transform" : "flow" === _0x21205f || "common" === _0x21205f || /(^|\/)(flow|common)(\/|$)/["test"](_0x21205f) ? "flow" : "action" === _0x21205f || /(^|\/)action(\/|$)/["test"](_0x21205f) || 0x0 === _0x3deb67["indexOf"]("ci/") ? "action" : "endpoint" === _0x21205f || /(^|\/)endpoint(\/|$)/["test"](_0x21205f) ? "endpoint" : "external" === _0x21205f || /(^|\/)external(\/|$)/["test"](_0x21205f) || 0x0 === _0x3deb67["indexOf"]("x/") || 0x0 === _0x3deb67["indexOf"]("ai/") ? "external" : "other";
          },
          "componentSourceLabel": function (_0x534114) {
            var _0x50460d = _0x263c00;
            return _0x534114["type"] || _0x534114["sourceCategory"] || "";
          },
          "componentIcon": function (_0x66f737) {
            var _0x1d8ac7 = _0x263c00,
              _0x1a9e64 = String(_0x66f737["type"] || "")["toLowerCase"]();
            return 0x0 === _0x1a9e64["indexOf"]("ci/") ? "code" : _0x1a9e64["indexOf"]("modbus") >= 0x0 || _0x1a9e64["indexOf"]("opcua") >= 0x0 ? "deployment-unit" : _0x1a9e64["indexOf"]("serial") >= 0x0 ? "usb" : this["categoryIcon"](this["componentCategory"](_0x66f737));
          },
          "fieldIsRequired": function (_0x593e32) {
            var _0xa6a7ab = _0x263c00;
            return Boolean(_0x593e32 && (_0x593e32["required"] || (_0x593e32["rules"] || [])["some"](function (_0x2688ab) {
              var _0x5cb201 = _0xa6a7ab;
              return _0x2688ab && _0x2688ab["required"];
            })));
          },
          "fieldRulesValid": function (_0x450bc4, _0xd9ebc7) {
            var _0x42da3c = _0x263c00;
            return (_0x450bc4["rules"] || [])["every"](function (_0x1a8627) {
              var _0x46b9dd = _0x42da3c;
              if (!_0x1a8627 || _0x1a8627["required"]) return !0x0;
              if ("number" === _0x1a8627["type"]) return Number["isFinite"](Number(_0xd9ebc7));
              if ("integer" === _0x1a8627["type"]) return Number["isInteger"](Number(_0xd9ebc7));
              if (_0x1a8627["pattern"]) try {
                return new RegExp(_0x1a8627["pattern"])["test"](String(_0xd9ebc7));
              } catch (_0x2385ed) {
                return !0x0;
              }
              return !0x0;
            });
          },
          "validJson": function (_0x4ff9e7) {
            var _0x43336b = _0x263c00;
            if (_0x4ff9e7 && "object" === Object(_0x43c675["a"])(_0x4ff9e7)) return !0x0;
            try {
              return JSON["parse"](String(_0x4ff9e7)), !0x0;
            } catch (_0x36fa92) {
              return !0x1;
            }
          },
          "fieldValidationIssue": function (_0x1685c3, _0x35bef9) {
            var _0x2d6066 = _0x263c00,
              _0x4c9918,
              _0x14ebcb = arguments["length"] > 0x2 && void 0x0 !== arguments[0x2] ? arguments[0x2] : _0x1685c3,
              _0x28fbd0 = _0x35bef9 && "object" === Object(_0x43c675["a"])(_0x35bef9) ? _0x35bef9 : {},
              _0x4ac2a4 = Object(_0x5172a2["a"])(_0x1685c3 || []);
            try {
              for (_0x4ac2a4["s"](); !(_0x4c9918 = _0x4ac2a4["n"]())["done"];) {
                var _0x489d72 = _0x4c9918["value"];
                if (_0x489d72 && !_0x489d72["hide"] && this["isFieldVisibleForConfiguration"](_0x489d72, _0x28fbd0, _0x14ebcb)) {
                  var _0x392221 = _0x28fbd0[_0x489d72["name"]],
                    _0x333dc3 = null == _0x392221 || "" === _0x392221 || Array["isArray"](_0x392221) && !_0x392221["length"];
                  if (this["fieldIsRequired"](_0x489d72) && _0x333dc3) return {
                    "kind": "required",
                    "field": _0x489d72
                  };
                  if (!_0x333dc3 && !this["fieldRulesValid"](_0x489d72, _0x392221)) return {
                    "kind": "invalid",
                    "field": _0x489d72
                  };
                  if (!_0x333dc3) {
                    var _0x101028 = _0x489d72["component"] && _0x489d72["component"]["type"],
                      _0x4ab904 = Array["isArray"](_0x489d72["fields"]) ? _0x489d72["fields"] : [];
                    if (_0x4ab904["length"] && _0x392221 && "object" === Object(_0x43c675["a"])(_0x392221) && !Array["isArray"](_0x392221)) {
                      var _0x51d767 = this["fieldValidationIssue"](_0x4ab904, _0x392221, _0x14ebcb);
                      if (_0x51d767) return _0x51d767;
                    }
                    var _0x2a405c = "switchNode" === _0x101028 ? [{
                      "name": "case",
                      "label": "Case",
                      "labelCn": "条件",
                      "required": !0x0
                    }, {
                      "name": "then",
                      "label": "Relation",
                      "labelCn": "输出关系",
                      "required": !0x0
                    }] : "table" === _0x101028 ? Array["isArray"](_0x489d72["component"]["options"]) && _0x489d72["component"]["options"]["length"] ? _0x489d72["component"]["options"] : _0x4ab904 : [];
                    if (_0x2a405c["length"] && Array["isArray"](_0x392221)) {
                      var _0x5c2cf5,
                        _0x13a4f9 = Object(_0x5172a2["a"])(_0x392221);
                      try {
                        for (_0x13a4f9["s"](); !(_0x5c2cf5 = _0x13a4f9["n"]())["done"];) {
                          var _0x329c72 = _0x5c2cf5["value"],
                            _0x5cc18e = this["fieldValidationIssue"](_0x2a405c, _0x329c72 || {}, _0x14ebcb);
                          if (_0x5cc18e) return _0x5cc18e;
                        }
                      } catch (_0x241463) {
                        _0x13a4f9["e"](_0x241463);
                      } finally {
                        _0x13a4f9["f"]();
                      }
                    }
                  }
                }
              }
            } catch (_0x44b917) {
              _0x4ac2a4["e"](_0x44b917);
            } finally {
              _0x4ac2a4["f"]();
            }
            return null;
          },
          "toolValidationIssue": function (_0x4764c3, _0x132fa6) {
            var _0x74e2e8 = _0x263c00,
              _0x1f5067 = this,
              _0x420f9c = (_0x4764c3["fields"] || [])["find"](function (_0x481d75) {
                var _0x37ec76 = _0x74e2e8;
                return _0x481d75 && _0x481d75["component"] && ["tools", "subAgents"]["includes"](_0x481d75["component"]["type"]);
              }),
              _0x5df19e = _0x420f9c && _0x132fa6 && _0x132fa6[_0x420f9c["name"]];
            if (!_0x420f9c || !Array["isArray"](_0x5df19e)) return null;
            var _0x53c945,
              _0x262e97 = Object(_0x5172a2["a"])(_0x5df19e);
            try {
              var _0xae90e,
                _0xee0680 = function () {
                  var _0x8a1bff = _0x74e2e8,
                    _0x470d82 = _0x53c945["value"];
                  if (!_0x470d82 || !String(_0x470d82["name"] || "")["trim"]()) return {
                    "v": {
                      "kind": "required",
                      "field": _0x420f9c
                    }
                  };
                  if ("rulechain" === _0x470d82["type"] && !_0x470d82["targetId"]) return {
                    "v": {
                      "kind": "required",
                      "field": _0x420f9c
                    }
                  };
                  if ("builtin" !== _0x470d82["type"] && _0x470d82["parameters"]) try {
                    JSON["parse"](_0x470d82["parameters"]);
                  } catch (_0x4f8536) {
                    return {
                      "v": {
                        "kind": "invalid",
                        "field": _0x420f9c
                      }
                    };
                  }
                  if ("builtin" === _0x470d82["type"]) {
                    var _0x39abbd = (_0x4764c3["toolOptions"] || [])["find"](function (_0x552161) {
                        var _0x3b84c9 = _0x8a1bff;
                        return String(_0x552161["type"] || _0x552161["name"] || "") === String(_0x470d82["name"]);
                      }),
                      _0x45105e = _0x39abbd && _0x1f5067["fieldValidationIssue"](_0x39abbd["fields"] || [], _0x470d82["config"] || {}, _0x39abbd["fields"] || []);
                    if (_0x45105e) return {
                      "v": _0x45105e
                    };
                  }
                };
              for (_0x262e97["s"](); !(_0x53c945 = _0x262e97["n"]())["done"];) if (_0xae90e = _0xee0680()) return _0xae90e["v"];
            } catch (_0x400e29) {
              _0x262e97["e"](_0x400e29);
            } finally {
              _0x262e97["f"]();
            }
            return null;
          },
          "isFieldVisible": function (_0xecec3c) {
            var _0x76c753 = _0x263c00;
            return this["isFieldVisibleForConfiguration"](_0xecec3c, this["nodeForm"]["configuration"] || {});
          },
          "isFieldVisibleForConfiguration": function (_0x13b405, _0x1d24be) {
            var _0x37663b = _0x263c00,
              _0x574508 = ((arguments["length"] > 0x2 && void 0x0 !== arguments[0x2] ? arguments[0x2] : this["nodeForm"]["fields"] || []) || [])["find"](function (_0x58d04a) {
                var _0x15fc09 = _0x37663b;
                return _0x58d04a && "primary" === _0x58d04a["ref"];
              }),
              _0x453b0d = _0x574508 && (_0x1d24be || {})[_0x574508["name"]],
              _0x3a7fde = Boolean(_0x574508 && _0x453b0d && String(_0x453b0d)["startsWith"]("ref://"));
            if (_0x13b405 && _0x13b405["showWhenRef"] && !_0x3a7fde) return !0x1;
            if (_0x3a7fde && _0x13b405 && ["primary", "shared"]["includes"](_0x13b405["ref"])) return !0x1;
            var _0xf55d43 = _0x13b405 && _0x13b405["dependsOn"];
            if (!_0xf55d43) return !0x0;
            var _0x428cf3 = (_0x1d24be || {})[_0xf55d43["field"]];
            return !(_0xf55d43["notEmpty"] && (null == _0x428cf3 || "" === _0x428cf3 || Array["isArray"](_0x428cf3) && !_0x428cf3["length"])) && !(_0xf55d43["empty"] && null != _0x428cf3 && "" !== _0x428cf3 && (!Array["isArray"](_0x428cf3) || _0x428cf3["length"])) && (!Object["prototype"]["hasOwnProperty"]["call"](_0xf55d43, "eq") || _0x428cf3 === _0xf55d43["eq"]) && (!Object["prototype"]["hasOwnProperty"]["call"](_0xf55d43, "ne") || _0x428cf3 !== _0xf55d43["ne"]);
          },
          "isPrimaryRefField": function (_0x392c9c) {
            var _0x4acaf9 = _0x263c00;
            return Boolean(_0x392c9c && this["nodePrimaryRefField"] && _0x392c9c["name"] === this["nodePrimaryRefField"]["name"]);
          },
          "fieldText": function (_0x7def89, _0x16e31d) {
            var _0x56bfb0 = _0x263c00,
              _0xf71210 = "label" === _0x16e31d ? _0x7def89["labelCn"] : _0x7def89["descCn"];
            if (_0xf71210) {
              var _0x4fc671 = ("label" === _0x16e31d ? _0x7def89["label"] : _0x7def89["desc"]) || Object(_0x1699bf["a"])("US", this["nodeForm"]["type"], _0x7def89, _0x16e31d);
              return Object(_0x1699bf["b"])(this["$i18n"]["locale"], _0xf71210, _0x4fc671);
            }
            var _0x1e462e = Object(_0x1699bf["a"])(this["$i18n"]["locale"], this["nodeForm"]["type"], _0x7def89, _0x16e31d);
            if (_0x1e462e) return _0x1e462e;
            var _0x47193d = "FlowManager.componentFields."["concat"](String(this["nodeForm"]["type"] || "")["replace"](/\//g, "_"), ".")["concat"](_0x7def89["name"], ".")["concat"](_0x16e31d),
              _0x8800e0 = this["$t"](_0x47193d);
            if (_0x8800e0 !== _0x47193d) return _0x8800e0;
            var _0x5a87f3 = "label" === _0x16e31d ? _0x7def89["label"] || _0x7def89["name"] : _0x7def89["desc"] || "",
              _0x1a17ff = String(_0x5a87f3)["replace"](/<[^>]+>/g, "")["trim"]();
            return "HK" === this["$i18n"]["locale"] ? Object(_0x1699bf["b"])("HK", _0x1a17ff, _0x1a17ff) : _0x1a17ff;
          },
          "fieldNodeOptions": function (_0x5bd16e) {
            var _0x411cbf = _0x263c00,
              _0x235d51 = this,
              _0x3ad4d1 = this["flowNodeOptions"],
              _0x406519 = _0x3ad4d1["filter"](function (_0xbe51) {
                var _0x3ca7a4 = _0x411cbf,
                  _0x2081c4 = _0x235d51["graph"] && _0x235d51["graph"]["getCellById"](_0xbe51["value"]);
                return _0x2081c4 && "ec" === (_0x2081c4["getData"]() || {})["componentKind"];
              }),
              _0x49da64 = _0x5bd16e && _0x5bd16e["refCanvasEndpoints"];
            if (_0x5bd16e && "primary" === _0x5bd16e["ref"]) {
              if (Array["isArray"](_0x5bd16e["component"] && _0x5bd16e["component"]["options"]) && _0x5bd16e["component"]["options"]["length"]) return _0x5bd16e["component"]["options"];
              if (!Array["isArray"](_0x49da64) || !_0x49da64["length"] || !this["graph"]) return [];
            } else {
              if (!Array["isArray"](_0x49da64) || !_0x49da64["length"] || !this["graph"]) return _0x3ad4d1;
            }
            var _0x5ecba0 = new Set(_0x49da64);
            return _0x406519["filter"](function (_0x6173fc) {
              var _0xd503cd = _0x411cbf,
                _0xc9c72c = _0x235d51["graph"]["getCellById"](_0x6173fc["value"]);
              return _0xc9c72c && _0x5ecba0["has"]((_0xc9c72c["getData"]() || {})["type"]);
            });
          },
          "fieldOptionText": function (_0x3f5e34, _0x50460f) {
            var _0x30f855 = _0x263c00,
              _0x1559ac = _0x3f5e34 && null != _0x3f5e34["value"] ? String(_0x3f5e34["value"]) : "",
              _0x134110 = _0x3f5e34 && null != _0x3f5e34["label"] ? String(_0x3f5e34["label"]) : _0x1559ac,
              _0x1b5fb8 = {
                "mode": {
                  "sliding": ["滑动窗口", "Sliding"],
                  "tumbling": ["滚动窗口", "Tumbling"]
                },
                "action": {
                  "clear": ["清除告警", "Clear"],
                  "shield": ["屏蔽告警", "Shield"],
                  "unshield": ["取消屏蔽", "Unshield"]
                }
              },
              _0x2b1c46 = _0x50460f && _0x1b5fb8[_0x50460f["name"]] && _0x1b5fb8[_0x50460f["name"]][_0x1559ac];
            if (_0x2b1c46) return Object(_0x1699bf["b"])(this["$i18n"]["locale"], _0x2b1c46[0x0], _0x2b1c46[0x1]);
            if ("US" === this["$i18n"]["locale"] && /[\u3400-\u9fff]/["test"](_0x134110)) {
              var _0xe000bc = {
                "mode": {
                  0x0: "Synchronous (ignore result)",
                  0x1: "Synchronous (merge result)",
                  0x2: "Synchronous (replace result)",
                  0x3: "Asynchronous (ignore result)"
                },
                "packetMode": {
                  "line": "Line",
                  "fixed": "Fixed length",
                  "delimiter": "Custom delimiter",
                  "length_prefix_le": "Little-endian length prefix",
                  "length_prefix_be": "Big-endian length prefix"
                },
                "encode": {
                  "none": "None",
                  "hex": "Hex",
                  "base64": "Base64"
                },
                "protocol": {
                  "tcp": "TCP",
                  "udp": "UDP"
                },
                "outputMode": {
                  "metadata": "Metadata",
                  "msg": "Message"
                }
              };
              return _0x50460f && _0xe000bc[_0x50460f["name"]] && _0xe000bc[_0x50460f["name"]][_0x1559ac] || {
                "chain": "Rule chain",
                "global": "Global",
                "user": "User",
                "assistant": "Assistant",
                "Success": "Success",
                "Failure": "Failure",
                "Stream": "Stream",
                "True": "True",
                "False": "False",
                "GET": "GET",
                "POST": "POST",
                "PUT": "PUT",
                "DELETE": "DELETE",
                "PATCH": "PATCH"
              }[_0x1559ac] || _0x1559ac || _0x134110;
            }
            return "HK" === this["$i18n"]["locale"] ? Object(_0x1699bf["b"])("HK", _0x134110, _0x134110) : _0x134110;
          },
          "relationText": function (_0x5368cb) {
            var _0x43b8a4 = _0x263c00,
              _0x3304a0 = arguments["length"] > 0x1 && void 0x0 !== arguments[0x1] ? arguments[0x1] : "",
              _0x12b16f = _0x3304a0 ? this["graph"] && this["graph"]["getCellById"](_0x3304a0) : this["selectedEdge"] && this["graph"] && this["graph"]["getCellById"](this["selectedEdge"]["getSourceCellId"]()),
              _0x2c30cb = _0x12b16f && (_0x12b16f["getData"]() || {});
            if (_0x2c30cb && "ec" === _0x2c30cb["componentKind"]) {
              var _0x49649d = (_0x2c30cb["routers"] || [])["find"](function (_0x358427) {
                return _0x358427 && _0x358427["id"] === _0x5368cb;
              });
              return this["endpointRouterLabel"](_0x49649d, _0x2c30cb["type"]);
            }
            var _0x1ea1eb = _0x2c30cb && _0x2c30cb["relationTypeLabels"],
              _0x1754e1 = _0x1ea1eb && _0x1ea1eb[_0x5368cb] ? _0x1ea1eb[_0x5368cb] : {
                "Success": "成功",
                "Pending": "等待",
                "Failure": "失败",
                "Default": "默认",
                "Filtered": "过滤",
                "True": "真",
                "False": "假",
                "PartialFailure": "部分失败",
                "Changed": "已变化",
                "Unchanged": "未变化",
                "Ready": "就绪",
                "Confirmed": "已确认",
                "Timeout": "超时",
                "Online": "在线",
                "Offline": "离线",
                "Inactive": "未激活",
                "Disabled": "已禁用",
                "Stale": "数据超时",
                "Recovered": "已恢复",
                "Good": "质量正常",
                "Bad": "质量异常",
                "Uncertain": "质量不确定",
                "NotFound": "未找到",
                "Empty": "无数据",
                "window_event": "窗口事件",
                "stream_event": "流事件"
              }[_0x5368cb] || _0x5368cb;
            return Object(_0x1699bf["b"])(this["$i18n"]["locale"], _0x1754e1, _0x5368cb);
          },
          "setNodeField": function (_0x268af2, _0x59e229) {
            var _0x48ccb1 = _0x263c00;
            if (this["$set"](this["nodeForm"]["configuration"], _0x268af2, _0x59e229), "provider" === _0x268af2 && _0x59e229 && "custom" !== _0x59e229) {
              var _0x36e65d = (("ai/localIntent" === this["nodeForm"]["type"] ? this["nodeForm"]["aiEmbeddingProviders"] : this["nodeForm"]["aiProviders"]) || [])["find"](function (_0x854405) {
                return _0x854405["id"] === _0x59e229;
              });
              if (_0x36e65d) {
                _0x36e65d["url"] && this["$set"](this["nodeForm"]["configuration"], "url", _0x36e65d["url"]);
                var _0x763126 = (Array["isArray"](_0x36e65d["models"]) ? _0x36e65d["models"] : [])["map"](function (_0x5bbf86) {
                  var _0x14bcf5 = _0x48ccb1;
                  return _0x5bbf86 && null != _0x5bbf86["value"] ? _0x5bbf86["value"] : _0x5bbf86;
                })["filter"](Boolean);
                _0x36e65d["defaultModel"] ? this["$set"](this["nodeForm"]["configuration"], "model", _0x36e65d["defaultModel"]) : _0x763126["includes"](this["nodeForm"]["configuration"]["model"]) || this["$set"](this["nodeForm"]["configuration"], "model", _0x763126[0x0] || "");
              }
            }
            "provider" === _0x268af2 && this["syncProviderModelOptions"](_0x59e229), this["applyNodeForm"]();
          },
          "setNodeRefMode": function (_0x43058e) {
            var _0x20e153 = _0x263c00,
              _0x126755 = this["nodePrimaryRefField"];
            _0x126755 && "custom" === _0x43058e && (this["$set"](this["nodeForm"]["configuration"], _0x126755["name"], ""), this["applyNodeForm"]());
          },
          "setSharedRef": function (_0x1d2dfd) {
            var _0x25043a = _0x263c00,
              _0xfc806b = this["nodePrimaryRefField"];
            _0xfc806b && (this["$set"](this["nodeForm"]["configuration"], _0xfc806b["name"], _0x1d2dfd ? "ref://"["concat"](_0x1d2dfd) : ""), this["applyNodeForm"]());
          },
          "syncProviderModelOptions": function (_0x480c19) {
            var _0x38d354 = _0x263c00;
            if (_0x480c19 && "custom" !== _0x480c19) {
              var _0x25fcdb = (("ai/localIntent" === this["nodeForm"]["type"] ? this["nodeForm"]["aiEmbeddingProviders"] : this["nodeForm"]["aiProviders"]) || [])["find"](function (_0x50df88) {
                  return _0x50df88["id"] === _0x480c19;
                }),
                _0x3e426a = (this["nodeForm"]["fields"] || [])["findIndex"](function (_0x56890a) {
                  var _0xba03d0 = _0x38d354;
                  return "model" === _0x56890a["name"];
                });
              if (_0x25fcdb && !(_0x3e426a < 0x0)) {
                var _0x16f341 = this["nodeForm"]["fields"][_0x3e426a];
                this["$set"](this["nodeForm"]["fields"], _0x3e426a, Object(_0x4dbd55["a"])(Object(_0x4dbd55["a"])({}, _0x16f341), {}, {
                  "component": Object(_0x4dbd55["a"])(Object(_0x4dbd55["a"])({}, _0x16f341["component"] || {}), {}, {
                    "type": "select",
                    "options": _0x25fcdb["models"] || []
                  })
                }));
              }
            }
          },
          "setEndpointRouterField": function (_0x2d2bee, _0x113e1e) {
            var _0x4fd869 = _0x263c00,
              _0x288864 = Array["isArray"](this["nodeForm"]["routers"]) ? JSON["parse"](JSON["stringify"](this["nodeForm"]["routers"])) : [],
              _0x3958dc = _0x288864[0x0] || {
                "id": ""["concat"](this["selectedNode"] && this["selectedNode"]["id"], "-router"),
                "params": [],
                "from": {
                  "path": "",
                  "configuration": {},
                  "processors": []
                },
                "to": {
                  "path": "",
                  "configuration": {},
                  "processors": []
                }
              };
            "path" === _0x2d2bee ? (_0x3958dc["from"] = _0x3958dc["from"] || {
              "configuration": {},
              "processors": []
            }, _0x3958dc["from"]["path"] = _0x113e1e) : _0x3958dc[_0x2d2bee] = _0x113e1e, _0x288864[0x0] = _0x3958dc, this["$set"](this["nodeForm"], "routers", _0x288864), this["applyNodeForm"]();
          },
          "setEndpointRouteProperty": function (_0x3316a9, _0x365c96) {
            var _0x40e3ad = _0x263c00,
              _0x1a9e9f = Array["isArray"](this["nodeForm"]["routers"]) ? JSON["parse"](JSON["stringify"](this["nodeForm"]["routers"])) : [],
              _0x48ec05 = _0x1a9e9f[0x0] || {
                "id": ""["concat"](this["selectedNode"] && this["selectedNode"]["id"], "-router"),
                "params": [],
                "from": {
                  "path": "",
                  "configuration": {},
                  "processors": []
                },
                "to": {
                  "path": "",
                  "configuration": {},
                  "processors": []
                }
              };
            _0x48ec05["params"] = Array["isArray"](_0x48ec05["params"]) ? _0x48ec05["params"] : [], _0x48ec05["from"] = _0x48ec05["from"] || {
              "path": "",
              "configuration": {},
              "processors": []
            }, _0x48ec05["to"] = _0x48ec05["to"] || {
              "path": "",
              "configuration": {},
              "processors": []
            }, _0x48ec05["from"]["configuration"] = _0x48ec05["from"]["configuration"] || {}, _0x48ec05["to"]["configuration"] = _0x48ec05["to"]["configuration"] || {}, "method" === _0x3316a9 ? _0x48ec05["params"][0x0] = _0x365c96 : "fromProcessors" === _0x3316a9 ? _0x48ec05["from"]["processors"] = Array["isArray"](_0x365c96) ? _0x365c96 : [] : "toProcessors" === _0x3316a9 ? _0x48ec05["to"]["processors"] = Array["isArray"](_0x365c96) ? _0x365c96 : [] : "wait" === _0x3316a9 ? _0x48ec05["to"]["wait"] = Boolean(_0x365c96) : "scheduleMessage" === _0x3316a9 ? _0x48ec05["params"][0x0] = _0x365c96 : "scheduleType" === _0x3316a9 ? _0x48ec05["params"][0x1] = _0x365c96 : "mcpDescription" === _0x3316a9 ? _0x48ec05["params"][0x0] = _0x365c96 : "mcpInputSchema" === _0x3316a9 && (_0x48ec05["params"][0x1] = _0x365c96), _0x1a9e9f[0x0] = _0x48ec05, this["$set"](this["nodeForm"], "routers", _0x1a9e9f), this["applyNodeForm"]();
          },
          "endpointProcessorOptions": function (_0x53d05b) {
            var _0x587e86 = _0x263c00,
              _0x1a0660 = this["nodeForm"]["routerForm"] && this["nodeForm"]["routerForm"]["options"] && this["nodeForm"]["routerForm"]["options"][_0x53d05b];
            return Array["isArray"](_0x1a0660) ? _0x1a0660 : [];
          },
          "endpointRouterShowProcessors": function (_0x243417) {
            var _0x1e82eb = _0x263c00;
            if (!this["nodeForm"]["routerForm"]) return !0x1;
            var _0x4750ed = this["nodeForm"]["routerForm"]["from" === _0x243417 ? "from" : "to"] && this["nodeForm"]["routerForm"]["from" === _0x243417 ? "from" : "to"]["processors"];
            return !_0x4750ed || !0x0 !== _0x4750ed["hide"];
          },
          "blankEndpointRouter": function () {
            var _0x1ec0a5 = _0x263c00,
              _0x36f8db = this["nodeForm"]["type"],
              _0x217a99 = "endpoint/http" === _0x36f8db ? ["POST"] : "endpoint/schedule" === _0x36f8db ? ["", ""] : [],
              _0x11534e = {
                "id": "router-"["concat"](this["selectedNode"] && this["selectedNode"]["id"], "-")["concat"](Date["now"]()),
                "params": _0x217a99,
                "from": {
                  "path": "",
                  "desc": "",
                  "inputSchema": "",
                  "configuration": {},
                  "processors": []
                },
                "to": {
                  "path": "",
                  "configuration": {},
                  "processors": [],
                  "wait": !0x1
                }
              };
            return this["nodeForm"]["routerForm"] && this["nodeForm"]["routerForm"]["hide"] && (_0x11534e["from"]["path"] = "*"), _0x11534e;
          },
          "addEndpointRouter": function () {
            var _0x33b070 = _0x263c00;
            this["endpointRouterForm"] = this["blankEndpointRouter"](), this["endpointRouterEditing"] = !0x1, this["endpointRouterIndex"] = -0x1, this["endpointRouterVisible"] = !0x0;
          },
          "editEndpointRouter": function (_0x1e9c97) {
            var _0x483a2a = _0x263c00;
            if (this["endpointRouterForm"] = JSON["parse"](JSON["stringify"](_0x1e9c97 || this["blankEndpointRouter"]())), this["endpointRouterForm"]["params"] = Array["isArray"](this["endpointRouterForm"]["params"]) ? this["endpointRouterForm"]["params"] : [], "endpoint/mcpServer" === this["nodeForm"]["type"]) {
              var _0x1de88a = this["endpointRouterForm"]["from"] || {},
                _0x10f755 = _0x1de88a["configuration"] || {};
              this["endpointRouterForm"]["params"] = [this["endpointRouterForm"]["params"][0x0] || _0x1de88a["desc"] || _0x10f755["description"] || "", this["endpointRouterForm"]["params"][0x1] || _0x1de88a["inputSchema"] || ""], delete _0x1de88a["desc"], delete _0x1de88a["inputSchema"], this["endpointRouterForm"]["from"] = _0x1de88a;
            }
            this["endpointRouterForm"]["from"] = Object(_0x4dbd55["a"])(Object(_0x4dbd55["a"])({}, this["endpointRouterForm"]["from"] || {}), {}, {
              "processors": Array["isArray"](this["endpointRouterForm"]["from"] && this["endpointRouterForm"]["from"]["processors"]) ? this["endpointRouterForm"]["from"]["processors"] : []
            }), this["endpointRouterForm"]["to"] = Object(_0x4dbd55["a"])(Object(_0x4dbd55["a"])({}, this["endpointRouterForm"]["to"] || {}), {}, {
              "processors": Array["isArray"](this["endpointRouterForm"]["to"] && this["endpointRouterForm"]["to"]["processors"]) ? this["endpointRouterForm"]["to"]["processors"] : []
            }), this["endpointRouterIndex"] = (this["nodeForm"]["routers"] || [])["findIndex"](function (_0x723c5c) {
              return _0x723c5c && _0x723c5c["id"] === _0x1e9c97["id"];
            }), this["endpointRouterEditing"] = !0x0, this["endpointRouterVisible"] = !0x0;
          },
          "removeEndpointRouter": function (_0x178815) {
            var _0x3517c6 = _0x263c00,
              _0xfabd29 = this;
            _0x178815 && this["selectedNode"] && this["graph"] && this["graph"]["getEdges"]()["filter"](function (_0x18119e) {
              var _0x392f93 = _0x3517c6;
              return _0x18119e["getSourceCellId"]() === _0xfabd29["selectedNode"]["id"] && (_0x18119e["getData"]() || {})["routerId"] === _0x178815["id"];
            })["forEach"](function (_0x536d23) {
              var _0x35d27e = _0x3517c6;
              return _0xfabd29["graph"]["removeEdge"](_0x536d23);
            });
            var _0x5e5e9 = (this["nodeForm"]["routers"] || [])["filter"](function (_0xb53a2a) {
              return !_0x178815 || _0xb53a2a["id"] !== _0x178815["id"];
            });
            this["$set"](this["nodeForm"], "routers", _0x5e5e9), this["applyNodeForm"](), this["endpointRouterIndex"] >= _0x5e5e9["length"] && (this["endpointRouterIndex"] = -0x1);
          },
          "saveEndpointRouter": function () {
            var _0x164f37 = _0x263c00,
              _0x25d6fe = JSON["parse"](JSON["stringify"](this["endpointRouterForm"] || this["blankEndpointRouter"]()));
            if (_0x25d6fe["from"] = _0x25d6fe["from"] || {
              "path": "",
              "configuration": {},
              "processors": []
            }, _0x25d6fe["to"] = _0x25d6fe["to"] || {
              "path": "",
              "configuration": {},
              "processors": []
            }, _0x25d6fe["params"] = Array["isArray"](_0x25d6fe["params"]) ? _0x25d6fe["params"] : [], delete _0x25d6fe["from"]["desc"], delete _0x25d6fe["from"]["inputSchema"], _0x25d6fe["id"] || (_0x25d6fe["id"] = "router-"["concat"](this["selectedNode"] && this["selectedNode"]["id"], "-")["concat"](Date["now"]())), !(_0x25d6fe["from"]["path"] || this["nodeForm"]["routerForm"] && this["nodeForm"]["routerForm"]["hide"])) return this["$message"]["error"](this["$t"]("FlowManager.requiredField", {
              "node": this["nodeForm"]["name"],
              "field": this["endpointRoutePathLabel"]
            }));
            if (["endpoint/schedule", "endpoint/mcpServer"]["includes"](this["nodeForm"]["type"]) && _0x25d6fe["params"]["length"] < 0x2 && (_0x25d6fe["params"] = []["concat"](Object(_0x275925["a"])(_0x25d6fe["params"]), Object(_0x275925["a"])(Array(0x2 - _0x25d6fe["params"]["length"])["fill"]("")))), "endpoint/mcpServer" === this["nodeForm"]["type"] && !String(_0x25d6fe["params"][0x0] || "")["trim"]()) return this["$message"]["error"](this["$t"]("FlowManager.requiredField", {
              "node": this["nodeForm"]["name"],
              "field": this["$t"]("FlowManager.endpointMcpDescription")
            }));
            "endpoint/http" !== this["nodeForm"]["type"] || _0x25d6fe["params"]["length"] || (_0x25d6fe["params"] = ["POST"]);
            var _0x3c65cd = (this["nodeForm"]["routers"] || [])["map"](function (_0x3be7fa) {
              var _0x4c3b32 = _0x164f37;
              return JSON["parse"](JSON["stringify"](_0x3be7fa));
            });
            if (this["endpointRouterEditing"] && this["endpointRouterIndex"] >= 0x0 ? _0x3c65cd["splice"](this["endpointRouterIndex"], 0x1, _0x25d6fe) : _0x3c65cd["push"](_0x25d6fe), "endpoint/mcpServer" === this["nodeForm"]["type"]) {
              var _0x2bce2b = _0x3c65cd["map"](function (_0x148b16) {
                var _0x49f972 = _0x164f37;
                return _0x148b16 && _0x148b16["from"] && _0x148b16["from"]["path"];
              })["filter"](Boolean);
              if (new Set(_0x2bce2b)["size"] !== _0x2bce2b["length"]) return this["$message"]["error"](this["$t"]("FlowManager.duplicateRoute"));
            }
            this["$set"](this["nodeForm"], "routers", _0x3c65cd), this["applyNodeForm"](), this["endpointRouterVisible"] = !0x1;
          },
          "validateRequiredFields": function () {
            var _0x39c549 = _0x263c00,
              _0x5dd84e,
              _0x48de33 = this,
              _0x2408de = this["graph"] ? this["graph"]["getNodes"]() : [],
              _0x588cb8 = Object(_0x5172a2["a"])(_0x2408de);
            try {
              var _0x3464f5,
                _0x58028b = function () {
                  var _0x315665 = _0x39c549,
                    _0xb64b2 = _0x5dd84e["value"],
                    _0x32783c = _0xb64b2["getData"]() || {},
                    _0x4dadd9 = _0x32783c["configuration"] || {},
                    _0x3ec41a = _0x48de33["isMultiDataPointType"](_0x32783c["type"]),
                    _0x105e74 = "ism/deviceStatusInput" === _0x32783c["type"];
                  if ((_0x3ec41a || ["ism/deviceOutput", "ism/writeAndConfirm", "ism/derivedDataOutput", "ism/alarmAction"]["includes"](_0x32783c["type"])) && (!_0x4dadd9["deviceUuid"] || (_0x3ec41a ? !(Array["isArray"](_0x4dadd9["dataUuids"]) && _0x4dadd9["dataUuids"]["length"]) : !_0x4dadd9["dataUuid"])) || _0x105e74 && !_0x4dadd9["deviceUuid"]) return _0x48de33["selectNode"](_0xb64b2), _0x48de33["$message"]["error"](_0x48de33["$t"](_0x105e74 ? "FlowManager.nodeDeviceRequired" : "FlowManager.nodeDataPointRequired", {
                    "node": _0x32783c["name"] || _0x32783c["type"]
                  })), _0x48de33["$nextTick"](function () {
                    var _0x55143b = _0x315665;
                    return _0x48de33["openDevicePointSelector"]();
                  }), {
                    "v": !0x1
                  };
                  if ("ec" === _0x32783c["componentKind"] && _0x32783c["routerForm"] && !_0x32783c["routerForm"]["hide"]) {
                    var _0x3b8c65 = Array["isArray"](_0x32783c["routers"]) ? _0x32783c["routers"] : [],
                      _0x1bcda4 = _0x32783c["routerForm"]["from"] && _0x32783c["routerForm"]["from"]["path"],
                      _0x334ed5 = _0x32783c["routerForm"]["params"],
                      _0x4df5eb = _0x32783c["routerForm"]["from"] && _0x32783c["routerForm"]["from"]["desc"],
                      _0x8fcedd = _0x32783c["routerForm"]["from"] && _0x32783c["routerForm"]["from"]["inputSchema"],
                      _0x1824d8 = _0x3b8c65["length"] ? null : _0x1bcda4 || _0x334ed5 || {
                        "name": "path",
                        "label": "Path",
                        "required": !0x0
                      };
                    if (_0x3b8c65["some"](function (_0x1988cf) {
                      var _0x522645 = _0x315665,
                        _0x459950 = _0x1988cf && _0x1988cf["from"] && _0x1988cf["from"]["path"];
                      return _0x1bcda4 && _0x48de33["fieldIsRequired"](_0x1bcda4) && !_0x459950 ? (_0x1824d8 = _0x1bcda4, !0x0) : !_0x334ed5 || !_0x48de33["fieldIsRequired"](_0x334ed5) || "endpoint/schedule" !== _0x32783c["type"] || Array["isArray"](_0x1988cf && _0x1988cf["params"]) && _0x1988cf["params"][0x0] ? !(!_0x4df5eb || !_0x48de33["fieldIsRequired"](_0x4df5eb) || "endpoint/mcpServer" !== _0x32783c["type"] || _0x1988cf && String(Array["isArray"](_0x1988cf["params"]) && _0x1988cf["params"][0x0] || _0x1988cf["from"] && _0x1988cf["from"]["desc"] || "")["trim"]()) && (_0x1824d8 = Object(_0x4dbd55["a"])(Object(_0x4dbd55["a"])({}, _0x4df5eb), {}, {
                        "name": "desc"
                      }), !0x0) : (_0x1824d8 = _0x334ed5, !0x0);
                    }), _0x1824d8) return _0x48de33["selectNode"](_0xb64b2), _0x48de33["$message"]["error"](_0x48de33["$t"]("FlowManager.requiredField", {
                      "node": _0x32783c["name"] || _0x32783c["type"],
                      "field": _0x48de33["fieldText"](_0x1824d8, "label")
                    })), {
                      "v": !0x1
                    };
                    if ("endpoint/mcpServer" === _0x32783c["type"] && _0x8fcedd) {
                      if (_0x3b8c65["find"](function (_0x5a68ed) {
                        var _0x2a135a = _0x315665;
                        return _0x5a68ed && (Array["isArray"](_0x5a68ed["params"]) && _0x5a68ed["params"][0x1] || _0x5a68ed["from"] && _0x5a68ed["from"]["inputSchema"]) && !_0x48de33["validJson"](Array["isArray"](_0x5a68ed["params"]) && _0x5a68ed["params"][0x1] || _0x5a68ed["from"] && _0x5a68ed["from"]["inputSchema"]);
                      })) return _0x48de33["selectNode"](_0xb64b2), _0x48de33["$message"]["error"](_0x48de33["$t"]("FlowManager.invalidField", {
                        "node": _0x32783c["name"] || _0x32783c["type"],
                        "field": _0x48de33["fieldText"](Object(_0x4dbd55["a"])(Object(_0x4dbd55["a"])({}, _0x8fcedd), {}, {
                          "name": "inputSchema"
                        }), "label")
                      })), {
                        "v": !0x1
                      };
                    }
                    if (_0x32783c["routerForm"]["from"] && _0x32783c["routerForm"]["from"]["path"] && _0x32783c["routerForm"]["from"]["path"]["unique"]) {
                      var _0x4ab4bc = _0x3b8c65["map"](function (_0xb9cfec) {
                        var _0x154111 = _0x315665;
                        return _0xb9cfec && _0xb9cfec["from"] && _0xb9cfec["from"]["path"];
                      })["filter"](Boolean);
                      if (new Set(_0x4ab4bc)["size"] !== _0x4ab4bc["length"]) return _0x48de33["selectNode"](_0xb64b2), _0x48de33["$message"]["error"](_0x48de33["$t"]("FlowManager.duplicateRoute")), {
                        "v": !0x1
                      };
                    }
                  }
                  var _0x507bcd = _0x48de33["fieldValidationIssue"](_0x32783c["fields"] || [], _0x4dadd9) || _0x48de33["toolValidationIssue"](_0x32783c, _0x4dadd9);
                  return _0x507bcd && "required" === _0x507bcd["kind"] ? (_0x48de33["selectNode"](_0xb64b2), _0x48de33["$message"]["error"](_0x48de33["$t"]("FlowManager.requiredField", {
                    "node": _0x32783c["name"] || _0x32783c["type"],
                    "field": _0x48de33["fieldText"](_0x507bcd["field"], "label")
                  })), {
                    "v": !0x1
                  }) : _0x507bcd && "invalid" === _0x507bcd["kind"] ? (_0x48de33["selectNode"](_0xb64b2), _0x48de33["$message"]["error"](_0x48de33["$t"]("FlowManager.invalidField", {
                    "node": _0x32783c["name"] || _0x32783c["type"],
                    "field": _0x48de33["fieldText"](_0x507bcd["field"], "label")
                  })), {
                    "v": !0x1
                  }) : void 0x0;
                };
              for (_0x588cb8["s"](); !(_0x5dd84e = _0x588cb8["n"]())["done"];) if (_0x3464f5 = _0x58028b()) return _0x3464f5["v"];
            } catch (_0x39467e) {
              _0x588cb8["e"](_0x39467e);
            } finally {
              _0x588cb8["f"]();
            }
            return !0x0;
          },
          "categoryLabel": function (_0x558b5f) {
            var _0x5a9719 = _0x263c00,
              _0x304429 = "FlowManager.categories."["concat"](_0x558b5f),
              _0x2f64ff = this["$t"](_0x304429);
            return _0x2f64ff === _0x304429 ? _0x558b5f : _0x2f64ff;
          },
          "categoryIcon": function (_0xebbe71) {
            var _0x4d4988 = _0x263c00;
            return {
              "endpoint": "import",
              "filter": "filter",
              "transform": "swap",
              "action": "thunderbolt",
              "external": "api",
              "ai": "robot",
              "ci": "code",
              "iot": "usb",
              "stats": "line-chart",
              "storage": "database",
              "file": "file",
              "knowledge": "book",
              "flow": "branches",
              "common": "branches",
              "ism": "export"
            }[_0xebbe71] || "appstore";
          },
          "categoryClass": function (_0x1e7de0) {
            var _0x21ce26 = _0x263c00;
            return "category-"["concat"](String(_0x1e7de0 || "other")["replace"](/[^a-z0-9_-]/gi, "-"));
          },
          "nodeColor": function (_0x4cc7db, _0x3b6a0a) {
            var _0x4b345b = _0x263c00;
            return ["ism/deviceInput", "ism/realtimeAlarm", "ism/deviceStatusInput", "ism/staleDetector"]["includes"](_0x3b6a0a) ? {
              "fill": "#eef8f7",
              "stroke": "#0f9d8c"
            } : ["ism/historyData", "ism/historyAlarm", "ism/historyStats", "ism/changeFilter", "ism/dataQuality"]["includes"](_0x3b6a0a) ? {
              "fill": "#fff8e8",
              "stroke": "#c58b18"
            } : ["ism/dataAggregate", "ism/windowAggregate"]["includes"](_0x3b6a0a) ? {
              "fill": "#eef7f3",
              "stroke": "#3c8975"
            } : ["ism/deviceOutput", "ism/deviceBatchOutput", "ism/derivedDataOutput", "ism/writeAndConfirm", "ism/alarmAction"]["includes"](_0x3b6a0a) ? {
              "fill": "#f1f8ee",
              "stroke": "#559c3b"
            } : {
              "endpoint": {
                "fill": "#eef8f7",
                "stroke": "#0f9d8c"
              },
              "filter": {
                "fill": "#fff8e8",
                "stroke": "#c58b18"
              },
              "transform": {
                "fill": "#eff4fb",
                "stroke": "#5176a8"
              },
              "action": {
                "fill": "#f1f8ee",
                "stroke": "#559c3b"
              },
              "external": {
                "fill": "#fff3eb",
                "stroke": "#c86c32"
              },
              "flow": {
                "fill": "#f3f0fa",
                "stroke": "#7867a8"
              },
              "common": {
                "fill": "#f3f0fa",
                "stroke": "#7867a8"
              }
            }[_0x4cc7db] || {
              "fill": "#f7f9fa",
              "stroke": "#6f8190"
            };
          },
          "defaultFieldValue": function (_0x16ca1e) {
            var _0x26212a = _0x263c00;
            return "bool" !== _0x16ca1e["type"] && (this["isNumberField"](_0x16ca1e) ? 0x0 : this["isComplexField"](_0x16ca1e) ? _0x16ca1e["type"] && _0x16ca1e["type"]["startsWith"]("map") ? {} : [] : "");
          },
          "hasOfficialDefault": function (_0x89654) {
            return Boolean(_0x89654) || 0x0 === _0x89654;
          },
          "cloneFieldValue": function (_0x1060c6) {
            var _0x238199 = _0x263c00;
            if (null == _0x1060c6) return _0x1060c6;
            if ("object" !== Object(_0x43c675["a"])(_0x1060c6)) return _0x1060c6;
            try {
              return JSON["parse"](JSON["stringify"](_0x1060c6));
            } catch (_0x3566c8) {
              return _0x1060c6;
            }
          },
          "isNumberField": function (_0x82c934) {
            var _0x57f4f2 = _0x263c00;
            return /^(u?int|float)/["test"](_0x82c934["type"] || "");
          },
          "isComplexField": function (_0x5e51cc) {
            var _0x3f3233 = _0x263c00;
            return /^(\[|map|struct)/["test"](_0x5e51cc["type"] || "") || _0x5e51cc["fields"] && _0x5e51cc["fields"]["length"];
          },
          "isCodeField": function (_0x333bbb) {
            var _0xe974a1 = _0x263c00;
            return _0x333bbb["component"] && "codeEditor" === _0x333bbb["component"]["type"];
          },
          "complexFieldValue": function (_0x1cc18d) {
            var _0x3558c4 = _0x263c00,
              _0x1b5977 = this["nodeForm"]["configuration"][_0x1cc18d["name"]];
            try {
              return JSON["stringify"](_0x1b5977, null, 0x2);
            } catch (_0x588abb) {
              return String(null == _0x1b5977 ? "" : _0x1b5977);
            }
          },
          "setComplexField": function (_0xff9505, _0x2f846e) {
            var _0xbf3aba = _0x263c00;
            try {
              this["$set"](this["nodeForm"]["configuration"], _0xff9505["name"], JSON["parse"](_0x2f846e)), this["applyNodeForm"]();
            } catch (_0x2eb43c) {
              return;
            }
          },
          "updateEdgeLabel": function (_0x1b3e39, _0x40564f) {
            var _0x39cd34 = _0x263c00,
              _0x2e9d6b = this["graph"] && this["graph"]["getCellById"](_0x1b3e39["getSourceCellId"]()),
              _0x12a860 = _0x2e9d6b && (_0x2e9d6b["getData"]() || {}),
              _0x4bf7dd = _0x12a860 && _0x12a860["relationTypeLabels"] || {},
              _0x239c72 = _0x12a860 && "ec" === _0x12a860["componentKind"] && (_0x12a860["routers"] || [])["find"](function (_0x3c4e75) {
                return _0x3c4e75 && _0x3c4e75["id"] === _0x40564f;
              }),
              _0x11eb08 = _0x239c72 ? this["endpointRouterLabel"](_0x239c72, _0x12a860["type"]) : Object(_0x1699bf["b"])(this["$i18n"]["locale"], _0x4bf7dd[_0x40564f] || {
                "Success": "成功",
                "Pending": "等待",
                "Failure": "失败",
                "Default": "默认",
                "Filtered": "过滤",
                "True": "真",
                "False": "假",
                "window_event": "窗口事件",
                "stream_event": "流事件"
              }[_0x40564f] || _0x40564f, _0x40564f);
            _0x1b3e39["setData"](Object(_0x4dbd55["a"])(Object(_0x4dbd55["a"])({}, _0x1b3e39["getData"]()), {}, {
              "relation": _0x40564f
            })), _0x1b3e39["setLabels"]([{
              "attrs": {
                "label": {
                  "text": _0x11eb08,
                  "fill": "#425466",
                  "fontSize": 0xb,
                  "fontWeight": 0x258
                },
                "body": {
                  "fill": "#fff",
                  "stroke": "#cbd5dc",
                  "strokeWidth": 0x1,
                  "rx": 0x8,
                  "ry": 0x8
                }
              }
            }]);
          },
          "endpointRouterLabel": function (_0x42d116, _0x108091) {
            var _0x1855bd = _0x263c00;
            if (!_0x42d116) return "";
            if ("endpoint/mcpServer" === _0x108091) return _0x42d116["from"] && _0x42d116["from"]["path"] || _0x42d116["id"] || "";
            var _0x3c5e5e = Array["isArray"](_0x42d116["params"]) ? _0x42d116["params"]["join"](" ") : "",
              _0x5e25c0 = _0x42d116["from"] && _0x42d116["from"]["path"] || "";
            return ""["concat"](_0x3c5e5e)["concat"](_0x3c5e5e && _0x5e25c0 ? " " : "")["concat"](_0x5e25c0)["trim"]() || _0x42d116["id"] || "";
          },
          "ensureEndpointEdgeRouter": function (_0xd06707) {
            var _0x14b225 = _0x263c00,
              _0x469640 = this,
              _0x4f95b2 = this["graph"] && this["graph"]["getCellById"](_0xd06707["getSourceCellId"]());
            if (_0x4f95b2) {
              var _0x5dd45d = _0x4f95b2["getData"]() || {},
                _0x314d82 = Array["isArray"](_0x5dd45d["routers"]) ? JSON["parse"](JSON["stringify"](_0x5dd45d["routers"])) : [],
                _0x450618 = _0xd06707["getTargetCellId"](),
                _0x31b682 = _0x314d82["find"](function (_0x160f0b) {
                  var _0x434466 = _0x14b225;
                  return _0x160f0b && _0x160f0b["to"] && _0x469640["endpointPathTargets"](_0x160f0b["to"]["path"], _0x450618);
                });
              if (!_0x31b682) {
                var _0x4d1ba2 = new Set(this["graph"]["getEdges"]()["filter"](function (_0x26997a) {
                  var _0x1697da = _0x14b225;
                  return _0x26997a !== _0xd06707 && _0x26997a["getSourceCellId"]() === _0x4f95b2["id"];
                })["map"](function (_0x700fa3) {
                  var _0x2fec3c = _0x14b225;
                  return (_0x700fa3["getData"]() || {})["routerId"];
                })["filter"](Boolean));
                _0x31b682 = _0x314d82["find"](function (_0x75fb18) {
                  var _0x288915 = _0x14b225;
                  return _0x75fb18 && _0x75fb18["id"] && !_0x4d1ba2["has"](_0x75fb18["id"]) && !(_0x75fb18["to"] && _0x75fb18["to"]["path"]);
                });
              }
              if (!_0x31b682) _0x31b682 = {
                "id": "router-"["concat"](_0x4f95b2["id"], "-")["concat"](_0x314d82["length"] + 0x1),
                "params": [],
                "from": {
                  "path": _0x5dd45d["routerForm"] && _0x5dd45d["routerForm"]["hide"] ? "*" : "",
                  "configuration": {},
                  "processors": []
                },
                "to": {
                  "path": "node:"["concat"](_0x450618),
                  "configuration": {},
                  "processors": []
                }
              }, _0x314d82["push"](_0x31b682);
              _0xd06707["setData"](Object(_0x4dbd55["a"])(Object(_0x4dbd55["a"])({}, _0xd06707["getData"]() || {}), {}, {
                "relation": _0x31b682["id"],
                "routerId": _0x31b682["id"]
              })), _0x4f95b2["setData"](Object(_0x4dbd55["a"])(Object(_0x4dbd55["a"])({}, _0x5dd45d), {}, {
                "routers": _0x314d82
              })), this["selectedNode"] && this["selectedNode"]["id"] === _0x4f95b2["id"] && this["$set"](this["nodeForm"], "routers", JSON["parse"](JSON["stringify"](_0x314d82))), this["updateEdgeLabel"](_0xd06707, _0x31b682["id"]);
            }
          },
          "endpointPathTargets": function (_0x7eda79, _0x2bb382) {
            var _0x274c0f = _0x263c00,
              _0xb61d63 = String(_0x7eda79 || "");
            return _0xb61d63 === "node:"["concat"](_0x2bb382) || _0xb61d63["endsWith"](":"["concat"](_0x2bb382));
          },
          "setEdgeRelation": function (_0x1ccc3b) {
            var _0xf7de9d = _0x263c00;
            if (this["selectedEdge"]) {
              var _0x436132 = this["graph"] && this["graph"]["getCellById"](this["selectedEdge"]["getSourceCellId"]()),
                _0x23a9bd = _0x436132 && (_0x436132["getData"]() || {});
              if (_0x23a9bd && "ec" === _0x23a9bd["componentKind"]) (_0x23a9bd["routers"] || [])["find"](function (_0x42e4b8) {
                return _0x42e4b8 && _0x42e4b8["id"] === _0x1ccc3b;
              }), this["selectedEdge"]["setData"](Object(_0x4dbd55["a"])(Object(_0x4dbd55["a"])({}, this["selectedEdge"]["getData"]()), {}, {
                "relation": _0x1ccc3b,
                "routerId": _0x1ccc3b
              })), this["updateEdgeLabel"](this["selectedEdge"], _0x1ccc3b);else this["updateEdgeLabel"](this["selectedEdge"], _0x1ccc3b);
            }
          },
          "deleteSelectedEdge": function () {
            var _0x1df2ed = _0x263c00,
              _0x5a23be = this["getGraphSelectedCell"]("edge") || this["selectedEdge"];
            _0x5a23be && this["graph"] && this["graph"]["getCellById"](_0x5a23be["id"]) && (this["graph"]["removeEdge"](_0x5a23be), this["clearGraphSelection"]());
          },
          "formatDateTime": function (_0x3ac63b) {
            var _0x4e7edf = _0x263c00;
            if (!_0x3ac63b) return "-";
            var _0x2ce53d = new Date(_0x3ac63b);
            if (Number["isNaN"](_0x2ce53d["getTime"]())) return String(_0x3ac63b);
            var _0x1e65d5 = function (_0x829a73) {
              var _0x729e7e = _0x4e7edf;
              return String(_0x829a73)["padStart"](0x2, "0");
            };
            return ""["concat"](_0x2ce53d["getFullYear"](), "-")["concat"](_0x1e65d5(_0x2ce53d["getMonth"]() + 0x1), "-")["concat"](_0x1e65d5(_0x2ce53d["getDate"]()), " ")["concat"](_0x1e65d5(_0x2ce53d["getHours"]()), ":")["concat"](_0x1e65d5(_0x2ce53d["getMinutes"]()), ":")["concat"](_0x1e65d5(_0x2ce53d["getSeconds"]()));
          }
        }
      },
      _0x298a13 = _0x45b189,
      _0x2f6d47 = (_0x45bbdb("5b3a"), Object(_0x459805["a"])(_0x298a13, function () {
        var _0x10609f = _0x263c00,
          _0x30bba4 = this,
          _0x1b22ab = _0x30bba4["_self"]["_c"];
        return _0x1b22ab("div", {
          "staticClass": "flow-page",
          "class": {
            "standalone-designer": _0x30bba4["standaloneDesigner"]
          }
        }, [_0x30bba4["editorVisible"] ? [_0x1b22ab("header", {
          "staticClass": "flow-toolbar"
        }, [_0x1b22ab("div", {
          "staticClass": "toolbar-leading"
        }, [_0x1b22ab("a-button", {
          "staticClass": "toolbar-back",
          "attrs": {
            "title": _0x30bba4["$t"]("FlowManager.backToList"),
            "shape": "circle",
            "icon": "arrow-left"
          },
          "on": {
            "click": _0x30bba4["closeEditor"]
          }
        }), _0x1b22ab("span", {
          "staticClass": "toolbar-divider"
        }), _0x1b22ab("a-button", {
          "staticClass": "toolbar-command",
          "attrs": {
            "title": _0x30bba4["$t"]("FlowManager.toolbox"),
            "icon": "appstore",
            "type": _0x30bba4["paletteCollapsed"] ? "default" : "primary"
          },
          "on": {
            "click": _0x30bba4["togglePalette"]
          }
        }, [_0x30bba4["_v"](" " + _0x30bba4["_s"](_0x30bba4["$t"]("FlowManager.toolbox")) + " ")]), _0x1b22ab("a-button", {
          "staticClass": "toolbar-command",
          "attrs": {
            "title": _0x30bba4["$t"]("FlowManager.properties"),
            "icon": "setting",
            "type": _0x30bba4["propertiesVisible"] ? "primary" : "default"
          },
          "on": {
            "click": _0x30bba4["toggleProperties"]
          }
        }, [_0x30bba4["_v"](" " + _0x30bba4["_s"](_0x30bba4["$t"]("FlowManager.properties")) + " ")]), _0x1b22ab("span", {
          "staticClass": "toolbar-divider"
        }), _0x1b22ab("a-button", {
          "staticClass": "toolbar-command",
          "attrs": {
            "title": _0x30bba4["$t"]("FlowManager.validate"),
            "icon": "check-circle",
            "disabled": !_0x30bba4["current"]
          },
          "on": {
            "click": _0x30bba4["validateCurrent"]
          }
        }, [_0x30bba4["_v"](" " + _0x30bba4["_s"](_0x30bba4["$t"]("FlowManager.validate")) + " ")]), _0x1b22ab("a-button", {
          "staticClass": "toolbar-command",
          "attrs": {
            "title": _0x30bba4["$t"]("FlowManager.publish"),
            "icon": "cloud-upload",
            "disabled": !_0x30bba4["current"] || !_0x30bba4["current"]["FlowUuid"]
          },
          "on": {
            "click": _0x30bba4["publishCurrent"]
          }
        }, [_0x30bba4["_v"](" " + _0x30bba4["_s"](_0x30bba4["$t"]("FlowManager.publish")) + " ")]), _0x1b22ab("span", {
          "staticClass": "toolbar-divider"
        }), _0x1b22ab("a-button", {
          "staticClass": "toolbar-command",
          "attrs": {
            "title": _0x30bba4["$t"]("FlowManager.undo"),
            "icon": "undo"
          },
          "on": {
            "click": function (_0x2a7054) {
              var _0x25ed33 = _0x10609f;
              _0x30bba4["graph"] && _0x30bba4["graph"]["undo"] && _0x30bba4["graph"]["undo"]();
            }
          }
        }, [_0x30bba4["_v"](" " + _0x30bba4["_s"](_0x30bba4["$t"]("FlowManager.undo")) + " ")]), _0x1b22ab("a-button", {
          "staticClass": "toolbar-command",
          "attrs": {
            "title": _0x30bba4["$t"]("FlowManager.redo"),
            "icon": "redo"
          },
          "on": {
            "click": function (_0x27a6ac) {
              var _0xffacb3 = _0x10609f;
              _0x30bba4["graph"] && _0x30bba4["graph"]["redo"] && _0x30bba4["graph"]["redo"]();
            }
          }
        }, [_0x30bba4["_v"](" " + _0x30bba4["_s"](_0x30bba4["$t"]("FlowManager.redo")) + " ")]), _0x1b22ab("a-button", {
          "staticClass": "toolbar-command",
          "attrs": {
            "title": _0x30bba4["$t"]("FlowManager.zoomToFit"),
            "icon": "fullscreen"
          },
          "on": {
            "click": function (_0x566628) {
              var _0x412b4f = _0x10609f;
              _0x30bba4["graph"] && _0x30bba4["graph"]["zoomToFit"]({
                "padding": 0x28
              });
            }
          }
        }, [_0x30bba4["_v"](" " + _0x30bba4["_s"](_0x30bba4["$t"]("FlowManager.zoomToFit")) + " ")]), _0x1b22ab("div", {
          "staticClass": "header-confirm-actions"
        }, [_0x1b22ab("a-button", {
          "staticClass": "header-save toolbar-command",
          "attrs": {
            "title": _0x30bba4["$t"]("FlowManager.save"),
            "icon": "check",
            "loading": _0x30bba4["saving"]
          },
          "on": {
            "click": _0x30bba4["saveCurrent"]
          }
        }, [_0x30bba4["_v"](" " + _0x30bba4["_s"](_0x30bba4["$t"]("FlowManager.save")) + " ")]), _0x1b22ab("a-button", {
          "staticClass": "header-cancel toolbar-command",
          "attrs": {
            "title": _0x30bba4["$t"]("FlowManager.cancel"),
            "icon": "close"
          },
          "on": {
            "click": function (_0x46be73) {
              var _0x414327 = _0x10609f;
              _0x30bba4["current"] && _0x30bba4["loadDSL"](_0x30bba4["current"]["DraftJSON"]);
            }
          }
        }, [_0x30bba4["_v"](" " + _0x30bba4["_s"](_0x30bba4["$t"]("FlowManager.cancel")) + " ")])], 0x1)], 0x1), _0x30bba4["current"] ? _0x1b22ab("div", {
          "staticClass": "flow-title"
        }, [_0x1b22ab("div", {
          "staticClass": "flow-title-main"
        }, [_0x1b22ab("span", {
          "staticClass": "run-dot",
          "class": 0x1 === _0x30bba4["current"]["Status"] ? "online" : "offline"
        }), _0x1b22ab("strong", [_0x30bba4["_v"](_0x30bba4["_s"](_0x30bba4["current"]["Name"]))])]), _0x1b22ab("div", {
          "staticClass": "flow-title-meta"
        }, [_0x1b22ab("span", {
          "staticClass": "flow-status",
          "class": 0x1 === _0x30bba4["current"]["Status"] ? "is-online" : "is-draft"
        }, [_0x30bba4["_v"](" " + _0x30bba4["_s"](0x1 === _0x30bba4["current"]["Status"] ? _0x30bba4["$t"]("FlowManager.running") : _0x30bba4["$t"]("FlowManager.unpublished")) + " ")]), _0x1b22ab("span", {
          "staticClass": "flow-meta-divider"
        }), _0x1b22ab("small", [_0x30bba4["_v"](_0x30bba4["_s"](_0x30bba4["$t"]("FlowManager.version")) + " " + _0x30bba4["_s"](_0x30bba4["current"]["Version"] || 0x0))])])]) : _0x1b22ab("div", {
          "staticClass": "flow-title"
        }, [_0x1b22ab("strong", [_0x30bba4["_v"](_0x30bba4["_s"](_0x30bba4["$t"]("FlowManager.title")))])]), _0x1b22ab("div", {
          "staticClass": "toolbar-actions"
        }, [_0x1b22ab("a-button", {
          "staticClass": "toolbar-text-button",
          "attrs": {
            "title": _0x30bba4["$t"]("FlowManager.debugHint"),
            "icon": "bug",
            "disabled": !_0x30bba4["current"]
          },
          "on": {
            "click": _0x30bba4["openDebug"]
          }
        }, [_0x30bba4["_v"](_0x30bba4["_s"](_0x30bba4["$t"]("FlowManager.debug")))]), _0x1b22ab("a-button", {
          "staticClass": "toolbar-text-button",
          "attrs": {
            "title": _0x30bba4["$t"]("FlowManager.helpHint"),
            "icon": "question-circle"
          },
          "on": {
            "click": function (_0x320e0f) {
              var _0x43e4cc = _0x10609f;
              return _0x30bba4["openHelp"]();
            }
          }
        }, [_0x30bba4["_v"](_0x30bba4["_s"](_0x30bba4["$t"]("FlowManager.help")))])], 0x1)]), _0x1b22ab("div", {
          "staticClass": "flow-workspace"
        }, [_0x30bba4["paletteCollapsed"] ? _0x1b22ab("aside", {
          "staticClass": "collapsed-panel collapsed-panel-left",
          "on": {
            "click": _0x30bba4["togglePalette"]
          }
        }, [_0x1b22ab("a-icon", {
          "attrs": {
            "type": "double-right"
          }
        }), _0x1b22ab("span", [_0x30bba4["_v"](_0x30bba4["_s"](_0x30bba4["$t"]("FlowManager.toolbox")))])], 0x1) : _0x1b22ab("aside", {
          "staticClass": "component-palette"
        }, [_0x1b22ab("div", {
          "staticClass": "panel-header"
        }, [_0x1b22ab("strong", [_0x30bba4["_v"](_0x30bba4["_s"](_0x30bba4["$t"]("FlowManager.toolbox")))]), _0x1b22ab("a-button", {
          "attrs": {
            "type": "link",
            "icon": "double-left",
            "title": _0x30bba4["$t"]("displayConfig.collapse")
          },
          "on": {
            "click": _0x30bba4["togglePalette"]
          }
        })], 0x1), _0x1b22ab("div", {
          "staticClass": "palette-body"
        }, [_0x1b22ab("nav", {
          "staticClass": "palette-categories"
        }, _0x30bba4["_l"](_0x30bba4["catalogCategories"], function (_0x492cb5) {
          var _0x3ca4d8 = _0x10609f;
          return _0x1b22ab("a-tooltip", {
            "key": _0x492cb5["category"],
            "attrs": {
              "placement": "right"
            }
          }, [_0x1b22ab("template", {
            "slot": "title"
          }, [_0x30bba4["_v"](_0x30bba4["_s"](_0x30bba4["categoryLabel"](_0x492cb5["category"])) + "（" + _0x30bba4["_s"](_0x492cb5["count"]) + "）")]), _0x1b22ab("button", {
            "class": {
              "active": _0x30bba4["selectedCategory"] === _0x492cb5["category"]
            },
            "on": {
              "click": function (_0x575498) {
                var _0x168e32 = _0x3ca4d8;
                return _0x30bba4["selectCategory"](_0x492cb5["category"]);
              }
            }
          }, [_0x1b22ab("a-icon", {
            "attrs": {
              "type": _0x30bba4["categoryIcon"](_0x492cb5["category"])
            }
          }), _0x1b22ab("span", [_0x30bba4["_v"](_0x30bba4["_s"](_0x492cb5["count"]))])], 0x1)], 0x2);
        }), 0x1), _0x1b22ab("div", {
          "staticClass": "palette-content"
        }, [_0x1b22ab("a-input", {
          "staticClass": "palette-search",
          "attrs": {
            "allow-clear": "",
            "placeholder": _0x30bba4["$t"]("FlowManager.searchComponents")
          },
          "model": {
            "value": _0x30bba4["paletteSearch"],
            "callback": function (_0x41050a) {
              var _0x58be8a = _0x10609f;
              _0x30bba4["paletteSearch"] = _0x41050a;
            },
            "expression": "paletteSearch"
          }
        }, [_0x1b22ab("a-icon", {
          "attrs": {
            "slot": "prefix",
            "type": "search"
          },
          "slot": "prefix"
        })], 0x1), _0x1b22ab("div", {
          "staticClass": "palette-heading"
        }, [_0x1b22ab("span", [_0x1b22ab("a-icon", {
          "attrs": {
            "type": _0x30bba4["categoryIcon"](_0x30bba4["activeCatalogCategory"])
          }
        }), _0x30bba4["_v"](_0x30bba4["_s"](_0x30bba4["activeCatalogTitle"]))], 0x1), _0x1b22ab("small", [_0x30bba4["_v"](_0x30bba4["_s"](_0x30bba4["visibleComponents"]["length"]))])]), _0x30bba4["visibleComponents"]["length"] ? _0x1b22ab("div", {
          "staticClass": "palette-grid"
        }, _0x30bba4["_l"](_0x30bba4["visibleComponents"], function (_0x199615) {
          var _0x3bff26 = _0x10609f;
          return _0x1b22ab("button", {
            "key": _0x199615["type"],
            "staticClass": "palette-node",
            "class": _0x30bba4["categoryClass"](_0x30bba4["componentCategory"](_0x199615)),
            "attrs": {
              "title": _0x199615["unsafe"] ? _0x30bba4["$t"]("FlowManager.unsafeComponent") : _0x199615["desc"] || _0x199615["type"],
              "disabled": _0x199615["unsafe"],
              "draggable": !_0x199615["unsafe"]
            },
            "on": {
              "dragstart": function (_0x1535e0) {
                return _0x30bba4["startComponentDrag"](_0x199615, _0x1535e0);
              },
              "dragend": function (_0x4c5aa1) {
                var _0xb71865 = _0x3bff26;
                _0x30bba4["draggingComponent"] = null;
              },
              "click": function (_0x43905c) {
                var _0x12604b = _0x3bff26;
                return _0x30bba4["addCatalogNode"](_0x199615);
              }
            }
          }, [_0x1b22ab("span", {
            "staticClass": "node-icon"
          }, [_0x1b22ab("a-icon", {
            "attrs": {
              "type": _0x30bba4["componentIcon"](_0x199615)
            }
          })], 0x1), _0x1b22ab("span", {
            "staticClass": "node-copy"
          }, [_0x1b22ab("strong", [_0x30bba4["_v"](_0x30bba4["_s"](_0x30bba4["componentLabel"](_0x199615)))]), _0x1b22ab("small", [_0x30bba4["_v"](_0x30bba4["_s"](_0x30bba4["componentSourceLabel"](_0x199615)))])]), _0x199615["unsafe"] ? _0x1b22ab("a-icon", {
            "staticClass": "node-lock",
            "attrs": {
              "type": "lock"
            }
          }) : _0x30bba4["_e"]()], 0x1);
        }), 0x0) : _0x1b22ab("a-empty", {
          "attrs": {
            "description": _0x30bba4["$t"]("FlowManager.noComponents")
          }
        })], 0x1)])]), _0x1b22ab("main", {
          "ref": "designer",
          "staticClass": "designer",
          "on": {
            "dragover": function (_0x52150b) {
              _0x52150b["preventDefault"]();
            },
            "drop": function (_0x360e31) {
              var _0x396162 = _0x10609f;
              return _0x360e31["preventDefault"](), _0x30bba4["dropComponent"]["apply"](null, arguments);
            }
          }
        }, [_0x1b22ab("div", {
          "ref": "graph",
          "staticClass": "graph"
        }), _0x1b22ab("div", {
          "staticClass": "canvas-toolbar",
          "on": {
            "mousedown": function (_0x1b9d1a) {
              var _0x2c9df7 = _0x10609f;
              _0x1b9d1a["stopPropagation"]();
            },
            "click": function (_0x449663) {
              _0x449663["stopPropagation"]();
            }
          }
        }, [_0x1b22ab("span", {
          "staticClass": "canvas-toolbar-label"
        }, [_0x1b22ab("a-icon", {
          "attrs": {
            "type": "deployment-unit"
          }
        }), _0x30bba4["_v"](_0x30bba4["_s"](_0x30bba4["$t"]("FlowManager.title")))], 0x1), _0x30bba4["debugPlaybackSteps"]["length"] ? [_0x1b22ab("span", {
          "staticClass": "debug-playback-status",
          "class": "is-"["concat"](_0x30bba4["debugPlaybackState"])
        }, [_0x1b22ab("span", {
          "staticClass": "debug-playback-dot"
        }), _0x1b22ab("strong", [_0x30bba4["_v"](_0x30bba4["_s"](_0x30bba4["debugPlaybackLabel"]))]), _0x1b22ab("small", [_0x30bba4["_v"](_0x30bba4["_s"](Math["min"](_0x30bba4["debugPlaybackIndex"] + 0x1, _0x30bba4["debugPlaybackSteps"]["length"])) + "/" + _0x30bba4["_s"](_0x30bba4["debugPlaybackSteps"]["length"]))])]), _0x1b22ab("a-tooltip", {
          "attrs": {
            "title": "playing" === _0x30bba4["debugPlaybackState"] ? _0x30bba4["$t"]("FlowManager.pausePlayback") : _0x30bba4["$t"]("FlowManager.resumePlayback")
          }
        }, [_0x1b22ab("a-button", {
          "attrs": {
            "shape": "circle",
            "icon": "playing" === _0x30bba4["debugPlaybackState"] ? "pause" : "caret-right",
            "disabled": "completed" === _0x30bba4["debugPlaybackState"]
          },
          "on": {
            "click": _0x30bba4["toggleDebugPlayback"]
          }
        })], 0x1), _0x1b22ab("a-tooltip", {
          "attrs": {
            "title": _0x30bba4["$t"]("FlowManager.replayPlayback")
          }
        }, [_0x1b22ab("a-button", {
          "attrs": {
            "shape": "circle",
            "icon": "reload"
          },
          "on": {
            "click": _0x30bba4["replayDebugPlayback"]
          }
        })], 0x1), _0x1b22ab("a-tooltip", {
          "attrs": {
            "title": _0x30bba4["$t"]("FlowManager.clearPlayback")
          }
        }, [_0x1b22ab("a-button", {
          "attrs": {
            "shape": "circle",
            "icon": "close"
          },
          "on": {
            "click": _0x30bba4["clearDebugPlayback"]
          }
        })], 0x1)] : _0x30bba4["_e"](), _0x1b22ab("span", {
          "staticClass": "canvas-toolbar-divider"
        }), _0x1b22ab("a-button", {
          "attrs": {
            "shape": "circle",
            "icon": "fullscreen",
            "title": _0x30bba4["$t"]("FlowManager.zoomToFit")
          },
          "on": {
            "click": function (_0x5517e0) {
              var _0x289f32 = _0x10609f;
              _0x30bba4["graph"] && _0x30bba4["graph"]["zoomToFit"]({
                "padding": 0x28
              });
            }
          }
        })], 0x2), _0x30bba4["selectedNode"] ? _0x1b22ab("div", {
          "staticClass": "node-action-toolbar",
          "style": _0x30bba4["nodeActionStyle"],
          "on": {
            "mousedown": function (_0x29dd88) {
              var _0x6e2a23 = _0x10609f;
              _0x29dd88["stopPropagation"]();
            },
            "click": function (_0x30af76) {
              var _0x3b0347 = _0x10609f;
              _0x30af76["stopPropagation"]();
            }
          }
        }, [_0x1b22ab("a-tooltip", {
          "attrs": {
            "title": _0x30bba4["$t"]("FlowManager.editNode")
          }
        }, [_0x1b22ab("a-button", {
          "staticClass": "node-action-edit",
          "attrs": {
            "shape": "circle",
            "icon": "edit"
          },
          "on": {
            "click": _0x30bba4["editSelectedNode"]
          }
        })], 0x1), _0x1b22ab("a-tooltip", {
          "attrs": {
            "title": _0x30bba4["$t"]("FlowManager.deleteNode")
          }
        }, [_0x1b22ab("a-button", {
          "staticClass": "node-action-delete",
          "attrs": {
            "shape": "circle",
            "icon": "delete"
          },
          "on": {
            "click": _0x30bba4["deleteSelected"]
          }
        })], 0x1), _0x1b22ab("a-tooltip", {
          "attrs": {
            "title": _0x30bba4["selectedNodeIsEndpoint"] ? _0x30bba4["$t"]("FlowManager.endpointRunUnsupported") : _0x30bba4["$t"]("FlowManager.runFromNode")
          }
        }, [_0x1b22ab("a-button", {
          "staticClass": "node-action-run",
          "attrs": {
            "shape": "circle",
            "icon": "play-circle",
            "disabled": _0x30bba4["selectedNodeIsEndpoint"] || _0x30bba4["nodeExecuting"],
            "loading": _0x30bba4["nodeExecuting"] && "from" === _0x30bba4["nodeExecutionMode"]
          },
          "on": {
            "click": function (_0x190bc7) {
              var _0x360ee = _0x10609f;
              return _0x30bba4["runSelectedNode"](!0x1);
            }
          }
        })], 0x1), _0x1b22ab("a-tooltip", {
          "attrs": {
            "title": _0x30bba4["selectedNodeIsEndpoint"] ? _0x30bba4["$t"]("FlowManager.endpointRunUnsupported") : _0x30bba4["$t"]("FlowManager.runOnlyNode")
          }
        }, [_0x1b22ab("a-button", {
          "staticClass": "node-action-only",
          "attrs": {
            "shape": "circle",
            "icon": "caret-right",
            "disabled": _0x30bba4["selectedNodeIsEndpoint"] || _0x30bba4["nodeExecuting"],
            "loading": _0x30bba4["nodeExecuting"] && "only" === _0x30bba4["nodeExecutionMode"]
          },
          "on": {
            "click": function (_0x13524a) {
              var _0x245f97 = _0x10609f;
              return _0x30bba4["runSelectedNode"](!0x0);
            }
          }
        })], 0x1)], 0x1) : _0x30bba4["_e"](), _0x1b22ab("div", {
          "staticClass": "canvas-status"
        }, [_0x1b22ab("span", {
          "staticClass": "canvas-status-dot"
        }), _0x30bba4["_v"](_0x30bba4["_s"](_0x30bba4["current"] ? _0x30bba4["$t"]("FlowManager.version") + " " + (_0x30bba4["current"]["Version"] || 0x0) : _0x30bba4["$t"]("FlowManager.title")))])]), _0x30bba4["propertiesVisible"] ? _0x1b22ab("aside", {
          "staticClass": "flow-properties"
        }, [_0x1b22ab("div", {
          "staticClass": "panel-header"
        }, [_0x1b22ab("strong", [_0x30bba4["_v"](_0x30bba4["_s"](_0x30bba4["$t"]("FlowManager.properties")))]), _0x1b22ab("span", {
          "staticClass": "panel-header-actions"
        }, [_0x30bba4["selectedNode"] ? _0x1b22ab("a-button", {
          "attrs": {
            "type": "link",
            "icon": "question-circle",
            "title": _0x30bba4["$t"]("FlowManager.componentHelp")
          },
          "on": {
            "click": function (_0x1852ed) {
              var _0x2f1524 = _0x10609f;
              return _0x30bba4["openHelp"](_0x30bba4["nodeForm"]["type"]);
            }
          }
        }) : _0x30bba4["_e"](), _0x1b22ab("a-button", {
          "attrs": {
            "type": "link",
            "icon": "double-right",
            "title": _0x30bba4["$t"]("displayConfig.collapse")
          },
          "on": {
            "click": _0x30bba4["toggleProperties"]
          }
        })], 0x1)]), _0x1b22ab("div", {
          "staticClass": "properties-content"
        }, [_0x30bba4["selectedNode"] ? [_0x1b22ab("a-form", {
          "attrs": {
            "layout": "vertical"
          }
        }, [_0x1b22ab("a-form-item", {
          "attrs": {
            "label": _0x30bba4["$t"]("FlowManager.nodeName")
          }
        }, [_0x1b22ab("a-input", {
          "on": {
            "change": _0x30bba4["applyNodeForm"]
          },
          "model": {
            "value": _0x30bba4["nodeForm"]["name"],
            "callback": function (_0x190188) {
              var _0x31288b = _0x10609f;
              _0x30bba4["$set"](_0x30bba4["nodeForm"], "name", _0x190188);
            },
            "expression": "nodeForm.name"
          }
        })], 0x1), _0x30bba4["deviceDataBindingNode"] ? _0x1b22ab("a-form-item", {
          "attrs": {
            "label": _0x30bba4["deviceDataPointFieldLabel"],
            "required": "",
            "help": _0x30bba4["deviceDataPointHelp"]
          }
        }, [_0x1b22ab("a-button", {
          "staticClass": "data-point-selector",
          "attrs": {
            "block": ""
          },
          "on": {
            "click": _0x30bba4["openDevicePointSelector"]
          }
        }, [_0x1b22ab("a-icon", {
          "attrs": {
            "type": "database"
          }
        }), _0x1b22ab("span", [_0x30bba4["_v"](_0x30bba4["_s"](_0x30bba4["deviceDataPointDisplay"] || _0x30bba4["deviceDataPointPlaceholder"]))]), _0x1b22ab("a-icon", {
          "attrs": {
            "type": "right"
          }
        })], 0x1)], 0x1) : _0x30bba4["_e"](), _0x30bba4["nodePrimaryRefField"] ? [_0x1b22ab("a-form-item", {
          "attrs": {
            "label": _0x30bba4["$t"]("FlowManager.connectionMode")
          }
        }, [_0x1b22ab("a-select", {
          "staticStyle": {
            "width": "100%"
          },
          "attrs": {
            "value": _0x30bba4["nodeRefMode"]
          },
          "on": {
            "change": _0x30bba4["setNodeRefMode"]
          }
        }, [_0x1b22ab("a-select-option", {
          "attrs": {
            "value": "custom"
          }
        }, [_0x30bba4["_v"](_0x30bba4["_s"](_0x30bba4["$t"]("FlowManager.customConnection")))]), _0x1b22ab("a-select-option", {
          "attrs": {
            "value": "shared"
          }
        }, [_0x30bba4["_v"](_0x30bba4["_s"](_0x30bba4["$t"]("FlowManager.sharedConnection")))])], 0x1)], 0x1), "shared" === _0x30bba4["nodeRefMode"] ? _0x1b22ab("a-form-item", {
          "attrs": {
            "label": _0x30bba4["fieldText"](_0x30bba4["nodePrimaryRefField"], "label")
          }
        }, [_0x1b22ab("a-select", {
          "staticStyle": {
            "width": "100%"
          },
          "attrs": {
            "value": _0x30bba4["sharedRefId"],
            "show-search": "",
            "allow-clear": "",
            "option-filter-prop": "children"
          },
          "on": {
            "change": _0x30bba4["setSharedRef"]
          }
        }, _0x30bba4["_l"](_0x30bba4["sharedRefOptions"], function (_0xd93d6f) {
          var _0xe5b616 = _0x10609f;
          return _0x1b22ab("a-select-option", {
            "key": _0xd93d6f["value"],
            "attrs": {
              "value": _0xd93d6f["value"]
            }
          }, [_0x30bba4["_v"](_0x30bba4["_s"](_0xd93d6f["label"]))]);
        }), 0x1)], 0x1) : _0x30bba4["_e"]()] : _0x30bba4["_e"](), _0x30bba4["_l"](_0x30bba4["visibleNodeFields"], function (_0x5dc348) {
          var _0x1e0836 = _0x10609f;
          return _0x1b22ab("a-form-item", {
            "key": _0x5dc348["name"],
            "attrs": {
              "label": _0x30bba4["fieldText"](_0x5dc348, "label"),
              "required": _0x30bba4["fieldIsRequired"](_0x5dc348),
              "help": _0x30bba4["fieldText"](_0x5dc348, "desc")
            }
          }, [_0x1b22ab("flow-field-editor", {
            "attrs": {
              "field": _0x5dc348,
              "value": _0x30bba4["nodeForm"]["configuration"][_0x5dc348["name"]],
              "labeler": _0x30bba4["fieldLabeler"],
              "option-labeler": _0x30bba4["fieldOptionLabeler"],
              "rule-chain-options": _0x30bba4["flowRuleChainOptions"],
              "node-options": _0x30bba4["fieldNodeOptions"](_0x5dc348),
              "tool-options": _0x30bba4["nodeForm"]["toolOptions"] || []
            },
            "on": {
              "input": function (_0xbb9fca) {
                var _0x146fbd = _0x1e0836;
                return _0x30bba4["setNodeField"](_0x5dc348["name"], _0xbb9fca);
              }
            }
          })], 0x1);
        }), _0x30bba4["selectedNodeIsEndpoint"] && _0x30bba4["endpointRouterFields"]["length"] ? [_0x1b22ab("a-divider", {
          "attrs": {
            "orientation": "left"
          }
        }, [_0x30bba4["_v"](_0x30bba4["_s"](_0x30bba4["$t"]("FlowManager.endpointRoute")))]), _0x30bba4["_l"](_0x30bba4["endpointRouterFields"], function (_0x5ba8ad) {
          var _0x37e27f = _0x10609f;
          return _0x1b22ab("a-form-item", {
            "key": "router-"["concat"](_0x5ba8ad["name"]),
            "attrs": {
              "label": _0x30bba4["fieldText"](_0x5ba8ad, "label"),
              "required": _0x30bba4["fieldIsRequired"](_0x5ba8ad),
              "help": _0x30bba4["fieldText"](_0x5ba8ad, "desc")
            }
          }, [_0x1b22ab("flow-field-editor", {
            "attrs": {
              "field": _0x5ba8ad,
              "value": _0x30bba4["endpointRouterConfiguration"][_0x5ba8ad["name"]],
              "labeler": _0x30bba4["fieldLabeler"],
              "option-labeler": _0x30bba4["fieldOptionLabeler"],
              "rule-chain-options": _0x30bba4["flowRuleChainOptions"],
              "node-options": _0x30bba4["flowNodeOptions"]
            },
            "on": {
              "input": function (_0x4cc083) {
                var _0x2e5908 = _0x37e27f;
                return _0x30bba4["setEndpointRouterField"](_0x5ba8ad["name"], _0x4cc083);
              }
            }
          })], 0x1);
        })] : _0x30bba4["_e"](), _0x30bba4["selectedNodeIsEndpoint"] && _0x30bba4["endpointRouteVisible"] ? [_0x1b22ab("div", {
          "staticClass": "endpoint-router-toolbar"
        }, [_0x1b22ab("strong", [_0x30bba4["_v"](_0x30bba4["_s"](_0x30bba4["$t"]("FlowManager.endpointRoutes")))]), _0x1b22ab("a-button", {
          "attrs": {
            "type": "primary",
            "size": "small",
            "icon": "plus"
          },
          "on": {
            "click": _0x30bba4["addEndpointRouter"]
          }
        }, [_0x30bba4["_v"](_0x30bba4["_s"](_0x30bba4["$t"]("FlowManager.addRoute")))])], 0x1), _0x30bba4["nodeForm"]["routers"] && _0x30bba4["nodeForm"]["routers"]["length"] ? _0x1b22ab("a-list", {
          "staticClass": "endpoint-router-list",
          "attrs": {
            "size": "small",
            "bordered": ""
          }
        }, _0x30bba4["_l"](_0x30bba4["nodeForm"]["routers"], function (_0x4bc1a7) {
          var _0x1caaa6 = _0x10609f;
          return _0x1b22ab("a-list-item", {
            "key": _0x4bc1a7["id"]
          }, [_0x1b22ab("div", {
            "staticClass": "endpoint-router-row"
          }, [_0x1b22ab("span", {
            "staticClass": "endpoint-router-label"
          }, [_0x30bba4["_v"](_0x30bba4["_s"](_0x30bba4["endpointRouterLabel"](_0x4bc1a7, _0x30bba4["nodeForm"]["type"]) || _0x4bc1a7["id"]))]), _0x1b22ab("span", [_0x1b22ab("a-button", {
            "attrs": {
              "type": "link",
              "size": "small",
              "icon": "edit"
            },
            "on": {
              "click": function (_0x7a9666) {
                var _0x4e9eb1 = _0x1caaa6;
                return _0x30bba4["editEndpointRouter"](_0x4bc1a7);
              }
            }
          }), _0x1b22ab("a-button", {
            "staticClass": "danger-link",
            "attrs": {
              "type": "link",
              "size": "small",
              "icon": "delete"
            },
            "on": {
              "click": function (_0x1a895d) {
                var _0x8654db = _0x1caaa6;
                return _0x30bba4["removeEndpointRouter"](_0x4bc1a7);
              }
            }
          })], 0x1)])]);
        }), 0x1) : _0x30bba4["_e"](), "endpoint/http" === _0x30bba4["nodeForm"]["type"] ? _0x1b22ab("a-form-item", {
          "attrs": {
            "label": _0x30bba4["$t"]("FlowManager.endpointMethod")
          }
        }, [_0x1b22ab("a-select", {
          "staticStyle": {
            "width": "100%"
          },
          "attrs": {
            "value": _0x30bba4["endpointMethod"]
          },
          "on": {
            "change": function (_0x4fe955) {
              var _0x5012be = _0x10609f;
              return _0x30bba4["setEndpointRouteProperty"]("method", _0x4fe955);
            }
          }
        }, _0x30bba4["_l"](_0x30bba4["endpointHttpMethods"], function (_0x162834) {
          var _0xa2ba03 = _0x10609f;
          return _0x1b22ab("a-select-option", {
            "key": _0x162834,
            "attrs": {
              "value": _0x162834
            }
          }, [_0x30bba4["_v"](_0x30bba4["_s"](_0x162834))]);
        }), 0x1)], 0x1) : _0x30bba4["_e"](), _0x30bba4["endpointShowFromProcessors"] ? _0x1b22ab("a-form-item", {
          "attrs": {
            "label": _0x30bba4["$t"]("FlowManager.endpointFromProcessors")
          }
        }, [_0x1b22ab("a-select", {
          "staticStyle": {
            "width": "100%"
          },
          "attrs": {
            "value": _0x30bba4["endpointFromProcessors"],
            "mode": "tags"
          },
          "on": {
            "change": function (_0x4de859) {
              var _0x3760d5 = _0x10609f;
              return _0x30bba4["setEndpointRouteProperty"]("fromProcessors", _0x4de859);
            }
          }
        }, _0x30bba4["_l"](_0x30bba4["endpointProcessorOptions"]("inProcessors"), function (_0x4274e7) {
          var _0x2166e5 = _0x10609f;
          return _0x1b22ab("a-select-option", {
            "key": _0x4274e7,
            "attrs": {
              "value": _0x4274e7
            }
          }, [_0x30bba4["_v"](_0x30bba4["_s"](_0x4274e7))]);
        }), 0x1)], 0x1) : _0x30bba4["_e"](), _0x30bba4["endpointShowToProcessors"] ? _0x1b22ab("a-form-item", {
          "attrs": {
            "label": _0x30bba4["$t"]("FlowManager.endpointToProcessors")
          }
        }, [_0x1b22ab("a-select", {
          "staticStyle": {
            "width": "100%"
          },
          "attrs": {
            "value": _0x30bba4["endpointToProcessors"],
            "mode": "tags"
          },
          "on": {
            "change": function (_0x4d0de1) {
              var _0x26f374 = _0x10609f;
              return _0x30bba4["setEndpointRouteProperty"]("toProcessors", _0x4d0de1);
            }
          }
        }, _0x30bba4["_l"](_0x30bba4["endpointProcessorOptions"]("outProcessors"), function (_0x107fdf) {
          var _0x54315f = _0x10609f;
          return _0x1b22ab("a-select-option", {
            "key": _0x107fdf,
            "attrs": {
              "value": _0x107fdf
            }
          }, [_0x30bba4["_v"](_0x30bba4["_s"](_0x107fdf))]);
        }), 0x1)], 0x1) : _0x30bba4["_e"](), "endpoint/http" === _0x30bba4["nodeForm"]["type"] ? _0x1b22ab("a-form-item", {
          "attrs": {
            "label": _0x30bba4["$t"]("FlowManager.endpointWait")
          }
        }, [_0x1b22ab("a-switch", {
          "attrs": {
            "checked": _0x30bba4["endpointWait"]
          },
          "on": {
            "change": function (_0x221041) {
              var _0x594bad = _0x10609f;
              return _0x30bba4["setEndpointRouteProperty"]("wait", _0x221041);
            }
          }
        })], 0x1) : _0x30bba4["_e"](), "endpoint/schedule" === _0x30bba4["nodeForm"]["type"] ? [_0x1b22ab("a-form-item", {
          "attrs": {
            "label": _0x30bba4["$t"]("FlowManager.endpointScheduleMessage")
          }
        }, [_0x1b22ab("a-textarea", {
          "attrs": {
            "value": _0x30bba4["endpointScheduleMessage"],
            "rows": 0x3
          },
          "on": {
            "change": function (_0x3e2376) {
              var _0x38e23a = _0x10609f;
              return _0x30bba4["setEndpointRouteProperty"]("scheduleMessage", _0x3e2376["target"]["value"]);
            }
          }
        })], 0x1), _0x1b22ab("a-form-item", {
          "attrs": {
            "label": _0x30bba4["$t"]("FlowManager.endpointScheduleType")
          }
        }, [_0x1b22ab("a-select", {
          "staticStyle": {
            "width": "100%"
          },
          "attrs": {
            "value": _0x30bba4["endpointScheduleType"]
          },
          "on": {
            "change": function (_0x26e8bc) {
              var _0x17c5f7 = _0x10609f;
              return _0x30bba4["setEndpointRouteProperty"]("scheduleType", _0x26e8bc);
            }
          }
        }, [_0x1b22ab("a-select-option", {
          "attrs": {
            "value": "JSON"
          }
        }, [_0x30bba4["_v"]("JSON")]), _0x1b22ab("a-select-option", {
          "attrs": {
            "value": "TEXT"
          }
        }, [_0x30bba4["_v"]("TEXT")])], 0x1)], 0x1)] : _0x30bba4["_e"](), "endpoint/mcpServer" === _0x30bba4["nodeForm"]["type"] ? _0x1b22ab("a-form-item", {
          "attrs": {
            "label": _0x30bba4["$t"]("FlowManager.endpointMcpDescription")
          }
        }, [_0x1b22ab("a-textarea", {
          "attrs": {
            "value": _0x30bba4["endpointMcpDescription"],
            "rows": 0x3
          },
          "on": {
            "change": function (_0x1fe080) {
              var _0x453c0b = _0x10609f;
              return _0x30bba4["setEndpointRouteProperty"]("mcpDescription", _0x1fe080["target"]["value"]);
            }
          }
        })], 0x1) : _0x30bba4["_e"](), "endpoint/mcpServer" === _0x30bba4["nodeForm"]["type"] ? _0x1b22ab("a-form-item", {
          "attrs": {
            "label": _0x30bba4["$t"]("FlowManager.endpointMcpSchema")
          }
        }, [_0x1b22ab("a-textarea", {
          "staticClass": "code-editor",
          "attrs": {
            "value": _0x30bba4["endpointMcpInputSchema"],
            "rows": 0x8
          },
          "on": {
            "change": function (_0x400b88) {
              var _0x419546 = _0x10609f;
              return _0x30bba4["setEndpointRouteProperty"]("mcpInputSchema", _0x400b88["target"]["value"]);
            }
          }
        })], 0x1) : _0x30bba4["_e"]()] : _0x30bba4["_e"](), _0x1b22ab("a-button", {
          "attrs": {
            "type": "danger",
            "icon": "delete",
            "block": ""
          },
          "on": {
            "click": _0x30bba4["deleteSelected"]
          }
        }, [_0x30bba4["_v"](_0x30bba4["_s"](_0x30bba4["$t"]("FlowManager.deleteNode")))])], 0x2)] : _0x30bba4["selectedEdge"] ? [_0x1b22ab("a-form", {
          "attrs": {
            "layout": "vertical"
          }
        }, [_0x1b22ab("a-form-item", {
          "attrs": {
            "label": _0x30bba4["$t"]("FlowManager.relationship")
          }
        }, [_0x30bba4["edgeRelationAllowCreate"] ? _0x1b22ab("a-select", {
          "staticStyle": {
            "width": "100%"
          },
          "attrs": {
            "value": _0x30bba4["edgeRelation"],
            "mode": "combobox",
            "show-search": ""
          },
          "on": {
            "change": _0x30bba4["setEdgeRelation"]
          }
        }, _0x30bba4["_l"](_0x30bba4["edgeRelations"], function (_0x2e73e1) {
          var _0xb466cd = _0x10609f;
          return _0x1b22ab("a-select-option", {
            "key": _0x2e73e1,
            "attrs": {
              "value": _0x2e73e1
            }
          }, [_0x30bba4["_v"](_0x30bba4["_s"](_0x30bba4["relationText"](_0x2e73e1)))]);
        }), 0x1) : _0x1b22ab("a-select", {
          "staticStyle": {
            "width": "100%"
          },
          "attrs": {
            "value": _0x30bba4["edgeRelation"]
          },
          "on": {
            "change": _0x30bba4["setEdgeRelation"]
          }
        }, _0x30bba4["_l"](_0x30bba4["edgeRelations"], function (_0x47789b) {
          var _0x3a5e99 = _0x10609f;
          return _0x1b22ab("a-select-option", {
            "key": _0x47789b,
            "attrs": {
              "value": _0x47789b
            }
          }, [_0x30bba4["_v"](_0x30bba4["_s"](_0x30bba4["relationText"](_0x47789b)))]);
        }), 0x1)], 0x1), _0x1b22ab("a-button", {
          "attrs": {
            "type": "danger",
            "icon": "delete",
            "block": ""
          },
          "on": {
            "click": _0x30bba4["deleteSelectedEdge"]
          }
        }, [_0x30bba4["_v"](_0x30bba4["_s"](_0x30bba4["$t"]("FlowManager.deleteConnection")))])], 0x1)] : _0x30bba4["current"] ? [_0x1b22ab("a-form", {
          "attrs": {
            "layout": "vertical"
          }
        }, [_0x1b22ab("a-form-item", {
          "attrs": {
            "label": _0x30bba4["$t"]("FlowManager.flowName")
          }
        }, [_0x1b22ab("a-input", {
          "model": {
            "value": _0x30bba4["current"]["Name"],
            "callback": function (_0x1e4d75) {
              var _0x390c98 = _0x10609f;
              _0x30bba4["$set"](_0x30bba4["current"], "Name", _0x1e4d75);
            },
            "expression": "current.Name"
          }
        })], 0x1), _0x1b22ab("a-form-item", {
          "attrs": {
            "label": _0x30bba4["$t"]("FlowManager.description")
          }
        }, [_0x1b22ab("a-textarea", {
          "attrs": {
            "rows": 0x4
          },
          "model": {
            "value": _0x30bba4["current"]["Description"],
            "callback": function (_0x1c18f9) {
              var _0x5c36a6 = _0x10609f;
              _0x30bba4["$set"](_0x30bba4["current"], "Description", _0x1c18f9);
            },
            "expression": "current.Description"
          }
        })], 0x1), _0x1b22ab("a-form-item", {
          "attrs": {
            "label": _0x30bba4["$t"]("FlowManager.status")
          }
        }, [_0x1b22ab("a-tag", {
          "attrs": {
            "color": 0x1 === _0x30bba4["current"]["Status"] ? "green" : "default"
          }
        }, [_0x30bba4["_v"](_0x30bba4["_s"](0x1 === _0x30bba4["current"]["Status"] ? _0x30bba4["$t"]("FlowManager.running") : _0x30bba4["$t"]("FlowManager.unpublished")))]), 0x1 === _0x30bba4["current"]["Status"] ? _0x1b22ab("a-button", {
          "attrs": {
            "type": "link"
          },
          "on": {
            "click": _0x30bba4["stopCurrent"]
          }
        }, [_0x30bba4["_v"](_0x30bba4["_s"](_0x30bba4["$t"]("FlowManager.disable")))]) : _0x30bba4["_e"]()], 0x1)], 0x1)] : _0x1b22ab("a-empty", {
          "attrs": {
            "description": _0x30bba4["$t"]("FlowManager.empty")
          }
        })], 0x2)]) : _0x1b22ab("aside", {
          "staticClass": "collapsed-panel collapsed-panel-right",
          "on": {
            "click": _0x30bba4["toggleProperties"]
          }
        }, [_0x1b22ab("a-icon", {
          "attrs": {
            "type": "double-left"
          }
        }), _0x1b22ab("span", [_0x30bba4["_v"](_0x30bba4["_s"](_0x30bba4["$t"]("FlowManager.properties")))])], 0x1)])] : _0x1b22ab("div", {
          "staticClass": "flow-list-page"
        }, [_0x1b22ab("div", {
          "staticClass": "flow-list-actions"
        }, [_0x1b22ab("a-button", {
          "attrs": {
            "type": "primary",
            "icon": "plus"
          },
          "on": {
            "click": _0x30bba4["newFlow"]
          }
        }, [_0x30bba4["_v"](_0x30bba4["_s"](_0x30bba4["$t"]("FlowManager.newFlow")))]), _0x1b22ab("a-button", {
          "attrs": {
            "icon": "reload",
            "loading": _0x30bba4["loading"]
          },
          "on": {
            "click": _0x30bba4["refresh"]
          }
        }, [_0x30bba4["_v"](_0x30bba4["_s"](_0x30bba4["$t"]("FlowManager.refresh")))])], 0x1), _0x1b22ab("a-table", {
          "attrs": {
            "columns": _0x30bba4["flowColumns"],
            "data-source": _0x30bba4["flows"],
            "row-key": function (_0x222b7d) {
              return _0x222b7d["FlowUuid"];
            },
            "loading": _0x30bba4["loading"],
            "pagination": !0x1,
            "bordered": ""
          },
          "scopedSlots": _0x30bba4["_u"]([{
            "key": "status",
            "fn": function (_0x21930f) {
              var _0xaa91a0 = _0x10609f;
              return [_0x1b22ab("a-tag", {
                "attrs": {
                  "color": 0x1 === _0x21930f ? "green" : "orange"
                }
              }, [_0x30bba4["_v"](_0x30bba4["_s"](0x1 === _0x21930f ? _0x30bba4["$t"]("FlowManager.running") : _0x30bba4["$t"]("FlowManager.unpublished")))])];
            }
          }, {
            "key": "updatedAt",
            "fn": function (_0x2797ff) {
              var _0x280a4d = _0x10609f;
              return [_0x30bba4["_v"](_0x30bba4["_s"](_0x30bba4["formatDateTime"](_0x2797ff)))];
            }
          }, {
            "key": "operation",
            "fn": function (_0x768983, _0x193890) {
              var _0x13f908 = _0x10609f;
              return [_0x1b22ab("span", {
                "staticClass": "flow-operation-actions"
              }, [_0x1b22ab("a-button", {
                "attrs": {
                  "type": "link",
                  "icon": "edit"
                },
                "on": {
                  "click": function (_0x487def) {
                    var _0x184a4d = _0x13f908;
                    return _0x30bba4["openQuickEdit"](_0x193890);
                  }
                }
              }, [_0x30bba4["_v"](_0x30bba4["_s"](_0x30bba4["$t"]("FlowManager.edit")))]), _0x1b22ab("span", {
                "staticClass": "flow-operation-divider",
                "attrs": {
                  "aria-hidden": "true"
                }
              }), _0x1b22ab("a-button", {
                "attrs": {
                  "type": "link",
                  "icon": "branches"
                },
                "on": {
                  "click": function (_0x17ad5f) {
                    var _0x13430b = _0x13f908;
                    return _0x30bba4["openFlow"](_0x193890);
                  }
                }
              }, [_0x30bba4["_v"](_0x30bba4["_s"](_0x30bba4["$t"]("FlowManager.design")))]), _0x1b22ab("span", {
                "staticClass": "flow-operation-divider",
                "attrs": {
                  "aria-hidden": "true"
                }
              }), 0x1 === _0x193890["Status"] ? [_0x1b22ab("a-button", {
                "attrs": {
                  "type": "link",
                  "icon": "stop"
                },
                "on": {
                  "click": function (_0x24b333) {
                    var _0x103475 = _0x13f908;
                    return _0x30bba4["stopFlow"](_0x193890);
                  }
                }
              }, [_0x30bba4["_v"](_0x30bba4["_s"](_0x30bba4["$t"]("FlowManager.disable")))]), _0x1b22ab("span", {
                "staticClass": "flow-operation-divider",
                "attrs": {
                  "aria-hidden": "true"
                }
              })] : _0x30bba4["_e"](), _0x1b22ab("a-popconfirm", {
                "attrs": {
                  "title": _0x30bba4["$t"]("FlowManager.deleteConfirm")
                },
                "on": {
                  "confirm": function (_0x22c18c) {
                    return _0x30bba4["removeFlow"](_0x193890);
                  }
                }
              }, [_0x1b22ab("a-button", {
                "staticClass": "danger-link",
                "attrs": {
                  "type": "link",
                  "icon": "delete"
                }
              }, [_0x30bba4["_v"](_0x30bba4["_s"](_0x30bba4["$t"]("FlowManager.delete")))])], 0x1)], 0x2)];
            }
          }], null, !0x1, 0xc42ed89f)
        })], 0x1), _0x1b22ab("a-drawer", {
          "attrs": {
            "title": _0x30bba4["$t"]("FlowManager.flows"),
            "placement": "left",
            "width": 0x12c,
            "visible": _0x30bba4["flowDrawer"]
          },
          "on": {
            "close": function (_0x1b23d8) {
              var _0x3abff7 = _0x10609f;
              _0x30bba4["flowDrawer"] = !0x1;
            }
          }
        }, [_0x1b22ab("a-spin", {
          "attrs": {
            "spinning": _0x30bba4["loading"]
          }
        }, _0x30bba4["_l"](_0x30bba4["flows"], function (_0x17a754) {
          var _0x7ea967 = _0x10609f;
          return _0x1b22ab("button", {
            "key": _0x17a754["FlowUuid"],
            "staticClass": "flow-row",
            "class": {
              "active": _0x30bba4["current"] && _0x30bba4["current"]["FlowUuid"] === _0x17a754["FlowUuid"]
            },
            "on": {
              "click": function (_0x46936f) {
                var _0x528491 = _0x7ea967;
                _0x30bba4["openFlow"](_0x17a754), _0x30bba4["flowDrawer"] = !0x1;
              }
            }
          }, [_0x1b22ab("span", {
            "staticClass": "status",
            "class": 0x1 === _0x17a754["Status"] ? "online" : "offline"
          }), _0x1b22ab("span", {
            "staticClass": "flow-name"
          }, [_0x30bba4["_v"](_0x30bba4["_s"](_0x17a754["Name"]))]), _0x1b22ab("a-icon", {
            "staticClass": "delete",
            "attrs": {
              "type": "delete"
            },
            "on": {
              "click": function (_0x5b2a39) {
                var _0x4d2f8a = _0x7ea967;
                return _0x5b2a39["stopPropagation"](), _0x30bba4["removeFlow"](_0x17a754);
              }
            }
          })], 0x1);
        }), 0x0)], 0x1), _0x1b22ab("a-drawer", {
          "staticClass": "flow-debug-drawer",
          "attrs": {
            "title": _0x30bba4["$t"]("FlowManager.debugTitle"),
            "placement": "right",
            "width": _0x30bba4["debugDrawerWidth"],
            "visible": _0x30bba4["debugVisible"],
            "mask-closable": !0x1
          },
          "on": {
            "close": _0x30bba4["closeDebug"]
          }
        }, [_0x1b22ab("div", {
          "staticClass": "debug-drawer-content"
        }, [_0x1b22ab("div", {
          "staticClass": "debug-drawer-toolbar"
        }, [_0x1b22ab("a-alert", {
          "attrs": {
            "message": _0x30bba4["$t"]("FlowManager.debugDraftHint"),
            "type": "info",
            "show-icon": ""
          }
        }), _0x1b22ab("a-button", {
          "attrs": {
            "type": "primary",
            "icon": "play-circle",
            "loading": _0x30bba4["debugging"] || _0x30bba4["debugInputLoading"],
            "disabled": !_0x30bba4["current"] || _0x30bba4["debugInputLoading"]
          },
          "on": {
            "click": _0x30bba4["runDebug"]
          }
        }, [_0x30bba4["_v"](" " + _0x30bba4["_s"](_0x30bba4["$t"]("FlowManager.sendDebug")) + " ")])], 0x1), _0x1b22ab("div", {
          "staticClass": "debug-request-response"
        }, [_0x1b22ab("section", {
          "staticClass": "debug-panel"
        }, [_0x1b22ab("div", {
          "staticClass": "debug-panel-heading"
        }, [_0x1b22ab("h3", [_0x30bba4["_v"](_0x30bba4["_s"](_0x30bba4["$t"]("FlowManager.realtimeInput")))]), _0x1b22ab("a-button", {
          "attrs": {
            "size": "small",
            "icon": "reload",
            "loading": _0x30bba4["debugInputLoading"]
          },
          "on": {
            "click": _0x30bba4["refreshDebugInputs"]
          }
        }, [_0x30bba4["_v"](" " + _0x30bba4["_s"](_0x30bba4["$t"]("FlowManager.refreshRealtime")) + " ")])], 0x1), _0x1b22ab("a-spin", {
          "attrs": {
            "spinning": _0x30bba4["debugInputLoading"]
          }
        }, [_0x30bba4["debugInputs"]["length"] ? [_0x1b22ab("a-select", {
          "staticClass": "debug-source-select",
          "model": {
            "value": _0x30bba4["debugInputKey"],
            "callback": function (_0x383e13) {
              _0x30bba4["debugInputKey"] = _0x383e13;
            },
            "expression": "debugInputKey"
          }
        }, _0x30bba4["_l"](_0x30bba4["debugInputs"], function (_0x8c8a7a) {
          var _0x2a0512 = _0x10609f;
          return _0x1b22ab("a-select-option", {
            "key": _0x8c8a7a["key"],
            "attrs": {
              "value": _0x8c8a7a["key"],
              "disabled": !_0x8c8a7a["available"]
            }
          }, [_0x30bba4["_v"](" " + _0x30bba4["_s"](_0x30bba4["debugInputLabel"](_0x8c8a7a)) + " ")]);
        }), 0x1), _0x30bba4["debugSelectedInput"] ? _0x1b22ab("div", {
          "staticClass": "debug-realtime-card"
        }, [_0x1b22ab("div", {
          "staticClass": "debug-realtime-value"
        }, [_0x1b22ab("span", [_0x30bba4["_v"](_0x30bba4["_s"](_0x30bba4["debugInputValueLabel"](_0x30bba4["debugSelectedInput"])))]), _0x1b22ab("strong", [_0x30bba4["_v"](_0x30bba4["_s"](_0x30bba4["displayRealtimeValue"](_0x30bba4["debugSelectedInput"])))]), _0x1b22ab("em", [_0x30bba4["_v"](_0x30bba4["_s"](_0x30bba4["debugSelectedInput"]["unit"] || ""))])]), _0x1b22ab("dl", [_0x1b22ab("dt", [_0x30bba4["_v"](_0x30bba4["_s"](_0x30bba4["$t"]("FlowManager.device")))]), _0x1b22ab("dd", [_0x30bba4["_v"](_0x30bba4["_s"](_0x30bba4["debugSelectedInput"]["deviceName"] || _0x30bba4["debugSelectedInput"]["deviceUuid"]))]), _0x1b22ab("dt", [_0x30bba4["_v"](_0x30bba4["_s"](_0x30bba4["$t"]("FlowManager.dataPoint")))]), _0x1b22ab("dd", [_0x30bba4["_v"](_0x30bba4["_s"](_0x30bba4["debugSelectedInput"]["dataName"] || _0x30bba4["debugSelectedInput"]["dataUuid"]))]), _0x1b22ab("dt", [_0x30bba4["_v"](_0x30bba4["_s"](_0x30bba4["$t"]("FlowManager.updateTime")))]), _0x1b22ab("dd", [_0x30bba4["_v"](_0x30bba4["_s"](_0x30bba4["debugSelectedInput"]["updatedAt"] || "-"))])]), _0x1b22ab("strong", {
          "staticClass": "debug-payload-title"
        }, [_0x30bba4["_v"](_0x30bba4["_s"](_0x30bba4["$t"]("FlowManager.actualPayload")))]), _0x1b22ab("pre", {
          "staticClass": "debug-realtime-payload"
        }, [_0x30bba4["_v"](_0x30bba4["_s"](_0x30bba4["formatDebugValue"](_0x30bba4["debugSelectedPreview"])))])]) : _0x30bba4["_e"]()] : _0x1b22ab("a-alert", {
          "attrs": {
            "message": _0x30bba4["$t"]("FlowManager.noConfiguredRealtimeInput"),
            "type": "warning",
            "show-icon": ""
          }
        })], 0x2)], 0x1), _0x1b22ab("section", {
          "staticClass": "debug-panel debug-response-panel"
        }, [_0x1b22ab("div", {
          "staticClass": "debug-panel-heading"
        }, [_0x1b22ab("h3", [_0x30bba4["_v"](_0x30bba4["_s"](_0x30bba4["$t"]("FlowManager.responseResult")))]), _0x30bba4["debugStatus"] ? _0x1b22ab("a-tag", {
          "attrs": {
            "color": "success" === _0x30bba4["debugStatus"] ? "green" : "red"
          }
        }, [_0x30bba4["_v"](" " + _0x30bba4["_s"](_0x30bba4["$t"]("success" === _0x30bba4["debugStatus"] ? "FlowManager.debugSuccess" : "FlowManager.debugFailed")) + " ")]) : _0x30bba4["_e"]()], 0x1), _0x30bba4["debugResponseText"] ? _0x1b22ab("pre", {
          "staticClass": "debug-json-output"
        }, [_0x30bba4["_v"](_0x30bba4["_s"](_0x30bba4["debugResponseText"]))]) : _0x1b22ab("a-empty", {
          "attrs": {
            "description": _0x30bba4["$t"]("FlowManager.noDebugResult")
          }
        })], 0x1)]), _0x1b22ab("section", {
          "staticClass": "debug-trace-panel"
        }, [_0x1b22ab("div", {
          "staticClass": "debug-panel-heading"
        }, [_0x1b22ab("h3", [_0x30bba4["_v"](_0x30bba4["_s"](_0x30bba4["$t"]("FlowManager.nodeTrace")))]), _0x30bba4["debugTraceGroups"]["length"] ? _0x1b22ab("a-tag", [_0x30bba4["_v"](_0x30bba4["_s"](_0x30bba4["$t"]("FlowManager.traceCount", {
          "count": _0x30bba4["debugTraceGroups"]["length"]
        })))]) : _0x30bba4["_e"]()], 0x1), _0x30bba4["debugTraceGroups"]["length"] ? _0x1b22ab("a-collapse", {
          "attrs": {
            "accordion": ""
          }
        }, _0x30bba4["_l"](_0x30bba4["debugTraceGroups"], function (_0x455d1f, _0x4b775c) {
          var _0x5a120 = _0x10609f;
          return _0x1b22ab("a-collapse-panel", {
            "key": ""["concat"](_0x455d1f["nodeId"], "-")["concat"](_0x4b775c)
          }, [_0x1b22ab("template", {
            "slot": "header"
          }, [_0x1b22ab("span", {
            "staticClass": "debug-trace-title"
          }, [_0x1b22ab("a-icon", {
            "class": _0x30bba4["debugTraceClass"](_0x455d1f),
            "attrs": {
              "type": _0x30bba4["debugTraceIcon"](_0x455d1f)
            }
          }), _0x1b22ab("strong", [_0x30bba4["_v"](_0x30bba4["_s"](_0x30bba4["debugNodeName"](_0x455d1f["nodeId"])))]), _0x1b22ab("code", [_0x30bba4["_v"](_0x30bba4["_s"](_0x30bba4["debugNodeType"](_0x455d1f["nodeId"])))]), _0x455d1f["relation"] ? _0x1b22ab("a-tag", {
            "attrs": {
              "color": _0x30bba4["debugRelationColor"](_0x455d1f["relation"], _0x455d1f["error"])
            }
          }, [_0x30bba4["_v"](_0x30bba4["_s"](_0x30bba4["relationText"](_0x455d1f["relation"], _0x455d1f["nodeId"])))]) : _0x30bba4["_e"](), null !== _0x30bba4["debugDuration"](_0x455d1f) ? _0x1b22ab("small", [_0x30bba4["_v"](_0x30bba4["_s"](_0x30bba4["debugDuration"](_0x455d1f)) + " ms")]) : _0x30bba4["_e"]()], 0x1)]), _0x1b22ab("div", {
            "staticClass": "debug-event-detail"
          }, [_0x1b22ab("div", [_0x1b22ab("strong", [_0x30bba4["_v"](_0x30bba4["_s"](_0x30bba4["$t"]("FlowManager.nodeInput")))]), _0x1b22ab("pre", [_0x30bba4["_v"](_0x30bba4["_s"](_0x30bba4["formatDebugPayload"](_0x455d1f["input"] && _0x455d1f["input"]["messageData"])))])]), _0x1b22ab("div", [_0x1b22ab("strong", [_0x30bba4["_v"](_0x30bba4["_s"](_0x30bba4["$t"]("FlowManager.nodeOutput")))]), _0x1b22ab("pre", [_0x30bba4["_v"](_0x30bba4["_s"](_0x30bba4["formatDebugPayload"](_0x455d1f["output"] && _0x455d1f["output"]["messageData"])))])]), _0x1b22ab("div", [_0x1b22ab("strong", [_0x30bba4["_v"](_0x30bba4["_s"](_0x30bba4["$t"]("FlowManager.nodeMetadata")))]), _0x1b22ab("pre", [_0x30bba4["_v"](_0x30bba4["_s"](_0x30bba4["formatDebugValue"]((_0x455d1f["output"] || _0x455d1f["input"] || {})["metadata"] || {})))])]), _0x455d1f["error"] ? _0x1b22ab("a-alert", {
            "attrs": {
              "message": _0x455d1f["error"],
              "type": "error",
              "show-icon": ""
            }
          }) : _0x30bba4["_e"]()], 0x1)], 0x2);
        }), 0x1) : _0x1b22ab("a-empty", {
          "attrs": {
            "description": _0x30bba4["$t"]("FlowManager.noNodeTrace")
          }
        })], 0x1)])]), _0x1b22ab("a-modal", {
          "attrs": {
            "title": _0x30bba4["$t"]("FlowManager.edit"),
            "visible": _0x30bba4["quickEditVisible"],
            "confirm-loading": _0x30bba4["quickEditing"]
          },
          "on": {
            "cancel": function (_0x17bd48) {
              var _0x150493 = _0x10609f;
              _0x30bba4["quickEditVisible"] = !0x1;
            },
            "ok": _0x30bba4["saveQuickEdit"]
          }
        }, [_0x1b22ab("a-form", {
          "attrs": {
            "layout": "vertical"
          }
        }, [_0x1b22ab("a-form-item", {
          "attrs": {
            "label": _0x30bba4["$t"]("FlowManager.flowName")
          }
        }, [_0x1b22ab("a-input", {
          "model": {
            "value": _0x30bba4["quickEditForm"]["Name"],
            "callback": function (_0x1daa00) {
              var _0x210503 = _0x10609f;
              _0x30bba4["$set"](_0x30bba4["quickEditForm"], "Name", _0x1daa00);
            },
            "expression": "quickEditForm.Name"
          }
        })], 0x1), _0x1b22ab("a-form-item", {
          "attrs": {
            "label": _0x30bba4["$t"]("FlowManager.description")
          }
        }, [_0x1b22ab("a-textarea", {
          "attrs": {
            "rows": 0x3
          },
          "model": {
            "value": _0x30bba4["quickEditForm"]["Description"],
            "callback": function (_0x34d9bc) {
              var _0x3b0989 = _0x10609f;
              _0x30bba4["$set"](_0x30bba4["quickEditForm"], "Description", _0x34d9bc);
            },
            "expression": "quickEditForm.Description"
          }
        })], 0x1)], 0x1)], 0x1), _0x1b22ab("a-modal", {
          "attrs": {
            "title": _0x30bba4["deviceDataPointPlaceholder"],
            "visible": _0x30bba4["devicePointVisible"],
            "mask-closable": !0x1
          },
          "on": {
            "cancel": function (_0x6fe0b6) {
              var _0x1e5ef4 = _0x10609f;
              _0x30bba4["devicePointVisible"] = !0x1;
            },
            "ok": _0x30bba4["confirmDevicePoint"]
          }
        }, [_0x1b22ab("a-spin", {
          "attrs": {
            "spinning": _0x30bba4["deviceCatalogLoading"]
          }
        }, [_0x1b22ab("a-form", {
          "attrs": {
            "layout": "vertical"
          }
        }, [_0x1b22ab("a-form-item", {
          "attrs": {
            "label": _0x30bba4["$t"]("FlowManager.chooseDevice"),
            "required": ""
          }
        }, [_0x1b22ab("a-tree-select", {
          "staticStyle": {
            "width": "100%"
          },
          "attrs": {
            "tree-data": _0x30bba4["outputDeviceTree"],
            "replace-fields": {
              "value": "key",
              "title": "text",
              "children": "children"
            },
            "tree-default-expand-all": "",
            "show-search": "",
            "tree-node-filter-prop": "title",
            "placeholder": _0x30bba4["$t"]("FlowManager.chooseDevice")
          },
          "on": {
            "change": _0x30bba4["selectOutputDevice"]
          },
          "model": {
            "value": _0x30bba4["devicePointForm"]["deviceUuid"],
            "callback": function (_0x26fd64) {
              var _0x1b441c = _0x10609f;
              _0x30bba4["$set"](_0x30bba4["devicePointForm"], "deviceUuid", _0x26fd64);
            },
            "expression": "devicePointForm.deviceUuid"
          }
        })], 0x1), _0x30bba4["deviceOnlyBindingNode"] ? _0x30bba4["_e"]() : _0x1b22ab("a-form-item", {
          "attrs": {
            "label": _0x30bba4["deviceDataMultiSelect"] ? _0x30bba4["$t"]("FlowManager.chooseDataPoints") : _0x30bba4["$t"]("FlowManager.chooseDataPoint"),
            "required": ""
          }
        }, [_0x1b22ab("a-select", {
          "staticStyle": {
            "width": "100%"
          },
          "attrs": {
            "value": _0x30bba4["deviceDataMultiSelect"] ? _0x30bba4["devicePointForm"]["dataUuids"] : _0x30bba4["devicePointForm"]["dataUuid"],
            "mode": _0x30bba4["deviceDataMultiSelect"] ? "multiple" : "default",
            "show-search": "",
            "option-filter-prop": "children",
            "disabled": !_0x30bba4["devicePointForm"]["deviceUuid"],
            "placeholder": _0x30bba4["devicePointForm"]["deviceUuid"] ? _0x30bba4["deviceDataMultiSelect"] ? _0x30bba4["$t"]("FlowManager.chooseDataPoints") : _0x30bba4["$t"]("FlowManager.chooseDataPoint") : _0x30bba4["$t"]("FlowManager.selectDeviceFirst")
          },
          "on": {
            "change": _0x30bba4["selectOutputPoint"]
          }
        }, _0x30bba4["_l"](_0x30bba4["outputDataPoints"], function (_0x3a3429) {
          var _0x37e487 = _0x10609f;
          return _0x1b22ab("a-select-option", {
            "key": _0x3a3429["dataUuid"],
            "attrs": {
              "value": _0x3a3429["dataUuid"]
            }
          }, [_0x30bba4["_v"](" " + _0x30bba4["_s"](_0x30bba4["dataPointName"](_0x3a3429["name"])) + " ")]);
        }), 0x1)], 0x1)], 0x1)], 0x1)], 0x1), _0x1b22ab("a-modal", {
          "attrs": {
            "title": _0x30bba4["endpointRouterEditing"] ? _0x30bba4["$t"]("FlowManager.editRoute") : _0x30bba4["$t"]("FlowManager.addRoute"),
            "visible": _0x30bba4["endpointRouterVisible"],
            "mask-closable": !0x1
          },
          "on": {
            "cancel": function (_0x2e6157) {
              var _0x4baf55 = _0x10609f;
              _0x30bba4["endpointRouterVisible"] = !0x1;
            },
            "ok": _0x30bba4["saveEndpointRouter"]
          }
        }, [_0x1b22ab("a-form", {
          "attrs": {
            "layout": "vertical"
          }
        }, [_0x1b22ab("a-form-item", {
          "attrs": {
            "label": _0x30bba4["endpointRoutePathLabel"],
            "required": ""
          }
        }, [_0x1b22ab("a-input", {
          "model": {
            "value": _0x30bba4["endpointRouterForm"]["from"]["path"],
            "callback": function (_0x239be0) {
              var _0x26f762 = _0x10609f;
              _0x30bba4["$set"](_0x30bba4["endpointRouterForm"]["from"], "path", _0x239be0);
            },
            "expression": "endpointRouterForm.from.path"
          }
        })], 0x1), "endpoint/http" === _0x30bba4["nodeForm"]["type"] ? _0x1b22ab("a-form-item", {
          "attrs": {
            "label": _0x30bba4["$t"]("FlowManager.endpointMethod")
          }
        }, [_0x1b22ab("a-select", {
          "staticStyle": {
            "width": "100%"
          },
          "model": {
            "value": _0x30bba4["endpointRouterForm"]["params"][0x0],
            "callback": function (_0x274ace) {
              var _0x18be2c = _0x10609f;
              _0x30bba4["$set"](_0x30bba4["endpointRouterForm"]["params"], 0x0, _0x274ace);
            },
            "expression": "endpointRouterForm.params[0]"
          }
        }, _0x30bba4["_l"](_0x30bba4["endpointHttpMethods"], function (_0x152de6) {
          var _0x13d7a4 = _0x10609f;
          return _0x1b22ab("a-select-option", {
            "key": _0x152de6,
            "attrs": {
              "value": _0x152de6
            }
          }, [_0x30bba4["_v"](_0x30bba4["_s"](_0x152de6))]);
        }), 0x1)], 0x1) : _0x30bba4["_e"](), _0x30bba4["endpointRouterShowProcessors"]("from") ? _0x1b22ab("a-form-item", {
          "attrs": {
            "label": _0x30bba4["$t"]("FlowManager.endpointFromProcessors")
          }
        }, [_0x1b22ab("a-select", {
          "staticStyle": {
            "width": "100%"
          },
          "attrs": {
            "mode": "tags"
          },
          "model": {
            "value": _0x30bba4["endpointRouterForm"]["from"]["processors"],
            "callback": function (_0x27891f) {
              var _0x3f0d8f = _0x10609f;
              _0x30bba4["$set"](_0x30bba4["endpointRouterForm"]["from"], "processors", _0x27891f);
            },
            "expression": "endpointRouterForm.from.processors"
          }
        }, _0x30bba4["_l"](_0x30bba4["endpointProcessorOptions"]("inProcessors"), function (_0x3448f0) {
          var _0x2d6fc9 = _0x10609f;
          return _0x1b22ab("a-select-option", {
            "key": _0x3448f0,
            "attrs": {
              "value": _0x3448f0
            }
          }, [_0x30bba4["_v"](_0x30bba4["_s"](_0x3448f0))]);
        }), 0x1)], 0x1) : _0x30bba4["_e"](), _0x30bba4["endpointRouterShowProcessors"]("to") ? _0x1b22ab("a-form-item", {
          "attrs": {
            "label": _0x30bba4["$t"]("FlowManager.endpointToProcessors")
          }
        }, [_0x1b22ab("a-select", {
          "staticStyle": {
            "width": "100%"
          },
          "attrs": {
            "mode": "tags"
          },
          "model": {
            "value": _0x30bba4["endpointRouterForm"]["to"]["processors"],
            "callback": function (_0x4a531) {
              var _0x14c09c = _0x10609f;
              _0x30bba4["$set"](_0x30bba4["endpointRouterForm"]["to"], "processors", _0x4a531);
            },
            "expression": "endpointRouterForm.to.processors"
          }
        }, _0x30bba4["_l"](_0x30bba4["endpointProcessorOptions"]("outProcessors"), function (_0x3473e5) {
          return _0x1b22ab("a-select-option", {
            "key": _0x3473e5,
            "attrs": {
              "value": _0x3473e5
            }
          }, [_0x30bba4["_v"](_0x30bba4["_s"](_0x3473e5))]);
        }), 0x1)], 0x1) : _0x30bba4["_e"](), "endpoint/http" === _0x30bba4["nodeForm"]["type"] ? _0x1b22ab("a-form-item", {
          "attrs": {
            "label": _0x30bba4["$t"]("FlowManager.endpointWait")
          }
        }, [_0x1b22ab("a-switch", {
          "model": {
            "value": _0x30bba4["endpointRouterForm"]["to"]["wait"],
            "callback": function (_0x4534ff) {
              var _0x47ba1a = _0x10609f;
              _0x30bba4["$set"](_0x30bba4["endpointRouterForm"]["to"], "wait", _0x4534ff);
            },
            "expression": "endpointRouterForm.to.wait"
          }
        })], 0x1) : _0x30bba4["_e"](), "endpoint/schedule" === _0x30bba4["nodeForm"]["type"] ? [_0x1b22ab("a-form-item", {
          "attrs": {
            "label": _0x30bba4["$t"]("FlowManager.endpointScheduleMessage")
          }
        }, [_0x1b22ab("a-textarea", {
          "attrs": {
            "rows": 0x3
          },
          "model": {
            "value": _0x30bba4["endpointRouterForm"]["params"][0x0],
            "callback": function (_0x51183d) {
              var _0x1e14ec = _0x10609f;
              _0x30bba4["$set"](_0x30bba4["endpointRouterForm"]["params"], 0x0, _0x51183d);
            },
            "expression": "endpointRouterForm.params[0]"
          }
        })], 0x1), _0x1b22ab("a-form-item", {
          "attrs": {
            "label": _0x30bba4["$t"]("FlowManager.endpointScheduleType")
          }
        }, [_0x1b22ab("a-select", {
          "staticStyle": {
            "width": "100%"
          },
          "model": {
            "value": _0x30bba4["endpointRouterForm"]["params"][0x1],
            "callback": function (_0x4f0656) {
              var _0x292fc4 = _0x10609f;
              _0x30bba4["$set"](_0x30bba4["endpointRouterForm"]["params"], 0x1, _0x4f0656);
            },
            "expression": "endpointRouterForm.params[1]"
          }
        }, [_0x1b22ab("a-select-option", {
          "attrs": {
            "value": "JSON"
          }
        }, [_0x30bba4["_v"]("JSON")]), _0x1b22ab("a-select-option", {
          "attrs": {
            "value": "TEXT"
          }
        }, [_0x30bba4["_v"]("TEXT")])], 0x1)], 0x1)] : _0x30bba4["_e"](), "endpoint/mcpServer" === _0x30bba4["nodeForm"]["type"] ? [_0x1b22ab("a-form-item", {
          "attrs": {
            "label": _0x30bba4["$t"]("FlowManager.endpointMcpDescription"),
            "required": ""
          }
        }, [_0x1b22ab("a-textarea", {
          "attrs": {
            "rows": 0x3
          },
          "model": {
            "value": _0x30bba4["endpointRouterForm"]["params"][0x0],
            "callback": function (_0x322091) {
              var _0x489ca5 = _0x10609f;
              _0x30bba4["$set"](_0x30bba4["endpointRouterForm"]["params"], 0x0, _0x322091);
            },
            "expression": "endpointRouterForm.params[0]"
          }
        })], 0x1), _0x1b22ab("a-form-item", {
          "attrs": {
            "label": _0x30bba4["$t"]("FlowManager.endpointMcpSchema")
          }
        }, [_0x1b22ab("a-textarea", {
          "staticClass": "code-editor",
          "attrs": {
            "rows": 0x8
          },
          "model": {
            "value": _0x30bba4["endpointRouterForm"]["params"][0x1],
            "callback": function (_0x25fbf8) {
              var _0x52a9d3 = _0x10609f;
              _0x30bba4["$set"](_0x30bba4["endpointRouterForm"]["params"], 0x1, _0x25fbf8);
            },
            "expression": "endpointRouterForm.params[1]"
          }
        })], 0x1)] : _0x30bba4["_e"]()], 0x2)], 0x1)], 0x2);
      }, [], !0x1, null, "121493f2", null));
    _0x4d1db8["default"] = _0x2f6d47["exports"];
  },
  "7d80": function (_0x14463d, _0x222790, _0x30e4ee) {
    'use strict';

    var _0xd02cac = a54_0x301728;
    _0x30e4ee("501b");
  },
  "d27a": function (_0x134c0b, _0x47625b, _0x52a6e4) {
    'use strict';

    var _0x170955 = a54_0x301728;
    _0x52a6e4["d"](_0x47625b, "a", function () {
      return _0x48d559;
    });
    var _0x9b5321 = _0x52a6e4("5530"),
      _0x43b21c = {
        "endpoint/beanstalkdTubeset": "Beanstalkd 管道集",
        "endpoint/grpc/stream": "gRPC 流服务",
        "endpoint/http": "HTTP 服务",
        "endpoint/kafka": "Kafka 消费端",
        "endpoint/mcpServer": "MCP 服务端",
        "endpoint/mqtt": "MQTT 服务",
        "endpoint/mysql_cdc": "MySQL 数据变更",
        "endpoint/nats": "NATS 服务",
        "endpoint/net": "网络服务",
        "endpoint/net_client": "网络客户端",
        "endpoint/nsq": "NSQ 消费端",
        "endpoint/opcua": "OPC UA 服务",
        "endpoint/pulsar": "Pulsar 消费端",
        "endpoint/rabbitmq": "RabbitMQ 消费端",
        "endpoint/redis": "Redis 服务",
        "endpoint/redis/stream": "Redis 流",
        "endpoint/schedule": "定时调度",
        "endpoint/ws": "WebSocket 服务",
        "endpoint/ws_client": "WebSocket 客户端",
        "endpoint/wukongim": "悟空 IM 服务",
        "ai/agent": "AI 智能体",
        "ai/createImage": "AI 图像生成",
        "ai/intent": "意图识别",
        "ai/llm": "文本生成",
        "ai/localIntent": "本地意图识别",
        "ai/mcpClient": "MCP 客户端",
        "break": "中断循环",
        "cacheDelete": "删除缓存",
        "cacheGet": "读取缓存",
        "cacheSet": "写入缓存",
        "ci/gitClone": "克隆 Git 仓库",
        "ci/gitCommit": "提交 Git 更改",
        "ci/gitCreateTag": "创建 Git 标签",
        "ci/gitLog": "读取 Git 日志",
        "ci/gitPush": "推送 Git 仓库",
        "ci/ps": "PowerShell 脚本",
        "comment": "注释",
        "dbClient": "数据库操作",
        "delay": "延时",
        "end": "结束",
        "exec": "执行命令",
        "exprFilter": "条件判断",
        "exprTransform": "表达式转换",
        "fetchNodeOutput": "获取节点输出",
        "fieldFilter": "字段过滤",
        "flow": "子流程",
        "for": "循环",
        "fork": "并行分支",
        "functions": "函数调用",
        "groupAction": "动作组",
        "groupFilter": "过滤器组",
        "inclusive": "包容网关",
        "join": "汇合",
        "jsFilter": "JavaScript 过滤",
        "jsSwitch": "JavaScript 分支",
        "jsTransform": "JavaScript 转换",
        "log": "日志",
        "metadataTransform": "元数据转换",
        "mqttClient": "MQTT 客户端",
        "msgTypeSwitch": "消息类型分支",
        "net": "网络请求",
        "ref": "引用节点",
        "restApiCall": "REST API 调用",
        "sendEmail": "发送邮件",
        "ssh": "SSH 命令",
        "switch": "条件分支",
        "text/template": "文本模板",
        "while": "条件循环",
        "x/beanstalkdTube": "Beanstalkd 管道",
        "x/beanstalkdWorker": "Beanstalkd 工作器",
        "x/fileDelete": "删除文件",
        "x/fileList": "文件列表",
        "x/fileRead": "读取文件",
        "x/fileWrite": "写入文件",
        "x/grpcClient": "gRPC 客户端",
        "x/kafkaProducer": "Kafka 生产端",
        "x/luaFilter": "Lua 过滤",
        "x/luaTransform": "Lua 转换",
        "x/modbus": "Modbus 客户端",
        "x/mongodbClient": "MongoDB 客户端",
        "x/natsClient": "NATS 客户端",
        "x/nsqClient": "NSQ 客户端",
        "x/opcuaRead": "读取 OPC UA",
        "x/opcuaWrite": "写入 OPC UA",
        "x/opengeminiQuery": "查询 openGemini",
        "x/opengeminiWrite": "写入 openGemini",
        "x/otel": "OpenTelemetry 追踪",
        "x/pulsarClient": "Pulsar 客户端",
        "x/python": "Python 脚本",
        "x/rabbitmqClient": "RabbitMQ 客户端",
        "x/receiveEmail": "接收邮件",
        "x/redisClient": "Redis 客户端",
        "x/redisPub": "Redis 发布",
        "x/serialControl": "串口控制",
        "x/serialIn": "串口输入",
        "x/serialOut": "串口输出",
        "x/serialRequest": "串口请求",
        "x/streamAggregator": "流数据聚合",
        "x/streamTransform": "流数据转换",
        "x/wukongimSender": "悟空 IM 发送",
        "ism/deviceInput": "设备数据输入",
        "ism/dataAggregate": "多点数据聚合",
        "ism/deviceOutput": "设备数据输出",
        "ism/realtimeAlarm": "实时告警输入",
        "ism/historyData": "历史数据读取",
        "ism/historyAlarm": "历史告警读取",
        "ism/deviceBatchOutput": "设备批量输出",
        "ism/changeFilter": "数据变化过滤",
        "ism/windowAggregate": "时间窗口聚合",
        "ism/writeAndConfirm": "写入并确认",
        "ism/deviceStatusInput": "设备状态输入",
        "ism/staleDetector": "数据超时监测",
        "ism/derivedDataOutput": "派生数据输出",
        "ism/dataQuality": "数据质量判断",
        "ism/alarmAction": "告警操作",
        "ism/historyStats": "历史数据统计",
        "simple_admission": "极简录取规则链"
      },
      _0x4fef63 = {
        "endpoint/beanstalkdTubeset": "Beanstalkd Tube Set",
        "endpoint/grpc/stream": "gRPC Stream Server",
        "endpoint/http": "HTTP Server",
        "endpoint/kafka": "Kafka Consumer",
        "endpoint/mcpServer": "MCP Server",
        "endpoint/mqtt": "MQTT Server",
        "endpoint/mysql_cdc": "MySQL CDC",
        "endpoint/nats": "NATS Server",
        "endpoint/net": "Network Server",
        "endpoint/net_client": "Network Client",
        "endpoint/nsq": "NSQ Consumer",
        "endpoint/opcua": "OPC UA Server",
        "endpoint/pulsar": "Pulsar Consumer",
        "endpoint/rabbitmq": "RabbitMQ Consumer",
        "endpoint/redis": "Redis Server",
        "endpoint/redis/stream": "Redis Stream",
        "endpoint/schedule": "Scheduler",
        "endpoint/ws": "WebSocket Server",
        "endpoint/ws_client": "WebSocket Client",
        "endpoint/wukongim": "WukongIM Server",
        "ai/agent": "AI Agent",
        "ai/createImage": "AI Image Generation",
        "ai/intent": "Intent Recognition",
        "ai/llm": "Text Generation",
        "ai/localIntent": "Local Intent Recognition",
        "ai/mcpClient": "MCP Client",
        "break": "Break Loop",
        "cacheDelete": "Delete Cache",
        "cacheGet": "Read Cache",
        "cacheSet": "Write Cache",
        "ci/gitClone": "Git Clone",
        "ci/gitCommit": "Git Commit",
        "ci/gitCreateTag": "Git Create Tag",
        "ci/gitLog": "Git Log",
        "ci/gitPush": "Git Push",
        "ci/ps": "PowerShell Script",
        "comment": "Comment",
        "dbClient": "Database Operation",
        "delay": "Delay",
        "end": "End",
        "exec": "Execute Command",
        "exprFilter": "Condition",
        "exprTransform": "Expression Transform",
        "fetchNodeOutput": "Fetch Node Output",
        "fieldFilter": "Field Filter",
        "flow": "Subflow",
        "for": "For Loop",
        "fork": "Parallel Fork",
        "functions": "Function Call",
        "groupAction": "Action Group",
        "groupFilter": "Filter Group",
        "inclusive": "Inclusive Gateway",
        "join": "Join",
        "jsFilter": "JavaScript Filter",
        "jsSwitch": "JavaScript Switch",
        "jsTransform": "JavaScript Transform",
        "log": "Log",
        "metadataTransform": "Metadata Transform",
        "mqttClient": "MQTT Client",
        "msgTypeSwitch": "Message Type Switch",
        "net": "Network Request",
        "ref": "Reference Node",
        "restApiCall": "REST API Call",
        "sendEmail": "Send Email",
        "ssh": "SSH Command",
        "switch": "Conditional Switch",
        "text/template": "Text Template",
        "while": "While Loop",
        "x/beanstalkdTube": "Beanstalkd Tube",
        "x/beanstalkdWorker": "Beanstalkd Worker",
        "x/fileDelete": "Delete File",
        "x/fileList": "List Files",
        "x/fileRead": "Read File",
        "x/fileWrite": "Write File",
        "x/grpcClient": "gRPC Client",
        "x/kafkaProducer": "Kafka Producer",
        "x/luaFilter": "Lua Filter",
        "x/luaTransform": "Lua Transform",
        "x/modbus": "Modbus Client",
        "x/mongodbClient": "MongoDB Client",
        "x/natsClient": "NATS Client",
        "x/nsqClient": "NSQ Client",
        "x/opcuaRead": "OPC UA Read",
        "x/opcuaWrite": "OPC UA Write",
        "x/opengeminiQuery": "openGemini Query",
        "x/opengeminiWrite": "openGemini Write",
        "x/otel": "OpenTelemetry Tracing",
        "x/pulsarClient": "Pulsar Client",
        "x/python": "Python Script",
        "x/rabbitmqClient": "RabbitMQ Client",
        "x/receiveEmail": "Receive Email",
        "x/redisClient": "Redis Client",
        "x/redisPub": "Redis Publish",
        "x/serialControl": "Serial Control",
        "x/serialIn": "Serial Input",
        "x/serialOut": "Serial Output",
        "x/serialRequest": "Serial Request",
        "x/streamAggregator": "Stream Aggregation",
        "x/streamTransform": "Stream Transform",
        "x/wukongimSender": "WukongIM Sender",
        "ism/deviceInput": "Device Data Input",
        "ism/dataAggregate": "Multi-point Data Aggregate",
        "ism/deviceOutput": "Device Data Output",
        "ism/realtimeAlarm": "Real-time Alarm Input",
        "ism/historyData": "Read History Data",
        "ism/historyAlarm": "Read History Alarms",
        "ism/deviceBatchOutput": "Device Batch Output",
        "ism/changeFilter": "Data Change Filter",
        "ism/windowAggregate": "Time Window Aggregate",
        "ism/writeAndConfirm": "Write and Confirm",
        "ism/deviceStatusInput": "Device Status Input",
        "ism/staleDetector": "Data Stale Detector",
        "ism/derivedDataOutput": "Derived Data Output",
        "ism/dataQuality": "Data Quality",
        "ism/alarmAction": "Alarm Action",
        "ism/historyStats": "History Statistics",
        "simple_admission": "Simple Admission Rule Chain"
      },
      _0x11e890 = Object(_0x9b5321["a"])(Object(_0x9b5321["a"])({}, _0x43b21c), {}, {
        "endpoint/beanstalkdTubeset": "Beanstalkd 管道集",
        "endpoint/grpc/stream": "gRPC 串流服務",
        "endpoint/http": "HTTP 服務",
        "endpoint/kafka": "Kafka 消費端",
        "endpoint/mcpServer": "MCP 服務端",
        "endpoint/mqtt": "MQTT 服務",
        "endpoint/mysql_cdc": "MySQL 數據變更",
        "endpoint/nats": "NATS 服務",
        "endpoint/net": "網絡服務",
        "endpoint/net_client": "網絡客戶端",
        "endpoint/nsq": "NSQ 消費端",
        "endpoint/opcua": "OPC UA 服務",
        "endpoint/pulsar": "Pulsar 消費端",
        "endpoint/rabbitmq": "RabbitMQ 消費端",
        "endpoint/redis": "Redis 服務",
        "endpoint/redis/stream": "Redis 串流",
        "endpoint/schedule": "定時調度",
        "endpoint/ws": "WebSocket 服務",
        "endpoint/ws_client": "WebSocket 客戶端",
        "endpoint/wukongim": "悟空 IM 服務",
        "ai/agent": "AI 智能體",
        "ai/createImage": "AI 圖像生成",
        "ai/intent": "意圖識別",
        "ai/llm": "文本生成",
        "ai/localIntent": "本地意圖識別",
        "ai/mcpClient": "MCP 客戶端",
        "break": "中斷循環",
        "cacheDelete": "刪除緩存",
        "cacheGet": "讀取緩存",
        "cacheSet": "寫入緩存",
        "ci/gitClone": "克隆 Git 倉庫",
        "ci/gitCommit": "提交 Git 更改",
        "ci/gitCreateTag": "建立 Git 標籤",
        "ci/gitLog": "讀取 Git 日誌",
        "ci/gitPush": "推送 Git 倉庫",
        "comment": "註釋",
        "dbClient": "數據庫操作",
        "delay": "延時",
        "end": "結束",
        "exec": "執行命令",
        "exprFilter": "條件判斷",
        "exprTransform": "表達式轉換",
        "fetchNodeOutput": "取得節點輸出",
        "fieldFilter": "欄位過濾",
        "flow": "子流程",
        "for": "循環",
        "fork": "並行分支",
        "functions": "函數調用",
        "groupAction": "動作組",
        "groupFilter": "過濾器組",
        "inclusive": "包容閘道",
        "join": "匯合",
        "jsFilter": "JavaScript 過濾",
        "jsSwitch": "JavaScript 分支",
        "jsTransform": "JavaScript 轉換",
        "log": "日誌",
        "metadataTransform": "元數據轉換",
        "mqttClient": "MQTT 客戶端",
        "msgTypeSwitch": "消息類型分支",
        "net": "網絡請求",
        "ref": "引用節點",
        "restApiCall": "REST API 調用",
        "sendEmail": "發送郵件",
        "ssh": "SSH 命令",
        "switch": "條件分支",
        "text/template": "文本模板",
        "while": "條件循環",
        "x/beanstalkdTube": "Beanstalkd 管道",
        "x/beanstalkdWorker": "Beanstalkd 工作器",
        "x/fileDelete": "刪除文件",
        "x/fileList": "文件列表",
        "x/fileRead": "讀取文件",
        "x/fileWrite": "寫入文件",
        "x/grpcClient": "gRPC 客戶端",
        "x/kafkaProducer": "Kafka 生產端",
        "x/luaFilter": "Lua 過濾",
        "x/luaTransform": "Lua 轉換",
        "x/modbus": "Modbus 客戶端",
        "x/mongodbClient": "MongoDB 客戶端",
        "x/natsClient": "NATS 客戶端",
        "x/nsqClient": "NSQ 客戶端",
        "x/opcuaRead": "讀取 OPC UA",
        "x/opcuaWrite": "寫入 OPC UA",
        "x/opengeminiQuery": "查詢 openGemini",
        "x/opengeminiWrite": "寫入 openGemini",
        "x/otel": "OpenTelemetry 追蹤",
        "x/pulsarClient": "Pulsar 客戶端",
        "x/python": "Python 腳本",
        "x/rabbitmqClient": "RabbitMQ 客戶端",
        "x/receiveEmail": "接收郵件",
        "x/redisClient": "Redis 客戶端",
        "x/redisPub": "Redis 發佈",
        "x/serialControl": "串口控制",
        "x/serialIn": "串口輸入",
        "x/serialOut": "串口輸出",
        "x/serialRequest": "串口請求",
        "x/streamAggregator": "串流數據聚合",
        "x/streamTransform": "串流數據轉換",
        "x/wukongimSender": "悟空 IM 發送",
        "ism/deviceInput": "設備數據輸入",
        "ism/dataAggregate": "多點數據聚合",
        "ism/deviceOutput": "設備數據輸出",
        "ism/realtimeAlarm": "實時告警輸入",
        "ism/historyData": "歷史數據讀取",
        "ism/historyAlarm": "歷史告警讀取",
        "ism/deviceBatchOutput": "設備批量輸出",
        "ism/changeFilter": "數據變化過濾",
        "ism/windowAggregate": "時間窗口聚合",
        "ism/writeAndConfirm": "寫入並確認",
        "ism/deviceStatusInput": "設備狀態輸入",
        "ism/staleDetector": "數據超時監測",
        "ism/derivedDataOutput": "派生數據輸出",
        "ism/dataQuality": "數據質量判斷",
        "ism/alarmAction": "告警操作",
        "ism/historyStats": "歷史數據統計"
      }),
      _0x3dcc64 = {
        "CN": _0x43b21c,
        "US": _0x4fef63,
        "HK": _0x11e890
      };
    function _0x48d559(_0x598f36, _0x3226db) {
      return (_0x3dcc64[_0x598f36] || _0x4fef63)[_0x3226db] || "";
    }
  }
}]);