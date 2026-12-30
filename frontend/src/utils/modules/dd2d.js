// Recovered webpack module dd2d from chunk-2d2293e8.
// Extracted shared module dd2d
import * as module_4 from "@/utils/modules/2909";
import * as module_5 from "@/constants/modules/5530";
import * as module_6 from "@/utils/modules/53ca";
var list7 = ["rows", "matrix", "panel"],
  record8 = {
    bold: true,
    fontSize: 14,
    align: "center"
  },
  record9 = {
    bold: true,
    backgroundColor: "#EAF3FB",
    align: "center"
  },
  record10 = {
    bold: true
  },
  record11 = {
    bold: true,
    backgroundColor: "#EAF3FB",
    align: "center"
  },
  record12 = {
    bold: true,
    fontSize: 18,
    align: "center"
  };
function fn13(param43) {
  return null == param43 ? "" : String(param43);
}
function fn14(param45) {
  var local46 = fn13(param45 && (param45.label || param45.key) || ""),
    local47 = local46.match(/^\{\{\s*([^{}]+?)\s*\}\}$/);
  return local47 ? local47[1] : local46;
}
function fn15(param51) {
  for (var local52 = "", local53 = param51 + 1; local53 > 0;) {
    var local54 = (local53 - 1) % 26;
    local52 = String.fromCharCode(65 + local54) + local52;
    local53 = Math.floor((local53 - 1) / 26);
  }
  return local52;
}
function fn16(param59, param60, param61, param62) {
  var local63 = {
    sum: "SUM",
    total: "SUM",
    avg: "AVERAGE",
    average: "AVERAGE",
    max: "MAX",
    min: "MIN",
    count: "COUNT",
    counta: "COUNTA"
  }[String(param59 || "").toLowerCase()];
  return local63 ? "=".concat(local63, "(").concat(param60).concat(param61, ":").concat(param60).concat(param62, ")") : "";
}
function fn17(param69) {
  var local70 = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
  if (!param69 || "object" !== module_6.a(param69)) return module_5.a({}, local70);
  var local71 = module_5.a({}, local70);
  if (void 0 !== param69.bold && param69.bold && (local71.bold = true), param69.fontSize && (local71.fontSize = Number(param69.fontSize) || void 0), param69.fontColor && (local71.fontColor = param69.fontColor), param69.backgroundColor && (local71.backgroundColor = param69.backgroundColor), param69.italic && (local71.italic = true), void 0 !== param69.align) {
    var local72 = Number(param69.align);
    local71.align = Number.isFinite(local72) && local72 >= 0 && local72 <= 3 ? local72 : "center" === String(param69.align) ? 2 : "right" === String(param69.align) ? 3 : 0;
  }
  return param69.numberFormat && (local71.numberFormat = param69.numberFormat), local71;
}
function fn18(param77, param78) {
  if (null == param77 || "" === param77) return param78;
  if ("number" == typeof param77) return Number.isFinite(param77) ? Math.trunc(param77) : param78;
  var local79 = String(param77).match(/-?\d+/);
  if (!local79) return param78;
  var local80 = Number(local79[0]);
  return Number.isFinite(local80) ? local80 : param78;
}
function fn19() {
  var local85 = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {},
    local86 = module_5.a({}, local85),
    local87 = String(local86.layout || "rows");
  if (local86.layout = list7.includes(local87) ? local87 : "rows", local86.bucketPattern) {
    var local88 = local86.bucketPattern,
      local89 = fn18(local88.from, 0),
      local90 = fn18(local88.to, 23);
    local90 < local89 && (local90 = local89);
    var local91 = local90 - local89 + 1;
    if ((Array.isArray(local86.buckets) ? local86.buckets : []).length !== local91) {
      for (var local92 = Number(local88.width) || 64, list93 = [], local94 = Math.min(local91, 60), local95 = local89; local95 < local89 + local94; local95 += 1) list93.push({
        key: "".concat(local88.keyPrefix || "h").concat(local95),
        label: "".concat(local88.labelPrefix || "").concat(local95).concat(void 0 === local88.labelSuffix ? "h" : local88.labelSuffix),
        width: local92
      });
      local86.buckets = list93;
    }
  }
  return local86._titleStyle = fn17(local86.titleStyle, record8), local86._headerStyle = fn17(local86.headerStyle, record9), local86._statsStyle = fn17(local86.statsStyle, record10), local86._cardLabelStyle = fn17(local86.cardLabelStyle, record11), local86._cardValueStyle = fn17(local86.cardValueStyle, record12), local86;
}
var record20 = {
  rows: function (param107) {
    var local108 = Array.isArray(param107.columns) ? param107.columns : [];
    if (!local108.length) throw new Error("rows 布局需要 columns");
    var local109 = Array.isArray(param107.stats) ? param107.stats : [],
      record110 = {},
      list111 = [],
      local112 = 0,
      local113 = local108.length - 1,
      local114 = param107.title || param107.reportName;
    local114 && (record110[local112] = {
      0: fn17(param107._titleStyle, {
        v: fn13(local114)
      })
    }, list111.push({
      startRow: local112,
      startColumn: 0,
      endRow: local112,
      endColumn: local113
    }), local112 += 1);
    var local115 = local112;
    record110[local115] = {};
    local108.forEach(function (param131, param132) {
      var local133 = fn17(param131.headerStyle, {});
      record110[local115][param132] = fn17(local133, module_5.a({
        v: fn14(param131)
      }, param107._headerStyle));
    });
    var local116 = local112 += 1;
    record110[local116] = {};
    local108.forEach(function (param137, param138) {
      var local139 = fn17(param137.detailStyle, {}),
        local140 = param137.key ? {
          v: "{{".concat(param137.key, "}}")
        } : {};
      "number" === param137.type && (local140.numeric = true);
      void 0 !== param137.align && null !== param137.align && void 0 === local139.align && Object.assign(local139, fn17({
        align: param137.align
      }, {}));
      var local141 = param137.numberFormat;
      if (!local141 && void 0 !== param137.decimals && null !== param137.decimals) {
        var local142 = Math.max(0, Math.min(6, Number(param137.decimals) || 0));
        local141 = local142 > 0 ? "0.".concat("0".repeat(local142)) : "0";
      }
      local141 && (local140.numberFormat = local141);
      record110[local116][param138] = fn17(local139, local140);
    });
    local112 += 1;
    var local117 = local116 + 1;
    local109.forEach(function (param149) {
      record110[local112] = {
        0: fn17(param107._statsStyle, {
          v: fn13(param149.label || param149.type)
        })
      };
      local108.forEach(function (param151, param152) {
        if (param152 !== 0) {
          if ("number" === param151.type) {
            var local153 = fn16(param149.type, fn15(param152), local117, 1000);
            record110[local112][param152] = local153 ? {
              f: local153,
              numeric: true
            } : {};
          } else record110[local112][param152] = {};
        }
      });
      local112 += 1;
    });
    var local118 = param107.tableStyle && param107.tableStyle.border ? {
      startRow: local114 ? 0 : local115,
      startColumn: 0,
      endRow: local112 - 1,
      endColumn: local113
    } : null;
    return {
      cellData: record110,
      mergeData: list111,
      detailRow: local116,
      headerRow: local115,
      lastColumn: local113,
      columnWidths: local108.map(function (param157) {
        return Number(param157.width) || ("number" === param157.type ? 110 : 140);
      }),
      fields: local108.map(function (param159, param160) {
        return param159.key ? {
          field: param159.key,
          label: param159.label || param159.key,
          column: param160
        } : null;
      }).filter(Boolean),
      borderInfo: local118
    };
  },
  matrix: function (param163) {
    var local164 = Array.isArray(param163.rowFields) ? param163.rowFields : [],
      local165 = Array.isArray(param163.buckets) ? param163.buckets : [];
    if (!local164.length) throw new Error("matrix 布局需要 rowFields");
    if (!local165.length) throw new Error("matrix 布局需要 buckets");
    var local166 = Array.isArray(param163.stats) ? param163.stats : [],
      record167 = {},
      list168 = [],
      local169 = 0,
      local170 = local164.length + local165.length - 1,
      local171 = param163.title || param163.reportName;
    local171 && (record167[local169] = {
      0: fn17(param163._titleStyle, {
        v: fn13(local171)
      })
    }, list168.push({
      startRow: local169,
      startColumn: 0,
      endRow: local169,
      endColumn: local170
    }), local169 += 1);
    var local172 = local169;
    record167[local172] = {};
    local164.forEach(function (param191, param192) {
      record167[local172][param192] = fn17(param163._headerStyle, {
        v: fn14(param191)
      });
    });
    local165.forEach(function (param195, param196) {
      record167[local172][local164.length + param196] = fn17(param163._headerStyle, {
        v: fn14(param195)
      });
    });
    var local173 = (local169 += 1) + local166.length,
      local174 = local173 + 1;
    local166.forEach(function (param199) {
      record167[local169] = {};
      record167[local169][local164.length - 1] = fn17(param163._statsStyle, {
        v: fn13(param199.label || param199.type)
      });
      local165.forEach(function (param201, param202) {
        var local203 = local164.length + param202,
          local204 = fn16(param199.type, fn15(local203), local174, 1000);
        record167[local169][local203] = local204 ? {
          f: local204,
          numeric: true
        } : {};
      });
      local169 += 1;
    });
    record167[local173] = {};
    local164.forEach(function (param209, param210) {
      record167[local173][param210] = param209.key ? {
        v: "{{".concat(param209.key, "}}")
      } : {};
    });
    local165.forEach(function (param213, param214) {
      record167[local173][local164.length + param214] = param213.key ? {
        v: "{{".concat(param213.key, "}}"),
        numeric: true
      } : {};
    });
    local166.length > 1 && local164.forEach(function (param217, param218) {
      param218 !== local164.length - 1 && list168.push({
        startRow: local172 + 1,
        startColumn: param218,
        endRow: local173 - 1,
        endColumn: param218
      });
    });
    var local175 = local164.map(function (param221) {
      return Number(param221.width) || 130;
    });
    local165.forEach(function (param223) {
      return local175.push(Number(param223.width) || 64);
    });
    var local176 = param163.tableStyle && param163.tableStyle.border ? {
      startRow: local171 ? 0 : local172,
      startColumn: 0,
      endRow: local173 + (local166.length || 0),
      endColumn: local170
    } : null;
    return {
      cellData: record167,
      mergeData: list168,
      detailRow: local173,
      headerRow: local172,
      lastColumn: local170,
      columnWidths: local175,
      fields: [].concat(module_4.a(local164), module_4.a(local165)).map(function (param225, param226) {
        return param225.key ? {
          field: param225.key,
          label: param225.label || param225.key,
          column: param226
        } : null;
      }).filter(Boolean),
      borderInfo: local176
    };
  },
  panel: function (param229) {
    var local230 = Array.isArray(param229.cards) ? param229.cards : [];
    if (!local230.length) throw new Error("panel 布局需要 cards");
    var record231 = {},
      list232 = [],
      local233 = 0,
      local234 = param229.title || param229.reportName;
    local234 && (record231[local233] = {
      0: fn17(param229._titleStyle, {
        v: fn13(local234)
      })
    }, list232.push({
      startRow: local233,
      startColumn: 0,
      endRow: local233,
      endColumn: local230.length - 1
    }), local233 += 1);
    var local235 = local233,
      local236 = local233 + 1;
    return record231[local235] = {}, record231[local236] = {}, local230.forEach(function (param245, param246) {
      record231[local235][param246] = fn17(param229._cardLabelStyle, {
        v: fn14(param245)
      });
      var local247 = param245.formula || (param245.key ? "=TAG(\"".concat(param245.key, "\")") : ""),
        local248 = local247 ? {
          f: local247,
          numeric: true
        } : {};
      (void 0 !== param245.decimals || param245.numberFormat) && (local248.numberFormat = param245.numberFormat || "0.".concat("0".repeat(Math.max(0, Math.min(6, Number(param245.decimals) || 0)))));
      record231[local236][param246] = fn17(param229._cardValueStyle, local248);
    }), {
      cellData: record231,
      mergeData: list232,
      detailRow: local236,
      headerRow: local235,
      lastColumn: local230.length - 1,
      columnWidths: local230.map(function (param253) {
        return Number(param253.width) || 150;
      }),
      fields: []
    };
  }
};
function fn21() {
  var local255 = fn19(arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {}),
    local256 = record20[local255.layout];
  if (!local256) throw new Error("不支持的布局: ".concat(local255.layout));
  var local257 = local256(local255);
  return module_5.a(module_5.a({}, local257), {}, {
    layout: local255.layout
  });
}
export { fn19 as b };
export { fn21 as a };
