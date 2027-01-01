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

export function componentLabel(this: Value, recordItemOctonary: Value) {
  const __viewContext: Value = this;
    var getEndpointLabelValue = endpointLabels.getEndpointLabel(__getLocale(), recordItemOctonary.type);
    if (getEndpointLabelValue) return getEndpointLabelValue;
    if (recordItemOctonary.labelCn) return endpointI18nMessages.localizeEndpointText(__getLocale(), recordItemOctonary.labelCn, recordItemOctonary.label);
    var derivedListBackup = "FlowManager.components.".concat(recordItemOctonary.type),
      $tValueSecondary = __viewContext.$t(derivedListBackup);
    if ($tValueSecondary !== derivedListBackup) return $tValueSecondary;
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
    return aiMcpClientRecord[recordItemOctonary.type] ? aiMcpClientRecord[recordItemOctonary.type] : (String(recordItemOctonary.type || "").split("/").pop() || recordItemOctonary.label || recordItemOctonary.type || "").replace(/Node$/i, "").replace(/([a-z0-9])([A-Z])/g, "$1 $2").replace(/([A-Z])([A-Z][a-z])/g, "$1 $2").replace(/\bopcua\b/gi, "OPC UA").replace(/\bmcp\b/gi, "MCP").replace(/\bmqtt\b/gi, "MQTT").replace(/\bhttp\b/gi, "HTTP").replace(/\bgrpc\b/gi, "gRPC").replace(/\bapi\b/gi, "API").replace(/^./, function (leftItemQuinary?: Value) {
      return leftItemQuinary.toUpperCase();
    });
  
}

export function componentCategory(this: Value, recordItemNonary: Value) {
  const __viewContext: Value = this;
    if ("ec" === recordItemNonary.componentKind) return "endpoint";
    var normalizedTextQuaternary = String(recordItemNonary.type || "").toLowerCase(),
      normalizedTextQuinary = String(recordItemNonary.category || "").toLowerCase(),
      normalizedTextSenary = String(recordItemNonary.sourceCategory || normalizedTextQuinary).toLowerCase();
    return normalizedTextQuaternary.indexOf("ism/") === 0 ? "ism" : normalizedTextQuaternary.indexOf("ai/") === 0 ? "ai" : normalizedTextQuaternary.indexOf("ci/") === 0 ? "ci" : normalizedTextSenary.indexOf("iot/") >= 0 || normalizedTextQuaternary.indexOf("iot/") === 0 ? "iot" : normalizedTextSenary.indexOf("stats/") === 0 ? "stats" : normalizedTextSenary.indexOf("storage/") === 0 ? "storage" : normalizedTextSenary.indexOf("file/") === 0 ? "file" : normalizedTextSenary.indexOf("knowledge/") === 0 ? "knowledge" : ["filter", "transform", "action", "external", "endpoint", "ism"].indexOf(normalizedTextQuinary) >= 0 ? normalizedTextQuinary : "flow" === normalizedTextQuinary || "common" === normalizedTextQuinary ? "flow" : "filter" === normalizedTextSenary || /(^|\/)filter(\/|$)/.test(normalizedTextSenary) ? "filter" : "transform" === normalizedTextSenary || /(^|\/)transform(\/|$)/.test(normalizedTextSenary) ? "transform" : "flow" === normalizedTextSenary || "common" === normalizedTextSenary || /(^|\/)(flow|common)(\/|$)/.test(normalizedTextSenary) ? "flow" : "action" === normalizedTextSenary || /(^|\/)action(\/|$)/.test(normalizedTextSenary) || normalizedTextQuaternary.indexOf("ci/") === 0 ? "action" : "endpoint" === normalizedTextSenary || /(^|\/)endpoint(\/|$)/.test(normalizedTextSenary) ? "endpoint" : "external" === normalizedTextSenary || /(^|\/)external(\/|$)/.test(normalizedTextSenary) || normalizedTextQuaternary.indexOf("x/") === 0 || normalizedTextQuaternary.indexOf("ai/") === 0 ? "external" : "other";
  
}

export function componentSourceLabel(this: Value, recordItemDenary: Value) {
  const __viewContext: Value = this;
    return recordItemDenary.type || recordItemDenary.sourceCategory || "";
  
}

export function componentIcon(this: Value, recordItemAuxiliary: Value) {
  const __viewContext: Value = this;
    var normalizedTextSeptenary = String(recordItemAuxiliary.type || "").toLowerCase();
    return normalizedTextSeptenary.indexOf("ci/") === 0 ? "code" : normalizedTextSeptenary.indexOf("modbus") >= 0 || normalizedTextSeptenary.indexOf("opcua") >= 0 ? "deployment-unit" : normalizedTextSeptenary.indexOf("serial") >= 0 ? "usb" : __viewContext.categoryIcon(__viewContext.componentCategory(recordItemAuxiliary));
  
}

export function fieldIsRequired(this: Value, requiredValue: Value) {
  const __viewContext: Value = this;
    return Boolean(requiredValue && (requiredValue.required || (requiredValue.rules || []).some(function (entryItemTertiaryItem?: Value) {
      return entryItemTertiaryItem && entryItemTertiaryItem.required;
    })));
  
}

export function fieldRulesValid(this: Value, rulesValue: Value, fieldValueSource: Value) {
  const __viewContext: Value = this;
    return (rulesValue.rules || []).every(function (entryItemTertiaryCandidate?: Value) {
      if (!entryItemTertiaryCandidate || entryItemTertiaryCandidate.required) return true;
      if ("number" === entryItemTertiaryCandidate.type) return Number.isFinite(Number(fieldValueSource));
      if ("integer" === entryItemTertiaryCandidate.type) return Number.isInteger(Number(fieldValueSource));
      if (entryItemTertiaryCandidate.pattern) try {
        return new RegExp(entryItemTertiaryCandidate.pattern).test(String(fieldValueSource));
      } catch (currentFieldValueSecondaryResponse: Value) {
        return true;
      }
      return true;
    });
  
}

export function validJson(this: Value, fieldValueStaged: Value) {
  const __viewContext: Value = this;
    if (fieldValueStaged && "object" === typeOfValue(fieldValueStaged)) return true;
    try {
      return JSON.parse(String(fieldValueStaged)), true;
    } catch (currentFieldValueSecondaryRequest: Value) {
      return false;
    }
  
}

export function fieldValidationIssue(this: Value, fieldValueTarget: Value, fieldValueTemporary: Value, _extraArg3: Value, _extraArg4: Value, _extraArg5: Value, _extraArg6: Value, _extraArg7: Value, _extraArg8: Value) {
  const __viewContext: Value = this;
    var currentFieldValueSecondaryOption: Value,
      selectedValueSecondaryStep = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : fieldValueTarget,
      selectedValueSecondaryFrame = fieldValueTemporary && "object" === typeOfValue(fieldValueTemporary) ? fieldValueTemporary : {},
      computedValueOctonary = createIterator(fieldValueTarget || []);
    try {
      for (computedValueOctonary.s(); !(currentFieldValueSecondaryOption = computedValueOctonary.n()).done;) {
        var fieldValueUpdated = currentFieldValueSecondaryOption.value;
        if (fieldValueUpdated && !fieldValueUpdated.hide && __viewContext.isFieldVisibleForConfiguration(fieldValueUpdated, selectedValueSecondaryFrame, selectedValueSecondaryStep)) {
          var memberValueTertiary = selectedValueSecondaryFrame[fieldValueUpdated.name],
            selectedValueSecondaryTab = null == memberValueTertiary || "" === memberValueTertiary || Array.isArray(memberValueTertiary) && !memberValueTertiary.length;
          if (__viewContext.fieldIsRequired(fieldValueUpdated) && selectedValueSecondaryTab) return {
            kind: "required",
            field: fieldValueUpdated
          };
          if (!selectedValueSecondaryTab && !__viewContext.fieldRulesValid(fieldValueUpdated, memberValueTertiary)) return {
            kind: "invalid",
            field: fieldValueUpdated
          };
          if (!selectedValueSecondaryTab) {
            var selectedValueTertiaryEntry = fieldValueUpdated.component && fieldValueUpdated.component.type,
              selectedValueTertiaryRecord = Array.isArray(fieldValueUpdated.fields) ? fieldValueUpdated.fields : [];
            if (selectedValueTertiaryRecord.length && memberValueTertiary && "object" === typeOfValue(memberValueTertiary) && !Array.isArray(memberValueTertiary)) {
              var fieldValidationIssueValue = __viewContext.fieldValidationIssue(selectedValueTertiaryRecord, memberValueTertiary, selectedValueSecondaryStep);
              if (fieldValidationIssueValue) return fieldValidationIssueValue;
            }
            var selectedValueTertiaryValue = "switchNode" === selectedValueTertiaryEntry ? [{
              name: "case",
              label: "Case",
              labelCn: "条件",
              required: true
            }, {
              name: "then",
              label: "Relation",
              labelCn: "输出关系",
              required: true
            }] : "table" === selectedValueTertiaryEntry ? Array.isArray(fieldValueUpdated.component.options) && fieldValueUpdated.component.options.length ? fieldValueUpdated.component.options : selectedValueTertiaryRecord : [];
            if (selectedValueTertiaryValue.length && Array.isArray(memberValueTertiary)) {
              var currentFieldValueSecondaryState: Value,
                computedValueNonary = createIterator(memberValueTertiary);
              try {
                for (computedValueNonary.s(); !(currentFieldValueSecondaryState = computedValueNonary.n()).done;) {
                  var fieldValueValidated = currentFieldValueSecondaryState.value,
                    fieldValidationIssueValueSecondary = __viewContext.fieldValidationIssue(selectedValueTertiaryValue, fieldValueValidated || {}, selectedValueSecondaryStep);
                  if (fieldValidationIssueValueSecondary) return fieldValidationIssueValueSecondary;
                }
              } catch (currentFieldValueSecondarySnapshot: Value) {
                computedValueNonary.e(currentFieldValueSecondarySnapshot);
              } finally {
                computedValueNonary.f();
              }
            }
          }
        }
      }
    } catch (currentFieldValueSecondaryHandle: Value) {
      computedValueOctonary.e(currentFieldValueSecondaryHandle);
    } finally {
      computedValueOctonary.f();
    }
    return null;
  
}

export function toolValidationIssue(this: Value, fieldsValueSecondary: Value, fieldValueWorking: Value) {
  const __viewContext: Value = this;
    var componentInstanceTarget = __viewContext,
      findValueSecondary = (fieldsValueSecondary.fields || []).find(function (entryItemTertiaryContext?: Value) {
        return entryItemTertiaryContext && entryItemTertiaryContext.component && ["tools", "subAgents"].includes(entryItemTertiaryContext.component.type);
      }),
      selectedValueTertiaryResult = findValueSecondary && fieldValueWorking && fieldValueWorking[findValueSecondary.name];
    if (!findValueSecondary || !Array.isArray(selectedValueTertiaryResult)) return null;
    var currentFieldValueSecondaryBuffer: Value,
      computedValueDenary = createIterator(selectedValueTertiaryResult);
    try {
      var currentFieldValueSecondaryList: Value,
        handleActionTertiary = function () {
          var fieldValueSecondaryEntry = currentFieldValueSecondaryBuffer.value;
          if (!fieldValueSecondaryEntry || !String(fieldValueSecondaryEntry.name || "").trim()) return {
            v: {
              kind: "required",
              field: findValueSecondary
            }
          };
          if ("rulechain" === fieldValueSecondaryEntry.type && !fieldValueSecondaryEntry.targetId) return {
            v: {
              kind: "required",
              field: findValueSecondary
            }
          };
          if ("builtin" !== fieldValueSecondaryEntry.type && fieldValueSecondaryEntry.parameters) try {
            JSON.parse(fieldValueSecondaryEntry.parameters);
          } catch (currentFieldValueSecondaryMap: Value) {
            return {
              v: {
                kind: "invalid",
                field: findValueSecondary
              }
            };
          }
          if ("builtin" === fieldValueSecondaryEntry.type) {
            var findValueTertiary = (fieldsValueSecondary.toolOptions || []).find(function (entryItemTertiaryReference?: Value) {
                return String(entryItemTertiaryReference.type || entryItemTertiaryReference.name || "") === String(fieldValueSecondaryEntry.name);
              }),
              selectedValueTertiaryItem = findValueTertiary && componentInstanceTarget.fieldValidationIssue(findValueTertiary.fields || [], fieldValueSecondaryEntry.config || {}, findValueTertiary.fields || []);
            if (selectedValueTertiaryItem) return {
              v: selectedValueTertiaryItem
            };
          }
        };
      for (computedValueDenary.s(); !(currentFieldValueSecondaryBuffer = computedValueDenary.n()).done;) if (currentFieldValueSecondaryList = handleActionTertiary()) return currentFieldValueSecondaryList.v;
    } catch (currentFieldValueSecondaryGroup: Value) {
      computedValueDenary.e(currentFieldValueSecondaryGroup);
    } finally {
      computedValueDenary.f();
    }
    return null;
  
}

export function isFieldVisible(this: Value, fieldValueSecondaryRecord: Value) {
  const __viewContext: Value = this;
    return __viewContext.isFieldVisibleForConfiguration(fieldValueSecondaryRecord, __viewContext.nodeForm.configuration || {});
  
}

export function isFieldVisibleForConfiguration(this: Value, showWhenRefValue: Value, fieldValueSecondaryValue: Value, _extraArg3: Value, _extraArg4: Value, _extraArg5: Value, _extraArg6: Value, _extraArg7: Value, _extraArg8: Value) {
  const __viewContext: Value = this;
    var findValueQuaternary = ((arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : __viewContext.nodeForm.fields || []) || []).find(function (entryItemTertiarySummary?: Value) {
        return entryItemTertiarySummary && "primary" === entryItemTertiarySummary.ref;
      }),
      selectedValueTertiaryCandidate = findValueQuaternary && (fieldValueSecondaryValue || {})[findValueQuaternary.name],
      booleanValue = Boolean(findValueQuaternary && selectedValueTertiaryCandidate && String(selectedValueTertiaryCandidate).startsWith("ref://"));
    if (showWhenRefValue && showWhenRefValue.showWhenRef && !booleanValue) return false;
    if (booleanValue && showWhenRefValue && ["primary", "shared"].includes(showWhenRefValue.ref)) return false;
    var selectedValueTertiaryContext = showWhenRefValue && showWhenRefValue.dependsOn;
    if (!selectedValueTertiaryContext) return true;
    var memberValueQuaternary = (fieldValueSecondaryValue || {})[selectedValueTertiaryContext.field];
    return !(selectedValueTertiaryContext.notEmpty && (null == memberValueQuaternary || "" === memberValueQuaternary || Array.isArray(memberValueQuaternary) && !memberValueQuaternary.length)) && !(selectedValueTertiaryContext.empty && null != memberValueQuaternary && "" !== memberValueQuaternary && (!Array.isArray(memberValueQuaternary) || memberValueQuaternary.length)) && (!Object.prototype.hasOwnProperty.call(selectedValueTertiaryContext, "eq") || memberValueQuaternary === selectedValueTertiaryContext.eq) && (!Object.prototype.hasOwnProperty.call(selectedValueTertiaryContext, "ne") || memberValueQuaternary !== selectedValueTertiaryContext.ne);
  
}

export function isPrimaryRefField(this: Value, recordItemAlternate: Value) {
  const __viewContext: Value = this;
    return Boolean(recordItemAlternate && __viewContext.nodePrimaryRefField && recordItemAlternate.name === __viewContext.nodePrimaryRefField.name);
  
}

export function fieldText(this: Value, recordItemBackup: Value, fieldValueSecondaryResult: Value) {
  const __viewContext: Value = this;
    var selectedValueTertiaryReference = "label" === fieldValueSecondaryResult ? recordItemBackup.labelCn : recordItemBackup.descCn;
    if (selectedValueTertiaryReference) {
      var selectedValueTertiarySummary = ("label" === fieldValueSecondaryResult ? recordItemBackup.label : recordItemBackup.desc) || endpointI18nMessages.localizeEndpointMessage("US", __viewContext.nodeForm.type, recordItemBackup, fieldValueSecondaryResult);
      return endpointI18nMessages.localizeEndpointText(__getLocale(), selectedValueTertiaryReference, selectedValueTertiarySummary);
    }
    var localizeEndpointMessageValue = endpointI18nMessages.localizeEndpointMessage(__getLocale(), __viewContext.nodeForm.type, recordItemBackup, fieldValueSecondaryResult);
    if (localizeEndpointMessageValue) return localizeEndpointMessageValue;
    var derivedListCached = "FlowManager.componentFields.".concat(String(__viewContext.nodeForm.type || "").replace(/\//g, "_"), ".").concat(recordItemBackup.name, ".").concat(fieldValueSecondaryResult),
      $tValueTertiary = __viewContext.$t(derivedListCached);
    if ($tValueTertiary !== derivedListCached) return $tValueTertiary;
    var selectedValueTertiaryDetail = "label" === fieldValueSecondaryResult ? recordItemBackup.label || recordItemBackup.name : recordItemBackup.desc || "",
      normalizedTextOctonary = String(selectedValueTertiaryDetail).replace(/<[^>]+>/g, "").trim();
    return "HK" === __getLocale() ? endpointI18nMessages.localizeEndpointText("HK", normalizedTextOctonary, normalizedTextOctonary) : normalizedTextOctonary;
  
}

export function fieldNodeOptions(this: Value, refCanvasEndpointsValue: Value) {
  const __viewContext: Value = this;
    var componentInstanceTemporary = __viewContext,
      flowNodeOptionsValue = __viewContext.flowNodeOptions,
      derivedListCandidate = flowNodeOptionsValue.filter(function (entryItemTertiaryDetail?: Value) {
        var selectedValueTertiaryResponse = componentInstanceTemporary.graph && componentInstanceTemporary.graph.getCellById(entryItemTertiaryDetail.value);
        return selectedValueTertiaryResponse && "ec" === (selectedValueTertiaryResponse.getData() || {}).componentKind;
      }),
      selectedValueTertiaryPayload = refCanvasEndpointsValue && refCanvasEndpointsValue.refCanvasEndpoints;
    if (refCanvasEndpointsValue && "primary" === refCanvasEndpointsValue.ref) {
      if (Array.isArray(refCanvasEndpointsValue.component && refCanvasEndpointsValue.component.options) && refCanvasEndpointsValue.component.options.length) return refCanvasEndpointsValue.component.options;
      if (!Array.isArray(selectedValueTertiaryPayload) || !selectedValueTertiaryPayload.length || !__viewContext.graph) return [];
    } else {
      if (!Array.isArray(selectedValueTertiaryPayload) || !selectedValueTertiaryPayload.length || !__viewContext.graph) return flowNodeOptionsValue;
    }
    var valueSetQuaternary = new Set(selectedValueTertiaryPayload);
    return derivedListCandidate.filter(function (entryItemTertiaryPayload?: Value) {
      var getCellByIdValueDenary = componentInstanceTemporary.graph.getCellById(entryItemTertiaryPayload.value);
      return getCellByIdValueDenary && valueSetQuaternary.has((getCellByIdValueDenary.getData() || {}).type);
    });
  
}

export function fieldOptionText(this: Value, recordItemCached: Value, recordItemCandidate: Value) {
  const __viewContext: Value = this;
    var selectedValueTertiaryRequest = recordItemCached && null != recordItemCached.value ? String(recordItemCached.value) : "",
      selectedValueTertiaryOption = recordItemCached && null != recordItemCached.label ? String(recordItemCached.label) : selectedValueTertiaryRequest,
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
      selectedValueTertiaryState = recordItemCandidate && modeRecord[recordItemCandidate.name] && modeRecord[recordItemCandidate.name][selectedValueTertiaryRequest];
    if (selectedValueTertiaryState) return endpointI18nMessages.localizeEndpointText(__getLocale(), selectedValueTertiaryState[0], selectedValueTertiaryState[1]);
    if ("US" === __getLocale() && /[\u3400-\u9fff]/.test(selectedValueTertiaryOption)) {
      var modeRecordSecondary: Record<string, Value> = {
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
      return recordItemCandidate && modeRecordSecondary[recordItemCandidate.name] && modeRecordSecondary[recordItemCandidate.name][selectedValueTertiaryRequest] || ({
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
      } as Record<string, Value>)[selectedValueTertiaryRequest] || selectedValueTertiaryRequest || selectedValueTertiaryOption;
    }
    return "HK" === __getLocale() ? endpointI18nMessages.localizeEndpointText("HK", selectedValueTertiaryOption, selectedValueTertiaryOption) : selectedValueTertiaryOption;
  
}

export function relationText(this: Value, fieldValueSecondaryItem: Value, _extraArg2: Value, _extraArg3: Value, _extraArg4: Value, _extraArg5: Value, _extraArg6: Value, _extraArg7: Value, _extraArg8: Value) {
  const __viewContext: Value = this;
    var selectedValueTertiarySnapshot = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : "",
      selectedValueTertiaryHandle = selectedValueTertiarySnapshot ? __viewContext.graph && __viewContext.graph.getCellById(selectedValueTertiarySnapshot) : __viewContext.selectedEdge && __viewContext.graph && __viewContext.graph.getCellById(__viewContext.selectedEdge.getSourceCellId()),
      selectedValueTertiaryBuffer = selectedValueTertiaryHandle && (selectedValueTertiaryHandle.getData() || {});
    if (selectedValueTertiaryBuffer && "ec" === selectedValueTertiaryBuffer.componentKind) {
      var findValueQuinary = (selectedValueTertiaryBuffer.routers || []).find(function (entryItemTertiaryResponse?: Value) {
        return entryItemTertiaryResponse && entryItemTertiaryResponse.id === fieldValueSecondaryItem;
      });
      return __viewContext.endpointRouterLabel(findValueQuinary, selectedValueTertiaryBuffer.type);
    }
    var selectedValueTertiaryList = selectedValueTertiaryBuffer && selectedValueTertiaryBuffer.relationTypeLabels,
      selectedValueTertiaryMap = selectedValueTertiaryList && selectedValueTertiaryList[fieldValueSecondaryItem] ? selectedValueTertiaryList[fieldValueSecondaryItem] : ({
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
      } as Record<string, Value>)[fieldValueSecondaryItem] || fieldValueSecondaryItem;
    return endpointI18nMessages.localizeEndpointText(__getLocale(), selectedValueTertiaryMap, fieldValueSecondaryItem);
  
}

export function setNodeField(this: Value, fieldValueSecondaryCandidate: Value, fieldValueSecondaryContext: Value) {
  const __viewContext: Value = this;
    if (__setProperty(__viewContext.nodeForm.configuration, fieldValueSecondaryCandidate, fieldValueSecondaryContext), "provider" === fieldValueSecondaryCandidate && fieldValueSecondaryContext && "custom" !== fieldValueSecondaryContext) {
      var findValueSenary = (("ai/localIntent" === __viewContext.nodeForm.type ? __viewContext.nodeForm.aiEmbeddingProviders : __viewContext.nodeForm.aiProviders) || []).find(function (entryItemTertiaryRequest?: Value) {
        return entryItemTertiaryRequest.id === fieldValueSecondaryContext;
      });
      if (findValueSenary) {
        findValueSenary.url && __setProperty(__viewContext.nodeForm.configuration, "url", findValueSenary.url);
        var derivedListCaptured = (Array.isArray(findValueSenary.models) ? findValueSenary.models : []).map(function (entryItemTertiaryOption?: Value) {
          return entryItemTertiaryOption && null != entryItemTertiaryOption.value ? entryItemTertiaryOption.value : entryItemTertiaryOption;
        }).filter(Boolean);
        findValueSenary.defaultModel ? __setProperty(__viewContext.nodeForm.configuration, "model", findValueSenary.defaultModel) : derivedListCaptured.includes(__viewContext.nodeForm.configuration.model) || __setProperty(__viewContext.nodeForm.configuration, "model", derivedListCaptured[0] || "");
      }
    }
    "provider" === fieldValueSecondaryCandidate && __viewContext.syncProviderModelOptions(fieldValueSecondaryContext);
    __viewContext.applyNodeForm();
  
}

export function setNodeRefMode(this: Value, fieldValueSecondaryReference: Value) {
  const __viewContext: Value = this;
    var nodePrimaryRefFieldValueQuaternary = __viewContext.nodePrimaryRefField;
    nodePrimaryRefFieldValueQuaternary && "custom" === fieldValueSecondaryReference && (__setProperty(__viewContext.nodeForm.configuration, nodePrimaryRefFieldValueQuaternary.name, ""), __viewContext.applyNodeForm());
  
}

export function setSharedRef(this: Value, fieldValueSecondarySummary: Value) {
  const __viewContext: Value = this;
    var nodePrimaryRefFieldValueQuinary = __viewContext.nodePrimaryRefField;
    nodePrimaryRefFieldValueQuinary && (__setProperty(__viewContext.nodeForm.configuration, nodePrimaryRefFieldValueQuinary.name, fieldValueSecondarySummary ? "ref://".concat(fieldValueSecondarySummary) : ""), __viewContext.applyNodeForm());
  
}

export function syncProviderModelOptions(this: Value, fieldValueSecondaryDetail: Value) {
  const __viewContext: Value = this;
    if (fieldValueSecondaryDetail && "custom" !== fieldValueSecondaryDetail) {
      var findValueSeptenary = (("ai/localIntent" === __viewContext.nodeForm.type ? __viewContext.nodeForm.aiEmbeddingProviders : __viewContext.nodeForm.aiProviders) || []).find(function (entryItemTertiaryState?: Value) {
          return entryItemTertiaryState.id === fieldValueSecondaryDetail;
        }),
        findIndexValueSecondary = (__viewContext.nodeForm.fields || []).findIndex(function (entryItemTertiarySnapshot?: Value) {
          return "model" === entryItemTertiarySnapshot.name;
        });
      if (findValueSeptenary && !(findIndexValueSecondary < 0)) {
        var findIndexValue2Value = __viewContext.nodeForm.fields[findIndexValueSecondary];
        __setProperty(__viewContext.nodeForm.fields, findIndexValueSecondary, mergeRecords(mergeRecords({}, findIndexValue2Value), {}, {
          component: mergeRecords(mergeRecords({}, findIndexValue2Value.component || {}), {}, {
            type: "select",
            options: findValueSeptenary.models || []
          })
        }));
      }
    }
  
}

export function setEndpointRouterField(this: Value, fieldValueSecondaryPayload: Value, fieldValueSecondaryResponse: Value) {
  const __viewContext: Value = this;
    var selectedValueTertiaryGroup = Array.isArray(__viewContext.nodeForm.routers) ? JSON.parse(JSON.stringify(__viewContext.nodeForm.routers)) : [],
      selectedValueTertiaryNode = selectedValueTertiaryGroup[0] || {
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
    "path" === fieldValueSecondaryPayload ? (selectedValueTertiaryNode.from = selectedValueTertiaryNode.from || {
      configuration: {},
      processors: []
    }, selectedValueTertiaryNode.from.path = fieldValueSecondaryResponse) : selectedValueTertiaryNode[fieldValueSecondaryPayload] = fieldValueSecondaryResponse;
    selectedValueTertiaryGroup[0] = selectedValueTertiaryNode;
    __setProperty(__viewContext.nodeForm, "routers", selectedValueTertiaryGroup);
    __viewContext.applyNodeForm();
  
}

export function setEndpointRouteProperty(this: Value, fieldValueSecondaryRequest: Value, fieldValueSecondaryOption: Value) {
  const __viewContext: Value = this;
    var selectedValueTertiaryField = Array.isArray(__viewContext.nodeForm.routers) ? JSON.parse(JSON.stringify(__viewContext.nodeForm.routers)) : [],
      selectedValueTertiaryFlag = selectedValueTertiaryField[0] || {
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
    selectedValueTertiaryFlag.params = Array.isArray(selectedValueTertiaryFlag.params) ? selectedValueTertiaryFlag.params : [];
    selectedValueTertiaryFlag.from = selectedValueTertiaryFlag.from || {
      path: "",
      configuration: {},
      processors: []
    };
    selectedValueTertiaryFlag.to = selectedValueTertiaryFlag.to || {
      path: "",
      configuration: {},
      processors: []
    };
    selectedValueTertiaryFlag.from.configuration = selectedValueTertiaryFlag.from.configuration || {};
    selectedValueTertiaryFlag.to.configuration = selectedValueTertiaryFlag.to.configuration || {};
    "method" === fieldValueSecondaryRequest ? selectedValueTertiaryFlag.params[0] = fieldValueSecondaryOption : "fromProcessors" === fieldValueSecondaryRequest ? selectedValueTertiaryFlag.from.processors = Array.isArray(fieldValueSecondaryOption) ? fieldValueSecondaryOption : [] : "toProcessors" === fieldValueSecondaryRequest ? selectedValueTertiaryFlag.to.processors = Array.isArray(fieldValueSecondaryOption) ? fieldValueSecondaryOption : [] : "wait" === fieldValueSecondaryRequest ? selectedValueTertiaryFlag.to.wait = Boolean(fieldValueSecondaryOption) : "scheduleMessage" === fieldValueSecondaryRequest ? selectedValueTertiaryFlag.params[0] = fieldValueSecondaryOption : "scheduleType" === fieldValueSecondaryRequest ? selectedValueTertiaryFlag.params[1] = fieldValueSecondaryOption : "mcpDescription" === fieldValueSecondaryRequest ? selectedValueTertiaryFlag.params[0] = fieldValueSecondaryOption : "mcpInputSchema" === fieldValueSecondaryRequest && (selectedValueTertiaryFlag.params[1] = fieldValueSecondaryOption);
    selectedValueTertiaryField[0] = selectedValueTertiaryFlag;
    __setProperty(__viewContext.nodeForm, "routers", selectedValueTertiaryField);
    __viewContext.applyNodeForm();
  
}

export function endpointProcessorOptions(this: Value, fieldValueSecondaryState: Value) {
  const __viewContext: Value = this;
    var selectedValueTertiaryMessage = __viewContext.nodeForm.routerForm && __viewContext.nodeForm.routerForm.options && __viewContext.nodeForm.routerForm.options[fieldValueSecondaryState];
    return Array.isArray(selectedValueTertiaryMessage) ? selectedValueTertiaryMessage : [];
  
}

export function endpointRouterShowProcessors(this: Value, fieldValueSecondarySnapshot: Value) {
  const __viewContext: Value = this;
    if (!__viewContext.nodeForm.routerForm) return false;
    var selectedValueTertiaryTask = __viewContext.nodeForm.routerForm["from" === fieldValueSecondarySnapshot ? "from" : "to"] && __viewContext.nodeForm.routerForm["from" === fieldValueSecondarySnapshot ? "from" : "to"].processors;
    return !selectedValueTertiaryTask || true !== selectedValueTertiaryTask.hide;
  
}

export function blankEndpointRouter(this: Value) {
  const __viewContext: Value = this;
    var typeValueSecondary = __viewContext.nodeForm.type,
      selectedValueTertiaryStep = "endpoint/http" === typeValueSecondary ? ["POST"] : "endpoint/schedule" === typeValueSecondary ? ["", ""] : [],
      requestRecord: Record<string, Value> = {
        id: "router-".concat(__viewContext.selectedNode && __viewContext.selectedNode.id, "-").concat(Date.now()),
        params: selectedValueTertiaryStep,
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

export function editEndpointRouter(this: Value, recordItemCaptured: Value) {
  const __viewContext: Value = this;
    if (__viewContext.endpointRouterForm = JSON.parse(JSON.stringify(recordItemCaptured || __viewContext.blankEndpointRouter())), __viewContext.endpointRouterForm.params = Array.isArray(__viewContext.endpointRouterForm.params) ? __viewContext.endpointRouterForm.params : [], "endpoint/mcpServer" === __viewContext.nodeForm.type) {
      var selectedValueTertiaryFrame = __viewContext.endpointRouterForm.from || {},
        selectedValueTertiaryTab = selectedValueTertiaryFrame.configuration || {};
      __viewContext.endpointRouterForm.params = [__viewContext.endpointRouterForm.params[0] || selectedValueTertiaryFrame.desc || selectedValueTertiaryTab.description || "", __viewContext.endpointRouterForm.params[1] || selectedValueTertiaryFrame.inputSchema || ""];
      delete selectedValueTertiaryFrame.desc;
      delete selectedValueTertiaryFrame.inputSchema;
      __viewContext.endpointRouterForm.from = selectedValueTertiaryFrame;
    }
    __viewContext.endpointRouterForm.from = mergeRecords(mergeRecords({}, __viewContext.endpointRouterForm.from || {}), {}, {
      processors: Array.isArray(__viewContext.endpointRouterForm.from && __viewContext.endpointRouterForm.from.processors) ? __viewContext.endpointRouterForm.from.processors : []
    });
    __viewContext.endpointRouterForm.to = mergeRecords(mergeRecords({}, __viewContext.endpointRouterForm.to || {}), {}, {
      processors: Array.isArray(__viewContext.endpointRouterForm.to && __viewContext.endpointRouterForm.to.processors) ? __viewContext.endpointRouterForm.to.processors : []
    });
    __viewContext.endpointRouterIndex = (__viewContext.nodeForm.routers || []).findIndex(function (entryItemTertiaryHandle?: Value) {
      return entryItemTertiaryHandle && entryItemTertiaryHandle.id === recordItemCaptured.id;
    });
    __viewContext.endpointRouterEditing = true;
    __viewContext.endpointRouterVisible = true;
  
}

export function removeEndpointRouter(this: Value, recordItemCombined: Value) {
  const __viewContext: Value = this;
    var componentInstanceUpdated = __viewContext;
    recordItemCombined && __viewContext.selectedNode && __viewContext.graph && __viewContext.graph.getEdges().filter(function (entryItemTertiaryBuffer?: Value) {
      return entryItemTertiaryBuffer.getSourceCellId() === componentInstanceUpdated.selectedNode.id && (entryItemTertiaryBuffer.getData() || {}).routerId === recordItemCombined.id;
    }).forEach(function (entryItemTertiaryList?: Value) {
      return componentInstanceUpdated.graph.removeEdge(entryItemTertiaryList);
    });
    var derivedListCombined = (__viewContext.nodeForm.routers || []).filter(function (entryItemTertiaryMap?: Value) {
      return !recordItemCombined || entryItemTertiaryMap.id !== recordItemCombined.id;
    });
    __setProperty(__viewContext.nodeForm, "routers", derivedListCombined);
    __viewContext.applyNodeForm();
    __viewContext.endpointRouterIndex >= derivedListCombined.length && (__viewContext.endpointRouterIndex = -1);
  
}

export function saveEndpointRouter(this: Value) {
  const __viewContext: Value = this;
    var parsedDataSecondary = JSON.parse(JSON.stringify(__viewContext.endpointRouterForm || __viewContext.blankEndpointRouter()));
    if (parsedDataSecondary.from = parsedDataSecondary.from || {
      path: "",
      configuration: {},
      processors: []
    }, parsedDataSecondary.to = parsedDataSecondary.to || {
      path: "",
      configuration: {},
      processors: []
    }, parsedDataSecondary.params = Array.isArray(parsedDataSecondary.params) ? parsedDataSecondary.params : [], delete parsedDataSecondary.from.desc, delete parsedDataSecondary.from.inputSchema, parsedDataSecondary.id || (parsedDataSecondary.id = "router-".concat(__viewContext.selectedNode && __viewContext.selectedNode.id, "-").concat(Date.now())), !(parsedDataSecondary.from.path || __viewContext.nodeForm.routerForm && __viewContext.nodeForm.routerForm.hide)) return __message.error(__viewContext.$t("FlowManager.requiredField", {
      node: __viewContext.nodeForm.name,
      field: __viewContext.endpointRoutePathLabel
    }));
    if (["endpoint/schedule", "endpoint/mcpServer"].includes(__viewContext.nodeForm.type) && parsedDataSecondary.params.length < 2 && (parsedDataSecondary.params = ([] as Value[]).concat(toArray(parsedDataSecondary.params), toArray(Array(2 - parsedDataSecondary.params.length).fill("")))), "endpoint/mcpServer" === __viewContext.nodeForm.type && !String(parsedDataSecondary.params[0] || "").trim()) return __message.error(__viewContext.$t("FlowManager.requiredField", {
      node: __viewContext.nodeForm.name,
      field: __viewContext.$t("FlowManager.endpointMcpDescription")
    }));
    "endpoint/http" !== __viewContext.nodeForm.type || parsedDataSecondary.params.length || (parsedDataSecondary.params = ["POST"]);
    var derivedListCompact = (__viewContext.nodeForm.routers || []).map(function (entryItemTertiaryGroup?: Value) {
      return JSON.parse(JSON.stringify(entryItemTertiaryGroup));
    });
    if (__viewContext.endpointRouterEditing && __viewContext.endpointRouterIndex >= 0 ? derivedListCompact.splice(__viewContext.endpointRouterIndex, 1, parsedDataSecondary) : derivedListCompact.push(parsedDataSecondary), "endpoint/mcpServer" === __viewContext.nodeForm.type) {
      var derivedListComputed = derivedListCompact.map(function (entryItemTertiaryNode?: Value) {
        return entryItemTertiaryNode && entryItemTertiaryNode.from && entryItemTertiaryNode.from.path;
      }).filter(Boolean);
      if (new Set(derivedListComputed).size !== derivedListComputed.length) return __message.error(__viewContext.$t("FlowManager.duplicateRoute"));
    }
    __setProperty(__viewContext.nodeForm, "routers", derivedListCompact);
    __viewContext.applyNodeForm();
    __viewContext.endpointRouterVisible = false;
  
}

export function validateRequiredFields(this: Value) {
  const __viewContext: Value = this;
    var currentFieldValueSecondaryNode: Value,
      componentInstanceValidated = __viewContext,
      selectedValueQuaternaryEntry = __viewContext.graph ? __viewContext.graph.getNodes() : [],
      computedValueAuxiliary = createIterator(selectedValueQuaternaryEntry);
    try {
      var currentFieldValueSecondaryField: Value,
        handleActionQuaternary = function () {
          var fieldValueSecondaryHandle = currentFieldValueSecondaryNode.value,
            selectedValueQuaternaryRecord = fieldValueSecondaryHandle.getData() || {},
            selectedValueQuaternaryValue = selectedValueQuaternaryRecord.configuration || {},
            isMultiDataPointTypeValue = componentInstanceValidated.isMultiDataPointType(selectedValueQuaternaryRecord.type),
            computedValueAlternate = "ism/deviceStatusInput" === selectedValueQuaternaryRecord.type;
          if ((isMultiDataPointTypeValue || ["ism/deviceOutput", "ism/writeAndConfirm", "ism/derivedDataOutput", "ism/alarmAction"].includes(selectedValueQuaternaryRecord.type)) && (!selectedValueQuaternaryValue.deviceUuid || (isMultiDataPointTypeValue ? !(Array.isArray(selectedValueQuaternaryValue.dataUuids) && selectedValueQuaternaryValue.dataUuids.length) : !selectedValueQuaternaryValue.dataUuid)) || computedValueAlternate && !selectedValueQuaternaryValue.deviceUuid) return componentInstanceValidated.selectNode(fieldValueSecondaryHandle), __message.error(componentInstanceValidated.$t(computedValueAlternate ? "FlowManager.nodeDeviceRequired" : "FlowManager.nodeDataPointRequired", {
            node: selectedValueQuaternaryRecord.name || selectedValueQuaternaryRecord.type
          })), __nextTick(function () {
            return componentInstanceValidated.openDevicePointSelector();
          }), {
            v: false
          };
          if ("ec" === selectedValueQuaternaryRecord.componentKind && selectedValueQuaternaryRecord.routerForm && !selectedValueQuaternaryRecord.routerForm.hide) {
            var selectedValueQuaternaryResult = Array.isArray(selectedValueQuaternaryRecord.routers) ? selectedValueQuaternaryRecord.routers : [],
              selectedValueQuaternaryItem = selectedValueQuaternaryRecord.routerForm.from && selectedValueQuaternaryRecord.routerForm.from.path,
              paramsValue = selectedValueQuaternaryRecord.routerForm.params,
              selectedValueQuaternaryCandidate = selectedValueQuaternaryRecord.routerForm.from && selectedValueQuaternaryRecord.routerForm.from.desc,
              selectedValueQuaternaryContext = selectedValueQuaternaryRecord.routerForm.from && selectedValueQuaternaryRecord.routerForm.from.inputSchema,
              selectedValueQuaternaryReference = selectedValueQuaternaryResult.length ? null : selectedValueQuaternaryItem || paramsValue || {
                name: "path",
                label: "Path",
                required: true
              };
            if (selectedValueQuaternaryResult.some(function (entryItemTertiaryField?: Value) {
              var selectedValueQuaternaryDetail = entryItemTertiaryField && entryItemTertiaryField.from && entryItemTertiaryField.from.path;
              return selectedValueQuaternaryItem && componentInstanceValidated.fieldIsRequired(selectedValueQuaternaryItem) && !selectedValueQuaternaryDetail ? (selectedValueQuaternaryReference = selectedValueQuaternaryItem, true) : !paramsValue || !componentInstanceValidated.fieldIsRequired(paramsValue) || "endpoint/schedule" !== selectedValueQuaternaryRecord.type || Array.isArray(entryItemTertiaryField && entryItemTertiaryField.params) && entryItemTertiaryField.params[0] ? !(!selectedValueQuaternaryCandidate || !componentInstanceValidated.fieldIsRequired(selectedValueQuaternaryCandidate) || "endpoint/mcpServer" !== selectedValueQuaternaryRecord.type || entryItemTertiaryField && String(Array.isArray(entryItemTertiaryField.params) && entryItemTertiaryField.params[0] || entryItemTertiaryField.from && entryItemTertiaryField.from.desc || "").trim()) && (selectedValueQuaternaryReference = mergeRecords(mergeRecords({}, selectedValueQuaternaryCandidate), {}, {
                name: "desc"
              }), true) : (selectedValueQuaternaryReference = paramsValue, true);
            }), selectedValueQuaternaryReference) return componentInstanceValidated.selectNode(fieldValueSecondaryHandle), __message.error(componentInstanceValidated.$t("FlowManager.requiredField", {
              node: selectedValueQuaternaryRecord.name || selectedValueQuaternaryRecord.type,
              field: componentInstanceValidated.fieldText(selectedValueQuaternaryReference, "label")
            })), {
              v: false
            };
            if ("endpoint/mcpServer" === selectedValueQuaternaryRecord.type && selectedValueQuaternaryContext) {
              if (selectedValueQuaternaryResult.find(function (entryItemTertiaryFlag?: Value) {
                return entryItemTertiaryFlag && (Array.isArray(entryItemTertiaryFlag.params) && entryItemTertiaryFlag.params[1] || entryItemTertiaryFlag.from && entryItemTertiaryFlag.from.inputSchema) && !componentInstanceValidated.validJson(Array.isArray(entryItemTertiaryFlag.params) && entryItemTertiaryFlag.params[1] || entryItemTertiaryFlag.from && entryItemTertiaryFlag.from.inputSchema);
              })) return componentInstanceValidated.selectNode(fieldValueSecondaryHandle), __message.error(componentInstanceValidated.$t("FlowManager.invalidField", {
                node: selectedValueQuaternaryRecord.name || selectedValueQuaternaryRecord.type,
                field: componentInstanceValidated.fieldText(mergeRecords(mergeRecords({}, selectedValueQuaternaryContext), {}, {
                  name: "inputSchema"
                }), "label")
              })), {
                v: false
              };
            }
            if (selectedValueQuaternaryRecord.routerForm.from && selectedValueQuaternaryRecord.routerForm.from.path && selectedValueQuaternaryRecord.routerForm.from.path.unique) {
              var derivedListContextual = selectedValueQuaternaryResult.map(function (entryItemTertiaryMessage?: Value) {
                return entryItemTertiaryMessage && entryItemTertiaryMessage.from && entryItemTertiaryMessage.from.path;
              }).filter(Boolean);
              if (new Set(derivedListContextual).size !== derivedListContextual.length) return componentInstanceValidated.selectNode(fieldValueSecondaryHandle), __message.error(componentInstanceValidated.$t("FlowManager.duplicateRoute")), {
                v: false
              };
            }
          }
          var selectedValueQuaternarySummary = componentInstanceValidated.fieldValidationIssue(selectedValueQuaternaryRecord.fields || [], selectedValueQuaternaryValue) || componentInstanceValidated.toolValidationIssue(selectedValueQuaternaryRecord, selectedValueQuaternaryValue);
          return selectedValueQuaternarySummary && "required" === selectedValueQuaternarySummary.kind ? (componentInstanceValidated.selectNode(fieldValueSecondaryHandle), __message.error(componentInstanceValidated.$t("FlowManager.requiredField", {
            node: selectedValueQuaternaryRecord.name || selectedValueQuaternaryRecord.type,
            field: componentInstanceValidated.fieldText(selectedValueQuaternarySummary.field, "label")
          })), {
            v: false
          }) : selectedValueQuaternarySummary && "invalid" === selectedValueQuaternarySummary.kind ? (componentInstanceValidated.selectNode(fieldValueSecondaryHandle), __message.error(componentInstanceValidated.$t("FlowManager.invalidField", {
            node: selectedValueQuaternaryRecord.name || selectedValueQuaternaryRecord.type,
            field: componentInstanceValidated.fieldText(selectedValueQuaternarySummary.field, "label")
          })), {
            v: false
          }) : void 0;
        };
      for (computedValueAuxiliary.s(); !(currentFieldValueSecondaryNode = computedValueAuxiliary.n()).done;) if (currentFieldValueSecondaryField = handleActionQuaternary()) return currentFieldValueSecondaryField.v;
    } catch (currentFieldValueSecondaryFlag: Value) {
      computedValueAuxiliary.e(currentFieldValueSecondaryFlag);
    } finally {
      computedValueAuxiliary.f();
    }
    return true;
  
}

export function categoryLabel(this: Value, fieldValueSecondaryBuffer: Value) {
  const __viewContext: Value = this;
    var derivedListCurrent = "FlowManager.categories.".concat(fieldValueSecondaryBuffer),
      $tValueQuaternary = __viewContext.$t(derivedListCurrent);
    return $tValueQuaternary === derivedListCurrent ? fieldValueSecondaryBuffer : $tValueQuaternary;
  
}

export function categoryIcon(this: Value, fieldValueSecondaryList: Value) {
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
      ism: "export"
    } as Record<string, Value>)[fieldValueSecondaryList] || "appstore";
  
}

export function categoryClass(this: Value, fieldValueSecondaryMap: Value) {
  const __viewContext: Value = this;
    return "category-".concat(String(fieldValueSecondaryMap || "other").replace(/[^a-z0-9_-]/gi, "-"));
  
}

export function nodeColor(this: Value, fieldValueSecondaryGroup: Value, fieldValueSecondaryNode: Value) {
  const __viewContext: Value = this;
    return ["ism/deviceInput", "ism/realtimeAlarm", "ism/deviceStatusInput", "ism/staleDetector"].includes(fieldValueSecondaryNode) ? {
      fill: "#eef8f7",
      stroke: "#0f9d8c"
    } : ["ism/historyData", "ism/historyAlarm", "ism/historyStats", "ism/changeFilter", "ism/dataQuality"].includes(fieldValueSecondaryNode) ? {
      fill: "#fff8e8",
      stroke: "#c58b18"
    } : ["ism/dataAggregate", "ism/windowAggregate"].includes(fieldValueSecondaryNode) ? {
      fill: "#eef7f3",
      stroke: "#3c8975"
    } : ["ism/deviceOutput", "ism/deviceBatchOutput", "ism/derivedDataOutput", "ism/writeAndConfirm", "ism/alarmAction"].includes(fieldValueSecondaryNode) ? {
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
    } as Record<string, Value>)[fieldValueSecondaryGroup] || {
      fill: "#f7f9fa",
      stroke: "#6f8190"
    };
  
}

export function defaultFieldValue(this: Value, recordItemCompact: Value) {
  const __viewContext: Value = this;
    return "bool" !== recordItemCompact.type && (__viewContext.isNumberField(recordItemCompact) ? 0 : __viewContext.isComplexField(recordItemCompact) ? recordItemCompact.type && recordItemCompact.type.startsWith("map") ? {} : [] : "");
  
}

export function hasOfficialDefault(this: Value, fieldValueSecondaryField: Value) {
  const __viewContext: Value = this;
    return Boolean(fieldValueSecondaryField) || fieldValueSecondaryField === 0;
  
}

export function cloneFieldValue(this: Value, fieldValueSecondaryFlag: Value) {
  const __viewContext: Value = this;
    if (null == fieldValueSecondaryFlag) return fieldValueSecondaryFlag;
    if ("object" !== typeOfValue(fieldValueSecondaryFlag)) return fieldValueSecondaryFlag;
    try {
      return JSON.parse(JSON.stringify(fieldValueSecondaryFlag));
    } catch (currentFieldValueSecondaryMessage: Value) {
      return fieldValueSecondaryFlag;
    }
  
}

export function isNumberField(this: Value, recordItemComputed: Value) {
  const __viewContext: Value = this;
    return /^(u?int|float)/.test(recordItemComputed.type || "");
  
}

export function isComplexField(this: Value, recordItemContextual: Value) {
  const __viewContext: Value = this;
    return /^(\[|map|struct)/.test(recordItemContextual.type || "") || recordItemContextual.fields && recordItemContextual.fields.length;
  
}

export function isCodeField(this: Value, componentValue: Value) {
  const __viewContext: Value = this;
    return componentValue.component && "codeEditor" === componentValue.component.type;
  
}

export function complexFieldValue(this: Value, recordItemCurrent: Value) {
  const __viewContext: Value = this;
    var memberValueQuinary = __viewContext.nodeForm.configuration[recordItemCurrent.name];
    try {
      return JSON.stringify(memberValueQuinary, null, 2);
    } catch (currentFieldValueSecondaryTask: Value) {
      return String(null == memberValueQuinary ? "" : memberValueQuinary);
    }
  
}

export function setComplexField(this: Value, recordItemDerived: Value, fieldValueSecondaryMessage: Value) {
  const __viewContext: Value = this;
    try {
      __setProperty(__viewContext.nodeForm.configuration, recordItemDerived.name, JSON.parse(fieldValueSecondaryMessage));
      __viewContext.applyNodeForm();
    } catch (currentFieldValueSecondaryStep: Value) {
      return;
    }
  
}

export function endpointRouterLabel(this: Value, recordItemDetailed: Value, fieldValueSecondaryStep: Value) {
  const __viewContext: Value = this;
    if (!recordItemDetailed) return "";
    if ("endpoint/mcpServer" === fieldValueSecondaryStep) return recordItemDetailed.from && recordItemDetailed.from.path || recordItemDetailed.id || "";
    var selectedValueQuaternarySnapshot = Array.isArray(recordItemDetailed.params) ? recordItemDetailed.params.join(" ") : "",
      selectedValueQuaternaryHandle = recordItemDetailed.from && recordItemDetailed.from.path || "";
    return "".concat(selectedValueQuaternarySnapshot).concat(selectedValueQuaternarySnapshot && selectedValueQuaternaryHandle ? " " : "").concat(selectedValueQuaternaryHandle).trim() || recordItemDetailed.id || "";
  
}

export function formatDateTime(this: Value, fieldValueTertiaryRecord: Value) {
  const __viewContext: Value = this;
    if (!fieldValueTertiaryRecord) return "-";
    var dateValue = new Date(fieldValueTertiaryRecord);
    if (Number.isNaN(dateValue.getTime())) return String(fieldValueTertiaryRecord);
    var handleActionQuinary = function (fieldValueTertiaryValue?: Value) {
      return String(fieldValueTertiaryValue).padStart(2, "0");
    };
    return "".concat(dateValue.getFullYear(), "-").concat(handleActionQuinary(dateValue.getMonth() + 1), "-").concat(handleActionQuinary(dateValue.getDate()), " ").concat(handleActionQuinary(dateValue.getHours()), ":").concat(handleActionQuinary(dateValue.getMinutes()), ":").concat(handleActionQuinary(dateValue.getSeconds()));
  
}
