import type { DynamicValue } from "@/types/dynamic";
import { typeOfValue } from "@/utils/common/collection";
import { getTaskRuntime } from "@/utils/common/task-runtime";
import { runTask } from "@/utils/common/task-runtime";
import * as flowApi from "@/api/services/FlowApi";
import { message as __message, confirm as __confirm, notification as __notification } from "@/utils/feedback";
export function flowPromptField(this: DynamicValue, componentValue?: DynamicValue) {
  var componentInstance = this,
    resultRecord = {};
  if (["name", "type", "label", "labelCn", "desc", "descCn", "required", "defaultValue", "rules", "ref", "hide", "multiple", "unique", "caseType", "widget", "group", "dependsOn", "strategy", "providerType", "validate", "placeholder", "rows", "tableColumn", "refCanvasEndpoints", "showWhenRef"].forEach(function (this: DynamicValue, entryItem) {
    componentValue && void 0 !== componentValue[entryItem] && null !== componentValue[entryItem] && (resultRecord[entryItem] = componentValue[entryItem]);
  }), componentValue && componentValue.component) {
    var componentValue2 = componentValue.component;
    resultRecord.component = {};
    ["type", "options", "multiple", "allowCreate", "filterable", "clearable"].forEach(function (this: DynamicValue, entryItem) {
      void 0 !== componentValue2[entryItem] && null !== componentValue2[entryItem] && (resultRecord.component[entryItem] = componentValue2[entryItem]);
    });
  }
  return componentValue && Array.isArray(componentValue.fields) && (resultRecord.fields = componentValue.fields.map(function (this: DynamicValue, entryItem) {
    return componentInstance.flowPromptField(entryItem);
  })), resultRecord;
}
export function parseJsonResult(this: DynamicValue, fieldValue) {
  var normalizedText = String(fieldValue || "").trim().replace(/^```(?:json)?\s*/i, "").replace(/\s*```$/, "").trim();
  try {
    return JSON.parse(normalizedText);
  } catch (fieldValue) {
    var indexOfValue = normalizedText.indexOf("{"),
      lastIndexOfValue = normalizedText.lastIndexOf("}");
    if (indexOfValue >= 0 && lastIndexOfValue > indexOfValue) return JSON.parse(normalizedText.slice(indexOfValue, lastIndexOfValue + 1));
    throw fieldValue;
  }
}
export function applyParsedFlow(this: DynamicValue) {
  var fieldValue;
  try {
    fieldValue = this.parseJsonResult(this.rawResult);
  } catch (fieldValue) {
    return this.parsedFlow = null, this.flowWarnings = [], void (this.errorMsg = "AI 返回的流程不是有效 JSON：" + (fieldValue && fieldValue.message ? fieldValue.message : fieldValue));
  }
  var validateFlowDslValue = this.validateFlowDsl(fieldValue);
  this.parsedFlow = validateFlowDslValue.flow;
  this.flowWarnings = validateFlowDslValue.warnings;
  this.errorMsg = validateFlowDslValue.error || "";
  validateFlowDslValue.error && (this.parsedFlow = null);
}
export function validateFlowDsl(this: DynamicValue, fieldValue) {
  var componentInstance = this,
    itemList = [],
    selectedValue = fieldValue && "object" === typeOfValue(fieldValue) ? JSON.parse(JSON.stringify(fieldValue)) : null;
  if (!selectedValue || !selectedValue.ruleChain || !selectedValue.metadata) return {
    flow: null,
    error: "流程必须包含 ruleChain 和 metadata",
    warnings: itemList
  };
  var metadataValue = selectedValue.metadata;
  Array.isArray(metadataValue.nodes) || (metadataValue.nodes = []);
  Array.isArray(metadataValue.endpoints) || (metadataValue.endpoints = []);
  Array.isArray(metadataValue.connections) || (metadataValue.connections = []);
  var derivedList = metadataValue.nodes.concat(metadataValue.endpoints);
  if (!derivedList.length) return {
    flow: null,
    error: "流程至少需要一个处理节点或入口端点",
    warnings: itemList
  };
  var itemList2 = ["fcxweb/deviceInput", "fcxweb/realtimeAlarm", "fcxweb/historyData", "fcxweb/historyAlarm", "fcxweb/deviceStatusInput", "fcxweb/staleDetector"];
  if (!derivedList.some(function (this: DynamicValue, entryItem) {
    return entryItem && ("ec" === entryItem.componentKind || itemList2.indexOf(entryItem.type) >= 0 || String(entryItem.type || "").indexOf("endpoint/") === 0);
  })) return {
    flow: null,
    error: "流程缺少入口节点，请描述设备数据、告警、状态、定时或外部请求触发方式",
    warnings: itemList
  };
  for (var fieldValue2, valueSet = new Set(), handleAction = function (this: DynamicValue) {
      var numericValue10Value = derivedList[numericValue];
      if (!numericValue10Value || !String(numericValue10Value.id || "").trim()) return {
        v: {
          flow: null,
          error: "流程存在缺少 id 的节点",
          warnings: itemList
        }
      };
      if (valueSet.has(numericValue10Value.id)) return {
        v: {
          flow: null,
          error: "流程存在重复节点 id：" + numericValue10Value.id,
          warnings: itemList
        }
      };
      if (valueSet.add(numericValue10Value.id), !String(numericValue10Value.type || "").trim()) return {
        v: {
          flow: null,
          error: "节点 " + numericValue10Value.id + " 缺少 type",
          warnings: itemList
        }
      };
      numericValue10Value.name = numericValue10Value.name || numericValue10Value.id;
      numericValue10Value.debugMode = false !== numericValue10Value.debugMode;
      numericValue10Value.additionalInfo = Object.assign({}, numericValue10Value.additionalInfo || {});
      null != numericValue10Value.x && null == numericValue10Value.additionalInfo.layoutX && (numericValue10Value.additionalInfo.layoutX = Number(numericValue10Value.x) || 100);
      null != numericValue10Value.y && null == numericValue10Value.additionalInfo.layoutY && (numericValue10Value.additionalInfo.layoutY = Number(numericValue10Value.y) || 140);
      null == numericValue10Value.additionalInfo.layoutX && (numericValue10Value.additionalInfo.layoutX = 100 + numericValue % 6 * 220);
      null == numericValue10Value.additionalInfo.layoutY && (numericValue10Value.additionalInfo.layoutY = 140 + 120 * Math.floor(numericValue / 6));
      var selectedValue = numericValue10Value.configuration || {};
      ["deviceUuid", "dataUuid", "dataUuids"].some(function (this: DynamicValue, entryItem) {
        return componentInstance.isFlowPlaceholder(selectedValue[entryItem]);
      }) && itemList.push(numericValue10Value.name + " 含待替换设备或点位 UUID");
    }, numericValue = 0; numericValue < derivedList.length; numericValue += 1) if (fieldValue2 = handleAction()) return fieldValue2.v;
  for (var numericValue2 = 0; numericValue2 < metadataValue.connections.length; numericValue2 += 1) {
    var numericValue11Value = metadataValue.connections[numericValue2];
    if (!numericValue11Value || !valueSet.has(numericValue11Value.fromId) || !valueSet.has(numericValue11Value.toId)) return {
      flow: null,
      error: "连线引用了不存在的节点：" + (numericValue11Value && numericValue11Value.fromId) + " → " + (numericValue11Value && numericValue11Value.toId),
      warnings: itemList
    };
    numericValue11Value.type = numericValue11Value.type || "Success";
  }
  return metadataValue.endpoints.forEach(function (this: DynamicValue, entryItem) {
    (entryItem.routers || []).forEach(function (this: DynamicValue, entryItem) {
      var selectedValue = entryItem && entryItem.to && (entryItem.to.path || entryItem.to.to);
      if (selectedValue && String(selectedValue).indexOf(":") >= 0) {
        var popValue = String(selectedValue).split(":").pop();
        popValue && !valueSet.has(popValue) && itemList.push((entryItem.name || entryItem.id) + " 的路由目标不存在：" + popValue);
      }
    });
  }), selectedValue.ruleChain = {
    id: String(selectedValue.ruleChain.id || "ai-flow-" + Date.now()),
    name: String(selectedValue.ruleChain.name || this.prompt.slice(0, 30) || "AI 流程"),
    root: false !== selectedValue.ruleChain.root
  }, {
    flow: selectedValue,
    error: "",
    warnings: itemList
  };
}
export function isFlowPlaceholder(this: DynamicValue, someValue?: DynamicValue) {
  var componentInstance = this;
  return Array.isArray(someValue) ? someValue.some(function (this: DynamicValue, entryItem) {
    return componentInstance.isFlowPlaceholder(entryItem);
  }) : "string" == typeof someValue && (!someValue.trim() || /<[^>]+>|待替换|请替换|uuid/i.test(someValue));
}
export function applyFlow(this: DynamicValue) {
  var componentInstance = this;
  return runTask(getTaskRuntime().mark(function resolveValue(this: DynamicValue) {
    var fieldValue, fieldValue2, fieldValue3, fieldValue4, fieldValue5, fieldValue6, fieldValue7;
    return getTaskRuntime().wrap(function (this: DynamicValue, loopCursor) {
      for (;;) switch (loopCursor.prev = loopCursor.next) {
        case 0:
          if (componentInstance.parsedFlow) {
            loopCursor.next = 3;
            break;
          }
          return __message.error("没有可保存的有效流程"), loopCursor.abrupt("return");
        case 3:
          return componentInstance.applyingFlow = true, loopCursor.prev = 4, fieldValue = componentInstance.parsedFlow.metadata || {}, fieldValue2 = (fieldValue.nodes || []).length + (fieldValue.endpoints || []).length, loopCursor.next = 9, flowApi.flowSave({
            FlowUuid: "",
            Name: componentInstance.parsedFlow.ruleChain.name || componentInstance.prompt.slice(0, 30) || "AI 流程",
            Description: "AI 生成流程：" + fieldValue2 + " 个节点，" + (fieldValue.connections || []).length + " 条连线",
            Status: 0,
            Version: 0,
            DraftJSON: JSON.stringify(componentInstance.parsedFlow)
          });
        case 9:
          if (fieldValue3 = loopCursor.sent, fieldValue4 = fieldValue3 && fieldValue3.data ? fieldValue3.data : fieldValue3, fieldValue5 = fieldValue4 && fieldValue4.data ? fieldValue4.data : fieldValue4, (fieldValue6 = fieldValue5 && (fieldValue5.FlowUuid || fieldValue5.flowUuid || fieldValue5.uuid)) && (!fieldValue4 || void 0 === fieldValue4.code || fieldValue4.code === 0)) {
            loopCursor.next = 15;
            break;
          }
          throw new Error(fieldValue4 && (fieldValue4.msg || fieldValue4.message) || "保存流程草稿失败");
        case 15:
          __message.success("流程草稿已保存，正在打开设计器");
          componentInstance.$router.push("/FlowDesigner/" + fieldValue6);
          loopCursor.next = 23;
          break;
        case 19:
          loopCursor.prev = 19;
          loopCursor.t0 = loopCursor.catch(4);
          fieldValue7 = loopCursor.t0 && loopCursor.t0.response && loopCursor.t0.response.data;
          __message.error(fieldValue7 && (fieldValue7.msg || fieldValue7.message) || loopCursor.t0.message || "保存流程草稿失败");
        case 23:
          return loopCursor.prev = 23, componentInstance.applyingFlow = false, loopCursor.finish(23);
        case 26:
        case "end":
          return loopCursor.stop();
      }
    }, resolveValue, null, [[4, 19, 23, 26]]);
  }))();
}