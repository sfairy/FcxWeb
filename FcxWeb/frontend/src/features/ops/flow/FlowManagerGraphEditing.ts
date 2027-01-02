/* eslint-disable */
// Extracted setup logic for frontend/src/views/ops/FlowManager.vue
import { ref, computed, watch, provide, onMounted, onActivated, onBeforeUnmount, onUnmounted, onUpdated, onDeactivated, nextTick } from "vue";
import { useRoute, useRouter, onBeforeRouteLeave } from "vue-router";
import { useI18nLocale as __useI18nLocale } from "@/composables/useI18nLocale";
import { createPiniaCompat } from "@/composables/usePiniaCompat";
import { message, confirm, notification } from "@/utils/feedback";
import { eventBus } from "@/utils/event-bus";
import { createLegacyForm } from "@/composables/useForm";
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
import { getLocale } from "@/locales";
import { isSuccessCode } from "@/utils/response";

export 
type Value = ReturnType<typeof JSON.parse>;

export function clearGraphSelection(this: Value) {
  const ctx: Value = this;
    return flowgraphMod.clearGraphSelection.apply(ctx, arguments as Value);
  
}

export function getGraphSelectedCell(this: Value, fieldValue?: Value) {
  const ctx: Value = this;
    return flowgraphMod.getGraphSelectedCell.apply(ctx, arguments as Value);
  
}

export function handleFlowKeydown(this: Value, event?: Value) {
  const ctx: Value = this;
    return flowgraphMod.handleFlowKeydown.apply(ctx, arguments as Value);
  
}

export function initGraph(this: Value) {
  const ctx: Value = this;
    return flowgraphMod.initGraph.apply(ctx, arguments as Value);
  
}

export function resizeGraph(this: Value) {
  const ctx: Value = this;
    return flowgraphMod.resizeGraph.apply(ctx, arguments as Value);
  
}

export function ports(this: Value) {
  const ctx: Value = this;
    return flowgraphMod.ports.apply(ctx, arguments as Value);
  
}

export function addCondition(this: Value) {
  const ctx: Value = this;
    return flowgraphMod.addCondition.apply(ctx, arguments as Value);
  
}

export function addInput(this: Value) {
  const ctx: Value = this;
    return flowgraphMod.addInput.apply(ctx, arguments as Value);
  
}

export function addOutput(this: Value) {
  const ctx: Value = this;
    return flowgraphMod.addOutput.apply(ctx, arguments as Value);
  
}

export function loadDemo(this: Value) {
  const ctx: Value = this;
      var handleAction: Value = function () {
        ctx.graph.clearCells();
        var addConditionValue: Value = ctx.addCondition(180, 180),
          selectedValueResponse: Value = ctx.components.find(function (entryItem?: Value) {
            return "metadataTransform" === entryItem.type;
          }) || {},
          selectedValueRequest: Value = ctx.components.find(function (entryItem?: Value) {
            return "end" === entryItem.type;
          }) || {},
          addNodeValue: Value = ctx.addNode("metadataTransform", ctx.componentLabel(selectedValueResponse) || "metadataTransform", {
            mapping: {
              alarm: "\"temperature_high\""
            },
            isNew: false
          }, 450, 120, null, selectedValueResponse),
          addNodeValue2: Value = ctx.addNode("end", ctx.$t("FlowManager.demoAlarmEnd"), {}, 720, 120, null, selectedValueRequest),
          addNodeValue3: Value = ctx.addNode("end", ctx.$t("FlowManager.demoNormalEnd"), {}, 450, 300, null, selectedValueRequest);
        ctx.addDemoEdge(addConditionValue, addNodeValue, "True");
        ctx.addDemoEdge(addConditionValue, addNodeValue3, "False");
        ctx.addDemoEdge(addNodeValue, addNodeValue2, "Success");
      };
    if (!ctx.graph.getCells().length) return handleAction();
    confirm({
      title: ctx.$t("FlowManager.demoConfirm"),
      onOk: handleAction
    });
  
}

export function addDemoEdge(this: Value, recordItem?: Value, recordItem2?: Value, fieldValue?: Value) {
  const ctx: Value = this;
    var addEdgeValue: Value = ctx.graph.addEdge({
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
    return ctx.updateEdgeLabel(addEdgeValue, fieldValue), addEdgeValue;
  
}

export function addCatalogNode(this: Value, recordItem?: Value) {
  const ctx: Value = this;
      var resultRecord: Value = {};
    return (recordItem.fields || []).forEach(function (entryItem?: Value) {
      ctx.hasOfficialDefault(entryItem.defaultValue) && (resultRecord[entryItem.name] = ctx.cloneFieldValue(entryItem.defaultValue));
    }), ctx.addNode(recordItem.type, ctx.componentLabel(recordItem), resultRecord, 220 + 80 * Math.random(), 160 + 100 * Math.random(), null, recordItem);
  
}

export function startComponentDrag(this: Value, recordItem?: Value, event?: Value) {
  const ctx: Value = this;
    if (recordItem.unsafe) return event.preventDefault();
    ctx.draggingComponent = recordItem;
    event.dataTransfer.effectAllowed = "copy";
    event.dataTransfer.setData("text/plain", recordItem.type);
  
}

export function dropComponent(this: Value, event?: Value) {
  const ctx: Value = this;
      var getDataValue: Value = event.dataTransfer.getData("text/plain"),
      selectedValueOption: Value = ctx.draggingComponent || ctx.components.find(function (entryItem?: Value) {
        return entryItem.type === getDataValue;
      });
    if (ctx.draggingComponent = null, selectedValueOption && !selectedValueOption.unsafe && ctx.graph) {
      var clientToLocalValue: Value = ctx.graph.clientToLocal(event.clientX, event.clientY),
        resultRecord: Value = {};
      (selectedValueOption.fields || []).forEach(function (entryItemEntry?: Value) {
        ctx.hasOfficialDefault(entryItemEntry.defaultValue) && (resultRecord[entryItemEntry.name] = ctx.cloneFieldValue(entryItemEntry.defaultValue));
      });
      ctx.addNode(selectedValueOption.type, ctx.componentLabel(selectedValueOption), resultRecord, clientToLocalValue.x - 85, clientToLocalValue.y - 27, null, selectedValueOption);
    }
  
}

export function addNode(this: Value, fieldValue?: Value, fieldValue2?: Value, fieldValue3?: Value, fieldValue4?: Value, fieldValue5?: Value, fieldValue6?: Value, relationTypesValue?: Value, fieldValue7?: Value) {
  const ctx: Value = this;
    return flowgraphMod.addNode.apply(ctx, arguments as Value);
  
}

export function selectNode(this: Value, getDataValue?: Value) {
  const ctx: Value = this;
ctx.selectedNode = getDataValue;
    ctx.selectedEdge = null;
    var getDataValue2: Value = getDataValue.getData(),
      computedValue: Value = mergeRecords({}, getDataValue2.configuration || {});
    (getDataValue2.fields || []).forEach(function (entryItemValue?: Value) {
      !Object.prototype.hasOwnProperty.call(computedValue, entryItemValue.name) && ctx.hasOfficialDefault(entryItemValue.defaultValue) && (computedValue[entryItemValue.name] = ctx.cloneFieldValue(entryItemValue.defaultValue));
    });
    ctx.nodeForm = {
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
    ctx.syncProviderModelOptions(computedValue.provider);
    JSON.stringify(computedValue) !== JSON.stringify(getDataValue2.configuration || {}) && getDataValue.setData(mergeRecords(mergeRecords({}, getDataValue2), {}, {
      configuration: computedValue
    }));
    ctx.propertiesVisible = true;
    nextTick(function () {
      return ctx.updateNodeActionPosition();
    });
  
}

export function updateNodeActionPosition(this: Value) {
  const ctx: Value = this;
    if (ctx.graph && ctx.selectedNode && ctx.$refs.designer) {
      var localToClientValue: Value = ctx.graph.localToClient(ctx.selectedNode.getBBox()),
        getBoundingClientRectValue: Value = ctx.$refs.designer.getBoundingClientRect(),
        computedValue: Value = localToClientValue.y - getBoundingClientRectValue.top >= 52;
      ctx.nodeActionStyle = {
        "--node-action-visibility": "visible",
        "--node-action-left": "".concat(localToClientValue.x - getBoundingClientRectValue.left + localToClientValue.width / 2, "px"),
        "--node-action-top": "".concat(computedValue ? localToClientValue.y - getBoundingClientRectValue.top - 8 : localToClientValue.y - getBoundingClientRectValue.top + localToClientValue.height + 8, "px"),
        "--node-action-transform": computedValue ? "translate(-50%, -100%)" : "translate(-50%, 0)"
      };
    } else ctx.nodeActionStyle = {
      "--node-action-visibility": "hidden"
    };
  
}

export function editSelectedNode(this: Value) {
  const ctx: Value = this;
    ctx.selectedNode && (ctx.propertiesVisible = true, ctx.selectNode(ctx.selectedNode), ctx.resizeGraph());
  
}

export function runSelectedNode(this: Value, fieldValue?: Value) {
  const ctx: Value = this;
return runTask(getTaskRuntime().mark(function resolveValue() {
      var fieldValue: Value, fieldValue2: Value, fieldValue3: Value, fieldValue4: Value;
      return getTaskRuntime().wrap(function (loopCursor?: Value) {
        for (;;) switch (loopCursor.prev = loopCursor.next) {
          case 0:
            if (ctx.current && ctx.selectedNode && !ctx.selectedNodeIsEndpoint && !ctx.nodeExecuting) {
              loopCursor.next = 2;
              break;
            }
            return loopCursor.abrupt("return");
          case 2:
            if (ctx.validateRequiredFields()) {
              loopCursor.next = 4;
              break;
            }
            return loopCursor.abrupt("return");
          case 4:
            return ctx.nodeExecuting = true, ctx.nodeExecutionMode = fieldValue ? "only" : "from", loopCursor.prev = 6, loopCursor.next = 9, ctx.realtimeDebugRequest("node");
          case 9:
            if (fieldValue = loopCursor.sent) {
              loopCursor.next = 12;
              break;
            }
            return loopCursor.abrupt("return");
          case 12:
            return fieldValue2 = mergeRecords(mergeRecords({}, fieldValue), {}, {
              startNodeId: ctx.selectedNode.id,
              onlyNode: fieldValue
            }), loopCursor.next = 15, flowApi.flowTrigger(ctx.current.FlowUuid || "", fieldValue2, ctx.buildDSL());
          case 15:
            isSuccessCode((fieldValue3 = loopCursor.sent).data.code) ? message.success(ctx.$t(fieldValue ? "FlowManager.runOnlyNodeSuccess" : "FlowManager.runFromNodeSuccess")) : message.error(fieldValue3.data.msg || ctx.$t("FlowManager.nodeRunFailed"));
            loopCursor.next = 23;
            break;
          case 19:
            loopCursor.prev = 19;
            loopCursor.t0 = loopCursor.catch(6);
            fieldValue4 = loopCursor.t0.response && loopCursor.t0.response.data;
            message.error(fieldValue4 && fieldValue4.msg || loopCursor.t0.message || ctx.$t("FlowManager.nodeRunFailed"));
          case 23:
            return loopCursor.prev = 23, ctx.nodeExecuting = false, ctx.nodeExecutionMode = "", loopCursor.finish(23);
          case 27:
          case "end":
            return loopCursor.stop();
        }
      }, resolveValue, null, [[6, 19, 23, 27]]);
    }))();
  
}

export function applyNodeForm(this: Value) {
  const ctx: Value = this;
    if (ctx.selectedNode) {
      var nodeFormValue: Value = ctx.nodeForm,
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
        getDataValue: Value = ctx.selectedNode.getData(),
        resolveNodeRelationTypesValue: Value = ctx.resolveNodeRelationTypes(typeValue, configurationValue, ctx.nodeForm.relationTypes || getDataValue.relationTypes, relationTypeDynamicsValue);
      ctx.nodeForm.relationTypes = resolveNodeRelationTypesValue;
      ctx.selectedNode.setData(mergeRecords(mergeRecords({}, getDataValue), {}, {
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
      ctx.selectedNode.attr("label/text", nameValue);
    }
  
}

export function resolveNodeRelationTypes(this: Value, fieldValue?: Value, casesValue?: Value, fieldValue2?: Value, fieldValue3?: Value) {
  const ctx: Value = this;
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
  const ctx: Value = this;
    return ["fcxweb/deviceInput", "fcxweb/realtimeAlarm", "fcxweb/historyData", "fcxweb/historyAlarm", "fcxweb/staleDetector", "fcxweb/historyStats"].includes(fieldValue);
  
}

export function dataPointName(this: Value, fieldValue?: Value) {
  const ctx: Value = this;
    return fieldValue && ctx.$te && ctx.$te(fieldValue) ? ctx.$t(fieldValue) : fieldValue || "";
  
}

export function normalizeDataPointConfiguration(this: Value, fieldValue?: Value, fieldValue2?: Value) {
  const ctx: Value = this;
    var computedValue: Value = mergeRecords({}, fieldValue2 || {});
    if (!ctx.isMultiDataPointType(fieldValue)) return computedValue;
    var selectedValueState: Value = Array.isArray(computedValue.dataUuids) ? computedValue.dataUuids : computedValue.dataUuid ? [computedValue.dataUuid] : [];
    return computedValue.dataUuids = toArray(new Set(selectedValueState.filter(Boolean))), delete computedValue.dataUuid, computedValue;
  
}

export function openDevicePointSelector(this: Value) {
  const ctx: Value = this;
    return flowdevicepointpickerMod.openDevicePointSelector.apply(ctx, arguments as Value);
  
}

export function loadOutputDeviceTree(this: Value) {
  const ctx: Value = this;
    return flowdevicepointpickerMod.loadOutputDeviceTree.apply(ctx, arguments as Value);
  
}

export function prepareOutputDeviceTree(this: Value, fieldValue?: Value) {
  const ctx: Value = this;
    return flowdevicepointpickerMod.prepareOutputDeviceTree.apply(ctx, arguments as Value);
  
}

export function findOutputDevice(this: Value, fieldValue?: Value, fieldValue2?: Value) {
  const ctx: Value = this;
    return flowdevicepointpickerMod.findOutputDevice.apply(ctx, arguments as Value);
  
}

export function selectOutputDevice(this: Value, fieldValue?: Value) {
  const ctx: Value = this;
    return flowdevicepointpickerMod.selectOutputDevice.apply(ctx, arguments as Value);
  
}

export function loadOutputDataPoints(this: Value, fieldValue?: Value) {
  const ctx: Value = this;
    return flowdevicepointpickerMod.loadOutputDataPoints.apply(ctx, arguments as Value);
  
}

export function selectOutputPoint(this: Value, fieldValue?: Value) {
  const ctx: Value = this;
    return flowdevicepointpickerMod.selectOutputPoint.apply(ctx, arguments as Value);
  
}

export function confirmDevicePoint(this: Value) {
  const ctx: Value = this;
    return flowdevicepointpickerMod.confirmDevicePoint.apply(ctx, arguments as Value);
  
}

export function updateEdgeLabel(this: Value, getSourceCellIdValue: Value, fieldValueTask?: Value) {
  const ctx: Value = this;
    return flowgraphMod.updateEdgeLabel.apply(ctx, arguments as Value);
  
}

export function ensureEndpointEdgeRouter(this: Value, getSourceCellIdValue?: Value) {
  const ctx: Value = this;
    return flowgraphMod.ensureEndpointEdgeRouter.apply(ctx, arguments as Value);
  
}

export function endpointPathTargets(this: Value, fieldValueFrame?: Value, fieldValueTab?: Value) {
  const ctx: Value = this;
    return flowgraphMod.endpointPathTargets.apply(ctx, arguments as Value);
  
}

export function setEdgeRelation(this: Value, fieldValueEntry?: Value) {
  const ctx: Value = this;
    return flowgraphMod.setEdgeRelation.apply(ctx, arguments as Value);
  
}

export function deleteSelectedEdge(this: Value) {
  const ctx: Value = this;
    return flowgraphMod.deleteSelectedEdge.apply(ctx, arguments as Value);
  
}
