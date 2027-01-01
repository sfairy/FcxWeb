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

export function buildDSL(this: Value) {
  const __viewContext: Value = this;
    return flowdslMod.buildDSL.apply(__viewContext, arguments as Value);
  
}

export function loadDSL(this: Value, fieldValue?: Value) {
  const __viewContext: Value = this;
    return flowdslMod.loadDSL.apply(__viewContext, arguments as Value);
  
}

export function saveCurrent(this: Value) {
  const __viewContext: Value = this;
    var fieldValueValue: Value = arguments,
      componentInstance: Value = __viewContext;
    return runTask(getTaskRuntime().mark(function resolveValue() {
      var fieldValueResult: Value, fieldValueItem: Value, fieldValue: Value, fieldValueContext: Value;
      return getTaskRuntime().wrap(function (loopCursor?: Value) {
        for (;;) switch (loopCursor.prev = loopCursor.next) {
          case 0:
            if (fieldValueResult = fieldValueValue.length > 0 && void 0 !== fieldValueValue[0] ? fieldValueValue[0] : {}, componentInstance.current) {
              loopCursor.next = 3;
              break;
            }
            return loopCursor.abrupt("return", componentInstance.newFlow());
          case 3:
            return fieldValueItem = false !== fieldValueResult.notifyDraft, componentInstance.saving = true, loopCursor.prev = 5, loopCursor.next = 8, flowApi.flowSave(mergeRecords(mergeRecords({}, componentInstance.current), {}, {
              DraftJSON: componentInstance.buildDSL()
            }));
          case 8:
            if ((fieldValue = loopCursor.sent).data.code !== 0) {
              loopCursor.next = 15;
              break;
            }
            return componentInstance.current = fieldValue.data.data, fieldValueItem && __message.success(componentInstance.$t("FlowManager.saveDraftSuccess")), loopCursor.next = 14, componentInstance.refresh();
          case 14:
            return loopCursor.abrupt("return", true);
          case 15:
            return __message.error(fieldValue.data.msg || componentInstance.$t("FlowManager.requestFailed")), loopCursor.abrupt("return", false);
          case 19:
            return loopCursor.prev = 19, loopCursor.t0 = loopCursor.catch(5), fieldValueContext = loopCursor.t0.response && loopCursor.t0.response.data, __message.error(fieldValueContext && fieldValueContext.msg || loopCursor.t0.message || componentInstance.$t("FlowManager.requestFailed")), loopCursor.abrupt("return", false);
          case 24:
            return loopCursor.prev = 24, componentInstance.saving = false, loopCursor.finish(24);
          case 27:
          case "end":
            return loopCursor.stop();
        }
      }, resolveValue, null, [[5, 19, 24, 27]]);
    }))();
  
}

export function validateCurrent(this: Value) {
  const __viewContext: Value = this;
    var componentInstance: Value = __viewContext;
    return runTask(getTaskRuntime().mark(function resolveValue() {
      var fieldValueReference: Value, fieldValueSummary: Value;
      return getTaskRuntime().wrap(function (loopCursor?: Value) {
        for (;;) switch (loopCursor.prev = loopCursor.next) {
          case 0:
            if (componentInstance.validateRequiredFields()) {
              loopCursor.next = 2;
              break;
            }
            return loopCursor.abrupt("return");
          case 2:
            return loopCursor.prev = 2, loopCursor.next = 5, flowApi.flowValidate(componentInstance.current.FlowUuid, componentInstance.buildDSL());
          case 5:
            (fieldValueReference = loopCursor.sent).data.code === 0 ? __message.success(componentInstance.$t("FlowManager.validateSuccess")) : __message.error(fieldValueReference.data.msg || componentInstance.$t("FlowManager.requestFailed"));
            loopCursor.next = 13;
            break;
          case 9:
            loopCursor.prev = 9;
            loopCursor.t0 = loopCursor.catch(2);
            fieldValueSummary = loopCursor.t0.response && loopCursor.t0.response.data;
            __message.error(fieldValueSummary && fieldValueSummary.msg || loopCursor.t0.message || componentInstance.$t("FlowManager.requestFailed"));
          case 13:
          case "end":
            return loopCursor.stop();
        }
      }, resolveValue, null, [[2, 9]]);
    }))();
  
}

export function publishCurrent(this: Value) {
  const __viewContext: Value = this;
    var componentInstance: Value = __viewContext;
    return runTask(getTaskRuntime().mark(function resolveValue() {
      var fieldValueDetail: Value, fieldValuePayload: Value;
      return getTaskRuntime().wrap(function (loopCursor?: Value) {
        for (;;) switch (loopCursor.prev = loopCursor.next) {
          case 0:
            if (componentInstance.validateRequiredFields()) {
              loopCursor.next = 2;
              break;
            }
            return loopCursor.abrupt("return");
          case 2:
            return loopCursor.next = 4, componentInstance.saveCurrent({
              notifyDraft: false
            });
          case 4:
            if (loopCursor.sent) {
              loopCursor.next = 6;
              break;
            }
            return loopCursor.abrupt("return");
          case 6:
            return loopCursor.prev = 6, loopCursor.next = 9, flowApi.flowPublish(componentInstance.current.FlowUuid);
          case 9:
            (fieldValueDetail = loopCursor.sent).data.code === 0 ? (componentInstance.current = fieldValueDetail.data.data, __message.success(componentInstance.$t("FlowManager.publishSuccess")), componentInstance.refresh()) : __message.error(fieldValueDetail.data.msg || componentInstance.$t("FlowManager.requestFailed"));
            loopCursor.next = 17;
            break;
          case 13:
            loopCursor.prev = 13;
            loopCursor.t0 = loopCursor.catch(6);
            fieldValuePayload = loopCursor.t0.response && loopCursor.t0.response.data;
            __message.error(fieldValuePayload && fieldValuePayload.msg || loopCursor.t0.message || componentInstance.$t("FlowManager.requestFailed"));
          case 17:
          case "end":
            return loopCursor.stop();
        }
      }, resolveValue, null, [[6, 13]]);
    }))();
  
}

export function stopCurrent(this: Value) {
  const __viewContext: Value = this;
    var componentInstance: Value = __viewContext;
    return runTask(getTaskRuntime().mark(function resolveValue() {
      return getTaskRuntime().wrap(function (loopCursor?: Value) {
        for (;;) switch (loopCursor.prev = loopCursor.next) {
          case 0:
            return loopCursor.next = 2, flowApi.flowDisable(componentInstance.current.FlowUuid);
          case 2:
            loopCursor.sent.data.code === 0 && (componentInstance.current.Status = 0, __message.success(componentInstance.$t("FlowManager.disableSuccess")), componentInstance.refresh());
          case 4:
          case "end":
            return loopCursor.stop();
        }
      }, resolveValue);
    }))();
  
}

export function stopFlow(this: Value, flowUuidValue?: Value) {
  const __viewContext: Value = this;
    var componentInstanceSource: Value = __viewContext;
    return runTask(getTaskRuntime().mark(function resolveValue() {
      return getTaskRuntime().wrap(function (loopCursor?: Value) {
        for (;;) switch (loopCursor.prev = loopCursor.next) {
          case 0:
            return loopCursor.next = 2, flowApi.flowDisable(flowUuidValue.FlowUuid);
          case 2:
            loopCursor.sent.data.code === 0 && (flowUuidValue.Status = 0, __message.success(componentInstanceSource.$t("FlowManager.disableSuccess")), componentInstanceSource.refresh());
          case 4:
          case "end":
            return loopCursor.stop();
        }
      }, resolveValue);
    }))();
  
}

export function removeFlow(this: Value, flowUuidValue?: Value) {
  const __viewContext: Value = this;
    var componentInstance: Value = __viewContext;
    return runTask(getTaskRuntime().mark(function resolveValue() {
      return getTaskRuntime().wrap(function (loopCursor?: Value) {
        for (;;) switch (loopCursor.prev = loopCursor.next) {
          case 0:
            return loopCursor.next = 2, flowApi.flowDelete(flowUuidValue.FlowUuid);
          case 2:
            loopCursor.sent.data.code === 0 && (componentInstance.current && componentInstance.current.FlowUuid === flowUuidValue.FlowUuid && (componentInstance.current = null, componentInstance.graph.clearCells()), componentInstance.refresh());
          case 4:
          case "end":
            return loopCursor.stop();
        }
      }, resolveValue);
    }))();
  
}
