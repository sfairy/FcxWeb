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
    var currentValueSecondaryValue = arguments,
      componentInstanceReceived = __viewContext;
    return runTask(getTaskRuntime().mark(function resolveValueComputed() {
      var currentValueSecondaryResult: Value, currentValueSecondaryItem: Value, currentValueSecondaryCandidate: Value, currentValueSecondaryContext: Value;
      return getTaskRuntime().wrap(function (iteratorStateCaptured?: Value) {
        for (;;) switch (iteratorStateCaptured.prev = iteratorStateCaptured.next) {
          case 0:
            if (currentValueSecondaryResult = currentValueSecondaryValue.length > 0 && void 0 !== currentValueSecondaryValue[0] ? currentValueSecondaryValue[0] : {}, componentInstanceReceived.current) {
              iteratorStateCaptured.next = 3;
              break;
            }
            return iteratorStateCaptured.abrupt("return", componentInstanceReceived.newFlow());
          case 3:
            return currentValueSecondaryItem = false !== currentValueSecondaryResult.notifyDraft, componentInstanceReceived.saving = true, iteratorStateCaptured.prev = 5, iteratorStateCaptured.next = 8, flowApi.flowSave(mergeRecords(mergeRecords({}, componentInstanceReceived.current), {}, {
              DraftJSON: componentInstanceReceived.buildDSL()
            }));
          case 8:
            if ((currentValueSecondaryCandidate = iteratorStateCaptured.sent).data.code !== 0) {
              iteratorStateCaptured.next = 15;
              break;
            }
            return componentInstanceReceived.current = currentValueSecondaryCandidate.data.data, currentValueSecondaryItem && __message.success(componentInstanceReceived.$t("FlowManager.saveDraftSuccess")), iteratorStateCaptured.next = 14, componentInstanceReceived.refresh();
          case 14:
            return iteratorStateCaptured.abrupt("return", true);
          case 15:
            return __message.error(currentValueSecondaryCandidate.data.msg || componentInstanceReceived.$t("FlowManager.requestFailed")), iteratorStateCaptured.abrupt("return", false);
          case 19:
            return iteratorStateCaptured.prev = 19, iteratorStateCaptured.t0 = iteratorStateCaptured.catch(5), currentValueSecondaryContext = iteratorStateCaptured.t0.response && iteratorStateCaptured.t0.response.data, __message.error(currentValueSecondaryContext && currentValueSecondaryContext.msg || iteratorStateCaptured.t0.message || componentInstanceReceived.$t("FlowManager.requestFailed")), iteratorStateCaptured.abrupt("return", false);
          case 24:
            return iteratorStateCaptured.prev = 24, componentInstanceReceived.saving = false, iteratorStateCaptured.finish(24);
          case 27:
          case "end":
            return iteratorStateCaptured.stop();
        }
      }, resolveValueComputed, null, [[5, 19, 24, 27]]);
    }))();
  
}

export function validateCurrent(this: Value) {
  const __viewContext: Value = this;
    var componentInstanceResolved = __viewContext;
    return runTask(getTaskRuntime().mark(function resolveValueContextual() {
      var currentValueSecondaryReference: Value, currentValueSecondarySummary: Value;
      return getTaskRuntime().wrap(function (iteratorStateCombined?: Value) {
        for (;;) switch (iteratorStateCombined.prev = iteratorStateCombined.next) {
          case 0:
            if (componentInstanceResolved.validateRequiredFields()) {
              iteratorStateCombined.next = 2;
              break;
            }
            return iteratorStateCombined.abrupt("return");
          case 2:
            return iteratorStateCombined.prev = 2, iteratorStateCombined.next = 5, flowApi.flowValidate(componentInstanceResolved.current.FlowUuid, componentInstanceResolved.buildDSL());
          case 5:
            (currentValueSecondaryReference = iteratorStateCombined.sent).data.code === 0 ? __message.success(componentInstanceResolved.$t("FlowManager.validateSuccess")) : __message.error(currentValueSecondaryReference.data.msg || componentInstanceResolved.$t("FlowManager.requestFailed"));
            iteratorStateCombined.next = 13;
            break;
          case 9:
            iteratorStateCombined.prev = 9;
            iteratorStateCombined.t0 = iteratorStateCombined.catch(2);
            currentValueSecondarySummary = iteratorStateCombined.t0.response && iteratorStateCombined.t0.response.data;
            __message.error(currentValueSecondarySummary && currentValueSecondarySummary.msg || iteratorStateCombined.t0.message || componentInstanceResolved.$t("FlowManager.requestFailed"));
          case 13:
          case "end":
            return iteratorStateCombined.stop();
        }
      }, resolveValueContextual, null, [[2, 9]]);
    }))();
  
}

export function publishCurrent(this: Value) {
  const __viewContext: Value = this;
    var componentInstanceSelected = __viewContext;
    return runTask(getTaskRuntime().mark(function resolveValueCurrent() {
      var currentValueSecondaryDetail: Value, currentValueSecondaryPayload: Value;
      return getTaskRuntime().wrap(function (iteratorStateCompact?: Value) {
        for (;;) switch (iteratorStateCompact.prev = iteratorStateCompact.next) {
          case 0:
            if (componentInstanceSelected.validateRequiredFields()) {
              iteratorStateCompact.next = 2;
              break;
            }
            return iteratorStateCompact.abrupt("return");
          case 2:
            return iteratorStateCompact.next = 4, componentInstanceSelected.saveCurrent({
              notifyDraft: false
            });
          case 4:
            if (iteratorStateCompact.sent) {
              iteratorStateCompact.next = 6;
              break;
            }
            return iteratorStateCompact.abrupt("return");
          case 6:
            return iteratorStateCompact.prev = 6, iteratorStateCompact.next = 9, flowApi.flowPublish(componentInstanceSelected.current.FlowUuid);
          case 9:
            (currentValueSecondaryDetail = iteratorStateCompact.sent).data.code === 0 ? (componentInstanceSelected.current = currentValueSecondaryDetail.data.data, __message.success(componentInstanceSelected.$t("FlowManager.publishSuccess")), componentInstanceSelected.refresh()) : __message.error(currentValueSecondaryDetail.data.msg || componentInstanceSelected.$t("FlowManager.requestFailed"));
            iteratorStateCompact.next = 17;
            break;
          case 13:
            iteratorStateCompact.prev = 13;
            iteratorStateCompact.t0 = iteratorStateCompact.catch(6);
            currentValueSecondaryPayload = iteratorStateCompact.t0.response && iteratorStateCompact.t0.response.data;
            __message.error(currentValueSecondaryPayload && currentValueSecondaryPayload.msg || iteratorStateCompact.t0.message || componentInstanceSelected.$t("FlowManager.requestFailed"));
          case 17:
          case "end":
            return iteratorStateCompact.stop();
        }
      }, resolveValueCurrent, null, [[6, 13]]);
    }))();
  
}

export function stopCurrent(this: Value) {
  const __viewContext: Value = this;
    var componentInstanceShared = __viewContext;
    return runTask(getTaskRuntime().mark(function resolveValueDerived() {
      return getTaskRuntime().wrap(function (iteratorStateComputed?: Value) {
        for (;;) switch (iteratorStateComputed.prev = iteratorStateComputed.next) {
          case 0:
            return iteratorStateComputed.next = 2, flowApi.flowDisable(componentInstanceShared.current.FlowUuid);
          case 2:
            iteratorStateComputed.sent.data.code === 0 && (componentInstanceShared.current.Status = 0, __message.success(componentInstanceShared.$t("FlowManager.disableSuccess")), componentInstanceShared.refresh());
          case 4:
          case "end":
            return iteratorStateComputed.stop();
        }
      }, resolveValueDerived);
    }))();
  
}

export function stopFlow(this: Value, flowUuidValueQuaternary: Value) {
  const __viewContext: Value = this;
    var componentInstanceSource = __viewContext;
    return runTask(getTaskRuntime().mark(function resolveValueDetailed() {
      return getTaskRuntime().wrap(function (iteratorStateContextual?: Value) {
        for (;;) switch (iteratorStateContextual.prev = iteratorStateContextual.next) {
          case 0:
            return iteratorStateContextual.next = 2, flowApi.flowDisable(flowUuidValueQuaternary.FlowUuid);
          case 2:
            iteratorStateContextual.sent.data.code === 0 && (flowUuidValueQuaternary.Status = 0, __message.success(componentInstanceSource.$t("FlowManager.disableSuccess")), componentInstanceSource.refresh());
          case 4:
          case "end":
            return iteratorStateContextual.stop();
        }
      }, resolveValueDetailed);
    }))();
  
}

export function removeFlow(this: Value, flowUuidValueQuinary: Value) {
  const __viewContext: Value = this;
    var componentInstanceStaged = __viewContext;
    return runTask(getTaskRuntime().mark(function resolveValueEffective() {
      return getTaskRuntime().wrap(function (iteratorStateCurrent?: Value) {
        for (;;) switch (iteratorStateCurrent.prev = iteratorStateCurrent.next) {
          case 0:
            return iteratorStateCurrent.next = 2, flowApi.flowDelete(flowUuidValueQuinary.FlowUuid);
          case 2:
            iteratorStateCurrent.sent.data.code === 0 && (componentInstanceStaged.current && componentInstanceStaged.current.FlowUuid === flowUuidValueQuinary.FlowUuid && (componentInstanceStaged.current = null, componentInstanceStaged.graph.clearCells()), componentInstanceStaged.refresh());
          case 4:
          case "end":
            return iteratorStateCurrent.stop();
        }
      }, resolveValueEffective);
    }))();
  
}
