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

export function loadDSL(this: Value, fieldValueShared: Value) {
  const __viewContext: Value = this;
    return flowdslMod.loadDSL.apply(__viewContext, arguments as Value);
  
}

export function saveCurrent(this: Value, _extraArg1: Value, _extraArg2: Value, _extraArg3: Value, _extraArg4: Value, _extraArg5: Value, _extraArg6: Value, _extraArg7: Value, _extraArg8: Value) {
  const __viewContext: Value = this;
    var currentFieldValueSecondaryValue = arguments,
      componentInstanceReceived = __viewContext;
    return runTask(getTaskRuntime().mark(function resolveValueComputed() {
      var currentFieldValueSecondaryResult: Value, currentFieldValueSecondaryItem: Value, currentFieldValueSecondaryCandidate: Value, currentFieldValueSecondaryContext: Value;
      return getTaskRuntime().wrap(function (loopCursorCaptured?: Value) {
        for (;;) switch (loopCursorCaptured.prev = loopCursorCaptured.next) {
          case 0:
            if (currentFieldValueSecondaryResult = currentFieldValueSecondaryValue.length > 0 && void 0 !== currentFieldValueSecondaryValue[0] ? currentFieldValueSecondaryValue[0] : {}, componentInstanceReceived.current) {
              loopCursorCaptured.next = 3;
              break;
            }
            return loopCursorCaptured.abrupt("return", componentInstanceReceived.newFlow());
          case 3:
            return currentFieldValueSecondaryItem = false !== currentFieldValueSecondaryResult.notifyDraft, componentInstanceReceived.saving = true, loopCursorCaptured.prev = 5, loopCursorCaptured.next = 8, flowApi.flowSave(mergeRecords(mergeRecords({}, componentInstanceReceived.current), {}, {
              DraftJSON: componentInstanceReceived.buildDSL()
            }));
          case 8:
            if ((currentFieldValueSecondaryCandidate = loopCursorCaptured.sent).data.code !== 0) {
              loopCursorCaptured.next = 15;
              break;
            }
            return componentInstanceReceived.current = currentFieldValueSecondaryCandidate.data.data, currentFieldValueSecondaryItem && __message.success(componentInstanceReceived.$t("FlowManager.saveDraftSuccess")), loopCursorCaptured.next = 14, componentInstanceReceived.refresh();
          case 14:
            return loopCursorCaptured.abrupt("return", true);
          case 15:
            return __message.error(currentFieldValueSecondaryCandidate.data.msg || componentInstanceReceived.$t("FlowManager.requestFailed")), loopCursorCaptured.abrupt("return", false);
          case 19:
            return loopCursorCaptured.prev = 19, loopCursorCaptured.t0 = loopCursorCaptured.catch(5), currentFieldValueSecondaryContext = loopCursorCaptured.t0.response && loopCursorCaptured.t0.response.data, __message.error(currentFieldValueSecondaryContext && currentFieldValueSecondaryContext.msg || loopCursorCaptured.t0.message || componentInstanceReceived.$t("FlowManager.requestFailed")), loopCursorCaptured.abrupt("return", false);
          case 24:
            return loopCursorCaptured.prev = 24, componentInstanceReceived.saving = false, loopCursorCaptured.finish(24);
          case 27:
          case "end":
            return loopCursorCaptured.stop();
        }
      }, resolveValueComputed, null, [[5, 19, 24, 27]]);
    }))();
  
}

export function validateCurrent(this: Value) {
  const __viewContext: Value = this;
    var componentInstanceResolved = __viewContext;
    return runTask(getTaskRuntime().mark(function resolveValueContextual() {
      var currentFieldValueSecondaryReference: Value, currentFieldValueSecondarySummary: Value;
      return getTaskRuntime().wrap(function (loopCursorCombined?: Value) {
        for (;;) switch (loopCursorCombined.prev = loopCursorCombined.next) {
          case 0:
            if (componentInstanceResolved.validateRequiredFields()) {
              loopCursorCombined.next = 2;
              break;
            }
            return loopCursorCombined.abrupt("return");
          case 2:
            return loopCursorCombined.prev = 2, loopCursorCombined.next = 5, flowApi.flowValidate(componentInstanceResolved.current.FlowUuid, componentInstanceResolved.buildDSL());
          case 5:
            (currentFieldValueSecondaryReference = loopCursorCombined.sent).data.code === 0 ? __message.success(componentInstanceResolved.$t("FlowManager.validateSuccess")) : __message.error(currentFieldValueSecondaryReference.data.msg || componentInstanceResolved.$t("FlowManager.requestFailed"));
            loopCursorCombined.next = 13;
            break;
          case 9:
            loopCursorCombined.prev = 9;
            loopCursorCombined.t0 = loopCursorCombined.catch(2);
            currentFieldValueSecondarySummary = loopCursorCombined.t0.response && loopCursorCombined.t0.response.data;
            __message.error(currentFieldValueSecondarySummary && currentFieldValueSecondarySummary.msg || loopCursorCombined.t0.message || componentInstanceResolved.$t("FlowManager.requestFailed"));
          case 13:
          case "end":
            return loopCursorCombined.stop();
        }
      }, resolveValueContextual, null, [[2, 9]]);
    }))();
  
}

export function publishCurrent(this: Value) {
  const __viewContext: Value = this;
    var componentInstanceSelected = __viewContext;
    return runTask(getTaskRuntime().mark(function resolveValueCurrent() {
      var currentFieldValueSecondaryDetail: Value, currentFieldValueSecondaryPayload: Value;
      return getTaskRuntime().wrap(function (loopCursorCompact?: Value) {
        for (;;) switch (loopCursorCompact.prev = loopCursorCompact.next) {
          case 0:
            if (componentInstanceSelected.validateRequiredFields()) {
              loopCursorCompact.next = 2;
              break;
            }
            return loopCursorCompact.abrupt("return");
          case 2:
            return loopCursorCompact.next = 4, componentInstanceSelected.saveCurrent({
              notifyDraft: false
            });
          case 4:
            if (loopCursorCompact.sent) {
              loopCursorCompact.next = 6;
              break;
            }
            return loopCursorCompact.abrupt("return");
          case 6:
            return loopCursorCompact.prev = 6, loopCursorCompact.next = 9, flowApi.flowPublish(componentInstanceSelected.current.FlowUuid);
          case 9:
            (currentFieldValueSecondaryDetail = loopCursorCompact.sent).data.code === 0 ? (componentInstanceSelected.current = currentFieldValueSecondaryDetail.data.data, __message.success(componentInstanceSelected.$t("FlowManager.publishSuccess")), componentInstanceSelected.refresh()) : __message.error(currentFieldValueSecondaryDetail.data.msg || componentInstanceSelected.$t("FlowManager.requestFailed"));
            loopCursorCompact.next = 17;
            break;
          case 13:
            loopCursorCompact.prev = 13;
            loopCursorCompact.t0 = loopCursorCompact.catch(6);
            currentFieldValueSecondaryPayload = loopCursorCompact.t0.response && loopCursorCompact.t0.response.data;
            __message.error(currentFieldValueSecondaryPayload && currentFieldValueSecondaryPayload.msg || loopCursorCompact.t0.message || componentInstanceSelected.$t("FlowManager.requestFailed"));
          case 17:
          case "end":
            return loopCursorCompact.stop();
        }
      }, resolveValueCurrent, null, [[6, 13]]);
    }))();
  
}

export function stopCurrent(this: Value) {
  const __viewContext: Value = this;
    var componentInstanceShared = __viewContext;
    return runTask(getTaskRuntime().mark(function resolveValueDerived() {
      return getTaskRuntime().wrap(function (loopCursorComputed?: Value) {
        for (;;) switch (loopCursorComputed.prev = loopCursorComputed.next) {
          case 0:
            return loopCursorComputed.next = 2, flowApi.flowDisable(componentInstanceShared.current.FlowUuid);
          case 2:
            loopCursorComputed.sent.data.code === 0 && (componentInstanceShared.current.Status = 0, __message.success(componentInstanceShared.$t("FlowManager.disableSuccess")), componentInstanceShared.refresh());
          case 4:
          case "end":
            return loopCursorComputed.stop();
        }
      }, resolveValueDerived);
    }))();
  
}

export function stopFlow(this: Value, flowUuidValueQuaternary: Value) {
  const __viewContext: Value = this;
    var componentInstanceSource = __viewContext;
    return runTask(getTaskRuntime().mark(function resolveValueDetailed() {
      return getTaskRuntime().wrap(function (loopCursorContextual?: Value) {
        for (;;) switch (loopCursorContextual.prev = loopCursorContextual.next) {
          case 0:
            return loopCursorContextual.next = 2, flowApi.flowDisable(flowUuidValueQuaternary.FlowUuid);
          case 2:
            loopCursorContextual.sent.data.code === 0 && (flowUuidValueQuaternary.Status = 0, __message.success(componentInstanceSource.$t("FlowManager.disableSuccess")), componentInstanceSource.refresh());
          case 4:
          case "end":
            return loopCursorContextual.stop();
        }
      }, resolveValueDetailed);
    }))();
  
}

export function removeFlow(this: Value, flowUuidValueQuinary: Value) {
  const __viewContext: Value = this;
    var componentInstanceStaged = __viewContext;
    return runTask(getTaskRuntime().mark(function resolveValueEffective() {
      return getTaskRuntime().wrap(function (loopCursorCurrent?: Value) {
        for (;;) switch (loopCursorCurrent.prev = loopCursorCurrent.next) {
          case 0:
            return loopCursorCurrent.next = 2, flowApi.flowDelete(flowUuidValueQuinary.FlowUuid);
          case 2:
            loopCursorCurrent.sent.data.code === 0 && (componentInstanceStaged.current && componentInstanceStaged.current.FlowUuid === flowUuidValueQuinary.FlowUuid && (componentInstanceStaged.current = null, componentInstanceStaged.graph.clearCells()), componentInstanceStaged.refresh());
          case 4:
          case "end":
            return loopCursorCurrent.stop();
        }
      }, resolveValueEffective);
    }))();
  
}
