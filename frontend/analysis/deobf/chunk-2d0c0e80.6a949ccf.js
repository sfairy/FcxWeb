var a43_0x15aec6 = function () {
    var _0x4d962f = !![];
    return function (_0x5e14b0, _0x3e3663) {
      var _0x25aa87 = _0x4d962f ? function () {
        var _0x3a967a = a43_0x3962;
        if (_0x3e3663) {
          var _0x46507a = _0x3e3663["apply"](_0x5e14b0, arguments);
          return _0x3e3663 = null, _0x46507a;
        }
      } : function () {};
      return _0x4d962f = ![], _0x25aa87;
    };
  }(),
  a43_0x5c8157 = a43_0x15aec6(this, function () {
    var _0x447231 = a43_0x3962,
      _0x6432ab = function () {
        var _0x4cd74c = a43_0x3962,
          _0xad0e8a;
        try {
          _0xad0e8a = Function("return (function() " + "{}.constructor(\"return this\")( )" + ");")();
        } catch (_0xa01fd8) {
          _0xad0e8a = window;
        }
        return _0xad0e8a;
      },
      _0x2b3110 = _0x6432ab(),
      _0x1ca1f8 = _0x2b3110["console"] = _0x2b3110["console"] || {},
      _0x3e0ca8 = ["log", "warn", "info", "error", "exception", "table", "trace"];
    for (var _0x402702 = 0x0; _0x402702 < _0x3e0ca8["length"]; _0x402702++) {
      var _0x1ebfff = a43_0x15aec6["constructor"]["prototype"]["bind"](a43_0x15aec6),
        _0x51a83e = _0x3e0ca8[_0x402702],
        _0x2cf30b = _0x1ca1f8[_0x51a83e] || _0x1ebfff;
      _0x1ebfff["__proto__"] = a43_0x15aec6["bind"](a43_0x15aec6), _0x1ebfff["toString"] = _0x2cf30b["toString"]["bind"](_0x2cf30b), _0x1ca1f8[_0x51a83e] = _0x1ebfff;
    }
  });
a43_0x5c8157(), (window["webpackJsonp"] = window["webpackJsonp"] || [])["push"]([["chunk-2d0c0e80"], {
  "447a": function (_0x2dfecc, _0x2980c2, _0x1c3543) {
    'use strict';

    var _0x138aa4 = a43_0x318e95;
    _0x1c3543["r"](_0x2980c2), _0x1c3543["d"](_0x2980c2, "createReportEditor", function () {
      return _0x4c2a5a;
    }), _0x1c3543["d"](_0x2980c2, "createReportPreview", function () {
      return _0x2832e2;
    });
    var _0x4a3e79 = _0x1c3543("c7eb"),
      _0x47be96 = _0x1c3543("53ca"),
      _0x1f05a5 = _0x1c3543("1da1"),
      _0x20406f = _0x1c3543("5530"),
      _0x444f4c = _0x1c3543("ade3"),
      _0x5db951 = (_0x1c3543("d9e2"), _0x1c3543("99af"), _0x1c3543("4de4"), _0x1c3543("7db0"), _0x1c3543("c740"), _0x1c3543("a630"), _0x1c3543("d81d"), _0x1c3543("14d9"), _0x1c3543("13d5"), _0x1c3543("4e82"), _0x1c3543("a434"), _0x1c3543("b0c0"), _0x1c3543("e9c4"), _0x1c3543("a9e3"), _0x1c3543("f00c"), _0x1c3543("8ba4"), _0x1c3543("b64b"), _0x1c3543("d3b7"), _0x1c3543("ac1f"), _0x1c3543("00b4"), _0x1c3543("3ca3"), _0x1c3543("466d"), _0x1c3543("5319"), _0x1c3543("498a"), _0x1c3543("18a5"), _0x1c3543("cc71"), _0x1c3543("c5d0"), _0x1c3543("0643"), _0x1c3543("2382"), _0x1c3543("fffc"), _0x1c3543("4e3e"), _0x1c3543("a573"), _0x1c3543("9d4a"), _0x1c3543("9a9a"), _0x1c3543("159b"), _0x1c3543("cc1e")),
      _0x5d604d = _0x1c3543("96e1"),
      _0xa973df = _0x1c3543("702b"),
      _0x1cdd18 = (_0x1c3543("6634"), _0x1c3543("18df")),
      _0xe716a3 = _0x1c3543("2e97"),
      _0x405116 = {
        "width": 0x140,
        "height": 0xb4
      };
    function _0x243f4e(_0x275d35) {
      var _0x46198f = _0x138aa4;
      return _0x275d35 ? JSON["parse"](JSON["stringify"](_0x275d35)) : _0x275d35;
    }
    function _0x4ead06(_0x3e54da, _0x274091) {
      var _0x3fb0cd = _0x138aa4,
        _0x490471 = Number(_0x3e54da);
      return Number["isFinite"](_0x490471) ? _0x490471 : _0x274091;
    }
    function _0x511b50(_0x4aae48, _0x5d11cd) {
      var _0x1f8bba = _0x138aa4,
        _0x1df800 = _0x4aae48["anchor"] || {};
      if (_0x1df800["freeform"]) return "function" == typeof _0x5d11cd["getFreeformRect"] ? _0x5d11cd["getFreeformRect"](_0x1df800) : {
        "left": _0x4ead06(_0x1df800["left"], 0x10),
        "top": _0x4ead06(_0x1df800["top"], 0x10),
        "width": Math["max"](_0x4ead06(_0x1df800["width"], _0x405116["width"]), 0x50),
        "height": Math["max"](_0x4ead06(_0x1df800["height"], _0x405116["height"]), 0x50)
      };
      if ("function" == typeof _0x5d11cd["getAnchorRect"]) {
        var _0x1034e2 = _0x5d11cd["getAnchorRect"](_0x1df800);
        if (_0x1034e2) return {
          "left": _0x4ead06(_0x1034e2["left"], 0x10),
          "top": _0x4ead06(_0x1034e2["top"], 0x10),
          "width": Math["max"](_0x4ead06(_0x1034e2["width"], _0x405116["width"]), 0x50),
          "height": Math["max"](_0x4ead06(_0x1034e2["height"], _0x405116["height"]), 0x50)
        };
      }
      return {
        "left": _0x4ead06(_0x1df800["left"], 0x10),
        "top": _0x4ead06(_0x1df800["top"], 0x10),
        "width": Math["max"](_0x4ead06(_0x1df800["width"], _0x405116["width"]), 0x50),
        "height": Math["max"](_0x4ead06(_0x1df800["height"], _0x405116["height"]), 0x50)
      };
    }
    function _0x488694(_0x31345f, _0x183eb5) {
      var _0x1cfeb7 = _0x138aa4;
      _0x31345f["rect"] && ["left", "top", "width", "height"]["every"](function (_0x14eb47) {
        var _0x5297bd = _0x1cfeb7;
        return _0x31345f["rect"][_0x14eb47] === _0x183eb5[_0x14eb47];
      }) || (_0x31345f["rect"] = Object(_0x20406f["a"])({}, _0x183eb5), _0x31345f["element"]["style"]["left"] = ""["concat"](_0x183eb5["left"], "px"), _0x31345f["element"]["style"]["top"] = ""["concat"](_0x183eb5["top"], "px"), _0x31345f["element"]["style"]["width"] = ""["concat"](_0x183eb5["width"], "px"), _0x31345f["element"]["style"]["height"] = ""["concat"](_0x183eb5["height"], "px"));
    }
    function _0x11abe4(_0x2d14a2) {
      var _0x5c87b2 = _0x138aa4,
        _0x1e9a23 = arguments["length"] > 0x1 && void 0x0 !== arguments[0x1] ? arguments[0x1] : [],
        _0x455962 = arguments["length"] > 0x2 && void 0x0 !== arguments[0x2] ? arguments[0x2] : {};
      if (!_0x2d14a2 || "undefined" == typeof document) return {
        "update": function () {},
        "resize": function () {},
        "destroy": function () {}
      };
      var _0x43be6e = _0x2d14a2["style"]["position"];
      _0x43be6e && "static" !== _0x43be6e || (_0x2d14a2["style"]["position"] = "relative");
      var _0x501379 = document["createElement"]("div");
      _0x501379["className"] = "report-image-overlay-layer", _0x501379["style"]["position"] = "absolute", _0x501379["style"]["inset"] = "0", _0x501379["style"]["zIndex"] = "100001", _0x501379["style"]["overflow"] = "visible", _0x501379["style"]["pointerEvents"] = "none", _0x2d14a2["appendChild"](_0x501379);
      var _0x1f68e5 = [],
        _0x4cd062 = null,
        _0x1e928f = null,
        _0x570267 = !0x1,
        _0x1955d7 = null,
        _0x2095d8 = function (_0x147a56, _0x312343, _0x1cd90a) {
          var _0x29725b = _0x5c87b2;
          _0x4cd062 && _0x4cd062(), _0x147a56["preventDefault"](), _0x147a56["stopPropagation"]();
          var _0x230122 = _0x147a56["clientX"],
            _0x2a001f = _0x147a56["clientY"],
            _0x10982a = {
              "left": parseFloat(_0x312343["element"]["style"]["left"]) || 0x0,
              "top": parseFloat(_0x312343["element"]["style"]["top"]) || 0x0,
              "width": parseFloat(_0x312343["element"]["style"]["width"]) || _0x405116["width"],
              "height": parseFloat(_0x312343["element"]["style"]["height"]) || _0x405116["height"]
            },
            _0x107659 = function (_0xec715b) {
              var _0x24b52b = _0x29725b,
                _0x39f93a = _0xec715b["clientX"] - _0x230122,
                _0x4c5a94 = _0xec715b["clientY"] - _0x2a001f,
                _0xdf8926 = "move" === _0x1cd90a ? Object(_0x20406f["a"])(Object(_0x20406f["a"])({}, _0x10982a), {}, {
                  "left": _0x10982a["left"] + _0x39f93a,
                  "top": _0x10982a["top"] + _0x4c5a94
                }) : Object(_0x20406f["a"])(Object(_0x20406f["a"])({}, _0x10982a), {}, {
                  "width": Math["max"](0x50, _0x10982a["width"] + _0x39f93a),
                  "height": Math["max"](0x50, _0x10982a["height"] + _0x4c5a94)
                });
              !function (_0x46a9a8, _0x589827) {
                var _0x354f87 = _0x24b52b,
                  _0x321b46 = Object(_0x20406f["a"])(Object(_0x20406f["a"])({}, _0x46a9a8["image"]), {}, {
                    "anchor": Object(_0x20406f["a"])(Object(_0x20406f["a"])({}, _0x46a9a8["image"]["anchor"]), {}, {
                      "freeform": !0x0,
                      "left": _0x589827["left"],
                      "top": _0x589827["top"],
                      "width": _0x589827["width"],
                      "height": _0x589827["height"]
                    })
                  });
                _0x46a9a8["image"] = "function" == typeof _0x455962["onChange"] && _0x455962["onChange"](_0x243f4e(_0x321b46), _0x589827) || _0x321b46, _0x488694(_0x46a9a8, _0x589827);
              }(_0x312343, _0xdf8926);
            },
            _0x2edf9c = function () {
              var _0x2738fc = _0x29725b;
              document["removeEventListener"]("pointermove", _0x107659), document["removeEventListener"]("pointerup", _0x2edf9c), document["removeEventListener"]("pointercancel", _0x2edf9c), _0x4cd062 === _0x2edf9c && (_0x4cd062 = null);
            };
          document["addEventListener"]("pointermove", _0x107659), document["addEventListener"]("pointerup", _0x2edf9c, {
            "once": !0x0
          }), document["addEventListener"]("pointercancel", _0x2edf9c, {
            "once": !0x0
          }), _0x4cd062 = _0x2edf9c;
        },
        _0x425973 = function () {
          var _0x4e8ae5 = _0x5c87b2;
          _0x4cd062 && _0x4cd062(), _0x1f68e5 = [], _0x501379["innerHTML"] = "";
        },
        _0x4fd044 = function () {
          var _0x2f4859 = _0x5c87b2;
          _0x570267 || (_0x501379["parentNode"] || _0x2d14a2["appendChild"](_0x501379), _0x1f68e5["forEach"](function (_0x3a2321) {
            var _0x48991c = _0x2f4859;
            return _0x488694(_0x3a2321, _0x511b50(_0x3a2321["image"], _0x455962));
          }));
        },
        _0x2a09f5 = function (_0x47ddce) {
          var _0x2856ca = _0x5c87b2;
          _0x570267 || (_0x425973(), _0x1f68e5 = (Array["isArray"](_0x47ddce) ? _0x47ddce : [])["filter"](function (_0xbb6641) {
            var _0x2cdd28 = _0x2856ca;
            return _0xbb6641 && _0xbb6641["dataUrl"];
          })["map"](function (_0x23509d, _0x10cc93) {
            return function (_0x4b434a, _0x384f65) {
              var _0x2d7867 = a43_0x3962,
                _0x6181c7 = _0x4b434a && _0x4b434a["anchor"] ? _0x4b434a["anchor"] : {};
              return Object(_0x20406f["a"])(Object(_0x20406f["a"])({}, _0x243f4e(_0x4b434a || {})), {}, {
                "id": _0x4b434a && _0x4b434a["id"] ? _0x4b434a["id"] : "image-"["concat"](Date["now"](), "-")["concat"](_0x384f65),
                "dataUrl": _0x4b434a && _0x4b434a["dataUrl"] ? _0x4b434a["dataUrl"] : "",
                "name": _0x4b434a && _0x4b434a["name"] ? _0x4b434a["name"] : "图片 "["concat"](_0x384f65 + 0x1),
                "anchor": {
                  "row": Math["max"](_0x4ead06(_0x6181c7["row"], 0x4), 0x0),
                  "column": Math["max"](_0x4ead06(_0x6181c7["column"], 0x0), 0x0),
                  "rowSpan": Math["max"](_0x4ead06(_0x6181c7["rowSpan"], 0x6), 0x1),
                  "columnSpan": Math["max"](_0x4ead06(_0x6181c7["columnSpan"], 0x4), 0x1),
                  "freeform": Boolean(_0x6181c7["freeform"]),
                  "left": _0x4ead06(_0x6181c7["left"], 0x10),
                  "top": _0x4ead06(_0x6181c7["top"], 0x10),
                  "width": Math["max"](_0x4ead06(_0x6181c7["width"], _0x405116["width"]), 0x50),
                  "height": Math["max"](_0x4ead06(_0x6181c7["height"], _0x405116["height"]), 0x50)
                }
              });
            }(_0x23509d, _0x10cc93);
          })["map"](function (_0x349419) {
            var _0x1e13da = _0x2856ca;
            return function (_0x42fcc1, _0x570c7a, _0x307032, _0x275c2c, _0x577a6e) {
              var _0x1e64e8 = a43_0x3962,
                _0x1a4f20 = document["createElement"]("div");
              _0x1a4f20["className"] = "report-image-overlay-item", _0x1a4f20["dataset"]["imageId"] = _0x570c7a["id"], _0x1a4f20["style"]["position"] = "absolute", _0x1a4f20["style"]["boxSizing"] = "border-box", _0x1a4f20["style"]["left"] = ""["concat"](_0x307032["left"], "px"), _0x1a4f20["style"]["top"] = ""["concat"](_0x307032["top"], "px"), _0x1a4f20["style"]["width"] = ""["concat"](_0x307032["width"], "px"), _0x1a4f20["style"]["height"] = ""["concat"](_0x307032["height"], "px"), _0x1a4f20["style"]["overflow"] = "hidden", _0x275c2c && (_0x1a4f20["style"]["background"] = "#fff", _0x1a4f20["style"]["border"] = "1px solid #bcc8d0", _0x1a4f20["style"]["boxShadow"] = "0 2px 8px rgba(0, 0, 0, 0.08)");
              var _0x594578 = document["createElement"]("img");
              _0x594578["src"] = _0x570c7a["dataUrl"], _0x594578["alt"] = _0x570c7a["name"] || "报表图片", _0x594578["draggable"] = !0x1, _0x594578["style"]["display"] = "block", _0x594578["style"]["width"] = "100%", _0x594578["style"]["height"] = "100%", _0x594578["style"]["objectFit"] = "contain", _0x1a4f20["appendChild"](_0x594578);
              var _0x4f1f00 = {
                "image": _0x570c7a,
                "element": _0x1a4f20
              };
              if (_0x275c2c) {
                _0x1a4f20["style"]["pointerEvents"] = "auto";
                var _0x4b4d0d = document["createElement"]("div");
                _0x4b4d0d["textContent"] = _0x570c7a["name"] || "图片", _0x4b4d0d["style"]["position"] = "absolute", _0x4b4d0d["style"]["zIndex"] = "2", _0x4b4d0d["style"]["top"] = "0", _0x4b4d0d["style"]["left"] = "0", _0x4b4d0d["style"]["right"] = "0", _0x4b4d0d["style"]["height"] = "25px", _0x4b4d0d["style"]["padding"] = "0 28px 0 7px", _0x4b4d0d["style"]["boxSizing"] = "border-box", _0x4b4d0d["style"]["overflow"] = "hidden", _0x4b4d0d["style"]["background"] = "rgba(255, 255, 255, 0.92)", _0x4b4d0d["style"]["borderBottom"] = "1px solid #e6eaf0", _0x4b4d0d["style"]["color"] = "#52606d", _0x4b4d0d["style"]["fontSize"] = "11px", _0x4b4d0d["style"]["lineHeight"] = "25px", _0x4b4d0d["style"]["cursor"] = "move", _0x4b4d0d["style"]["userSelect"] = "none", _0x1a4f20["appendChild"](_0x4b4d0d);
                var _0x53fd22 = document["createElement"]("button");
                _0x53fd22["type"] = "button", _0x53fd22["title"] = "删除图片", _0x53fd22["textContent"] = "×", _0x53fd22["style"]["position"] = "absolute", _0x53fd22["style"]["zIndex"] = "4", _0x53fd22["style"]["top"] = "1px", _0x53fd22["style"]["right"] = "3px", _0x53fd22["style"]["width"] = "21px", _0x53fd22["style"]["height"] = "21px", _0x53fd22["style"]["padding"] = "0", _0x53fd22["style"]["border"] = "0", _0x53fd22["style"]["background"] = "transparent", _0x53fd22["style"]["color"] = "#8c8c8c", _0x53fd22["style"]["fontSize"] = "17px", _0x53fd22["style"]["cursor"] = "pointer", _0x53fd22["addEventListener"]("pointerdown", function (_0xf51395) {
                  var _0xcd9d03 = _0x1e64e8;
                  _0xf51395["preventDefault"](), _0xf51395["stopPropagation"](), _0x577a6e["onRemove"] && _0x577a6e["onRemove"](_0x4f1f00["image"]);
                }), _0x1a4f20["appendChild"](_0x53fd22);
                var _0x316db7 = document["createElement"]("div");
                _0x316db7["style"]["position"] = "absolute", _0x316db7["style"]["zIndex"] = "3", _0x316db7["style"]["right"] = "1px", _0x316db7["style"]["bottom"] = "1px", _0x316db7["style"]["width"] = "15px", _0x316db7["style"]["height"] = "15px", _0x316db7["style"]["background"] = "linear-gradient(135deg, transparent 48%, #1677ff 49%, #1677ff 58%, transparent 59%), linear-gradient(135deg, transparent 63%, #1677ff 64%, #1677ff 73%, transparent 74%)", _0x316db7["style"]["cursor"] = "nwse-resize", _0x316db7["style"]["userSelect"] = "none", _0x1a4f20["appendChild"](_0x316db7), _0x4f1f00["interaction"] = {
                  "toolbar": _0x4b4d0d,
                  "resizeHandle": _0x316db7,
                  "removeButton": _0x53fd22
                };
              }
              return _0x1a4f20["addEventListener"]("pointerdown", function (_0x2abc7d) {
                var _0x51b5ed = _0x1e64e8;
                _0x577a6e["onSelect"] && _0x577a6e["onSelect"](_0x4f1f00["image"]), _0x275c2c && _0x2abc7d["target"] !== _0x4f1f00["interaction"]["removeButton"] && _0x2abc7d["target"] !== _0x4f1f00["interaction"]["resizeHandle"] && _0x577a6e["beginMove"](_0x2abc7d, _0x4f1f00);
              }), _0x275c2c && _0x4f1f00["interaction"]["resizeHandle"]["addEventListener"]("pointerdown", function (_0x35ba71) {
                var _0x40b406 = _0x1e64e8;
                return _0x577a6e["beginResize"](_0x35ba71, _0x4f1f00);
              }), _0x42fcc1["appendChild"](_0x1a4f20), _0x4f1f00;
            }(_0x501379, _0x349419, _0x511b50(_0x349419, _0x455962), _0x455962["editable"], {
              "beginMove": function (_0x5c523c, _0x252355) {
                var _0x192ae8 = _0x1e13da;
                return _0x2095d8(_0x5c523c, _0x252355, "move");
              },
              "beginResize": function (_0x5ea210, _0x341da4) {
                return _0x2095d8(_0x5ea210, _0x341da4, "resize");
              },
              "onSelect": _0x455962["onSelect"],
              "onRemove": function (_0x2bc0b4) {
                var _0x59792f = _0x1e13da;
                _0x455962["onRemove"] && _0x455962["onRemove"](_0x2bc0b4);
              }
            });
          }), _0x4fd044());
        },
        _0x3c8e3a = function () {
          var _0x2c581e = _0x5c87b2;
          null === _0x1955d7 && (_0x1955d7 = window["requestAnimationFrame"](function () {
            _0x1955d7 = null, _0x4fd044();
          }));
        };
      window["addEventListener"]("resize", _0x3c8e3a), _0x2d14a2["addEventListener"]("scroll", _0x3c8e3a, !0x0);
      var _0x38ab0f = _0x455962["observeContainer"] || _0x2d14a2;
      return "undefined" != typeof MutationObserver && (_0x1e928f = new MutationObserver(_0x4fd044))["observe"](_0x38ab0f, {
        "childList": !0x0,
        "subtree": !0x0
      }), _0x2a09f5(_0x1e9a23), {
        "update": _0x2a09f5,
        "resize": _0x4fd044,
        "destroy": function () {
          var _0x2b4bf6 = _0x5c87b2;
          _0x570267 || (_0x570267 = !0x0, null !== _0x1955d7 && window["cancelAnimationFrame"](_0x1955d7), window["removeEventListener"]("resize", _0x3c8e3a), _0x2d14a2["removeEventListener"]("scroll", _0x3c8e3a, !0x0), _0x1e928f && _0x1e928f["disconnect"](), _0x425973(), _0x501379["remove"](), _0x43be6e && "static" !== _0x43be6e || (_0x2d14a2["style"]["position"] = _0x43be6e));
        }
      };
    }
    var _0x5573c8 = _0x1c3543("1f00"),
      _0x4d76ef = _0x1c3543("8cea"),
      _0x316a6e = _0x1c3543("dd2d"),
      _0x33ae69 = "1.0.2",
      _0x4d6cda = "report";
    function _0x3636f6(_0x34cbab) {
      var _0x5126ca = _0x138aa4;
      return _0x34cbab ? JSON["parse"](JSON["stringify"](_0x34cbab)) : _0x34cbab;
    }
    function _0x24f24d(_0x378af9) {
      var _0x299128 = _0x138aa4;
      if ("string" != typeof _0x378af9 || !/^[A-Za-z]{1,3}$/["test"](_0x378af9)) return -0x1;
      for (var _0xfb30e = _0x378af9["toUpperCase"](), _0x115efa = 0x0, _0x24e017 = 0x0; _0x24e017 < _0xfb30e["length"]; _0x24e017++) _0x115efa = 0x1a * _0x115efa + (_0xfb30e["charCodeAt"](_0x24e017) - 0x40);
      return _0x115efa - 0x1;
    }
    function _0x1e22c8(_0x553aaf) {
      var _0xb5f259 = _0x138aa4;
      if ("string" != typeof _0x553aaf) return null;
      var _0x2583f2 = _0x553aaf["trim"]()["toUpperCase"]()["match"](/^\$?([A-Z]{1,3})\$?(\d{1,7})$/);
      if (!_0x2583f2) return null;
      var _0x39efce = _0x24f24d(_0x2583f2[0x1]),
        _0x511731 = Number(_0x2583f2[0x2]) - 0x1;
      return _0x39efce < 0x0 || !Number["isFinite"](_0x511731) || _0x511731 < 0x0 ? null : {
        "row": _0x511731,
        "column": _0x39efce
      };
    }
    function _0x32ae96(_0x4bce52, _0x39b1ad, _0x589902) {
      var _0x19fb5e = _0x138aa4;
      return _0x4bce52 && "univer" === _0x4bce52["editor"] && _0x4bce52["workbook"] && _0x4bce52["workbook"]["sheets"] ? _0x3636f6(_0x4bce52["workbook"]) : function (_0x45efbb, _0x188bd2) {
        var _0x22250d = _0x19fb5e,
          _0x4e47a8 = Array["isArray"](_0x188bd2) && _0x188bd2["length"] ? _0x188bd2 : [{
            "name": "dataValue",
            "label": "数据值",
            "type": "number"
          }],
          _0x2e5d73 = Math["max"](_0x4e47a8["length"], 0x8),
          _0x43809e = {
            0x0: {
              0x0: {
                "v": _0x45efbb || "未命名报表"
              }
            },
            0x1: _0x4e47a8["reduce"](function (_0x16b2d6, _0x1e53a9, _0x4380ab) {
              var _0x28b5d9 = _0x22250d;
              return _0x16b2d6[_0x4380ab] = {
                "v": _0x1e53a9["label"] || _0x1e53a9["name"]
              }, _0x16b2d6;
            }, {}),
            0x2: _0x4e47a8["reduce"](function (_0x598d17, _0x4cac0d, _0x16031f) {
              var _0x4aa4bd = _0x22250d;
              return _0x598d17[_0x16031f] = {
                "v": "{{"["concat"](_0x4cac0d["name"], "}}")
              }, _0x598d17;
            }, {})
          };
        return {
          "id": "report-"["concat"](Date["now"]()),
          "name": _0x45efbb || "自定义报表",
          "appVersion": _0x33ae69,
          "locale": "zhCN",
          "styles": {},
          "sheetOrder": [_0x4d6cda],
          "sheets": Object(_0x444f4c["a"])({}, _0x4d6cda, {
            "id": _0x4d6cda,
            "name": "报表",
            "tabColor": "",
            "hidden": 0x0,
            "freeze": {
              "startRow": 0x0,
              "startColumn": 0x0,
              "xSplit": 0x0,
              "ySplit": 0x0
            },
            "rowCount": 0x28,
            "columnCount": _0x2e5d73,
            "zoomRatio": 0x1,
            "scrollTop": 0x0,
            "scrollLeft": 0x0,
            "defaultColumnWidth": 0x78,
            "defaultRowHeight": 0x1c,
            "mergeData": [],
            "cellData": _0x43809e,
            "rowData": {},
            "columnData": {},
            "rowHeader": {
              "width": 0x2e
            },
            "columnHeader": {
              "height": 0x14
            },
            "showGridlines": 0x1,
            "rightToLeft": 0x0
          })
        };
      }(_0x39b1ad, _0x589902);
    }
    function _0x367030(_0x1778b4, _0x30dd63, _0x46cc93, _0x5121d8) {
      var _0xaa825f = _0x138aa4;
      if (_0x1778b4 && _0x30dd63 && "function" == typeof _0x1778b4["getMaxColumns"] && "function" == typeof _0x1778b4["getColumnWidth"] && "function" == typeof _0x1778b4["setColumnWidth"]) {
        var _0x143648 = _0x30dd63["clientWidth"],
          _0x1e6021 = function (_0x5ae572, _0xcedad8) {
            var _0x345b18 = _0xaa825f,
              _0x56fe0f = _0x5ae572 && Array["isArray"](_0x5ae572["sheetOrder"]) && _0x5ae572["sheetOrder"]["length"] ? _0x5ae572["sheetOrder"][0x0] : _0x5ae572 && _0x5ae572["sheets"] ? Object["keys"](_0x5ae572["sheets"])[0x0] : null,
              _0x4b6a43 = _0x56fe0f && _0x5ae572["sheets"] ? _0x5ae572["sheets"][_0x56fe0f] : null;
            if (!_0x4b6a43) return _0xcedad8;
            var _0x1c9206 = -0x1;
            return Object["keys"](_0x4b6a43["cellData"] || {})["forEach"](function (_0x3ac8a7) {
              var _0x1958b3 = _0x345b18;
              Object["keys"](_0x4b6a43["cellData"][_0x3ac8a7] || {})["forEach"](function (_0x1825b4) {
                var _0x434bcc = _0x1958b3;
                _0x1c9206 = Math["max"](_0x1c9206, Number(_0x1825b4));
              });
            }), (_0x4b6a43["mergeData"] || [])["forEach"](function (_0x2c604e) {
              var _0x1bd914 = _0x345b18;
              _0x1c9206 = Math["max"](_0x1c9206, Number(_0x2c604e["endColumn"]));
            }), Object["keys"](_0x4b6a43["columnData"] || {})["forEach"](function (_0xe3af8f) {
              var _0x121d2e = _0x345b18;
              _0x1c9206 = Math["max"](_0x1c9206, Number(_0xe3af8f));
            }), _0x1c9206 >= 0x0 ? _0x1c9206 + 0x1 : _0xcedad8;
          }(_0x46cc93, 0x0),
          _0x570b6c = Math["max"](Number(_0x5121d8) || 0x0, _0x1e6021),
          _0x70cb21 = Math["min"](_0x1778b4["getMaxColumns"](), _0x570b6c > 0x0 ? _0x570b6c : _0x1778b4["getMaxColumns"]());
        if (_0x143648 && _0x70cb21) {
          var _0x5802fc = Array["from"]({
              "length": _0x70cb21
            }, function (_0x5f2531, _0x42ae3f) {
              var _0x329eec = _0xaa825f,
                _0x11e23f = Number(_0x1778b4["getColumnWidth"](_0x42ae3f));
              return Number["isFinite"](_0x11e23f) && _0x11e23f > 0x0 ? _0x11e23f : 0x78;
            }),
            _0x2d17bb = _0x5802fc["reduce"](function (_0x210e32, _0x5061f2) {
              return _0x210e32 + _0x5061f2;
            }, 0x0),
            _0x2026de = Math["max"](_0x143648 - 0x34, 0x0);
          if (_0x2d17bb && _0x2026de) {
            var _0x1f540f = _0x2026de / _0x2d17bb,
              _0x504aca = _0x1f540f < 0x1 ? 0x38 : 0x48;
            _0x5802fc["forEach"](function (_0x12cba4, _0x1efa3c) {
              var _0x4a9792 = _0xaa825f,
                _0x506157 = Math["min"](0x258, Math["max"](_0x504aca, Math["round"](_0x12cba4 * _0x1f540f)));
              Math["abs"](_0x506157 - _0x12cba4) > 0x1 && _0x1778b4["setColumnWidth"](_0x1efa3c, _0x506157);
            });
          }
        }
      }
    }
    function _0x8da2d3(_0x179e65, _0x33b42f, _0x1b9766, _0x46cde2) {
      var _0x34b01f = _0x138aa4;
      if (!_0x179e65 || "function" != typeof _0x179e65[_0x33b42f]) return !0x1;
      try {
        return _0x179e65[_0x33b42f](_0x1b9766), !0x0;
      } catch (_0x5e4224) {
        return Array["isArray"](_0x46cde2) && _0x46cde2["push"](""["concat"](_0x33b42f, ": ")["concat"](_0x5e4224 && _0x5e4224["message"] ? _0x5e4224["message"] : _0x5e4224)), !0x1;
      }
    }
    function _0x3975f7(_0xafa1e) {
      var _0x16f20d = _0x138aa4;
      return _0xafa1e && "function" == typeof _0xafa1e["querySelectorAll"] && Array["from"](_0xafa1e["querySelectorAll"]("canvas"))["filter"](function (_0x3609b9) {
        var _0x8edb4 = _0x16f20d;
        return _0x3609b9 && _0x3609b9["parentElement"];
      })["sort"](function (_0x28f1ba, _0x2fb72c) {
        var _0x216f49 = _0x16f20d,
          _0x30633d = (_0x28f1ba["clientWidth"] || 0x0) * (_0x28f1ba["clientHeight"] || 0x0);
        return (_0x2fb72c["clientWidth"] || 0x0) * (_0x2fb72c["clientHeight"] || 0x0) - _0x30633d;
      })[0x0] || null;
    }
    function _0x33e5a7(_0x3dad25, _0x5067e5) {
      var _0x1a0e6e = _0x138aa4;
      if (!_0x3dad25 || !_0x5067e5 || "function" != typeof _0x3dad25["getBoundingClientRect"] || "function" != typeof _0x5067e5["getBoundingClientRect"]) return {
        "left": 0x0,
        "top": 0x0
      };
      var _0x244198 = _0x3dad25["getBoundingClientRect"](),
        _0x56c1a0 = _0x5067e5["getBoundingClientRect"]();
      return {
        "left": _0x56c1a0["left"] - _0x244198["left"],
        "top": _0x56c1a0["top"] - _0x244198["top"]
      };
    }
    function _0x22ac37(_0x3e5157, _0x2e5496, _0x45ebc9, _0x5784aa) {
      var _0x93148 = _0x138aa4;
      if (!_0x3e5157 || "function" != typeof _0x3e5157[_0x2e5496]) return _0x5784aa;
      try {
        var _0x5e7a10 = Number(_0x3e5157[_0x2e5496](_0x45ebc9));
        return Number["isFinite"](_0x5e7a10) && _0x5e7a10 > 0x0 ? _0x5e7a10 : _0x5784aa;
      } catch (_0x2a523d) {
        return _0x5784aa;
      }
    }
    function _0x53152b(_0x2c88a4) {
      var _0x178135 = _0x138aa4;
      if (!_0x2c88a4 || "function" != typeof _0x2c88a4["getScrollState"]) return {
        "x": 0x0,
        "y": 0x0
      };
      try {
        var _0x398722 = _0x2c88a4["getScrollState"]() || {};
        return {
          "x": Number(_0x398722["offsetX"]) || 0x0,
          "y": Number(_0x398722["offsetY"]) || 0x0
        };
      } catch (_0x5d6e99) {
        return {
          "x": 0x0,
          "y": 0x0
        };
      }
    }
    function _0x5d813e(_0x3cee4c, _0x4b5921, _0xeb75d7, _0x518a79, _0x5a4b47, _0x256412) {
      var _0x3416ca = _0x138aa4,
        _0x1ad0e1 = _0x3cee4c && _0x3cee4c["anchor"] ? _0x3cee4c["anchor"] : {},
        _0x264cfa = Math["max"](Number(_0x1ad0e1["row"]) || 0x0, 0x0),
        _0x353fb6 = Math["max"](Number(_0x1ad0e1["column"]) || 0x0, 0x0),
        _0x3b3651 = Math["max"](Number(_0x1ad0e1["rowSpan"]) || 0xa, 0x1),
        _0x27dc59 = Math["max"](Number(_0x1ad0e1["columnSpan"]) || 0x5, 0x1),
        _0x40adcd = function (_0x22c2a5) {
          var _0x5f11a5 = _0x3416ca;
          return _0x22ac37(_0x4b5921, "getColumnWidth", _0x22c2a5, 0x78);
        },
        _0x333f83 = function (_0x50d8e2) {
          var _0x1c4f18 = _0x3416ca;
          return _0x22ac37(_0x4b5921, "getRowHeight", _0x50d8e2, 0x1c);
        },
        _0x2415cb = Array["from"]({
          "length": _0x353fb6
        }, function (_0x11b881, _0x4327e5) {
          return _0x40adcd(_0x4327e5);
        })["reduce"](function (_0x240a32, _0x472af7) {
          return _0x240a32 + _0x472af7;
        }, 0x0),
        _0x552f83 = Array["from"]({
          "length": _0x264cfa
        }, function (_0x470ef9, _0x3c931a) {
          return _0x333f83(_0x3c931a);
        })["reduce"](function (_0x1bfcbd, _0xfb66f5) {
          return _0x1bfcbd + _0xfb66f5;
        }, 0x0),
        _0x3ea34b = Array["from"]({
          "length": _0x27dc59
        }, function (_0x39d735, _0x4ab2ab) {
          return _0x40adcd(_0x353fb6 + _0x4ab2ab);
        })["reduce"](function (_0x514ebb, _0x5254d3) {
          return _0x514ebb + _0x5254d3;
        }, 0x0),
        _0x1cae3a = Array["from"]({
          "length": _0x3b3651
        }, function (_0x4698b1, _0x9fdc3d) {
          return _0x333f83(_0x264cfa + _0x9fdc3d);
        })["reduce"](function (_0x5619fa, _0x415ae8) {
          return _0x5619fa + _0x415ae8;
        }, 0x0),
        _0x4995ff = _0x33e5a7(_0x518a79 || _0xeb75d7, _0x5a4b47 || _0x3975f7(_0xeb75d7)),
        _0x31b5f5 = _0x53152b(_0x4b5921),
        _0x5aad4a = function (_0x308604) {
          var _0xb23f6e = _0x3416ca,
            _0x2f4768 = _0x308604 && Array["isArray"](_0x308604["sheetOrder"]) && _0x308604["sheetOrder"]["length"] ? _0x308604["sheetOrder"][0x0] : _0x308604 && _0x308604["sheets"] ? Object["keys"](_0x308604["sheets"])[0x0] : null,
            _0xc1c99a = _0x2f4768 && _0x308604 && _0x308604["sheets"] ? _0x308604["sheets"][_0x2f4768] : null;
          return {
            "rowHeaderWidth": Math["max"](Number(_0xc1c99a && _0xc1c99a["rowHeader"] && _0xc1c99a["rowHeader"]["width"]) || 0x2e, 0x0),
            "columnHeaderHeight": Math["max"](Number(_0xc1c99a && _0xc1c99a["columnHeader"] && _0xc1c99a["columnHeader"]["height"]) || 0x14, 0x0)
          };
        }(_0x256412);
      return {
        "left": _0x2415cb - _0x31b5f5["x"] + _0x4995ff["left"] + _0x5aad4a["rowHeaderWidth"],
        "top": _0x552f83 - _0x31b5f5["y"] + _0x4995ff["top"] + _0x5aad4a["columnHeaderHeight"],
        "width": Math["max"](_0x3ea34b, Number(_0x1ad0e1["width"]) || 0xa0),
        "height": Math["max"](_0x1cae3a, Number(_0x1ad0e1["height"]) || 0x78)
      };
    }
    function _0x34d503(_0x206f60, _0x2fa94b, _0x59b6fb, _0x26266c, _0x11f466, _0x32c1d5) {
      return _0x5d813e(_0x206f60, _0x2fa94b, _0x59b6fb, _0x26266c, _0x11f466, _0x32c1d5);
    }
    function _0x1e5353(_0x287cec) {
      var _0x4b024f = _0x138aa4;
      if (!_0x287cec) return null;
      var _0x5cec3d = "function" == typeof _0x287cec["getActiveRange"] ? _0x287cec["getActiveRange"]() : null,
        _0x380306 = _0x5cec3d && "function" == typeof _0x5cec3d["getRange"] ? _0x5cec3d["getRange"]() : null;
      if (_0x380306 && Number["isFinite"](Number(_0x380306["startRow"])) && Number["isFinite"](Number(_0x380306["startColumn"]))) return _0x380306;
      var _0x87e95b = "function" == typeof _0x287cec["getActiveCell"] ? _0x287cec["getActiveCell"]() : null,
        _0x3a1f2e = _0x87e95b && "function" == typeof _0x87e95b["getRange"] ? _0x87e95b["getRange"]() : null;
      return _0x3a1f2e && Number["isFinite"](Number(_0x3a1f2e["startRow"])) && Number["isFinite"](Number(_0x3a1f2e["startColumn"])) ? _0x3a1f2e : null;
    }
    function _0xaf8112(_0x3e0002, _0x1ace43, _0x454d9c) {
      var _0x4adb1e = _0x138aa4;
      if (_0x1ace43 && "function" == typeof _0x1ace43["createWorkbook"]) return _0x1ace43["createWorkbook"](_0x454d9c);
      if (_0x1ace43 && "function" == typeof _0x1ace43["createUniverSheet"]) return _0x1ace43["createUniverSheet"](_0x454d9c);
      if (_0x3e0002 && "function" == typeof _0x3e0002["createUniverSheet"]) {
        if (_0x3e0002["createUniverSheet"](_0x454d9c), _0x1ace43 && "function" == typeof _0x1ace43["getWorkbook"]) return _0x1ace43["getWorkbook"](_0x454d9c["id"]);
        if (_0x1ace43 && "function" == typeof _0x1ace43["getUniverSheet"]) return _0x1ace43["getUniverSheet"](_0x454d9c["id"]);
      }
      throw new Error("Univer Sheets facade is not available. Check the Univer facade aliases.");
    }
    function _0x4bf519(_0x1e85c4, _0x156ba8) {
      var _0x16a0ea = _0x138aa4,
        _0x2215c4 = Object(_0x5db951["a"])({
          "locale": "zhCN",
          "presets": [Object(_0x5d604d["a"])({
            "container": _0x1e85c4,
            "header": !_0x156ba8,
            "toolbar": !_0x156ba8,
            "footer": !_0x156ba8,
            "formulaBar": !_0x156ba8,
            "formula": {
              "initialFormulaComputing": 0x0
            }
          })]
        }),
        _0x13c0cd = _0x2215c4["univer"],
        _0x30fe75 = _0x2215c4["univerAPI"];
      return _0x30fe75["loadLocales"]("zhCN", _0xa973df["a"]), _0x30fe75["setLocale"]("zhCN"), {
        "univer": _0x13c0cd,
        "univerAPI": _0x30fe75
      };
    }
    function _0x3af7d1(_0x27dad5) {
      var _0x33da5d = _0x138aa4;
      return "function" == typeof _0x27dad5 ? _0x27dad5 : function (_0x5dbd0b, _0x1fdad8) {};
    }
    function _0x224352(_0x47058c, _0x17d386) {
      var _0x11b0b8 = _0x138aa4;
      return _0x22959a["apply"](this, arguments);
    }
    function _0x22959a() {
      var _0x52f0fc = _0x138aa4;
      return _0x22959a = Object(_0x1f05a5["a"])(Object(_0x4a3e79["a"])()["mark"](function _0x1d272(_0x2cec1f, _0x25e7ac) {
        var _0x8c2825 = _0x52f0fc,
          _0x3d0eb3,
          _0x940cc0 = arguments;
        return Object(_0x4a3e79["a"])()["wrap"](function (_0x7f539e) {
          var _0x418cc9 = _0x8c2825;
          for (;;) switch (_0x7f539e["prev"] = _0x7f539e["next"]) {
            case 0x0:
              if (_0x3d0eb3 = _0x940cc0["length"] > 0x2 && void 0x0 !== _0x940cc0[0x2] ? _0x940cc0[0x2] : function () {}, _0x2cec1f && "function" == typeof _0x2cec1f["executeCommand"] && _0x25e7ac && "function" == typeof _0x25e7ac["getId"]) {
                _0x7f539e["next"] = 0x3;
                break;
              }
              return _0x7f539e["abrupt"]("return");
            case 0x3:
              return _0x7f539e["prev"] = 0x3, _0x7f539e["next"] = 0x6, _0x2cec1f["executeCommand"]("sheet.operation.set-cell-edit-visible", {
                "visible": !0x1,
                "unitId": _0x25e7ac["getId"]()
              });
            case 0x6:
              _0x7f539e["next"] = 0xb;
              break;
            case 0x8:
              _0x7f539e["prev"] = 0x8, _0x7f539e["t0"] = _0x7f539e["catch"](0x3), _0x3d0eb3("[Univer] failed to commit the active cell edit:", _0x7f539e["t0"]);
            case 0xb:
            case "end":
              return _0x7f539e["stop"]();
          }
        }, _0x1d272, null, [[0x3, 0x8]]);
      })), _0x22959a["apply"](this, arguments);
    }
    function _0x5ea2cf(_0x53e8bb) {
      var _0xd90a33 = _0x138aa4;
      return _0x57a755["apply"](this, arguments);
    }
    function _0x57a755() {
      var _0x442a14 = _0x138aa4;
      return _0x57a755 = Object(_0x1f05a5["a"])(Object(_0x4a3e79["a"])()["mark"](function _0x4f3c83(_0x3f835e) {
        var _0x9464ed = _0x442a14,
          _0x62a146,
          _0x10a1dd,
          _0x222dd4 = arguments;
        return Object(_0x4a3e79["a"])()["wrap"](function (_0x4c4d8e) {
          var _0xa447f3 = _0x9464ed;
          for (;;) switch (_0x4c4d8e["prev"] = _0x4c4d8e["next"]) {
            case 0x0:
              if (_0x62a146 = _0x222dd4["length"] > 0x1 && void 0x0 !== _0x222dd4[0x1] ? _0x222dd4[0x1] : function () {}, (_0x10a1dd = _0x3f835e && "function" == typeof _0x3f835e["getFormula"] ? _0x3f835e["getFormula"]() : null) && "function" == typeof _0x10a1dd["executeCalculation"]) {
                _0x4c4d8e["next"] = 0x4;
                break;
              }
              return _0x4c4d8e["abrupt"]("return");
            case 0x4:
              if (_0x10a1dd["executeCalculation"](), "function" != typeof _0x10a1dd["onCalculationResultApplied"]) {
                _0x4c4d8e["next"] = 0xe;
                break;
              }
              return _0x4c4d8e["prev"] = 0x6, _0x4c4d8e["next"] = 0x9, _0x10a1dd["onCalculationResultApplied"](0x5dc);
            case 0x9:
              _0x4c4d8e["next"] = 0xe;
              break;
            case 0xb:
              _0x4c4d8e["prev"] = 0xb, _0x4c4d8e["t0"] = _0x4c4d8e["catch"](0x6), _0x62a146("[Univer] formula calculation did not finish before snapshot:", _0x4c4d8e["t0"]);
            case 0xe:
            case "end":
              return _0x4c4d8e["stop"]();
          }
        }, _0x4f3c83, null, [[0x6, 0xb]]);
      })), _0x57a755["apply"](this, arguments);
    }
    function _0x4c2a5a(_0x247ce7, _0x434e32) {
      var _0x4fce36 = _0x138aa4,
        _0x5edfc1 = arguments["length"] > 0x2 && void 0x0 !== arguments[0x2] ? arguments[0x2] : {},
        _0x29ef84 = _0x3af7d1(_0x5edfc1["onWarn"]),
        _0x3692f1 = Array["isArray"](_0x5edfc1["fields"]) ? _0x5edfc1["fields"] : [],
        _0x2299eb = Array["isArray"](_0x5edfc1["previewRows"]) ? _0x5edfc1["previewRows"] : [],
        _0x45fedf = _0x32ae96(_0x434e32, _0x5edfc1["title"], _0x3692f1),
        _0x148f59 = function (_0x55143b, _0x136e24) {
          var _0x595a7d = _0x4fce36;
          return _0x55143b && "univer" === _0x55143b["editor"] && _0x55143b["bindings"] && Array["isArray"](_0x55143b["bindings"]["fields"]) ? _0x3636f6(_0x55143b["bindings"]) : {
            "detailRow": 0x2,
            "fields": (_0x136e24 || [])["map"](function (_0x46c64f, _0x23b79b) {
              var _0x39bcf5 = _0x595a7d;
              return {
                "field": _0x46c64f["name"],
                "label": _0x46c64f["label"] || _0x46c64f["name"],
                "column": _0x23b79b
              };
            })
          };
        }(_0x434e32, _0x3692f1),
        _0x1a86c8 = 0x0,
        _0x533b2c = !(_0x434e32 && "univer" === _0x434e32["editor"] && _0x434e32["workbook"]),
        _0x33d045 = _0x4bf519(_0x247ce7, !0x1),
        _0x27ff57 = _0x33d045["univer"],
        _0x9aab0 = _0x33d045["univerAPI"],
        _0x2a0f9f = _0xaf8112(_0x27ff57, _0x9aab0, _0x45fedf);
      _0x533b2c && function (_0xf57cf7, _0x2c462c) {
        var _0x71acd8 = _0x4fce36,
          _0x33c7ab = _0xf57cf7["getActiveSheet"]();
        if (_0x33c7ab) {
          var _0x5a864d = Array["isArray"](_0x2c462c) && _0x2c462c["length"] ? _0x2c462c : [],
            _0x4b2f23 = Math["max"](_0x5a864d["length"] - 0x1, 0x0);
          _0x33c7ab["getRange"](0x0, 0x0, 0x1, _0x4b2f23 + 0x1)["merge"](), _0x33c7ab["getRange"](0x0, 0x0)["setFontSize"](0x10)["setFontWeight"]("bold")["setHorizontalAlignment"]("center"), _0x33c7ab["getRange"](0x1, 0x0, 0x1, _0x4b2f23 + 0x1)["setFontWeight"]("bold")["setBackgroundColor"]("#eaf3fb"), _0x33c7ab["getRange"](0x0, 0x0, 0x3, _0x4b2f23 + 0x1)["setWrapStrategy"]("wrap"), _0x4b2f23 >= 0x0 && _0x33c7ab["setColumnWidths"](0x0, _0x4b2f23 + 0x1, 0x96), _0x33c7ab["setRowHeight"](0x0, 0x22), _0x33c7ab["setRowHeight"](0x1, 0x1e), _0x33c7ab["setRowHeight"](0x2, 0x1e);
        }
      }(_0x2a0f9f, _0x3692f1), Object(_0x4d76ef["b"])(_0x2a0f9f, _0x148f59);
      var _0x832102 = _0x2a0f9f["getActiveSheet"](),
        _0x4d620e = (_0x3975f7(_0x247ce7), _0x5edfc1["overlayContainer"] || _0x247ce7),
        _0x2bd323 = Array["isArray"](_0x434e32 && _0x434e32["charts"]) ? _0x3636f6(_0x434e32["charts"]) : [],
        _0x865400 = Array["isArray"](_0x434e32 && _0x434e32["images"]) ? _0x3636f6(_0x434e32["images"]) : [],
        _0x13c355 = function () {
          var _0x228c7f = _0x4fce36;
          return _0x2a0f9f["getActiveSheet"]() || _0x832102;
        },
        _0x43fc04 = function () {
          var _0x5de1bd = _0x4fce36,
            _0x2bc0a1 = _0x13c355();
          return _0x2bc0a1 && "function" == typeof _0x2bc0a1["getSheetId"] ? _0x2bc0a1["getSheetId"]() : "";
        },
        _0x1f5947 = function (_0x5867b6) {
          var _0x3d386c = _0x4fce36;
          return _0x5867b6["filter"](function (_0x576d90) {
            var _0x5cbd1a = _0x3d386c;
            return !_0x576d90["sheetId"] || _0x576d90["sheetId"] === _0x43fc04();
          });
        },
        _0x161b39 = function (_0x38efe4) {
          return _0x34d503({
            "anchor": _0x38efe4
          }, _0x13c355(), _0x247ce7, _0x4d620e, _0x3975f7(_0x247ce7), _0x45fedf);
        },
        _0x5d5485 = Object(_0xe716a3["b"])(_0x4d620e, _0x1f5947(_0x2bd323), _0x2299eb, {
          "fields": _0x3692f1,
          "observeContainer": _0x247ce7,
          "editable": !0x0,
          "onSelect": _0x5edfc1["onChartSelect"],
          "onChange": function (_0x1d5ccf) {
            var _0x215546 = _0x4fce36,
              _0x122855 = _0x2bd323["findIndex"](function (_0x3d713e) {
                return _0x3d713e && _0x3d713e["id"] === _0x1d5ccf["id"];
              });
            return _0x122855 >= 0x0 && (_0x2bd323[_0x122855] = _0x3636f6(_0x1d5ccf)), "function" == typeof _0x5edfc1["onChartsChange"] && _0x5edfc1["onChartsChange"](_0x3636f6(_0x2bd323)), _0x1d5ccf;
          },
          "onRemove": function (_0x28151d) {
            var _0x403a63 = _0x4fce36,
              _0x2ef183 = _0x2bd323["findIndex"](function (_0x2f1586) {
                return _0x2f1586 && _0x2f1586["id"] === _0x28151d["id"];
              });
            _0x2ef183 >= 0x0 && _0x2bd323["splice"](_0x2ef183, 0x1), _0x5d5485["update"](_0x1f5947(_0x2bd323), _0x2299eb, _0x3692f1), _0x5d5485["clearSelection"](), "function" == typeof _0x5edfc1["onChartsChange"] && _0x5edfc1["onChartsChange"](_0x3636f6(_0x2bd323)), "function" == typeof _0x5edfc1["onChartSelect"] && _0x5edfc1["onChartSelect"](null);
          },
          "getAnchorRect": _0x161b39
        }),
        _0x1c2217 = _0x11abe4(_0x4d620e, _0x1f5947(_0x865400), {
          "fields": _0x3692f1,
          "observeContainer": _0x247ce7,
          "editable": !0x0,
          "getAnchorRect": _0x161b39,
          "onChange": function (_0xdac557) {
            var _0x1e29b7 = _0x4fce36,
              _0x5ad536 = _0x865400["findIndex"](function (_0x2026fe) {
                return _0x2026fe && _0x2026fe["id"] === _0xdac557["id"];
              });
            return _0x5ad536 >= 0x0 && (_0x865400[_0x5ad536] = _0x3636f6(_0xdac557)), "function" == typeof _0x5edfc1["onImagesChange"] && _0x5edfc1["onImagesChange"](_0x3636f6(_0x865400)), _0xdac557;
          },
          "onRemove": function (_0x42f365) {
            var _0x52700d = _0x4fce36,
              _0x406c5c = _0x865400["findIndex"](function (_0x5863a7) {
                return _0x5863a7 && _0x5863a7["id"] === _0x42f365["id"];
              });
            _0x406c5c >= 0x0 && _0x865400["splice"](_0x406c5c, 0x1), _0x1c2217["update"](_0x1f5947(_0x865400)), "function" == typeof _0x5edfc1["onImagesChange"] && _0x5edfc1["onImagesChange"](_0x3636f6(_0x865400));
          }
        });
      _0x832102 && _0x832102["getRange"](_0x148f59["detailRow"], 0x0)["activate"]();
      var _0x18807b = _0x43fc04(),
        _0x1e858b = "undefined" == typeof MutationObserver ? null : new MutationObserver(function () {
          var _0x489e7e = _0x4fce36,
            _0x230bc5 = _0x43fc04();
          _0x230bc5 !== _0x18807b && (_0x18807b = _0x230bc5, _0x5d5485["update"](_0x1f5947(_0x2bd323), _0x2299eb, _0x3692f1), _0x1c2217["update"](_0x1f5947(_0x865400)), _0x367030(_0x13c355(), _0x247ce7, _0x45fedf, _0x1a86c8));
        });
      _0x1e858b && _0x1e858b["observe"](_0x247ce7, {
        "childList": !0x0,
        "subtree": !0x0
      });
      var _0x5164c6 = function () {
        return _0x367030(_0x13c355(), _0x247ce7, _0x45fedf, _0x1a86c8);
      };
      return _0x5164c6(), "undefined" != typeof window && (window["addEventListener"]("resize", _0x5164c6), "function" == typeof window["requestAnimationFrame"] && window["requestAnimationFrame"](_0x5164c6)), {
        "layoutVersion": 0x2,
        "insertField": function (_0x2ec3d0) {
          var _0x44ddd9 = _0x4fce36,
            _0x7e126f = _0x2a0f9f["getActiveSheet"]();
          if (_0x7e126f) {
            var _0x20fb72 = _0x7e126f["getSelection"](),
              _0x15203a = _0x20fb72 && _0x20fb72["getCurrentCell"](),
              _0x25d7ea = _0x15203a && Number["isInteger"](_0x15203a["actualRow"]) ? _0x15203a["actualRow"] : _0x148f59["detailRow"],
              _0x502521 = Math["max"](_0x25d7ea, _0x148f59["detailRow"]),
              _0x24c85a = _0x15203a && Number["isInteger"](_0x15203a["actualColumn"]) ? _0x15203a["actualColumn"] : 0x0;
            _0x7e126f["getRange"](_0x502521, _0x24c85a)["setValue"]("{{"["concat"](_0x2ec3d0["name"], "}}"))["activate"](), _0x148f59["fields"]["some"](function (_0x5e0550) {
              var _0x18e8d4 = _0x44ddd9;
              return _0x5e0550["field"] === _0x2ec3d0["name"];
            }) || _0x148f59["fields"]["push"]({
              "field": _0x2ec3d0["name"],
              "label": _0x2ec3d0["label"] || _0x2ec3d0["name"],
              "column": _0x24c85a
            }), Object(_0x4d76ef["b"])(_0x2a0f9f, _0x148f59);
          }
        },
        "insertFormula": function (_0x12f96c) {
          var _0x5c1f96 = _0x4fce36,
            _0x4f6566 = _0x2a0f9f["getActiveSheet"]();
          if (_0x4f6566 && _0x12f96c) {
            var _0x1784cb = _0x4f6566["getSelection"](),
              _0x33bd48 = _0x1784cb && _0x1784cb["getCurrentCell"](),
              _0xc8f8d6 = _0x33bd48 && Number["isInteger"](_0x33bd48["actualRow"]) ? _0x33bd48["actualRow"] : _0x148f59["detailRow"],
              _0x353a09 = _0x33bd48 && Number["isInteger"](_0x33bd48["actualColumn"]) ? _0x33bd48["actualColumn"] : 0x0,
              _0x4bd62f = _0x4f6566["getRange"](_0xc8f8d6, _0x353a09);
            "function" == typeof _0x4bd62f["setFormula"] ? _0x4bd62f["setFormula"](_0x12f96c) : _0x4bd62f["setValue"](_0x12f96c), _0x4bd62f["activate"]();
          }
        },
        "applyLayout": function () {
          var _0xcc7bfd = _0x4fce36,
            _0x2b9eb3 = arguments["length"] > 0x0 && void 0x0 !== arguments[0x0] ? arguments[0x0] : {},
            _0x42fa92 = _0x2a0f9f["getActiveSheet"]();
          if (!_0x42fa92) return {
            "cells": 0x0,
            "merges": 0x0,
            "fields": 0x0,
            "error": "工作表未就绪"
          };
          var _0x4a0e05 = null;
          try {
            _0x4a0e05 = Object(_0x316a6e["a"])(_0x2b9eb3);
          } catch (_0x2adfbc) {
            return {
              "cells": 0x0,
              "merges": 0x0,
              "fields": 0x0,
              "error": "buildLayoutCells: "["concat"](_0x2adfbc && _0x2adfbc["message"] ? _0x2adfbc["message"] : _0x2adfbc)
            };
          }
          try {
            var _0x4a7499 = "function" == typeof _0x42fa92["getMaxColumns"] ? Number(_0x42fa92["getMaxColumns"]()) : 0x0,
              _0x23b815 = (Number(_0x4a0e05["lastColumn"]) || 0x0) + 0x1;
            _0x4a7499 > 0x0 && _0x23b815 > _0x4a7499 && "function" == typeof _0x42fa92["setColumnCount"] && _0x42fa92["setColumnCount"](_0x23b815);
            var _0x2f35c6 = "function" == typeof _0x42fa92["getMaxRows"] ? Number(_0x42fa92["getMaxRows"]()) : 0x0,
              _0x35b42c = Object["keys"](_0x4a0e05["cellData"] || {})["reduce"](function (_0x152d11, _0x2b7108) {
                var _0x521479 = _0xcc7bfd;
                return Math["max"](_0x152d11, Number(_0x2b7108) || 0x0);
              }, 0x0) + 0x1;
            _0x2f35c6 > 0x0 && _0x35b42c > _0x2f35c6 && "function" == typeof _0x42fa92["setRowCount"] && _0x42fa92["setRowCount"](_0x35b42c);
          } catch (_0x2fd829) {}
          !function (_0x4b04a4) {
            var _0x3aa629 = _0xcc7bfd;
            if (_0x4b04a4 && "function" == typeof _0x4b04a4["getRange"]) {
              var _0x7d1e71 = 0x12c,
                _0xa1462d = 0x28;
              try {
                if ("function" == typeof _0x4b04a4["getMaxRows"]) {
                  var _0x16dbd4 = Number(_0x4b04a4["getMaxRows"]());
                  Number["isFinite"](_0x16dbd4) && _0x16dbd4 > 0x0 && (_0x7d1e71 = Math["min"](_0x16dbd4, 0x190));
                }
                if ("function" == typeof _0x4b04a4["getMaxColumns"]) {
                  var _0x4b308d = Number(_0x4b04a4["getMaxColumns"]());
                  Number["isFinite"](_0x4b308d) && _0x4b308d > 0x0 && (_0xa1462d = Math["min"](_0x4b308d, 0x28));
                }
              } catch (_0xe490c1) {}
              var _0x1cb2ea = null;
              try {
                _0x1cb2ea = _0x4b04a4["getRange"](0x0, 0x0, _0x7d1e71, _0xa1462d);
              } catch (_0x3de92b) {
                _0x1cb2ea = null;
              }
              var _0x54d8ea = !0x1;
              try {
                _0x1cb2ea && "function" == typeof _0x1cb2ea["clearContent"] && (_0x1cb2ea["clearContent"](), _0x54d8ea = !0x0);
              } catch (_0x592628) {}
              try {
                _0x1cb2ea && "function" == typeof _0x1cb2ea["clear"] && (_0x1cb2ea["clear"](), _0x54d8ea = !0x0);
              } catch (_0x9e6024) {}
              if (!_0x54d8ea) try {
                for (var _0x3ba853 = Math["min"](_0x7d1e71, 0x78), _0x15cc6c = Math["min"](_0xa1462d, 0x1e), _0x388b41 = 0x0; _0x388b41 < _0x3ba853; _0x388b41++) for (var _0x1f5309 = 0x0; _0x1f5309 < _0x15cc6c; _0x1f5309++) {
                  var _0x4559ff = _0x4b04a4["getRange"](_0x388b41, _0x1f5309);
                  _0x4559ff && "function" == typeof _0x4559ff["setValue"] && _0x4559ff["setValue"]("");
                }
              } catch (_0x921224) {}
            }
          }(_0x42fa92);
          var _0x199dd3 = [],
            _0x354658 = "",
            _0x22b5bf = 0x0;
          Object["keys"](_0x4a0e05["cellData"] || {})["forEach"](function (_0x37830a) {
            var _0x1fbd29 = _0xcc7bfd,
              _0x1174a5 = Number(_0x37830a);
            Object["keys"](_0x4a0e05["cellData"][_0x37830a] || {})["forEach"](function (_0x58f164) {
              var _0x2a9ddc = _0x1fbd29,
                _0x571387 = _0x4a0e05["cellData"][_0x37830a][_0x58f164];
              if (_0x571387) {
                var _0x3b6987 = null;
                try {
                  _0x3b6987 = _0x42fa92["getRange"](_0x1174a5, Number(_0x58f164));
                } catch (_0x4d9e4a) {
                  return void (_0x354658 || (_0x354658 = "getRange("["concat"](_0x1174a5, ",")["concat"](_0x58f164, "): ")["concat"](_0x4d9e4a && _0x4d9e4a["message"] ? _0x4d9e4a["message"] : _0x4d9e4a)));
                }
                if (_0x3b6987) {
                  try {
                    if ("string" == typeof _0x571387["f"] && _0x571387["f"]) "function" == typeof _0x3b6987["setFormula"] ? _0x3b6987["setFormula"](_0x571387["f"]) : _0x3b6987["setValue"](_0x571387["f"]);else {
                      if (void 0x0 === _0x571387["v"] || null === _0x571387["v"] || "" === _0x571387["v"]) return;
                      _0x3b6987["setValue"](String(_0x571387["v"]));
                    }
                    _0x22b5bf++;
                  } catch (_0x3bacd7) {
                    return void (_0x354658 || (_0x354658 = "setValue("["concat"](_0x1174a5, ",")["concat"](_0x58f164, "): ")["concat"](_0x3bacd7 && _0x3bacd7["message"] ? _0x3bacd7["message"] : _0x3bacd7)));
                  }
                  _0x571387["bold"] && _0x8da2d3(_0x3b6987, "setFontWeight", "bold", _0x199dd3), void 0x0 !== _0x571387["fontSize"] && _0x8da2d3(_0x3b6987, "setFontSize", Number(_0x571387["fontSize"]), _0x199dd3), _0x571387["fontColor"] && (_0x8da2d3(_0x3b6987, "setFontColor", _0x571387["fontColor"], _0x199dd3) || _0x8da2d3(_0x3b6987, "setForegroundColor", _0x571387["fontColor"], _0x199dd3));
                  var _0x5d0d62 = _0x571387["backgroundColor"] || (_0x571387["header"] ? "#EAF3FB" : "");
                  _0x5d0d62 && _0x8da2d3(_0x3b6987, "setBackgroundColor", _0x5d0d62, _0x199dd3), _0x571387["italic"] && _0x8da2d3(_0x3b6987, "setFontStyle", "italic", _0x199dd3);
                  var _0x46f5f6 = void 0x0 !== _0x571387["align"] ? 0x2 === _0x571387["align"] ? "center" : 0x3 === _0x571387["align"] ? "right" : "left" : _0x571387["header"] ? "center" : "";
                  _0x46f5f6 && _0x8da2d3(_0x3b6987, "setHorizontalAlignment", _0x46f5f6, _0x199dd3);
                  var _0x39568c = _0x571387["numberFormat"] || (_0x571387["numeric"] ? "0.00" : "");
                  _0x39568c && (_0x8da2d3(_0x3b6987, "setNumberFormat", _0x39568c, _0x199dd3) || _0x8da2d3(_0x3b6987, "setNumberFormatString", _0x39568c, _0x199dd3));
                }
              }
            });
          });
          var _0x738b6a = 0x0;
          if ((_0x4a0e05["mergeData"] || [])["forEach"](function (_0x2b010d) {
            var _0x463b60 = _0xcc7bfd;
            try {
              var _0x424abc = _0x42fa92["getRange"](_0x2b010d["startRow"], _0x2b010d["startColumn"], _0x2b010d["endRow"] - _0x2b010d["startRow"] + 0x1, _0x2b010d["endColumn"] - _0x2b010d["startColumn"] + 0x1);
              if (_0x424abc && "function" == typeof _0x424abc["merge"]) {
                try {
                  _0x424abc["merge"]({
                    "isForceMerge": !0x0
                  });
                } catch (_0x5b6d5a) {
                  _0x424abc["merge"]();
                }
                _0x738b6a++;
              }
            } catch (_0x222591) {}
          }), _0x4a0e05["borderInfo"] && "function" == typeof _0x42fa92["getRange"]) try {
            var _0x2cea69 = _0x42fa92["getRange"](_0x4a0e05["borderInfo"]["startRow"], _0x4a0e05["borderInfo"]["startColumn"], _0x4a0e05["borderInfo"]["endRow"] - _0x4a0e05["borderInfo"]["startRow"] + 0x1, _0x4a0e05["borderInfo"]["endColumn"] - _0x4a0e05["borderInfo"]["startColumn"] + 0x1);
            _0x2cea69 && "function" == typeof _0x2cea69["setBorder"] && _0x2cea69["setBorder"]("thin", "solid", "#d9d9d9");
          } catch (_0x5d8d9c) {}
          (_0x4a0e05["columnWidths"] || [])["forEach"](function (_0x5db631, _0x3437d0) {
            var _0x11a908 = _0xcc7bfd;
            if ("function" == typeof _0x42fa92["setColumnWidth"]) try {
              _0x42fa92["setColumnWidth"](_0x3437d0, Math["min"](Math["max"](Math["round"](Number(_0x5db631) || 0x64), 0x28), 0x258));
            } catch (_0x5b6d9c) {}
          }), _0x1a86c8 = Number(_0x4a0e05["lastColumn"]) + 0x1;
          try {
            _0x367030(_0x42fa92, _0x247ce7, _0x45fedf, _0x1a86c8);
          } catch (_0x5860d5) {}
          _0x148f59["detailRow"] = _0x4a0e05["detailRow"], _0x148f59["fields"] = (_0x4a0e05["fields"] || [])["map"](function (_0x30360e) {
            return Object(_0x20406f["a"])({}, _0x30360e);
          });
          try {
            Object(_0x4d76ef["b"])(_0x2a0f9f, _0x148f59);
          } catch (_0xea145) {}
          return {
            "cells": _0x22b5bf,
            "merges": _0x738b6a,
            "fields": _0x148f59["fields"]["length"],
            "layout": _0x4a0e05["layout"],
            "detailRow": _0x4a0e05["detailRow"],
            "error": _0x354658 || (_0x22b5bf ? "" : _0x199dd3[0x0] || "")
          };
        },
        "applyAICells": function () {
          var _0x5b4e4b = _0x4fce36,
            _0x371034 = arguments["length"] > 0x0 && void 0x0 !== arguments[0x0] ? arguments[0x0] : {},
            _0x3e8f74 = _0x2a0f9f["getActiveSheet"]();
          if (!_0x3e8f74) return {
            "cells": 0x0,
            "fields": 0x0
          };
          var _0x20e5dc = Array["isArray"](_0x371034["cells"]) ? _0x371034["cells"] : [],
            _0x4bbd87 = 0x0,
            _0x283c12 = 0x0;
          _0x20e5dc["forEach"](function (_0x2db70f) {
            var _0x1dfb1a = _0x5b4e4b;
            if (_0x2db70f && "object" === Object(_0x47be96["a"])(_0x2db70f)) {
              var _0x4c63b1 = _0x1e22c8(_0x2db70f["cell"]);
              if (_0x4c63b1) {
                var _0x17d2e2 = _0x3e8f74["getRange"](_0x4c63b1["row"], _0x4c63b1["column"]);
                if (_0x17d2e2) {
                  var _0x5dde22 = "string" == typeof _0x2db70f["formula"] ? _0x2db70f["formula"]["trim"]() : "";
                  if (_0x5dde22) "function" == typeof _0x17d2e2["setFormula"] ? _0x17d2e2["setFormula"](_0x5dde22) : _0x17d2e2["setValue"](_0x5dde22);else {
                    if (void 0x0 === _0x2db70f["value"] || null === _0x2db70f["value"]) return;
                    var _0x3e97cd = String(_0x2db70f["value"]);
                    _0x17d2e2["setValue"](_0x3e97cd), (_0x3e97cd["match"](/\{\{[^{}]+\}\}/g) || [])["forEach"](function (_0x356ad0) {
                      var _0x971738 = _0x1dfb1a,
                        _0x5b5374 = _0x356ad0["replace"](/[{}]/g, "")["trim"](),
                        _0x28002f = _0x3692f1["find"](function (_0x17cc3c) {
                          var _0xaac2a6 = _0x971738;
                          return _0x17cc3c && _0x17cc3c["name"] === _0x5b5374;
                        });
                      _0x28002f && !_0x148f59["fields"]["some"](function (_0x4e717b) {
                        var _0xac14c2 = _0x971738;
                        return _0x4e717b["field"] === _0x5b5374;
                      }) && (_0x148f59["fields"]["push"]({
                        "field": _0x5b5374,
                        "label": _0x28002f["label"] || _0x5b5374,
                        "column": _0x4c63b1["column"]
                      }), _0x283c12++);
                    });
                  }
                  _0x4bbd87++;
                }
              }
            }
          });
          var _0x5cb278 = _0x371034["columnWidths"] && "object" === Object(_0x47be96["a"])(_0x371034["columnWidths"]) ? _0x371034["columnWidths"] : {};
          return Object["keys"](_0x5cb278)["forEach"](function (_0xecbba) {
            var _0x3a1e27 = _0x5b4e4b,
              _0x46e22a = _0x24f24d(_0xecbba),
              _0x1aedb9 = Number(_0x5cb278[_0xecbba]);
            _0x46e22a < 0x0 || !Number["isFinite"](_0x1aedb9) || "function" == typeof _0x3e8f74["setColumnWidth"] && _0x3e8f74["setColumnWidth"](_0x46e22a, Math["min"](Math["max"](Math["round"](_0x1aedb9), 0x28), 0x258));
          }), (Array["isArray"](_0x371034["merges"]) ? _0x371034["merges"] : [])["forEach"](function (_0x1db262) {
            var _0x503c4f = _0x5b4e4b,
              _0x54f1c7 = function (_0x2c98cc) {
                var _0x2b0ed3 = a43_0x3962;
                if ("string" != typeof _0x2c98cc || -0x1 === _0x2c98cc["indexOf"](":")) return null;
                var _0x4e1d19 = _0x2c98cc["split"](":");
                if (0x2 !== _0x4e1d19["length"]) return null;
                var _0x317e5e = _0x1e22c8(_0x4e1d19[0x0]),
                  _0xa9b166 = _0x1e22c8(_0x4e1d19[0x1]);
                return _0x317e5e && _0xa9b166 ? {
                  "startRow": Math["min"](_0x317e5e["row"], _0xa9b166["row"]),
                  "startColumn": Math["min"](_0x317e5e["column"], _0xa9b166["column"]),
                  "endRow": Math["max"](_0x317e5e["row"], _0xa9b166["row"]),
                  "endColumn": Math["max"](_0x317e5e["column"], _0xa9b166["column"])
                } : null;
              }(_0x1db262);
            if (_0x54f1c7) {
              var _0x1a6477 = _0x3e8f74["getRange"](_0x54f1c7["startRow"], _0x54f1c7["startColumn"], _0x54f1c7["endRow"] - _0x54f1c7["startRow"] + 0x1, _0x54f1c7["endColumn"] - _0x54f1c7["startColumn"] + 0x1);
              if (_0x1a6477 && "function" == typeof _0x1a6477["merge"]) try {
                _0x1a6477["merge"]();
              } catch (_0x4439d7) {}
            }
          }), (_0x4bbd87 > 0x0 || _0x283c12 > 0x0) && Object(_0x4d76ef["b"])(_0x2a0f9f, _0x148f59), {
            "cells": _0x4bbd87,
            "fields": _0x283c12
          };
        },
        "freezeRows": function () {
          var _0x2ffdbf = _0x4fce36,
            _0x54079c = _0x2a0f9f["getActiveSheet"](),
            _0x2d19ce = _0x1e5353(_0x54079c);
          return !(!_0x54079c || !_0x2d19ce || "function" != typeof _0x54079c["setFrozenRows"]) && (_0x54079c["setFrozenRows"](Math["max"](Number(_0x2d19ce["endRow"]) + 0x1, 0x1)), !0x0);
        },
        "freezeColumns": function () {
          var _0x5ec76f = _0x4fce36,
            _0x263245 = _0x2a0f9f["getActiveSheet"](),
            _0x48054a = _0x1e5353(_0x263245);
          return !(!_0x263245 || !_0x48054a || "function" != typeof _0x263245["setFrozenColumns"]) && (_0x263245["setFrozenColumns"](Math["max"](Number(_0x48054a["endColumn"]) + 0x1, 0x1)), !0x0);
        },
        "cancelFreeze": function () {
          var _0x3afcd6 = _0x4fce36,
            _0x409cb7 = _0x2a0f9f["getActiveSheet"]();
          return !(!_0x409cb7 || "function" != typeof _0x409cb7["cancelFreeze"]) && (_0x409cb7["cancelFreeze"](), !0x0);
        },
        "insertChart": function () {
          var _0x8694e1 = _0x4fce36,
            _0x3b9143 = arguments["length"] > 0x0 && void 0x0 !== arguments[0x0] ? arguments[0x0] : {},
            _0xfd3a29 = _0x2a0f9f["getActiveSheet"](),
            _0x574b1b = _0x1e5353(_0xfd3a29),
            _0x430d33 = {
              "row": _0x574b1b && Number["isFinite"](Number(_0x574b1b["startRow"])) ? _0x574b1b["startRow"] : 0x4,
              "column": _0x574b1b && Number["isFinite"](Number(_0x574b1b["startColumn"])) ? _0x574b1b["startColumn"] : 0x0,
              "rowSpan": Math["max"](_0x574b1b ? Number(_0x574b1b["endRow"]) - Number(_0x574b1b["startRow"]) + 0x1 : 0xa, 0x8),
              "columnSpan": Math["max"](_0x574b1b ? Number(_0x574b1b["endColumn"]) - Number(_0x574b1b["startColumn"]) + 0x1 : 0x5, 0x5)
            },
            _0x213fef = Object(_0x20406f["a"])(Object(_0x20406f["a"])({}, _0x430d33), _0x3b9143["anchor"] || {}),
            _0x333648 = _0x34d503({
              "anchor": _0x213fef
            }, _0xfd3a29, _0x247ce7, _0x4d620e, _0x3975f7(_0x247ce7), _0x45fedf),
            _0xab3db9 = {
              "id": _0x3b9143["id"] || "chart-"["concat"](Date["now"](), "-")["concat"](_0x2bd323["length"]),
              "sheetId": _0xfd3a29 && "function" == typeof _0xfd3a29["getSheetId"] ? _0xfd3a29["getSheetId"]() : "",
              "type": _0x3b9143["type"] || "line",
              "title": _0x3b9143["title"] || "报表图表",
              "categoryField": _0x3b9143["categoryField"] || "recordTime",
              "valueFields": Array["isArray"](_0x3b9143["valueFields"]) ? _0x3b9143["valueFields"] : [],
              "anchor": Object(_0x20406f["a"])(Object(_0x20406f["a"])({}, _0x213fef), {}, {
                "freeform": !0x0,
                "left": _0x333648["left"],
                "top": _0x333648["top"],
                "width": _0x333648["width"],
                "height": _0x333648["height"]
              })
            };
          return _0x2bd323["push"](_0xab3db9), _0x5d5485["update"](_0x1f5947(_0x2bd323), _0x2299eb, _0x3692f1), "function" == typeof _0x5edfc1["onChartsChange"] && _0x5edfc1["onChartsChange"](_0x3636f6(_0x2bd323)), _0x3636f6(_0xab3db9);
        },
        "updateChart": function (_0x5b154e) {
          var _0x19cab0 = _0x4fce36,
            _0x250da5 = arguments["length"] > 0x1 && void 0x0 !== arguments[0x1] ? arguments[0x1] : {},
            _0x11927e = _0x2bd323["findIndex"](function (_0x489639) {
              return _0x489639 && _0x489639["id"] === _0x5b154e;
            });
          return _0x11927e < 0x0 ? null : (_0x2bd323[_0x11927e] = Object(_0x20406f["a"])(Object(_0x20406f["a"])(Object(_0x20406f["a"])({}, _0x2bd323[_0x11927e]), _0x3636f6(_0x250da5)), {}, {
            "id": _0x5b154e,
            "anchor": Object(_0x20406f["a"])(Object(_0x20406f["a"])({}, _0x2bd323[_0x11927e]["anchor"]), _0x250da5["anchor"] || {})
          }), _0x5d5485["update"](_0x1f5947(_0x2bd323), _0x2299eb, _0x3692f1), _0x5d5485["select"](_0x5b154e), "function" == typeof _0x5edfc1["onChartsChange"] && _0x5edfc1["onChartsChange"](_0x3636f6(_0x2bd323)), _0x3636f6(_0x2bd323[_0x11927e]));
        },
        "getCharts": function () {
          return _0x3636f6(_0x2bd323);
        },
        "insertImage": function (_0x2a86d6) {
          var _0x350447 = _0x4fce36,
            _0x11bc19 = arguments["length"] > 0x1 && void 0x0 !== arguments[0x1] ? arguments[0x1] : "图片";
          if (!_0x2a86d6) return null;
          var _0x533a66 = _0x2a0f9f["getActiveSheet"](),
            _0x1854ab = _0x1e5353(_0x533a66),
            _0xfb4bb5 = {
              "row": _0x1854ab && Number["isFinite"](Number(_0x1854ab["startRow"])) ? _0x1854ab["startRow"] : 0x4,
              "column": _0x1854ab && Number["isFinite"](Number(_0x1854ab["startColumn"])) ? _0x1854ab["startColumn"] : 0x0,
              "rowSpan": 0x6,
              "columnSpan": 0x4
            },
            _0x12534d = _0x34d503({
              "anchor": _0xfb4bb5
            }, _0x533a66, _0x247ce7, _0x4d620e, _0x3975f7(_0x247ce7), _0x45fedf),
            _0x2d2f49 = function (_0x2e7b17, _0x2ee3ff) {
              var _0x4e7dc2 = _0x350447,
                _0xf0d5f2 = {
                  "id": "image-"["concat"](Date["now"](), "-")["concat"](_0x865400["length"]),
                  "name": _0x11bc19,
                  "dataUrl": _0x2a86d6,
                  "sheetId": _0x533a66 && "function" == typeof _0x533a66["getSheetId"] ? _0x533a66["getSheetId"]() : (_0x45fedf["sheetOrder"] || [])[0x0],
                  "anchor": Object(_0x20406f["a"])(Object(_0x20406f["a"])({}, _0xfb4bb5), {}, {
                    "freeform": !0x0,
                    "left": _0x12534d["left"],
                    "top": _0x12534d["top"],
                    "width": _0x2e7b17,
                    "height": _0x2ee3ff
                  })
                };
              return _0x865400["push"](_0xf0d5f2), _0x1c2217["update"](_0x1f5947(_0x865400)), "function" == typeof _0x5edfc1["onImagesChange"] && _0x5edfc1["onImagesChange"](_0x3636f6(_0x865400)), _0x3636f6(_0xf0d5f2);
            },
            _0x20bc80 = new window["Image"]();
          return _0x20bc80["onload"] = function () {
            var _0x5e6fdd = _0x350447,
              _0x583d5d = Number(_0x20bc80["naturalWidth"]) || 0x0,
              _0x288880 = Number(_0x20bc80["naturalHeight"]) || 0x0,
              _0x4d8367 = Math["max"](_0x12534d["width"], 0x50),
              _0x26b1e8 = _0x583d5d > 0x0 && _0x288880 > 0x0 ? Math["max"](Math["round"](_0x4d8367 * _0x288880 / _0x583d5d), 0x50) : Math["max"](_0x12534d["height"], 0x50);
            _0x2d2f49(_0x4d8367, _0x26b1e8);
          }, _0x20bc80["onerror"] = function () {
            var _0x38f435 = _0x350447;
            return _0x2d2f49(Math["max"](_0x12534d["width"], 0x50), Math["max"](_0x12534d["height"], 0x50));
          }, _0x20bc80["src"] = _0x2a86d6, null;
        },
        "selectChart": function (_0xc4778f) {
          var _0x58d4b8 = _0x4fce36;
          _0x5d5485["select"](_0xc4778f);
        },
        "clearChartSelection": function () {
          var _0x275917 = _0x4fce36;
          _0x5d5485["clearSelection"]();
        },
        "setFields": function (_0x1a831b) {
          var _0x253ee2 = _0x4fce36;
          _0x3692f1 = Array["isArray"](_0x1a831b) ? _0x1a831b : [], Object(_0x4d76ef["b"])(_0x2a0f9f, _0x148f59), _0x5d5485["update"](_0x1f5947(_0x2bd323), _0x2299eb, _0x3692f1), _0x1c2217["resize"]();
        },
        "updatePreviewRows": function (_0x29edaf) {
          var _0x111ace = _0x4fce36;
          _0x2299eb = Array["isArray"](_0x29edaf) ? _0x29edaf : [], _0x5d5485["update"](_0x1f5947(_0x2bd323), _0x2299eb, _0x3692f1);
        },
        "save": function () {
          var _0x18c572 = _0x4fce36,
            _0x44b3c3 = arguments;
          return Object(_0x1f05a5["a"])(Object(_0x4a3e79["a"])()["mark"](function _0x374d42() {
            var _0x238d9e, _0x31fb9e, _0x55845a;
            return Object(_0x4a3e79["a"])()["wrap"](function (_0x2b0de1) {
              var _0x52d3f3 = a43_0x3962;
              for (;;) switch (_0x2b0de1["prev"] = _0x2b0de1["next"]) {
                case 0x0:
                  return _0x238d9e = _0x44b3c3["length"] > 0x0 && void 0x0 !== _0x44b3c3[0x0] ? _0x44b3c3[0x0] : {}, _0x2b0de1["next"] = 0x3, _0x224352(_0x9aab0, _0x2a0f9f, _0x29ef84);
                case 0x3:
                  return _0x2b0de1["next"] = 0x5, _0x5ea2cf(_0x9aab0, _0x29ef84);
                case 0x5:
                  return _0x31fb9e = _0x2a0f9f["save"](), _0x238d9e["title"] && (_0x31fb9e["name"] = _0x238d9e["title"]), Object(_0x4d76ef["a"])(_0x31fb9e, _0x148f59), Object(_0x1cdd18["c"])(_0x31fb9e, Object(_0x1cdd18["a"])(_0x2299eb, _0x148f59["detailRow"], {
                    "identityFields": [(_0x238d9e["datasetOptions"] || {})["externalDataColumn"]]
                  })), _0x55845a = Object(_0x5573c8["j"])(_0x31fb9e, _0x434e32, Object(_0x20406f["a"])(Object(_0x20406f["a"])({}, _0x148f59), {}, {
                    "dataset": _0x238d9e["dataset"] || _0x148f59["dataset"],
                    "fields": _0x148f59["fields"]
                  })), _0x2b0de1["abrupt"]("return", {
                    "version": 0x3,
                    "editor": "univer",
                    "dataset": _0x238d9e["dataset"] || _0x434e32["dataset"] || "history",
                    "datasetOptions": _0x238d9e["datasetOptions"] || _0x434e32["datasetOptions"] || {
                      "range": "last24h"
                    },
                    "parameters": _0x238d9e["parameters"] || _0x434e32["parameters"] || [],
                    "print": _0x238d9e["print"] || _0x434e32["print"] || {},
                    "runtime": _0x238d9e["runtime"] || _0x434e32["runtime"] || {},
                    "bindings": _0x55845a,
                    "charts": _0x3636f6(_0x2bd323),
                    "images": _0x3636f6(_0x865400),
                    "workbook": _0x31fb9e
                  });
                case 0xb:
                case "end":
                  return _0x2b0de1["stop"]();
              }
            }, _0x374d42);
          }))();
        },
        "destroy": function () {
          var _0x12ec17 = _0x4fce36;
          "undefined" != typeof window && window["removeEventListener"]("resize", _0x5164c6), _0x1e858b && _0x1e858b["disconnect"](), _0x5d5485["destroy"](), _0x1c2217["destroy"]();
          var _0x471dcf = _0x2a0f9f["getId"]();
          _0x471dcf && _0x9aab0["disposeUnit"](_0x471dcf), _0x27ff57["dispose"]();
        },
        "getWorkbook": function () {
          return _0x2a0f9f;
        },
        "getColumnName": function (_0x4040d2) {
          return function (_0x352116) {
            var _0x49b294 = a43_0x3962;
            for (var _0x55b997 = "", _0x445104 = _0x352116 + 0x1; _0x445104 > 0x0;) {
              var _0x31e623 = (_0x445104 - 0x1) % 0x1a;
              _0x55b997 = String["fromCharCode"](0x41 + _0x31e623) + _0x55b997, _0x445104 = Math["floor"]((_0x445104 - 0x1) / 0x1a);
            }
            return _0x55b997;
          }(_0x4040d2);
        }
      };
    }
    function _0x2832e2(_0x55bb72, _0x5117e9, _0x5ef40b) {
      var _0x58ec99 = _0x138aa4;
      return _0x382594["apply"](this, arguments);
    }
    function _0x382594() {
      var _0x523632 = _0x138aa4;
      return _0x382594 = Object(_0x1f05a5["a"])(Object(_0x4a3e79["a"])()["mark"](function _0x25dd4f(_0x202f95, _0x566b7b, _0x27489c) {
        var _0x4fdd23 = _0x523632,
          _0x23e683,
          _0x977c89,
          _0x298d8b,
          _0x23e265,
          _0x41403b,
          _0x4afed2,
          _0x13a564,
          _0x48a576,
          _0x41a38f,
          _0x4bd9d2,
          _0x2e86c0,
          _0x50deb4,
          _0xbfde2f,
          _0x434368,
          _0x27c1eb,
          _0x2e59fe,
          _0xfefef3,
          _0x211c84,
          _0x49ac73,
          _0x56ebff,
          _0x1c3441,
          _0x3b60f0,
          _0x3e3930,
          _0x33e594,
          _0x5b7ede,
          _0x569615,
          _0x3e2fea,
          _0x301d11,
          _0x3a17f3 = arguments;
        return Object(_0x4a3e79["a"])()["wrap"](function (_0x56b74d) {
          var _0x458f27 = _0x4fdd23;
          for (;;) switch (_0x56b74d["prev"] = _0x56b74d["next"]) {
            case 0x0:
              if (_0x23e683 = _0x3a17f3["length"] > 0x3 && void 0x0 !== _0x3a17f3[0x3] ? _0x3a17f3[0x3] : {}, _0x977c89 = Object(_0x5573c8["c"])(_0x566b7b, _0x27489c)) {
                _0x56b74d["next"] = 0x4;
                break;
              }
              throw new Error("Univer workbook snapshot is empty.");
            case 0x4:
              return _0x298d8b = Boolean(_0x23e683["editable"]), _0x23e265 = _0x3af7d1(_0x23e683["onWarn"]), _0x41403b = _0x4bf519(_0x202f95, !_0x298d8b), _0x4afed2 = _0x41403b["univer"], _0x13a564 = _0x41403b["univerAPI"], _0x48a576 = null, _0x41a38f = null, _0x4bd9d2 = null, _0x2e86c0 = null, _0x56b74d["prev"] = 0xb, _0x48a576 = _0xaf8112(_0x4afed2, _0x13a564, _0x977c89), _0x50deb4 = Object(_0x5573c8["f"])(_0x566b7b, _0x27489c), _0xbfde2f = _0x48a576["getActiveSheet"](), _0x434368 = _0x23e683["overlayContainer"] || _0x202f95, _0x27c1eb = function (_0x1550d4) {
                var _0x5a504b = _0x458f27,
                  _0x506886 = Object(_0x5573c8["e"])(_0x566b7b, _0x1550d4, _0x27489c, _0x977c89);
                if (!_0x506886) return _0x1550d4;
                var _0x5e14f8 = _0x977c89["sheets"][_0x506886["sheetId"]];
                return Object(_0x20406f["a"])(Object(_0x20406f["a"])({}, _0x1550d4), {}, {
                  "sheetId": _0x506886["sheetId"],
                  "anchor": Object(_0x20406f["a"])(Object(_0x20406f["a"])({}, _0x1550d4["anchor"]), {}, {
                    "freeform": !0x0,
                    "left": _0x506886["left"] + Number(_0x5e14f8["rowHeader"] && _0x5e14f8["rowHeader"]["width"] || 0x2e),
                    "top": _0x506886["top"] + Number(_0x5e14f8["columnHeader"] && _0x5e14f8["columnHeader"]["height"] || 0x14),
                    "row": _0x506886["row"],
                    "column": _0x506886["column"],
                    "width": _0x506886["width"],
                    "height": _0x506886["height"]
                  })
                });
              }, _0x2e59fe = (Array["isArray"](_0x566b7b["charts"]) ? _0x3636f6(_0x566b7b["charts"]) : [])["map"](_0x27c1eb), _0xfefef3 = (Array["isArray"](_0x566b7b["images"]) ? _0x3636f6(_0x566b7b["images"]) : [])["map"](_0x27c1eb), _0x211c84 = function () {
                var _0x10a12f = _0x458f27;
                return _0x48a576["getActiveSheet"]() || _0xbfde2f;
              }, _0x49ac73 = function () {
                var _0x3fac5b = _0x458f27,
                  _0x5e76ad = _0x211c84();
                return _0x5e76ad && "function" == typeof _0x5e76ad["getSheetId"] ? _0x5e76ad["getSheetId"]() : "";
              }, _0x56ebff = function (_0x3e79e3) {
                var _0x464910 = _0x458f27;
                return _0x3e79e3["filter"](function (_0x54608c) {
                  var _0x13ada1 = _0x464910;
                  return !_0x54608c["sheetId"] || _0x54608c["sheetId"] === _0x49ac73();
                });
              }, _0x1c3441 = function (_0x48f05e) {
                return _0x34d503({
                  "anchor": _0x48f05e
                }, _0x211c84(), _0x202f95, _0x434368, _0x3975f7(_0x202f95), _0x977c89);
              }, _0x3b60f0 = function (_0x54d245) {
                var _0x7473d7 = _0x458f27,
                  _0x545db9 = _0x53152b(_0x211c84()),
                  _0x193bf5 = _0x33e5a7(_0x434368, _0x3975f7(_0x202f95));
                return {
                  "left": _0x54d245["left"] - _0x545db9["x"] + _0x193bf5["left"],
                  "top": _0x54d245["top"] - _0x545db9["y"] + _0x193bf5["top"],
                  "width": _0x54d245["width"],
                  "height": _0x54d245["height"]
                };
              }, _0x41a38f = Object(_0xe716a3["b"])(_0x434368, _0x56ebff(_0x2e59fe), _0x27489c, {
                "fields": _0x566b7b["bindings"] && _0x566b7b["bindings"]["fields"] || [],
                "observeContainer": _0x202f95,
                "getAnchorRect": _0x1c3441,
                "getFreeformRect": _0x3b60f0
              }), _0x4bd9d2 = _0x11abe4(_0x434368, _0x56ebff(_0xfefef3), {
                "observeContainer": _0x202f95,
                "getAnchorRect": _0x1c3441,
                "getFreeformRect": _0x3b60f0
              }), _0x3e3930 = _0x49ac73(), (_0x2e86c0 = "undefined" == typeof MutationObserver ? null : new MutationObserver(function () {
                var _0xb27f7c = _0x458f27,
                  _0x549663 = _0x49ac73();
                _0x549663 !== _0x3e3930 && (_0x3e3930 = _0x549663, _0x41a38f["update"](_0x56ebff(_0x2e59fe), _0x27489c, _0x566b7b["bindings"] && _0x566b7b["bindings"]["fields"] || []), _0x4bd9d2["update"](_0x56ebff(_0xfefef3)));
              })) && _0x2e86c0["observe"](_0x202f95, {
                "childList": !0x0,
                "subtree": !0x0
              }), _0x50deb4["length"] && _0x50deb4["forEach"](function (_0xd329bf) {
                var _0x1ef957 = _0x458f27,
                  _0x316458 = "function" == typeof _0x48a576["getSheetBySheetId"] ? _0x48a576["getSheetBySheetId"](_0xd329bf["sheetId"]) : _0xbfde2f;
                _0x316458 && _0x316458["getRange"](_0xd329bf["row"], _0xd329bf["column"])["setValue"](_0xd329bf["cellData"]);
              }), _0x56b74d["next"] = 0x20, _0x224352(_0x13a564, _0x48a576, _0x23e265);
            case 0x20:
              return _0x56b74d["next"] = 0x22, _0x5ea2cf(_0x13a564, _0x23e265);
            case 0x22:
              if ("function" == typeof _0x48a576["setEditable"] && _0x48a576["setEditable"](_0x298d8b), !(_0x33e594 = "function" == typeof _0x48a576["getWorkbookPermission"] ? _0x48a576["getWorkbookPermission"]() : null) || !_0x298d8b || "function" != typeof _0x33e594["setEditable"]) {
                _0x56b74d["next"] = 0x2f;
                break;
              }
              return _0x56b74d["prev"] = 0x25, _0x56b74d["next"] = 0x28, _0x33e594["setEditable"]();
            case 0x28:
              _0x56b74d["next"] = 0x2d;
              break;
            case 0x2a:
              _0x56b74d["prev"] = 0x2a, _0x56b74d["t0"] = _0x56b74d["catch"](0x25), _0x23e265("[Univer] failed to enable runtime layout editing:", _0x56b74d["t0"]);
            case 0x2d:
              _0x56b74d["next"] = 0x38;
              break;
            case 0x2f:
              if (!_0x33e594 || "function" != typeof _0x33e594["setReadOnly"]) {
                _0x56b74d["next"] = 0x38;
                break;
              }
              return _0x56b74d["prev"] = 0x30, _0x56b74d["next"] = 0x33, _0x33e594["setReadOnly"]();
            case 0x33:
              _0x56b74d["next"] = 0x38;
              break;
            case 0x35:
              _0x56b74d["prev"] = 0x35, _0x56b74d["t1"] = _0x56b74d["catch"](0x30), _0x23e265("[Univer] failed to apply viewer permission:", _0x56b74d["t1"]);
            case 0x38:
              return _0x5b7ede = !0x1, _0x569615 = null, _0x3e2fea = function () {
                var _0x48cdec = _0x458f27;
                _0x5b7ede || (_0x41a38f["resize"](), _0x4bd9d2["resize"]());
              }, "undefined" != typeof window && (window["addEventListener"]("resize", _0x3e2fea), "function" == typeof window["requestAnimationFrame"] && (_0x569615 = window["requestAnimationFrame"](_0x3e2fea))), _0x56b74d["abrupt"]("return", {
                "getWorkbook": function () {
                  return _0x48a576;
                },
                "getChartImages": function () {
                  var _0x3150b6 = _0x458f27;
                  return _0x41a38f["getImages"]();
                },
                "getImages": function () {
                  return _0x3636f6(_0xfefef3);
                },
                "destroy": function () {
                  var _0x5dd41b = _0x458f27;
                  if (!_0x5b7ede) {
                    _0x5b7ede = !0x0, null !== _0x569615 && window["cancelAnimationFrame"](_0x569615), "undefined" != typeof window && window["removeEventListener"]("resize", _0x3e2fea), _0x2e86c0 && _0x2e86c0["disconnect"](), _0x41a38f["destroy"](), _0x4bd9d2["destroy"]();
                    var _0x57f31d = _0x48a576["getId"]();
                    _0x57f31d && _0x13a564["disposeUnit"](_0x57f31d), _0x4afed2["dispose"]();
                  }
                }
              });
            case 0x3f:
              throw _0x56b74d["prev"] = 0x3f, _0x56b74d["t2"] = _0x56b74d["catch"](0xb), _0x41a38f && _0x41a38f["destroy"](), _0x4bd9d2 && _0x4bd9d2["destroy"](), _0x2e86c0 && _0x2e86c0["disconnect"](), _0x48a576 && "function" == typeof _0x48a576["getId"] && (_0x301d11 = _0x48a576["getId"]()) && _0x13a564["disposeUnit"](_0x301d11), _0x4afed2["dispose"](), _0x56b74d["t2"];
            case 0x47:
            case "end":
              return _0x56b74d["stop"]();
          }
        }, _0x25dd4f, null, [[0xb, 0x3f], [0x25, 0x2a], [0x30, 0x35]]);
      })), _0x382594["apply"](this, arguments);
    }
    _0x2980c2["default"] = {
      "createReportEditor": _0x4c2a5a,
      "createReportPreview": _0x2832e2
    };
  }
}]);