
import type { DynamicValue } from "@/types/dynamic";
import { dayjs } from "@/utils/date";
const computedValue = dayjs;
function handleAction(this: DynamicValue) {
  return {
    range: "last24h",
    periodType: "day",
    periodDate: computedValue().format("YYYY-MM-DD"),
    periodOffset: 0,
    shiftName: "day",
    shift: {
      start: "08:00",
      end: "20:00"
    },
    deviceUuids: [],
    dataUuids: [],
    groupBy: "none",
    aggregate: "none",
    aggregateField: "dataValue",
    sampleIntervalSeconds: 0,
    externalTable: "",
    externalColumns: [],
    externalTimeColumn: "",
    externalDeviceColumn: "",
    externalDataColumn: "",
    externalSql: "",
    externalSqlMode: false,
    limit: 200
  };
}
import * as excelImporterModule from "@/utils/modules/ExcelTemplateImporter";
import { toArray } from "@/utils/common/collection";
import { getTaskRuntime } from "@/utils/common/task-runtime";
import { runTask } from "@/utils/common/task-runtime";
import { mergeRecords } from "@/utils/common/collection";
import * as customReportApi from "@/api/services/CustomReportApi";
import * as reportExcelExporter from "@/utils/modules/ReportExcelExporter";
import * as reportTemplateWorkbook from "@/utils/modules/ReportTemplateWorkbook";
import { message as __message, confirm as __confirm, notification as __notification } from "@/utils/feedback";
import { nextTick as __nextTick } from "vue";
export function save(this: DynamicValue) {
  var componentInstanceExtended = this;
  return runTask(getTaskRuntime().mark(function resolveValueCompact(this: DynamicValue) {
    var currentFieldValueTertiaryRecord: DynamicValue, currentFieldValueTertiaryValue: DynamicValue, currentFieldValueTertiaryResult: DynamicValue, currentFieldValueTertiaryItem: DynamicValue, currentFieldValueTertiaryCandidate: DynamicValue, currentFieldValueTertiaryContext: DynamicValue, currentFieldValueTertiaryReference: DynamicValue, currentFieldValueTertiarySummary: DynamicValue;
    return getTaskRuntime().wrap(function (this: DynamicValue, loopCursorCombined?: DynamicValue) {
      for (;;) switch (loopCursorCombined.prev = loopCursorCombined.next) {
        case 0:
          if (componentInstanceExtended.editor && !componentInstanceExtended.saving) {
            loopCursorCombined.next = 2;
            break;
          }
          return loopCursorCombined.abrupt("return", false);
        case 2:
          if (componentInstanceExtended.saving = true, loopCursorCombined.prev = 3, String(componentInstanceExtended.report.name || "").trim()) {
            loopCursorCombined.next = 6;
            break;
          }
          throw new Error("请输入报表名称");
        case 6:
          return currentFieldValueTertiaryRecord = componentInstanceExtended.serialiseParameters(), currentFieldValueTertiaryValue = componentInstanceExtended.serialiseConditionRules(), loopCursorCombined.next = 10, componentInstanceExtended.editor.save({
            title: componentInstanceExtended.report.name,
            dataset: componentInstanceExtended.dataset,
            datasetOptions: componentInstanceExtended.datasetOptions,
            parameters: currentFieldValueTertiaryRecord,
            print: componentInstanceExtended.printOptions,
            runtime: componentInstanceExtended.runtimeOptions
          });
        case 10:
          if (currentFieldValueTertiaryResult = loopCursorCombined.sent, currentFieldValueTertiaryItem = new Set(componentInstanceExtended.fields.map(function (this: DynamicValue, entryItemSource?: DynamicValue) {
            return entryItemSource.name;
          })), !(currentFieldValueTertiaryCandidate = (currentFieldValueTertiaryResult.bindings && currentFieldValueTertiaryResult.bindings.fields || []).map(function (this: DynamicValue, entryItemStaged?: DynamicValue) {
            return entryItemStaged.field || entryItemStaged.name || entryItemStaged.key;
          }).filter(function (this: DynamicValue, entryItemTarget?: DynamicValue) {
            return entryItemTarget && !currentFieldValueTertiaryItem.has(entryItemTarget);
          })).length) {
            loopCursorCombined.next = 15;
            break;
          }
          throw new Error("当前数据集不存在字段：".concat(Array.from(new Set(currentFieldValueTertiaryCandidate)).join("、")));
        case 15:
          if (!(currentFieldValueTertiaryContext = currentFieldValueTertiaryValue.map(function (this: DynamicValue, entryItemTemporary?: DynamicValue) {
            return entryItemTemporary.field;
          }).filter(function (this: DynamicValue, entryItemUpdated?: DynamicValue) {
            return !currentFieldValueTertiaryItem.has(entryItemUpdated);
          })).length) {
            loopCursorCombined.next = 18;
            break;
          }
          throw new Error("条件格式引用了当前数据集不存在的字段：".concat(Array.from(new Set(currentFieldValueTertiaryContext)).join("、")));
        case 18:
          if (!(currentFieldValueTertiaryReference = (currentFieldValueTertiaryResult.charts || []).map(function (this: DynamicValue, entryItemValidated?: DynamicValue) {
            var derivedListTertiary = [entryItemValidated.categoryField].concat(toArray(Array.isArray(entryItemValidated.valueFields) ? entryItemValidated.valueFields : [])).filter(function (this: DynamicValue, entryItemWorking?: DynamicValue) {
              return entryItemWorking;
            }).filter(function (this: DynamicValue, entryItemSecondaryEntry?: DynamicValue) {
              return !currentFieldValueTertiaryItem.has(entryItemSecondaryEntry);
            });
            return derivedListTertiary.length ? "“".concat(entryItemValidated.title || entryItemValidated.type || "未命名图表", "”缺少：").concat(Array.from(new Set(derivedListTertiary)).join("、")) : "";
          }).filter(Boolean)).length) {
            loopCursorCombined.next = 21;
            break;
          }
          throw new Error("图表引用了当前数据集不存在的字段，请重新选择：".concat(currentFieldValueTertiaryReference.join("；")));
        case 21:
          return loopCursorCombined.next = 23, customReportApi.customReportTemplateTertiary(componentInstanceExtended.report.uuid, {
            name: componentInstanceExtended.report.name,
            description: componentInstanceExtended.report.description,
            groupUuid: componentInstanceExtended.report.groupUuid || "",
            status: componentInstanceExtended.report.status || "draft",
            schema: mergeRecords(mergeRecords({}, currentFieldValueTertiaryResult), {}, {
              parameters: currentFieldValueTertiaryRecord,
              conditionalRules: currentFieldValueTertiaryValue,
              datasetFields: componentInstanceExtended.fields,
              datasetOptions: mergeRecords(mergeRecords({}, componentInstanceExtended.datasetOptions), {}, {
                limit: Number(componentInstanceExtended.datasetOptions.limit) || 200
              }),
              runtime: mergeRecords({}, componentInstanceExtended.runtimeOptions),
              images: componentInstanceExtended.images,
              print: mergeRecords({}, componentInstanceExtended.printOptions)
            })
          });
        case 23:
          if ((currentFieldValueTertiarySummary = loopCursorCombined.sent).data && Number(currentFieldValueTertiarySummary.data.code) === 0) {
            loopCursorCombined.next = 26;
            break;
          }
          throw new Error(currentFieldValueTertiarySummary.data && (currentFieldValueTertiarySummary.data.error || currentFieldValueTertiarySummary.data.msg) || "保存失败");
        case 26:
          return currentFieldValueTertiarySummary.data && currentFieldValueTertiarySummary.data.data && (componentInstanceExtended.report = mergeRecords(mergeRecords({}, componentInstanceExtended.report), currentFieldValueTertiarySummary.data.data)), componentInstanceExtended.schema = mergeRecords(mergeRecords({}, currentFieldValueTertiaryResult), {}, {
            parameters: currentFieldValueTertiaryRecord,
            conditionalRules: currentFieldValueTertiaryValue,
            datasetFields: componentInstanceExtended.fields,
            datasetOptions: mergeRecords(mergeRecords({}, componentInstanceExtended.datasetOptions), {}, {
              limit: Number(componentInstanceExtended.datasetOptions.limit) || 200
            }),
            runtime: mergeRecords({}, componentInstanceExtended.runtimeOptions),
            images: componentInstanceExtended.images,
            print: mergeRecords({}, componentInstanceExtended.printOptions)
          }), __message.success(componentInstanceExtended.$t("customReport.designerSaveSuccess")), loopCursorCombined.abrupt("return", true);
        case 32:
          return loopCursorCombined.prev = 32, loopCursorCombined.t0 = loopCursorCombined.catch(3), __message.error(loopCursorCombined.t0.message || componentInstanceExtended.$t("customReport.designerSaveFailed")), loopCursorCombined.abrupt("return", false);
        case 36:
          return loopCursorCombined.prev = 36, componentInstanceExtended.saving = false, loopCursorCombined.finish(36);
        case 39:
        case "end":
          return loopCursorCombined.stop();
      }
    }, resolveValueCompact, null, [[3, 32, 36, 39]]);
  }))();
}
export function publish(this: DynamicValue) {
  var componentInstanceFallback = this;
  return runTask(getTaskRuntime().mark(function resolveValueComputed(this: DynamicValue) {
    var currentFieldValueTertiaryDetail: DynamicValue, currentFieldValueTertiaryPayload: DynamicValue;
    return getTaskRuntime().wrap(function (this: DynamicValue, loopCursorCompact?: DynamicValue) {
      for (;;) switch (loopCursorCompact.prev = loopCursorCompact.next) {
        case 0:
          if (componentInstanceFallback.editor && !componentInstanceFallback.saving && !componentInstanceFallback.publishing) {
            loopCursorCompact.next = 2;
            break;
          }
          return loopCursorCompact.abrupt("return", false);
        case 2:
          return loopCursorCompact.next = 4, componentInstanceFallback.save();
        case 4:
          if (loopCursorCompact.sent) {
            loopCursorCompact.next = 7;
            break;
          }
          return loopCursorCompact.abrupt("return", false);
        case 7:
          return componentInstanceFallback.publishing = true, loopCursorCompact.prev = 8, loopCursorCompact.next = 11, customReportApi.customReportTemplateQuaternary(componentInstanceFallback.report.uuid);
        case 11:
          if ((currentFieldValueTertiaryDetail = loopCursorCompact.sent).data && Number(currentFieldValueTertiaryDetail.data.code) === 0) {
            loopCursorCompact.next = 14;
            break;
          }
          throw new Error(currentFieldValueTertiaryDetail.data && (currentFieldValueTertiaryDetail.data.error || currentFieldValueTertiaryDetail.data.msg) || "发布失败");
        case 14:
          return (currentFieldValueTertiaryPayload = currentFieldValueTertiaryDetail.data && currentFieldValueTertiaryDetail.data.data) && (componentInstanceFallback.report = mergeRecords(mergeRecords({}, componentInstanceFallback.report), currentFieldValueTertiaryPayload)), __message.success(componentInstanceFallback.$t("customReport.designerPublishSuccess")), loopCursorCompact.abrupt("return", true);
        case 20:
          return loopCursorCompact.prev = 20, loopCursorCompact.t0 = loopCursorCompact.catch(8), __message.error(loopCursorCompact.t0.message || componentInstanceFallback.$t("customReport.designerPublishFailed")), loopCursorCompact.abrupt("return", false);
        case 24:
          return loopCursorCompact.prev = 24, componentInstanceFallback.publishing = false, loopCursorCompact.finish(24);
        case 27:
        case "end":
          return loopCursorCompact.stop();
      }
    }, resolveValueComputed, null, [[8, 20, 24, 27]]);
  }))();
}
export function openVersions(this: DynamicValue) {
  var componentInstanceFiltered = this;
  return runTask(getTaskRuntime().mark(function resolveValueContextual(this: DynamicValue) {
    var currentFieldValueTertiaryResponse: DynamicValue, currentFieldValueTertiaryRequest: DynamicValue;
    return getTaskRuntime().wrap(function (this: DynamicValue, loopCursorComputed?: DynamicValue) {
      for (;;) switch (loopCursorComputed.prev = loopCursorComputed.next) {
        case 0:
          return componentInstanceFiltered.versionsVisible = true, componentInstanceFiltered.versionsLoading = true, loopCursorComputed.prev = 2, loopCursorComputed.next = 5, customReportApi.customReportTemplateQuinary(componentInstanceFiltered.report.uuid);
        case 5:
          if (currentFieldValueTertiaryResponse = loopCursorComputed.sent, (currentFieldValueTertiaryRequest = currentFieldValueTertiaryResponse && currentFieldValueTertiaryResponse.data) && Number(currentFieldValueTertiaryRequest.code) === 0) {
            loopCursorComputed.next = 9;
            break;
          }
          throw new Error("版本列表加载失败");
        case 9:
          componentInstanceFiltered.versions = Array.isArray(currentFieldValueTertiaryRequest.list) ? currentFieldValueTertiaryRequest.list : [];
          loopCursorComputed.next = 15;
          break;
        case 12:
          loopCursorComputed.prev = 12;
          loopCursorComputed.t0 = loopCursorComputed.catch(2);
          __message.error(loopCursorComputed.t0.message || componentInstanceFiltered.$t("customReport.designerVersionLoadFailed"));
        case 15:
          return loopCursorComputed.prev = 15, componentInstanceFiltered.versionsLoading = false, loopCursorComputed.finish(15);
        case 18:
        case "end":
          return loopCursorComputed.stop();
      }
    }, resolveValueContextual, null, [[2, 12, 15, 18]]);
  }))();
}
export function restoreVersion(this: DynamicValue, recordEntry?: DynamicValue) {
  var componentInstanceGrouped = this;
  return runTask(getTaskRuntime().mark(function resolveValueCurrent(this: DynamicValue) {
    var currentFieldValueTertiaryOption: DynamicValue, currentFieldValueTertiaryState: DynamicValue, currentFieldValueTertiarySnapshot: DynamicValue, currentFieldValueTertiaryHandle: DynamicValue;
    return getTaskRuntime().wrap(function (this: DynamicValue, loopCursorContextual?: DynamicValue) {
      for (;;) switch (loopCursorContextual.prev = loopCursorContextual.next) {
        case 0:
          return loopCursorContextual.prev = 0, loopCursorContextual.next = 3, customReportApi.customReportTemplateSenary(componentInstanceGrouped.report.uuid, recordEntry.uuid);
        case 3:
          if (currentFieldValueTertiaryOption = loopCursorContextual.sent, (currentFieldValueTertiaryState = currentFieldValueTertiaryOption && currentFieldValueTertiaryOption.data) && Number(currentFieldValueTertiaryState.code) === 0 && currentFieldValueTertiaryState.data) {
            loopCursorContextual.next = 7;
            break;
          }
          throw new Error("版本读取失败");
        case 7:
          return currentFieldValueTertiarySnapshot = "string" == typeof currentFieldValueTertiaryState.data.schema ? JSON.parse(currentFieldValueTertiaryState.data.schema) : currentFieldValueTertiaryState.data.schema, reportTemplateWorkbook.normalizeReportTemplate(currentFieldValueTertiarySnapshot), reportTemplateWorkbook.validateReportTemplate(currentFieldValueTertiarySnapshot), loopCursorContextual.next = 12, customReportApi.customReportTemplateTertiary(componentInstanceGrouped.report.uuid, {
            name: componentInstanceGrouped.report.name,
            description: componentInstanceGrouped.report.description,
            schema: currentFieldValueTertiarySnapshot
          });
        case 12:
          if ((currentFieldValueTertiaryHandle = loopCursorContextual.sent).data && Number(currentFieldValueTertiaryHandle.data.code) === 0) {
            loopCursorContextual.next = 15;
            break;
          }
          throw new Error("版本恢复失败");
        case 15:
          return componentInstanceGrouped.report = mergeRecords(mergeRecords({}, componentInstanceGrouped.report), currentFieldValueTertiaryHandle.data.data), componentInstanceGrouped.schema = currentFieldValueTertiarySnapshot, componentInstanceGrouped.parameters = componentInstanceGrouped.normaliseParameters(componentInstanceGrouped.schema.parameters), componentInstanceGrouped.conditionRules = componentInstanceGrouped.normaliseConditionRules(componentInstanceGrouped.schema.conditionalRules), componentInstanceGrouped.editor && componentInstanceGrouped.editor.destroy(), componentInstanceGrouped.editor = null, componentInstanceGrouped.editorReady = false, componentInstanceGrouped.dataset = componentInstanceGrouped.schema.dataset || "history", componentInstanceGrouped.clearRefreshTimer(), componentInstanceGrouped.invalidatePreview(), componentInstanceGrouped.schemeParameterValues = {}, componentInstanceGrouped.selectedSchemeUuid = void 0, componentInstanceGrouped.datasetOptions = mergeRecords(mergeRecords({}, handleAction()), componentInstanceGrouped.schema.datasetOptions || {}), componentInstanceGrouped.datasetOptions.deviceUuids = componentInstanceGrouped.datasetOptions.deviceUuids || componentInstanceGrouped.datasetOptions.deviceUuidsText || [], componentInstanceGrouped.datasetOptions.dataUuids = componentInstanceGrouped.datasetOptions.dataUuids || componentInstanceGrouped.datasetOptions.dataUuidsText || [], delete componentInstanceGrouped.datasetOptions.deviceUuidsText, delete componentInstanceGrouped.datasetOptions.dataUuidsText, componentInstanceGrouped.printOptions = mergeRecords(mergeRecords({}, {
            paperSize: "A4",
            orientation: "landscape",
            repeatHeader: true,
            rowsPerPage: 0,
            headerText: "",
            footerText: ""
          }), componentInstanceGrouped.schema.print || {}), componentInstanceGrouped.printOptions.rowsPerPage = Number(componentInstanceGrouped.printOptions.rowsPerPage) || 0, componentInstanceGrouped.runtimeOptions = mergeRecords({
            autoRefresh: false,
            refreshSeconds: 10
          }, componentInstanceGrouped.schema.runtime || {}), componentInstanceGrouped.images = Array.isArray(componentInstanceGrouped.schema.images) ? componentInstanceGrouped.schema.images.map(function (this: DynamicValue, entryItemSecondaryRecord?: DynamicValue) {
            return mergeRecords({}, entryItemSecondaryRecord);
          }) : [], componentInstanceGrouped.charts = Array.isArray(componentInstanceGrouped.schema.charts) ? componentInstanceGrouped.schema.charts : [], loopCursorContextual.next = 39, componentInstanceGrouped.loadFields();
        case 39:
          return loopCursorContextual.next = 41, componentInstanceGrouped.loadPreviewRows();
        case 41:
          return loopCursorContextual.next = 43, __nextTick();
        case 43:
          return loopCursorContextual.next = 45, componentInstanceGrouped.mountEditor();
        case 45:
          componentInstanceGrouped.scheduleRefresh();
          componentInstanceGrouped.versionsVisible = false;
          __message.success(componentInstanceGrouped.$t("customReport.designerVersionRestored"));
          loopCursorContextual.next = 53;
          break;
        case 50:
          loopCursorContextual.prev = 50;
          loopCursorContextual.t0 = loopCursorContextual.catch(0);
          __message.error(loopCursorContextual.t0.message || componentInstanceGrouped.$t("customReport.designerVersionRestoreFailed"));
        case 53:
        case "end":
          return loopCursorContextual.stop();
      }
    }, resolveValueCurrent, null, [[0, 50]]);
  }))();
}
export function copyTemplate(this: DynamicValue) {
  var componentInstanceHandled = this;
  return runTask(getTaskRuntime().mark(function resolveValueDerived(this: DynamicValue) {
    var currentFieldValueTertiaryBuffer: DynamicValue, currentFieldValueTertiaryList: DynamicValue;
    return getTaskRuntime().wrap(function (this: DynamicValue, loopCursorCurrent?: DynamicValue) {
      for (;;) switch (loopCursorCurrent.prev = loopCursorCurrent.next) {
        case 0:
          return loopCursorCurrent.next = 2, componentInstanceHandled.save();
        case 2:
          if (loopCursorCurrent.sent) {
            loopCursorCurrent.next = 4;
            break;
          }
          return loopCursorCurrent.abrupt("return");
        case 4:
          return loopCursorCurrent.prev = 4, loopCursorCurrent.next = 7, customReportApi.customReportTemplate({
            name: "".concat(componentInstanceHandled.report.name || "报表", " - 副本"),
            description: componentInstanceHandled.report.description || "",
            schema: componentInstanceHandled.schema
          });
        case 7:
          if (currentFieldValueTertiaryBuffer = loopCursorCurrent.sent, (currentFieldValueTertiaryList = currentFieldValueTertiaryBuffer && currentFieldValueTertiaryBuffer.data) && Number(currentFieldValueTertiaryList.code) === 0 && currentFieldValueTertiaryList.data && currentFieldValueTertiaryList.data.uuid) {
            loopCursorCurrent.next = 11;
            break;
          }
          throw new Error(currentFieldValueTertiaryList && currentFieldValueTertiaryList.msg || "模板复制失败");
        case 11:
          componentInstanceHandled.$router.push("/CustomReportDesigner/".concat(currentFieldValueTertiaryList.data.uuid));
          loopCursorCurrent.next = 17;
          break;
        case 14:
          loopCursorCurrent.prev = 14;
          loopCursorCurrent.t0 = loopCursorCurrent.catch(4);
          __message.error(loopCursorCurrent.t0.message || componentInstanceHandled.$t("customReport.designerCopyFailed"));
        case 17:
        case "end":
          return loopCursorCurrent.stop();
      }
    }, resolveValueDerived, null, [[4, 14]]);
  }))();
}
export function exportTemplate(this: DynamicValue) {
  var componentInstanceIndexed = this;
  return runTask(getTaskRuntime().mark(function resolveValueEffective(this: DynamicValue) {
    return getTaskRuntime().wrap(function (this: DynamicValue, loopCursorDetailed?: DynamicValue) {
      for (;;) switch (loopCursorDetailed.prev = loopCursorDetailed.next) {
        case 0:
          return loopCursorDetailed.next = 2, componentInstanceIndexed.save();
        case 2:
          if (loopCursorDetailed.sent) {
            loopCursorDetailed.next = 4;
            break;
          }
          return loopCursorDetailed.abrupt("return");
        case 4:
          return loopCursorDetailed.prev = 4, loopCursorDetailed.next = 7, reportExcelExporter.exportReportWorkbook(componentInstanceIndexed.report.name || "报表模板", componentInstanceIndexed.schema, []);
        case 7:
          __message.success(componentInstanceIndexed.$t("customReport.designerExported"));
          loopCursorDetailed.next = 13;
          break;
        case 10:
          loopCursorDetailed.prev = 10;
          loopCursorDetailed.t0 = loopCursorDetailed.catch(4);
          __message.error(loopCursorDetailed.t0.message || componentInstanceIndexed.$t("customReport.designerExportFailed"));
        case 13:
        case "end":
          return loopCursorDetailed.stop();
      }
    }, resolveValueEffective, null, [[4, 10]]);
  }))();
}
export function importTemplate(this: DynamicValue, eventTarget?: DynamicValue) {
  var componentInstanceIncoming = this;
  return runTask(getTaskRuntime().mark(function resolveValueDetailed(this: DynamicValue) {
    var currentFieldValueTertiaryMap: DynamicValue, currentFieldValueTertiaryGroup: DynamicValue, currentFieldValueTertiaryNode: DynamicValue, currentFieldValueTertiaryField: DynamicValue, currentFieldValueTertiaryFlag: DynamicValue;
    return getTaskRuntime().wrap(function (this: DynamicValue, loopCursorDerived?: DynamicValue) {
      for (;;) switch (loopCursorDerived.prev = loopCursorDerived.next) {
        case 0:
          if (currentFieldValueTertiaryMap = eventTarget.target, currentFieldValueTertiaryGroup = currentFieldValueTertiaryMap.files && currentFieldValueTertiaryMap.files[0]) {
            loopCursorDerived.next = 4;
            break;
          }
          return loopCursorDerived.abrupt("return");
        case 4:
          return loopCursorDerived.prev = 4, componentInstanceIncoming.clearRefreshTimer(), componentInstanceIncoming.invalidatePreview(), loopCursorDerived.next = 9, Promise.resolve(excelImporterModule);
        case 9:
          return currentFieldValueTertiaryNode = loopCursorDerived.sent, currentFieldValueTertiaryField = currentFieldValueTertiaryNode.importExcelTemplate, loopCursorDerived.next = 13, currentFieldValueTertiaryField(currentFieldValueTertiaryGroup, componentInstanceIncoming.report.name);
        case 13:
          return currentFieldValueTertiaryFlag = loopCursorDerived.sent, componentInstanceIncoming.dataset = componentInstanceIncoming.dataset || currentFieldValueTertiaryFlag.dataset, componentInstanceIncoming.schema = mergeRecords(mergeRecords({}, currentFieldValueTertiaryFlag), {}, {
            dataset: componentInstanceIncoming.dataset,
            parameters: currentFieldValueTertiaryFlag.parameters || componentInstanceIncoming.schema.parameters || [],
            conditionalRules: currentFieldValueTertiaryFlag.conditionalRules || componentInstanceIncoming.schema.conditionalRules || [],
            datasetOptions: mergeRecords(mergeRecords({}, currentFieldValueTertiaryFlag.datasetOptions), componentInstanceIncoming.datasetOptions),
            runtime: mergeRecords({}, componentInstanceIncoming.runtimeOptions),
            print: mergeRecords({}, componentInstanceIncoming.printOptions)
          }), componentInstanceIncoming.images = Array.isArray(currentFieldValueTertiaryFlag.images) ? currentFieldValueTertiaryFlag.images.map(function (this: DynamicValue, entryItemSecondaryValue?: DynamicValue) {
            return mergeRecords({}, entryItemSecondaryValue);
          }) : [], componentInstanceIncoming.parameters = componentInstanceIncoming.normaliseParameters(componentInstanceIncoming.schema.parameters), componentInstanceIncoming.conditionRules = componentInstanceIncoming.normaliseConditionRules(componentInstanceIncoming.schema.conditionalRules), componentInstanceIncoming.datasetOptions = mergeRecords(mergeRecords({}, componentInstanceIncoming.datasetOptions), componentInstanceIncoming.schema.datasetOptions), componentInstanceIncoming.datasetOptions.deviceUuids = componentInstanceIncoming.datasetOptions.deviceUuids || [], componentInstanceIncoming.datasetOptions.dataUuids = componentInstanceIncoming.datasetOptions.dataUuids || [], componentInstanceIncoming.editor && componentInstanceIncoming.editor.destroy(), componentInstanceIncoming.editor = null, componentInstanceIncoming.editorReady = false, loopCursorDerived.next = 27, componentInstanceIncoming.loadFields();
        case 27:
          return loopCursorDerived.next = 29, componentInstanceIncoming.loadPreviewRows();
        case 29:
          return loopCursorDerived.next = 31, __nextTick();
        case 31:
          return loopCursorDerived.next = 33, componentInstanceIncoming.mountEditor();
        case 33:
          __message.success(componentInstanceIncoming.$t("customReport.designerExcelImported"));
          loopCursorDerived.next = 39;
          break;
        case 36:
          loopCursorDerived.prev = 36;
          loopCursorDerived.t0 = loopCursorDerived.catch(4);
          __message.error(loopCursorDerived.t0.message || componentInstanceIncoming.$t("customReport.designerExcelImportFailed"));
        case 39:
          return loopCursorDerived.prev = 39, currentFieldValueTertiaryMap.value = "", componentInstanceIncoming.scheduleRefresh(), loopCursorDerived.finish(39);
        case 43:
        case "end":
          return loopCursorDerived.stop();
      }
    }, resolveValueDetailed, null, [[4, 36, 39, 43]]);
  }))();
}
export function exportSchemaJson(this: DynamicValue) {
  var componentInstanceJoined = this;
  return runTask(getTaskRuntime().mark(function resolveValueExpanded(this: DynamicValue) {
    var currentFieldValueTertiaryMessage: DynamicValue, currentFieldValueTertiaryTask: DynamicValue, currentFieldValueTertiaryStep: DynamicValue, currentFieldValueTertiaryFrame: DynamicValue;
    return getTaskRuntime().wrap(function (this: DynamicValue, loopCursorEffective?: DynamicValue) {
      for (;;) switch (loopCursorEffective.prev = loopCursorEffective.next) {
        case 0:
          return loopCursorEffective.next = 2, componentInstanceJoined.save();
        case 2:
          if (loopCursorEffective.sent) {
            loopCursorEffective.next = 4;
            break;
          }
          return loopCursorEffective.abrupt("return");
        case 4:
          currentFieldValueTertiaryMessage = JSON.stringify(componentInstanceJoined.schema || {}, null, 2);
          currentFieldValueTertiaryTask = new Blob([currentFieldValueTertiaryMessage], {
            type: "application/json;charset=utf-8"
          });
          currentFieldValueTertiaryStep = window.URL.createObjectURL(currentFieldValueTertiaryTask);
          (currentFieldValueTertiaryFrame = document.createElement("a")).href = currentFieldValueTertiaryStep;
          currentFieldValueTertiaryFrame.download = "".concat((componentInstanceJoined.report.name || "custom-report").replace(/[\\/:*?"<>|]/g, "-"), ".json");
          document.body.appendChild(currentFieldValueTertiaryFrame);
          currentFieldValueTertiaryFrame.click();
          document.body.removeChild(currentFieldValueTertiaryFrame);
          window.setTimeout(function (this: DynamicValue) {
            return window.URL.revokeObjectURL(currentFieldValueTertiaryStep);
          }, 0);
        case 14:
        case "end":
          return loopCursorEffective.stop();
      }
    }, resolveValueExpanded);
  }))();
}
export function importSchemaJson(this: DynamicValue, nodeEvent?: DynamicValue) {
  var componentInstanceKeyed = this,
    targetValue = nodeEvent.target,
    selectedValueDenary = targetValue.files && targetValue.files[0];
  if (selectedValueDenary) {
    if (selectedValueDenary.size > 8388608) return targetValue.value = "", void __message.error(this.$t("customReport.designerExcelSizeLimit"));
    var fileReaderInstanceSecondary = new FileReader();
    fileReaderInstanceSecondary.onload = runTask(getTaskRuntime().mark(function resolveValueExtended(this: DynamicValue) {
      var currentFieldValueTertiaryTab: DynamicValue;
      return getTaskRuntime().wrap(function (this: DynamicValue, loopCursorExpanded?: DynamicValue) {
        for (;;) switch (loopCursorExpanded.prev = loopCursorExpanded.next) {
          case 0:
            return loopCursorExpanded.prev = 0, currentFieldValueTertiaryTab = JSON.parse(String(fileReaderInstanceSecondary.result || "{}")), reportTemplateWorkbook.normalizeReportTemplate(currentFieldValueTertiaryTab), reportTemplateWorkbook.validateReportTemplate(currentFieldValueTertiaryTab), componentInstanceKeyed.clearRefreshTimer(), componentInstanceKeyed.invalidatePreview(), componentInstanceKeyed.schema = currentFieldValueTertiaryTab, componentInstanceKeyed.schemeParameterValues = {}, componentInstanceKeyed.selectedSchemeUuid = void 0, componentInstanceKeyed.parameters = componentInstanceKeyed.normaliseParameters(currentFieldValueTertiaryTab.parameters), componentInstanceKeyed.conditionRules = componentInstanceKeyed.normaliseConditionRules(currentFieldValueTertiaryTab.conditionalRules), componentInstanceKeyed.dataset = currentFieldValueTertiaryTab.dataset || componentInstanceKeyed.dataset, componentInstanceKeyed.datasetOptions = mergeRecords(mergeRecords({}, handleAction()), currentFieldValueTertiaryTab.datasetOptions || {}), componentInstanceKeyed.runtimeOptions = mergeRecords({
              autoRefresh: false,
              refreshSeconds: 10
            }, currentFieldValueTertiaryTab.runtime || {}), componentInstanceKeyed.printOptions = mergeRecords(mergeRecords({}, {
              paperSize: "A4",
              orientation: "landscape",
              repeatHeader: true,
              rowsPerPage: 0,
              headerText: "",
              footerText: ""
            }), currentFieldValueTertiaryTab.print || {}), componentInstanceKeyed.images = Array.isArray(currentFieldValueTertiaryTab.images) ? currentFieldValueTertiaryTab.images : [], componentInstanceKeyed.charts = Array.isArray(currentFieldValueTertiaryTab.charts) ? currentFieldValueTertiaryTab.charts : [], componentInstanceKeyed.editor && componentInstanceKeyed.editor.destroy(), componentInstanceKeyed.editor = null, componentInstanceKeyed.editorReady = false, loopCursorExpanded.next = 22, componentInstanceKeyed.loadFields();
          case 22:
            return loopCursorExpanded.next = 24, componentInstanceKeyed.loadPreviewRows();
          case 24:
            return loopCursorExpanded.next = 26, __nextTick();
          case 26:
            return loopCursorExpanded.next = 28, componentInstanceKeyed.mountEditor();
          case 28:
            componentInstanceKeyed.scheduleRefresh();
            __message.success(componentInstanceKeyed.$t("customReport.designerJsonImported"));
            loopCursorExpanded.next = 35;
            break;
          case 32:
            loopCursorExpanded.prev = 32;
            loopCursorExpanded.t0 = loopCursorExpanded.catch(0);
            __message.error(loopCursorExpanded.t0.message || componentInstanceKeyed.$t("customReport.designerJsonImportFailed"));
          case 35:
            return loopCursorExpanded.prev = 35, targetValue.value = "", loopCursorExpanded.finish(35);
          case 38:
          case "end":
            return loopCursorExpanded.stop();
        }
      }, resolveValueExtended, null, [[0, 32, 35, 38]]);
    }));
    fileReaderInstanceSecondary.onerror = function (this: DynamicValue) {
      targetValue.value = "";
      __message.error(componentInstanceKeyed.$t("customReport.designerJsonReadFailed"));
    };
    fileReaderInstanceSecondary.readAsText(selectedValueDenary, "utf-8");
  }
}