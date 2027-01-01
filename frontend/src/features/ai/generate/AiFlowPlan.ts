// any-boundary: extracted AI flow plan generation logic
import typeofValue from "@babel/runtime/helpers/esm/typeof";
import * as regeneratorRuntime from "regenerator-runtime/runtime";
import * as asyncToGenerator from "@babel/runtime/helpers/asyncToGenerator";
import * as flowApi from "@/api/services/FlowApi";
export function flowPromptField(this: any, componentValue?: any) {
      var componentInstanceOctonary = this,
        resultRecordSecondary: Record<string, any> = {};
      if (["name", "type", "label", "labelCn", "desc", "descCn", "required", "defaultValue", "rules", "ref", "hide", "multiple", "unique", "caseType", "widget", "group", "dependsOn", "strategy", "providerType", "validate", "placeholder", "rows", "tableColumn", "refCanvasEndpoints", "showWhenRef"].forEach(function(this: any, entryItemExpanded?: any) {
        componentValue && void 0 !== componentValue[entryItemExpanded] && null !== componentValue[entryItemExpanded] && (resultRecordSecondary[entryItemExpanded] = componentValue[entryItemExpanded]);
      }), componentValue && componentValue.component) {
        var componentValueSecondary = componentValue.component;
        resultRecordSecondary.component = {};
        ["type", "options", "multiple", "allowCreate", "filterable", "clearable"].forEach(function(this: any, entryItemExtended?: any) {
          void 0 !== componentValueSecondary[entryItemExtended] && null !== componentValueSecondary[entryItemExtended] && (resultRecordSecondary.component[entryItemExtended] = componentValueSecondary[entryItemExtended]);
        });
      }
      return componentValue && Array.isArray(componentValue.fields) && (resultRecordSecondary.fields = componentValue.fields.map(function(this: any, entryItemFallback?: any) {
        return componentInstanceOctonary.flowPromptField(entryItemFallback);
      })), resultRecordSecondary;
}
export function parseJsonResult(this: any, fieldValueOctonary?: any) {
      var normalizedTextSecondary = String(fieldValueOctonary || "").trim().replace(/^```(?:json)?\s*/i, "").replace(/\s*```$/, "").trim();
      try {
        return JSON.parse(normalizedTextSecondary);
      } catch (currentValueLocal: any) {
        var indexOfValueSecondary = normalizedTextSecondary.indexOf("{"),
          lastIndexOfValue = normalizedTextSecondary.lastIndexOf("}");
        if (indexOfValueSecondary >= 0 && lastIndexOfValue > indexOfValueSecondary) return JSON.parse(normalizedTextSecondary.slice(indexOfValueSecondary, lastIndexOfValue + 1));
        throw currentValueLocal;
      }
}
export function applyParsedFlow(this: any) {
      var currentValueMapped: any;
      try {
        currentValueMapped = this.parseJsonResult(this.rawResult);
      } catch (currentValueMerged: any) {
        return this.parsedFlow = null, this.flowWarnings = [], void (this.errorMsg = "AI 返回的流程不是有效 JSON：" + (currentValueMerged && currentValueMerged.message ? currentValueMerged.message : currentValueMerged));
      }
      var validateFlowDslValue = this.validateFlowDsl(currentValueMapped);
      this.parsedFlow = validateFlowDslValue.flow;
      this.flowWarnings = validateFlowDslValue.warnings;
      this.errorMsg = validateFlowDslValue.error || "";
      validateFlowDslValue.error && (this.parsedFlow = null);
}
export function validateFlowDsl(this: any, fieldValueNonary?: any) {
      var componentInstanceDenary = this,
        itemListOctonary: any[] = [],
        selectedValueCandidate = fieldValueNonary && "object" === typeofValue(fieldValueNonary) ? JSON.parse(JSON.stringify(fieldValueNonary)) : null;
      if (!selectedValueCandidate || !selectedValueCandidate.ruleChain || !selectedValueCandidate.metadata) return {
        flow: null,
        error: "流程必须包含 ruleChain 和 metadata",
        warnings: itemListOctonary
      };
      var metadataValue = selectedValueCandidate.metadata;
      Array.isArray(metadataValue.nodes) || (metadataValue.nodes = []);
      Array.isArray(metadataValue.endpoints) || (metadataValue.endpoints = []);
      Array.isArray(metadataValue.connections) || (metadataValue.connections = []);
      var derivedListQuaternary = metadataValue.nodes.concat(metadataValue.endpoints);
      if (!derivedListQuaternary.length) return {
        flow: null,
        error: "流程至少需要一个处理节点或入口端点",
        warnings: itemListOctonary
      };
      var itemListNonary: any[] = ["ism/deviceInput", "ism/realtimeAlarm", "ism/historyData", "ism/historyAlarm", "ism/deviceStatusInput", "ism/staleDetector"];
      if (!derivedListQuaternary.some(function(this: any, entryItemFiltered?: any) {
        return entryItemFiltered && ("ec" === entryItemFiltered.componentKind || itemListNonary.indexOf(entryItemFiltered.type) >= 0 || String(entryItemFiltered.type || "").indexOf("endpoint/") === 0);
      })) return {
        flow: null,
        error: "流程缺少入口节点，请描述设备数据、告警、状态、定时或外部请求触发方式",
        warnings: itemListOctonary
      };
      for (var currentValueNested: any, valueSet = new Set(), handleActionQuinary = function(this: any) {
          var numericValue10Value = derivedListQuaternary[numericValueDenary];
          if (!numericValue10Value || !String(numericValue10Value.id || "").trim()) return {
            v: {
              flow: null,
              error: "流程存在缺少 id 的节点",
              warnings: itemListOctonary
            }
          };
          if (valueSet.has(numericValue10Value.id)) return {
            v: {
              flow: null,
              error: "流程存在重复节点 id：" + numericValue10Value.id,
              warnings: itemListOctonary
            }
          };
          if (valueSet.add(numericValue10Value.id), !String(numericValue10Value.type || "").trim()) return {
            v: {
              flow: null,
              error: "节点 " + numericValue10Value.id + " 缺少 type",
              warnings: itemListOctonary
            }
          };
          numericValue10Value.name = numericValue10Value.name || numericValue10Value.id;
          numericValue10Value.debugMode = false !== numericValue10Value.debugMode;
          numericValue10Value.additionalInfo = Object.assign({}, numericValue10Value.additionalInfo || {});
          null != numericValue10Value.x && null == numericValue10Value.additionalInfo.layoutX && (numericValue10Value.additionalInfo.layoutX = Number(numericValue10Value.x) || 100);
          null != numericValue10Value.y && null == numericValue10Value.additionalInfo.layoutY && (numericValue10Value.additionalInfo.layoutY = Number(numericValue10Value.y) || 140);
          null == numericValue10Value.additionalInfo.layoutX && (numericValue10Value.additionalInfo.layoutX = 100 + numericValueDenary % 6 * 220);
          null == numericValue10Value.additionalInfo.layoutY && (numericValue10Value.additionalInfo.layoutY = 140 + 120 * Math.floor(numericValueDenary / 6));
          var selectedValueCaptured = numericValue10Value.configuration || {};
          ["deviceUuid", "dataUuid", "dataUuids"].some(function(this: any, entryItemGrouped?: any) {
            return componentInstanceDenary.isFlowPlaceholder(selectedValueCaptured[entryItemGrouped]);
          }) && itemListOctonary.push(numericValue10Value.name + " 含待替换设备或点位 UUID");
        }, numericValueDenary = 0; numericValueDenary < derivedListQuaternary.length; numericValueDenary += 1) if (currentValueNested = handleActionQuinary()) return currentValueNested.v;
      for (var numericValueAuxiliary = 0; numericValueAuxiliary < metadataValue.connections.length; numericValueAuxiliary += 1) {
        var numericValue11Value = metadataValue.connections[numericValueAuxiliary];
        if (!numericValue11Value || !valueSet.has(numericValue11Value.fromId) || !valueSet.has(numericValue11Value.toId)) return {
          flow: null,
          error: "连线引用了不存在的节点：" + (numericValue11Value && numericValue11Value.fromId) + " → " + (numericValue11Value && numericValue11Value.toId),
          warnings: itemListOctonary
        };
        numericValue11Value.type = numericValue11Value.type || "Success";
      }
      return metadataValue.endpoints.forEach(function(this: any, entryItemHandled?: any) {
        (entryItemHandled.routers || []).forEach(function(this: any, entryItemIncoming?: any) {
          var selectedValueCombined = entryItemIncoming && entryItemIncoming.to && (entryItemIncoming.to.path || entryItemIncoming.to.to);
          if (selectedValueCombined && String(selectedValueCombined).indexOf(":") >= 0) {
            var popValue = String(selectedValueCombined).split(":").pop();
            popValue && !valueSet.has(popValue) && itemListOctonary.push((entryItemHandled.name || entryItemHandled.id) + " 的路由目标不存在：" + popValue);
          }
        });
      }), selectedValueCandidate.ruleChain = {
        id: String(selectedValueCandidate.ruleChain.id || "ai-flow-" + Date.now()),
        name: String(selectedValueCandidate.ruleChain.name || this.prompt.slice(0, 30) || "AI 流程"),
        root: false !== selectedValueCandidate.ruleChain.root
      }, {
        flow: selectedValueCandidate,
        error: "",
        warnings: itemListOctonary
      };
}
export function isFlowPlaceholder(this: any, someValue?: any) {
      var componentInstanceAuxiliary = this;
      return Array.isArray(someValue) ? someValue.some(function(this: any, entryItemIndexed?: any) {
        return componentInstanceAuxiliary.isFlowPlaceholder(entryItemIndexed);
      }) : "string" == typeof someValue && (!someValue.trim() || /<[^>]+>|待替换|请替换|uuid/i.test(someValue));
}
export function applyFlow(this: any) {
      var componentInstanceAlternate = this;
      return asyncToGenerator.a(regeneratorRuntime.a().mark(function resolveValueAuxiliary(this: any) {
        var currentValueNormalized: any, currentValueOrdered: any, currentValueOutgoing: any, currentValuePending: any, currentValuePreferred: any, currentValuePrepared: any, currentValuePrimary: any;
        return regeneratorRuntime.a().wrap(function(this: any, iteratorStateSeptenary?: any) {
          for (;;) switch (iteratorStateSeptenary.prev = iteratorStateSeptenary.next) {
            case 0:
              if (componentInstanceAlternate.parsedFlow) {
                iteratorStateSeptenary.next = 3;
                break;
              }
              return componentInstanceAlternate.$message.error("没有可保存的有效流程"), iteratorStateSeptenary.abrupt("return");
            case 3:
              return componentInstanceAlternate.applyingFlow = true, iteratorStateSeptenary.prev = 4, currentValueNormalized = componentInstanceAlternate.parsedFlow.metadata || {}, currentValueOrdered = (currentValueNormalized.nodes || []).length + (currentValueNormalized.endpoints || []).length, iteratorStateSeptenary.next = 9, flowApi.flowSave({
                FlowUuid: "",
                Name: componentInstanceAlternate.parsedFlow.ruleChain.name || componentInstanceAlternate.prompt.slice(0, 30) || "AI 流程",
                Description: "AI 生成流程：" + currentValueOrdered + " 个节点，" + (currentValueNormalized.connections || []).length + " 条连线",
                Status: 0,
                Version: 0,
                DraftJSON: JSON.stringify(componentInstanceAlternate.parsedFlow)
              });
            case 9:
              if (currentValueOutgoing = iteratorStateSeptenary.sent, currentValuePending = currentValueOutgoing && currentValueOutgoing.data ? currentValueOutgoing.data : currentValueOutgoing, currentValuePreferred = currentValuePending && currentValuePending.data ? currentValuePending.data : currentValuePending, (currentValuePrepared = currentValuePreferred && (currentValuePreferred.FlowUuid || currentValuePreferred.flowUuid || currentValuePreferred.uuid)) && (!currentValuePending || void 0 === currentValuePending.code || currentValuePending.code === 0)) {
                iteratorStateSeptenary.next = 15;
                break;
              }
              throw new Error(currentValuePending && (currentValuePending.msg || currentValuePending.message) || "保存流程草稿失败");
            case 15:
              componentInstanceAlternate.$message.success("流程草稿已保存，正在打开设计器");
              componentInstanceAlternate.$router.push("/FlowDesigner/" + currentValuePrepared);
              iteratorStateSeptenary.next = 23;
              break;
            case 19:
              iteratorStateSeptenary.prev = 19;
              iteratorStateSeptenary.t0 = iteratorStateSeptenary.catch(4);
              currentValuePrimary = iteratorStateSeptenary.t0 && iteratorStateSeptenary.t0.response && iteratorStateSeptenary.t0.response.data;
              componentInstanceAlternate.$message.error(currentValuePrimary && (currentValuePrimary.msg || currentValuePrimary.message) || iteratorStateSeptenary.t0.message || "保存流程草稿失败");
            case 23:
              return iteratorStateSeptenary.prev = 23, componentInstanceAlternate.applyingFlow = false, iteratorStateSeptenary.finish(23);
            case 26:
            case "end":
              return iteratorStateSeptenary.stop();
          }
        }, resolveValueAuxiliary, null, [[4, 19, 23, 26]]);
      }))();
}
