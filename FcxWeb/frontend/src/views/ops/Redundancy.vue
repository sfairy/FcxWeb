<template>

<section class="redundancy-page view-redundancy">
  <div class="page-actions">
    <a-button icon="reload" :loading="loading" @click="loadStatus">
      {{ $t('redundancy.refresh') }}</a-button>
      <a-button type="primary" icon="save" :loading="saving" @click="saveConfig">
        {{ $t('redundancy.save') }}</a-button>
      </div>
      <a-form class="settings-form" :model="form" :rules="rules" v-bind="formLayout" ref="__ref_form">
        <div class="settings-section">
          <h2>
            {{ $t('redundancy.modeSection') }}</h2>
            <div class="section-content">
              <a-form-item :label="$t('redundancy.mode')" name="mode">
                <a-select v-model:value="form.mode">
                  <a-select-option value="primary">
                    {{ $t('redundancy.primaryServer') }}</a-select-option>
                    <a-select-option value="backup">
                      {{ $t('redundancy.backupServer') }}</a-select-option>
                    </a-select>
                  </a-form-item>
                  <a-form-item :label="$t('redundancy.failoverTimeout')" name="failover_timeout_ms">
                    <a-input-number :min="1000" :step="1000" v-model:value="form.failover_timeout_ms">
                    </a-input-number>
                  </a-form-item>
                  <a-form-item :label="$t('redundancy.connectionWait')" name="connection_wait_ms">
                    <a-input-number :min="1000" :step="1000" v-model:value="form.connection_wait_ms">
                    </a-input-number>
                  </a-form-item>
                </div>
              </div>
              <template v-if="'primary'===form.mode">
                <div class="settings-section">
                  <h2>
                    {{ $t('redundancy.primaryConfig') }}</h2>
                    <div class="section-content inline-action">
                      <a-form-item :label="$t('redundancy.recoveryMode')" name="recovery_mode">
                        <a-select v-model:value="form.recovery_mode">
                          <a-select-option value="auto">
                            {{ $t('redundancy.automatic') }}</a-select-option>
                            <a-select-option value="manual">
                              {{ $t('redundancy.manual') }}</a-select-option>
                            </a-select>
                          </a-form-item>
                          <a-button class="switch-button" :disabled="'manual'!==form.recovery_mode" :loading="switching" @click="switchRole">
                            {{ $t('redundancy.switchover') }}</a-button>
                          </div>
                        </div>
                      </template>
                      <template v-else>
                        <div class="settings-section">
                          <h2>
                            {{ $t('redundancy.backupConfig') }}</h2>
                            <div class="section-content">
                              <a-form-item :label="$t('redundancy.primaryAddress')" name="primary_address">
                                <a-input :placeholder="$t('redundancy.addressPlaceholder')" v-model:value="form.primary_address">
                                </a-input>
                              </a-form-item>
                              <a-form-item :label="$t('redundancy.primaryPort')" name="primary_port">
                                <a-input-number :min="1" :max="65535" v-model:value="form.primary_port">
                                </a-input-number>
                              </a-form-item>
                              <a-form-item :label="$t('redundancy.heartbeatInterval')" name="heartbeat_interval_ms">
                                <a-input-number :min="100" :step="100" v-model:value="form.heartbeat_interval_ms">
                                </a-input-number>
                              </a-form-item>
                              <a-form-item :label="$t('redundancy.heartbeatTimeout')" name="heartbeat_timeout_ms">
                                <a-input-number :min="100" :step="100" v-model:value="form.heartbeat_timeout_ms">
                                </a-input-number>
                              </a-form-item>
                              <a-form-item :label="$t('redundancy.failureLimit')" name="heartbeat_failure_limit">
                                <a-input-number :min="1" v-model:value="form.heartbeat_failure_limit">
                                </a-input-number>
                              </a-form-item>
                              <a-form-item :label="$t('redundancy.httpTimeout')" name="http_connection_timeout_ms">
                                <a-input-number :min="100" :step="100" v-model:value="form.http_connection_timeout_ms">
                                </a-input-number>
                              </a-form-item>
                            </div>
                          </div>
                        </template>
                      </a-form>
                      <div class="settings-section status-section">
                        <h2>
                          {{ $t('redundancy.statusSection') }}</h2>
                          <div class="status-grid">
                            <div>
                              <span>
                                {{ $t('redundancy.currentNodeStatus') }}:</span>
                                <strong :class="statusClass(status.current_node_status)">
                                  {{ status.current_node_status||'-' }}</strong>
                                </div>
                                <div>
                                  <span>
                                    {{ $t('redundancy.redundantNodeStatus') }}:</span>
                                    <strong :class="statusClass(status.redundant_node_status)">
                                      {{ status.redundant_node_status||'-' }}</strong>
                                    </div>
                                  </div>
                                </div>
                              </section>

</template>

<script setup lang="ts">
import { ref, computed, watch, provide, onMounted, onActivated, onBeforeUnmount, onUnmounted, onUpdated, onDeactivated, nextTick } from "vue";
import { useRoute, useRouter, onBeforeRouteLeave } from "vue-router";
import { useI18nLocale as __useI18nLocale } from "@/composables/useI18nLocale";
import { createPiniaCompat } from "@/composables/usePiniaCompat";
import { message, confirm, notification } from "@/utils/feedback";
import { eventBus } from "@/utils/event-bus";
import { createLegacyForm } from "@/composables/useForm";
import { getTaskRuntime } from "@/utils/common/task-runtime";
import { runTask } from "@/utils/common/task-runtime";
import * as routes from "@/constants/Routes";
import * as request from "@/api/services/ViewApi";
import type { DynamicValue } from "@/types/dynamic";
import { isSuccessCode } from "@/utils/response";
defineOptions({ name: "RedundancySettings" });
const __emitDecl = defineEmits([]);
function __getPath(obj: DynamicValue, pathValue: string): DynamicValue {const parts = pathValue.split(".");let cur = obj;for (const part of parts) {if (cur == null) return undefined;cur = cur[part];}return cur;}
function resolveValue() {
  return aResult.apply(state, arguments as DynamicValue);
}
var aResult: DynamicValue = runTask(getTaskRuntime().mark(function resolveValue() {
  return getTaskRuntime().wrap(function (prevValue?: DynamicValue) {
    for (;;) switch (prevValue.prev = prevValue.next) {
      case 0:
        return prevValue.abrupt("return", request.request(routes.REDUNDANCYSTATUS, request.httpMethods.GET, {}));
      case 1:
      case "end":
        return prevValue.stop();
    }
  }, resolveValue);
}));
function resolveValue2() {
  return aResult2.apply(state, arguments as DynamicValue);
}
var aResult2 = runTask(getTaskRuntime().mark(function resolveValue() {
  return getTaskRuntime().wrap(function (loopCursor?: DynamicValue) {
    for (;;) switch (loopCursor.prev = loopCursor.next) {
      case 0:
        return loopCursor.abrupt("return", request.request(routes.REDUNDANCYSWITCHOVER, request.httpMethods.POST, {}));
      case 1:
      case "end":
        return loopCursor.stop();
    }
  }, resolveValue);
}));
function resolveValue3(fieldValue) {
  return aResult3.apply(state, arguments as DynamicValue);
}
var aResult3 = runTask(getTaskRuntime().mark(function resolveValue(itemValue?: DynamicValue) {
  return getTaskRuntime().wrap(function (loopCursor) {
    for (;;) switch (loopCursor.prev = loopCursor.next) {
      case 0:
        return loopCursor.abrupt("return", request.request(routes.REDUNDANCYCONFIG, request.httpMethods.POST, itemValue, {
          headers: {
            "Content-Type": "application/json"
          }
        }));
      case 1:
      case "end":
        return loopCursor.stop();
    }
  }, resolveValue);
}));
const __route = useRoute();
const __router = useRouter();
const { t: __t, te: __te, locale: __locale } = __useI18nLocale();
const __vuex = createPiniaCompat();
const __ref_form = ref(null);
const loading = ref(undefined);
const saving = ref(undefined);
const switching = ref(undefined);
const refreshTimer = ref(undefined);
const form = ref(undefined);
const status = ref(undefined);
const formLayout = ref(undefined);
const rules = ref(undefined);
function startRefresh() {
  null === state.refreshTimer && (state.loadStatus(), state.refreshTimer = window.setInterval(function () {
    return state.loadStatus(false);
  }, 3000));
}
function stopRefresh() {
  null !== state.refreshTimer && (window.clearInterval(state.refreshTimer), state.refreshTimer = null);
}
function loadStatus() {
  var localValue = arguments;
  return runTask(getTaskRuntime().mark(function resolveValue() {
    var fieldValue, fieldValue2;
    return getTaskRuntime().wrap(function (loopCursor) {
      for (;;) switch (loopCursor.prev = loopCursor.next) {
        case 0:
          if (fieldValue = !(localValue.length > 0 && void 0 !== localValue[0]) || localValue[0], !state.loading) {
            loopCursor.next = 3;
            break;
          }
          return loopCursor.abrupt("return");
        case 3:
          return state.loading = fieldValue, loopCursor.prev = 4, loopCursor.next = 7, resolveValue();
        case 7:
          fieldValue2 = loopCursor.sent;
          state.status = fieldValue2.data || {};
          state.status.config && fieldValue && (state.form = Object.assign({
            enabled: true,
            mode: "primary",
            level: "cold",
            failover_timeout_ms: 10000,
            connection_wait_ms: 10000,
            recovery_mode: "auto",
            primary_address: "",
            primary_port: 8081,
            heartbeat_interval_ms: 1000,
            heartbeat_timeout_ms: 3000,
            heartbeat_failure_limit: 3,
            http_connection_timeout_ms: 10000
          }, state.status.config, {
            enabled: true
          }));
          loopCursor.next = 15;
          break;
        case 12:
          loopCursor.prev = 12;
          loopCursor.t0 = loopCursor.catch(4);
          fieldValue && message.error(state.$t("redundancy.loadFailed"));
        case 15:
          return loopCursor.prev = 15, state.loading = false, loopCursor.finish(15);
        case 18:
        case "end":
          return loopCursor.stop();
      }
    }, resolveValue, null, [[4, 12, 15, 18]]);
  }))();
}
function saveConfig() {
  state.$refs.form.validate(function () {
    var resolvedValue = runTask(getTaskRuntime().mark(function resolveValue(resultValue?: DynamicValue) {
      var fieldValue;
      return getTaskRuntime().wrap(function (loopCursor) {
        for (;;) switch (loopCursor.prev = loopCursor.next) {
          case 0:
            if (resultValue) {
              loopCursor.next = 2;
              break;
            }
            return loopCursor.abrupt("return");
          case 2:
            return state.saving = true, loopCursor.prev = 3, loopCursor.next = 6, resolveValue3(state.form);
          case 6:
            if ((fieldValue = loopCursor.sent).data && isSuccessCode(fieldValue.data.code)) {
              loopCursor.next = 9;
              break;
            }
            throw new Error("save failed");
          case 9:
            message.success(state.$t("redundancy.saveSuccess"));
            loopCursor.next = 15;
            break;
          case 12:
            loopCursor.prev = 12;
            loopCursor.t0 = loopCursor.catch(3);
            message.error(state.$t("redundancy.saveFailed"));
          case 15:
            return loopCursor.prev = 15, state.saving = false, loopCursor.finish(15);
          case 18:
          case "end":
            return loopCursor.stop();
        }
      }, resolveValue, null, [[3, 12, 15, 18]]);
    }));
    return function (selectedValue?: DynamicValue) {
      return resolvedValue.apply(state, arguments as DynamicValue);
    };
  }());
}
function switchRole() {
  return runTask(getTaskRuntime().mark(function resolveValue() {
    var fieldValue;
    return getTaskRuntime().wrap(function (loopCursor) {
      for (;;) switch (loopCursor.prev = loopCursor.next) {
        case 0:
          return state.switching = true, loopCursor.prev = 1, loopCursor.next = 4, resolveValue2();
        case 4:
          if ((fieldValue = loopCursor.sent).data && isSuccessCode(fieldValue.data.code)) {
            loopCursor.next = 7;
            break;
          }
          throw new Error("switch failed");
        case 7:
          return loopCursor.next = 9, state.loadStatus(false);
        case 9:
          loopCursor.next = 14;
          break;
        case 11:
          loopCursor.prev = 11;
          loopCursor.t0 = loopCursor.catch(1);
          message.error(state.$t("redundancy.switchoverFailed"));
        case 14:
          return loopCursor.prev = 14, state.switching = false, loopCursor.finish(14);
        case 17:
        case "end":
          return loopCursor.stop();
      }
    }, resolveValue, null, [[1, 11, 14, 17]]);
  }))();
}
function statusClass(cellValue) {
  return "Running" === cellValue || "Connected" === cellValue ? "status-ok" : "status-muted";
}
const state: Record<string, DynamicValue> = { get $route() { return __route; }, get $router() { return __router; }, get $store() { return __vuex.store; }, get $refs() { return refs; }, get $t() { return __t; }, get $te() { return __te; }, get $tc() { return __t; }, get $i18n() { return __i18nProxy; }, get $EventBus() { return eventBus; }, get $emit() { return __emitDecl; }, get $form() { return { createForm: () => createLegacyForm() }; }, 
  get loading() {return loading.value;},
  set loading(v: DynamicValue) {loading.value = v;},
  get saving() {return saving.value;},
  set saving(v: DynamicValue) {saving.value = v;},
  get switching() {return switching.value;},
  set switching(v: DynamicValue) {switching.value = v;},
  get refreshTimer() {return refreshTimer.value;},
  set refreshTimer(v: DynamicValue) {refreshTimer.value = v;},
  get form() {return form.value;},
  set form(v: DynamicValue) {form.value = v;},
  get status() {return status.value;},
  set status(v: DynamicValue) {status.value = v;},
  get formLayout() {return formLayout.value;},
  set formLayout(v: DynamicValue) {formLayout.value = v;},
  get rules() {return rules.value;},
  set rules(v: DynamicValue) {rules.value = v;},
  startRefresh: startRefresh,
  stopRefresh: stopRefresh,
  loadStatus: loadStatus,
  saveConfig: saveConfig,
  switchRole: switchRole,
  statusClass: statusClass
};
const refsList: Record<string, DynamicValue> = { "form": __ref_form };
const refs = new Proxy({}, { get(_target, key) {if (typeof key !== "string") return undefined;const holder = refsList[key];return holder ? holder.value : undefined;}, set(_target, key, value) {if (typeof key === "string" && refsList[key]) {refsList[key].value = value;return true;}return false;} });
  const __i18nProxy: DynamicValue = { get locale() { return __locale.value; }, set locale(v: DynamicValue) { __locale.value = v; }, t: (...args: DynamicValue[]) => (__t as DynamicValue)(...args) };
loading.value = false;
saving.value = false;
switching.value = false;
refreshTimer.value = null;
form.value = {
  enabled: true,
  mode: "primary",
  level: "cold",
  failover_timeout_ms: 10000,
  connection_wait_ms: 10000,
  recovery_mode: "auto",
  primary_address: "",
  primary_port: 8081,
  heartbeat_interval_ms: 1000,
  heartbeat_timeout_ms: 3000,
  heartbeat_failure_limit: 3,
  http_connection_timeout_ms: 10000
};
status.value = {};
formLayout.value = {
  labelCol: {
    xs: {
      span: 24
    },
    sm: {
      span: 9
    }
  },
  wrapperCol: {
    xs: {
      span: 24
    },
    sm: {
      span: 15
    }
  }
};
function handleAction(_rule: DynamicValue, value: DynamicValue, callback: (error?: Error) => void) {
  if (value === undefined || value === null || value === "") {
    callback(new Error("必填项"));
    return;
  }
  if (Number.isNaN(Number(value)) || Number(value) <= 0) {
    callback(new Error("请输入大于 0 的数值"));
    return;
  }
  callback();
}
rules.value = {
  mode: [{
    required: true,
    message: state.$t("redundancy.modeRequired"),
    trigger: "change"
  }],
  primary_address: [{
    required: true,
    message: state.$t("redundancy.addressRequired"),
    trigger: "blur"
  }],
  primary_port: [{
    validator: handleAction,
    trigger: "change"
  }],
  failover_timeout_ms: [{
    validator: handleAction,
    trigger: "change"
  }],
  connection_wait_ms: [{
    validator: handleAction,
    trigger: "change"
  }],
  heartbeat_interval_ms: [{
    validator: handleAction,
    trigger: "change"
  }],
  heartbeat_timeout_ms: [{
    validator: handleAction,
    trigger: "change"
  }],
  heartbeat_failure_limit: [{
    validator: handleAction,
    trigger: "change"
  }],
  http_connection_timeout_ms: [{
    validator: handleAction,
    trigger: "change"
  }]
};
onActivated(function () {
  state.startRefresh();
});
onBeforeUnmount(function () {
  state.stopRefresh();
});
onDeactivated(function () {
  state.stopRefresh();
});
onBeforeRouteLeave(function (dataValue, optionValue, inputValue) {
  state.stopRefresh();
  inputValue();
});
(() => {
  state.startRefresh();
})();
defineExpose(state);</script>
<style src="@/styles/views/ops/Redundancy.css"></style>
