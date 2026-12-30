// Recovered webpack module 9374 from chunk-2d0e506d.
// Extracted shared module 9374
import * as module_4 from "@/utils/modules/b85c";
import * as module_5 from "@/utils/runtime/c7eb";
import * as module_6 from "@/utils/runtime/1da1";
import * as module_7 from "@/utils/modules/2909";
import * as module_8 from "@/utils/modules/53ca";
import * as module_9 from "@/utils/modules/1f00";
import * as module_10 from "@/utils/modules/2e97";
import * as __req_313e from "@/constants/modules/313e";
import * as __req_e8ae from "@/constants/modules/e8ae";
var __cjs_export_0 = {
  exportReportTable: fn45,
  exportReportWorkbook: fn43
};
var record11 = {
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
function fn12(param93) {
  return null == param93 ? "" : "object" === module_8.a(param93) ? param93 instanceof Date ? param93 : JSON.stringify(param93) : param93;
}
function fn13(param95) {
  return String(param95 || "custom-report").replace(/[\\/:*?"<>|]/g, "-").replace(/\s+/g, " ").trim() || "custom-report";
}
function fn14(param97) {
  var local98 = param97.reduce(function (param101, param102) {
    return Math.max(param101, param102.length);
  }, 0);
  return Array.from({
    length: local98
  }, function (param105, param106) {
    var local107 = param97.reduce(function (param111, param112) {
      var local113 = param112[param106];
      return Math.max(param111, String(null == local113 ? "" : local113).length);
    }, 10);
    return {
      width: Math.min(Math.max(local107 + 2, 10), 48)
    };
  });
}
function fn15(param117) {
  var local118 = param117 && "object" === module_8.a(param117) ? param117.rgb : param117;
  if (local118 && "string" == typeof local118) {
    var local119 = local118.trim();
    if (/^rgb\(/i.test(local119)) {
      var local120 = local119.match(/\d+/g);
      if (!local120 || local120.length < 3) return;
      return "FF".concat(local120.slice(0, 3).map(function (param127) {
        return Number(param127).toString(16).padStart(2, "0");
      }).join("").toUpperCase());
    }
    var local121 = local119.replace(/^#/, "");
    if (/^[\da-f]{6}([\da-f]{2})?$/i.test(local121)) return (local121.length === 6 ? "FF".concat(local121) : local121).toUpperCase();
  }
}
function fn16(param129, param130) {
  if (null == param130) return {};
  if ("string" != typeof param130) return param130;
  var local131 = param129.styles || {};
  return local131[param130] || local131[Number(param130)] || {};
}
function fn17(param135) {
  if (param135 && param135.s && record11[param135.s]) {
    var record136 = {
        style: record11[param135.s]
      },
      local137 = fn15(param135.cl);
    return local137 && (record136.color = {
      argb: local137
    }), record136;
  }
}
function fn18(param141, param142) {
  var local143 = fn16(param141, param142),
    record144 = {},
    local145 = fn15(local143.cl),
    local146 = fn15(local143.bg);
  (local143.ff || local143.eastAsiaFontFamily || local143.fs || local143.bl || local143.it || local143.ul || local143.st || local145) && (record144.font = {
    name: local143.ff || local143.eastAsiaFontFamily || "Arial",
    size: Number(local143.fs) || 11,
    bold: local143.bl === 1,
    italic: local143.it === 1,
    underline: local143.ul && local143.ul.s === 1 ? "single" : void 0,
    strike: local143.st && local143.st.s === 1,
    color: local145 ? {
      argb: local145
    } : void 0
  });
  local146 && (record144.fill = {
    type: "pattern",
    pattern: "solid",
    fgColor: {
      argb: local146
    }
  });
  var local147 = function (param159) {
    if (param159) {
      var record160 = {
        top: fn17(param159.t),
        right: fn17(param159.r),
        bottom: fn17(param159.b),
        left: fn17(param159.l)
      };
      return Object.keys(record160).some(function (param163) {
        return record160[param163];
      }) ? record160 : void 0;
    }
  }(local143.bd);
  local147 && (record144.border = local147);
  var local148 = {
      1: "left",
      2: "center",
      3: "right"
    }[local143.ht],
    local149 = {
      1: "top",
      2: "middle",
      3: "bottom"
    }[local143.vt];
  return (local148 || local149 || local143.tb === 3 || local143.stf === 1 || local143.tr) && (record144.alignment = {
    horizontal: local148,
    vertical: local149,
    wrapText: local143.tb === 3,
    shrinkToFit: local143.stf === 1,
    textRotation: local143.tr && Number(local143.tr.a) ? Number(local143.tr.a) : void 0
  }), local143.n && local143.n.pattern && (record144.numFmt = local143.n.pattern), record144;
}
function fn19(param165, param166, param167) {
  var local168 = fn18(param166, param167);
  local168.font && (param165.font = local168.font);
  local168.fill && (param165.fill = local168.fill);
  local168.border && (param165.border = local168.border);
  local168.alignment && (param165.alignment = local168.alignment);
  local168.numFmt && (param165.numFmt = local168.numFmt);
}
function fn20(param173) {
  var local174 = param173 && param173.n && param173.n.pattern;
  return local174 && /[ymdhHs]/i.test(local174) ? local174 : "yyyy-mm-dd hh:mm:ss";
}
function fn21(param177, param178, param179) {
  if (!param177) return "";
  if ("string" == typeof param177.f && param177.f) {
    var local180 = function (param193) {
      if (Object.prototype.hasOwnProperty.call(param193 || {}, "v")) return /^#(?:DIV\/0!|N\/A|NAME\?|NULL!|NUM!|REF!|VALUE!)$/.test(param193.v) ? {
        error: param193.v
      } : fn12(param193.v);
    }(param177);
    if (/\b(TAG|TAGTIME|DELTA)\s*\(/i.test(param177.f)) return void 0 === local180 ? fn12(param177.v) : local180;
    var record181 = {
      formula: "=" === param177.f.charAt(0) ? param177.f.slice(1) : param177.f
    };
    return void 0 !== local180 && (record181.result = local180), record181;
  }
  var local182 = Object.prototype.hasOwnProperty.call(param177, "v") ? param177.v : function (param195) {
    return param195 ? "string" == typeof param195.v ? param195.v : param195.p && param195.p.body && "string" == typeof param195.p.body.dataStream ? param195.p.body.dataStream.replace(/\r\n$/, "") : "" : "";
  }(param177);
  local182 = fn12(local182);
  var local183 = param179 && param179.n && String(param179.n.pattern || "").replace(/"[^"]*"|\[[^\]]*\]|\\./g, "");
  if (module_9.g(param178) || "string" == typeof local182 && /[ymdhs]/i.test(local183 || "")) {
    var local184 = function (param197) {
      if (param197 instanceof Date && !Number.isNaN(param197.getTime())) return param197;
      if ("string" != typeof param197 && "number" != typeof param197) return null;
      var instance198 = new Date(param197);
      return Number.isNaN(instance198.getTime()) ? null : instance198;
    }(local182);
    if (local184) return local184;
  }
  return local182;
}
function fn22(param201) {
  return Object.keys(param201.cellData || {}).reduce(function (param203, param204) {
    return Math.max(param203, Number(param204));
  }, -1);
}
function fn23(param207) {
  return Object.keys(param207.cellData || {}).reduce(function (param209, param210) {
    return Object.keys(param207.cellData[param210] || {}).reduce(function (param213, param214) {
      return Math.max(param213, Number(param214));
    }, param209);
  }, -1);
}
function fn24(param217) {
  return Object.keys(param217 || {}).reduce(function (param219, param220) {
    return Math.max(param219, Number(param220));
  }, -1);
}
function fn25(param223) {
  return (param223.mergeData || []).reduce(function (param225, param226) {
    return Math.max(param225, Number(param226.endRow));
  }, -1);
}
function fn26(param229) {
  return (param229.mergeData || []).reduce(function (param231, param232) {
    return Math.max(param231, Number(param232.endColumn));
  }, -1);
}
function fn27(param235, param236, param237, param238) {
  var local239 = param235 && param235.workbook && param235.workbook.sheets ? param235.workbook.sheets[param236] : null,
    local240 = (param235 && param235.bindings && param235.bindings.fields || []).find(function (param251) {
      return Number(param251.column) === param238;
    }),
    local241 = local239 && local239.cellData && local239.cellData[param237] || {},
    local242 = local241[param238] || local241[String(param238)];
  return module_9.d(local242) || local240 && (local240.field || local240.name || local240.key) || "";
}
function fn28(param253) {
  var local254 = Number(param253 && param253.bindings && param253.bindings.detailRow);
  return Number.isFinite(local254) ? Math.max(Math.floor(local254), 0) : 2;
}
function fn29(param257, param258) {
  var local259 = void 0 === param257.value || null === param257.value ? "" : String(param257.value),
    local260 = "" !== local259 && Number.isFinite(Number(local259)) ? String(Number(local259)) : "\"".concat(local259.replace(/"/g, "\"\""), "\"");
  switch (param257.operator || "eq") {
    case "ne":
      return "".concat(param258, "<>\"").concat(local259.replace(/"/g, "\"\""), "\"");
    case "gt":
      return "".concat(param258, ">").concat(local260);
    case "gte":
      return "".concat(param258, ">=").concat(local260);
    case "lt":
      return "".concat(param258, "<").concat(local260);
    case "lte":
      return "".concat(param258, "<=").concat(local260);
    case "contains":
      return "ISNUMBER(SEARCH(".concat(local260, ",").concat(param258, "))");
    case "empty":
      return "".concat(param258, "=\"\"");
    case "notEmpty":
      return "".concat(param258, "<>\"\"");
    default:
      return "".concat(param258, "=").concat(local260);
  }
}
function fn30(param265) {
  var record266 = {},
    record267 = {
      name: "Arial",
      size: 11
    },
    local268 = fn15({
      rgb: param265.style && param265.style.color ? param265.style.color : ""
    });
  local268 && (record267.color = {
    argb: local268
  });
  param265.style && param265.style.bold && (record267.bold = true);
  param265.style && param265.style.italic && (record267.italic = true);
  record266.font = record267;
  var local269 = fn15({
    rgb: param265.style && param265.style.background ? param265.style.background : ""
  });
  return local269 && (record266.fill = {
    type: "pattern",
    pattern: "solid",
    fgColor: {
      argb: local269
    }
  }), record266;
}
function fn31(param275, param276, param277, param278) {
  var local279 = (Array.isArray(param276 && param276.conditionalRules) ? param276.conditionalRules : []).filter(function (param301) {
    return param301 && param301.field && param301.style;
  });
  if (local279.length) {
    var local280 = param276.bindings && param276.bindings.fields || [],
      instance281 = new Map();
    if (local280.forEach(function (param303) {
      var local304 = param303 && (param303.field || param303.name || param303.key),
        local305 = Number(param303 && param303.column);
      local304 && local305 >= 0 && !instance281.has(local304) && instance281.set(local304, local305);
    }), instance281.size) {
      for (var local282 = fn28(param276), local283 = Math.max(Array.isArray(param277) ? param277.length : 0, 1), local284 = 1, handler285 = function () {
          var local309 = local287[local286],
            local310 = param276.workbook && param276.workbook.sheets ? param276.workbook.sheets[local309] : null,
            local311 = param278[local309];
          if (!local310 || !local311 || !module_9.i(local310, param276)) return 1;
          var local312 = local282 + local283;
          local279.forEach(function (param317) {
            var local318 = instance281.get(param317.field);
            if (void 0 !== local318) {
              var local319 = function (param323) {
                for (var local324 = "", local325 = Math.floor(Number(param323)) + 1; local325 > 0;) {
                  var local326 = (local325 - 1) % 26;
                  local324 = String.fromCharCode(65 + local326) + local324;
                  local325 = Math.floor((local325 - 1) / 26);
                }
                return local324 || "A";
              }(local318);
              try {
                local311.addConditionalFormatting({
                  ref: "".concat(local319).concat(local282 + 1, ":").concat(local319).concat(local312),
                  rules: [{
                    type: "expression",
                    priority: local284++,
                    formula: fn29(param317, "$".concat(local319).concat(local282 + 1)),
                    stopIfTrue: Boolean(param317.stopIfTrue),
                    style: fn30(param317)
                  }]
                });
              } catch (local331) {}
            }
          });
        }, local286 = 0, local287 = Object.keys(param278); local286 < local287.length; local286++) handler285();
    }
  }
}
function fn32(param333, param334, param335, param336, param337) {
  for (var local338 = String(param337.name || param336).replace(/[\\/*?:[\]]/g, "-").replace(/^'+|'+$/g, "").slice(0, 31) || "Report", local339 = local338, local340 = 1; param333.worksheets.some(function (param373) {
    return param373.name.toLowerCase() === local339.toLowerCase();
  });) {
    var local341 = " (".concat(local340++, ")");
    local339 = "".concat(local338.slice(0, 31 - local341.length)).concat(local341);
  }
  var local342 = param333.addWorksheet(local339, {
      state: param337.hidden === 1 ? "hidden" : "visible"
    }),
    local343 = function (param375) {
      return {
        row: Math.max(fn22(param375), fn24(param375.rowData), fn25(param375)),
        column: Math.max(fn23(param375), fn24(param375.columnData), fn26(param375))
      };
    }(param337),
    local344 = fn28(param335);
  !function (param377, param378, param379, param380) {
    var local381 = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : {},
      local382 = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : 2;
    new Set([].concat(module_7.a(Object.keys(param379.rowData || {})), module_7.a(Array.from({
      length: param380.row + 1
    }, function (param401, param402) {
      return String(param402);
    })))).forEach(function (param405) {
      var local406 = Number(param405),
        local407 = (param379.rowData || {})[param405] || {},
        local408 = param377.getRow(local406 + 1);
      local408.height = 0.75 * Number(void 0 !== local407.h ? local407.h : param379.defaultRowHeight || 28);
      local407.hd === 1 && (local408.hidden = true);
      void 0 !== local407.s && fn19(local408, param378, local407.s);
    });
    for (var local383 = 0; local383 <= param380.column; local383 += 1) {
      var local384 = (param379.columnData || {})[local383] || (param379.columnData || {})[String(local383)] || {},
        local385 = param377.getColumn(local383 + 1),
        local386 = Number(local384.w || param379.defaultColumnWidth || 88);
      local385.width = Math.max(0, Math.round(local386 / 7 * 100) / 100);
      local384.hd === 1 && (local385.hidden = true);
      void 0 !== local384.s && fn19(local385, param378, local384.s);
    }
    param377.views = [{
      state: "frozen",
      xSplit: Number(param379.freeze && (param379.freeze.startColumn >= 0 ? param379.freeze.startColumn : param379.freeze.xSplit)) || 0,
      ySplit: Number(param379.freeze && (param379.freeze.startRow >= 0 ? param379.freeze.startRow : param379.freeze.ySplit)) || 0,
      showGridLines: param379.showGridlines !== 0
    }];
    param377.pageSetup = {
      paperSize: {
        Letter: 1,
        A2: 66,
        A3: 8,
        A4: 9,
        A5: 11,
        A6: 70
      }[local381.paperSize] || 9,
      orientation: "portrait" === local381.orientation ? "portrait" : "landscape",
      fitToPage: true,
      fitToWidth: 1,
      fitToHeight: 0,
      printTitlesRow: false === local381.repeatHeader || local382 === 0 ? void 0 : local381.repeatHeaderRows || "1:".concat(local382)
    };
    param377.headerFooter = {
      oddHeader: local381.headerText || void 0,
      oddFooter: local381.footerText || void 0
    };
    var local387 = Math.floor(Number(local381.rowsPerPage) || 0);
    if (local387 > 0 && param380.row >= local382) {
      for (var local388 = local382 + local387 - 1; local388 < param380.row; local388 += local387) param377.getRow(local388 + 1).addPageBreak();
    }
  }(local342, param334, param337, local343, param335.print || {}, local344);
  for (var local345 = 0; local345 <= local343.row; local345 += 1) {
    var local346 = param337.rowData && (param337.rowData[local345] || param337.rowData[String(local345)]);
    local346 && local346.hd === 1 && (local342.getRow(local345 + 1).hidden = true);
    for (var local347 = 0; local347 <= local343.column; local347 += 1) {
      var local348 = param337.cellData[local345] || {},
        local349 = local348[local347] || local348[String(local347)];
      if (local349) {
        var local350 = fn16(param334, local349.s),
          local351 = fn27(param335, param336, local345 >= local344 ? local344 : local345, local347),
          local352 = local342.getCell(local345 + 1, local347 + 1);
        local352.value = fn21(local349, local351, local350);
        fn19(local352, param334, local349.s);
        module_9.g(local351) && !local352.numFmt && (local352.numFmt = fn20(local350));
      }
    }
  }
  return (param337.mergeData || []).forEach(function (param413) {
    var local414 = Number(param413.startRow) + 1,
      local415 = Number(param413.startColumn) + 1,
      local416 = Number(param413.endRow) + 1,
      local417 = Number(param413.endColumn) + 1;
    local414 > 0 && local415 > 0 && local416 >= local414 && local417 >= local415 && local342.mergeCells(local414, local415, local416, local417);
  }), local342;
}
function fn33(param423) {
  return fn34.apply(this, arguments);
}
function fn34() {
  return (fn34 = module_6.a(module_5.a().mark(function fn426(param425) {
    return module_5.a().wrap(function (param429) {
      for (;;) switch (param429.prev = param429.next) {
        case 0:
          if ("undefined" != typeof document) {
            param429.next = 2;
            break;
          }
          return param429.abrupt("return", null);
        case 2:
          return param429.abrupt("return", new Promise(function (param431) {
            var instance432 = new window.Image();
            instance432.onload = function () {
              return param431({
                width: instance432.naturalWidth || 0,
                height: instance432.naturalHeight || 0
              });
            };
            instance432.onerror = function () {
              return param431(null);
            };
            instance432.src = param425;
          }));
        case 3:
        case "end":
          return param429.stop();
      }
    }, fn426);
  }))).apply(this, arguments);
}
function fn35(param435, param436, param437, param438, param439) {
  return fn36.apply(this, arguments);
}
function fn36() {
  return (fn36 = module_6.a(module_5.a().mark(function fn450(param445, param446, param447, param448, param449) {
    var local451, local452, local453, local454, local455, local456, local457, local458, local459, local460, local461, local462, local463, local464;
    return module_5.a().wrap(function (param485) {
      for (;;) switch (param485.prev = param485.next) {
        case 0:
          local451 = Array.isArray(param447 && param447.images) ? param447.images : [];
          local452 = Array.isArray(param447.workbook && param447.workbook.sheetOrder) && param447.workbook.sheetOrder.length ? param447.workbook.sheetOrder[0] : Object.keys(param449)[0];
          local453 = module_4.a(local451);
          param485.prev = 3;
          local453.s();
        case 5:
          if ((local454 = local453.n()).done) {
            param485.next = 27;
            break;
          }
          if ((local455 = local454.value) && "string" == typeof local455.dataUrl) {
            param485.next = 9;
            break;
          }
          return param485.abrupt("continue", 25);
        case 9:
          if (local456 = /^data:image\/(png|jpeg|jpg|gif);base64,([A-Za-z0-9+/=]+)$/i.exec(local455.dataUrl)) {
            param485.next = 12;
            break;
          }
          return param485.abrupt("continue", 25);
        case 12:
          if (local457 = "jpg" === local456[1].toLowerCase() ? "jpeg" : local456[1].toLowerCase(), local458 = module_9.e(param447, local455, param448, param446), (local459 = param449[local455.sheetId || local452]) && local458) {
            param485.next = 17;
            break;
          }
          return param485.abrupt("continue", 25);
        case 17:
          return local460 = local458.width, local461 = local458.height, param485.next = 21, fn33(local455.dataUrl);
        case 21:
          (local462 = param485.sent) && local462.width > 0 && local462.height > 0 && (local463 = Math.min(local460 / local462.width, local461 / local462.height), local460 = Math.max(Math.round(local462.width * local463), 1), local461 = Math.max(Math.round(local462.height * local463), 1));
          local464 = param445.addImage({
            base64: local456[2],
            extension: local457
          });
          local459.addImage(local464, {
            tl: local458.native,
            ext: {
              width: local460,
              height: local461
            }
          });
        case 25:
          param485.next = 5;
          break;
        case 27:
          param485.next = 32;
          break;
        case 29:
          param485.prev = 29;
          param485.t0 = param485.catch(3);
          local453.e(param485.t0);
        case 32:
          return param485.prev = 32, local453.f(), param485.finish(32);
        case 35:
        case "end":
          return param485.stop();
      }
    }, fn450, null, [[3, 29, 32, 35]]);
  }))).apply(this, arguments);
}
function fn37(param487, param488, param489, param490, param491) {
  return fn38.apply(this, arguments);
}
function fn38() {
  return fn38 = module_6.a(module_5.a().mark(function fn502(param497, param498, param499, param500, param501) {
    var local503, local504, local505, local506, local507, local508, local509, local510, local511, local512, local513, local514, local515, local516, local517, local518;
    return module_5.a().wrap(function (param541) {
      for (;;) switch (param541.prev = param541.next) {
        case 0:
          if ((local503 = Array.isArray(param499 && param499.charts) ? param499.charts : []).length && "undefined" != typeof document) {
            param541.next = 3;
            break;
          }
          return param541.abrupt("return");
        case 3:
          return param541.next = 5, Promise.resolve().then(function () {
            return __req_313e;
          });
        case 5:
          local504 = param541.sent;
          local505 = local504.default || local504;
          local506 = param499.bindings && param499.bindings.fields || [];
          local507 = Array.isArray(param498.sheetOrder) && param498.sheetOrder.length ? param498.sheetOrder : Object.keys(param498.sheets || {});
          local508 = local507[0];
          local509 = module_4.a(local503);
          param541.prev = 11;
          local509.s();
        case 13:
          if ((local510 = local509.n()).done) {
            param541.next = 33;
            break;
          }
          if (local511 = local510.value, local512 = local511.sheetId || local508, local513 = param501[local512]) {
            param541.next = 19;
            break;
          }
          return param541.abrupt("continue", 31);
        case 19:
          if (local514 = module_9.e(param499, local511, param500, param498)) {
            param541.next = 22;
            break;
          }
          return param541.abrupt("continue", 31);
        case 22:
          (local515 = document.createElement("div")).style.position = "fixed";
          local515.style.left = "-100000px";
          local515.style.top = "0";
          local515.style.width = "".concat(local514.width, "px");
          local515.style.height = "".concat(local514.height, "px");
          document.body.appendChild(local515);
          local516 = null;
          try {
            (local516 = local505.init(local515, null, {
              width: local514.width,
              height: local514.height
            })).setOption(module_10.a(local511, param500, local506), true);
            local517 = local516.getDataURL({
              type: "png",
              pixelRatio: 2,
              backgroundColor: "#fff"
            });
            local518 = param497.addImage({
              base64: local517,
              extension: "png"
            });
            local513.addImage(local518, {
              tl: local514.native,
              ext: {
                width: local514.width,
                height: local514.height
              }
            });
          } finally {
            local516 && local516.dispose();
            local515.remove();
          }
        case 31:
          param541.next = 13;
          break;
        case 33:
          param541.next = 38;
          break;
        case 35:
          param541.prev = 35;
          param541.t0 = param541.catch(11);
          local509.e(param541.t0);
        case 38:
          return param541.prev = 38, local509.f(), param541.finish(38);
        case 41:
        case "end":
          return param541.stop();
      }
    }, fn502, null, [[11, 35, 38, 41]]);
  })), fn38.apply(this, arguments);
}
function fn39(param543, param544) {
  return fn40.apply(this, arguments);
}
function fn40() {
  return (fn40 = module_6.a(module_5.a().mark(function fn549(param547, param548) {
    var local550, local551, local552, local553;
    return module_5.a().wrap(function (param561) {
      for (;;) switch (param561.prev = param561.next) {
        case 0:
          return param561.next = 2, param547.xlsx.writeBuffer();
        case 2:
          local550 = param561.sent;
          local551 = new Blob([local550], {
            type: "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet"
          });
          local552 = window.URL.createObjectURL(local551);
          (local553 = document.createElement("a")).href = local552;
          local553.download = "".concat(fn13(param548), ".xlsx");
          document.body.appendChild(local553);
          local553.click();
          document.body.removeChild(local553);
          window.setTimeout(function () {
            return window.URL.revokeObjectURL(local552);
          }, 0);
        case 12:
        case "end":
          return param561.stop();
      }
    }, fn549);
  }))).apply(this, arguments);
}
function fn41(param563) {
  return fn42.apply(this, arguments);
}
function fn42() {
  return fn42 = module_6.a(module_5.a().mark(function fn566(param565) {
    var local567,
      local568,
      local569,
      local570,
      local571,
      local572,
      local573,
      local574,
      local575 = arguments;
    return module_5.a().wrap(function (param587) {
      for (;;) switch (param587.prev = param587.next) {
        case 0:
          if (local567 = local575.length > 1 && void 0 !== local575[1] ? local575[1] : [], local568 = local575.length > 2 ? local575[2] : void 0, (local569 = module_9.c(param565, local567)) && local569.sheets) {
            param587.next = 5;
            break;
          }
          throw new Error("报表工作簿为空");
        case 5:
          if (param587.t0 = local568, param587.t0) {
            param587.next = 10;
            break;
          }
          return param587.next = 9, Promise.resolve().then(function () {
            return __req_e8ae;
          });
        case 9:
          param587.t0 = param587.sent;
        case 10:
          if (local570 = param587.t0, local571 = local570.default || local570, local572 = new local571.Workbook(), local573 = module_9.h(local569), local574 = {}, local573.forEach(function (param589) {
            var local590 = local569.sheets[param589];
            local590 && (local574[param589] = fn32(local572, local569, param565, param589, local590));
          }), local572.worksheets.length) {
            param587.next = 18;
            break;
          }
          throw new Error("报表没有可导出的工作表");
        case 18:
          return local572.worksheets.every(function (param593) {
            return "visible" !== param593.state;
          }) && (local572.worksheets[0].state = "visible"), param587.next = 21, fn35(local572, local569, param565, local567, local574);
        case 21:
          return param587.next = 23, fn37(local572, local569, param565, local567, local574);
        case 23:
          return fn31(0, param565, local567, local574), param587.abrupt("return", local572);
        case 25:
        case "end":
          return param587.stop();
      }
    }, fn566);
  })), fn42.apply(this, arguments);
}
function fn43(param595, param596) {
  return fn44.apply(this, arguments);
}
function fn44() {
  return fn44 = module_6.a(module_5.a().mark(function fn601(param599, param600) {
    var local602,
      local603,
      local604 = arguments;
    return module_5.a().wrap(function (param611) {
      for (;;) switch (param611.prev = param611.next) {
        case 0:
          return local602 = local604.length > 2 && void 0 !== local604[2] ? local604[2] : [], param611.next = 3, fn41(param600, local602);
        case 3:
          return local603 = param611.sent, param611.next = 6, fn39(local603, param599);
        case 6:
        case "end":
          return param611.stop();
      }
    }, fn601);
  })), fn44.apply(this, arguments);
}
function fn45(param613) {
  return fn46.apply(this, arguments);
}
function fn46() {
  return fn46 = module_6.a(module_5.a().mark(function fn616(param615) {
    var local617,
      local618,
      local619,
      local620,
      local621,
      local622,
      local623 = arguments;
    return module_5.a().wrap(function (param633) {
      for (;;) switch (param633.prev = param633.next) {
        case 0:
          return local617 = local623.length > 1 && void 0 !== local623[1] ? local623[1] : [], param633.next = 3, Promise.resolve().then(function () {
            return __req_e8ae;
          });
        case 3:
          return local618 = param633.sent, local619 = local618.default || local618, local620 = new local619.Workbook(), local621 = local620.addWorksheet("Report"), (local622 = Array.isArray(local617) ? local617 : []).forEach(function (param635) {
            local621.addRow((Array.isArray(param635) ? param635 : [param635]).map(fn12));
          }), local621.columns = fn14(local622), local622.length && (local621.getRow(1).font = {
            bold: true,
            size: 14
          }, local621.getRow(1).alignment = {
            vertical: "middle",
            horizontal: "center"
          }, local621.getRow(1).height = 26), local622.length > 1 && (local621.getRow(2).font = {
            bold: true,
            color: {
              argb: "FF1F2937"
            }
          }, local621.getRow(2).fill = {
            type: "pattern",
            pattern: "solid",
            fgColor: {
              argb: "FFEAF3FB"
            }
          }), local621.eachRow(function (param637) {
            param637.eachCell(function (param639) {
              param639.border = {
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
              };
              param639.alignment = {
                vertical: "middle",
                wrapText: true
              };
            });
          }), param633.next = 15, fn39(local620, param615);
        case 15:
        case "end":
          return param633.stop();
      }
    }, fn616);
  })), fn46.apply(this, arguments);
}
export default __cjs_export_0;
export { fn41 as buildReportExcelWorkbook };
export { fn43 as exportReportWorkbook };
export { fn45 as exportReportTable };
