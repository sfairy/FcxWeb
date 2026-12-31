(window.webpackJsonp = window.webpackJsonp || []).push([["chunk-2d0c8aa1"], {
  "569c": function (arg_1, arg_2, arg_3) {
    'use strict';

    arg_3.r(arg_2), arg_3.d(arg_2, "importExcelTemplate", function () {
      return v_14;
    });
    var v_4 = arg_3("c7eb"),
      v_5 = arg_3("1da1"),
      v_6 = arg_3("2909"),
      v_7 = arg_3("53ca"),
      v_8 = arg_3("5530");
    arg_3("d9e2"), arg_3("99af"), arg_3("cb29"), arg_3("a15b"), arg_3("d81d"), arg_3("14d9"), arg_3("13d5"), arg_3("fb6a"), arg_3("c19f"), arg_3("ace4"), arg_3("2c66"), arg_3("249d"), arg_3("40e9"), arg_3("b0c0"), arg_3("e9c4"), arg_3("4ec9"), arg_3("a9e3"), arg_3("b64b"), arg_3("d3b7"), arg_3("ac1f"), arg_3("3ca3"), arg_3("4d90"), arg_3("5319"), arg_3("2ca0"), arg_3("cc71"), arg_3("c5d0"), arg_3("2315"), arg_3("5cc6"), arg_3("907a"), arg_3("9a8c"), arg_3("a975"), arg_3("735e"), arg_3("c1ac"), arg_3("d139"), arg_3("3a7b"), arg_3("986a"), arg_3("1d02"), arg_3("d5d6"), arg_3("82f8"), arg_3("e91f"), arg_3("60bd"), arg_3("5f96"), arg_3("3280"), arg_3("3fcc"), arg_3("ca91"), arg_3("25a1"), arg_3("cd26"), arg_3("3c5d"), arg_3("2954"), arg_3("649e"), arg_3("219c"), arg_3("170b"), arg_3("b39a"), arg_3("6ce5"), arg_3("2834"), arg_3("72f7"), arg_3("4ea1"), arg_3("0643"), arg_3("4e3e"), arg_3("a573"), arg_3("9d4a"), arg_3("313d"), arg_3("159b"), arg_3("ddb0"), arg_3("0eb6"), arg_3("b7ef"), arg_3("8bd4");
    function v_9() {
      var v_31 = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : new Date(),
        v_32 = function (arg_35) {
          return String(arg_35).padStart(2, "0");
        };
      return "".concat(v_31.getFullYear(), "-").concat(v_32(v_31.getMonth() + 1), "-").concat(v_32(v_31.getDate()));
    }
    function v_10(arg_37) {
      if (!arg_37) return "";
      if (arg_37.argb) {
        var v_38 = String(arg_37.argb);
        return 8 === v_38.length ? "#".concat(v_38.slice(2)) : "#".concat(v_38);
      }
      return arg_37.rgb ? String(arg_37.rgb).startsWith("#") ? arg_37.rgb : "#".concat(arg_37.rgb) : "";
    }
    function v_11(arg_41, arg_42, arg_43) {
      var v_44 = function () {
        var v_53 = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {},
          v_54 = {};
        if (v_53.font) {
          v_53.font.name && (v_54.ff = v_53.font.name), v_53.font.size && (v_54.fs = Number(v_53.font.size)), v_53.font.bold && (v_54.bl = 1), v_53.font.italic && (v_54.it = 1), v_53.font.strike && (v_54.st = {
            s: 1
          }), v_53.font.underline && (v_54.ul = {
            s: 1
          });
          var v_55 = v_10(v_53.font.color);
          v_55 && (v_54.cl = {
            rgb: v_55
          });
        }
        var v_56 = v_10(v_53.fill && v_53.fill.fgColor);
        if (v_56 && (v_54.bg = {
          rgb: v_56
        }), v_53.alignment && (v_54.ht = {
          left: 1,
          center: 2,
          right: 3
        }[v_53.alignment.horizontal] || 1, v_54.vt = {
          top: 1,
          middle: 2,
          bottom: 3
        }[v_53.alignment.vertical] || 2, v_53.alignment.wrapText && (v_54.tb = 3), v_53.alignment.shrinkToFit && (v_54.stf = 1), v_53.alignment.textRotation && (v_54.tr = {
          a: Number(v_53.alignment.textRotation)
        })), v_53.numFmt && (v_54.n = {
          pattern: v_53.numFmt
        }), v_53.border) {
          var v_57 = {
            thin: 1,
            hair: 2,
            dotted: 3,
            dashed: 4,
            dashDot: 5,
            dashDotDot: 6,
            double: 7,
            medium: 8,
            mediumDashed: 9,
            mediumDashDot: 10,
            mediumDashDotDot: 11,
            slantDashDot: 12,
            thick: 13
          };
          v_54.bd = {}, Object.keys({
            top: "t",
            right: "r",
            bottom: "b",
            left: "l"
          }).forEach(function (arg_63) {
            var v_64 = v_53.border[arg_63];
            if (v_64 && v_57[v_64.style]) {
              var v_65 = v_10(v_64.color);
              v_54.bd[{
                top: "t",
                right: "r",
                bottom: "b",
                left: "l"
              }[arg_63]] = Object(v_8.a)({
                s: v_57[v_64.style]
              }, v_65 ? {
                cl: {
                  rgb: v_65
                }
              } : {});
            }
          }), Object.keys(v_54.bd).length || delete v_54.bd;
        }
        return v_54;
      }(arg_41);
      if (Object.keys(v_44).length) {
        var v_45 = JSON.stringify(v_44);
        if (arg_43.has(v_45)) return arg_43.get(v_45);
        var v_46 = String(arg_43.size);
        return arg_43.set(v_45, v_46), arg_42[v_46] = v_44, v_46;
      }
    }
    function v_12(arg_69) {
      return null == arg_69 ? "" : arg_69 instanceof Date ? arg_69.toISOString() : "object" === Object(v_7.a)(arg_69) ? arg_69.error ? arg_69.error : Object.prototype.hasOwnProperty.call(arg_69, "text") ? arg_69.text : Object.prototype.hasOwnProperty.call(arg_69, "result") ? arg_69.result : Array.isArray(arg_69.richText) ? arg_69.richText.map(function (arg_71) {
        return arg_71.text || "";
      }).join("") : arg_69.hyperlink ? arg_69.text || arg_69.hyperlink : JSON.stringify(arg_69) : arg_69;
    }
    function v_13(arg_73, arg_74, arg_75, arg_76, arg_77) {
      var v_78 = {},
        v_79 = {},
        v_80 = {},
        v_81 = [],
        v_82 = 0,
        v_83 = 0;
      arg_73.eachRow({
        includeEmpty: !0
      }, function (arg_107, arg_108) {
        var v_109 = {};
        arg_107.eachCell({
          includeEmpty: !0
        }, function (arg_115, arg_116) {
          var v_117 = arg_115.formula,
            v_118 = v_117 ? void 0 === arg_115.result ? "" : v_12(arg_115.result) : v_12(arg_115.value),
            v_119 = v_11(arg_115.style, arg_76, arg_77),
            v_120 = {};
          "" !== v_118 && (v_120.v = v_118), void 0 !== v_119 && (v_120.s = v_119), v_117 && (v_120.f = "=".concat(v_117)), Object.keys(v_120).length && (v_109[arg_116 - 1] = v_120), Object.keys(v_120).length && (v_83 = Math.max(v_83, arg_116));
        }), Object.keys(v_109).length && (v_78[arg_108 - 1] = v_109);
        var v_110 = v_11(arg_107.style, arg_76, arg_77);
        (arg_107.height || arg_107.hidden || void 0 !== v_110) && (v_79[arg_108 - 1] = Object(v_8.a)(Object(v_8.a)(Object(v_8.a)({}, arg_107.height ? {
          h: Math.round(4 * arg_107.height / 3)
        } : {}), arg_107.hidden ? {
          hd: 1
        } : {}), void 0 !== v_110 ? {
          s: v_110
        } : {})), (Object.keys(v_109).length || v_79[arg_108 - 1]) && (v_82 = Math.max(v_82, arg_108));
      });
      for (var v_84 = 1; v_84 <= arg_73.columnCount; v_84 += 1) {
        var v_85 = arg_73.getColumn(v_84),
          v_86 = v_11(v_85.style, arg_76, arg_77);
        (v_85.width || v_85.hidden || void 0 !== v_86) && (v_80[v_84 - 1] = Object(v_8.a)(Object(v_8.a)(Object(v_8.a)({}, v_85.width ? {
          w: Math.round(7 * v_85.width)
        } : {}), v_85.hidden ? {
          hd: 1
        } : {}), void 0 !== v_86 ? {
          s: v_86
        } : {})), v_83 = Math.max(v_83, v_84);
      }
      var v_87 = [];
      Object.keys(arg_73._merges || {}).forEach(function (arg_127) {
        var v_128 = arg_73._merges[arg_127].model;
        v_87.push({
          startRow: v_128.top - 1,
          startColumn: v_128.left - 1,
          endRow: v_128.bottom - 1,
          endColumn: v_128.right - 1
        }), v_82 = Math.max(v_82, v_128.bottom), v_83 = Math.max(v_83, v_128.right);
      });
      var v_88 = "sheet-".concat(arg_75 + 1),
        v_89 = Array.isArray(arg_73.views) && arg_73.views[0] || {};
      return arg_73.getImages().forEach(function (arg_131, arg_132) {
        var v_133 = arg_74.getImage(Number(arg_131.imageId)),
          v_134 = v_133 && v_133.buffer,
          v_135 = v_133 && v_133.base64 ? v_133.base64.replace(/^data:image\/[^;]+;base64,/i, "") : v_134 ? function (arg_145) {
            for (var v_146 = arg_145 instanceof Uint8Array ? arg_145 : new Uint8Array(arg_145), v_147 = "", v_148 = 0; v_148 < v_146.length; v_148 += 8192) v_147 += String.fromCharCode.apply(String, Object(v_6.a)(v_146.subarray(v_148, v_148 + 8192)));
            return btoa(v_147);
          }(v_134) : "";
        if (v_135 && v_133.extension && arg_131.range && arg_131.range.tl) {
          var v_136 = arg_131.range.tl,
            v_137 = arg_131.range.br || v_136;
          v_81.push({
            id: "".concat(v_88, "-image-").concat(arg_132 + 1),
            name: "图片 ".concat(arg_132 + 1),
            dataUrl: "data:image/".concat("jpg" === v_133.extension ? "jpeg" : v_133.extension, ";base64,").concat(v_135),
            sheetId: v_88,
            anchor: Object(v_8.a)({
              row: Math.max(Number(void 0 !== v_136.row ? v_136.row : v_136.nativeRow) || 0, 0),
              column: Math.max(Number(void 0 !== v_136.col ? v_136.col : v_136.nativeCol) || 0, 0),
              rowSpan: Math.max((Number(void 0 !== v_137.row ? v_137.row : v_137.nativeRow) || 0) - (Number(void 0 !== v_136.row ? v_136.row : v_136.nativeRow) || 0), 1),
              columnSpan: Math.max((Number(void 0 !== v_137.col ? v_137.col : v_137.nativeCol) || 0) - (Number(void 0 !== v_136.col ? v_136.col : v_136.nativeCol) || 0), 1)
            }, arg_131.range.ext ? {
              width: Number(arg_131.range.ext.width),
              height: Number(arg_131.range.ext.height)
            } : {})
          });
        }
      }), {
        sheetId: v_88,
        sheet: {
          id: v_88,
          name: arg_73.name || "工作表".concat(arg_75 + 1),
          tabColor: "",
          hidden: arg_73.state && "visible" !== arg_73.state ? 1 : 0,
          freeze: {
            startRow: v_89.ySplit || 0,
            startColumn: v_89.xSplit || 0,
            xSplit: v_89.xSplit || 0,
            ySplit: v_89.ySplit || 0
          },
          rowCount: Math.max(v_82, 40),
          columnCount: Math.max(v_83, 12),
          zoomRatio: 1,
          scrollTop: 0,
          scrollLeft: 0,
          defaultColumnWidth: arg_73.properties.defaultColWidth ? Math.round(7 * arg_73.properties.defaultColWidth) : 120,
          defaultRowHeight: arg_73.properties.defaultRowHeight ? 4 * arg_73.properties.defaultRowHeight / 3 : 28,
          mergeData: v_87,
          cellData: v_78,
          rowData: v_79,
          columnData: v_80,
          rowHeader: {
            width: 46
          },
          columnHeader: {
            height: 20
          },
          showGridlines: arg_73.views && arg_73.views[0] && !1 === arg_73.views[0].showGridLines ? 0 : 1,
          rightToLeft: 0
        },
        styles: arg_76,
        images: v_81
      };
    }
    function v_14(arg_153, arg_154) {
      return v_15.apply(this, arguments);
    }
    function v_15() {
      return v_15 = Object(v_5.a)(Object(v_4.a)().mark(function v_159(arg_157, arg_158) {
        var v_160, v_161, v_162, v_163, v_164, v_165, v_166, v_167, v_168, v_169, v_170, v_171, v_172;
        return Object(v_4.a)().wrap(function (arg_189) {
          for (;;) switch (arg_189.prev = arg_189.next) {
            case 0:
              if (arg_157) {
                arg_189.next = 2;
                break;
              }
              throw new Error("请选择 Excel 文件");
            case 2:
              return arg_189.next = 4, Promise.resolve().then(arg_3.t.bind(null, "e8ae", 7));
            case 4:
              return v_160 = arg_189.sent, v_161 = v_160.default || v_160, v_162 = new v_161.Workbook(), arg_189.t0 = v_162.xlsx, arg_189.next = 10, arg_157.arrayBuffer();
            case 10:
              return arg_189.t1 = arg_189.sent, arg_189.next = 13, arg_189.t0.load.call(arg_189.t0, arg_189.t1);
            case 13:
              if (v_162.worksheets.length) {
                arg_189.next = 15;
                break;
              }
              throw new Error("Excel 文件中没有工作表");
            case 15:
              if (v_163 = {}, v_164 = [], v_165 = {}, v_166 = new Map(), v_167 = [], v_162.worksheets.forEach(function (arg_191, arg_192) {
                var v_193 = v_13(arg_191, v_162, arg_192, v_165, v_166);
                v_163[v_193.sheetId] = v_193.sheet, v_164.push(v_193.sheetId), v_167.push.apply(v_167, Object(v_6.a)(v_193.images));
              }), !(v_167.reduce(function (arg_197, arg_198) {
                return arg_197 + String(arg_198.dataUrl || "").length;
              }, 0) > 7340032)) {
                arg_189.next = 24;
                break;
              }
              throw new Error("Excel 模板中的图片总大小超过 7 MB");
            case 24:
              return v_168 = v_163[v_164[0]], v_169 = Math.min(Math.max(Object.keys(v_168.cellData).length - 1, 1), 2), v_170 = v_162.worksheets[0], v_171 = {
                1: "Letter",
                66: "A2",
                8: "A3",
                9: "A4",
                11: "A5",
                70: "A6"
              }[Number(v_170.pageSetup && v_170.pageSetup.paperSize)] || "A4", v_172 = v_170.headerFooter || {}, arg_189.abrupt("return", {
                version: 3,
                editor: "univer",
                dataset: "history",
                datasetOptions: {
                  range: "last24h",
                  periodType: "day",
                  periodDate: v_9(),
                  limit: 200
                },
                print: {
                  paperSize: v_171,
                  orientation: v_170.pageSetup && "portrait" === v_170.pageSetup.orientation ? "portrait" : "landscape",
                  repeatHeader: Boolean(v_170.pageSetup && v_170.pageSetup.printTitlesRow),
                  repeatHeaderRows: v_170.pageSetup && v_170.pageSetup.printTitlesRow || "",
                  rowsPerPage: 0,
                  headerText: v_172.oddHeader || "",
                  footerText: v_172.oddFooter || ""
                },
                bindings: {
                  detailRow: v_169,
                  fields: []
                },
                charts: [],
                images: v_167,
                workbook: {
                  id: "import-".concat(Date.now()),
                  name: arg_158 || arg_157.name.replace(/\.(xlsx|xls)$/i, ""),
                  appVersion: "1.0.2",
                  locale: "zhCN",
                  styles: v_165,
                  sheetOrder: v_164,
                  sheets: v_163
                }
              });
            case 31:
            case "end":
              return arg_189.stop();
          }
        }, v_159);
      })), v_15.apply(this, arguments);
    }
    arg_2.default = {
      importExcelTemplate: v_14
    };
  }
}]);