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

export function clearGraphSelection(this: Value) {
  const __viewContext: Value = this;
    return flowgraphMod.clearGraphSelection.apply(__viewContext, arguments as Value);
  
}

export function getGraphSelectedCell(this: Value, fieldValue?: Value) {
  const __viewContext: Value = this;
    return flowgraphMod.getGraphSelectedCell.apply(__viewContext, arguments as Value);
  
}

export function handleFlowKeydown(this: Value, event?: Value) {
  const __viewContext: Value = this;
    return flowgraphMod.handleFlowKeydown.apply(__viewContext, arguments as Value);
  
}

export function initGraph(this: Value) {
  const __viewContext: Value = this;
    return flowgraphMod.initGraph.apply(__viewContext, arguments as Value);
  
}

export function resizeGraph(this: Value) {
  const __viewContext: Value = this;
    return flowgraphMod.resizeGraph.apply(__viewContext, arguments as Value);
  
}

export function ports(this: Value) {
  const __viewContext: Value = this;
    return flowgraphMod.ports.apply(__viewContext, arguments as Value);
  
}

export function addCondition(this: Value) {
  const __viewContext: Value = this;
    return flowgraphMod.addCondition.apply(__viewContext, arguments as Value);
  
}

export function addInput(this: Value) {
  const __viewContext: Value = this;
    return flowgraphMod.addInput.apply(__viewContext, arguments as Value);
  
}

export function addOutput(this: Value) {
  const __viewContext: Value = this;
    return flowgraphMod.addOutput.apply(__viewContext, arguments as Value);
  
}

export function loadDemo(this: Value) {
  const __viewContext: Value = this;
    var componentInstance: Value = __viewContext,
      handleAction: Value = function () {
        componentInstance.graph.clearCells();
        var addConditionValue: Value = componentInstance.addCondition(180, 180),
          selectedValueResponse: Value = componentInstance.components.find(function (entryItem?: Value) {
            return "metadataTransform" === entryItem.type;
          }) || {},
          selectedValueRequest: Value = componentInstance.components.find(function (entryItem?: Value) {
            return "end" === entryItem.type;
          }) || {},
          addNodeValue: Value = componentInstance.addNode("metadataTransform", componentInstance.componentLabel(selectedValueResponse) || "metadataTransform", {
            mapping: {
              alarm: "\"temperature_high\""
            },
            isNew: false
          }, 450, 120, null, selectedValueResponse),
          addNodeValue2: Value = componentInstance.addNode("end", componentInstance.$t("FlowManager.demoAlarmEnd"), {}, 720, 120, null, selectedValueRequest),
          addNodeValue3: Value = componentInstance.addNode("end", componentInstance.$t("FlowManager.demoNormalEnd"), {}, 450, 300, null, selectedValueRequest);
        componentInstance.addDemoEdge(addConditionValue, addNodeValue, "True");
        componentInstance.addDemoEdge(addConditionValue, addNodeValue3, "False");
        componentInstance.addDemoEdge(addNodeValue, addNodeValue2, "Success");
      };
    if (!__viewContext.graph.getCells().length) return handleAction();
    __confirm({
      title: __viewContext.$t("FlowManager.demoConfirm"),
      onOk: handleAction
    });
  
}

export function addDemoEdge(this: Value, recordItem?: Value, recordItem2?: Value, fieldValue?: Value) {
  const __viewContext: Value = this;
    var addEdgeValue: Value = __viewContext.graph.addEdge({
      source: {
        cell: recordItem.id,
        port: "out"
      },
      target: {
        cell: recordItem2.id,
        port: "in"
      },
      attrs: {
        line: {
          stroke: "#909090",
          strokeWidth: 2,
          targetMarker: {
            name: "block",
            width: 8,
            height: 6
          }
        }
      }
    });
    return __viewContext.updateEdgeLabel(addEdgeValue, fieldValue), addEdgeValue;
  
}

export function addCatalogNode(this: Value, recordItem?: Value) {
  const __viewContext: Value = this;
    var componentInstance: Value = __viewContext,
      resultRecord: Value = {};
    return (recordItem.fields || []).forEach(function (entryItem?: Value) {
      componentInstance.hasOfficialDefault(entryItem.defaultValue) && (resultRecord[entryItem.name] = componentInstance.cloneFieldValue(entryItem.defaultValue));
    }), __viewContext.addNode(recordItem.type, __viewContext.componentLabel(recordItem), resultRecord, 220 + 80 * Math.random(), 160 + 100 * Math.random(), null, recordItem);
  
}

export function startComponentDrag(this: Value, recordItem?: Value, event?: Value) {
  const __viewContext: Value = this;
    if (recordItem.unsafe) return event.preventDefault();
    __viewContext.draggingComponent = recordItem;
    event.dataTransfer.effectAllowed = "copy";
    event.dataTransfer.setData("text/plain", recordItem.type);
  
}

export function dropComponent(this: Value, event?: Value) {
  const __viewContext: Value = this;
    var componentInstance: Value = __viewContext,
      getDataValue: Value = event.dataTransfer.getData("text/plain"),
      selectedValueOption: Value = __viewContext.draggingComponent || __viewContext.components.find(function (entryItem?: Value) {
        return entryItem.type === getDataValue;
      });
    if (__viewContext.draggingComponent = null, selectedValueOption && !selectedValueOption.unsafe && __viewContext.graph) {
      var clientToLocalValue: Value = __viewContext.graph.clientToLocal(event.clientX, event.clientY),
        resultRecord: Value = {};
      (selectedValueOption.fields || []).forEach(function (entryItemEntry?: Value) {
        componentInstance.hasOfficialDefault(entryItemEntry.defaultValue) && (resultRecord[entryItemEntry.name] = componentInstance.cloneFieldValue(entryItemEntry.defaultValue));
      });
      __viewContext.addNode(selectedValueOption.type, __viewContext.componentLabel(selectedValueOption), resultRecord, clientToLocalValue.x - 85, clientToLocalValue.y - 27, null, selectedValueOption);
    }
  
}

export function addNode(this: Value, fieldValue?: Value, fieldValue2?: Value, fieldValue3?: Value, fieldValue4?: Value, fieldValue5?: Value, fieldValue6?: Value, relationTypesValue?: Value, fieldValue7?: Value) {
  const __viewContext: Value = this;
    return flowgraphMod.addNode.apply(__viewContext, arguments as Value);
  
}

export function selectNode(this: Value, getDataValue?: Value) {
  const __viewContext: Value = this;
    var componentInstance: Value = __viewContext;
    __viewContext.selectedNode = getDataValue;
    __viewContext.selectedEdge = null;
    var getDataValue2: Value = getDataValue.getData(),
      computedValue: Value = mergeRecords({}, getDataValue2.configuration || {});
    (getDataValue2.fields || []).forEach(function (entryItemValue?: Value) {
      !Object.prototype.hasOwnProperty.call(computedValue, entryItemValue.name) && componentInstance.hasOfficialDefault(entryItemValue.defaultValue) && (computedValue[entryItemValue.name] = componentInstance.cloneFieldValue(entryItemValue.defaultValue));
    });
    __viewContext.nodeForm = {
      type: getDataValue2.type,
      name: getDataValue2.name,
      configuration: computedValue,
      fields: getDataValue2.fields || [],
      toolOptions: getDataValue2.toolOptions || [],
      aiProviders: getDataValue2.aiProviders || [],
      aiEmbeddingProviders: getDataValue2.aiEmbeddingProviders || [],
      relationTypes: getDataValue2.relationTypes || [],
      relationTypeDynamics: Boolean(getDataValue2.relationTypeDynamics),
      relationTypeAllowCreate: Boolean(getDataValue2.relationTypeAllowCreate),
      relationTypeLabels: getDataValue2.relationTypeLabels || {},
      componentKind: getDataValue2.componentKind || "",
      routerForm: JSON.parse(JSON.stringify(getDataValue2.routerForm || null)),
      routers: JSON.parse(JSON.stringify(getDataValue2.routers || [])),
      additionalInfo: JSON.parse(JSON.stringify(getDataValue2.additionalInfo || {}))
    };
    __viewContext.syncProviderModelOptions(computedValue.provider);
    JSON.stringify(computedValue) !== JSON.stringify(getDataValue2.configuration || {}) && getDataValue.setData(mergeRecords(mergeRecords({}, getDataValue2), {}, {
      configuration: computedValue
    }));
    __viewContext.propertiesVisible = true;
    __nextTick(function () {
      return componentInstance.updateNodeActionPosition();
    });
  
}

export function updateNodeActionPosition(this: Value) {
  const __viewContext: Value = this;
    if (__viewContext.graph && __viewContext.selectedNode && __viewContext.$refs.designer) {
      var localToClientValue: Value = __viewContext.graph.localToClient(__viewContext.selectedNode.getBBox()),
        getBoundingClientRectValue: Value = __viewContext.$refs.designer.getBoundingClientRect(),
        computedValue: Value = localToClientValue.y - getBoundingClientRectValue.top >= 52;
      __viewContext.nodeActionStyle = {
        "--node-action-visibility": "visible",
        "--node-action-left": "".concat(localToClientValue.x - getBoundingClientRectValue.left + localToClientValue.width / 2, "px"),
        "--node-action-top": "".concat(computedValue ? localToClientValue.y - getBoundingClientRectValue.top - 8 : localToClientValue.y - getBoundingClientRectValue.top + localToClientValue.height + 8, "px"),
        "--node-action-transform": computedValue ? "translate(-50%, -100%)" : "translate(-50%, 0)"
      };
    } else __viewContext.nodeActionStyle = {
      "--node-action-visibility": "hidden"
    };
  
}

export function editSelectedNode(this: Value) {
  const __viewContext: Value = this;
    __viewContext.selectedNode && (__viewContext.propertiesVisible = true, __viewContext.selectNode(__viewContext.selectedNode), __viewContext.resizeGraph());
  
}

export function runSelectedNode(this: Value, fieldValue?: Value) {
  const __viewContext: Value = this;
    var componentInstance: Value = __viewContext;
    return runTask(getTaskRuntime().mark(function resolveValue() {
      var fieldValue: Value, fieldValue2: Value, fieldValue3: Value, fieldValue4: Value;
      return getTaskRuntime().wrap(function (loopCursor?: Value) {
        for (;;) switch (loopCursor.prev = loopCursor.next) {
          case 0:
            if (componentInstance.current && componentInstance.selectedNode && !componentInstance.selectedNodeIsEndpoint && !componentInstance.nodeExecuting) {
              loopCursor.next = 2;
              break;
            }
            return loopCursor.abrupt("return");
          case 2:
            if (componentInstance.validateRequiredFields()) {
              loopCursor.next = 4;
              break;
            }
            return loopCursor.abrupt("return");
          case 4:
            return componentInstance.nodeExecuting = true, componentInstance.nodeExecutionMode = fieldValue ? "only" : "from", loopCursor.prev = 6, loopCursor.next = 9, componentInstance.realtimeDebugRequest("node");
          case 9:
            if (fieldValue = loopCursor.sent) {
              loopCursor.next = 12;
              break;
            }
            return loopCursor.abrupt("return");
          case 12:
            return fieldValue2 = mergeRecords(mergeRecords({}, fieldValue), {}, {
              startNodeId: componentInstance.selectedNode.id,
              onlyNode: fieldValue
            }), loopCursor.next = 15, flowApi.flowTrigger(componentInstance.current.FlowUuid || "", fieldValue2, componentInstance.buildDSL());
          case 15:
            (fieldValue3 = loopCursor.sent).data.code === 0 ? __message.success(componentInstance.$t(fieldValue ? "FlowManager.runOnlyNodeSuccess" : "FlowManager.runFromNodeSuccess")) : __message.error(fieldValue3.data.msg || componentInstance.$t("FlowManager.nodeRunFailed"));
            loopCursor.next = 23;
            break;
          case 19:
            loopCursor.prev = 19;
            loopCursor.t0 = loopCursor.catch(6);
            fieldValue4 = loopCursor.t0.response && loopCursor.t0.response.data;
            __message.error(fieldValue4 && fieldValue4.msg || loopCursor.t0.message || componentInstance.$t("FlowManager.nodeRunFailed"));
          case 23:
            return loopCursor.prev = 23, componentInstance.nodeExecuting = false, componentInstance.nodeExecutionMode = "", loopCursor.finish(23);
          case 27:
          case "end":
            return loopCursor.stop();
        }
      }, resolveValue, null, [[6, 19, 23, 27]]);
    }))();
  
}

export function applyNodeForm(this: Value) {
  const __viewContext: Value = this;
    if (__viewContext.selectedNode) {
      var nodeFormValue: Value = __viewContext.nodeForm,
        typeValue: Value = nodeFormValue.type,
        nameValue: Value = nodeFormValue.name,
        configurationValue: Value = nodeFormValue.configuration,
        fieldsValue: Value = nodeFormValue.fields,
        toolOptionsValue: Value = nodeFormValue.toolOptions,
        aiProvidersValue: Value = nodeFormValue.aiProviders,
        aiEmbeddingProvidersValue: Value = nodeFormValue.aiEmbeddingProviders,
        additionalInfoValue: Value = nodeFormValue.additionalInfo,
        componentKindValue: Value = nodeFormValue.componentKind,
        routerFormValue: Value = nodeFormValue.routerForm,
        routersValue: Value = nodeFormValue.routers,
        relationTypeDynamicsValue: Value = nodeFormValue.relationTypeDynamics,
        relationTypeAllowCreateValue: Value = nodeFormValue.relationTypeAllowCreate,
        relationTypeLabelsValue: Value = nodeFormValue.relationTypeLabels,
        getDataValue: Value = __viewContext.selectedNode.getData(),
        resolveNodeRelationTypesValue: Value = __viewContext.resolveNodeRelationTypes(typeValue, configurationValue, __viewContext.nodeForm.relationTypes || getDataValue.relationTypes, relationTypeDynamicsValue);
      __viewContext.nodeForm.relationTypes = resolveNodeRelationTypesValue;
      __viewContext.selectedNode.setData(mergeRecords(mergeRecords({}, getDataValue), {}, {
        type: typeValue,
        name: nameValue,
        configuration: configurationValue,
        fields: fieldsValue,
        toolOptions: toolOptionsValue,
        aiProviders: aiProvidersValue,
        aiEmbeddingProviders: aiEmbeddingProvidersValue,
        additionalInfo: additionalInfoValue,
        componentKind: componentKindValue,
        routerForm: routerFormValue,
        routers: routersValue,
        relationTypes: resolveNodeRelationTypesValue,
        relationTypeDynamics: relationTypeDynamicsValue,
        relationTypeAllowCreate: relationTypeAllowCreateValue,
        relationTypeLabels: relationTypeLabelsValue
      }));
      __viewContext.selectedNode.attr("label/text", nameValue);
    }
  
}

export function resolveNodeRelationTypes(this: Value, fieldValue?: Value, casesValue?: Value, fieldValue2?: Value, fieldValue3?: Value) {
  const __viewContext: Value = this;
    var derivedList: Value = (Array.isArray(fieldValue2) ? fieldValue2 : []).map(function (entryItemResult?: Value) {
      return "object" === typeOfValue(entryItemResult) ? entryItemResult.value : entryItemResult;
    }).filter(Boolean);
    if (!fieldValue3 || !["switch", "inclusive"].includes(fieldValue)) return toArray(new Set(derivedList));
    var derivedList2: Value = (Array.isArray(casesValue && casesValue.cases) ? casesValue.cases : []).map(function (entryItemItem?: Value) {
      return entryItemItem && null != entryItemItem.then ? String(entryItemItem.then).trim() : "";
    }).filter(Boolean);
    return toArray(new Set(([] as Value[]).concat(toArray(derivedList2), ["Default", "Failure"])));
  
}

export function isMultiDataPointType(this: Value, fieldValue?: Value) {
  const __viewContext: Value = this;
    return ["fcxweb/deviceInput", "fcxweb/realtimeAlarm", "fcxweb/historyData", "fcxweb/historyAlarm", "fcxweb/staleDetector", "fcxweb/historyStats"].includes(fieldValue);
  
}

export function dataPointName(this: Value, fieldValue?: Value) {
  const __viewContext: Value = this;
    return fieldValue && __viewContext.$te && __viewContext.$te(fieldValue) ? __viewContext.$t(fieldValue) : fieldValue || "";
  
}

export function normalizeDataPointConfiguration(this: Value, fieldValue?: Value, fieldValue2?: Value) {
  const __viewContext: Value = this;
    var computedValue: Value = mergeRecords({}, fieldValue2 || {});
    if (!__viewContext.isMultiDataPointType(fieldValue)) return computedValue;
    var selectedValueState: Value = Array.isArray(computedValue.dataUuids) ? computedValue.dataUuids : computedValue.dataUuid ? [computedValue.dataUuid] : [];
    return computedValue.dataUuids = toArray(new Set(selectedValueState.filter(Boolean))), delete computedValue.dataUuid, computedValue;
  
}

export function openDevicePointSelector(this: Value) {
  const __viewContext: Value = this;
    return flowdevicepointpickerMod.openDevicePointSelector.apply(__viewContext, arguments as Value);
  
}

export function loadOutputDeviceTree(this: Value) {
  const __viewContext: Value = this;
    return flowdevicepointpickerMod.loadOutputDeviceTree.apply(__viewContext, arguments as Value);
  
}

export function prepareOutputDeviceTree(this: Value, fieldValue?: Value) {
  const __viewContext: Value = this;
    return flowdevicepointpickerMod.prepareOutputDeviceTree.apply(__viewContext, arguments as Value);
  
}

export function findOutputDevice(this: Value, fieldValue?: Value, fieldValue2?: Value) {
  const __viewContext: Value = this;
    return flowdevicepointpickerMod.findOutputDevice.apply(__viewContext, arguments as Value);
  
}

export function selectOutputDevice(this: Value, fieldValue?: Value) {
  const __viewContext: Value = this;
    return flowdevicepointpickerMod.selectOutputDevice.apply(__viewContext, arguments as Value);
  
}

export function loadOutputDataPoints(this: Value, fieldValue?: Value) {
  const __viewContext: Value = this;
    return flowdevicepointpickerMod.loadOutputDataPoints.apply(__viewContext, arguments as Value);
  
}

export function selectOutputPoint(this: Value, fieldValue?: Value) {
  const __viewContext: Value = this;
    return flowdevicepointpickerMod.selectOutputPoint.apply(__viewContext, arguments as Value);
  
}

export function confirmDevicePoint(this: Value) {
  const __viewContext: Value = this;
    return flowdevicepointpickerMod.confirmDevicePoint.apply(__viewContext, arguments as Value);
  
}

export function updateEdgeLabel(this: Value, getSourceCellIdValue: Value, fieldValueTask?: Value) {
  const __viewContext: Value = this;
    return flowgraphMod.updateEdgeLabel.apply(__viewContext, arguments as Value);
  
}

export function ensureEndpointEdgeRouter(this: Value, getSourceCellIdValue?: Value) {
  const __viewContext: Value = this;
    return flowgraphMod.ensureEndpointEdgeRouter.apply(__viewContext, arguments as Value);
  
}

export function endpointPathTargets(this: Value, fieldValueFrame?: Value, fieldValueTab?: Value) {
  const __viewContext: Value = this;
    return flowgraphMod.endpointPathTargets.apply(__viewContext, arguments as Value);
  
}

export function setEdgeRelation(this: Value, fieldValueEntry?: Value) {
  const __viewContext: Value = this;
    return flowgraphMod.setEdgeRelation.apply(__viewContext, arguments as Value);
  
}

export function deleteSelectedEdge(this: Value) {
  const __viewContext: Value = this;
    return flowgraphMod.deleteSelectedEdge.apply(__viewContext, arguments as Value);
  
}
