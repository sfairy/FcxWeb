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
import type { DynamicValue } from "@/types/dynamic";
type Value = ReturnType<typeof JSON.parse>;
import { setProperty as __setProperty, deleteProperty as __deleteProperty } from "@/utils/common/collection";
import { getLocale as __getLocale } from "@/locales";

import * as flowManagerWorkspaceMod from "./FlowManagerWorkspace";
import * as flowManagerDebuggerMod from "./FlowManagerDebugger";
import * as flowManagerGraphEditingMod from "./FlowManagerGraphEditing";
import * as flowManagerFormModelMod from "./FlowManagerFormModel";
import * as flowManagerPersistenceMod from "./FlowManagerPersistence";
export function useOpsFlowManagerLogic(__emitDecl?: Value) {
  function __getPath(obj: Value, pathValue: string): Value {const parts = pathValue.split(".");let cur = obj;for (const part of parts) {if (cur == null) return undefined;cur = cur[part];}return cur;}
  const __route = __useRoute();
  const __router = __useRouter();
  const { t: __t, te: __te, locale: __locale } = __useI18nLocale();
  const __vuex = __createPiniaCompat();
  const __form_ref_form = __ref(null);
  const form = __createLegacyForm({ formRef: __form_ref_form }) as unknown as Record<string, Value>;
  const __ref_designer = __ref(null);
  const __ref_graph = __ref(null);
  const graph = __ref<Value>(undefined);
  const flows = __ref<Value>(undefined);
  const components = __ref<Value>(undefined);
  const current = __ref<Value>(undefined);
  const selectedNode = __ref<Value>(undefined);
  const selectedEdge = __ref<Value>(undefined);
  const draggingComponent = __ref<Value>(undefined);
  const editorVisible = __ref<Value>(undefined);
  const nodeForm = __ref<Value>(undefined);
  const loading = __ref<Value>(undefined);
  const saving = __ref<Value>(undefined);
  const paletteSearch = __ref<Value>(undefined);
  const paletteCollapsed = __ref<Value>(undefined);
  const selectedCategory = __ref<Value>(undefined);
  const flowDrawer = __ref<Value>(undefined);
  const propertiesVisible = __ref<Value>(undefined);
  const debugVisible = __ref<Value>(undefined);
  const debugging = __ref<Value>(undefined);
  const debugStatus = __ref<Value>(undefined);
  const debugEvents = __ref<Value>(undefined);
  const debugResponse = __ref<Value>(undefined);
  const debugTrace = __ref<Value>(undefined);
  const debugInputLoading = __ref<Value>(undefined);
  const debugInputs = __ref<Value>(undefined);
  const debugInputKey = __ref<Value>(undefined);
  const debugPlaybackSteps = __ref<Value>(undefined);
  const debugPlaybackIndex = __ref<Value>(undefined);
  const debugPlaybackState = __ref<Value>(undefined);
  const debugPlaybackTimer = __ref<Value>(undefined);
  const debugPlaybackActiveEdges = __ref<Value>(undefined);
  const nodeActionStyle = __ref<Value>(undefined);
  const nodeExecuting = __ref<Value>(undefined);
  const nodeExecutionMode = __ref<Value>(undefined);
  const quickEditVisible = __ref<Value>(undefined);
  const quickEditing = __ref<Value>(undefined);
  const quickEditForm = __ref<Value>(undefined);
  const endpointRouterVisible = __ref<Value>(undefined);
  const endpointRouterEditing = __ref<Value>(undefined);
  const endpointRouterIndex = __ref<Value>(undefined);
  const endpointRouterForm = __ref<Value>(undefined);
  const devicePointVisible = __ref<Value>(undefined);
  const deviceCatalogLoading = __ref<Value>(undefined);
  const outputDeviceTree = __ref<Value>(undefined);
  const outputDataPoints = __ref<Value>(undefined);
  const devicePointForm = __ref<Value>(undefined);
  const standaloneDesigner = __computed(function () {
    return __state.$route && "FlowDesigner" === __state.$route.name;
  });
  const debugDrawerWidth = __computed(function () {
    return "undefined" != typeof window && window.innerWidth < 1100 ? "96%" : 920;
  });
  const debugPlaybackLabel = __computed(function () {
    var memberValue = __state.debugPlaybackSteps[__state.debugPlaybackIndex];
    if (!memberValue) return __state.$t("FlowManager.playbackReady");
    var debugNodeNameValue = __state.debugNodeName(memberValue.nodeId);
    return "completed" === __state.debugPlaybackState ? __state.$t("FlowManager.playbackCompleted") : "route" === memberValue.type && memberValue.relation ? "".concat(debugNodeNameValue, " · ").concat(__state.relationText(memberValue.relation, memberValue.nodeId)) : __state.$t("FlowManager.playbackAtNode", {
      node: debugNodeNameValue
    });
  });
  const debugResponseText = __computed(function () {
    return __state.debugResponse ? __state.formatDebugValue(__state.debugResponse) : "";
  });
  const debugSelectedInput = __computed(function () {
    var componentInstance = __state;
    return __state.debugInputs.find(function (entryItem?: Value) {
      return entryItem.key === componentInstance.debugInputKey;
    }) || null;
  });
  const debugSelectedPayload = __computed(function () {
    var debugSelectedInputValue = __state.debugSelectedInput;
    return debugSelectedInputValue && debugSelectedInputValue.available ? debugSelectedInputValue.eventPayload ? debugSelectedInputValue.eventPayload : {
      deviceUuid: debugSelectedInputValue.deviceUuid,
      deviceName: debugSelectedInputValue.deviceName || "",
      dataUuid: debugSelectedInputValue.dataUuid,
      dataName: debugSelectedInputValue.dataName || "",
      value: debugSelectedInputValue.value
    } : null;
  });
  const debugSelectedPreview = __computed(function () {
    var debugSelectedInputValue = __state.debugSelectedInput;
    return debugSelectedInputValue ? ["historyData", "historyAlarm"].includes(debugSelectedInputValue.sourceType) ? {
      sourceNodeId: debugSelectedInputValue.nodeId,
      configuration: debugSelectedInputValue.queryConfiguration
    } : __state.debugSelectedPayload : null;
  });
  const debugTraceGroups = __computed(function () {
    var itemList: Value[] = [];
    return (__state.debugEvents || []).forEach(function (entryItem) {
      var normalizedText = String(entryItem.flowType || "").toUpperCase();
      if ("IN" !== normalizedText) {
        for (var literalValue: Value = null, computedValue = itemList.length - 1; computedValue >= 0; computedValue -= 1) if (itemList[computedValue].nodeId === entryItem.nodeId && !itemList[computedValue].output) {
          literalValue = itemList[computedValue];
          break;
        }
        literalValue || (literalValue = {
          nodeId: entryItem.nodeId,
          input: null,
          output: null,
          logs: [],
          relation: "",
          error: ""
        }, itemList.push(literalValue));
        "OUT" === normalizedText ? (literalValue.output = entryItem, literalValue.relation = entryItem.relation || "") : literalValue.logs.push(entryItem);
        entryItem.error && (literalValue.error = entryItem.error);
      } else itemList.push({
        nodeId: entryItem.nodeId,
        input: entryItem,
        output: null,
        logs: [],
        relation: "",
        error: entryItem.error || ""
      });
    }), itemList;
  });
  const deviceDataBindingNode = __computed(function () {
    return ["fcxweb/deviceInput", "fcxweb/deviceOutput", "fcxweb/realtimeAlarm", "fcxweb/historyData", "fcxweb/historyAlarm", "fcxweb/writeAndConfirm", "fcxweb/deviceStatusInput", "fcxweb/staleDetector", "fcxweb/derivedDataOutput", "fcxweb/alarmAction", "fcxweb/historyStats"].includes(__state.nodeForm.type);
  });
  const deviceDataMultiSelect = __computed(function () {
    return ["fcxweb/deviceInput", "fcxweb/realtimeAlarm", "fcxweb/historyData", "fcxweb/historyAlarm", "fcxweb/staleDetector", "fcxweb/historyStats"].includes(__state.nodeForm.type);
  });
  const deviceOnlyBindingNode = __computed(function () {
    return "fcxweb/deviceStatusInput" === __state.nodeForm.type;
  });
  const selectedNodeIsEndpoint = __computed(function () {
    return Boolean(__state.selectedNode && "ec" === (__state.selectedNode.getData() || {}).componentKind);
  });
  const flowRuleChainOptions = __computed(function () {
    return (__state.flows || []).map(function (entryItem) {
      var selectedValue = entryItem.AdditionalInfo || entryItem.additionalInfo || {},
        inputSchemaValue = selectedValue.inputSchema;
      return {
        value: entryItem.FlowUuid,
        label: entryItem.Name || entryItem.FlowUuid,
        description: entryItem.Description || selectedValue.description || "",
        parameters: "string" == typeof inputSchemaValue ? inputSchemaValue : inputSchemaValue ? JSON.stringify(inputSchemaValue, null, 2) : "{}"
      };
    });
  });
  const flowNodeOptions = __computed(function () {
    var componentInstance = __state;
    return __state.graph ? __state.graph.getNodes().filter(function (entryItem) {
      return !componentInstance.selectedNode || entryItem.id !== componentInstance.selectedNode.id;
    }).map(function (entryItem) {
      var endpointMap = entryItem.getData() || {};
      return {
        value: entryItem.id,
        label: endpointMap.name || endpointMap.type || entryItem.id
      };
    }) : [];
  });
  const endpointRouterFields = __computed(function () {
    if (!__state.selectedNodeIsEndpoint || !__state.nodeForm.routerForm || __state.nodeForm.routerForm.hide) return [];
    var routerFormValue = __state.nodeForm.routerForm,
      secondaryUuidList: Value[] = [];
    return routerFormValue.from && routerFormValue.from.path && routerFormValue.from.path.name && secondaryUuidList.push(routerFormValue.from.path), secondaryUuidList;
  });
  const nodePrimaryRefField = __computed(function () {
    return (__state.nodeForm.fields || []).find(function (entryItem) {
      return entryItem && "primary" === entryItem.ref;
    }) || null;
  });
  const nodeRefMode = __computed(function () {
    var nodePrimaryRefFieldValue = __state.nodePrimaryRefField,
      selectedValue = nodePrimaryRefFieldValue && __state.nodeForm.configuration && __state.nodeForm.configuration[nodePrimaryRefFieldValue.name];
    return selectedValue && String(selectedValue).startsWith("ref://") ? "shared" : "custom";
  });
  const sharedRefId = __computed(function () {
    var nodePrimaryRefFieldValue = __state.nodePrimaryRefField,
      selectedValue = nodePrimaryRefFieldValue && __state.nodeForm.configuration && __state.nodeForm.configuration[nodePrimaryRefFieldValue.name];
    return selectedValue && String(selectedValue).startsWith("ref://") ? String(selectedValue).slice(6) : "";
  });
  const sharedRefOptions = __computed(function () {
    var nodePrimaryRefFieldValue = __state.nodePrimaryRefField;
    if (!nodePrimaryRefFieldValue) return [];
    if (Array.isArray(nodePrimaryRefFieldValue.refCanvasEndpoints) && nodePrimaryRefFieldValue.refCanvasEndpoints.length) return __state.fieldNodeOptions(nodePrimaryRefFieldValue);
    var selectedValue = nodePrimaryRefFieldValue.component && nodePrimaryRefFieldValue.component.options;
    return Array.isArray(selectedValue) ? selectedValue.map(function (entryItem) {
      return "object" === typeOfValue(entryItem) ? entryItem : {
        label: entryItem,
        value: entryItem
      };
    }) : [];
  });
  const endpointRouterConfiguration = __computed(function () {
    var selectedValue = __state.nodeForm.routers && __state.nodeForm.routers[0] || {};
    return {
      path: selectedValue.from && null != selectedValue.from.path ? selectedValue.from.path : "",
      params: Array.isArray(selectedValue.params) ? selectedValue.params : []
    };
  });
  const endpointRouteVisible = __computed(function () {
    return Boolean(__state.selectedNodeIsEndpoint && __state.nodeForm.routerForm && !__state.nodeForm.routerForm.hide);
  });
  const endpointRoutePathLabel = __computed(function () {
    var selectedValue = __state.nodeForm.routerForm && __state.nodeForm.routerForm.from && __state.nodeForm.routerForm.from.path;
    return __state.fieldText(selectedValue || {
      name: "path",
      label: "Path"
    }, "label") || "Path";
  });
  const endpointHttpMethods = __computed(function () {
    return ["POST", "GET", "DELETE", "PUT", "PATCH"];
  });
  const endpointMethod = __computed(function () {
    return __state.endpointRouterConfiguration.params[0] || "POST";
  });
  const endpointFromProcessors = __computed(function () {
    var selectedValue = __state.nodeForm.routers && __state.nodeForm.routers[0];
    return selectedValue && selectedValue.from && Array.isArray(selectedValue.from.processors) ? selectedValue.from.processors : [];
  });
  const endpointToProcessors = __computed(function () {
    var selectedValue = __state.nodeForm.routers && __state.nodeForm.routers[0];
    return selectedValue && selectedValue.to && Array.isArray(selectedValue.to.processors) ? selectedValue.to.processors : [];
  });
  const endpointShowFromProcessors = __computed(function () {
    var selectedValue = __state.nodeForm.routerForm && __state.nodeForm.routerForm.from && __state.nodeForm.routerForm.from.processors;
    return Boolean(__state.endpointRouteVisible && (!selectedValue || true !== selectedValue.hide));
  });
  const endpointShowToProcessors = __computed(function () {
    var selectedValue = __state.nodeForm.routerForm && __state.nodeForm.routerForm.to && __state.nodeForm.routerForm.to.processors;
    return Boolean(__state.endpointRouteVisible && (!selectedValue || true !== selectedValue.hide));
  });
  const endpointWait = __computed(function () {
    var selectedValue = __state.nodeForm.routers && __state.nodeForm.routers[0];
    return Boolean(selectedValue && selectedValue.to && selectedValue.to.wait);
  });
  const endpointScheduleMessage = __computed(function () {
    return __state.endpointRouterConfiguration.params[0] || "";
  });
  const endpointScheduleType = __computed(function () {
    return __state.endpointRouterConfiguration.params[1] || "";
  });
  const endpointMcpDescription = __computed(function () {
    var selectedValue = __state.nodeForm.routers && __state.nodeForm.routers[0];
    return selectedValue && (Array.isArray(selectedValue.params) && selectedValue.params[0] || selectedValue.from && selectedValue.from.desc || selectedValue.from && selectedValue.from.configuration && selectedValue.from.configuration.description) || "";
  });
  const endpointMcpInputSchema = __computed(function () {
    var selectedValue = __state.nodeForm.routers && __state.nodeForm.routers[0];
    return selectedValue && (Array.isArray(selectedValue.params) && selectedValue.params[1] || selectedValue.from && selectedValue.from.inputSchema) || "";
  });
  const fieldLabeler = __computed(function () {
    var componentInstance = __state;
    return function (fieldValue, fieldValue2) {
      return componentInstance.fieldText(fieldValue, fieldValue2);
    };
  });
  const fieldOptionLabeler = __computed(function () {
    var componentInstance = __state;
    return function (fieldValue, fieldValue2) {
      return componentInstance.fieldOptionText(fieldValue, fieldValue2);
    };
  });
  const deviceDataPointFieldLabel = __computed(function () {
    var selectedValue = ({
      "fcxweb/deviceInput": "inputDataPoint",
      "fcxweb/deviceOutput": "outputDataPoint",
      "fcxweb/realtimeAlarm": "alarmDataPoint",
      "fcxweb/historyData": "historyDataPoint",
      "fcxweb/historyAlarm": "historyAlarmDataPoint",
      "fcxweb/deviceStatusInput": "statusDevice",
      "fcxweb/staleDetector": "staleDataPoint",
      "fcxweb/historyStats": "historyStatsDataPoint"
    } as Record<string, Value>)[__state.nodeForm.type] || "targetDataPoint";
    return __state.$t("FlowManager.".concat(selectedValue));
  });
  const deviceDataPointHelp = __computed(function () {
    var selectedValue = ({
      "fcxweb/deviceInput": "inputDataPointHelp",
      "fcxweb/deviceOutput": "outputDataPointHelp",
      "fcxweb/realtimeAlarm": "alarmDataPointHelp",
      "fcxweb/historyData": "historyDataPointHelp",
      "fcxweb/historyAlarm": "historyAlarmDataPointHelp",
      "fcxweb/deviceStatusInput": "statusDeviceHelp",
      "fcxweb/staleDetector": "staleDataPointHelp",
      "fcxweb/historyStats": "historyStatsDataPointHelp"
    } as Record<string, Value>)[__state.nodeForm.type] || "targetDataPointHelp";
    return __state.$t("FlowManager.".concat(selectedValue));
  });
  const deviceDataPointPlaceholder = __computed(function () {
    var selectedValue = ({
      "fcxweb/deviceInput": "selectInputDataPoint",
      "fcxweb/deviceOutput": "selectOutputDataPoint",
      "fcxweb/realtimeAlarm": "selectAlarmDataPoint",
      "fcxweb/historyData": "selectHistoryDataPoint",
      "fcxweb/historyAlarm": "selectHistoryAlarmDataPoint",
      "fcxweb/deviceStatusInput": "selectStatusDevice",
      "fcxweb/staleDetector": "selectStaleDataPoint",
      "fcxweb/historyStats": "selectHistoryStatsDataPoint"
    } as Record<string, Value>)[__state.nodeForm.type] || "selectTargetDataPoint";
    return __state.$t("FlowManager.".concat(selectedValue));
  });
  const visibleNodeFields = __computed(function () {
    var componentInstance = __state,
      derivedList = (__state.nodeForm.fields || []).filter(function (entryItem) {
        return !entryItem.hide && componentInstance.isFieldVisible(entryItem) && (!componentInstance.isPrimaryRefField(entryItem) || "custom" === componentInstance.nodeRefMode);
      });
    return __state.deviceDataBindingNode ? derivedList.filter(function (entryItem) {
      return !["deviceUuid", "dataUuid", "dataUuids"].includes(entryItem.name);
    }) : derivedList;
  });
  const deviceDataPointDisplay = __computed(function () {
    var componentInstance = __state;
    if (!__state.deviceDataBindingNode) return "";
    var selectedValue = __state.nodeForm.additionalInfo || {},
      selectedValue2 = selectedValue.deviceDataBinding || selectedValue.deviceOutputBinding || {},
      selectedValue3 = Array.isArray(selectedValue2.dataPoints) ? selectedValue2.dataPoints : [];
    if (selectedValue2.deviceName && selectedValue3.length) return "".concat(selectedValue2.deviceName, " / ").concat(selectedValue3.map(function (entryItem) {
      return componentInstance.dataPointName(entryItem.dataName);
    }).filter(Boolean).join("、"));
    if (selectedValue2.deviceName && selectedValue2.dataName) return "".concat(selectedValue2.deviceName, " / ").concat(__state.dataPointName(selectedValue2.dataName));
    var selectedValue4 = __state.nodeForm.configuration || {};
    return __state.deviceOnlyBindingNode && selectedValue4.deviceUuid ? selectedValue2.deviceName || __state.$t("FlowManager.selectedDevice") : selectedValue4.deviceUuid && Array.isArray(selectedValue4.dataUuids) && selectedValue4.dataUuids.length ? __state.$t("FlowManager.selectedDataPoints", {
      count: selectedValue4.dataUuids.length
    }) : selectedValue4.deviceUuid && selectedValue4.dataUuid ? __state.$t("FlowManager.selectedDataPoint") : "";
  });
  const flowColumns = __computed(function () {
    return [{
      title: __state.$t("FlowManager.flowName"),
      dataIndex: "Name",
      width: 220
    }, {
      title: __state.$t("FlowManager.description"),
      dataIndex: "Description",
      width: 240
    }, {
      title: __state.$t("FlowManager.version"),
      dataIndex: "Version",
      width: 100
    }, {
      title: __state.$t("FlowManager.status"),
      dataIndex: "Status",
      width: 120,
      scopedSlots: {
        customRender: "status"
      }
    }, {
      title: __state.$t("FlowManager.updatedAt"),
      dataIndex: "UpdatedAt",
      width: 190,
      scopedSlots: {
        customRender: "updatedAt"
      }
    }, {
      title: __state.$t("tableCommon.operation"),
      width: 250,
      scopedSlots: {
        customRender: "operation"
      }
    }];
  });
  const catalogCategories = __computed(function () {
    var componentInstance = __state,
      resultRecord: Record<string, Value> = {};
    __state.components.forEach(function (entryItem) {
      var componentCategoryValue = componentInstance.componentCategory(entryItem);
      resultRecord[componentCategoryValue] = (resultRecord[componentCategoryValue] || 0) + 1;
    });
    var aiProviders = ["fcxweb", "endpoint", "common", "filter", "transform", "flow", "action", "external", "ai", "ci", "iot", "stats", "storage", "file", "knowledge", "other"];
    return Object.keys(resultRecord).sort(function (leftItem?: Value, leftItem2) {
      var indexOfValue = aiProviders.indexOf(leftItem),
        indexOfValue2 = aiProviders.indexOf(leftItem2);
      return (indexOfValue < 0 ? aiProviders.length : indexOfValue) - (indexOfValue2 < 0 ? aiProviders.length : indexOfValue2);
    }).map(function (entryItem) {
      return {
        category: entryItem,
        count: resultRecord[entryItem]
      };
    });
  });
  const activeCatalogCategory = __computed(function () {
    return __state.selectedCategory || __state.catalogCategories[0] && __state.catalogCategories[0].category || "other";
  });
  const activeCatalogTitle = __computed(function () {
    return __state.paletteSearch.trim() ? __state.$t("FlowManager.searchComponents") : __state.categoryLabel(__state.activeCatalogCategory);
  });
  const visibleComponents = __computed(function () {
    var componentInstance = __state,
      normalizedText = __state.paletteSearch.trim().toLowerCase();
    return __state.components.filter(function (entryItem) {
      return !(!normalizedText && componentInstance.componentCategory(entryItem) !== componentInstance.activeCatalogCategory) && (!normalizedText || "".concat(componentInstance.componentLabel(entryItem), " ").concat(entryItem.type, " ").concat(entryItem.category, " ").concat(entryItem.sourceCategory).toLowerCase().includes(normalizedText));
    }).sort(function (leftItem, leftItem2) {
      return componentInstance.componentLabel(leftItem).localeCompare(componentInstance.componentLabel(leftItem2));
    });
  });
  const edgeRelation = __computed(function () {
    return __state.selectedEdge ? (__state.selectedEdge.getData() || {}).relation || "Success" : "";
  });
  const edgeRelations = __computed(function () {
    var componentInstance = __state;
    if (!__state.selectedEdge) return [];
    var getCellByIdValue = __state.graph.getCellById(__state.selectedEdge.getSourceCellId()),
      selectedValue = getCellByIdValue && (getCellByIdValue.getData() || {});
    if (selectedValue && "ec" === selectedValue.componentKind) {
      var valueSet = new Set(__state.graph.getEdges().filter(function (entryItem) {
          return entryItem !== componentInstance.selectedEdge && entryItem.getSourceCellId() === getCellByIdValue.id;
        }).map(function (entryItem) {
          return (entryItem.getData() || {}).routerId;
        }).filter(Boolean)),
        selectedValue2 = Array.isArray(selectedValue.routers) ? selectedValue.routers.map(function (entryItem) {
          return entryItem && entryItem.id;
        }).filter(function (entryItem) {
          return entryItem && !valueSet.has(entryItem);
        }) : [];
      return __state.edgeRelation && !selectedValue2.includes(__state.edgeRelation) && selectedValue2.push(__state.edgeRelation), selectedValue2;
    }
    var selectedValue3 = selectedValue && selectedValue.relationTypes,
      selectedValue4 = selectedValue3 && selectedValue3.length ? toArray(selectedValue3) : ["Success", "Failure"];
    return __state.edgeRelation && !selectedValue4.includes(__state.edgeRelation) && selectedValue4.push(__state.edgeRelation), selectedValue4;
  });
  const edgeRelationAllowCreate = __computed(function () {
    if (!__state.selectedEdge || !__state.graph) return false;
    var getCellByIdValue = __state.graph.getCellById(__state.selectedEdge.getSourceCellId()),
      selectedValue = getCellByIdValue && (getCellByIdValue.getData() || {});
    return Boolean(selectedValue && (selectedValue.relationTypeAllowCreate || !Array.isArray(selectedValue.relationTypes) || !selectedValue.relationTypes.length));
  });
    function clearGraphSelection() {
    return flowManagerGraphEditingMod.clearGraphSelection.apply(__state, arguments as Value);
  }
    function getGraphSelectedCell(fieldValue) {
    return flowManagerGraphEditingMod.getGraphSelectedCell.apply(__state, arguments as Value);
  }
    function handleFlowKeydown(event) {
    return flowManagerGraphEditingMod.handleFlowKeydown.apply(__state, arguments as Value);
  }
    function initGraph() {
    return flowManagerGraphEditingMod.initGraph.apply(__state, arguments as Value);
  }
    function loadComponents() {
    return flowManagerWorkspaceMod.loadComponents.apply(__state, arguments as Value);
  }
    function refresh() {
    return flowManagerWorkspaceMod.refresh.apply(__state, arguments as Value);
  }
    function showEditor(fieldValue) {
    return flowManagerWorkspaceMod.showEditor.apply(__state, arguments as Value);
  }
    function resizeGraph() {
    return flowManagerGraphEditingMod.resizeGraph.apply(__state, arguments as Value);
  }
    function togglePalette() {
    return flowManagerWorkspaceMod.togglePalette.apply(__state, arguments as Value);
  }
    function toggleProperties() {
    return flowManagerWorkspaceMod.toggleProperties.apply(__state, arguments as Value);
  }
    function selectCategory(fieldValue) {
    return flowManagerWorkspaceMod.selectCategory.apply(__state, arguments as Value);
  }
    function closeEditor() {
    return flowManagerWorkspaceMod.closeEditor.apply(__state, arguments as Value);
  }
    function newFlow() {
    return flowManagerWorkspaceMod.newFlow.apply(__state, arguments as Value);
  }
    function createNewFlow() {
    return flowManagerWorkspaceMod.createNewFlow.apply(__state, arguments as Value);
  }
    function openFlow(flowUuidValue: Value) {
    return flowManagerWorkspaceMod.openFlow.apply(__state, arguments as Value);
  }
    function loadFlow(flowUuidValue) {
    return flowManagerWorkspaceMod.loadFlow.apply(__state, arguments as Value);
  }
    function openDesigner(fieldValue) {
    return flowManagerWorkspaceMod.openDesigner.apply(__state, arguments as Value);
  }
    function openHelp() {
    return flowManagerWorkspaceMod.openHelp.apply(__state, arguments as Value);
  }
    function openDebug() {
    return flowManagerDebuggerMod.openDebug.apply(__state, arguments as Value);
  }
    function closeDebug() {
    return flowManagerDebuggerMod.closeDebug.apply(__state, arguments as Value);
  }
    function startDebugRealtimeListener() {
    return flowManagerDebuggerMod.startDebugRealtimeListener.apply(__state, arguments as Value);
  }
    function stopDebugRealtimeListener() {
    return flowManagerDebuggerMod.stopDebugRealtimeListener.apply(__state, arguments as Value);
  }
    function handleDebugRealtimePush(deviceUuidValue: Value) {
    return flowManagerDebuggerMod.handleDebugRealtimePush.apply(__state, arguments as Value);
  }
    function handleDebugRealtimeAlarm(deviceUuidValue) {
    return flowManagerDebuggerMod.handleDebugRealtimeAlarm.apply(__state, arguments as Value);
  }
    function alarmDebugPayload(fieldValue, dataUuidValue: Value, fieldValue2) {
    return flowManagerDebuggerMod.alarmDebugPayload.apply(__state, arguments as Value);
  }
    function debugInputBindings() {
    return flowManagerDebuggerMod.debugInputBindings.apply(__state, arguments as Value);
  }
    function refreshDebugInputs() {
    return flowManagerDebuggerMod.refreshDebugInputs.apply(__state, arguments as Value);
  }
    function normalizeRealtimeValue(trimValue: Value) {
    return flowManagerDebuggerMod.normalizeRealtimeValue.apply(__state, arguments as Value);
  }
    function debugInputLabel(deviceNameValue: Value) {
    return flowManagerDebuggerMod.debugInputLabel.apply(__state, arguments as Value);
  }
    function displayRealtimeValue(selectedRecord: Value) {
    return flowManagerDebuggerMod.displayRealtimeValue.apply(__state, arguments as Value);
  }
    function debugInputValueLabel(sourceTypeValue: Value) {
    return flowManagerDebuggerMod.debugInputValueLabel.apply(__state, arguments as Value);
  }
    function realtimeDebugRequest() {
    return flowManagerDebuggerMod.realtimeDebugRequest.apply(__state, arguments as Value);
  }
    function aggregateDebugRequests(traceIdValue: Value) {
    return flowManagerDebuggerMod.aggregateDebugRequests.apply(__state, arguments as Value);
  }
    function runDebug() {
    return flowManagerDebuggerMod.runDebug.apply(__state, arguments as Value);
  }
    function parseDebugPayload(fieldValue) {
    return flowManagerDebuggerMod.parseDebugPayload.apply(__state, arguments as Value);
  }
    function formatDebugPayload(fieldValue) {
    return flowManagerDebuggerMod.formatDebugPayload.apply(__state, arguments as Value);
  }
    function formatDebugValue(fieldValue) {
    return flowManagerDebuggerMod.formatDebugValue.apply(__state, arguments as Value);
  }
    function debugNodeData(fieldValue) {
    return flowManagerDebuggerMod.debugNodeData.apply(__state, arguments as Value);
  }
    function debugNodeName(fieldValue) {
    return flowManagerDebuggerMod.debugNodeName.apply(__state, arguments as Value);
  }
    function debugNodeType(fieldValue) {
    return flowManagerDebuggerMod.debugNodeType.apply(__state, arguments as Value);
  }
    function debugDuration(inputValue: Value) {
    return flowManagerDebuggerMod.debugDuration.apply(__state, arguments as Value);
  }
    function debugTraceIcon(errorValue: Value) {
    return flowManagerDebuggerMod.debugTraceIcon.apply(__state, arguments as Value);
  }
    function debugTraceClass(errorValue) {
    return flowManagerDebuggerMod.debugTraceClass.apply(__state, arguments as Value);
  }
    function debugRelationColor(fieldValue, fieldValue2) {
    return flowManagerDebuggerMod.debugRelationColor.apply(__state, arguments as Value);
  }
    function buildDebugPlaybackSteps() {
    return flowManagerDebuggerMod.buildDebugPlaybackSteps.apply(__state, arguments as Value);
  }
    function debugPlaybackColor(errorValue) {
    return flowManagerDebuggerMod.debugPlaybackColor.apply(__state, arguments as Value);
  }
    function debugCellView(fieldValue) {
    return flowManagerDebuggerMod.debugCellView.apply(__state, arguments as Value);
  }
    function clearDebugPlaybackClasses() {
    return flowManagerDebuggerMod.clearDebugPlaybackClasses.apply(__state, arguments as Value);
  }
    function resetDebugPlaybackVisuals() {
    return flowManagerDebuggerMod.resetDebugPlaybackVisuals.apply(__state, arguments as Value);
  }
    function stopDebugPlaybackTimer() {
    return flowManagerDebuggerMod.stopDebugPlaybackTimer.apply(__state, arguments as Value);
  }
    function startDebugPlayback() {
    return flowManagerDebuggerMod.startDebugPlayback.apply(__state, arguments as Value);
  }
    function playNextDebugStep() {
    return flowManagerDebuggerMod.playNextDebugStep.apply(__state, arguments as Value);
  }
    function applyDebugPlaybackStep(recordItem) {
    return flowManagerDebuggerMod.applyDebugPlaybackStep.apply(__state, arguments as Value);
  }
    function settleDebugPlaybackStep(nodeIdValue: Value) {
    return flowManagerDebuggerMod.settleDebugPlaybackStep.apply(__state, arguments as Value);
  }
    function setDebugPlaybackPaused(fieldValue) {
    return flowManagerDebuggerMod.setDebugPlaybackPaused.apply(__state, arguments as Value);
  }
    function toggleDebugPlayback() {
    return flowManagerDebuggerMod.toggleDebugPlayback.apply(__state, arguments as Value);
  }
    function replayDebugPlayback() {
    return flowManagerDebuggerMod.replayDebugPlayback.apply(__state, arguments as Value);
  }
    function clearDebugPlayback() {
    return flowManagerDebuggerMod.clearDebugPlayback.apply(__state, arguments as Value);
  }
    function openQuickEdit(flowUuidValue) {
    return flowManagerWorkspaceMod.openQuickEdit.apply(__state, arguments as Value);
  }
    function saveQuickEdit() {
    return flowManagerWorkspaceMod.saveQuickEdit.apply(__state, arguments as Value);
  }
    function ports() {
    return flowManagerGraphEditingMod.ports.apply(__state, arguments as Value);
  }
    function addCondition() {
    return flowManagerGraphEditingMod.addCondition.apply(__state, arguments as Value);
  }
    function addInput() {
    return flowManagerGraphEditingMod.addInput.apply(__state, arguments as Value);
  }
    function addOutput() {
    return flowManagerGraphEditingMod.addOutput.apply(__state, arguments as Value);
  }
    function loadDemo() {
    return flowManagerGraphEditingMod.loadDemo.apply(__state, arguments as Value);
  }
    function addDemoEdge(recordItem, recordItem2, fieldValue) {
    return flowManagerGraphEditingMod.addDemoEdge.apply(__state, arguments as Value);
  }
    function addCatalogNode(recordItem) {
    return flowManagerGraphEditingMod.addCatalogNode.apply(__state, arguments as Value);
  }
    function startComponentDrag(recordItem, event) {
    return flowManagerGraphEditingMod.startComponentDrag.apply(__state, arguments as Value);
  }
    function dropComponent(event) {
    return flowManagerGraphEditingMod.dropComponent.apply(__state, arguments as Value);
  }
    function addNode(fieldValue, fieldValue2, fieldValue3, fieldValue4, fieldValue5, fieldValue6, relationTypesValue: Value, fieldValue7) {
    return flowManagerGraphEditingMod.addNode.apply(__state, arguments as Value);
  }
    function selectNode(getDataValue) {
    return flowManagerGraphEditingMod.selectNode.apply(__state, arguments as Value);
  }
    function updateNodeActionPosition() {
    return flowManagerGraphEditingMod.updateNodeActionPosition.apply(__state, arguments as Value);
  }
    function editSelectedNode() {
    return flowManagerGraphEditingMod.editSelectedNode.apply(__state, arguments as Value);
  }
    function runSelectedNode(fieldValue) {
    return flowManagerGraphEditingMod.runSelectedNode.apply(__state, arguments as Value);
  }
    function applyNodeForm() {
    return flowManagerGraphEditingMod.applyNodeForm.apply(__state, arguments as Value);
  }
    function resolveNodeRelationTypes(fieldValue, casesValue: Value, fieldValue2, fieldValue3) {
    return flowManagerGraphEditingMod.resolveNodeRelationTypes.apply(__state, arguments as Value);
  }
    function isMultiDataPointType(fieldValue) {
    return flowManagerGraphEditingMod.isMultiDataPointType.apply(__state, arguments as Value);
  }
    function dataPointName(fieldValue) {
    return flowManagerGraphEditingMod.dataPointName.apply(__state, arguments as Value);
  }
    function normalizeDataPointConfiguration(fieldValue, fieldValue2) {
    return flowManagerGraphEditingMod.normalizeDataPointConfiguration.apply(__state, arguments as Value);
  }
    function openDevicePointSelector() {
    return flowManagerGraphEditingMod.openDevicePointSelector.apply(__state, arguments as Value);
  }
    function loadOutputDeviceTree() {
    return flowManagerGraphEditingMod.loadOutputDeviceTree.apply(__state, arguments as Value);
  }
    function prepareOutputDeviceTree(fieldValue) {
    return flowManagerGraphEditingMod.prepareOutputDeviceTree.apply(__state, arguments as Value);
  }
    function findOutputDevice(fieldValue, fieldValue2) {
    return flowManagerGraphEditingMod.findOutputDevice.apply(__state, arguments as Value);
  }
    function selectOutputDevice(fieldValue) {
    return flowManagerGraphEditingMod.selectOutputDevice.apply(__state, arguments as Value);
  }
    function loadOutputDataPoints(fieldValue) {
    return flowManagerGraphEditingMod.loadOutputDataPoints.apply(__state, arguments as Value);
  }
    function selectOutputPoint(fieldValue) {
    return flowManagerGraphEditingMod.selectOutputPoint.apply(__state, arguments as Value);
  }
    function confirmDevicePoint() {
    return flowManagerGraphEditingMod.confirmDevicePoint.apply(__state, arguments as Value);
  }
    function deleteSelected() {
    return flowManagerWorkspaceMod.deleteSelected.apply(__state, arguments as Value);
  }
    function buildDSL() {
    return flowManagerPersistenceMod.buildDSL.apply(__state, arguments as Value);
  }
    function loadDSL(fieldValue) {
    return flowManagerPersistenceMod.loadDSL.apply(__state, arguments as Value);
  }
    function saveCurrent() {
    return flowManagerPersistenceMod.saveCurrent.apply(__state, arguments as Value);
  }
    function validateCurrent() {
    return flowManagerPersistenceMod.validateCurrent.apply(__state, arguments as Value);
  }
    function publishCurrent() {
    return flowManagerPersistenceMod.publishCurrent.apply(__state, arguments as Value);
  }
    function stopCurrent() {
    return flowManagerPersistenceMod.stopCurrent.apply(__state, arguments as Value);
  }
    function stopFlow(flowUuidValue) {
    return flowManagerPersistenceMod.stopFlow.apply(__state, arguments as Value);
  }
    function removeFlow(flowUuidValue) {
    return flowManagerPersistenceMod.removeFlow.apply(__state, arguments as Value);
  }
    function componentLabel(recordItem) {
    return flowManagerFormModelMod.componentLabel.apply(__state, arguments as Value);
  }
    function componentCategory(recordItem) {
    return flowManagerFormModelMod.componentCategory.apply(__state, arguments as Value);
  }
    function componentSourceLabel(recordItem) {
    return flowManagerFormModelMod.componentSourceLabel.apply(__state, arguments as Value);
  }
    function componentIcon(recordItem) {
    return flowManagerFormModelMod.componentIcon.apply(__state, arguments as Value);
  }
    function fieldIsRequired(requiredValue: Value) {
    return flowManagerFormModelMod.fieldIsRequired.apply(__state, arguments as Value);
  }
    function fieldRulesValid(rulesValue: Value, fieldValueSource: Value) {
    return flowManagerFormModelMod.fieldRulesValid.apply(__state, arguments as Value);
  }
    function validJson(fieldValue) {
    return flowManagerFormModelMod.validJson.apply(__state, arguments as Value);
  }
    function fieldValidationIssue(fieldValueTarget: Value, fieldValue) {
    return flowManagerFormModelMod.fieldValidationIssue.apply(__state, arguments as Value);
  }
    function toolValidationIssue(fieldsValue, fieldValue) {
    return flowManagerFormModelMod.toolValidationIssue.apply(__state, arguments as Value);
  }
    function isFieldVisible(fieldValueRecord) {
    return flowManagerFormModelMod.isFieldVisible.apply(__state, arguments as Value);
  }
    function isFieldVisibleForConfiguration(showWhenRefValue: Value, fieldValueValue) {
    return flowManagerFormModelMod.isFieldVisibleForConfiguration.apply(__state, arguments as Value);
  }
    function isPrimaryRefField(recordItem) {
    return flowManagerFormModelMod.isPrimaryRefField.apply(__state, arguments as Value);
  }
    function fieldText(recordItem, fieldValueResult) {
    return flowManagerFormModelMod.fieldText.apply(__state, arguments as Value);
  }
    function fieldNodeOptions(refCanvasEndpointsValue: Value) {
    return flowManagerFormModelMod.fieldNodeOptions.apply(__state, arguments as Value);
  }
    function fieldOptionText(recordItem, recordItem2) {
    return flowManagerFormModelMod.fieldOptionText.apply(__state, arguments as Value);
  }
    function relationText(fieldValueItem) {
    return flowManagerFormModelMod.relationText.apply(__state, arguments as Value);
  }
    function setNodeField(fieldValue, fieldValueContext) {
    return flowManagerFormModelMod.setNodeField.apply(__state, arguments as Value);
  }
    function setNodeRefMode(fieldValueReference) {
    return flowManagerFormModelMod.setNodeRefMode.apply(__state, arguments as Value);
  }
    function setSharedRef(fieldValueSummary) {
    return flowManagerFormModelMod.setSharedRef.apply(__state, arguments as Value);
  }
    function syncProviderModelOptions(fieldValueDetail) {
    return flowManagerFormModelMod.syncProviderModelOptions.apply(__state, arguments as Value);
  }
    function setEndpointRouterField(fieldValuePayload, fieldValueResponse) {
    return flowManagerFormModelMod.setEndpointRouterField.apply(__state, arguments as Value);
  }
    function setEndpointRouteProperty(fieldValueRequest, fieldValueOption) {
    return flowManagerFormModelMod.setEndpointRouteProperty.apply(__state, arguments as Value);
  }
    function endpointProcessorOptions(fieldValueState) {
    return flowManagerFormModelMod.endpointProcessorOptions.apply(__state, arguments as Value);
  }
    function endpointRouterShowProcessors(fieldValue) {
    return flowManagerFormModelMod.endpointRouterShowProcessors.apply(__state, arguments as Value);
  }
    function blankEndpointRouter() {
    return flowManagerFormModelMod.blankEndpointRouter.apply(__state, arguments as Value);
  }
    function addEndpointRouter() {
    return flowManagerFormModelMod.addEndpointRouter.apply(__state, arguments as Value);
  }
    function editEndpointRouter(recordItem) {
    return flowManagerFormModelMod.editEndpointRouter.apply(__state, arguments as Value);
  }
    function removeEndpointRouter(recordItem) {
    return flowManagerFormModelMod.removeEndpointRouter.apply(__state, arguments as Value);
  }
    function saveEndpointRouter() {
    return flowManagerFormModelMod.saveEndpointRouter.apply(__state, arguments as Value);
  }
    function validateRequiredFields() {
    return flowManagerFormModelMod.validateRequiredFields.apply(__state, arguments as Value);
  }
    function categoryLabel(fieldValueBuffer) {
    return flowManagerFormModelMod.categoryLabel.apply(__state, arguments as Value);
  }
    function categoryIcon(fieldValueList) {
    return flowManagerFormModelMod.categoryIcon.apply(__state, arguments as Value);
  }
    function categoryClass(fieldValueMap) {
    return flowManagerFormModelMod.categoryClass.apply(__state, arguments as Value);
  }
    function nodeColor(fieldValueGroup, fieldValueNode) {
    return flowManagerFormModelMod.nodeColor.apply(__state, arguments as Value);
  }
    function defaultFieldValue(recordItem) {
    return flowManagerFormModelMod.defaultFieldValue.apply(__state, arguments as Value);
  }
    function hasOfficialDefault(fieldValueField) {
    return flowManagerFormModelMod.hasOfficialDefault.apply(__state, arguments as Value);
  }
    function cloneFieldValue(fieldValueFlag) {
    return flowManagerFormModelMod.cloneFieldValue.apply(__state, arguments as Value);
  }
    function isNumberField(recordItem) {
    return flowManagerFormModelMod.isNumberField.apply(__state, arguments as Value);
  }
    function isComplexField(recordItem) {
    return flowManagerFormModelMod.isComplexField.apply(__state, arguments as Value);
  }
    function isCodeField(componentValue: Value) {
    return flowManagerFormModelMod.isCodeField.apply(__state, arguments as Value);
  }
    function complexFieldValue(recordItem) {
    return flowManagerFormModelMod.complexFieldValue.apply(__state, arguments as Value);
  }
    function setComplexField(recordItem, fieldValueMessage) {
    return flowManagerFormModelMod.setComplexField.apply(__state, arguments as Value);
  }
    function updateEdgeLabel(getSourceCellIdValue: Value, fieldValueTask) {
    return flowManagerGraphEditingMod.updateEdgeLabel.apply(__state, arguments as Value);
  }
    function endpointRouterLabel(recordItem, fieldValueStep) {
    return flowManagerFormModelMod.endpointRouterLabel.apply(__state, arguments as Value);
  }
    function ensureEndpointEdgeRouter(getSourceCellIdValue) {
    return flowManagerGraphEditingMod.ensureEndpointEdgeRouter.apply(__state, arguments as Value);
  }
    function endpointPathTargets(fieldValueFrame, fieldValueTab) {
    return flowManagerGraphEditingMod.endpointPathTargets.apply(__state, arguments as Value);
  }
    function setEdgeRelation(fieldValueEntry) {
    return flowManagerGraphEditingMod.setEdgeRelation.apply(__state, arguments as Value);
  }
    function deleteSelectedEdge() {
    return flowManagerGraphEditingMod.deleteSelectedEdge.apply(__state, arguments as Value);
  }
    function formatDateTime(fieldValueRecord) {
    return flowManagerFormModelMod.formatDateTime.apply(__state, arguments as Value);
  }
  const __state: Record<string, Value> = { get $route() { return __route; }, get $router() { return __router; }, get $store() { return __vuex.store; }, get $refs() { return __refs; }, get $t() { return __t; }, get $te() { return __te; }, get $tc() { return __t; }, get $i18n() { return __i18nProxy; }, get $EventBus() { return __eventBus; }, get $emit() { return __emitDecl; }, get $form() { return { createForm: () => __createLegacyForm() }; }, 
    get graph() {return graph.value;},
    set graph(v: Value) {graph.value = v;},
    get flows() {return flows.value;},
    set flows(v: Value) {flows.value = v;},
    get components() {return components.value;},
    set components(v: Value) {components.value = v;},
    get current() {return current.value;},
    set current(v: Value) {current.value = v;},
    get selectedNode() {return selectedNode.value;},
    set selectedNode(v: Value) {selectedNode.value = v;},
    get selectedEdge() {return selectedEdge.value;},
    set selectedEdge(v: Value) {selectedEdge.value = v;},
    get draggingComponent() {return draggingComponent.value;},
    set draggingComponent(v: Value) {draggingComponent.value = v;},
    get editorVisible() {return editorVisible.value;},
    set editorVisible(v: Value) {editorVisible.value = v;},
    get nodeForm() {return nodeForm.value;},
    set nodeForm(v: Value) {nodeForm.value = v;},
    get loading() {return loading.value;},
    set loading(v: Value) {loading.value = v;},
    get saving() {return saving.value;},
    set saving(v: Value) {saving.value = v;},
    get paletteSearch() {return paletteSearch.value;},
    set paletteSearch(v: Value) {paletteSearch.value = v;},
    get paletteCollapsed() {return paletteCollapsed.value;},
    set paletteCollapsed(v: Value) {paletteCollapsed.value = v;},
    get selectedCategory() {return selectedCategory.value;},
    set selectedCategory(v: Value) {selectedCategory.value = v;},
    get flowDrawer() {return flowDrawer.value;},
    set flowDrawer(v: Value) {flowDrawer.value = v;},
    get propertiesVisible() {return propertiesVisible.value;},
    set propertiesVisible(v: Value) {propertiesVisible.value = v;},
    get debugVisible() {return debugVisible.value;},
    set debugVisible(v: Value) {debugVisible.value = v;},
    get debugging() {return debugging.value;},
    set debugging(v: Value) {debugging.value = v;},
    get debugStatus() {return debugStatus.value;},
    set debugStatus(v: Value) {debugStatus.value = v;},
    get debugEvents() {return debugEvents.value;},
    set debugEvents(v: Value) {debugEvents.value = v;},
    get debugResponse() {return debugResponse.value;},
    set debugResponse(v: Value) {debugResponse.value = v;},
    get debugTrace() {return debugTrace.value;},
    set debugTrace(v: Value) {debugTrace.value = v;},
    get debugInputLoading() {return debugInputLoading.value;},
    set debugInputLoading(v: Value) {debugInputLoading.value = v;},
    get debugInputs() {return debugInputs.value;},
    set debugInputs(v: Value) {debugInputs.value = v;},
    get debugInputKey() {return debugInputKey.value;},
    set debugInputKey(v: Value) {debugInputKey.value = v;},
    get debugPlaybackSteps() {return debugPlaybackSteps.value;},
    set debugPlaybackSteps(v: Value) {debugPlaybackSteps.value = v;},
    get debugPlaybackIndex() {return debugPlaybackIndex.value;},
    set debugPlaybackIndex(v: Value) {debugPlaybackIndex.value = v;},
    get debugPlaybackState() {return debugPlaybackState.value;},
    set debugPlaybackState(v: Value) {debugPlaybackState.value = v;},
    get debugPlaybackTimer() {return debugPlaybackTimer.value;},
    set debugPlaybackTimer(v: Value) {debugPlaybackTimer.value = v;},
    get debugPlaybackActiveEdges() {return debugPlaybackActiveEdges.value;},
    set debugPlaybackActiveEdges(v: Value) {debugPlaybackActiveEdges.value = v;},
    get nodeActionStyle() {return nodeActionStyle.value;},
    set nodeActionStyle(v: Value) {nodeActionStyle.value = v;},
    get nodeExecuting() {return nodeExecuting.value;},
    set nodeExecuting(v: Value) {nodeExecuting.value = v;},
    get nodeExecutionMode() {return nodeExecutionMode.value;},
    set nodeExecutionMode(v: Value) {nodeExecutionMode.value = v;},
    get quickEditVisible() {return quickEditVisible.value;},
    set quickEditVisible(v: Value) {quickEditVisible.value = v;},
    get quickEditing() {return quickEditing.value;},
    set quickEditing(v: Value) {quickEditing.value = v;},
    get quickEditForm() {return quickEditForm.value;},
    set quickEditForm(v: Value) {quickEditForm.value = v;},
    get endpointRouterVisible() {return endpointRouterVisible.value;},
    set endpointRouterVisible(v: Value) {endpointRouterVisible.value = v;},
    get endpointRouterEditing() {return endpointRouterEditing.value;},
    set endpointRouterEditing(v: Value) {endpointRouterEditing.value = v;},
    get endpointRouterIndex() {return endpointRouterIndex.value;},
    set endpointRouterIndex(v: Value) {endpointRouterIndex.value = v;},
    get endpointRouterForm() {return endpointRouterForm.value;},
    set endpointRouterForm(v: Value) {endpointRouterForm.value = v;},
    get devicePointVisible() {return devicePointVisible.value;},
    set devicePointVisible(v: Value) {devicePointVisible.value = v;},
    get deviceCatalogLoading() {return deviceCatalogLoading.value;},
    set deviceCatalogLoading(v: Value) {deviceCatalogLoading.value = v;},
    get outputDeviceTree() {return outputDeviceTree.value;},
    set outputDeviceTree(v: Value) {outputDeviceTree.value = v;},
    get outputDataPoints() {return outputDataPoints.value;},
    set outputDataPoints(v: Value) {outputDataPoints.value = v;},
    get devicePointForm() {return devicePointForm.value;},
    set devicePointForm(v: Value) {devicePointForm.value = v;},
    get form() {return form;},
    get standaloneDesigner() {return standaloneDesigner.value;},
    get debugDrawerWidth() {return debugDrawerWidth.value;},
    get debugPlaybackLabel() {return debugPlaybackLabel.value;},
    get debugResponseText() {return debugResponseText.value;},
    get debugSelectedInput() {return debugSelectedInput.value;},
    get debugSelectedPayload() {return debugSelectedPayload.value;},
    get debugSelectedPreview() {return debugSelectedPreview.value;},
    get debugTraceGroups() {return debugTraceGroups.value;},
    get deviceDataBindingNode() {return deviceDataBindingNode.value;},
    get deviceDataMultiSelect() {return deviceDataMultiSelect.value;},
    get deviceOnlyBindingNode() {return deviceOnlyBindingNode.value;},
    get selectedNodeIsEndpoint() {return selectedNodeIsEndpoint.value;},
    get flowRuleChainOptions() {return flowRuleChainOptions.value;},
    get flowNodeOptions() {return flowNodeOptions.value;},
    get endpointRouterFields() {return endpointRouterFields.value;},
    get nodePrimaryRefField() {return nodePrimaryRefField.value;},
    get nodeRefMode() {return nodeRefMode.value;},
    get sharedRefId() {return sharedRefId.value;},
    get sharedRefOptions() {return sharedRefOptions.value;},
    get endpointRouterConfiguration() {return endpointRouterConfiguration.value;},
    get endpointRouteVisible() {return endpointRouteVisible.value;},
    get endpointRoutePathLabel() {return endpointRoutePathLabel.value;},
    get endpointHttpMethods() {return endpointHttpMethods.value;},
    get endpointMethod() {return endpointMethod.value;},
    get endpointFromProcessors() {return endpointFromProcessors.value;},
    get endpointToProcessors() {return endpointToProcessors.value;},
    get endpointShowFromProcessors() {return endpointShowFromProcessors.value;},
    get endpointShowToProcessors() {return endpointShowToProcessors.value;},
    get endpointWait() {return endpointWait.value;},
    get endpointScheduleMessage() {return endpointScheduleMessage.value;},
    get endpointScheduleType() {return endpointScheduleType.value;},
    get endpointMcpDescription() {return endpointMcpDescription.value;},
    get endpointMcpInputSchema() {return endpointMcpInputSchema.value;},
    get fieldLabeler() {return fieldLabeler.value;},
    get fieldOptionLabeler() {return fieldOptionLabeler.value;},
    get deviceDataPointFieldLabel() {return deviceDataPointFieldLabel.value;},
    get deviceDataPointHelp() {return deviceDataPointHelp.value;},
    get deviceDataPointPlaceholder() {return deviceDataPointPlaceholder.value;},
    get visibleNodeFields() {return visibleNodeFields.value;},
    get deviceDataPointDisplay() {return deviceDataPointDisplay.value;},
    get flowColumns() {return flowColumns.value;},
    get catalogCategories() {return catalogCategories.value;},
    get activeCatalogCategory() {return activeCatalogCategory.value;},
    get activeCatalogTitle() {return activeCatalogTitle.value;},
    get visibleComponents() {return visibleComponents.value;},
    get edgeRelation() {return edgeRelation.value;},
    get edgeRelations() {return edgeRelations.value;},
    get edgeRelationAllowCreate() {return edgeRelationAllowCreate.value;},
    clearGraphSelection: clearGraphSelection,
    getGraphSelectedCell: getGraphSelectedCell,
    handleFlowKeydown: handleFlowKeydown,
    initGraph: initGraph,
    loadComponents: loadComponents,
    refresh: refresh,
    showEditor: showEditor,
    resizeGraph: resizeGraph,
    togglePalette: togglePalette,
    toggleProperties: toggleProperties,
    selectCategory: selectCategory,
    closeEditor: closeEditor,
    newFlow: newFlow,
    createNewFlow: createNewFlow,
    openFlow: openFlow,
    loadFlow: loadFlow,
    openDesigner: openDesigner,
    openHelp: openHelp,
    openDebug: openDebug,
    closeDebug: closeDebug,
    startDebugRealtimeListener: startDebugRealtimeListener,
    stopDebugRealtimeListener: stopDebugRealtimeListener,
    handleDebugRealtimePush: handleDebugRealtimePush,
    handleDebugRealtimeAlarm: handleDebugRealtimeAlarm,
    alarmDebugPayload: alarmDebugPayload,
    debugInputBindings: debugInputBindings,
    refreshDebugInputs: refreshDebugInputs,
    normalizeRealtimeValue: normalizeRealtimeValue,
    debugInputLabel: debugInputLabel,
    displayRealtimeValue: displayRealtimeValue,
    debugInputValueLabel: debugInputValueLabel,
    realtimeDebugRequest: realtimeDebugRequest,
    aggregateDebugRequests: aggregateDebugRequests,
    runDebug: runDebug,
    parseDebugPayload: parseDebugPayload,
    formatDebugPayload: formatDebugPayload,
    formatDebugValue: formatDebugValue,
    debugNodeData: debugNodeData,
    debugNodeName: debugNodeName,
    debugNodeType: debugNodeType,
    debugDuration: debugDuration,
    debugTraceIcon: debugTraceIcon,
    debugTraceClass: debugTraceClass,
    debugRelationColor: debugRelationColor,
    buildDebugPlaybackSteps: buildDebugPlaybackSteps,
    debugPlaybackColor: debugPlaybackColor,
    debugCellView: debugCellView,
    clearDebugPlaybackClasses: clearDebugPlaybackClasses,
    resetDebugPlaybackVisuals: resetDebugPlaybackVisuals,
    stopDebugPlaybackTimer: stopDebugPlaybackTimer,
    startDebugPlayback: startDebugPlayback,
    playNextDebugStep: playNextDebugStep,
    applyDebugPlaybackStep: applyDebugPlaybackStep,
    settleDebugPlaybackStep: settleDebugPlaybackStep,
    setDebugPlaybackPaused: setDebugPlaybackPaused,
    toggleDebugPlayback: toggleDebugPlayback,
    replayDebugPlayback: replayDebugPlayback,
    clearDebugPlayback: clearDebugPlayback,
    openQuickEdit: openQuickEdit,
    saveQuickEdit: saveQuickEdit,
    ports: ports,
    addCondition: addCondition,
    addInput: addInput,
    addOutput: addOutput,
    loadDemo: loadDemo,
    addDemoEdge: addDemoEdge,
    addCatalogNode: addCatalogNode,
    startComponentDrag: startComponentDrag,
    dropComponent: dropComponent,
    addNode: addNode,
    selectNode: selectNode,
    updateNodeActionPosition: updateNodeActionPosition,
    editSelectedNode: editSelectedNode,
    runSelectedNode: runSelectedNode,
    applyNodeForm: applyNodeForm,
    resolveNodeRelationTypes: resolveNodeRelationTypes,
    isMultiDataPointType: isMultiDataPointType,
    dataPointName: dataPointName,
    normalizeDataPointConfiguration: normalizeDataPointConfiguration,
    openDevicePointSelector: openDevicePointSelector,
    loadOutputDeviceTree: loadOutputDeviceTree,
    prepareOutputDeviceTree: prepareOutputDeviceTree,
    findOutputDevice: findOutputDevice,
    selectOutputDevice: selectOutputDevice,
    loadOutputDataPoints: loadOutputDataPoints,
    selectOutputPoint: selectOutputPoint,
    confirmDevicePoint: confirmDevicePoint,
    deleteSelected: deleteSelected,
    buildDSL: buildDSL,
    loadDSL: loadDSL,
    saveCurrent: saveCurrent,
    validateCurrent: validateCurrent,
    publishCurrent: publishCurrent,
    stopCurrent: stopCurrent,
    stopFlow: stopFlow,
    removeFlow: removeFlow,
    componentLabel: componentLabel,
    componentCategory: componentCategory,
    componentSourceLabel: componentSourceLabel,
    componentIcon: componentIcon,
    fieldIsRequired: fieldIsRequired,
    fieldRulesValid: fieldRulesValid,
    validJson: validJson,
    fieldValidationIssue: fieldValidationIssue,
    toolValidationIssue: toolValidationIssue,
    isFieldVisible: isFieldVisible,
    isFieldVisibleForConfiguration: isFieldVisibleForConfiguration,
    isPrimaryRefField: isPrimaryRefField,
    fieldText: fieldText,
    fieldNodeOptions: fieldNodeOptions,
    fieldOptionText: fieldOptionText,
    relationText: relationText,
    setNodeField: setNodeField,
    setNodeRefMode: setNodeRefMode,
    setSharedRef: setSharedRef,
    syncProviderModelOptions: syncProviderModelOptions,
    setEndpointRouterField: setEndpointRouterField,
    setEndpointRouteProperty: setEndpointRouteProperty,
    endpointProcessorOptions: endpointProcessorOptions,
    endpointRouterShowProcessors: endpointRouterShowProcessors,
    blankEndpointRouter: blankEndpointRouter,
    addEndpointRouter: addEndpointRouter,
    editEndpointRouter: editEndpointRouter,
    removeEndpointRouter: removeEndpointRouter,
    saveEndpointRouter: saveEndpointRouter,
    validateRequiredFields: validateRequiredFields,
    categoryLabel: categoryLabel,
    categoryIcon: categoryIcon,
    categoryClass: categoryClass,
    nodeColor: nodeColor,
    defaultFieldValue: defaultFieldValue,
    hasOfficialDefault: hasOfficialDefault,
    cloneFieldValue: cloneFieldValue,
    isNumberField: isNumberField,
    isComplexField: isComplexField,
    isCodeField: isCodeField,
    complexFieldValue: complexFieldValue,
    setComplexField: setComplexField,
    updateEdgeLabel: updateEdgeLabel,
    endpointRouterLabel: endpointRouterLabel,
    ensureEndpointEdgeRouter: ensureEndpointEdgeRouter,
    endpointPathTargets: endpointPathTargets,
    setEdgeRelation: setEdgeRelation,
    deleteSelectedEdge: deleteSelectedEdge,
    formatDateTime: formatDateTime
  };
  const __refsList: Record<string, Value> = { "designer": __ref_designer, "graph": __ref_graph };
  const __refs = new Proxy({}, { get(_target, key) {if (typeof key !== "string") return undefined;const holder = __refsList[key];return holder ? holder.value : undefined;}, set(_target, key, value) {if (typeof key === "string" && __refsList[key]) {__refsList[key].value = value;return true;}return false;} });
  const __i18nProxy: Value = { get locale() { return __locale.value; }, set locale(v: Value) { __locale.value = v; }, t: (...args: Value[]) => (__t as Value)(...args) };
  graph.value = null;
  flows.value = [];
  components.value = [];
  current.value = null;
  selectedNode.value = null;
  selectedEdge.value = null;
  draggingComponent.value = null;
  editorVisible.value = __state.$route && "FlowDesigner" === __state.$route.name;
  nodeForm.value = {};
  loading.value = false;
  saving.value = false;
  paletteSearch.value = "";
  paletteCollapsed.value = false;
  selectedCategory.value = "fcxweb";
  flowDrawer.value = false;
  propertiesVisible.value = false;
  debugVisible.value = false;
  debugging.value = false;
  debugStatus.value = "";
  debugEvents.value = [];
  debugResponse.value = null;
  debugTrace.value = "debug-".concat(Date.now());
  debugInputLoading.value = false;
  debugInputs.value = [];
  debugInputKey.value = "";
  debugPlaybackSteps.value = [];
  debugPlaybackIndex.value = -1;
  debugPlaybackState.value = "idle";
  debugPlaybackTimer.value = null;
  debugPlaybackActiveEdges.value = [];
  nodeActionStyle.value = {
    "--node-action-visibility": "hidden"
  };
  nodeExecuting.value = false;
  nodeExecutionMode.value = "";
  quickEditVisible.value = false;
  quickEditing.value = false;
  quickEditForm.value = {};
  endpointRouterVisible.value = false;
  endpointRouterEditing.value = false;
  endpointRouterIndex.value = -1;
  endpointRouterForm.value = {
    id: "",
    params: [],
    from: {
      path: "",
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
  devicePointVisible.value = false;
  deviceCatalogLoading.value = false;
  outputDeviceTree.value = [];
  outputDataPoints.value = [];
  devicePointForm.value = {
    deviceUuid: "",
    dataUuid: "",
    dataUuids: [],
    deviceName: "",
    dataName: "",
    unit: "",
    dataPoints: []
  };
  __watch(() => __locale.value, function (newValue: Value, oldValue: Value) {
    var componentInstance = __state;
    __state.graph && __state.graph.getEdges().forEach(function (entryItem) {
      var selectedValue = (entryItem.getData() || {}).relation || "Success";
      componentInstance.updateEdgeLabel(entryItem, selectedValue);
    });
  });
  __onMounted(function () {
    var componentInstance = __state;
    return runTask(getTaskRuntime().mark(function resolveValue() {
      var localValue: Value;
      return getTaskRuntime().wrap(function (prevValue?: Value) {
        for (;;) switch (prevValue.prev = prevValue.next) {
          case 0:
            return window.addEventListener("keydown", componentInstance.handleFlowKeydown), prevValue.next = 3, componentInstance.loadComponents();
          case 3:
            if (!componentInstance.standaloneDesigner) {
              prevValue.next = 12;
              break;
            }
            if ((localValue = componentInstance.$route.params.flowUuid) && "new" !== localValue) {
              prevValue.next = 9;
              break;
            }
            componentInstance.createNewFlow();
            prevValue.next = 11;
            break;
          case 9:
            return prevValue.next = 11, componentInstance.loadFlow({
              FlowUuid: localValue
            });
          case 11:
            return prevValue.abrupt("return");
          case 12:
            return prevValue.next = 14, componentInstance.refresh();
          case 14:
          case "end":
            return prevValue.stop();
        }
      }, resolveValue);
    }))();
  });
  __onBeforeUnmount(function () {
    window.removeEventListener("keydown", __state.handleFlowKeydown);
    __state.stopDebugRealtimeListener();
    __state.stopDebugPlaybackTimer();
    __state.graph && __state.graph.dispose();
  });

  return {
    __getPath,
    __route,
    __router,
    __t,
    __te,
    __locale,
    __vuex,
    __form_ref_form,
    form,
    __ref_designer,
    __ref_graph,
    graph,
    flows,
    components,
    current,
    selectedNode,
    selectedEdge,
    draggingComponent,
    editorVisible,
    nodeForm,
    loading,
    saving,
    paletteSearch,
    paletteCollapsed,
    selectedCategory,
    flowDrawer,
    propertiesVisible,
    debugVisible,
    debugging,
    debugStatus,
    debugEvents,
    debugResponse,
    debugTrace,
    debugInputLoading,
    debugInputs,
    debugInputKey,
    debugPlaybackSteps,
    debugPlaybackIndex,
    debugPlaybackState,
    debugPlaybackTimer,
    debugPlaybackActiveEdges,
    nodeActionStyle,
    nodeExecuting,
    nodeExecutionMode,
    quickEditVisible,
    quickEditing,
    quickEditForm,
    endpointRouterVisible,
    endpointRouterEditing,
    endpointRouterIndex,
    endpointRouterForm,
    devicePointVisible,
    deviceCatalogLoading,
    outputDeviceTree,
    outputDataPoints,
    devicePointForm,
    standaloneDesigner,
    debugDrawerWidth,
    debugPlaybackLabel,
    debugResponseText,
    debugSelectedInput,
    debugSelectedPayload,
    debugSelectedPreview,
    debugTraceGroups,
    deviceDataBindingNode,
    deviceDataMultiSelect,
    deviceOnlyBindingNode,
    selectedNodeIsEndpoint,
    flowRuleChainOptions,
    flowNodeOptions,
    endpointRouterFields,
    nodePrimaryRefField,
    nodeRefMode,
    sharedRefId,
    sharedRefOptions,
    endpointRouterConfiguration,
    endpointRouteVisible,
    endpointRoutePathLabel,
    endpointHttpMethods,
    endpointMethod,
    endpointFromProcessors,
    endpointToProcessors,
    endpointShowFromProcessors,
    endpointShowToProcessors,
    endpointWait,
    endpointScheduleMessage,
    endpointScheduleType,
    endpointMcpDescription,
    endpointMcpInputSchema,
    fieldLabeler,
    fieldOptionLabeler,
    deviceDataPointFieldLabel,
    deviceDataPointHelp,
    deviceDataPointPlaceholder,
    visibleNodeFields,
    deviceDataPointDisplay,
    flowColumns,
    catalogCategories,
    activeCatalogCategory,
    activeCatalogTitle,
    visibleComponents,
    edgeRelation,
    edgeRelations,
    edgeRelationAllowCreate,
    clearGraphSelection,
    getGraphSelectedCell,
    handleFlowKeydown,
    initGraph,
    loadComponents,
    refresh,
    showEditor,
    resizeGraph,
    togglePalette,
    toggleProperties,
    selectCategory,
    closeEditor,
    newFlow,
    createNewFlow,
    openFlow,
    loadFlow,
    openDesigner,
    openHelp,
    openDebug,
    closeDebug,
    startDebugRealtimeListener,
    stopDebugRealtimeListener,
    handleDebugRealtimePush,
    handleDebugRealtimeAlarm,
    alarmDebugPayload,
    debugInputBindings,
    refreshDebugInputs,
    normalizeRealtimeValue,
    debugInputLabel,
    displayRealtimeValue,
    debugInputValueLabel,
    realtimeDebugRequest,
    aggregateDebugRequests,
    runDebug,
    parseDebugPayload,
    formatDebugPayload,
    formatDebugValue,
    debugNodeData,
    debugNodeName,
    debugNodeType,
    debugDuration,
    debugTraceIcon,
    debugTraceClass,
    debugRelationColor,
    buildDebugPlaybackSteps,
    debugPlaybackColor,
    debugCellView,
    clearDebugPlaybackClasses,
    resetDebugPlaybackVisuals,
    stopDebugPlaybackTimer,
    startDebugPlayback,
    playNextDebugStep,
    applyDebugPlaybackStep,
    settleDebugPlaybackStep,
    setDebugPlaybackPaused,
    toggleDebugPlayback,
    replayDebugPlayback,
    clearDebugPlayback,
    openQuickEdit,
    saveQuickEdit,
    ports,
    addCondition,
    addInput,
    addOutput,
    loadDemo,
    addDemoEdge,
    addCatalogNode,
    startComponentDrag,
    dropComponent,
    addNode,
    selectNode,
    updateNodeActionPosition,
    editSelectedNode,
    runSelectedNode,
    applyNodeForm,
    resolveNodeRelationTypes,
    isMultiDataPointType,
    dataPointName,
    normalizeDataPointConfiguration,
    openDevicePointSelector,
    loadOutputDeviceTree,
    prepareOutputDeviceTree,
    findOutputDevice,
    selectOutputDevice,
    loadOutputDataPoints,
    selectOutputPoint,
    confirmDevicePoint,
    deleteSelected,
    buildDSL,
    loadDSL,
    saveCurrent,
    validateCurrent,
    publishCurrent,
    stopCurrent,
    stopFlow,
    removeFlow,
    componentLabel,
    componentCategory,
    componentSourceLabel,
    componentIcon,
    fieldIsRequired,
    fieldRulesValid,
    validJson,
    fieldValidationIssue,
    toolValidationIssue,
    isFieldVisible,
    isFieldVisibleForConfiguration,
    isPrimaryRefField,
    fieldText,
    fieldNodeOptions,
    fieldOptionText,
    relationText,
    setNodeField,
    setNodeRefMode,
    setSharedRef,
    syncProviderModelOptions,
    setEndpointRouterField,
    setEndpointRouteProperty,
    endpointProcessorOptions,
    endpointRouterShowProcessors,
    blankEndpointRouter,
    addEndpointRouter,
    editEndpointRouter,
    removeEndpointRouter,
    saveEndpointRouter,
    validateRequiredFields,
    categoryLabel,
    categoryIcon,
    categoryClass,
    nodeColor,
    defaultFieldValue,
    hasOfficialDefault,
    cloneFieldValue,
    isNumberField,
    isComplexField,
    isCodeField,
    complexFieldValue,
    setComplexField,
    updateEdgeLabel,
    endpointRouterLabel,
    ensureEndpointEdgeRouter,
    endpointPathTargets,
    setEdgeRelation,
    deleteSelectedEdge,
    formatDateTime,
    __refsList,
    __refs,
    __i18nProxy,
    __state,
  };
}
