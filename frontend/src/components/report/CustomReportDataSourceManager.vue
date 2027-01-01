<template>

<div>
  <a-modal :title="$t('customReport.dataSourceManager')" :footer="null" width="min(820px, calc(100vw - 32px))" wrap-class-name="custom-report-dialog" v-model:open="visible" @cancel="close">
    <div class="source-manager-toolbar">
      <span>
        {{ $t('customReport.dataSourceDesc') }}</span>
        <a-button type="primary" icon="plus" @click="openCreate">
          {{ $t('customReport.dataSourceNew') }}</a-button>
        </div>
        <a-table size="small" row-key="uuid" :columns="columns" :data-source="sources" :loading="loading" :pagination="{pageSize:6}">
          <template #emptyText>
            <a-empty :description="$t('customReport.dataSourceEmpty')">
            </a-empty>
          </template>
          <template #driver="slotScope">
            {{ driverLabel(slotScope) }}</template>
            <template #endpoint="slotScope, slotData">
              <span>
                {{ endpoint(slotData) }}</span>
              </template>
              <template #enabled="slotScope">
                <a-tag :color="slotScope?'green':'default'">
                  {{ slotScope?$t('customReport.dataSourceEnabled'):$t('customReport.dataSourceDisabled') }}
                </a-tag>
              </template>
              <template #actions="slotScope, slotData">
                <a-button type="link" icon="edit" @click="openEdit(slotData)">
                  {{ $t('customReport.edit') }}</a-button>
                  <a-popconfirm :title="$t('customReport.dataSourceDeleteConfirm',{name:slotData.name})" @confirm="remove(slotData)">
                    <a-button type="link" danger="" icon="delete">
                      {{ $t('customReport.delete') }}</a-button>
                    </a-popconfirm>
                  </template>
                </a-table>
              </a-modal>
              <a-modal :title="editingUuid?$t('customReport.dataSourceEdit'):$t('customReport.dataSourceNew')" :confirm-loading="saving" width="min(680px, calc(100vw - 32px))" wrap-class-name="custom-report-dialog" v-model:open="formVisible" @ok="save" @cancel="resetDraft">
                <a-form class="source-form" layout="vertical">
                  <div class="source-form-grid">
                    <a-form-item :label="$t('customReport.dataSourceName')" required="">
                      <a-input :placeholder="$t('customReport.dataSourceNamePlaceholder')" v-model:value="draft.name">
                      </a-input>
                    </a-form-item>
                    <a-form-item :label="$t('customReport.dataSourceType')" required="">
                      <a-select v-model:value="draft.driver" @change="changeDriver">
                        <template :key="item.value" v-for="item in drivers">
                          <a-select-option :value="item.value" >
                            {{ item.label }}</a-select-option>
                          </template>
                        </a-select>
                      </a-form-item>
                    </div>
                    <template v-if="'sqlite'===draft.driver">
                      <a-form-item :label="$t('customReport.dataSourceFilePath')" required="">
                        <a-input :placeholder="$t('customReport.dataSourceFilePathPlaceholder')" v-model:value="draft.filePath">
                        </a-input>
                      </a-form-item>
                    </template>
                    <template v-else>
                      <template v-if="'influxdb'===draft.driver">
                        <a-form-item label="InfluxDB version">
                          <a-select v-model:value="draft.version">
                            <a-select-option value="2">
                              InfluxDB 2.x (Flux)</a-select-option>
                              <a-select-option value="3">
                                InfluxDB 3.x (InfluxQL)</a-select-option>
                              </a-select>
                            </a-form-item>
                            <div class="source-form-grid">
                              <a-form-item :label="$t('customReport.dataSourceHost')" required="">
                                <a-input :placeholder="$t('customReport.dataSourceHostPlaceholder')" v-model:value="draft.host">
                                </a-input>
                              </a-form-item>
                              <a-form-item :label="$t('customReport.dataSourcePort')">
                                <a-input :placeholder="defaultPort(draft.driver,draft.version)" v-model:value="draft.port">
                                </a-input>
                              </a-form-item>
                            </div>
                            <div class="source-form-grid">
                              <a-form-item :label="'3'===draft.version?'Database':$t('customReport.dataSourceBucket')" required="">
                                <a-input v-model:value="draft.database">
                                </a-input>
                              </a-form-item>
                              <template v-if="'3'!==draft.version">
                                <a-form-item :label="$t('customReport.dataSourceOrg')" required="">
                                  <a-input v-model:value="draft.schema">
                                  </a-input>
                                </a-form-item>
                              </template>
                            </div>
                            <a-form-item :label="$t('customReport.dataSourceToken')" required="">
                              <a-input-password :placeholder="editingUuid?$t('customReport.dataSourcePasswordKeep'):$t('customReport.dataSourceTokenPlaceholder')" v-model:value="draft.password">
                              </a-input-password>
                            </a-form-item>
                          </template>
                          <template v-else>
                            <div class="source-form-grid source-form-grid-3">
                              <a-form-item :label="$t('customReport.dataSourceHost')" required="">
                                <a-input :placeholder="$t('customReport.dataSourceHostPlaceholderDB')" v-model:value="draft.host">
                                </a-input>
                              </a-form-item>
                              <a-form-item :label="'taos'===draft.driver?$t('customReport.dataSourceWsPort'):$t('customReport.dataSourcePort')">
                                <a-input :placeholder="defaultPort(draft.driver)" v-model:value="draft.port">
                                </a-input>
                              </a-form-item>
                              <a-form-item :label="$t('customReport.dataSourceDatabase')" required="">
                                <a-input v-model:value="draft.database">
                                </a-input>
                              </a-form-item>
                            </div>
                            <div class="source-form-grid" :class="{'source-form-grid-3':'clickhouse'!==draft.driver}">
                              <template v-if="'clickhouse'!==draft.driver">
                                <a-form-item :label="$t('customReport.dataSourceSchema')">
                                  <a-input v-model:value="draft.schema">
                                  </a-input>
                                </a-form-item>
                              </template>
                              <a-form-item :label="$t('customReport.dataSourceUsername')">
                                <a-input v-model:value="draft.username">
                                </a-input>
                              </a-form-item>
                              <a-form-item :label="$t('customReport.dataSourcePassword')">
                                <a-input-password :placeholder="editingUuid?$t('customReport.dataSourcePasswordKeep'):''" v-model:value="draft.password">
                                </a-input-password>
                              </a-form-item>
                            </div>
                          </template>
                        </template>
                        <a-checkbox v-model:checked="draft.enabled">
                          {{ $t('customReport.dataSourceEnable') }}</a-checkbox>
                        </a-form>
                        <div class="source-form-footer">
                          <span :class="'success'===testState?'test-success':'test-error'">
                            {{ testMessage }}</span>
                            <a-button icon="api" :loading="testing" @click="testConnection">
                              {{ $t('customReport.dataSourceTestConnection') }}</a-button>
                            </div>
                          </a-modal>
                        </div>

</template>

<script setup lang="ts">
import { ref as __ref, computed as __computed, watch as __watch, provide as __provide, onMounted as __onMounted, onActivated as __onActivated, onBeforeUnmount as __onBeforeUnmount, onUnmounted as __onUnmounted, onUpdated as __onUpdated, onDeactivated as __onDeactivated, nextTick as __nextTick } from "vue";
import { useRoute as __useRoute, useRouter as __useRouter, onBeforeRouteLeave as __onBeforeRouteLeave } from "vue-router";
import { useI18nLocale as __useI18nLocale } from "@/composables/useI18nLocale";
import { createPiniaCompat as __createPiniaCompat } from "@/composables/usePiniaCompat";
import { message as __message, confirm as __confirm, notification as __notification } from "@/utils/feedback";
import { eventBus as __eventBus } from "@/utils/event-bus";
import { createLegacyForm as __createLegacyForm } from "@/composables/useForm";
import { mergeRecords } from "@/utils/common/collection";
import { getAsyncRuntime } from "@/utils/common/async-state";
import { runAsync } from "@/utils/common/async-runner";
import * as customReportApi from "@/api/services/CustomReportApi";
import type { DynamicValue } from "@/types/dynamic";
defineOptions({ name: "CustomReportDataSourceManager" });
const __emitDecl = defineEmits(["changed"]);
function __getPath(obj: DynamicValue, pathValue: string): DynamicValue {const parts = pathValue.split(".");let cur = obj;for (const part of parts) {if (cur == null) return undefined;cur = cur[part];}return cur;}
const __route = __useRoute();
const __router = __useRouter();
const { t: __t, te: __te, locale: __locale } = __useI18nLocale();
const __vuex = __createPiniaCompat();
const __form_ref_form = __ref(null);
const form = __createLegacyForm({ formRef: __form_ref_form }) as unknown as Record<string, DynamicValue>;
const visible = __ref(undefined);
const formVisible = __ref(undefined);
const loading = __ref(undefined);
const saving = __ref(undefined);
const testing = __ref(undefined);
const sources = __ref(undefined);
const drivers = __ref(undefined);
const draft = __ref(undefined);
const editingUuid = __ref(undefined);
const testState = __ref(undefined);
const testMessage = __ref(undefined);
const columns = __computed(function () {
  return [{
    title: sfcVm.$t("customReport.dataSourceName"),
    dataIndex: "name",
    key: "name"
  }, {
    title: sfcVm.$t("customReport.dataSourceType"),
    dataIndex: "driver",
    key: "driver",
    scopedSlots: {
      customRender: "driver"
    },
    width: 120
  }, {
    title: sfcVm.$t("customReport.dataSourceEndpoint"),
    key: "endpoint",
    scopedSlots: {
      customRender: "endpoint"
    }
  }, {
    title: sfcVm.$t("customReport.dataSourceStatus"),
    dataIndex: "enabled",
    key: "enabled",
    scopedSlots: {
      customRender: "enabled"
    },
    width: 90
  }, {
    title: sfcVm.$t("customReport.operation"),
    key: "actions",
    scopedSlots: {
      customRender: "actions"
    },
    width: 145
  }];
});
function open() {
  var componentInstance = sfcVm;
  return runAsync(getAsyncRuntime().mark(function resolveValue() {
    return getAsyncRuntime().wrap(function (prevValue?: DynamicValue) {
      for (;;) switch (prevValue.prev = prevValue.next) {
        case 0:
          return componentInstance.visible = true, prevValue.next = 3, componentInstance.load();
        case 3:
        case "end":
          return prevValue.stop();
      }
    }, resolveValue);
  }))();
}
function close() {
  sfcVm.visible = false;
  sfcVm.formVisible = false;
}
function load() {
  var componentInstanceSecondary = sfcVm;
  return runAsync(getAsyncRuntime().mark(function resolveValueSecondary() {
    var localValue: DynamicValue, currentValueSecondary: DynamicValue;
    return getAsyncRuntime().wrap(function (iteratorState?: DynamicValue) {
      for (;;) switch (iteratorState.prev = iteratorState.next) {
        case 0:
          return componentInstanceSecondary.loading = true, iteratorState.prev = 1, iteratorState.next = 4, customReportApi.customReportDataSources();
        case 4:
          if (localValue = iteratorState.sent, (currentValueSecondary = localValue && localValue.data) && Number(currentValueSecondary.code) === 0) {
            iteratorState.next = 8;
            break;
          }
          throw new Error(currentValueSecondary && currentValueSecondary.error ? currentValueSecondary.error : componentInstanceSecondary.$t("customReport.operationFailed"));
        case 8:
          componentInstanceSecondary.sources = Array.isArray(currentValueSecondary.sources) ? currentValueSecondary.sources : [];
          componentInstanceSecondary.drivers = Array.isArray(currentValueSecondary.drivers) ? currentValueSecondary.drivers : [];
          iteratorState.next = 15;
          break;
        case 12:
          iteratorState.prev = 12;
          iteratorState.t0 = iteratorState.catch(1);
          __message.error(iteratorState.t0.message || componentInstanceSecondary.$t("customReport.operationFailed"));
        case 15:
          return iteratorState.prev = 15, componentInstanceSecondary.loading = false, iteratorState.finish(15);
        case 18:
        case "end":
          return iteratorState.stop();
      }
    }, resolveValueSecondary, null, [[1, 12, 15, 18]]);
  }))();
}
function openCreate() {
  sfcVm.editingUuid = "";
  sfcVm.draft = {
    name: "",
    driver: "mysql",
    version: "2",
    host: "",
    port: "",
    database: "",
    schema: "",
    username: "",
    password: "",
    filePath: "",
    enabled: true
  };
  sfcVm.resetTest();
  sfcVm.formVisible = true;
}
function openEdit(recordItem) {
  sfcVm.editingUuid = recordItem.uuid;
  sfcVm.draft = mergeRecords(mergeRecords(mergeRecords({}, {
    name: "",
    driver: "mysql",
    version: "2",
    host: "",
    port: "",
    database: "",
    schema: "",
    username: "",
    password: "",
    filePath: "",
    enabled: true
  }), recordItem), {}, {
    password: ""
  });
  sfcVm.resetTest();
  sfcVm.formVisible = true;
}
function changeDriver() {
  sfcVm.resetTest();
}
function resetTest() {
  sfcVm.testState = "";
  sfcVm.testMessage = "";
}
function resetDraft() {
  sfcVm.formVisible = false;
  sfcVm.draft = {
    name: "",
    driver: "mysql",
    version: "2",
    host: "",
    port: "",
    database: "",
    schema: "",
    username: "",
    password: "",
    filePath: "",
    enabled: true
  };
  sfcVm.editingUuid = "";
  sfcVm.resetTest();
}
function payload() {
  return mergeRecords(mergeRecords({}, sfcVm.draft), {}, {
    uuid: sfcVm.editingUuid
  });
}
function defaultPort(itemValue, currentValue) {
  return "influxdb" === itemValue ? "3" === currentValue ? "8181" : "8086" : ({
    mysql: "3306",
    postgres: "5432",
    sqlserver: "1433",
    clickhouse: "9000",
    taos: "6041"
  } as Record<string, DynamicValue>)[itemValue] || "";
}
function validate() {
  if (!sfcVm.draft.name) return sfcVm.$t("customReport.dataSourceNameRequired");
  if ("sqlite" === sfcVm.draft.driver) {
    if (!sfcVm.draft.filePath) return sfcVm.$t("customReport.dataSourceFilePathRequired");
  } else {
    if ("influxdb" === sfcVm.draft.driver) {
      if (!sfcVm.draft.host || !sfcVm.draft.database || "3" !== sfcVm.draft.version && !sfcVm.draft.schema || !sfcVm.draft.password && !sfcVm.editingUuid) return sfcVm.$t("customReport.dataSourceInfluxRequired");
    } else {
      if (!sfcVm.draft.host || !sfcVm.draft.database) return sfcVm.$t("customReport.dataSourceHostDbRequired");
    }
  }
  return "";
}
function testConnection() {
  var componentInstanceTertiary = sfcVm;
  return runAsync(getAsyncRuntime().mark(function resolveValueTertiary() {
    var currentValueTertiary: DynamicValue, currentValueQuaternary: DynamicValue, currentValueQuinary: DynamicValue;
    return getAsyncRuntime().wrap(function (iteratorStateSecondary?: DynamicValue) {
      for (;;) switch (iteratorStateSecondary.prev = iteratorStateSecondary.next) {
        case 0:
          if (!(currentValueTertiary = componentInstanceTertiary.validate())) {
            iteratorStateSecondary.next = 4;
            break;
          }
          return __message.warning(currentValueTertiary), iteratorStateSecondary.abrupt("return");
        case 4:
          return componentInstanceTertiary.testing = true, componentInstanceTertiary.resetTest(), iteratorStateSecondary.prev = 6, iteratorStateSecondary.next = 9, customReportApi.customReportDataSourceTest(componentInstanceTertiary.payload());
        case 9:
          if (currentValueQuaternary = iteratorStateSecondary.sent, (currentValueQuinary = currentValueQuaternary && currentValueQuaternary.data) && Number(currentValueQuinary.code) === 0) {
            iteratorStateSecondary.next = 13;
            break;
          }
          throw new Error(currentValueQuinary && currentValueQuinary.error ? currentValueQuinary.error : componentInstanceTertiary.$t("customReport.dataSourceTestFailed"));
        case 13:
          componentInstanceTertiary.testState = "success";
          componentInstanceTertiary.testMessage = componentInstanceTertiary.$t("customReport.dataSourceTestSuccess");
          iteratorStateSecondary.next = 21;
          break;
        case 17:
          iteratorStateSecondary.prev = 17;
          iteratorStateSecondary.t0 = iteratorStateSecondary.catch(6);
          componentInstanceTertiary.testState = "error";
          componentInstanceTertiary.testMessage = iteratorStateSecondary.t0.message || componentInstanceTertiary.$t("customReport.dataSourceTestFailed");
        case 21:
          return iteratorStateSecondary.prev = 21, componentInstanceTertiary.testing = false, iteratorStateSecondary.finish(21);
        case 24:
        case "end":
          return iteratorStateSecondary.stop();
      }
    }, resolveValueTertiary, null, [[6, 17, 21, 24]]);
  }))();
}
function save() {
  var componentInstanceQuaternary = sfcVm;
  return runAsync(getAsyncRuntime().mark(function resolveValueQuaternary() {
    var currentValueSenary: DynamicValue, currentValueSeptenary: DynamicValue, currentValueOctonary: DynamicValue, currentValueNonary: DynamicValue;
    return getAsyncRuntime().wrap(function (iteratorStateTertiary?: DynamicValue) {
      for (;;) switch (iteratorStateTertiary.prev = iteratorStateTertiary.next) {
        case 0:
          if (!(currentValueSenary = componentInstanceQuaternary.validate())) {
            iteratorStateTertiary.next = 4;
            break;
          }
          return __message.warning(currentValueSenary), iteratorStateTertiary.abrupt("return");
        case 4:
          if (componentInstanceQuaternary.saving = true, iteratorStateTertiary.prev = 5, currentValueSeptenary = componentInstanceQuaternary.payload(), !componentInstanceQuaternary.editingUuid) {
            iteratorStateTertiary.next = 13;
            break;
          }
          return iteratorStateTertiary.next = 10, customReportApi.customReportDataSourceSecondary(componentInstanceQuaternary.editingUuid, currentValueSeptenary);
        case 10:
          iteratorStateTertiary.t0 = iteratorStateTertiary.sent;
          iteratorStateTertiary.next = 16;
          break;
        case 13:
          return iteratorStateTertiary.next = 15, customReportApi.customReportDataSource(currentValueSeptenary);
        case 15:
          iteratorStateTertiary.t0 = iteratorStateTertiary.sent;
        case 16:
          if (currentValueOctonary = iteratorStateTertiary.t0, (currentValueNonary = currentValueOctonary && currentValueOctonary.data) && Number(currentValueNonary.code) === 0) {
            iteratorStateTertiary.next = 20;
            break;
          }
          throw new Error(currentValueNonary && currentValueNonary.error ? currentValueNonary.error : componentInstanceQuaternary.$t("customReport.operationFailed"));
        case 20:
          return __message.success(componentInstanceQuaternary.$t("customReport.dataSourceSaved")), componentInstanceQuaternary.resetDraft(), iteratorStateTertiary.next = 24, componentInstanceQuaternary.load();
        case 24:
          componentInstanceQuaternary.$emit("changed");
          iteratorStateTertiary.next = 30;
          break;
        case 27:
          iteratorStateTertiary.prev = 27;
          iteratorStateTertiary.t1 = iteratorStateTertiary.catch(5);
          __message.error(iteratorStateTertiary.t1.message || componentInstanceQuaternary.$t("customReport.operationFailed"));
        case 30:
          return iteratorStateTertiary.prev = 30, componentInstanceQuaternary.saving = false, iteratorStateTertiary.finish(30);
        case 33:
        case "end":
          return iteratorStateTertiary.stop();
      }
    }, resolveValueQuaternary, null, [[5, 27, 30, 33]]);
  }))();
}
function remove(recordData) {
  var componentInstanceQuinary = sfcVm;
  return runAsync(getAsyncRuntime().mark(function resolveValueQuinary() {
    var currentValueDenary: DynamicValue, currentValueAuxiliary: DynamicValue;
    return getAsyncRuntime().wrap(function (iteratorStateQuaternary?: DynamicValue) {
      for (;;) switch (iteratorStateQuaternary.prev = iteratorStateQuaternary.next) {
        case 0:
          return iteratorStateQuaternary.prev = 0, iteratorStateQuaternary.next = 3, customReportApi.customReportDataSourceDelete(recordData.uuid);
        case 3:
          if (currentValueDenary = iteratorStateQuaternary.sent, (currentValueAuxiliary = currentValueDenary && currentValueDenary.data) && Number(currentValueAuxiliary.code) === 0) {
            iteratorStateQuaternary.next = 7;
            break;
          }
          throw new Error(currentValueAuxiliary && currentValueAuxiliary.error ? currentValueAuxiliary.error : componentInstanceQuinary.$t("customReport.operationFailed"));
        case 7:
          return __message.success(componentInstanceQuinary.$t("customReport.dataSourceDeleted")), iteratorStateQuaternary.next = 10, componentInstanceQuinary.load();
        case 10:
          componentInstanceQuinary.$emit("changed");
          iteratorStateQuaternary.next = 16;
          break;
        case 13:
          iteratorStateQuaternary.prev = 13;
          iteratorStateQuaternary.t0 = iteratorStateQuaternary.catch(0);
          __message.error(iteratorStateQuaternary.t0.message || componentInstanceQuinary.$t("customReport.operationFailed"));
        case 16:
        case "end":
          return iteratorStateQuaternary.stop();
      }
    }, resolveValueQuinary, null, [[0, 13]]);
  }))();
}
function driverLabel(fieldValue) {
  var findValue = sfcVm.drivers.find(function (entryItem?: DynamicValue) {
    return entryItem.value === fieldValue;
  });
  return findValue ? findValue.label : fieldValue;
}
function endpoint(driverValue) {
  if ("sqlite" === driverValue.driver) return driverValue.filePath || "-";
  var derivedList = "".concat(driverValue.host || "-").concat(driverValue.port ? ":".concat(driverValue.port) : "");
  return "influxdb" === driverValue.driver ? "".concat(derivedList, " / ").concat(driverValue.schema || "-", " / ").concat(driverValue.database || "-") : "".concat(derivedList, " / ").concat(driverValue.database || "-");
}
const __state: Record<string, DynamicValue> = {
  get visible() {return visible.value;},
  set visible(v: DynamicValue) {visible.value = v;},
  get formVisible() {return formVisible.value;},
  set formVisible(v: DynamicValue) {formVisible.value = v;},
  get loading() {return loading.value;},
  set loading(v: DynamicValue) {loading.value = v;},
  get saving() {return saving.value;},
  set saving(v: DynamicValue) {saving.value = v;},
  get testing() {return testing.value;},
  set testing(v: DynamicValue) {testing.value = v;},
  get sources() {return sources.value;},
  set sources(v: DynamicValue) {sources.value = v;},
  get drivers() {return drivers.value;},
  set drivers(v: DynamicValue) {drivers.value = v;},
  get draft() {return draft.value;},
  set draft(v: DynamicValue) {draft.value = v;},
  get editingUuid() {return editingUuid.value;},
  set editingUuid(v: DynamicValue) {editingUuid.value = v;},
  get testState() {return testState.value;},
  set testState(v: DynamicValue) {testState.value = v;},
  get testMessage() {return testMessage.value;},
  set testMessage(v: DynamicValue) {testMessage.value = v;},
  get form() {return form;},
  get columns() {return columns.value;},
  open: open,
  close: close,
  load: load,
  openCreate: openCreate,
  openEdit: openEdit,
  changeDriver: changeDriver,
  resetTest: resetTest,
  resetDraft: resetDraft,
  payload: payload,
  defaultPort: defaultPort,
  validate: validate,
  testConnection: testConnection,
  save: save,
  remove: remove,
  driverLabel: driverLabel,
  endpoint: endpoint
};
const __refsList: Record<string, DynamicValue> = {};
const __refs = new Proxy({}, { get(_target, key) {if (typeof key !== "string") return undefined;const holder = __refsList[key];return holder ? holder.value : undefined;}, set(_target, key, value) {if (typeof key === "string" && __refsList[key]) {__refsList[key].value = value;return true;}return false;} });
const __i18nProxy: DynamicValue = { get locale() {return __locale.value;}, set locale(v: DynamicValue) {__locale.value = v;}, t: (...args: DynamicValue[]) => (__t as DynamicValue)(...args) };
const sfcVm: DynamicValue = new Proxy(__state, {
  get(target, key) {
    if (typeof key !== "string") return undefined;
    if (key in target) return target[key];
    if (key === "$route") return __route;
    if (key === "$router") return __router;
    if (key === "$store") return __vuex.store;
    if (key === "$refs") return __refs;
    if (key === "$t") return __t;
    if (key === "$te") return __te;
    if (key === "$tc") return __t;
    if (key === "$i18n") return __i18nProxy;
    if (key === "$EventBus") return __eventBus;
    if (key === "$emit") return __emitDecl;
    if (key === "$form") return { createForm: () => __createLegacyForm() };
    return undefined;
  },
  set(target, key, value) {
    if (typeof key === "string") {
      const desc = Object.getOwnPropertyDescriptor(target, key);
      if (desc && desc.set) {(target as DynamicValue)[key] = value;return true;}
      if (!(key in target)) {target[key] = value;return true;}
    }
    return true;
  }
});
visible.value = false;
formVisible.value = false;
loading.value = false;
saving.value = false;
testing.value = false;
sources.value = [];
drivers.value = [];
draft.value = {
  name: "",
  driver: "mysql",
  version: "2",
  host: "",
  port: "",
  database: "",
  schema: "",
  username: "",
  password: "",
  filePath: "",
  enabled: true
};
editingUuid.value = "";
testState.value = "";
testMessage.value = "";
defineExpose(sfcVm);</script>
<style>
.source-manager-toolbar{display:-webkit-box;display:-ms-flexbox;display:flex;min-height:32px;-webkit-box-align:center;-ms-flex-align:center;align-items:center;-webkit-box-pack:justify;-ms-flex-pack:justify;justify-content:space-between;gap:12px;margin-bottom:14px;color:#68737d;font-size:12px}.source-form-grid{display:grid;grid-template-columns:1fr 1fr;gap:0 16px}.source-form-grid-3{grid-template-columns:1fr .65fr 1fr}.source-form .ant-form-item{margin-bottom:12px}.source-form .ant-checkbox-wrapper{margin-top:2px;color:#5b6a73;font-size:12px}.source-form-footer{display:-webkit-box;display:-ms-flexbox;display:flex;min-height:40px;-webkit-box-align:center;-ms-flex-align:center;align-items:center;-webkit-box-pack:justify;-ms-flex-pack:justify;justify-content:space-between;gap:12px;margin-top:14px;padding-top:12px;border-top:1px solid #e9eef1}.source-form-footer>span{font-size:12px}.test-success{color:#2f855a}.test-error{color:#c53030}@media (max-width:640px){.source-manager-toolbar{-webkit-box-align:start;-ms-flex-align:start;align-items:flex-start;-webkit-box-orient:vertical;-webkit-box-direction:normal;-ms-flex-direction:column;flex-direction:column}.source-form-grid-3,.source-form-grid{grid-template-columns:1fr;gap:0}}.panel-toolbar{display:-webkit-box;display:-ms-flexbox;display:flex;min-height:32px;-ms-flex-wrap:wrap;flex-wrap:wrap;-webkit-box-align:center;-ms-flex-align:center;align-items:center;-webkit-box-pack:justify;-ms-flex-pack:justify;justify-content:space-between;gap:8px;margin-bottom:12px;color:#748089;font-size:12px}.runtime-mail-hint{margin-bottom:10px}.runtime-mail-hint .ant-alert-message{font-size:12px}.panel-actions{display:-webkit-box;display:-ms-flexbox;display:flex;-ms-flex-wrap:wrap;flex-wrap:wrap;-webkit-box-align:center;-ms-flex-align:center;align-items:center;gap:8px}.panel-actions .ant-input{max-width:100%}.run-parameter-form{max-height:min(60vh,540px);overflow-y:auto}.run-parameter-form .ant-form-item{margin-bottom:12px}.retention-form{padding-top:6px}.retention-row{display:-webkit-box;display:-ms-flexbox;display:flex;-webkit-box-align:center;-ms-flex-align:center;align-items:center;gap:16px;margin-bottom:16px}.retention-row:last-child{margin-bottom:0}.retention-row .ant-checkbox-wrapper{-webkit-box-flex:0;-ms-flex:0 0 auto;flex:0 0 auto;margin:0;color:#5b6a73;font-size:12px}.retention-row .ant-btn{-webkit-box-flex:0;-ms-flex:0 0 auto;flex:0 0 auto}.retention-field{display:-webkit-box;display:-ms-flexbox;display:flex;-webkit-box-align:center;-ms-flex-align:center;align-items:center;gap:8px;-webkit-box-flex:1;-ms-flex:1 1 0px;flex:1 1 0;min-width:0}.retention-label{-webkit-box-flex:0;-ms-flex:0 0 6em;flex:0 0 6em;color:rgba(0,0,0,.85);font-size:14px;white-space:nowrap}.retention-day-input{-webkit-box-flex:1;-ms-flex:1 1 auto;flex:1 1 auto;min-width:0}.retention-unit{-webkit-box-flex:0;-ms-flex:0 0 auto;flex:0 0 auto;color:#5b6a73;font-size:12px}.retention-archive-input{-webkit-box-flex:1;-ms-flex:1 1 auto;flex:1 1 auto;min-width:0}.run-error{display:block;width:100%;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;color:#cf1322;vertical-align:middle}@media (max-width:640px){.retention-row{-webkit-box-align:start;-ms-flex-align:start;align-items:flex-start;-webkit-box-orient:vertical;-webkit-box-direction:normal;-ms-flex-direction:column;flex-direction:column;gap:8px}.retention-field{width:100%}}
</style>
