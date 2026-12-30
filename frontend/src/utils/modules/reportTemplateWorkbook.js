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
  var numericValue2 = Number(currentValue);
  return Number.isFinite(numericValue2) ? Math.min(Math.max(Math.floor(numericValue2), entryValue), dataValue) : optionValue;
}
function normalizeReportTemplate2(datasetValue) {
  if (!resolveValue(datasetValue)) throw new Error("报表模板必须是对象");
  return datasetValue.dataset = datasetValue.dataset || "history", datasetValue.datasetOptions = resolveValue(datasetValue.datasetOptions) ? extendsHelper({}, datasetValue.datasetOptions) : {}, datasetValue.datasetOptions.limit = isFiniteResult(datasetValue.datasetOptions.limit, 1, 10000, 200), datasetValue.bindings = resolveValue(datasetValue.bindings) ? extendsHelper({}, datasetValue.bindings) : {}, datasetValue.bindings.detailRow = Math.max(Math.floor(Number(datasetValue.bindings.detailRow) || 2), 0), datasetValue.bindings.fields = Array.isArray(datasetValue.bindings.fields) ? datasetValue.bindings.fields : [], datasetValue.datasetOptions.deviceUuidsText && !datasetValue.datasetOptions.deviceUuids && (datasetValue.datasetOptions.deviceUuids = datasetValue.datasetOptions.deviceUuidsText), datasetValue.datasetOptions.dataUuidsText && !datasetValue.datasetOptions.dataUuids && (datasetValue.datasetOptions.dataUuids = datasetValue.datasetOptions.dataUuidsText), delete datasetValue.datasetOptions.deviceUuidsText, delete datasetValue.datasetOptions.dataUuidsText, datasetValue.parameters = (Array.isArray(datasetValue.parameters) ? datasetValue.parameters : []).map(function (item) {
    if (!resolveValue(item) || !item.name) return item;
    var computedValue = extendsHelper({}, item);
    return void 0 !== computedValue.default && void 0 === computedValue.defaultValue && (computedValue.defaultValue = computedValue.default), delete computedValue.default, Array.isArray(computedValue.options) && (computedValue.options = function (optionsValue) {
      if (!Array.isArray(optionsValue.options)) return [];
      var valueSet = new Set();
      return optionsValue.options.map(function (item2) {
        return item2 && "object" === typeofValue(item2) ? void 0 !== item2.value ? item2.value : item2.label : item2;
      }).map(function (item3) {
        return String(item3).trim();
      }).filter(function (item4) {
        return item4 && !valueSet.has(item4) && valueSet.add(item4);
      });
    }(computedValue)), computedValue;
  }).filter(function (item5) {
    return resolveValue(item5) && item5.name;
  }), datasetValue.charts = (Array.isArray(datasetValue.charts) ? datasetValue.charts : []).filter(function (item6) {
    return resolveValue(item6) && (item6.id || item6.type);
  }).map(function (item7) {
    return extendsHelper(extendsHelper({}, item7), {}, {
      sheetId: item7.sheetId || "",
      type: item7.type || "line",
      categoryField: item7.categoryField || "",
      valueFields: Array.isArray(item7.valueFields) ? item7.valueFields : [],
      anchor: resolveValue(item7.anchor) ? item7.anchor : {
        rowSpan: 10,
        columnSpan: 5
      }
    });
  }), datasetValue.images = (Array.isArray(datasetValue.images) ? datasetValue.images : []).filter(function (item8) {
    return resolveValue(item8) && "string" == typeof item8.dataUrl;
  }), datasetValue.conditionalRules = (Array.isArray(datasetValue.conditionalRules) ? datasetValue.conditionalRules : []).filter(function (item9) {
    return resolveValue(item9) && item9.field;
  }).map(function (item10) {
    return extendsHelper(extendsHelper({}, item10), {}, {
      operator: item10.operator || "eq",
      value: void 0 === item10.value || null === item10.value ? "" : item10.value,
      style: {
        color: item10.style && item10.style.color || "#cf1322",
        background: item10.style && item10.style.background || "#fff1f0",
        bold: Boolean(item10.style && item10.style.bold),
        italic: Boolean(item10.style && item10.style.italic)
      },
      hideRow: Boolean(item10.hideRow),
      stopIfTrue: Boolean(item10.stopIfTrue)
    });
  }), datasetValue.runtime = extendsHelper(extendsHelper({}, autoRefreshRecord), resolveValue(datasetValue.runtime) ? datasetValue.runtime : {}), datasetValue.runtime.refreshSeconds = isFiniteResult(datasetValue.runtime.refreshSeconds, 1, 3600, autoRefreshRecord.refreshSeconds), datasetValue.runtime.autoRefresh = Boolean(datasetValue.runtime.autoRefresh), datasetValue.print = extendsHelper(extendsHelper({}, paperSizeRecord), resolveValue(datasetValue.print) ? datasetValue.print : {}), datasetValue.print.rowsPerPage = isFiniteResult(datasetValue.print.rowsPerPage, 0, 10000, 0), ["portrait", "landscape"].includes(datasetValue.print.orientation) || (datasetValue.print.orientation = paperSizeRecord.orientation), datasetValue.version = numericValue, datasetValue;
}
function validateReportTemplate2(versionValue) {
  if (!resolveValue(versionValue)) throw new Error("JSON 模板必须是对象");
  if (new Blob([JSON.stringify(versionValue)]).size > 8388608) throw new Error("报表模板不能超过 8 MB");
  for (var numericValue3 = 0, itemList = ["datasetOptions", "bindings", "runtime", "print", "workbook"]; numericValue3 < itemList.length; numericValue3++) {
    var numericValue3Value = itemList[numericValue3];
    if (void 0 !== versionValue[numericValue3Value] && !resolveValue(versionValue[numericValue3Value])) throw new Error("模板 ".concat(numericValue3Value, " 格式无效"));
  }
  for (var numericValue4 = 0, itemList2 = ["parameters", "charts", "images", "conditionalRules"]; numericValue4 < itemList2.length; numericValue4++) {
    var numericValue4Value = itemList2[numericValue4];
    if (void 0 !== versionValue[numericValue4Value] && !Array.isArray(versionValue[numericValue4Value])) throw new Error("模板 ".concat(numericValue4Value, " 必须是数组"));
  }
  if (void 0 !== versionValue.version && ("number" != typeof versionValue.version || !Number.isFinite(versionValue.version) || versionValue.version < 1)) throw new Error("模板版本号无效");
  if ("univer" !== versionValue.editor || !versionValue.workbook || !resolveValue(versionValue.workbook.sheets) || !Object.keys(versionValue.workbook.sheets).length) throw new Error("请选择包含工作表的 Univer 报表模板");
  var sheetsValue = versionValue.workbook.sheets;
  if (void 0 !== versionValue.workbook.sheetOrder && (!Array.isArray(versionValue.workbook.sheetOrder) || versionValue.workbook.sheetOrder.some(function (item11) {
    return !sheetsValue[item11];
  }))) throw new Error("模板工作表顺序无效");
  for (var numericValue5 = 0, objectValues = Object.values(sheetsValue); numericValue5 < objectValues.length; numericValue5++) {
    var numericValue5Value = objectValues[numericValue5];
    if (!resolveValue(numericValue5Value) || void 0 !== numericValue5Value.cellData && !resolveValue(numericValue5Value.cellData)) throw new Error("模板单元格格式无效");
  }
  var localValue,
    valueSet2 = new Set(),
    computedValue2 = createForOfIteratorHelper(versionValue.parameters || []);
  try {
    for (computedValue2.s(); !(localValue = computedValue2.n()).done;) {
      var fieldValue = localValue.value;
      if (!resolveValue(fieldValue) || !/^[A-Za-z][A-Za-z0-9_.-]{0,63}$/.test(fieldValue.name) || valueSet2.has(fieldValue.name)) throw new Error("模板参数名称无效或重复");
      valueSet2.add(fieldValue.name);
    }
  } catch (localValue4) {
    computedValue2.e(localValue4);
  } finally {
    computedValue2.f();
  }
  var localValue2,
    valueSet3 = new Set(["eq", "ne", "gt", "gte", "lt", "lte", "contains", "empty", "notEmpty"]),
    computedValue3 = createForOfIteratorHelper(versionValue.conditionalRules || []);
  try {
    for (computedValue3.s(); !(localValue2 = computedValue3.n()).done;) {
      var fieldValue2 = localValue2.value;
      if (!(resolveValue(fieldValue2) && "string" == typeof fieldValue2.field && fieldValue2.field.trim() && valueSet3.has(fieldValue2.operator || "eq") && resolveValue(fieldValue2.style))) throw new Error("模板条件格式规则无效");
      for (var numericValue6 = 0, itemList3 = ["background", "color"]; numericValue6 < itemList3.length; numericValue6++) {
        var numericValue6Value = itemList3[numericValue6];
        if (void 0 !== fieldValue2.style[numericValue6Value] && !/^#[0-9a-f]{6}$/i.test(fieldValue2.style[numericValue6Value])) throw new Error("条件格式颜色必须是六位十六进制颜色");
      }
      for (var numericValue7 = 0, itemList4 = ["bold", "italic", "stopIfTrue", "hideRow"]; numericValue7 < itemList4.length; numericValue7++) {
        var numericValue7Value = itemList4[numericValue7];
        if (void 0 !== fieldValue2[numericValue7Value] && "boolean" != typeof fieldValue2[numericValue7Value]) throw new Error("条件格式选项必须是开关值");
        if (void 0 !== fieldValue2.style[numericValue7Value] && "boolean" != typeof fieldValue2.style[numericValue7Value]) throw new Error("条件格式样式必须是开关值");
      }
    }
  } catch (localValue5) {
    computedValue3.e(localValue5);
  } finally {
    computedValue3.f();
  }
  var localValue3,
    computedValue4 = createForOfIteratorHelper(versionValue.charts || []);
  try {
    for (computedValue4.s(); !(localValue3 = computedValue4.n()).done;) {
      var fieldValue3 = localValue3.value;
      if (!resolveValue(fieldValue3) || void 0 !== fieldValue3.id && "string" != typeof fieldValue3.id || "string" != typeof (fieldValue3.title || "")) throw new Error("模板图表定义无效");
    }
  } catch (localValue6) {
    computedValue4.e(localValue6);
  } finally {
    computedValue4.f();
  }
  return versionValue;
}
export { normalizeReportTemplate2 as normalizeReportTemplate };
export { validateReportTemplate2 as validateReportTemplate };