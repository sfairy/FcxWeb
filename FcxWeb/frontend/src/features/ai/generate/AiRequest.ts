import type { DynamicValue } from "@/types/dynamic";
import { getTaskRuntime } from "@/utils/common/task-runtime";
import { runTask } from "@/utils/common/task-runtime";
import * as aiApi from "@/api/services/AiApi";
import * as flowApi from "@/api/services/FlowApi";
import * as displayModelApi from "@/api/services/DisplayModelApi";
import * as scriptApi from "@/api/services/ScriptApi";
import * as monitorApi from "@/api/services/MonitorApi";
import { message, confirm, notification } from "@/utils/feedback";
import { isSuccessCode } from "@/utils/response";
export function loadDevices(this: DynamicValue) {
  const ctx: DynamicValue = this;
return runTask(getTaskRuntime().mark(function resolveValue(this: DynamicValue) {
    var fieldValue: DynamicValue, fieldValue2: DynamicValue, fieldValue3: DynamicValue, fieldValue4: DynamicValue, fieldValue5: DynamicValue;
    return getTaskRuntime().wrap(function (this: DynamicValue, prevValue?: DynamicValue) {
      for (;;) switch (prevValue.prev = prevValue.next) {
        case 0:
          return ctx.devicesLoading = true, prevValue.prev = 1, prevValue.next = 4, monitorApi.monitorTree();
        case 4:
          fieldValue = prevValue.sent;
          fieldValue2 = fieldValue && fieldValue.data ? fieldValue.data : fieldValue;
          fieldValue3 = fieldValue2 && Array.isArray(fieldValue2.list) ? fieldValue2.list : [];
          fieldValue4 = [];
          (fieldValue5 = function (this: DynamicValue, forEachValue?: DynamicValue) {
            Array.isArray(forEachValue) && forEachValue.forEach(function (this: DynamicValue, entryItem?: DynamicValue) {
              if (entryItem) {
                var selectedValue: DynamicValue = Array.isArray(entryItem.children) ? entryItem.children : [];
                selectedValue.length ? fieldValue5(selectedValue) : entryItem.key && fieldValue4.push({
                  value: entryItem.key,
                  label: entryItem.text || entryItem.key
                });
              }
            });
          })(fieldValue3);
          ctx.devices = fieldValue4;
          ctx.devicesLoaded = true;
          prevValue.next = 17;
          break;
        case 14:
          prevValue.prev = 14;
          prevValue.t0 = prevValue.catch(1);
          message.error("读取设备清单失败：" + (prevValue.t0 && prevValue.t0.message ? prevValue.t0.message : prevValue.t0));
        case 17:
          return prevValue.prev = 17, ctx.devicesLoading = false, prevValue.finish(17);
        case 20:
        case "end":
          return prevValue.stop();
      }
    }, resolveValue, null, [[1, 14, 17, 20]]);
  }))();
}
export function loadDataPoints(this: DynamicValue) {
  const ctx: DynamicValue = this;
return runTask(getTaskRuntime().mark(function resolveValue(this: DynamicValue) {
    var fieldValue: DynamicValue, fieldValue2: DynamicValue, fieldValue3: DynamicValue;
    return getTaskRuntime().wrap(function (this: DynamicValue, loopCursor?: DynamicValue) {
      for (;;) switch (loopCursor.prev = loopCursor.next) {
        case 0:
          if (ctx.pointOptions = [], ctx.selectedPoints = [], ctx.selectedDevices.length) {
            loopCursor.next = 4;
            break;
          }
          return loopCursor.abrupt("return");
        case 4:
          ctx.pointsLoading = true;
          loopCursor.prev = 5;
          fieldValue = [];
          fieldValue2 = getTaskRuntime().mark(function resolveValue(this: DynamicValue) {
            var fieldValue: DynamicValue, fieldValue2: DynamicValue, fieldValue3: DynamicValue, fieldValue4: DynamicValue;
            return getTaskRuntime().wrap(function (this: DynamicValue, loopCursor?: DynamicValue) {
              for (;;) switch (loopCursor.prev = loopCursor.next) {
                case 0:
                  return fieldValue = ctx.selectedDevices[fieldValue3], fieldValue2 = (ctx.devices.filter(function (this: DynamicValue, entryItem?: DynamicValue) {
                    return entryItem.value === fieldValue;
                  })[0] || {}).label || "", loopCursor.next = 4, monitorApi.getDeviceModelDataList({
                    SelectDevice: [fieldValue],
                    getType: 2
                  });
                case 4:
                  fieldValue3 = loopCursor.sent;
                  fieldValue4 = fieldValue3 && fieldValue3.data ? fieldValue3.data : fieldValue3;
                  (fieldValue4 && Array.isArray(fieldValue4.list) ? fieldValue4.list : []).forEach(function (this: DynamicValue, entryItem?: DynamicValue) {
                    (entryItem && Array.isArray(entryItem.DataList) ? entryItem.DataList : []).forEach(function (this: DynamicValue, entryItem?: DynamicValue) {
                      if (entryItem && entryItem.uuid) {
                        var selectedValue: DynamicValue = entryItem.name || entryItem.uuid;
                        fieldValue.push({
                          value: entryItem.uuid,
                          label: fieldValue2 ? fieldValue2 + " · " + selectedValue : selectedValue,
                          name: selectedValue,
                          unit: entryItem.unit || entryItem.Unit || entryItem.data_unit || "",
                          deviceUuid: fieldValue,
                          modelDataUuid: entryItem.uuid
                        });
                      }
                    });
                  });
                case 8:
                case "end":
                  return loopCursor.stop();
              }
            }, resolveValue);
          });
          fieldValue3 = 0;
        case 9:
          if (!(fieldValue3 < ctx.selectedDevices.length)) {
            loopCursor.next = 14;
            break;
          }
          return loopCursor.delegateYield(fieldValue2(), "t0", 11);
        case 11:
          fieldValue3 += 1;
          loopCursor.next = 9;
          break;
        case 14:
          ctx.pointOptions = fieldValue;
          fieldValue.length || message.warning("所选设备没有开启「记录」的数据点，无法做历史分析");
          loopCursor.next = 21;
          break;
        case 18:
          loopCursor.prev = 18;
          loopCursor.t1 = loopCursor.catch(5);
          message.error("读取数据点失败：" + (loopCursor.t1 && loopCursor.t1.message ? loopCursor.t1.message : loopCursor.t1));
        case 21:
          return loopCursor.prev = 21, ctx.pointsLoading = false, loopCursor.finish(21);
        case 24:
        case "end":
          return loopCursor.stop();
      }
    }, resolveValue, null, [[5, 18, 21, 24]]);
  }))();
}
export function fetchDataSources(this: DynamicValue) {
  return runTask(getTaskRuntime().mark(function resolveValue(this: DynamicValue) {
    var fieldValue: DynamicValue, fieldValue2: DynamicValue;
    return getTaskRuntime().wrap(function (this: DynamicValue, loopCursor?: DynamicValue) {
      for (;;) switch (loopCursor.prev = loopCursor.next) {
        case 0:
          return loopCursor.prev = 0, loopCursor.next = 3, aiApi.aiScriptDataSources();
        case 3:
          if (fieldValue = loopCursor.sent, !(fieldValue2 = fieldValue && fieldValue.data ? fieldValue.data : fieldValue) || !isSuccessCode(fieldValue2.code) || !Array.isArray(fieldValue2.result)) {
            loopCursor.next = 7;
            break;
          }
          return loopCursor.abrupt("return", fieldValue2.result);
        case 7:
          loopCursor.next = 11;
          break;
        case 9:
          loopCursor.prev = 9;
          loopCursor.t0 = loopCursor.catch(0);
        case 11:
          return loopCursor.abrupt("return", []);
        case 12:
        case "end":
          return loopCursor.stop();
      }
    }, resolveValue, null, [[0, 9]]);
  }))();
}
export function fetchFlowContext(this: DynamicValue) {
  const ctx: DynamicValue = this;
return runTask(getTaskRuntime().mark(function resolveValue(this: DynamicValue) {
    var fieldValue: DynamicValue, fieldValue2: DynamicValue, fieldValue3: DynamicValue, fieldValue4: DynamicValue, fieldValue5: DynamicValue;
    return getTaskRuntime().wrap(function (this: DynamicValue, loopCursor?: DynamicValue) {
      for (;;) switch (loopCursor.prev = loopCursor.next) {
        case 0:
          return fieldValue = {
            components: [],
            dataSources: []
          }, loopCursor.next = 3, Promise.allSettled([flowApi.flowComponents(), ctx.fetchDataSources()]);
        case 3:
          return "fulfilled" === (fieldValue2 = loopCursor.sent)[0].status && (fieldValue3 = fieldValue2[0].value, fieldValue4 = fieldValue3 && fieldValue3.data ? fieldValue3.data : fieldValue3, fieldValue5 = fieldValue4 && Array.isArray(fieldValue4.data) ? fieldValue4.data : [], fieldValue.components = fieldValue5.map(function (this: DynamicValue, entryItem?: DynamicValue) {
            var entityRecord: DynamicValue = {
              type: entryItem.type,
              label: entryItem.labelCn || entryItem.label || entryItem.type,
              description: entryItem.descCn || entryItem.desc || "",
              category: entryItem.category || entryItem.sourceCategory || "",
              relationTypes: entryItem.relationTypes || [],
              componentKind: entryItem.componentKind || "",
              unsafe: Boolean(entryItem.unsafe),
              notInput: Boolean(entryItem.notInput),
              notOutput: Boolean(entryItem.notOutput),
              fields: (entryItem.fields || []).map(function (this: DynamicValue, entryItem?: DynamicValue) {
                return ctx.flowPromptField(entryItem);
              }),
              routerForm: entryItem.routerForm || entryItem.router || null
            };
            return "ai/agent" === entryItem.type && Array.isArray(entryItem.toolOptions) && (entityRecord.toolOptions = entryItem.toolOptions), String(entryItem.type || "").indexOf("ai/") === 0 && (entityRecord.aiProviders = entryItem.aiProviders || [], entityRecord.aiEmbeddingProviders = entryItem.aiEmbeddingProviders || []), entityRecord;
          })), "fulfilled" === fieldValue2[1].status && (fieldValue.dataSources = fieldValue2[1].value), loopCursor.abrupt("return", fieldValue);
        case 7:
        case "end":
          return loopCursor.stop();
      }
    }, resolveValue);
  }))();
}
export function generate(this: DynamicValue) {
  const ctx: DynamicValue = this;
return runTask(getTaskRuntime().mark(function resolveValue(this: DynamicValue) {
    var fieldValue: DynamicValue, fieldValue2: DynamicValue, fieldValue3: DynamicValue, fieldValue4: DynamicValue;
    return getTaskRuntime().wrap(function (this: DynamicValue, loopCursor?: DynamicValue) {
      for (;;) switch (loopCursor.prev = loopCursor.next) {
        case 0:
          if (ctx.errorMsg = "", ctx.prompt.trim()) {
            loopCursor.next = 4;
            break;
          }
          return message.warning("请输入需求描述"), loopCursor.abrupt("return");
        case 4:
          if (!ctx.loading) {
            loopCursor.next = 6;
            break;
          }
          return loopCursor.abrupt("return");
        case 6:
          if (ctx.loading = true, ctx.rawResult = "", ctx.parsedScene = null, ctx.parsedFlow = null, ctx.flowWarnings = [], ctx.clampedCount = 0, ctx.droppedCount = 0, loopCursor.prev = 13, "2d" !== ctx.kind) {
            loopCursor.next = 20;
            break;
          }
          return loopCursor.next = 17, aiApi.ai2dGenerate({
            prompt: ctx.prompt,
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
          fieldValue = loopCursor.sent;
          loopCursor.next = 43;
          break;
        case 20:
          if ("3d" !== ctx.kind) {
            loopCursor.next = 26;
            break;
          }
          return loopCursor.next = 23, aiApi.ai3dGenerate({
            prompt: ctx.prompt,
            canvas: {
              width: 1920,
              height: 1080
            },
            mode: "replace",
            currentScene: {}
          });
        case 23:
          fieldValue = loopCursor.sent;
          loopCursor.next = 43;
          break;
        case 26:
          if ("flow" !== ctx.kind) {
            loopCursor.next = 37;
            break;
          }
          return loopCursor.next = 29, ctx.fetchFlowContext();
        case 29:
          if ((fieldValue2 = loopCursor.sent).components.length) {
            loopCursor.next = 32;
            break;
          }
          throw new Error("加载流程组件清单失败，请刷新页面后重试");
        case 32:
          return loopCursor.next = 34, aiApi.aiFlowGenerate({
            prompt: ctx.prompt,
            flowContext: fieldValue2
          });
        case 34:
          fieldValue = loopCursor.sent;
          loopCursor.next = 43;
          break;
        case 37:
          return loopCursor.next = 39, ctx.fetchDataSources();
        case 39:
          return fieldValue3 = loopCursor.sent, loopCursor.next = 42, aiApi.aiScriptGenerate({
            prompt: ctx.prompt,
            scriptType: "custom",
            dataSources: fieldValue3
          });
        case 42:
          fieldValue = loopCursor.sent;
        case 43:
          (fieldValue4 = fieldValue && fieldValue.data ? fieldValue.data : fieldValue).code && !isSuccessCode(fieldValue4.code) ? ctx.errorMsg = fieldValue4.msg || "生成失败" : (ctx.rawResult = "string" == typeof fieldValue4.result ? fieldValue4.result : JSON.stringify(fieldValue4.result, null, 2), "flow" === ctx.kind ? ctx.applyParsedFlow() : ctx.applyParsedScene());
          loopCursor.next = 50;
          break;
        case 47:
          loopCursor.prev = 47;
          loopCursor.t0 = loopCursor.catch(13);
          ctx.errorMsg = "调用生成服务失败：" + (loopCursor.t0 && loopCursor.t0.message ? loopCursor.t0.message : loopCursor.t0);
        case 50:
          return loopCursor.prev = 50, ctx.loading = false, loopCursor.finish(50);
        case 53:
        case "end":
          return loopCursor.stop();
      }
    }, resolveValue, null, [[13, 47, 50, 53]]);
  }))();
}
export function fetchDefaultPageId(this: DynamicValue, fieldValue?: DynamicValue) {
  const ctx: DynamicValue = this;
return runTask(getTaskRuntime().mark(function resolveValue(this: DynamicValue) {
    var fieldValue: DynamicValue, fieldValue2: DynamicValue, fieldValue3: DynamicValue;
    return getTaskRuntime().wrap(function (this: DynamicValue, loopCursor?: DynamicValue) {
      for (;;) switch (loopCursor.prev = loopCursor.next) {
        case 0:
          return loopCursor.prev = 0, loopCursor.next = 3, displayModelApi.getDisplayModelLayerData({
            muid: fieldValue
          });
        case 3:
          if (fieldValue = loopCursor.sent, fieldValue2 = fieldValue && fieldValue.data && Array.isArray(fieldValue.data.layer) ? fieldValue.data.layer : [], fieldValue3 = fieldValue2.length ? fieldValue2[0].PageId || fieldValue2[0].pageUuid || fieldValue2[0].pageid : "") {
            loopCursor.next = 9;
            break;
          }
          return message.error("读取页面失败：模型尚未初始化页面"), loopCursor.abrupt("return", "");
        case 9:
          return loopCursor.abrupt("return", fieldValue3);
        case 12:
          return loopCursor.prev = 12, loopCursor.t0 = loopCursor.catch(0), message.error("读取页面失败：" + (loopCursor.t0 && loopCursor.t0.message ? loopCursor.t0.message : loopCursor.t0)), loopCursor.abrupt("return", "");
        case 16:
        case "end":
          return loopCursor.stop();
      }
    }, resolveValue, null, [[0, 12]]);
  }))();
}
export function saveScript(this: DynamicValue) {
  const ctx: DynamicValue = this;
return runTask(getTaskRuntime().mark(function resolveValue(this: DynamicValue) {
    return getTaskRuntime().wrap(function (this: DynamicValue, loopCursor?: DynamicValue) {
      for (;;) switch (loopCursor.prev = loopCursor.next) {
        case 0:
          if (ctx.rawResult.trim()) {
            loopCursor.next = 3;
            break;
          }
          return message.error("没有可保存的脚本内容"), loopCursor.abrupt("return");
        case 3:
          return loopCursor.prev = 3, loopCursor.next = 6, scriptApi.addScript({
            ScriptName: ctx.prompt.slice(0, 30),
            ScriptContent: ctx.rawResult,
            ScriptType: 0
          });
        case 6:
          message.success("脚本已保存到脚本库");
          loopCursor.next = 12;
          break;
        case 9:
          loopCursor.prev = 9;
          loopCursor.t0 = loopCursor.catch(3);
          message.error("保存失败：" + (loopCursor.t0 && loopCursor.t0.message ? loopCursor.t0.message : loopCursor.t0));
        case 12:
        case "end":
          return loopCursor.stop();
      }
    }, resolveValue, null, [[3, 9]]);
  }))();
}