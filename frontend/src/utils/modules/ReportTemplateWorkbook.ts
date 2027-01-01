import type { DynamicValue } from "@/types/dynamic";
import { createIterator } from "@/utils/common/collection"; // Recovered webpack module 28e6 from chunk-195292e5.
// Extracted shared module 28e6
import { mergeRecords } from "@/utils/common/collection";
import { typeOfValue } from "@/utils/common/collection";
var numericValue: DynamicValue = 3,
  paperSizeRecord: DynamicValue = {
    paperSize: "A4",
    orientation: "landscape",
    repeatHeader: true,
    rowsPerPage: 0,
    headerText: "",
    footerText: ""
  },
  autoRefreshRecord: DynamicValue = {
    autoRefresh: false,
    refreshSeconds: 10
  };
function resolveValue(itemValue?: DynamicValue) {
  return null !== itemValue && "object" === typeOfValue(itemValue) && !Array.isArray(itemValue);
}
function isFiniteResult(fieldValue?: DynamicValue, entryValue?: DynamicValue, dataValue?: DynamicValue, optionValue?: DynamicValue) {
  var numericValue: DynamicValue = Number(fieldValue);
  return Number.isFinite(numericValue) ? Math.min(Math.max(Math.floor(numericValue), entryValue), dataValue) : optionValue;
}
function normalizeReportTemplate(datasetValue?: DynamicValue) {
  if (!resolveValue(datasetValue)) throw new Error("报表模板必须是对象");
  return datasetValue.dataset = datasetValue.dataset || "history", datasetValue.datasetOptions = resolveValue(datasetValue.datasetOptions) ? mergeRecords({}, datasetValue.datasetOptions) : {}, datasetValue.datasetOptions.limit = isFiniteResult(datasetValue.datasetOptions.limit, 1, 10000, 200), datasetValue.bindings = resolveValue(datasetValue.bindings) ? mergeRecords({}, datasetValue.bindings) : {}, datasetValue.bindings.detailRow = Math.max(Math.floor(Number(datasetValue.bindings.detailRow) || 2), 0), datasetValue.bindings.fields = Array.isArray(datasetValue.bindings.fields) ? datasetValue.bindings.fields : [], datasetValue.datasetOptions.deviceUuidsText && !datasetValue.datasetOptions.deviceUuids && (datasetValue.datasetOptions.deviceUuids = datasetValue.datasetOptions.deviceUuidsText), datasetValue.datasetOptions.dataUuidsText && !datasetValue.datasetOptions.dataUuids && (datasetValue.datasetOptions.dataUuids = datasetValue.datasetOptions.dataUuidsText), delete datasetValue.datasetOptions.deviceUuidsText, delete datasetValue.datasetOptions.dataUuidsText, datasetValue.parameters = (Array.isArray(datasetValue.parameters) ? datasetValue.parameters : []).map(function (entryItem?: DynamicValue) {
    if (!resolveValue(entryItem) || !entryItem.name) return entryItem;
    var computedValue: DynamicValue = mergeRecords({}, entryItem);
    return void 0 !== computedValue.default && void 0 === computedValue.defaultValue && (computedValue.defaultValue = computedValue.default), delete computedValue.default, Array.isArray(computedValue.options) && (computedValue.options = function (optionsValue?: DynamicValue) {
      if (!Array.isArray(optionsValue.options)) return [];
      var valueSet: DynamicValue = new Set();
      return optionsValue.options.map(function (entryItem?: DynamicValue) {
        return entryItem && "object" === typeOfValue(entryItem) ? void 0 !== entryItem.value ? entryItem.value : entryItem.label : entryItem;
      }).map(function (entryItem?: DynamicValue) {
        return String(entryItem).trim();
      }).filter(function (entryItem?: DynamicValue) {
        return entryItem && !valueSet.has(entryItem) && valueSet.add(entryItem);
      });
    }(computedValue)), computedValue;
  }).filter(function (entryItem?: DynamicValue) {
    return resolveValue(entryItem) && entryItem.name;
  }), datasetValue.charts = (Array.isArray(datasetValue.charts) ? datasetValue.charts : []).filter(function (entryItem?: DynamicValue) {
    return resolveValue(entryItem) && (entryItem.id || entryItem.type);
  }).map(function (entryItem?: DynamicValue) {
    return mergeRecords(mergeRecords({}, entryItem), {}, {
      sheetId: entryItem.sheetId || "",
      type: entryItem.type || "line",
      categoryField: entryItem.categoryField || "",
      valueFields: Array.isArray(entryItem.valueFields) ? entryItem.valueFields : [],
      anchor: resolveValue(entryItem.anchor) ? entryItem.anchor : {
        rowSpan: 10,
        columnSpan: 5
      }
    });
  }), datasetValue.images = (Array.isArray(datasetValue.images) ? datasetValue.images : []).filter(function (entryItem?: DynamicValue) {
    return resolveValue(entryItem) && "string" == typeof entryItem.dataUrl;
  }), datasetValue.conditionalRules = (Array.isArray(datasetValue.conditionalRules) ? datasetValue.conditionalRules : []).filter(function (entryItem?: DynamicValue) {
    return resolveValue(entryItem) && entryItem.field;
  }).map(function (entryItem?: DynamicValue) {
    return mergeRecords(mergeRecords({}, entryItem), {}, {
      operator: entryItem.operator || "eq",
      value: void 0 === entryItem.value || null === entryItem.value ? "" : entryItem.value,
      style: {
        color: entryItem.style && entryItem.style.color || "#cf1322",
        background: entryItem.style && entryItem.style.background || "#fff1f0",
        bold: Boolean(entryItem.style && entryItem.style.bold),
        italic: Boolean(entryItem.style && entryItem.style.italic)
      },
      hideRow: Boolean(entryItem.hideRow),
      stopIfTrue: Boolean(entryItem.stopIfTrue)
    });
  }), datasetValue.runtime = mergeRecords(mergeRecords({}, autoRefreshRecord), resolveValue(datasetValue.runtime) ? datasetValue.runtime : {}), datasetValue.runtime.refreshSeconds = isFiniteResult(datasetValue.runtime.refreshSeconds, 1, 3600, autoRefreshRecord.refreshSeconds), datasetValue.runtime.autoRefresh = Boolean(datasetValue.runtime.autoRefresh), datasetValue.print = mergeRecords(mergeRecords({}, paperSizeRecord), resolveValue(datasetValue.print) ? datasetValue.print : {}), datasetValue.print.rowsPerPage = isFiniteResult(datasetValue.print.rowsPerPage, 0, 10000, 0), ["portrait", "landscape"].includes(datasetValue.print.orientation) || (datasetValue.print.orientation = paperSizeRecord.orientation), datasetValue.version = numericValue, datasetValue;
}
function validateReportTemplate(versionValue?: DynamicValue) {
  if (!resolveValue(versionValue)) throw new Error("JSON 模板必须是对象");
  if (new Blob([JSON.stringify(versionValue)]).size > 8388608) throw new Error("报表模板不能超过 8 MB");
  for (var numericValue: DynamicValue = 0, itemList: DynamicValue = ["datasetOptions", "bindings", "runtime", "print", "workbook"]; numericValue < itemList.length; numericValue++) {
    var numericValue3Value: DynamicValue = itemList[numericValue];
    if (void 0 !== versionValue[numericValue3Value] && !resolveValue(versionValue[numericValue3Value])) throw new Error("模板 ".concat(numericValue3Value, " 格式无效"));
  }
  for (var numericValue2: DynamicValue = 0, secondaryUuidList: DynamicValue = ["parameters", "charts", "images", "conditionalRules"]; numericValue2 < secondaryUuidList.length; numericValue2++) {
    var numericValue4Value: DynamicValue = secondaryUuidList[numericValue2];
    if (void 0 !== versionValue[numericValue4Value] && !Array.isArray(versionValue[numericValue4Value])) throw new Error("模板 ".concat(numericValue4Value, " 必须是数组"));
  }
  if (void 0 !== versionValue.version && ("number" != typeof versionValue.version || !Number.isFinite(versionValue.version) || versionValue.version < 1)) throw new Error("模板版本号无效");
  if ("univer" !== versionValue.editor || !versionValue.workbook || !resolveValue(versionValue.workbook.sheets) || !Object.keys(versionValue.workbook.sheets).length) throw new Error("请选择包含工作表的 Univer 报表模板");
  var sheetsValue: DynamicValue = versionValue.workbook.sheets;
  if (void 0 !== versionValue.workbook.sheetOrder && (!Array.isArray(versionValue.workbook.sheetOrder) || versionValue.workbook.sheetOrder.some(function (entryItem?: DynamicValue) {
    return !sheetsValue[entryItem];
  }))) throw new Error("模板工作表顺序无效");
  for (var numericValue3: DynamicValue = 0, objectValues: DynamicValue = Object.values(sheetsValue); numericValue3 < objectValues.length; numericValue3++) {
    var numericValue5Value: DynamicValue = objectValues[numericValue3];
    if (!resolveValue(numericValue5Value) || void 0 !== numericValue5Value.cellData && !resolveValue(numericValue5Value.cellData)) throw new Error("模板单元格格式无效");
  }
  var localValue: DynamicValue,
    valueSet: DynamicValue = new Set(),
    computedValue: DynamicValue = createIterator(versionValue.parameters || []);
  try {
    for (computedValue.s(); !(localValue = computedValue.n()).done;) {
      var fieldValue: DynamicValue = localValue.value;
      if (!resolveValue(fieldValue) || !/^[A-Za-z][A-Za-z0-9_.-]{0,63}$/.test(fieldValue.name) || valueSet.has(fieldValue.name)) throw new Error("模板参数名称无效或重复");
      valueSet.add(fieldValue.name);
    }
  } catch (fieldValue) {
    computedValue.e(fieldValue);
  } finally {
    computedValue.f();
  }
  var fieldValue2: DynamicValue,
    valueSet2: DynamicValue = new Set(["eq", "ne", "gt", "gte", "lt", "lte", "contains", "empty", "notEmpty"]),
    computedValue2: DynamicValue = createIterator(versionValue.conditionalRules || []);
  try {
    for (computedValue2.s(); !(fieldValue2 = computedValue2.n()).done;) {
      var fieldValue3: DynamicValue = fieldValue2.value;
      if (!(resolveValue(fieldValue3) && "string" == typeof fieldValue3.field && fieldValue3.field.trim() && valueSet2.has(fieldValue3.operator || "eq") && resolveValue(fieldValue3.style))) throw new Error("模板条件格式规则无效");
      for (var numericValue4: DynamicValue = 0, aiProviders: DynamicValue = ["background", "color"]; numericValue4 < aiProviders.length; numericValue4++) {
        var numericValue6Value: DynamicValue = aiProviders[numericValue4];
        if (void 0 !== fieldValue3.style[numericValue6Value] && !/^#[0-9a-f]{6}$/i.test(fieldValue3.style[numericValue6Value])) throw new Error("条件格式颜色必须是六位十六进制颜色");
      }
      for (var numericValue5: DynamicValue = 0, aiEmbeddingProviders: DynamicValue = ["bold", "italic", "stopIfTrue", "hideRow"]; numericValue5 < aiEmbeddingProviders.length; numericValue5++) {
        var numericValue7Value: DynamicValue = aiEmbeddingProviders[numericValue5];
        if (void 0 !== fieldValue3[numericValue7Value] && "boolean" != typeof fieldValue3[numericValue7Value]) throw new Error("条件格式选项必须是开关值");
        if (void 0 !== fieldValue3.style[numericValue7Value] && "boolean" != typeof fieldValue3.style[numericValue7Value]) throw new Error("条件格式样式必须是开关值");
      }
    }
  } catch (fieldValue) {
    computedValue2.e(fieldValue);
  } finally {
    computedValue2.f();
  }
  var fieldValue4: DynamicValue,
    computedValue3: DynamicValue = createIterator(versionValue.charts || []);
  try {
    for (computedValue3.s(); !(fieldValue4 = computedValue3.n()).done;) {
      var fieldValue5: DynamicValue = fieldValue4.value;
      if (!resolveValue(fieldValue5) || void 0 !== fieldValue5.id && "string" != typeof fieldValue5.id || "string" != typeof (fieldValue5.title || "")) throw new Error("模板图表定义无效");
    }
  } catch (fieldValue) {
    computedValue3.e(fieldValue);
  } finally {
    computedValue3.f();
  }
  return versionValue;
}
export { normalizeReportTemplate };
export { validateReportTemplate };