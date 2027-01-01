/* eslint-disable */
// Extracted setup logic for frontend/src/views/reporting/CustomReportDesigner.vue
import { ref as __ref, computed as __computed, watch as __watch, provide as __provide, onMounted as __onMounted, onActivated as __onActivated, onBeforeUnmount as __onBeforeUnmount, onUnmounted as __onUnmounted, onUpdated as __onUpdated, onDeactivated as __onDeactivated, nextTick as __nextTick } from "vue";
import { useRoute as __useRoute, useRouter as __useRouter, onBeforeRouteLeave as __onBeforeRouteLeave } from "vue-router";
import { useI18nLocale as __useI18nLocale } from "@/composables/useI18nLocale";
import { createPiniaCompat as __createPiniaCompat } from "@/composables/usePiniaCompat";
import { message as __message, confirm as __confirm, notification as __notification } from "@/utils/feedback";
import { eventBus as __eventBus } from "@/utils/event-bus";
import { createLegacyForm as __createLegacyForm } from "@/composables/useForm";
import * as module_447a from "@/utils/modules/UniverReportEditor";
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
    var componentInstanceAlternate = __viewContext;
    return runTask(getTaskRuntime().mark(function resolveValueSenary() {
      var currentValueSecondaryItem: Value, currentValueSecondaryCandidate: Value;
      return getTaskRuntime().wrap(function (iteratorStateQuinary?: Value) {
        for (;;) switch (iteratorStateQuinary.prev = iteratorStateQuinary.next) {
          case 0:
            return componentInstanceAlternate.datasetsLoading = true, iteratorStateQuinary.prev = 1, iteratorStateQuinary.next = 4, customReportApi.customReportDatasets();
          case 4:
            currentValueSecondaryItem = iteratorStateQuinary.sent;
            currentValueSecondaryCandidate = currentValueSecondaryItem.data && Array.isArray(currentValueSecondaryItem.data.datasets) ? currentValueSecondaryItem.data.datasets : [];
            componentInstanceAlternate.datasets = currentValueSecondaryCandidate.length ? currentValueSecondaryCandidate : [{
              name: "history",
              label: "历史数据"
            }, {
              name: "alarm",
              label: "历史告警"
            }];
            iteratorStateQuinary.next = 12;
            break;
          case 9:
            iteratorStateQuinary.prev = 9;
            iteratorStateQuinary.t0 = iteratorStateQuinary.catch(1);
            componentInstanceAlternate.datasets = [{
              name: "history",
              label: "历史数据"
            }, {
              name: "alarm",
              label: "历史告警"
            }];
          case 12:
            return iteratorStateQuinary.prev = 12, componentInstanceAlternate.datasetsLoading = false, iteratorStateQuinary.finish(12);
          case 15:
          case "end":
            return iteratorStateQuinary.stop();
        }
      }, resolveValueSenary, null, [[1, 9, 12, 15]]);
    }))();
  
}

export function loadGroups(this: Value) {
  const __viewContext: Value = this;
    var componentInstanceBackup = __viewContext;
    return runTask(getTaskRuntime().mark(function resolveValueSeptenary() {
      var currentValueSecondaryContext: Value, currentValueSecondaryReference: Value;
      return getTaskRuntime().wrap(function (iteratorStateSenary?: Value) {
        for (;;) switch (iteratorStateSenary.prev = iteratorStateSenary.next) {
          case 0:
            return iteratorStateSenary.prev = 0, iteratorStateSenary.next = 3, customReportApi.customReportGroups();
          case 3:
            currentValueSecondaryContext = iteratorStateSenary.sent;
            currentValueSecondaryReference = currentValueSecondaryContext && currentValueSecondaryContext.data;
            componentInstanceBackup.groups = currentValueSecondaryReference && Number(currentValueSecondaryReference.code) === 0 && Array.isArray(currentValueSecondaryReference.list) ? currentValueSecondaryReference.list : [];
            iteratorStateSenary.next = 11;
            break;
          case 8:
            iteratorStateSenary.prev = 8;
            iteratorStateSenary.t0 = iteratorStateSenary.catch(0);
            componentInstanceBackup.groups = [];
          case 11:
          case "end":
            return iteratorStateSenary.stop();
        }
      }, resolveValueSeptenary, null, [[0, 8]]);
    }))();
  
}

export function loadSchemes(this: Value) {
  const __viewContext: Value = this;
    var componentInstanceCached = __viewContext;
    return runTask(getTaskRuntime().mark(function resolveValueOctonary() {
      var currentValueSecondarySummary: Value, currentValueSecondaryDetail: Value;
      return getTaskRuntime().wrap(function (iteratorStateSeptenary?: Value) {
        for (;;) switch (iteratorStateSeptenary.prev = iteratorStateSeptenary.next) {
          case 0:
            if (componentInstanceCached.report.uuid) {
              iteratorStateSeptenary.next = 2;
              break;
            }
            return iteratorStateSeptenary.abrupt("return");
          case 2:
            return componentInstanceCached.schemesLoading = true, iteratorStateSeptenary.prev = 3, iteratorStateSeptenary.next = 6, customReportApi.customReportSchemes(componentInstanceCached.report.uuid);
          case 6:
            currentValueSecondarySummary = iteratorStateSeptenary.sent;
            currentValueSecondaryDetail = currentValueSecondarySummary && currentValueSecondarySummary.data;
            componentInstanceCached.schemes = currentValueSecondaryDetail && Number(currentValueSecondaryDetail.code) === 0 && Array.isArray(currentValueSecondaryDetail.list) ? currentValueSecondaryDetail.list : [];
            iteratorStateSeptenary.next = 14;
            break;
          case 11:
            iteratorStateSeptenary.prev = 11;
            iteratorStateSeptenary.t0 = iteratorStateSeptenary.catch(3);
            componentInstanceCached.schemes = [];
          case 14:
            return iteratorStateSeptenary.prev = 14, componentInstanceCached.schemesLoading = false, iteratorStateSeptenary.finish(14);
          case 17:
          case "end":
            return iteratorStateSeptenary.stop();
        }
      }, resolveValueOctonary, null, [[3, 11, 14, 17]]);
    }))();
  
}

export function applyScheme(this: Value, payloadValue: Value) {
  const __viewContext: Value = this;
    var componentInstanceCandidate = __viewContext;
    return runTask(getTaskRuntime().mark(function resolveValueNonary() {
      var currentValueSecondaryPayload: Value, currentValueSecondaryResponse: Value, currentValueSecondaryRequest: Value, currentValueSecondaryOption: Value;
      return getTaskRuntime().wrap(function (iteratorStateOctonary?: Value) {
        for (;;) switch (iteratorStateOctonary.prev = iteratorStateOctonary.next) {
          case 0:
            if (currentValueSecondaryPayload = componentInstanceCandidate.schemes.find(function (entryItemOutgoing?: Value) {
              return entryItemOutgoing.uuid === payloadValue;
            })) {
              iteratorStateOctonary.next = 3;
              break;
            }
            return iteratorStateOctonary.abrupt("return");
          case 3:
            if (currentValueSecondaryResponse = mergeRecords(mergeRecords({}, componentInstanceCandidate.datasetOptions), currentValueSecondaryPayload.datasetOptions || {}), String(currentValueSecondaryResponse.externalSql || "").trim() || (currentValueSecondaryResponse.externalSql = componentInstanceCandidate.datasetOptions.externalSql || ""), currentValueSecondaryRequest = String(currentValueSecondaryResponse.dataset || "") || componentInstanceCandidate.dataset, currentValueSecondaryOption = currentValueSecondaryRequest !== componentInstanceCandidate.dataset, componentInstanceCandidate.dataset = currentValueSecondaryRequest, componentInstanceCandidate.datasetOptions = currentValueSecondaryResponse, componentInstanceCandidate.schemeParameterValues = mergeRecords({}, currentValueSecondaryPayload.parameterValues || {}), !currentValueSecondaryOption) {
              iteratorStateOctonary.next = 15;
              break;
            }
            return componentInstanceCandidate.fieldSearch = "", iteratorStateOctonary.next = 14, componentInstanceCandidate.loadFields();
          case 14:
            componentInstanceCandidate.editor && "function" == typeof componentInstanceCandidate.editor.setFields && componentInstanceCandidate.editor.setFields(componentInstanceCandidate.fields);
          case 15:
            componentInstanceCandidate.loadPreviewRows();
          case 16:
          case "end":
            return iteratorStateOctonary.stop();
        }
      }, resolveValueNonary);
    }))();
  
}

export function openSchemeSave(this: Value) {
  const __viewContext: Value = this;
    __viewContext.schemeName = "";
    __viewContext.schemeSaveVisible = true;
  
}

export function saveScheme(this: Value) {
  const __viewContext: Value = this;
    var componentInstanceCaptured = __viewContext;
    return runTask(getTaskRuntime().mark(function resolveValueDenary() {
      var currentValueSecondaryState: Value, currentValueSecondarySnapshot: Value;
      return getTaskRuntime().wrap(function (iteratorStateNonary?: Value) {
        for (;;) switch (iteratorStateNonary.prev = iteratorStateNonary.next) {
          case 0:
            if (componentInstanceCaptured.schemeName) {
              iteratorStateNonary.next = 3;
              break;
            }
            return __message.warning(componentInstanceCaptured.$t("customReport.designerSchemeNameRequired")), iteratorStateNonary.abrupt("return");
          case 3:
            return componentInstanceCaptured.schemeSaving = true, iteratorStateNonary.prev = 4, iteratorStateNonary.next = 7, customReportApi.customReportScheme({
              uuid: componentInstanceCaptured.selectedSchemeUuid,
              templateUuid: componentInstanceCaptured.report.uuid,
              name: componentInstanceCaptured.schemeName,
              datasetOptions: mergeRecords(mergeRecords({}, componentInstanceCaptured.datasetOptions), {}, {
                dataset: componentInstanceCaptured.dataset
              }),
              parameters: componentInstanceCaptured.parameters,
              parameterValues: Object.keys(componentInstanceCaptured.schemeParameterValues || {}).length ? mergeRecords({}, componentInstanceCaptured.schemeParameterValues) : componentInstanceCaptured.parameters.reduce(function (accumulator?: Value, currentItem?: Value) {
                return accumulator[currentItem.name] = currentItem.defaultValue, accumulator;
              }, {})
            });
          case 7:
            if (currentValueSecondaryState = iteratorStateNonary.sent, (currentValueSecondarySnapshot = currentValueSecondaryState && currentValueSecondaryState.data) && Number(currentValueSecondarySnapshot.code) === 0) {
              iteratorStateNonary.next = 11;
              break;
            }
            throw new Error(currentValueSecondarySnapshot && currentValueSecondarySnapshot.error ? currentValueSecondarySnapshot.error : "方案保存失败");
          case 11:
            return componentInstanceCaptured.schemeSaveVisible = false, iteratorStateNonary.next = 14, componentInstanceCaptured.loadSchemes();
          case 14:
            currentValueSecondarySnapshot.data && currentValueSecondarySnapshot.data.uuid && (componentInstanceCaptured.selectedSchemeUuid = currentValueSecondarySnapshot.data.uuid);
            __message.success(componentInstanceCaptured.$t("customReport.designerSchemeSaved"));
            iteratorStateNonary.next = 21;
            break;
          case 18:
            iteratorStateNonary.prev = 18;
            iteratorStateNonary.t0 = iteratorStateNonary.catch(4);
            __message.error(iteratorStateNonary.t0.message || componentInstanceCaptured.$t("customReport.designerSchemeSaveFailed"));
          case 21:
            return iteratorStateNonary.prev = 21, componentInstanceCaptured.schemeSaving = false, iteratorStateNonary.finish(21);
          case 24:
          case "end":
            return iteratorStateNonary.stop();
        }
      }, resolveValueDenary, null, [[4, 18, 21, 24]]);
    }))();
  
}

export function removeScheme(this: Value, _extraArg1: Value, _extraArg2: Value, _extraArg3: Value, _extraArg4: Value, _extraArg5: Value, _extraArg6: Value, _extraArg7: Value, _extraArg8: Value) {
  const __viewContext: Value = this;
    var componentInstanceCombined = __viewContext;
    return runTask(getTaskRuntime().mark(function resolveValueAuxiliary(_extraArg1?: Value, _extraArg2?: Value, _extraArg3?: Value, _extraArg4?: Value, _extraArg5?: Value, _extraArg6?: Value, _extraArg7?: Value, _extraArg8?: Value) {
      var currentValueSecondaryHandle: Value;
      return getTaskRuntime().wrap(function (iteratorStateDenary?: Value, _extraArg2?: Value, _extraArg3?: Value, _extraArg4?: Value, _extraArg5?: Value, _extraArg6?: Value, _extraArg7?: Value, _extraArg8?: Value) {
        for (;;) switch (iteratorStateDenary.prev = iteratorStateDenary.next) {
          case 0:
            if (currentValueSecondaryHandle = componentInstanceCombined.schemes.find(function (entryItemPending?: Value) {
              return entryItemPending.uuid === componentInstanceCombined.selectedSchemeUuid;
            })) {
              iteratorStateDenary.next = 3;
              break;
            }
            return iteratorStateDenary.abrupt("return");
          case 3:
            __confirm({
              title: "删除方案“".concat(currentValueSecondaryHandle.name, "”？"),
              content: "删除后不可恢复",
              onOk: function (_extraArg1?: Value, _extraArg2?: Value, _extraArg3?: Value, _extraArg4?: Value, _extraArg5?: Value, _extraArg6?: Value, _extraArg7?: Value, _extraArg8?: Value) {
                var resolvedValue = runTask(getTaskRuntime().mark(function resolveValueAlternate() {
                  var currentValueSecondaryBuffer: Value, currentValueSecondaryList: Value;
                  return getTaskRuntime().wrap(function (iteratorStateAuxiliary?: Value) {
                    for (;;) switch (iteratorStateAuxiliary.prev = iteratorStateAuxiliary.next) {
                      case 0:
                        return iteratorStateAuxiliary.prev = 0, iteratorStateAuxiliary.next = 3, customReportApi.customReportSchemeDelete(currentValueSecondaryHandle.uuid, componentInstanceCombined.report.uuid);
                      case 3:
                        if (currentValueSecondaryBuffer = iteratorStateAuxiliary.sent, (currentValueSecondaryList = currentValueSecondaryBuffer && currentValueSecondaryBuffer.data) && Number(currentValueSecondaryList.code) === 0) {
                          iteratorStateAuxiliary.next = 7;
                          break;
                        }
                        throw new Error(currentValueSecondaryList && currentValueSecondaryList.error ? currentValueSecondaryList.error : "方案删除失败");
                      case 7:
                        return componentInstanceCombined.selectedSchemeUuid = void 0, iteratorStateAuxiliary.next = 10, componentInstanceCombined.loadSchemes();
                      case 10:
                        iteratorStateAuxiliary.next = 16;
                        break;
                      case 12:
                        throw iteratorStateAuxiliary.prev = 12, iteratorStateAuxiliary.t0 = iteratorStateAuxiliary.catch(0), __message.error(iteratorStateAuxiliary.t0.message || componentInstanceCombined.$t("customReport.designerSchemeDeleteFailed")), iteratorStateAuxiliary.t0;
                      case 16:
                      case "end":
                        return iteratorStateAuxiliary.stop();
                    }
                  }, resolveValueAlternate, null, [[0, 12]]);
                }));
                return function (_extraArg1?: Value, _extraArg2?: Value, _extraArg3?: Value, _extraArg4?: Value, _extraArg5?: Value, _extraArg6?: Value, _extraArg7?: Value, _extraArg8?: Value) {
                  return resolvedValue.apply(__viewContext, arguments as Value);
                };
              }()
            });
          case 4:
          case "end":
            return iteratorStateDenary.stop();
        }
      }, resolveValueAuxiliary);
    }))();
  
}

export function onDataSourcesChanged(this: Value) {
  const __viewContext: Value = this;
    var componentInstanceCompact = __viewContext;
    return runTask(getTaskRuntime().mark(function resolveValueBackup() {
      var currentValueSecondaryMap: Value;
      return getTaskRuntime().wrap(function (iteratorStateAlternate?: Value) {
        for (;;) switch (iteratorStateAlternate.prev = iteratorStateAlternate.next) {
          case 0:
            return currentValueSecondaryMap = componentInstanceCompact.dataset, iteratorStateAlternate.next = 3, componentInstanceCompact.loadDatasets();
          case 3:
            if (componentInstanceCompact.datasets.some(function (entryItemPreferred?: Value) {
              return entryItemPreferred.name === currentValueSecondaryMap;
            })) {
              iteratorStateAlternate.next = 10;
              break;
            }
            return componentInstanceCompact.dataset = componentInstanceCompact.datasets[0] ? componentInstanceCompact.datasets[0].name : "history", componentInstanceCompact.datasetOptions = mergeRecords(mergeRecords({}, componentInstanceCompact.datasetOptions), {}, {
              externalTable: "",
              externalColumns: [],
              externalTimeColumn: "",
              externalDeviceColumn: "",
              externalDataColumn: "",
              deviceUuids: [],
              dataUuids: []
            }), iteratorStateAlternate.next = 8, componentInstanceCompact.changeDataset();
          case 8:
            iteratorStateAlternate.next = 15;
            break;
          case 10:
            if (!String(currentValueSecondaryMap).startsWith("external:")) {
              iteratorStateAlternate.next = 15;
              break;
            }
            return iteratorStateAlternate.next = 13, componentInstanceCompact.loadFields();
          case 13:
            return iteratorStateAlternate.next = 15, componentInstanceCompact.loadPreviewRows();
          case 15:
          case "end":
            return iteratorStateAlternate.stop();
        }
      }, resolveValueBackup);
    }))();
  
}

export function pruneConditionRules(this: Value) {
  const __viewContext: Value = this;
    return reportparametersMod.pruneConditionRules.apply(__viewContext, arguments as Value);
  
}

export function applyExternalFields(this: Value, fieldValueSecondary: Value) {
  const __viewContext: Value = this;
    return reportfieldsMod.applyExternalFields.apply(__viewContext, arguments as Value);
  
}

export function mountEditor(this: Value, _extraArg1: Value, _extraArg2: Value, _extraArg3: Value, _extraArg4: Value, _extraArg5: Value, _extraArg6: Value, _extraArg7: Value, _extraArg8: Value) {
  const __viewContext: Value = this;
    var currentValueSecondaryGroup = arguments,
      componentInstanceContextual = __viewContext;
    return runTask(getTaskRuntime().mark(function resolveValueCached() {
      var currentValueSecondaryNode: Value, currentValueSecondaryField: Value, currentValueSecondaryFlag: Value;
      return getTaskRuntime().wrap(function (iteratorStateBackup?: Value) {
        for (;;) switch (iteratorStateBackup.prev = iteratorStateBackup.next) {
          case 0:
            return currentValueSecondaryNode = currentValueSecondaryGroup.length > 0 && void 0 !== currentValueSecondaryGroup[0] ? currentValueSecondaryGroup[0] : componentInstanceContextual.initializeGeneration, iteratorStateBackup.next = 3, Promise.resolve(module_447a);
          case 3:
            if (currentValueSecondaryField = iteratorStateBackup.sent, currentValueSecondaryFlag = currentValueSecondaryField.createReportEditor, currentValueSecondaryNode === componentInstanceContextual.initializeGeneration && componentInstanceContextual.$refs.univerContainer) {
              iteratorStateBackup.next = 7;
              break;
            }
            return iteratorStateBackup.abrupt("return");
          case 7:
            componentInstanceContextual.editor = currentValueSecondaryFlag(componentInstanceContextual.$refs.univerContainer, componentInstanceContextual.schema, {
              fields: componentInstanceContextual.fields,
              title: componentInstanceContextual.report.name,
              previewRows: componentInstanceContextual.previewRows,
              overlayContainer: componentInstanceContextual.$refs.chartOverlayContainer,
              onChartSelect: function (fieldValueTertiary?: Value) {
                return componentInstanceContextual.selectChart(fieldValueTertiary);
              },
              onChartsChange: function (fieldValueQuaternary?: Value) {
                componentInstanceContextual.charts = fieldValueQuaternary;
              },
              onImagesChange: function (fieldValueQuinary?: Value) {
                componentInstanceContextual.images = fieldValueQuinary;
              },
              onWarn: function (fieldValueSenary?: Value) {
                return __message.warning(String(fieldValueSenary || "").replace(/^\[Univer\] /, ""), 3);
              }
            });
            componentInstanceContextual.editorReady = true;
          case 9:
          case "end":
            return iteratorStateBackup.stop();
        }
      }, resolveValueCached);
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
    var componentInstanceDetailed = __viewContext;
    return runTask(getTaskRuntime().mark(function resolveValueCombined() {
      return getTaskRuntime().wrap(function (iteratorStateCaptured?: Value) {
        for (;;) switch (iteratorStateCaptured.prev = iteratorStateCaptured.next) {
          case 0:
            return iteratorStateCaptured.next = 2, componentInstanceDetailed.loadPreviewRows();
          case 2:
            if (!iteratorStateCaptured.sent) {
              iteratorStateCaptured.next = 4;
              break;
            }
            componentInstanceDetailed.showDataSourcePanel = false;
          case 4:
          case "end":
            return iteratorStateCaptured.stop();
        }
      }, resolveValueCombined);
    }))();
  
}

export function updatePreviewTransform(this: Value, _extraArg1: Value, _extraArg2: Value, _extraArg3: Value, _extraArg4: Value, _extraArg5: Value, _extraArg6: Value, _extraArg7: Value, _extraArg8: Value) {
  const __viewContext: Value = this;
    var selectedValueSeptenary = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : __viewContext.datasetOptions;
    if (!__viewContext.previewAggregated && __viewContext.previewComplete) {
      var reduceValue = __viewContext.parameters.reduce(function (accumulatorSecondary?: Value, currentItemSecondary?: Value) {
        return void 0 !== currentItemSecondary.defaultValue && "" !== currentItemSecondary.defaultValue && (accumulatorSecondary[currentItemSecondary.name] = currentItemSecondary.defaultValue), accumulatorSecondary;
      }, mergeRecords({}, __viewContext.schemeParameterValues));
      __viewContext.previewRows = historyDataSeries.buildHistoryDataSeries(__viewContext.rawPreviewRows, selectedValueSeptenary).map(function (entryItemShared?: Value) {
        return mergeRecords(mergeRecords({}, entryItemShared), {}, {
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

export function insertField(this: Value, fieldValueSeptenary: Value) {
  const __viewContext: Value = this;
    __viewContext.editor && __viewContext.editor.insertField(fieldValueSeptenary);
  
}

export function insertFormula(this: Value) {
  const __viewContext: Value = this;
    __viewContext.editor && "function" == typeof __viewContext.editor.insertFormula && __viewContext.editor.insertFormula(__viewContext.adaptFormulaRows(__viewContext.formulaDraft));
  
}

export function adaptFormulaRows(this: Value, fieldValueOctonary: Value) {
  const __viewContext: Value = this;
    var detailRowNumberValue = __viewContext.detailRowNumber;
    return String(fieldValueOctonary || "").replace(/\b([A-Z]{1,3})3\b/g, function (leftItem?: Value, leftItemSecondary?: Value) {
      return "".concat(leftItemSecondary).concat(detailRowNumberValue);
    });
  
}

export function filterCatalogOption(this: Value, fieldValueNonary: Value, componentOptionsValue: Value) {
  const __viewContext: Value = this;
    var selectedValueOctonary = componentOptionsValue && componentOptionsValue.componentOptions && componentOptionsValue.componentOptions.propsData ? componentOptionsValue.componentOptions.propsData.value : "";
    return (__viewContext.catalogTextMap[selectedValueOctonary] || "").includes(String(fieldValueNonary || "").trim().toLowerCase());
  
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
      var booleanValue = Boolean(__viewContext.selectedChartId),
        selectedValueNonary = __viewContext.selectedChartId ? __viewContext.editor.updateChart(__viewContext.selectedChartId, mergeRecords({}, __viewContext.chartDraft)) : __viewContext.editor.insertChart(mergeRecords({}, __viewContext.chartDraft));
      selectedValueNonary ? (__viewContext.charts = __viewContext.editor.getCharts(), __viewContext.selectedChartId = selectedValueNonary.id, __viewContext.chartDraft = mergeRecords(mergeRecords(mergeRecords({}, __viewContext.chartDraft), selectedValueNonary), {}, {
        valueFields: selectedValueNonary.valueFields.slice()
      }), __message.success(booleanValue ? __viewContext.$t("customReport.designerChartUpdated") : __viewContext.$t("customReport.designerChartInserted"))) : __message.warning(__viewContext.$t("customReport.designerSelectArea"));
    } catch (currentValueTertiaryEntry: Value) {
      __message.error(__viewContext.$t("customReport.designerChartInsertFailed"));
    }
  
}

export function openChartProperties(this: Value) {
  const __viewContext: Value = this;
    var componentInstanceEffective = __viewContext;
    __viewContext.propertyTab = "charts";
    window.innerWidth <= 1180 && __nextTick(function () {
      componentInstanceEffective.$refs.properties && componentInstanceEffective.$refs.properties.scrollIntoView({
        behavior: "smooth",
        block: "nearest"
      });
    });
  
}

export function openReportProperties(this: Value) {
  const __viewContext: Value = this;
    var componentInstanceExpanded = __viewContext;
    __viewContext.propertyTab = "report";
    window.innerWidth <= 1180 && __nextTick(function () {
      componentInstanceExpanded.$refs.properties && componentInstanceExpanded.$refs.properties.scrollIntoView({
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
