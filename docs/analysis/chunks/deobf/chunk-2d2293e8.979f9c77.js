(window.webpackJsonp = window.webpackJsonp || []).push([["chunk-2d2293e8"], {
  dd2d: function (arg_1, arg_2, arg_3) {
    'use strict';

    arg_3.d(arg_2, "b", function () {
      return v_19;
    }), arg_3.d(arg_2, "a", function () {
      return v_21;
    });
    var v_4 = arg_3("2909"),
      v_5 = arg_3("5530"),
      v_6 = arg_3("53ca"),
      v_7 = (arg_3("d9e2"), arg_3("99af"), arg_3("4de4"), arg_3("caad"), arg_3("d81d"), arg_3("14d9"), arg_3("b65f"), arg_3("a9e3"), arg_3("f00c"), arg_3("d3b7"), arg_3("ac1f"), arg_3("466d"), arg_3("38cf"), arg_3("cc71"), arg_3("c5d0"), arg_3("0643"), arg_3("2382"), arg_3("4e3e"), arg_3("a573"), arg_3("159b"), ["rows", "matrix", "panel"]),
      v_8 = {
        bold: !0,
        fontSize: 14,
        align: "center"
      },
      v_9 = {
        bold: !0,
        backgroundColor: "#EAF3FB",
        align: "center"
      },
      v_10 = {
        bold: !0
      },
      v_11 = {
        bold: !0,
        backgroundColor: "#EAF3FB",
        align: "center"
      },
      v_12 = {
        bold: !0,
        fontSize: 18,
        align: "center"
      };
    function v_13(arg_43) {
      return null == arg_43 ? "" : String(arg_43);
    }
    function v_14(arg_45) {
      var v_46 = v_13(arg_45 && (arg_45.label || arg_45.key) || ""),
        v_47 = v_46.match(/^\{\{\s*([^{}]+?)\s*\}\}$/);
      return v_47 ? v_47[1] : v_46;
    }
    function v_15(arg_51) {
      for (var v_52 = "", v_53 = arg_51 + 1; v_53 > 0;) {
        var v_54 = (v_53 - 1) % 26;
        v_52 = String.fromCharCode(65 + v_54) + v_52, v_53 = Math.floor((v_53 - 1) / 26);
      }
      return v_52;
    }
    function v_16(arg_59, arg_60, arg_61, arg_62) {
      var v_63 = {
        sum: "SUM",
        total: "SUM",
        avg: "AVERAGE",
        average: "AVERAGE",
        max: "MAX",
        min: "MIN",
        count: "COUNT",
        counta: "COUNTA"
      }[String(arg_59 || "").toLowerCase()];
      return v_63 ? "=".concat(v_63, "(").concat(arg_60).concat(arg_61, ":").concat(arg_60).concat(arg_62, ")") : "";
    }
    function v_17(arg_69) {
      var v_70 = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
      if (!arg_69 || "object" !== Object(v_6.a)(arg_69)) return Object(v_5.a)({}, v_70);
      var v_71 = Object(v_5.a)({}, v_70);
      if (void 0 !== arg_69.bold && arg_69.bold && (v_71.bold = !0), arg_69.fontSize && (v_71.fontSize = Number(arg_69.fontSize) || void 0), arg_69.fontColor && (v_71.fontColor = arg_69.fontColor), arg_69.backgroundColor && (v_71.backgroundColor = arg_69.backgroundColor), arg_69.italic && (v_71.italic = !0), void 0 !== arg_69.align) {
        var v_72 = Number(arg_69.align);
        v_71.align = Number.isFinite(v_72) && v_72 >= 0 && v_72 <= 3 ? v_72 : "center" === String(arg_69.align) ? 2 : "right" === String(arg_69.align) ? 3 : 0;
      }
      return arg_69.numberFormat && (v_71.numberFormat = arg_69.numberFormat), v_71;
    }
    function v_18(arg_77, arg_78) {
      if (null == arg_77 || "" === arg_77) return arg_78;
      if ("number" == typeof arg_77) return Number.isFinite(arg_77) ? Math.trunc(arg_77) : arg_78;
      var v_79 = String(arg_77).match(/-?\d+/);
      if (!v_79) return arg_78;
      var v_80 = Number(v_79[0]);
      return Number.isFinite(v_80) ? v_80 : arg_78;
    }
    function v_19() {
      var v_85 = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {},
        v_86 = Object(v_5.a)({}, v_85),
        v_87 = String(v_86.layout || "rows");
      if (v_86.layout = v_7.includes(v_87) ? v_87 : "rows", v_86.bucketPattern) {
        var v_88 = v_86.bucketPattern,
          v_89 = v_18(v_88.from, 0),
          v_90 = v_18(v_88.to, 23);
        v_90 < v_89 && (v_90 = v_89);
        var v_91 = v_90 - v_89 + 1;
        if ((Array.isArray(v_86.buckets) ? v_86.buckets : []).length !== v_91) {
          for (var v_92 = Number(v_88.width) || 64, v_93 = [], v_94 = Math.min(v_91, 60), v_95 = v_89; v_95 < v_89 + v_94; v_95 += 1) v_93.push({
            key: "".concat(v_88.keyPrefix || "h").concat(v_95),
            label: "".concat(v_88.labelPrefix || "").concat(v_95).concat(void 0 === v_88.labelSuffix ? "h" : v_88.labelSuffix),
            width: v_92
          });
          v_86.buckets = v_93;
        }
      }
      return v_86._titleStyle = v_17(v_86.titleStyle, v_8), v_86._headerStyle = v_17(v_86.headerStyle, v_9), v_86._statsStyle = v_17(v_86.statsStyle, v_10), v_86._cardLabelStyle = v_17(v_86.cardLabelStyle, v_11), v_86._cardValueStyle = v_17(v_86.cardValueStyle, v_12), v_86;
    }
    var v_20 = {
      rows: function (arg_107) {
        var v_108 = Array.isArray(arg_107.columns) ? arg_107.columns : [];
        if (!v_108.length) throw new Error("rows 布局需要 columns");
        var v_109 = Array.isArray(arg_107.stats) ? arg_107.stats : [],
          v_110 = {},
          v_111 = [],
          v_112 = 0,
          v_113 = v_108.length - 1,
          v_114 = arg_107.title || arg_107.reportName;
        v_114 && (v_110[v_112] = {
          0: v_17(arg_107._titleStyle, {
            v: v_13(v_114)
          })
        }, v_111.push({
          startRow: v_112,
          startColumn: 0,
          endRow: v_112,
          endColumn: v_113
        }), v_112 += 1);
        var v_115 = v_112;
        v_110[v_115] = {}, v_108.forEach(function (arg_131, arg_132) {
          var v_133 = v_17(arg_131.headerStyle, {});
          v_110[v_115][arg_132] = v_17(v_133, Object(v_5.a)({
            v: v_14(arg_131)
          }, arg_107._headerStyle));
        });
        var v_116 = v_112 += 1;
        v_110[v_116] = {}, v_108.forEach(function (arg_137, arg_138) {
          var v_139 = v_17(arg_137.detailStyle, {}),
            v_140 = arg_137.key ? {
              v: "{{".concat(arg_137.key, "}}")
            } : {};
          "number" === arg_137.type && (v_140.numeric = !0), void 0 !== arg_137.align && null !== arg_137.align && void 0 === v_139.align && Object.assign(v_139, v_17({
            align: arg_137.align
          }, {}));
          var v_141 = arg_137.numberFormat;
          if (!v_141 && void 0 !== arg_137.decimals && null !== arg_137.decimals) {
            var v_142 = Math.max(0, Math.min(6, Number(arg_137.decimals) || 0));
            v_141 = v_142 > 0 ? "0.".concat("0".repeat(v_142)) : "0";
          }
          v_141 && (v_140.numberFormat = v_141), v_110[v_116][arg_138] = v_17(v_139, v_140);
        }), v_112 += 1;
        var v_117 = v_116 + 1;
        v_109.forEach(function (arg_149) {
          v_110[v_112] = {
            0: v_17(arg_107._statsStyle, {
              v: v_13(arg_149.label || arg_149.type)
            })
          }, v_108.forEach(function (arg_151, arg_152) {
            if (0 !== arg_152) {
              if ("number" === arg_151.type) {
                var v_153 = v_16(arg_149.type, v_15(arg_152), v_117, 1000);
                v_110[v_112][arg_152] = v_153 ? {
                  f: v_153,
                  numeric: !0
                } : {};
              } else v_110[v_112][arg_152] = {};
            }
          }), v_112 += 1;
        });
        var v_118 = arg_107.tableStyle && arg_107.tableStyle.border ? {
          startRow: v_114 ? 0 : v_115,
          startColumn: 0,
          endRow: v_112 - 1,
          endColumn: v_113
        } : null;
        return {
          cellData: v_110,
          mergeData: v_111,
          detailRow: v_116,
          headerRow: v_115,
          lastColumn: v_113,
          columnWidths: v_108.map(function (arg_157) {
            return Number(arg_157.width) || ("number" === arg_157.type ? 110 : 140);
          }),
          fields: v_108.map(function (arg_159, arg_160) {
            return arg_159.key ? {
              field: arg_159.key,
              label: arg_159.label || arg_159.key,
              column: arg_160
            } : null;
          }).filter(Boolean),
          borderInfo: v_118
        };
      },
      matrix: function (arg_163) {
        var v_164 = Array.isArray(arg_163.rowFields) ? arg_163.rowFields : [],
          v_165 = Array.isArray(arg_163.buckets) ? arg_163.buckets : [];
        if (!v_164.length) throw new Error("matrix 布局需要 rowFields");
        if (!v_165.length) throw new Error("matrix 布局需要 buckets");
        var v_166 = Array.isArray(arg_163.stats) ? arg_163.stats : [],
          v_167 = {},
          v_168 = [],
          v_169 = 0,
          v_170 = v_164.length + v_165.length - 1,
          v_171 = arg_163.title || arg_163.reportName;
        v_171 && (v_167[v_169] = {
          0: v_17(arg_163._titleStyle, {
            v: v_13(v_171)
          })
        }, v_168.push({
          startRow: v_169,
          startColumn: 0,
          endRow: v_169,
          endColumn: v_170
        }), v_169 += 1);
        var v_172 = v_169;
        v_167[v_172] = {}, v_164.forEach(function (arg_191, arg_192) {
          v_167[v_172][arg_192] = v_17(arg_163._headerStyle, {
            v: v_14(arg_191)
          });
        }), v_165.forEach(function (arg_195, arg_196) {
          v_167[v_172][v_164.length + arg_196] = v_17(arg_163._headerStyle, {
            v: v_14(arg_195)
          });
        });
        var v_173 = (v_169 += 1) + v_166.length,
          v_174 = v_173 + 1;
        v_166.forEach(function (arg_199) {
          v_167[v_169] = {}, v_167[v_169][v_164.length - 1] = v_17(arg_163._statsStyle, {
            v: v_13(arg_199.label || arg_199.type)
          }), v_165.forEach(function (arg_201, arg_202) {
            var v_203 = v_164.length + arg_202,
              v_204 = v_16(arg_199.type, v_15(v_203), v_174, 1000);
            v_167[v_169][v_203] = v_204 ? {
              f: v_204,
              numeric: !0
            } : {};
          }), v_169 += 1;
        }), v_167[v_173] = {}, v_164.forEach(function (arg_209, arg_210) {
          v_167[v_173][arg_210] = arg_209.key ? {
            v: "{{".concat(arg_209.key, "}}")
          } : {};
        }), v_165.forEach(function (arg_213, arg_214) {
          v_167[v_173][v_164.length + arg_214] = arg_213.key ? {
            v: "{{".concat(arg_213.key, "}}"),
            numeric: !0
          } : {};
        }), v_166.length > 1 && v_164.forEach(function (arg_217, arg_218) {
          arg_218 !== v_164.length - 1 && v_168.push({
            startRow: v_172 + 1,
            startColumn: arg_218,
            endRow: v_173 - 1,
            endColumn: arg_218
          });
        });
        var v_175 = v_164.map(function (arg_221) {
          return Number(arg_221.width) || 130;
        });
        v_165.forEach(function (arg_223) {
          return v_175.push(Number(arg_223.width) || 64);
        });
        var v_176 = arg_163.tableStyle && arg_163.tableStyle.border ? {
          startRow: v_171 ? 0 : v_172,
          startColumn: 0,
          endRow: v_173 + (v_166.length || 0),
          endColumn: v_170
        } : null;
        return {
          cellData: v_167,
          mergeData: v_168,
          detailRow: v_173,
          headerRow: v_172,
          lastColumn: v_170,
          columnWidths: v_175,
          fields: [].concat(Object(v_4.a)(v_164), Object(v_4.a)(v_165)).map(function (arg_225, arg_226) {
            return arg_225.key ? {
              field: arg_225.key,
              label: arg_225.label || arg_225.key,
              column: arg_226
            } : null;
          }).filter(Boolean),
          borderInfo: v_176
        };
      },
      panel: function (arg_229) {
        var v_230 = Array.isArray(arg_229.cards) ? arg_229.cards : [];
        if (!v_230.length) throw new Error("panel 布局需要 cards");
        var v_231 = {},
          v_232 = [],
          v_233 = 0,
          v_234 = arg_229.title || arg_229.reportName;
        v_234 && (v_231[v_233] = {
          0: v_17(arg_229._titleStyle, {
            v: v_13(v_234)
          })
        }, v_232.push({
          startRow: v_233,
          startColumn: 0,
          endRow: v_233,
          endColumn: v_230.length - 1
        }), v_233 += 1);
        var v_235 = v_233,
          v_236 = v_233 + 1;
        return v_231[v_235] = {}, v_231[v_236] = {}, v_230.forEach(function (arg_245, arg_246) {
          v_231[v_235][arg_246] = v_17(arg_229._cardLabelStyle, {
            v: v_14(arg_245)
          });
          var v_247 = arg_245.formula || (arg_245.key ? "=TAG(\"".concat(arg_245.key, "\")") : ""),
            v_248 = v_247 ? {
              f: v_247,
              numeric: !0
            } : {};
          (void 0 !== arg_245.decimals || arg_245.numberFormat) && (v_248.numberFormat = arg_245.numberFormat || "0.".concat("0".repeat(Math.max(0, Math.min(6, Number(arg_245.decimals) || 0))))), v_231[v_236][arg_246] = v_17(arg_229._cardValueStyle, v_248);
        }), {
          cellData: v_231,
          mergeData: v_232,
          detailRow: v_236,
          headerRow: v_235,
          lastColumn: v_230.length - 1,
          columnWidths: v_230.map(function (arg_253) {
            return Number(arg_253.width) || 150;
          }),
          fields: []
        };
      }
    };
    function v_21() {
      var v_255 = v_19(arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {}),
        v_256 = v_20[v_255.layout];
      if (!v_256) throw new Error("不支持的布局: ".concat(v_255.layout));
      var v_257 = v_256(v_255);
      return Object(v_5.a)(Object(v_5.a)({}, v_257), {}, {
        layout: v_255.layout
      });
    }
  }
}]);