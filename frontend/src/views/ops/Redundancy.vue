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
import { ref as __ref, computed as __computed, watch as __watch, provide as __provide, onMounted as __onMounted, onActivated as __onActivated, onBeforeUnmount as __onBeforeUnmount, onUnmounted as __onUnmounted, onUpdated as __onUpdated, onDeactivated as __onDeactivated, nextTick as __nextTick } from "vue";
import { useRoute as __useRoute, useRouter as __useRouter, onBeforeRouteLeave as __onBeforeRouteLeave } from "vue-router";
import { useI18nLocale as __useI18nLocale } from "@/composables/useI18nLocale";
import { createPiniaCompat as __createPiniaCompat } from "@/composables/usePiniaCompat";
import { message as __message, confirm as __confirm, notification as __notification } from "@/utils/feedback";
import { eventBus as __eventBus } from "@/utils/event-bus";
import { createLegacyForm as __createLegacyForm } from "@/composables/useForm";
import { getTaskRuntime } from "@/utils/common/task-runtime";
import { runTask } from "@/utils/common/task-runtime";
import * as routes from "@/constants/Routes";
import * as request from "@/api/services/ViewApi";
import type { DynamicValue } from "@/types/dynamic";
defineOptions({ name: "RedundancySettings" });
const __emitDecl = defineEmits([]);
function __getPath(obj: DynamicValue, pathValue: string): DynamicValue {const parts = pathValue.split(".");let cur = obj;for (const part of parts) {if (cur == null) return undefined;cur = cur[part];}return cur;}
function resolveValue() {
  return aResult.apply(__state, arguments as DynamicValue);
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
  return aResult2.apply(__state, arguments as DynamicValue);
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
  return aResult3.apply(__state, arguments as DynamicValue);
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
const __route = __useRoute();
const __router = __useRouter();
const { t: __t, te: __te, locale: __locale } = __useI18nLocale();
const __vuex = __createPiniaCompat();
const __ref_form = __ref(null);
const loading = __ref(undefined);
const saving = __ref(undefined);
const switching = __ref(undefined);
const refreshTimer = __ref(undefined);
const form = __ref(undefined);
const status = __ref(undefined);
const formLayout = __ref(undefined);
const rules = __ref(undefined);
function startRefresh() {
  var componentInstance = __state;
  null === __state.refreshTimer && (__state.loadStatus(), __state.refreshTimer = window.setInterval(function () {
    return componentInstance.loadStatus(false);
  }, 3000));
}
function stopRefresh() {
  null !== __state.refreshTimer && (window.clearInterval(__state.refreshTimer), __state.refreshTimer = null);
}
function loadStatus() {
  var localValue = arguments,
    componentInstance = __state;
  return runTask(getTaskRuntime().mark(function resolveValue() {
    var fieldValue, fieldValue2;
    return getTaskRuntime().wrap(function (loopCursor) {
      for (;;) switch (loopCursor.prev = loopCursor.next) {
        case 0:
          if (fieldValue = !(localValue.length > 0 && void 0 !== localValue[0]) || localValue[0], !componentInstance.loading) {
            loopCursor.next = 3;
            break;
          }
          return loopCursor.abrupt("return");
        case 3:
          return componentInstance.loading = fieldValue, loopCursor.prev = 4, loopCursor.next = 7, resolveValue();
        case 7:
          fieldValue2 = loopCursor.sent;
          componentInstance.status = fieldValue2.data || {};
          componentInstance.status.config && fieldValue && (componentInstance.form = Object.assign({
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
          }, componentInstance.status.config, {
            enabled: true
          }));
          loopCursor.next = 15;
          break;
        case 12:
          loopCursor.prev = 12;
          loopCursor.t0 = loopCursor.catch(4);
          fieldValue && __message.error(componentInstance.$t("redundancy.loadFailed"));
        case 15:
          return loopCursor.prev = 15, componentInstance.loading = false, loopCursor.finish(15);
        case 18:
        case "end":
          return loopCursor.stop();
      }
    }, resolveValue, null, [[4, 12, 15, 18]]);
  }))();
}
function saveConfig() {
  var componentInstance = __state;
  __state.$refs.form.validate(function () {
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
            return componentInstance.saving = true, loopCursor.prev = 3, loopCursor.next = 6, resolveValue3(componentInstance.form);
          case 6:
            if ((fieldValue = loopCursor.sent).data && fieldValue.data.code === 0) {
              loopCursor.next = 9;
              break;
            }
            throw new Error("save failed");
          case 9:
            __message.success(componentInstance.$t("redundancy.saveSuccess"));
            loopCursor.next = 15;
            break;
          case 12:
            loopCursor.prev = 12;
            loopCursor.t0 = loopCursor.catch(3);
            __message.error(componentInstance.$t("redundancy.saveFailed"));
          case 15:
            return loopCursor.prev = 15, componentInstance.saving = false, loopCursor.finish(15);
          case 18:
          case "end":
            return loopCursor.stop();
        }
      }, resolveValue, null, [[3, 12, 15, 18]]);
    }));
    return function (selectedValue?: DynamicValue) {
      return resolvedValue.apply(__state, arguments as DynamicValue);
    };
  }());
}
function switchRole() {
  var componentInstance = __state;
  return runTask(getTaskRuntime().mark(function resolveValue() {
    var fieldValue;
    return getTaskRuntime().wrap(function (loopCursor) {
      for (;;) switch (loopCursor.prev = loopCursor.next) {
        case 0:
          return componentInstance.switching = true, loopCursor.prev = 1, loopCursor.next = 4, resolveValue2();
        case 4:
          if ((fieldValue = loopCursor.sent).data && fieldValue.data.code === 0) {
            loopCursor.next = 7;
            break;
          }
          throw new Error("switch failed");
        case 7:
          return loopCursor.next = 9, componentInstance.loadStatus(false);
        case 9:
          loopCursor.next = 14;
          break;
        case 11:
          loopCursor.prev = 11;
          loopCursor.t0 = loopCursor.catch(1);
          __message.error(componentInstance.$t("redundancy.switchoverFailed"));
        case 14:
          return loopCursor.prev = 14, componentInstance.switching = false, loopCursor.finish(14);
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
const __state: Record<string, DynamicValue> = { get $route() { return __route; }, get $router() { return __router; }, get $store() { return __vuex.store; }, get $refs() { return __refs; }, get $t() { return __t; }, get $te() { return __te; }, get $tc() { return __t; }, get $i18n() { return __i18nProxy; }, get $EventBus() { return __eventBus; }, get $emit() { return __emitDecl; }, get $form() { return { createForm: () => __createLegacyForm() }; }, 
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
const __refsList: Record<string, DynamicValue> = { "form": __ref_form };
const __refs = new Proxy({}, { get(_target, key) {if (typeof key !== "string") return undefined;const holder = __refsList[key];return holder ? holder.value : undefined;}, set(_target, key, value) {if (typeof key === "string" && __refsList[key]) {__refsList[key].value = value;return true;}return false;} });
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
    message: __state.$t("redundancy.modeRequired"),
    trigger: "change"
  }],
  primary_address: [{
    required: true,
    message: __state.$t("redundancy.addressRequired"),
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
__onActivated(function () {
  __state.startRefresh();
});
__onBeforeUnmount(function () {
  __state.stopRefresh();
});
__onDeactivated(function () {
  __state.stopRefresh();
});
__onBeforeRouteLeave(function (dataValue, optionValue, inputValue) {
  __state.stopRefresh();
  inputValue();
});
(() => {
  __state.startRefresh();
})();
defineExpose(__state);</script>
<style src="@/styles/views/ops/Redundancy.css"></style>
