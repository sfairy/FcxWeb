// any-boundary: extracted report runtime service logic
import * as module_447a from "@/utils/modules/UniverReportEditor";
import * as historyDataSeries from "@/utils/modules/HistoryDataSeries";
import typeofValue from "@babel/runtime/helpers/esm/typeof";
import * as regeneratorRuntime from "regenerator-runtime/runtime";
import * as asyncToGenerator from "@babel/runtime/helpers/asyncToGenerator";
import extendsHelper from "@babel/runtime/helpers/esm/extends";
import * as customReportApi from "@/api/services/CustomReportApi";
import * as chartRangeOptions from "@/utils/modules/ChartRangeOptions";
export function retry(this: any, recordItem?: any) {
      var componentInstanceCached = this;
      return asyncToGenerator.a(regeneratorRuntime.a().mark(function resolveValueAuxiliary(this: any) {
        var currentValueHandled: any, currentValueIncoming: any;
        return regeneratorRuntime.a().wrap(function(this: any, iteratorStateDenary?: any) {
          for (;;) switch (iteratorStateDenary.prev = iteratorStateDenary.next) {
            case 0:
              return iteratorStateDenary.prev = 0, iteratorStateDenary.next = 3, customReportApi.customReportRunsSecondary(recordItem.uuid);
            case 3:
              if (currentValueHandled = iteratorStateDenary.sent, (currentValueIncoming = currentValueHandled && currentValueHandled.data) && Number(currentValueIncoming.code) === 0) {
                iteratorStateDenary.next = 7;
                break;
              }
              throw new Error(currentValueIncoming && currentValueIncoming.error ? currentValueIncoming.error : componentInstanceCached.$t("customReport.runtimeRunRetryFailed"));
            case 7:
              return iteratorStateDenary.next = 9, componentInstanceCached.loadRuns();
            case 9:
              iteratorStateDenary.next = 14;
              break;
            case 11:
              iteratorStateDenary.prev = 11;
              iteratorStateDenary.t0 = iteratorStateDenary.catch(0);
              componentInstanceCached.$message.error(iteratorStateDenary.t0.message || componentInstanceCached.$t("customReport.runtimeRunRetryFailed"));
            case 14:
            case "end":
              return iteratorStateDenary.stop();
          }
        }, resolveValueAuxiliary, null, [[0, 11]]);
      }))();
}
export function download(this: any, recordInfo?: any) {
      var componentInstanceCandidate = this;
      return asyncToGenerator.a(regeneratorRuntime.a().mark(function resolveValueAlternate(this: any) {
        var currentValueIndexed: any, currentValueJoined: any, currentValueKeyed: any, currentValueLinked: any, currentValueLocal: any, currentValueMapped: any;
        return regeneratorRuntime.a().wrap(function(this: any, iteratorStateAuxiliary?: any) {
          for (;;) switch (iteratorStateAuxiliary.prev = iteratorStateAuxiliary.next) {
            case 0:
              return iteratorStateAuxiliary.prev = 0, iteratorStateAuxiliary.next = 3, customReportApi.customReportRun(recordInfo.uuid);
            case 3:
              currentValueIndexed = iteratorStateAuxiliary.sent;
              currentValueJoined = currentValueIndexed.data instanceof Blob ? currentValueIndexed.data : new Blob([currentValueIndexed.data]);
              currentValueKeyed = window.URL.createObjectURL(currentValueJoined);
              (currentValueLinked = document.createElement("a")).href = currentValueKeyed;
              currentValueLocal = componentInstanceCandidate.templateName || componentInstanceCandidate.templateUuid;
              currentValueMapped = new Date().toISOString().replace(/[:.]/g, "-").slice(0, 19);
              currentValueLinked.download = "".concat(currentValueLocal, "_").concat(currentValueMapped, ".").concat(recordInfo.outputFormat || "xlsx");
              document.body.appendChild(currentValueLinked);
              currentValueLinked.click();
              document.body.removeChild(currentValueLinked);
              window.setTimeout(function(this: any) {
                return window.URL.revokeObjectURL(currentValueKeyed);
              }, 0);
              iteratorStateAuxiliary.next = 20;
              break;
            case 17:
              iteratorStateAuxiliary.prev = 17;
              iteratorStateAuxiliary.t0 = iteratorStateAuxiliary.catch(0);
              componentInstanceCandidate.$message.error(componentInstanceCandidate.$t("customReport.runtimeRunDownloadFailed"));
            case 20:
            case "end":
              return iteratorStateAuxiliary.stop();
          }
        }, resolveValueAlternate, null, [[0, 17]]);
      }))();
}
export function execute(this: any) {
      var componentInstanceCaptured = this;
      return asyncToGenerator.a(regeneratorRuntime.a().mark(function resolveValueBackup(this: any) {
        var currentValueMerged: any, currentValueNested: any, currentValueNormalized: any, currentValueOrdered: any;
        return regeneratorRuntime.a().wrap(function(this: any, iteratorStateAlternate?: any) {
          for (;;) switch (iteratorStateAlternate.prev = iteratorStateAlternate.next) {
            case 0:
              if (!componentInstanceCaptured.executing) {
                iteratorStateAlternate.next = 2;
                break;
              }
              return iteratorStateAlternate.abrupt("return");
            case 2:
              if (currentValueMerged = {}, !componentInstanceCaptured.runParametersText) {
                iteratorStateAlternate.next = 14;
                break;
              }
              if (iteratorStateAlternate.prev = 4, (currentValueMerged = JSON.parse(componentInstanceCaptured.runParametersText)) && "object" === typeofValue(currentValueMerged) && !Array.isArray(currentValueMerged)) {
                iteratorStateAlternate.next = 8;
                break;
              }
              throw new Error();
            case 8:
              iteratorStateAlternate.next = 14;
              break;
            case 10:
              return iteratorStateAlternate.prev = 10, iteratorStateAlternate.t0 = iteratorStateAlternate.catch(4), componentInstanceCaptured.$message.warning(componentInstanceCaptured.$t("customReport.runtimeParamInvalid")), iteratorStateAlternate.abrupt("return");
            case 14:
              iteratorStateAlternate.prev = 14;
              currentValueNested = chartRangeOptions.createChartRangeSelection({}, componentInstanceCaptured.runParameterDefinitions, extendsHelper(extendsHelper({}, componentInstanceCaptured.runParameterValues), currentValueMerged));
              iteratorStateAlternate.next = 23;
              break;
            case 18:
              return iteratorStateAlternate.prev = 18, iteratorStateAlternate.t1 = iteratorStateAlternate.catch(14), componentInstanceCaptured.$message.warning(iteratorStateAlternate.t1.message || componentInstanceCaptured.$t("customReport.runtimeParamLoading")), componentInstanceCaptured.runParameterVisible = true, iteratorStateAlternate.abrupt("return");
            case 23:
              return componentInstanceCaptured.executing = true, iteratorStateAlternate.prev = 24, iteratorStateAlternate.next = 27, customReportApi.customReportTemplateOctonary(componentInstanceCaptured.templateUuid, {
                format: componentInstanceCaptured.runFormat,
                parameters: currentValueNested
              });
            case 27:
              if (currentValueNormalized = iteratorStateAlternate.sent, (currentValueOrdered = currentValueNormalized && currentValueNormalized.data) && Number(currentValueOrdered.code) === 0) {
                iteratorStateAlternate.next = 31;
                break;
              }
              throw new Error(componentInstanceCaptured.friendlyError(currentValueOrdered && currentValueOrdered.error, componentInstanceCaptured.$t("customReport.runtimeRunFailed")));
            case 31:
              componentInstanceCaptured.$message.success(componentInstanceCaptured.$t("customReport.runtimeRunGenerateSuccess"));
              iteratorStateAlternate.next = 37;
              break;
            case 34:
              iteratorStateAlternate.prev = 34;
              iteratorStateAlternate.t2 = iteratorStateAlternate.catch(24);
              componentInstanceCaptured.$message.error(componentInstanceCaptured.friendlyError(iteratorStateAlternate.t2, componentInstanceCaptured.$t("customReport.runtimeRunGenerateFailed")));
            case 37:
              return iteratorStateAlternate.prev = 37, componentInstanceCaptured.executing = false, componentInstanceCaptured.runsPagination.current = 1, iteratorStateAlternate.next = 42, componentInstanceCaptured.loadRuns();
            case 42:
              return iteratorStateAlternate.finish(37);
            case 43:
            case "end":
              return iteratorStateAlternate.stop();
          }
        }, resolveValueBackup, null, [[4, 10], [14, 18], [24, 34, 37, 43]]);
      }))();
}
export function saveRetention(this: any) {
      var componentInstanceCombined = this;
      return asyncToGenerator.a(regeneratorRuntime.a().mark(function resolveValueCached(this: any) {
        var currentValueOutgoing: any, currentValuePending: any, currentValuePreferred: any;
        return regeneratorRuntime.a().wrap(function(this: any, iteratorStateBackup?: any) {
          for (;;) switch (iteratorStateBackup.prev = iteratorStateBackup.next) {
            case 0:
              return componentInstanceCombined.retentionSaving = true, iteratorStateBackup.prev = 1, currentValueOutgoing = extendsHelper(extendsHelper({}, componentInstanceCombined.retention), {}, {
                archivePath: ""
              }), iteratorStateBackup.next = 5, customReportApi.customReportRetentionSecondary(currentValueOutgoing);
            case 5:
              if (currentValuePending = iteratorStateBackup.sent, (currentValuePreferred = currentValuePending && currentValuePending.data) && Number(currentValuePreferred.code) === 0) {
                iteratorStateBackup.next = 9;
                break;
              }
              throw new Error(currentValuePreferred && currentValuePreferred.error ? currentValuePreferred.error : componentInstanceCombined.$t("customReport.runtimeRetentionSaveFailed"));
            case 9:
              componentInstanceCombined.$message.success(componentInstanceCombined.$t("customReport.runtimeRetentionSaveSuccess"));
              iteratorStateBackup.next = 15;
              break;
            case 12:
              iteratorStateBackup.prev = 12;
              iteratorStateBackup.t0 = iteratorStateBackup.catch(1);
              componentInstanceCombined.$message.error(iteratorStateBackup.t0.message || componentInstanceCombined.$t("customReport.runtimeRetentionSaveFailed"));
            case 15:
              return iteratorStateBackup.prev = 15, componentInstanceCombined.retentionSaving = false, iteratorStateBackup.finish(15);
            case 18:
            case "end":
              return iteratorStateBackup.stop();
          }
        }, resolveValueCached, null, [[1, 12, 15, 18]]);
      }))();
}
export function loadReport(this: any) {
      var componentInstanceTertiary = this;
      return asyncToGenerator.a(regeneratorRuntime.a().mark(function resolveValueSecondary(this: any) {
        var currentValueTertiary: any, currentValueQuaternary: any;
        return regeneratorRuntime.a().wrap(function(this: any, prevValue?: any) {
          for (;;) switch (prevValue.prev = prevValue.next) {
            case 0:
              return currentValueTertiary = componentInstanceTertiary.reportLoadGeneration + 1, componentInstanceTertiary.reportLoadGeneration = currentValueTertiary, componentInstanceTertiary.dataGeneration += 1, componentInstanceTertiary.loading = false, componentInstanceTertiary.clearRefreshTimer(), componentInstanceTertiary.runtimeEditing = false, componentInstanceTertiary.runtimeWorkbook = null, componentInstanceTertiary.runtimeLayoutSnapshot = null, componentInstanceTertiary.runtimeLayoutBaseline = "", componentInstanceTertiary.showQueryModal = false, componentInstanceTertiary.queryDialogSnapshot = null, currentValueQuaternary = asyncToGenerator.a(regeneratorRuntime.a().mark(function resolveValueTertiary(this: any) {
                var currentValueQuinary: any, currentValueSenary: any, currentValueSeptenary: any, currentValueOctonary: any, currentValueNonary: any;
                return regeneratorRuntime.a().wrap(function(this: any, iteratorState?: any) {
                  for (;;) switch (iteratorState.prev = iteratorState.next) {
                    case 0:
                      return componentInstanceTertiary.reportLoaded = false, componentInstanceTertiary.dataLoaded = false, componentInstanceTertiary.queryError = "", componentInstanceTertiary.queryTruncated = false, componentInstanceTertiary.sourceRows = 0, componentInstanceTertiary.resultSignature = "", componentInstanceTertiary.rawRows = [], componentInstanceTertiary.rows = [], componentInstanceTertiary.destroyUniverPreview(), iteratorState.next = 11, customReportApi.customReportTemplateSecondary(componentInstanceTertiary.$route.params.uuid);
                    case 11:
                      if (currentValueQuinary = iteratorState.sent, currentValueTertiary === componentInstanceTertiary.reportLoadGeneration) {
                        iteratorState.next = 14;
                        break;
                      }
                      return iteratorState.abrupt("return");
                    case 14:
                      componentInstanceTertiary.report = currentValueQuinary.data && currentValueQuinary.data.data ? currentValueQuinary.data.data : {};
                      try {
                        componentInstanceTertiary.schema = JSON.parse(componentInstanceTertiary.report.schema || "{}");
                      } catch (currentValueDenary: any) {
                        componentInstanceTertiary.schema = {};
                      }
                      if ("published" !== componentInstanceTertiary.$route.query.mode) {
                        iteratorState.next = 26;
                        break;
                      }
                      return iteratorState.next = 19, customReportApi.customReportTemplateSeptenary(componentInstanceTertiary.report.uuid);
                    case 19:
                      if (currentValueSenary = iteratorState.sent, currentValueTertiary === componentInstanceTertiary.reportLoadGeneration) {
                        iteratorState.next = 22;
                        break;
                      }
                      return iteratorState.abrupt("return");
                    case 22:
                      if ((currentValueSeptenary = currentValueSenary && currentValueSenary.data) && Number(currentValueSeptenary.code) === 0 && currentValueSeptenary.data) {
                        iteratorState.next = 25;
                        break;
                      }
                      throw new Error(componentInstanceTertiary.$t("customReport.previewVersionReadFailed"));
                    case 25:
                      componentInstanceTertiary.schema = "string" == typeof currentValueSeptenary.data.schema ? JSON.parse(currentValueSeptenary.data.schema) : currentValueSeptenary.data.schema;
                    case 26:
                      return componentInstanceTertiary.savedWorkbookSnapshot = "", currentValueOctonary = componentInstanceTertiary.schema.datasetOptions || {}, componentInstanceTertiary.dataset = componentInstanceTertiary.schema.dataset || "history", componentInstanceTertiary.initialiseParameters(currentValueOctonary), componentInstanceTertiary.query = extendsHelper(extendsHelper(extendsHelper({}, componentInstanceTertiary.query), currentValueOctonary), {}, {
                        deviceUuids: currentValueOctonary.deviceUuids || currentValueOctonary.deviceUuidsText || [],
                        dataUuids: currentValueOctonary.dataUuids || currentValueOctonary.dataUuidsText || [],
                        range: currentValueOctonary.range || "last24h",
                        limit: Number(currentValueOctonary.limit) || 200
                      }), delete componentInstanceTertiary.query.deviceUuidsText, delete componentInstanceTertiary.query.dataUuidsText, iteratorState.prev = 33, iteratorState.next = 36, customReportApi.customReportDatasetFields(componentInstanceTertiary.dataset, {
                        table: componentInstanceTertiary.query.externalTable
                      });
                    case 36:
                      currentValueNonary = iteratorState.sent;
                      componentInstanceTertiary.fieldCatalog = currentValueNonary.data && Array.isArray(currentValueNonary.data.fields) ? currentValueNonary.data.fields : [];
                      iteratorState.next = 43;
                      break;
                    case 40:
                      iteratorState.prev = 40;
                      iteratorState.t0 = iteratorState.catch(33);
                      componentInstanceTertiary.fieldCatalog = [];
                    case 43:
                      if (currentValueTertiary === componentInstanceTertiary.reportLoadGeneration) {
                        iteratorState.next = 45;
                        break;
                      }
                      return iteratorState.abrupt("return");
                    case 45:
                      return iteratorState.next = 47, componentInstanceTertiary.loadData();
                    case 47:
                      if (currentValueTertiary === componentInstanceTertiary.reportLoadGeneration) {
                        iteratorState.next = 49;
                        break;
                      }
                      return iteratorState.abrupt("return");
                    case 49:
                      componentInstanceTertiary.scheduleRefresh();
                      componentInstanceTertiary.reportLoaded = true;
                    case 51:
                    case "end":
                      return iteratorState.stop();
                  }
                }, resolveValueTertiary, null, [[33, 40]]);
              }))(), componentInstanceTertiary.reportLoadingPromise = currentValueQuaternary, prevValue.prev = 13, prevValue.next = 16, currentValueQuaternary;
            case 16:
              prevValue.next = 21;
              break;
            case 18:
              prevValue.prev = 18;
              prevValue.t0 = prevValue.catch(13);
              componentInstanceTertiary.$message.error(componentInstanceTertiary.$t("customReport.previewLoadFailed"));
            case 21:
              return prevValue.prev = 21, componentInstanceTertiary.reportLoadingPromise === currentValueQuaternary && (componentInstanceTertiary.reportLoadingPromise = null), prevValue.finish(21);
            case 24:
            case "end":
              return prevValue.stop();
          }
        }, resolveValueSecondary, null, [[13, 18, 21, 24]]);
      }))();
}
export function loadData(this: any) {
      var componentInstanceAuxiliary = this;
      return asyncToGenerator.a(regeneratorRuntime.a().mark(function resolveValueNonary(this: any) {
        var currentValueDetailed: any, currentValueEffective: any, currentValueExpanded: any, currentValueExtended: any, currentValueFallback: any, currentValueFiltered: any, currentValueGrouped: any;
        return regeneratorRuntime.a().wrap(function(this: any, iteratorStateSeptenary?: any) {
          for (;;) switch (iteratorStateSeptenary.prev = iteratorStateSeptenary.next) {
            case 0:
              if (!componentInstanceAuxiliary.loading) {
                iteratorStateSeptenary.next = 2;
                break;
              }
              return iteratorStateSeptenary.abrupt("return", false);
            case 2:
              if (currentValueDetailed = ++componentInstanceAuxiliary.dataGeneration, currentValueEffective = componentInstanceAuxiliary.parameterizedQuery(), !(currentValueExpanded = componentInstanceAuxiliary.parameterDefinitions.find(function(this: any, entryItemExpanded?: any) {
                return entryItemExpanded.required && (void 0 === componentInstanceAuxiliary.parameters[entryItemExpanded.name] || null === componentInstanceAuxiliary.parameters[entryItemExpanded.name] || "" === componentInstanceAuxiliary.parameters[entryItemExpanded.name] || Array.isArray(componentInstanceAuxiliary.parameters[entryItemExpanded.name]) && componentInstanceAuxiliary.parameters[entryItemExpanded.name].length === 0);
              }))) {
                iteratorStateSeptenary.next = 8;
                break;
              }
              return componentInstanceAuxiliary.$message.warning(componentInstanceAuxiliary.$t("customReport.previewPleaseFill", {
                name: currentValueExpanded.label || currentValueExpanded.name
              })), iteratorStateSeptenary.abrupt("return", false);
            case 8:
              if (!componentInstanceAuxiliary.isExternalDataset || currentValueEffective.externalTable || currentValueEffective.externalSql) {
                iteratorStateSeptenary.next = 11;
                break;
              }
              return componentInstanceAuxiliary.$message.warning(componentInstanceAuxiliary.$t("customReport.previewSelectExternalTable")), iteratorStateSeptenary.abrupt("return", false);
            case 11:
              if ("realtime" === componentInstanceAuxiliary.dataset || "custom" !== currentValueEffective.periodType || currentValueEffective.startTime && currentValueEffective.endTime) {
                iteratorStateSeptenary.next = 14;
                break;
              }
              return componentInstanceAuxiliary.$message.warning(componentInstanceAuxiliary.$t("customReport.previewSelectTimeRange")), iteratorStateSeptenary.abrupt("return", false);
            case 14:
              if (!(currentValueEffective.sampleIntervalSeconds > 0 && currentValueEffective.aggregate && "none" !== currentValueEffective.aggregate)) {
                iteratorStateSeptenary.next = 17;
                break;
              }
              return componentInstanceAuxiliary.$message.warning(componentInstanceAuxiliary.$t("customReport.previewSampleAndAggExclusive")), iteratorStateSeptenary.abrupt("return", false);
            case 17:
              return componentInstanceAuxiliary.loading = true, componentInstanceAuxiliary.queryError = "", iteratorStateSeptenary.prev = 19, iteratorStateSeptenary.next = 22, customReportApi.customReportDatasetPreview(chartRangeOptions.buildChartRangeParams(componentInstanceAuxiliary.dataset, currentValueEffective, {
                range: currentValueEffective.range
              }));
            case 22:
              if (currentValueExtended = iteratorStateSeptenary.sent, currentValueDetailed === componentInstanceAuxiliary.dataGeneration) {
                iteratorStateSeptenary.next = 25;
                break;
              }
              return iteratorStateSeptenary.abrupt("return");
            case 25:
              if ((currentValueFallback = currentValueExtended && currentValueExtended.data) && Number(currentValueFallback.code) === 0) {
                iteratorStateSeptenary.next = 29;
                break;
              }
              throw currentValueFiltered = currentValueFallback && void 0 !== currentValueFallback.code ? componentInstanceAuxiliary.$t("customReport.previewFailedCode", {
                code: currentValueFallback.code
              }) : "", new Error(currentValueFiltered || componentInstanceAuxiliary.$t("customReport.previewDataQueryFailed"));
            case 29:
              if (Array.isArray(currentValueFallback.rows)) {
                iteratorStateSeptenary.next = 31;
                break;
              }
              throw new Error(componentInstanceAuxiliary.$t("customReport.previewDataQueryNoRows"));
            case 31:
              if (currentValueGrouped = currentValueFallback.rows.map(function(this: any, entryItemExtended?: any, itemIndexTertiary?: any) {
                return extendsHelper(extendsHelper({}, entryItemExtended), {}, {
                  _row: itemIndexTertiary
                });
              }), !currentValueEffective.aggregate || "none" === currentValueEffective.aggregate || currentValueFallback.aggregated) {
                iteratorStateSeptenary.next = 34;
                break;
              }
              throw new Error(componentInstanceAuxiliary.$t("customReport.previewStatsIncomplete"));
            case 34:
              if (componentInstanceAuxiliary.rawRows = currentValueGrouped, componentInstanceAuxiliary.runtimeWorkbook = null, componentInstanceAuxiliary.query = extendsHelper(extendsHelper({}, componentInstanceAuxiliary.query), currentValueEffective), componentInstanceAuxiliary.rows = currentValueFallback.aggregated ? currentValueGrouped : historyDataSeries.buildHistoryDataSeries(currentValueGrouped, currentValueEffective), componentInstanceAuxiliary.sourceRows = Number(currentValueFallback.sourceRows) || currentValueGrouped.length, componentInstanceAuxiliary.queryTruncated = Boolean(currentValueFallback.truncated || false === currentValueFallback.complete), componentInstanceAuxiliary.dataLoaded = true, componentInstanceAuxiliary.resultSignature = JSON.stringify([componentInstanceAuxiliary.query, componentInstanceAuxiliary.parameters]), !componentInstanceAuxiliary.isUniverSchema) {
                iteratorStateSeptenary.next = 45;
                break;
              }
              return iteratorStateSeptenary.next = 45, componentInstanceAuxiliary.mountUniverPreview();
            case 45:
              return iteratorStateSeptenary.abrupt("return", true);
            case 48:
              if (iteratorStateSeptenary.prev = 48, iteratorStateSeptenary.t0 = iteratorStateSeptenary.catch(19), currentValueDetailed === componentInstanceAuxiliary.dataGeneration) {
                iteratorStateSeptenary.next = 52;
                break;
              }
              return iteratorStateSeptenary.abrupt("return");
            case 52:
              return componentInstanceAuxiliary.rawRows = [], componentInstanceAuxiliary.rows = [], componentInstanceAuxiliary.sourceRows = 0, componentInstanceAuxiliary.queryTruncated = false, componentInstanceAuxiliary.dataLoaded = false, componentInstanceAuxiliary.resultSignature = "", componentInstanceAuxiliary.queryError = iteratorStateSeptenary.t0.message || componentInstanceAuxiliary.$t("customReport.previewDataQueryFailed"), componentInstanceAuxiliary.isUniverSchema && componentInstanceAuxiliary.destroyUniverPreview(), componentInstanceAuxiliary.$message.error(iteratorStateSeptenary.t0.message || componentInstanceAuxiliary.$t("customReport.previewDataLoadFailed")), iteratorStateSeptenary.abrupt("return", false);
            case 62:
              return iteratorStateSeptenary.prev = 62, currentValueDetailed === componentInstanceAuxiliary.dataGeneration && (componentInstanceAuxiliary.loading = false), iteratorStateSeptenary.finish(62);
            case 65:
            case "end":
              return iteratorStateSeptenary.stop();
          }
        }, resolveValueNonary, null, [[19, 48, 62, 65]]);
      }))();
}
export function scheduleRefresh(this: any) {
      var componentInstanceAlternate = this;
      this.clearRefreshTimer();
      var selectedValueDerived = this.schema.runtime || {};
      if (selectedValueDerived.autoRefresh) {
        var minValue = Math.min(Math.max(Number(selectedValueDerived.refreshSeconds) || 10, 1), 3600);
        this.refreshTimer = window.setInterval(function(this: any) {
          componentInstanceAlternate.showQueryModal || componentInstanceAlternate.loading || componentInstanceAlternate.loadData();
        }, 1000 * minValue);
      }
}
export function clearRefreshTimer(this: any) {
      this.refreshTimer && (window.clearInterval(this.refreshTimer), this.refreshTimer = null);
}
export function destroyUniverPreview(this: any) {
      this.previewGeneration += 1;
      this.univerPreviewEditor && (this.univerPreviewEditor.destroy(), this.univerPreviewEditor = null);
      this.univerReady = false;
}
export function mountUniverPreview(this: any) {
      var componentInstanceSenary = this;
      return asyncToGenerator.a(regeneratorRuntime.a().mark(function resolveValueQuinary(this: any) {
        var currentValueAlternate: any, currentValueBackup: any, currentValueCached: any, currentValueCandidate: any;
        return regeneratorRuntime.a().wrap(function(this: any, iteratorStateTertiary?: any) {
          for (;;) switch (iteratorStateTertiary.prev = iteratorStateTertiary.next) {
            case 0:
              if (componentInstanceSenary.isUniverSchema) {
                iteratorStateTertiary.next = 2;
                break;
              }
              return iteratorStateTertiary.abrupt("return");
            case 2:
              return iteratorStateTertiary.next = 4, componentInstanceSenary.$nextTick();
            case 4:
              if (componentInstanceSenary.$refs.univerPreviewContainer) {
                iteratorStateTertiary.next = 6;
                break;
              }
              return iteratorStateTertiary.abrupt("return");
            case 6:
              return currentValueAlternate = componentInstanceSenary.previewGeneration + 1, componentInstanceSenary.previewGeneration = currentValueAlternate, componentInstanceSenary.univerPreviewEditor && (componentInstanceSenary.univerPreviewEditor.destroy(), componentInstanceSenary.univerPreviewEditor = null), componentInstanceSenary.univerReady = false, componentInstanceSenary.$refs.univerPreviewContainer.innerHTML = "", iteratorStateTertiary.prev = 11, iteratorStateTertiary.next = 14, Promise.resolve(module_447a);
            case 14:
              return currentValueBackup = iteratorStateTertiary.sent, currentValueCached = currentValueBackup.createReportPreview, iteratorStateTertiary.next = 18, currentValueCached(componentInstanceSenary.$refs.univerPreviewContainer, componentInstanceSenary.runtimeLayoutSnapshot || componentInstanceSenary.runtimeWorkbook ? extendsHelper(extendsHelper(extendsHelper({}, componentInstanceSenary.schema), componentInstanceSenary.runtimeLayoutSnapshot || {}), {}, {
                workbook: componentInstanceSenary.runtimeWorkbook || componentInstanceSenary.runtimeLayoutSnapshot && componentInstanceSenary.runtimeLayoutSnapshot.workbook || componentInstanceSenary.schema.workbook,
                previewExpanded: true
              }) : componentInstanceSenary.schema, componentInstanceSenary.rows, {
                overlayContainer: componentInstanceSenary.$refs.univerPreviewOverlay,
                editable: componentInstanceSenary.runtimeEditing,
                onWarn: function(this: any, fieldValueQuinary?: any) {
                  return componentInstanceSenary.$message.warning(String(fieldValueQuinary || "").replace(/^\[Univer\] /, ""), 3);
                }
              });
            case 18:
              if (currentValueCandidate = iteratorStateTertiary.sent, currentValueAlternate === componentInstanceSenary.previewGeneration) {
                iteratorStateTertiary.next = 22;
                break;
              }
              return currentValueCandidate.destroy(), iteratorStateTertiary.abrupt("return");
            case 22:
              componentInstanceSenary.univerPreviewEditor = currentValueCandidate;
              componentInstanceSenary.univerReady = true;
              iteratorStateTertiary.next = 29;
              break;
            case 26:
              iteratorStateTertiary.prev = 26;
              iteratorStateTertiary.t0 = iteratorStateTertiary.catch(11);
              componentInstanceSenary.$message.error(componentInstanceSenary.$t("customReport.previewPreviewLoadFailed"));
            case 29:
            case "end":
              return iteratorStateTertiary.stop();
          }
        }, resolveValueQuinary, null, [[11, 26]]);
      }))();
}
export function toggleRuntimeEditing(this: any) {
      var componentInstanceOctonary = this;
      return asyncToGenerator.a(regeneratorRuntime.a().mark(function resolveValueSenary(this: any) {
        var currentValueCaptured: any;
        return regeneratorRuntime.a().wrap(function(this: any, iteratorStateQuaternary?: any) {
          for (;;) switch (iteratorStateQuaternary.prev = iteratorStateQuaternary.next) {
            case 0:
              if (componentInstanceOctonary.runtimeEditing) {
                iteratorStateQuaternary.next = 13;
                break;
              }
              return componentInstanceOctonary.runtimeWorkbook = JSON.parse(JSON.stringify(componentInstanceOctonary.schema.workbook)), componentInstanceOctonary.runtimeLayoutSnapshot = JSON.parse(JSON.stringify(componentInstanceOctonary.schema)), componentInstanceOctonary.runtimeEditing = true, iteratorStateQuaternary.next = 6, componentInstanceOctonary.mountUniverPreview();
            case 6:
              return iteratorStateQuaternary.next = 8, componentInstanceOctonary.captureRuntimeLayout();
            case 8:
              return currentValueCaptured = iteratorStateQuaternary.sent, componentInstanceOctonary.runtimeLayoutSnapshot = currentValueCaptured, componentInstanceOctonary.runtimeWorkbook = currentValueCaptured.workbook, componentInstanceOctonary.runtimeLayoutBaseline = JSON.stringify(currentValueCaptured), iteratorStateQuaternary.abrupt("return");
            case 13:
              return iteratorStateQuaternary.next = 15, componentInstanceOctonary.captureRuntimeLayout();
            case 15:
              if (componentInstanceOctonary.runtimeLayoutSnapshot = iteratorStateQuaternary.sent, componentInstanceOctonary.runtimeWorkbook = componentInstanceOctonary.runtimeLayoutSnapshot.workbook, componentInstanceOctonary.runtimeEditing = !componentInstanceOctonary.runtimeEditing, !componentInstanceOctonary.isUniverSchema) {
                iteratorStateQuaternary.next = 21;
                break;
              }
              return iteratorStateQuaternary.next = 21, componentInstanceOctonary.mountUniverPreview();
            case 21:
            case "end":
              return iteratorStateQuaternary.stop();
          }
        }, resolveValueSenary);
      }))();
}
export function captureRuntimeLayout(this: any) {
      var componentInstanceNonary = this;
      return asyncToGenerator.a(regeneratorRuntime.a().mark(function resolveValueSeptenary(this: any) {
        var currentValueCombined: any, currentValueCompact: any, currentValueComputed: any;
        return regeneratorRuntime.a().wrap(function(this: any, iteratorStateQuinary?: any) {
          for (;;) switch (iteratorStateQuinary.prev = iteratorStateQuinary.next) {
            case 0:
              if (!componentInstanceNonary.univerPreviewEditor || "function" != typeof componentInstanceNonary.univerPreviewEditor.save) {
                iteratorStateQuinary.next = 6;
                break;
              }
              return iteratorStateQuinary.next = 3, componentInstanceNonary.univerPreviewEditor.save({
                dataset: componentInstanceNonary.dataset,
                datasetOptions: componentInstanceNonary.schema.datasetOptions,
                parameters: componentInstanceNonary.schema.parameters,
                print: componentInstanceNonary.schema.print,
                runtime: componentInstanceNonary.schema.runtime
              });
            case 3:
              if (!(currentValueCombined = iteratorStateQuinary.sent) || !currentValueCombined.workbook) {
                iteratorStateQuinary.next = 6;
                break;
              }
              return iteratorStateQuinary.abrupt("return", currentValueCombined);
            case 6:
              return currentValueCompact = componentInstanceNonary.univerPreviewEditor && componentInstanceNonary.univerPreviewEditor.getWorkbook(), currentValueComputed = currentValueCompact && "function" == typeof currentValueCompact.save ? currentValueCompact.save() : componentInstanceNonary.runtimeWorkbook, iteratorStateQuinary.abrupt("return", extendsHelper(extendsHelper({}, componentInstanceNonary.runtimeLayoutSnapshot || componentInstanceNonary.schema), {}, {
                workbook: currentValueComputed
              }));
            case 9:
            case "end":
              return iteratorStateQuinary.stop();
          }
        }, resolveValueSeptenary);
      }))();
}
export function saveRuntimeLayout(this: any) {
      var componentInstanceDenary = this;
      return asyncToGenerator.a(regeneratorRuntime.a().mark(function resolveValueOctonary(this: any) {
        var currentValueContextual: any, currentValueCurrent: any, currentValueDerived: any;
        return regeneratorRuntime.a().wrap(function(this: any, iteratorStateSenary?: any) {
          for (;;) switch (iteratorStateSenary.prev = iteratorStateSenary.next) {
            case 0:
              if (!componentInstanceDenary.savingLayout && !componentInstanceDenary.runtimeEditing && componentInstanceDenary.layoutDirty && !componentInstanceDenary.publishedMode && componentInstanceDenary.report.uuid) {
                iteratorStateSenary.next = 2;
                break;
              }
              return iteratorStateSenary.abrupt("return");
            case 2:
              return delete (currentValueContextual = extendsHelper(extendsHelper(extendsHelper({}, componentInstanceDenary.schema), componentInstanceDenary.runtimeLayoutSnapshot || {}), {}, {
                workbook: componentInstanceDenary.runtimeWorkbook
              })).previewExpanded, componentInstanceDenary.savingLayout = true, iteratorStateSenary.prev = 5, iteratorStateSenary.next = 8, customReportApi.customReportTemplateTertiary(componentInstanceDenary.report.uuid, {
                name: componentInstanceDenary.report.name,
                description: componentInstanceDenary.report.description || "",
                groupUuid: componentInstanceDenary.report.groupUuid || "",
                status: "draft",
                schema: currentValueContextual
              });
            case 8:
              if (currentValueCurrent = iteratorStateSenary.sent, (currentValueDerived = currentValueCurrent && currentValueCurrent.data) && Number(currentValueDerived.code) === 0 && currentValueDerived.data) {
                iteratorStateSenary.next = 12;
                break;
              }
              throw new Error(currentValueDerived && (currentValueDerived.error || currentValueDerived.msg) || componentInstanceDenary.$t("customReport.previewLayoutSaveFailed"));
            case 12:
              return componentInstanceDenary.report = currentValueDerived.data, componentInstanceDenary.schema = currentValueContextual, componentInstanceDenary.runtimeWorkbook = null, componentInstanceDenary.runtimeLayoutSnapshot = null, componentInstanceDenary.runtimeLayoutBaseline = "", iteratorStateSenary.next = 19, componentInstanceDenary.mountUniverPreview();
            case 19:
              componentInstanceDenary.$message.success(componentInstanceDenary.$t("customReport.previewLayoutSavedAsDraft"));
              iteratorStateSenary.next = 25;
              break;
            case 22:
              iteratorStateSenary.prev = 22;
              iteratorStateSenary.t0 = iteratorStateSenary.catch(5);
              componentInstanceDenary.$message.error(iteratorStateSenary.t0.message || componentInstanceDenary.$t("customReport.previewLayoutSaveFailed"));
            case 25:
              return iteratorStateSenary.prev = 25, componentInstanceDenary.savingLayout = false, iteratorStateSenary.finish(25);
            case 28:
            case "end":
              return iteratorStateSenary.stop();
          }
        }, resolveValueOctonary, null, [[5, 22, 25, 28]]);
      }))();
}
