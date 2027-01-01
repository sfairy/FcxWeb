// any-boundary: extracted report field and preview-row logic
import * as regeneratorRuntime from "regenerator-runtime/runtime";
import * as asyncToGenerator from "@babel/runtime/helpers/asyncToGenerator";
import extendsHelper from "@babel/runtime/helpers/esm/extends";
import * as customReportApi from "@/api/services/CustomReportApi";
import * as chartRangeOptions from "@/utils/modules/ChartRangeOptions";
export function loadFields(this: any) {
      var componentInstanceAuxiliary = this;
      return asyncToGenerator.a(regeneratorRuntime.a().mark(function resolveValueQuinary(this: any) {
        var currentValueUpdated: any, currentValueValidated: any, currentValueWorking: any, currentValueSecondaryEntry: any, currentValueSecondaryRecord: any, currentValueSecondaryValue: any, currentValueSecondaryResult: any;
        return regeneratorRuntime.a().wrap(function(this: any, iteratorStateQuaternary?: any) {
          for (;;) switch (iteratorStateQuaternary.prev = iteratorStateQuaternary.next) {
            case 0:
              return currentValueUpdated = ++componentInstanceAuxiliary.fieldsGeneration, componentInstanceAuxiliary.fieldsLoading = true, iteratorStateQuaternary.prev = 2, iteratorStateQuaternary.next = 5, customReportApi.customReportDatasetFields(componentInstanceAuxiliary.dataset, {
                table: componentInstanceAuxiliary.datasetOptions.externalTable
              });
            case 5:
              if (currentValueValidated = iteratorStateQuaternary.sent, currentValueUpdated === componentInstanceAuxiliary.fieldsGeneration) {
                iteratorStateQuaternary.next = 8;
                break;
              }
              return iteratorStateQuaternary.abrupt("return");
            case 8:
              if (currentValueValidated.data && Number(currentValueValidated.data.code) === 0) {
                iteratorStateQuaternary.next = 10;
                break;
              }
              throw new Error("字段读取失败");
            case 10:
              currentValueWorking = currentValueValidated.data && Array.isArray(currentValueValidated.data.fields) ? currentValueValidated.data.fields : [];
              componentInstanceAuxiliary.fields = currentValueWorking.filter(function(this: any, entryItemKeyed?: any) {
                return !["deviceUuid", "modelDataUuid"].includes(String(entryItemKeyed.name));
              });
              !componentInstanceAuxiliary.fields.length && componentInstanceAuxiliary.schema && Array.isArray(componentInstanceAuxiliary.schema.datasetFields) && componentInstanceAuxiliary.schema.datasetFields.length && (componentInstanceAuxiliary.fields = componentInstanceAuxiliary.schema.datasetFields);
            case 13:
              return iteratorStateQuaternary.prev = 13, currentValueUpdated === componentInstanceAuxiliary.fieldsGeneration && (componentInstanceAuxiliary.fieldsLoading = false), iteratorStateQuaternary.finish(13);
            case 16:
              componentInstanceAuxiliary.fields.some(function(this: any, entryItemLinked?: any) {
                return entryItemLinked.name === componentInstanceAuxiliary.chartDraft.categoryField;
              }) || (currentValueSecondaryEntry = componentInstanceAuxiliary.fields.find(function(this: any, entryItemLocal?: any) {
                return /time|date/i.test(entryItemLocal.name);
              }), componentInstanceAuxiliary.chartDraft.categoryField = currentValueSecondaryEntry ? currentValueSecondaryEntry.name : componentInstanceAuxiliary.fields[0] && componentInstanceAuxiliary.fields[0].name || "");
              componentInstanceAuxiliary.numericFields.some(function(this: any, entryItemMapped?: any) {
                return entryItemMapped.name === componentInstanceAuxiliary.datasetOptions.aggregateField;
              }) || (componentInstanceAuxiliary.datasetOptions.aggregateField = componentInstanceAuxiliary.numericFields[0] ? componentInstanceAuxiliary.numericFields[0].name : "");
              currentValueSecondaryRecord = new Set(componentInstanceAuxiliary.fields.map(function(this: any, entryItemMerged?: any) {
                return entryItemMerged.name;
              }));
              (currentValueSecondaryValue = (componentInstanceAuxiliary.chartDraft.valueFields || []).filter(function(this: any, entryItemNested?: any) {
                return currentValueSecondaryRecord.has(entryItemNested);
              })).length ? componentInstanceAuxiliary.chartDraft.valueFields = currentValueSecondaryValue : (currentValueSecondaryResult = componentInstanceAuxiliary.fields.filter(function(this: any, entryItemNormalized?: any) {
                return "number" === entryItemNormalized.type || "numeric" === entryItemNormalized.type;
              }).map(function(this: any, entryItemOrdered?: any) {
                return entryItemOrdered.name;
              }), componentInstanceAuxiliary.chartDraft.valueFields = currentValueSecondaryResult.length ? currentValueSecondaryResult.slice(0, 2) : componentInstanceAuxiliary.fields[0] ? [componentInstanceAuxiliary.fields[0].name] : []);
              componentInstanceAuxiliary.pruneConditionRules();
            case 22:
            case "end":
              return iteratorStateQuaternary.stop();
          }
        }, resolveValueQuinary, null, [[2,, 13, 16]]);
      }))();
}
export function applyExternalFields(this: any, fieldValueSecondary?: any) {
      var componentInstanceComputed = this;
      if (this.fields = Array.isArray(fieldValueSecondary) ? fieldValueSecondary : [], this.editor && "function" == typeof this.editor.setFields && this.editor.setFields(this.fields), !this.fields.some(function(this: any, entryItemQueued?: any) {
        return entryItemQueued.name === componentInstanceComputed.chartDraft.categoryField;
      })) {
        var findValueTertiary = this.fields.find(function(this: any, entryItemReceived?: any) {
          return /time|date/i.test(entryItemReceived.name);
        });
        this.chartDraft.categoryField = findValueTertiary ? findValueTertiary.name : this.fields[0] && this.fields[0].name || "";
      }
      this.numericFields.some(function(this: any, entryItemResolved?: any) {
        return entryItemResolved.name === componentInstanceComputed.datasetOptions.aggregateField;
      }) || (this.datasetOptions.aggregateField = this.numericFields[0] ? this.numericFields[0].name : "");
      this.pruneConditionRules();
}
export function changeDataset(this: any) {
      var componentInstanceCurrent = this;
      return asyncToGenerator.a(regeneratorRuntime.a().mark(function resolveValueCandidate(this: any) {
        return regeneratorRuntime.a().wrap(function(this: any, iteratorStateCached?: any) {
          for (;;) switch (iteratorStateCached.prev = iteratorStateCached.next) {
            case 0:
              return componentInstanceCurrent.invalidatePreview(), componentInstanceCurrent.fieldSearch = "", componentInstanceCurrent.selectedSchemeUuid = void 0, componentInstanceCurrent.schemeParameterValues = {}, componentInstanceCurrent.datasetOptions.dataUuids = [], componentInstanceCurrent.isExternalDataset || (componentInstanceCurrent.datasetOptions.externalTable = "", componentInstanceCurrent.datasetOptions.externalColumns = [], componentInstanceCurrent.datasetOptions.externalTimeColumn = "", componentInstanceCurrent.datasetOptions.externalDeviceColumn = "", componentInstanceCurrent.datasetOptions.externalDataColumn = "", componentInstanceCurrent.datasetOptions.externalSql = "", componentInstanceCurrent.datasetOptions.externalSqlMode = false), iteratorStateCached.next = 8, componentInstanceCurrent.loadFields();
            case 8:
              return componentInstanceCurrent.editor && "function" == typeof componentInstanceCurrent.editor.setFields && componentInstanceCurrent.editor.setFields(componentInstanceCurrent.fields), iteratorStateCached.next = 11, componentInstanceCurrent.loadPreviewRows();
            case 11:
              componentInstanceCurrent.scheduleRefresh();
            case 12:
            case "end":
              return iteratorStateCached.stop();
          }
        }, resolveValueCandidate);
      }))();
}
export function loadPreviewRows(this: any) {
      var componentInstanceDerived = this;
      return asyncToGenerator.a(regeneratorRuntime.a().mark(function resolveValueCaptured(this: any) {
        var currentValueSecondaryMessage: any, currentValueSecondaryTask: any, currentValueSecondaryStep: any, currentValueSecondaryFrame: any, currentValueSecondaryTab: any;
        return regeneratorRuntime.a().wrap(function(this: any, iteratorStateCandidate?: any) {
          for (;;) switch (iteratorStateCandidate.prev = iteratorStateCandidate.next) {
            case 0:
              if (currentValueSecondaryMessage = ++componentInstanceDerived.previewQueryGeneration, componentInstanceDerived.previewLoading = true, componentInstanceDerived.previewError = "", iteratorStateCandidate.prev = 3, currentValueSecondaryTask = chartRangeOptions.createChartRangeSelection(componentInstanceDerived.datasetOptions, componentInstanceDerived.serialiseParameters(), componentInstanceDerived.schemeParameterValues), !componentInstanceDerived.isExternalDataset || currentValueSecondaryTask.externalTable || currentValueSecondaryTask.externalSql) {
                iteratorStateCandidate.next = 7;
                break;
              }
              throw new Error("请先选择外部数据表或输入 SQL 查询");
            case 7:
              return iteratorStateCandidate.next = 9, customReportApi.customReportDatasetPreview(chartRangeOptions.buildChartRangeParams(componentInstanceDerived.dataset, extendsHelper(extendsHelper({}, currentValueSecondaryTask), {}, {
                limit: currentValueSecondaryTask.limit
              }), {
                range: currentValueSecondaryTask.range
              }));
            case 9:
              if (currentValueSecondaryStep = iteratorStateCandidate.sent, currentValueSecondaryMessage === componentInstanceDerived.previewQueryGeneration) {
                iteratorStateCandidate.next = 12;
                break;
              }
              return iteratorStateCandidate.abrupt("return", false);
            case 12:
              if ((currentValueSecondaryFrame = currentValueSecondaryStep && currentValueSecondaryStep.data) && Number(currentValueSecondaryFrame.code) === 0) {
                iteratorStateCandidate.next = 16;
                break;
              }
              throw currentValueSecondaryTab = currentValueSecondaryFrame && void 0 !== currentValueSecondaryFrame.code ? "（错误码 ".concat(currentValueSecondaryFrame.code, "）") : "", new Error(currentValueSecondaryFrame && (currentValueSecondaryFrame.error || currentValueSecondaryFrame.msg) || "数据预览失败".concat(currentValueSecondaryTab));
            case 16:
              if (componentInstanceDerived.rawPreviewRows = Array.isArray(currentValueSecondaryFrame.rows) ? currentValueSecondaryFrame.rows.map(function(this: any, entryItemSelected?: any, itemIndexQuaternary?: any) {
                return extendsHelper(extendsHelper({}, entryItemSelected), {}, {
                  _row: itemIndexQuaternary
                });
              }) : [], componentInstanceDerived.previewComplete = false !== currentValueSecondaryFrame.complete && !currentValueSecondaryFrame.truncated, componentInstanceDerived.previewAggregated = Boolean(currentValueSecondaryFrame.aggregated), componentInstanceDerived.previewSourceRows = Number(currentValueSecondaryFrame.sourceRows) || componentInstanceDerived.rawPreviewRows.length, !currentValueSecondaryTask.aggregate || "none" === currentValueSecondaryTask.aggregate || componentInstanceDerived.previewAggregated) {
                iteratorStateCandidate.next = 22;
                break;
              }
              throw new Error("统计服务未返回完整统计结果，请更新服务端后重试");
            case 22:
              return componentInstanceDerived.previewRows = componentInstanceDerived.rawPreviewRows, componentInstanceDerived.editor && componentInstanceDerived.editor.updatePreviewRows && componentInstanceDerived.editor.updatePreviewRows(componentInstanceDerived.previewRows), iteratorStateCandidate.abrupt("return", true);
            case 27:
              if (iteratorStateCandidate.prev = 27, iteratorStateCandidate.t0 = iteratorStateCandidate.catch(3), currentValueSecondaryMessage === componentInstanceDerived.previewQueryGeneration) {
                iteratorStateCandidate.next = 31;
                break;
              }
              return iteratorStateCandidate.abrupt("return", false);
            case 31:
              return componentInstanceDerived.rawPreviewRows = [], componentInstanceDerived.previewRows = [], componentInstanceDerived.editor && "function" == typeof componentInstanceDerived.editor.updatePreviewRows && componentInstanceDerived.editor.updatePreviewRows([]), componentInstanceDerived.previewError = iteratorStateCandidate.t0.message || "数据预览失败", iteratorStateCandidate.abrupt("return", false);
            case 36:
              return iteratorStateCandidate.prev = 36, currentValueSecondaryMessage === componentInstanceDerived.previewQueryGeneration && (componentInstanceDerived.previewLoading = false), iteratorStateCandidate.finish(36);
            case 39:
            case "end":
              return iteratorStateCandidate.stop();
          }
        }, resolveValueCaptured, null, [[3, 27, 36, 39]]);
      }))();
}
