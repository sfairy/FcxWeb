import type { DynamicValue } from "@/types/dynamic";
import { getTaskRuntime } from "@/utils/common/task-runtime";
import { runTask } from "@/utils/common/task-runtime";
import { mergeRecords } from "@/utils/common/collection";
import * as customReportApi from "@/api/services/CustomReportApi";
import * as chartRangeOptions from "@/utils/modules/ChartRangeOptions";
export function loadFields(this: DynamicValue) {
  const ctx: DynamicValue = this;
return runTask(getTaskRuntime().mark(function resolveValue(this: DynamicValue) {
    var fieldValue: DynamicValue, fieldValue2: DynamicValue, fieldValue3: DynamicValue, fieldValueEntry: DynamicValue, fieldValueRecord: DynamicValue, fieldValueValue: DynamicValue, fieldValueResult: DynamicValue;
    return getTaskRuntime().wrap(function (this: DynamicValue, loopCursor?: DynamicValue) {
      for (;;) switch (loopCursor.prev = loopCursor.next) {
        case 0:
          return fieldValue = ++ctx.fieldsGeneration, ctx.fieldsLoading = true, loopCursor.prev = 2, loopCursor.next = 5, customReportApi.customReportDatasetFields(ctx.dataset, {
            table: ctx.datasetOptions.externalTable
          });
        case 5:
          if (fieldValue2 = loopCursor.sent, fieldValue === ctx.fieldsGeneration) {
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
          ctx.fields = fieldValue3.filter(function (this: DynamicValue, entryItem?: DynamicValue) {
            return !["deviceUuid", "modelDataUuid"].includes(String(entryItem.name));
          });
          !ctx.fields.length && ctx.schema && Array.isArray(ctx.schema.datasetFields) && ctx.schema.datasetFields.length && (ctx.fields = ctx.schema.datasetFields);
        case 13:
          return loopCursor.prev = 13, fieldValue === ctx.fieldsGeneration && (ctx.fieldsLoading = false), loopCursor.finish(13);
        case 16:
          ctx.fields.some(function (this: DynamicValue, entryItem?: DynamicValue) {
            return entryItem.name === ctx.chartDraft.categoryField;
          }) || (fieldValueEntry = ctx.fields.find(function (this: DynamicValue, entryItem?: DynamicValue) {
            return /time|date/i.test(entryItem.name);
          }), ctx.chartDraft.categoryField = fieldValueEntry ? fieldValueEntry.name : ctx.fields[0] && ctx.fields[0].name || "");
          ctx.numericFields.some(function (this: DynamicValue, entryItem?: DynamicValue) {
            return entryItem.name === ctx.datasetOptions.aggregateField;
          }) || (ctx.datasetOptions.aggregateField = ctx.numericFields[0] ? ctx.numericFields[0].name : "");
          fieldValueRecord = new Set(ctx.fields.map(function (this: DynamicValue, entryItem?: DynamicValue) {
            return entryItem.name;
          }));
          (fieldValueValue = (ctx.chartDraft.valueFields || []).filter(function (this: DynamicValue, entryItem?: DynamicValue) {
            return fieldValueRecord.has(entryItem);
          })).length ? ctx.chartDraft.valueFields = fieldValueValue : (fieldValueResult = ctx.fields.filter(function (this: DynamicValue, entryItem?: DynamicValue) {
            return "number" === entryItem.type || "numeric" === entryItem.type;
          }).map(function (this: DynamicValue, entryItem?: DynamicValue) {
            return entryItem.name;
          }), ctx.chartDraft.valueFields = fieldValueResult.length ? fieldValueResult.slice(0, 2) : ctx.fields[0] ? [ctx.fields[0].name] : []);
          ctx.pruneConditionRules();
        case 22:
        case "end":
          return loopCursor.stop();
      }
    }, resolveValue, null, [[2,, 13, 16]]);
  }))();
}
export function applyExternalFields(this: DynamicValue, fieldValue?: DynamicValue) {
  const ctx: DynamicValue = this;
if (this.fields = Array.isArray(fieldValue) ? fieldValue : [], this.editor && "function" == typeof this.editor.setFields && this.editor.setFields(this.fields), !this.fields.some(function (this: DynamicValue, entryItem?: DynamicValue) {
    return entryItem.name === ctx.chartDraft.categoryField;
  })) {
    var findValue: DynamicValue = this.fields.find(function (this: DynamicValue, entryItem?: DynamicValue) {
      return /time|date/i.test(entryItem.name);
    });
    this.chartDraft.categoryField = findValue ? findValue.name : this.fields[0] && this.fields[0].name || "";
  }
  this.numericFields.some(function (this: DynamicValue, entryItem?: DynamicValue) {
    return entryItem.name === ctx.datasetOptions.aggregateField;
  }) || (this.datasetOptions.aggregateField = this.numericFields[0] ? this.numericFields[0].name : "");
  this.pruneConditionRules();
}
export function changeDataset(this: DynamicValue) {
  const ctx: DynamicValue = this;
return runTask(getTaskRuntime().mark(function resolveValue(this: DynamicValue) {
    return getTaskRuntime().wrap(function (this: DynamicValue, loopCursor?: DynamicValue) {
      for (;;) switch (loopCursor.prev = loopCursor.next) {
        case 0:
          return ctx.invalidatePreview(), ctx.fieldSearch = "", ctx.selectedSchemeUuid = void 0, ctx.schemeParameterValues = {}, ctx.datasetOptions.dataUuids = [], ctx.isExternalDataset || (ctx.datasetOptions.externalTable = "", ctx.datasetOptions.externalColumns = [], ctx.datasetOptions.externalTimeColumn = "", ctx.datasetOptions.externalDeviceColumn = "", ctx.datasetOptions.externalDataColumn = "", ctx.datasetOptions.externalSql = "", ctx.datasetOptions.externalSqlMode = false), loopCursor.next = 8, ctx.loadFields();
        case 8:
          return ctx.editor && "function" == typeof ctx.editor.setFields && ctx.editor.setFields(ctx.fields), loopCursor.next = 11, ctx.loadPreviewRows();
        case 11:
          ctx.scheduleRefresh();
        case 12:
        case "end":
          return loopCursor.stop();
      }
    }, resolveValue);
  }))();
}
export function loadPreviewRows(this: DynamicValue) {
  const ctx: DynamicValue = this;
return runTask(getTaskRuntime().mark(function resolveValue(this: DynamicValue) {
    var fieldValueMessage: DynamicValue, fieldValueTask: DynamicValue, fieldValueStep: DynamicValue, fieldValueFrame: DynamicValue, fieldValueTab: DynamicValue;
    return getTaskRuntime().wrap(function (this: DynamicValue, loopCursor?: DynamicValue) {
      for (;;) switch (loopCursor.prev = loopCursor.next) {
        case 0:
          if (fieldValueMessage = ++ctx.previewQueryGeneration, ctx.previewLoading = true, ctx.previewError = "", loopCursor.prev = 3, fieldValueTask = chartRangeOptions.createChartRangeSelection(ctx.datasetOptions, ctx.serialiseParameters(), ctx.schemeParameterValues), !ctx.isExternalDataset || fieldValueTask.externalTable || fieldValueTask.externalSql) {
            loopCursor.next = 7;
            break;
          }
          throw new Error("请先选择外部数据表或输入 SQL 查询");
        case 7:
          return loopCursor.next = 9, customReportApi.customReportDatasetPreview(chartRangeOptions.buildChartRangeParams(ctx.dataset, mergeRecords(mergeRecords({}, fieldValueTask), {}, {
            limit: fieldValueTask.limit
          }), {
            range: fieldValueTask.range
          }));
        case 9:
          if (fieldValueStep = loopCursor.sent, fieldValueMessage === ctx.previewQueryGeneration) {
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
          if (ctx.rawPreviewRows = Array.isArray(fieldValueFrame.rows) ? fieldValueFrame.rows.map(function (this: DynamicValue, entryItem?: DynamicValue, itemIndex?: DynamicValue) {
            return mergeRecords(mergeRecords({}, entryItem), {}, {
              _row: itemIndex
            });
          }) : [], ctx.previewComplete = false !== fieldValueFrame.complete && !fieldValueFrame.truncated, ctx.previewAggregated = Boolean(fieldValueFrame.aggregated), ctx.previewSourceRows = Number(fieldValueFrame.sourceRows) || ctx.rawPreviewRows.length, !fieldValueTask.aggregate || "none" === fieldValueTask.aggregate || ctx.previewAggregated) {
            loopCursor.next = 22;
            break;
          }
          throw new Error("统计服务未返回完整统计结果，请更新服务端后重试");
        case 22:
          return ctx.previewRows = ctx.rawPreviewRows, ctx.editor && ctx.editor.updatePreviewRows && ctx.editor.updatePreviewRows(ctx.previewRows), loopCursor.abrupt("return", true);
        case 27:
          if (loopCursor.prev = 27, loopCursor.t0 = loopCursor.catch(3), fieldValueMessage === ctx.previewQueryGeneration) {
            loopCursor.next = 31;
            break;
          }
          return loopCursor.abrupt("return", false);
        case 31:
          return ctx.rawPreviewRows = [], ctx.previewRows = [], ctx.editor && "function" == typeof ctx.editor.updatePreviewRows && ctx.editor.updatePreviewRows([]), ctx.previewError = loopCursor.t0.message || "数据预览失败", loopCursor.abrupt("return", false);
        case 36:
          return loopCursor.prev = 36, fieldValueMessage === ctx.previewQueryGeneration && (ctx.previewLoading = false), loopCursor.finish(36);
        case 39:
        case "end":
          return loopCursor.stop();
      }
    }, resolveValue, null, [[3, 27, 36, 39]]);
  }))();
}