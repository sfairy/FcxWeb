// Recovered webpack module 569c from chunk-2d0c8aa1.
// Extracted shared module 569c
import * as module_4 from "@/utils/runtime/c7eb";
import * as module_5 from "@/utils/runtime/1da1";
import * as module_6 from "@/utils/modules/2909";
import * as module_7 from "@/utils/modules/53ca";
import * as module_8 from "@/constants/modules/5530";
import * as __req_e8ae from "@/constants/modules/e8ae";
var __cjs_export_0 = {
  importExcelTemplate: fn14
};
function fn9() {
  var local31 = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : new Date(),
    handler32 = function (param35) {
      return String(param35).padStart(2, "0");
    };
  return "".concat(local31.getFullYear(), "-").concat(handler32(local31.getMonth() + 1), "-").concat(handler32(local31.getDate()));
}
function fn10(param37) {
  if (!param37) return "";
  if (param37.argb) {
    var local38 = String(param37.argb);
    return local38.length === 8 ? "#".concat(local38.slice(2)) : "#".concat(local38);
  }
  return param37.rgb ? String(param37.rgb).startsWith("#") ? param37.rgb : "#".concat(param37.rgb) : "";
}
function fn11(param41, param42, param43) {
  var local44 = function () {
    var local53 = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {},
      record54 = {};
    if (local53.font) {
      local53.font.name && (record54.ff = local53.font.name);
      local53.font.size && (record54.fs = Number(local53.font.size));
      local53.font.bold && (record54.bl = 1);
      local53.font.italic && (record54.it = 1);
      local53.font.strike && (record54.st = {
        s: 1
      });
      local53.font.underline && (record54.ul = {
        s: 1
      });
      var local55 = fn10(local53.font.color);
      local55 && (record54.cl = {
        rgb: local55
      });
    }
    var local56 = fn10(local53.fill && local53.fill.fgColor);
    if (local56 && (record54.bg = {
      rgb: local56
    }), local53.alignment && (record54.ht = {
      left: 1,
      center: 2,
      right: 3
    }[local53.alignment.horizontal] || 1, record54.vt = {
      top: 1,
      middle: 2,
      bottom: 3
    }[local53.alignment.vertical] || 2, local53.alignment.wrapText && (record54.tb = 3), local53.alignment.shrinkToFit && (record54.stf = 1), local53.alignment.textRotation && (record54.tr = {
      a: Number(local53.alignment.textRotation)
    })), local53.numFmt && (record54.n = {
      pattern: local53.numFmt
    }), local53.border) {
      var record57 = {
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
      record54.bd = {};
      Object.keys({
        top: "t",
        right: "r",
        bottom: "b",
        left: "l"
      }).forEach(function (param63) {
        var local64 = local53.border[param63];
        if (local64 && record57[local64.style]) {
          var local65 = fn10(local64.color);
          record54.bd[{
            top: "t",
            right: "r",
            bottom: "b",
            left: "l"
          }[param63]] = module_8.a({
            s: record57[local64.style]
          }, local65 ? {
            cl: {
              rgb: local65
            }
          } : {});
        }
      });
      Object.keys(record54.bd).length || delete record54.bd;
    }
    return record54;
  }(param41);
  if (Object.keys(local44).length) {
    var local45 = JSON.stringify(local44);
    if (param43.has(local45)) return param43.get(local45);
    var local46 = String(param43.size);
    return param43.set(local45, local46), param42[local46] = local44, local46;
  }
}
function fn12(param69) {
  return null == param69 ? "" : param69 instanceof Date ? param69.toISOString() : "object" === module_7.a(param69) ? param69.error ? param69.error : Object.prototype.hasOwnProperty.call(param69, "text") ? param69.text : Object.prototype.hasOwnProperty.call(param69, "result") ? param69.result : Array.isArray(param69.richText) ? param69.richText.map(function (param71) {
    return param71.text || "";
  }).join("") : param69.hyperlink ? param69.text || param69.hyperlink : JSON.stringify(param69) : param69;
}
function fn13(param73, param74, param75, param76, param77) {
  var record78 = {},
    record79 = {},
    record80 = {},
    list81 = [],
    local82 = 0,
    local83 = 0;
  param73.eachRow({
    includeEmpty: true
  }, function (param107, param108) {
    var record109 = {};
    param107.eachCell({
      includeEmpty: true
    }, function (param115, param116) {
      var local117 = param115.formula,
        local118 = local117 ? void 0 === param115.result ? "" : fn12(param115.result) : fn12(param115.value),
        local119 = fn11(param115.style, param76, param77),
        record120 = {};
      "" !== local118 && (record120.v = local118);
      void 0 !== local119 && (record120.s = local119);
      local117 && (record120.f = "=".concat(local117));
      Object.keys(record120).length && (record109[param116 - 1] = record120);
      Object.keys(record120).length && (local83 = Math.max(local83, param116));
    });
    Object.keys(record109).length && (record78[param108 - 1] = record109);
    var local110 = fn11(param107.style, param76, param77);
    (param107.height || param107.hidden || void 0 !== local110) && (record79[param108 - 1] = module_8.a(module_8.a(module_8.a({}, param107.height ? {
      h: Math.round(4 * param107.height / 3)
    } : {}), param107.hidden ? {
      hd: 1
    } : {}), void 0 !== local110 ? {
      s: local110
    } : {}));
    (Object.keys(record109).length || record79[param108 - 1]) && (local82 = Math.max(local82, param108));
  });
  for (var local84 = 1; local84 <= param73.columnCount; local84 += 1) {
    var local85 = param73.getColumn(local84),
      local86 = fn11(local85.style, param76, param77);
    (local85.width || local85.hidden || void 0 !== local86) && (record80[local84 - 1] = module_8.a(module_8.a(module_8.a({}, local85.width ? {
      w: Math.round(7 * local85.width)
    } : {}), local85.hidden ? {
      hd: 1
    } : {}), void 0 !== local86 ? {
      s: local86
    } : {}));
    local83 = Math.max(local83, local84);
  }
  var list87 = [];
  Object.keys(param73._merges || {}).forEach(function (param127) {
    var local128 = param73._merges[param127].model;
    list87.push({
      startRow: local128.top - 1,
      startColumn: local128.left - 1,
      endRow: local128.bottom - 1,
      endColumn: local128.right - 1
    });
    local82 = Math.max(local82, local128.bottom);
    local83 = Math.max(local83, local128.right);
  });
  var local88 = "sheet-".concat(param75 + 1),
    local89 = Array.isArray(param73.views) && param73.views[0] || {};
  return param73.getImages().forEach(function (param131, param132) {
    var local133 = param74.getImage(Number(param131.imageId)),
      local134 = local133 && local133.buffer,
      local135 = local133 && local133.base64 ? local133.base64.replace(/^data:image\/[^;]+;base64,/i, "") : local134 ? function (param145) {
        for (var local146 = param145 instanceof Uint8Array ? param145 : new Uint8Array(param145), local147 = "", local148 = 0; local148 < local146.length; local148 += 8192) local147 += String.fromCharCode.apply(String, module_6.a(local146.subarray(local148, local148 + 8192)));
        return btoa(local147);
      }(local134) : "";
    if (local135 && local133.extension && param131.range && param131.range.tl) {
      var local136 = param131.range.tl,
        local137 = param131.range.br || local136;
      list81.push({
        id: "".concat(local88, "-image-").concat(param132 + 1),
        name: "图片 ".concat(param132 + 1),
        dataUrl: "data:image/".concat("jpg" === local133.extension ? "jpeg" : local133.extension, ";base64,").concat(local135),
        sheetId: local88,
        anchor: module_8.a({
          row: Math.max(Number(void 0 !== local136.row ? local136.row : local136.nativeRow) || 0, 0),
          column: Math.max(Number(void 0 !== local136.col ? local136.col : local136.nativeCol) || 0, 0),
          rowSpan: Math.max((Number(void 0 !== local137.row ? local137.row : local137.nativeRow) || 0) - (Number(void 0 !== local136.row ? local136.row : local136.nativeRow) || 0), 1),
          columnSpan: Math.max((Number(void 0 !== local137.col ? local137.col : local137.nativeCol) || 0) - (Number(void 0 !== local136.col ? local136.col : local136.nativeCol) || 0), 1)
        }, param131.range.ext ? {
          width: Number(param131.range.ext.width),
          height: Number(param131.range.ext.height)
        } : {})
      });
    }
  }), {
    sheetId: local88,
    sheet: {
      id: local88,
      name: param73.name || "工作表".concat(param75 + 1),
      tabColor: "",
      hidden: param73.state && "visible" !== param73.state ? 1 : 0,
      freeze: {
        startRow: local89.ySplit || 0,
        startColumn: local89.xSplit || 0,
        xSplit: local89.xSplit || 0,
        ySplit: local89.ySplit || 0
      },
      rowCount: Math.max(local82, 40),
      columnCount: Math.max(local83, 12),
      zoomRatio: 1,
      scrollTop: 0,
      scrollLeft: 0,
      defaultColumnWidth: param73.properties.defaultColWidth ? Math.round(7 * param73.properties.defaultColWidth) : 120,
      defaultRowHeight: param73.properties.defaultRowHeight ? 4 * param73.properties.defaultRowHeight / 3 : 28,
      mergeData: list87,
      cellData: record78,
      rowData: record79,
      columnData: record80,
      rowHeader: {
        width: 46
      },
      columnHeader: {
        height: 20
      },
      showGridlines: param73.views && param73.views[0] && false === param73.views[0].showGridLines ? 0 : 1,
      rightToLeft: 0
    },
    styles: param76,
    images: list81
  };
}
function fn14(param153, param154) {
  return fn15.apply(this, arguments);
}
function fn15() {
  return fn15 = module_5.a(module_4.a().mark(function fn159(param157, param158) {
    var local160, local161, local162, local163, local164, local165, local166, local167, local168, local169, local170, local171, local172;
    return module_4.a().wrap(function (param189) {
      for (;;) switch (param189.prev = param189.next) {
        case 0:
          if (param157) {
            param189.next = 2;
            break;
          }
          throw new Error("请选择 Excel 文件");
        case 2:
          return param189.next = 4, Promise.resolve().then(function () {
            return __req_e8ae;
          });
        case 4:
          return local160 = param189.sent, local161 = local160.default || local160, local162 = new local161.Workbook(), param189.t0 = local162.xlsx, param189.next = 10, param157.arrayBuffer();
        case 10:
          return param189.t1 = param189.sent, param189.next = 13, param189.t0.load.call(param189.t0, param189.t1);
        case 13:
          if (local162.worksheets.length) {
            param189.next = 15;
            break;
          }
          throw new Error("Excel 文件中没有工作表");
        case 15:
          if (local163 = {}, local164 = [], local165 = {}, local166 = new Map(), local167 = [], local162.worksheets.forEach(function (param191, param192) {
            var local193 = fn13(param191, local162, param192, local165, local166);
            local163[local193.sheetId] = local193.sheet;
            local164.push(local193.sheetId);
            local167.push.apply(local167, module_6.a(local193.images));
          }), !(local167.reduce(function (param197, param198) {
            return param197 + String(param198.dataUrl || "").length;
          }, 0) > 7340032)) {
            param189.next = 24;
            break;
          }
          throw new Error("Excel 模板中的图片总大小超过 7 MB");
        case 24:
          return local168 = local163[local164[0]], local169 = Math.min(Math.max(Object.keys(local168.cellData).length - 1, 1), 2), local170 = local162.worksheets[0], local171 = {
            1: "Letter",
            66: "A2",
            8: "A3",
            9: "A4",
            11: "A5",
            70: "A6"
          }[Number(local170.pageSetup && local170.pageSetup.paperSize)] || "A4", local172 = local170.headerFooter || {}, param189.abrupt("return", {
            version: 3,
            editor: "univer",
            dataset: "history",
            datasetOptions: {
              range: "last24h",
              periodType: "day",
              periodDate: fn9(),
              limit: 200
            },
            print: {
              paperSize: local171,
              orientation: local170.pageSetup && "portrait" === local170.pageSetup.orientation ? "portrait" : "landscape",
              repeatHeader: Boolean(local170.pageSetup && local170.pageSetup.printTitlesRow),
              repeatHeaderRows: local170.pageSetup && local170.pageSetup.printTitlesRow || "",
              rowsPerPage: 0,
              headerText: local172.oddHeader || "",
              footerText: local172.oddFooter || ""
            },
            bindings: {
              detailRow: local169,
              fields: []
            },
            charts: [],
            images: local167,
            workbook: {
              id: "import-".concat(Date.now()),
              name: param158 || param157.name.replace(/\.(xlsx|xls)$/i, ""),
              appVersion: "1.0.2",
              locale: "zhCN",
              styles: local165,
              sheetOrder: local164,
              sheets: local163
            }
          });
        case 31:
        case "end":
          return param189.stop();
      }
    }, fn159);
  })), fn15.apply(this, arguments);
}
export default __cjs_export_0;
export { fn14 as importExcelTemplate };
