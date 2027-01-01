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

export function loadComponents(this: Value) {
  const __viewContext: Value = this;
    var componentInstanceCached = __viewContext;
    return runTask(getTaskRuntime().mark(function resolveValueSecondary() {
      var currentValueSecondary: Value;
      return getTaskRuntime().wrap(function (iteratorState?: Value) {
        for (;;) switch (iteratorState.prev = iteratorState.next) {
          case 0:
            return iteratorState.prev = 0, iteratorState.next = 3, flowApi.flowComponents();
          case 3:
            currentValueSecondary = iteratorState.sent;
            componentInstanceCached.components = Array.isArray(currentValueSecondary && currentValueSecondary.data && currentValueSecondary.data.data) ? currentValueSecondary.data.data : [];
            componentInstanceCached.catalogCategories.some(function (entryItemContextual?: Value) {
              return entryItemContextual.category === componentInstanceCached.selectedCategory;
            }) || (componentInstanceCached.selectedCategory = componentInstanceCached.catalogCategories[0] && componentInstanceCached.catalogCategories[0].category || "other");
            iteratorState.next = 11;
            break;
          case 8:
            iteratorState.prev = 8;
            iteratorState.t0 = iteratorState.catch(0);
            __message.error(componentInstanceCached.$t("FlowManager.componentsFailed"));
          case 11:
          case "end":
            return iteratorState.stop();
        }
      }, resolveValueSecondary, null, [[0, 8]]);
    }))();
  
}

export function refresh(this: Value) {
  const __viewContext: Value = this;
    var componentInstanceCandidate = __viewContext;
    return runTask(getTaskRuntime().mark(function resolveValueTertiary() {
      var currentValueTertiary: Value;
      return getTaskRuntime().wrap(function (iteratorStateSecondary?: Value) {
        for (;;) switch (iteratorStateSecondary.prev = iteratorStateSecondary.next) {
          case 0:
            return componentInstanceCandidate.loading = true, iteratorStateSecondary.prev = 1, iteratorStateSecondary.next = 4, flowApi.flowList();
          case 4:
            currentValueTertiary = iteratorStateSecondary.sent;
            componentInstanceCandidate.flows = Array.isArray(currentValueTertiary && currentValueTertiary.data && currentValueTertiary.data.data) ? currentValueTertiary.data.data : [];
          case 6:
            return iteratorStateSecondary.prev = 6, componentInstanceCandidate.loading = false, iteratorStateSecondary.finish(6);
          case 9:
          case "end":
            return iteratorStateSecondary.stop();
        }
      }, resolveValueTertiary, null, [[1,, 6, 9]]);
    }))();
  
}

export function showEditor(this: Value, fieldValueDenary: Value) {
  const __viewContext: Value = this;
    var componentInstanceCaptured = __viewContext;
    __viewContext.editorVisible = true;
    __nextTick(function () {
      componentInstanceCaptured.graph || componentInstanceCaptured.initGraph();
      fieldValueDenary();
      componentInstanceCaptured.resizeGraph();
    });
  
}

export function togglePalette(this: Value) {
  const __viewContext: Value = this;
    __viewContext.paletteCollapsed = !__viewContext.paletteCollapsed;
    __viewContext.resizeGraph();
  
}

export function toggleProperties(this: Value) {
  const __viewContext: Value = this;
    __viewContext.propertiesVisible = !__viewContext.propertiesVisible;
    __viewContext.resizeGraph();
  
}

export function selectCategory(this: Value, fieldValueAuxiliary: Value) {
  const __viewContext: Value = this;
    __viewContext.selectedCategory = fieldValueAuxiliary;
    __viewContext.paletteSearch = "";
  
}

export function closeEditor(this: Value) {
  const __viewContext: Value = this;
    if (__viewContext.clearDebugPlayback(), __viewContext.standaloneDesigner) return window.opener && !window.opener.closed ? void window.close() : void __viewContext.$router.push({
      name: "FlowManager"
    });
    __viewContext.graph && (__viewContext.graph.dispose(), __viewContext.graph = null);
    __viewContext.editorVisible = false;
    __viewContext.current = null;
    __viewContext.selectedNode = null;
    __viewContext.selectedEdge = null;
    __viewContext.refresh();
  
}

export function newFlow(this: Value) {
  const __viewContext: Value = this;
    __viewContext.standaloneDesigner ? __viewContext.createNewFlow() : __viewContext.openDesigner("new");
  
}

export function createNewFlow(this: Value) {
  const __viewContext: Value = this;
    var componentInstanceCompact = __viewContext;
    __viewContext.showEditor(function () {
      componentInstanceCompact.current = {
        FlowUuid: "",
        Name: componentInstanceCompact.$t("FlowManager.newFlowName"),
        Description: "",
        Status: 0,
        Version: 0
      };
      componentInstanceCompact.clearDebugPlayback();
      componentInstanceCompact.graph.clearCells();
      componentInstanceCompact.selectedNode = null;
      componentInstanceCompact.propertiesVisible = false;
      componentInstanceCompact.addInput(180, 180);
    });
  
}

export function openFlow(this: Value, flowUuidValue: Value) {
  const __viewContext: Value = this;
    if (__viewContext.standaloneDesigner) return __viewContext.loadFlow(flowUuidValue);
    __viewContext.openDesigner(flowUuidValue.FlowUuid);
  
}

export function loadFlow(this: Value, flowUuidValueSecondary: Value) {
  const __viewContext: Value = this;
    var componentInstanceComputed = __viewContext;
    return runTask(getTaskRuntime().mark(function resolveValueQuaternary() {
      var currentValueQuaternary: Value;
      return getTaskRuntime().wrap(function (iteratorStateTertiary?: Value) {
        for (;;) switch (iteratorStateTertiary.prev = iteratorStateTertiary.next) {
          case 0:
            return iteratorStateTertiary.next = 2, flowApi.flowGet(flowUuidValueSecondary.FlowUuid);
          case 2:
            currentValueQuaternary = iteratorStateTertiary.sent;
            componentInstanceComputed.showEditor(function () {
              componentInstanceComputed.current = currentValueQuaternary.data.data;
              componentInstanceComputed.loadDSL(componentInstanceComputed.current.DraftJSON);
              componentInstanceComputed.selectedNode = null;
              componentInstanceComputed.propertiesVisible = false;
            });
          case 4:
          case "end":
            return iteratorStateTertiary.stop();
        }
      }, resolveValueQuaternary);
    }))();
  
}

export function openDesigner(this: Value, fieldValueAlternate: Value) {
  const __viewContext: Value = this;
    var resolveValueQuinary = __viewContext.$router.resolve({
      name: "FlowDesigner",
      params: {
        flowUuid: fieldValueAlternate || "new"
      }
    });
    window.open(resolveValueQuinary.href, "_blank") || (window.location.href = resolveValueQuinary.href);
  
}

export function openHelp(this: Value, _extraArg1: Value, _extraArg2: Value, _extraArg3: Value, _extraArg4: Value, _extraArg5: Value, _extraArg6: Value, _extraArg7: Value, _extraArg8: Value) {
  const __viewContext: Value = this;
    var selectedValueJoined = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : "",
      resolveValueSenary = __viewContext.$router.resolve({
        name: "FlowDesignerHelp",
        query: selectedValueJoined ? {
          component: selectedValueJoined
        } : {}
      });
    window.open(resolveValueSenary.href, "_blank") || (window.location.href = resolveValueSenary.href);
  
}

export function openQuickEdit(this: Value, flowUuidValueTertiary: Value) {
  const __viewContext: Value = this;
    var componentInstanceLinked = __viewContext;
    return runTask(getTaskRuntime().mark(function resolveValueAlternate() {
      var currentValueNested: Value;
      return getTaskRuntime().wrap(function (iteratorStateNonary?: Value) {
        for (;;) switch (iteratorStateNonary.prev = iteratorStateNonary.next) {
          case 0:
            return iteratorStateNonary.next = 2, flowApi.flowGet(flowUuidValueTertiary.FlowUuid);
          case 2:
            currentValueNested = iteratorStateNonary.sent;
            componentInstanceLinked.quickEditForm = mergeRecords({}, currentValueNested.data.data);
            componentInstanceLinked.quickEditVisible = true;
          case 5:
          case "end":
            return iteratorStateNonary.stop();
        }
      }, resolveValueAlternate);
    }))();
  
}

export function saveQuickEdit(this: Value) {
  const __viewContext: Value = this;
    var componentInstanceLocal = __viewContext;
    return runTask(getTaskRuntime().mark(function resolveValueBackup() {
      var currentValueNormalized: Value;
      return getTaskRuntime().wrap(function (iteratorStateDenary?: Value) {
        for (;;) switch (iteratorStateDenary.prev = iteratorStateDenary.next) {
          case 0:
            if (componentInstanceLocal.quickEditForm.Name && componentInstanceLocal.quickEditForm.Name.trim()) {
              iteratorStateDenary.next = 2;
              break;
            }
            return iteratorStateDenary.abrupt("return");
          case 2:
            return componentInstanceLocal.quickEditing = true, iteratorStateDenary.prev = 3, iteratorStateDenary.next = 6, flowApi.flowSave(componentInstanceLocal.quickEditForm);
          case 6:
            (currentValueNormalized = iteratorStateDenary.sent).data.code === 0 ? (componentInstanceLocal.quickEditVisible = false, __message.success(componentInstanceLocal.$t("FlowManager.saveDraftSuccess")), componentInstanceLocal.refresh()) : __message.error(currentValueNormalized.data.msg || componentInstanceLocal.$t("FlowManager.requestFailed"));
          case 8:
            return iteratorStateDenary.prev = 8, componentInstanceLocal.quickEditing = false, iteratorStateDenary.finish(8);
          case 11:
          case "end":
            return iteratorStateDenary.stop();
        }
      }, resolveValueBackup, null, [[3,, 8, 11]]);
    }))();
  
}

export function deleteSelected(this: Value) {
  const __viewContext: Value = this;
    var selectedValueSecondaryBuffer = __viewContext.getGraphSelectedCell("node") || __viewContext.selectedNode;
    selectedValueSecondaryBuffer && __viewContext.graph && __viewContext.graph.getCellById(selectedValueSecondaryBuffer.id) && (__viewContext.graph.removeNode(selectedValueSecondaryBuffer), __viewContext.clearGraphSelection());
  
}
