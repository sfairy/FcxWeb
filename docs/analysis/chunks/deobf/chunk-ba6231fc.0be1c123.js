(window.webpackJsonp = window.webpackJsonp || []).push([["chunk-ba6231fc"], {
  "03400": function (arg_1, arg_2, arg_3) {
    'use strict';

    arg_3.d(arg_2, "b", function () {
      return v_10;
    }), arg_3.d(arg_2, "a", function () {
      return v_11;
    });
    var v_4 = arg_3("5530"),
      v_5 = (arg_3("cb29"), arg_3("fb6a"), arg_3("b0c0"), arg_3("b64b"), arg_3("d3b7"), arg_3("07ac"), arg_3("ac1f"), arg_3("25f0"), arg_3("5319"), arg_3("0643"), arg_3("76d6"), arg_3("4e3e"), arg_3("159b"), arg_3("21a6")),
      v_6 = arg_3.n(v_5),
      v_7 = arg_3("e8ae"),
      v_8 = {
        fontSize: 10,
        fontColor: "#000000",
        vertical: "middle",
        horizontal: "left",
        wrapText: !1,
        textRotation: 0,
        sheetRowHeight: 19,
        sheetColWidth: 73
      },
      v_9 = Object(v_4.a)({}, v_8),
      v_10 = function (arg_37, arg_38) {
        var v_39 = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
        v_9 = Object(v_4.a)(Object(v_4.a)({}, v_8), v_39);
        var v_40 = new v_7.Workbook();
        return "[object Object]" === Object.prototype.toString.call(arg_37) && (arg_37 = [arg_37]), arg_37.forEach(function (arg_45) {
          var v_46, v_47, v_48, v_49, v_50, v_51, v_52, v_53, v_54;
          if (0 === arg_45.data.length) return !0;
          var v_55 = v_40.addWorksheet(arg_45.name, {
            properties: {
              defaultColWidth: (null !== (v_46 = arg_45.defaultColWidth) && void 0 !== v_46 ? v_46 : v_9.sheetColWidth - 5) / 8,
              defaultRowHeight: 0.75 * (null !== (v_47 = arg_45.defaultRowHeight) && void 0 !== v_47 ? v_47 : v_9.sheetRowHeight)
            }
          });
          return v_48 = null == arg_45 || null === (v_49 = arg_45.config) || void 0 === v_49 ? void 0 : v_49.merge, v_50 = null == arg_45 || null === (v_51 = arg_45.config) || void 0 === v_51 ? void 0 : v_51.borderInfo, v_52 = null == arg_45 ? void 0 : arg_45.celldata, v_14(arg_45.data, v_55), v_12(arg_45.config.merge, v_55), v_13(arg_45, v_55), function () {
            var v_67 = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {},
              v_68 = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {},
              v_69 = arguments.length > 2 ? arguments[2] : void 0;
            Object.keys(v_67).forEach(function (arg_73) {
              v_69.getColumn(+arg_73 + 1).width = (v_67[arg_73] - 5) / 8;
            }), Object.keys(v_68).forEach(function (arg_75) {
              v_69.getRow(+arg_75 + 1).height = 0.75 * v_68[arg_75];
            });
          }(null == arg_45 || null === (v_53 = arg_45.config) || void 0 === v_53 ? void 0 : v_53.columnlen, null == arg_45 || null === (v_54 = arg_45.config) || void 0 === v_54 ? void 0 : v_54.rowlen, v_55), !0;
        }), v_40.xlsx.writeBuffer().then(function (arg_77) {
          arg_38(arg_77);
        });
      },
      v_11 = function (arg_79, arg_80) {
        var v_81 = new v_7.Workbook();
        return "[object Object]" === Object.prototype.toString.call(arg_79) && (arg_79 = [arg_79]), arg_79.forEach(function (arg_85) {
          if (0 === arg_85.data.length) return !0;
          var v_86 = v_81.addWorksheet(arg_85.name),
            v_87 = arg_85.config && arg_85.config.merge || {},
            v_88 = arg_85.config && arg_85.config.borderInfo || {};
          return v_14(arg_85.data, v_86), v_12(v_87, v_86), v_13(v_88, v_86), !0;
        }), v_81.xlsx.writeBuffer().then(function (arg_93) {
          var v_94 = new Blob([arg_93], {
            type: "application/vnd.ms-excel;charset=utf-8"
          });
          v_6.a.saveAs(v_94, "".concat(arg_80, ".xlsx"));
        });
      },
      v_12 = function () {
        var v_97 = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {},
          v_98 = arguments.length > 1 ? arguments[1] : void 0;
        Object.values(v_97).forEach(function (arg_101) {
          v_98.mergeCells(arg_101.r + 1, arg_101.c + 1, arg_101.r + arg_101.rs, arg_101.c + arg_101.cs);
        });
      },
      v_13 = function (arg_103, arg_104) {
        Array.isArray(arg_103) && arg_103.forEach(function (arg_107) {
          if ("range" === arg_107.rangeType) {
            for (var v_108 = v_18(arg_107.borderType, arg_107.style, arg_107.color), v_109 = arg_107.range[0], v_110 = v_109.row, v_111 = v_109.column, v_112 = v_110[0] + 1; v_112 < v_110[1] + 2; v_112++) for (var v_113 = v_111[0] + 1; v_113 < v_111[1] + 2; v_113++) arg_104.getCell(v_112, v_113).border = v_108;
          }
          if ("cell" === arg_107.rangeType) {
            var v_114 = arg_107.value,
              v_115 = v_114.col_index,
              v_116 = v_114.row_index,
              v_117 = Object.assign({}, arg_107.value);
            delete v_117.col_index, delete v_117.row_index;
            var v_118 = function (arg_131) {
              var v_132 = {},
                v_133 = {
                  type: {
                    l: "left",
                    r: "right",
                    b: "bottom",
                    t: "top"
                  },
                  style: {
                    0: "none",
                    1: "thin",
                    2: "hair",
                    3: "dotted",
                    4: "dashDot",
                    5: "dashDot",
                    6: "dashDotDot",
                    7: "double",
                    8: "medium",
                    9: "mediumDashed",
                    10: "mediumDashDot",
                    11: "mediumDashDotDot",
                    12: "slantDashDot",
                    13: "thick"
                  }
                };
              for (var v_134 in arg_131) -1 === arg_131[v_134].color.indexOf("rgb") ? v_132[v_133.type[v_134]] = {
                style: v_133.style[arg_131[v_134].style],
                color: {
                  argb: arg_131[v_134].color.replace("#", "")
                }
              } : v_132[v_133.type[v_134]] = {
                style: v_133.style[arg_131[v_134].style],
                color: {
                  argb: arg_131[v_134].color
                }
              };
              return v_132;
            }(v_117);
            arg_104.getCell(v_116 + 1, v_115 + 1).border = v_118;
          }
        });
      },
      v_14 = function (arg_139, arg_140) {
        Array.isArray(arg_139) && arg_139.forEach(function (arg_143, arg_144) {
          arg_143.every(function (arg_147, arg_148) {
            if (!arg_147) return !0;
            var v_149 = v_15(arg_147.bg),
              v_150 = v_16(arg_147.ff, arg_147.fc, arg_147.bl, arg_147.it, arg_147.fs, arg_147.cl, arg_147.ul),
              v_151 = v_17(arg_147.vt, arg_147.ht, arg_147.tb, arg_147.tr),
              v_152 = "";
            arg_147.f ? v_152 = {
              formula: arg_147.f,
              result: arg_147.v
            } : !arg_147.v && arg_147.ct && arg_147.ct.s ? arg_147.ct.s.forEach(function (arg_165) {
              v_152 += arg_165.v;
            }) : v_152 = arg_147.v;
            var v_153 = function (arg_167) {
                var v_168 = "A".charCodeAt(0),
                  v_169 = "Z".charCodeAt(0) - v_168 + 1,
                  v_170 = "";
                for (; arg_167 >= 0;) v_170 = String.fromCharCode(arg_167 % v_169 + v_168) + v_170, arg_167 = Math.floor(arg_167 / v_169) - 1;
                return v_170;
              }(arg_148),
              v_154 = arg_140.getCell(v_153 + (arg_144 + 1));
            for (var v_155 in v_149) {
              v_154.fill = v_149;
              break;
            }
            return v_154.font = v_150, v_154.alignment = v_151, v_154.value = v_152, !0;
          });
        });
      },
      v_15 = function (arg_175) {
        return arg_175 ? {
          type: "pattern",
          pattern: "solid",
          fgColor: {
            argb: arg_175.replace("#", "")
          }
        } : {};
      },
      v_16 = function () {
        var v_177 = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0,
          v_178 = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0,
          v_179 = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0,
          v_180 = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : 0,
          v_181 = arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : 0,
          v_182 = {
            0: "微软雅黑",
            1: "宋体（Song）",
            2: "黑体（ST Heiti）",
            3: "楷体（ST Kaiti）",
            4: "仿宋（ST FangSong）",
            5: "新宋体（ST Song）",
            6: "华文新魏",
            7: "华文行楷",
            8: "华文隶书",
            9: "Arial",
            10: "Times New Roman ",
            11: "Tahoma ",
            12: "Verdana",
            num2bl: function (arg_189) {
              return 0 !== arg_189;
            }
          };
        return {
          name: "number" == typeof v_177 ? v_182[v_177] : v_177,
          family: 1,
          size: arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : 10,
          color: {
            argb: (arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : "#000000").replace("#", "")
          },
          bold: v_182.num2bl(v_178),
          italic: v_182.num2bl(v_179),
          underline: v_182.num2bl(v_181),
          strike: v_182.num2bl(v_180)
        };
      },
      v_17 = function () {
        var v_191 = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : "default",
          v_192 = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "default",
          v_193 = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : "default",
          v_194 = {
            vertical: {
              0: "middle",
              1: "top",
              2: "bottom",
              default: "top"
            },
            horizontal: {
              0: "center",
              1: "left",
              2: "right",
              default: "left"
            },
            wrapText: {
              0: !1,
              1: !1,
              2: !0,
              default: !1
            },
            textRotation: {
              0: 0,
              1: 45,
              2: -45,
              3: "vertical",
              4: 90,
              5: -90,
              default: 0
            }
          };
        return {
          vertical: v_194.vertical[arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : "default"],
          horizontal: v_194.horizontal[v_191],
          wrapText: v_194.wrapText[v_192],
          textRotation: v_194.textRotation[v_193]
        };
      },
      v_18 = function (arg_199) {
        var v_200 = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "#000";
        if (!arg_199) return {};
        var v_201 = {
            type: {
              "border-all": "all",
              "border-top": "top",
              "border-right": "right",
              "border-bottom": "bottom",
              "border-left": "left"
            },
            style: {
              0: "none",
              1: "thin",
              2: "hair",
              3: "dotted",
              4: "dashDot",
              5: "dashDot",
              6: "dashDotDot",
              7: "double",
              8: "medium",
              9: "mediumDashed",
              10: "mediumDashDot",
              11: "mediumDashDotDot",
              12: "slantDashDot",
              13: "thick"
            }
          },
          v_202 = {
            style: v_201.style[arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1],
            color: {
              argb: v_200.replace("#", "")
            }
          },
          v_203 = {};
        return "all" === v_201.type[arg_199] ? (v_203.top = v_202, v_203.right = v_202, v_203.bottom = v_202, v_203.left = v_202) : v_203[v_201.type[arg_199]] = v_202, v_203;
      };
  },
  "7fce": function (arg_209, arg_210, arg_211) {
    'use strict';

    arg_211.d(arg_210, "a", function () {
      return v_219;
    });
    var v_212 = arg_211("c7eb"),
      v_213 = arg_211("b85c"),
      v_214 = arg_211("1da1"),
      v_215 = (arg_211("d9e2"), arg_211("d81d"), arg_211("d3b7"), arg_211("ac1f"), arg_211("3ca3"), arg_211("5319"), arg_211("a573"), arg_211("ddb0"), "/".replace(/\/$/, "") + "/static/"),
      v_216 = {
        luckysheet: {
          css: ["luckysheet/plugins/css/pluginsCss.css", "luckysheet/plugins/plugins.css", "luckysheet/css/luckysheet.css", "luckysheet/assets/iconfont/iconfont.css"],
          js: ["luckysheet/plugins/js/plugin.js", "luckysheet/luckysheet.umd.js"],
          ready: function () {
            return void 0 !== window.luckysheet;
          }
        },
        amis: {
          css: ["amis/sdk/sdk.css", "amis/sdk/helper.css", "amis/sdk/iconfont.css", "amis/lib/themes/cxd.css"],
          js: ["amis/sdk/sdk.js"],
          ready: function () {
            return "function" == typeof window.amisRequire;
          }
        },
        jessibuca: {
          js: ["jessibuca/jessibuca.js"],
          ready: function () {
            return void 0 !== window.Jessibuca;
          }
        },
        player: {
          js: ["player/player-lib.min.js"],
          ready: function () {
            return void 0 !== window.__ISMPlayerLibLoaded;
          }
        }
      },
      v_217 = {};
    function v_218(arg_231) {
      return new Promise(function (arg_233, arg_234) {
        var v_235 = document.querySelector("script[src=\"".concat(arg_231, "\"]"));
        if (v_235 && "1" === v_235.dataset.loaded) return arg_233();
        var v_236 = document.createElement("script");
        v_236.src = arg_231, v_236.async = !1, v_236.onload = function () {
          v_236.dataset.loaded = "1", arg_233();
        }, v_236.onerror = function () {
          return arg_234(new Error("Failed to load JS: " + arg_231));
        }, document.head.appendChild(v_236);
      });
    }
    function v_219(arg_241) {
      var v_242 = v_216[arg_241];
      return v_242 ? v_242.ready() ? Promise.resolve() : (v_217[arg_241] || (v_217[arg_241] = Object(v_214.a)(Object(v_212.a)().mark(function v_245() {
        var v_246, v_247, v_248;
        return Object(v_212.a)().wrap(function (arg_253) {
          for (;;) switch (arg_253.prev = arg_253.next) {
            case 0:
              return arg_253.next = 2, Promise.all((v_242.css || []).map(function (arg_255) {
                return v_256 = v_215 + arg_255, new Promise(function (arg_259, arg_260) {
                  if (document.querySelector("link[href=\"".concat(v_256, "\"]"))) return arg_259();
                  var v_261 = document.createElement("link");
                  v_261.rel = "stylesheet", v_261.href = v_256, v_261.onload = arg_259, v_261.onerror = function () {
                    return arg_260(new Error("Failed to load CSS: " + v_256));
                  }, document.head.appendChild(v_261);
                });
                var v_256;
              }));
            case 2:
              v_246 = Object(v_213.a)(v_242.js || []), arg_253.prev = 3, v_246.s();
            case 5:
              if ((v_247 = v_246.n()).done) {
                arg_253.next = 11;
                break;
              }
              return v_248 = v_247.value, arg_253.next = 9, v_218(v_215 + v_248);
            case 9:
              arg_253.next = 5;
              break;
            case 11:
              arg_253.next = 16;
              break;
            case 13:
              arg_253.prev = 13, arg_253.t0 = arg_253.catch(3), v_246.e(arg_253.t0);
            case 16:
              return arg_253.prev = 16, v_246.f(), arg_253.finish(16);
            case 19:
            case "end":
              return arg_253.stop();
          }
        }, v_245, null, [[3, 13, 16, 19]]);
      }))().catch(function (arg_265) {
        throw delete v_217[arg_241], arg_265;
      })), v_217[arg_241]) : Promise.reject(new Error("Unknown external lib: " + arg_241));
    }
  },
  c2ec: function (arg_267, arg_268, arg_269) {
    'use strict';

    arg_269.d(arg_268, "b", function () {
      return v_274;
    }), arg_269.d(arg_268, "p", function () {
      return v_276;
    }), arg_269.d(arg_268, "f", function () {
      return v_278;
    }), arg_269.d(arg_268, "q", function () {
      return v_280;
    }), arg_269.d(arg_268, "r", function () {
      return v_282;
    }), arg_269.d(arg_268, "a", function () {
      return v_284;
    }), arg_269.d(arg_268, "o", function () {
      return v_286;
    }), arg_269.d(arg_268, "g", function () {
      return v_288;
    }), arg_269.d(arg_268, "h", function () {
      return v_290;
    }), arg_269.d(arg_268, "c", function () {
      return v_292;
    }), arg_269.d(arg_268, "e", function () {
      return v_294;
    }), arg_269.d(arg_268, "k", function () {
      return v_296;
    }), arg_269.d(arg_268, "i", function () {
      return v_298;
    }), arg_269.d(arg_268, "m", function () {
      return v_300;
    }), arg_269.d(arg_268, "l", function () {
      return v_302;
    }), arg_269.d(arg_268, "n", function () {
      return v_304;
    }), arg_269.d(arg_268, "j", function () {
      return v_306;
    }), arg_269.d(arg_268, "d", function () {
      return v_308;
    });
    var v_270 = arg_269("c7eb"),
      v_271 = arg_269("1da1"),
      v_272 = arg_269("7424"),
      v_273 = arg_269("b775");
    function v_274(arg_353) {
      return v_275.apply(this, arguments);
    }
    function v_275() {
      return (v_275 = Object(v_271.a)(Object(v_270.a)().mark(function v_356(arg_355) {
        return Object(v_270.a)().wrap(function (arg_359) {
          for (;;) switch (arg_359.prev = arg_359.next) {
            case 0:
              return arg_359.abrupt("return", Object(v_273.g)(v_272.GETHISTORYALARMLIST, v_273.b.POST, arg_355, {
                timeout: 600000000
              }));
            case 1:
            case "end":
              return arg_359.stop();
          }
        }, v_356);
      }))).apply(this, arguments);
    }
    function v_276(arg_361) {
      return v_277.apply(this, arguments);
    }
    function v_277() {
      return (v_277 = Object(v_271.a)(Object(v_270.a)().mark(function v_364(arg_363) {
        return Object(v_270.a)().wrap(function (arg_367) {
          for (;;) switch (arg_367.prev = arg_367.next) {
            case 0:
              return arg_367.abrupt("return", Object(v_273.g)(v_272.GETVIDEOALARMHISTORYLIST, v_273.b.POST, arg_363, {
                timeout: 600000
              }));
            case 1:
            case "end":
              return arg_367.stop();
          }
        }, v_364);
      }))).apply(this, arguments);
    }
    function v_278(arg_369) {
      return v_279.apply(this, arguments);
    }
    function v_279() {
      return (v_279 = Object(v_271.a)(Object(v_270.a)().mark(function v_372(arg_371) {
        return Object(v_270.a)().wrap(function (arg_375) {
          for (;;) switch (arg_375.prev = arg_375.next) {
            case 0:
              return arg_375.abrupt("return", Object(v_273.g)(v_272.GETHISTORYDATALIST, v_273.b.POST, arg_371, {
                timeout: 600000000
              }));
            case 1:
            case "end":
              return arg_375.stop();
          }
        }, v_372);
      }))).apply(this, arguments);
    }
    function v_280(arg_377) {
      return v_281.apply(this, arguments);
    }
    function v_281() {
      return (v_281 = Object(v_271.a)(Object(v_270.a)().mark(function v_380(arg_379) {
        return Object(v_270.a)().wrap(function (arg_383) {
          for (;;) switch (arg_383.prev = arg_383.next) {
            case 0:
              return arg_383.abrupt("return", Object(v_273.g)(v_272.GETHISTORYDATALIST, v_273.b.POST, arg_379, {
                timeout: 30000
              }));
            case 1:
            case "end":
              return arg_383.stop();
          }
        }, v_380);
      }))).apply(this, arguments);
    }
    function v_282(arg_385) {
      return v_283.apply(this, arguments);
    }
    function v_283() {
      return (v_283 = Object(v_271.a)(Object(v_270.a)().mark(function v_388(arg_387) {
        return Object(v_270.a)().wrap(function (arg_391) {
          for (;;) switch (arg_391.prev = arg_391.next) {
            case 0:
              return arg_391.abrupt("return", Object(v_273.g)(v_272.SAVEREPORTQUERYSCHEME, v_273.b.POST, arg_387));
            case 1:
            case "end":
              return arg_391.stop();
          }
        }, v_388);
      }))).apply(this, arguments);
    }
    function v_284(arg_393) {
      return v_285.apply(this, arguments);
    }
    function v_285() {
      return (v_285 = Object(v_271.a)(Object(v_270.a)().mark(function v_396(arg_395) {
        return Object(v_270.a)().wrap(function (arg_399) {
          for (;;) switch (arg_399.prev = arg_399.next) {
            case 0:
              return arg_399.abrupt("return", Object(v_273.g)(v_272.DELETEREPORTQUERYSCHEME, v_273.b.POST, arg_395));
            case 1:
            case "end":
              return arg_399.stop();
          }
        }, v_396);
      }))).apply(this, arguments);
    }
    function v_286(arg_401) {
      return v_287.apply(this, arguments);
    }
    function v_287() {
      return (v_287 = Object(v_271.a)(Object(v_270.a)().mark(function v_404(arg_403) {
        return Object(v_270.a)().wrap(function (arg_407) {
          for (;;) switch (arg_407.prev = arg_407.next) {
            case 0:
              return arg_407.abrupt("return", Object(v_273.g)(v_272.GETREPORTQUERYSCHEMELIST, v_273.b.POST, arg_403));
            case 1:
            case "end":
              return arg_407.stop();
          }
        }, v_404);
      }))).apply(this, arguments);
    }
    function v_288(arg_409) {
      return v_289.apply(this, arguments);
    }
    function v_289() {
      return (v_289 = Object(v_271.a)(Object(v_270.a)().mark(function v_412(arg_411) {
        return Object(v_270.a)().wrap(function (arg_415) {
          for (;;) switch (arg_415.prev = arg_415.next) {
            case 0:
              return arg_415.abrupt("return", Object(v_273.g)(v_272.GETHISTORYDATAREPORT, v_273.b.POST, arg_411, {
                timeout: 600000000
              }));
            case 1:
            case "end":
              return arg_415.stop();
          }
        }, v_412);
      }))).apply(this, arguments);
    }
    function v_290(arg_417) {
      return v_291.apply(this, arguments);
    }
    function v_291() {
      return (v_291 = Object(v_271.a)(Object(v_270.a)().mark(function v_420(arg_419) {
        return Object(v_270.a)().wrap(function (arg_423) {
          for (;;) switch (arg_423.prev = arg_423.next) {
            case 0:
              return arg_423.abrupt("return", Object(v_273.g)(v_272.GETDIYHISTORYDATALIST, v_273.b.POST, arg_419, {
                timeout: 600000000
              }));
            case 1:
            case "end":
              return arg_423.stop();
          }
        }, v_420);
      }))).apply(this, arguments);
    }
    function v_292(arg_425) {
      return v_293.apply(this, arguments);
    }
    function v_293() {
      return (v_293 = Object(v_271.a)(Object(v_270.a)().mark(function v_428(arg_427) {
        return Object(v_270.a)().wrap(function (arg_431) {
          for (;;) switch (arg_431.prev = arg_431.next) {
            case 0:
              return arg_431.abrupt("return", Object(v_273.g)(v_272.GETCHARTHISTORYDATALIST, v_273.b.POST, arg_427, {
                timeout: 600000000
              }));
            case 1:
            case "end":
              return arg_431.stop();
          }
        }, v_428);
      }))).apply(this, arguments);
    }
    function v_294(arg_433) {
      return v_295.apply(this, arguments);
    }
    function v_295() {
      return (v_295 = Object(v_271.a)(Object(v_270.a)().mark(function v_436(arg_435) {
        return Object(v_270.a)().wrap(function (arg_439) {
          for (;;) switch (arg_439.prev = arg_439.next) {
            case 0:
              return arg_439.abrupt("return", Object(v_273.g)(v_272.GETCHARTHISTORYTRENDDATALIST, v_273.b.POST, arg_435, {
                timeout: 600000000
              }));
            case 1:
            case "end":
              return arg_439.stop();
          }
        }, v_436);
      }))).apply(this, arguments);
    }
    function v_296(arg_441) {
      return v_297.apply(this, arguments);
    }
    function v_297() {
      return (v_297 = Object(v_271.a)(Object(v_270.a)().mark(function v_444(arg_443) {
        return Object(v_270.a)().wrap(function (arg_447) {
          for (;;) switch (arg_447.prev = arg_447.next) {
            case 0:
              return arg_447.abrupt("return", Object(v_273.g)(v_272.GETHISTORYHOUR, v_273.b.POST, arg_443, {
                timeout: 600000000
              }));
            case 1:
            case "end":
              return arg_447.stop();
          }
        }, v_444);
      }))).apply(this, arguments);
    }
    function v_298(arg_449) {
      return v_299.apply(this, arguments);
    }
    function v_299() {
      return (v_299 = Object(v_271.a)(Object(v_270.a)().mark(function v_452(arg_451) {
        return Object(v_270.a)().wrap(function (arg_455) {
          for (;;) switch (arg_455.prev = arg_455.next) {
            case 0:
              return arg_455.abrupt("return", Object(v_273.g)(v_272.GETHISTORYDIFFERENCEDAY, v_273.b.POST, arg_451, {
                timeout: 600000000
              }));
            case 1:
            case "end":
              return arg_455.stop();
          }
        }, v_452);
      }))).apply(this, arguments);
    }
    function v_300(arg_457) {
      return v_301.apply(this, arguments);
    }
    function v_301() {
      return (v_301 = Object(v_271.a)(Object(v_270.a)().mark(function v_460(arg_459) {
        return Object(v_270.a)().wrap(function (arg_463) {
          for (;;) switch (arg_463.prev = arg_463.next) {
            case 0:
              return arg_463.abrupt("return", Object(v_273.g)(v_272.GETHISTORYDIFFERENCEWEEKLY, v_273.b.POST, arg_459, {
                timeout: 600000000
              }));
            case 1:
            case "end":
              return arg_463.stop();
          }
        }, v_460);
      }))).apply(this, arguments);
    }
    function v_302(arg_465) {
      return v_303.apply(this, arguments);
    }
    function v_303() {
      return (v_303 = Object(v_271.a)(Object(v_270.a)().mark(function v_468(arg_467) {
        return Object(v_270.a)().wrap(function (arg_471) {
          for (;;) switch (arg_471.prev = arg_471.next) {
            case 0:
              return arg_471.abrupt("return", Object(v_273.g)(v_272.GETHISTORYDIFFERENCEMONTH, v_273.b.POST, arg_467, {
                timeout: 600000000
              }));
            case 1:
            case "end":
              return arg_471.stop();
          }
        }, v_468);
      }))).apply(this, arguments);
    }
    function v_304(arg_473) {
      return v_305.apply(this, arguments);
    }
    function v_305() {
      return (v_305 = Object(v_271.a)(Object(v_270.a)().mark(function v_476(arg_475) {
        return Object(v_270.a)().wrap(function (arg_479) {
          for (;;) switch (arg_479.prev = arg_479.next) {
            case 0:
              return arg_479.abrupt("return", Object(v_273.g)(v_272.GETHISTORYDIFFERENCEYEAR, v_273.b.POST, arg_475, {
                timeout: 600000000
              }));
            case 1:
            case "end":
              return arg_479.stop();
          }
        }, v_476);
      }))).apply(this, arguments);
    }
    function v_306(arg_481) {
      return v_307.apply(this, arguments);
    }
    function v_307() {
      return (v_307 = Object(v_271.a)(Object(v_270.a)().mark(function v_484(arg_483) {
        return Object(v_270.a)().wrap(function (arg_487) {
          for (;;) switch (arg_487.prev = arg_487.next) {
            case 0:
              return arg_487.abrupt("return", Object(v_273.g)(v_272.GETHISTORYDIYDIFFERENCEREPORT, v_273.b.POST, arg_483, {
                timeout: 600000000
              }));
            case 1:
            case "end":
              return arg_487.stop();
          }
        }, v_484);
      }))).apply(this, arguments);
    }
    function v_308(arg_489) {
      return v_309.apply(this, arguments);
    }
    function v_309() {
      return (v_309 = Object(v_271.a)(Object(v_270.a)().mark(function v_492(arg_491) {
        return Object(v_270.a)().wrap(function (arg_495) {
          for (;;) switch (arg_495.prev = arg_495.next) {
            case 0:
              return arg_495.abrupt("return", Object(v_273.g)(v_272.GETCHARTHISTORYTRENDDATABYDATE, v_273.b.POST, arg_491, {
                timeout: 600000000
              }));
            case 1:
            case "end":
              return arg_495.stop();
          }
        }, v_492);
      }))).apply(this, arguments);
    }
  },
  f64d: function (arg_497, arg_498, arg_499) {
    'use strict';

    arg_499.d(arg_498, "d", function () {
      return v_504;
    }), arg_499.d(arg_498, "a", function () {
      return v_506;
    }), arg_499.d(arg_498, "b", function () {
      return v_508;
    }), arg_499.d(arg_498, "c", function () {
      return v_510;
    }), arg_499.d(arg_498, "f", function () {
      return v_512;
    }), arg_499.d(arg_498, "e", function () {
      return v_514;
    });
    var v_500 = arg_499("c7eb"),
      v_501 = arg_499("1da1"),
      v_502 = arg_499("7424"),
      v_503 = arg_499("b775");
    function v_504(arg_535) {
      return v_505.apply(this, arguments);
    }
    function v_505() {
      return (v_505 = Object(v_501.a)(Object(v_500.a)().mark(function v_538(arg_537) {
        return Object(v_500.a)().wrap(function (arg_541) {
          for (;;) switch (arg_541.prev = arg_541.next) {
            case 0:
              return arg_541.abrupt("return", Object(v_503.g)(v_502.GETREPORTTEMPLETE, v_503.b.POST, arg_537, {
                timeout: 600000000
              }));
            case 1:
            case "end":
              return arg_541.stop();
          }
        }, v_538);
      }))).apply(this, arguments);
    }
    function v_506(arg_543) {
      return v_507.apply(this, arguments);
    }
    function v_507() {
      return (v_507 = Object(v_501.a)(Object(v_500.a)().mark(function v_546(arg_545) {
        return Object(v_500.a)().wrap(function (arg_549) {
          for (;;) switch (arg_549.prev = arg_549.next) {
            case 0:
              return arg_549.abrupt("return", Object(v_503.g)(v_502.ADDREPORTTEMPLETE, v_503.b.POST, arg_545, {
                timeout: 600000000
              }));
            case 1:
            case "end":
              return arg_549.stop();
          }
        }, v_546);
      }))).apply(this, arguments);
    }
    function v_508(arg_551) {
      return v_509.apply(this, arguments);
    }
    function v_509() {
      return (v_509 = Object(v_501.a)(Object(v_500.a)().mark(function v_554(arg_553) {
        return Object(v_500.a)().wrap(function (arg_557) {
          for (;;) switch (arg_557.prev = arg_557.next) {
            case 0:
              return arg_557.abrupt("return", Object(v_503.g)(v_502.DelREPORTTEMPLETE, v_503.b.POST, arg_553, {
                timeout: 600000000
              }));
            case 1:
            case "end":
              return arg_557.stop();
          }
        }, v_554);
      }))).apply(this, arguments);
    }
    function v_510(arg_559) {
      return v_511.apply(this, arguments);
    }
    function v_511() {
      return (v_511 = Object(v_501.a)(Object(v_500.a)().mark(function v_562(arg_561) {
        return Object(v_500.a)().wrap(function (arg_565) {
          for (;;) switch (arg_565.prev = arg_565.next) {
            case 0:
              return arg_565.abrupt("return", Object(v_503.g)(v_502.EDITREPORTTEMPLETE, v_503.b.POST, arg_561, {
                timeout: 600000000
              }));
            case 1:
            case "end":
              return arg_565.stop();
          }
        }, v_562);
      }))).apply(this, arguments);
    }
    function v_512(arg_567) {
      return v_513.apply(this, arguments);
    }
    function v_513() {
      return (v_513 = Object(v_501.a)(Object(v_500.a)().mark(function v_570(arg_569) {
        return Object(v_500.a)().wrap(function (arg_573) {
          for (;;) switch (arg_573.prev = arg_573.next) {
            case 0:
              return arg_573.abrupt("return", Object(v_503.g)(v_502.SAVEREPORTTEMPLETE, v_503.b.POST, arg_569, {
                timeout: 600000000
              }));
            case 1:
            case "end":
              return arg_573.stop();
          }
        }, v_570);
      }))).apply(this, arguments);
    }
    function v_514(arg_575) {
      return v_515.apply(this, arguments);
    }
    function v_515() {
      return (v_515 = Object(v_501.a)(Object(v_500.a)().mark(function v_578(arg_577) {
        return Object(v_500.a)().wrap(function (arg_581) {
          for (;;) switch (arg_581.prev = arg_581.next) {
            case 0:
              return arg_581.abrupt("return", Object(v_503.g)(v_502.HANDEXPORT, v_503.b.POST, arg_577, {
                timeout: 600000000
              }));
            case 1:
            case "end":
              return arg_581.stop();
          }
        }, v_578);
      }))).apply(this, arguments);
    }
  }
}]);