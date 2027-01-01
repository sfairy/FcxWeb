import type { DynamicValue } from "@/types/dynamic";
import { getTaskRuntime } from "@/utils/common/task-runtime";
import { runTask } from "@/utils/common/task-runtime";
import * as aiApi from "@/api/services/AiApi";
import * as flowApi from "@/api/services/FlowApi";
import * as displayModelApi from "@/api/services/DisplayModelApi";
import * as scriptApi from "@/api/services/ScriptApi";
import * as monitorApi from "@/api/services/MonitorApi";
import { message as __message, confirm as __confirm, notification as __notification } from "@/utils/feedback";
export function loadDevices(this: DynamicValue) {
  var componentInstanceQuaternary = this;
  return runTask(getTaskRuntime().mark(function resolveValueQuaternary(this: DynamicValue) {
    var currentFieldValueQuaternary: DynamicValue, currentFieldValueQuinary: DynamicValue, currentFieldValueSenary: DynamicValue, currentFieldValueSeptenary: DynamicValue, currentFieldValueOctonary: DynamicValue;
    return getTaskRuntime().wrap(function (this: DynamicValue, prevValue?: DynamicValue) {
      for (;;) switch (prevValue.prev = prevValue.next) {
        case 0:
          return componentInstanceQuaternary.devicesLoading = true, prevValue.prev = 1, prevValue.next = 4, monitorApi.monitorTree();
        case 4:
          currentFieldValueQuaternary = prevValue.sent;
          currentFieldValueQuinary = currentFieldValueQuaternary && currentFieldValueQuaternary.data ? currentFieldValueQuaternary.data : currentFieldValueQuaternary;
          currentFieldValueSenary = currentFieldValueQuinary && Array.isArray(currentFieldValueQuinary.list) ? currentFieldValueQuinary.list : [];
          currentFieldValueSeptenary = [];
          (currentFieldValueOctonary = function (this: DynamicValue, forEachValue?: DynamicValue) {
            Array.isArray(forEachValue) && forEachValue.forEach(function (this: DynamicValue, entryItemSenary?: DynamicValue) {
              if (entryItemSenary) {
                var selectedValueOctonary = Array.isArray(entryItemSenary.children) ? entryItemSenary.children : [];
                selectedValueOctonary.length ? currentFieldValueOctonary(selectedValueOctonary) : entryItemSenary.key && currentFieldValueSeptenary.push({
                  value: entryItemSenary.key,
                  label: entryItemSenary.text || entryItemSenary.key
                });
              }
            });
          })(currentFieldValueSenary);
          componentInstanceQuaternary.devices = currentFieldValueSeptenary;
          componentInstanceQuaternary.devicesLoaded = true;
          prevValue.next = 17;
          break;
        case 14:
          prevValue.prev = 14;
          prevValue.t0 = prevValue.catch(1);
          __message.error("读取设备清单失败：" + (prevValue.t0 && prevValue.t0.message ? prevValue.t0.message : prevValue.t0));
        case 17:
          return prevValue.prev = 17, componentInstanceQuaternary.devicesLoading = false, prevValue.finish(17);
        case 20:
        case "end":
          return prevValue.stop();
      }
    }, resolveValueQuaternary, null, [[1, 14, 17, 20]]);
  }))();
}
export function loadDataPoints(this: DynamicValue) {
  var componentInstanceQuinary = this;
  return runTask(getTaskRuntime().mark(function resolveValueQuinary(this: DynamicValue) {
    var currentFieldValueNonary: DynamicValue, currentFieldValueDenary: DynamicValue, currentFieldValueAuxiliary: DynamicValue;
    return getTaskRuntime().wrap(function (this: DynamicValue, loopCursor?: DynamicValue) {
      for (;;) switch (loopCursor.prev = loopCursor.next) {
        case 0:
          if (componentInstanceQuinary.pointOptions = [], componentInstanceQuinary.selectedPoints = [], componentInstanceQuinary.selectedDevices.length) {
            loopCursor.next = 4;
            break;
          }
          return loopCursor.abrupt("return");
        case 4:
          componentInstanceQuinary.pointsLoading = true;
          loopCursor.prev = 5;
          currentFieldValueNonary = [];
          currentFieldValueDenary = getTaskRuntime().mark(function resolveValueSenary(this: DynamicValue) {
            var currentFieldValueAlternate: DynamicValue, currentFieldValueBackup: DynamicValue, currentFieldValueCached: DynamicValue, currentFieldValueCandidate: DynamicValue;
            return getTaskRuntime().wrap(function (this: DynamicValue, loopCursorSecondary?: DynamicValue) {
              for (;;) switch (loopCursorSecondary.prev = loopCursorSecondary.next) {
                case 0:
                  return currentFieldValueAlternate = componentInstanceQuinary.selectedDevices[currentFieldValueAuxiliary], currentFieldValueBackup = (componentInstanceQuinary.devices.filter(function (this: DynamicValue, entryItemSeptenary?: DynamicValue) {
                    return entryItemSeptenary.value === currentFieldValueAlternate;
                  })[0] || {}).label || "", loopCursorSecondary.next = 4, monitorApi.getDeviceModelDataList({
                    SelectDevice: [currentFieldValueAlternate],
                    getType: 2
                  });
                case 4:
                  currentFieldValueCached = loopCursorSecondary.sent;
                  currentFieldValueCandidate = currentFieldValueCached && currentFieldValueCached.data ? currentFieldValueCached.data : currentFieldValueCached;
                  (currentFieldValueCandidate && Array.isArray(currentFieldValueCandidate.list) ? currentFieldValueCandidate.list : []).forEach(function (this: DynamicValue, entryItemOctonary?: DynamicValue) {
                    (entryItemOctonary && Array.isArray(entryItemOctonary.DataList) ? entryItemOctonary.DataList : []).forEach(function (this: DynamicValue, entryItemNonary?: DynamicValue) {
                      if (entryItemNonary && entryItemNonary.uuid) {
                        var selectedValueNonary = entryItemNonary.name || entryItemNonary.uuid;
                        currentFieldValueNonary.push({
                          value: entryItemNonary.uuid,
                          label: currentFieldValueBackup ? currentFieldValueBackup + " · " + selectedValueNonary : selectedValueNonary,
                          name: selectedValueNonary,
                          unit: entryItemNonary.unit || entryItemNonary.Unit || entryItemNonary.data_unit || "",
                          deviceUuid: currentFieldValueAlternate,
                          modelDataUuid: entryItemNonary.uuid
                        });
                      }
                    });
                  });
                case 8:
                case "end":
                  return loopCursorSecondary.stop();
              }
            }, resolveValueSenary);
          });
          currentFieldValueAuxiliary = 0;
        case 9:
          if (!(currentFieldValueAuxiliary < componentInstanceQuinary.selectedDevices.length)) {
            loopCursor.next = 14;
            break;
          }
          return loopCursor.delegateYield(currentFieldValueDenary(), "t0", 11);
        case 11:
          currentFieldValueAuxiliary += 1;
          loopCursor.next = 9;
          break;
        case 14:
          componentInstanceQuinary.pointOptions = currentFieldValueNonary;
          currentFieldValueNonary.length || __message.warning("所选设备没有开启「记录」的数据点，无法做历史分析");
          loopCursor.next = 21;
          break;
        case 18:
          loopCursor.prev = 18;
          loopCursor.t1 = loopCursor.catch(5);
          __message.error("读取数据点失败：" + (loopCursor.t1 && loopCursor.t1.message ? loopCursor.t1.message : loopCursor.t1));
        case 21:
          return loopCursor.prev = 21, componentInstanceQuinary.pointsLoading = false, loopCursor.finish(21);
        case 24:
        case "end":
          return loopCursor.stop();
      }
    }, resolveValueQuinary, null, [[5, 18, 21, 24]]);
  }))();
}
export function fetchDataSources(this: DynamicValue) {
  return runTask(getTaskRuntime().mark(function resolveValueOctonary(this: DynamicValue) {
    var currentFieldValueExpanded: DynamicValue, currentFieldValueExtended: DynamicValue;
    return getTaskRuntime().wrap(function (this: DynamicValue, loopCursorQuaternary?: DynamicValue) {
      for (;;) switch (loopCursorQuaternary.prev = loopCursorQuaternary.next) {
        case 0:
          return loopCursorQuaternary.prev = 0, loopCursorQuaternary.next = 3, aiApi.aiScriptDataSources();
        case 3:
          if (currentFieldValueExpanded = loopCursorQuaternary.sent, !(currentFieldValueExtended = currentFieldValueExpanded && currentFieldValueExpanded.data ? currentFieldValueExpanded.data : currentFieldValueExpanded) || currentFieldValueExtended.code !== 0 || !Array.isArray(currentFieldValueExtended.result)) {
            loopCursorQuaternary.next = 7;
            break;
          }
          return loopCursorQuaternary.abrupt("return", currentFieldValueExtended.result);
        case 7:
          loopCursorQuaternary.next = 11;
          break;
        case 9:
          loopCursorQuaternary.prev = 9;
          loopCursorQuaternary.t0 = loopCursorQuaternary.catch(0);
        case 11:
          return loopCursorQuaternary.abrupt("return", []);
        case 12:
        case "end":
          return loopCursorQuaternary.stop();
      }
    }, resolveValueOctonary, null, [[0, 9]]);
  }))();
}
export function fetchFlowContext(this: DynamicValue) {
  var componentInstanceSeptenary = this;
  return runTask(getTaskRuntime().mark(function resolveValueNonary(this: DynamicValue) {
    var currentFieldValueFallback: DynamicValue, currentFieldValueFiltered: DynamicValue, currentFieldValueGrouped: DynamicValue, currentFieldValueHandled: DynamicValue, currentFieldValueIncoming: DynamicValue;
    return getTaskRuntime().wrap(function (this: DynamicValue, loopCursorQuinary?: DynamicValue) {
      for (;;) switch (loopCursorQuinary.prev = loopCursorQuinary.next) {
        case 0:
          return currentFieldValueFallback = {
            components: [],
            dataSources: []
          }, loopCursorQuinary.next = 3, Promise.allSettled([flowApi.flowComponents(), componentInstanceSeptenary.fetchDataSources()]);
        case 3:
          return "fulfilled" === (currentFieldValueFiltered = loopCursorQuinary.sent)[0].status && (currentFieldValueGrouped = currentFieldValueFiltered[0].value, currentFieldValueHandled = currentFieldValueGrouped && currentFieldValueGrouped.data ? currentFieldValueGrouped.data : currentFieldValueGrouped, currentFieldValueIncoming = currentFieldValueHandled && Array.isArray(currentFieldValueHandled.data) ? currentFieldValueHandled.data : [], currentFieldValueFallback.components = currentFieldValueIncoming.map(function (this: DynamicValue, entryItemDetailed?: DynamicValue) {
            var entityRecordSecondary: Record<string, DynamicValue> = {
              type: entryItemDetailed.type,
              label: entryItemDetailed.labelCn || entryItemDetailed.label || entryItemDetailed.type,
              description: entryItemDetailed.descCn || entryItemDetailed.desc || "",
              category: entryItemDetailed.category || entryItemDetailed.sourceCategory || "",
              relationTypes: entryItemDetailed.relationTypes || [],
              componentKind: entryItemDetailed.componentKind || "",
              unsafe: Boolean(entryItemDetailed.unsafe),
              notInput: Boolean(entryItemDetailed.notInput),
              notOutput: Boolean(entryItemDetailed.notOutput),
              fields: (entryItemDetailed.fields || []).map(function (this: DynamicValue, entryItemEffective?: DynamicValue) {
                return componentInstanceSeptenary.flowPromptField(entryItemEffective);
              }),
              routerForm: entryItemDetailed.routerForm || entryItemDetailed.router || null
            };
            return "ai/agent" === entryItemDetailed.type && Array.isArray(entryItemDetailed.toolOptions) && (entityRecordSecondary.toolOptions = entryItemDetailed.toolOptions), String(entryItemDetailed.type || "").indexOf("ai/") === 0 && (entityRecordSecondary.aiProviders = entryItemDetailed.aiProviders || [], entityRecordSecondary.aiEmbeddingProviders = entryItemDetailed.aiEmbeddingProviders || []), entityRecordSecondary;
          })), "fulfilled" === currentFieldValueFiltered[1].status && (currentFieldValueFallback.dataSources = currentFieldValueFiltered[1].value), loopCursorQuinary.abrupt("return", currentFieldValueFallback);
        case 7:
        case "end":
          return loopCursorQuinary.stop();
      }
    }, resolveValueNonary);
  }))();
}
export function generate(this: DynamicValue) {
  var componentInstanceNonary = this;
  return runTask(getTaskRuntime().mark(function resolveValueDenary(this: DynamicValue) {
    var currentFieldValueIndexed: DynamicValue, currentFieldValueJoined: DynamicValue, currentFieldValueKeyed: DynamicValue, currentFieldValueLinked: DynamicValue;
    return getTaskRuntime().wrap(function (this: DynamicValue, loopCursorSenary?: DynamicValue) {
      for (;;) switch (loopCursorSenary.prev = loopCursorSenary.next) {
        case 0:
          if (componentInstanceNonary.errorMsg = "", componentInstanceNonary.prompt.trim()) {
            loopCursorSenary.next = 4;
            break;
          }
          return __message.warning("请输入需求描述"), loopCursorSenary.abrupt("return");
        case 4:
          if (!componentInstanceNonary.loading) {
            loopCursorSenary.next = 6;
            break;
          }
          return loopCursorSenary.abrupt("return");
        case 6:
          if (componentInstanceNonary.loading = true, componentInstanceNonary.rawResult = "", componentInstanceNonary.parsedScene = null, componentInstanceNonary.parsedFlow = null, componentInstanceNonary.flowWarnings = [], componentInstanceNonary.clampedCount = 0, componentInstanceNonary.droppedCount = 0, loopCursorSenary.prev = 13, "2d" !== componentInstanceNonary.kind) {
            loopCursorSenary.next = 20;
            break;
          }
          return loopCursorSenary.next = 17, aiApi.ai2dGenerate({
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
          currentFieldValueIndexed = loopCursorSenary.sent;
          loopCursorSenary.next = 43;
          break;
        case 20:
          if ("3d" !== componentInstanceNonary.kind) {
            loopCursorSenary.next = 26;
            break;
          }
          return loopCursorSenary.next = 23, aiApi.ai3dGenerate({
            prompt: componentInstanceNonary.prompt,
            canvas: {
              width: 1920,
              height: 1080
            },
            mode: "replace",
            currentScene: {}
          });
        case 23:
          currentFieldValueIndexed = loopCursorSenary.sent;
          loopCursorSenary.next = 43;
          break;
        case 26:
          if ("flow" !== componentInstanceNonary.kind) {
            loopCursorSenary.next = 37;
            break;
          }
          return loopCursorSenary.next = 29, componentInstanceNonary.fetchFlowContext();
        case 29:
          if ((currentFieldValueJoined = loopCursorSenary.sent).components.length) {
            loopCursorSenary.next = 32;
            break;
          }
          throw new Error("加载流程组件清单失败，请刷新页面后重试");
        case 32:
          return loopCursorSenary.next = 34, aiApi.aiFlowGenerate({
            prompt: componentInstanceNonary.prompt,
            flowContext: currentFieldValueJoined
          });
        case 34:
          currentFieldValueIndexed = loopCursorSenary.sent;
          loopCursorSenary.next = 43;
          break;
        case 37:
          return loopCursorSenary.next = 39, componentInstanceNonary.fetchDataSources();
        case 39:
          return currentFieldValueKeyed = loopCursorSenary.sent, loopCursorSenary.next = 42, aiApi.aiScriptGenerate({
            prompt: componentInstanceNonary.prompt,
            scriptType: "custom",
            dataSources: currentFieldValueKeyed
          });
        case 42:
          currentFieldValueIndexed = loopCursorSenary.sent;
        case 43:
          (currentFieldValueLinked = currentFieldValueIndexed && currentFieldValueIndexed.data ? currentFieldValueIndexed.data : currentFieldValueIndexed).code && currentFieldValueLinked.code !== 0 ? componentInstanceNonary.errorMsg = currentFieldValueLinked.msg || "生成失败" : (componentInstanceNonary.rawResult = "string" == typeof currentFieldValueLinked.result ? currentFieldValueLinked.result : JSON.stringify(currentFieldValueLinked.result, null, 2), "flow" === componentInstanceNonary.kind ? componentInstanceNonary.applyParsedFlow() : componentInstanceNonary.applyParsedScene());
          loopCursorSenary.next = 50;
          break;
        case 47:
          loopCursorSenary.prev = 47;
          loopCursorSenary.t0 = loopCursorSenary.catch(13);
          componentInstanceNonary.errorMsg = "调用生成服务失败：" + (loopCursorSenary.t0 && loopCursorSenary.t0.message ? loopCursorSenary.t0.message : loopCursorSenary.t0);
        case 50:
          return loopCursorSenary.prev = 50, componentInstanceNonary.loading = false, loopCursorSenary.finish(50);
        case 53:
        case "end":
          return loopCursorSenary.stop();
      }
    }, resolveValueDenary, null, [[13, 47, 50, 53]]);
  }))();
}
export function fetchDefaultPageId(this: DynamicValue, fieldValueAuxiliary?: DynamicValue) {
  var componentInstanceCaptured = this;
  return runTask(getTaskRuntime().mark(function resolveValueCached(this: DynamicValue) {
    var currentFieldValueTemporary: DynamicValue, currentFieldValueUpdated: DynamicValue, currentFieldValueValidated: DynamicValue;
    return getTaskRuntime().wrap(function (this: DynamicValue, loopCursorDenary?: DynamicValue) {
      for (;;) switch (loopCursorDenary.prev = loopCursorDenary.next) {
        case 0:
          return loopCursorDenary.prev = 0, loopCursorDenary.next = 3, displayModelApi.getDisplayModelLayerData({
            muid: fieldValueAuxiliary
          });
        case 3:
          if (currentFieldValueTemporary = loopCursorDenary.sent, currentFieldValueUpdated = currentFieldValueTemporary && currentFieldValueTemporary.data && Array.isArray(currentFieldValueTemporary.data.layer) ? currentFieldValueTemporary.data.layer : [], currentFieldValueValidated = currentFieldValueUpdated.length ? currentFieldValueUpdated[0].PageId || currentFieldValueUpdated[0].pageUuid || currentFieldValueUpdated[0].pageid : "") {
            loopCursorDenary.next = 9;
            break;
          }
          return __message.error("读取页面失败：模型尚未初始化页面"), loopCursorDenary.abrupt("return", "");
        case 9:
          return loopCursorDenary.abrupt("return", currentFieldValueValidated);
        case 12:
          return loopCursorDenary.prev = 12, loopCursorDenary.t0 = loopCursorDenary.catch(0), __message.error("读取页面失败：" + (loopCursorDenary.t0 && loopCursorDenary.t0.message ? loopCursorDenary.t0.message : loopCursorDenary.t0)), loopCursorDenary.abrupt("return", "");
        case 16:
        case "end":
          return loopCursorDenary.stop();
      }
    }, resolveValueCached, null, [[0, 12]]);
  }))();
}
export function saveScript(this: DynamicValue) {
  var componentInstanceCompact = this;
  return runTask(getTaskRuntime().mark(function resolveValueCaptured(this: DynamicValue) {
    return getTaskRuntime().wrap(function (this: DynamicValue, loopCursorAlternate?: DynamicValue) {
      for (;;) switch (loopCursorAlternate.prev = loopCursorAlternate.next) {
        case 0:
          if (componentInstanceCompact.rawResult.trim()) {
            loopCursorAlternate.next = 3;
            break;
          }
          return __message.error("没有可保存的脚本内容"), loopCursorAlternate.abrupt("return");
        case 3:
          return loopCursorAlternate.prev = 3, loopCursorAlternate.next = 6, scriptApi.addScript({
            ScriptName: componentInstanceCompact.prompt.slice(0, 30),
            ScriptContent: componentInstanceCompact.rawResult,
            ScriptType: 0
          });
        case 6:
          __message.success("脚本已保存到脚本库");
          loopCursorAlternate.next = 12;
          break;
        case 9:
          loopCursorAlternate.prev = 9;
          loopCursorAlternate.t0 = loopCursorAlternate.catch(3);
          __message.error("保存失败：" + (loopCursorAlternate.t0 && loopCursorAlternate.t0.message ? loopCursorAlternate.t0.message : loopCursorAlternate.t0));
        case 12:
        case "end":
          return loopCursorAlternate.stop();
      }
    }, resolveValueCaptured, null, [[3, 9]]);
  }))();
}