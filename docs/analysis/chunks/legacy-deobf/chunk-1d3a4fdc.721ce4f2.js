(window.webpackJsonp = window.webpackJsonp || []).push([["chunk-1d3a4fdc", "chunk-2d0e506d", "chunk-2d2293e8"], {
  3004: function (arg_1, arg_2, arg_3) {},
  "802c": function (arg_7, arg_8, arg_9) {
    'use strict';

    arg_9("3004");
  },
  9374: function (arg_13, arg_14, arg_15) {
    'use strict';

    arg_15.r(arg_14), arg_15.d(arg_14, "buildReportExcelWorkbook", function () {
      return v_53;
    }), arg_15.d(arg_14, "exportReportWorkbook", function () {
      return v_55;
    }), arg_15.d(arg_14, "exportReportTable", function () {
      return v_57;
    });
    var v_16 = arg_15("b85c"),
      v_17 = arg_15("c7eb"),
      v_18 = arg_15("1da1"),
      v_19 = arg_15("2909"),
      v_20 = arg_15("53ca"),
      v_21 = (arg_15("d9e2"), arg_15("99af"), arg_15("cb29"), arg_15("4de4"), arg_15("7db0"), arg_15("a630"), arg_15("a15b"), arg_15("d81d"), arg_15("13d5"), arg_15("fb6a"), arg_15("b0c0"), arg_15("e9c4"), arg_15("4ec9"), arg_15("a9e3"), arg_15("f00c"), arg_15("9129"), arg_15("b64b"), arg_15("d3b7"), arg_15("ac1f"), arg_15("00b4"), arg_15("25f0"), arg_15("6062"), arg_15("1e70"), arg_15("79a4"), arg_15("c1a1"), arg_15("8b00"), arg_15("a4e7"), arg_15("1e5a"), arg_15("72c3"), arg_15("3ca3"), arg_15("466d"), arg_15("4d90"), arg_15("5319"), arg_15("498a"), arg_15("cc71"), arg_15("c5d0"), arg_15("0643"), arg_15("76d6"), arg_15("2382"), arg_15("fffc"), arg_15("4e3e"), arg_15("a573"), arg_15("9d4a"), arg_15("9a9a"), arg_15("159b"), arg_15("ddb0"), arg_15("2b3d"), arg_15("bf19"), arg_15("9861"), arg_15("88a7"), arg_15("271a"), arg_15("5494"), arg_15("1f00")),
      v_22 = arg_15("2e97"),
      v_23 = {
        1: "thin",
        2: "hair",
        3: "dotted",
        4: "dashed",
        5: "dashDot",
        6: "dashDotDot",
        7: "double",
        8: "medium",
        9: "mediumDashed",
        10: "mediumDashDot",
        11: "mediumDashDotDot",
        12: "slantDashDot",
        13: "thick"
      };
    function v_24(arg_105) {
      return null == arg_105 ? "" : "object" === Object(v_20.a)(arg_105) ? arg_105 instanceof Date ? arg_105 : JSON.stringify(arg_105) : arg_105;
    }
    function v_25(arg_107) {
      return String(arg_107 || "custom-report").replace(/[\\/:*?"<>|]/g, "-").replace(/\s+/g, " ").trim() || "custom-report";
    }
    function v_26(arg_109) {
      var v_110 = arg_109.reduce(function (arg_113, arg_114) {
        return Math.max(arg_113, arg_114.length);
      }, 0);
      return Array.from({
        length: v_110
      }, function (arg_117, arg_118) {
        var v_119 = arg_109.reduce(function (arg_123, arg_124) {
          var v_125 = arg_124[arg_118];
          return Math.max(arg_123, String(null == v_125 ? "" : v_125).length);
        }, 10);
        return {
          width: Math.min(Math.max(v_119 + 2, 10), 48)
        };
      });
    }
    function v_27(arg_129) {
      var v_130 = arg_129 && "object" === Object(v_20.a)(arg_129) ? arg_129.rgb : arg_129;
      if (v_130 && "string" == typeof v_130) {
        var v_131 = v_130.trim();
        if (/^rgb\(/i.test(v_131)) {
          var v_132 = v_131.match(/\d+/g);
          if (!v_132 || v_132.length < 3) return;
          return "FF".concat(v_132.slice(0, 3).map(function (arg_139) {
            return Number(arg_139).toString(16).padStart(2, "0");
          }).join("").toUpperCase());
        }
        var v_133 = v_131.replace(/^#/, "");
        if (/^[\da-f]{6}([\da-f]{2})?$/i.test(v_133)) return (6 === v_133.length ? "FF".concat(v_133) : v_133).toUpperCase();
      }
    }
    function v_28(arg_141, arg_142) {
      if (null == arg_142) return {};
      if ("string" != typeof arg_142) return arg_142;
      var v_143 = arg_141.styles || {};
      return v_143[arg_142] || v_143[Number(arg_142)] || {};
    }
    function v_29(arg_147) {
      if (arg_147 && arg_147.s && v_23[arg_147.s]) {
        var v_148 = {
            style: v_23[arg_147.s]
          },
          v_149 = v_27(arg_147.cl);
        return v_149 && (v_148.color = {
          argb: v_149
        }), v_148;
      }
    }
    function v_30(arg_153, arg_154) {
      var v_155 = v_28(arg_153, arg_154),
        v_156 = {},
        v_157 = v_27(v_155.cl),
        v_158 = v_27(v_155.bg);
      (v_155.ff || v_155.eastAsiaFontFamily || v_155.fs || v_155.bl || v_155.it || v_155.ul || v_155.st || v_157) && (v_156.font = {
        name: v_155.ff || v_155.eastAsiaFontFamily || "Arial",
        size: Number(v_155.fs) || 11,
        bold: 1 === v_155.bl,
        italic: 1 === v_155.it,
        underline: v_155.ul && 1 === v_155.ul.s ? "single" : void 0,
        strike: v_155.st && 1 === v_155.st.s,
        color: v_157 ? {
          argb: v_157
        } : void 0
      }), v_158 && (v_156.fill = {
        type: "pattern",
        pattern: "solid",
        fgColor: {
          argb: v_158
        }
      });
      var v_159 = function (arg_171) {
        if (arg_171) {
          var v_172 = {
            top: v_29(arg_171.t),
            right: v_29(arg_171.r),
            bottom: v_29(arg_171.b),
            left: v_29(arg_171.l)
          };
          return Object.keys(v_172).some(function (arg_175) {
            return v_172[arg_175];
          }) ? v_172 : void 0;
        }
      }(v_155.bd);
      v_159 && (v_156.border = v_159);
      var v_160 = {
          1: "left",
          2: "center",
          3: "right"
        }[v_155.ht],
        v_161 = {
          1: "top",
          2: "middle",
          3: "bottom"
        }[v_155.vt];
      return (v_160 || v_161 || 3 === v_155.tb || 1 === v_155.stf || v_155.tr) && (v_156.alignment = {
        horizontal: v_160,
        vertical: v_161,
        wrapText: 3 === v_155.tb,
        shrinkToFit: 1 === v_155.stf,
        textRotation: v_155.tr && Number(v_155.tr.a) ? Number(v_155.tr.a) : void 0
      }), v_155.n && v_155.n.pattern && (v_156.numFmt = v_155.n.pattern), v_156;
    }
    function v_31(arg_177, arg_178, arg_179) {
      var v_180 = v_30(arg_178, arg_179);
      v_180.font && (arg_177.font = v_180.font), v_180.fill && (arg_177.fill = v_180.fill), v_180.border && (arg_177.border = v_180.border), v_180.alignment && (arg_177.alignment = v_180.alignment), v_180.numFmt && (arg_177.numFmt = v_180.numFmt);
    }
    function v_32(arg_185) {
      var v_186 = arg_185 && arg_185.n && arg_185.n.pattern;
      return v_186 && /[ymdhHs]/i.test(v_186) ? v_186 : "yyyy-mm-dd hh:mm:ss";
    }
    function v_33(arg_189, arg_190, arg_191) {
      if (!arg_189) return "";
      if ("string" == typeof arg_189.f && arg_189.f) {
        var v_192 = function (arg_205) {
          if (Object.prototype.hasOwnProperty.call(arg_205 || {}, "v")) return /^#(?:DIV\/0!|N\/A|NAME\?|NULL!|NUM!|REF!|VALUE!)$/.test(arg_205.v) ? {
            error: arg_205.v
          } : v_24(arg_205.v);
        }(arg_189);
        if (/\b(TAG|TAGTIME|DELTA)\s*\(/i.test(arg_189.f)) return void 0 === v_192 ? v_24(arg_189.v) : v_192;
        var v_193 = {
          formula: "=" === arg_189.f.charAt(0) ? arg_189.f.slice(1) : arg_189.f
        };
        return void 0 !== v_192 && (v_193.result = v_192), v_193;
      }
      var v_194 = Object.prototype.hasOwnProperty.call(arg_189, "v") ? arg_189.v : function (arg_207) {
        return arg_207 ? "string" == typeof arg_207.v ? arg_207.v : arg_207.p && arg_207.p.body && "string" == typeof arg_207.p.body.dataStream ? arg_207.p.body.dataStream.replace(/\r\n$/, "") : "" : "";
      }(arg_189);
      v_194 = v_24(v_194);
      var v_195 = arg_191 && arg_191.n && String(arg_191.n.pattern || "").replace(/"[^"]*"|\[[^\]]*\]|\\./g, "");
      if (Object(v_21.g)(arg_190) || "string" == typeof v_194 && /[ymdhs]/i.test(v_195 || "")) {
        var v_196 = function (arg_209) {
          if (arg_209 instanceof Date && !Number.isNaN(arg_209.getTime())) return arg_209;
          if ("string" != typeof arg_209 && "number" != typeof arg_209) return null;
          var v_210 = new Date(arg_209);
          return Number.isNaN(v_210.getTime()) ? null : v_210;
        }(v_194);
        if (v_196) return v_196;
      }
      return v_194;
    }
    function v_34(arg_213) {
      return Object.keys(arg_213.cellData || {}).reduce(function (arg_215, arg_216) {
        return Math.max(arg_215, Number(arg_216));
      }, -1);
    }
    function v_35(arg_219) {
      return Object.keys(arg_219.cellData || {}).reduce(function (arg_221, arg_222) {
        return Object.keys(arg_219.cellData[arg_222] || {}).reduce(function (arg_225, arg_226) {
          return Math.max(arg_225, Number(arg_226));
        }, arg_221);
      }, -1);
    }
    function v_36(arg_229) {
      return Object.keys(arg_229 || {}).reduce(function (arg_231, arg_232) {
        return Math.max(arg_231, Number(arg_232));
      }, -1);
    }
    function v_37(arg_235) {
      return (arg_235.mergeData || []).reduce(function (arg_237, arg_238) {
        return Math.max(arg_237, Number(arg_238.endRow));
      }, -1);
    }
    function v_38(arg_241) {
      return (arg_241.mergeData || []).reduce(function (arg_243, arg_244) {
        return Math.max(arg_243, Number(arg_244.endColumn));
      }, -1);
    }
    function v_39(arg_247, arg_248, arg_249, arg_250) {
      var v_251 = arg_247 && arg_247.workbook && arg_247.workbook.sheets ? arg_247.workbook.sheets[arg_248] : null,
        v_252 = (arg_247 && arg_247.bindings && arg_247.bindings.fields || []).find(function (arg_263) {
          return Number(arg_263.column) === arg_250;
        }),
        v_253 = v_251 && v_251.cellData && v_251.cellData[arg_249] || {},
        v_254 = v_253[arg_250] || v_253[String(arg_250)];
      return Object(v_21.d)(v_254) || v_252 && (v_252.field || v_252.name || v_252.key) || "";
    }
    function v_40(arg_265) {
      var v_266 = Number(arg_265 && arg_265.bindings && arg_265.bindings.detailRow);
      return Number.isFinite(v_266) ? Math.max(Math.floor(v_266), 0) : 2;
    }
    function v_41(arg_269, arg_270) {
      var v_271 = void 0 === arg_269.value || null === arg_269.value ? "" : String(arg_269.value),
        v_272 = "" !== v_271 && Number.isFinite(Number(v_271)) ? String(Number(v_271)) : "\"".concat(v_271.replace(/"/g, "\"\""), "\"");
      switch (arg_269.operator || "eq") {
        case "ne":
          return "".concat(arg_270, "<>\"").concat(v_271.replace(/"/g, "\"\""), "\"");
        case "gt":
          return "".concat(arg_270, ">").concat(v_272);
        case "gte":
          return "".concat(arg_270, ">=").concat(v_272);
        case "lt":
          return "".concat(arg_270, "<").concat(v_272);
        case "lte":
          return "".concat(arg_270, "<=").concat(v_272);
        case "contains":
          return "ISNUMBER(SEARCH(".concat(v_272, ",").concat(arg_270, "))");
        case "empty":
          return "".concat(arg_270, "=\"\"");
        case "notEmpty":
          return "".concat(arg_270, "<>\"\"");
        default:
          return "".concat(arg_270, "=").concat(v_272);
      }
    }
    function v_42(arg_277) {
      var v_278 = {},
        v_279 = {
          name: "Arial",
          size: 11
        },
        v_280 = v_27({
          rgb: arg_277.style && arg_277.style.color ? arg_277.style.color : ""
        });
      v_280 && (v_279.color = {
        argb: v_280
      }), arg_277.style && arg_277.style.bold && (v_279.bold = !0), arg_277.style && arg_277.style.italic && (v_279.italic = !0), v_278.font = v_279;
      var v_281 = v_27({
        rgb: arg_277.style && arg_277.style.background ? arg_277.style.background : ""
      });
      return v_281 && (v_278.fill = {
        type: "pattern",
        pattern: "solid",
        fgColor: {
          argb: v_281
        }
      }), v_278;
    }
    function v_43(arg_287, arg_288, arg_289, arg_290) {
      var v_291 = (Array.isArray(arg_288 && arg_288.conditionalRules) ? arg_288.conditionalRules : []).filter(function (arg_313) {
        return arg_313 && arg_313.field && arg_313.style;
      });
      if (v_291.length) {
        var v_292 = arg_288.bindings && arg_288.bindings.fields || [],
          v_293 = new Map();
        if (v_292.forEach(function (arg_315) {
          var v_316 = arg_315 && (arg_315.field || arg_315.name || arg_315.key),
            v_317 = Number(arg_315 && arg_315.column);
          v_316 && v_317 >= 0 && !v_293.has(v_316) && v_293.set(v_316, v_317);
        }), v_293.size) {
          for (var v_294 = v_40(arg_288), v_295 = Math.max(Array.isArray(arg_289) ? arg_289.length : 0, 1), v_296 = 1, v_297 = function () {
              var v_321 = v_299[v_298],
                v_322 = arg_288.workbook && arg_288.workbook.sheets ? arg_288.workbook.sheets[v_321] : null,
                v_323 = arg_290[v_321];
              if (!v_322 || !v_323 || !Object(v_21.i)(v_322, arg_288)) return 1;
              var v_324 = v_294 + v_295;
              v_291.forEach(function (arg_329) {
                var v_330 = v_293.get(arg_329.field);
                if (void 0 !== v_330) {
                  var v_331 = function (arg_335) {
                    for (var v_336 = "", v_337 = Math.floor(Number(arg_335)) + 1; v_337 > 0;) {
                      var v_338 = (v_337 - 1) % 26;
                      v_336 = String.fromCharCode(65 + v_338) + v_336, v_337 = Math.floor((v_337 - 1) / 26);
                    }
                    return v_336 || "A";
                  }(v_330);
                  try {
                    v_323.addConditionalFormatting({
                      ref: "".concat(v_331).concat(v_294 + 1, ":").concat(v_331).concat(v_324),
                      rules: [{
                        type: "expression",
                        priority: v_296++,
                        formula: v_41(arg_329, "$".concat(v_331).concat(v_294 + 1)),
                        stopIfTrue: Boolean(arg_329.stopIfTrue),
                        style: v_42(arg_329)
                      }]
                    });
                  } catch (v_343) {}
                }
              });
            }, v_298 = 0, v_299 = Object.keys(arg_290); v_298 < v_299.length; v_298++) v_297();
        }
      }
    }
    function v_44(arg_345, arg_346, arg_347, arg_348, arg_349) {
      for (var v_350 = String(arg_349.name || arg_348).replace(/[\\/*?:[\]]/g, "-").replace(/^'+|'+$/g, "").slice(0, 31) || "Report", v_351 = v_350, v_352 = 1; arg_345.worksheets.some(function (arg_385) {
        return arg_385.name.toLowerCase() === v_351.toLowerCase();
      });) {
        var v_353 = " (".concat(v_352++, ")");
        v_351 = "".concat(v_350.slice(0, 31 - v_353.length)).concat(v_353);
      }
      var v_354 = arg_345.addWorksheet(v_351, {
          state: 1 === arg_349.hidden ? "hidden" : "visible"
        }),
        v_355 = function (arg_387) {
          return {
            row: Math.max(v_34(arg_387), v_36(arg_387.rowData), v_37(arg_387)),
            column: Math.max(v_35(arg_387), v_36(arg_387.columnData), v_38(arg_387))
          };
        }(arg_349),
        v_356 = v_40(arg_347);
      !function (arg_389, arg_390, arg_391, arg_392) {
        var v_393 = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : {},
          v_394 = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : 2;
        new Set([].concat(Object(v_19.a)(Object.keys(arg_391.rowData || {})), Object(v_19.a)(Array.from({
          length: arg_392.row + 1
        }, function (arg_413, arg_414) {
          return String(arg_414);
        })))).forEach(function (arg_417) {
          var v_418 = Number(arg_417),
            v_419 = (arg_391.rowData || {})[arg_417] || {},
            v_420 = arg_389.getRow(v_418 + 1);
          v_420.height = 0.75 * Number(void 0 !== v_419.h ? v_419.h : arg_391.defaultRowHeight || 28), 1 === v_419.hd && (v_420.hidden = !0), void 0 !== v_419.s && v_31(v_420, arg_390, v_419.s);
        });
        for (var v_395 = 0; v_395 <= arg_392.column; v_395 += 1) {
          var v_396 = (arg_391.columnData || {})[v_395] || (arg_391.columnData || {})[String(v_395)] || {},
            v_397 = arg_389.getColumn(v_395 + 1),
            v_398 = Number(v_396.w || arg_391.defaultColumnWidth || 88);
          v_397.width = Math.max(0, Math.round(v_398 / 7 * 100) / 100), 1 === v_396.hd && (v_397.hidden = !0), void 0 !== v_396.s && v_31(v_397, arg_390, v_396.s);
        }
        arg_389.views = [{
          state: "frozen",
          xSplit: Number(arg_391.freeze && (arg_391.freeze.startColumn >= 0 ? arg_391.freeze.startColumn : arg_391.freeze.xSplit)) || 0,
          ySplit: Number(arg_391.freeze && (arg_391.freeze.startRow >= 0 ? arg_391.freeze.startRow : arg_391.freeze.ySplit)) || 0,
          showGridLines: 0 !== arg_391.showGridlines
        }], arg_389.pageSetup = {
          paperSize: {
            Letter: 1,
            A2: 66,
            A3: 8,
            A4: 9,
            A5: 11,
            A6: 70
          }[v_393.paperSize] || 9,
          orientation: "portrait" === v_393.orientation ? "portrait" : "landscape",
          fitToPage: !0,
          fitToWidth: 1,
          fitToHeight: 0,
          printTitlesRow: !1 === v_393.repeatHeader || 0 === v_394 ? void 0 : v_393.repeatHeaderRows || "1:".concat(v_394)
        }, arg_389.headerFooter = {
          oddHeader: v_393.headerText || void 0,
          oddFooter: v_393.footerText || void 0
        };
        var v_399 = Math.floor(Number(v_393.rowsPerPage) || 0);
        if (v_399 > 0 && arg_392.row >= v_394) {
          for (var v_400 = v_394 + v_399 - 1; v_400 < arg_392.row; v_400 += v_399) arg_389.getRow(v_400 + 1).addPageBreak();
        }
      }(v_354, arg_346, arg_349, v_355, arg_347.print || {}, v_356);
      for (var v_357 = 0; v_357 <= v_355.row; v_357 += 1) {
        var v_358 = arg_349.rowData && (arg_349.rowData[v_357] || arg_349.rowData[String(v_357)]);
        v_358 && 1 === v_358.hd && (v_354.getRow(v_357 + 1).hidden = !0);
        for (var v_359 = 0; v_359 <= v_355.column; v_359 += 1) {
          var v_360 = arg_349.cellData[v_357] || {},
            v_361 = v_360[v_359] || v_360[String(v_359)];
          if (v_361) {
            var v_362 = v_28(arg_346, v_361.s),
              v_363 = v_39(arg_347, arg_348, v_357 >= v_356 ? v_356 : v_357, v_359),
              v_364 = v_354.getCell(v_357 + 1, v_359 + 1);
            v_364.value = v_33(v_361, v_363, v_362), v_31(v_364, arg_346, v_361.s), Object(v_21.g)(v_363) && !v_364.numFmt && (v_364.numFmt = v_32(v_362));
          }
        }
      }
      return (arg_349.mergeData || []).forEach(function (arg_425) {
        var v_426 = Number(arg_425.startRow) + 1,
          v_427 = Number(arg_425.startColumn) + 1,
          v_428 = Number(arg_425.endRow) + 1,
          v_429 = Number(arg_425.endColumn) + 1;
        v_426 > 0 && v_427 > 0 && v_428 >= v_426 && v_429 >= v_427 && v_354.mergeCells(v_426, v_427, v_428, v_429);
      }), v_354;
    }
    function v_45(arg_435) {
      return v_46.apply(this, arguments);
    }
    function v_46() {
      return (v_46 = Object(v_18.a)(Object(v_17.a)().mark(function v_438(arg_437) {
        return Object(v_17.a)().wrap(function (arg_441) {
          for (;;) switch (arg_441.prev = arg_441.next) {
            case 0:
              if ("undefined" != typeof document) {
                arg_441.next = 2;
                break;
              }
              return arg_441.abrupt("return", null);
            case 2:
              return arg_441.abrupt("return", new Promise(function (arg_443) {
                var v_444 = new window.Image();
                v_444.onload = function () {
                  return arg_443({
                    width: v_444.naturalWidth || 0,
                    height: v_444.naturalHeight || 0
                  });
                }, v_444.onerror = function () {
                  return arg_443(null);
                }, v_444.src = arg_437;
              }));
            case 3:
            case "end":
              return arg_441.stop();
          }
        }, v_438);
      }))).apply(this, arguments);
    }
    function v_47(arg_447, arg_448, arg_449, arg_450, arg_451) {
      return v_48.apply(this, arguments);
    }
    function v_48() {
      return (v_48 = Object(v_18.a)(Object(v_17.a)().mark(function v_462(arg_457, arg_458, arg_459, arg_460, arg_461) {
        var v_463, v_464, v_465, v_466, v_467, v_468, v_469, v_470, v_471, v_472, v_473, v_474, v_475, v_476;
        return Object(v_17.a)().wrap(function (arg_497) {
          for (;;) switch (arg_497.prev = arg_497.next) {
            case 0:
              v_463 = Array.isArray(arg_459 && arg_459.images) ? arg_459.images : [], v_464 = Array.isArray(arg_459.workbook && arg_459.workbook.sheetOrder) && arg_459.workbook.sheetOrder.length ? arg_459.workbook.sheetOrder[0] : Object.keys(arg_461)[0], v_465 = Object(v_16.a)(v_463), arg_497.prev = 3, v_465.s();
            case 5:
              if ((v_466 = v_465.n()).done) {
                arg_497.next = 27;
                break;
              }
              if ((v_467 = v_466.value) && "string" == typeof v_467.dataUrl) {
                arg_497.next = 9;
                break;
              }
              return arg_497.abrupt("continue", 25);
            case 9:
              if (v_468 = /^data:image\/(png|jpeg|jpg|gif);base64,([A-Za-z0-9+/=]+)$/i.exec(v_467.dataUrl)) {
                arg_497.next = 12;
                break;
              }
              return arg_497.abrupt("continue", 25);
            case 12:
              if (v_469 = "jpg" === v_468[1].toLowerCase() ? "jpeg" : v_468[1].toLowerCase(), v_470 = Object(v_21.e)(arg_459, v_467, arg_460, arg_458), (v_471 = arg_461[v_467.sheetId || v_464]) && v_470) {
                arg_497.next = 17;
                break;
              }
              return arg_497.abrupt("continue", 25);
            case 17:
              return v_472 = v_470.width, v_473 = v_470.height, arg_497.next = 21, v_45(v_467.dataUrl);
            case 21:
              (v_474 = arg_497.sent) && v_474.width > 0 && v_474.height > 0 && (v_475 = Math.min(v_472 / v_474.width, v_473 / v_474.height), v_472 = Math.max(Math.round(v_474.width * v_475), 1), v_473 = Math.max(Math.round(v_474.height * v_475), 1)), v_476 = arg_457.addImage({
                base64: v_468[2],
                extension: v_469
              }), v_471.addImage(v_476, {
                tl: v_470.native,
                ext: {
                  width: v_472,
                  height: v_473
                }
              });
            case 25:
              arg_497.next = 5;
              break;
            case 27:
              arg_497.next = 32;
              break;
            case 29:
              arg_497.prev = 29, arg_497.t0 = arg_497.catch(3), v_465.e(arg_497.t0);
            case 32:
              return arg_497.prev = 32, v_465.f(), arg_497.finish(32);
            case 35:
            case "end":
              return arg_497.stop();
          }
        }, v_462, null, [[3, 29, 32, 35]]);
      }))).apply(this, arguments);
    }
    function v_49(arg_499, arg_500, arg_501, arg_502, arg_503) {
      return v_50.apply(this, arguments);
    }
    function v_50() {
      return v_50 = Object(v_18.a)(Object(v_17.a)().mark(function v_514(arg_509, arg_510, arg_511, arg_512, arg_513) {
        var v_515, v_516, v_517, v_518, v_519, v_520, v_521, v_522, v_523, v_524, v_525, v_526, v_527, v_528, v_529, v_530;
        return Object(v_17.a)().wrap(function (arg_553) {
          for (;;) switch (arg_553.prev = arg_553.next) {
            case 0:
              if ((v_515 = Array.isArray(arg_511 && arg_511.charts) ? arg_511.charts : []).length && "undefined" != typeof document) {
                arg_553.next = 3;
                break;
              }
              return arg_553.abrupt("return");
            case 3:
              return arg_553.next = 5, Promise.resolve().then(arg_15.bind(null, "313e"));
            case 5:
              v_516 = arg_553.sent, v_517 = v_516.default || v_516, v_518 = arg_511.bindings && arg_511.bindings.fields || [], v_519 = Array.isArray(arg_510.sheetOrder) && arg_510.sheetOrder.length ? arg_510.sheetOrder : Object.keys(arg_510.sheets || {}), v_520 = v_519[0], v_521 = Object(v_16.a)(v_515), arg_553.prev = 11, v_521.s();
            case 13:
              if ((v_522 = v_521.n()).done) {
                arg_553.next = 33;
                break;
              }
              if (v_523 = v_522.value, v_524 = v_523.sheetId || v_520, v_525 = arg_513[v_524]) {
                arg_553.next = 19;
                break;
              }
              return arg_553.abrupt("continue", 31);
            case 19:
              if (v_526 = Object(v_21.e)(arg_511, v_523, arg_512, arg_510)) {
                arg_553.next = 22;
                break;
              }
              return arg_553.abrupt("continue", 31);
            case 22:
              (v_527 = document.createElement("div")).style.position = "fixed", v_527.style.left = "-100000px", v_527.style.top = "0", v_527.style.width = "".concat(v_526.width, "px"), v_527.style.height = "".concat(v_526.height, "px"), document.body.appendChild(v_527), v_528 = null;
              try {
                (v_528 = v_517.init(v_527, null, {
                  width: v_526.width,
                  height: v_526.height
                })).setOption(Object(v_22.a)(v_523, arg_512, v_518), !0), v_529 = v_528.getDataURL({
                  type: "png",
                  pixelRatio: 2,
                  backgroundColor: "#fff"
                }), v_530 = arg_509.addImage({
                  base64: v_529,
                  extension: "png"
                }), v_525.addImage(v_530, {
                  tl: v_526.native,
                  ext: {
                    width: v_526.width,
                    height: v_526.height
                  }
                });
              } finally {
                v_528 && v_528.dispose(), v_527.remove();
              }
            case 31:
              arg_553.next = 13;
              break;
            case 33:
              arg_553.next = 38;
              break;
            case 35:
              arg_553.prev = 35, arg_553.t0 = arg_553.catch(11), v_521.e(arg_553.t0);
            case 38:
              return arg_553.prev = 38, v_521.f(), arg_553.finish(38);
            case 41:
            case "end":
              return arg_553.stop();
          }
        }, v_514, null, [[11, 35, 38, 41]]);
      })), v_50.apply(this, arguments);
    }
    function v_51(arg_555, arg_556) {
      return v_52.apply(this, arguments);
    }
    function v_52() {
      return (v_52 = Object(v_18.a)(Object(v_17.a)().mark(function v_561(arg_559, arg_560) {
        var v_562, v_563, v_564, v_565;
        return Object(v_17.a)().wrap(function (arg_573) {
          for (;;) switch (arg_573.prev = arg_573.next) {
            case 0:
              return arg_573.next = 2, arg_559.xlsx.writeBuffer();
            case 2:
              v_562 = arg_573.sent, v_563 = new Blob([v_562], {
                type: "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet"
              }), v_564 = window.URL.createObjectURL(v_563), (v_565 = document.createElement("a")).href = v_564, v_565.download = "".concat(v_25(arg_560), ".xlsx"), document.body.appendChild(v_565), v_565.click(), document.body.removeChild(v_565), window.setTimeout(function () {
                return window.URL.revokeObjectURL(v_564);
              }, 0);
            case 12:
            case "end":
              return arg_573.stop();
          }
        }, v_561);
      }))).apply(this, arguments);
    }
    function v_53(arg_575) {
      return v_54.apply(this, arguments);
    }
    function v_54() {
      return v_54 = Object(v_18.a)(Object(v_17.a)().mark(function v_578(arg_577) {
        var v_579,
          v_580,
          v_581,
          v_582,
          v_583,
          v_584,
          v_585,
          v_586,
          v_587 = arguments;
        return Object(v_17.a)().wrap(function (arg_599) {
          for (;;) switch (arg_599.prev = arg_599.next) {
            case 0:
              if (v_579 = v_587.length > 1 && void 0 !== v_587[1] ? v_587[1] : [], v_580 = v_587.length > 2 ? v_587[2] : void 0, (v_581 = Object(v_21.c)(arg_577, v_579)) && v_581.sheets) {
                arg_599.next = 5;
                break;
              }
              throw new Error("报表工作簿为空");
            case 5:
              if (arg_599.t0 = v_580, arg_599.t0) {
                arg_599.next = 10;
                break;
              }
              return arg_599.next = 9, Promise.resolve().then(arg_15.t.bind(null, "e8ae", 7));
            case 9:
              arg_599.t0 = arg_599.sent;
            case 10:
              if (v_582 = arg_599.t0, v_583 = v_582.default || v_582, v_584 = new v_583.Workbook(), v_585 = Object(v_21.h)(v_581), v_586 = {}, v_585.forEach(function (arg_601) {
                var v_602 = v_581.sheets[arg_601];
                v_602 && (v_586[arg_601] = v_44(v_584, v_581, arg_577, arg_601, v_602));
              }), v_584.worksheets.length) {
                arg_599.next = 18;
                break;
              }
              throw new Error("报表没有可导出的工作表");
            case 18:
              return v_584.worksheets.every(function (arg_605) {
                return "visible" !== arg_605.state;
              }) && (v_584.worksheets[0].state = "visible"), arg_599.next = 21, v_47(v_584, v_581, arg_577, v_579, v_586);
            case 21:
              return arg_599.next = 23, v_49(v_584, v_581, arg_577, v_579, v_586);
            case 23:
              return v_43(0, arg_577, v_579, v_586), arg_599.abrupt("return", v_584);
            case 25:
            case "end":
              return arg_599.stop();
          }
        }, v_578);
      })), v_54.apply(this, arguments);
    }
    function v_55(arg_607, arg_608) {
      return v_56.apply(this, arguments);
    }
    function v_56() {
      return v_56 = Object(v_18.a)(Object(v_17.a)().mark(function v_613(arg_611, arg_612) {
        var v_614,
          v_615,
          v_616 = arguments;
        return Object(v_17.a)().wrap(function (arg_623) {
          for (;;) switch (arg_623.prev = arg_623.next) {
            case 0:
              return v_614 = v_616.length > 2 && void 0 !== v_616[2] ? v_616[2] : [], arg_623.next = 3, v_53(arg_612, v_614);
            case 3:
              return v_615 = arg_623.sent, arg_623.next = 6, v_51(v_615, arg_611);
            case 6:
            case "end":
              return arg_623.stop();
          }
        }, v_613);
      })), v_56.apply(this, arguments);
    }
    function v_57(arg_625) {
      return v_58.apply(this, arguments);
    }
    function v_58() {
      return v_58 = Object(v_18.a)(Object(v_17.a)().mark(function v_628(arg_627) {
        var v_629,
          v_630,
          v_631,
          v_632,
          v_633,
          v_634,
          v_635 = arguments;
        return Object(v_17.a)().wrap(function (arg_645) {
          for (;;) switch (arg_645.prev = arg_645.next) {
            case 0:
              return v_629 = v_635.length > 1 && void 0 !== v_635[1] ? v_635[1] : [], arg_645.next = 3, Promise.resolve().then(arg_15.t.bind(null, "e8ae", 7));
            case 3:
              return v_630 = arg_645.sent, v_631 = v_630.default || v_630, v_632 = new v_631.Workbook(), v_633 = v_632.addWorksheet("Report"), (v_634 = Array.isArray(v_629) ? v_629 : []).forEach(function (arg_647) {
                v_633.addRow((Array.isArray(arg_647) ? arg_647 : [arg_647]).map(v_24));
              }), v_633.columns = v_26(v_634), v_634.length && (v_633.getRow(1).font = {
                bold: !0,
                size: 14
              }, v_633.getRow(1).alignment = {
                vertical: "middle",
                horizontal: "center"
              }, v_633.getRow(1).height = 26), v_634.length > 1 && (v_633.getRow(2).font = {
                bold: !0,
                color: {
                  argb: "FF1F2937"
                }
              }, v_633.getRow(2).fill = {
                type: "pattern",
                pattern: "solid",
                fgColor: {
                  argb: "FFEAF3FB"
                }
              }), v_633.eachRow(function (arg_649) {
                arg_649.eachCell(function (arg_651) {
                  arg_651.border = {
                    top: {
                      style: "thin",
                      color: {
                        argb: "FFD9DFE8"
                      }
                    },
                    left: {
                      style: "thin",
                      color: {
                        argb: "FFD9DFE8"
                      }
                    },
                    bottom: {
                      style: "thin",
                      color: {
                        argb: "FFD9DFE8"
                      }
                    },
                    right: {
                      style: "thin",
                      color: {
                        argb: "FFD9DFE8"
                      }
                    }
                  }, arg_651.alignment = {
                    vertical: "middle",
                    wrapText: !0
                  };
                });
              }), arg_645.next = 15, v_51(v_632, arg_627);
            case 15:
            case "end":
              return arg_645.stop();
          }
        }, v_628);
      })), v_58.apply(this, arguments);
    }
    arg_14.default = {
      exportReportTable: v_57,
      exportReportWorkbook: v_55
    };
  },
  a9c5: function (arg_653, arg_654, arg_655) {
    'use strict';

    arg_655.r(arg_654), arg_655("a4d3"), arg_655("e01a"), arg_655("99af"), arg_655("4de4"), arg_655("caad"), arg_655("b0c0"), arg_655("d3b7"), arg_655("498a"), arg_655("cc71"), arg_655("c5d0"), arg_655("0643"), arg_655("2382");
    var v_656 = arg_655("2909"),
      v_657 = arg_655("53ca"),
      v_658 = arg_655("c7eb"),
      v_659 = arg_655("1da1"),
      v_660 = arg_655("5530"),
      v_661 = (arg_655("d9e2"), arg_655("7db0"), arg_655("a630"), arg_655("a15b"), arg_655("d81d"), arg_655("14d9"), arg_655("13d5"), arg_655("fb6a"), arg_655("a434"), arg_655("e9c4"), arg_655("a9e3"), arg_655("f00c"), arg_655("b64b"), arg_655("ac1f"), arg_655("00b4"), arg_655("25f0"), arg_655("6062"), arg_655("1e70"), arg_655("79a4"), arg_655("c1a1"), arg_655("8b00"), arg_655("a4e7"), arg_655("1e5a"), arg_655("72c3"), arg_655("2532"), arg_655("3ca3"), arg_655("466d"), arg_655("5319"), arg_655("1276"), arg_655("2ca0"), arg_655("fffc"), arg_655("4e3e"), arg_655("a573"), arg_655("9d4a"), arg_655("9a9a"), arg_655("159b"), arg_655("ddb0"), arg_655("2b3d"), arg_655("bf19"), arg_655("9861"), arg_655("88a7"), arg_655("271a"), arg_655("5494"), arg_655("8f16")),
      v_662 = arg_655("913d"),
      v_663 = arg_655("b6fc"),
      v_664 = arg_655("3bef"),
      v_665 = (arg_655("8ea8"), arg_655("c1df")),
      v_666 = arg_655.n(v_665),
      v_667 = arg_655("41b1"),
      v_668 = arg_655("45d4"),
      v_669 = arg_655("2a66"),
      v_670 = arg_655("9374"),
      v_671 = arg_655("28e6"),
      v_672 = arg_655("dd2d"),
      v_673 = arg_655("ce9d"),
      v_674 = arg_655("1432"),
      v_675 = function () {
        return {
          range: "last24h",
          periodType: "day",
          periodDate: v_666()().format("YYYY-MM-DD"),
          periodOffset: 0,
          shiftName: "day",
          shift: {
            start: "08:00",
            end: "20:00"
          },
          deviceUuids: [],
          dataUuids: [],
          groupBy: "none",
          aggregate: "none",
          aggregateField: "dataValue",
          sampleIntervalSeconds: 0,
          externalTable: "",
          externalColumns: [],
          externalTimeColumn: "",
          externalDeviceColumn: "",
          externalDataColumn: "",
          externalSql: "",
          externalSqlMode: !1,
          limit: 200
        };
      },
      v_676 = [{
        group: "统计聚合",
        items: [{
          name: "SUM",
          syntax: "=SUM(C3:C3)",
          desc: "区间内数值求和"
        }, {
          name: "AVERAGE",
          syntax: "=AVERAGE(C3:C3)",
          desc: "区间内数值平均值"
        }, {
          name: "AVG",
          syntax: "=AVG(C3:C3)",
          desc: "同 AVERAGE"
        }, {
          name: "COUNT",
          syntax: "=COUNT(C3:C3)",
          desc: "数值个数（不含文本、空值）"
        }, {
          name: "COUNTA",
          syntax: "=COUNTA(C3:C3)",
          desc: "非空单元格个数"
        }, {
          name: "MAX",
          syntax: "=MAX(C3:C3)",
          desc: "区间内最大值"
        }, {
          name: "MIN",
          syntax: "=MIN(C3:C3)",
          desc: "区间内最小值"
        }, {
          name: "COUNTIF",
          syntax: "=COUNTIF(C3:C3,\">0\")",
          desc: "按条件计数，条件支持 >、<、=、文本、通配符 *"
        }, {
          name: "COUNTIFS",
          syntax: "=COUNTIFS(C3:C3,\">0\",B3:B3,\"设备A\")",
          desc: "多条件计数"
        }, {
          name: "SUMIF",
          syntax: "=SUMIF(B3:B3,\"设备A\",C3:C3)",
          desc: "按条件对另一区间求和"
        }, {
          name: "SUMIFS",
          syntax: "=SUMIFS(C3:C3,B3:B3,\"设备A\",B3:B3,\"电表\")",
          desc: "多条件求和"
        }, {
          name: "AVERAGEIF",
          syntax: "=AVERAGEIF(B3:B3,\"设备A\",C3:C3)",
          desc: "按条件求平均"
        }, {
          name: "AVERAGEIFS",
          syntax: "=AVERAGEIFS(C3:C3,B3:B3,\"设备A\")",
          desc: "多条件求平均"
        }, {
          name: "FIRST",
          syntax: "=FIRST(C3:C3)",
          desc: "区间第一个值"
        }, {
          name: "LAST",
          syntax: "=LAST(C3:C3)",
          desc: "区间最后一个值"
        }, {
          name: "DELTA",
          syntax: "=DELTA(C3:C3)",
          desc: "首末差值（最后一行减第一行）"
        }]
      }, {
        group: "逻辑判断",
        items: [{
          name: "IF",
          syntax: "=IF(C3>0,C3,0)",
          desc: "条件成立返回真值，否则返回假值"
        }, {
          name: "IFERROR",
          syntax: "=IFERROR(C3,0)",
          desc: "值为错误时返回替代值"
        }, {
          name: "IFNA",
          syntax: "=IFNA(C3,0)",
          desc: "值为 #N/A 时返回替代值"
        }, {
          name: "SWITCH",
          syntax: "=SWITCH(A3,\"a\",1,\"b\",2,0)",
          desc: "多分支匹配，最后可带默认值"
        }, {
          name: "AND",
          syntax: "=AND(C3>0,B3>0)",
          desc: "所有条件都成立返回 TRUE"
        }, {
          name: "OR",
          syntax: "=OR(C3>0,B3>0)",
          desc: "任一条件成立返回 TRUE"
        }, {
          name: "NOT",
          syntax: "=NOT(C3>0)",
          desc: "条件取反"
        }, {
          name: "TRUE",
          syntax: "=TRUE",
          desc: "逻辑真"
        }, {
          name: "FALSE",
          syntax: "=FALSE",
          desc: "逻辑假"
        }, {
          name: "ISBLANK",
          syntax: "=ISBLANK(C3)",
          desc: "是否为空"
        }, {
          name: "ISERROR",
          syntax: "=ISERROR(C3)",
          desc: "是否为错误值"
        }, {
          name: "ISNUMBER",
          syntax: "=ISNUMBER(C3)",
          desc: "是否为数字"
        }, {
          name: "ISTEXT",
          syntax: "=ISTEXT(C3)",
          desc: "是否为文本"
        }]
      }, {
        group: "文本处理",
        items: [{
          name: "CONCAT",
          syntax: "=CONCAT(A3,\"-\",B3)",
          desc: "多个文本拼接（同 CONCATENATE）"
        }, {
          name: "CONCATENATE",
          syntax: "=CONCATENATE(A3,B3)",
          desc: "多个文本拼接"
        }, {
          name: "LEFT",
          syntax: "=LEFT(A3,3)",
          desc: "从左侧截取指定个数文本，默认 1 个"
        }, {
          name: "RIGHT",
          syntax: "=RIGHT(A3,3)",
          desc: "从右侧截取指定个数文本，默认 1 个"
        }, {
          name: "LEN",
          syntax: "=LEN(A3)",
          desc: "文本长度"
        }, {
          name: "LOWER",
          syntax: "=LOWER(A3)",
          desc: "转小写"
        }, {
          name: "UPPER",
          syntax: "=UPPER(A3)",
          desc: "转大写"
        }, {
          name: "TRIM",
          syntax: "=TRIM(A3)",
          desc: "去除首尾及多余空格"
        }, {
          name: "TEXT",
          syntax: "=TEXT({{recordTime}},\"yyyy-mm-dd hh:mm:ss\")",
          desc: "按格式转换数字或日期，格式符 yyyy/mm/dd/hh/mm/ss"
        }, {
          name: "VALUE",
          syntax: "=VALUE(A3)",
          desc: "文本转数字"
        }]
      }, {
        group: "日期时间",
        items: [{
          name: "NOW",
          syntax: "=NOW()",
          desc: "当前时间"
        }, {
          name: "TODAY",
          syntax: "=TODAY()",
          desc: "今天零点"
        }, {
          name: "YEAR",
          syntax: "=YEAR(C3)",
          desc: "取年份"
        }, {
          name: "MONTH",
          syntax: "=MONTH(C3)",
          desc: "取月份"
        }, {
          name: "DAY",
          syntax: "=DAY(C3)",
          desc: "取日"
        }, {
          name: "DATE",
          syntax: "=DATE(2026,1,15)",
          desc: "按年月日生成日期"
        }]
      }, {
        group: "数学计算",
        items: [{
          name: "ABS",
          syntax: "=ABS(C3)",
          desc: "绝对值"
        }, {
          name: "SIGN",
          syntax: "=SIGN(C3)",
          desc: "取符号（1/0/-1）"
        }, {
          name: "MOD",
          syntax: "=MOD(C3,2)",
          desc: "取余数"
        }, {
          name: "POWER",
          syntax: "=POWER(C3,2)",
          desc: "乘方"
        }, {
          name: "SQRT",
          syntax: "=SQRT(C3)",
          desc: "平方根"
        }, {
          name: "PI",
          syntax: "=PI()",
          desc: "圆周率"
        }, {
          name: "INT",
          syntax: "=INT(C3)",
          desc: "向下取整"
        }, {
          name: "CEILING",
          syntax: "=CEILING(C3,0.5)",
          desc: "向上取整到指定倍数（同 CEILING.MATH）"
        }, {
          name: "FLOOR",
          syntax: "=FLOOR(C3,0.5)",
          desc: "向下取整到指定倍数（同 FLOOR.MATH）"
        }, {
          name: "ROUND",
          syntax: "=ROUND(C3,2)",
          desc: "四舍五入到指定小数位"
        }, {
          name: "ROUNDDOWN",
          syntax: "=ROUNDDOWN(C3,2)",
          desc: "向下舍位"
        }, {
          name: "ROUNDUP",
          syntax: "=ROUNDUP(C3,2)",
          desc: "向上进位"
        }]
      }, {
        group: "查找引用",
        items: [{
          name: "MATCH",
          syntax: "=MATCH(\"设备A\",B3:B3,0)",
          desc: "查找位置，方式 0 精确（支持通配符）、1 小于等于、-1 大于等于"
        }, {
          name: "INDEX",
          syntax: "=INDEX(C3:C3,1,1)",
          desc: "返回区间中第几行第几列的值"
        }, {
          name: "VLOOKUP",
          syntax: "=VLOOKUP(\"设备A\",B3:C3,2,0)",
          desc: "按第一列查找并返回指定列的值，0 为精确匹配"
        }]
      }, {
        group: "点位取值",
        items: [{
          name: "TAG",
          syntax: "=TAG(\"点位UUID\")",
          desc: "取点位当前值"
        }, {
          name: "TAGTIME",
          syntax: "=TAGTIME(\"点位UUID\")",
          desc: "取点位当前值的时间"
        }]
      }, {
        group: "其他",
        items: [{
          name: "NA",
          syntax: "=NA()",
          desc: "返回 #N/A! 错误值"
        }, {
          name: "NULL",
          syntax: "=NULL",
          desc: "空值"
        }]
      }],
      v_677 = {
        name: "CustomReportDesigner",
        components: {
          ReportQueryControls: v_661.a,
          CustomReportExternalControls: v_662.a,
          CustomReportDataSourceManager: v_663.a,
          CustomReportRuntimePanel: v_664.a
        },
        data: function () {
          return {
            report: {},
            schema: {},
            fields: [],
            fieldSearch: "",
            fieldsLoading: !1,
            datasets: [],
            groups: [],
            datasetsLoading: !1,
            schemesLoading: !1,
            schemes: [],
            selectedSchemeUuid: void 0,
            schemeSaveVisible: !1,
            schemeName: "",
            schemeSaving: !1,
            previewLoading: !1,
            previewQueryGeneration: 0,
            fieldsGeneration: 0,
            previewComplete: !0,
            previewAggregated: !1,
            previewSourceRows: 0,
            previewError: "",
            refreshTimer: null,
            initializeGeneration: 0,
            rawPreviewRows: [],
            previewRows: [],
            saving: !1,
            publishing: !1,
            editorReady: !1,
            editor: null,
            charts: [],
            selectedChartId: "",
            formulaDraft: v_676[0].items[0].syntax,
            printOptions: {
              paperSize: "A4",
              orientation: "landscape",
              repeatHeader: !0,
              rowsPerPage: 0,
              headerText: "",
              footerText: ""
            },
            versionsVisible: !1,
            versionsLoading: !1,
            versions: [],
            dataset: "history",
            datasetOptions: {
              range: "last24h",
              periodType: "day",
              periodDate: v_666()().format("YYYY-MM-DD"),
              shiftName: "day",
              shift: {
                start: "08:00",
                end: "20:00"
              },
              deviceUuids: [],
              dataUuids: [],
              groupBy: "none",
              aggregate: "none",
              aggregateField: "dataValue",
              externalTable: "",
              externalColumns: [],
              externalTimeColumn: "",
              externalDeviceColumn: "",
              externalDataColumn: "",
              externalSql: "",
              externalSqlMode: !1,
              limit: 200
            },
            chartDraft: {
              type: "line",
              title: "",
              categoryField: "recordTime",
              valueFields: [],
              showLabels: !1
            },
            showDataSourcePanel: !1,
            propertyTab: "report",
            leftPanelWidth: 220,
            rightPanelWidth: 320,
            leftPanelCollapsed: !1,
            rightPanelCollapsed: !1,
            resizingPanel: "",
            runtimeOptions: {
              autoRefresh: !1,
              refreshSeconds: 10
            },
            images: [],
            parameters: [],
            conditionRules: [],
            schemeParameterValues: {},
            aiPromptVisible: !1,
            aiPrompt: "",
            aiLoading: !1,
            aiError: "",
            aiPlan: null,
            aiApplied: "",
            aiPendingImages: [],
            maxImages: 4,
            maxImageBytes: 4194304
          };
        },
        computed: {
          detailRowNumber: function () {
            return (Number(this.schema && this.schema.bindings && this.schema.bindings.detailRow) || 2) + 1;
          },
          aiContextText: function () {
            var v_709 = Array.isArray(this.fields) ? this.fields : [];
            if (!v_709.length) return this.$t("customReport.designerAiContextEmpty");
            var v_710 = v_709.slice(0, 6).map(function (arg_715) {
                return arg_715.label || arg_715.name;
              }).join("、"),
              v_711 = v_709.length > 6 ? this.$t("customReport.designerAiContextMore", {
                count: v_709.length - 6
              }) : "";
            return this.$t("customReport.designerAiContextValue", {
              count: v_709.length,
              fields: v_710 + v_711
            });
          },
          aiPlanCellCount: function () {
            if (!this.aiPlan) return 0;
            if (Array.isArray(this.aiPlan.cells)) return this.aiPlan.cells.length;
            if ("rows" === this.aiPlan.layout) return (this.aiPlan.columns || []).length;
            if ("panel" === this.aiPlan.layout) return (this.aiPlan.cards || []).length;
            if ("matrix" === this.aiPlan.layout) {
              var v_717 = Object(v_672.b)(this.aiPlan);
              return (v_717.rowFields || []).length + (v_717.buckets || []).length;
            }
            return 0;
          },
          aiPlanLayoutText: function () {
            var v_719 = this.aiPlan && this.aiPlan.layout;
            if (!v_719) return "";
            var v_720 = String(this.$i18n && this.$i18n.locale || "CN").toUpperCase(),
              v_721 = 0 === v_720.indexOf("CN"),
              v_722 = v_720.indexOf("TW") >= 0 || v_720.indexOf("HANT") >= 0;
            return {
              rows: v_722 ? "時間縱向明細" : v_721 ? "时间纵向明细" : "Row detail",
              matrix: v_722 ? "橫向時間矩陣" : v_721 ? "横向时间矩阵" : "Time matrix",
              panel: v_722 ? "單值看板" : v_721 ? "单值看板" : "Value panel"
            }[v_719] || v_719;
          },
          aiPlanChartCount: function () {
            return this.aiPlan && Array.isArray(this.aiPlan.charts) ? this.aiPlan.charts.length : 0;
          },
          aiPlanRuleCount: function () {
            return this.aiPlan && Array.isArray(this.aiPlan.conditionalRules) ? this.aiPlan.conditionalRules.length : 0;
          },
          aiPlanParamCount: function () {
            return this.aiPlan && Array.isArray(this.aiPlan.parameters) ? this.aiPlan.parameters.length : 0;
          },
          aiPlanJson: function () {
            if (!this.aiPlan) return "";
            try {
              return JSON.stringify(this.aiPlan, null, 2);
            } catch (v_727) {
              return "";
            }
          },
          formulaCatalogGroups: function () {
            var v_729 = {
              "统计聚合": this.$t("customReport.designerFormulaGroupStat"),
              "逻辑判断": this.$t("customReport.formulaGroupLogic"),
              "文本处理": this.$t("customReport.formulaGroupText"),
              "日期时间": this.$t("customReport.formulaGroupDateTime"),
              "数学计算": this.$t("customReport.formulaGroupMath"),
              "查找引用": this.$t("customReport.formulaGroupLookup"),
              "点位取值": this.$t("customReport.formulaGroupTagValue"),
              "其他": this.$t("customReport.formulaGroupOther")
            };
            return v_676.map(function (arg_731) {
              return Object(v_660.a)(Object(v_660.a)({}, arg_731), {}, {
                group: v_729[arg_731.group] || arg_731.group
              });
            });
          },
          catalogTextMap: function () {
            var v_733 = {};
            return v_676.forEach(function (arg_735) {
              return arg_735.items.forEach(function (arg_737) {
                v_733[arg_737.syntax] = "".concat(arg_737.name, " ").concat(arg_737.desc, " ").concat(arg_737.syntax).toLowerCase();
              });
            }), v_733;
          },
          selectedFormulaDoc: function () {
            for (var v_739 = this, v_740 = 0, v_741 = v_676; v_740 < v_741.length; v_740++) {
              var v_742 = v_741[v_740],
                v_743 = v_742.items.find(function (arg_749) {
                  return arg_749.syntax === v_739.formulaDraft;
                });
              if (v_743) return Object(v_660.a)(Object(v_660.a)({}, v_743), {}, {
                group: this.translateFormulaGroup(v_742.group),
                desc: this.translateFormulaDesc(v_743.name, v_743.desc)
              });
            }
            return null;
          },
          selectedFormulaSyntax: function () {
            return this.selectedFormulaDoc ? this.adaptFormulaRows(this.selectedFormulaDoc.syntax) : "";
          },
          filteredFields: function () {
            var v_751 = this.fieldSearch.trim().toLowerCase();
            return v_751 ? this.fields.filter(function (arg_753) {
              return "".concat(arg_753.label || "", " ").concat(arg_753.name || "").toLowerCase().includes(v_751);
            }) : this.fields;
          },
          numericFields: function () {
            return this.fields.filter(function (arg_755) {
              return ["number", "numeric", "integer", "float"].includes(String(arg_755.type).toLowerCase());
            });
          },
          datasetLabel: function () {
            var v_757 = this,
              v_758 = this.datasets.find(function (arg_761) {
                return arg_761.name === v_757.dataset;
              });
            return v_758 ? v_758.label || v_758.name : this.dataset;
          },
          isExternalDataset: function () {
            return String(this.dataset || "").startsWith("external:");
          },
          periodLabel: function () {
            var v_763 = {
              shift: this.$t("customReport.periodShift"),
              day: this.$t("customReport.periodDay"),
              week: this.$t("customReport.periodWeek"),
              month: this.$t("customReport.periodMonth"),
              quarter: this.$t("customReport.periodQuarter"),
              year: this.$t("customReport.periodYear"),
              custom: this.$t("customReport.periodCustom")
            };
            return "realtime" === this.dataset ? this.$t("customReport.periodRealtime") : v_763[this.datasetOptions.periodType] || this.$t("customReport.periodLast24h");
          },
          versionColumns: function () {
            return [{
              title: this.$t("customReport.versionLabel"),
              dataIndex: "version",
              key: "version",
              width: 90
            }, {
              title: this.$t("customReport.publishedAt"),
              dataIndex: "publishedAt",
              key: "publishedAt",
              scopedSlots: {
                customRender: "publishedAt"
              }
            }, {
              title: this.$t("customReport.publishedBy"),
              dataIndex: "publishedByName",
              key: "publishedByName"
            }, {
              title: this.$t("customReport.versionAction"),
              key: "action",
              scopedSlots: {
                customRender: "versionActions"
              },
              width: 130
            }];
          },
          designerPaneStyle: function () {
            return {
              "--report-left-pane": this.leftPanelCollapsed ? "0px" : "".concat(this.leftPanelWidth, "px"),
              "--report-right-pane": this.rightPanelCollapsed ? "0px" : "".concat(this.rightPanelWidth, "px")
            };
          }
        },
        watch: {
          "$route.params.uuid": function () {
            this.initializeDesigner();
          },
          "runtimeOptions.autoRefresh": function () {
            this.scheduleRefresh();
          },
          "runtimeOptions.refreshSeconds": function () {
            this.scheduleRefresh();
          }
        },
        mounted: function () {
          this.restorePanelLayout(), this.chartDraft.title = this.$t("customReport.designerChartDefault"), this.initializeDesigner();
        },
        beforeDestroy: function () {
          this.initializeGeneration += 1, this.previewQueryGeneration += 1, this.fieldsGeneration += 1, this.stopPanelResize(), this.clearRefreshTimer(), this.editor && (this.editor.destroy(), this.editor = null);
        },
        methods: {
          restorePanelLayout: function () {
            try {
              var v_765 = JSON.parse(window.localStorage.getItem("customReportDesignerPanels") || "{}");
              Number.isFinite(v_765.leftPanelWidth) && (this.leftPanelWidth = Math.min(Math.max(v_765.leftPanelWidth, 176), 420)), Number.isFinite(v_765.rightPanelWidth) && (this.rightPanelWidth = Math.min(Math.max(v_765.rightPanelWidth, 260), 500)), this.leftPanelCollapsed = Boolean(v_765.leftPanelCollapsed), this.rightPanelCollapsed = Boolean(v_765.rightPanelCollapsed);
            } catch (v_767) {}
          },
          translateFormulaGroup: function (arg_769) {
            return {
              "统计聚合": this.$t("customReport.designerFormulaGroupStat"),
              "逻辑判断": this.$t("customReport.formulaGroupLogic"),
              "文本处理": this.$t("customReport.formulaGroupText"),
              "日期时间": this.$t("customReport.formulaGroupDateTime"),
              "数学计算": this.$t("customReport.formulaGroupMath"),
              "查找引用": this.$t("customReport.formulaGroupLookup"),
              "点位取值": this.$t("customReport.formulaGroupTagValue"),
              "其他": this.$t("customReport.formulaGroupOther")
            }[arg_769] || arg_769;
          },
          translateFormulaDesc: function (arg_771, arg_772) {
            var v_773 = {
              SUM: {
                CN: "区间内数值求和",
                US: "Sum of values in range",
                HK: "區間內數值求和"
              },
              AVERAGE: {
                CN: "区间内数值平均值",
                US: "Average of values in range",
                HK: "區間內數值平均值"
              },
              AVG: {
                CN: "同 AVERAGE",
                US: "Same as AVERAGE",
                HK: "同 AVERAGE"
              },
              COUNT: {
                CN: "数值个数（不含文本、空值）",
                US: "Count of numeric cells (excluding text/empty)",
                HK: "數值個數（不含文本、空值）"
              },
              COUNTA: {
                CN: "非空单元格个数",
                US: "Count of non-empty cells",
                HK: "非空單元格個數"
              },
              MAX: {
                CN: "区间内最大值",
                US: "Maximum value in range",
                HK: "區間內最大值"
              },
              MIN: {
                CN: "区间内最小值",
                US: "Minimum value in range",
                HK: "區間內最小值"
              },
              COUNTIF: {
                CN: "按条件计数，条件支持 >、<、=、文本、通配符 *",
                US: "Count by condition, supports >,<,=,text,wildcard *",
                HK: "按條件計數，條件支持 >、<、=、文本、通配符 *"
              },
              COUNTIFS: {
                CN: "多条件计数",
                US: "Count by multiple conditions",
                HK: "多條件計數"
              },
              SUMIF: {
                CN: "按条件对另一区间求和",
                US: "Sum another range by condition",
                HK: "按條件對另一區間求和"
              },
              SUMIFS: {
                CN: "多条件求和",
                US: "Sum by multiple conditions",
                HK: "多條件求和"
              },
              AVERAGEIF: {
                CN: "按条件求平均",
                US: "Average by condition",
                HK: "按條件求平均"
              },
              AVERAGEIFS: {
                CN: "多条件求平均",
                US: "Average by multiple conditions",
                HK: "多條件求平均"
              },
              FIRST: {
                CN: "区间第一个值",
                US: "First value in range",
                HK: "區間第一個值"
              },
              LAST: {
                CN: "区间最后一个值",
                US: "Last value in range",
                HK: "區間最後一個值"
              },
              DELTA: {
                CN: "首末差值（最后一行减第一行）",
                US: "Delta (last row minus first row)",
                HK: "首末差值（最後一行減第一行）"
              },
              IF: {
                CN: "条件成立返回真值，否则返回假值",
                US: "Return true value if condition met, else false value",
                HK: "條件成立返回真值，否則返回假值"
              },
              IFERROR: {
                CN: "值为错误时返回替代值",
                US: "Return fallback value when error",
                HK: "值為錯誤時返回替代值"
              },
              IFNA: {
                CN: "值为 #N/A 时返回替代值",
                US: "Return fallback value when #N/A",
                HK: "值為 #N/A 時返回替代值"
              },
              SWITCH: {
                CN: "多分支匹配，最后可带默认值",
                US: "Multi-branch match, last can be default",
                HK: "多分支匹配，最後可帶默認值"
              },
              AND: {
                CN: "所有条件都成立返回 TRUE",
                US: "TRUE if all conditions met",
                HK: "所有條件都成立返回 TRUE"
              },
              OR: {
                CN: "任一条件成立返回 TRUE",
                US: "TRUE if any condition met",
                HK: "任一條件成立返回 TRUE"
              },
              NOT: {
                CN: "条件取反",
                US: "Negate condition",
                HK: "條件取反"
              },
              TRUE: {
                CN: "逻辑真",
                US: "Logical true",
                HK: "邏輯真"
              },
              FALSE: {
                CN: "逻辑假",
                US: "Logical false",
                HK: "邏輯假"
              },
              ISBLANK: {
                CN: "是否为空",
                US: "Whether cell is blank",
                HK: "是否為空"
              },
              ISERROR: {
                CN: "是否为错误值",
                US: "Whether cell is error",
                HK: "是否為錯誤值"
              },
              ISNUMBER: {
                CN: "是否为数字",
                US: "Whether cell is number",
                HK: "是否為數字"
              },
              ISTEXT: {
                CN: "是否为文本",
                US: "Whether cell is text",
                HK: "是否為文本"
              },
              CONCAT: {
                CN: "多个文本拼接（同 CONCATENATE）",
                US: "Concatenate strings (same as CONCATENATE)",
                HK: "多個文本拼接（同 CONCATENATE）"
              },
              CONCATENATE: {
                CN: "多个文本拼接",
                US: "Concatenate strings",
                HK: "多個文本拼接"
              },
              LEFT: {
                CN: "从左侧截取指定个数文本，默认 1 个",
                US: "Extract left N chars, default 1",
                HK: "從左側截取指定個數文本，默認 1 個"
              },
              RIGHT: {
                CN: "从右侧截取指定个数文本，默认 1 个",
                US: "Extract right N chars, default 1",
                HK: "從右側截取指定個數文本，默認 1 個"
              },
              LEN: {
                CN: "文本长度",
                US: "Text length",
                HK: "文本長度"
              },
              LOWER: {
                CN: "转小写",
                US: "To lowercase",
                HK: "轉小寫"
              },
              UPPER: {
                CN: "转大写",
                US: "To uppercase",
                HK: "轉大寫"
              },
              TRIM: {
                CN: "去除首尾及多余空格",
                US: "Remove leading/trailing/excess spaces",
                HK: "去除首尾及多餘空格"
              },
              TEXT: {
                CN: "按格式转换数字或日期，格式符 yyyy/mm/dd/hh/mm/ss",
                US: "Format number or date, tokens yyyy/mm/dd/hh/mm/ss",
                HK: "按格式轉換數字或日期，格式符 yyyy/mm/dd/hh/mm/ss"
              },
              VALUE: {
                CN: "文本转数字",
                US: "Text to number",
                HK: "文本轉數字"
              },
              NOW: {
                CN: "当前时间",
                US: "Current time",
                HK: "當前時間"
              },
              TODAY: {
                CN: "今天零点",
                US: "Today at midnight",
                HK: "今天零點"
              },
              YEAR: {
                CN: "取年份",
                US: "Extract year",
                HK: "取年份"
              },
              MONTH: {
                CN: "取月份",
                US: "Extract month",
                HK: "取月份"
              },
              DAY: {
                CN: "取日",
                US: "Extract day",
                HK: "取日"
              },
              DATE: {
                CN: "按年月日生成日期",
                US: "Build date from year,month,day",
                HK: "按年月日生成日期"
              },
              ABS: {
                CN: "绝对值",
                US: "Absolute value",
                HK: "絕對值"
              },
              SIGN: {
                CN: "取符号（1/0/-1）",
                US: "Sign of number (1/0/-1)",
                HK: "取符號（1/0/-1）"
              },
              MOD: {
                CN: "取余数",
                US: "Modulo (remainder)",
                HK: "取餘數"
              },
              POWER: {
                CN: "乘方",
                US: "Power",
                HK: "乘方"
              },
              SQRT: {
                CN: "平方根",
                US: "Square root",
                HK: "平方根"
              },
              PI: {
                CN: "圆周率",
                US: "Pi",
                HK: "圓周率"
              },
              INT: {
                CN: "向下取整",
                US: "Round down to integer",
                HK: "向下取整"
              },
              CEILING: {
                CN: "向上取整到指定倍数（同 CEILING.MATH）",
                US: "Round up to multiple (same as CEILING.MATH)",
                HK: "向上取整到指定倍數（同 CEILING.MATH）"
              },
              FLOOR: {
                CN: "向下取整到指定倍数（同 FLOOR.MATH）",
                US: "Round down to multiple (same as FLOOR.MATH)",
                HK: "向下取整到指定倍數（同 FLOOR.MATH）"
              },
              ROUND: {
                CN: "四舍五入到指定小数位",
                US: "Round to decimal places",
                HK: "四捨五入到指定小數位"
              },
              ROUNDDOWN: {
                CN: "向下舍位",
                US: "Round down",
                HK: "向下捨位"
              },
              ROUNDUP: {
                CN: "向上进位",
                US: "Round up",
                HK: "向上進位"
              },
              MATCH: {
                CN: "查找位置，方式 0 精确（支持通配符）、1 小于等于、-1 大于等于",
                US: "Find position, mode 0 exact(wildcard),1 <=,-1 >=",
                HK: "查找位置，方式 0 精確（支持通配符）、1 小於等於、-1 大於等於"
              },
              INDEX: {
                CN: "返回区间中第几行第几列的值",
                US: "Return value at row,column in range",
                HK: "返回區間中第幾行第幾列的值"
              },
              VLOOKUP: {
                CN: "按第一列查找并返回指定列的值，0 为精确匹配",
                US: "Lookup first col, return col N value, 0=exact",
                HK: "按第一列查找並返回指定列的值，0 為精確匹配"
              },
              TAG: {
                CN: "取点位当前值",
                US: "Get tag current value",
                HK: "取點位當前值"
              },
              TAGTIME: {
                CN: "取点位当前值的时间",
                US: "Get tag value timestamp",
                HK: "取點位當前值的時間"
              },
              NA: {
                CN: "返回 #N/A! 错误值",
                US: "Return #N/A! error",
                HK: "返回 #N/A! 錯誤值"
              },
              NULL: {
                CN: "空值",
                US: "Null value",
                HK: "空值"
              }
            }[arg_771];
            return v_773 && (v_773[this.$i18n && this.$i18n.locale ? this.$i18n.locale : "CN"] || v_773.CN) || arg_772;
          },
          savePanelLayout: function () {
            try {
              window.localStorage.setItem("customReportDesignerPanels", JSON.stringify({
                leftPanelWidth: this.leftPanelWidth,
                rightPanelWidth: this.rightPanelWidth,
                leftPanelCollapsed: this.leftPanelCollapsed,
                rightPanelCollapsed: this.rightPanelCollapsed
              }));
            } catch (v_777) {}
          },
          refreshEditorLayout: function () {
            this.$nextTick(function () {
              window.requestAnimationFrame(function () {
                return window.dispatchEvent(new Event("resize"));
              });
            });
          },
          togglePanel: function (arg_779) {
            "left" === arg_779 ? this.leftPanelCollapsed = !this.leftPanelCollapsed : this.rightPanelCollapsed = !this.rightPanelCollapsed, this.savePanelLayout(), this.refreshEditorLayout();
          },
          startPanelResize: function (arg_781, arg_782) {
            0 === arg_782.button && this.$refs.designerBody && (arg_782.preventDefault(), this.resizingPanel = arg_781, document.body.classList.add("report-panel-resizing"), document.addEventListener("mousemove", this.resizePanel), document.addEventListener("mouseup", this.stopPanelResize));
          },
          resizePanel: function (arg_785) {
            var v_786 = this.$refs.designerBody;
            if (v_786 && this.resizingPanel) {
              var v_787 = v_786.getBoundingClientRect().width,
                v_788 = 360 + ("left" === this.resizingPanel ? this.rightPanelCollapsed ? 0 : this.rightPanelWidth : this.leftPanelCollapsed ? 0 : this.leftPanelWidth);
              "left" === this.resizingPanel ? this.leftPanelWidth = Math.min(Math.max(arg_785.clientX - v_786.getBoundingClientRect().left, 176), Math.min(420, v_787 - v_788)) : this.rightPanelWidth = Math.min(Math.max(v_786.getBoundingClientRect().right - arg_785.clientX, 260), Math.min(500, v_787 - v_788)), this.refreshEditorLayout();
            }
          },
          stopPanelResize: function () {
            this.resizingPanel && (this.resizingPanel = "", document.body.classList.remove("report-panel-resizing"), document.removeEventListener("mousemove", this.resizePanel), document.removeEventListener("mouseup", this.stopPanelResize), this.savePanelLayout(), this.refreshEditorLayout());
          },
          handleDesignerMenu: function (arg_793) {
            var v_794 = this,
              v_795 = {
                back: this.backToList,
                properties: this.openReportProperties,
                save: this.save,
                copy: this.copyTemplate,
                import: this.openImport,
                export: this.exportTemplate,
                jsonImport: this.openJsonImport,
                jsonExport: this.exportSchemaJson,
                image: this.openImageImport,
                chart: this.openChartProperties,
                query: function () {
                  v_794.showDataSourcePanel = !0;
                },
                preview: this.preview,
                publish: this.publish,
                sources: function () {
                  return v_794.$refs.dataSourceManager.open();
                },
                versions: this.openVersions,
                runtime: function () {
                  return v_794.$refs.runtimePanel.open(v_794.report.uuid, v_794.report.name);
                }
              };
            v_795[arg_793.key] && v_795[arg_793.key]();
          },
          initializeDesigner: function () {
            var v_799 = this;
            return Object(v_659.a)(Object(v_658.a)().mark(function v_801() {
              var v_802;
              return Object(v_658.a)().wrap(function (arg_805) {
                for (;;) switch (arg_805.prev = arg_805.next) {
                  case 0:
                    return v_802 = ++v_799.initializeGeneration, arg_805.prev = 1, v_799.clearRefreshTimer(), v_799.editor && v_799.editor.destroy(), v_799.editor = null, v_799.editorReady = !1, v_799.invalidatePreview(), arg_805.next = 9, v_799.load(v_802);
                  case 9:
                    if (v_802 === v_799.initializeGeneration) {
                      arg_805.next = 11;
                      break;
                    }
                    return arg_805.abrupt("return");
                  case 11:
                    return arg_805.next = 13, v_799.loadDatasets();
                  case 13:
                    return arg_805.next = 15, v_799.loadGroups();
                  case 15:
                    return arg_805.next = 17, v_799.loadSchemes();
                  case 17:
                    if (v_802 === v_799.initializeGeneration) {
                      arg_805.next = 19;
                      break;
                    }
                    return arg_805.abrupt("return");
                  case 19:
                    return arg_805.next = 21, v_799.loadFields();
                  case 21:
                    if (v_802 === v_799.initializeGeneration) {
                      arg_805.next = 23;
                      break;
                    }
                    return arg_805.abrupt("return");
                  case 23:
                    return arg_805.next = 25, v_799.loadPreviewRows();
                  case 25:
                    if (v_802 === v_799.initializeGeneration) {
                      arg_805.next = 27;
                      break;
                    }
                    return arg_805.abrupt("return");
                  case 27:
                    return arg_805.next = 29, v_799.$nextTick();
                  case 29:
                    return arg_805.next = 31, v_799.mountEditor(v_802);
                  case 31:
                    v_802 === v_799.initializeGeneration && v_799.scheduleRefresh(), arg_805.next = 37;
                    break;
                  case 34:
                    arg_805.prev = 34, arg_805.t0 = arg_805.catch(1), v_802 === v_799.initializeGeneration && v_799.$message.error(v_799.$t("customReport.designerLoadReportFailed"));
                  case 37:
                  case "end":
                    return arg_805.stop();
                }
              }, v_801, null, [[1, 34]]);
            }))();
          },
          load: function () {
            var v_807 = arguments,
              v_808 = this;
            return Object(v_659.a)(Object(v_658.a)().mark(function v_811() {
              var v_812, v_813, v_814, v_815;
              return Object(v_658.a)().wrap(function (arg_821) {
                for (;;) switch (arg_821.prev = arg_821.next) {
                  case 0:
                    return v_812 = v_807.length > 0 && void 0 !== v_807[0] ? v_807[0] : v_808.initializeGeneration, arg_821.next = 3, Object(v_667.l)(v_808.$route.params.uuid);
                  case 3:
                    if (v_813 = arg_821.sent, v_812 === v_808.initializeGeneration) {
                      arg_821.next = 6;
                      break;
                    }
                    return arg_821.abrupt("return");
                  case 6:
                    if ((v_814 = v_813 && v_813.data) && 0 === Number(v_814.code) && v_814.data) {
                      arg_821.next = 9;
                      break;
                    }
                    throw new Error(v_814 && (v_814.error || v_814.msg) || "报表不存在或无权访问");
                  case 9:
                    v_808.report = v_814.data, arg_821.prev = 10, v_808.schema = Object(v_671.a)("string" == typeof v_808.report.schema ? JSON.parse(v_808.report.schema) : v_808.report.schema || {}), arg_821.next = 17;
                    break;
                  case 14:
                    throw arg_821.prev = 14, arg_821.t0 = arg_821.catch(10), new Error("报表模板损坏，请从有效版本恢复");
                  case 17:
                    v_808.dataset = v_808.schema.dataset || "history", v_808.schemeParameterValues = {}, v_808.datasetOptions = Object(v_660.a)(Object(v_660.a)({}, v_675()), v_808.schema.datasetOptions || {}), v_808.datasetOptions.deviceUuids = v_808.datasetOptions.deviceUuids || v_808.datasetOptions.deviceUuidsText || [], v_808.datasetOptions.dataUuids = v_808.datasetOptions.dataUuids || v_808.datasetOptions.dataUuidsText || [], delete v_808.datasetOptions.deviceUuidsText, delete v_808.datasetOptions.dataUuidsText, v_808.datasetOptions.limit = Number(v_808.datasetOptions.limit) || 200, v_808.runtimeOptions = Object(v_660.a)({
                      autoRefresh: !1,
                      refreshSeconds: 10
                    }, v_808.schema.runtime || {}), v_808.runtimeOptions.refreshSeconds = Math.min(Math.max(Number(v_808.runtimeOptions.refreshSeconds) || 10, 1), 3600), v_808.images = Array.isArray(v_808.schema.images) ? v_808.schema.images.map(function (arg_823) {
                      return Object(v_660.a)({}, arg_823);
                    }) : [], v_808.printOptions = Object(v_660.a)(Object(v_660.a)({}, {
                      paperSize: "A4",
                      orientation: "landscape",
                      repeatHeader: !0,
                      rowsPerPage: 0,
                      headerText: "",
                      footerText: ""
                    }), v_808.schema.print || {}), v_808.printOptions.rowsPerPage = Number(v_808.printOptions.rowsPerPage) || 0, v_808.charts = Array.isArray(v_808.schema.charts) ? v_808.schema.charts.map(function (arg_825) {
                      return Object(v_660.a)({}, arg_825);
                    }) : [], v_808.selectedChartId = "", v_808.chartDraft = {
                      type: "line",
                      title: "趋势图",
                      categoryField: "recordTime",
                      valueFields: [],
                      showLabels: !1
                    }, (v_815 = Array.isArray(v_808.schema.charts) ? v_808.schema.charts[0] : null) && (v_808.chartDraft = Object(v_660.a)(Object(v_660.a)({}, v_808.chartDraft), {}, {
                      type: v_815.type || v_808.chartDraft.type,
                      title: v_815.title || v_808.chartDraft.title,
                      categoryField: v_815.categoryField || v_808.chartDraft.categoryField,
                      valueFields: Array.isArray(v_815.valueFields) ? v_815.valueFields.slice() : [],
                      showLabels: Boolean(v_815.showLabels)
                    }), v_808.selectedChartId = v_815.id || ""), v_808.parameters = v_808.normaliseParameters(v_808.schema.parameters), v_808.conditionRules = v_808.normaliseConditionRules(v_808.schema.conditionalRules);
                  case 37:
                  case "end":
                    return arg_821.stop();
                }
              }, v_811, null, [[10, 14]]);
            }))();
          },
          normaliseParameters: function (arg_827) {
            return Array.isArray(arg_827) ? arg_827.filter(function (arg_829) {
              return arg_829 && arg_829.name;
            }).map(function (arg_831, arg_832) {
              return {
                name: String(arg_831.name),
                label: arg_831.label || arg_831.name,
                type: arg_831.type || "text",
                required: Boolean(arg_831.required),
                defaultValue: void 0 !== arg_831.defaultValue ? arg_831.defaultValue : void 0 !== arg_831.default ? arg_831.default : "",
                optionsText: Array.isArray(arg_831.options) ? arg_831.options.join(",") : "",
                _key: "".concat(arg_831.name, "-").concat(arg_832, "-").concat(Date.now())
              };
            }) : [];
          },
          serialiseParameters: function () {
            var v_835 = new Set();
            return this.parameters.map(function (arg_837) {
              var v_838 = String(arg_837.name || "").trim();
              if (!/^[A-Za-z][A-Za-z0-9_.-]{0,63}$/.test(v_838)) throw new Error("参数名无效：".concat(v_838 || "空名称"));
              if (v_835.has(v_838)) throw new Error("参数名重复：".concat(v_838));
              v_835.add(v_838);
              var v_839 = {
                name: v_838,
                label: String(arg_837.label || v_838).trim(),
                type: arg_837.type || "text",
                required: Boolean(arg_837.required),
                defaultValue: arg_837.defaultValue
              };
              return "select" !== v_839.type && "multiSelect" !== v_839.type || (v_839.options = String(arg_837.optionsText || "").split(/[，,\n]/).map(function (arg_843) {
                return arg_843.trim();
              }).filter(Boolean)), v_839;
            });
          },
          normaliseConditionRules: function (arg_845) {
            return (Array.isArray(arg_845) ? arg_845 : []).map(function (arg_847, arg_848) {
              return {
                field: String(arg_847.field || ""),
                operator: arg_847.operator || "eq",
                value: void 0 === arg_847.value || null === arg_847.value ? "" : String(arg_847.value),
                style: {
                  color: arg_847.style && arg_847.style.color || "#cf1322",
                  background: arg_847.style && arg_847.style.background || "#fff1f0",
                  bold: Boolean(arg_847.style && arg_847.style.bold),
                  italic: Boolean(arg_847.style && arg_847.style.italic)
                },
                hideRow: Boolean(arg_847.hideRow),
                stopIfTrue: Boolean(arg_847.stopIfTrue),
                _key: arg_847._key || "condition-".concat(arg_848, "-").concat(Date.now())
              };
            });
          },
          serialiseConditionRules: function () {
            return this.conditionRules.map(function (arg_851, arg_852) {
              if (!arg_851.field) throw new Error("第 ".concat(arg_852 + 1, " 条条件格式请选择字段"));
              return {
                field: arg_851.field,
                operator: arg_851.operator || "eq",
                value: arg_851.value,
                style: Object(v_660.a)({}, arg_851.style),
                hideRow: Boolean(arg_851.hideRow),
                stopIfTrue: Boolean(arg_851.stopIfTrue)
              };
            });
          },
          addConditionRule: function () {
            this.conditionRules.push({
              field: this.fields[0] ? this.fields[0].name : "",
              operator: "eq",
              value: "",
              style: {
                color: "#cf1322",
                background: "#fff1f0",
                bold: !1,
                italic: !1
              },
              hideRow: !1,
              stopIfTrue: !1,
              _key: "condition-".concat(Date.now(), "-").concat(this.conditionRules.length)
            });
          },
          removeConditionRule: function (arg_855) {
            this.conditionRules.splice(arg_855, 1);
          },
          addParameter: function () {
            var v_857 = this.parameters.length + 1;
            this.parameters.push({
              name: "parameter".concat(v_857),
              label: "参数".concat(v_857),
              type: "text",
              required: !1,
              defaultValue: "",
              optionsText: "",
              _key: "parameter-".concat(Date.now(), "-").concat(v_857)
            });
          },
          removeParameter: function (arg_859) {
            this.parameters.splice(arg_859, 1);
          },
          openAiPrompt: function () {
            this.aiError = "", this.aiApplied = "", this.aiPendingImages = [], this.aiPromptVisible = !0;
          },
          onAiPromptEnter: function (arg_861) {
            arg_861 && arg_861.shiftKey || (arg_861 && arg_861.preventDefault(), this.generateAiReport());
          },
          onAiPaste: function (arg_863) {
            var v_864 = this,
              v_865 = arg_863.clipboardData,
              v_866 = v_865 && v_865.items;
            if (v_866 && v_866.length) {
              for (var v_867 = [], v_868 = 0; v_868 < v_866.length; v_868++) {
                var v_869 = v_866[v_868];
                if ("file" === v_869.kind && 0 === String(v_869.type || "").indexOf("image/")) {
                  var v_870 = v_869.getAsFile();
                  v_870 && v_867.push(v_870);
                }
              }
              v_867.length && (arg_863.preventDefault(), v_867.forEach(function (arg_879) {
                return v_864.addAiImageFile(arg_879);
              }));
            }
          },
          aiPickImage: function () {
            this.aiPendingImages.length >= this.maxImages ? this.$message.warning("最多附带 " + this.maxImages + " 张图片") : this.$refs.aiImageInput && this.$refs.aiImageInput.click();
          },
          onAiImagePicked: function (arg_881) {
            var v_882 = this;
            (arg_881 && arg_881.target && arg_881.target.files ? Array.from(arg_881.target.files) : []).forEach(function (arg_885) {
              return v_882.addAiImageFile(arg_885);
            }), arg_881 && arg_881.target && (arg_881.target.value = "");
          },
          addAiImageFile: function (arg_887) {
            var v_888 = this;
            if (arg_887) {
              if (this.aiPendingImages.length >= this.maxImages) this.$message.warning("最多附带 " + this.maxImages + " 张图片");else {
                if (-1 !== ["image/png", "image/jpeg", "image/gif", "image/webp"].indexOf(arg_887.type)) {
                  if (arg_887.size > this.maxImageBytes) this.$message.warning("单张图片不能超过 4MB，请压缩后重试");else {
                    var v_889 = new FileReader();
                    v_889.onload = function () {
                      v_888.aiPendingImages.length >= v_888.maxImages ? v_888.$message.warning("最多附带 " + v_888.maxImages + " 张图片") : v_888.aiPendingImages.push({
                        id: "ai-img-" + Date.now() + "-" + Math.random().toString(36).slice(2, 8),
                        name: arg_887.name || "image",
                        dataUrl: v_889.result
                      });
                    }, v_889.onerror = function () {
                      return v_888.$message.error("图片读取失败，请重试");
                    }, v_889.readAsDataURL(arg_887);
                  }
                } else this.$message.warning("只支持 PNG / JPG / GIF / WebP 图片");
              }
            }
          },
          removeAiImage: function (arg_893) {
            this.aiPendingImages = this.aiPendingImages.filter(function (arg_895) {
              return arg_895.id !== arg_893;
            });
          },
          buildAiContext: function () {
            var v_897 = (this.fields || []).map(function (arg_903) {
                return {
                  name: arg_903.name,
                  label: arg_903.label || arg_903.name,
                  type: arg_903.type || ""
                };
              }),
              v_898 = (this.parameters || []).map(function (arg_905) {
                return arg_905.name;
              }).filter(Boolean),
              v_899 = ["数据集：".concat(this.dataset || "history"), "明细起始行：第 ".concat(this.detailRowNumber, " 行"), "字段数量：".concat(v_897.length), "已有参数：".concat(v_898.length ? v_898.join("、") : "无"), "已有图表：".concat((this.charts || []).length, " 个"), "已有条件格式：".concat((this.conditionRules || []).length, " 条")];
            return {
              reportName: this.report && this.report.name ? this.report.name : "",
              detailStartRow: this.detailRowNumber,
              fields: v_897,
              currentSummary: v_899.join("；")
            };
          },
          generateAiReport: function () {
            var v_907 = this;
            return Object(v_659.a)(Object(v_658.a)().mark(function v_909() {
              var v_910, v_911, v_912, v_913, v_914, v_915;
              return Object(v_658.a)().wrap(function (arg_923) {
                for (;;) switch (arg_923.prev = arg_923.next) {
                  case 0:
                    if (v_910 = (v_907.aiPrompt || "").trim(), v_907.aiError = "", v_907.aiApplied = "", v_910) {
                      arg_923.next = 6;
                      break;
                    }
                    return v_907.aiError = v_907.$t("customReport.designerAiEmptyPrompt"), arg_923.abrupt("return");
                  case 6:
                    return v_907.aiLoading = !0, v_907.aiPlan = null, v_911 = v_907.aiPendingImages.map(function (arg_925) {
                      return arg_925.dataUrl;
                    }), arg_923.prev = 9, arg_923.next = 12, Object(v_674.f)({
                      prompt: v_910,
                      context: v_907.buildAiContext(),
                      images: v_911
                    });
                  case 12:
                    if (v_912 = arg_923.sent, !(v_913 = v_912 && v_912.data ? v_912.data : v_912) || void 0 === v_913.code || 0 === Number(v_913.code)) {
                      arg_923.next = 17;
                      break;
                    }
                    return v_907.aiError = v_907.$t("customReport.designerAiFail") + (v_913.msg || ""), arg_923.abrupt("return");
                  case 17:
                    if (v_914 = v_913 && "string" == typeof v_913.result ? v_913.result : JSON.stringify(v_913 && v_913.result || {}), v_915 = v_907.parseAiPlan(v_914)) {
                      arg_923.next = 22;
                      break;
                    }
                    return v_907.aiError = v_907.$t("customReport.designerAiParseFail"), arg_923.abrupt("return");
                  case 22:
                    v_907.aiPlan = v_915, v_907.aiPendingImages = [], arg_923.next = 29;
                    break;
                  case 26:
                    arg_923.prev = 26, arg_923.t0 = arg_923.catch(9), v_907.aiError = v_907.$t("customReport.designerAiFail") + (arg_923.t0 && arg_923.t0.message ? arg_923.t0.message : arg_923.t0);
                  case 29:
                    return arg_923.prev = 29, v_907.aiLoading = !1, arg_923.finish(29);
                  case 32:
                  case "end":
                    return arg_923.stop();
                }
              }, v_909, null, [[9, 26, 29, 32]]);
            }))();
          },
          parseAiPlan: function (arg_927) {
            if (!arg_927) return null;
            var v_928 = String(arg_927).trim(),
              v_929 = v_928.match(/```(?:json)?\s*([\s\S]*?)```/i);
            v_929 && (v_928 = v_929[1].trim());
            var v_930 = v_928.indexOf("{"),
              v_931 = v_928.lastIndexOf("}");
            if (-1 === v_930 || v_931 <= v_930) return null;
            try {
              var v_932 = JSON.parse(v_928.substring(v_930, v_931 + 1));
              return v_932 && "object" === Object(v_657.a)(v_932) ? v_932 : null;
            } catch (v_939) {
              return null;
            }
          },
          applyAiReport: function () {
            var v_941 = this;
            return Object(v_659.a)(Object(v_658.a)().mark(function v_943() {
              var v_944, v_945, v_946, v_947, v_948, v_949, v_950, v_951, v_952, v_953, v_954, v_955, v_956, v_957, v_958, v_959, v_960, v_961, v_962, v_963, v_964, v_965, v_966, v_967, v_968, v_969, v_970, v_971, v_972, v_973, v_974, v_975, v_976, v_977, v_978;
              return Object(v_658.a)().wrap(function (arg_1015) {
                for (;;) switch (arg_1015.prev = arg_1015.next) {
                  case 0:
                    if (v_944 = v_941.aiPlan) {
                      arg_1015.next = 3;
                      break;
                    }
                    return arg_1015.abrupt("return");
                  case 3:
                    if (v_944.layout || !Array.isArray(v_944.cells)) {
                      arg_1015.next = 8;
                      break;
                    }
                    if (!v_944.cells.some(function (arg_1017) {
                      if (!arg_1017 || "string" != typeof arg_1017.value) return !1;
                      var v_1018 = Number((String(arg_1017.cell || "").match(/(\d+)\s*$/) || [])[1] || 0);
                      return v_1018 > 0 && v_1018 <= 2 && /^\{\{[\s\S]+\}\}$/.test(arg_1017.value.trim());
                    })) {
                      arg_1015.next = 8;
                      break;
                    }
                    return v_941.aiError = "AI 返回的是旧版逐格格式，表头会被写成变量。请重启后端服务加载新版提示词后重新生成。", arg_1015.abrupt("return");
                  case 8:
                    if ("matrix" === v_944.layout && Array.isArray(v_941.previewRows) && v_941.previewRows.length && (v_945 = Array.isArray(v_941.fields) ? v_941.fields : [], v_946 = (v_945.find(function (arg_1021) {
                      return /time|date/i.test(String(arg_1021.type || "")) || /time/i.test(String(arg_1021.name || ""));
                    }) || {}).name || "recordTime", v_947 = v_944.bucketPattern || {}, (v_948 = Object(v_673.a)(v_941.previewRows, {
                      hourField: v_946,
                      keyPrefix: v_947.keyPrefix || "h",
                      labelPrefix: v_947.labelPrefix || "",
                      labelSuffix: void 0 === v_947.labelSuffix ? "h" : v_947.labelSuffix,
                      width: v_947.width
                    })) && (v_949 = Number(v_947.from), v_950 = Number(v_947.to), v_951 = Number.isFinite(v_949) && Number.isFinite(v_950), v_952 = v_948.from, v_953 = v_948.to, v_951 && (v_952 = Math.min(v_949, v_952), v_953 = Math.max(v_950, v_953)), v_944.bucketPattern = {
                      from: v_952,
                      to: v_953,
                      keyPrefix: v_947.keyPrefix || "h",
                      labelPrefix: v_947.labelPrefix || "",
                      labelSuffix: void 0 === v_947.labelSuffix ? "h" : v_947.labelSuffix,
                      width: v_947.width
                    }, delete v_944.buckets)), !Array.isArray(v_941.fields) || !v_941.fields.length) {
                      arg_1015.next = 20;
                      break;
                    }
                    if (v_954 = new Set(v_941.fields.map(function (arg_1023) {
                      return arg_1023.name;
                    })), v_955 = [], !Array.isArray(v_944.columns)) {
                      arg_1015.next = 17;
                      break;
                    }
                    if (v_944.columns = v_944.columns.filter(function (arg_1025) {
                      return !(arg_1025 && arg_1025.key && !v_954.has(String(arg_1025.key))) || (v_955.push(String(arg_1025.key)), !1);
                    }), v_944.columns.length) {
                      arg_1015.next = 17;
                      break;
                    }
                    return v_941.aiError = "AI 生成的列全部引用了不存在的字段（".concat(Array.from(new Set(v_955)).join("、"), "），已中止应用。请重新生成或先用「获取字段」确认数据集字段。"), arg_1015.abrupt("return");
                  case 17:
                    Array.isArray(v_944.rowFields) && (v_944.rowFields = v_944.rowFields.filter(function (arg_1027) {
                      return !(arg_1027 && arg_1027.key && !v_954.has(String(arg_1027.key))) || (v_955.push(String(arg_1027.key)), !1);
                    })), Array.isArray(v_944.cards) && (v_944.cards = v_944.cards.filter(function (arg_1029) {
                      return !(arg_1029 && arg_1029.key && !v_954.has(String(arg_1029.key)) && !arg_1029.formula) || (v_955.push(String(arg_1029.key)), !1);
                    })), v_955.length && (v_956 = Array.from(new Set(v_955)), v_941.aiError = "已剔除不存在的字段：".concat(v_956.join("、"), "（这些列不会出现在报表中）"));
                  case 20:
                    if (!v_941.editor || "number" == typeof v_941.editor.layoutVersion || "function" != typeof v_941.mountEditor) {
                      arg_1015.next = 33;
                      break;
                    }
                    try {
                      "function" == typeof v_941.editor.destroy && v_941.editor.destroy();
                    } catch (v_1031) {}
                    return v_941.editor = null, v_941.editorReady = !1, (v_957 = v_941.$refs && v_941.$refs.univerContainer) && (v_957.innerHTML = ""), arg_1015.prev = 26, arg_1015.next = 29, v_941.mountEditor();
                  case 29:
                    arg_1015.next = 33;
                    break;
                  case 31:
                    arg_1015.prev = 31, arg_1015.t0 = arg_1015.catch(26);
                  case 33:
                    if (v_941.editor && "function" == typeof v_941.editor.applyAICells) {
                      arg_1015.next = 36;
                      break;
                    }
                    return v_941.aiError = v_941.$t("customReport.designerAiNoEditor"), arg_1015.abrupt("return");
                  case 36:
                    if (v_958 = 0, arg_1015.prev = 37, !v_944.layout) {
                      arg_1015.next = 47;
                      break;
                    }
                    if ("function" == typeof v_941.editor.applyLayout) {
                      arg_1015.next = 42;
                      break;
                    }
                    return v_941.aiError = "当前编辑器不支持新版布局渲染，请重新构建前端（npm run build）后重试。", arg_1015.abrupt("return");
                  case 42:
                    v_959 = v_941.editor.applyLayout(v_944), (v_958 = v_959 && v_959.cells ? v_959.cells : 0) ? v_959 && v_959.error : (v_960 = v_959 && v_959.error ? "（".concat(v_959.error, "）") : "", v_941.aiError = "AI 结构已解析，但未写入任何单元格，请检查返回的列配置后重试。" + v_960), arg_1015.next = 48;
                    break;
                  case 47:
                    "function" == typeof v_941.editor.applyAICells && (v_961 = v_941.editor.applyAICells(v_944), v_958 = v_961 && v_961.cells ? v_961.cells : 0);
                  case 48:
                    arg_1015.next = 55;
                    break;
                  case 50:
                    arg_1015.prev = 50, arg_1015.t1 = arg_1015.catch(37), v_962 = arg_1015.t1 && arg_1015.t1.message ? arg_1015.t1.message : String(arg_1015.t1), v_941.aiError = "AI 结构已生成，但写入表格时出错：".concat(v_962, "。请按 F12 查看 Console 中 [AI 报表] 的调用栈。"), v_958 = 0;
                  case 55:
                    v_944.reportName && !String(v_941.report.name || "").trim() && (v_941.report.name = v_944.reportName), v_944.description && !String(v_941.report.description || "").trim() && (v_941.report.description = v_944.description), v_963 = 0, Array.isArray(v_944.parameters) && v_944.parameters.forEach(function (arg_1033) {
                      if (arg_1033 && arg_1033.name) {
                        var v_1034 = String(arg_1033.name).trim();
                        /^[A-Za-z][A-Za-z0-9_.-]{0,63}$/.test(v_1034) && ((v_941.parameters || []).some(function (arg_1037) {
                          return arg_1037.name === v_1034;
                        }) || (v_941.parameters.push({
                          name: v_1034,
                          label: arg_1033.label || v_1034,
                          type: arg_1033.type || "text",
                          required: !0 === arg_1033.required,
                          defaultValue: void 0 !== arg_1033.defaultValue && null !== arg_1033.defaultValue ? String(arg_1033.defaultValue) : "",
                          optionsText: Array.isArray(arg_1033.options) ? arg_1033.options.join("\n") : "",
                          _key: "parameter-ai-".concat(Date.now(), "-").concat(v_963)
                        }), v_963++));
                      }
                    }), v_964 = 0, Array.isArray(v_944.conditionalRules) && v_944.conditionalRules.forEach(function (arg_1039) {
                      if (arg_1039 && arg_1039.field) {
                        var v_1040 = arg_1039.style && "object" === Object(v_657.a)(arg_1039.style) ? arg_1039.style : {};
                        v_941.conditionRules.push({
                          field: String(arg_1039.field),
                          operator: arg_1039.operator || "eq",
                          value: void 0 === arg_1039.value || null === arg_1039.value ? "" : String(arg_1039.value),
                          style: {
                            color: v_1040.color || "#cf1322",
                            background: v_1040.background || "#fff1f0",
                            bold: Boolean(v_1040.bold),
                            italic: Boolean(v_1040.italic)
                          },
                          hideRow: Boolean(arg_1039.hideRow),
                          stopIfTrue: Boolean(arg_1039.stopIfTrue),
                          _key: "condition-ai-".concat(Date.now(), "-").concat(v_964)
                        }), v_964++;
                      }
                    }), v_965 = 0, Array.isArray(v_944.charts) && "function" == typeof v_941.editor.insertChart && (v_944.charts.forEach(function (arg_1043) {
                      if (arg_1043 && "object" === Object(v_657.a)(arg_1043)) try {
                        v_941.editor.insertChart({
                          type: arg_1043.type || "line",
                          title: arg_1043.title || "",
                          categoryField: arg_1043.categoryField || "recordTime",
                          valueFields: Array.isArray(arg_1043.valueFields) ? arg_1043.valueFields : []
                        }), v_965++;
                      } catch (v_1045) {}
                    }), v_965 && "function" == typeof v_941.editor.getCharts && (v_941.charts = v_941.editor.getCharts())), v_966 = !1, v_944.datasetOptions && "object" === Object(v_657.a)(v_944.datasetOptions) && (v_967 = ["day", "week", "month", "quarter", "year", "shift", "custom"], v_968 = ["none", "device", "data", "hour", "day"], v_969 = ["none", "count", "sum", "avg", "min", "max", "first", "last", "delta"], v_970 = new Set((v_941.numericFields || []).map(function (arg_1047) {
                      return arg_1047.name;
                    })), v_971 = {}, v_944.datasetOptions.periodType && -1 !== v_967.indexOf(v_944.datasetOptions.periodType) && (v_971.periodType = v_944.datasetOptions.periodType, v_966 = !0), void 0 !== v_944.datasetOptions.periodOffset && null !== v_944.datasetOptions.periodOffset && (v_972 = Number(v_944.datasetOptions.periodOffset), Number.isFinite(v_972) && (v_971.periodOffset = v_972, v_966 = !0)), v_944.datasetOptions.groupBy && -1 !== v_968.indexOf(v_944.datasetOptions.groupBy) && (v_971.groupBy = v_944.datasetOptions.groupBy, v_966 = !0), v_944.datasetOptions.aggregate && -1 !== v_969.indexOf(v_944.datasetOptions.aggregate) && (v_971.aggregate = v_944.datasetOptions.aggregate, v_966 = !0), v_944.datasetOptions.aggregateField && "string" == typeof v_944.datasetOptions.aggregateField && v_970.has(v_944.datasetOptions.aggregateField) && (v_971.aggregateField = v_944.datasetOptions.aggregateField, v_966 = !0), void 0 !== v_944.datasetOptions.limit && null !== v_944.datasetOptions.limit && (v_973 = Number(v_944.datasetOptions.limit), Number.isFinite(v_973) && v_973 >= 1 && v_973 <= 1000 && (v_971.limit = v_973, v_966 = !0)), void 0 !== v_944.datasetOptions.sampleIntervalSeconds && null !== v_944.datasetOptions.sampleIntervalSeconds && (v_974 = Number(v_944.datasetOptions.sampleIntervalSeconds), Number.isFinite(v_974) && v_974 >= 0 && v_974 <= 86400 && (v_971.sampleIntervalSeconds = v_974, v_966 = !0)), Object.keys(v_971).length && (v_941.datasetOptions = Object.assign({}, v_941.datasetOptions, v_971))), v_944.printOptions && "object" === Object(v_657.a)(v_944.printOptions) && (v_975 = ["A2", "A3", "A4", "A5", "A6", "Letter"], v_976 = ["portrait", "landscape"], v_977 = {}, v_944.printOptions.paperSize && -1 !== v_975.indexOf(v_944.printOptions.paperSize) && (v_977.paperSize = v_944.printOptions.paperSize), v_944.printOptions.orientation && -1 !== v_976.indexOf(v_944.printOptions.orientation) && (v_977.orientation = v_944.printOptions.orientation), "boolean" == typeof v_944.printOptions.repeatHeader && (v_977.repeatHeader = v_944.printOptions.repeatHeader), void 0 !== v_944.printOptions.rowsPerPage && null !== v_944.printOptions.rowsPerPage && (v_978 = Number(v_944.printOptions.rowsPerPage), Number.isFinite(v_978) && v_978 >= 0 && v_978 <= 10000 && (v_977.rowsPerPage = v_978)), "string" == typeof v_944.printOptions.headerText && (v_977.headerText = v_944.printOptions.headerText), "string" == typeof v_944.printOptions.footerText && (v_977.footerText = v_944.printOptions.footerText), Object.keys(v_977).length && (v_941.printOptions = Object.assign({}, v_941.printOptions, v_977))), v_966 && "function" == typeof v_941.loadPreviewRows && v_941.$nextTick(function () {
                      try {
                        v_941.loadPreviewRows();
                      } catch (v_1049) {}
                    }), v_941.aiApplied = v_941.$t("customReport.designerAiApplied", {
                      cells: v_958,
                      charts: v_965,
                      params: v_963,
                      rules: v_964
                    }), v_941.$message.success(v_941.aiApplied);
                  case 69:
                  case "end":
                    return arg_1015.stop();
                }
              }, v_943, null, [[26, 31], [37, 50]]);
            }))();
          },
          loadFields: function () {
            var v_1051 = this;
            return Object(v_659.a)(Object(v_658.a)().mark(function v_1053() {
              var v_1054, v_1055, v_1056, v_1057, v_1058, v_1059, v_1060;
              return Object(v_658.a)().wrap(function (arg_1069) {
                for (;;) switch (arg_1069.prev = arg_1069.next) {
                  case 0:
                    return v_1054 = ++v_1051.fieldsGeneration, v_1051.fieldsLoading = !0, arg_1069.prev = 2, arg_1069.next = 5, Object(v_667.m)(v_1051.dataset, {
                      table: v_1051.datasetOptions.externalTable
                    });
                  case 5:
                    if (v_1055 = arg_1069.sent, v_1054 === v_1051.fieldsGeneration) {
                      arg_1069.next = 8;
                      break;
                    }
                    return arg_1069.abrupt("return");
                  case 8:
                    if (v_1055.data && 0 === Number(v_1055.data.code)) {
                      arg_1069.next = 10;
                      break;
                    }
                    throw new Error("字段读取失败");
                  case 10:
                    v_1056 = v_1055.data && Array.isArray(v_1055.data.fields) ? v_1055.data.fields : [], v_1051.fields = v_1056.filter(function (arg_1071) {
                      return !["deviceUuid", "modelDataUuid"].includes(String(arg_1071.name));
                    }), !v_1051.fields.length && v_1051.schema && Array.isArray(v_1051.schema.datasetFields) && v_1051.schema.datasetFields.length && (v_1051.fields = v_1051.schema.datasetFields);
                  case 13:
                    return arg_1069.prev = 13, v_1054 === v_1051.fieldsGeneration && (v_1051.fieldsLoading = !1), arg_1069.finish(13);
                  case 16:
                    v_1051.fields.some(function (arg_1073) {
                      return arg_1073.name === v_1051.chartDraft.categoryField;
                    }) || (v_1057 = v_1051.fields.find(function (arg_1075) {
                      return /time|date/i.test(arg_1075.name);
                    }), v_1051.chartDraft.categoryField = v_1057 ? v_1057.name : v_1051.fields[0] && v_1051.fields[0].name || ""), v_1051.numericFields.some(function (arg_1077) {
                      return arg_1077.name === v_1051.datasetOptions.aggregateField;
                    }) || (v_1051.datasetOptions.aggregateField = v_1051.numericFields[0] ? v_1051.numericFields[0].name : ""), v_1058 = new Set(v_1051.fields.map(function (arg_1079) {
                      return arg_1079.name;
                    })), (v_1059 = (v_1051.chartDraft.valueFields || []).filter(function (arg_1081) {
                      return v_1058.has(arg_1081);
                    })).length ? v_1051.chartDraft.valueFields = v_1059 : (v_1060 = v_1051.fields.filter(function (arg_1083) {
                      return "number" === arg_1083.type || "numeric" === arg_1083.type;
                    }).map(function (arg_1085) {
                      return arg_1085.name;
                    }), v_1051.chartDraft.valueFields = v_1060.length ? v_1060.slice(0, 2) : v_1051.fields[0] ? [v_1051.fields[0].name] : []), v_1051.pruneConditionRules();
                  case 22:
                  case "end":
                    return arg_1069.stop();
                }
              }, v_1053, null, [[2,, 13, 16]]);
            }))();
          },
          loadDatasets: function () {
            var v_1087 = this;
            return Object(v_659.a)(Object(v_658.a)().mark(function v_1089() {
              var v_1090, v_1091;
              return Object(v_658.a)().wrap(function (arg_1095) {
                for (;;) switch (arg_1095.prev = arg_1095.next) {
                  case 0:
                    return v_1087.datasetsLoading = !0, arg_1095.prev = 1, arg_1095.next = 4, Object(v_667.v)();
                  case 4:
                    v_1090 = arg_1095.sent, v_1091 = v_1090.data && Array.isArray(v_1090.data.datasets) ? v_1090.data.datasets : [], v_1087.datasets = v_1091.length ? v_1091 : [{
                      name: "history",
                      label: "历史数据"
                    }, {
                      name: "alarm",
                      label: "历史告警"
                    }], arg_1095.next = 12;
                    break;
                  case 9:
                    arg_1095.prev = 9, arg_1095.t0 = arg_1095.catch(1), v_1087.datasets = [{
                      name: "history",
                      label: "历史数据"
                    }, {
                      name: "alarm",
                      label: "历史告警"
                    }];
                  case 12:
                    return arg_1095.prev = 12, v_1087.datasetsLoading = !1, arg_1095.finish(12);
                  case 15:
                  case "end":
                    return arg_1095.stop();
                }
              }, v_1089, null, [[1, 9, 12, 15]]);
            }))();
          },
          loadGroups: function () {
            var v_1097 = this;
            return Object(v_659.a)(Object(v_658.a)().mark(function v_1099() {
              var v_1100, v_1101;
              return Object(v_658.a)().wrap(function (arg_1105) {
                for (;;) switch (arg_1105.prev = arg_1105.next) {
                  case 0:
                    return arg_1105.prev = 0, arg_1105.next = 3, Object(v_667.x)();
                  case 3:
                    v_1100 = arg_1105.sent, v_1101 = v_1100 && v_1100.data, v_1097.groups = v_1101 && 0 === Number(v_1101.code) && Array.isArray(v_1101.list) ? v_1101.list : [], arg_1105.next = 11;
                    break;
                  case 8:
                    arg_1105.prev = 8, arg_1105.t0 = arg_1105.catch(0), v_1097.groups = [];
                  case 11:
                  case "end":
                    return arg_1105.stop();
                }
              }, v_1099, null, [[0, 8]]);
            }))();
          },
          loadSchemes: function () {
            var v_1107 = this;
            return Object(v_659.a)(Object(v_658.a)().mark(function v_1109() {
              var v_1110, v_1111;
              return Object(v_658.a)().wrap(function (arg_1115) {
                for (;;) switch (arg_1115.prev = arg_1115.next) {
                  case 0:
                    if (v_1107.report.uuid) {
                      arg_1115.next = 2;
                      break;
                    }
                    return arg_1115.abrupt("return");
                  case 2:
                    return v_1107.schemesLoading = !0, arg_1115.prev = 3, arg_1115.next = 6, Object(v_667.z)(v_1107.report.uuid);
                  case 6:
                    v_1110 = arg_1115.sent, v_1111 = v_1110 && v_1110.data, v_1107.schemes = v_1111 && 0 === Number(v_1111.code) && Array.isArray(v_1111.list) ? v_1111.list : [], arg_1115.next = 14;
                    break;
                  case 11:
                    arg_1115.prev = 11, arg_1115.t0 = arg_1115.catch(3), v_1107.schemes = [];
                  case 14:
                    return arg_1115.prev = 14, v_1107.schemesLoading = !1, arg_1115.finish(14);
                  case 17:
                  case "end":
                    return arg_1115.stop();
                }
              }, v_1109, null, [[3, 11, 14, 17]]);
            }))();
          },
          applyScheme: function (arg_1117) {
            var v_1118 = this;
            return Object(v_659.a)(Object(v_658.a)().mark(function v_1121() {
              var v_1122, v_1123, v_1124, v_1125;
              return Object(v_658.a)().wrap(function (arg_1131) {
                for (;;) switch (arg_1131.prev = arg_1131.next) {
                  case 0:
                    if (v_1122 = v_1118.schemes.find(function (arg_1133) {
                      return arg_1133.uuid === arg_1117;
                    })) {
                      arg_1131.next = 3;
                      break;
                    }
                    return arg_1131.abrupt("return");
                  case 3:
                    if (v_1123 = Object(v_660.a)(Object(v_660.a)({}, v_1118.datasetOptions), v_1122.datasetOptions || {}), String(v_1123.externalSql || "").trim() || (v_1123.externalSql = v_1118.datasetOptions.externalSql || ""), v_1124 = String(v_1123.dataset || "") || v_1118.dataset, v_1125 = v_1124 !== v_1118.dataset, v_1118.dataset = v_1124, v_1118.datasetOptions = v_1123, v_1118.schemeParameterValues = Object(v_660.a)({}, v_1122.parameterValues || {}), !v_1125) {
                      arg_1131.next = 15;
                      break;
                    }
                    return v_1118.fieldSearch = "", arg_1131.next = 14, v_1118.loadFields();
                  case 14:
                    v_1118.editor && "function" == typeof v_1118.editor.setFields && v_1118.editor.setFields(v_1118.fields);
                  case 15:
                    v_1118.loadPreviewRows();
                  case 16:
                  case "end":
                    return arg_1131.stop();
                }
              }, v_1121);
            }))();
          },
          openSchemeSave: function () {
            this.schemeName = "", this.schemeSaveVisible = !0;
          },
          saveScheme: function () {
            var v_1135 = this;
            return Object(v_659.a)(Object(v_658.a)().mark(function v_1137() {
              var v_1138, v_1139;
              return Object(v_658.a)().wrap(function (arg_1143) {
                for (;;) switch (arg_1143.prev = arg_1143.next) {
                  case 0:
                    if (v_1135.schemeName) {
                      arg_1143.next = 3;
                      break;
                    }
                    return v_1135.$message.warning(v_1135.$t("customReport.designerSchemeNameRequired")), arg_1143.abrupt("return");
                  case 3:
                    return v_1135.schemeSaving = !0, arg_1143.prev = 4, arg_1143.next = 7, Object(v_667.G)({
                      uuid: v_1135.selectedSchemeUuid,
                      templateUuid: v_1135.report.uuid,
                      name: v_1135.schemeName,
                      datasetOptions: Object(v_660.a)(Object(v_660.a)({}, v_1135.datasetOptions), {}, {
                        dataset: v_1135.dataset
                      }),
                      parameters: v_1135.parameters,
                      parameterValues: Object.keys(v_1135.schemeParameterValues || {}).length ? Object(v_660.a)({}, v_1135.schemeParameterValues) : v_1135.parameters.reduce(function (arg_1145, arg_1146) {
                        return arg_1145[arg_1146.name] = arg_1146.defaultValue, arg_1145;
                      }, {})
                    });
                  case 7:
                    if (v_1138 = arg_1143.sent, (v_1139 = v_1138 && v_1138.data) && 0 === Number(v_1139.code)) {
                      arg_1143.next = 11;
                      break;
                    }
                    throw new Error(v_1139 && v_1139.error ? v_1139.error : "方案保存失败");
                  case 11:
                    return v_1135.schemeSaveVisible = !1, arg_1143.next = 14, v_1135.loadSchemes();
                  case 14:
                    v_1139.data && v_1139.data.uuid && (v_1135.selectedSchemeUuid = v_1139.data.uuid), v_1135.$message.success(v_1135.$t("customReport.designerSchemeSaved")), arg_1143.next = 21;
                    break;
                  case 18:
                    arg_1143.prev = 18, arg_1143.t0 = arg_1143.catch(4), v_1135.$message.error(arg_1143.t0.message || v_1135.$t("customReport.designerSchemeSaveFailed"));
                  case 21:
                    return arg_1143.prev = 21, v_1135.schemeSaving = !1, arg_1143.finish(21);
                  case 24:
                  case "end":
                    return arg_1143.stop();
                }
              }, v_1137, null, [[4, 18, 21, 24]]);
            }))();
          },
          removeScheme: function () {
            var v_1149 = this;
            return Object(v_659.a)(Object(v_658.a)().mark(function v_1151() {
              var v_1152;
              return Object(v_658.a)().wrap(function (arg_1155) {
                for (;;) switch (arg_1155.prev = arg_1155.next) {
                  case 0:
                    if (v_1152 = v_1149.schemes.find(function (arg_1157) {
                      return arg_1157.uuid === v_1149.selectedSchemeUuid;
                    })) {
                      arg_1155.next = 3;
                      break;
                    }
                    return arg_1155.abrupt("return");
                  case 3:
                    v_1149.$confirm({
                      title: "删除方案“".concat(v_1152.name, "”？"),
                      content: "删除后不可恢复",
                      onOk: function () {
                        var v_1159 = Object(v_659.a)(Object(v_658.a)().mark(function v_1161() {
                          var v_1162, v_1163;
                          return Object(v_658.a)().wrap(function (arg_1167) {
                            for (;;) switch (arg_1167.prev = arg_1167.next) {
                              case 0:
                                return arg_1167.prev = 0, arg_1167.next = 3, Object(v_667.i)(v_1152.uuid, v_1149.report.uuid);
                              case 3:
                                if (v_1162 = arg_1167.sent, (v_1163 = v_1162 && v_1162.data) && 0 === Number(v_1163.code)) {
                                  arg_1167.next = 7;
                                  break;
                                }
                                throw new Error(v_1163 && v_1163.error ? v_1163.error : "方案删除失败");
                              case 7:
                                return v_1149.selectedSchemeUuid = void 0, arg_1167.next = 10, v_1149.loadSchemes();
                              case 10:
                                arg_1167.next = 16;
                                break;
                              case 12:
                                throw arg_1167.prev = 12, arg_1167.t0 = arg_1167.catch(0), v_1149.$message.error(arg_1167.t0.message || v_1149.$t("customReport.designerSchemeDeleteFailed")), arg_1167.t0;
                              case 16:
                              case "end":
                                return arg_1167.stop();
                            }
                          }, v_1161, null, [[0, 12]]);
                        }));
                        return function () {
                          return v_1159.apply(this, arguments);
                        };
                      }()
                    });
                  case 4:
                  case "end":
                    return arg_1155.stop();
                }
              }, v_1151);
            }))();
          },
          onDataSourcesChanged: function () {
            var v_1169 = this;
            return Object(v_659.a)(Object(v_658.a)().mark(function v_1171() {
              var v_1172;
              return Object(v_658.a)().wrap(function (arg_1175) {
                for (;;) switch (arg_1175.prev = arg_1175.next) {
                  case 0:
                    return v_1172 = v_1169.dataset, arg_1175.next = 3, v_1169.loadDatasets();
                  case 3:
                    if (v_1169.datasets.some(function (arg_1177) {
                      return arg_1177.name === v_1172;
                    })) {
                      arg_1175.next = 10;
                      break;
                    }
                    return v_1169.dataset = v_1169.datasets[0] ? v_1169.datasets[0].name : "history", v_1169.datasetOptions = Object(v_660.a)(Object(v_660.a)({}, v_1169.datasetOptions), {}, {
                      externalTable: "",
                      externalColumns: [],
                      externalTimeColumn: "",
                      externalDeviceColumn: "",
                      externalDataColumn: "",
                      deviceUuids: [],
                      dataUuids: []
                    }), arg_1175.next = 8, v_1169.changeDataset();
                  case 8:
                    arg_1175.next = 15;
                    break;
                  case 10:
                    if (!String(v_1172).startsWith("external:")) {
                      arg_1175.next = 15;
                      break;
                    }
                    return arg_1175.next = 13, v_1169.loadFields();
                  case 13:
                    return arg_1175.next = 15, v_1169.loadPreviewRows();
                  case 15:
                  case "end":
                    return arg_1175.stop();
                }
              }, v_1171);
            }))();
          },
          pruneConditionRules: function () {
            if (this.conditionRules.length && this.fields.length) {
              var v_1179 = new Set(this.fields.map(function (arg_1183) {
                  return arg_1183.name;
                })),
                v_1180 = [];
              this.conditionRules = this.conditionRules.filter(function (arg_1185) {
                return !(arg_1185.field && !v_1179.has(arg_1185.field)) || (v_1180.push(arg_1185.field), !1);
              }), v_1180.length && this.$message.warning(this.$t("customReport.designerConditionFieldRemoved", {
                fields: Object(v_656.a)(new Set(v_1180)).join("、")
              }));
            }
          },
          applyExternalFields: function (arg_1187) {
            var v_1188 = this;
            if (this.fields = Array.isArray(arg_1187) ? arg_1187 : [], this.editor && "function" == typeof this.editor.setFields && this.editor.setFields(this.fields), !this.fields.some(function (arg_1193) {
              return arg_1193.name === v_1188.chartDraft.categoryField;
            })) {
              var v_1189 = this.fields.find(function (arg_1195) {
                return /time|date/i.test(arg_1195.name);
              });
              this.chartDraft.categoryField = v_1189 ? v_1189.name : this.fields[0] && this.fields[0].name || "";
            }
            this.numericFields.some(function (arg_1197) {
              return arg_1197.name === v_1188.datasetOptions.aggregateField;
            }) || (this.datasetOptions.aggregateField = this.numericFields[0] ? this.numericFields[0].name : ""), this.pruneConditionRules();
          },
          mountEditor: function () {
            var v_1199 = arguments,
              v_1200 = this;
            return Object(v_659.a)(Object(v_658.a)().mark(function v_1203() {
              var v_1204, v_1205, v_1206;
              return Object(v_658.a)().wrap(function (arg_1211) {
                for (;;) switch (arg_1211.prev = arg_1211.next) {
                  case 0:
                    return v_1204 = v_1199.length > 0 && void 0 !== v_1199[0] ? v_1199[0] : v_1200.initializeGeneration, arg_1211.next = 3, Promise.all([arg_655.e("vendor"), arg_655.e("chunk-2d0c0e80")]).then(arg_655.bind(null, "447a"));
                  case 3:
                    if (v_1205 = arg_1211.sent, v_1206 = v_1205.createReportEditor, v_1204 === v_1200.initializeGeneration && v_1200.$refs.univerContainer) {
                      arg_1211.next = 7;
                      break;
                    }
                    return arg_1211.abrupt("return");
                  case 7:
                    v_1200.editor = v_1206(v_1200.$refs.univerContainer, v_1200.schema, {
                      fields: v_1200.fields,
                      title: v_1200.report.name,
                      previewRows: v_1200.previewRows,
                      overlayContainer: v_1200.$refs.chartOverlayContainer,
                      onChartSelect: function (arg_1213) {
                        return v_1200.selectChart(arg_1213);
                      },
                      onChartsChange: function (arg_1215) {
                        v_1200.charts = arg_1215;
                      },
                      onImagesChange: function (arg_1217) {
                        v_1200.images = arg_1217;
                      },
                      onWarn: function (arg_1219) {
                        return v_1200.$message.warning(String(arg_1219 || "").replace(/^\[Univer\] /, ""), 3);
                      }
                    }), v_1200.editorReady = !0;
                  case 9:
                  case "end":
                    return arg_1211.stop();
                }
              }, v_1203);
            }))();
          },
          changeDataset: function () {
            var v_1221 = this;
            return Object(v_659.a)(Object(v_658.a)().mark(function v_1223() {
              return Object(v_658.a)().wrap(function (arg_1225) {
                for (;;) switch (arg_1225.prev = arg_1225.next) {
                  case 0:
                    return v_1221.invalidatePreview(), v_1221.fieldSearch = "", v_1221.selectedSchemeUuid = void 0, v_1221.schemeParameterValues = {}, v_1221.datasetOptions.dataUuids = [], v_1221.isExternalDataset || (v_1221.datasetOptions.externalTable = "", v_1221.datasetOptions.externalColumns = [], v_1221.datasetOptions.externalTimeColumn = "", v_1221.datasetOptions.externalDeviceColumn = "", v_1221.datasetOptions.externalDataColumn = "", v_1221.datasetOptions.externalSql = "", v_1221.datasetOptions.externalSqlMode = !1), arg_1225.next = 8, v_1221.loadFields();
                  case 8:
                    return v_1221.editor && "function" == typeof v_1221.editor.setFields && v_1221.editor.setFields(v_1221.fields), arg_1225.next = 11, v_1221.loadPreviewRows();
                  case 11:
                    v_1221.scheduleRefresh();
                  case 12:
                  case "end":
                    return arg_1225.stop();
                }
              }, v_1223);
            }))();
          },
          loadPreviewRows: function () {
            var v_1227 = this;
            return Object(v_659.a)(Object(v_658.a)().mark(function v_1229() {
              var v_1230, v_1231, v_1232, v_1233, v_1234;
              return Object(v_658.a)().wrap(function (arg_1241) {
                for (;;) switch (arg_1241.prev = arg_1241.next) {
                  case 0:
                    if (v_1230 = ++v_1227.previewQueryGeneration, v_1227.previewLoading = !0, v_1227.previewError = "", arg_1241.prev = 3, v_1231 = Object(v_668.b)(v_1227.datasetOptions, v_1227.serialiseParameters(), v_1227.schemeParameterValues), !v_1227.isExternalDataset || v_1231.externalTable || v_1231.externalSql) {
                      arg_1241.next = 7;
                      break;
                    }
                    throw new Error("请先选择外部数据表或输入 SQL 查询");
                  case 7:
                    return arg_1241.next = 9, Object(v_667.D)(Object(v_668.a)(v_1227.dataset, Object(v_660.a)(Object(v_660.a)({}, v_1231), {}, {
                      limit: v_1231.limit
                    }), {
                      range: v_1231.range
                    }));
                  case 9:
                    if (v_1232 = arg_1241.sent, v_1230 === v_1227.previewQueryGeneration) {
                      arg_1241.next = 12;
                      break;
                    }
                    return arg_1241.abrupt("return", !1);
                  case 12:
                    if ((v_1233 = v_1232 && v_1232.data) && 0 === Number(v_1233.code)) {
                      arg_1241.next = 16;
                      break;
                    }
                    throw v_1234 = v_1233 && void 0 !== v_1233.code ? "（错误码 ".concat(v_1233.code, "）") : "", new Error(v_1233 && (v_1233.error || v_1233.msg) || "数据预览失败".concat(v_1234));
                  case 16:
                    if (v_1227.rawPreviewRows = Array.isArray(v_1233.rows) ? v_1233.rows.map(function (arg_1243, arg_1244) {
                      return Object(v_660.a)(Object(v_660.a)({}, arg_1243), {}, {
                        _row: arg_1244
                      });
                    }) : [], v_1227.previewComplete = !1 !== v_1233.complete && !v_1233.truncated, v_1227.previewAggregated = Boolean(v_1233.aggregated), v_1227.previewSourceRows = Number(v_1233.sourceRows) || v_1227.rawPreviewRows.length, !v_1231.aggregate || "none" === v_1231.aggregate || v_1227.previewAggregated) {
                      arg_1241.next = 22;
                      break;
                    }
                    throw new Error("统计服务未返回完整统计结果，请更新服务端后重试");
                  case 22:
                    return v_1227.previewRows = v_1227.rawPreviewRows, v_1227.editor && v_1227.editor.updatePreviewRows && v_1227.editor.updatePreviewRows(v_1227.previewRows), arg_1241.abrupt("return", !0);
                  case 27:
                    if (arg_1241.prev = 27, arg_1241.t0 = arg_1241.catch(3), v_1230 === v_1227.previewQueryGeneration) {
                      arg_1241.next = 31;
                      break;
                    }
                    return arg_1241.abrupt("return", !1);
                  case 31:
                    return v_1227.rawPreviewRows = [], v_1227.previewRows = [], v_1227.editor && "function" == typeof v_1227.editor.updatePreviewRows && v_1227.editor.updatePreviewRows([]), v_1227.previewError = arg_1241.t0.message || "数据预览失败", arg_1241.abrupt("return", !1);
                  case 36:
                    return arg_1241.prev = 36, v_1230 === v_1227.previewQueryGeneration && (v_1227.previewLoading = !1), arg_1241.finish(36);
                  case 39:
                  case "end":
                    return arg_1241.stop();
                }
              }, v_1229, null, [[3, 27, 36, 39]]);
            }))();
          },
          runDatasetQuery: function () {
            var v_1247 = this;
            return Object(v_659.a)(Object(v_658.a)().mark(function v_1249() {
              return Object(v_658.a)().wrap(function (arg_1251) {
                for (;;) switch (arg_1251.prev = arg_1251.next) {
                  case 0:
                    return arg_1251.next = 2, v_1247.loadPreviewRows();
                  case 2:
                    if (!arg_1251.sent) {
                      arg_1251.next = 4;
                      break;
                    }
                    v_1247.showDataSourcePanel = !1;
                  case 4:
                  case "end":
                    return arg_1251.stop();
                }
              }, v_1249);
            }))();
          },
          updatePreviewTransform: function () {
            var v_1253 = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : this.datasetOptions;
            if (!this.previewAggregated && this.previewComplete) {
              var v_1254 = this.parameters.reduce(function (arg_1257, arg_1258) {
                return void 0 !== arg_1258.defaultValue && "" !== arg_1258.defaultValue && (arg_1257[arg_1258.name] = arg_1258.defaultValue), arg_1257;
              }, Object(v_660.a)({}, this.schemeParameterValues));
              this.previewRows = Object(v_669.a)(this.rawPreviewRows, v_1253).map(function (arg_1261) {
                return Object(v_660.a)(Object(v_660.a)({}, arg_1261), {}, {
                  param: v_1254,
                  parameters: v_1254
                });
              }), this.editor && "function" == typeof this.editor.updatePreviewRows && this.editor.updatePreviewRows(this.previewRows);
            }
          },
          invalidatePreview: function () {
            this.previewQueryGeneration += 1, this.previewLoading = !1, this.rawPreviewRows = [], this.previewRows = [], this.previewSourceRows = 0, this.previewComplete = !0, this.previewAggregated = !1, this.previewError = "", this.editor && this.editor.updatePreviewRows && this.editor.updatePreviewRows([]);
          },
          insertField: function (arg_1263) {
            this.editor && this.editor.insertField(arg_1263);
          },
          insertFormula: function () {
            this.editor && "function" == typeof this.editor.insertFormula && this.editor.insertFormula(this.adaptFormulaRows(this.formulaDraft));
          },
          adaptFormulaRows: function (arg_1265) {
            var v_1266 = this.detailRowNumber;
            return String(arg_1265 || "").replace(/\b([A-Z]{1,3})3\b/g, function (arg_1269, arg_1270) {
              return "".concat(arg_1270).concat(v_1266);
            });
          },
          filterCatalogOption: function (arg_1273, arg_1274) {
            var v_1275 = arg_1274 && arg_1274.componentOptions && arg_1274.componentOptions.propsData ? arg_1274.componentOptions.propsData.value : "";
            return (this.catalogTextMap[v_1275] || "").includes(String(arg_1273 || "").trim().toLowerCase());
          },
          freezeRows: function () {
            this.editor && this.editor.freezeRows && this.editor.freezeRows() || this.$message.info(this.$t("customReport.designerSelectFreezeRow"));
          },
          freezeColumns: function () {
            this.editor && this.editor.freezeColumns && this.editor.freezeColumns() || this.$message.info(this.$t("customReport.designerSelectFreezeCol"));
          },
          cancelFreeze: function () {
            this.editor && this.editor.cancelFreeze && this.editor.cancelFreeze();
          },
          insertChart: function () {
            if (this.editor) try {
              var v_1279 = Boolean(this.selectedChartId),
                v_1280 = this.selectedChartId ? this.editor.updateChart(this.selectedChartId, Object(v_660.a)({}, this.chartDraft)) : this.editor.insertChart(Object(v_660.a)({}, this.chartDraft));
              v_1280 ? (this.charts = this.editor.getCharts(), this.selectedChartId = v_1280.id, this.chartDraft = Object(v_660.a)(Object(v_660.a)(Object(v_660.a)({}, this.chartDraft), v_1280), {}, {
                valueFields: v_1280.valueFields.slice()
              }), this.$message.success(v_1279 ? this.$t("customReport.designerChartUpdated") : this.$t("customReport.designerChartInserted"))) : this.$message.warning(this.$t("customReport.designerSelectArea"));
            } catch (v_1283) {
              this.$message.error(this.$t("customReport.designerChartInsertFailed"));
            }
          },
          openChartProperties: function () {
            var v_1285 = this;
            this.propertyTab = "charts", window.innerWidth <= 1180 && this.$nextTick(function () {
              v_1285.$refs.properties && v_1285.$refs.properties.scrollIntoView({
                behavior: "smooth",
                block: "nearest"
              });
            });
          },
          openReportProperties: function () {
            var v_1287 = this;
            this.propertyTab = "report", window.innerWidth <= 1180 && this.$nextTick(function () {
              v_1287.$refs.properties && v_1287.$refs.properties.scrollIntoView({
                behavior: "smooth",
                block: "nearest"
              });
            });
          },
          selectChart: function (arg_1289) {
            arg_1289 ? (this.propertyTab = "charts", this.selectedChartId = arg_1289.id, this.chartDraft = Object(v_660.a)(Object(v_660.a)({}, this.chartDraft), {}, {
              type: arg_1289.type || "line",
              title: arg_1289.title || "",
              categoryField: arg_1289.categoryField || "",
              valueFields: Array.isArray(arg_1289.valueFields) ? arg_1289.valueFields.slice() : [],
              showLabels: Boolean(arg_1289.showLabels)
            })) : this.clearChartSelection();
          },
          selectChartFromPanel: function (arg_1291) {
            arg_1291 ? (this.selectChart(arg_1291), this.editor && "function" == typeof this.editor.selectChart && this.editor.selectChart(arg_1291.id)) : this.clearChartSelection();
          },
          clearChartSelection: function () {
            this.selectedChartId = "", this.chartDraft = {
              type: "line",
              title: "趋势图",
              categoryField: this.chartDraft.categoryField,
              valueFields: [],
              showLabels: !1
            };
          },
          save: function () {
            var v_1293 = this;
            return Object(v_659.a)(Object(v_658.a)().mark(function v_1295() {
              var v_1296, v_1297, v_1298, v_1299, v_1300, v_1301, v_1302, v_1303;
              return Object(v_658.a)().wrap(function (arg_1313) {
                for (;;) switch (arg_1313.prev = arg_1313.next) {
                  case 0:
                    if (v_1293.editor && !v_1293.saving) {
                      arg_1313.next = 2;
                      break;
                    }
                    return arg_1313.abrupt("return", !1);
                  case 2:
                    if (v_1293.saving = !0, arg_1313.prev = 3, String(v_1293.report.name || "").trim()) {
                      arg_1313.next = 6;
                      break;
                    }
                    throw new Error("请输入报表名称");
                  case 6:
                    return v_1296 = v_1293.serialiseParameters(), v_1297 = v_1293.serialiseConditionRules(), arg_1313.next = 10, v_1293.editor.save({
                      title: v_1293.report.name,
                      dataset: v_1293.dataset,
                      datasetOptions: v_1293.datasetOptions,
                      parameters: v_1296,
                      print: v_1293.printOptions,
                      runtime: v_1293.runtimeOptions
                    });
                  case 10:
                    if (v_1298 = arg_1313.sent, v_1299 = new Set(v_1293.fields.map(function (arg_1315) {
                      return arg_1315.name;
                    })), !(v_1300 = (v_1298.bindings && v_1298.bindings.fields || []).map(function (arg_1317) {
                      return arg_1317.field || arg_1317.name || arg_1317.key;
                    }).filter(function (arg_1319) {
                      return arg_1319 && !v_1299.has(arg_1319);
                    })).length) {
                      arg_1313.next = 15;
                      break;
                    }
                    throw new Error("当前数据集不存在字段：".concat(Array.from(new Set(v_1300)).join("、")));
                  case 15:
                    if (!(v_1301 = v_1297.map(function (arg_1321) {
                      return arg_1321.field;
                    }).filter(function (arg_1323) {
                      return !v_1299.has(arg_1323);
                    })).length) {
                      arg_1313.next = 18;
                      break;
                    }
                    throw new Error("条件格式引用了当前数据集不存在的字段：".concat(Array.from(new Set(v_1301)).join("、")));
                  case 18:
                    if (!(v_1302 = (v_1298.charts || []).map(function (arg_1325) {
                      var v_1326 = [arg_1325.categoryField].concat(Object(v_656.a)(Array.isArray(arg_1325.valueFields) ? arg_1325.valueFields : [])).filter(function (arg_1329) {
                        return arg_1329;
                      }).filter(function (arg_1331) {
                        return !v_1299.has(arg_1331);
                      });
                      return v_1326.length ? "“".concat(arg_1325.title || arg_1325.type || "未命名图表", "”缺少：").concat(Array.from(new Set(v_1326)).join("、")) : "";
                    }).filter(Boolean)).length) {
                      arg_1313.next = 21;
                      break;
                    }
                    throw new Error("图表引用了当前数据集不存在的字段，请重新选择：".concat(v_1302.join("；")));
                  case 21:
                    return arg_1313.next = 23, Object(v_667.I)(v_1293.report.uuid, {
                      name: v_1293.report.name,
                      description: v_1293.report.description,
                      groupUuid: v_1293.report.groupUuid || "",
                      status: v_1293.report.status || "draft",
                      schema: Object(v_660.a)(Object(v_660.a)({}, v_1298), {}, {
                        parameters: v_1296,
                        conditionalRules: v_1297,
                        datasetFields: v_1293.fields,
                        datasetOptions: Object(v_660.a)(Object(v_660.a)({}, v_1293.datasetOptions), {}, {
                          limit: Number(v_1293.datasetOptions.limit) || 200
                        }),
                        runtime: Object(v_660.a)({}, v_1293.runtimeOptions),
                        images: v_1293.images,
                        print: Object(v_660.a)({}, v_1293.printOptions)
                      })
                    });
                  case 23:
                    if ((v_1303 = arg_1313.sent).data && 0 === Number(v_1303.data.code)) {
                      arg_1313.next = 26;
                      break;
                    }
                    throw new Error(v_1303.data && (v_1303.data.error || v_1303.data.msg) || "保存失败");
                  case 26:
                    return v_1303.data && v_1303.data.data && (v_1293.report = Object(v_660.a)(Object(v_660.a)({}, v_1293.report), v_1303.data.data)), v_1293.schema = Object(v_660.a)(Object(v_660.a)({}, v_1298), {}, {
                      parameters: v_1296,
                      conditionalRules: v_1297,
                      datasetFields: v_1293.fields,
                      datasetOptions: Object(v_660.a)(Object(v_660.a)({}, v_1293.datasetOptions), {}, {
                        limit: Number(v_1293.datasetOptions.limit) || 200
                      }),
                      runtime: Object(v_660.a)({}, v_1293.runtimeOptions),
                      images: v_1293.images,
                      print: Object(v_660.a)({}, v_1293.printOptions)
                    }), v_1293.$message.success(v_1293.$t("customReport.designerSaveSuccess")), arg_1313.abrupt("return", !0);
                  case 32:
                    return arg_1313.prev = 32, arg_1313.t0 = arg_1313.catch(3), v_1293.$message.error(arg_1313.t0.message || v_1293.$t("customReport.designerSaveFailed")), arg_1313.abrupt("return", !1);
                  case 36:
                    return arg_1313.prev = 36, v_1293.saving = !1, arg_1313.finish(36);
                  case 39:
                  case "end":
                    return arg_1313.stop();
                }
              }, v_1295, null, [[3, 32, 36, 39]]);
            }))();
          },
          publish: function () {
            var v_1333 = this;
            return Object(v_659.a)(Object(v_658.a)().mark(function v_1335() {
              var v_1336, v_1337;
              return Object(v_658.a)().wrap(function (arg_1341) {
                for (;;) switch (arg_1341.prev = arg_1341.next) {
                  case 0:
                    if (v_1333.editor && !v_1333.saving && !v_1333.publishing) {
                      arg_1341.next = 2;
                      break;
                    }
                    return arg_1341.abrupt("return", !1);
                  case 2:
                    return arg_1341.next = 4, v_1333.save();
                  case 4:
                    if (arg_1341.sent) {
                      arg_1341.next = 7;
                      break;
                    }
                    return arg_1341.abrupt("return", !1);
                  case 7:
                    return v_1333.publishing = !0, arg_1341.prev = 8, arg_1341.next = 11, Object(v_667.E)(v_1333.report.uuid);
                  case 11:
                    if ((v_1336 = arg_1341.sent).data && 0 === Number(v_1336.data.code)) {
                      arg_1341.next = 14;
                      break;
                    }
                    throw new Error(v_1336.data && (v_1336.data.error || v_1336.data.msg) || "发布失败");
                  case 14:
                    return (v_1337 = v_1336.data && v_1336.data.data) && (v_1333.report = Object(v_660.a)(Object(v_660.a)({}, v_1333.report), v_1337)), v_1333.$message.success(v_1333.$t("customReport.designerPublishSuccess")), arg_1341.abrupt("return", !0);
                  case 20:
                    return arg_1341.prev = 20, arg_1341.t0 = arg_1341.catch(8), v_1333.$message.error(arg_1341.t0.message || v_1333.$t("customReport.designerPublishFailed")), arg_1341.abrupt("return", !1);
                  case 24:
                    return arg_1341.prev = 24, v_1333.publishing = !1, arg_1341.finish(24);
                  case 27:
                  case "end":
                    return arg_1341.stop();
                }
              }, v_1335, null, [[8, 20, 24, 27]]);
            }))();
          },
          openVersions: function () {
            var v_1343 = this;
            return Object(v_659.a)(Object(v_658.a)().mark(function v_1345() {
              var v_1346, v_1347;
              return Object(v_658.a)().wrap(function (arg_1351) {
                for (;;) switch (arg_1351.prev = arg_1351.next) {
                  case 0:
                    return v_1343.versionsVisible = !0, v_1343.versionsLoading = !0, arg_1351.prev = 2, arg_1351.next = 5, Object(v_667.A)(v_1343.report.uuid);
                  case 5:
                    if (v_1346 = arg_1351.sent, (v_1347 = v_1346 && v_1346.data) && 0 === Number(v_1347.code)) {
                      arg_1351.next = 9;
                      break;
                    }
                    throw new Error("版本列表加载失败");
                  case 9:
                    v_1343.versions = Array.isArray(v_1347.list) ? v_1347.list : [], arg_1351.next = 15;
                    break;
                  case 12:
                    arg_1351.prev = 12, arg_1351.t0 = arg_1351.catch(2), v_1343.$message.error(arg_1351.t0.message || v_1343.$t("customReport.designerVersionLoadFailed"));
                  case 15:
                    return arg_1351.prev = 15, v_1343.versionsLoading = !1, arg_1351.finish(15);
                  case 18:
                  case "end":
                    return arg_1351.stop();
                }
              }, v_1345, null, [[2, 12, 15, 18]]);
            }))();
          },
          restoreVersion: function (arg_1353) {
            var v_1354 = this;
            return Object(v_659.a)(Object(v_658.a)().mark(function v_1357() {
              var v_1358, v_1359, v_1360, v_1361;
              return Object(v_658.a)().wrap(function (arg_1367) {
                for (;;) switch (arg_1367.prev = arg_1367.next) {
                  case 0:
                    return arg_1367.prev = 0, arg_1367.next = 3, Object(v_667.o)(v_1354.report.uuid, arg_1353.uuid);
                  case 3:
                    if (v_1358 = arg_1367.sent, (v_1359 = v_1358 && v_1358.data) && 0 === Number(v_1359.code) && v_1359.data) {
                      arg_1367.next = 7;
                      break;
                    }
                    throw new Error("版本读取失败");
                  case 7:
                    return v_1360 = "string" == typeof v_1359.data.schema ? JSON.parse(v_1359.data.schema) : v_1359.data.schema, Object(v_671.a)(v_1360), Object(v_671.b)(v_1360), arg_1367.next = 12, Object(v_667.I)(v_1354.report.uuid, {
                      name: v_1354.report.name,
                      description: v_1354.report.description,
                      schema: v_1360
                    });
                  case 12:
                    if ((v_1361 = arg_1367.sent).data && 0 === Number(v_1361.data.code)) {
                      arg_1367.next = 15;
                      break;
                    }
                    throw new Error("版本恢复失败");
                  case 15:
                    return v_1354.report = Object(v_660.a)(Object(v_660.a)({}, v_1354.report), v_1361.data.data), v_1354.schema = v_1360, v_1354.parameters = v_1354.normaliseParameters(v_1354.schema.parameters), v_1354.conditionRules = v_1354.normaliseConditionRules(v_1354.schema.conditionalRules), v_1354.editor && v_1354.editor.destroy(), v_1354.editor = null, v_1354.editorReady = !1, v_1354.dataset = v_1354.schema.dataset || "history", v_1354.clearRefreshTimer(), v_1354.invalidatePreview(), v_1354.schemeParameterValues = {}, v_1354.selectedSchemeUuid = void 0, v_1354.datasetOptions = Object(v_660.a)(Object(v_660.a)({}, v_675()), v_1354.schema.datasetOptions || {}), v_1354.datasetOptions.deviceUuids = v_1354.datasetOptions.deviceUuids || v_1354.datasetOptions.deviceUuidsText || [], v_1354.datasetOptions.dataUuids = v_1354.datasetOptions.dataUuids || v_1354.datasetOptions.dataUuidsText || [], delete v_1354.datasetOptions.deviceUuidsText, delete v_1354.datasetOptions.dataUuidsText, v_1354.printOptions = Object(v_660.a)(Object(v_660.a)({}, {
                      paperSize: "A4",
                      orientation: "landscape",
                      repeatHeader: !0,
                      rowsPerPage: 0,
                      headerText: "",
                      footerText: ""
                    }), v_1354.schema.print || {}), v_1354.printOptions.rowsPerPage = Number(v_1354.printOptions.rowsPerPage) || 0, v_1354.runtimeOptions = Object(v_660.a)({
                      autoRefresh: !1,
                      refreshSeconds: 10
                    }, v_1354.schema.runtime || {}), v_1354.images = Array.isArray(v_1354.schema.images) ? v_1354.schema.images.map(function (arg_1369) {
                      return Object(v_660.a)({}, arg_1369);
                    }) : [], v_1354.charts = Array.isArray(v_1354.schema.charts) ? v_1354.schema.charts : [], arg_1367.next = 39, v_1354.loadFields();
                  case 39:
                    return arg_1367.next = 41, v_1354.loadPreviewRows();
                  case 41:
                    return arg_1367.next = 43, v_1354.$nextTick();
                  case 43:
                    return arg_1367.next = 45, v_1354.mountEditor();
                  case 45:
                    v_1354.scheduleRefresh(), v_1354.versionsVisible = !1, v_1354.$message.success(v_1354.$t("customReport.designerVersionRestored")), arg_1367.next = 53;
                    break;
                  case 50:
                    arg_1367.prev = 50, arg_1367.t0 = arg_1367.catch(0), v_1354.$message.error(arg_1367.t0.message || v_1354.$t("customReport.designerVersionRestoreFailed"));
                  case 53:
                  case "end":
                    return arg_1367.stop();
                }
              }, v_1357, null, [[0, 50]]);
            }))();
          },
          formatDate: function (arg_1371) {
            return arg_1371 ? new Date(arg_1371).toLocaleString() : "-";
          },
          backToList: function () {
            this.$router.push("/CustomReport");
          },
          copyTemplate: function () {
            var v_1373 = this;
            return Object(v_659.a)(Object(v_658.a)().mark(function v_1375() {
              var v_1376, v_1377;
              return Object(v_658.a)().wrap(function (arg_1381) {
                for (;;) switch (arg_1381.prev = arg_1381.next) {
                  case 0:
                    return arg_1381.next = 2, v_1373.save();
                  case 2:
                    if (arg_1381.sent) {
                      arg_1381.next = 4;
                      break;
                    }
                    return arg_1381.abrupt("return");
                  case 4:
                    return arg_1381.prev = 4, arg_1381.next = 7, Object(v_667.a)({
                      name: "".concat(v_1373.report.name || "报表", " - 副本"),
                      description: v_1373.report.description || "",
                      schema: v_1373.schema
                    });
                  case 7:
                    if (v_1376 = arg_1381.sent, (v_1377 = v_1376 && v_1376.data) && 0 === Number(v_1377.code) && v_1377.data && v_1377.data.uuid) {
                      arg_1381.next = 11;
                      break;
                    }
                    throw new Error(v_1377 && v_1377.msg || "模板复制失败");
                  case 11:
                    v_1373.$router.push("/CustomReportDesigner/".concat(v_1377.data.uuid)), arg_1381.next = 17;
                    break;
                  case 14:
                    arg_1381.prev = 14, arg_1381.t0 = arg_1381.catch(4), v_1373.$message.error(arg_1381.t0.message || v_1373.$t("customReport.designerCopyFailed"));
                  case 17:
                  case "end":
                    return arg_1381.stop();
                }
              }, v_1375, null, [[4, 14]]);
            }))();
          },
          openImport: function () {
            this.$refs.importInput && this.$refs.importInput.click();
          },
          importTemplate: function (arg_1383) {
            var v_1384 = this;
            return Object(v_659.a)(Object(v_658.a)().mark(function v_1387() {
              var v_1388, v_1389, v_1390, v_1391, v_1392;
              return Object(v_658.a)().wrap(function (arg_1399) {
                for (;;) switch (arg_1399.prev = arg_1399.next) {
                  case 0:
                    if (v_1388 = arg_1383.target, v_1389 = v_1388.files && v_1388.files[0]) {
                      arg_1399.next = 4;
                      break;
                    }
                    return arg_1399.abrupt("return");
                  case 4:
                    return arg_1399.prev = 4, v_1384.clearRefreshTimer(), v_1384.invalidatePreview(), arg_1399.next = 9, Promise.all([arg_655.e("vendor"), arg_655.e("chunk-2d0c8aa1")]).then(arg_655.bind(null, "569c"));
                  case 9:
                    return v_1390 = arg_1399.sent, v_1391 = v_1390.importExcelTemplate, arg_1399.next = 13, v_1391(v_1389, v_1384.report.name);
                  case 13:
                    return v_1392 = arg_1399.sent, v_1384.dataset = v_1384.dataset || v_1392.dataset, v_1384.schema = Object(v_660.a)(Object(v_660.a)({}, v_1392), {}, {
                      dataset: v_1384.dataset,
                      parameters: v_1392.parameters || v_1384.schema.parameters || [],
                      conditionalRules: v_1392.conditionalRules || v_1384.schema.conditionalRules || [],
                      datasetOptions: Object(v_660.a)(Object(v_660.a)({}, v_1392.datasetOptions), v_1384.datasetOptions),
                      runtime: Object(v_660.a)({}, v_1384.runtimeOptions),
                      print: Object(v_660.a)({}, v_1384.printOptions)
                    }), v_1384.images = Array.isArray(v_1392.images) ? v_1392.images.map(function (arg_1401) {
                      return Object(v_660.a)({}, arg_1401);
                    }) : [], v_1384.parameters = v_1384.normaliseParameters(v_1384.schema.parameters), v_1384.conditionRules = v_1384.normaliseConditionRules(v_1384.schema.conditionalRules), v_1384.datasetOptions = Object(v_660.a)(Object(v_660.a)({}, v_1384.datasetOptions), v_1384.schema.datasetOptions), v_1384.datasetOptions.deviceUuids = v_1384.datasetOptions.deviceUuids || [], v_1384.datasetOptions.dataUuids = v_1384.datasetOptions.dataUuids || [], v_1384.editor && v_1384.editor.destroy(), v_1384.editor = null, v_1384.editorReady = !1, arg_1399.next = 27, v_1384.loadFields();
                  case 27:
                    return arg_1399.next = 29, v_1384.loadPreviewRows();
                  case 29:
                    return arg_1399.next = 31, v_1384.$nextTick();
                  case 31:
                    return arg_1399.next = 33, v_1384.mountEditor();
                  case 33:
                    v_1384.$message.success(v_1384.$t("customReport.designerExcelImported")), arg_1399.next = 39;
                    break;
                  case 36:
                    arg_1399.prev = 36, arg_1399.t0 = arg_1399.catch(4), v_1384.$message.error(arg_1399.t0.message || v_1384.$t("customReport.designerExcelImportFailed"));
                  case 39:
                    return arg_1399.prev = 39, v_1388.value = "", v_1384.scheduleRefresh(), arg_1399.finish(39);
                  case 43:
                  case "end":
                    return arg_1399.stop();
                }
              }, v_1387, null, [[4, 36, 39, 43]]);
            }))();
          },
          exportTemplate: function () {
            var v_1403 = this;
            return Object(v_659.a)(Object(v_658.a)().mark(function v_1405() {
              return Object(v_658.a)().wrap(function (arg_1407) {
                for (;;) switch (arg_1407.prev = arg_1407.next) {
                  case 0:
                    return arg_1407.next = 2, v_1403.save();
                  case 2:
                    if (arg_1407.sent) {
                      arg_1407.next = 4;
                      break;
                    }
                    return arg_1407.abrupt("return");
                  case 4:
                    return arg_1407.prev = 4, arg_1407.next = 7, Object(v_670.exportReportWorkbook)(v_1403.report.name || "报表模板", v_1403.schema, []);
                  case 7:
                    v_1403.$message.success(v_1403.$t("customReport.designerExported")), arg_1407.next = 13;
                    break;
                  case 10:
                    arg_1407.prev = 10, arg_1407.t0 = arg_1407.catch(4), v_1403.$message.error(arg_1407.t0.message || v_1403.$t("customReport.designerExportFailed"));
                  case 13:
                  case "end":
                    return arg_1407.stop();
                }
              }, v_1405, null, [[4, 10]]);
            }))();
          },
          openJsonImport: function () {
            this.$refs.jsonInput && this.$refs.jsonInput.click();
          },
          exportSchemaJson: function () {
            var v_1409 = this;
            return Object(v_659.a)(Object(v_658.a)().mark(function v_1411() {
              var v_1412, v_1413, v_1414, v_1415;
              return Object(v_658.a)().wrap(function (arg_1421) {
                for (;;) switch (arg_1421.prev = arg_1421.next) {
                  case 0:
                    return arg_1421.next = 2, v_1409.save();
                  case 2:
                    if (arg_1421.sent) {
                      arg_1421.next = 4;
                      break;
                    }
                    return arg_1421.abrupt("return");
                  case 4:
                    v_1412 = JSON.stringify(v_1409.schema || {}, null, 2), v_1413 = new Blob([v_1412], {
                      type: "application/json;charset=utf-8"
                    }), v_1414 = window.URL.createObjectURL(v_1413), (v_1415 = document.createElement("a")).href = v_1414, v_1415.download = "".concat((v_1409.report.name || "custom-report").replace(/[\\/:*?"<>|]/g, "-"), ".json"), document.body.appendChild(v_1415), v_1415.click(), document.body.removeChild(v_1415), window.setTimeout(function () {
                      return window.URL.revokeObjectURL(v_1414);
                    }, 0);
                  case 14:
                  case "end":
                    return arg_1421.stop();
                }
              }, v_1411);
            }))();
          },
          importSchemaJson: function (arg_1423) {
            var v_1424 = this,
              v_1425 = arg_1423.target,
              v_1426 = v_1425.files && v_1425.files[0];
            if (v_1426) {
              if (v_1426.size > 8388608) return v_1425.value = "", void this.$message.error(this.$t("customReport.designerExcelSizeLimit"));
              var v_1427 = new FileReader();
              v_1427.onload = Object(v_659.a)(Object(v_658.a)().mark(function v_1433() {
                var v_1434;
                return Object(v_658.a)().wrap(function (arg_1437) {
                  for (;;) switch (arg_1437.prev = arg_1437.next) {
                    case 0:
                      return arg_1437.prev = 0, v_1434 = JSON.parse(String(v_1427.result || "{}")), Object(v_671.a)(v_1434), Object(v_671.b)(v_1434), v_1424.clearRefreshTimer(), v_1424.invalidatePreview(), v_1424.schema = v_1434, v_1424.schemeParameterValues = {}, v_1424.selectedSchemeUuid = void 0, v_1424.parameters = v_1424.normaliseParameters(v_1434.parameters), v_1424.conditionRules = v_1424.normaliseConditionRules(v_1434.conditionalRules), v_1424.dataset = v_1434.dataset || v_1424.dataset, v_1424.datasetOptions = Object(v_660.a)(Object(v_660.a)({}, v_675()), v_1434.datasetOptions || {}), v_1424.runtimeOptions = Object(v_660.a)({
                        autoRefresh: !1,
                        refreshSeconds: 10
                      }, v_1434.runtime || {}), v_1424.printOptions = Object(v_660.a)(Object(v_660.a)({}, {
                        paperSize: "A4",
                        orientation: "landscape",
                        repeatHeader: !0,
                        rowsPerPage: 0,
                        headerText: "",
                        footerText: ""
                      }), v_1434.print || {}), v_1424.images = Array.isArray(v_1434.images) ? v_1434.images : [], v_1424.charts = Array.isArray(v_1434.charts) ? v_1434.charts : [], v_1424.editor && v_1424.editor.destroy(), v_1424.editor = null, v_1424.editorReady = !1, arg_1437.next = 22, v_1424.loadFields();
                    case 22:
                      return arg_1437.next = 24, v_1424.loadPreviewRows();
                    case 24:
                      return arg_1437.next = 26, v_1424.$nextTick();
                    case 26:
                      return arg_1437.next = 28, v_1424.mountEditor();
                    case 28:
                      v_1424.scheduleRefresh(), v_1424.$message.success(v_1424.$t("customReport.designerJsonImported")), arg_1437.next = 35;
                      break;
                    case 32:
                      arg_1437.prev = 32, arg_1437.t0 = arg_1437.catch(0), v_1424.$message.error(arg_1437.t0.message || v_1424.$t("customReport.designerJsonImportFailed"));
                    case 35:
                      return arg_1437.prev = 35, v_1425.value = "", arg_1437.finish(35);
                    case 38:
                    case "end":
                      return arg_1437.stop();
                  }
                }, v_1433, null, [[0, 32, 35, 38]]);
              })), v_1427.onerror = function () {
                v_1425.value = "", v_1424.$message.error(v_1424.$t("customReport.designerJsonReadFailed"));
              }, v_1427.readAsText(v_1426, "utf-8");
            }
          },
          openImageImport: function () {
            this.$refs.imageInput && this.$refs.imageInput.click();
          },
          insertImageFile: function (arg_1439) {
            var v_1440 = this,
              v_1441 = arg_1439.target,
              v_1442 = v_1441.files && v_1441.files[0];
            if (v_1442) {
              if (this.images.reduce(function (arg_1449, arg_1450) {
                return arg_1449 + 0.75 * String(arg_1450.dataUrl || "").length;
              }, 0) + v_1442.size > 5242880) return this.$message.warning(this.$t("customReport.designerImageSizeLimit")), void (v_1441.value = "");
              var v_1443 = new FileReader();
              v_1443.onload = function () {
                v_1440.editor && v_1440.editor.insertImage && (v_1440.editor.insertImage(v_1443.result, v_1442.name), v_1440.$message.success(v_1440.$t("customReport.designerImageInserted"))), v_1441.value = "";
              }, v_1443.onerror = function () {
                v_1440.$message.error(v_1440.$t("customReport.designerImageReadFailed")), v_1441.value = "";
              }, v_1443.readAsDataURL(v_1442);
            }
          },
          scheduleRefresh: function () {
            var v_1453 = this;
            if (this.clearRefreshTimer(), this.runtimeOptions.autoRefresh) {
              var v_1454 = Math.min(Math.max(Number(this.runtimeOptions.refreshSeconds) || 10, 1), 3600);
              this.refreshTimer = window.setInterval(function () {
                v_1453.previewLoading || v_1453.loadPreviewRows();
              }, 1000 * v_1454);
            }
          },
          clearRefreshTimer: function () {
            this.refreshTimer && (window.clearInterval(this.refreshTimer), this.refreshTimer = null);
          },
          preview: function () {
            var v_1457 = this;
            return Object(v_659.a)(Object(v_658.a)().mark(function v_1459() {
              var v_1460, v_1461;
              return Object(v_658.a)().wrap(function (arg_1465) {
                for (;;) switch (arg_1465.prev = arg_1465.next) {
                  case 0:
                    return arg_1465.next = 2, v_1457.save();
                  case 2:
                    arg_1465.sent && (v_1460 = {
                      path: "/CustomReportPreview/".concat(v_1457.report.uuid)
                    }, (v_1461 = window.open("about:blank", "_blank")) && (v_1461.opener = null), v_1461 && !v_1461.closed ? v_1461.location.replace(v_1457.$router.resolve(v_1460).href) : v_1457.$router.push(v_1460));
                  case 4:
                  case "end":
                    return arg_1465.stop();
                }
              }, v_1459);
            }))();
          }
        }
      },
      v_678 = v_677,
      v_679 = (arg_655("802c"), arg_655("2877")),
      v_680 = Object(v_679.a)(v_678, function () {
        var v_1467 = this,
          v_1468 = v_1467._self._c;
        return v_1468("div", {
          staticClass: "report-designer report-workbench"
        }, [v_1468("div", {
          staticClass: "designer-topbar"
        }, [v_1468("div", {
          staticClass: "designer-brand"
        }, [v_1468("a-tooltip", {
          attrs: {
            title: v_1467.$t("customReport.designerBack")
          }
        }, [v_1468("a-button", {
          staticClass: "designer-back",
          attrs: {
            icon: "left",
            "aria-label": v_1467.$t("customReport.designerBack")
          },
          on: {
            click: v_1467.backToList
          }
        })], 1), v_1468("div", {
          staticClass: "designer-title"
        }, [v_1468("span", {
          staticClass: "designer-title-name",
          attrs: {
            title: v_1467.report.name
          }
        }, [v_1467._v(v_1467._s(v_1467.report.name || v_1467.$t("customReport.designerUntitled")))]), v_1468("span", {
          staticClass: "designer-title-meta"
        }, [v_1467._v(v_1467._s(v_1467.datasetLabel) + " · " + v_1467._s("published" === v_1467.report.status ? v_1467.$t("customReport.designerPublished") : v_1467.$t("customReport.designerDraft")))])])], 1), v_1468("nav", {
          staticClass: "designer-menus",
          attrs: {
            "aria-label": v_1467.$t("customReport.designerAriaDesignMenu")
          }
        }, [v_1468("a-dropdown", {
          attrs: {
            placement: "bottomLeft"
          }
        }, [v_1468("a-button", {
          attrs: {
            type: "link"
          }
        }, [v_1467._v(v_1467._s(v_1467.$t("customReport.designerFileMenu"))), v_1468("a-icon", {
          attrs: {
            type: "down"
          }
        })], 1), v_1468("a-menu", {
          attrs: {
            slot: "overlay"
          },
          on: {
            click: v_1467.handleDesignerMenu
          },
          slot: "overlay"
        }, [v_1468("a-menu-item", {
          key: "back"
        }, [v_1468("a-icon", {
          attrs: {
            type: "folder-open"
          }
        }), v_1467._v(v_1467._s(v_1467.$t("customReport.designerMenuBackToList")))], 1), v_1468("a-menu-divider"), v_1468("a-menu-item", {
          key: "properties"
        }, [v_1468("a-icon", {
          attrs: {
            type: "setting"
          }
        }), v_1467._v(v_1467._s(v_1467.$t("customReport.designerMenuProperties")))], 1), v_1468("a-menu-item", {
          key: "save",
          attrs: {
            disabled: !v_1467.editorReady || v_1467.saving
          }
        }, [v_1468("a-icon", {
          attrs: {
            type: "save"
          }
        }), v_1467._v(v_1467._s(v_1467.$t("customReport.designerMenuSave")))], 1), v_1468("a-menu-item", {
          key: "copy"
        }, [v_1468("a-icon", {
          attrs: {
            type: "copy"
          }
        }), v_1467._v(v_1467._s(v_1467.$t("customReport.designerMenuCopy")))], 1), v_1468("a-menu-item", {
          key: "import"
        }, [v_1468("a-icon", {
          attrs: {
            type: "file-excel"
          }
        }), v_1467._v(v_1467._s(v_1467.$t("customReport.designerMenuImportExcel")))], 1), v_1468("a-menu-item", {
          key: "export"
        }, [v_1468("a-icon", {
          attrs: {
            type: "download"
          }
        }), v_1467._v(v_1467._s(v_1467.$t("customReport.designerMenuExport")))], 1), v_1468("a-menu-divider"), v_1468("a-menu-item", {
          key: "jsonImport"
        }, [v_1468("a-icon", {
          attrs: {
            type: "import"
          }
        }), v_1467._v(v_1467._s(v_1467.$t("customReport.designerMenuImportJson")))], 1), v_1468("a-menu-item", {
          key: "jsonExport"
        }, [v_1468("a-icon", {
          attrs: {
            type: "export"
          }
        }), v_1467._v(v_1467._s(v_1467.$t("customReport.designerMenuExportJson")))], 1)], 1)], 1), v_1468("a-dropdown", {
          attrs: {
            placement: "bottomLeft"
          }
        }, [v_1468("a-button", {
          attrs: {
            type: "link"
          }
        }, [v_1467._v(v_1467._s(v_1467.$t("customReport.designerInsertMenu"))), v_1468("a-icon", {
          attrs: {
            type: "down"
          }
        })], 1), v_1468("a-menu", {
          attrs: {
            slot: "overlay"
          },
          on: {
            click: v_1467.handleDesignerMenu
          },
          slot: "overlay"
        }, [v_1468("a-menu-item", {
          key: "image"
        }, [v_1468("a-icon", {
          attrs: {
            type: "picture"
          }
        }), v_1467._v(v_1467._s(v_1467.$t("customReport.designerMenuInsertImage")))], 1), v_1468("a-menu-item", {
          key: "chart"
        }, [v_1468("a-icon", {
          attrs: {
            type: "bar-chart"
          }
        }), v_1467._v(v_1467._s(v_1467.$t("customReport.designerMenuInsertChart")))], 1)], 1)], 1), v_1468("a-dropdown", {
          attrs: {
            placement: "bottomLeft"
          }
        }, [v_1468("a-button", {
          attrs: {
            type: "link"
          }
        }, [v_1467._v(v_1467._s(v_1467.$t("customReport.designerDataMenu"))), v_1468("a-icon", {
          attrs: {
            type: "down"
          }
        })], 1), v_1468("a-menu", {
          attrs: {
            slot: "overlay"
          },
          on: {
            click: v_1467.handleDesignerMenu
          },
          slot: "overlay"
        }, [v_1468("a-menu-item", {
          key: "query"
        }, [v_1468("a-icon", {
          attrs: {
            type: "filter"
          }
        }), v_1467._v(v_1467._s(v_1467.$t("customReport.designerMenuQuery")))], 1), v_1468("a-menu-item", {
          key: "sources"
        }, [v_1468("a-icon", {
          attrs: {
            type: "database"
          }
        }), v_1467._v(v_1467._s(v_1467.$t("customReport.designerMenuSources")))], 1)], 1)], 1), v_1468("a-dropdown", {
          attrs: {
            placement: "bottomLeft"
          }
        }, [v_1468("a-button", {
          attrs: {
            type: "link"
          }
        }, [v_1467._v(v_1467._s(v_1467.$t("customReport.designerRunMenu"))), v_1468("a-icon", {
          attrs: {
            type: "down"
          }
        })], 1), v_1468("a-menu", {
          attrs: {
            slot: "overlay"
          },
          on: {
            click: v_1467.handleDesignerMenu
          },
          slot: "overlay"
        }, [v_1468("a-menu-item", {
          key: "preview",
          attrs: {
            disabled: !v_1467.editorReady || v_1467.saving
          }
        }, [v_1468("a-icon", {
          attrs: {
            type: "eye"
          }
        }), v_1467._v(v_1467._s(v_1467.$t("customReport.designerMenuPreview")))], 1), v_1468("a-menu-item", {
          key: "publish",
          attrs: {
            disabled: !v_1467.editorReady || v_1467.saving || v_1467.publishing
          }
        }, [v_1468("a-icon", {
          attrs: {
            type: "cloud-upload"
          }
        }), v_1467._v(v_1467._s(v_1467.$t("customReport.designerMenuPublish")))], 1), v_1468("a-menu-divider"), v_1468("a-menu-item", {
          key: "versions"
        }, [v_1468("a-icon", {
          attrs: {
            type: "history"
          }
        }), v_1467._v(v_1467._s(v_1467.$t("customReport.designerMenuVersions")))], 1), v_1468("a-menu-item", {
          key: "runtime"
        }, [v_1468("a-icon", {
          attrs: {
            type: "clock-circle"
          }
        }), v_1467._v(v_1467._s(v_1467.$t("customReport.designerMenuRuntime")))], 1), v_1468("a-menu-divider"), v_1468("a-menu-item", {
          attrs: {
            disabled: ""
          }
        }, [v_1468("a-icon", {
          attrs: {
            type: "info-circle"
          }
        }), v_1467._v(v_1467._s(v_1467.$t("customReport.designerStatusLabel")) + "：" + v_1467._s("published" === v_1467.report.status ? v_1467.$t("customReport.designerPublished") : v_1467.$t("customReport.designerDraft")))], 1)], 1)], 1)], 1), v_1468("div", {
          staticClass: "designer-quick-actions"
        }, [v_1468("a-button", {
          attrs: {
            icon: "bulb",
            disabled: !v_1467.editorReady || v_1467.saving
          },
          on: {
            click: v_1467.openAiPrompt
          }
        }, [v_1467._v(v_1467._s(v_1467.$t("customReport.designerAiPrompt")))]), v_1468("a-button", {
          attrs: {
            icon: "save",
            loading: v_1467.saving,
            disabled: !v_1467.editorReady
          },
          on: {
            click: v_1467.save
          }
        }, [v_1467._v(v_1467._s(v_1467.$t("customReport.designerSave")))]), v_1468("a-button", {
          attrs: {
            icon: "eye",
            disabled: !v_1467.editorReady || v_1467.saving
          },
          on: {
            click: v_1467.preview
          }
        }, [v_1467._v(v_1467._s(v_1467.$t("customReport.designerPreview")))]), v_1468("a-button", {
          attrs: {
            type: "primary",
            icon: "cloud-upload",
            loading: v_1467.publishing,
            disabled: !v_1467.editorReady || v_1467.saving
          },
          on: {
            click: v_1467.publish
          }
        }, [v_1467._v(v_1467._s(v_1467.$t("customReport.designerPublish")))])], 1)]), v_1468("div", {
          ref: "designerBody",
          staticClass: "designer-body",
          style: v_1467.designerPaneStyle
        }, [v_1468("aside", {
          directives: [{
            name: "show",
            rawName: "v-show",
            value: !v_1467.leftPanelCollapsed,
            expression: "!leftPanelCollapsed"
          }],
          staticClass: "report-explorer"
        }, [v_1468("div", {
          staticClass: "explorer-dataset",
          attrs: {
            title: v_1467.datasetLabel
          }
        }, [v_1468("span", {
          staticClass: "explorer-dataset-name"
        }, [v_1468("a-icon", {
          attrs: {
            type: "database"
          }
        }), v_1467._v(v_1467._s(v_1467.datasetLabel))], 1), v_1468("a-tooltip", {
          attrs: {
            title: v_1467.$t("customReport.designerCollapseFieldPanel")
          }
        }, [v_1468("a-button", {
          attrs: {
            type: "link",
            size: "small",
            icon: "left",
            "aria-label": v_1467.$t("customReport.designerCollapseFieldPanel")
          },
          on: {
            click: function (arg_1471) {
              return v_1467.togglePanel("left");
            }
          }
        })], 1)], 1), v_1468("a-tabs", {
          staticClass: "explorer-tabs",
          attrs: {
            size: "small",
            "default-active-key": "fields"
          }
        }, [v_1468("a-tab-pane", {
          key: "fields",
          attrs: {
            tab: v_1467.$t("customReport.designerFieldsTab")
          }
        }, [v_1468("div", {
          staticClass: "explorer-object"
        }, [v_1468("div", {
          staticClass: "side-heading field-heading"
        }, [v_1468("span", [v_1467._v(v_1467._s(v_1467.$t("customReport.designerDataFields")) + " "), v_1468("small", [v_1467._v(v_1467._s(v_1467.fields.length))])]), v_1468("a-button", {
          attrs: {
            type: "link",
            size: "small",
            icon: "reload",
            title: v_1467.$t("customReport.designerRefreshFields"),
            loading: v_1467.fieldsLoading
          },
          on: {
            click: v_1467.loadFields
          }
        })], 1), v_1468("a-input-search", {
          staticClass: "field-search",
          attrs: {
            size: "small",
            placeholder: v_1467.$t("customReport.designerSearchFields"),
            "allow-clear": ""
          },
          model: {
            value: v_1467.fieldSearch,
            callback: function (arg_1473) {
              v_1467.fieldSearch = "string" == typeof arg_1473 ? arg_1473.trim() : arg_1473;
            },
            expression: "fieldSearch"
          }
        }), v_1468("a-spin", {
          attrs: {
            spinning: v_1467.fieldsLoading
          }
        }, [v_1467._l(v_1467.filteredFields, function (arg_1475) {
          return v_1468("div", {
            key: arg_1475.name,
            staticClass: "resource-field",
            attrs: {
              title: v_1467.$t("customReport.designerInsertToCell")
            },
            on: {
              click: function (arg_1477) {
                return v_1467.insertField(arg_1475);
              }
            }
          }, [v_1468("a-icon", {
            attrs: {
              type: "plus-circle"
            }
          }), v_1468("span", [v_1467._v(v_1467._s(arg_1475.label || arg_1475.name))])], 1);
        }), v_1467.filteredFields.length ? v_1467._e() : v_1468("a-empty", {
          attrs: {
            description: v_1467.fields.length ? v_1467.$t("customReport.designerNoMatchingFields") : v_1467.$t("customReport.designerNoFields")
          }
        })], 2)], 1)]), v_1468("a-tab-pane", {
          key: "formulas",
          attrs: {
            tab: v_1467.$t("customReport.designerFormulasTab")
          }
        }, [v_1468("div", {
          staticClass: "formula-tools"
        }, [v_1468("a-select", {
          attrs: {
            size: "small",
            "show-search": "",
            "filter-option": v_1467.filterCatalogOption,
            "default-active-first-option": !1
          },
          model: {
            value: v_1467.formulaDraft,
            callback: function (arg_1479) {
              v_1467.formulaDraft = arg_1479;
            },
            expression: "formulaDraft"
          }
        }, v_1467._l(v_1467.formulaCatalogGroups, function (arg_1481) {
          return v_1468("a-select-opt-group", {
            key: arg_1481.group,
            attrs: {
              label: arg_1481.group
            }
          }, v_1467._l(arg_1481.items, function (arg_1483) {
            return v_1468("a-select-option", {
              key: arg_1483.syntax,
              attrs: {
                value: arg_1483.syntax
              }
            }, [v_1467._v(v_1467._s(arg_1483.name))]);
          }), 1);
        }), 1), v_1467.selectedFormulaDoc ? v_1468("div", {
          staticClass: "formula-doc"
        }, [v_1468("p", {
          staticClass: "formula-doc-name"
        }, [v_1467._v(v_1467._s(v_1467.selectedFormulaDoc.name)), v_1468("span", {
          staticClass: "formula-doc-group"
        }, [v_1467._v(v_1467._s(v_1467.selectedFormulaDoc.group))])]), v_1468("code", {
          staticClass: "formula-doc-syntax"
        }, [v_1467._v(v_1467._s(v_1467.selectedFormulaSyntax))]), v_1468("p", {
          staticClass: "formula-doc-desc"
        }, [v_1467._v(v_1467._s(v_1467.selectedFormulaDoc.desc))]), v_1467.selectedFormulaDoc.group === v_1467.$t("customReport.designerFormulaGroupStat") ? v_1468("p", {
          staticClass: "formula-doc-note"
        }, [v_1467._v(v_1467._s(v_1467.$t("customReport.designerFormulaAggNote", {
          row: v_1467.detailRowNumber
        })))]) : v_1467._e()]) : v_1467._e(), v_1468("a-button", {
          attrs: {
            block: "",
            size: "small",
            icon: "calculator"
          },
          on: {
            click: v_1467.insertFormula
          }
        }, [v_1467._v(v_1467._s(v_1467.$t("customReport.designerInsertFormula")))])], 1)])], 1)], 1), v_1467.leftPanelCollapsed ? v_1468("button", {
          staticClass: "collapsed-panel-toggle collapsed-panel-toggle-left",
          attrs: {
            type: "button",
            title: v_1467.$t("customReport.designerExpandFieldPanel"),
            "aria-label": v_1467.$t("customReport.designerExpandFieldPanel")
          },
          on: {
            click: function (arg_1485) {
              return v_1467.togglePanel("left");
            }
          }
        }, [v_1468("a-icon", {
          attrs: {
            type: "right"
          }
        })], 1) : v_1467._e(), v_1468("div", {
          directives: [{
            name: "show",
            rawName: "v-show",
            value: !v_1467.leftPanelCollapsed,
            expression: "!leftPanelCollapsed"
          }],
          staticClass: "panel-resizer panel-resizer-left",
          attrs: {
            role: "separator",
            "aria-orientation": "vertical",
            title: v_1467.$t("customReport.designerDragFieldPanel")
          },
          on: {
            mousedown: function (arg_1487) {
              return v_1467.startPanelResize("left", arg_1487);
            }
          }
        }), v_1468("main", {
          staticClass: "designer-center"
        }, [v_1468("section", {
          staticClass: "editor-panel"
        }, [v_1468("div", {
          staticClass: "editor-caption"
        }, [v_1468("div", {
          staticClass: "editor-caption-title"
        }, [v_1468("a-icon", {
          attrs: {
            type: "table"
          }
        }), v_1467._v(v_1467._s(v_1467.$t("customReport.designerSheetCaption")))], 1), v_1468("div", {
          staticClass: "sheet-tools",
          attrs: {
            "aria-label": v_1467.$t("customReport.designerAriaFreezePane")
          }
        }, [v_1468("a-tooltip", {
          attrs: {
            title: v_1467.$t("customReport.designerFreezeRows")
          }
        }, [v_1468("a-button", {
          attrs: {
            size: "small",
            icon: "vertical-align-top",
            "aria-label": v_1467.$t("customReport.designerFreezeRows")
          },
          on: {
            click: v_1467.freezeRows
          }
        })], 1), v_1468("a-tooltip", {
          attrs: {
            title: v_1467.$t("customReport.designerFreezeColumns")
          }
        }, [v_1468("a-button", {
          attrs: {
            size: "small",
            icon: "column-width",
            "aria-label": v_1467.$t("customReport.designerFreezeColumns")
          },
          on: {
            click: v_1467.freezeColumns
          }
        })], 1), v_1468("a-tooltip", {
          attrs: {
            title: v_1467.$t("customReport.designerCancelFreeze")
          }
        }, [v_1468("a-button", {
          attrs: {
            size: "small",
            icon: "unlock",
            "aria-label": v_1467.$t("customReport.designerCancelFreeze")
          },
          on: {
            click: v_1467.cancelFreeze
          }
        })], 1)], 1)]), v_1468("div", {
          staticClass: "editor-surface"
        }, [v_1467.editorReady ? v_1467._e() : v_1468("div", {
          staticClass: "editor-loading"
        }, [v_1468("a-spin", {
          attrs: {
            size: "large"
          }
        }), v_1468("span", [v_1467._v(v_1467._s(v_1467.$t("customReport.designerLoading")))])], 1), v_1468("div", {
          staticClass: "editor-stage"
        }, [v_1468("div", {
          ref: "univerContainer",
          staticClass: "univer-container"
        }), v_1468("div", {
          ref: "chartOverlayContainer",
          staticClass: "chart-overlay-host"
        })])])])]), v_1468("div", {
          directives: [{
            name: "show",
            rawName: "v-show",
            value: !v_1467.rightPanelCollapsed,
            expression: "!rightPanelCollapsed"
          }],
          staticClass: "panel-resizer panel-resizer-right",
          attrs: {
            role: "separator",
            "aria-orientation": "vertical",
            title: v_1467.$t("customReport.designerDragPropsPanel")
          },
          on: {
            mousedown: function (arg_1489) {
              return v_1467.startPanelResize("right", arg_1489);
            }
          }
        }), v_1467.rightPanelCollapsed ? v_1468("button", {
          staticClass: "collapsed-panel-toggle collapsed-panel-toggle-right",
          attrs: {
            type: "button",
            title: v_1467.$t("customReport.designerExpandPropsPanel"),
            "aria-label": v_1467.$t("customReport.designerExpandPropsPanel")
          },
          on: {
            click: function (arg_1491) {
              return v_1467.togglePanel("right");
            }
          }
        }, [v_1468("a-icon", {
          attrs: {
            type: "left"
          }
        })], 1) : v_1467._e(), v_1468("aside", {
          directives: [{
            name: "show",
            rawName: "v-show",
            value: !v_1467.rightPanelCollapsed,
            expression: "!rightPanelCollapsed"
          }],
          ref: "properties",
          staticClass: "report-properties"
        }, [v_1468("div", {
          staticClass: "side-heading"
        }, [v_1468("span", [v_1467._v(v_1467._s(v_1467.$t("customReport.designerProperties")))]), v_1468("a-tooltip", {
          attrs: {
            title: v_1467.$t("customReport.designerCollapsePropsPanel")
          }
        }, [v_1468("a-button", {
          attrs: {
            type: "link",
            size: "small",
            icon: "right",
            "aria-label": v_1467.$t("customReport.designerCollapsePropsPanel")
          },
          on: {
            click: function (arg_1493) {
              return v_1467.togglePanel("right");
            }
          }
        })], 1)], 1), v_1468("a-tabs", {
          attrs: {
            size: "small",
            "active-key": v_1467.propertyTab
          },
          on: {
            change: function (arg_1495) {
              v_1467.propertyTab = arg_1495;
            }
          }
        }, [v_1468("a-tab-pane", {
          key: "charts",
          attrs: {
            tab: v_1467.$t("customReport.designerChartsTab")
          }
        }, [v_1468("div", {
          staticClass: "chart-tools"
        }, [v_1468("div", {
          staticClass: "chart-tools-controls"
        }, [v_1468("a-select", {
          staticClass: "chart-type-select",
          attrs: {
            size: "small"
          },
          model: {
            value: v_1467.chartDraft.type,
            callback: function (arg_1497) {
              v_1467.$set(v_1467.chartDraft, "type", arg_1497);
            },
            expression: "chartDraft.type"
          }
        }, [v_1468("a-select-option", {
          attrs: {
            value: "line"
          }
        }, [v_1467._v(v_1467._s(v_1467.$t("customReport.designerChartTypeLine")))]), v_1468("a-select-option", {
          attrs: {
            value: "bar"
          }
        }, [v_1467._v(v_1467._s(v_1467.$t("customReport.designerChartTypeBar")))]), v_1468("a-select-option", {
          attrs: {
            value: "pie"
          }
        }, [v_1467._v(v_1467._s(v_1467.$t("customReport.designerChartTypePie")))]), v_1468("a-select-option", {
          attrs: {
            value: "scatter"
          }
        }, [v_1467._v(v_1467._s(v_1467.$t("customReport.designerChartTypeScatter")))])], 1), v_1468("a-input", {
          staticClass: "chart-title-input",
          attrs: {
            size: "small",
            placeholder: v_1467.$t("customReport.designerChartTitle")
          },
          model: {
            value: v_1467.chartDraft.title,
            callback: function (arg_1499) {
              v_1467.$set(v_1467.chartDraft, "title", arg_1499);
            },
            expression: "chartDraft.title"
          }
        }), v_1468("a-select", {
          staticClass: "chart-category-select",
          attrs: {
            size: "small",
            placeholder: v_1467.$t("customReport.designerChartCategoryField")
          },
          model: {
            value: v_1467.chartDraft.categoryField,
            callback: function (arg_1501) {
              v_1467.$set(v_1467.chartDraft, "categoryField", arg_1501);
            },
            expression: "chartDraft.categoryField"
          }
        }, v_1467._l(v_1467.fields, function (arg_1503) {
          return v_1468("a-select-option", {
            key: "category-".concat(arg_1503.name),
            attrs: {
              value: arg_1503.name
            }
          }, [v_1467._v(v_1467._s(arg_1503.label || arg_1503.name))]);
        }), 1), v_1468("a-select", {
          staticClass: "chart-values-select",
          attrs: {
            mode: "multiple",
            size: "small",
            placeholder: v_1467.$t("customReport.designerChartValueField")
          },
          model: {
            value: v_1467.chartDraft.valueFields,
            callback: function (arg_1505) {
              v_1467.$set(v_1467.chartDraft, "valueFields", arg_1505);
            },
            expression: "chartDraft.valueFields"
          }
        }, v_1467._l(v_1467.fields, function (arg_1507) {
          return v_1468("a-select-option", {
            key: "value-".concat(arg_1507.name),
            attrs: {
              value: arg_1507.name
            }
          }, [v_1467._v(v_1467._s(arg_1507.label || arg_1507.name))]);
        }), 1), v_1468("a-checkbox", {
          model: {
            value: v_1467.chartDraft.showLabels,
            callback: function (arg_1509) {
              v_1467.$set(v_1467.chartDraft, "showLabels", arg_1509);
            },
            expression: "chartDraft.showLabels"
          }
        }, [v_1467._v(v_1467._s(v_1467.$t("customReport.designerChartShowLabels")))]), v_1468("a-button", {
          attrs: {
            size: "small",
            type: "primary",
            icon: v_1467.selectedChartId ? "edit" : "plus"
          },
          on: {
            click: v_1467.insertChart
          }
        }, [v_1467._v(" " + v_1467._s(v_1467.selectedChartId ? v_1467.$t("customReport.designerChartUpdate") : v_1467.$t("customReport.designerChartInsert")) + " ")]), v_1467.selectedChartId ? v_1468("a-button", {
          attrs: {
            size: "small",
            icon: "close"
          },
          on: {
            click: v_1467.clearChartSelection
          }
        }, [v_1467._v(v_1467._s(v_1467.$t("customReport.designerChartCancel")))]) : v_1467._e()], 1), v_1467.charts.length ? v_1468("div", {
          staticClass: "chart-list"
        }, v_1467._l(v_1467.charts, function (arg_1511) {
          return v_1468("a-button", {
            key: arg_1511.id,
            attrs: {
              size: "small",
              type: arg_1511.id === v_1467.selectedChartId ? "primary" : "default"
            },
            on: {
              click: function (arg_1513) {
                return v_1467.selectChartFromPanel(arg_1511);
              }
            }
          }, [v_1467._v(" " + v_1467._s(arg_1511.title || v_1467.$t("customReport.designerChartDefault")) + " ")]);
        }), 1) : v_1467._e()])]), v_1468("a-tab-pane", {
          key: "report",
          attrs: {
            tab: v_1467.$t("customReport.designerReportTab")
          }
        }, [v_1468("a-form", {
          staticClass: "property-form",
          attrs: {
            layout: "vertical"
          }
        }, [v_1468("a-form-item", {
          attrs: {
            label: v_1467.$t("customReport.designerReportName"),
            required: ""
          }
        }, [v_1468("a-input", {
          attrs: {
            size: "small"
          },
          model: {
            value: v_1467.report.name,
            callback: function (arg_1515) {
              v_1467.$set(v_1467.report, "name", "string" == typeof arg_1515 ? arg_1515.trim() : arg_1515);
            },
            expression: "report.name"
          }
        })], 1), v_1468("a-form-item", {
          attrs: {
            label: v_1467.$t("customReport.designerStatusLabel")
          }
        }, [v_1468("a-tag", {
          attrs: {
            color: "published" === v_1467.report.status ? "green" : "orange"
          }
        }, [v_1467._v(" " + v_1467._s("published" === v_1467.report.status ? v_1467.$t("customReport.designerPublished") : v_1467.$t("customReport.designerDraft")) + " ")])], 1), v_1468("a-form-item", {
          attrs: {
            label: v_1467.$t("customReport.designerReportDesc")
          }
        }, [v_1468("a-textarea", {
          attrs: {
            rows: 3
          },
          model: {
            value: v_1467.report.description,
            callback: function (arg_1517) {
              v_1467.$set(v_1467.report, "description", "string" == typeof arg_1517 ? arg_1517.trim() : arg_1517);
            },
            expression: "report.description"
          }
        })], 1), v_1468("a-form-item", {
          attrs: {
            label: v_1467.$t("customReport.designerReportGroup")
          }
        }, [v_1468("a-select", {
          attrs: {
            "allow-clear": "",
            size: "small",
            placeholder: v_1467.$t("customReport.designerNoGroup")
          },
          model: {
            value: v_1467.report.groupUuid,
            callback: function (arg_1519) {
              v_1467.$set(v_1467.report, "groupUuid", arg_1519);
            },
            expression: "report.groupUuid"
          }
        }, v_1467._l(v_1467.groups.filter(function (arg_1521) {
          return !arg_1521.isRoot;
        }), function (arg_1523) {
          return v_1468("a-select-option", {
            key: arg_1523.uuid,
            attrs: {
              value: arg_1523.uuid
            }
          }, [v_1467._v(v_1467._s(arg_1523.name))]);
        }), 1)], 1)], 1)], 1), v_1468("a-tab-pane", {
          key: "parameters",
          attrs: {
            tab: v_1467.$t("customReport.designerParamsTab")
          }
        }, [v_1468("div", {
          staticClass: "parameter-editor"
        }, [v_1468("div", {
          staticClass: "parameter-editor-toolbar"
        }, [v_1468("span", [v_1467._v(v_1467._s(v_1467.$t("customReport.designerParamsHint")))]), v_1468("a-button", {
          attrs: {
            type: "link",
            size: "small",
            icon: "plus"
          },
          on: {
            click: v_1467.addParameter
          }
        }, [v_1467._v(v_1467._s(v_1467.$t("customReport.designerParamsAdd")))])], 1), v_1467.parameters.length ? v_1468("div", {
          staticClass: "parameter-editor-list"
        }, v_1467._l(v_1467.parameters, function (arg_1525, arg_1526) {
          return v_1468("div", {
            key: arg_1525._key,
            staticClass: "parameter-editor-item"
          }, [v_1468("div", {
            staticClass: "parameter-editor-row"
          }, [v_1468("a-input", {
            attrs: {
              size: "small",
              placeholder: v_1467.$t("customReport.designerParamsName")
            },
            model: {
              value: arg_1525.name,
              callback: function (arg_1529) {
                v_1467.$set(arg_1525, "name", "string" == typeof arg_1529 ? arg_1529.trim() : arg_1529);
              },
              expression: "parameter.name"
            }
          }), v_1468("a-input", {
            attrs: {
              size: "small",
              placeholder: v_1467.$t("customReport.designerParamsLabel")
            },
            model: {
              value: arg_1525.label,
              callback: function (arg_1531) {
                v_1467.$set(arg_1525, "label", "string" == typeof arg_1531 ? arg_1531.trim() : arg_1531);
              },
              expression: "parameter.label"
            }
          }), v_1468("a-select", {
            attrs: {
              size: "small",
              placeholder: v_1467.$t("customReport.designerParamsType")
            },
            model: {
              value: arg_1525.type,
              callback: function (arg_1533) {
                v_1467.$set(arg_1525, "type", arg_1533);
              },
              expression: "parameter.type"
            }
          }, [v_1468("a-select-option", {
            attrs: {
              value: "text"
            }
          }, [v_1467._v(v_1467._s(v_1467.$t("customReport.designerConditionContains")))]), v_1468("a-select-option", {
            attrs: {
              value: "number"
            }
          }, [v_1467._v(v_1467._s(v_1467.$t("customReport.designerConditionNe")))]), v_1468("a-select-option", {
            attrs: {
              value: "boolean"
            }
          }, [v_1467._v(v_1467._s(v_1467.$t("customReport.designerCondBold")))]), v_1468("a-select-option", {
            attrs: {
              value: "date"
            }
          }, [v_1467._v(v_1467._s(v_1467.$t("customReport.designerConditionEmpty")))]), v_1468("a-select-option", {
            attrs: {
              value: "datetime"
            }
          }, [v_1467._v("datetime")]), v_1468("a-select-option", {
            attrs: {
              value: "select"
            }
          }, [v_1467._v("select")]), v_1468("a-select-option", {
            attrs: {
              value: "multiSelect"
            }
          }, [v_1467._v("multiSelect")])], 1), v_1468("a-button", {
            attrs: {
              type: "link",
              icon: "delete"
            },
            on: {
              click: function (arg_1535) {
                return v_1467.removeParameter(arg_1526);
              }
            }
          })], 1), v_1468("div", {
            staticClass: "parameter-editor-row parameter-editor-row-secondary"
          }, [v_1468("a-input", {
            attrs: {
              size: "small",
              placeholder: v_1467.$t("customReport.designerParamsDefault")
            },
            model: {
              value: arg_1525.defaultValue,
              callback: function (arg_1537) {
                v_1467.$set(arg_1525, "defaultValue", arg_1537);
              },
              expression: "parameter.defaultValue"
            }
          }), "select" === arg_1525.type || "multiSelect" === arg_1525.type ? v_1468("a-input", {
            attrs: {
              size: "small",
              placeholder: v_1467.$t("customReport.designerParamsOptions")
            },
            model: {
              value: arg_1525.optionsText,
              callback: function (arg_1539) {
                v_1467.$set(arg_1525, "optionsText", arg_1539);
              },
              expression: "parameter.optionsText"
            }
          }) : v_1467._e(), v_1468("a-checkbox", {
            model: {
              value: arg_1525.required,
              callback: function (arg_1541) {
                v_1467.$set(arg_1525, "required", arg_1541);
              },
              expression: "parameter.required"
            }
          }, [v_1467._v(v_1467._s(v_1467.$t("customReport.designerParamsRequired")))])], 1)]);
        }), 0) : v_1468("a-empty", {
          attrs: {
            description: v_1467.$t("customReport.designerParamsNone")
          }
        })], 1)]), v_1468("a-tab-pane", {
          key: "conditions",
          attrs: {
            tab: v_1467.$t("customReport.designerConditionsTab")
          }
        }, [v_1468("div", {
          staticClass: "parameter-editor"
        }, [v_1468("div", {
          staticClass: "parameter-editor-toolbar"
        }, [v_1468("span", [v_1467._v(v_1467._s(v_1467.$t("customReport.designerConditionsHint")))]), v_1468("a-button", {
          attrs: {
            type: "link",
            size: "small",
            icon: "plus"
          },
          on: {
            click: v_1467.addConditionRule
          }
        }, [v_1467._v(v_1467._s(v_1467.$t("customReport.designerConditionsAdd")))])], 1), v_1467.conditionRules.length ? v_1468("div", {
          staticClass: "parameter-editor-list"
        }, v_1467._l(v_1467.conditionRules, function (arg_1543, arg_1544) {
          return v_1468("div", {
            key: arg_1543._key,
            staticClass: "condition-editor-item"
          }, [v_1468("div", {
            staticClass: "condition-editor-row"
          }, [v_1468("a-select", {
            attrs: {
              size: "small",
              "show-search": "",
              "option-filter-prop": "children",
              placeholder: v_1467.$t("customReport.designerConditionsField")
            },
            model: {
              value: arg_1543.field,
              callback: function (arg_1547) {
                v_1467.$set(arg_1543, "field", arg_1547);
              },
              expression: "rule.field"
            }
          }, v_1467._l(v_1467.fields, function (arg_1549) {
            return v_1468("a-select-option", {
              key: arg_1549.name,
              attrs: {
                value: arg_1549.name
              }
            }, [v_1467._v(v_1467._s(arg_1549.label || arg_1549.name))]);
          }), 1), v_1468("a-select", {
            attrs: {
              size: "small"
            },
            model: {
              value: arg_1543.operator,
              callback: function (arg_1551) {
                v_1467.$set(arg_1543, "operator", arg_1551);
              },
              expression: "rule.operator"
            }
          }, [v_1468("a-select-option", {
            attrs: {
              value: "eq"
            }
          }, [v_1467._v(v_1467._s(v_1467.$t("customReport.designerConditionEq")))]), v_1468("a-select-option", {
            attrs: {
              value: "ne"
            }
          }, [v_1467._v(v_1467._s(v_1467.$t("customReport.designerConditionNe")))]), v_1468("a-select-option", {
            attrs: {
              value: "gt"
            }
          }, [v_1467._v(v_1467._s(v_1467.$t("customReport.designerConditionGt")))]), v_1468("a-select-option", {
            attrs: {
              value: "gte"
            }
          }, [v_1467._v(v_1467._s(v_1467.$t("customReport.designerConditionGte")))]), v_1468("a-select-option", {
            attrs: {
              value: "lt"
            }
          }, [v_1467._v(v_1467._s(v_1467.$t("customReport.designerConditionLt")))]), v_1468("a-select-option", {
            attrs: {
              value: "lte"
            }
          }, [v_1467._v(v_1467._s(v_1467.$t("customReport.designerConditionLte")))]), v_1468("a-select-option", {
            attrs: {
              value: "contains"
            }
          }, [v_1467._v(v_1467._s(v_1467.$t("customReport.designerConditionContains")))]), v_1468("a-select-option", {
            attrs: {
              value: "empty"
            }
          }, [v_1467._v(v_1467._s(v_1467.$t("customReport.designerConditionEmpty")))]), v_1468("a-select-option", {
            attrs: {
              value: "notEmpty"
            }
          }, [v_1467._v(v_1467._s(v_1467.$t("customReport.designerConditionNotEmpty")))])], 1)], 1), ["empty", "notEmpty"].includes(arg_1543.operator) ? v_1467._e() : v_1468("div", {
            staticClass: "condition-editor-value"
          }, [v_1468("a-input", {
            attrs: {
              size: "small",
              placeholder: v_1467.$t("customReport.designerConditionsValue")
            },
            model: {
              value: arg_1543.value,
              callback: function (arg_1553) {
                v_1467.$set(arg_1543, "value", "string" == typeof arg_1553 ? arg_1553.trim() : arg_1553);
              },
              expression: "rule.value"
            }
          })], 1), v_1468("div", {
            staticClass: "condition-editor-style"
          }, [v_1468("label", {
            attrs: {
              title: v_1467.$t("customReport.designerCondFontColor")
            }
          }, [v_1468("span", [v_1467._v(v_1467._s(v_1467.$t("customReport.designerCondFont")))]), v_1468("input", {
            directives: [{
              name: "model",
              rawName: "v-model",
              value: arg_1543.style.color,
              expression: "rule.style.color"
            }],
            attrs: {
              type: "color",
              "aria-label": v_1467.$t("customReport.designerCondFontColor")
            },
            domProps: {
              value: arg_1543.style.color
            },
            on: {
              input: function (arg_1555) {
                arg_1555.target.composing || v_1467.$set(arg_1543.style, "color", arg_1555.target.value);
              }
            }
          })]), v_1468("label", {
            attrs: {
              title: v_1467.$t("customReport.designerCondBgColor")
            }
          }, [v_1468("span", [v_1467._v(v_1467._s(v_1467.$t("customReport.designerCondBg")))]), v_1468("input", {
            directives: [{
              name: "model",
              rawName: "v-model",
              value: arg_1543.style.background,
              expression: "rule.style.background"
            }],
            attrs: {
              type: "color",
              "aria-label": v_1467.$t("customReport.designerCondBgColor")
            },
            domProps: {
              value: arg_1543.style.background
            },
            on: {
              input: function (arg_1557) {
                arg_1557.target.composing || v_1467.$set(arg_1543.style, "background", arg_1557.target.value);
              }
            }
          })]), v_1468("a-checkbox", {
            model: {
              value: arg_1543.style.bold,
              callback: function (arg_1559) {
                v_1467.$set(arg_1543.style, "bold", arg_1559);
              },
              expression: "rule.style.bold"
            }
          }, [v_1467._v(v_1467._s(v_1467.$t("customReport.designerCondBold")))]), v_1468("a-checkbox", {
            model: {
              value: arg_1543.style.italic,
              callback: function (arg_1561) {
                v_1467.$set(arg_1543.style, "italic", arg_1561);
              },
              expression: "rule.style.italic"
            }
          }, [v_1467._v(v_1467._s(v_1467.$t("customReport.designerCondItalic")))]), v_1468("a-checkbox", {
            model: {
              value: arg_1543.hideRow,
              callback: function (arg_1563) {
                v_1467.$set(arg_1543, "hideRow", arg_1563);
              },
              expression: "rule.hideRow"
            }
          }, [v_1467._v(v_1467._s(v_1467.$t("customReport.designerCondHideRow")))]), v_1468("a-checkbox", {
            model: {
              value: arg_1543.stopIfTrue,
              callback: function (arg_1565) {
                v_1467.$set(arg_1543, "stopIfTrue", arg_1565);
              },
              expression: "rule.stopIfTrue"
            }
          }, [v_1467._v(v_1467._s(v_1467.$t("customReport.designerCondStopIfTrue")))]), v_1468("a-button", {
            attrs: {
              type: "link",
              icon: "delete"
            },
            on: {
              click: function (arg_1567) {
                return v_1467.removeConditionRule(arg_1544);
              }
            }
          })], 1)]);
        }), 0) : v_1468("a-empty", {
          attrs: {
            description: v_1467.$t("customReport.designerConditionsNone")
          }
        })], 1)]), v_1468("a-tab-pane", {
          key: "runtime",
          attrs: {
            tab: v_1467.$t("customReport.designerRuntimeTab")
          }
        }, [v_1468("a-form", {
          staticClass: "property-form",
          attrs: {
            layout: "vertical"
          }
        }, [v_1468("a-form-item", {
          attrs: {
            label: v_1467.$t("customReport.designerAutoRefresh")
          }
        }, [v_1468("div", {
          staticClass: "runtime-refresh-control"
        }, [v_1468("a-switch", {
          attrs: {
            size: "small"
          },
          model: {
            value: v_1467.runtimeOptions.autoRefresh,
            callback: function (arg_1569) {
              v_1467.$set(v_1467.runtimeOptions, "autoRefresh", arg_1569);
            },
            expression: "runtimeOptions.autoRefresh"
          }
        }), v_1468("a-input-number", {
          attrs: {
            min: 1,
            max: 3600,
            size: "small"
          },
          model: {
            value: v_1467.runtimeOptions.refreshSeconds,
            callback: function (arg_1571) {
              v_1467.$set(v_1467.runtimeOptions, "refreshSeconds", arg_1571);
            },
            expression: "runtimeOptions.refreshSeconds"
          }
        }), v_1468("span", {
          staticClass: "property-suffix"
        }, [v_1467._v(v_1467._s(v_1467.$t("customReport.designerSeconds")))])], 1), v_1468("span", {
          staticClass: "property-suffix"
        }, [v_1467._v(v_1467._s(v_1467.$t("customReport.designerRefreshHint")))])])], 1)], 1), v_1468("a-tab-pane", {
          key: "print",
          attrs: {
            tab: v_1467.$t("customReport.designerPrintTab")
          }
        }, [v_1468("a-form", {
          staticClass: "property-form",
          attrs: {
            layout: "vertical"
          }
        }, [v_1468("a-form-item", {
          attrs: {
            label: v_1467.$t("customReport.designerPaperSize")
          }
        }, [v_1468("a-select", {
          attrs: {
            size: "small"
          },
          model: {
            value: v_1467.printOptions.paperSize,
            callback: function (arg_1573) {
              v_1467.$set(v_1467.printOptions, "paperSize", arg_1573);
            },
            expression: "printOptions.paperSize"
          }
        }, [v_1468("a-select-option", {
          attrs: {
            value: "A4"
          }
        }, [v_1467._v("A4")]), v_1468("a-select-option", {
          attrs: {
            value: "A3"
          }
        }, [v_1467._v("A3")]), v_1468("a-select-option", {
          attrs: {
            value: "A2"
          }
        }, [v_1467._v("A2")]), v_1468("a-select-option", {
          attrs: {
            value: "A5"
          }
        }, [v_1467._v("A5")]), v_1468("a-select-option", {
          attrs: {
            value: "A6"
          }
        }, [v_1467._v("A6")]), v_1468("a-select-option", {
          attrs: {
            value: "Letter"
          }
        }, [v_1467._v("Letter")])], 1)], 1), v_1468("a-form-item", {
          attrs: {
            label: v_1467.$t("customReport.designerPrintOrientation")
          }
        }, [v_1468("a-radio-group", {
          attrs: {
            size: "small"
          },
          model: {
            value: v_1467.printOptions.orientation,
            callback: function (arg_1575) {
              v_1467.$set(v_1467.printOptions, "orientation", arg_1575);
            },
            expression: "printOptions.orientation"
          }
        }, [v_1468("a-radio-button", {
          attrs: {
            value: "portrait"
          }
        }, [v_1467._v(v_1467._s(v_1467.$t("customReport.designerOrientationPortrait")))]), v_1468("a-radio-button", {
          attrs: {
            value: "landscape"
          }
        }, [v_1467._v(v_1467._s(v_1467.$t("customReport.designerOrientationLandscape")))])], 1)], 1), v_1468("a-checkbox", {
          model: {
            value: v_1467.printOptions.repeatHeader,
            callback: function (arg_1577) {
              v_1467.$set(v_1467.printOptions, "repeatHeader", arg_1577);
            },
            expression: "printOptions.repeatHeader"
          }
        }, [v_1467._v(v_1467._s(v_1467.$t("customReport.designerRepeatHeader")))]), v_1468("a-input-number", {
          attrs: {
            size: "small",
            min: 0,
            max: 10000,
            placeholder: v_1467.$t("customReport.designerRowsPerPage")
          },
          model: {
            value: v_1467.printOptions.rowsPerPage,
            callback: function (arg_1579) {
              v_1467.$set(v_1467.printOptions, "rowsPerPage", arg_1579);
            },
            expression: "printOptions.rowsPerPage"
          }
        }), v_1468("a-form-item", {
          attrs: {
            label: v_1467.$t("customReport.designerPageHeader")
          }
        }, [v_1468("a-input", {
          attrs: {
            size: "small"
          },
          model: {
            value: v_1467.printOptions.headerText,
            callback: function (arg_1581) {
              v_1467.$set(v_1467.printOptions, "headerText", "string" == typeof arg_1581 ? arg_1581.trim() : arg_1581);
            },
            expression: "printOptions.headerText"
          }
        })], 1), v_1468("a-form-item", {
          attrs: {
            label: v_1467.$t("customReport.designerPageFooter")
          }
        }, [v_1468("a-input", {
          attrs: {
            size: "small"
          },
          model: {
            value: v_1467.printOptions.footerText,
            callback: function (arg_1583) {
              v_1467.$set(v_1467.printOptions, "footerText", "string" == typeof arg_1583 ? arg_1583.trim() : arg_1583);
            },
            expression: "printOptions.footerText"
          }
        })], 1)], 1)], 1)], 1)], 1)]), v_1468("a-modal", {
          attrs: {
            title: v_1467.$t("customReport.designerDatasetTitle"),
            width: "min(1080px, calc(100vw - 32px))",
            footer: null,
            "wrap-class-name": "custom-report-dialog custom-report-query-modal"
          },
          model: {
            value: v_1467.showDataSourcePanel,
            callback: function (arg_1585) {
              v_1467.showDataSourcePanel = arg_1585;
            },
            expression: "showDataSourcePanel"
          }
        }, [v_1468("section", {
          staticClass: "source-panel"
        }, [v_1468("header", {
          staticClass: "source-head"
        }, [v_1468("div", {
          staticClass: "source-head-main"
        }, [v_1468("span", {
          staticClass: "source-head-title"
        }, [v_1467._v(v_1467._s(v_1467.$t("customReport.designerQueryCondition")))]), v_1468("span", {
          staticClass: "source-context"
        }, [v_1467._v(v_1467._s(v_1467.datasetLabel) + " · " + v_1467._s(v_1467.periodLabel) + " · " + v_1467._s(v_1467.rawPreviewRows.length) + " " + v_1467._s(v_1467.$t("customReport.itemsUnit")))])]), v_1468("div", {
          staticClass: "scheme-controls"
        }, [v_1468("span", {
          staticClass: "scheme-label"
        }, [v_1467._v(v_1467._s(v_1467.$t("customReport.designerQueryScheme")))]), v_1468("a-select", {
          attrs: {
            "allow-clear": "",
            loading: v_1467.schemesLoading,
            placeholder: v_1467.$t("customReport.designerSchemeSelect")
          },
          on: {
            change: v_1467.applyScheme
          },
          model: {
            value: v_1467.selectedSchemeUuid,
            callback: function (arg_1587) {
              v_1467.selectedSchemeUuid = arg_1587;
            },
            expression: "selectedSchemeUuid"
          }
        }, v_1467._l(v_1467.schemes, function (arg_1589) {
          return v_1468("a-select-option", {
            key: arg_1589.uuid,
            attrs: {
              value: arg_1589.uuid
            }
          }, [v_1467._v(" " + v_1467._s(arg_1589.name) + " ")]);
        }), 1), v_1468("a-button", {
          attrs: {
            icon: "save"
          },
          on: {
            click: v_1467.openSchemeSave
          }
        }, [v_1467._v(v_1467._s(v_1467.$t("customReport.designerSchemeSave")))]), v_1467.selectedSchemeUuid ? v_1468("a-button", {
          attrs: {
            type: "link",
            icon: "delete"
          },
          on: {
            click: v_1467.removeScheme
          }
        }, [v_1467._v(v_1467._s(v_1467.$t("customReport.designerSchemeDelete")))]) : v_1467._e()], 1)]), v_1468("div", {
          staticClass: "source-section"
        }, [v_1468("div", {
          staticClass: "source-section-head"
        }, [v_1468("div", {
          staticClass: "source-section-title"
        }, [v_1467._v(v_1467._s(v_1467.$t("customReport.designerDatasetAndFilter")))]), v_1468("div", {
          staticClass: "dataset-select"
        }, [v_1468("label", [v_1467._v(v_1467._s(v_1467.$t("customReport.designerDataset")))]), v_1468("a-select", {
          attrs: {
            loading: v_1467.datasetsLoading || v_1467.fieldsLoading
          },
          on: {
            change: v_1467.changeDataset
          },
          model: {
            value: v_1467.dataset,
            callback: function (arg_1591) {
              v_1467.dataset = arg_1591;
            },
            expression: "dataset"
          }
        }, v_1467._l(v_1467.datasets, function (arg_1593) {
          return v_1468("a-select-option", {
            key: arg_1593.name,
            attrs: {
              value: arg_1593.name
            }
          }, [v_1467._v(" " + v_1467._s(arg_1593.label || arg_1593.name) + " ")]);
        }), 1)], 1)]), v_1468("report-query-controls", {
          attrs: {
            dataset: v_1467.dataset
          },
          on: {
            input: v_1467.invalidatePreview
          },
          model: {
            value: v_1467.datasetOptions,
            callback: function (arg_1595) {
              v_1467.datasetOptions = arg_1595;
            },
            expression: "datasetOptions"
          }
        }), v_1467.isExternalDataset ? v_1468("custom-report-external-controls", {
          attrs: {
            dataset: v_1467.dataset
          },
          on: {
            fields: v_1467.applyExternalFields,
            input: v_1467.invalidatePreview
          },
          model: {
            value: v_1467.datasetOptions,
            callback: function (arg_1597) {
              v_1467.datasetOptions = arg_1597;
            },
            expression: "datasetOptions"
          }
        }) : v_1467._e()], 1), v_1468("div", {
          staticClass: "source-section"
        }, [v_1468("div", {
          staticClass: "source-section-title"
        }, [v_1467._v(v_1467._s(v_1467.$t("customReport.designerSummaryTitle")))]), v_1468("div", {
          staticClass: "summary-controls"
        }, [v_1468("div", {
          staticClass: "summary-control"
        }, [v_1468("label", [v_1467._v(v_1467._s(v_1467.$t("customReport.designerGroupBy")))]), v_1468("a-select", {
          attrs: {
            disabled: "none" === v_1467.datasetOptions.aggregate
          },
          on: {
            change: v_1467.loadPreviewRows
          },
          model: {
            value: v_1467.datasetOptions.groupBy,
            callback: function (arg_1599) {
              v_1467.$set(v_1467.datasetOptions, "groupBy", arg_1599);
            },
            expression: "datasetOptions.groupBy"
          }
        }, [v_1468("a-select-option", {
          attrs: {
            value: "none"
          }
        }, [v_1467._v(v_1467._s(v_1467.$t("customReport.designerGroupNone")))]), v_1468("a-select-option", {
          attrs: {
            value: "device"
          }
        }, [v_1467._v(v_1467._s(v_1467.$t("customReport.designerGroupDevice")))]), v_1468("a-select-option", {
          attrs: {
            value: "data"
          }
        }, [v_1467._v(v_1467._s(v_1467.$t("customReport.designerGroupData")))]), v_1468("a-select-option", {
          attrs: {
            value: "hour"
          }
        }, [v_1467._v(v_1467._s(v_1467.$t("customReport.designerGroupHour")))]), v_1468("a-select-option", {
          attrs: {
            value: "day"
          }
        }, [v_1467._v(v_1467._s(v_1467.$t("customReport.designerGroupDay")))])], 1)], 1), v_1468("div", {
          staticClass: "summary-control"
        }, [v_1468("label", [v_1467._v(v_1467._s(v_1467.$t("customReport.designerAggregate")))]), v_1468("a-select", {
          on: {
            change: v_1467.loadPreviewRows
          },
          model: {
            value: v_1467.datasetOptions.aggregate,
            callback: function (arg_1601) {
              v_1467.$set(v_1467.datasetOptions, "aggregate", arg_1601);
            },
            expression: "datasetOptions.aggregate"
          }
        }, [v_1468("a-select-option", {
          attrs: {
            value: "none"
          }
        }, [v_1467._v(v_1467._s(v_1467.$t("customReport.designerAggregateDetail")))]), v_1468("a-select-option", {
          attrs: {
            value: "count"
          }
        }, [v_1467._v(v_1467._s(v_1467.$t("customReport.designerAggregateCount")))]), v_1468("a-select-option", {
          attrs: {
            value: "sum"
          }
        }, [v_1467._v(v_1467._s(v_1467.$t("customReport.designerAggregateSum")))]), v_1468("a-select-option", {
          attrs: {
            value: "avg"
          }
        }, [v_1467._v(v_1467._s(v_1467.$t("customReport.designerAggregateAvg")))]), v_1468("a-select-option", {
          attrs: {
            value: "min"
          }
        }, [v_1467._v(v_1467._s(v_1467.$t("customReport.designerAggregateMin")))]), v_1468("a-select-option", {
          attrs: {
            value: "max"
          }
        }, [v_1467._v(v_1467._s(v_1467.$t("customReport.designerAggregateMax")))]), v_1468("a-select-option", {
          attrs: {
            value: "first"
          }
        }, [v_1467._v(v_1467._s(v_1467.$t("customReport.designerAggregateFirst")))]), v_1468("a-select-option", {
          attrs: {
            value: "last"
          }
        }, [v_1467._v(v_1467._s(v_1467.$t("customReport.designerAggregateLast")))]), v_1468("a-select-option", {
          attrs: {
            value: "delta"
          }
        }, [v_1467._v(v_1467._s(v_1467.$t("customReport.designerAggregateDelta")))])], 1)], 1), v_1468("div", {
          staticClass: "summary-control"
        }, [v_1468("label", [v_1467._v(v_1467._s(v_1467.$t("customReport.designerAggregateField")))]), v_1468("a-select", {
          attrs: {
            disabled: "none" === v_1467.datasetOptions.aggregate || "count" === v_1467.datasetOptions.aggregate
          },
          on: {
            change: v_1467.loadPreviewRows
          },
          model: {
            value: v_1467.datasetOptions.aggregateField,
            callback: function (arg_1603) {
              v_1467.$set(v_1467.datasetOptions, "aggregateField", arg_1603);
            },
            expression: "datasetOptions.aggregateField"
          }
        }, v_1467._l(v_1467.numericFields, function (arg_1605) {
          return v_1468("a-select-option", {
            key: arg_1605.name,
            attrs: {
              value: arg_1605.name
            }
          }, [v_1467._v(" " + v_1467._s(arg_1605.label || arg_1605.name) + " ")]);
        }), 1)], 1)])])]), v_1467.previewError ? v_1468("a-alert", {
          attrs: {
            type: "error",
            message: v_1467.previewError,
            "show-icon": ""
          }
        }) : v_1467.previewComplete ? v_1467._e() : v_1468("a-alert", {
          attrs: {
            type: "warning",
            message: v_1467.$t("customReport.designerPreviewLimited"),
            "show-icon": ""
          }
        }), v_1468("div", {
          staticClass: "source-modal-footer"
        }, [v_1468("span", {
          staticClass: "preview-count"
        }, [v_1467._v(v_1467._s(v_1467.previewLoading ? v_1467.$t("customReport.designerQuerying") : "".concat(v_1467.$t("customReport.sourceRowsText"), " ").concat(v_1467.previewSourceRows, " ").concat(v_1467.$t("customReport.itemsUnit"), " / ").concat(v_1467.$t("customReport.currentRowsText"), " ").concat(v_1467.previewRows.length, " ").concat(v_1467.$t("customReport.itemsUnit"))))]), v_1468("div", {
          staticClass: "source-modal-actions"
        }, [v_1468("a-button", {
          on: {
            click: function (arg_1607) {
              v_1467.showDataSourcePanel = !1;
            }
          }
        }, [v_1467._v(v_1467._s(v_1467.$t("customReport.designerCancel")))]), v_1468("a-button", {
          attrs: {
            type: "primary",
            icon: "reload",
            loading: v_1467.previewLoading
          },
          on: {
            click: v_1467.runDatasetQuery
          }
        }, [v_1467._v(v_1467._s(v_1467.$t("customReport.designerQueryData")))])], 1)])], 1), v_1468("a-modal", {
          attrs: {
            title: v_1467.$t("customReport.designerSchemeSaveTitle"),
            "confirm-loading": v_1467.schemeSaving,
            "wrap-class-name": "custom-report-dialog"
          },
          on: {
            ok: v_1467.saveScheme
          },
          model: {
            value: v_1467.schemeSaveVisible,
            callback: function (arg_1609) {
              v_1467.schemeSaveVisible = arg_1609;
            },
            expression: "schemeSaveVisible"
          }
        }, [v_1468("a-form", {
          attrs: {
            layout: "vertical"
          }
        }, [v_1468("a-form-item", {
          attrs: {
            label: v_1467.$t("customReport.designerSchemeName"),
            required: ""
          }
        }, [v_1468("a-input", {
          attrs: {
            placeholder: v_1467.$t("customReport.designerSchemeNamePlaceholder")
          },
          on: {
            pressEnter: v_1467.saveScheme
          },
          model: {
            value: v_1467.schemeName,
            callback: function (arg_1611) {
              v_1467.schemeName = "string" == typeof arg_1611 ? arg_1611.trim() : arg_1611;
            },
            expression: "schemeName"
          }
        })], 1)], 1)], 1), v_1468("input", {
          ref: "importInput",
          staticClass: "hidden-file-input",
          attrs: {
            type: "file",
            accept: ".xlsx"
          },
          on: {
            change: v_1467.importTemplate
          }
        }), v_1468("input", {
          ref: "jsonInput",
          staticClass: "hidden-file-input",
          attrs: {
            type: "file",
            accept: ".json,application/json"
          },
          on: {
            change: v_1467.importSchemaJson
          }
        }), v_1468("input", {
          ref: "imageInput",
          staticClass: "hidden-file-input",
          attrs: {
            type: "file",
            accept: "image/png,image/jpeg,image/gif"
          },
          on: {
            change: v_1467.insertImageFile
          }
        }), v_1468("custom-report-data-source-manager", {
          ref: "dataSourceManager",
          on: {
            changed: v_1467.onDataSourcesChanged
          }
        }), v_1468("custom-report-runtime-panel", {
          ref: "runtimePanel",
          on: {
            changed: v_1467.loadDatasets
          }
        }), v_1468("a-modal", {
          attrs: {
            title: v_1467.$t("customReport.designerVersionsTitle"),
            footer: null,
            width: "min(680px, calc(100vw - 32px))",
            "wrap-class-name": "custom-report-dialog"
          },
          model: {
            value: v_1467.versionsVisible,
            callback: function (arg_1613) {
              v_1467.versionsVisible = arg_1613;
            },
            expression: "versionsVisible"
          }
        }, [v_1468("a-table", {
          attrs: {
            size: "small",
            "row-key": "uuid",
            columns: v_1467.versionColumns,
            "data-source": v_1467.versions,
            loading: v_1467.versionsLoading,
            pagination: {
              pageSize: 6
            }
          },
          scopedSlots: v_1467._u([{
            key: "publishedAt",
            fn: function (arg_1615) {
              return [v_1467._v(v_1467._s(v_1467.formatDate(arg_1615)))];
            }
          }, {
            key: "versionActions",
            fn: function (arg_1617) {
              return [v_1468("a-popconfirm", {
                attrs: {
                  title: v_1467.$t("customReport.designerVersionRestoreConfirm")
                },
                on: {
                  confirm: function (arg_1619) {
                    return v_1467.restoreVersion(arg_1617);
                  }
                }
              }, [v_1468("a-button", {
                attrs: {
                  type: "link",
                  icon: "rollback"
                }
              }, [v_1467._v(v_1467._s(v_1467.$t("customReport.designerVersionRestore")))])], 1)];
            }
          }])
        })], 1), v_1468("a-modal", {
          attrs: {
            title: v_1467.$t("customReport.designerAiPromptTitle"),
            width: "min(720px, calc(100vw - 32px))",
            "wrap-class-name": "custom-report-dialog",
            footer: null,
            "mask-closable": !v_1467.aiLoading
          },
          model: {
            value: v_1467.aiPromptVisible,
            callback: function (arg_1621) {
              v_1467.aiPromptVisible = arg_1621;
            },
            expression: "aiPromptVisible"
          }
        }, [v_1468("a-alert", {
          staticClass: "ai-prompt-tip",
          attrs: {
            type: "info",
            "show-icon": "",
            message: v_1467.$t("customReport.designerAiPromptTip")
          }
        }), v_1468("a-textarea", {
          attrs: {
            rows: 4,
            disabled: v_1467.aiLoading,
            placeholder: v_1467.$t("customReport.designerAiPromptPlaceholder")
          },
          on: {
            pressEnter: v_1467.onAiPromptEnter
          },
          nativeOn: {
            paste: function (arg_1623) {
              return v_1467.onAiPaste.apply(null, arguments);
            }
          },
          model: {
            value: v_1467.aiPrompt,
            callback: function (arg_1625) {
              v_1467.aiPrompt = arg_1625;
            },
            expression: "aiPrompt"
          }
        }), v_1467.aiPendingImages.length ? v_1468("div", {
          staticClass: "ai-pending-images"
        }, v_1467._l(v_1467.aiPendingImages, function (arg_1627) {
          return v_1468("div", {
            key: arg_1627.id,
            staticClass: "ai-pending-image",
            attrs: {
              title: arg_1627.name
            }
          }, [v_1468("img", {
            attrs: {
              src: arg_1627.dataUrl,
              alt: arg_1627.name
            }
          }), v_1468("a-icon", {
            staticClass: "ai-pending-image-remove",
            attrs: {
              type: "close"
            },
            on: {
              click: function (arg_1629) {
                return v_1467.removeAiImage(arg_1627.id);
              }
            }
          })], 1);
        }), 0) : v_1467._e(), v_1468("div", {
          staticClass: "ai-context-row"
        }, [v_1468("span", {
          staticClass: "ai-context-label"
        }, [v_1467._v(v_1467._s(v_1467.$t("customReport.designerAiContext")))]), v_1468("span", {
          staticClass: "ai-context-value"
        }, [v_1467._v(v_1467._s(v_1467.aiContextText))])]), v_1468("div", {
          staticClass: "ai-actions"
        }, [v_1468("a-tooltip", {
          attrs: {
            title: "上传参考图片（最多 " + v_1467.maxImages + " 张，单张 ≤ 4MB）"
          }
        }, [v_1468("a-button", {
          attrs: {
            icon: "picture",
            disabled: v_1467.aiLoading || v_1467.aiPendingImages.length >= v_1467.maxImages
          },
          on: {
            click: v_1467.aiPickImage
          }
        }, [v_1467._v("上传图片")])], 1), v_1468("a-button", {
          attrs: {
            type: "primary",
            icon: "thunderbolt",
            loading: v_1467.aiLoading
          },
          on: {
            click: v_1467.generateAiReport
          }
        }, [v_1467._v(" " + v_1467._s(v_1467.$t("customReport.designerAiGenerate")) + " ")]), v_1468("a-button", {
          attrs: {
            disabled: v_1467.aiLoading
          },
          on: {
            click: function (arg_1631) {
              v_1467.aiPromptVisible = !1;
            }
          }
        }, [v_1467._v(v_1467._s(v_1467.$t("customReport.designerCancel")))]), v_1467.aiApplied ? v_1468("span", {
          staticClass: "ai-applied"
        }, [v_1467._v(v_1467._s(v_1467.aiApplied))]) : v_1467._e()], 1), v_1467.aiError ? v_1468("a-alert", {
          staticClass: "ai-error",
          attrs: {
            type: "error",
            "show-icon": "",
            message: v_1467.aiError
          }
        }) : v_1467._e(), v_1468("input", {
          ref: "aiImageInput",
          staticClass: "hidden-file-input",
          attrs: {
            type: "file",
            accept: "image/png,image/jpeg,image/gif,image/webp",
            multiple: ""
          },
          on: {
            change: v_1467.onAiImagePicked
          }
        }), v_1467.aiPlan ? [v_1468("a-divider", {
          staticClass: "ai-divider",
          attrs: {
            orientation: "left"
          }
        }, [v_1467._v(v_1467._s(v_1467.$t("customReport.designerAiResult")))]), v_1468("div", {
          staticClass: "ai-plan-summary"
        }, [v_1468("div", {
          staticClass: "ai-plan-title"
        }, [v_1468("strong", [v_1467._v(v_1467._s(v_1467.aiPlan.reportName || v_1467.$t("customReport.designerAiUntitled")))]), v_1467.aiPlanLayoutText ? v_1468("span", {
          staticClass: "ai-plan-layout"
        }, [v_1467._v(v_1467._s(v_1467.aiPlanLayoutText))]) : v_1467._e(), v_1467.aiPlan.description ? v_1468("span", {
          staticClass: "ai-plan-desc"
        }, [v_1467._v(v_1467._s(v_1467.aiPlan.description))]) : v_1467._e()]), v_1468("div", {
          staticClass: "ai-plan-stats"
        }, [v_1467._v(" " + v_1467._s(v_1467.$t("customReport.designerAiStats", {
          cells: v_1467.aiPlanCellCount,
          charts: v_1467.aiPlanChartCount,
          rules: v_1467.aiPlanRuleCount,
          params: v_1467.aiPlanParamCount
        })) + " ")])]), v_1468("pre", {
          staticClass: "ai-plan-json"
        }, [v_1467._v(v_1467._s(v_1467.aiPlanJson))]), v_1467.aiPlan.notes ? v_1468("div", {
          staticClass: "ai-plan-notes"
        }, [v_1467._v(v_1467._s(v_1467.aiPlan.notes))]) : v_1467._e(), v_1468("a-button", {
          staticClass: "ai-apply-button",
          attrs: {
            type: "primary",
            icon: "check"
          },
          on: {
            click: v_1467.applyAiReport
          }
        }, [v_1467._v(" " + v_1467._s(v_1467.$t("customReport.designerAiApply")) + " ")]), v_1468("p", {
          staticClass: "ai-apply-hint"
        }, [v_1467._v(v_1467._s(v_1467.$t("customReport.designerAiApplyHint")))])] : v_1467._e()], 2)], 1);
      }, [], !1, null, "008d4866", null);
    arg_654.default = v_680.exports;
  },
  dd2d: function (arg_1633, arg_1634, arg_1635) {
    'use strict';

    arg_1635.d(arg_1634, "b", function () {
      return v_1651;
    }), arg_1635.d(arg_1634, "a", function () {
      return v_1653;
    });
    var v_1636 = arg_1635("2909"),
      v_1637 = arg_1635("5530"),
      v_1638 = arg_1635("53ca"),
      v_1639 = (arg_1635("d9e2"), arg_1635("99af"), arg_1635("4de4"), arg_1635("caad"), arg_1635("d81d"), arg_1635("14d9"), arg_1635("b65f"), arg_1635("a9e3"), arg_1635("f00c"), arg_1635("d3b7"), arg_1635("ac1f"), arg_1635("466d"), arg_1635("38cf"), arg_1635("cc71"), arg_1635("c5d0"), arg_1635("0643"), arg_1635("2382"), arg_1635("4e3e"), arg_1635("a573"), arg_1635("159b"), ["rows", "matrix", "panel"]),
      v_1640 = {
        bold: !0,
        fontSize: 14,
        align: "center"
      },
      v_1641 = {
        bold: !0,
        backgroundColor: "#EAF3FB",
        align: "center"
      },
      v_1642 = {
        bold: !0
      },
      v_1643 = {
        bold: !0,
        backgroundColor: "#EAF3FB",
        align: "center"
      },
      v_1644 = {
        bold: !0,
        fontSize: 18,
        align: "center"
      };
    function v_1645(arg_1675) {
      return null == arg_1675 ? "" : String(arg_1675);
    }
    function v_1646(arg_1677) {
      var v_1678 = v_1645(arg_1677 && (arg_1677.label || arg_1677.key) || ""),
        v_1679 = v_1678.match(/^\{\{\s*([^{}]+?)\s*\}\}$/);
      return v_1679 ? v_1679[1] : v_1678;
    }
    function v_1647(arg_1683) {
      for (var v_1684 = "", v_1685 = arg_1683 + 1; v_1685 > 0;) {
        var v_1686 = (v_1685 - 1) % 26;
        v_1684 = String.fromCharCode(65 + v_1686) + v_1684, v_1685 = Math.floor((v_1685 - 1) / 26);
      }
      return v_1684;
    }
    function v_1648(arg_1691, arg_1692, arg_1693, arg_1694) {
      var v_1695 = {
        sum: "SUM",
        total: "SUM",
        avg: "AVERAGE",
        average: "AVERAGE",
        max: "MAX",
        min: "MIN",
        count: "COUNT",
        counta: "COUNTA"
      }[String(arg_1691 || "").toLowerCase()];
      return v_1695 ? "=".concat(v_1695, "(").concat(arg_1692).concat(arg_1693, ":").concat(arg_1692).concat(arg_1694, ")") : "";
    }
    function v_1649(arg_1701) {
      var v_1702 = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
      if (!arg_1701 || "object" !== Object(v_1638.a)(arg_1701)) return Object(v_1637.a)({}, v_1702);
      var v_1703 = Object(v_1637.a)({}, v_1702);
      if (void 0 !== arg_1701.bold && arg_1701.bold && (v_1703.bold = !0), arg_1701.fontSize && (v_1703.fontSize = Number(arg_1701.fontSize) || void 0), arg_1701.fontColor && (v_1703.fontColor = arg_1701.fontColor), arg_1701.backgroundColor && (v_1703.backgroundColor = arg_1701.backgroundColor), arg_1701.italic && (v_1703.italic = !0), void 0 !== arg_1701.align) {
        var v_1704 = Number(arg_1701.align);
        v_1703.align = Number.isFinite(v_1704) && v_1704 >= 0 && v_1704 <= 3 ? v_1704 : "center" === String(arg_1701.align) ? 2 : "right" === String(arg_1701.align) ? 3 : 0;
      }
      return arg_1701.numberFormat && (v_1703.numberFormat = arg_1701.numberFormat), v_1703;
    }
    function v_1650(arg_1709, arg_1710) {
      if (null == arg_1709 || "" === arg_1709) return arg_1710;
      if ("number" == typeof arg_1709) return Number.isFinite(arg_1709) ? Math.trunc(arg_1709) : arg_1710;
      var v_1711 = String(arg_1709).match(/-?\d+/);
      if (!v_1711) return arg_1710;
      var v_1712 = Number(v_1711[0]);
      return Number.isFinite(v_1712) ? v_1712 : arg_1710;
    }
    function v_1651() {
      var v_1717 = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {},
        v_1718 = Object(v_1637.a)({}, v_1717),
        v_1719 = String(v_1718.layout || "rows");
      if (v_1718.layout = v_1639.includes(v_1719) ? v_1719 : "rows", v_1718.bucketPattern) {
        var v_1720 = v_1718.bucketPattern,
          v_1721 = v_1650(v_1720.from, 0),
          v_1722 = v_1650(v_1720.to, 23);
        v_1722 < v_1721 && (v_1722 = v_1721);
        var v_1723 = v_1722 - v_1721 + 1;
        if ((Array.isArray(v_1718.buckets) ? v_1718.buckets : []).length !== v_1723) {
          for (var v_1724 = Number(v_1720.width) || 64, v_1725 = [], v_1726 = Math.min(v_1723, 60), v_1727 = v_1721; v_1727 < v_1721 + v_1726; v_1727 += 1) v_1725.push({
            key: "".concat(v_1720.keyPrefix || "h").concat(v_1727),
            label: "".concat(v_1720.labelPrefix || "").concat(v_1727).concat(void 0 === v_1720.labelSuffix ? "h" : v_1720.labelSuffix),
            width: v_1724
          });
          v_1718.buckets = v_1725;
        }
      }
      return v_1718._titleStyle = v_1649(v_1718.titleStyle, v_1640), v_1718._headerStyle = v_1649(v_1718.headerStyle, v_1641), v_1718._statsStyle = v_1649(v_1718.statsStyle, v_1642), v_1718._cardLabelStyle = v_1649(v_1718.cardLabelStyle, v_1643), v_1718._cardValueStyle = v_1649(v_1718.cardValueStyle, v_1644), v_1718;
    }
    var v_1652 = {
      rows: function (arg_1739) {
        var v_1740 = Array.isArray(arg_1739.columns) ? arg_1739.columns : [];
        if (!v_1740.length) throw new Error("rows 布局需要 columns");
        var v_1741 = Array.isArray(arg_1739.stats) ? arg_1739.stats : [],
          v_1742 = {},
          v_1743 = [],
          v_1744 = 0,
          v_1745 = v_1740.length - 1,
          v_1746 = arg_1739.title || arg_1739.reportName;
        v_1746 && (v_1742[v_1744] = {
          0: v_1649(arg_1739._titleStyle, {
            v: v_1645(v_1746)
          })
        }, v_1743.push({
          startRow: v_1744,
          startColumn: 0,
          endRow: v_1744,
          endColumn: v_1745
        }), v_1744 += 1);
        var v_1747 = v_1744;
        v_1742[v_1747] = {}, v_1740.forEach(function (arg_1763, arg_1764) {
          var v_1765 = v_1649(arg_1763.headerStyle, {});
          v_1742[v_1747][arg_1764] = v_1649(v_1765, Object(v_1637.a)({
            v: v_1646(arg_1763)
          }, arg_1739._headerStyle));
        });
        var v_1748 = v_1744 += 1;
        v_1742[v_1748] = {}, v_1740.forEach(function (arg_1769, arg_1770) {
          var v_1771 = v_1649(arg_1769.detailStyle, {}),
            v_1772 = arg_1769.key ? {
              v: "{{".concat(arg_1769.key, "}}")
            } : {};
          "number" === arg_1769.type && (v_1772.numeric = !0), void 0 !== arg_1769.align && null !== arg_1769.align && void 0 === v_1771.align && Object.assign(v_1771, v_1649({
            align: arg_1769.align
          }, {}));
          var v_1773 = arg_1769.numberFormat;
          if (!v_1773 && void 0 !== arg_1769.decimals && null !== arg_1769.decimals) {
            var v_1774 = Math.max(0, Math.min(6, Number(arg_1769.decimals) || 0));
            v_1773 = v_1774 > 0 ? "0.".concat("0".repeat(v_1774)) : "0";
          }
          v_1773 && (v_1772.numberFormat = v_1773), v_1742[v_1748][arg_1770] = v_1649(v_1771, v_1772);
        }), v_1744 += 1;
        var v_1749 = v_1748 + 1;
        v_1741.forEach(function (arg_1781) {
          v_1742[v_1744] = {
            0: v_1649(arg_1739._statsStyle, {
              v: v_1645(arg_1781.label || arg_1781.type)
            })
          }, v_1740.forEach(function (arg_1783, arg_1784) {
            if (0 !== arg_1784) {
              if ("number" === arg_1783.type) {
                var v_1785 = v_1648(arg_1781.type, v_1647(arg_1784), v_1749, 1000);
                v_1742[v_1744][arg_1784] = v_1785 ? {
                  f: v_1785,
                  numeric: !0
                } : {};
              } else v_1742[v_1744][arg_1784] = {};
            }
          }), v_1744 += 1;
        });
        var v_1750 = arg_1739.tableStyle && arg_1739.tableStyle.border ? {
          startRow: v_1746 ? 0 : v_1747,
          startColumn: 0,
          endRow: v_1744 - 1,
          endColumn: v_1745
        } : null;
        return {
          cellData: v_1742,
          mergeData: v_1743,
          detailRow: v_1748,
          headerRow: v_1747,
          lastColumn: v_1745,
          columnWidths: v_1740.map(function (arg_1789) {
            return Number(arg_1789.width) || ("number" === arg_1789.type ? 110 : 140);
          }),
          fields: v_1740.map(function (arg_1791, arg_1792) {
            return arg_1791.key ? {
              field: arg_1791.key,
              label: arg_1791.label || arg_1791.key,
              column: arg_1792
            } : null;
          }).filter(Boolean),
          borderInfo: v_1750
        };
      },
      matrix: function (arg_1795) {
        var v_1796 = Array.isArray(arg_1795.rowFields) ? arg_1795.rowFields : [],
          v_1797 = Array.isArray(arg_1795.buckets) ? arg_1795.buckets : [];
        if (!v_1796.length) throw new Error("matrix 布局需要 rowFields");
        if (!v_1797.length) throw new Error("matrix 布局需要 buckets");
        var v_1798 = Array.isArray(arg_1795.stats) ? arg_1795.stats : [],
          v_1799 = {},
          v_1800 = [],
          v_1801 = 0,
          v_1802 = v_1796.length + v_1797.length - 1,
          v_1803 = arg_1795.title || arg_1795.reportName;
        v_1803 && (v_1799[v_1801] = {
          0: v_1649(arg_1795._titleStyle, {
            v: v_1645(v_1803)
          })
        }, v_1800.push({
          startRow: v_1801,
          startColumn: 0,
          endRow: v_1801,
          endColumn: v_1802
        }), v_1801 += 1);
        var v_1804 = v_1801;
        v_1799[v_1804] = {}, v_1796.forEach(function (arg_1823, arg_1824) {
          v_1799[v_1804][arg_1824] = v_1649(arg_1795._headerStyle, {
            v: v_1646(arg_1823)
          });
        }), v_1797.forEach(function (arg_1827, arg_1828) {
          v_1799[v_1804][v_1796.length + arg_1828] = v_1649(arg_1795._headerStyle, {
            v: v_1646(arg_1827)
          });
        });
        var v_1805 = (v_1801 += 1) + v_1798.length,
          v_1806 = v_1805 + 1;
        v_1798.forEach(function (arg_1831) {
          v_1799[v_1801] = {}, v_1799[v_1801][v_1796.length - 1] = v_1649(arg_1795._statsStyle, {
            v: v_1645(arg_1831.label || arg_1831.type)
          }), v_1797.forEach(function (arg_1833, arg_1834) {
            var v_1835 = v_1796.length + arg_1834,
              v_1836 = v_1648(arg_1831.type, v_1647(v_1835), v_1806, 1000);
            v_1799[v_1801][v_1835] = v_1836 ? {
              f: v_1836,
              numeric: !0
            } : {};
          }), v_1801 += 1;
        }), v_1799[v_1805] = {}, v_1796.forEach(function (arg_1841, arg_1842) {
          v_1799[v_1805][arg_1842] = arg_1841.key ? {
            v: "{{".concat(arg_1841.key, "}}")
          } : {};
        }), v_1797.forEach(function (arg_1845, arg_1846) {
          v_1799[v_1805][v_1796.length + arg_1846] = arg_1845.key ? {
            v: "{{".concat(arg_1845.key, "}}"),
            numeric: !0
          } : {};
        }), v_1798.length > 1 && v_1796.forEach(function (arg_1849, arg_1850) {
          arg_1850 !== v_1796.length - 1 && v_1800.push({
            startRow: v_1804 + 1,
            startColumn: arg_1850,
            endRow: v_1805 - 1,
            endColumn: arg_1850
          });
        });
        var v_1807 = v_1796.map(function (arg_1853) {
          return Number(arg_1853.width) || 130;
        });
        v_1797.forEach(function (arg_1855) {
          return v_1807.push(Number(arg_1855.width) || 64);
        });
        var v_1808 = arg_1795.tableStyle && arg_1795.tableStyle.border ? {
          startRow: v_1803 ? 0 : v_1804,
          startColumn: 0,
          endRow: v_1805 + (v_1798.length || 0),
          endColumn: v_1802
        } : null;
        return {
          cellData: v_1799,
          mergeData: v_1800,
          detailRow: v_1805,
          headerRow: v_1804,
          lastColumn: v_1802,
          columnWidths: v_1807,
          fields: [].concat(Object(v_1636.a)(v_1796), Object(v_1636.a)(v_1797)).map(function (arg_1857, arg_1858) {
            return arg_1857.key ? {
              field: arg_1857.key,
              label: arg_1857.label || arg_1857.key,
              column: arg_1858
            } : null;
          }).filter(Boolean),
          borderInfo: v_1808
        };
      },
      panel: function (arg_1861) {
        var v_1862 = Array.isArray(arg_1861.cards) ? arg_1861.cards : [];
        if (!v_1862.length) throw new Error("panel 布局需要 cards");
        var v_1863 = {},
          v_1864 = [],
          v_1865 = 0,
          v_1866 = arg_1861.title || arg_1861.reportName;
        v_1866 && (v_1863[v_1865] = {
          0: v_1649(arg_1861._titleStyle, {
            v: v_1645(v_1866)
          })
        }, v_1864.push({
          startRow: v_1865,
          startColumn: 0,
          endRow: v_1865,
          endColumn: v_1862.length - 1
        }), v_1865 += 1);
        var v_1867 = v_1865,
          v_1868 = v_1865 + 1;
        return v_1863[v_1867] = {}, v_1863[v_1868] = {}, v_1862.forEach(function (arg_1877, arg_1878) {
          v_1863[v_1867][arg_1878] = v_1649(arg_1861._cardLabelStyle, {
            v: v_1646(arg_1877)
          });
          var v_1879 = arg_1877.formula || (arg_1877.key ? "=TAG(\"".concat(arg_1877.key, "\")") : ""),
            v_1880 = v_1879 ? {
              f: v_1879,
              numeric: !0
            } : {};
          (void 0 !== arg_1877.decimals || arg_1877.numberFormat) && (v_1880.numberFormat = arg_1877.numberFormat || "0.".concat("0".repeat(Math.max(0, Math.min(6, Number(arg_1877.decimals) || 0))))), v_1863[v_1868][arg_1878] = v_1649(arg_1861._cardValueStyle, v_1880);
        }), {
          cellData: v_1863,
          mergeData: v_1864,
          detailRow: v_1868,
          headerRow: v_1867,
          lastColumn: v_1862.length - 1,
          columnWidths: v_1862.map(function (arg_1885) {
            return Number(arg_1885.width) || 150;
          }),
          fields: []
        };
      }
    };
    function v_1653() {
      var v_1887 = v_1651(arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {}),
        v_1888 = v_1652[v_1887.layout];
      if (!v_1888) throw new Error("不支持的布局: ".concat(v_1887.layout));
      var v_1889 = v_1888(v_1887);
      return Object(v_1637.a)(Object(v_1637.a)({}, v_1889), {}, {
        layout: v_1887.layout
      });
    }
  }
}]);