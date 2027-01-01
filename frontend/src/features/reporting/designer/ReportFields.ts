import type { DynamicValue } from "@/types/dynamic";
import { getTaskRuntime } from "@/utils/common/task-runtime";
import { runTask } from "@/utils/common/task-runtime";
import { mergeRecords } from "@/utils/common/collection";
import * as customReportApi from "@/api/services/CustomReportApi";
import * as chartRangeOptions from "@/utils/modules/ChartRangeOptions";
export function loadFields(this: DynamicValue) {
  var componentInstanceAuxiliary = this;
  return runTask(getTaskRuntime().mark(function resolveValueQuinary(this: DynamicValue) {
    var currentFieldValueUpdated: DynamicValue, currentFieldValueValidated: DynamicValue, currentFieldValueWorking: DynamicValue, currentFieldValueSecondaryEntry: DynamicValue, currentFieldValueSecondaryRecord: DynamicValue, currentFieldValueSecondaryValue: DynamicValue, currentFieldValueSecondaryResult: DynamicValue;
    return getTaskRuntime().wrap(function (this: DynamicValue, loopCursorQuaternary?: DynamicValue) {
      for (;;) switch (loopCursorQuaternary.prev = loopCursorQuaternary.next) {
        case 0:
          return currentFieldValueUpdated = ++componentInstanceAuxiliary.fieldsGeneration, componentInstanceAuxiliary.fieldsLoading = true, loopCursorQuaternary.prev = 2, loopCursorQuaternary.next = 5, customReportApi.customReportDatasetFields(componentInstanceAuxiliary.dataset, {
            table: componentInstanceAuxiliary.datasetOptions.externalTable
          });
        case 5:
          if (currentFieldValueValidated = loopCursorQuaternary.sent, currentFieldValueUpdated === componentInstanceAuxiliary.fieldsGeneration) {
            loopCursorQuaternary.next = 8;
            break;
          }
          return loopCursorQuaternary.abrupt("return");
        case 8:
          if (currentFieldValueValidated.data && Number(currentFieldValueValidated.data.code) === 0) {
            loopCursorQuaternary.next = 10;
            break;
          }
          throw new Error("字段读取失败");
        case 10:
          currentFieldValueWorking = currentFieldValueValidated.data && Array.isArray(currentFieldValueValidated.data.fields) ? currentFieldValueValidated.data.fields : [];
          componentInstanceAuxiliary.fields = currentFieldValueWorking.filter(function (this: DynamicValue, entryItemKeyed?: DynamicValue) {
            return !["deviceUuid", "modelDataUuid"].includes(String(entryItemKeyed.name));
          });
          !componentInstanceAuxiliary.fields.length && componentInstanceAuxiliary.schema && Array.isArray(componentInstanceAuxiliary.schema.datasetFields) && componentInstanceAuxiliary.schema.datasetFields.length && (componentInstanceAuxiliary.fields = componentInstanceAuxiliary.schema.datasetFields);
        case 13:
          return loopCursorQuaternary.prev = 13, currentFieldValueUpdated === componentInstanceAuxiliary.fieldsGeneration && (componentInstanceAuxiliary.fieldsLoading = false), loopCursorQuaternary.finish(13);
        case 16:
          componentInstanceAuxiliary.fields.some(function (this: DynamicValue, entryItemLinked?: DynamicValue) {
            return entryItemLinked.name === componentInstanceAuxiliary.chartDraft.categoryField;
          }) || (currentFieldValueSecondaryEntry = componentInstanceAuxiliary.fields.find(function (this: DynamicValue, entryItemLocal?: DynamicValue) {
            return /time|date/i.test(entryItemLocal.name);
          }), componentInstanceAuxiliary.chartDraft.categoryField = currentFieldValueSecondaryEntry ? currentFieldValueSecondaryEntry.name : componentInstanceAuxiliary.fields[0] && componentInstanceAuxiliary.fields[0].name || "");
          componentInstanceAuxiliary.numericFields.some(function (this: DynamicValue, entryItemMapped?: DynamicValue) {
            return entryItemMapped.name === componentInstanceAuxiliary.datasetOptions.aggregateField;
          }) || (componentInstanceAuxiliary.datasetOptions.aggregateField = componentInstanceAuxiliary.numericFields[0] ? componentInstanceAuxiliary.numericFields[0].name : "");
          currentFieldValueSecondaryRecord = new Set(componentInstanceAuxiliary.fields.map(function (this: DynamicValue, entryItemMerged?: DynamicValue) {
            return entryItemMerged.name;
          }));
          (currentFieldValueSecondaryValue = (componentInstanceAuxiliary.chartDraft.valueFields || []).filter(function (this: DynamicValue, entryItemNested?: DynamicValue) {
            return currentFieldValueSecondaryRecord.has(entryItemNested);
          })).length ? componentInstanceAuxiliary.chartDraft.valueFields = currentFieldValueSecondaryValue : (currentFieldValueSecondaryResult = componentInstanceAuxiliary.fields.filter(function (this: DynamicValue, entryItemNormalized?: DynamicValue) {
            return "number" === entryItemNormalized.type || "numeric" === entryItemNormalized.type;
          }).map(function (this: DynamicValue, entryItemOrdered?: DynamicValue) {
            return entryItemOrdered.name;
          }), componentInstanceAuxiliary.chartDraft.valueFields = currentFieldValueSecondaryResult.length ? currentFieldValueSecondaryResult.slice(0, 2) : componentInstanceAuxiliary.fields[0] ? [componentInstanceAuxiliary.fields[0].name] : []);
          componentInstanceAuxiliary.pruneConditionRules();
        case 22:
        case "end":
          return loopCursorQuaternary.stop();
      }
    }, resolveValueQuinary, null, [[2,, 13, 16]]);
  }))();
}
export function applyExternalFields(this: DynamicValue, fieldValueSecondary?: DynamicValue) {
  var componentInstanceComputed = this;
  if (this.fields = Array.isArray(fieldValueSecondary) ? fieldValueSecondary : [], this.editor && "function" == typeof this.editor.setFields && this.editor.setFields(this.fields), !this.fields.some(function (this: DynamicValue, entryItemQueued?: DynamicValue) {
    return entryItemQueued.name === componentInstanceComputed.chartDraft.categoryField;
  })) {
    var findValueTertiary = this.fields.find(function (this: DynamicValue, entryItemReceived?: DynamicValue) {
      return /time|date/i.test(entryItemReceived.name);
    });
    this.chartDraft.categoryField = findValueTertiary ? findValueTertiary.name : this.fields[0] && this.fields[0].name || "";
  }
  this.numericFields.some(function (this: DynamicValue, entryItemResolved?: DynamicValue) {
    return entryItemResolved.name === componentInstanceComputed.datasetOptions.aggregateField;
  }) || (this.datasetOptions.aggregateField = this.numericFields[0] ? this.numericFields[0].name : "");
  this.pruneConditionRules();
}
export function changeDataset(this: DynamicValue) {
  var componentInstanceCurrent = this;
  return runTask(getTaskRuntime().mark(function resolveValueCandidate(this: DynamicValue) {
    return getTaskRuntime().wrap(function (this: DynamicValue, loopCursorCached?: DynamicValue) {
      for (;;) switch (loopCursorCached.prev = loopCursorCached.next) {
        case 0:
          return componentInstanceCurrent.invalidatePreview(), componentInstanceCurrent.fieldSearch = "", componentInstanceCurrent.selectedSchemeUuid = void 0, componentInstanceCurrent.schemeParameterValues = {}, componentInstanceCurrent.datasetOptions.dataUuids = [], componentInstanceCurrent.isExternalDataset || (componentInstanceCurrent.datasetOptions.externalTable = "", componentInstanceCurrent.datasetOptions.externalColumns = [], componentInstanceCurrent.datasetOptions.externalTimeColumn = "", componentInstanceCurrent.datasetOptions.externalDeviceColumn = "", componentInstanceCurrent.datasetOptions.externalDataColumn = "", componentInstanceCurrent.datasetOptions.externalSql = "", componentInstanceCurrent.datasetOptions.externalSqlMode = false), loopCursorCached.next = 8, componentInstanceCurrent.loadFields();
        case 8:
          return componentInstanceCurrent.editor && "function" == typeof componentInstanceCurrent.editor.setFields && componentInstanceCurrent.editor.setFields(componentInstanceCurrent.fields), loopCursorCached.next = 11, componentInstanceCurrent.loadPreviewRows();
        case 11:
          componentInstanceCurrent.scheduleRefresh();
        case 12:
        case "end":
          return loopCursorCached.stop();
      }
    }, resolveValueCandidate);
  }))();
}
export function loadPreviewRows(this: DynamicValue) {
  var componentInstanceDerived = this;
  return runTask(getTaskRuntime().mark(function resolveValueCaptured(this: DynamicValue) {
    var currentFieldValueSecondaryMessage: DynamicValue, currentFieldValueSecondaryTask: DynamicValue, currentFieldValueSecondaryStep: DynamicValue, currentFieldValueSecondaryFrame: DynamicValue, currentFieldValueSecondaryTab: DynamicValue;
    return getTaskRuntime().wrap(function (this: DynamicValue, loopCursorCandidate?: DynamicValue) {
      for (;;) switch (loopCursorCandidate.prev = loopCursorCandidate.next) {
        case 0:
          if (currentFieldValueSecondaryMessage = ++componentInstanceDerived.previewQueryGeneration, componentInstanceDerived.previewLoading = true, componentInstanceDerived.previewError = "", loopCursorCandidate.prev = 3, currentFieldValueSecondaryTask = chartRangeOptions.createChartRangeSelection(componentInstanceDerived.datasetOptions, componentInstanceDerived.serialiseParameters(), componentInstanceDerived.schemeParameterValues), !componentInstanceDerived.isExternalDataset || currentFieldValueSecondaryTask.externalTable || currentFieldValueSecondaryTask.externalSql) {
            loopCursorCandidate.next = 7;
            break;
          }
          throw new Error("请先选择外部数据表或输入 SQL 查询");
        case 7:
          return loopCursorCandidate.next = 9, customReportApi.customReportDatasetPreview(chartRangeOptions.buildChartRangeParams(componentInstanceDerived.dataset, mergeRecords(mergeRecords({}, currentFieldValueSecondaryTask), {}, {
            limit: currentFieldValueSecondaryTask.limit
          }), {
            range: currentFieldValueSecondaryTask.range
          }));
        case 9:
          if (currentFieldValueSecondaryStep = loopCursorCandidate.sent, currentFieldValueSecondaryMessage === componentInstanceDerived.previewQueryGeneration) {
            loopCursorCandidate.next = 12;
            break;
          }
          return loopCursorCandidate.abrupt("return", false);
        case 12:
          if ((currentFieldValueSecondaryFrame = currentFieldValueSecondaryStep && currentFieldValueSecondaryStep.data) && Number(currentFieldValueSecondaryFrame.code) === 0) {
            loopCursorCandidate.next = 16;
            break;
          }
          throw currentFieldValueSecondaryTab = currentFieldValueSecondaryFrame && void 0 !== currentFieldValueSecondaryFrame.code ? "（错误码 ".concat(currentFieldValueSecondaryFrame.code, "）") : "", new Error(currentFieldValueSecondaryFrame && (currentFieldValueSecondaryFrame.error || currentFieldValueSecondaryFrame.msg) || "数据预览失败".concat(currentFieldValueSecondaryTab));
        case 16:
          if (componentInstanceDerived.rawPreviewRows = Array.isArray(currentFieldValueSecondaryFrame.rows) ? currentFieldValueSecondaryFrame.rows.map(function (this: DynamicValue, entryItemSelected?: DynamicValue, itemIndexQuaternary?: DynamicValue) {
            return mergeRecords(mergeRecords({}, entryItemSelected), {}, {
              _row: itemIndexQuaternary
            });
          }) : [], componentInstanceDerived.previewComplete = false !== currentFieldValueSecondaryFrame.complete && !currentFieldValueSecondaryFrame.truncated, componentInstanceDerived.previewAggregated = Boolean(currentFieldValueSecondaryFrame.aggregated), componentInstanceDerived.previewSourceRows = Number(currentFieldValueSecondaryFrame.sourceRows) || componentInstanceDerived.rawPreviewRows.length, !currentFieldValueSecondaryTask.aggregate || "none" === currentFieldValueSecondaryTask.aggregate || componentInstanceDerived.previewAggregated) {
            loopCursorCandidate.next = 22;
            break;
          }
          throw new Error("统计服务未返回完整统计结果，请更新服务端后重试");
        case 22:
          return componentInstanceDerived.previewRows = componentInstanceDerived.rawPreviewRows, componentInstanceDerived.editor && componentInstanceDerived.editor.updatePreviewRows && componentInstanceDerived.editor.updatePreviewRows(componentInstanceDerived.previewRows), loopCursorCandidate.abrupt("return", true);
        case 27:
          if (loopCursorCandidate.prev = 27, loopCursorCandidate.t0 = loopCursorCandidate.catch(3), currentFieldValueSecondaryMessage === componentInstanceDerived.previewQueryGeneration) {
            loopCursorCandidate.next = 31;
            break;
          }
          return loopCursorCandidate.abrupt("return", false);
        case 31:
          return componentInstanceDerived.rawPreviewRows = [], componentInstanceDerived.previewRows = [], componentInstanceDerived.editor && "function" == typeof componentInstanceDerived.editor.updatePreviewRows && componentInstanceDerived.editor.updatePreviewRows([]), componentInstanceDerived.previewError = loopCursorCandidate.t0.message || "数据预览失败", loopCursorCandidate.abrupt("return", false);
        case 36:
          return loopCursorCandidate.prev = 36, currentFieldValueSecondaryMessage === componentInstanceDerived.previewQueryGeneration && (componentInstanceDerived.previewLoading = false), loopCursorCandidate.finish(36);
        case 39:
        case "end":
          return loopCursorCandidate.stop();
      }
    }, resolveValueCaptured, null, [[3, 27, 36, 39]]);
  }))();
}