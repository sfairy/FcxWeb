/* eslint-disable */
// Extracted setup logic for frontend/src/views/ops/FlowManager.vue
import { ref as __ref, computed as __computed, watch as __watch, provide as __provide, onMounted as __onMounted, onActivated as __onActivated, onBeforeUnmount as __onBeforeUnmount, onUnmounted as __onUnmounted, onUpdated as __onUpdated, onDeactivated as __onDeactivated, nextTick as __nextTick } from "vue";
import { useRoute as __useRoute, useRouter as __useRouter, onBeforeRouteLeave as __onBeforeRouteLeave } from "vue-router";
import { useI18nLocale as __useI18nLocale } from "@/composables/useI18nLocale";
import { createPiniaCompat as __createPiniaCompat } from "@/composables/usePiniaCompat";
import { message as __message, confirm as __confirm, notification as __notification } from "@/utils/feedback";
import { eventBus as __eventBus } from "@/utils/event-bus";
import { createLegacyForm as __createLegacyForm } from "@/composables/useForm";
import { createIterator } from "@/utils/common/collection";
import { getTaskRuntime } from "@/utils/common/task-runtime";
import { runTask } from "@/utils/common/task-runtime";
import { mergeRecords } from "@/utils/common/collection";
import { toArray } from "@/utils/common/collection";
import { typeOfValue } from "@/utils/common/collection";
import * as flowApi from "@/api/services/FlowApi";
import * as monitorApi from "@/api/services/MonitorApi";
import * as alarmApi from "@/api/services/AlarmApi";
import * as endpointI18nMessages from "@/utils/modules/EndpointI18nMessages";
import * as endpointLabels from "@/utils/modules/EndpointLabels";
import FlowFieldEditor from "@/components/flow/FlowFieldEditor.vue";
import * as flowdebugplaybackMod from "@/features/ops/flow/FlowDebugPlayback";
import * as flowdevicepointpickerMod from "@/features/ops/flow/FlowDevicePointPicker";
import * as flowgraphMod from "@/features/ops/flow/FlowGraph";
import * as flowdslMod from "@/features/ops/flow/FlowDsl";
import { setProperty as __setProperty, deleteProperty as __deleteProperty } from "@/utils/common/collection";
import { getLocale as __getLocale } from "@/locales";

export 
type Value = ReturnType<typeof JSON.parse>;

export function componentLabel(this: Value, recordItem) {
  const __viewContext: Value = this;
    var getEndpointLabelValue = endpointLabels.getEndpointLabel(__getLocale(), recordItem.type);
    if (getEndpointLabelValue) return getEndpointLabelValue;
    if (recordItem.labelCn) return endpointI18nMessages.localizeEndpointText(__getLocale(), recordItem.labelCn, recordItem.label);
    var derivedList = "FlowManager.components.".concat(recordItem.type),
      $tValue = __viewContext.$t(derivedList);
    if ($tValue !== derivedList) return $tValue;
    var aiMcpClientRecord: Record<string, Value> = {
      "ai/mcpClient": "MCP Client",
      "ci/gitClone": "Git Clone",
      "ci/gitCommit": "Git Commit",
      "ci/gitCreateTag": "Git Create Tag",
      "ci/gitLog": "Git Log",
      "ci/gitPush": "Git Push",
      "ci/ps": "PowerShell",
      "x/modbus": "Modbus",
      "x/opcuaRead": "OPC UA Read",
      "x/opcuaWrite": "OPC UA Write",
      "x/serialControl": "Serial Control",
      "x/serialIn": "Serial Input",
      "x/serialOut": "Serial Output",
      "x/serialRequest": "Serial Request"
    };
    return aiMcpClientRecord[recordItem.type] ? aiMcpClientRecord[recordItem.type] : (String(recordItem.type || "").split("/").pop() || recordItem.label || recordItem.type || "").replace(/Node$/i, "").replace(/([a-z0-9])([A-Z])/g, "$1 $2").replace(/([A-Z])([A-Z][a-z])/g, "$1 $2").replace(/\bopcua\b/gi, "OPC UA").replace(/\bmcp\b/gi, "MCP").replace(/\bmqtt\b/gi, "MQTT").replace(/\bhttp\b/gi, "HTTP").replace(/\bgrpc\b/gi, "gRPC").replace(/\bapi\b/gi, "API").replace(/^./, function (leftItem) {
      return leftItem.toUpperCase();
    });
  
}

export function componentCategory(this: Value, recordItem) {
  const __viewContext: Value = this;
    if ("ec" === recordItem.componentKind) return "endpoint";
    var normalizedText = String(recordItem.type || "").toLowerCase(),
      normalizedText2 = String(recordItem.category || "").toLowerCase(),
      normalizedText3 = String(recordItem.sourceCategory || normalizedText2).toLowerCase();
    return normalizedText.indexOf("fcxweb/") === 0 ? "fcxweb" : normalizedText.indexOf("ai/") === 0 ? "ai" : normalizedText.indexOf("ci/") === 0 ? "ci" : normalizedText3.indexOf("iot/") >= 0 || normalizedText.indexOf("iot/") === 0 ? "iot" : normalizedText3.indexOf("stats/") === 0 ? "stats" : normalizedText3.indexOf("storage/") === 0 ? "storage" : normalizedText3.indexOf("file/") === 0 ? "file" : normalizedText3.indexOf("knowledge/") === 0 ? "knowledge" : ["filter", "transform", "action", "external", "endpoint", "fcxweb"].indexOf(normalizedText2) >= 0 ? normalizedText2 : "flow" === normalizedText2 || "common" === normalizedText2 ? "flow" : "filter" === normalizedText3 || /(^|\/)filter(\/|$)/.test(normalizedText3) ? "filter" : "transform" === normalizedText3 || /(^|\/)transform(\/|$)/.test(normalizedText3) ? "transform" : "flow" === normalizedText3 || "common" === normalizedText3 || /(^|\/)(flow|common)(\/|$)/.test(normalizedText3) ? "flow" : "action" === normalizedText3 || /(^|\/)action(\/|$)/.test(normalizedText3) || normalizedText.indexOf("ci/") === 0 ? "action" : "endpoint" === normalizedText3 || /(^|\/)endpoint(\/|$)/.test(normalizedText3) ? "endpoint" : "external" === normalizedText3 || /(^|\/)external(\/|$)/.test(normalizedText3) || normalizedText.indexOf("x/") === 0 || normalizedText.indexOf("ai/") === 0 ? "external" : "other";
  
}

export function componentSourceLabel(this: Value, recordItem) {
  const __viewContext: Value = this;
    return recordItem.type || recordItem.sourceCategory || "";
  
}

export function componentIcon(this: Value, recordItem) {
  const __viewContext: Value = this;
    var normalizedText = String(recordItem.type || "").toLowerCase();
    return normalizedText.indexOf("ci/") === 0 ? "code" : normalizedText.indexOf("modbus") >= 0 || normalizedText.indexOf("opcua") >= 0 ? "deployment-unit" : normalizedText.indexOf("serial") >= 0 ? "usb" : __viewContext.categoryIcon(__viewContext.componentCategory(recordItem));
  
}

export function fieldIsRequired(this: Value, requiredValue: Value) {
  const __viewContext: Value = this;
    return Boolean(requiredValue && (requiredValue.required || (requiredValue.rules || []).some(function (entryItemItem) {
      return entryItemItem && entryItemItem.required;
    })));
  
}

export function fieldRulesValid(this: Value, rulesValue: Value, fieldValueSource: Value) {
  const __viewContext: Value = this;
    return (rulesValue.rules || []).every(function (entryItem) {
      if (!entryItem || entryItem.required) return true;
      if ("number" === entryItem.type) return Number.isFinite(Number(fieldValueSource));
      if ("integer" === entryItem.type) return Number.isInteger(Number(fieldValueSource));
      if (entryItem.pattern) try {
        return new RegExp(entryItem.pattern).test(String(fieldValueSource));
      } catch (fieldValueResponse) {
        return true;
      }
      return true;
    });
  
}

export function validJson(this: Value, fieldValue) {
  const __viewContext: Value = this;
    if (fieldValue && "object" === typeOfValue(fieldValue)) return true;
    try {
      return JSON.parse(String(fieldValue)), true;
    } catch (fieldValueRequest) {
      return false;
    }
  
}

export function fieldValidationIssue(this: Value, fieldValueTarget: Value, fieldValue) {
  const __viewContext: Value = this;
    var fieldValueOption,
      selectedValueStep = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : fieldValueTarget,
      selectedValueFrame = fieldValue && "object" === typeOfValue(fieldValue) ? fieldValue : {},
      computedValue = createIterator(fieldValueTarget || []);
    try {
      for (computedValue.s(); !(fieldValueOption = computedValue.n()).done;) {
        var fieldValue2 = fieldValueOption.value;
        if (fieldValue2 && !fieldValue2.hide && __viewContext.isFieldVisibleForConfiguration(fieldValue2, selectedValueFrame, selectedValueStep)) {
          var memberValue = selectedValueFrame[fieldValue2.name],
            selectedValueTab = null == memberValue || "" === memberValue || Array.isArray(memberValue) && !memberValue.length;
          if (__viewContext.fieldIsRequired(fieldValue2) && selectedValueTab) return {
            kind: "required",
            field: fieldValue2
          };
          if (!selectedValueTab && !__viewContext.fieldRulesValid(fieldValue2, memberValue)) return {
            kind: "invalid",
            field: fieldValue2
          };
          if (!selectedValueTab) {
            var selectedValueEntry = fieldValue2.component && fieldValue2.component.type,
              selectedValueRecord = Array.isArray(fieldValue2.fields) ? fieldValue2.fields : [];
            if (selectedValueRecord.length && memberValue && "object" === typeOfValue(memberValue) && !Array.isArray(memberValue)) {
              var fieldValidationIssueValue = __viewContext.fieldValidationIssue(selectedValueRecord, memberValue, selectedValueStep);
              if (fieldValidationIssueValue) return fieldValidationIssueValue;
            }
            var selectedValueValue = "switchNode" === selectedValueEntry ? [{
              name: "case",
              label: "Case",
              labelCn: "条件",
              required: true
            }, {
              name: "then",
              label: "Relation",
              labelCn: "输出关系",
              required: true
            }] : "table" === selectedValueEntry ? Array.isArray(fieldValue2.component.options) && fieldValue2.component.options.length ? fieldValue2.component.options : selectedValueRecord : [];
            if (selectedValueValue.length && Array.isArray(memberValue)) {
              var fieldValueState,
                computedValue2 = createIterator(memberValue);
              try {
                for (computedValue2.s(); !(fieldValueState = computedValue2.n()).done;) {
                  var fieldValue3 = fieldValueState.value,
                    fieldValidationIssueValue2 = __viewContext.fieldValidationIssue(selectedValueValue, fieldValue3 || {}, selectedValueStep);
                  if (fieldValidationIssueValue2) return fieldValidationIssueValue2;
                }
              } catch (fieldValue) {
                computedValue2.e(fieldValue);
              } finally {
                computedValue2.f();
              }
            }
          }
        }
      }
    } catch (fieldValueHandle) {
      computedValue.e(fieldValueHandle);
    } finally {
      computedValue.f();
    }
    return null;
  
}

export function toolValidationIssue(this: Value, fieldsValue, fieldValue) {
  const __viewContext: Value = this;
    var componentInstanceTarget = __viewContext,
      findValue = (fieldsValue.fields || []).find(function (entryItemContext) {
        return entryItemContext && entryItemContext.component && ["tools", "subAgents"].includes(entryItemContext.component.type);
      }),
      selectedValueResult = findValue && fieldValue && fieldValue[findValue.name];
    if (!findValue || !Array.isArray(selectedValueResult)) return null;
    var fieldValueBuffer,
      computedValue = createIterator(selectedValueResult);
    try {
      var fieldValueList,
        handleAction = function () {
          var fieldValueEntry = fieldValueBuffer.value;
          if (!fieldValueEntry || !String(fieldValueEntry.name || "").trim()) return {
            v: {
              kind: "required",
              field: findValue
            }
          };
          if ("rulechain" === fieldValueEntry.type && !fieldValueEntry.targetId) return {
            v: {
              kind: "required",
              field: findValue
            }
          };
          if ("builtin" !== fieldValueEntry.type && fieldValueEntry.parameters) try {
            JSON.parse(fieldValueEntry.parameters);
          } catch (fieldValueMap) {
            return {
              v: {
                kind: "invalid",
                field: findValue
              }
            };
          }
          if ("builtin" === fieldValueEntry.type) {
            var findValue = (fieldsValue.toolOptions || []).find(function (entryItemReference) {
                return String(entryItemReference.type || entryItemReference.name || "") === String(fieldValueEntry.name);
              }),
              selectedValueItem = findValue && componentInstanceTarget.fieldValidationIssue(findValue.fields || [], fieldValueEntry.config || {}, findValue.fields || []);
            if (selectedValueItem) return {
              v: selectedValueItem
            };
          }
        };
      for (computedValue.s(); !(fieldValueBuffer = computedValue.n()).done;) if (fieldValueList = handleAction()) return fieldValueList.v;
    } catch (fieldValueGroup) {
      computedValue.e(fieldValueGroup);
    } finally {
      computedValue.f();
    }
    return null;
  
}

export function isFieldVisible(this: Value, fieldValueRecord) {
  const __viewContext: Value = this;
    return __viewContext.isFieldVisibleForConfiguration(fieldValueRecord, __viewContext.nodeForm.configuration || {});
  
}

export function isFieldVisibleForConfiguration(this: Value, showWhenRefValue: Value, fieldValueValue) {
  const __viewContext: Value = this;
    var findValue = ((arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : __viewContext.nodeForm.fields || []) || []).find(function (entryItemSummary) {
        return entryItemSummary && "primary" === entryItemSummary.ref;
      }),
      selectedValue = findValue && (fieldValueValue || {})[findValue.name],
      booleanValue = Boolean(findValue && selectedValue && String(selectedValue).startsWith("ref://"));
    if (showWhenRefValue && showWhenRefValue.showWhenRef && !booleanValue) return false;
    if (booleanValue && showWhenRefValue && ["primary", "shared"].includes(showWhenRefValue.ref)) return false;
    var selectedValueContext = showWhenRefValue && showWhenRefValue.dependsOn;
    if (!selectedValueContext) return true;
    var memberValue = (fieldValueValue || {})[selectedValueContext.field];
    return !(selectedValueContext.notEmpty && (null == memberValue || "" === memberValue || Array.isArray(memberValue) && !memberValue.length)) && !(selectedValueContext.empty && null != memberValue && "" !== memberValue && (!Array.isArray(memberValue) || memberValue.length)) && (!Object.prototype.hasOwnProperty.call(selectedValueContext, "eq") || memberValue === selectedValueContext.eq) && (!Object.prototype.hasOwnProperty.call(selectedValueContext, "ne") || memberValue !== selectedValueContext.ne);
  
}

export function isPrimaryRefField(this: Value, recordItem) {
  const __viewContext: Value = this;
    return Boolean(recordItem && __viewContext.nodePrimaryRefField && recordItem.name === __viewContext.nodePrimaryRefField.name);
  
}

export function fieldText(this: Value, recordItem, fieldValueResult) {
  const __viewContext: Value = this;
    var selectedValueReference = "label" === fieldValueResult ? recordItem.labelCn : recordItem.descCn;
    if (selectedValueReference) {
      var selectedValueSummary = ("label" === fieldValueResult ? recordItem.label : recordItem.desc) || endpointI18nMessages.localizeEndpointMessage("US", __viewContext.nodeForm.type, recordItem, fieldValueResult);
      return endpointI18nMessages.localizeEndpointText(__getLocale(), selectedValueReference, selectedValueSummary);
    }
    var localizeEndpointMessageValue = endpointI18nMessages.localizeEndpointMessage(__getLocale(), __viewContext.nodeForm.type, recordItem, fieldValueResult);
    if (localizeEndpointMessageValue) return localizeEndpointMessageValue;
    var derivedList = "FlowManager.componentFields.".concat(String(__viewContext.nodeForm.type || "").replace(/\//g, "_"), ".").concat(recordItem.name, ".").concat(fieldValueResult),
      $tValue = __viewContext.$t(derivedList);
    if ($tValue !== derivedList) return $tValue;
    var selectedValueDetail = "label" === fieldValueResult ? recordItem.label || recordItem.name : recordItem.desc || "",
      normalizedText = String(selectedValueDetail).replace(/<[^>]+>/g, "").trim();
    return "HK" === __getLocale() ? endpointI18nMessages.localizeEndpointText("HK", normalizedText, normalizedText) : normalizedText;
  
}

export function fieldNodeOptions(this: Value, refCanvasEndpointsValue: Value) {
  const __viewContext: Value = this;
    var componentInstance = __viewContext,
      flowNodeOptionsValue = __viewContext.flowNodeOptions,
      derivedList = flowNodeOptionsValue.filter(function (entryItemDetail) {
        var selectedValueResponse = componentInstance.graph && componentInstance.graph.getCellById(entryItemDetail.value);
        return selectedValueResponse && "ec" === (selectedValueResponse.getData() || {}).componentKind;
      }),
      selectedValuePayload = refCanvasEndpointsValue && refCanvasEndpointsValue.refCanvasEndpoints;
    if (refCanvasEndpointsValue && "primary" === refCanvasEndpointsValue.ref) {
      if (Array.isArray(refCanvasEndpointsValue.component && refCanvasEndpointsValue.component.options) && refCanvasEndpointsValue.component.options.length) return refCanvasEndpointsValue.component.options;
      if (!Array.isArray(selectedValuePayload) || !selectedValuePayload.length || !__viewContext.graph) return [];
    } else {
      if (!Array.isArray(selectedValuePayload) || !selectedValuePayload.length || !__viewContext.graph) return flowNodeOptionsValue;
    }
    var valueSet = new Set(selectedValuePayload);
    return derivedList.filter(function (entryItemPayload) {
      var getCellByIdValue = componentInstance.graph.getCellById(entryItemPayload.value);
      return getCellByIdValue && valueSet.has((getCellByIdValue.getData() || {}).type);
    });
  
}

export function fieldOptionText(this: Value, recordItem, recordItem2) {
  const __viewContext: Value = this;
    var selectedValueRequest = recordItem && null != recordItem.value ? String(recordItem.value) : "",
      selectedValueOption = recordItem && null != recordItem.label ? String(recordItem.label) : selectedValueRequest,
      modeRecord: Record<string, Value> = {
        mode: {
          sliding: ["滑动窗口", "Sliding"],
          tumbling: ["滚动窗口", "Tumbling"]
        },
        action: {
          clear: ["清除告警", "Clear"],
          shield: ["屏蔽告警", "Shield"],
          unshield: ["取消屏蔽", "Unshield"]
        }
      },
      selectedValueState = recordItem2 && modeRecord[recordItem2.name] && modeRecord[recordItem2.name][selectedValueRequest];
    if (selectedValueState) return endpointI18nMessages.localizeEndpointText(__getLocale(), selectedValueState[0], selectedValueState[1]);
    if ("US" === __getLocale() && /[\u3400-\u9fff]/.test(selectedValueOption)) {
      var modeRecord2 = {
        mode: {
          0: "Synchronous (ignore result)",
          1: "Synchronous (merge result)",
          2: "Synchronous (replace result)",
          3: "Asynchronous (ignore result)"
        },
        packetMode: {
          line: "Line",
          fixed: "Fixed length",
          delimiter: "Custom delimiter",
          length_prefix_le: "Little-endian length prefix",
          length_prefix_be: "Big-endian length prefix"
        },
        encode: {
          none: "None",
          hex: "Hex",
          base64: "Base64"
        },
        protocol: {
          tcp: "TCP",
          udp: "UDP"
        },
        outputMode: {
          metadata: "Metadata",
          msg: "Message"
        }
      };
      return recordItem2 && modeRecord2[recordItem2.name] && modeRecord2[recordItem2.name][selectedValueRequest] || ({
        chain: "Rule chain",
        global: "Global",
        user: "User",
        assistant: "Assistant",
        Success: "Success",
        Failure: "Failure",
        Stream: "Stream",
        True: "True",
        False: "False",
        GET: "GET",
        POST: "POST",
        PUT: "PUT",
        DELETE: "DELETE",
        PATCH: "PATCH"
      } as Record<string, Value>)[selectedValueRequest] || selectedValueRequest || selectedValueOption;
    }
    return "HK" === __getLocale() ? endpointI18nMessages.localizeEndpointText("HK", selectedValueOption, selectedValueOption) : selectedValueOption;
  
}

export function relationText(this: Value, fieldValueItem) {
  const __viewContext: Value = this;
    var selectedValue = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : "",
      selectedValueHandle = selectedValue ? __viewContext.graph && __viewContext.graph.getCellById(selectedValue) : __viewContext.selectedEdge && __viewContext.graph && __viewContext.graph.getCellById(__viewContext.selectedEdge.getSourceCellId()),
      selectedValueBuffer = selectedValueHandle && (selectedValueHandle.getData() || {});
    if (selectedValueBuffer && "ec" === selectedValueBuffer.componentKind) {
      var findValue = (selectedValueBuffer.routers || []).find(function (entryItemResponse) {
        return entryItemResponse && entryItemResponse.id === fieldValueItem;
      });
      return __viewContext.endpointRouterLabel(findValue, selectedValueBuffer.type);
    }
    var selectedValueList = selectedValueBuffer && selectedValueBuffer.relationTypeLabels,
      selectedValueMap = selectedValueList && selectedValueList[fieldValueItem] ? selectedValueList[fieldValueItem] : ({
        Success: "成功",
        Pending: "等待",
        Failure: "失败",
        Default: "默认",
        Filtered: "过滤",
        True: "真",
        False: "假",
        PartialFailure: "部分失败",
        Changed: "已变化",
        Unchanged: "未变化",
        Ready: "就绪",
        Confirmed: "已确认",
        Timeout: "超时",
        Online: "在线",
        Offline: "离线",
        Inactive: "未激活",
        Disabled: "已禁用",
        Stale: "数据超时",
        Recovered: "已恢复",
        Good: "质量正常",
        Bad: "质量异常",
        Uncertain: "质量不确定",
        NotFound: "未找到",
        Empty: "无数据",
        window_event: "窗口事件",
        stream_event: "流事件"
      } as Record<string, Value>)[fieldValueItem] || fieldValueItem;
    return endpointI18nMessages.localizeEndpointText(__getLocale(), selectedValueMap, fieldValueItem);
  
}

export function setNodeField(this: Value, fieldValue, fieldValueContext) {
  const __viewContext: Value = this;
    if (__setProperty(__viewContext.nodeForm.configuration, fieldValue, fieldValueContext), "provider" === fieldValue && fieldValueContext && "custom" !== fieldValueContext) {
      var findValue = (("ai/localIntent" === __viewContext.nodeForm.type ? __viewContext.nodeForm.aiEmbeddingProviders : __viewContext.nodeForm.aiProviders) || []).find(function (entryItemRequest) {
        return entryItemRequest.id === fieldValueContext;
      });
      if (findValue) {
        findValue.url && __setProperty(__viewContext.nodeForm.configuration, "url", findValue.url);
        var derivedList = (Array.isArray(findValue.models) ? findValue.models : []).map(function (entryItemOption) {
          return entryItemOption && null != entryItemOption.value ? entryItemOption.value : entryItemOption;
        }).filter(Boolean);
        findValue.defaultModel ? __setProperty(__viewContext.nodeForm.configuration, "model", findValue.defaultModel) : derivedList.includes(__viewContext.nodeForm.configuration.model) || __setProperty(__viewContext.nodeForm.configuration, "model", derivedList[0] || "");
      }
    }
    "provider" === fieldValue && __viewContext.syncProviderModelOptions(fieldValueContext);
    __viewContext.applyNodeForm();
  
}

export function setNodeRefMode(this: Value, fieldValueReference) {
  const __viewContext: Value = this;
    var nodePrimaryRefFieldValue = __viewContext.nodePrimaryRefField;
    nodePrimaryRefFieldValue && "custom" === fieldValueReference && (__setProperty(__viewContext.nodeForm.configuration, nodePrimaryRefFieldValue.name, ""), __viewContext.applyNodeForm());
  
}

export function setSharedRef(this: Value, fieldValueSummary) {
  const __viewContext: Value = this;
    var nodePrimaryRefFieldValue = __viewContext.nodePrimaryRefField;
    nodePrimaryRefFieldValue && (__setProperty(__viewContext.nodeForm.configuration, nodePrimaryRefFieldValue.name, fieldValueSummary ? "ref://".concat(fieldValueSummary) : ""), __viewContext.applyNodeForm());
  
}

export function syncProviderModelOptions(this: Value, fieldValueDetail) {
  const __viewContext: Value = this;
    if (fieldValueDetail && "custom" !== fieldValueDetail) {
      var findValue = (("ai/localIntent" === __viewContext.nodeForm.type ? __viewContext.nodeForm.aiEmbeddingProviders : __viewContext.nodeForm.aiProviders) || []).find(function (entryItemState) {
          return entryItemState.id === fieldValueDetail;
        }),
        findIndexValue = (__viewContext.nodeForm.fields || []).findIndex(function (entryItem) {
          return "model" === entryItem.name;
        });
      if (findValue && !(findIndexValue < 0)) {
        var findIndexValue2Value = __viewContext.nodeForm.fields[findIndexValue];
        __setProperty(__viewContext.nodeForm.fields, findIndexValue, mergeRecords(mergeRecords({}, findIndexValue2Value), {}, {
          component: mergeRecords(mergeRecords({}, findIndexValue2Value.component || {}), {}, {
            type: "select",
            options: findValue.models || []
          })
        }));
      }
    }
  
}

export function setEndpointRouterField(this: Value, fieldValuePayload, fieldValueResponse) {
  const __viewContext: Value = this;
    var selectedValueGroup = Array.isArray(__viewContext.nodeForm.routers) ? JSON.parse(JSON.stringify(__viewContext.nodeForm.routers)) : [],
      selectedValueNode = selectedValueGroup[0] || {
        id: "".concat(__viewContext.selectedNode && __viewContext.selectedNode.id, "-router"),
        params: [],
        from: {
          path: "",
          configuration: {},
          processors: []
        },
        to: {
          path: "",
          configuration: {},
          processors: []
        }
      };
    "path" === fieldValuePayload ? (selectedValueNode.from = selectedValueNode.from || {
      configuration: {},
      processors: []
    }, selectedValueNode.from.path = fieldValueResponse) : selectedValueNode[fieldValuePayload] = fieldValueResponse;
    selectedValueGroup[0] = selectedValueNode;
    __setProperty(__viewContext.nodeForm, "routers", selectedValueGroup);
    __viewContext.applyNodeForm();
  
}

export function setEndpointRouteProperty(this: Value, fieldValueRequest, fieldValueOption) {
  const __viewContext: Value = this;
    var selectedValueField = Array.isArray(__viewContext.nodeForm.routers) ? JSON.parse(JSON.stringify(__viewContext.nodeForm.routers)) : [],
      selectedValueFlag = selectedValueField[0] || {
        id: "".concat(__viewContext.selectedNode && __viewContext.selectedNode.id, "-router"),
        params: [],
        from: {
          path: "",
          configuration: {},
          processors: []
        },
        to: {
          path: "",
          configuration: {},
          processors: []
        }
      };
    selectedValueFlag.params = Array.isArray(selectedValueFlag.params) ? selectedValueFlag.params : [];
    selectedValueFlag.from = selectedValueFlag.from || {
      path: "",
      configuration: {},
      processors: []
    };
    selectedValueFlag.to = selectedValueFlag.to || {
      path: "",
      configuration: {},
      processors: []
    };
    selectedValueFlag.from.configuration = selectedValueFlag.from.configuration || {};
    selectedValueFlag.to.configuration = selectedValueFlag.to.configuration || {};
    "method" === fieldValueRequest ? selectedValueFlag.params[0] = fieldValueOption : "fromProcessors" === fieldValueRequest ? selectedValueFlag.from.processors = Array.isArray(fieldValueOption) ? fieldValueOption : [] : "toProcessors" === fieldValueRequest ? selectedValueFlag.to.processors = Array.isArray(fieldValueOption) ? fieldValueOption : [] : "wait" === fieldValueRequest ? selectedValueFlag.to.wait = Boolean(fieldValueOption) : "scheduleMessage" === fieldValueRequest ? selectedValueFlag.params[0] = fieldValueOption : "scheduleType" === fieldValueRequest ? selectedValueFlag.params[1] = fieldValueOption : "mcpDescription" === fieldValueRequest ? selectedValueFlag.params[0] = fieldValueOption : "mcpInputSchema" === fieldValueRequest && (selectedValueFlag.params[1] = fieldValueOption);
    selectedValueField[0] = selectedValueFlag;
    __setProperty(__viewContext.nodeForm, "routers", selectedValueField);
    __viewContext.applyNodeForm();
  
}

export function endpointProcessorOptions(this: Value, fieldValueState) {
  const __viewContext: Value = this;
    var selectedValueMessage = __viewContext.nodeForm.routerForm && __viewContext.nodeForm.routerForm.options && __viewContext.nodeForm.routerForm.options[fieldValueState];
    return Array.isArray(selectedValueMessage) ? selectedValueMessage : [];
  
}

export function endpointRouterShowProcessors(this: Value, fieldValue) {
  const __viewContext: Value = this;
    if (!__viewContext.nodeForm.routerForm) return false;
    var selectedValueTask = __viewContext.nodeForm.routerForm["from" === fieldValue ? "from" : "to"] && __viewContext.nodeForm.routerForm["from" === fieldValue ? "from" : "to"].processors;
    return !selectedValueTask || true !== selectedValueTask.hide;
  
}

export function blankEndpointRouter(this: Value) {
  const __viewContext: Value = this;
    var typeValue = __viewContext.nodeForm.type,
      selectedValueStep = "endpoint/http" === typeValue ? ["POST"] : "endpoint/schedule" === typeValue ? ["", ""] : [],
      requestRecord: Record<string, Value> = {
        id: "router-".concat(__viewContext.selectedNode && __viewContext.selectedNode.id, "-").concat(Date.now()),
        params: selectedValueStep,
        from: {
          path: "",
          desc: "",
          inputSchema: "",
          configuration: {},
          processors: []
        },
        to: {
          path: "",
          configuration: {},
          processors: [],
          wait: false
        }
      };
    return __viewContext.nodeForm.routerForm && __viewContext.nodeForm.routerForm.hide && (requestRecord.from.path = "*"), requestRecord;
  
}

export function addEndpointRouter(this: Value) {
  const __viewContext: Value = this;
    __viewContext.endpointRouterForm = __viewContext.blankEndpointRouter();
    __viewContext.endpointRouterEditing = false;
    __viewContext.endpointRouterIndex = -1;
    __viewContext.endpointRouterVisible = true;
  
}

export function editEndpointRouter(this: Value, recordItem) {
  const __viewContext: Value = this;
    if (__viewContext.endpointRouterForm = JSON.parse(JSON.stringify(recordItem || __viewContext.blankEndpointRouter())), __viewContext.endpointRouterForm.params = Array.isArray(__viewContext.endpointRouterForm.params) ? __viewContext.endpointRouterForm.params : [], "endpoint/mcpServer" === __viewContext.nodeForm.type) {
      var selectedValueFrame = __viewContext.endpointRouterForm.from || {},
        selectedValueTab = selectedValueFrame.configuration || {};
      __viewContext.endpointRouterForm.params = [__viewContext.endpointRouterForm.params[0] || selectedValueFrame.desc || selectedValueTab.description || "", __viewContext.endpointRouterForm.params[1] || selectedValueFrame.inputSchema || ""];
      delete selectedValueFrame.desc;
      delete selectedValueFrame.inputSchema;
      __viewContext.endpointRouterForm.from = selectedValueFrame;
    }
    __viewContext.endpointRouterForm.from = mergeRecords(mergeRecords({}, __viewContext.endpointRouterForm.from || {}), {}, {
      processors: Array.isArray(__viewContext.endpointRouterForm.from && __viewContext.endpointRouterForm.from.processors) ? __viewContext.endpointRouterForm.from.processors : []
    });
    __viewContext.endpointRouterForm.to = mergeRecords(mergeRecords({}, __viewContext.endpointRouterForm.to || {}), {}, {
      processors: Array.isArray(__viewContext.endpointRouterForm.to && __viewContext.endpointRouterForm.to.processors) ? __viewContext.endpointRouterForm.to.processors : []
    });
    __viewContext.endpointRouterIndex = (__viewContext.nodeForm.routers || []).findIndex(function (entryItemHandle) {
      return entryItemHandle && entryItemHandle.id === recordItem.id;
    });
    __viewContext.endpointRouterEditing = true;
    __viewContext.endpointRouterVisible = true;
  
}

export function removeEndpointRouter(this: Value, recordItem) {
  const __viewContext: Value = this;
    var componentInstance = __viewContext;
    recordItem && __viewContext.selectedNode && __viewContext.graph && __viewContext.graph.getEdges().filter(function (entryItemBuffer) {
      return entryItemBuffer.getSourceCellId() === componentInstance.selectedNode.id && (entryItemBuffer.getData() || {}).routerId === recordItem.id;
    }).forEach(function (entryItemList) {
      return componentInstance.graph.removeEdge(entryItemList);
    });
    var derivedList = (__viewContext.nodeForm.routers || []).filter(function (entryItemMap) {
      return !recordItem || entryItemMap.id !== recordItem.id;
    });
    __setProperty(__viewContext.nodeForm, "routers", derivedList);
    __viewContext.applyNodeForm();
    __viewContext.endpointRouterIndex >= derivedList.length && (__viewContext.endpointRouterIndex = -1);
  
}

export function saveEndpointRouter(this: Value) {
  const __viewContext: Value = this;
    var parsedData = JSON.parse(JSON.stringify(__viewContext.endpointRouterForm || __viewContext.blankEndpointRouter()));
    if (parsedData.from = parsedData.from || {
      path: "",
      configuration: {},
      processors: []
    }, parsedData.to = parsedData.to || {
      path: "",
      configuration: {},
      processors: []
    }, parsedData.params = Array.isArray(parsedData.params) ? parsedData.params : [], delete parsedData.from.desc, delete parsedData.from.inputSchema, parsedData.id || (parsedData.id = "router-".concat(__viewContext.selectedNode && __viewContext.selectedNode.id, "-").concat(Date.now())), !(parsedData.from.path || __viewContext.nodeForm.routerForm && __viewContext.nodeForm.routerForm.hide)) return __message.error(__viewContext.$t("FlowManager.requiredField", {
      node: __viewContext.nodeForm.name,
      field: __viewContext.endpointRoutePathLabel
    }));
    if (["endpoint/schedule", "endpoint/mcpServer"].includes(__viewContext.nodeForm.type) && parsedData.params.length < 2 && (parsedData.params = ([] as Value[]).concat(toArray(parsedData.params), toArray(Array(2 - parsedData.params.length).fill("")))), "endpoint/mcpServer" === __viewContext.nodeForm.type && !String(parsedData.params[0] || "").trim()) return __message.error(__viewContext.$t("FlowManager.requiredField", {
      node: __viewContext.nodeForm.name,
      field: __viewContext.$t("FlowManager.endpointMcpDescription")
    }));
    "endpoint/http" !== __viewContext.nodeForm.type || parsedData.params.length || (parsedData.params = ["POST"]);
    var derivedList = (__viewContext.nodeForm.routers || []).map(function (entryItemGroup) {
      return JSON.parse(JSON.stringify(entryItemGroup));
    });
    if (__viewContext.endpointRouterEditing && __viewContext.endpointRouterIndex >= 0 ? derivedList.splice(__viewContext.endpointRouterIndex, 1, parsedData) : derivedList.push(parsedData), "endpoint/mcpServer" === __viewContext.nodeForm.type) {
      var derivedList2 = derivedList.map(function (entryItemNode) {
        return entryItemNode && entryItemNode.from && entryItemNode.from.path;
      }).filter(Boolean);
      if (new Set(derivedList2).size !== derivedList2.length) return __message.error(__viewContext.$t("FlowManager.duplicateRoute"));
    }
    __setProperty(__viewContext.nodeForm, "routers", derivedList);
    __viewContext.applyNodeForm();
    __viewContext.endpointRouterVisible = false;
  
}

export function validateRequiredFields(this: Value) {
  const __viewContext: Value = this;
    var fieldValueNode,
      componentInstance = __viewContext,
      selectedValueEntry = __viewContext.graph ? __viewContext.graph.getNodes() : [],
      computedValue = createIterator(selectedValueEntry);
    try {
      var fieldValueField,
        handleAction = function () {
          var fieldValueHandle = fieldValueNode.value,
            selectedValueRecord = fieldValueHandle.getData() || {},
            selectedValueValue = selectedValueRecord.configuration || {},
            isMultiDataPointTypeValue = componentInstance.isMultiDataPointType(selectedValueRecord.type),
            computedValue = "fcxweb/deviceStatusInput" === selectedValueRecord.type;
          if ((isMultiDataPointTypeValue || ["fcxweb/deviceOutput", "fcxweb/writeAndConfirm", "fcxweb/derivedDataOutput", "fcxweb/alarmAction"].includes(selectedValueRecord.type)) && (!selectedValueValue.deviceUuid || (isMultiDataPointTypeValue ? !(Array.isArray(selectedValueValue.dataUuids) && selectedValueValue.dataUuids.length) : !selectedValueValue.dataUuid)) || computedValue && !selectedValueValue.deviceUuid) return componentInstance.selectNode(fieldValueHandle), __message.error(componentInstance.$t(computedValue ? "FlowManager.nodeDeviceRequired" : "FlowManager.nodeDataPointRequired", {
            node: selectedValueRecord.name || selectedValueRecord.type
          })), __nextTick(function () {
            return componentInstance.openDevicePointSelector();
          }), {
            v: false
          };
          if ("ec" === selectedValueRecord.componentKind && selectedValueRecord.routerForm && !selectedValueRecord.routerForm.hide) {
            var selectedValueResult = Array.isArray(selectedValueRecord.routers) ? selectedValueRecord.routers : [],
              selectedValueItem = selectedValueRecord.routerForm.from && selectedValueRecord.routerForm.from.path,
              paramsValue = selectedValueRecord.routerForm.params,
              selectedValue = selectedValueRecord.routerForm.from && selectedValueRecord.routerForm.from.desc,
              selectedValueContext = selectedValueRecord.routerForm.from && selectedValueRecord.routerForm.from.inputSchema,
              selectedValueReference = selectedValueResult.length ? null : selectedValueItem || paramsValue || {
                name: "path",
                label: "Path",
                required: true
              };
            if (selectedValueResult.some(function (entryItemField) {
              var selectedValueDetail = entryItemField && entryItemField.from && entryItemField.from.path;
              return selectedValueItem && componentInstance.fieldIsRequired(selectedValueItem) && !selectedValueDetail ? (selectedValueReference = selectedValueItem, true) : !paramsValue || !componentInstance.fieldIsRequired(paramsValue) || "endpoint/schedule" !== selectedValueRecord.type || Array.isArray(entryItemField && entryItemField.params) && entryItemField.params[0] ? !(!selectedValue || !componentInstance.fieldIsRequired(selectedValue) || "endpoint/mcpServer" !== selectedValueRecord.type || entryItemField && String(Array.isArray(entryItemField.params) && entryItemField.params[0] || entryItemField.from && entryItemField.from.desc || "").trim()) && (selectedValueReference = mergeRecords(mergeRecords({}, selectedValue), {}, {
                name: "desc"
              }), true) : (selectedValueReference = paramsValue, true);
            }), selectedValueReference) return componentInstance.selectNode(fieldValueHandle), __message.error(componentInstance.$t("FlowManager.requiredField", {
              node: selectedValueRecord.name || selectedValueRecord.type,
              field: componentInstance.fieldText(selectedValueReference, "label")
            })), {
              v: false
            };
            if ("endpoint/mcpServer" === selectedValueRecord.type && selectedValueContext) {
              if (selectedValueResult.find(function (entryItemFlag) {
                return entryItemFlag && (Array.isArray(entryItemFlag.params) && entryItemFlag.params[1] || entryItemFlag.from && entryItemFlag.from.inputSchema) && !componentInstance.validJson(Array.isArray(entryItemFlag.params) && entryItemFlag.params[1] || entryItemFlag.from && entryItemFlag.from.inputSchema);
              })) return componentInstance.selectNode(fieldValueHandle), __message.error(componentInstance.$t("FlowManager.invalidField", {
                node: selectedValueRecord.name || selectedValueRecord.type,
                field: componentInstance.fieldText(mergeRecords(mergeRecords({}, selectedValueContext), {}, {
                  name: "inputSchema"
                }), "label")
              })), {
                v: false
              };
            }
            if (selectedValueRecord.routerForm.from && selectedValueRecord.routerForm.from.path && selectedValueRecord.routerForm.from.path.unique) {
              var derivedList = selectedValueResult.map(function (entryItemMessage) {
                return entryItemMessage && entryItemMessage.from && entryItemMessage.from.path;
              }).filter(Boolean);
              if (new Set(derivedList).size !== derivedList.length) return componentInstance.selectNode(fieldValueHandle), __message.error(componentInstance.$t("FlowManager.duplicateRoute")), {
                v: false
              };
            }
          }
          var selectedValueSummary = componentInstance.fieldValidationIssue(selectedValueRecord.fields || [], selectedValueValue) || componentInstance.toolValidationIssue(selectedValueRecord, selectedValueValue);
          return selectedValueSummary && "required" === selectedValueSummary.kind ? (componentInstance.selectNode(fieldValueHandle), __message.error(componentInstance.$t("FlowManager.requiredField", {
            node: selectedValueRecord.name || selectedValueRecord.type,
            field: componentInstance.fieldText(selectedValueSummary.field, "label")
          })), {
            v: false
          }) : selectedValueSummary && "invalid" === selectedValueSummary.kind ? (componentInstance.selectNode(fieldValueHandle), __message.error(componentInstance.$t("FlowManager.invalidField", {
            node: selectedValueRecord.name || selectedValueRecord.type,
            field: componentInstance.fieldText(selectedValueSummary.field, "label")
          })), {
            v: false
          }) : void 0;
        };
      for (computedValue.s(); !(fieldValueNode = computedValue.n()).done;) if (fieldValueField = handleAction()) return fieldValueField.v;
    } catch (fieldValueFlag) {
      computedValue.e(fieldValueFlag);
    } finally {
      computedValue.f();
    }
    return true;
  
}

export function categoryLabel(this: Value, fieldValueBuffer) {
  const __viewContext: Value = this;
    var derivedList = "FlowManager.categories.".concat(fieldValueBuffer),
      $tValue = __viewContext.$t(derivedList);
    return $tValue === derivedList ? fieldValueBuffer : $tValue;
  
}

export function categoryIcon(this: Value, fieldValueList) {
  const __viewContext: Value = this;
    return ({
      endpoint: "import",
      filter: "filter",
      transform: "swap",
      action: "thunderbolt",
      external: "api",
      ai: "robot",
      ci: "code",
      iot: "usb",
      stats: "line-chart",
      storage: "database",
      file: "file",
      knowledge: "book",
      flow: "branches",
      common: "branches",
      fcxweb: "export"
    } as Record<string, Value>)[fieldValueList] || "appstore";
  
}

export function categoryClass(this: Value, fieldValueMap) {
  const __viewContext: Value = this;
    return "category-".concat(String(fieldValueMap || "other").replace(/[^a-z0-9_-]/gi, "-"));
  
}

export function nodeColor(this: Value, fieldValueGroup, fieldValueNode) {
  const __viewContext: Value = this;
    return ["fcxweb/deviceInput", "fcxweb/realtimeAlarm", "fcxweb/deviceStatusInput", "fcxweb/staleDetector"].includes(fieldValueNode) ? {
      fill: "#eef8f7",
      stroke: "#0f9d8c"
    } : ["fcxweb/historyData", "fcxweb/historyAlarm", "fcxweb/historyStats", "fcxweb/changeFilter", "fcxweb/dataQuality"].includes(fieldValueNode) ? {
      fill: "#fff8e8",
      stroke: "#c58b18"
    } : ["fcxweb/dataAggregate", "fcxweb/windowAggregate"].includes(fieldValueNode) ? {
      fill: "#eef7f3",
      stroke: "#3c8975"
    } : ["fcxweb/deviceOutput", "fcxweb/deviceBatchOutput", "fcxweb/derivedDataOutput", "fcxweb/writeAndConfirm", "fcxweb/alarmAction"].includes(fieldValueNode) ? {
      fill: "#f1f8ee",
      stroke: "#559c3b"
    } : ({
      endpoint: {
        fill: "#eef8f7",
        stroke: "#0f9d8c"
      },
      filter: {
        fill: "#fff8e8",
        stroke: "#c58b18"
      },
      transform: {
        fill: "#eff4fb",
        stroke: "#5176a8"
      },
      action: {
        fill: "#f1f8ee",
        stroke: "#559c3b"
      },
      external: {
        fill: "#fff3eb",
        stroke: "#c86c32"
      },
      flow: {
        fill: "#f3f0fa",
        stroke: "#7867a8"
      },
      common: {
        fill: "#f3f0fa",
        stroke: "#7867a8"
      }
    } as Record<string, Value>)[fieldValueGroup] || {
      fill: "#f7f9fa",
      stroke: "#6f8190"
    };
  
}

export function defaultFieldValue(this: Value, recordItem) {
  const __viewContext: Value = this;
    return "bool" !== recordItem.type && (__viewContext.isNumberField(recordItem) ? 0 : __viewContext.isComplexField(recordItem) ? recordItem.type && recordItem.type.startsWith("map") ? {} : [] : "");
  
}

export function hasOfficialDefault(this: Value, fieldValueField) {
  const __viewContext: Value = this;
    return Boolean(fieldValueField) || fieldValueField === 0;
  
}

export function cloneFieldValue(this: Value, fieldValueFlag) {
  const __viewContext: Value = this;
    if (null == fieldValueFlag) return fieldValueFlag;
    if ("object" !== typeOfValue(fieldValueFlag)) return fieldValueFlag;
    try {
      return JSON.parse(JSON.stringify(fieldValueFlag));
    } catch (fieldValueMessage) {
      return fieldValueFlag;
    }
  
}

export function isNumberField(this: Value, recordItem) {
  const __viewContext: Value = this;
    return /^(u?int|float)/.test(recordItem.type || "");
  
}

export function isComplexField(this: Value, recordItem) {
  const __viewContext: Value = this;
    return /^(\[|map|struct)/.test(recordItem.type || "") || recordItem.fields && recordItem.fields.length;
  
}

export function isCodeField(this: Value, componentValue: Value) {
  const __viewContext: Value = this;
    return componentValue.component && "codeEditor" === componentValue.component.type;
  
}

export function complexFieldValue(this: Value, recordItem) {
  const __viewContext: Value = this;
    var memberValue = __viewContext.nodeForm.configuration[recordItem.name];
    try {
      return JSON.stringify(memberValue, null, 2);
    } catch (fieldValueTask) {
      return String(null == memberValue ? "" : memberValue);
    }
  
}

export function setComplexField(this: Value, recordItem, fieldValueMessage) {
  const __viewContext: Value = this;
    try {
      __setProperty(__viewContext.nodeForm.configuration, recordItem.name, JSON.parse(fieldValueMessage));
      __viewContext.applyNodeForm();
    } catch (fieldValueStep) {
      return;
    }
  
}

export function endpointRouterLabel(this: Value, recordItem, fieldValueStep) {
  const __viewContext: Value = this;
    if (!recordItem) return "";
    if ("endpoint/mcpServer" === fieldValueStep) return recordItem.from && recordItem.from.path || recordItem.id || "";
    var selectedValue = Array.isArray(recordItem.params) ? recordItem.params.join(" ") : "",
      selectedValueHandle = recordItem.from && recordItem.from.path || "";
    return "".concat(selectedValue).concat(selectedValue && selectedValueHandle ? " " : "").concat(selectedValueHandle).trim() || recordItem.id || "";
  
}

export function formatDateTime(this: Value, fieldValueRecord) {
  const __viewContext: Value = this;
    if (!fieldValueRecord) return "-";
    var dateValue = new Date(fieldValueRecord);
    if (Number.isNaN(dateValue.getTime())) return String(fieldValueRecord);
    var handleAction = function (fieldValueValue) {
      return String(fieldValueValue).padStart(2, "0");
    };
    return "".concat(dateValue.getFullYear(), "-").concat(handleAction(dateValue.getMonth() + 1), "-").concat(handleAction(dateValue.getDate()), " ").concat(handleAction(dateValue.getHours()), ":").concat(handleAction(dateValue.getMinutes()), ":").concat(handleAction(dateValue.getSeconds()));
  
}
