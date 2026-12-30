// Recovered webpack module 03400 from chunk-ba6231fc.
import { interopDefault as __interopDefault } from "@/utils/runtime";
// Extracted shared module 03400
import * as module_4 from "@/constants/modules/5530";
import * as module_5 from "@/constants/modules/21a6";
import * as module_7 from "@/constants/modules/e8ae";
const local6 = __interopDefault(module_5.a !== undefined ? module_5.a : module_5.default !== undefined ? module_5.default : module_5);
var record8 = {
    fontSize: 10,
    fontColor: "#000000",
    vertical: "middle",
    horizontal: "left",
    wrapText: false,
    textRotation: 0,
    sheetRowHeight: 19,
    sheetColWidth: 73
  },
  local9 = module_4.a({}, record8),
  handler10 = function (param37, param38) {
    var local39 = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
    local9 = module_4.a(module_4.a({}, record8), local39);
    var instance40 = new module_7.Workbook();
    return "[object Object]" === Object.prototype.toString.call(param37) && (param37 = [param37]), param37.forEach(function (param45) {
      var local46, local47, local48, local49, local50, local51, local52, local53, local54;
      if (param45.data.length === 0) return true;
      var local55 = instance40.addWorksheet(param45.name, {
        properties: {
          defaultColWidth: (null !== (local46 = param45.defaultColWidth) && void 0 !== local46 ? local46 : local9.sheetColWidth - 5) / 8,
          defaultRowHeight: 0.75 * (null !== (local47 = param45.defaultRowHeight) && void 0 !== local47 ? local47 : local9.sheetRowHeight)
        }
      });
      return local48 = null == param45 || null === (local49 = param45.config) || void 0 === local49 ? void 0 : local49.merge, local50 = null == param45 || null === (local51 = param45.config) || void 0 === local51 ? void 0 : local51.borderInfo, local52 = null == param45 ? void 0 : param45.celldata, handler14(param45.data, local55), handler12(param45.config.merge, local55), handler13(param45, local55), function () {
        var local67 = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {},
          local68 = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {},
          local69 = arguments.length > 2 ? arguments[2] : void 0;
        Object.keys(local67).forEach(function (param73) {
          local69.getColumn(+param73 + 1).width = (local67[param73] - 5) / 8;
        });
        Object.keys(local68).forEach(function (param75) {
          local69.getRow(+param75 + 1).height = 0.75 * local68[param75];
        });
      }(null == param45 || null === (local53 = param45.config) || void 0 === local53 ? void 0 : local53.columnlen, null == param45 || null === (local54 = param45.config) || void 0 === local54 ? void 0 : local54.rowlen, local55), true;
    }), instance40.xlsx.writeBuffer().then(function (param77) {
      param38(param77);
    });
  },
  handler11 = function (param79, param80) {
    var instance81 = new module_7.Workbook();
    return "[object Object]" === Object.prototype.toString.call(param79) && (param79 = [param79]), param79.forEach(function (param85) {
      if (param85.data.length === 0) return true;
      var local86 = instance81.addWorksheet(param85.name),
        local87 = param85.config && param85.config.merge || {},
        local88 = param85.config && param85.config.borderInfo || {};
      return handler14(param85.data, local86), handler12(local87, local86), handler13(local88, local86), true;
    }), instance81.xlsx.writeBuffer().then(function (param93) {
      var instance94 = new Blob([param93], {
        type: "application/vnd.ms-excel;charset=utf-8"
      });
      local6.a.saveAs(instance94, "".concat(param80, ".xlsx"));
    });
  },
  handler12 = function () {
    var local97 = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {},
      local98 = arguments.length > 1 ? arguments[1] : void 0;
    Object.values(local97).forEach(function (param101) {
      local98.mergeCells(param101.r + 1, param101.c + 1, param101.r + param101.rs, param101.c + param101.cs);
    });
  },
  handler13 = function (param103, param104) {
    Array.isArray(param103) && param103.forEach(function (param107) {
      if ("range" === param107.rangeType) {
        for (var local108 = handler18(param107.borderType, param107.style, param107.color), local109 = param107.range[0], local110 = local109.row, local111 = local109.column, local112 = local110[0] + 1; local112 < local110[1] + 2; local112++) for (var local113 = local111[0] + 1; local113 < local111[1] + 2; local113++) param104.getCell(local112, local113).border = local108;
      }
      if ("cell" === param107.rangeType) {
        var local114 = param107.value,
          local115 = local114.col_index,
          local116 = local114.row_index,
          local117 = Object.assign({}, param107.value);
        delete local117.col_index;
        delete local117.row_index;
        var local118 = function (param131) {
          var record132 = {},
            record133 = {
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
          for (var local134 in param131) -1 === param131[local134].color.indexOf("rgb") ? record132[record133.type[local134]] = {
            style: record133.style[param131[local134].style],
            color: {
              argb: param131[local134].color.replace("#", "")
            }
          } : record132[record133.type[local134]] = {
            style: record133.style[param131[local134].style],
            color: {
              argb: param131[local134].color
            }
          };
          return record132;
        }(local117);
        param104.getCell(local116 + 1, local115 + 1).border = local118;
      }
    });
  },
  handler14 = function (param139, param140) {
    Array.isArray(param139) && param139.forEach(function (param143, param144) {
      param143.every(function (param147, param148) {
        if (!param147) return true;
        var local149 = handler15(param147.bg),
          local150 = handler16(param147.ff, param147.fc, param147.bl, param147.it, param147.fs, param147.cl, param147.ul),
          local151 = handler17(param147.vt, param147.ht, param147.tb, param147.tr),
          local152 = "";
        param147.f ? local152 = {
          formula: param147.f,
          result: param147.v
        } : !param147.v && param147.ct && param147.ct.s ? param147.ct.s.forEach(function (param165) {
          local152 += param165.v;
        }) : local152 = param147.v;
        var local153 = function (param167) {
            var local168 = "A".charCodeAt(0),
              local169 = "Z".charCodeAt(0) - local168 + 1,
              local170 = "";
            for (; param167 >= 0;) {
              local170 = String.fromCharCode(param167 % local169 + local168) + local170;
              param167 = Math.floor(param167 / local169) - 1;
            }
            return local170;
          }(param148),
          local154 = param140.getCell(local153 + (param144 + 1));
        for (var local155 in local149) {
          local154.fill = local149;
          break;
        }
        return local154.font = local150, local154.alignment = local151, local154.value = local152, true;
      });
    });
  },
  handler15 = function (param175) {
    return param175 ? {
      type: "pattern",
      pattern: "solid",
      fgColor: {
        argb: param175.replace("#", "")
      }
    } : {};
  },
  handler16 = function () {
    var local177 = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0,
      local178 = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0,
      local179 = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0,
      local180 = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : 0,
      local181 = arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : 0,
      record182 = {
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
        num2bl: function (param189) {
          return param189 !== 0;
        }
      };
    return {
      name: "number" == typeof local177 ? record182[local177] : local177,
      family: 1,
      size: arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : 10,
      color: {
        argb: (arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : "#000000").replace("#", "")
      },
      bold: record182.num2bl(local178),
      italic: record182.num2bl(local179),
      underline: record182.num2bl(local181),
      strike: record182.num2bl(local180)
    };
  },
  handler17 = function () {
    var local191 = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : "default",
      local192 = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "default",
      local193 = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : "default",
      record194 = {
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
          0: false,
          1: false,
          2: true,
          default: false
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
      vertical: record194.vertical[arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : "default"],
      horizontal: record194.horizontal[local191],
      wrapText: record194.wrapText[local192],
      textRotation: record194.textRotation[local193]
    };
  },
  handler18 = function (param199) {
    var local200 = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "#000";
    if (!param199) return {};
    var record201 = {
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
      record202 = {
        style: record201.style[arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1],
        color: {
          argb: local200.replace("#", "")
        }
      },
      record203 = {};
    return "all" === record201.type[param199] ? (record203.top = record202, record203.right = record202, record203.bottom = record202, record203.left = record202) : record203[record201.type[param199]] = record202, record203;
  };
export { handler10 as b };
export { handler11 as a };
