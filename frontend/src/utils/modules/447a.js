// Recovered webpack module 447a from chunk-2d0c0e80.
// Extracted shared module 447a
import * as module_4 from "@/utils/runtime/c7eb";
import * as module_5 from "@/utils/modules/53ca";
import * as module_6 from "@/utils/runtime/1da1";
import * as module_7 from "@/constants/modules/5530";
import * as module_8 from "@/utils/modules/ade3";
import * as module_9 from "@/utils/modules/cc1e";
import * as module_10 from "@/utils/modules/96e1";
import * as module_11 from "@/utils/modules/702b";
import * as module_12 from "@/utils/modules/18df";
import * as module_13 from "@/utils/modules/2e97";
import * as module_20 from "@/utils/modules/1f00";
import * as module_21 from "@/utils/modules/8cea";
import * as module_22 from "@/utils/modules/dd2d";
var __cjs_export_0 = {
  createReportEditor: fn45,
  createReportPreview: fn46
};
var record14 = {
  width: 320,
  height: 180
};
function fn15(param95) {
  return param95 ? JSON.parse(JSON.stringify(param95)) : param95;
}
function fn16(param97, param98) {
  var local99 = Number(param97);
  return Number.isFinite(local99) ? local99 : param98;
}
function fn17(param103, param104) {
  var local105 = param103.anchor || {};
  if (local105.freeform) return "function" == typeof param104.getFreeformRect ? param104.getFreeformRect(local105) : {
    left: fn16(local105.left, 16),
    top: fn16(local105.top, 16),
    width: Math.max(fn16(local105.width, record14.width), 80),
    height: Math.max(fn16(local105.height, record14.height), 80)
  };
  if ("function" == typeof param104.getAnchorRect) {
    var local106 = param104.getAnchorRect(local105);
    if (local106) return {
      left: fn16(local106.left, 16),
      top: fn16(local106.top, 16),
      width: Math.max(fn16(local106.width, record14.width), 80),
      height: Math.max(fn16(local106.height, record14.height), 80)
    };
  }
  return {
    left: fn16(local105.left, 16),
    top: fn16(local105.top, 16),
    width: Math.max(fn16(local105.width, record14.width), 80),
    height: Math.max(fn16(local105.height, record14.height), 80)
  };
}
function fn18(param111, param112) {
  param111.rect && ["left", "top", "width", "height"].every(function (param115) {
    return param111.rect[param115] === param112[param115];
  }) || (param111.rect = module_7.a({}, param112), param111.element.style.left = "".concat(param112.left, "px"), param111.element.style.top = "".concat(param112.top, "px"), param111.element.style.width = "".concat(param112.width, "px"), param111.element.style.height = "".concat(param112.height, "px"));
}
function fn19(param117) {
  var local118 = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : [],
    local119 = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
  if (!param117 || "undefined" == typeof document) return {
    update: function () {},
    resize: function () {},
    destroy: function () {}
  };
  var local120 = param117.style.position;
  local120 && "static" !== local120 || (param117.style.position = "relative");
  var local121 = document.createElement("div");
  local121.className = "report-image-overlay-layer";
  local121.style.position = "absolute";
  local121.style.inset = "0";
  local121.style.zIndex = "100001";
  local121.style.overflow = "visible";
  local121.style.pointerEvents = "none";
  param117.appendChild(local121);
  var list122 = [],
    local123 = null,
    local124 = null,
    local125 = false,
    local126 = null,
    handler127 = function (param149, param150, param151) {
      local123 && local123();
      param149.preventDefault();
      param149.stopPropagation();
      var local152 = param149.clientX,
        local153 = param149.clientY,
        record154 = {
          left: parseFloat(param150.element.style.left) || 0,
          top: parseFloat(param150.element.style.top) || 0,
          width: parseFloat(param150.element.style.width) || record14.width,
          height: parseFloat(param150.element.style.height) || record14.height
        },
        handler155 = function (param165) {
          var local166 = param165.clientX - local152,
            local167 = param165.clientY - local153,
            local168 = "move" === param151 ? module_7.a(module_7.a({}, record154), {}, {
              left: record154.left + local166,
              top: record154.top + local167
            }) : module_7.a(module_7.a({}, record154), {}, {
              width: Math.max(80, record154.width + local166),
              height: Math.max(80, record154.height + local167)
            });
          !function (param173, param174) {
            var local175 = module_7.a(module_7.a({}, param173.image), {}, {
              anchor: module_7.a(module_7.a({}, param173.image.anchor), {}, {
                freeform: true,
                left: param174.left,
                top: param174.top,
                width: param174.width,
                height: param174.height
              })
            });
            param173.image = "function" == typeof local119.onChange && local119.onChange(fn15(local175), param174) || local175;
            fn18(param173, param174);
          }(param150, local168);
        },
        handler156 = function () {
          document.removeEventListener("pointermove", handler155);
          document.removeEventListener("pointerup", handler156);
          document.removeEventListener("pointercancel", handler156);
          local123 === handler156 && (local123 = null);
        };
      document.addEventListener("pointermove", handler155);
      document.addEventListener("pointerup", handler156, {
        once: true
      });
      document.addEventListener("pointercancel", handler156, {
        once: true
      });
      local123 = handler156;
    },
    handler128 = function () {
      local123 && local123();
      list122 = [];
      local121.innerHTML = "";
    },
    handler129 = function () {
      local125 || (local121.parentNode || param117.appendChild(local121), list122.forEach(function (param179) {
        return fn18(param179, fn17(param179.image, local119));
      }));
    },
    handler130 = function (param181) {
      local125 || (handler128(), list122 = (Array.isArray(param181) ? param181 : []).filter(function (param183) {
        return param183 && param183.dataUrl;
      }).map(function (param185, param186) {
        return function (param189, param190) {
          var local191 = param189 && param189.anchor ? param189.anchor : {};
          return module_7.a(module_7.a({}, fn15(param189 || {})), {}, {
            id: param189 && param189.id ? param189.id : "image-".concat(Date.now(), "-").concat(param190),
            dataUrl: param189 && param189.dataUrl ? param189.dataUrl : "",
            name: param189 && param189.name ? param189.name : "图片 ".concat(param190 + 1),
            anchor: {
              row: Math.max(fn16(local191.row, 4), 0),
              column: Math.max(fn16(local191.column, 0), 0),
              rowSpan: Math.max(fn16(local191.rowSpan, 6), 1),
              columnSpan: Math.max(fn16(local191.columnSpan, 4), 1),
              freeform: Boolean(local191.freeform),
              left: fn16(local191.left, 16),
              top: fn16(local191.top, 16),
              width: Math.max(fn16(local191.width, record14.width), 80),
              height: Math.max(fn16(local191.height, record14.height), 80)
            }
          });
        }(param185, param186);
      }).map(function (param195) {
        return function (param197, param198, param199, param200, param201) {
          var local202 = document.createElement("div");
          local202.className = "report-image-overlay-item";
          local202.dataset.imageId = param198.id;
          local202.style.position = "absolute";
          local202.style.boxSizing = "border-box";
          local202.style.left = "".concat(param199.left, "px");
          local202.style.top = "".concat(param199.top, "px");
          local202.style.width = "".concat(param199.width, "px");
          local202.style.height = "".concat(param199.height, "px");
          local202.style.overflow = "hidden";
          param200 && (local202.style.background = "#fff", local202.style.border = "1px solid #bcc8d0", local202.style.boxShadow = "0 2px 8px rgba(0, 0, 0, 0.08)");
          var local203 = document.createElement("img");
          local203.src = param198.dataUrl;
          local203.alt = param198.name || "报表图片";
          local203.draggable = false;
          local203.style.display = "block";
          local203.style.width = "100%";
          local203.style.height = "100%";
          local203.style.objectFit = "contain";
          local202.appendChild(local203);
          var record204 = {
            image: param198,
            element: local202
          };
          if (param200) {
            local202.style.pointerEvents = "auto";
            var local205 = document.createElement("div");
            local205.textContent = param198.name || "图片";
            local205.style.position = "absolute";
            local205.style.zIndex = "2";
            local205.style.top = "0";
            local205.style.left = "0";
            local205.style.right = "0";
            local205.style.height = "25px";
            local205.style.padding = "0 28px 0 7px";
            local205.style.boxSizing = "border-box";
            local205.style.overflow = "hidden";
            local205.style.background = "rgba(255, 255, 255, 0.92)";
            local205.style.borderBottom = "1px solid #e6eaf0";
            local205.style.color = "#52606d";
            local205.style.fontSize = "11px";
            local205.style.lineHeight = "25px";
            local205.style.cursor = "move";
            local205.style.userSelect = "none";
            local202.appendChild(local205);
            var local206 = document.createElement("button");
            local206.type = "button";
            local206.title = "删除图片";
            local206.textContent = "×";
            local206.style.position = "absolute";
            local206.style.zIndex = "4";
            local206.style.top = "1px";
            local206.style.right = "3px";
            local206.style.width = "21px";
            local206.style.height = "21px";
            local206.style.padding = "0";
            local206.style.border = "0";
            local206.style.background = "transparent";
            local206.style.color = "#8c8c8c";
            local206.style.fontSize = "17px";
            local206.style.cursor = "pointer";
            local206.addEventListener("pointerdown", function (param219) {
              param219.preventDefault();
              param219.stopPropagation();
              param201.onRemove && param201.onRemove(record204.image);
            });
            local202.appendChild(local206);
            var local207 = document.createElement("div");
            local207.style.position = "absolute";
            local207.style.zIndex = "3";
            local207.style.right = "1px";
            local207.style.bottom = "1px";
            local207.style.width = "15px";
            local207.style.height = "15px";
            local207.style.background = "linear-gradient(135deg, transparent 48%, #1677ff 49%, #1677ff 58%, transparent 59%), linear-gradient(135deg, transparent 63%, #1677ff 64%, #1677ff 73%, transparent 74%)";
            local207.style.cursor = "nwse-resize";
            local207.style.userSelect = "none";
            local202.appendChild(local207);
            record204.interaction = {
              toolbar: local205,
              resizeHandle: local207,
              removeButton: local206
            };
          }
          return local202.addEventListener("pointerdown", function (param221) {
            param201.onSelect && param201.onSelect(record204.image);
            param200 && param221.target !== record204.interaction.removeButton && param221.target !== record204.interaction.resizeHandle && param201.beginMove(param221, record204);
          }), param200 && record204.interaction.resizeHandle.addEventListener("pointerdown", function (param223) {
            return param201.beginResize(param223, record204);
          }), param197.appendChild(local202), record204;
        }(local121, param195, fn17(param195, local119), local119.editable, {
          beginMove: function (param225, param226) {
            return handler127(param225, param226, "move");
          },
          beginResize: function (param229, param230) {
            return handler127(param229, param230, "resize");
          },
          onSelect: local119.onSelect,
          onRemove: function (param233) {
            local119.onRemove && local119.onRemove(param233);
          }
        });
      }), handler129());
    },
    handler131 = function () {
      null === local126 && (local126 = window.requestAnimationFrame(function () {
        local126 = null;
        handler129();
      }));
    };
  window.addEventListener("resize", handler131);
  param117.addEventListener("scroll", handler131, true);
  var local132 = local119.observeContainer || param117;
  return "undefined" != typeof MutationObserver && (local124 = new MutationObserver(handler129)).observe(local132, {
    childList: true,
    subtree: true
  }), handler130(local118), {
    update: handler130,
    resize: handler129,
    destroy: function () {
      local125 || (local125 = true, null !== local126 && window.cancelAnimationFrame(local126), window.removeEventListener("resize", handler131), param117.removeEventListener("scroll", handler131, true), local124 && local124.disconnect(), handler128(), local121.remove(), local120 && "static" !== local120 || (param117.style.position = local120));
    }
  };
}
var local23 = "1.0.2",
  local24 = "report";
function fn25(param235) {
  return param235 ? JSON.parse(JSON.stringify(param235)) : param235;
}
function fn26(param237) {
  if ("string" != typeof param237 || !/^[A-Za-z]{1,3}$/.test(param237)) return -1;
  for (var local238 = param237.toUpperCase(), local239 = 0, local240 = 0; local240 < local238.length; local240++) local239 = 26 * local239 + (local238.charCodeAt(local240) - 64);
  return local239 - 1;
}
function fn27(param245) {
  if ("string" != typeof param245) return null;
  var local246 = param245.trim().toUpperCase().match(/^\$?([A-Z]{1,3})\$?(\d{1,7})$/);
  if (!local246) return null;
  var local247 = fn26(local246[1]),
    local248 = Number(local246[2]) - 1;
  return local247 < 0 || !Number.isFinite(local248) || local248 < 0 ? null : {
    row: local248,
    column: local247
  };
}
function fn28(param253, param254, param255) {
  return param253 && "univer" === param253.editor && param253.workbook && param253.workbook.sheets ? fn25(param253.workbook) : function (param259, param260) {
    var local261 = Array.isArray(param260) && param260.length ? param260 : [{
        name: "dataValue",
        label: "数据值",
        type: "number"
      }],
      local262 = Math.max(local261.length, 8),
      record263 = {
        0: {
          0: {
            v: param259 || "未命名报表"
          }
        },
        1: local261.reduce(function (param269, param270, param271) {
          return param269[param271] = {
            v: param270.label || param270.name
          }, param269;
        }, {}),
        2: local261.reduce(function (param275, param276, param277) {
          return param275[param277] = {
            v: "{{".concat(param276.name, "}}")
          }, param275;
        }, {})
      };
    return {
      id: "report-".concat(Date.now()),
      name: param259 || "自定义报表",
      appVersion: local23,
      locale: "zhCN",
      styles: {},
      sheetOrder: [local24],
      sheets: module_8.a({}, local24, {
        id: local24,
        name: "报表",
        tabColor: "",
        hidden: 0,
        freeze: {
          startRow: 0,
          startColumn: 0,
          xSplit: 0,
          ySplit: 0
        },
        rowCount: 40,
        columnCount: local262,
        zoomRatio: 1,
        scrollTop: 0,
        scrollLeft: 0,
        defaultColumnWidth: 120,
        defaultRowHeight: 28,
        mergeData: [],
        cellData: record263,
        rowData: {},
        columnData: {},
        rowHeader: {
          width: 46
        },
        columnHeader: {
          height: 20
        },
        showGridlines: 1,
        rightToLeft: 0
      })
    };
  }(param254, param255);
}
function fn29(param281, param282, param283, param284) {
  if (param281 && param282 && "function" == typeof param281.getMaxColumns && "function" == typeof param281.getColumnWidth && "function" == typeof param281.setColumnWidth) {
    var local285 = param282.clientWidth,
      local286 = function (param307, param308) {
        var local309 = param307 && Array.isArray(param307.sheetOrder) && param307.sheetOrder.length ? param307.sheetOrder[0] : param307 && param307.sheets ? Object.keys(param307.sheets)[0] : null,
          local310 = local309 && param307.sheets ? param307.sheets[local309] : null;
        if (!local310) return param308;
        var local311 = -1;
        return Object.keys(local310.cellData || {}).forEach(function (param317) {
          Object.keys(local310.cellData[param317] || {}).forEach(function (param319) {
            local311 = Math.max(local311, Number(param319));
          });
        }), (local310.mergeData || []).forEach(function (param321) {
          local311 = Math.max(local311, Number(param321.endColumn));
        }), Object.keys(local310.columnData || {}).forEach(function (param323) {
          local311 = Math.max(local311, Number(param323));
        }), local311 >= 0 ? local311 + 1 : param308;
      }(param283, 0),
      local287 = Math.max(Number(param284) || 0, local286),
      local288 = Math.min(param281.getMaxColumns(), local287 > 0 ? local287 : param281.getMaxColumns());
    if (local285 && local288) {
      var local289 = Array.from({
          length: local288
        }, function (param325, param326) {
          var local327 = Number(param281.getColumnWidth(param326));
          return Number.isFinite(local327) && local327 > 0 ? local327 : 120;
        }),
        local290 = local289.reduce(function (param331, param332) {
          return param331 + param332;
        }, 0),
        local291 = Math.max(local285 - 52, 0);
      if (local290 && local291) {
        var local292 = local291 / local290,
          local293 = local292 < 1 ? 56 : 72;
        local289.forEach(function (param335, param336) {
          var local337 = Math.min(600, Math.max(local293, Math.round(param335 * local292)));
          Math.abs(local337 - param335) > 1 && param281.setColumnWidth(param336, local337);
        });
      }
    }
  }
}
function fn30(param341, param342, param343, param344) {
  if (!param341 || "function" != typeof param341[param342]) return false;
  try {
    return param341[param342](param343), true;
  } catch (local349) {
    return Array.isArray(param344) && param344.push("".concat(param342, ": ").concat(local349 && local349.message ? local349.message : local349)), false;
  }
}
function fn31(param351) {
  return param351 && "function" == typeof param351.querySelectorAll && Array.from(param351.querySelectorAll("canvas")).filter(function (param353) {
    return param353 && param353.parentElement;
  }).sort(function (param355, param356) {
    var local357 = (param355.clientWidth || 0) * (param355.clientHeight || 0);
    return (param356.clientWidth || 0) * (param356.clientHeight || 0) - local357;
  })[0] || null;
}
function fn32(param361, param362) {
  if (!param361 || !param362 || "function" != typeof param361.getBoundingClientRect || "function" != typeof param362.getBoundingClientRect) return {
    left: 0,
    top: 0
  };
  var local363 = param361.getBoundingClientRect(),
    local364 = param362.getBoundingClientRect();
  return {
    left: local364.left - local363.left,
    top: local364.top - local363.top
  };
}
function fn33(param369, param370, param371, param372) {
  if (!param369 || "function" != typeof param369[param370]) return param372;
  try {
    var local373 = Number(param369[param370](param371));
    return Number.isFinite(local373) && local373 > 0 ? local373 : param372;
  } catch (local379) {
    return param372;
  }
}
function fn34(param381) {
  if (!param381 || "function" != typeof param381.getScrollState) return {
    x: 0,
    y: 0
  };
  try {
    var local382 = param381.getScrollState() || {};
    return {
      x: Number(local382.offsetX) || 0,
      y: Number(local382.offsetY) || 0
    };
  } catch (local385) {
    return {
      x: 0,
      y: 0
    };
  }
}
function fn35(param387, param388, param389, param390, param391, param392) {
  var local393 = param387 && param387.anchor ? param387.anchor : {},
    local394 = Math.max(Number(local393.row) || 0, 0),
    local395 = Math.max(Number(local393.column) || 0, 0),
    local396 = Math.max(Number(local393.rowSpan) || 10, 1),
    local397 = Math.max(Number(local393.columnSpan) || 5, 1),
    handler398 = function (param427) {
      return fn33(param388, "getColumnWidth", param427, 120);
    },
    handler399 = function (param429) {
      return fn33(param388, "getRowHeight", param429, 28);
    },
    local400 = Array.from({
      length: local395
    }, function (param431, param432) {
      return handler398(param432);
    }).reduce(function (param435, param436) {
      return param435 + param436;
    }, 0),
    local401 = Array.from({
      length: local394
    }, function (param439, param440) {
      return handler399(param440);
    }).reduce(function (param443, param444) {
      return param443 + param444;
    }, 0),
    local402 = Array.from({
      length: local397
    }, function (param447, param448) {
      return handler398(local395 + param448);
    }).reduce(function (param451, param452) {
      return param451 + param452;
    }, 0),
    local403 = Array.from({
      length: local396
    }, function (param455, param456) {
      return handler399(local394 + param456);
    }).reduce(function (param459, param460) {
      return param459 + param460;
    }, 0),
    local404 = fn32(param390 || param389, param391 || fn31(param389)),
    local405 = fn34(param388),
    local406 = function (param463) {
      var local464 = param463 && Array.isArray(param463.sheetOrder) && param463.sheetOrder.length ? param463.sheetOrder[0] : param463 && param463.sheets ? Object.keys(param463.sheets)[0] : null,
        local465 = local464 && param463 && param463.sheets ? param463.sheets[local464] : null;
      return {
        rowHeaderWidth: Math.max(Number(local465 && local465.rowHeader && local465.rowHeader.width) || 46, 0),
        columnHeaderHeight: Math.max(Number(local465 && local465.columnHeader && local465.columnHeader.height) || 20, 0)
      };
    }(param392);
  return {
    left: local400 - local405.x + local404.left + local406.rowHeaderWidth,
    top: local401 - local405.y + local404.top + local406.columnHeaderHeight,
    width: Math.max(local402, Number(local393.width) || 160),
    height: Math.max(local403, Number(local393.height) || 120)
  };
}
function fn36(param469, param470, param471, param472, param473, param474) {
  return fn35(param469, param470, param471, param472, param473, param474);
}
function fn37(param481) {
  if (!param481) return null;
  var local482 = "function" == typeof param481.getActiveRange ? param481.getActiveRange() : null,
    local483 = local482 && "function" == typeof local482.getRange ? local482.getRange() : null;
  if (local483 && Number.isFinite(Number(local483.startRow)) && Number.isFinite(Number(local483.startColumn))) return local483;
  var local484 = "function" == typeof param481.getActiveCell ? param481.getActiveCell() : null,
    local485 = local484 && "function" == typeof local484.getRange ? local484.getRange() : null;
  return local485 && Number.isFinite(Number(local485.startRow)) && Number.isFinite(Number(local485.startColumn)) ? local485 : null;
}
function fn38(param491, param492, param493) {
  if (param492 && "function" == typeof param492.createWorkbook) return param492.createWorkbook(param493);
  if (param492 && "function" == typeof param492.createUniverSheet) return param492.createUniverSheet(param493);
  if (param491 && "function" == typeof param491.createUniverSheet) {
    if (param491.createUniverSheet(param493), param492 && "function" == typeof param492.getWorkbook) return param492.getWorkbook(param493.id);
    if (param492 && "function" == typeof param492.getUniverSheet) return param492.getUniverSheet(param493.id);
  }
  throw new Error("Univer Sheets facade is not available. Check the Univer facade aliases.");
}
function fn39(param497, param498) {
  var local499 = module_9.a({
      locale: "zhCN",
      presets: [module_10.a({
        container: param497,
        header: !param498,
        toolbar: !param498,
        footer: !param498,
        formulaBar: !param498,
        formula: {
          initialFormulaComputing: 0
        }
      })]
    }),
    local500 = local499.univer,
    local501 = local499.univerAPI;
  return local501.loadLocales("zhCN", module_11.a), local501.setLocale("zhCN"), {
    univer: local500,
    univerAPI: local501
  };
}
function fn40(param507) {
  return "function" == typeof param507 ? param507 : function (param509, param510) {};
}
function fn41(param513, param514) {
  return fn42.apply(this, arguments);
}
function fn42() {
  return fn42 = module_6.a(module_4.a().mark(function fn519(param517, param518) {
    var local520,
      local521 = arguments;
    return module_4.a().wrap(function (param527) {
      for (;;) switch (param527.prev = param527.next) {
        case 0:
          if (local520 = local521.length > 2 && void 0 !== local521[2] ? local521[2] : function () {}, param517 && "function" == typeof param517.executeCommand && param518 && "function" == typeof param518.getId) {
            param527.next = 3;
            break;
          }
          return param527.abrupt("return");
        case 3:
          return param527.prev = 3, param527.next = 6, param517.executeCommand("sheet.operation.set-cell-edit-visible", {
            visible: false,
            unitId: param518.getId()
          });
        case 6:
          param527.next = 11;
          break;
        case 8:
          param527.prev = 8;
          param527.t0 = param527.catch(3);
          local520("[Univer] failed to commit the active cell edit:", param527.t0);
        case 11:
        case "end":
          return param527.stop();
      }
    }, fn519, null, [[3, 8]]);
  })), fn42.apply(this, arguments);
}
function fn43(param529) {
  return fn44.apply(this, arguments);
}
function fn44() {
  return fn44 = module_6.a(module_4.a().mark(function fn532(param531) {
    var local533,
      local534,
      local535 = arguments;
    return module_4.a().wrap(function (param541) {
      for (;;) switch (param541.prev = param541.next) {
        case 0:
          if (local533 = local535.length > 1 && void 0 !== local535[1] ? local535[1] : function () {}, (local534 = param531 && "function" == typeof param531.getFormula ? param531.getFormula() : null) && "function" == typeof local534.executeCalculation) {
            param541.next = 4;
            break;
          }
          return param541.abrupt("return");
        case 4:
          if (local534.executeCalculation(), "function" != typeof local534.onCalculationResultApplied) {
            param541.next = 14;
            break;
          }
          return param541.prev = 6, param541.next = 9, local534.onCalculationResultApplied(1500);
        case 9:
          param541.next = 14;
          break;
        case 11:
          param541.prev = 11;
          param541.t0 = param541.catch(6);
          local533("[Univer] formula calculation did not finish before snapshot:", param541.t0);
        case 14:
        case "end":
          return param541.stop();
      }
    }, fn532, null, [[6, 11]]);
  })), fn44.apply(this, arguments);
}
function fn45(param543, param544) {
  var local545 = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {},
    local546 = fn40(local545.onWarn),
    local547 = Array.isArray(local545.fields) ? local545.fields : [],
    local548 = Array.isArray(local545.previewRows) ? local545.previewRows : [],
    local549 = fn28(param544, local545.title, local547),
    local550 = function (param597, param598) {
      return param597 && "univer" === param597.editor && param597.bindings && Array.isArray(param597.bindings.fields) ? fn25(param597.bindings) : {
        detailRow: 2,
        fields: (param598 || []).map(function (param601, param602) {
          return {
            field: param601.name,
            label: param601.label || param601.name,
            column: param602
          };
        })
      };
    }(param544, local547),
    local551 = 0,
    local552 = !(param544 && "univer" === param544.editor && param544.workbook),
    local553 = fn39(param543, false),
    local554 = local553.univer,
    local555 = local553.univerAPI,
    local556 = fn38(local554, local555, local549);
  local552 && function (param605, param606) {
    var local607 = param605.getActiveSheet();
    if (local607) {
      var local608 = Array.isArray(param606) && param606.length ? param606 : [],
        local609 = Math.max(local608.length - 1, 0);
      local607.getRange(0, 0, 1, local609 + 1).merge();
      local607.getRange(0, 0).setFontSize(16).setFontWeight("bold").setHorizontalAlignment("center");
      local607.getRange(1, 0, 1, local609 + 1).setFontWeight("bold").setBackgroundColor("#eaf3fb");
      local607.getRange(0, 0, 3, local609 + 1).setWrapStrategy("wrap");
      local609 >= 0 && local607.setColumnWidths(0, local609 + 1, 150);
      local607.setRowHeight(0, 34);
      local607.setRowHeight(1, 30);
      local607.setRowHeight(2, 30);
    }
  }(local556, local547);
  module_21.b(local556, local550);
  var local557 = local556.getActiveSheet(),
    local558 = (fn31(param543), local545.overlayContainer || param543),
    local559 = Array.isArray(param544 && param544.charts) ? fn25(param544.charts) : [],
    local560 = Array.isArray(param544 && param544.images) ? fn25(param544.images) : [],
    handler561 = function () {
      return local556.getActiveSheet() || local557;
    },
    handler562 = function () {
      var local615 = handler561();
      return local615 && "function" == typeof local615.getSheetId ? local615.getSheetId() : "";
    },
    handler563 = function (param617) {
      return param617.filter(function (param619) {
        return !param619.sheetId || param619.sheetId === handler562();
      });
    },
    handler564 = function (param621) {
      return fn36({
        anchor: param621
      }, handler561(), param543, local558, fn31(param543), local549);
    },
    local565 = module_13.b(local558, handler563(local559), local548, {
      fields: local547,
      observeContainer: param543,
      editable: true,
      onSelect: local545.onChartSelect,
      onChange: function (param623) {
        var local624 = local559.findIndex(function (param627) {
          return param627 && param627.id === param623.id;
        });
        return local624 >= 0 && (local559[local624] = fn25(param623)), "function" == typeof local545.onChartsChange && local545.onChartsChange(fn25(local559)), param623;
      },
      onRemove: function (param629) {
        var local630 = local559.findIndex(function (param633) {
          return param633 && param633.id === param629.id;
        });
        local630 >= 0 && local559.splice(local630, 1);
        local565.update(handler563(local559), local548, local547);
        local565.clearSelection();
        "function" == typeof local545.onChartsChange && local545.onChartsChange(fn25(local559));
        "function" == typeof local545.onChartSelect && local545.onChartSelect(null);
      },
      getAnchorRect: handler564
    }),
    local566 = fn19(local558, handler563(local560), {
      fields: local547,
      observeContainer: param543,
      editable: true,
      getAnchorRect: handler564,
      onChange: function (param635) {
        var local636 = local560.findIndex(function (param639) {
          return param639 && param639.id === param635.id;
        });
        return local636 >= 0 && (local560[local636] = fn25(param635)), "function" == typeof local545.onImagesChange && local545.onImagesChange(fn25(local560)), param635;
      },
      onRemove: function (param641) {
        var local642 = local560.findIndex(function (param645) {
          return param645 && param645.id === param641.id;
        });
        local642 >= 0 && local560.splice(local642, 1);
        local566.update(handler563(local560));
        "function" == typeof local545.onImagesChange && local545.onImagesChange(fn25(local560));
      }
    });
  local557 && local557.getRange(local550.detailRow, 0).activate();
  var local567 = handler562(),
    local568 = "undefined" == typeof MutationObserver ? null : new MutationObserver(function () {
      var local647 = handler562();
      local647 !== local567 && (local567 = local647, local565.update(handler563(local559), local548, local547), local566.update(handler563(local560)), fn29(handler561(), param543, local549, local551));
    });
  local568 && local568.observe(param543, {
    childList: true,
    subtree: true
  });
  var handler569 = function () {
    return fn29(handler561(), param543, local549, local551);
  };
  return handler569(), "undefined" != typeof window && (window.addEventListener("resize", handler569), "function" == typeof window.requestAnimationFrame && window.requestAnimationFrame(handler569)), {
    layoutVersion: 2,
    insertField: function (param649) {
      var local650 = local556.getActiveSheet();
      if (local650) {
        var local651 = local650.getSelection(),
          local652 = local651 && local651.getCurrentCell(),
          local653 = local652 && Number.isInteger(local652.actualRow) ? local652.actualRow : local550.detailRow,
          local654 = Math.max(local653, local550.detailRow),
          local655 = local652 && Number.isInteger(local652.actualColumn) ? local652.actualColumn : 0;
        local650.getRange(local654, local655).setValue("{{".concat(param649.name, "}}")).activate();
        local550.fields.some(function (param663) {
          return param663.field === param649.name;
        }) || local550.fields.push({
          field: param649.name,
          label: param649.label || param649.name,
          column: local655
        });
        module_21.b(local556, local550);
      }
    },
    insertFormula: function (param665) {
      var local666 = local556.getActiveSheet();
      if (local666 && param665) {
        var local667 = local666.getSelection(),
          local668 = local667 && local667.getCurrentCell(),
          local669 = local668 && Number.isInteger(local668.actualRow) ? local668.actualRow : local550.detailRow,
          local670 = local668 && Number.isInteger(local668.actualColumn) ? local668.actualColumn : 0,
          local671 = local666.getRange(local669, local670);
        "function" == typeof local671.setFormula ? local671.setFormula(param665) : local671.setValue(param665);
        local671.activate();
      }
    },
    applyLayout: function () {
      var local679 = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {},
        local680 = local556.getActiveSheet();
      if (!local680) return {
        cells: 0,
        merges: 0,
        fields: 0,
        error: "工作表未就绪"
      };
      var local681 = null;
      try {
        local681 = module_22.a(local679);
      } catch (local703) {
        return {
          cells: 0,
          merges: 0,
          fields: 0,
          error: "buildLayoutCells: ".concat(local703 && local703.message ? local703.message : local703)
        };
      }
      try {
        var local682 = "function" == typeof local680.getMaxColumns ? Number(local680.getMaxColumns()) : 0,
          local683 = (Number(local681.lastColumn) || 0) + 1;
        local682 > 0 && local683 > local682 && "function" == typeof local680.setColumnCount && local680.setColumnCount(local683);
        var local684 = "function" == typeof local680.getMaxRows ? Number(local680.getMaxRows()) : 0,
          local685 = Object.keys(local681.cellData || {}).reduce(function (param705, param706) {
            return Math.max(param705, Number(param706) || 0);
          }, 0) + 1;
        local684 > 0 && local685 > local684 && "function" == typeof local680.setRowCount && local680.setRowCount(local685);
      } catch (local709) {}
      !function (param711) {
        if (param711 && "function" == typeof param711.getRange) {
          var local712 = 300,
            local713 = 40;
          try {
            if ("function" == typeof param711.getMaxRows) {
              var local714 = Number(param711.getMaxRows());
              Number.isFinite(local714) && local714 > 0 && (local712 = Math.min(local714, 400));
            }
            if ("function" == typeof param711.getMaxColumns) {
              var local715 = Number(param711.getMaxColumns());
              Number.isFinite(local715) && local715 > 0 && (local713 = Math.min(local715, 40));
            }
          } catch (local735) {}
          var local716 = null;
          try {
            local716 = param711.getRange(0, 0, local712, local713);
          } catch (local737) {
            local716 = null;
          }
          var local717 = false;
          try {
            local716 && "function" == typeof local716.clearContent && (local716.clearContent(), local717 = true);
          } catch (local739) {}
          try {
            local716 && "function" == typeof local716.clear && (local716.clear(), local717 = true);
          } catch (local741) {}
          if (!local717) try {
            for (var local718 = Math.min(local712, 120), local719 = Math.min(local713, 30), local720 = 0; local720 < local718; local720++) for (var local721 = 0; local721 < local719; local721++) {
              var local722 = param711.getRange(local720, local721);
              local722 && "function" == typeof local722.setValue && local722.setValue("");
            }
          } catch (local743) {}
        }
      }(local680);
      var list686 = [],
        local687 = "",
        local688 = 0;
      Object.keys(local681.cellData || {}).forEach(function (param745) {
        var local746 = Number(param745);
        Object.keys(local681.cellData[param745] || {}).forEach(function (param749) {
          var local750 = local681.cellData[param745][param749];
          if (local750) {
            var local751 = null;
            try {
              local751 = local680.getRange(local746, Number(param749));
            } catch (local761) {
              return void (local687 || (local687 = "getRange(".concat(local746, ",").concat(param749, "): ").concat(local761 && local761.message ? local761.message : local761)));
            }
            if (local751) {
              try {
                if ("string" == typeof local750.f && local750.f) "function" == typeof local751.setFormula ? local751.setFormula(local750.f) : local751.setValue(local750.f);else {
                  if (void 0 === local750.v || null === local750.v || "" === local750.v) return;
                  local751.setValue(String(local750.v));
                }
                local688++;
              } catch (local763) {
                return void (local687 || (local687 = "setValue(".concat(local746, ",").concat(param749, "): ").concat(local763 && local763.message ? local763.message : local763)));
              }
              local750.bold && fn30(local751, "setFontWeight", "bold", list686);
              void 0 !== local750.fontSize && fn30(local751, "setFontSize", Number(local750.fontSize), list686);
              local750.fontColor && (fn30(local751, "setFontColor", local750.fontColor, list686) || fn30(local751, "setForegroundColor", local750.fontColor, list686));
              var local752 = local750.backgroundColor || (local750.header ? "#EAF3FB" : "");
              local752 && fn30(local751, "setBackgroundColor", local752, list686);
              local750.italic && fn30(local751, "setFontStyle", "italic", list686);
              var local753 = void 0 !== local750.align ? local750.align === 2 ? "center" : local750.align === 3 ? "right" : "left" : local750.header ? "center" : "";
              local753 && fn30(local751, "setHorizontalAlignment", local753, list686);
              var local754 = local750.numberFormat || (local750.numeric ? "0.00" : "");
              local754 && (fn30(local751, "setNumberFormat", local754, list686) || fn30(local751, "setNumberFormatString", local754, list686));
            }
          }
        });
      });
      var local689 = 0;
      if ((local681.mergeData || []).forEach(function (param765) {
        try {
          var local766 = local680.getRange(param765.startRow, param765.startColumn, param765.endRow - param765.startRow + 1, param765.endColumn - param765.startColumn + 1);
          if (local766 && "function" == typeof local766.merge) {
            try {
              local766.merge({
                isForceMerge: true
              });
            } catch (local769) {
              local766.merge();
            }
            local689++;
          }
        } catch (local771) {}
      }), local681.borderInfo && "function" == typeof local680.getRange) try {
        var local690 = local680.getRange(local681.borderInfo.startRow, local681.borderInfo.startColumn, local681.borderInfo.endRow - local681.borderInfo.startRow + 1, local681.borderInfo.endColumn - local681.borderInfo.startColumn + 1);
        local690 && "function" == typeof local690.setBorder && local690.setBorder("thin", "solid", "#d9d9d9");
      } catch (local773) {}
      (local681.columnWidths || []).forEach(function (param775, param776) {
        if ("function" == typeof local680.setColumnWidth) try {
          local680.setColumnWidth(param776, Math.min(Math.max(Math.round(Number(param775) || 100), 40), 600));
        } catch (local779) {}
      });
      local551 = Number(local681.lastColumn) + 1;
      try {
        fn29(local680, param543, local549, local551);
      } catch (local781) {}
      local550.detailRow = local681.detailRow;
      local550.fields = (local681.fields || []).map(function (param783) {
        return module_7.a({}, param783);
      });
      try {
        module_21.b(local556, local550);
      } catch (local785) {}
      return {
        cells: local688,
        merges: local689,
        fields: local550.fields.length,
        layout: local681.layout,
        detailRow: local681.detailRow,
        error: local687 || (local688 ? "" : list686[0] || "")
      };
    },
    applyAICells: function () {
      var local787 = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {},
        local788 = local556.getActiveSheet();
      if (!local788) return {
        cells: 0,
        fields: 0
      };
      var local789 = Array.isArray(local787.cells) ? local787.cells : [],
        local790 = 0,
        local791 = 0;
      local789.forEach(function (param799) {
        if (param799 && "object" === module_5.a(param799)) {
          var local800 = fn27(param799.cell);
          if (local800) {
            var local801 = local788.getRange(local800.row, local800.column);
            if (local801) {
              var local802 = "string" == typeof param799.formula ? param799.formula.trim() : "";
              if (local802) "function" == typeof local801.setFormula ? local801.setFormula(local802) : local801.setValue(local802);else {
                if (void 0 === param799.value || null === param799.value) return;
                var local803 = String(param799.value);
                local801.setValue(local803);
                (local803.match(/\{\{[^{}]+\}\}/g) || []).forEach(function (param809) {
                  var local810 = param809.replace(/[{}]/g, "").trim(),
                    local811 = local547.find(function (param815) {
                      return param815 && param815.name === local810;
                    });
                  local811 && !local550.fields.some(function (param817) {
                    return param817.field === local810;
                  }) && (local550.fields.push({
                    field: local810,
                    label: local811.label || local810,
                    column: local800.column
                  }), local791++);
                });
              }
              local790++;
            }
          }
        }
      });
      var local792 = local787.columnWidths && "object" === module_5.a(local787.columnWidths) ? local787.columnWidths : {};
      return Object.keys(local792).forEach(function (param819) {
        var local820 = fn26(param819),
          local821 = Number(local792[param819]);
        local820 < 0 || !Number.isFinite(local821) || "function" == typeof local788.setColumnWidth && local788.setColumnWidth(local820, Math.min(Math.max(Math.round(local821), 40), 600));
      }), (Array.isArray(local787.merges) ? local787.merges : []).forEach(function (param825) {
        var local826 = function (param831) {
          if ("string" != typeof param831 || -1 === param831.indexOf(":")) return null;
          var local832 = param831.split(":");
          if (local832.length !== 2) return null;
          var local833 = fn27(local832[0]),
            local834 = fn27(local832[1]);
          return local833 && local834 ? {
            startRow: Math.min(local833.row, local834.row),
            startColumn: Math.min(local833.column, local834.column),
            endRow: Math.max(local833.row, local834.row),
            endColumn: Math.max(local833.column, local834.column)
          } : null;
        }(param825);
        if (local826) {
          var local827 = local788.getRange(local826.startRow, local826.startColumn, local826.endRow - local826.startRow + 1, local826.endColumn - local826.startColumn + 1);
          if (local827 && "function" == typeof local827.merge) try {
            local827.merge();
          } catch (local839) {}
        }
      }), (local790 > 0 || local791 > 0) && module_21.b(local556, local550), {
        cells: local790,
        fields: local791
      };
    },
    freezeRows: function () {
      var local841 = local556.getActiveSheet(),
        local842 = fn37(local841);
      return !(!local841 || !local842 || "function" != typeof local841.setFrozenRows) && (local841.setFrozenRows(Math.max(Number(local842.endRow) + 1, 1)), true);
    },
    freezeColumns: function () {
      var local845 = local556.getActiveSheet(),
        local846 = fn37(local845);
      return !(!local845 || !local846 || "function" != typeof local845.setFrozenColumns) && (local845.setFrozenColumns(Math.max(Number(local846.endColumn) + 1, 1)), true);
    },
    cancelFreeze: function () {
      var local849 = local556.getActiveSheet();
      return !(!local849 || "function" != typeof local849.cancelFreeze) && (local849.cancelFreeze(), true);
    },
    insertChart: function () {
      var local851 = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {},
        local852 = local556.getActiveSheet(),
        local853 = fn37(local852),
        record854 = {
          row: local853 && Number.isFinite(Number(local853.startRow)) ? local853.startRow : 4,
          column: local853 && Number.isFinite(Number(local853.startColumn)) ? local853.startColumn : 0,
          rowSpan: Math.max(local853 ? Number(local853.endRow) - Number(local853.startRow) + 1 : 10, 8),
          columnSpan: Math.max(local853 ? Number(local853.endColumn) - Number(local853.startColumn) + 1 : 5, 5)
        },
        local855 = module_7.a(module_7.a({}, record854), local851.anchor || {}),
        local856 = fn36({
          anchor: local855
        }, local852, param543, local558, fn31(param543), local549),
        record857 = {
          id: local851.id || "chart-".concat(Date.now(), "-").concat(local559.length),
          sheetId: local852 && "function" == typeof local852.getSheetId ? local852.getSheetId() : "",
          type: local851.type || "line",
          title: local851.title || "报表图表",
          categoryField: local851.categoryField || "recordTime",
          valueFields: Array.isArray(local851.valueFields) ? local851.valueFields : [],
          anchor: module_7.a(module_7.a({}, local855), {}, {
            freeform: true,
            left: local856.left,
            top: local856.top,
            width: local856.width,
            height: local856.height
          })
        };
      return local559.push(record857), local565.update(handler563(local559), local548, local547), "function" == typeof local545.onChartsChange && local545.onChartsChange(fn25(local559)), fn25(record857);
    },
    updateChart: function (param865) {
      var local866 = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {},
        local867 = local559.findIndex(function (param871) {
          return param871 && param871.id === param865;
        });
      return local867 < 0 ? null : (local559[local867] = module_7.a(module_7.a(module_7.a({}, local559[local867]), fn25(local866)), {}, {
        id: param865,
        anchor: module_7.a(module_7.a({}, local559[local867].anchor), local866.anchor || {})
      }), local565.update(handler563(local559), local548, local547), local565.select(param865), "function" == typeof local545.onChartsChange && local545.onChartsChange(fn25(local559)), fn25(local559[local867]));
    },
    getCharts: function () {
      return fn25(local559);
    },
    insertImage: function (param873) {
      var local874 = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : "图片";
      if (!param873) return null;
      var local875 = local556.getActiveSheet(),
        local876 = fn37(local875),
        record877 = {
          row: local876 && Number.isFinite(Number(local876.startRow)) ? local876.startRow : 4,
          column: local876 && Number.isFinite(Number(local876.startColumn)) ? local876.startColumn : 0,
          rowSpan: 6,
          columnSpan: 4
        },
        local878 = fn36({
          anchor: record877
        }, local875, param543, local558, fn31(param543), local549),
        handler879 = function (param889, param890) {
          var record891 = {
            id: "image-".concat(Date.now(), "-").concat(local560.length),
            name: local874,
            dataUrl: param873,
            sheetId: local875 && "function" == typeof local875.getSheetId ? local875.getSheetId() : (local549.sheetOrder || [])[0],
            anchor: module_7.a(module_7.a({}, record877), {}, {
              freeform: true,
              left: local878.left,
              top: local878.top,
              width: param889,
              height: param890
            })
          };
          return local560.push(record891), local566.update(handler563(local560)), "function" == typeof local545.onImagesChange && local545.onImagesChange(fn25(local560)), fn25(record891);
        },
        instance880 = new window.Image();
      return instance880.onload = function () {
        var local895 = Number(instance880.naturalWidth) || 0,
          local896 = Number(instance880.naturalHeight) || 0,
          local897 = Math.max(local878.width, 80),
          local898 = local895 > 0 && local896 > 0 ? Math.max(Math.round(local897 * local896 / local895), 80) : Math.max(local878.height, 80);
        handler879(local897, local898);
      }, instance880.onerror = function () {
        return handler879(Math.max(local878.width, 80), Math.max(local878.height, 80));
      }, instance880.src = param873, null;
    },
    selectChart: function (param903) {
      local565.select(param903);
    },
    clearChartSelection: function () {
      local565.clearSelection();
    },
    setFields: function (param905) {
      local547 = Array.isArray(param905) ? param905 : [];
      module_21.b(local556, local550);
      local565.update(handler563(local559), local548, local547);
      local566.resize();
    },
    updatePreviewRows: function (param907) {
      local548 = Array.isArray(param907) ? param907 : [];
      local565.update(handler563(local559), local548, local547);
    },
    save: function () {
      var local909 = arguments;
      return module_6.a(module_4.a().mark(function fn911() {
        var local912, local913, local914;
        return module_4.a().wrap(function (param919) {
          for (;;) switch (param919.prev = param919.next) {
            case 0:
              return local912 = local909.length > 0 && void 0 !== local909[0] ? local909[0] : {}, param919.next = 3, fn41(local555, local556, local546);
            case 3:
              return param919.next = 5, fn43(local555, local546);
            case 5:
              return local913 = local556.save(), local912.title && (local913.name = local912.title), module_21.a(local913, local550), module_12.c(local913, module_12.a(local548, local550.detailRow, {
                identityFields: [(local912.datasetOptions || {}).externalDataColumn]
              })), local914 = module_20.j(local913, param544, module_7.a(module_7.a({}, local550), {}, {
                dataset: local912.dataset || local550.dataset,
                fields: local550.fields
              })), param919.abrupt("return", {
                version: 3,
                editor: "univer",
                dataset: local912.dataset || param544.dataset || "history",
                datasetOptions: local912.datasetOptions || param544.datasetOptions || {
                  range: "last24h"
                },
                parameters: local912.parameters || param544.parameters || [],
                print: local912.print || param544.print || {},
                runtime: local912.runtime || param544.runtime || {},
                bindings: local914,
                charts: fn25(local559),
                images: fn25(local560),
                workbook: local913
              });
            case 11:
            case "end":
              return param919.stop();
          }
        }, fn911);
      }))();
    },
    destroy: function () {
      "undefined" != typeof window && window.removeEventListener("resize", handler569);
      local568 && local568.disconnect();
      local565.destroy();
      local566.destroy();
      var local921 = local556.getId();
      local921 && local555.disposeUnit(local921);
      local554.dispose();
    },
    getWorkbook: function () {
      return local556;
    },
    getColumnName: function (param923) {
      return function (param925) {
        for (var local926 = "", local927 = param925 + 1; local927 > 0;) {
          var local928 = (local927 - 1) % 26;
          local926 = String.fromCharCode(65 + local928) + local926;
          local927 = Math.floor((local927 - 1) / 26);
        }
        return local926;
      }(param923);
    }
  };
}
function fn46(param933, param934, param935) {
  return fn47.apply(this, arguments);
}
function fn47() {
  return fn47 = module_6.a(module_4.a().mark(function fn942(param939, param940, param941) {
    var local943,
      local944,
      local945,
      local946,
      local947,
      local948,
      local949,
      local950,
      local951,
      local952,
      local953,
      local954,
      local955,
      local956,
      local957,
      local958,
      local959,
      local960,
      local961,
      local962,
      local963,
      local964,
      local965,
      local966,
      local967,
      local968,
      local969,
      local970,
      local971 = arguments;
    return module_4.a().wrap(function (param1005) {
      for (;;) switch (param1005.prev = param1005.next) {
        case 0:
          if (local943 = local971.length > 3 && void 0 !== local971[3] ? local971[3] : {}, local944 = module_20.c(param940, param941)) {
            param1005.next = 4;
            break;
          }
          throw new Error("Univer workbook snapshot is empty.");
        case 4:
          return local945 = Boolean(local943.editable), local946 = fn40(local943.onWarn), local947 = fn39(param939, !local945), local948 = local947.univer, local949 = local947.univerAPI, local950 = null, local951 = null, local952 = null, local953 = null, param1005.prev = 11, local950 = fn38(local948, local949, local944), local954 = module_20.f(param940, param941), local955 = local950.getActiveSheet(), local956 = local943.overlayContainer || param939, local957 = function (param1007) {
            var local1008 = module_20.e(param940, param1007, param941, local944);
            if (!local1008) return param1007;
            var local1009 = local944.sheets[local1008.sheetId];
            return module_7.a(module_7.a({}, param1007), {}, {
              sheetId: local1008.sheetId,
              anchor: module_7.a(module_7.a({}, param1007.anchor), {}, {
                freeform: true,
                left: local1008.left + Number(local1009.rowHeader && local1009.rowHeader.width || 46),
                top: local1008.top + Number(local1009.columnHeader && local1009.columnHeader.height || 20),
                row: local1008.row,
                column: local1008.column,
                width: local1008.width,
                height: local1008.height
              })
            });
          }, local958 = (Array.isArray(param940.charts) ? fn25(param940.charts) : []).map(local957), local959 = (Array.isArray(param940.images) ? fn25(param940.images) : []).map(local957), local960 = function () {
            return local950.getActiveSheet() || local955;
          }, local961 = function () {
            var local1013 = local960();
            return local1013 && "function" == typeof local1013.getSheetId ? local1013.getSheetId() : "";
          }, local962 = function (param1015) {
            return param1015.filter(function (param1017) {
              return !param1017.sheetId || param1017.sheetId === local961();
            });
          }, local963 = function (param1019) {
            return fn36({
              anchor: param1019
            }, local960(), param939, local956, fn31(param939), local944);
          }, local964 = function (param1021) {
            var local1022 = fn34(local960()),
              local1023 = fn32(local956, fn31(param939));
            return {
              left: param1021.left - local1022.x + local1023.left,
              top: param1021.top - local1022.y + local1023.top,
              width: param1021.width,
              height: param1021.height
            };
          }, local951 = module_13.b(local956, local962(local958), param941, {
            fields: param940.bindings && param940.bindings.fields || [],
            observeContainer: param939,
            getAnchorRect: local963,
            getFreeformRect: local964
          }), local952 = fn19(local956, local962(local959), {
            observeContainer: param939,
            getAnchorRect: local963,
            getFreeformRect: local964
          }), local965 = local961(), (local953 = "undefined" == typeof MutationObserver ? null : new MutationObserver(function () {
            var local1027 = local961();
            local1027 !== local965 && (local965 = local1027, local951.update(local962(local958), param941, param940.bindings && param940.bindings.fields || []), local952.update(local962(local959)));
          })) && local953.observe(param939, {
            childList: true,
            subtree: true
          }), local954.length && local954.forEach(function (param1029) {
            var local1030 = "function" == typeof local950.getSheetBySheetId ? local950.getSheetBySheetId(param1029.sheetId) : local955;
            local1030 && local1030.getRange(param1029.row, param1029.column).setValue(param1029.cellData);
          }), param1005.next = 32, fn41(local949, local950, local946);
        case 32:
          return param1005.next = 34, fn43(local949, local946);
        case 34:
          if ("function" == typeof local950.setEditable && local950.setEditable(local945), !(local966 = "function" == typeof local950.getWorkbookPermission ? local950.getWorkbookPermission() : null) || !local945 || "function" != typeof local966.setEditable) {
            param1005.next = 47;
            break;
          }
          return param1005.prev = 37, param1005.next = 40, local966.setEditable();
        case 40:
          param1005.next = 45;
          break;
        case 42:
          param1005.prev = 42;
          param1005.t0 = param1005.catch(37);
          local946("[Univer] failed to enable runtime layout editing:", param1005.t0);
        case 45:
          param1005.next = 56;
          break;
        case 47:
          if (!local966 || "function" != typeof local966.setReadOnly) {
            param1005.next = 56;
            break;
          }
          return param1005.prev = 48, param1005.next = 51, local966.setReadOnly();
        case 51:
          param1005.next = 56;
          break;
        case 53:
          param1005.prev = 53;
          param1005.t1 = param1005.catch(48);
          local946("[Univer] failed to apply viewer permission:", param1005.t1);
        case 56:
          return local967 = false, local968 = null, local969 = function () {
            local967 || (local951.resize(), local952.resize());
          }, "undefined" != typeof window && (window.addEventListener("resize", local969), "function" == typeof window.requestAnimationFrame && (local968 = window.requestAnimationFrame(local969))), param1005.abrupt("return", {
            getWorkbook: function () {
              return local950;
            },
            getChartImages: function () {
              return local951.getImages();
            },
            getImages: function () {
              return fn25(local959);
            },
            destroy: function () {
              if (!local967) {
                local967 = true;
                null !== local968 && window.cancelAnimationFrame(local968);
                "undefined" != typeof window && window.removeEventListener("resize", local969);
                local953 && local953.disconnect();
                local951.destroy();
                local952.destroy();
                var local1033 = local950.getId();
                local1033 && local949.disposeUnit(local1033);
                local948.dispose();
              }
            }
          });
        case 63:
          throw param1005.prev = 63, param1005.t2 = param1005.catch(11), local951 && local951.destroy(), local952 && local952.destroy(), local953 && local953.disconnect(), local950 && "function" == typeof local950.getId && (local970 = local950.getId()) && local949.disposeUnit(local970), local948.dispose(), param1005.t2;
        case 71:
        case "end":
          return param1005.stop();
      }
    }, fn942, null, [[11, 63], [37, 42], [48, 53]]);
  })), fn47.apply(this, arguments);
}
export default __cjs_export_0;
export { fn45 as createReportEditor };
export { fn46 as createReportPreview };
