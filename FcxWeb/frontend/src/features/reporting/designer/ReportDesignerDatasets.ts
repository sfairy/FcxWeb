/* eslint-disable */
// Extracted setup logic for frontend/src/views/reporting/CustomReportDesigner.vue
import { ref, computed, watch, provide, onMounted, onActivated, onBeforeUnmount, onUnmounted, onUpdated, onDeactivated, nextTick } from "vue";
import { useRoute, useRouter, onBeforeRouteLeave } from "vue-router";
import { useI18nLocale as __useI18nLocale } from "@/composables/useI18nLocale";
import { createPiniaCompat } from "@/composables/usePiniaCompat";
import { message, confirm, notification } from "@/utils/feedback";
import { eventBus } from "@/utils/event-bus";
import { createLegacyForm } from "@/composables/useForm";
import * as univerEditorModule from "@/utils/modules/UniverReportEditor";
import { getTaskRuntime } from "@/utils/common/task-runtime";
import { runTask } from "@/utils/common/task-runtime";
import { mergeRecords } from "@/utils/common/collection";
import ReportQueryControlsComponent from "@/components/report/ReportQueryControls.vue";
import CustomReportExternalControlsComponent from "@/components/report/CustomReportExternalControls.vue";
import CustomReportDataSourceManagerComponent from "@/components/report/CustomReportDataSourceManager.vue";
import IndexComponent from "@/views/reporting/Reporting.vue";
import { dayjs } from "@/utils/date";
import * as customReportApi from "@/api/services/CustomReportApi";
import * as historyDataSeries from "@/utils/modules/HistoryDataSeries";
import * as reportTemplateWorkbook from "@/utils/modules/ReportTemplateWorkbook";
import * as reportBindingUtils from "@/utils/modules/ReportBindingUtils";
import * as reportparametersMod from "@/features/reporting/shared/ReportParameters";
import * as reportaiplanMod from "@/features/reporting/designer/ReportAiPlan";
import * as reportfieldsMod from "@/features/reporting/designer/ReportFields";
import * as reportpanelayoutMod from "@/features/reporting/designer/ReportPaneLayout";
import * as reportpersistenceMod from "@/features/reporting/designer/ReportPersistence";
import { getLocale } from "@/locales";

export 
type Value = ReturnType<typeof JSON.parse>;

export function loadFields(this: Value) {
  const ctx: Value = this;
    return reportfieldsMod.loadFields.apply(ctx, arguments as Value);
  
}

export function loadDatasets(this: Value) {
  const ctx: Value = this;
return runTask(getTaskRuntime().mark(function resolveValue() {
      var fieldValueItem: Value, fieldValue: Value;
      return getTaskRuntime().wrap(function (loopCursor?: Value) {
        for (;;) switch (loopCursor.prev = loopCursor.next) {
          case 0:
            return ctx.datasetsLoading = true, loopCursor.prev = 1, loopCursor.next = 4, customReportApi.customReportDatasets();
          case 4:
            fieldValueItem = loopCursor.sent;
            fieldValue = fieldValueItem.data && Array.isArray(fieldValueItem.data.datasets) ? fieldValueItem.data.datasets : [];
            ctx.datasets = fieldValue.length ? fieldValue : [{
              name: "history",
              label: "历史数据"
            }, {
              name: "alarm",
              label: "历史告警"
            }];
            loopCursor.next = 12;
            break;
          case 9:
            loopCursor.prev = 9;
            loopCursor.t0 = loopCursor.catch(1);
            ctx.datasets = [{
              name: "history",
              label: "历史数据"
            }, {
              name: "alarm",
              label: "历史告警"
            }];
          case 12:
            return loopCursor.prev = 12, ctx.datasetsLoading = false, loopCursor.finish(12);
          case 15:
          case "end":
            return loopCursor.stop();
        }
      }, resolveValue, null, [[1, 9, 12, 15]]);
    }))();
  
}

export function loadGroups(this: Value) {
  const ctx: Value = this;
return runTask(getTaskRuntime().mark(function resolveValue() {
      var fieldValueContext: Value, fieldValueReference: Value;
      return getTaskRuntime().wrap(function (loopCursor?: Value) {
        for (;;) switch (loopCursor.prev = loopCursor.next) {
          case 0:
            return loopCursor.prev = 0, loopCursor.next = 3, customReportApi.customReportGroups();
          case 3:
            fieldValueContext = loopCursor.sent;
            fieldValueReference = fieldValueContext && fieldValueContext.data;
            ctx.groups = fieldValueReference && Number(fieldValueReference.code) === 0 && Array.isArray(fieldValueReference.list) ? fieldValueReference.list : [];
            loopCursor.next = 11;
            break;
          case 8:
            loopCursor.prev = 8;
            loopCursor.t0 = loopCursor.catch(0);
            ctx.groups = [];
          case 11:
          case "end":
            return loopCursor.stop();
        }
      }, resolveValue, null, [[0, 8]]);
    }))();
  
}

export function loadSchemes(this: Value) {
  const ctx: Value = this;
    var cachedComponentState: Value = ctx;
    return runTask(getTaskRuntime().mark(function resolveValue() {
      var fieldValueSummary: Value, fieldValueDetail: Value;
      return getTaskRuntime().wrap(function (loopCursor?: Value) {
        for (;;) switch (loopCursor.prev = loopCursor.next) {
          case 0:
            if (cachedComponentState.report.uuid) {
              loopCursor.next = 2;
              break;
            }
            return loopCursor.abrupt("return");
          case 2:
            return cachedComponentState.schemesLoading = true, loopCursor.prev = 3, loopCursor.next = 6, customReportApi.customReportSchemes(cachedComponentState.report.uuid);
          case 6:
            fieldValueSummary = loopCursor.sent;
            fieldValueDetail = fieldValueSummary && fieldValueSummary.data;
            cachedComponentState.schemes = fieldValueDetail && Number(fieldValueDetail.code) === 0 && Array.isArray(fieldValueDetail.list) ? fieldValueDetail.list : [];
            loopCursor.next = 14;
            break;
          case 11:
            loopCursor.prev = 11;
            loopCursor.t0 = loopCursor.catch(3);
            cachedComponentState.schemes = [];
          case 14:
            return loopCursor.prev = 14, cachedComponentState.schemesLoading = false, loopCursor.finish(14);
          case 17:
          case "end":
            return loopCursor.stop();
        }
      }, resolveValue, null, [[3, 11, 14, 17]]);
    }))();
  
}

export function applyScheme(this: Value, payloadValue: Value) {
  const ctx: Value = this;
return runTask(getTaskRuntime().mark(function resolveValue() {
      var fieldValuePayload: Value, fieldValueResponse: Value, fieldValueRequest: Value, fieldValueOption: Value;
      return getTaskRuntime().wrap(function (loopCursor?: Value) {
        for (;;) switch (loopCursor.prev = loopCursor.next) {
          case 0:
            if (fieldValuePayload = ctx.schemes.find(function (entryItem?: Value) {
              return entryItem.uuid === payloadValue;
            })) {
              loopCursor.next = 3;
              break;
            }
            return loopCursor.abrupt("return");
          case 3:
            if (fieldValueResponse = mergeRecords(mergeRecords({}, ctx.datasetOptions), fieldValuePayload.datasetOptions || {}), String(fieldValueResponse.externalSql || "").trim() || (fieldValueResponse.externalSql = ctx.datasetOptions.externalSql || ""), fieldValueRequest = String(fieldValueResponse.dataset || "") || ctx.dataset, fieldValueOption = fieldValueRequest !== ctx.dataset, ctx.dataset = fieldValueRequest, ctx.datasetOptions = fieldValueResponse, ctx.schemeParameterValues = mergeRecords({}, fieldValuePayload.parameterValues || {}), !fieldValueOption) {
              loopCursor.next = 15;
              break;
            }
            return ctx.fieldSearch = "", loopCursor.next = 14, ctx.loadFields();
          case 14:
            ctx.editor && "function" == typeof ctx.editor.setFields && ctx.editor.setFields(ctx.fields);
          case 15:
            ctx.loadPreviewRows();
          case 16:
          case "end":
            return loopCursor.stop();
        }
      }, resolveValue);
    }))();
  
}

export function openSchemeSave(this: Value) {
  const ctx: Value = this;
    ctx.schemeName = "";
    ctx.schemeSaveVisible = true;
  
}

export function saveScheme(this: Value) {
  const ctx: Value = this;
return runTask(getTaskRuntime().mark(function resolveValue() {
      var fieldValueState: Value, fieldValue: Value;
      return getTaskRuntime().wrap(function (loopCursor?: Value) {
        for (;;) switch (loopCursor.prev = loopCursor.next) {
          case 0:
            if (ctx.schemeName) {
              loopCursor.next = 3;
              break;
            }
            return message.warning(ctx.$t("customReport.designerSchemeNameRequired")), loopCursor.abrupt("return");
          case 3:
            return ctx.schemeSaving = true, loopCursor.prev = 4, loopCursor.next = 7, customReportApi.customReportScheme({
              uuid: ctx.selectedSchemeUuid,
              templateUuid: ctx.report.uuid,
              name: ctx.schemeName,
              datasetOptions: mergeRecords(mergeRecords({}, ctx.datasetOptions), {}, {
                dataset: ctx.dataset
              }),
              parameters: ctx.parameters,
              parameterValues: Object.keys(ctx.schemeParameterValues || {}).length ? mergeRecords({}, ctx.schemeParameterValues) : ctx.parameters.reduce(function (accumulator?: Value, currentItem?: Value) {
                return accumulator[currentItem.name] = currentItem.defaultValue, accumulator;
              }, {})
            });
          case 7:
            if (fieldValueState = loopCursor.sent, (fieldValue = fieldValueState && fieldValueState.data) && Number(fieldValue.code) === 0) {
              loopCursor.next = 11;
              break;
            }
            throw new Error(fieldValue && fieldValue.error ? fieldValue.error : "方案保存失败");
          case 11:
            return ctx.schemeSaveVisible = false, loopCursor.next = 14, ctx.loadSchemes();
          case 14:
            fieldValue.data && fieldValue.data.uuid && (ctx.selectedSchemeUuid = fieldValue.data.uuid);
            message.success(ctx.$t("customReport.designerSchemeSaved"));
            loopCursor.next = 21;
            break;
          case 18:
            loopCursor.prev = 18;
            loopCursor.t0 = loopCursor.catch(4);
            message.error(loopCursor.t0.message || ctx.$t("customReport.designerSchemeSaveFailed"));
          case 21:
            return loopCursor.prev = 21, ctx.schemeSaving = false, loopCursor.finish(21);
          case 24:
          case "end":
            return loopCursor.stop();
        }
      }, resolveValue, null, [[4, 18, 21, 24]]);
    }))();
  
}

export function removeScheme(this: Value) {
  const ctx: Value = this;
return runTask(getTaskRuntime().mark(function resolveValue() {
      var fieldValueHandle: Value;
      return getTaskRuntime().wrap(function (loopCursor?: Value) {
        for (;;) switch (loopCursor.prev = loopCursor.next) {
          case 0:
            if (fieldValueHandle = ctx.schemes.find(function (entryItem?: Value) {
              return entryItem.uuid === ctx.selectedSchemeUuid;
            })) {
              loopCursor.next = 3;
              break;
            }
            return loopCursor.abrupt("return");
          case 3:
            confirm({
              title: "删除方案“".concat(fieldValueHandle.name, "”？"),
              content: "删除后不可恢复",
              onOk: function () {
                var resolvedValue: Value = runTask(getTaskRuntime().mark(function resolveValue() {
                  var fieldValueBuffer: Value, fieldValueList: Value;
                  return getTaskRuntime().wrap(function (loopCursor?: Value) {
                    for (;;) switch (loopCursor.prev = loopCursor.next) {
                      case 0:
                        return loopCursor.prev = 0, loopCursor.next = 3, customReportApi.customReportSchemeDelete(fieldValueHandle.uuid, ctx.report.uuid);
                      case 3:
                        if (fieldValueBuffer = loopCursor.sent, (fieldValueList = fieldValueBuffer && fieldValueBuffer.data) && Number(fieldValueList.code) === 0) {
                          loopCursor.next = 7;
                          break;
                        }
                        throw new Error(fieldValueList && fieldValueList.error ? fieldValueList.error : "方案删除失败");
                      case 7:
                        return ctx.selectedSchemeUuid = void 0, loopCursor.next = 10, ctx.loadSchemes();
                      case 10:
                        loopCursor.next = 16;
                        break;
                      case 12:
                        throw loopCursor.prev = 12, loopCursor.t0 = loopCursor.catch(0), message.error(loopCursor.t0.message || ctx.$t("customReport.designerSchemeDeleteFailed")), loopCursor.t0;
                      case 16:
                      case "end":
                        return loopCursor.stop();
                    }
                  }, resolveValue, null, [[0, 12]]);
                }));
                return function () {
                  return resolvedValue.apply(ctx, arguments as Value);
                };
              }()
            });
          case 4:
          case "end":
            return loopCursor.stop();
        }
      }, resolveValue);
    }))();
  
}

export function onDataSourcesChanged(this: Value) {
  const ctx: Value = this;
return runTask(getTaskRuntime().mark(function resolveValue() {
      var fieldValueMap: Value;
      return getTaskRuntime().wrap(function (loopCursor?: Value) {
        for (;;) switch (loopCursor.prev = loopCursor.next) {
          case 0:
            return fieldValueMap = ctx.dataset, loopCursor.next = 3, ctx.loadDatasets();
          case 3:
            if (ctx.datasets.some(function (entryItem?: Value) {
              return entryItem.name === fieldValueMap;
            })) {
              loopCursor.next = 10;
              break;
            }
            return ctx.dataset = ctx.datasets[0] ? ctx.datasets[0].name : "history", ctx.datasetOptions = mergeRecords(mergeRecords({}, ctx.datasetOptions), {}, {
              externalTable: "",
              externalColumns: [],
              externalTimeColumn: "",
              externalDeviceColumn: "",
              externalDataColumn: "",
              deviceUuids: [],
              dataUuids: []
            }), loopCursor.next = 8, ctx.changeDataset();
          case 8:
            loopCursor.next = 15;
            break;
          case 10:
            if (!String(fieldValueMap).startsWith("external:")) {
              loopCursor.next = 15;
              break;
            }
            return loopCursor.next = 13, ctx.loadFields();
          case 13:
            return loopCursor.next = 15, ctx.loadPreviewRows();
          case 15:
          case "end":
            return loopCursor.stop();
        }
      }, resolveValue);
    }))();
  
}

export function pruneConditionRules(this: Value) {
  const ctx: Value = this;
    return reportparametersMod.pruneConditionRules.apply(ctx, arguments as Value);
  
}

export function applyExternalFields(this: Value, fieldValue?: Value) {
  const ctx: Value = this;
    return reportfieldsMod.applyExternalFields.apply(ctx, arguments as Value);
  
}

export function mountEditor(this: Value) {
  const ctx: Value = this;
    var fieldValueGroup: Value = arguments;
    return runTask(getTaskRuntime().mark(function resolveValue() {
      var fieldValueNode: Value, fieldValueField: Value, fieldValueFlag: Value;
      return getTaskRuntime().wrap(function (loopCursor?: Value) {
        for (;;) switch (loopCursor.prev = loopCursor.next) {
          case 0:
            return fieldValueNode = fieldValueGroup.length > 0 && void 0 !== fieldValueGroup[0] ? fieldValueGroup[0] : ctx.initializeGeneration, loopCursor.next = 3, Promise.resolve(univerEditorModule);
          case 3:
            if (fieldValueField = loopCursor.sent, fieldValueFlag = fieldValueField.createReportEditor, fieldValueNode === ctx.initializeGeneration && ctx.$refs.univerContainer) {
              loopCursor.next = 7;
              break;
            }
            return loopCursor.abrupt("return");
          case 7:
            ctx.editor = fieldValueFlag(ctx.$refs.univerContainer, ctx.schema, {
              fields: ctx.fields,
              title: ctx.report.name,
              previewRows: ctx.previewRows,
              overlayContainer: ctx.$refs.chartOverlayContainer,
              onChartSelect: function (fieldValue?: Value) {
                return ctx.selectChart(fieldValue);
              },
              onChartsChange: function (fieldValue?: Value) {
                ctx.charts = fieldValue;
              },
              onImagesChange: function (fieldValue?: Value) {
                ctx.images = fieldValue;
              },
              onWarn: function (fieldValue?: Value) {
                return message.warning(String(fieldValue || "").replace(/^\[Univer\] /, ""), 3);
              }
            });
            ctx.editorReady = true;
          case 9:
          case "end":
            return loopCursor.stop();
        }
      }, resolveValue);
    }))();
  
}

export function changeDataset(this: Value) {
  const ctx: Value = this;
    return reportfieldsMod.changeDataset.apply(ctx, arguments as Value);
  
}

export function loadPreviewRows(this: Value) {
  const ctx: Value = this;
    return reportfieldsMod.loadPreviewRows.apply(ctx, arguments as Value);
  
}

export function runDatasetQuery(this: Value) {
  const ctx: Value = this;
return runTask(getTaskRuntime().mark(function resolveValue() {
      return getTaskRuntime().wrap(function (loopCursor?: Value) {
        for (;;) switch (loopCursor.prev = loopCursor.next) {
          case 0:
            return loopCursor.next = 2, ctx.loadPreviewRows();
          case 2:
            if (!loopCursor.sent) {
              loopCursor.next = 4;
              break;
            }
            ctx.showDataSourcePanel = false;
          case 4:
          case "end":
            return loopCursor.stop();
        }
      }, resolveValue);
    }))();
  
}

export function updatePreviewTransform(this: Value) {
  const ctx: Value = this;
    var selectedValue: Value = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : ctx.datasetOptions;
    if (!ctx.previewAggregated && ctx.previewComplete) {
      var reduceValue: Value = ctx.parameters.reduce(function (accumulator?: Value, currentItem?: Value) {
        return void 0 !== currentItem.defaultValue && "" !== currentItem.defaultValue && (accumulator[currentItem.name] = currentItem.defaultValue), accumulator;
      }, mergeRecords({}, ctx.schemeParameterValues));
      ctx.previewRows = historyDataSeries.buildHistoryDataSeries(ctx.rawPreviewRows, selectedValue).map(function (entryItem?: Value) {
        return mergeRecords(mergeRecords({}, entryItem), {}, {
          param: reduceValue,
          parameters: reduceValue
        });
      });
      ctx.editor && "function" == typeof ctx.editor.updatePreviewRows && ctx.editor.updatePreviewRows(ctx.previewRows);
    }
  
}

export function invalidatePreview(this: Value) {
  const ctx: Value = this;
    ctx.previewQueryGeneration += 1;
    ctx.previewLoading = false;
    ctx.rawPreviewRows = [];
    ctx.previewRows = [];
    ctx.previewSourceRows = 0;
    ctx.previewComplete = true;
    ctx.previewAggregated = false;
    ctx.previewError = "";
    ctx.editor && ctx.editor.updatePreviewRows && ctx.editor.updatePreviewRows([]);
  
}

export function insertField(this: Value, fieldValue?: Value) {
  const ctx: Value = this;
    ctx.editor && ctx.editor.insertField(fieldValue);
  
}

export function insertFormula(this: Value) {
  const ctx: Value = this;
    ctx.editor && "function" == typeof ctx.editor.insertFormula && ctx.editor.insertFormula(ctx.adaptFormulaRows(ctx.formulaDraft));
  
}

export function adaptFormulaRows(this: Value, fieldValue?: Value) {
  const ctx: Value = this;
    var detailRowNumberValue: Value = ctx.detailRowNumber;
    return String(fieldValue || "").replace(/\b([A-Z]{1,3})3\b/g, function (leftItem?: Value, leftItem2?: Value) {
      return "".concat(leftItem2).concat(detailRowNumberValue);
    });
  
}

export function filterCatalogOption(this: Value, fieldValue?: Value, componentOptionsValue?: Value) {
  const ctx: Value = this;
    var selectedValue: Value = componentOptionsValue && componentOptionsValue.componentOptions && componentOptionsValue.componentOptions.propsData ? componentOptionsValue.componentOptions.propsData.value : "";
    return (ctx.catalogTextMap[selectedValue] || "").includes(String(fieldValue || "").trim().toLowerCase());
  
}

export function freezeRows(this: Value) {
  const ctx: Value = this;
    ctx.editor && ctx.editor.freezeRows && ctx.editor.freezeRows() || message.info(ctx.$t("customReport.designerSelectFreezeRow"));
  
}

export function freezeColumns(this: Value) {
  const ctx: Value = this;
    ctx.editor && ctx.editor.freezeColumns && ctx.editor.freezeColumns() || message.info(ctx.$t("customReport.designerSelectFreezeCol"));
  
}

export function cancelFreeze(this: Value) {
  const ctx: Value = this;
    ctx.editor && ctx.editor.cancelFreeze && ctx.editor.cancelFreeze();
  
}

export function insertChart(this: Value) {
  const ctx: Value = this;
    if (ctx.editor) try {
      var booleanValue: Value = Boolean(ctx.selectedChartId),
        selectedValue: Value = ctx.selectedChartId ? ctx.editor.updateChart(ctx.selectedChartId, mergeRecords({}, ctx.chartDraft)) : ctx.editor.insertChart(mergeRecords({}, ctx.chartDraft));
      selectedValue ? (ctx.charts = ctx.editor.getCharts(), ctx.selectedChartId = selectedValue.id, ctx.chartDraft = mergeRecords(mergeRecords(mergeRecords({}, ctx.chartDraft), selectedValue), {}, {
        valueFields: selectedValue.valueFields.slice()
      }), message.success(booleanValue ? ctx.$t("customReport.designerChartUpdated") : ctx.$t("customReport.designerChartInserted"))) : message.warning(ctx.$t("customReport.designerSelectArea"));
    } catch (fieldValueEntry) {
      message.error(ctx.$t("customReport.designerChartInsertFailed"));
    }
  
}

export function openChartProperties(this: Value) {
  const ctx: Value = this;
ctx.propertyTab = "charts";
    window.innerWidth <= 1180 && nextTick(function () {
      ctx.$refs.properties && ctx.$refs.properties.scrollIntoView({
        behavior: "smooth",
        block: "nearest"
      });
    });
  
}

export function openReportProperties(this: Value) {
  const ctx: Value = this;
ctx.propertyTab = "report";
    window.innerWidth <= 1180 && nextTick(function () {
      ctx.$refs.properties && ctx.$refs.properties.scrollIntoView({
        behavior: "smooth",
        block: "nearest"
      });
    });
  
}

export function selectChart(this: Value, recordItem: Value) {
  const ctx: Value = this;
    recordItem ? (ctx.propertyTab = "charts", ctx.selectedChartId = recordItem.id, ctx.chartDraft = mergeRecords(mergeRecords({}, ctx.chartDraft), {}, {
      type: recordItem.type || "line",
      title: recordItem.title || "",
      categoryField: recordItem.categoryField || "",
      valueFields: Array.isArray(recordItem.valueFields) ? recordItem.valueFields.slice() : [],
      showLabels: Boolean(recordItem.showLabels)
    })) : ctx.clearChartSelection();
  
}

export function selectChartFromPanel(this: Value, recordInfo: Value) {
  const ctx: Value = this;
    recordInfo ? (ctx.selectChart(recordInfo), ctx.editor && "function" == typeof ctx.editor.selectChart && ctx.editor.selectChart(recordInfo.id)) : ctx.clearChartSelection();
  
}

export function clearChartSelection(this: Value) {
  const ctx: Value = this;
    ctx.selectedChartId = "";
    ctx.chartDraft = {
      type: "line",
      title: "趋势图",
      categoryField: ctx.chartDraft.categoryField,
      valueFields: [],
      showLabels: false
    };
  
}
