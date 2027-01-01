/* eslint-disable */
// Extracted setup logic for frontend/src/views/reporting/CustomReportDesigner.vue
import { ref as __ref, computed as __computed, watch as __watch, provide as __provide, onMounted as __onMounted, onActivated as __onActivated, onBeforeUnmount as __onBeforeUnmount, onUnmounted as __onUnmounted, onUpdated as __onUpdated, onDeactivated as __onDeactivated, nextTick as __nextTick } from "vue";
import { useRoute as __useRoute, useRouter as __useRouter, onBeforeRouteLeave as __onBeforeRouteLeave } from "vue-router";
import { useI18nLocale as __useI18nLocale } from "@/composables/useI18nLocale";
import { createPiniaCompat as __createPiniaCompat } from "@/composables/usePiniaCompat";
import { message as __message, confirm as __confirm, notification as __notification } from "@/utils/feedback";
import { eventBus as __eventBus } from "@/utils/event-bus";
import { createLegacyForm as __createLegacyForm } from "@/composables/useForm";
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
import { getLocale as __getLocale } from "@/locales";

export 
type Value = ReturnType<typeof JSON.parse>;

export function loadFields(this: Value) {
  const __viewContext: Value = this;
    return reportfieldsMod.loadFields.apply(__viewContext, arguments as Value);
  
}

export function loadDatasets(this: Value) {
  const __viewContext: Value = this;
    var componentInstance: Value = __viewContext;
    return runTask(getTaskRuntime().mark(function resolveValue() {
      var fieldValueItem: Value, fieldValue: Value;
      return getTaskRuntime().wrap(function (loopCursor?: Value) {
        for (;;) switch (loopCursor.prev = loopCursor.next) {
          case 0:
            return componentInstance.datasetsLoading = true, loopCursor.prev = 1, loopCursor.next = 4, customReportApi.customReportDatasets();
          case 4:
            fieldValueItem = loopCursor.sent;
            fieldValue = fieldValueItem.data && Array.isArray(fieldValueItem.data.datasets) ? fieldValueItem.data.datasets : [];
            componentInstance.datasets = fieldValue.length ? fieldValue : [{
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
            componentInstance.datasets = [{
              name: "history",
              label: "历史数据"
            }, {
              name: "alarm",
              label: "历史告警"
            }];
          case 12:
            return loopCursor.prev = 12, componentInstance.datasetsLoading = false, loopCursor.finish(12);
          case 15:
          case "end":
            return loopCursor.stop();
        }
      }, resolveValue, null, [[1, 9, 12, 15]]);
    }))();
  
}

export function loadGroups(this: Value) {
  const __viewContext: Value = this;
    var componentInstance: Value = __viewContext;
    return runTask(getTaskRuntime().mark(function resolveValue() {
      var fieldValueContext: Value, fieldValueReference: Value;
      return getTaskRuntime().wrap(function (loopCursor?: Value) {
        for (;;) switch (loopCursor.prev = loopCursor.next) {
          case 0:
            return loopCursor.prev = 0, loopCursor.next = 3, customReportApi.customReportGroups();
          case 3:
            fieldValueContext = loopCursor.sent;
            fieldValueReference = fieldValueContext && fieldValueContext.data;
            componentInstance.groups = fieldValueReference && Number(fieldValueReference.code) === 0 && Array.isArray(fieldValueReference.list) ? fieldValueReference.list : [];
            loopCursor.next = 11;
            break;
          case 8:
            loopCursor.prev = 8;
            loopCursor.t0 = loopCursor.catch(0);
            componentInstance.groups = [];
          case 11:
          case "end":
            return loopCursor.stop();
        }
      }, resolveValue, null, [[0, 8]]);
    }))();
  
}

export function loadSchemes(this: Value) {
  const __viewContext: Value = this;
    var cachedComponentState: Value = __viewContext;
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
  const __viewContext: Value = this;
    var componentInstance: Value = __viewContext;
    return runTask(getTaskRuntime().mark(function resolveValue() {
      var fieldValuePayload: Value, fieldValueResponse: Value, fieldValueRequest: Value, fieldValueOption: Value;
      return getTaskRuntime().wrap(function (loopCursor?: Value) {
        for (;;) switch (loopCursor.prev = loopCursor.next) {
          case 0:
            if (fieldValuePayload = componentInstance.schemes.find(function (entryItem?: Value) {
              return entryItem.uuid === payloadValue;
            })) {
              loopCursor.next = 3;
              break;
            }
            return loopCursor.abrupt("return");
          case 3:
            if (fieldValueResponse = mergeRecords(mergeRecords({}, componentInstance.datasetOptions), fieldValuePayload.datasetOptions || {}), String(fieldValueResponse.externalSql || "").trim() || (fieldValueResponse.externalSql = componentInstance.datasetOptions.externalSql || ""), fieldValueRequest = String(fieldValueResponse.dataset || "") || componentInstance.dataset, fieldValueOption = fieldValueRequest !== componentInstance.dataset, componentInstance.dataset = fieldValueRequest, componentInstance.datasetOptions = fieldValueResponse, componentInstance.schemeParameterValues = mergeRecords({}, fieldValuePayload.parameterValues || {}), !fieldValueOption) {
              loopCursor.next = 15;
              break;
            }
            return componentInstance.fieldSearch = "", loopCursor.next = 14, componentInstance.loadFields();
          case 14:
            componentInstance.editor && "function" == typeof componentInstance.editor.setFields && componentInstance.editor.setFields(componentInstance.fields);
          case 15:
            componentInstance.loadPreviewRows();
          case 16:
          case "end":
            return loopCursor.stop();
        }
      }, resolveValue);
    }))();
  
}

export function openSchemeSave(this: Value) {
  const __viewContext: Value = this;
    __viewContext.schemeName = "";
    __viewContext.schemeSaveVisible = true;
  
}

export function saveScheme(this: Value) {
  const __viewContext: Value = this;
    var componentInstance: Value = __viewContext;
    return runTask(getTaskRuntime().mark(function resolveValue() {
      var fieldValueState: Value, fieldValue: Value;
      return getTaskRuntime().wrap(function (loopCursor?: Value) {
        for (;;) switch (loopCursor.prev = loopCursor.next) {
          case 0:
            if (componentInstance.schemeName) {
              loopCursor.next = 3;
              break;
            }
            return __message.warning(componentInstance.$t("customReport.designerSchemeNameRequired")), loopCursor.abrupt("return");
          case 3:
            return componentInstance.schemeSaving = true, loopCursor.prev = 4, loopCursor.next = 7, customReportApi.customReportScheme({
              uuid: componentInstance.selectedSchemeUuid,
              templateUuid: componentInstance.report.uuid,
              name: componentInstance.schemeName,
              datasetOptions: mergeRecords(mergeRecords({}, componentInstance.datasetOptions), {}, {
                dataset: componentInstance.dataset
              }),
              parameters: componentInstance.parameters,
              parameterValues: Object.keys(componentInstance.schemeParameterValues || {}).length ? mergeRecords({}, componentInstance.schemeParameterValues) : componentInstance.parameters.reduce(function (accumulator?: Value, currentItem?: Value) {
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
            return componentInstance.schemeSaveVisible = false, loopCursor.next = 14, componentInstance.loadSchemes();
          case 14:
            fieldValue.data && fieldValue.data.uuid && (componentInstance.selectedSchemeUuid = fieldValue.data.uuid);
            __message.success(componentInstance.$t("customReport.designerSchemeSaved"));
            loopCursor.next = 21;
            break;
          case 18:
            loopCursor.prev = 18;
            loopCursor.t0 = loopCursor.catch(4);
            __message.error(loopCursor.t0.message || componentInstance.$t("customReport.designerSchemeSaveFailed"));
          case 21:
            return loopCursor.prev = 21, componentInstance.schemeSaving = false, loopCursor.finish(21);
          case 24:
          case "end":
            return loopCursor.stop();
        }
      }, resolveValue, null, [[4, 18, 21, 24]]);
    }))();
  
}

export function removeScheme(this: Value) {
  const __viewContext: Value = this;
    var componentInstance: Value = __viewContext;
    return runTask(getTaskRuntime().mark(function resolveValue() {
      var fieldValueHandle: Value;
      return getTaskRuntime().wrap(function (loopCursor?: Value) {
        for (;;) switch (loopCursor.prev = loopCursor.next) {
          case 0:
            if (fieldValueHandle = componentInstance.schemes.find(function (entryItem?: Value) {
              return entryItem.uuid === componentInstance.selectedSchemeUuid;
            })) {
              loopCursor.next = 3;
              break;
            }
            return loopCursor.abrupt("return");
          case 3:
            __confirm({
              title: "删除方案“".concat(fieldValueHandle.name, "”？"),
              content: "删除后不可恢复",
              onOk: function () {
                var resolvedValue: Value = runTask(getTaskRuntime().mark(function resolveValue() {
                  var fieldValueBuffer: Value, fieldValueList: Value;
                  return getTaskRuntime().wrap(function (loopCursor?: Value) {
                    for (;;) switch (loopCursor.prev = loopCursor.next) {
                      case 0:
                        return loopCursor.prev = 0, loopCursor.next = 3, customReportApi.customReportSchemeDelete(fieldValueHandle.uuid, componentInstance.report.uuid);
                      case 3:
                        if (fieldValueBuffer = loopCursor.sent, (fieldValueList = fieldValueBuffer && fieldValueBuffer.data) && Number(fieldValueList.code) === 0) {
                          loopCursor.next = 7;
                          break;
                        }
                        throw new Error(fieldValueList && fieldValueList.error ? fieldValueList.error : "方案删除失败");
                      case 7:
                        return componentInstance.selectedSchemeUuid = void 0, loopCursor.next = 10, componentInstance.loadSchemes();
                      case 10:
                        loopCursor.next = 16;
                        break;
                      case 12:
                        throw loopCursor.prev = 12, loopCursor.t0 = loopCursor.catch(0), __message.error(loopCursor.t0.message || componentInstance.$t("customReport.designerSchemeDeleteFailed")), loopCursor.t0;
                      case 16:
                      case "end":
                        return loopCursor.stop();
                    }
                  }, resolveValue, null, [[0, 12]]);
                }));
                return function () {
                  return resolvedValue.apply(__viewContext, arguments as Value);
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
  const __viewContext: Value = this;
    var componentInstance: Value = __viewContext;
    return runTask(getTaskRuntime().mark(function resolveValue() {
      var fieldValueMap: Value;
      return getTaskRuntime().wrap(function (loopCursor?: Value) {
        for (;;) switch (loopCursor.prev = loopCursor.next) {
          case 0:
            return fieldValueMap = componentInstance.dataset, loopCursor.next = 3, componentInstance.loadDatasets();
          case 3:
            if (componentInstance.datasets.some(function (entryItem?: Value) {
              return entryItem.name === fieldValueMap;
            })) {
              loopCursor.next = 10;
              break;
            }
            return componentInstance.dataset = componentInstance.datasets[0] ? componentInstance.datasets[0].name : "history", componentInstance.datasetOptions = mergeRecords(mergeRecords({}, componentInstance.datasetOptions), {}, {
              externalTable: "",
              externalColumns: [],
              externalTimeColumn: "",
              externalDeviceColumn: "",
              externalDataColumn: "",
              deviceUuids: [],
              dataUuids: []
            }), loopCursor.next = 8, componentInstance.changeDataset();
          case 8:
            loopCursor.next = 15;
            break;
          case 10:
            if (!String(fieldValueMap).startsWith("external:")) {
              loopCursor.next = 15;
              break;
            }
            return loopCursor.next = 13, componentInstance.loadFields();
          case 13:
            return loopCursor.next = 15, componentInstance.loadPreviewRows();
          case 15:
          case "end":
            return loopCursor.stop();
        }
      }, resolveValue);
    }))();
  
}

export function pruneConditionRules(this: Value) {
  const __viewContext: Value = this;
    return reportparametersMod.pruneConditionRules.apply(__viewContext, arguments as Value);
  
}

export function applyExternalFields(this: Value, fieldValue?: Value) {
  const __viewContext: Value = this;
    return reportfieldsMod.applyExternalFields.apply(__viewContext, arguments as Value);
  
}

export function mountEditor(this: Value) {
  const __viewContext: Value = this;
    var fieldValueGroup: Value = arguments,
      componentInstance: Value = __viewContext;
    return runTask(getTaskRuntime().mark(function resolveValue() {
      var fieldValueNode: Value, fieldValueField: Value, fieldValueFlag: Value;
      return getTaskRuntime().wrap(function (loopCursor?: Value) {
        for (;;) switch (loopCursor.prev = loopCursor.next) {
          case 0:
            return fieldValueNode = fieldValueGroup.length > 0 && void 0 !== fieldValueGroup[0] ? fieldValueGroup[0] : componentInstance.initializeGeneration, loopCursor.next = 3, Promise.resolve(univerEditorModule);
          case 3:
            if (fieldValueField = loopCursor.sent, fieldValueFlag = fieldValueField.createReportEditor, fieldValueNode === componentInstance.initializeGeneration && componentInstance.$refs.univerContainer) {
              loopCursor.next = 7;
              break;
            }
            return loopCursor.abrupt("return");
          case 7:
            componentInstance.editor = fieldValueFlag(componentInstance.$refs.univerContainer, componentInstance.schema, {
              fields: componentInstance.fields,
              title: componentInstance.report.name,
              previewRows: componentInstance.previewRows,
              overlayContainer: componentInstance.$refs.chartOverlayContainer,
              onChartSelect: function (fieldValue?: Value) {
                return componentInstance.selectChart(fieldValue);
              },
              onChartsChange: function (fieldValue?: Value) {
                componentInstance.charts = fieldValue;
              },
              onImagesChange: function (fieldValue?: Value) {
                componentInstance.images = fieldValue;
              },
              onWarn: function (fieldValue?: Value) {
                return __message.warning(String(fieldValue || "").replace(/^\[Univer\] /, ""), 3);
              }
            });
            componentInstance.editorReady = true;
          case 9:
          case "end":
            return loopCursor.stop();
        }
      }, resolveValue);
    }))();
  
}

export function changeDataset(this: Value) {
  const __viewContext: Value = this;
    return reportfieldsMod.changeDataset.apply(__viewContext, arguments as Value);
  
}

export function loadPreviewRows(this: Value) {
  const __viewContext: Value = this;
    return reportfieldsMod.loadPreviewRows.apply(__viewContext, arguments as Value);
  
}

export function runDatasetQuery(this: Value) {
  const __viewContext: Value = this;
    var componentInstance: Value = __viewContext;
    return runTask(getTaskRuntime().mark(function resolveValue() {
      return getTaskRuntime().wrap(function (loopCursor?: Value) {
        for (;;) switch (loopCursor.prev = loopCursor.next) {
          case 0:
            return loopCursor.next = 2, componentInstance.loadPreviewRows();
          case 2:
            if (!loopCursor.sent) {
              loopCursor.next = 4;
              break;
            }
            componentInstance.showDataSourcePanel = false;
          case 4:
          case "end":
            return loopCursor.stop();
        }
      }, resolveValue);
    }))();
  
}

export function updatePreviewTransform(this: Value) {
  const __viewContext: Value = this;
    var selectedValue: Value = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : __viewContext.datasetOptions;
    if (!__viewContext.previewAggregated && __viewContext.previewComplete) {
      var reduceValue: Value = __viewContext.parameters.reduce(function (accumulator?: Value, currentItem?: Value) {
        return void 0 !== currentItem.defaultValue && "" !== currentItem.defaultValue && (accumulator[currentItem.name] = currentItem.defaultValue), accumulator;
      }, mergeRecords({}, __viewContext.schemeParameterValues));
      __viewContext.previewRows = historyDataSeries.buildHistoryDataSeries(__viewContext.rawPreviewRows, selectedValue).map(function (entryItem?: Value) {
        return mergeRecords(mergeRecords({}, entryItem), {}, {
          param: reduceValue,
          parameters: reduceValue
        });
      });
      __viewContext.editor && "function" == typeof __viewContext.editor.updatePreviewRows && __viewContext.editor.updatePreviewRows(__viewContext.previewRows);
    }
  
}

export function invalidatePreview(this: Value) {
  const __viewContext: Value = this;
    __viewContext.previewQueryGeneration += 1;
    __viewContext.previewLoading = false;
    __viewContext.rawPreviewRows = [];
    __viewContext.previewRows = [];
    __viewContext.previewSourceRows = 0;
    __viewContext.previewComplete = true;
    __viewContext.previewAggregated = false;
    __viewContext.previewError = "";
    __viewContext.editor && __viewContext.editor.updatePreviewRows && __viewContext.editor.updatePreviewRows([]);
  
}

export function insertField(this: Value, fieldValue?: Value) {
  const __viewContext: Value = this;
    __viewContext.editor && __viewContext.editor.insertField(fieldValue);
  
}

export function insertFormula(this: Value) {
  const __viewContext: Value = this;
    __viewContext.editor && "function" == typeof __viewContext.editor.insertFormula && __viewContext.editor.insertFormula(__viewContext.adaptFormulaRows(__viewContext.formulaDraft));
  
}

export function adaptFormulaRows(this: Value, fieldValue?: Value) {
  const __viewContext: Value = this;
    var detailRowNumberValue: Value = __viewContext.detailRowNumber;
    return String(fieldValue || "").replace(/\b([A-Z]{1,3})3\b/g, function (leftItem?: Value, leftItem2?: Value) {
      return "".concat(leftItem2).concat(detailRowNumberValue);
    });
  
}

export function filterCatalogOption(this: Value, fieldValue?: Value, componentOptionsValue?: Value) {
  const __viewContext: Value = this;
    var selectedValue: Value = componentOptionsValue && componentOptionsValue.componentOptions && componentOptionsValue.componentOptions.propsData ? componentOptionsValue.componentOptions.propsData.value : "";
    return (__viewContext.catalogTextMap[selectedValue] || "").includes(String(fieldValue || "").trim().toLowerCase());
  
}

export function freezeRows(this: Value) {
  const __viewContext: Value = this;
    __viewContext.editor && __viewContext.editor.freezeRows && __viewContext.editor.freezeRows() || __message.info(__viewContext.$t("customReport.designerSelectFreezeRow"));
  
}

export function freezeColumns(this: Value) {
  const __viewContext: Value = this;
    __viewContext.editor && __viewContext.editor.freezeColumns && __viewContext.editor.freezeColumns() || __message.info(__viewContext.$t("customReport.designerSelectFreezeCol"));
  
}

export function cancelFreeze(this: Value) {
  const __viewContext: Value = this;
    __viewContext.editor && __viewContext.editor.cancelFreeze && __viewContext.editor.cancelFreeze();
  
}

export function insertChart(this: Value) {
  const __viewContext: Value = this;
    if (__viewContext.editor) try {
      var booleanValue: Value = Boolean(__viewContext.selectedChartId),
        selectedValue: Value = __viewContext.selectedChartId ? __viewContext.editor.updateChart(__viewContext.selectedChartId, mergeRecords({}, __viewContext.chartDraft)) : __viewContext.editor.insertChart(mergeRecords({}, __viewContext.chartDraft));
      selectedValue ? (__viewContext.charts = __viewContext.editor.getCharts(), __viewContext.selectedChartId = selectedValue.id, __viewContext.chartDraft = mergeRecords(mergeRecords(mergeRecords({}, __viewContext.chartDraft), selectedValue), {}, {
        valueFields: selectedValue.valueFields.slice()
      }), __message.success(booleanValue ? __viewContext.$t("customReport.designerChartUpdated") : __viewContext.$t("customReport.designerChartInserted"))) : __message.warning(__viewContext.$t("customReport.designerSelectArea"));
    } catch (fieldValueEntry) {
      __message.error(__viewContext.$t("customReport.designerChartInsertFailed"));
    }
  
}

export function openChartProperties(this: Value) {
  const __viewContext: Value = this;
    var componentInstance: Value = __viewContext;
    __viewContext.propertyTab = "charts";
    window.innerWidth <= 1180 && __nextTick(function () {
      componentInstance.$refs.properties && componentInstance.$refs.properties.scrollIntoView({
        behavior: "smooth",
        block: "nearest"
      });
    });
  
}

export function openReportProperties(this: Value) {
  const __viewContext: Value = this;
    var componentInstance: Value = __viewContext;
    __viewContext.propertyTab = "report";
    window.innerWidth <= 1180 && __nextTick(function () {
      componentInstance.$refs.properties && componentInstance.$refs.properties.scrollIntoView({
        behavior: "smooth",
        block: "nearest"
      });
    });
  
}

export function selectChart(this: Value, recordItem: Value) {
  const __viewContext: Value = this;
    recordItem ? (__viewContext.propertyTab = "charts", __viewContext.selectedChartId = recordItem.id, __viewContext.chartDraft = mergeRecords(mergeRecords({}, __viewContext.chartDraft), {}, {
      type: recordItem.type || "line",
      title: recordItem.title || "",
      categoryField: recordItem.categoryField || "",
      valueFields: Array.isArray(recordItem.valueFields) ? recordItem.valueFields.slice() : [],
      showLabels: Boolean(recordItem.showLabels)
    })) : __viewContext.clearChartSelection();
  
}

export function selectChartFromPanel(this: Value, recordInfo: Value) {
  const __viewContext: Value = this;
    recordInfo ? (__viewContext.selectChart(recordInfo), __viewContext.editor && "function" == typeof __viewContext.editor.selectChart && __viewContext.editor.selectChart(recordInfo.id)) : __viewContext.clearChartSelection();
  
}

export function clearChartSelection(this: Value) {
  const __viewContext: Value = this;
    __viewContext.selectedChartId = "";
    __viewContext.chartDraft = {
      type: "line",
      title: "趋势图",
      categoryField: __viewContext.chartDraft.categoryField,
      valueFields: [],
      showLabels: false
    };
  
}
