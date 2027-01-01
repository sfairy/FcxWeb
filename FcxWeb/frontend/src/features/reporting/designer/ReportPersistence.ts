
import type { DynamicValue } from "@/types/dynamic";
import { dayjs } from "@/utils/date";
const computedValue: DynamicValue = dayjs;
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
  var componentInstance: DynamicValue = this;
  return runTask(getTaskRuntime().mark(function resolveValue(this: DynamicValue) {
    var fieldValueRecord: DynamicValue, fieldValueValue: DynamicValue, fieldValueResult: DynamicValue, fieldValueItem: DynamicValue, fieldValue: DynamicValue, fieldValueContext: DynamicValue, fieldValueReference: DynamicValue, fieldValueSummary: DynamicValue;
    return getTaskRuntime().wrap(function (this: DynamicValue, loopCursor?: DynamicValue) {
      for (;;) switch (loopCursor.prev = loopCursor.next) {
        case 0:
          if (componentInstance.editor && !componentInstance.saving) {
            loopCursor.next = 2;
            break;
          }
          return loopCursor.abrupt("return", false);
        case 2:
          if (componentInstance.saving = true, loopCursor.prev = 3, String(componentInstance.report.name || "").trim()) {
            loopCursor.next = 6;
            break;
          }
          throw new Error("请输入报表名称");
        case 6:
          return fieldValueRecord = componentInstance.serialiseParameters(), fieldValueValue = componentInstance.serialiseConditionRules(), loopCursor.next = 10, componentInstance.editor.save({
            title: componentInstance.report.name,
            dataset: componentInstance.dataset,
            datasetOptions: componentInstance.datasetOptions,
            parameters: fieldValueRecord,
            print: componentInstance.printOptions,
            runtime: componentInstance.runtimeOptions
          });
        case 10:
          if (fieldValueResult = loopCursor.sent, fieldValueItem = new Set(componentInstance.fields.map(function (this: DynamicValue, entryItemSource?: DynamicValue) {
            return entryItemSource.name;
          })), !(fieldValue = (fieldValueResult.bindings && fieldValueResult.bindings.fields || []).map(function (this: DynamicValue, entryItem?: DynamicValue) {
            return entryItem.field || entryItem.name || entryItem.key;
          }).filter(function (this: DynamicValue, entryItemTarget?: DynamicValue) {
            return entryItemTarget && !fieldValueItem.has(entryItemTarget);
          })).length) {
            loopCursor.next = 15;
            break;
          }
          throw new Error("当前数据集不存在字段：".concat(Array.from(new Set(fieldValue)).join("、")));
        case 15:
          if (!(fieldValueContext = fieldValueValue.map(function (this: DynamicValue, entryItem?: DynamicValue) {
            return entryItem.field;
          }).filter(function (this: DynamicValue, entryItem?: DynamicValue) {
            return !fieldValueItem.has(entryItem);
          })).length) {
            loopCursor.next = 18;
            break;
          }
          throw new Error("条件格式引用了当前数据集不存在的字段：".concat(Array.from(new Set(fieldValueContext)).join("、")));
        case 18:
          if (!(fieldValueReference = (fieldValueResult.charts || []).map(function (this: DynamicValue, entryItem?: DynamicValue) {
            var derivedList: DynamicValue = [entryItem.categoryField].concat(toArray(Array.isArray(entryItem.valueFields) ? entryItem.valueFields : [])).filter(function (this: DynamicValue, entryItem?: DynamicValue) {
              return entryItem;
            }).filter(function (this: DynamicValue, entryItemEntry?: DynamicValue) {
              return !fieldValueItem.has(entryItemEntry);
            });
            return derivedList.length ? "“".concat(entryItem.title || entryItem.type || "未命名图表", "”缺少：").concat(Array.from(new Set(derivedList)).join("、")) : "";
          }).filter(Boolean)).length) {
            loopCursor.next = 21;
            break;
          }
          throw new Error("图表引用了当前数据集不存在的字段，请重新选择：".concat(fieldValueReference.join("；")));
        case 21:
          return loopCursor.next = 23, customReportApi.updateCustomReportTemplate(componentInstance.report.uuid, {
            name: componentInstance.report.name,
            description: componentInstance.report.description,
            groupUuid: componentInstance.report.groupUuid || "",
            status: componentInstance.report.status || "draft",
            schema: mergeRecords(mergeRecords({}, fieldValueResult), {}, {
              parameters: fieldValueRecord,
              conditionalRules: fieldValueValue,
              datasetFields: componentInstance.fields,
              datasetOptions: mergeRecords(mergeRecords({}, componentInstance.datasetOptions), {}, {
                limit: Number(componentInstance.datasetOptions.limit) || 200
              }),
              runtime: mergeRecords({}, componentInstance.runtimeOptions),
              images: componentInstance.images,
              print: mergeRecords({}, componentInstance.printOptions)
            })
          });
        case 23:
          if ((fieldValueSummary = loopCursor.sent).data && Number(fieldValueSummary.data.code) === 0) {
            loopCursor.next = 26;
            break;
          }
          throw new Error(fieldValueSummary.data && (fieldValueSummary.data.error || fieldValueSummary.data.msg) || "保存失败");
        case 26:
          return fieldValueSummary.data && fieldValueSummary.data.data && (componentInstance.report = mergeRecords(mergeRecords({}, componentInstance.report), fieldValueSummary.data.data)), componentInstance.schema = mergeRecords(mergeRecords({}, fieldValueResult), {}, {
            parameters: fieldValueRecord,
            conditionalRules: fieldValueValue,
            datasetFields: componentInstance.fields,
            datasetOptions: mergeRecords(mergeRecords({}, componentInstance.datasetOptions), {}, {
              limit: Number(componentInstance.datasetOptions.limit) || 200
            }),
            runtime: mergeRecords({}, componentInstance.runtimeOptions),
            images: componentInstance.images,
            print: mergeRecords({}, componentInstance.printOptions)
          }), __message.success(componentInstance.$t("customReport.designerSaveSuccess")), loopCursor.abrupt("return", true);
        case 32:
          return loopCursor.prev = 32, loopCursor.t0 = loopCursor.catch(3), __message.error(loopCursor.t0.message || componentInstance.$t("customReport.designerSaveFailed")), loopCursor.abrupt("return", false);
        case 36:
          return loopCursor.prev = 36, componentInstance.saving = false, loopCursor.finish(36);
        case 39:
        case "end":
          return loopCursor.stop();
      }
    }, resolveValue, null, [[3, 32, 36, 39]]);
  }))();
}
export function publish(this: DynamicValue) {
  var componentInstance: DynamicValue = this;
  return runTask(getTaskRuntime().mark(function resolveValue(this: DynamicValue) {
    var fieldValueDetail: DynamicValue, fieldValuePayload: DynamicValue;
    return getTaskRuntime().wrap(function (this: DynamicValue, loopCursor?: DynamicValue) {
      for (;;) switch (loopCursor.prev = loopCursor.next) {
        case 0:
          if (componentInstance.editor && !componentInstance.saving && !componentInstance.publishing) {
            loopCursor.next = 2;
            break;
          }
          return loopCursor.abrupt("return", false);
        case 2:
          return loopCursor.next = 4, componentInstance.save();
        case 4:
          if (loopCursor.sent) {
            loopCursor.next = 7;
            break;
          }
          return loopCursor.abrupt("return", false);
        case 7:
          return componentInstance.publishing = true, loopCursor.prev = 8, loopCursor.next = 11, customReportApi.publishCustomReportTemplate(componentInstance.report.uuid);
        case 11:
          if ((fieldValueDetail = loopCursor.sent).data && Number(fieldValueDetail.data.code) === 0) {
            loopCursor.next = 14;
            break;
          }
          throw new Error(fieldValueDetail.data && (fieldValueDetail.data.error || fieldValueDetail.data.msg) || "发布失败");
        case 14:
          return (fieldValuePayload = fieldValueDetail.data && fieldValueDetail.data.data) && (componentInstance.report = mergeRecords(mergeRecords({}, componentInstance.report), fieldValuePayload)), __message.success(componentInstance.$t("customReport.designerPublishSuccess")), loopCursor.abrupt("return", true);
        case 20:
          return loopCursor.prev = 20, loopCursor.t0 = loopCursor.catch(8), __message.error(loopCursor.t0.message || componentInstance.$t("customReport.designerPublishFailed")), loopCursor.abrupt("return", false);
        case 24:
          return loopCursor.prev = 24, componentInstance.publishing = false, loopCursor.finish(24);
        case 27:
        case "end":
          return loopCursor.stop();
      }
    }, resolveValue, null, [[8, 20, 24, 27]]);
  }))();
}
export function openVersions(this: DynamicValue) {
  var componentInstance: DynamicValue = this;
  return runTask(getTaskRuntime().mark(function resolveValue(this: DynamicValue) {
    var fieldValueResponse: DynamicValue, fieldValueRequest: DynamicValue;
    return getTaskRuntime().wrap(function (this: DynamicValue, loopCursor?: DynamicValue) {
      for (;;) switch (loopCursor.prev = loopCursor.next) {
        case 0:
          return componentInstance.versionsVisible = true, componentInstance.versionsLoading = true, loopCursor.prev = 2, loopCursor.next = 5, customReportApi.getCustomReportTemplateVersions(componentInstance.report.uuid);
        case 5:
          if (fieldValueResponse = loopCursor.sent, (fieldValueRequest = fieldValueResponse && fieldValueResponse.data) && Number(fieldValueRequest.code) === 0) {
            loopCursor.next = 9;
            break;
          }
          throw new Error("版本列表加载失败");
        case 9:
          componentInstance.versions = Array.isArray(fieldValueRequest.list) ? fieldValueRequest.list : [];
          loopCursor.next = 15;
          break;
        case 12:
          loopCursor.prev = 12;
          loopCursor.t0 = loopCursor.catch(2);
          __message.error(loopCursor.t0.message || componentInstance.$t("customReport.designerVersionLoadFailed"));
        case 15:
          return loopCursor.prev = 15, componentInstance.versionsLoading = false, loopCursor.finish(15);
        case 18:
        case "end":
          return loopCursor.stop();
      }
    }, resolveValue, null, [[2, 12, 15, 18]]);
  }))();
}
export function restoreVersion(this: DynamicValue, recordEntry?: DynamicValue) {
  var componentInstance: DynamicValue = this;
  return runTask(getTaskRuntime().mark(function resolveValue(this: DynamicValue) {
    var fieldValueOption: DynamicValue, fieldValueState: DynamicValue, fieldValue: DynamicValue, fieldValueHandle: DynamicValue;
    return getTaskRuntime().wrap(function (this: DynamicValue, loopCursor?: DynamicValue) {
      for (;;) switch (loopCursor.prev = loopCursor.next) {
        case 0:
          return loopCursor.prev = 0, loopCursor.next = 3, customReportApi.getCustomReportTemplateVersion(componentInstance.report.uuid, recordEntry.uuid);
        case 3:
          if (fieldValueOption = loopCursor.sent, (fieldValueState = fieldValueOption && fieldValueOption.data) && Number(fieldValueState.code) === 0 && fieldValueState.data) {
            loopCursor.next = 7;
            break;
          }
          throw new Error("版本读取失败");
        case 7:
          return fieldValue = "string" == typeof fieldValueState.data.schema ? JSON.parse(fieldValueState.data.schema) : fieldValueState.data.schema, reportTemplateWorkbook.normalizeReportTemplate(fieldValue), reportTemplateWorkbook.validateReportTemplate(fieldValue), loopCursor.next = 12, customReportApi.updateCustomReportTemplate(componentInstance.report.uuid, {
            name: componentInstance.report.name,
            description: componentInstance.report.description,
            schema: fieldValue
          });
        case 12:
          if ((fieldValueHandle = loopCursor.sent).data && Number(fieldValueHandle.data.code) === 0) {
            loopCursor.next = 15;
            break;
          }
          throw new Error("版本恢复失败");
        case 15:
          return componentInstance.report = mergeRecords(mergeRecords({}, componentInstance.report), fieldValueHandle.data.data), componentInstance.schema = fieldValue, componentInstance.parameters = componentInstance.normaliseParameters(componentInstance.schema.parameters), componentInstance.conditionRules = componentInstance.normaliseConditionRules(componentInstance.schema.conditionalRules), componentInstance.editor && componentInstance.editor.destroy(), componentInstance.editor = null, componentInstance.editorReady = false, componentInstance.dataset = componentInstance.schema.dataset || "history", componentInstance.clearRefreshTimer(), componentInstance.invalidatePreview(), componentInstance.schemeParameterValues = {}, componentInstance.selectedSchemeUuid = void 0, componentInstance.datasetOptions = mergeRecords(mergeRecords({}, handleAction()), componentInstance.schema.datasetOptions || {}), componentInstance.datasetOptions.deviceUuids = componentInstance.datasetOptions.deviceUuids || componentInstance.datasetOptions.deviceUuidsText || [], componentInstance.datasetOptions.dataUuids = componentInstance.datasetOptions.dataUuids || componentInstance.datasetOptions.dataUuidsText || [], delete componentInstance.datasetOptions.deviceUuidsText, delete componentInstance.datasetOptions.dataUuidsText, componentInstance.printOptions = mergeRecords(mergeRecords({}, {
            paperSize: "A4",
            orientation: "landscape",
            repeatHeader: true,
            rowsPerPage: 0,
            headerText: "",
            footerText: ""
          }), componentInstance.schema.print || {}), componentInstance.printOptions.rowsPerPage = Number(componentInstance.printOptions.rowsPerPage) || 0, componentInstance.runtimeOptions = mergeRecords({
            autoRefresh: false,
            refreshSeconds: 10
          }, componentInstance.schema.runtime || {}), componentInstance.images = Array.isArray(componentInstance.schema.images) ? componentInstance.schema.images.map(function (this: DynamicValue, entryItemRecord?: DynamicValue) {
            return mergeRecords({}, entryItemRecord);
          }) : [], componentInstance.charts = Array.isArray(componentInstance.schema.charts) ? componentInstance.schema.charts : [], loopCursor.next = 39, componentInstance.loadFields();
        case 39:
          return loopCursor.next = 41, componentInstance.loadPreviewRows();
        case 41:
          return loopCursor.next = 43, __nextTick();
        case 43:
          return loopCursor.next = 45, componentInstance.mountEditor();
        case 45:
          componentInstance.scheduleRefresh();
          componentInstance.versionsVisible = false;
          __message.success(componentInstance.$t("customReport.designerVersionRestored"));
          loopCursor.next = 53;
          break;
        case 50:
          loopCursor.prev = 50;
          loopCursor.t0 = loopCursor.catch(0);
          __message.error(loopCursor.t0.message || componentInstance.$t("customReport.designerVersionRestoreFailed"));
        case 53:
        case "end":
          return loopCursor.stop();
      }
    }, resolveValue, null, [[0, 50]]);
  }))();
}
export function copyTemplate(this: DynamicValue) {
  var componentInstance: DynamicValue = this;
  return runTask(getTaskRuntime().mark(function resolveValue(this: DynamicValue) {
    var fieldValueBuffer: DynamicValue, fieldValueList: DynamicValue;
    return getTaskRuntime().wrap(function (this: DynamicValue, loopCursor?: DynamicValue) {
      for (;;) switch (loopCursor.prev = loopCursor.next) {
        case 0:
          return loopCursor.next = 2, componentInstance.save();
        case 2:
          if (loopCursor.sent) {
            loopCursor.next = 4;
            break;
          }
          return loopCursor.abrupt("return");
        case 4:
          return loopCursor.prev = 4, loopCursor.next = 7, customReportApi.customReportTemplate({
            name: "".concat(componentInstance.report.name || "报表", " - 副本"),
            description: componentInstance.report.description || "",
            schema: componentInstance.schema
          });
        case 7:
          if (fieldValueBuffer = loopCursor.sent, (fieldValueList = fieldValueBuffer && fieldValueBuffer.data) && Number(fieldValueList.code) === 0 && fieldValueList.data && fieldValueList.data.uuid) {
            loopCursor.next = 11;
            break;
          }
          throw new Error(fieldValueList && fieldValueList.msg || "模板复制失败");
        case 11:
          componentInstance.$router.push("/CustomReportDesigner/".concat(fieldValueList.data.uuid));
          loopCursor.next = 17;
          break;
        case 14:
          loopCursor.prev = 14;
          loopCursor.t0 = loopCursor.catch(4);
          __message.error(loopCursor.t0.message || componentInstance.$t("customReport.designerCopyFailed"));
        case 17:
        case "end":
          return loopCursor.stop();
      }
    }, resolveValue, null, [[4, 14]]);
  }))();
}
export function exportTemplate(this: DynamicValue) {
  var componentInstance: DynamicValue = this;
  return runTask(getTaskRuntime().mark(function resolveValue(this: DynamicValue) {
    return getTaskRuntime().wrap(function (this: DynamicValue, loopCursor?: DynamicValue) {
      for (;;) switch (loopCursor.prev = loopCursor.next) {
        case 0:
          return loopCursor.next = 2, componentInstance.save();
        case 2:
          if (loopCursor.sent) {
            loopCursor.next = 4;
            break;
          }
          return loopCursor.abrupt("return");
        case 4:
          return loopCursor.prev = 4, loopCursor.next = 7, reportExcelExporter.exportReportWorkbook(componentInstance.report.name || "报表模板", componentInstance.schema, []);
        case 7:
          __message.success(componentInstance.$t("customReport.designerExported"));
          loopCursor.next = 13;
          break;
        case 10:
          loopCursor.prev = 10;
          loopCursor.t0 = loopCursor.catch(4);
          __message.error(loopCursor.t0.message || componentInstance.$t("customReport.designerExportFailed"));
        case 13:
        case "end":
          return loopCursor.stop();
      }
    }, resolveValue, null, [[4, 10]]);
  }))();
}
export function importTemplate(this: DynamicValue, eventTarget?: DynamicValue) {
  var componentInstance: DynamicValue = this;
  return runTask(getTaskRuntime().mark(function resolveValue(this: DynamicValue) {
    var fieldValueMap: DynamicValue, fieldValueGroup: DynamicValue, fieldValueNode: DynamicValue, fieldValueField: DynamicValue, fieldValueFlag: DynamicValue;
    return getTaskRuntime().wrap(function (this: DynamicValue, loopCursor?: DynamicValue) {
      for (;;) switch (loopCursor.prev = loopCursor.next) {
        case 0:
          if (fieldValueMap = eventTarget.target, fieldValueGroup = fieldValueMap.files && fieldValueMap.files[0]) {
            loopCursor.next = 4;
            break;
          }
          return loopCursor.abrupt("return");
        case 4:
          return loopCursor.prev = 4, componentInstance.clearRefreshTimer(), componentInstance.invalidatePreview(), loopCursor.next = 9, Promise.resolve(excelImporterModule);
        case 9:
          return fieldValueNode = loopCursor.sent, fieldValueField = fieldValueNode.importExcelTemplate, loopCursor.next = 13, fieldValueField(fieldValueGroup, componentInstance.report.name);
        case 13:
          return fieldValueFlag = loopCursor.sent, componentInstance.dataset = componentInstance.dataset || fieldValueFlag.dataset, componentInstance.schema = mergeRecords(mergeRecords({}, fieldValueFlag), {}, {
            dataset: componentInstance.dataset,
            parameters: fieldValueFlag.parameters || componentInstance.schema.parameters || [],
            conditionalRules: fieldValueFlag.conditionalRules || componentInstance.schema.conditionalRules || [],
            datasetOptions: mergeRecords(mergeRecords({}, fieldValueFlag.datasetOptions), componentInstance.datasetOptions),
            runtime: mergeRecords({}, componentInstance.runtimeOptions),
            print: mergeRecords({}, componentInstance.printOptions)
          }), componentInstance.images = Array.isArray(fieldValueFlag.images) ? fieldValueFlag.images.map(function (this: DynamicValue, entryItemValue?: DynamicValue) {
            return mergeRecords({}, entryItemValue);
          }) : [], componentInstance.parameters = componentInstance.normaliseParameters(componentInstance.schema.parameters), componentInstance.conditionRules = componentInstance.normaliseConditionRules(componentInstance.schema.conditionalRules), componentInstance.datasetOptions = mergeRecords(mergeRecords({}, componentInstance.datasetOptions), componentInstance.schema.datasetOptions), componentInstance.datasetOptions.deviceUuids = componentInstance.datasetOptions.deviceUuids || [], componentInstance.datasetOptions.dataUuids = componentInstance.datasetOptions.dataUuids || [], componentInstance.editor && componentInstance.editor.destroy(), componentInstance.editor = null, componentInstance.editorReady = false, loopCursor.next = 27, componentInstance.loadFields();
        case 27:
          return loopCursor.next = 29, componentInstance.loadPreviewRows();
        case 29:
          return loopCursor.next = 31, __nextTick();
        case 31:
          return loopCursor.next = 33, componentInstance.mountEditor();
        case 33:
          __message.success(componentInstance.$t("customReport.designerExcelImported"));
          loopCursor.next = 39;
          break;
        case 36:
          loopCursor.prev = 36;
          loopCursor.t0 = loopCursor.catch(4);
          __message.error(loopCursor.t0.message || componentInstance.$t("customReport.designerExcelImportFailed"));
        case 39:
          return loopCursor.prev = 39, fieldValueMap.value = "", componentInstance.scheduleRefresh(), loopCursor.finish(39);
        case 43:
        case "end":
          return loopCursor.stop();
      }
    }, resolveValue, null, [[4, 36, 39, 43]]);
  }))();
}
export function exportSchemaJson(this: DynamicValue) {
  var componentInstance: DynamicValue = this;
  return runTask(getTaskRuntime().mark(function resolveValue(this: DynamicValue) {
    var fieldValueMessage: DynamicValue, fieldValueTask: DynamicValue, fieldValueStep: DynamicValue, fieldValueFrame: DynamicValue;
    return getTaskRuntime().wrap(function (this: DynamicValue, loopCursor?: DynamicValue) {
      for (;;) switch (loopCursor.prev = loopCursor.next) {
        case 0:
          return loopCursor.next = 2, componentInstance.save();
        case 2:
          if (loopCursor.sent) {
            loopCursor.next = 4;
            break;
          }
          return loopCursor.abrupt("return");
        case 4:
          fieldValueMessage = JSON.stringify(componentInstance.schema || {}, null, 2);
          fieldValueTask = new Blob([fieldValueMessage], {
            type: "application/json;charset=utf-8"
          });
          fieldValueStep = window.URL.createObjectURL(fieldValueTask);
          (fieldValueFrame = document.createElement("a")).href = fieldValueStep;
          fieldValueFrame.download = "".concat((componentInstance.report.name || "custom-report").replace(/[\\/:*?"<>|]/g, "-"), ".json");
          document.body.appendChild(fieldValueFrame);
          fieldValueFrame.click();
          document.body.removeChild(fieldValueFrame);
          window.setTimeout(function (this: DynamicValue) {
            return window.URL.revokeObjectURL(fieldValueStep);
          }, 0);
        case 14:
        case "end":
          return loopCursor.stop();
      }
    }, resolveValue);
  }))();
}
export function importSchemaJson(this: DynamicValue, nodeEvent?: DynamicValue) {
  var componentInstance: DynamicValue = this,
    targetValue: DynamicValue = nodeEvent.target,
    selectedValue: DynamicValue = targetValue.files && targetValue.files[0];
  if (selectedValue) {
    if (selectedValue.size > 8388608) return targetValue.value = "", void __message.error(this.$t("customReport.designerExcelSizeLimit"));
    var fileReaderInstance: DynamicValue = new FileReader();
    fileReaderInstance.onload = runTask(getTaskRuntime().mark(function resolveValue(this: DynamicValue) {
      var fieldValueTab: DynamicValue;
      return getTaskRuntime().wrap(function (this: DynamicValue, loopCursor?: DynamicValue) {
        for (;;) switch (loopCursor.prev = loopCursor.next) {
          case 0:
            return loopCursor.prev = 0, fieldValueTab = JSON.parse(String(fileReaderInstance.result || "{}")), reportTemplateWorkbook.normalizeReportTemplate(fieldValueTab), reportTemplateWorkbook.validateReportTemplate(fieldValueTab), componentInstance.clearRefreshTimer(), componentInstance.invalidatePreview(), componentInstance.schema = fieldValueTab, componentInstance.schemeParameterValues = {}, componentInstance.selectedSchemeUuid = void 0, componentInstance.parameters = componentInstance.normaliseParameters(fieldValueTab.parameters), componentInstance.conditionRules = componentInstance.normaliseConditionRules(fieldValueTab.conditionalRules), componentInstance.dataset = fieldValueTab.dataset || componentInstance.dataset, componentInstance.datasetOptions = mergeRecords(mergeRecords({}, handleAction()), fieldValueTab.datasetOptions || {}), componentInstance.runtimeOptions = mergeRecords({
              autoRefresh: false,
              refreshSeconds: 10
            }, fieldValueTab.runtime || {}), componentInstance.printOptions = mergeRecords(mergeRecords({}, {
              paperSize: "A4",
              orientation: "landscape",
              repeatHeader: true,
              rowsPerPage: 0,
              headerText: "",
              footerText: ""
            }), fieldValueTab.print || {}), componentInstance.images = Array.isArray(fieldValueTab.images) ? fieldValueTab.images : [], componentInstance.charts = Array.isArray(fieldValueTab.charts) ? fieldValueTab.charts : [], componentInstance.editor && componentInstance.editor.destroy(), componentInstance.editor = null, componentInstance.editorReady = false, loopCursor.next = 22, componentInstance.loadFields();
          case 22:
            return loopCursor.next = 24, componentInstance.loadPreviewRows();
          case 24:
            return loopCursor.next = 26, __nextTick();
          case 26:
            return loopCursor.next = 28, componentInstance.mountEditor();
          case 28:
            componentInstance.scheduleRefresh();
            __message.success(componentInstance.$t("customReport.designerJsonImported"));
            loopCursor.next = 35;
            break;
          case 32:
            loopCursor.prev = 32;
            loopCursor.t0 = loopCursor.catch(0);
            __message.error(loopCursor.t0.message || componentInstance.$t("customReport.designerJsonImportFailed"));
          case 35:
            return loopCursor.prev = 35, targetValue.value = "", loopCursor.finish(35);
          case 38:
          case "end":
            return loopCursor.stop();
        }
      }, resolveValue, null, [[0, 32, 35, 38]]);
    }));
    fileReaderInstance.onerror = function (this: DynamicValue) {
      targetValue.value = "";
      __message.error(componentInstance.$t("customReport.designerJsonReadFailed"));
    };
    fileReaderInstance.readAsText(selectedValue, "utf-8");
  }
}