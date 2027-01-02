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

export function buildDSL(this: Value) {
  const ctx: Value = this;
    return flowdslMod.buildDSL.apply(ctx, arguments as Value);
  
}

export function loadDSL(this: Value, fieldValue?: Value) {
  const ctx: Value = this;
    return flowdslMod.loadDSL.apply(ctx, arguments as Value);
  
}

export function saveCurrent(this: Value) {
  const ctx: Value = this;
    var fieldValueValue: Value = arguments;
    return runTask(getTaskRuntime().mark(function resolveValue() {
      var fieldValueResult: Value, fieldValueItem: Value, fieldValue: Value, fieldValueContext: Value;
      return getTaskRuntime().wrap(function (loopCursor?: Value) {
        for (;;) switch (loopCursor.prev = loopCursor.next) {
          case 0:
            if (fieldValueResult = fieldValueValue.length > 0 && void 0 !== fieldValueValue[0] ? fieldValueValue[0] : {}, ctx.current) {
              loopCursor.next = 3;
              break;
            }
            return loopCursor.abrupt("return", ctx.newFlow());
          case 3:
            return fieldValueItem = false !== fieldValueResult.notifyDraft, ctx.saving = true, loopCursor.prev = 5, loopCursor.next = 8, flowApi.flowSave(mergeRecords(mergeRecords({}, ctx.current), {}, {
              DraftJSON: ctx.buildDSL()
            }));
          case 8:
            if (!isSuccessCode((fieldValue = loopCursor.sent).data.code)) {
              loopCursor.next = 15;
              break;
            }
            return ctx.current = fieldValue.data.data, fieldValueItem && message.success(ctx.$t("FlowManager.saveDraftSuccess")), loopCursor.next = 14, ctx.refresh();
          case 14:
            return loopCursor.abrupt("return", true);
          case 15:
            return message.error(fieldValue.data.msg || ctx.$t("FlowManager.requestFailed")), loopCursor.abrupt("return", false);
          case 19:
            return loopCursor.prev = 19, loopCursor.t0 = loopCursor.catch(5), fieldValueContext = loopCursor.t0.response && loopCursor.t0.response.data, message.error(fieldValueContext && fieldValueContext.msg || loopCursor.t0.message || ctx.$t("FlowManager.requestFailed")), loopCursor.abrupt("return", false);
          case 24:
            return loopCursor.prev = 24, ctx.saving = false, loopCursor.finish(24);
          case 27:
          case "end":
            return loopCursor.stop();
        }
      }, resolveValue, null, [[5, 19, 24, 27]]);
    }))();
  
}

export function validateCurrent(this: Value) {
  const ctx: Value = this;
return runTask(getTaskRuntime().mark(function resolveValue() {
      var fieldValueReference: Value, fieldValueSummary: Value;
      return getTaskRuntime().wrap(function (loopCursor?: Value) {
        for (;;) switch (loopCursor.prev = loopCursor.next) {
          case 0:
            if (ctx.validateRequiredFields()) {
              loopCursor.next = 2;
              break;
            }
            return loopCursor.abrupt("return");
          case 2:
            return loopCursor.prev = 2, loopCursor.next = 5, flowApi.flowValidate(ctx.current.FlowUuid, ctx.buildDSL());
          case 5:
            isSuccessCode((fieldValueReference = loopCursor.sent).data.code) ? message.success(ctx.$t("FlowManager.validateSuccess")) : message.error(fieldValueReference.data.msg || ctx.$t("FlowManager.requestFailed"));
            loopCursor.next = 13;
            break;
          case 9:
            loopCursor.prev = 9;
            loopCursor.t0 = loopCursor.catch(2);
            fieldValueSummary = loopCursor.t0.response && loopCursor.t0.response.data;
            message.error(fieldValueSummary && fieldValueSummary.msg || loopCursor.t0.message || ctx.$t("FlowManager.requestFailed"));
          case 13:
          case "end":
            return loopCursor.stop();
        }
      }, resolveValue, null, [[2, 9]]);
    }))();
  
}

export function publishCurrent(this: Value) {
  const ctx: Value = this;
return runTask(getTaskRuntime().mark(function resolveValue() {
      var fieldValueDetail: Value, fieldValuePayload: Value;
      return getTaskRuntime().wrap(function (loopCursor?: Value) {
        for (;;) switch (loopCursor.prev = loopCursor.next) {
          case 0:
            if (ctx.validateRequiredFields()) {
              loopCursor.next = 2;
              break;
            }
            return loopCursor.abrupt("return");
          case 2:
            return loopCursor.next = 4, ctx.saveCurrent({
              notifyDraft: false
            });
          case 4:
            if (loopCursor.sent) {
              loopCursor.next = 6;
              break;
            }
            return loopCursor.abrupt("return");
          case 6:
            return loopCursor.prev = 6, loopCursor.next = 9, flowApi.flowPublish(ctx.current.FlowUuid);
          case 9:
            isSuccessCode((fieldValueDetail = loopCursor.sent).data.code) ? (ctx.current = fieldValueDetail.data.data, message.success(ctx.$t("FlowManager.publishSuccess")), ctx.refresh()) : message.error(fieldValueDetail.data.msg || ctx.$t("FlowManager.requestFailed"));
            loopCursor.next = 17;
            break;
          case 13:
            loopCursor.prev = 13;
            loopCursor.t0 = loopCursor.catch(6);
            fieldValuePayload = loopCursor.t0.response && loopCursor.t0.response.data;
            message.error(fieldValuePayload && fieldValuePayload.msg || loopCursor.t0.message || ctx.$t("FlowManager.requestFailed"));
          case 17:
          case "end":
            return loopCursor.stop();
        }
      }, resolveValue, null, [[6, 13]]);
    }))();
  
}

export function stopCurrent(this: Value) {
  const ctx: Value = this;
return runTask(getTaskRuntime().mark(function resolveValue() {
      return getTaskRuntime().wrap(function (loopCursor?: Value) {
        for (;;) switch (loopCursor.prev = loopCursor.next) {
          case 0:
            return loopCursor.next = 2, flowApi.flowDisable(ctx.current.FlowUuid);
          case 2:
            isSuccessCode(loopCursor.sent.data.code) && (ctx.current.Status = 0, message.success(ctx.$t("FlowManager.disableSuccess")), ctx.refresh());
          case 4:
          case "end":
            return loopCursor.stop();
        }
      }, resolveValue);
    }))();
  
}

export function stopFlow(this: Value, flowUuidValue?: Value) {
  const ctx: Value = this;
    var flowContext: Value = ctx;
    return runTask(getTaskRuntime().mark(function resolveValue() {
      return getTaskRuntime().wrap(function (loopCursor?: Value) {
        for (;;) switch (loopCursor.prev = loopCursor.next) {
          case 0:
            return loopCursor.next = 2, flowApi.flowDisable(flowUuidValue.FlowUuid);
          case 2:
            isSuccessCode(loopCursor.sent.data.code) && (flowUuidValue.Status = 0, message.success(flowContext.$t("FlowManager.disableSuccess")), flowContext.refresh());
          case 4:
          case "end":
            return loopCursor.stop();
        }
      }, resolveValue);
    }))();
  
}

export function removeFlow(this: Value, flowUuidValue?: Value) {
  const ctx: Value = this;
return runTask(getTaskRuntime().mark(function resolveValue() {
      return getTaskRuntime().wrap(function (loopCursor?: Value) {
        for (;;) switch (loopCursor.prev = loopCursor.next) {
          case 0:
            return loopCursor.next = 2, flowApi.flowDelete(flowUuidValue.FlowUuid);
          case 2:
            isSuccessCode(loopCursor.sent.data.code) && (ctx.current && ctx.current.FlowUuid === flowUuidValue.FlowUuid && (ctx.current = null, ctx.graph.clearCells()), ctx.refresh());
          case 4:
          case "end":
            return loopCursor.stop();
        }
      }, resolveValue);
    }))();
  
}
