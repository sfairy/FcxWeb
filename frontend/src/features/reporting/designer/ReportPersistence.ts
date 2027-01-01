// any-boundary: extracted report persistence and versioning logic

import moment from "moment";
const computedValue: any = moment;
function handleAction(this: any) {
    return {
      range: "last24h",
      periodType: "day",
      periodDate: computedValue.a().format("YYYY-MM-DD"),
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
import * as module_569c from "@/utils/modules/ExcelTemplateImporter";
import toConsumableArray from "@babel/runtime/helpers/esm/toConsumableArray";
import * as regeneratorRuntime from "regenerator-runtime/runtime";
import * as asyncToGenerator from "@babel/runtime/helpers/asyncToGenerator";
import extendsHelper from "@babel/runtime/helpers/esm/extends";
import * as customReportApi from "@/api/services/CustomReportApi";
import * as reportExcelExporter from "@/utils/modules/ReportExcelExporter";
import * as reportTemplateWorkbook from "@/utils/modules/ReportTemplateWorkbook";
export function save(this: any) {
      var componentInstanceExtended = this;
      return asyncToGenerator.a(regeneratorRuntime.a().mark(function resolveValueCompact(this: any) {
        var currentValueTertiaryRecord: any, currentValueTertiaryValue: any, currentValueTertiaryResult: any, currentValueTertiaryItem: any, currentValueTertiaryCandidate: any, currentValueTertiaryContext: any, currentValueTertiaryReference: any, currentValueTertiarySummary: any;
        return regeneratorRuntime.a().wrap(function(this: any, iteratorStateCombined?: any) {
          for (;;) switch (iteratorStateCombined.prev = iteratorStateCombined.next) {
            case 0:
              if (componentInstanceExtended.editor && !componentInstanceExtended.saving) {
                iteratorStateCombined.next = 2;
                break;
              }
              return iteratorStateCombined.abrupt("return", false);
            case 2:
              if (componentInstanceExtended.saving = true, iteratorStateCombined.prev = 3, String(componentInstanceExtended.report.name || "").trim()) {
                iteratorStateCombined.next = 6;
                break;
              }
              throw new Error("请输入报表名称");
            case 6:
              return currentValueTertiaryRecord = componentInstanceExtended.serialiseParameters(), currentValueTertiaryValue = componentInstanceExtended.serialiseConditionRules(), iteratorStateCombined.next = 10, componentInstanceExtended.editor.save({
                title: componentInstanceExtended.report.name,
                dataset: componentInstanceExtended.dataset,
                datasetOptions: componentInstanceExtended.datasetOptions,
                parameters: currentValueTertiaryRecord,
                print: componentInstanceExtended.printOptions,
                runtime: componentInstanceExtended.runtimeOptions
              });
            case 10:
              if (currentValueTertiaryResult = iteratorStateCombined.sent, currentValueTertiaryItem = new Set(componentInstanceExtended.fields.map(function(this: any, entryItemSource?: any) {
                return entryItemSource.name;
              })), !(currentValueTertiaryCandidate = (currentValueTertiaryResult.bindings && currentValueTertiaryResult.bindings.fields || []).map(function(this: any, entryItemStaged?: any) {
                return entryItemStaged.field || entryItemStaged.name || entryItemStaged.key;
              }).filter(function(this: any, entryItemTarget?: any) {
                return entryItemTarget && !currentValueTertiaryItem.has(entryItemTarget);
              })).length) {
                iteratorStateCombined.next = 15;
                break;
              }
              throw new Error("当前数据集不存在字段：".concat(Array.from(new Set(currentValueTertiaryCandidate)).join("、")));
            case 15:
              if (!(currentValueTertiaryContext = currentValueTertiaryValue.map(function(this: any, entryItemTemporary?: any) {
                return entryItemTemporary.field;
              }).filter(function(this: any, entryItemUpdated?: any) {
                return !currentValueTertiaryItem.has(entryItemUpdated);
              })).length) {
                iteratorStateCombined.next = 18;
                break;
              }
              throw new Error("条件格式引用了当前数据集不存在的字段：".concat(Array.from(new Set(currentValueTertiaryContext)).join("、")));
            case 18:
              if (!(currentValueTertiaryReference = (currentValueTertiaryResult.charts || []).map(function(this: any, entryItemValidated?: any) {
                var derivedListTertiary = [entryItemValidated.categoryField].concat(toConsumableArray(Array.isArray(entryItemValidated.valueFields) ? entryItemValidated.valueFields : [])).filter(function(this: any, entryItemWorking?: any) {
                  return entryItemWorking;
                }).filter(function(this: any, entryItemSecondaryEntry?: any) {
                  return !currentValueTertiaryItem.has(entryItemSecondaryEntry);
                });
                return derivedListTertiary.length ? "“".concat(entryItemValidated.title || entryItemValidated.type || "未命名图表", "”缺少：").concat(Array.from(new Set(derivedListTertiary)).join("、")) : "";
              }).filter(Boolean)).length) {
                iteratorStateCombined.next = 21;
                break;
              }
              throw new Error("图表引用了当前数据集不存在的字段，请重新选择：".concat(currentValueTertiaryReference.join("；")));
            case 21:
              return iteratorStateCombined.next = 23, customReportApi.customReportTemplateTertiary(componentInstanceExtended.report.uuid, {
                name: componentInstanceExtended.report.name,
                description: componentInstanceExtended.report.description,
                groupUuid: componentInstanceExtended.report.groupUuid || "",
                status: componentInstanceExtended.report.status || "draft",
                schema: extendsHelper(extendsHelper({}, currentValueTertiaryResult), {}, {
                  parameters: currentValueTertiaryRecord,
                  conditionalRules: currentValueTertiaryValue,
                  datasetFields: componentInstanceExtended.fields,
                  datasetOptions: extendsHelper(extendsHelper({}, componentInstanceExtended.datasetOptions), {}, {
                    limit: Number(componentInstanceExtended.datasetOptions.limit) || 200
                  }),
                  runtime: extendsHelper({}, componentInstanceExtended.runtimeOptions),
                  images: componentInstanceExtended.images,
                  print: extendsHelper({}, componentInstanceExtended.printOptions)
                })
              });
            case 23:
              if ((currentValueTertiarySummary = iteratorStateCombined.sent).data && Number(currentValueTertiarySummary.data.code) === 0) {
                iteratorStateCombined.next = 26;
                break;
              }
              throw new Error(currentValueTertiarySummary.data && (currentValueTertiarySummary.data.error || currentValueTertiarySummary.data.msg) || "保存失败");
            case 26:
              return currentValueTertiarySummary.data && currentValueTertiarySummary.data.data && (componentInstanceExtended.report = extendsHelper(extendsHelper({}, componentInstanceExtended.report), currentValueTertiarySummary.data.data)), componentInstanceExtended.schema = extendsHelper(extendsHelper({}, currentValueTertiaryResult), {}, {
                parameters: currentValueTertiaryRecord,
                conditionalRules: currentValueTertiaryValue,
                datasetFields: componentInstanceExtended.fields,
                datasetOptions: extendsHelper(extendsHelper({}, componentInstanceExtended.datasetOptions), {}, {
                  limit: Number(componentInstanceExtended.datasetOptions.limit) || 200
                }),
                runtime: extendsHelper({}, componentInstanceExtended.runtimeOptions),
                images: componentInstanceExtended.images,
                print: extendsHelper({}, componentInstanceExtended.printOptions)
              }), componentInstanceExtended.$message.success(componentInstanceExtended.$t("customReport.designerSaveSuccess")), iteratorStateCombined.abrupt("return", true);
            case 32:
              return iteratorStateCombined.prev = 32, iteratorStateCombined.t0 = iteratorStateCombined.catch(3), componentInstanceExtended.$message.error(iteratorStateCombined.t0.message || componentInstanceExtended.$t("customReport.designerSaveFailed")), iteratorStateCombined.abrupt("return", false);
            case 36:
              return iteratorStateCombined.prev = 36, componentInstanceExtended.saving = false, iteratorStateCombined.finish(36);
            case 39:
            case "end":
              return iteratorStateCombined.stop();
          }
        }, resolveValueCompact, null, [[3, 32, 36, 39]]);
      }))();
}
export function publish(this: any) {
      var componentInstanceFallback = this;
      return asyncToGenerator.a(regeneratorRuntime.a().mark(function resolveValueComputed(this: any) {
        var currentValueTertiaryDetail: any, currentValueTertiaryPayload: any;
        return regeneratorRuntime.a().wrap(function(this: any, iteratorStateCompact?: any) {
          for (;;) switch (iteratorStateCompact.prev = iteratorStateCompact.next) {
            case 0:
              if (componentInstanceFallback.editor && !componentInstanceFallback.saving && !componentInstanceFallback.publishing) {
                iteratorStateCompact.next = 2;
                break;
              }
              return iteratorStateCompact.abrupt("return", false);
            case 2:
              return iteratorStateCompact.next = 4, componentInstanceFallback.save();
            case 4:
              if (iteratorStateCompact.sent) {
                iteratorStateCompact.next = 7;
                break;
              }
              return iteratorStateCompact.abrupt("return", false);
            case 7:
              return componentInstanceFallback.publishing = true, iteratorStateCompact.prev = 8, iteratorStateCompact.next = 11, customReportApi.customReportTemplateQuaternary(componentInstanceFallback.report.uuid);
            case 11:
              if ((currentValueTertiaryDetail = iteratorStateCompact.sent).data && Number(currentValueTertiaryDetail.data.code) === 0) {
                iteratorStateCompact.next = 14;
                break;
              }
              throw new Error(currentValueTertiaryDetail.data && (currentValueTertiaryDetail.data.error || currentValueTertiaryDetail.data.msg) || "发布失败");
            case 14:
              return (currentValueTertiaryPayload = currentValueTertiaryDetail.data && currentValueTertiaryDetail.data.data) && (componentInstanceFallback.report = extendsHelper(extendsHelper({}, componentInstanceFallback.report), currentValueTertiaryPayload)), componentInstanceFallback.$message.success(componentInstanceFallback.$t("customReport.designerPublishSuccess")), iteratorStateCompact.abrupt("return", true);
            case 20:
              return iteratorStateCompact.prev = 20, iteratorStateCompact.t0 = iteratorStateCompact.catch(8), componentInstanceFallback.$message.error(iteratorStateCompact.t0.message || componentInstanceFallback.$t("customReport.designerPublishFailed")), iteratorStateCompact.abrupt("return", false);
            case 24:
              return iteratorStateCompact.prev = 24, componentInstanceFallback.publishing = false, iteratorStateCompact.finish(24);
            case 27:
            case "end":
              return iteratorStateCompact.stop();
          }
        }, resolveValueComputed, null, [[8, 20, 24, 27]]);
      }))();
}
export function openVersions(this: any) {
      var componentInstanceFiltered = this;
      return asyncToGenerator.a(regeneratorRuntime.a().mark(function resolveValueContextual(this: any) {
        var currentValueTertiaryResponse: any, currentValueTertiaryRequest: any;
        return regeneratorRuntime.a().wrap(function(this: any, iteratorStateComputed?: any) {
          for (;;) switch (iteratorStateComputed.prev = iteratorStateComputed.next) {
            case 0:
              return componentInstanceFiltered.versionsVisible = true, componentInstanceFiltered.versionsLoading = true, iteratorStateComputed.prev = 2, iteratorStateComputed.next = 5, customReportApi.customReportTemplateQuinary(componentInstanceFiltered.report.uuid);
            case 5:
              if (currentValueTertiaryResponse = iteratorStateComputed.sent, (currentValueTertiaryRequest = currentValueTertiaryResponse && currentValueTertiaryResponse.data) && Number(currentValueTertiaryRequest.code) === 0) {
                iteratorStateComputed.next = 9;
                break;
              }
              throw new Error("版本列表加载失败");
            case 9:
              componentInstanceFiltered.versions = Array.isArray(currentValueTertiaryRequest.list) ? currentValueTertiaryRequest.list : [];
              iteratorStateComputed.next = 15;
              break;
            case 12:
              iteratorStateComputed.prev = 12;
              iteratorStateComputed.t0 = iteratorStateComputed.catch(2);
              componentInstanceFiltered.$message.error(iteratorStateComputed.t0.message || componentInstanceFiltered.$t("customReport.designerVersionLoadFailed"));
            case 15:
              return iteratorStateComputed.prev = 15, componentInstanceFiltered.versionsLoading = false, iteratorStateComputed.finish(15);
            case 18:
            case "end":
              return iteratorStateComputed.stop();
          }
        }, resolveValueContextual, null, [[2, 12, 15, 18]]);
      }))();
}
export function restoreVersion(this: any, recordEntry?: any) {
      var componentInstanceGrouped = this;
      return asyncToGenerator.a(regeneratorRuntime.a().mark(function resolveValueCurrent(this: any) {
        var currentValueTertiaryOption: any, currentValueTertiaryState: any, currentValueTertiarySnapshot: any, currentValueTertiaryHandle: any;
        return regeneratorRuntime.a().wrap(function(this: any, iteratorStateContextual?: any) {
          for (;;) switch (iteratorStateContextual.prev = iteratorStateContextual.next) {
            case 0:
              return iteratorStateContextual.prev = 0, iteratorStateContextual.next = 3, customReportApi.customReportTemplateSenary(componentInstanceGrouped.report.uuid, recordEntry.uuid);
            case 3:
              if (currentValueTertiaryOption = iteratorStateContextual.sent, (currentValueTertiaryState = currentValueTertiaryOption && currentValueTertiaryOption.data) && Number(currentValueTertiaryState.code) === 0 && currentValueTertiaryState.data) {
                iteratorStateContextual.next = 7;
                break;
              }
              throw new Error("版本读取失败");
            case 7:
              return currentValueTertiarySnapshot = "string" == typeof currentValueTertiaryState.data.schema ? JSON.parse(currentValueTertiaryState.data.schema) : currentValueTertiaryState.data.schema, reportTemplateWorkbook.normalizeReportTemplate(currentValueTertiarySnapshot), reportTemplateWorkbook.validateReportTemplate(currentValueTertiarySnapshot), iteratorStateContextual.next = 12, customReportApi.customReportTemplateTertiary(componentInstanceGrouped.report.uuid, {
                name: componentInstanceGrouped.report.name,
                description: componentInstanceGrouped.report.description,
                schema: currentValueTertiarySnapshot
              });
            case 12:
              if ((currentValueTertiaryHandle = iteratorStateContextual.sent).data && Number(currentValueTertiaryHandle.data.code) === 0) {
                iteratorStateContextual.next = 15;
                break;
              }
              throw new Error("版本恢复失败");
            case 15:
              return componentInstanceGrouped.report = extendsHelper(extendsHelper({}, componentInstanceGrouped.report), currentValueTertiaryHandle.data.data), componentInstanceGrouped.schema = currentValueTertiarySnapshot, componentInstanceGrouped.parameters = componentInstanceGrouped.normaliseParameters(componentInstanceGrouped.schema.parameters), componentInstanceGrouped.conditionRules = componentInstanceGrouped.normaliseConditionRules(componentInstanceGrouped.schema.conditionalRules), componentInstanceGrouped.editor && componentInstanceGrouped.editor.destroy(), componentInstanceGrouped.editor = null, componentInstanceGrouped.editorReady = false, componentInstanceGrouped.dataset = componentInstanceGrouped.schema.dataset || "history", componentInstanceGrouped.clearRefreshTimer(), componentInstanceGrouped.invalidatePreview(), componentInstanceGrouped.schemeParameterValues = {}, componentInstanceGrouped.selectedSchemeUuid = void 0, componentInstanceGrouped.datasetOptions = extendsHelper(extendsHelper({}, handleAction()), componentInstanceGrouped.schema.datasetOptions || {}), componentInstanceGrouped.datasetOptions.deviceUuids = componentInstanceGrouped.datasetOptions.deviceUuids || componentInstanceGrouped.datasetOptions.deviceUuidsText || [], componentInstanceGrouped.datasetOptions.dataUuids = componentInstanceGrouped.datasetOptions.dataUuids || componentInstanceGrouped.datasetOptions.dataUuidsText || [], delete componentInstanceGrouped.datasetOptions.deviceUuidsText, delete componentInstanceGrouped.datasetOptions.dataUuidsText, componentInstanceGrouped.printOptions = extendsHelper(extendsHelper({}, {
                paperSize: "A4",
                orientation: "landscape",
                repeatHeader: true,
                rowsPerPage: 0,
                headerText: "",
                footerText: ""
              }), componentInstanceGrouped.schema.print || {}), componentInstanceGrouped.printOptions.rowsPerPage = Number(componentInstanceGrouped.printOptions.rowsPerPage) || 0, componentInstanceGrouped.runtimeOptions = extendsHelper({
                autoRefresh: false,
                refreshSeconds: 10
              }, componentInstanceGrouped.schema.runtime || {}), componentInstanceGrouped.images = Array.isArray(componentInstanceGrouped.schema.images) ? componentInstanceGrouped.schema.images.map(function(this: any, entryItemSecondaryRecord?: any) {
                return extendsHelper({}, entryItemSecondaryRecord);
              }) : [], componentInstanceGrouped.charts = Array.isArray(componentInstanceGrouped.schema.charts) ? componentInstanceGrouped.schema.charts : [], iteratorStateContextual.next = 39, componentInstanceGrouped.loadFields();
            case 39:
              return iteratorStateContextual.next = 41, componentInstanceGrouped.loadPreviewRows();
            case 41:
              return iteratorStateContextual.next = 43, componentInstanceGrouped.$nextTick();
            case 43:
              return iteratorStateContextual.next = 45, componentInstanceGrouped.mountEditor();
            case 45:
              componentInstanceGrouped.scheduleRefresh();
              componentInstanceGrouped.versionsVisible = false;
              componentInstanceGrouped.$message.success(componentInstanceGrouped.$t("customReport.designerVersionRestored"));
              iteratorStateContextual.next = 53;
              break;
            case 50:
              iteratorStateContextual.prev = 50;
              iteratorStateContextual.t0 = iteratorStateContextual.catch(0);
              componentInstanceGrouped.$message.error(iteratorStateContextual.t0.message || componentInstanceGrouped.$t("customReport.designerVersionRestoreFailed"));
            case 53:
            case "end":
              return iteratorStateContextual.stop();
          }
        }, resolveValueCurrent, null, [[0, 50]]);
      }))();
}
export function copyTemplate(this: any) {
      var componentInstanceHandled = this;
      return asyncToGenerator.a(regeneratorRuntime.a().mark(function resolveValueDerived(this: any) {
        var currentValueTertiaryBuffer: any, currentValueTertiaryList: any;
        return regeneratorRuntime.a().wrap(function(this: any, iteratorStateCurrent?: any) {
          for (;;) switch (iteratorStateCurrent.prev = iteratorStateCurrent.next) {
            case 0:
              return iteratorStateCurrent.next = 2, componentInstanceHandled.save();
            case 2:
              if (iteratorStateCurrent.sent) {
                iteratorStateCurrent.next = 4;
                break;
              }
              return iteratorStateCurrent.abrupt("return");
            case 4:
              return iteratorStateCurrent.prev = 4, iteratorStateCurrent.next = 7, customReportApi.customReportTemplate({
                name: "".concat(componentInstanceHandled.report.name || "报表", " - 副本"),
                description: componentInstanceHandled.report.description || "",
                schema: componentInstanceHandled.schema
              });
            case 7:
              if (currentValueTertiaryBuffer = iteratorStateCurrent.sent, (currentValueTertiaryList = currentValueTertiaryBuffer && currentValueTertiaryBuffer.data) && Number(currentValueTertiaryList.code) === 0 && currentValueTertiaryList.data && currentValueTertiaryList.data.uuid) {
                iteratorStateCurrent.next = 11;
                break;
              }
              throw new Error(currentValueTertiaryList && currentValueTertiaryList.msg || "模板复制失败");
            case 11:
              componentInstanceHandled.$router.push("/CustomReportDesigner/".concat(currentValueTertiaryList.data.uuid));
              iteratorStateCurrent.next = 17;
              break;
            case 14:
              iteratorStateCurrent.prev = 14;
              iteratorStateCurrent.t0 = iteratorStateCurrent.catch(4);
              componentInstanceHandled.$message.error(iteratorStateCurrent.t0.message || componentInstanceHandled.$t("customReport.designerCopyFailed"));
            case 17:
            case "end":
              return iteratorStateCurrent.stop();
          }
        }, resolveValueDerived, null, [[4, 14]]);
      }))();
}
export function exportTemplate(this: any) {
      var componentInstanceIndexed = this;
      return asyncToGenerator.a(regeneratorRuntime.a().mark(function resolveValueEffective(this: any) {
        return regeneratorRuntime.a().wrap(function(this: any, iteratorStateDetailed?: any) {
          for (;;) switch (iteratorStateDetailed.prev = iteratorStateDetailed.next) {
            case 0:
              return iteratorStateDetailed.next = 2, componentInstanceIndexed.save();
            case 2:
              if (iteratorStateDetailed.sent) {
                iteratorStateDetailed.next = 4;
                break;
              }
              return iteratorStateDetailed.abrupt("return");
            case 4:
              return iteratorStateDetailed.prev = 4, iteratorStateDetailed.next = 7, reportExcelExporter.exportReportWorkbook(componentInstanceIndexed.report.name || "报表模板", componentInstanceIndexed.schema, []);
            case 7:
              componentInstanceIndexed.$message.success(componentInstanceIndexed.$t("customReport.designerExported"));
              iteratorStateDetailed.next = 13;
              break;
            case 10:
              iteratorStateDetailed.prev = 10;
              iteratorStateDetailed.t0 = iteratorStateDetailed.catch(4);
              componentInstanceIndexed.$message.error(iteratorStateDetailed.t0.message || componentInstanceIndexed.$t("customReport.designerExportFailed"));
            case 13:
            case "end":
              return iteratorStateDetailed.stop();
          }
        }, resolveValueEffective, null, [[4, 10]]);
      }))();
}
export function importTemplate(this: any, eventTarget?: any) {
      var componentInstanceIncoming = this;
      return asyncToGenerator.a(regeneratorRuntime.a().mark(function resolveValueDetailed(this: any) {
        var currentValueTertiaryMap: any, currentValueTertiaryGroup: any, currentValueTertiaryNode: any, currentValueTertiaryField: any, currentValueTertiaryFlag: any;
        return regeneratorRuntime.a().wrap(function(this: any, iteratorStateDerived?: any) {
          for (;;) switch (iteratorStateDerived.prev = iteratorStateDerived.next) {
            case 0:
              if (currentValueTertiaryMap = eventTarget.target, currentValueTertiaryGroup = currentValueTertiaryMap.files && currentValueTertiaryMap.files[0]) {
                iteratorStateDerived.next = 4;
                break;
              }
              return iteratorStateDerived.abrupt("return");
            case 4:
              return iteratorStateDerived.prev = 4, componentInstanceIncoming.clearRefreshTimer(), componentInstanceIncoming.invalidatePreview(), iteratorStateDerived.next = 9, Promise.resolve(module_569c);
            case 9:
              return currentValueTertiaryNode = iteratorStateDerived.sent, currentValueTertiaryField = currentValueTertiaryNode.importExcelTemplate, iteratorStateDerived.next = 13, currentValueTertiaryField(currentValueTertiaryGroup, componentInstanceIncoming.report.name);
            case 13:
              return currentValueTertiaryFlag = iteratorStateDerived.sent, componentInstanceIncoming.dataset = componentInstanceIncoming.dataset || currentValueTertiaryFlag.dataset, componentInstanceIncoming.schema = extendsHelper(extendsHelper({}, currentValueTertiaryFlag), {}, {
                dataset: componentInstanceIncoming.dataset,
                parameters: currentValueTertiaryFlag.parameters || componentInstanceIncoming.schema.parameters || [],
                conditionalRules: currentValueTertiaryFlag.conditionalRules || componentInstanceIncoming.schema.conditionalRules || [],
                datasetOptions: extendsHelper(extendsHelper({}, currentValueTertiaryFlag.datasetOptions), componentInstanceIncoming.datasetOptions),
                runtime: extendsHelper({}, componentInstanceIncoming.runtimeOptions),
                print: extendsHelper({}, componentInstanceIncoming.printOptions)
              }), componentInstanceIncoming.images = Array.isArray(currentValueTertiaryFlag.images) ? currentValueTertiaryFlag.images.map(function(this: any, entryItemSecondaryValue?: any) {
                return extendsHelper({}, entryItemSecondaryValue);
              }) : [], componentInstanceIncoming.parameters = componentInstanceIncoming.normaliseParameters(componentInstanceIncoming.schema.parameters), componentInstanceIncoming.conditionRules = componentInstanceIncoming.normaliseConditionRules(componentInstanceIncoming.schema.conditionalRules), componentInstanceIncoming.datasetOptions = extendsHelper(extendsHelper({}, componentInstanceIncoming.datasetOptions), componentInstanceIncoming.schema.datasetOptions), componentInstanceIncoming.datasetOptions.deviceUuids = componentInstanceIncoming.datasetOptions.deviceUuids || [], componentInstanceIncoming.datasetOptions.dataUuids = componentInstanceIncoming.datasetOptions.dataUuids || [], componentInstanceIncoming.editor && componentInstanceIncoming.editor.destroy(), componentInstanceIncoming.editor = null, componentInstanceIncoming.editorReady = false, iteratorStateDerived.next = 27, componentInstanceIncoming.loadFields();
            case 27:
              return iteratorStateDerived.next = 29, componentInstanceIncoming.loadPreviewRows();
            case 29:
              return iteratorStateDerived.next = 31, componentInstanceIncoming.$nextTick();
            case 31:
              return iteratorStateDerived.next = 33, componentInstanceIncoming.mountEditor();
            case 33:
              componentInstanceIncoming.$message.success(componentInstanceIncoming.$t("customReport.designerExcelImported"));
              iteratorStateDerived.next = 39;
              break;
            case 36:
              iteratorStateDerived.prev = 36;
              iteratorStateDerived.t0 = iteratorStateDerived.catch(4);
              componentInstanceIncoming.$message.error(iteratorStateDerived.t0.message || componentInstanceIncoming.$t("customReport.designerExcelImportFailed"));
            case 39:
              return iteratorStateDerived.prev = 39, currentValueTertiaryMap.value = "", componentInstanceIncoming.scheduleRefresh(), iteratorStateDerived.finish(39);
            case 43:
            case "end":
              return iteratorStateDerived.stop();
          }
        }, resolveValueDetailed, null, [[4, 36, 39, 43]]);
      }))();
}
export function exportSchemaJson(this: any) {
      var componentInstanceJoined = this;
      return asyncToGenerator.a(regeneratorRuntime.a().mark(function resolveValueExpanded(this: any) {
        var currentValueTertiaryMessage: any, currentValueTertiaryTask: any, currentValueTertiaryStep: any, currentValueTertiaryFrame: any;
        return regeneratorRuntime.a().wrap(function(this: any, iteratorStateEffective?: any) {
          for (;;) switch (iteratorStateEffective.prev = iteratorStateEffective.next) {
            case 0:
              return iteratorStateEffective.next = 2, componentInstanceJoined.save();
            case 2:
              if (iteratorStateEffective.sent) {
                iteratorStateEffective.next = 4;
                break;
              }
              return iteratorStateEffective.abrupt("return");
            case 4:
              currentValueTertiaryMessage = JSON.stringify(componentInstanceJoined.schema || {}, null, 2);
              currentValueTertiaryTask = new Blob([currentValueTertiaryMessage], {
                type: "application/json;charset=utf-8"
              });
              currentValueTertiaryStep = window.URL.createObjectURL(currentValueTertiaryTask);
              (currentValueTertiaryFrame = document.createElement("a")).href = currentValueTertiaryStep;
              currentValueTertiaryFrame.download = "".concat((componentInstanceJoined.report.name || "custom-report").replace(/[\\/:*?"<>|]/g, "-"), ".json");
              document.body.appendChild(currentValueTertiaryFrame);
              currentValueTertiaryFrame.click();
              document.body.removeChild(currentValueTertiaryFrame);
              window.setTimeout(function(this: any) {
                return window.URL.revokeObjectURL(currentValueTertiaryStep);
              }, 0);
            case 14:
            case "end":
              return iteratorStateEffective.stop();
          }
        }, resolveValueExpanded);
      }))();
}
export function importSchemaJson(this: any, nodeEvent?: any) {
      var componentInstanceKeyed = this,
        targetValue = nodeEvent.target,
        selectedValueDenary = targetValue.files && targetValue.files[0];
      if (selectedValueDenary) {
        if (selectedValueDenary.size > 8388608) return targetValue.value = "", void this.$message.error(this.$t("customReport.designerExcelSizeLimit"));
        var fileReaderInstanceSecondary = new FileReader();
        fileReaderInstanceSecondary.onload = asyncToGenerator.a(regeneratorRuntime.a().mark(function resolveValueExtended(this: any) {
          var currentValueTertiaryTab: any;
          return regeneratorRuntime.a().wrap(function(this: any, iteratorStateExpanded?: any) {
            for (;;) switch (iteratorStateExpanded.prev = iteratorStateExpanded.next) {
              case 0:
                return iteratorStateExpanded.prev = 0, currentValueTertiaryTab = JSON.parse(String(fileReaderInstanceSecondary.result || "{}")), reportTemplateWorkbook.normalizeReportTemplate(currentValueTertiaryTab), reportTemplateWorkbook.validateReportTemplate(currentValueTertiaryTab), componentInstanceKeyed.clearRefreshTimer(), componentInstanceKeyed.invalidatePreview(), componentInstanceKeyed.schema = currentValueTertiaryTab, componentInstanceKeyed.schemeParameterValues = {}, componentInstanceKeyed.selectedSchemeUuid = void 0, componentInstanceKeyed.parameters = componentInstanceKeyed.normaliseParameters(currentValueTertiaryTab.parameters), componentInstanceKeyed.conditionRules = componentInstanceKeyed.normaliseConditionRules(currentValueTertiaryTab.conditionalRules), componentInstanceKeyed.dataset = currentValueTertiaryTab.dataset || componentInstanceKeyed.dataset, componentInstanceKeyed.datasetOptions = extendsHelper(extendsHelper({}, handleAction()), currentValueTertiaryTab.datasetOptions || {}), componentInstanceKeyed.runtimeOptions = extendsHelper({
                  autoRefresh: false,
                  refreshSeconds: 10
                }, currentValueTertiaryTab.runtime || {}), componentInstanceKeyed.printOptions = extendsHelper(extendsHelper({}, {
                  paperSize: "A4",
                  orientation: "landscape",
                  repeatHeader: true,
                  rowsPerPage: 0,
                  headerText: "",
                  footerText: ""
                }), currentValueTertiaryTab.print || {}), componentInstanceKeyed.images = Array.isArray(currentValueTertiaryTab.images) ? currentValueTertiaryTab.images : [], componentInstanceKeyed.charts = Array.isArray(currentValueTertiaryTab.charts) ? currentValueTertiaryTab.charts : [], componentInstanceKeyed.editor && componentInstanceKeyed.editor.destroy(), componentInstanceKeyed.editor = null, componentInstanceKeyed.editorReady = false, iteratorStateExpanded.next = 22, componentInstanceKeyed.loadFields();
              case 22:
                return iteratorStateExpanded.next = 24, componentInstanceKeyed.loadPreviewRows();
              case 24:
                return iteratorStateExpanded.next = 26, componentInstanceKeyed.$nextTick();
              case 26:
                return iteratorStateExpanded.next = 28, componentInstanceKeyed.mountEditor();
              case 28:
                componentInstanceKeyed.scheduleRefresh();
                componentInstanceKeyed.$message.success(componentInstanceKeyed.$t("customReport.designerJsonImported"));
                iteratorStateExpanded.next = 35;
                break;
              case 32:
                iteratorStateExpanded.prev = 32;
                iteratorStateExpanded.t0 = iteratorStateExpanded.catch(0);
                componentInstanceKeyed.$message.error(iteratorStateExpanded.t0.message || componentInstanceKeyed.$t("customReport.designerJsonImportFailed"));
              case 35:
                return iteratorStateExpanded.prev = 35, targetValue.value = "", iteratorStateExpanded.finish(35);
              case 38:
              case "end":
                return iteratorStateExpanded.stop();
            }
          }, resolveValueExtended, null, [[0, 32, 35, 38]]);
        }));
        fileReaderInstanceSecondary.onerror = function(this: any) {
          targetValue.value = "";
          componentInstanceKeyed.$message.error(componentInstanceKeyed.$t("customReport.designerJsonReadFailed"));
        };
        fileReaderInstanceSecondary.readAsText(selectedValueDenary, "utf-8");
      }
}
