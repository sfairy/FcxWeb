// Recovered webpack module 28e6 from chunk-195292e5.
// Extracted shared module 28e6
import * as module_22 from "@/utils/modules/b85c";
import * as module_23 from "@/constants/modules/5530";
import * as module_24 from "@/utils/modules/53ca";
var local25 = 3,
  record26 = {
    paperSize: "A4",
    orientation: "landscape",
    repeatHeader: true,
    rowsPerPage: 0,
    headerText: "",
    footerText: ""
  },
  record27 = {
    autoRefresh: false,
    refreshSeconds: 10
  };
function fn28(param45) {
  return null !== param45 && "object" === module_24.a(param45) && !Array.isArray(param45);
}
function fn29(param47, param48, param49, param50) {
  var local51 = Number(param47);
  return Number.isFinite(local51) ? Math.min(Math.max(Math.floor(local51), param48), param49) : param50;
}
function fn30(param57) {
  if (!fn28(param57)) throw new Error("报表模板必须是对象");
  return param57.dataset = param57.dataset || "history", param57.datasetOptions = fn28(param57.datasetOptions) ? module_23.a({}, param57.datasetOptions) : {}, param57.datasetOptions.limit = fn29(param57.datasetOptions.limit, 1, 10000, 200), param57.bindings = fn28(param57.bindings) ? module_23.a({}, param57.bindings) : {}, param57.bindings.detailRow = Math.max(Math.floor(Number(param57.bindings.detailRow) || 2), 0), param57.bindings.fields = Array.isArray(param57.bindings.fields) ? param57.bindings.fields : [], param57.datasetOptions.deviceUuidsText && !param57.datasetOptions.deviceUuids && (param57.datasetOptions.deviceUuids = param57.datasetOptions.deviceUuidsText), param57.datasetOptions.dataUuidsText && !param57.datasetOptions.dataUuids && (param57.datasetOptions.dataUuids = param57.datasetOptions.dataUuidsText), delete param57.datasetOptions.deviceUuidsText, delete param57.datasetOptions.dataUuidsText, param57.parameters = (Array.isArray(param57.parameters) ? param57.parameters : []).map(function (param59) {
    if (!fn28(param59) || !param59.name) return param59;
    var local60 = module_23.a({}, param59);
    return void 0 !== local60.default && void 0 === local60.defaultValue && (local60.defaultValue = local60.default), delete local60.default, Array.isArray(local60.options) && (local60.options = function (param63) {
      if (!Array.isArray(param63.options)) return [];
      var instance64 = new Set();
      return param63.options.map(function (param67) {
        return param67 && "object" === module_24.a(param67) ? void 0 !== param67.value ? param67.value : param67.label : param67;
      }).map(function (param69) {
        return String(param69).trim();
      }).filter(function (param71) {
        return param71 && !instance64.has(param71) && instance64.add(param71);
      });
    }(local60)), local60;
  }).filter(function (param73) {
    return fn28(param73) && param73.name;
  }), param57.charts = (Array.isArray(param57.charts) ? param57.charts : []).filter(function (param75) {
    return fn28(param75) && (param75.id || param75.type);
  }).map(function (param77) {
    return module_23.a(module_23.a({}, param77), {}, {
      sheetId: param77.sheetId || "",
      type: param77.type || "line",
      categoryField: param77.categoryField || "",
      valueFields: Array.isArray(param77.valueFields) ? param77.valueFields : [],
      anchor: fn28(param77.anchor) ? param77.anchor : {
        rowSpan: 10,
        columnSpan: 5
      }
    });
  }), param57.images = (Array.isArray(param57.images) ? param57.images : []).filter(function (param79) {
    return fn28(param79) && "string" == typeof param79.dataUrl;
  }), param57.conditionalRules = (Array.isArray(param57.conditionalRules) ? param57.conditionalRules : []).filter(function (param81) {
    return fn28(param81) && param81.field;
  }).map(function (param83) {
    return module_23.a(module_23.a({}, param83), {}, {
      operator: param83.operator || "eq",
      value: void 0 === param83.value || null === param83.value ? "" : param83.value,
      style: {
        color: param83.style && param83.style.color || "#cf1322",
        background: param83.style && param83.style.background || "#fff1f0",
        bold: Boolean(param83.style && param83.style.bold),
        italic: Boolean(param83.style && param83.style.italic)
      },
      hideRow: Boolean(param83.hideRow),
      stopIfTrue: Boolean(param83.stopIfTrue)
    });
  }), param57.runtime = module_23.a(module_23.a({}, record27), fn28(param57.runtime) ? param57.runtime : {}), param57.runtime.refreshSeconds = fn29(param57.runtime.refreshSeconds, 1, 3600, record27.refreshSeconds), param57.runtime.autoRefresh = Boolean(param57.runtime.autoRefresh), param57.print = module_23.a(module_23.a({}, record26), fn28(param57.print) ? param57.print : {}), param57.print.rowsPerPage = fn29(param57.print.rowsPerPage, 0, 10000, 0), ["portrait", "landscape"].includes(param57.print.orientation) || (param57.print.orientation = record26.orientation), param57.version = local25, param57;
}
function fn31(param85) {
  if (!fn28(param85)) throw new Error("JSON 模板必须是对象");
  if (new Blob([JSON.stringify(param85)]).size > 8388608) throw new Error("报表模板不能超过 8 MB");
  for (var local86 = 0, list87 = ["datasetOptions", "bindings", "runtime", "print", "workbook"]; local86 < list87.length; local86++) {
    var local88 = list87[local86];
    if (void 0 !== param85[local88] && !fn28(param85[local88])) throw new Error("模板 ".concat(local88, " 格式无效"));
  }
  for (var local89 = 0, list90 = ["parameters", "charts", "images", "conditionalRules"]; local89 < list90.length; local89++) {
    var local91 = list90[local89];
    if (void 0 !== param85[local91] && !Array.isArray(param85[local91])) throw new Error("模板 ".concat(local91, " 必须是数组"));
  }
  if (void 0 !== param85.version && ("number" != typeof param85.version || !Number.isFinite(param85.version) || param85.version < 1)) throw new Error("模板版本号无效");
  if ("univer" !== param85.editor || !param85.workbook || !fn28(param85.workbook.sheets) || !Object.keys(param85.workbook.sheets).length) throw new Error("请选择包含工作表的 Univer 报表模板");
  var local92 = param85.workbook.sheets;
  if (void 0 !== param85.workbook.sheetOrder && (!Array.isArray(param85.workbook.sheetOrder) || param85.workbook.sheetOrder.some(function (param141) {
    return !local92[param141];
  }))) throw new Error("模板工作表顺序无效");
  for (var local93 = 0, local94 = Object.values(local92); local93 < local94.length; local93++) {
    var local95 = local94[local93];
    if (!fn28(local95) || void 0 !== local95.cellData && !fn28(local95.cellData)) throw new Error("模板单元格格式无效");
  }
  var local96,
    instance97 = new Set(),
    local98 = module_22.a(param85.parameters || []);
  try {
    for (local98.s(); !(local96 = local98.n()).done;) {
      var local99 = local96.value;
      if (!fn28(local99) || !/^[A-Za-z][A-Za-z0-9_.-]{0,63}$/.test(local99.name) || instance97.has(local99.name)) throw new Error("模板参数名称无效或重复");
      instance97.add(local99.name);
    }
  } catch (local143) {
    local98.e(local143);
  } finally {
    local98.f();
  }
  var local100,
    instance101 = new Set(["eq", "ne", "gt", "gte", "lt", "lte", "contains", "empty", "notEmpty"]),
    local102 = module_22.a(param85.conditionalRules || []);
  try {
    for (local102.s(); !(local100 = local102.n()).done;) {
      var local103 = local100.value;
      if (!(fn28(local103) && "string" == typeof local103.field && local103.field.trim() && instance101.has(local103.operator || "eq") && fn28(local103.style))) throw new Error("模板条件格式规则无效");
      for (var local104 = 0, list105 = ["background", "color"]; local104 < list105.length; local104++) {
        var local106 = list105[local104];
        if (void 0 !== local103.style[local106] && !/^#[0-9a-f]{6}$/i.test(local103.style[local106])) throw new Error("条件格式颜色必须是六位十六进制颜色");
      }
      for (var local107 = 0, list108 = ["bold", "italic", "stopIfTrue", "hideRow"]; local107 < list108.length; local107++) {
        var local109 = list108[local107];
        if (void 0 !== local103[local109] && "boolean" != typeof local103[local109]) throw new Error("条件格式选项必须是开关值");
        if (void 0 !== local103.style[local109] && "boolean" != typeof local103.style[local109]) throw new Error("条件格式样式必须是开关值");
      }
    }
  } catch (local145) {
    local102.e(local145);
  } finally {
    local102.f();
  }
  var local110,
    local111 = module_22.a(param85.charts || []);
  try {
    for (local111.s(); !(local110 = local111.n()).done;) {
      var local112 = local110.value;
      if (!fn28(local112) || void 0 !== local112.id && "string" != typeof local112.id || "string" != typeof (local112.title || "")) throw new Error("模板图表定义无效");
    }
  } catch (local147) {
    local111.e(local147);
  } finally {
    local111.f();
  }
  return param85;
}
export { fn30 as a };
export { fn31 as b };
