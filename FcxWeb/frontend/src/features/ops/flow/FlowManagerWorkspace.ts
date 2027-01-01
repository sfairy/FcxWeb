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
    var cachedComponentState: Value = __viewContext;
    return runTask(getTaskRuntime().mark(function resolveValue() {
      var fieldValue: Value;
      return getTaskRuntime().wrap(function (loopCursor?: Value) {
        for (;;) switch (loopCursor.prev = loopCursor.next) {
          case 0:
            return loopCursor.prev = 0, loopCursor.next = 3, flowApi.flowComponents();
          case 3:
            fieldValue = loopCursor.sent;
            cachedComponentState.components = Array.isArray(fieldValue && fieldValue.data && fieldValue.data.data) ? fieldValue.data.data : [];
            cachedComponentState.catalogCategories.some(function (entryItem?: Value) {
              return entryItem.category === cachedComponentState.selectedCategory;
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
      }, resolveValue, null, [[0, 8]]);
    }))();
  
}

export function refresh(this: Value) {
  const __viewContext: Value = this;
    var componentInstance: Value = __viewContext;
    return runTask(getTaskRuntime().mark(function resolveValue() {
      var fieldValue: Value;
      return getTaskRuntime().wrap(function (loopCursor?: Value) {
        for (;;) switch (loopCursor.prev = loopCursor.next) {
          case 0:
            return componentInstance.loading = true, loopCursor.prev = 1, loopCursor.next = 4, flowApi.flowList();
          case 4:
            fieldValue = loopCursor.sent;
            componentInstance.flows = Array.isArray(fieldValue && fieldValue.data && fieldValue.data.data) ? fieldValue.data.data : [];
          case 6:
            return loopCursor.prev = 6, componentInstance.loading = false, loopCursor.finish(6);
          case 9:
          case "end":
            return loopCursor.stop();
        }
      }, resolveValue, null, [[1,, 6, 9]]);
    }))();
  
}

export function showEditor(this: Value, fieldValue?: Value) {
  const __viewContext: Value = this;
    var componentInstance: Value = __viewContext;
    __viewContext.editorVisible = true;
    __nextTick(function () {
      componentInstance.graph || componentInstance.initGraph();
      fieldValue();
      componentInstance.resizeGraph();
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

export function selectCategory(this: Value, fieldValue?: Value) {
  const __viewContext: Value = this;
    __viewContext.selectedCategory = fieldValue;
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
    var componentInstance: Value = __viewContext;
    __viewContext.showEditor(function () {
      componentInstance.current = {
        FlowUuid: "",
        Name: componentInstance.$t("FlowManager.newFlowName"),
        Description: "",
        Status: 0,
        Version: 0
      };
      componentInstance.clearDebugPlayback();
      componentInstance.graph.clearCells();
      componentInstance.selectedNode = null;
      componentInstance.propertiesVisible = false;
      componentInstance.addInput(180, 180);
    });
  
}

export function openFlow(this: Value, flowUuidValue: Value) {
  const __viewContext: Value = this;
    if (__viewContext.standaloneDesigner) return __viewContext.loadFlow(flowUuidValue);
    __viewContext.openDesigner(flowUuidValue.FlowUuid);
  
}

export function loadFlow(this: Value, flowUuidValue?: Value) {
  const __viewContext: Value = this;
    var componentInstance: Value = __viewContext;
    return runTask(getTaskRuntime().mark(function resolveValue() {
      var fieldValue: Value;
      return getTaskRuntime().wrap(function (loopCursor?: Value) {
        for (;;) switch (loopCursor.prev = loopCursor.next) {
          case 0:
            return loopCursor.next = 2, flowApi.flowGet(flowUuidValue.FlowUuid);
          case 2:
            fieldValue = loopCursor.sent;
            componentInstance.showEditor(function () {
              componentInstance.current = fieldValue.data.data;
              componentInstance.loadDSL(componentInstance.current.DraftJSON);
              componentInstance.selectedNode = null;
              componentInstance.propertiesVisible = false;
            });
          case 4:
          case "end":
            return loopCursor.stop();
        }
      }, resolveValue);
    }))();
  
}

export function openDesigner(this: Value, fieldValue?: Value) {
  const __viewContext: Value = this;
    var resolveValue: Value = __viewContext.$router.resolve({
      name: "FlowDesigner",
      params: {
        flowUuid: fieldValue || "new"
      }
    });
    window.open(resolveValue.href, "_blank") || (window.location.href = resolveValue.href);
  
}

export function openHelp(this: Value) {
  const __viewContext: Value = this;
    var selectedValue: Value = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : "",
      resolveValue: Value = __viewContext.$router.resolve({
        name: "FlowDesignerHelp",
        query: selectedValue ? {
          component: selectedValue
        } : {}
      });
    window.open(resolveValue.href, "_blank") || (window.location.href = resolveValue.href);
  
}

export function openQuickEdit(this: Value, flowUuidValue?: Value) {
  const __viewContext: Value = this;
    var componentInstance: Value = __viewContext;
    return runTask(getTaskRuntime().mark(function resolveValue() {
      var fieldValue: Value;
      return getTaskRuntime().wrap(function (loopCursor?: Value) {
        for (;;) switch (loopCursor.prev = loopCursor.next) {
          case 0:
            return loopCursor.next = 2, flowApi.flowGet(flowUuidValue.FlowUuid);
          case 2:
            fieldValue = loopCursor.sent;
            componentInstance.quickEditForm = mergeRecords({}, fieldValue.data.data);
            componentInstance.quickEditVisible = true;
          case 5:
          case "end":
            return loopCursor.stop();
        }
      }, resolveValue);
    }))();
  
}

export function saveQuickEdit(this: Value) {
  const __viewContext: Value = this;
    var componentInstance: Value = __viewContext;
    return runTask(getTaskRuntime().mark(function resolveValue() {
      var fieldValue: Value;
      return getTaskRuntime().wrap(function (loopCursor?: Value) {
        for (;;) switch (loopCursor.prev = loopCursor.next) {
          case 0:
            if (componentInstance.quickEditForm.Name && componentInstance.quickEditForm.Name.trim()) {
              loopCursor.next = 2;
              break;
            }
            return loopCursor.abrupt("return");
          case 2:
            return componentInstance.quickEditing = true, loopCursor.prev = 3, loopCursor.next = 6, flowApi.flowSave(componentInstance.quickEditForm);
          case 6:
            (fieldValue = loopCursor.sent).data.code === 0 ? (componentInstance.quickEditVisible = false, __message.success(componentInstance.$t("FlowManager.saveDraftSuccess")), componentInstance.refresh()) : __message.error(fieldValue.data.msg || componentInstance.$t("FlowManager.requestFailed"));
          case 8:
            return loopCursor.prev = 8, componentInstance.quickEditing = false, loopCursor.finish(8);
          case 11:
          case "end":
            return loopCursor.stop();
        }
      }, resolveValue, null, [[3,, 8, 11]]);
    }))();
  
}

export function deleteSelected(this: Value) {
  const __viewContext: Value = this;
    var selectedValueBuffer: Value = __viewContext.getGraphSelectedCell("node") || __viewContext.selectedNode;
    selectedValueBuffer && __viewContext.graph && __viewContext.graph.getCellById(selectedValueBuffer.id) && (__viewContext.graph.removeNode(selectedValueBuffer), __viewContext.clearGraphSelection());
  
}
