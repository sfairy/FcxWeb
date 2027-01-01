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
    var componentInstanceAlternate = __viewContext;
    return runTask(getTaskRuntime().mark(function resolveValueSenary() {
      var currentFieldValueSecondaryItem: Value, currentFieldValueSecondaryCandidate: Value;
      return getTaskRuntime().wrap(function (loopCursorQuinary?: Value) {
        for (;;) switch (loopCursorQuinary.prev = loopCursorQuinary.next) {
          case 0:
            return componentInstanceAlternate.datasetsLoading = true, loopCursorQuinary.prev = 1, loopCursorQuinary.next = 4, customReportApi.customReportDatasets();
          case 4:
            currentFieldValueSecondaryItem = loopCursorQuinary.sent;
            currentFieldValueSecondaryCandidate = currentFieldValueSecondaryItem.data && Array.isArray(currentFieldValueSecondaryItem.data.datasets) ? currentFieldValueSecondaryItem.data.datasets : [];
            componentInstanceAlternate.datasets = currentFieldValueSecondaryCandidate.length ? currentFieldValueSecondaryCandidate : [{
              name: "history",
              label: "历史数据"
            }, {
              name: "alarm",
              label: "历史告警"
            }];
            loopCursorQuinary.next = 12;
            break;
          case 9:
            loopCursorQuinary.prev = 9;
            loopCursorQuinary.t0 = loopCursorQuinary.catch(1);
            componentInstanceAlternate.datasets = [{
              name: "history",
              label: "历史数据"
            }, {
              name: "alarm",
              label: "历史告警"
            }];
          case 12:
            return loopCursorQuinary.prev = 12, componentInstanceAlternate.datasetsLoading = false, loopCursorQuinary.finish(12);
          case 15:
          case "end":
            return loopCursorQuinary.stop();
        }
      }, resolveValueSenary, null, [[1, 9, 12, 15]]);
    }))();
  
}

export function loadGroups(this: Value) {
  const __viewContext: Value = this;
    var componentInstanceBackup = __viewContext;
    return runTask(getTaskRuntime().mark(function resolveValueSeptenary() {
      var currentFieldValueSecondaryContext: Value, currentFieldValueSecondaryReference: Value;
      return getTaskRuntime().wrap(function (loopCursorSenary?: Value) {
        for (;;) switch (loopCursorSenary.prev = loopCursorSenary.next) {
          case 0:
            return loopCursorSenary.prev = 0, loopCursorSenary.next = 3, customReportApi.customReportGroups();
          case 3:
            currentFieldValueSecondaryContext = loopCursorSenary.sent;
            currentFieldValueSecondaryReference = currentFieldValueSecondaryContext && currentFieldValueSecondaryContext.data;
            componentInstanceBackup.groups = currentFieldValueSecondaryReference && Number(currentFieldValueSecondaryReference.code) === 0 && Array.isArray(currentFieldValueSecondaryReference.list) ? currentFieldValueSecondaryReference.list : [];
            loopCursorSenary.next = 11;
            break;
          case 8:
            loopCursorSenary.prev = 8;
            loopCursorSenary.t0 = loopCursorSenary.catch(0);
            componentInstanceBackup.groups = [];
          case 11:
          case "end":
            return loopCursorSenary.stop();
        }
      }, resolveValueSeptenary, null, [[0, 8]]);
    }))();
  
}

export function loadSchemes(this: Value) {
  const __viewContext: Value = this;
    var cachedComponentState = __viewContext;
    return runTask(getTaskRuntime().mark(function resolveValueOctonary() {
      var currentFieldValueSecondarySummary: Value, currentFieldValueSecondaryDetail: Value;
      return getTaskRuntime().wrap(function (loopCursorSeptenary?: Value) {
        for (;;) switch (loopCursorSeptenary.prev = loopCursorSeptenary.next) {
          case 0:
            if (cachedComponentState.report.uuid) {
              loopCursorSeptenary.next = 2;
              break;
            }
            return loopCursorSeptenary.abrupt("return");
          case 2:
            return cachedComponentState.schemesLoading = true, loopCursorSeptenary.prev = 3, loopCursorSeptenary.next = 6, customReportApi.customReportSchemes(cachedComponentState.report.uuid);
          case 6:
            currentFieldValueSecondarySummary = loopCursorSeptenary.sent;
            currentFieldValueSecondaryDetail = currentFieldValueSecondarySummary && currentFieldValueSecondarySummary.data;
            cachedComponentState.schemes = currentFieldValueSecondaryDetail && Number(currentFieldValueSecondaryDetail.code) === 0 && Array.isArray(currentFieldValueSecondaryDetail.list) ? currentFieldValueSecondaryDetail.list : [];
            loopCursorSeptenary.next = 14;
            break;
          case 11:
            loopCursorSeptenary.prev = 11;
            loopCursorSeptenary.t0 = loopCursorSeptenary.catch(3);
            cachedComponentState.schemes = [];
          case 14:
            return loopCursorSeptenary.prev = 14, cachedComponentState.schemesLoading = false, loopCursorSeptenary.finish(14);
          case 17:
          case "end":
            return loopCursorSeptenary.stop();
        }
      }, resolveValueOctonary, null, [[3, 11, 14, 17]]);
    }))();
  
}

export function applyScheme(this: Value, payloadValue: Value) {
  const __viewContext: Value = this;
    var componentInstanceCandidate = __viewContext;
    return runTask(getTaskRuntime().mark(function resolveValueNonary() {
      var currentFieldValueSecondaryPayload: Value, currentFieldValueSecondaryResponse: Value, currentFieldValueSecondaryRequest: Value, currentFieldValueSecondaryOption: Value;
      return getTaskRuntime().wrap(function (loopCursorOctonary?: Value) {
        for (;;) switch (loopCursorOctonary.prev = loopCursorOctonary.next) {
          case 0:
            if (currentFieldValueSecondaryPayload = componentInstanceCandidate.schemes.find(function (entryItemOutgoing?: Value) {
              return entryItemOutgoing.uuid === payloadValue;
            })) {
              loopCursorOctonary.next = 3;
              break;
            }
            return loopCursorOctonary.abrupt("return");
          case 3:
            if (currentFieldValueSecondaryResponse = mergeRecords(mergeRecords({}, componentInstanceCandidate.datasetOptions), currentFieldValueSecondaryPayload.datasetOptions || {}), String(currentFieldValueSecondaryResponse.externalSql || "").trim() || (currentFieldValueSecondaryResponse.externalSql = componentInstanceCandidate.datasetOptions.externalSql || ""), currentFieldValueSecondaryRequest = String(currentFieldValueSecondaryResponse.dataset || "") || componentInstanceCandidate.dataset, currentFieldValueSecondaryOption = currentFieldValueSecondaryRequest !== componentInstanceCandidate.dataset, componentInstanceCandidate.dataset = currentFieldValueSecondaryRequest, componentInstanceCandidate.datasetOptions = currentFieldValueSecondaryResponse, componentInstanceCandidate.schemeParameterValues = mergeRecords({}, currentFieldValueSecondaryPayload.parameterValues || {}), !currentFieldValueSecondaryOption) {
              loopCursorOctonary.next = 15;
              break;
            }
            return componentInstanceCandidate.fieldSearch = "", loopCursorOctonary.next = 14, componentInstanceCandidate.loadFields();
          case 14:
            componentInstanceCandidate.editor && "function" == typeof componentInstanceCandidate.editor.setFields && componentInstanceCandidate.editor.setFields(componentInstanceCandidate.fields);
          case 15:
            componentInstanceCandidate.loadPreviewRows();
          case 16:
          case "end":
            return loopCursorOctonary.stop();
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
      var currentFieldValueSecondaryState: Value, currentFieldValueSecondarySnapshot: Value;
      return getTaskRuntime().wrap(function (loopCursorNonary?: Value) {
        for (;;) switch (loopCursorNonary.prev = loopCursorNonary.next) {
          case 0:
            if (componentInstanceCaptured.schemeName) {
              loopCursorNonary.next = 3;
              break;
            }
            return __message.warning(componentInstanceCaptured.$t("customReport.designerSchemeNameRequired")), loopCursorNonary.abrupt("return");
          case 3:
            return componentInstanceCaptured.schemeSaving = true, loopCursorNonary.prev = 4, loopCursorNonary.next = 7, customReportApi.customReportScheme({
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
            if (currentFieldValueSecondaryState = loopCursorNonary.sent, (currentFieldValueSecondarySnapshot = currentFieldValueSecondaryState && currentFieldValueSecondaryState.data) && Number(currentFieldValueSecondarySnapshot.code) === 0) {
              loopCursorNonary.next = 11;
              break;
            }
            throw new Error(currentFieldValueSecondarySnapshot && currentFieldValueSecondarySnapshot.error ? currentFieldValueSecondarySnapshot.error : "方案保存失败");
          case 11:
            return componentInstanceCaptured.schemeSaveVisible = false, loopCursorNonary.next = 14, componentInstanceCaptured.loadSchemes();
          case 14:
            currentFieldValueSecondarySnapshot.data && currentFieldValueSecondarySnapshot.data.uuid && (componentInstanceCaptured.selectedSchemeUuid = currentFieldValueSecondarySnapshot.data.uuid);
            __message.success(componentInstanceCaptured.$t("customReport.designerSchemeSaved"));
            loopCursorNonary.next = 21;
            break;
          case 18:
            loopCursorNonary.prev = 18;
            loopCursorNonary.t0 = loopCursorNonary.catch(4);
            __message.error(loopCursorNonary.t0.message || componentInstanceCaptured.$t("customReport.designerSchemeSaveFailed"));
          case 21:
            return loopCursorNonary.prev = 21, componentInstanceCaptured.schemeSaving = false, loopCursorNonary.finish(21);
          case 24:
          case "end":
            return loopCursorNonary.stop();
        }
      }, resolveValueDenary, null, [[4, 18, 21, 24]]);
    }))();
  
}

export function removeScheme(this: Value, _extraArg1: Value, _extraArg2: Value, _extraArg3: Value, _extraArg4: Value, _extraArg5: Value, _extraArg6: Value, _extraArg7: Value, _extraArg8: Value) {
  const __viewContext: Value = this;
    var componentInstanceCombined = __viewContext;
    return runTask(getTaskRuntime().mark(function resolveValueAuxiliary(_extraArg1?: Value, _extraArg2?: Value, _extraArg3?: Value, _extraArg4?: Value, _extraArg5?: Value, _extraArg6?: Value, _extraArg7?: Value, _extraArg8?: Value) {
      var currentFieldValueSecondaryHandle: Value;
      return getTaskRuntime().wrap(function (loopCursorDenary?: Value, _extraArg2?: Value, _extraArg3?: Value, _extraArg4?: Value, _extraArg5?: Value, _extraArg6?: Value, _extraArg7?: Value, _extraArg8?: Value) {
        for (;;) switch (loopCursorDenary.prev = loopCursorDenary.next) {
          case 0:
            if (currentFieldValueSecondaryHandle = componentInstanceCombined.schemes.find(function (entryItemPending?: Value) {
              return entryItemPending.uuid === componentInstanceCombined.selectedSchemeUuid;
            })) {
              loopCursorDenary.next = 3;
              break;
            }
            return loopCursorDenary.abrupt("return");
          case 3:
            __confirm({
              title: "删除方案“".concat(currentFieldValueSecondaryHandle.name, "”？"),
              content: "删除后不可恢复",
              onOk: function (_extraArg1?: Value, _extraArg2?: Value, _extraArg3?: Value, _extraArg4?: Value, _extraArg5?: Value, _extraArg6?: Value, _extraArg7?: Value, _extraArg8?: Value) {
                var resolvedValue = runTask(getTaskRuntime().mark(function resolveValueAlternate() {
                  var currentFieldValueSecondaryBuffer: Value, currentFieldValueSecondaryList: Value;
                  return getTaskRuntime().wrap(function (loopCursorAuxiliary?: Value) {
                    for (;;) switch (loopCursorAuxiliary.prev = loopCursorAuxiliary.next) {
                      case 0:
                        return loopCursorAuxiliary.prev = 0, loopCursorAuxiliary.next = 3, customReportApi.customReportSchemeDelete(currentFieldValueSecondaryHandle.uuid, componentInstanceCombined.report.uuid);
                      case 3:
                        if (currentFieldValueSecondaryBuffer = loopCursorAuxiliary.sent, (currentFieldValueSecondaryList = currentFieldValueSecondaryBuffer && currentFieldValueSecondaryBuffer.data) && Number(currentFieldValueSecondaryList.code) === 0) {
                          loopCursorAuxiliary.next = 7;
                          break;
                        }
                        throw new Error(currentFieldValueSecondaryList && currentFieldValueSecondaryList.error ? currentFieldValueSecondaryList.error : "方案删除失败");
                      case 7:
                        return componentInstanceCombined.selectedSchemeUuid = void 0, loopCursorAuxiliary.next = 10, componentInstanceCombined.loadSchemes();
                      case 10:
                        loopCursorAuxiliary.next = 16;
                        break;
                      case 12:
                        throw loopCursorAuxiliary.prev = 12, loopCursorAuxiliary.t0 = loopCursorAuxiliary.catch(0), __message.error(loopCursorAuxiliary.t0.message || componentInstanceCombined.$t("customReport.designerSchemeDeleteFailed")), loopCursorAuxiliary.t0;
                      case 16:
                      case "end":
                        return loopCursorAuxiliary.stop();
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
            return loopCursorDenary.stop();
        }
      }, resolveValueAuxiliary);
    }))();
  
}

export function onDataSourcesChanged(this: Value) {
  const __viewContext: Value = this;
    var componentInstanceCompact = __viewContext;
    return runTask(getTaskRuntime().mark(function resolveValueBackup() {
      var currentFieldValueSecondaryMap: Value;
      return getTaskRuntime().wrap(function (loopCursorAlternate?: Value) {
        for (;;) switch (loopCursorAlternate.prev = loopCursorAlternate.next) {
          case 0:
            return currentFieldValueSecondaryMap = componentInstanceCompact.dataset, loopCursorAlternate.next = 3, componentInstanceCompact.loadDatasets();
          case 3:
            if (componentInstanceCompact.datasets.some(function (entryItemPreferred?: Value) {
              return entryItemPreferred.name === currentFieldValueSecondaryMap;
            })) {
              loopCursorAlternate.next = 10;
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
            }), loopCursorAlternate.next = 8, componentInstanceCompact.changeDataset();
          case 8:
            loopCursorAlternate.next = 15;
            break;
          case 10:
            if (!String(currentFieldValueSecondaryMap).startsWith("external:")) {
              loopCursorAlternate.next = 15;
              break;
            }
            return loopCursorAlternate.next = 13, componentInstanceCompact.loadFields();
          case 13:
            return loopCursorAlternate.next = 15, componentInstanceCompact.loadPreviewRows();
          case 15:
          case "end":
            return loopCursorAlternate.stop();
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
    var currentFieldValueSecondaryGroup = arguments,
      componentInstanceContextual = __viewContext;
    return runTask(getTaskRuntime().mark(function resolveValueCached() {
      var currentFieldValueSecondaryNode: Value, currentFieldValueSecondaryField: Value, currentFieldValueSecondaryFlag: Value;
      return getTaskRuntime().wrap(function (loopCursorBackup?: Value) {
        for (;;) switch (loopCursorBackup.prev = loopCursorBackup.next) {
          case 0:
            return currentFieldValueSecondaryNode = currentFieldValueSecondaryGroup.length > 0 && void 0 !== currentFieldValueSecondaryGroup[0] ? currentFieldValueSecondaryGroup[0] : componentInstanceContextual.initializeGeneration, loopCursorBackup.next = 3, Promise.resolve(univerEditorModule);
          case 3:
            if (currentFieldValueSecondaryField = loopCursorBackup.sent, currentFieldValueSecondaryFlag = currentFieldValueSecondaryField.createReportEditor, currentFieldValueSecondaryNode === componentInstanceContextual.initializeGeneration && componentInstanceContextual.$refs.univerContainer) {
              loopCursorBackup.next = 7;
              break;
            }
            return loopCursorBackup.abrupt("return");
          case 7:
            componentInstanceContextual.editor = currentFieldValueSecondaryFlag(componentInstanceContextual.$refs.univerContainer, componentInstanceContextual.schema, {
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
            return loopCursorBackup.stop();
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
      return getTaskRuntime().wrap(function (loopCursorCaptured?: Value) {
        for (;;) switch (loopCursorCaptured.prev = loopCursorCaptured.next) {
          case 0:
            return loopCursorCaptured.next = 2, componentInstanceDetailed.loadPreviewRows();
          case 2:
            if (!loopCursorCaptured.sent) {
              loopCursorCaptured.next = 4;
              break;
            }
            componentInstanceDetailed.showDataSourcePanel = false;
          case 4:
          case "end":
            return loopCursorCaptured.stop();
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
    } catch (currentFieldValueTertiaryEntry: Value) {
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
