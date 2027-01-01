import type { DynamicValue } from "@/types/dynamic";
import { getTaskRuntime } from "@/utils/common/task-runtime";
import { runTask } from "@/utils/common/task-runtime";
import { mergeRecords } from "@/utils/common/collection";
import * as customReportApi from "@/api/services/CustomReportApi";
import * as chartRangeOptions from "@/utils/modules/ChartRangeOptions";
export function loadFields(this: DynamicValue) {
  var componentInstance: DynamicValue = this;
  return runTask(getTaskRuntime().mark(function resolveValue(this: DynamicValue) {
    var fieldValue: DynamicValue, fieldValue2: DynamicValue, fieldValue3: DynamicValue, fieldValueEntry: DynamicValue, fieldValueRecord: DynamicValue, fieldValueValue: DynamicValue, fieldValueResult: DynamicValue;
    return getTaskRuntime().wrap(function (this: DynamicValue, loopCursor?: DynamicValue) {
      for (;;) switch (loopCursor.prev = loopCursor.next) {
        case 0:
          return fieldValue = ++componentInstance.fieldsGeneration, componentInstance.fieldsLoading = true, loopCursor.prev = 2, loopCursor.next = 5, customReportApi.customReportDatasetFields(componentInstance.dataset, {
            table: componentInstance.datasetOptions.externalTable
          });
        case 5:
          if (fieldValue2 = loopCursor.sent, fieldValue === componentInstance.fieldsGeneration) {
            loopCursor.next = 8;
            break;
          }
          return loopCursor.abrupt("return");
        case 8:
          if (fieldValue2.data && Number(fieldValue2.data.code) === 0) {
            loopCursor.next = 10;
            break;
          }
          throw new Error("字段读取失败");
        case 10:
          fieldValue3 = fieldValue2.data && Array.isArray(fieldValue2.data.fields) ? fieldValue2.data.fields : [];
          componentInstance.fields = fieldValue3.filter(function (this: DynamicValue, entryItem?: DynamicValue) {
            return !["deviceUuid", "modelDataUuid"].includes(String(entryItem.name));
          });
          !componentInstance.fields.length && componentInstance.schema && Array.isArray(componentInstance.schema.datasetFields) && componentInstance.schema.datasetFields.length && (componentInstance.fields = componentInstance.schema.datasetFields);
        case 13:
          return loopCursor.prev = 13, fieldValue === componentInstance.fieldsGeneration && (componentInstance.fieldsLoading = false), loopCursor.finish(13);
        case 16:
          componentInstance.fields.some(function (this: DynamicValue, entryItem?: DynamicValue) {
            return entryItem.name === componentInstance.chartDraft.categoryField;
          }) || (fieldValueEntry = componentInstance.fields.find(function (this: DynamicValue, entryItem?: DynamicValue) {
            return /time|date/i.test(entryItem.name);
          }), componentInstance.chartDraft.categoryField = fieldValueEntry ? fieldValueEntry.name : componentInstance.fields[0] && componentInstance.fields[0].name || "");
          componentInstance.numericFields.some(function (this: DynamicValue, entryItem?: DynamicValue) {
            return entryItem.name === componentInstance.datasetOptions.aggregateField;
          }) || (componentInstance.datasetOptions.aggregateField = componentInstance.numericFields[0] ? componentInstance.numericFields[0].name : "");
          fieldValueRecord = new Set(componentInstance.fields.map(function (this: DynamicValue, entryItem?: DynamicValue) {
            return entryItem.name;
          }));
          (fieldValueValue = (componentInstance.chartDraft.valueFields || []).filter(function (this: DynamicValue, entryItem?: DynamicValue) {
            return fieldValueRecord.has(entryItem);
          })).length ? componentInstance.chartDraft.valueFields = fieldValueValue : (fieldValueResult = componentInstance.fields.filter(function (this: DynamicValue, entryItem?: DynamicValue) {
            return "number" === entryItem.type || "numeric" === entryItem.type;
          }).map(function (this: DynamicValue, entryItem?: DynamicValue) {
            return entryItem.name;
          }), componentInstance.chartDraft.valueFields = fieldValueResult.length ? fieldValueResult.slice(0, 2) : componentInstance.fields[0] ? [componentInstance.fields[0].name] : []);
          componentInstance.pruneConditionRules();
        case 22:
        case "end":
          return loopCursor.stop();
      }
    }, resolveValue, null, [[2,, 13, 16]]);
  }))();
}
export function applyExternalFields(this: DynamicValue, fieldValue?: DynamicValue) {
  var componentInstance: DynamicValue = this;
  if (this.fields = Array.isArray(fieldValue) ? fieldValue : [], this.editor && "function" == typeof this.editor.setFields && this.editor.setFields(this.fields), !this.fields.some(function (this: DynamicValue, entryItem?: DynamicValue) {
    return entryItem.name === componentInstance.chartDraft.categoryField;
  })) {
    var findValue: DynamicValue = this.fields.find(function (this: DynamicValue, entryItem?: DynamicValue) {
      return /time|date/i.test(entryItem.name);
    });
    this.chartDraft.categoryField = findValue ? findValue.name : this.fields[0] && this.fields[0].name || "";
  }
  this.numericFields.some(function (this: DynamicValue, entryItem?: DynamicValue) {
    return entryItem.name === componentInstance.datasetOptions.aggregateField;
  }) || (this.datasetOptions.aggregateField = this.numericFields[0] ? this.numericFields[0].name : "");
  this.pruneConditionRules();
}
export function changeDataset(this: DynamicValue) {
  var componentInstance: DynamicValue = this;
  return runTask(getTaskRuntime().mark(function resolveValue(this: DynamicValue) {
    return getTaskRuntime().wrap(function (this: DynamicValue, loopCursor?: DynamicValue) {
      for (;;) switch (loopCursor.prev = loopCursor.next) {
        case 0:
          return componentInstance.invalidatePreview(), componentInstance.fieldSearch = "", componentInstance.selectedSchemeUuid = void 0, componentInstance.schemeParameterValues = {}, componentInstance.datasetOptions.dataUuids = [], componentInstance.isExternalDataset || (componentInstance.datasetOptions.externalTable = "", componentInstance.datasetOptions.externalColumns = [], componentInstance.datasetOptions.externalTimeColumn = "", componentInstance.datasetOptions.externalDeviceColumn = "", componentInstance.datasetOptions.externalDataColumn = "", componentInstance.datasetOptions.externalSql = "", componentInstance.datasetOptions.externalSqlMode = false), loopCursor.next = 8, componentInstance.loadFields();
        case 8:
          return componentInstance.editor && "function" == typeof componentInstance.editor.setFields && componentInstance.editor.setFields(componentInstance.fields), loopCursor.next = 11, componentInstance.loadPreviewRows();
        case 11:
          componentInstance.scheduleRefresh();
        case 12:
        case "end":
          return loopCursor.stop();
      }
    }, resolveValue);
  }))();
}
export function loadPreviewRows(this: DynamicValue) {
  var componentInstance: DynamicValue = this;
  return runTask(getTaskRuntime().mark(function resolveValue(this: DynamicValue) {
    var fieldValueMessage: DynamicValue, fieldValueTask: DynamicValue, fieldValueStep: DynamicValue, fieldValueFrame: DynamicValue, fieldValueTab: DynamicValue;
    return getTaskRuntime().wrap(function (this: DynamicValue, loopCursor?: DynamicValue) {
      for (;;) switch (loopCursor.prev = loopCursor.next) {
        case 0:
          if (fieldValueMessage = ++componentInstance.previewQueryGeneration, componentInstance.previewLoading = true, componentInstance.previewError = "", loopCursor.prev = 3, fieldValueTask = chartRangeOptions.createChartRangeSelection(componentInstance.datasetOptions, componentInstance.serialiseParameters(), componentInstance.schemeParameterValues), !componentInstance.isExternalDataset || fieldValueTask.externalTable || fieldValueTask.externalSql) {
            loopCursor.next = 7;
            break;
          }
          throw new Error("请先选择外部数据表或输入 SQL 查询");
        case 7:
          return loopCursor.next = 9, customReportApi.customReportDatasetPreview(chartRangeOptions.buildChartRangeParams(componentInstance.dataset, mergeRecords(mergeRecords({}, fieldValueTask), {}, {
            limit: fieldValueTask.limit
          }), {
            range: fieldValueTask.range
          }));
        case 9:
          if (fieldValueStep = loopCursor.sent, fieldValueMessage === componentInstance.previewQueryGeneration) {
            loopCursor.next = 12;
            break;
          }
          return loopCursor.abrupt("return", false);
        case 12:
          if ((fieldValueFrame = fieldValueStep && fieldValueStep.data) && Number(fieldValueFrame.code) === 0) {
            loopCursor.next = 16;
            break;
          }
          throw fieldValueTab = fieldValueFrame && void 0 !== fieldValueFrame.code ? "（错误码 ".concat(fieldValueFrame.code, "）") : "", new Error(fieldValueFrame && (fieldValueFrame.error || fieldValueFrame.msg) || "数据预览失败".concat(fieldValueTab));
        case 16:
          if (componentInstance.rawPreviewRows = Array.isArray(fieldValueFrame.rows) ? fieldValueFrame.rows.map(function (this: DynamicValue, entryItem?: DynamicValue, itemIndex?: DynamicValue) {
            return mergeRecords(mergeRecords({}, entryItem), {}, {
              _row: itemIndex
            });
          }) : [], componentInstance.previewComplete = false !== fieldValueFrame.complete && !fieldValueFrame.truncated, componentInstance.previewAggregated = Boolean(fieldValueFrame.aggregated), componentInstance.previewSourceRows = Number(fieldValueFrame.sourceRows) || componentInstance.rawPreviewRows.length, !fieldValueTask.aggregate || "none" === fieldValueTask.aggregate || componentInstance.previewAggregated) {
            loopCursor.next = 22;
            break;
          }
          throw new Error("统计服务未返回完整统计结果，请更新服务端后重试");
        case 22:
          return componentInstance.previewRows = componentInstance.rawPreviewRows, componentInstance.editor && componentInstance.editor.updatePreviewRows && componentInstance.editor.updatePreviewRows(componentInstance.previewRows), loopCursor.abrupt("return", true);
        case 27:
          if (loopCursor.prev = 27, loopCursor.t0 = loopCursor.catch(3), fieldValueMessage === componentInstance.previewQueryGeneration) {
            loopCursor.next = 31;
            break;
          }
          return loopCursor.abrupt("return", false);
        case 31:
          return componentInstance.rawPreviewRows = [], componentInstance.previewRows = [], componentInstance.editor && "function" == typeof componentInstance.editor.updatePreviewRows && componentInstance.editor.updatePreviewRows([]), componentInstance.previewError = loopCursor.t0.message || "数据预览失败", loopCursor.abrupt("return", false);
        case 36:
          return loopCursor.prev = 36, fieldValueMessage === componentInstance.previewQueryGeneration && (componentInstance.previewLoading = false), loopCursor.finish(36);
        case 39:
        case "end":
          return loopCursor.stop();
      }
    }, resolveValue, null, [[3, 27, 36, 39]]);
  }))();
}