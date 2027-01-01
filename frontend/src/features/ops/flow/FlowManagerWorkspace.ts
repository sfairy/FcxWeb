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
    var cachedComponentState = __viewContext;
    return runTask(getTaskRuntime().mark(function resolveValueSecondary() {
      var currentFieldValueSecondary: Value;
      return getTaskRuntime().wrap(function (loopCursor?: Value) {
        for (;;) switch (loopCursor.prev = loopCursor.next) {
          case 0:
            return loopCursor.prev = 0, loopCursor.next = 3, flowApi.flowComponents();
          case 3:
            currentFieldValueSecondary = loopCursor.sent;
            cachedComponentState.components = Array.isArray(currentFieldValueSecondary && currentFieldValueSecondary.data && currentFieldValueSecondary.data.data) ? currentFieldValueSecondary.data.data : [];
            cachedComponentState.catalogCategories.some(function (entryItemContextual?: Value) {
              return entryItemContextual.category === cachedComponentState.selectedCategory;
            }) || (cachedComponentState.selectedCategory = cachedComponentState.catalogCategories[0] && cachedComponentState.catalogCategories[0].category || "other");
            loopCursor.next = 11;
            break;
          case 8:
            loopCursor.prev = 8;
            loopCursor.t0 = loopCursor.catch(0);
            __message.error(cachedComponentState.$t("FlowManager.componentsFailed"));
          case 11:
          case "end":
            return loopCursor.stop();
        }
      }, resolveValueSecondary, null, [[0, 8]]);
    }))();
  
}

export function refresh(this: Value) {
  const __viewContext: Value = this;
    var componentInstanceCandidate = __viewContext;
    return runTask(getTaskRuntime().mark(function resolveValueTertiary() {
      var currentFieldValueTertiary: Value;
      return getTaskRuntime().wrap(function (loopCursorSecondary?: Value) {
        for (;;) switch (loopCursorSecondary.prev = loopCursorSecondary.next) {
          case 0:
            return componentInstanceCandidate.loading = true, loopCursorSecondary.prev = 1, loopCursorSecondary.next = 4, flowApi.flowList();
          case 4:
            currentFieldValueTertiary = loopCursorSecondary.sent;
            componentInstanceCandidate.flows = Array.isArray(currentFieldValueTertiary && currentFieldValueTertiary.data && currentFieldValueTertiary.data.data) ? currentFieldValueTertiary.data.data : [];
          case 6:
            return loopCursorSecondary.prev = 6, componentInstanceCandidate.loading = false, loopCursorSecondary.finish(6);
          case 9:
          case "end":
            return loopCursorSecondary.stop();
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
      var currentFieldValueQuaternary: Value;
      return getTaskRuntime().wrap(function (loopCursorTertiary?: Value) {
        for (;;) switch (loopCursorTertiary.prev = loopCursorTertiary.next) {
          case 0:
            return loopCursorTertiary.next = 2, flowApi.flowGet(flowUuidValueSecondary.FlowUuid);
          case 2:
            currentFieldValueQuaternary = loopCursorTertiary.sent;
            componentInstanceComputed.showEditor(function () {
              componentInstanceComputed.current = currentFieldValueQuaternary.data.data;
              componentInstanceComputed.loadDSL(componentInstanceComputed.current.DraftJSON);
              componentInstanceComputed.selectedNode = null;
              componentInstanceComputed.propertiesVisible = false;
            });
          case 4:
          case "end":
            return loopCursorTertiary.stop();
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
      var currentFieldValueNested: Value;
      return getTaskRuntime().wrap(function (loopCursorNonary?: Value) {
        for (;;) switch (loopCursorNonary.prev = loopCursorNonary.next) {
          case 0:
            return loopCursorNonary.next = 2, flowApi.flowGet(flowUuidValueTertiary.FlowUuid);
          case 2:
            currentFieldValueNested = loopCursorNonary.sent;
            componentInstanceLinked.quickEditForm = mergeRecords({}, currentFieldValueNested.data.data);
            componentInstanceLinked.quickEditVisible = true;
          case 5:
          case "end":
            return loopCursorNonary.stop();
        }
      }, resolveValueAlternate);
    }))();
  
}

export function saveQuickEdit(this: Value) {
  const __viewContext: Value = this;
    var componentInstanceLocal = __viewContext;
    return runTask(getTaskRuntime().mark(function resolveValueBackup() {
      var currentFieldValueNormalized: Value;
      return getTaskRuntime().wrap(function (loopCursorDenary?: Value) {
        for (;;) switch (loopCursorDenary.prev = loopCursorDenary.next) {
          case 0:
            if (componentInstanceLocal.quickEditForm.Name && componentInstanceLocal.quickEditForm.Name.trim()) {
              loopCursorDenary.next = 2;
              break;
            }
            return loopCursorDenary.abrupt("return");
          case 2:
            return componentInstanceLocal.quickEditing = true, loopCursorDenary.prev = 3, loopCursorDenary.next = 6, flowApi.flowSave(componentInstanceLocal.quickEditForm);
          case 6:
            (currentFieldValueNormalized = loopCursorDenary.sent).data.code === 0 ? (componentInstanceLocal.quickEditVisible = false, __message.success(componentInstanceLocal.$t("FlowManager.saveDraftSuccess")), componentInstanceLocal.refresh()) : __message.error(currentFieldValueNormalized.data.msg || componentInstanceLocal.$t("FlowManager.requestFailed"));
          case 8:
            return loopCursorDenary.prev = 8, componentInstanceLocal.quickEditing = false, loopCursorDenary.finish(8);
          case 11:
          case "end":
            return loopCursorDenary.stop();
        }
      }, resolveValueBackup, null, [[3,, 8, 11]]);
    }))();
  
}

export function deleteSelected(this: Value) {
  const __viewContext: Value = this;
    var selectedValueSecondaryBuffer = __viewContext.getGraphSelectedCell("node") || __viewContext.selectedNode;
    selectedValueSecondaryBuffer && __viewContext.graph && __viewContext.graph.getCellById(selectedValueSecondaryBuffer.id) && (__viewContext.graph.removeNode(selectedValueSecondaryBuffer), __viewContext.clearGraphSelection());
  
}
