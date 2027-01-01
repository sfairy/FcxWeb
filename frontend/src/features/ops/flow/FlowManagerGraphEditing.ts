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

export function clearGraphSelection(this: Value, _extraArg1: Value, _extraArg2: Value, _extraArg3: Value, _extraArg4: Value, _extraArg5: Value, _extraArg6: Value, _extraArg7: Value, _extraArg8: Value) {
  const __viewContext: Value = this;
    return flowgraphMod.clearGraphSelection.apply(__viewContext, arguments as Value);
  
}

export function getGraphSelectedCell(this: Value, fieldValueNonary: Value) {
  const __viewContext: Value = this;
    return flowgraphMod.getGraphSelectedCell.apply(__viewContext, arguments as Value);
  
}

export function handleFlowKeydown(this: Value, eventTertiary: Value) {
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

export function ports(this: Value, _extraArg1: Value, _extraArg2: Value, _extraArg3: Value, _extraArg4: Value, _extraArg5: Value, _extraArg6: Value, _extraArg7: Value, _extraArg8: Value) {
  const __viewContext: Value = this;
    return flowgraphMod.ports.apply(__viewContext, arguments as Value);
  
}

export function addCondition(this: Value, _extraArg1: Value, _extraArg2: Value, _extraArg3: Value, _extraArg4: Value, _extraArg5: Value, _extraArg6: Value, _extraArg7: Value, _extraArg8: Value) {
  const __viewContext: Value = this;
    return flowgraphMod.addCondition.apply(__viewContext, arguments as Value);
  
}

export function addInput(this: Value, _extraArg1: Value, _extraArg2: Value, _extraArg3: Value, _extraArg4: Value, _extraArg5: Value, _extraArg6: Value, _extraArg7: Value, _extraArg8: Value) {
  const __viewContext: Value = this;
    return flowgraphMod.addInput.apply(__viewContext, arguments as Value);
  
}

export function addOutput(this: Value, _extraArg1: Value, _extraArg2: Value, _extraArg3: Value, _extraArg4: Value, _extraArg5: Value, _extraArg6: Value, _extraArg7: Value, _extraArg8: Value) {
  const __viewContext: Value = this;
    return flowgraphMod.addOutput.apply(__viewContext, arguments as Value);
  
}

export function loadDemo(this: Value) {
  const __viewContext: Value = this;
    var componentInstanceMapped = __viewContext,
      handleActionSecondary = function () {
        componentInstanceMapped.graph.clearCells();
        var addConditionValue = componentInstanceMapped.addCondition(180, 180),
          selectedValueSecondaryResponse = componentInstanceMapped.components.find(function (entryItemTemporary?: Value) {
            return "metadataTransform" === entryItemTemporary.type;
          }) || {},
          selectedValueSecondaryRequest = componentInstanceMapped.components.find(function (entryItemUpdated?: Value) {
            return "end" === entryItemUpdated.type;
          }) || {},
          addNodeValue = componentInstanceMapped.addNode("metadataTransform", componentInstanceMapped.componentLabel(selectedValueSecondaryResponse) || "metadataTransform", {
            mapping: {
              alarm: "\"temperature_high\""
            },
            isNew: false
          }, 450, 120, null, selectedValueSecondaryResponse),
          addNodeValueSecondary = componentInstanceMapped.addNode("end", componentInstanceMapped.$t("FlowManager.demoAlarmEnd"), {}, 720, 120, null, selectedValueSecondaryRequest),
          addNodeValueTertiary = componentInstanceMapped.addNode("end", componentInstanceMapped.$t("FlowManager.demoNormalEnd"), {}, 450, 300, null, selectedValueSecondaryRequest);
        componentInstanceMapped.addDemoEdge(addConditionValue, addNodeValue, "True");
        componentInstanceMapped.addDemoEdge(addConditionValue, addNodeValueTertiary, "False");
        componentInstanceMapped.addDemoEdge(addNodeValue, addNodeValueSecondary, "Success");
      };
    if (!__viewContext.graph.getCells().length) return handleActionSecondary();
    __confirm({
      title: __viewContext.$t("FlowManager.demoConfirm"),
      onOk: handleActionSecondary
    });
  
}

export function addDemoEdge(this: Value, recordItemQuaternary: Value, recordItemQuinary: Value, fieldValueGrouped: Value) {
  const __viewContext: Value = this;
    var addEdgeValue = __viewContext.graph.addEdge({
      source: {
        cell: recordItemQuaternary.id,
        port: "out"
      },
      target: {
        cell: recordItemQuinary.id,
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
    return __viewContext.updateEdgeLabel(addEdgeValue, fieldValueGrouped), addEdgeValue;
  
}

export function addCatalogNode(this: Value, recordItemSenary: Value) {
  const __viewContext: Value = this;
    var componentInstanceMerged = __viewContext,
      resultRecordSecondary: Record<string, Value> = {};
    return (recordItemSenary.fields || []).forEach(function (entryItemValidated?: Value) {
      componentInstanceMerged.hasOfficialDefault(entryItemValidated.defaultValue) && (resultRecordSecondary[entryItemValidated.name] = componentInstanceMerged.cloneFieldValue(entryItemValidated.defaultValue));
    }), __viewContext.addNode(recordItemSenary.type, __viewContext.componentLabel(recordItemSenary), resultRecordSecondary, 220 + 80 * Math.random(), 160 + 100 * Math.random(), null, recordItemSenary);
  
}

export function startComponentDrag(this: Value, recordItemSeptenary: Value, eventQuaternary: Value) {
  const __viewContext: Value = this;
    if (recordItemSeptenary.unsafe) return eventQuaternary.preventDefault();
    __viewContext.draggingComponent = recordItemSeptenary;
    eventQuaternary.dataTransfer.effectAllowed = "copy";
    eventQuaternary.dataTransfer.setData("text/plain", recordItemSeptenary.type);
  
}

export function dropComponent(this: Value, eventQuinary: Value) {
  const __viewContext: Value = this;
    var componentInstanceNested = __viewContext,
      getDataValue = eventQuinary.dataTransfer.getData("text/plain"),
      selectedValueSecondaryOption = __viewContext.draggingComponent || __viewContext.components.find(function (entryItemWorking?: Value) {
        return entryItemWorking.type === getDataValue;
      });
    if (__viewContext.draggingComponent = null, selectedValueSecondaryOption && !selectedValueSecondaryOption.unsafe && __viewContext.graph) {
      var clientToLocalValue = __viewContext.graph.clientToLocal(eventQuinary.clientX, eventQuinary.clientY),
        resultRecordTertiary: Record<string, Value> = {};
      (selectedValueSecondaryOption.fields || []).forEach(function (entryItemSecondaryEntry?: Value) {
        componentInstanceNested.hasOfficialDefault(entryItemSecondaryEntry.defaultValue) && (resultRecordTertiary[entryItemSecondaryEntry.name] = componentInstanceNested.cloneFieldValue(entryItemSecondaryEntry.defaultValue));
      });
      __viewContext.addNode(selectedValueSecondaryOption.type, __viewContext.componentLabel(selectedValueSecondaryOption), resultRecordTertiary, clientToLocalValue.x - 85, clientToLocalValue.y - 27, null, selectedValueSecondaryOption);
    }
  
}

export function addNode(this: Value, fieldValueHandled: Value, fieldValueIncoming: Value, fieldValueIndexed: Value, fieldValueJoined: Value, fieldValueKeyed: Value, fieldValueLinked: Value, relationTypesValue: Value, fieldValueLocal: Value) {
  const __viewContext: Value = this;
    return flowgraphMod.addNode.apply(__viewContext, arguments as Value);
  
}

export function selectNode(this: Value, getDataValueSecondary: Value) {
  const __viewContext: Value = this;
    var componentInstanceNormalized = __viewContext;
    __viewContext.selectedNode = getDataValueSecondary;
    __viewContext.selectedEdge = null;
    var getDataValueTertiary = getDataValueSecondary.getData(),
      computedValueQuaternary = mergeRecords({}, getDataValueTertiary.configuration || {});
    (getDataValueTertiary.fields || []).forEach(function (entryItemSecondaryValue?: Value) {
      !Object.prototype.hasOwnProperty.call(computedValueQuaternary, entryItemSecondaryValue.name) && componentInstanceNormalized.hasOfficialDefault(entryItemSecondaryValue.defaultValue) && (computedValueQuaternary[entryItemSecondaryValue.name] = componentInstanceNormalized.cloneFieldValue(entryItemSecondaryValue.defaultValue));
    });
    __viewContext.nodeForm = {
      type: getDataValueTertiary.type,
      name: getDataValueTertiary.name,
      configuration: computedValueQuaternary,
      fields: getDataValueTertiary.fields || [],
      toolOptions: getDataValueTertiary.toolOptions || [],
      aiProviders: getDataValueTertiary.aiProviders || [],
      aiEmbeddingProviders: getDataValueTertiary.aiEmbeddingProviders || [],
      relationTypes: getDataValueTertiary.relationTypes || [],
      relationTypeDynamics: Boolean(getDataValueTertiary.relationTypeDynamics),
      relationTypeAllowCreate: Boolean(getDataValueTertiary.relationTypeAllowCreate),
      relationTypeLabels: getDataValueTertiary.relationTypeLabels || {},
      componentKind: getDataValueTertiary.componentKind || "",
      routerForm: JSON.parse(JSON.stringify(getDataValueTertiary.routerForm || null)),
      routers: JSON.parse(JSON.stringify(getDataValueTertiary.routers || [])),
      additionalInfo: JSON.parse(JSON.stringify(getDataValueTertiary.additionalInfo || {}))
    };
    __viewContext.syncProviderModelOptions(computedValueQuaternary.provider);
    JSON.stringify(computedValueQuaternary) !== JSON.stringify(getDataValueTertiary.configuration || {}) && getDataValueSecondary.setData(mergeRecords(mergeRecords({}, getDataValueTertiary), {}, {
      configuration: computedValueQuaternary
    }));
    __viewContext.propertiesVisible = true;
    __nextTick(function () {
      return componentInstanceNormalized.updateNodeActionPosition();
    });
  
}

export function updateNodeActionPosition(this: Value) {
  const __viewContext: Value = this;
    if (__viewContext.graph && __viewContext.selectedNode && __viewContext.$refs.designer) {
      var localToClientValue = __viewContext.graph.localToClient(__viewContext.selectedNode.getBBox()),
        getBoundingClientRectValue = __viewContext.$refs.designer.getBoundingClientRect(),
        computedValueQuinary = localToClientValue.y - getBoundingClientRectValue.top >= 52;
      __viewContext.nodeActionStyle = {
        "--node-action-visibility": "visible",
        "--node-action-left": "".concat(localToClientValue.x - getBoundingClientRectValue.left + localToClientValue.width / 2, "px"),
        "--node-action-top": "".concat(computedValueQuinary ? localToClientValue.y - getBoundingClientRectValue.top - 8 : localToClientValue.y - getBoundingClientRectValue.top + localToClientValue.height + 8, "px"),
        "--node-action-transform": computedValueQuinary ? "translate(-50%, -100%)" : "translate(-50%, 0)"
      };
    } else __viewContext.nodeActionStyle = {
      "--node-action-visibility": "hidden"
    };
  
}

export function editSelectedNode(this: Value) {
  const __viewContext: Value = this;
    __viewContext.selectedNode && (__viewContext.propertiesVisible = true, __viewContext.selectNode(__viewContext.selectedNode), __viewContext.resizeGraph());
  
}

export function runSelectedNode(this: Value, fieldValueMapped: Value) {
  const __viewContext: Value = this;
    var componentInstanceOrdered = __viewContext;
    return runTask(getTaskRuntime().mark(function resolveValueCached() {
      var currentValueOrdered: Value, currentValueOutgoing: Value, currentValuePending: Value, currentValuePreferred: Value;
      return getTaskRuntime().wrap(function (iteratorStateAuxiliary?: Value) {
        for (;;) switch (iteratorStateAuxiliary.prev = iteratorStateAuxiliary.next) {
          case 0:
            if (componentInstanceOrdered.current && componentInstanceOrdered.selectedNode && !componentInstanceOrdered.selectedNodeIsEndpoint && !componentInstanceOrdered.nodeExecuting) {
              iteratorStateAuxiliary.next = 2;
              break;
            }
            return iteratorStateAuxiliary.abrupt("return");
          case 2:
            if (componentInstanceOrdered.validateRequiredFields()) {
              iteratorStateAuxiliary.next = 4;
              break;
            }
            return iteratorStateAuxiliary.abrupt("return");
          case 4:
            return componentInstanceOrdered.nodeExecuting = true, componentInstanceOrdered.nodeExecutionMode = fieldValueMapped ? "only" : "from", iteratorStateAuxiliary.prev = 6, iteratorStateAuxiliary.next = 9, componentInstanceOrdered.realtimeDebugRequest("node");
          case 9:
            if (currentValueOrdered = iteratorStateAuxiliary.sent) {
              iteratorStateAuxiliary.next = 12;
              break;
            }
            return iteratorStateAuxiliary.abrupt("return");
          case 12:
            return currentValueOutgoing = mergeRecords(mergeRecords({}, currentValueOrdered), {}, {
              startNodeId: componentInstanceOrdered.selectedNode.id,
              onlyNode: fieldValueMapped
            }), iteratorStateAuxiliary.next = 15, flowApi.flowTrigger(componentInstanceOrdered.current.FlowUuid || "", currentValueOutgoing, componentInstanceOrdered.buildDSL());
          case 15:
            (currentValuePending = iteratorStateAuxiliary.sent).data.code === 0 ? __message.success(componentInstanceOrdered.$t(fieldValueMapped ? "FlowManager.runOnlyNodeSuccess" : "FlowManager.runFromNodeSuccess")) : __message.error(currentValuePending.data.msg || componentInstanceOrdered.$t("FlowManager.nodeRunFailed"));
            iteratorStateAuxiliary.next = 23;
            break;
          case 19:
            iteratorStateAuxiliary.prev = 19;
            iteratorStateAuxiliary.t0 = iteratorStateAuxiliary.catch(6);
            currentValuePreferred = iteratorStateAuxiliary.t0.response && iteratorStateAuxiliary.t0.response.data;
            __message.error(currentValuePreferred && currentValuePreferred.msg || iteratorStateAuxiliary.t0.message || componentInstanceOrdered.$t("FlowManager.nodeRunFailed"));
          case 23:
            return iteratorStateAuxiliary.prev = 23, componentInstanceOrdered.nodeExecuting = false, componentInstanceOrdered.nodeExecutionMode = "", iteratorStateAuxiliary.finish(23);
          case 27:
          case "end":
            return iteratorStateAuxiliary.stop();
        }
      }, resolveValueCached, null, [[6, 19, 23, 27]]);
    }))();
  
}

export function applyNodeForm(this: Value) {
  const __viewContext: Value = this;
    if (__viewContext.selectedNode) {
      var nodeFormValue = __viewContext.nodeForm,
        typeValue = nodeFormValue.type,
        nameValue = nodeFormValue.name,
        configurationValue = nodeFormValue.configuration,
        fieldsValue = nodeFormValue.fields,
        toolOptionsValue = nodeFormValue.toolOptions,
        aiProvidersValue = nodeFormValue.aiProviders,
        aiEmbeddingProvidersValue = nodeFormValue.aiEmbeddingProviders,
        additionalInfoValue = nodeFormValue.additionalInfo,
        componentKindValue = nodeFormValue.componentKind,
        routerFormValueSecondary = nodeFormValue.routerForm,
        routersValue = nodeFormValue.routers,
        relationTypeDynamicsValue = nodeFormValue.relationTypeDynamics,
        relationTypeAllowCreateValue = nodeFormValue.relationTypeAllowCreate,
        relationTypeLabelsValue = nodeFormValue.relationTypeLabels,
        getDataValueQuaternary = __viewContext.selectedNode.getData(),
        resolveNodeRelationTypesValueSecondary = __viewContext.resolveNodeRelationTypes(typeValue, configurationValue, __viewContext.nodeForm.relationTypes || getDataValueQuaternary.relationTypes, relationTypeDynamicsValue);
      __viewContext.nodeForm.relationTypes = resolveNodeRelationTypesValueSecondary;
      __viewContext.selectedNode.setData(mergeRecords(mergeRecords({}, getDataValueQuaternary), {}, {
        type: typeValue,
        name: nameValue,
        configuration: configurationValue,
        fields: fieldsValue,
        toolOptions: toolOptionsValue,
        aiProviders: aiProvidersValue,
        aiEmbeddingProviders: aiEmbeddingProvidersValue,
        additionalInfo: additionalInfoValue,
        componentKind: componentKindValue,
        routerForm: routerFormValueSecondary,
        routers: routersValue,
        relationTypes: resolveNodeRelationTypesValueSecondary,
        relationTypeDynamics: relationTypeDynamicsValue,
        relationTypeAllowCreate: relationTypeAllowCreateValue,
        relationTypeLabels: relationTypeLabelsValue
      }));
      __viewContext.selectedNode.attr("label/text", nameValue);
    }
  
}

export function resolveNodeRelationTypes(this: Value, fieldValueMerged: Value, casesValue: Value, fieldValueNested: Value, fieldValueNormalized: Value) {
  const __viewContext: Value = this;
    var derivedListQuinary = (Array.isArray(fieldValueNested) ? fieldValueNested : []).map(function (entryItemSecondaryResult?: Value) {
      return "object" === typeOfValue(entryItemSecondaryResult) ? entryItemSecondaryResult.value : entryItemSecondaryResult;
    }).filter(Boolean);
    if (!fieldValueNormalized || !["switch", "inclusive"].includes(fieldValueMerged)) return toArray(new Set(derivedListQuinary));
    var derivedListSenary = (Array.isArray(casesValue && casesValue.cases) ? casesValue.cases : []).map(function (entryItemSecondaryItem?: Value) {
      return entryItemSecondaryItem && null != entryItemSecondaryItem.then ? String(entryItemSecondaryItem.then).trim() : "";
    }).filter(Boolean);
    return toArray(new Set(([] as Value[]).concat(toArray(derivedListSenary), ["Default", "Failure"])));
  
}

export function isMultiDataPointType(this: Value, fieldValueOrdered: Value) {
  const __viewContext: Value = this;
    return ["ism/deviceInput", "ism/realtimeAlarm", "ism/historyData", "ism/historyAlarm", "ism/staleDetector", "ism/historyStats"].includes(fieldValueOrdered);
  
}

export function dataPointName(this: Value, fieldValueOutgoing: Value) {
  const __viewContext: Value = this;
    return fieldValueOutgoing && __viewContext.$te && __viewContext.$te(fieldValueOutgoing) ? __viewContext.$t(fieldValueOutgoing) : fieldValueOutgoing || "";
  
}

export function normalizeDataPointConfiguration(this: Value, fieldValuePending: Value, fieldValuePreferred: Value) {
  const __viewContext: Value = this;
    var computedValueSenary = mergeRecords({}, fieldValuePreferred || {});
    if (!__viewContext.isMultiDataPointType(fieldValuePending)) return computedValueSenary;
    var selectedValueSecondaryState = Array.isArray(computedValueSenary.dataUuids) ? computedValueSenary.dataUuids : computedValueSenary.dataUuid ? [computedValueSenary.dataUuid] : [];
    return computedValueSenary.dataUuids = toArray(new Set(selectedValueSecondaryState.filter(Boolean))), delete computedValueSenary.dataUuid, computedValueSenary;
  
}

export function openDevicePointSelector(this: Value) {
  const __viewContext: Value = this;
    return flowdevicepointpickerMod.openDevicePointSelector.apply(__viewContext, arguments as Value);
  
}

export function loadOutputDeviceTree(this: Value) {
  const __viewContext: Value = this;
    return flowdevicepointpickerMod.loadOutputDeviceTree.apply(__viewContext, arguments as Value);
  
}

export function prepareOutputDeviceTree(this: Value, fieldValuePrepared: Value) {
  const __viewContext: Value = this;
    return flowdevicepointpickerMod.prepareOutputDeviceTree.apply(__viewContext, arguments as Value);
  
}

export function findOutputDevice(this: Value, fieldValuePrimary: Value, fieldValueQueued: Value) {
  const __viewContext: Value = this;
    return flowdevicepointpickerMod.findOutputDevice.apply(__viewContext, arguments as Value);
  
}

export function selectOutputDevice(this: Value, fieldValueReceived: Value) {
  const __viewContext: Value = this;
    return flowdevicepointpickerMod.selectOutputDevice.apply(__viewContext, arguments as Value);
  
}

export function loadOutputDataPoints(this: Value, fieldValueResolved: Value) {
  const __viewContext: Value = this;
    return flowdevicepointpickerMod.loadOutputDataPoints.apply(__viewContext, arguments as Value);
  
}

export function selectOutputPoint(this: Value, fieldValueSelected: Value) {
  const __viewContext: Value = this;
    return flowdevicepointpickerMod.selectOutputPoint.apply(__viewContext, arguments as Value);
  
}

export function confirmDevicePoint(this: Value) {
  const __viewContext: Value = this;
    return flowdevicepointpickerMod.confirmDevicePoint.apply(__viewContext, arguments as Value);
  
}

export function updateEdgeLabel(this: Value, getSourceCellIdValue: Value, fieldValueSecondaryTask: Value) {
  const __viewContext: Value = this;
    return flowgraphMod.updateEdgeLabel.apply(__viewContext, arguments as Value);
  
}

export function ensureEndpointEdgeRouter(this: Value, getSourceCellIdValueSecondary: Value) {
  const __viewContext: Value = this;
    return flowgraphMod.ensureEndpointEdgeRouter.apply(__viewContext, arguments as Value);
  
}

export function endpointPathTargets(this: Value, fieldValueSecondaryFrame: Value, fieldValueSecondaryTab: Value) {
  const __viewContext: Value = this;
    return flowgraphMod.endpointPathTargets.apply(__viewContext, arguments as Value);
  
}

export function setEdgeRelation(this: Value, fieldValueTertiaryEntry: Value) {
  const __viewContext: Value = this;
    return flowgraphMod.setEdgeRelation.apply(__viewContext, arguments as Value);
  
}

export function deleteSelectedEdge(this: Value) {
  const __viewContext: Value = this;
    return flowgraphMod.deleteSelectedEdge.apply(__viewContext, arguments as Value);
  
}
