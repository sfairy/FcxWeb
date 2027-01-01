// any-boundary: extracted AI request orchestration logic
import * as regeneratorRuntime from "regenerator-runtime/runtime";
import * as asyncToGenerator from "@babel/runtime/helpers/asyncToGenerator";
import * as aiApi from "@/api/services/AiApi";
import * as flowApi from "@/api/services/FlowApi";
import * as displayModelApi from "@/api/services/DisplayModelApi";
import * as scriptApi from "@/api/services/ScriptApi";
import * as monitorApi from "@/api/services/MonitorApi";
export function loadDevices(this: any) {
      var componentInstanceQuaternary = this;
      return asyncToGenerator.a(regeneratorRuntime.a().mark(function resolveValueQuaternary(this: any) {
        var currentValueQuaternary: any, currentValueQuinary: any, currentValueSenary: any, currentValueSeptenary: any, currentValueOctonary: any;
        return regeneratorRuntime.a().wrap(function(this: any, prevValue?: any) {
          for (;;) switch (prevValue.prev = prevValue.next) {
            case 0:
              return componentInstanceQuaternary.devicesLoading = true, prevValue.prev = 1, prevValue.next = 4, monitorApi.monitorTree();
            case 4:
              currentValueQuaternary = prevValue.sent;
              currentValueQuinary = currentValueQuaternary && currentValueQuaternary.data ? currentValueQuaternary.data : currentValueQuaternary;
              currentValueSenary = currentValueQuinary && Array.isArray(currentValueQuinary.list) ? currentValueQuinary.list : [];
              currentValueSeptenary = [];
              (currentValueOctonary = function(this: any, forEachValue?: any) {
                Array.isArray(forEachValue) && forEachValue.forEach(function(this: any, entryItemSenary?: any) {
                  if (entryItemSenary) {
                    var selectedValueOctonary = Array.isArray(entryItemSenary.children) ? entryItemSenary.children : [];
                    selectedValueOctonary.length ? currentValueOctonary(selectedValueOctonary) : entryItemSenary.key && currentValueSeptenary.push({
                      value: entryItemSenary.key,
                      label: entryItemSenary.text || entryItemSenary.key
                    });
                  }
                });
              })(currentValueSenary);
              componentInstanceQuaternary.devices = currentValueSeptenary;
              componentInstanceQuaternary.devicesLoaded = true;
              prevValue.next = 17;
              break;
            case 14:
              prevValue.prev = 14;
              prevValue.t0 = prevValue.catch(1);
              componentInstanceQuaternary.$message.error("读取设备清单失败：" + (prevValue.t0 && prevValue.t0.message ? prevValue.t0.message : prevValue.t0));
            case 17:
              return prevValue.prev = 17, componentInstanceQuaternary.devicesLoading = false, prevValue.finish(17);
            case 20:
            case "end":
              return prevValue.stop();
          }
        }, resolveValueQuaternary, null, [[1, 14, 17, 20]]);
      }))();
}
export function loadDataPoints(this: any) {
      var componentInstanceQuinary = this;
      return asyncToGenerator.a(regeneratorRuntime.a().mark(function resolveValueQuinary(this: any) {
        var currentValueNonary: any, currentValueDenary: any, currentValueAuxiliary: any;
        return regeneratorRuntime.a().wrap(function(this: any, iteratorState?: any) {
          for (;;) switch (iteratorState.prev = iteratorState.next) {
            case 0:
              if (componentInstanceQuinary.pointOptions = [], componentInstanceQuinary.selectedPoints = [], componentInstanceQuinary.selectedDevices.length) {
                iteratorState.next = 4;
                break;
              }
              return iteratorState.abrupt("return");
            case 4:
              componentInstanceQuinary.pointsLoading = true;
              iteratorState.prev = 5;
              currentValueNonary = [];
              currentValueDenary = regeneratorRuntime.a().mark(function resolveValueSenary(this: any) {
                var currentValueAlternate: any, currentValueBackup: any, currentValueCached: any, currentValueCandidate: any;
                return regeneratorRuntime.a().wrap(function(this: any, iteratorStateSecondary?: any) {
                  for (;;) switch (iteratorStateSecondary.prev = iteratorStateSecondary.next) {
                    case 0:
                      return currentValueAlternate = componentInstanceQuinary.selectedDevices[currentValueAuxiliary], currentValueBackup = (componentInstanceQuinary.devices.filter(function(this: any, entryItemSeptenary?: any) {
                        return entryItemSeptenary.value === currentValueAlternate;
                      })[0] || {}).label || "", iteratorStateSecondary.next = 4, monitorApi.getDeviceModelDataList({
                        SelectDevice: [currentValueAlternate],
                        getType: 2
                      });
                    case 4:
                      currentValueCached = iteratorStateSecondary.sent;
                      currentValueCandidate = currentValueCached && currentValueCached.data ? currentValueCached.data : currentValueCached;
                      (currentValueCandidate && Array.isArray(currentValueCandidate.list) ? currentValueCandidate.list : []).forEach(function(this: any, entryItemOctonary?: any) {
                        (entryItemOctonary && Array.isArray(entryItemOctonary.DataList) ? entryItemOctonary.DataList : []).forEach(function(this: any, entryItemNonary?: any) {
                          if (entryItemNonary && entryItemNonary.uuid) {
                            var selectedValueNonary = entryItemNonary.name || entryItemNonary.uuid;
                            currentValueNonary.push({
                              value: entryItemNonary.uuid,
                              label: currentValueBackup ? currentValueBackup + " · " + selectedValueNonary : selectedValueNonary,
                              name: selectedValueNonary,
                              unit: entryItemNonary.unit || entryItemNonary.Unit || entryItemNonary.data_unit || "",
                              deviceUuid: currentValueAlternate,
                              modelDataUuid: entryItemNonary.uuid
                            });
                          }
                        });
                      });
                    case 8:
                    case "end":
                      return iteratorStateSecondary.stop();
                  }
                }, resolveValueSenary);
              });
              currentValueAuxiliary = 0;
            case 9:
              if (!(currentValueAuxiliary < componentInstanceQuinary.selectedDevices.length)) {
                iteratorState.next = 14;
                break;
              }
              return iteratorState.delegateYield(currentValueDenary(), "t0", 11);
            case 11:
              currentValueAuxiliary += 1;
              iteratorState.next = 9;
              break;
            case 14:
              componentInstanceQuinary.pointOptions = currentValueNonary;
              currentValueNonary.length || componentInstanceQuinary.$message.warning("所选设备没有开启「记录」的数据点，无法做历史分析");
              iteratorState.next = 21;
              break;
            case 18:
              iteratorState.prev = 18;
              iteratorState.t1 = iteratorState.catch(5);
              componentInstanceQuinary.$message.error("读取数据点失败：" + (iteratorState.t1 && iteratorState.t1.message ? iteratorState.t1.message : iteratorState.t1));
            case 21:
              return iteratorState.prev = 21, componentInstanceQuinary.pointsLoading = false, iteratorState.finish(21);
            case 24:
            case "end":
              return iteratorState.stop();
          }
        }, resolveValueQuinary, null, [[5, 18, 21, 24]]);
      }))();
}
export function fetchDataSources(this: any) {
      return asyncToGenerator.a(regeneratorRuntime.a().mark(function resolveValueOctonary(this: any) {
        var currentValueExpanded: any, currentValueExtended: any;
        return regeneratorRuntime.a().wrap(function(this: any, iteratorStateQuaternary?: any) {
          for (;;) switch (iteratorStateQuaternary.prev = iteratorStateQuaternary.next) {
            case 0:
              return iteratorStateQuaternary.prev = 0, iteratorStateQuaternary.next = 3, aiApi.aiScriptDataSources();
            case 3:
              if (currentValueExpanded = iteratorStateQuaternary.sent, !(currentValueExtended = currentValueExpanded && currentValueExpanded.data ? currentValueExpanded.data : currentValueExpanded) || currentValueExtended.code !== 0 || !Array.isArray(currentValueExtended.result)) {
                iteratorStateQuaternary.next = 7;
                break;
              }
              return iteratorStateQuaternary.abrupt("return", currentValueExtended.result);
            case 7:
              iteratorStateQuaternary.next = 11;
              break;
            case 9:
              iteratorStateQuaternary.prev = 9;
              iteratorStateQuaternary.t0 = iteratorStateQuaternary.catch(0);
            case 11:
              return iteratorStateQuaternary.abrupt("return", []);
            case 12:
            case "end":
              return iteratorStateQuaternary.stop();
          }
        }, resolveValueOctonary, null, [[0, 9]]);
      }))();
}
export function fetchFlowContext(this: any) {
      var componentInstanceSeptenary = this;
      return asyncToGenerator.a(regeneratorRuntime.a().mark(function resolveValueNonary(this: any) {
        var currentValueFallback: any, currentValueFiltered: any, currentValueGrouped: any, currentValueHandled: any, currentValueIncoming: any;
        return regeneratorRuntime.a().wrap(function(this: any, iteratorStateQuinary?: any) {
          for (;;) switch (iteratorStateQuinary.prev = iteratorStateQuinary.next) {
            case 0:
              return currentValueFallback = {
                components: [],
                dataSources: []
              }, iteratorStateQuinary.next = 3, Promise.allSettled([flowApi.flowComponents(), componentInstanceSeptenary.fetchDataSources()]);
            case 3:
              return "fulfilled" === (currentValueFiltered = iteratorStateQuinary.sent)[0].status && (currentValueGrouped = currentValueFiltered[0].value, currentValueHandled = currentValueGrouped && currentValueGrouped.data ? currentValueGrouped.data : currentValueGrouped, currentValueIncoming = currentValueHandled && Array.isArray(currentValueHandled.data) ? currentValueHandled.data : [], currentValueFallback.components = currentValueIncoming.map(function(this: any, entryItemDetailed?: any) {
                var entityRecordSecondary: Record<string, any> = {
                  type: entryItemDetailed.type,
                  label: entryItemDetailed.labelCn || entryItemDetailed.label || entryItemDetailed.type,
                  description: entryItemDetailed.descCn || entryItemDetailed.desc || "",
                  category: entryItemDetailed.category || entryItemDetailed.sourceCategory || "",
                  relationTypes: entryItemDetailed.relationTypes || [],
                  componentKind: entryItemDetailed.componentKind || "",
                  unsafe: Boolean(entryItemDetailed.unsafe),
                  notInput: Boolean(entryItemDetailed.notInput),
                  notOutput: Boolean(entryItemDetailed.notOutput),
                  fields: (entryItemDetailed.fields || []).map(function(this: any, entryItemEffective?: any) {
                    return componentInstanceSeptenary.flowPromptField(entryItemEffective);
                  }),
                  routerForm: entryItemDetailed.routerForm || entryItemDetailed.router || null
                };
                return "ai/agent" === entryItemDetailed.type && Array.isArray(entryItemDetailed.toolOptions) && (entityRecordSecondary.toolOptions = entryItemDetailed.toolOptions), String(entryItemDetailed.type || "").indexOf("ai/") === 0 && (entityRecordSecondary.aiProviders = entryItemDetailed.aiProviders || [], entityRecordSecondary.aiEmbeddingProviders = entryItemDetailed.aiEmbeddingProviders || []), entityRecordSecondary;
              })), "fulfilled" === currentValueFiltered[1].status && (currentValueFallback.dataSources = currentValueFiltered[1].value), iteratorStateQuinary.abrupt("return", currentValueFallback);
            case 7:
            case "end":
              return iteratorStateQuinary.stop();
          }
        }, resolveValueNonary);
      }))();
}
export function generate(this: any) {
      var componentInstanceNonary = this;
      return asyncToGenerator.a(regeneratorRuntime.a().mark(function resolveValueDenary(this: any) {
        var currentValueIndexed: any, currentValueJoined: any, currentValueKeyed: any, currentValueLinked: any;
        return regeneratorRuntime.a().wrap(function(this: any, iteratorStateSenary?: any) {
          for (;;) switch (iteratorStateSenary.prev = iteratorStateSenary.next) {
            case 0:
              if (componentInstanceNonary.errorMsg = "", componentInstanceNonary.prompt.trim()) {
                iteratorStateSenary.next = 4;
                break;
              }
              return componentInstanceNonary.$message.warning("请输入需求描述"), iteratorStateSenary.abrupt("return");
            case 4:
              if (!componentInstanceNonary.loading) {
                iteratorStateSenary.next = 6;
                break;
              }
              return iteratorStateSenary.abrupt("return");
            case 6:
              if (componentInstanceNonary.loading = true, componentInstanceNonary.rawResult = "", componentInstanceNonary.parsedScene = null, componentInstanceNonary.parsedFlow = null, componentInstanceNonary.flowWarnings = [], componentInstanceNonary.clampedCount = 0, componentInstanceNonary.droppedCount = 0, iteratorStateSenary.prev = 13, "2d" !== componentInstanceNonary.kind) {
                iteratorStateSenary.next = 20;
                break;
              }
              return iteratorStateSenary.next = 17, aiApi.ai2dGenerate({
                prompt: componentInstanceNonary.prompt,
                canvas: {
                  width: 1920,
                  height: 1080
                },
                mode: "replace",
                currentLayer: {},
                currentComponents: {},
                images: [],
                availableShapes: []
              });
            case 17:
              currentValueIndexed = iteratorStateSenary.sent;
              iteratorStateSenary.next = 43;
              break;
            case 20:
              if ("3d" !== componentInstanceNonary.kind) {
                iteratorStateSenary.next = 26;
                break;
              }
              return iteratorStateSenary.next = 23, aiApi.ai3dGenerate({
                prompt: componentInstanceNonary.prompt,
                canvas: {
                  width: 1920,
                  height: 1080
                },
                mode: "replace",
                currentScene: {}
              });
            case 23:
              currentValueIndexed = iteratorStateSenary.sent;
              iteratorStateSenary.next = 43;
              break;
            case 26:
              if ("flow" !== componentInstanceNonary.kind) {
                iteratorStateSenary.next = 37;
                break;
              }
              return iteratorStateSenary.next = 29, componentInstanceNonary.fetchFlowContext();
            case 29:
              if ((currentValueJoined = iteratorStateSenary.sent).components.length) {
                iteratorStateSenary.next = 32;
                break;
              }
              throw new Error("加载流程组件清单失败，请刷新页面后重试");
            case 32:
              return iteratorStateSenary.next = 34, aiApi.aiFlowGenerate({
                prompt: componentInstanceNonary.prompt,
                flowContext: currentValueJoined
              });
            case 34:
              currentValueIndexed = iteratorStateSenary.sent;
              iteratorStateSenary.next = 43;
              break;
            case 37:
              return iteratorStateSenary.next = 39, componentInstanceNonary.fetchDataSources();
            case 39:
              return currentValueKeyed = iteratorStateSenary.sent, iteratorStateSenary.next = 42, aiApi.aiScriptGenerate({
                prompt: componentInstanceNonary.prompt,
                scriptType: "custom",
                dataSources: currentValueKeyed
              });
            case 42:
              currentValueIndexed = iteratorStateSenary.sent;
            case 43:
              (currentValueLinked = currentValueIndexed && currentValueIndexed.data ? currentValueIndexed.data : currentValueIndexed).code && currentValueLinked.code !== 0 ? componentInstanceNonary.errorMsg = currentValueLinked.msg || "生成失败" : (componentInstanceNonary.rawResult = "string" == typeof currentValueLinked.result ? currentValueLinked.result : JSON.stringify(currentValueLinked.result, null, 2), "flow" === componentInstanceNonary.kind ? componentInstanceNonary.applyParsedFlow() : componentInstanceNonary.applyParsedScene());
              iteratorStateSenary.next = 50;
              break;
            case 47:
              iteratorStateSenary.prev = 47;
              iteratorStateSenary.t0 = iteratorStateSenary.catch(13);
              componentInstanceNonary.errorMsg = "调用生成服务失败：" + (iteratorStateSenary.t0 && iteratorStateSenary.t0.message ? iteratorStateSenary.t0.message : iteratorStateSenary.t0);
            case 50:
              return iteratorStateSenary.prev = 50, componentInstanceNonary.loading = false, iteratorStateSenary.finish(50);
            case 53:
            case "end":
              return iteratorStateSenary.stop();
          }
        }, resolveValueDenary, null, [[13, 47, 50, 53]]);
      }))();
}
export function fetchDefaultPageId(this: any, fieldValueAuxiliary?: any) {
      var componentInstanceCaptured = this;
      return asyncToGenerator.a(regeneratorRuntime.a().mark(function resolveValueCached(this: any) {
        var currentValueTemporary: any, currentValueUpdated: any, currentValueValidated: any;
        return regeneratorRuntime.a().wrap(function(this: any, iteratorStateDenary?: any) {
          for (;;) switch (iteratorStateDenary.prev = iteratorStateDenary.next) {
            case 0:
              return iteratorStateDenary.prev = 0, iteratorStateDenary.next = 3, displayModelApi.getDisplayModelLayerData({
                muid: fieldValueAuxiliary
              });
            case 3:
              if (currentValueTemporary = iteratorStateDenary.sent, currentValueUpdated = currentValueTemporary && currentValueTemporary.data && Array.isArray(currentValueTemporary.data.layer) ? currentValueTemporary.data.layer : [], currentValueValidated = currentValueUpdated.length ? currentValueUpdated[0].PageId || currentValueUpdated[0].pageUuid || currentValueUpdated[0].pageid : "") {
                iteratorStateDenary.next = 9;
                break;
              }
              return componentInstanceCaptured.$message.error("读取页面失败：模型尚未初始化页面"), iteratorStateDenary.abrupt("return", "");
            case 9:
              return iteratorStateDenary.abrupt("return", currentValueValidated);
            case 12:
              return iteratorStateDenary.prev = 12, iteratorStateDenary.t0 = iteratorStateDenary.catch(0), componentInstanceCaptured.$message.error("读取页面失败：" + (iteratorStateDenary.t0 && iteratorStateDenary.t0.message ? iteratorStateDenary.t0.message : iteratorStateDenary.t0)), iteratorStateDenary.abrupt("return", "");
            case 16:
            case "end":
              return iteratorStateDenary.stop();
          }
        }, resolveValueCached, null, [[0, 12]]);
      }))();
}
export function saveScript(this: any) {
      var componentInstanceCompact = this;
      return asyncToGenerator.a(regeneratorRuntime.a().mark(function resolveValueCaptured(this: any) {
        return regeneratorRuntime.a().wrap(function(this: any, iteratorStateAlternate?: any) {
          for (;;) switch (iteratorStateAlternate.prev = iteratorStateAlternate.next) {
            case 0:
              if (componentInstanceCompact.rawResult.trim()) {
                iteratorStateAlternate.next = 3;
                break;
              }
              return componentInstanceCompact.$message.error("没有可保存的脚本内容"), iteratorStateAlternate.abrupt("return");
            case 3:
              return iteratorStateAlternate.prev = 3, iteratorStateAlternate.next = 6, scriptApi.addScript({
                ScriptName: componentInstanceCompact.prompt.slice(0, 30),
                ScriptContent: componentInstanceCompact.rawResult,
                ScriptType: 0
              });
            case 6:
              componentInstanceCompact.$message.success("脚本已保存到脚本库");
              iteratorStateAlternate.next = 12;
              break;
            case 9:
              iteratorStateAlternate.prev = 9;
              iteratorStateAlternate.t0 = iteratorStateAlternate.catch(3);
              componentInstanceCompact.$message.error("保存失败：" + (iteratorStateAlternate.t0 && iteratorStateAlternate.t0.message ? iteratorStateAlternate.t0.message : iteratorStateAlternate.t0));
            case 12:
            case "end":
              return iteratorStateAlternate.stop();
          }
        }, resolveValueCaptured, null, [[3, 9]]);
      }))();
}
