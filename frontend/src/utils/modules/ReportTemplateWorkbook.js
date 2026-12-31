import createForOfIteratorHelper from "@babel/runtime/helpers/esm/createForOfIteratorHelper"; // Recovered webpack module 28e6 from chunk-195292e5.
// Extracted shared module 28e6
import extendsHelper from "@babel/runtime/helpers/esm/extends";
import typeofValue from "@babel/runtime/helpers/esm/typeof";
var numericValue = 3,
  paperSizeRecord = {
    paperSize: "A4",
    orientation: "landscape",
    repeatHeader: true,
    rowsPerPage: 0,
    headerText: "",
    footerText: ""
  },
  autoRefreshRecord = {
    autoRefresh: false,
    refreshSeconds: 10
  };
function resolveValue(itemValue) {
  return null !== itemValue && "object" === typeofValue(itemValue) && !Array.isArray(itemValue);
}
function isFiniteResult(currentValue, entryValue, dataValue, optionValue) {
  var numericValueSecondary = Number(currentValue);
  return Number.isFinite(numericValueSecondary) ? Math.min(Math.max(Math.floor(numericValueSecondary), entryValue), dataValue) : optionValue;
}
function normalizeReportTemplate(datasetValue) {
  if (!resolveValue(datasetValue)) throw new Error("报表模板必须是对象");
  return datasetValue.dataset = datasetValue.dataset || "history", datasetValue.datasetOptions = resolveValue(datasetValue.datasetOptions) ? extendsHelper({}, datasetValue.datasetOptions) : {}, datasetValue.datasetOptions.limit = isFiniteResult(datasetValue.datasetOptions.limit, 1, 10000, 200), datasetValue.bindings = resolveValue(datasetValue.bindings) ? extendsHelper({}, datasetValue.bindings) : {}, datasetValue.bindings.detailRow = Math.max(Math.floor(Number(datasetValue.bindings.detailRow) || 2), 0), datasetValue.bindings.fields = Array.isArray(datasetValue.bindings.fields) ? datasetValue.bindings.fields : [], datasetValue.datasetOptions.deviceUuidsText && !datasetValue.datasetOptions.deviceUuids && (datasetValue.datasetOptions.deviceUuids = datasetValue.datasetOptions.deviceUuidsText), datasetValue.datasetOptions.dataUuidsText && !datasetValue.datasetOptions.dataUuids && (datasetValue.datasetOptions.dataUuids = datasetValue.datasetOptions.dataUuidsText), delete datasetValue.datasetOptions.deviceUuidsText, delete datasetValue.datasetOptions.dataUuidsText, datasetValue.parameters = (Array.isArray(datasetValue.parameters) ? datasetValue.parameters : []).map(function (entryItem) {
    if (!resolveValue(entryItem) || !entryItem.name) return entryItem;
    var computedValue = extendsHelper({}, entryItem);
    return void 0 !== computedValue.default && void 0 === computedValue.defaultValue && (computedValue.defaultValue = computedValue.default), delete computedValue.default, Array.isArray(computedValue.options) && (computedValue.options = function (optionsValue) {
      if (!Array.isArray(optionsValue.options)) return [];
      var valueSet = new Set();
      return optionsValue.options.map(function (entryItemSecondary) {
        return entryItemSecondary && "object" === typeofValue(entryItemSecondary) ? void 0 !== entryItemSecondary.value ? entryItemSecondary.value : entryItemSecondary.label : entryItemSecondary;
      }).map(function (entryItemTertiary) {
        return String(entryItemTertiary).trim();
      }).filter(function (entryItemQuaternary) {
        return entryItemQuaternary && !valueSet.has(entryItemQuaternary) && valueSet.add(entryItemQuaternary);
      });
    }(computedValue)), computedValue;
  }).filter(function (entryItemQuinary) {
    return resolveValue(entryItemQuinary) && entryItemQuinary.name;
  }), datasetValue.charts = (Array.isArray(datasetValue.charts) ? datasetValue.charts : []).filter(function (entryItemSenary) {
    return resolveValue(entryItemSenary) && (entryItemSenary.id || entryItemSenary.type);
  }).map(function (entryItemSeptenary) {
    return extendsHelper(extendsHelper({}, entryItemSeptenary), {}, {
      sheetId: entryItemSeptenary.sheetId || "",
      type: entryItemSeptenary.type || "line",
      categoryField: entryItemSeptenary.categoryField || "",
      valueFields: Array.isArray(entryItemSeptenary.valueFields) ? entryItemSeptenary.valueFields : [],
      anchor: resolveValue(entryItemSeptenary.anchor) ? entryItemSeptenary.anchor : {
        rowSpan: 10,
        columnSpan: 5
      }
    });
  }), datasetValue.images = (Array.isArray(datasetValue.images) ? datasetValue.images : []).filter(function (entryItemOctonary) {
    return resolveValue(entryItemOctonary) && "string" == typeof entryItemOctonary.dataUrl;
  }), datasetValue.conditionalRules = (Array.isArray(datasetValue.conditionalRules) ? datasetValue.conditionalRules : []).filter(function (entryItemNonary) {
    return resolveValue(entryItemNonary) && entryItemNonary.field;
  }).map(function (entryItemDenary) {
    return extendsHelper(extendsHelper({}, entryItemDenary), {}, {
      operator: entryItemDenary.operator || "eq",
      value: void 0 === entryItemDenary.value || null === entryItemDenary.value ? "" : entryItemDenary.value,
      style: {
        color: entryItemDenary.style && entryItemDenary.style.color || "#cf1322",
        background: entryItemDenary.style && entryItemDenary.style.background || "#fff1f0",
        bold: Boolean(entryItemDenary.style && entryItemDenary.style.bold),
        italic: Boolean(entryItemDenary.style && entryItemDenary.style.italic)
      },
      hideRow: Boolean(entryItemDenary.hideRow),
      stopIfTrue: Boolean(entryItemDenary.stopIfTrue)
    });
  }), datasetValue.runtime = extendsHelper(extendsHelper({}, autoRefreshRecord), resolveValue(datasetValue.runtime) ? datasetValue.runtime : {}), datasetValue.runtime.refreshSeconds = isFiniteResult(datasetValue.runtime.refreshSeconds, 1, 3600, autoRefreshRecord.refreshSeconds), datasetValue.runtime.autoRefresh = Boolean(datasetValue.runtime.autoRefresh), datasetValue.print = extendsHelper(extendsHelper({}, paperSizeRecord), resolveValue(datasetValue.print) ? datasetValue.print : {}), datasetValue.print.rowsPerPage = isFiniteResult(datasetValue.print.rowsPerPage, 0, 10000, 0), ["portrait", "landscape"].includes(datasetValue.print.orientation) || (datasetValue.print.orientation = paperSizeRecord.orientation), datasetValue.version = numericValue, datasetValue;
}
function validateReportTemplate(versionValue) {
  if (!resolveValue(versionValue)) throw new Error("JSON 模板必须是对象");
  if (new Blob([JSON.stringify(versionValue)]).size > 8388608) throw new Error("报表模板不能超过 8 MB");
  for (var numericValueTertiary = 0, itemList = ["datasetOptions", "bindings", "runtime", "print", "workbook"]; numericValueTertiary < itemList.length; numericValueTertiary++) {
    var numericValue3Value = itemList[numericValueTertiary];
    if (void 0 !== versionValue[numericValue3Value] && !resolveValue(versionValue[numericValue3Value])) throw new Error("模板 ".concat(numericValue3Value, " 格式无效"));
  }
  for (var numericValueQuaternary = 0, itemListSecondary = ["parameters", "charts", "images", "conditionalRules"]; numericValueQuaternary < itemListSecondary.length; numericValueQuaternary++) {
    var numericValue4Value = itemListSecondary[numericValueQuaternary];
    if (void 0 !== versionValue[numericValue4Value] && !Array.isArray(versionValue[numericValue4Value])) throw new Error("模板 ".concat(numericValue4Value, " 必须是数组"));
  }
  if (void 0 !== versionValue.version && ("number" != typeof versionValue.version || !Number.isFinite(versionValue.version) || versionValue.version < 1)) throw new Error("模板版本号无效");
  if ("univer" !== versionValue.editor || !versionValue.workbook || !resolveValue(versionValue.workbook.sheets) || !Object.keys(versionValue.workbook.sheets).length) throw new Error("请选择包含工作表的 Univer 报表模板");
  var sheetsValue = versionValue.workbook.sheets;
  if (void 0 !== versionValue.workbook.sheetOrder && (!Array.isArray(versionValue.workbook.sheetOrder) || versionValue.workbook.sheetOrder.some(function (entryItemAuxiliary) {
    return !sheetsValue[entryItemAuxiliary];
  }))) throw new Error("模板工作表顺序无效");
  for (var numericValueQuinary = 0, objectValues = Object.values(sheetsValue); numericValueQuinary < objectValues.length; numericValueQuinary++) {
    var numericValue5Value = objectValues[numericValueQuinary];
    if (!resolveValue(numericValue5Value) || void 0 !== numericValue5Value.cellData && !resolveValue(numericValue5Value.cellData)) throw new Error("模板单元格格式无效");
  }
  var localValue,
    valueSetSecondary = new Set(),
    computedValueSecondary = createForOfIteratorHelper(versionValue.parameters || []);
  try {
    for (computedValueSecondary.s(); !(localValue = computedValueSecondary.n()).done;) {
      var fieldValue = localValue.value;
      if (!resolveValue(fieldValue) || !/^[A-Za-z][A-Za-z0-9_.-]{0,63}$/.test(fieldValue.name) || valueSetSecondary.has(fieldValue.name)) throw new Error("模板参数名称无效或重复");
      valueSetSecondary.add(fieldValue.name);
    }
  } catch (currentValueQuaternary) {
    computedValueSecondary.e(currentValueQuaternary);
  } finally {
    computedValueSecondary.f();
  }
  var currentValueSecondary,
    valueSetTertiary = new Set(["eq", "ne", "gt", "gte", "lt", "lte", "contains", "empty", "notEmpty"]),
    computedValueTertiary = createForOfIteratorHelper(versionValue.conditionalRules || []);
  try {
    for (computedValueTertiary.s(); !(currentValueSecondary = computedValueTertiary.n()).done;) {
      var fieldValueSecondary = currentValueSecondary.value;
      if (!(resolveValue(fieldValueSecondary) && "string" == typeof fieldValueSecondary.field && fieldValueSecondary.field.trim() && valueSetTertiary.has(fieldValueSecondary.operator || "eq") && resolveValue(fieldValueSecondary.style))) throw new Error("模板条件格式规则无效");
      for (var numericValueSenary = 0, itemListTertiary = ["background", "color"]; numericValueSenary < itemListTertiary.length; numericValueSenary++) {
        var numericValue6Value = itemListTertiary[numericValueSenary];
        if (void 0 !== fieldValueSecondary.style[numericValue6Value] && !/^#[0-9a-f]{6}$/i.test(fieldValueSecondary.style[numericValue6Value])) throw new Error("条件格式颜色必须是六位十六进制颜色");
      }
      for (var numericValueSeptenary = 0, itemListQuaternary = ["bold", "italic", "stopIfTrue", "hideRow"]; numericValueSeptenary < itemListQuaternary.length; numericValueSeptenary++) {
        var numericValue7Value = itemListQuaternary[numericValueSeptenary];
        if (void 0 !== fieldValueSecondary[numericValue7Value] && "boolean" != typeof fieldValueSecondary[numericValue7Value]) throw new Error("条件格式选项必须是开关值");
        if (void 0 !== fieldValueSecondary.style[numericValue7Value] && "boolean" != typeof fieldValueSecondary.style[numericValue7Value]) throw new Error("条件格式样式必须是开关值");
      }
    }
  } catch (currentValueQuinary) {
    computedValueTertiary.e(currentValueQuinary);
  } finally {
    computedValueTertiary.f();
  }
  var currentValueTertiary,
    computedValueQuaternary = createForOfIteratorHelper(versionValue.charts || []);
  try {
    for (computedValueQuaternary.s(); !(currentValueTertiary = computedValueQuaternary.n()).done;) {
      var fieldValueTertiary = currentValueTertiary.value;
      if (!resolveValue(fieldValueTertiary) || void 0 !== fieldValueTertiary.id && "string" != typeof fieldValueTertiary.id || "string" != typeof (fieldValueTertiary.title || "")) throw new Error("模板图表定义无效");
    }
  } catch (currentValueSenary) {
    computedValueQuaternary.e(currentValueSenary);
  } finally {
    computedValueQuaternary.f();
  }
  return versionValue;
}
export { normalizeReportTemplate };
export { validateReportTemplate };