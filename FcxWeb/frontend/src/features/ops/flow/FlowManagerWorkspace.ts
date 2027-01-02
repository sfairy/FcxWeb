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

export function loadComponents(this: Value) {
  const ctx: Value = this;
    var cachedComponentState: Value = ctx;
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
            message.error(cachedComponentState.$t("FlowManager.componentsFailed"));
          case 11:
          case "end":
            return loopCursor.stop();
        }
      }, resolveValue, null, [[0, 8]]);
    }))();
  
}

export function refresh(this: Value) {
  const ctx: Value = this;
return runTask(getTaskRuntime().mark(function resolveValue() {
      var fieldValue: Value;
      return getTaskRuntime().wrap(function (loopCursor?: Value) {
        for (;;) switch (loopCursor.prev = loopCursor.next) {
          case 0:
            return ctx.loading = true, loopCursor.prev = 1, loopCursor.next = 4, flowApi.flowList();
          case 4:
            fieldValue = loopCursor.sent;
            ctx.flows = Array.isArray(fieldValue && fieldValue.data && fieldValue.data.data) ? fieldValue.data.data : [];
          case 6:
            return loopCursor.prev = 6, ctx.loading = false, loopCursor.finish(6);
          case 9:
          case "end":
            return loopCursor.stop();
        }
      }, resolveValue, null, [[1,, 6, 9]]);
    }))();
  
}

export function showEditor(this: Value, fieldValue?: Value) {
  const ctx: Value = this;
ctx.editorVisible = true;
    nextTick(function () {
      ctx.graph || ctx.initGraph();
      fieldValue();
      ctx.resizeGraph();
    });
  
}

export function togglePalette(this: Value) {
  const ctx: Value = this;
    ctx.paletteCollapsed = !ctx.paletteCollapsed;
    ctx.resizeGraph();
  
}

export function toggleProperties(this: Value) {
  const ctx: Value = this;
    ctx.propertiesVisible = !ctx.propertiesVisible;
    ctx.resizeGraph();
  
}

export function selectCategory(this: Value, fieldValue?: Value) {
  const ctx: Value = this;
    ctx.selectedCategory = fieldValue;
    ctx.paletteSearch = "";
  
}

export function closeEditor(this: Value) {
  const ctx: Value = this;
    if (ctx.clearDebugPlayback(), ctx.standaloneDesigner) return window.opener && !window.opener.closed ? void window.close() : void ctx.$router.push({
      name: "FlowManager"
    });
    ctx.graph && (ctx.graph.dispose(), ctx.graph = null);
    ctx.editorVisible = false;
    ctx.current = null;
    ctx.selectedNode = null;
    ctx.selectedEdge = null;
    ctx.refresh();
  
}

export function newFlow(this: Value) {
  const ctx: Value = this;
    ctx.standaloneDesigner ? ctx.createNewFlow() : ctx.openDesigner("new");
  
}

export function createNewFlow(this: Value) {
  const ctx: Value = this;
ctx.showEditor(function () {
      ctx.current = {
        FlowUuid: "",
        Name: ctx.$t("FlowManager.newFlowName"),
        Description: "",
        Status: 0,
        Version: 0
      };
      ctx.clearDebugPlayback();
      ctx.graph.clearCells();
      ctx.selectedNode = null;
      ctx.propertiesVisible = false;
      ctx.addInput(180, 180);
    });
  
}

export function openFlow(this: Value, flowUuidValue: Value) {
  const ctx: Value = this;
    if (ctx.standaloneDesigner) return ctx.loadFlow(flowUuidValue);
    ctx.openDesigner(flowUuidValue.FlowUuid);
  
}

export function loadFlow(this: Value, flowUuidValue?: Value) {
  const ctx: Value = this;
return runTask(getTaskRuntime().mark(function resolveValue() {
      var fieldValue: Value;
      return getTaskRuntime().wrap(function (loopCursor?: Value) {
        for (;;) switch (loopCursor.prev = loopCursor.next) {
          case 0:
            return loopCursor.next = 2, flowApi.flowGet(flowUuidValue.FlowUuid);
          case 2:
            fieldValue = loopCursor.sent;
            if (!fieldValue || !fieldValue.data || !isSuccessCode(fieldValue.data.code) || !fieldValue.data.data) {
              message.error(ctx.$t("FlowManager.requestFailed"));
              return loopCursor.stop();
            }
            ctx.showEditor(function () {
              ctx.current = fieldValue.data.data;
              ctx.loadDSL(ctx.current.DraftJSON);
              ctx.selectedNode = null;
              ctx.propertiesVisible = false;
            });
          case 4:
          case "end":
            return loopCursor.stop();
        }
      }, resolveValue);
    }))();
  
}

export function openDesigner(this: Value, fieldValue?: Value) {
  const ctx: Value = this;
    var resolveValue: Value = ctx.$router.resolve({
      name: "FlowDesigner",
      params: {
        flowUuid: fieldValue || "new"
      }
    });
    window.open(resolveValue.href, "_blank") || (window.location.href = resolveValue.href);
  
}

export function openHelp(this: Value) {
  const ctx: Value = this;
    var selectedValue: Value = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : "",
      resolveValue: Value = ctx.$router.resolve({
        name: "FlowDesignerHelp",
        query: selectedValue ? {
          component: selectedValue
        } : {}
      });
    window.open(resolveValue.href, "_blank") || (window.location.href = resolveValue.href);
  
}

export function openQuickEdit(this: Value, flowUuidValue?: Value) {
  const ctx: Value = this;
return runTask(getTaskRuntime().mark(function resolveValue() {
      var fieldValue: Value;
      return getTaskRuntime().wrap(function (loopCursor?: Value) {
        for (;;) switch (loopCursor.prev = loopCursor.next) {
          case 0:
            return loopCursor.next = 2, flowApi.flowGet(flowUuidValue.FlowUuid);
          case 2:
            fieldValue = loopCursor.sent;
            if (!fieldValue || !fieldValue.data || !isSuccessCode(fieldValue.data.code) || !fieldValue.data.data) {
              message.error(ctx.$t("FlowManager.requestFailed"));
              return loopCursor.stop();
            }
            ctx.quickEditForm = mergeRecords({}, fieldValue.data.data);
            ctx.quickEditVisible = true;
          case 5:
          case "end":
            return loopCursor.stop();
        }
      }, resolveValue);
    }))();
  
}

export function saveQuickEdit(this: Value) {
  const ctx: Value = this;
return runTask(getTaskRuntime().mark(function resolveValue() {
      var fieldValue: Value;
      return getTaskRuntime().wrap(function (loopCursor?: Value) {
        for (;;) switch (loopCursor.prev = loopCursor.next) {
          case 0:
            if (ctx.quickEditForm.Name && ctx.quickEditForm.Name.trim()) {
              loopCursor.next = 2;
              break;
            }
            return loopCursor.abrupt("return");
          case 2:
            return ctx.quickEditing = true, loopCursor.prev = 3, loopCursor.next = 6, flowApi.flowSave(ctx.quickEditForm);
          case 6:
            isSuccessCode((fieldValue = loopCursor.sent).data.code) ? (ctx.quickEditVisible = false, message.success(ctx.$t("FlowManager.saveDraftSuccess")), ctx.refresh()) : message.error(fieldValue.data.msg || ctx.$t("FlowManager.requestFailed"));
          case 8:
            return loopCursor.prev = 8, ctx.quickEditing = false, loopCursor.finish(8);
          case 11:
          case "end":
            return loopCursor.stop();
        }
      }, resolveValue, null, [[3,, 8, 11]]);
    }))();
  
}

export function deleteSelected(this: Value) {
  const ctx: Value = this;
    var selectedValueBuffer: Value = ctx.getGraphSelectedCell("node") || ctx.selectedNode;
    selectedValueBuffer && ctx.graph && ctx.graph.getCellById(selectedValueBuffer.id) && (ctx.graph.removeNode(selectedValueBuffer), ctx.clearGraphSelection());
  
}
