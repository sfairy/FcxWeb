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
import { getTaskRuntime } from "@/utils/common/task-runtime";
import { runTask } from "@/utils/common/task-runtime";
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
    title: __state.$t("customReport.dataSourceName"),
    dataIndex: "name",
    key: "name"
  }, {
    title: __state.$t("customReport.dataSourceType"),
    dataIndex: "driver",
    key: "driver",
    scopedSlots: {
      customRender: "driver"
    },
    width: 120
  }, {
    title: __state.$t("customReport.dataSourceEndpoint"),
    key: "endpoint",
    scopedSlots: {
      customRender: "endpoint"
    }
  }, {
    title: __state.$t("customReport.dataSourceStatus"),
    dataIndex: "enabled",
    key: "enabled",
    scopedSlots: {
      customRender: "enabled"
    },
    width: 90
  }, {
    title: __state.$t("customReport.operation"),
    key: "actions",
    scopedSlots: {
      customRender: "actions"
    },
    width: 145
  }];
});
function open() {
  var componentInstance = __state;
  return runTask(getTaskRuntime().mark(function resolveValue() {
    return getTaskRuntime().wrap(function (prevValue?: DynamicValue) {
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
  __state.visible = false;
  __state.formVisible = false;
}
function load() {
  var componentInstanceSecondary = __state;
  return runTask(getTaskRuntime().mark(function resolveValueSecondary() {
    var localValue: DynamicValue, currentFieldValueSecondary: DynamicValue;
    return getTaskRuntime().wrap(function (loopCursor?: DynamicValue) {
      for (;;) switch (loopCursor.prev = loopCursor.next) {
        case 0:
          return componentInstanceSecondary.loading = true, loopCursor.prev = 1, loopCursor.next = 4, customReportApi.customReportDataSources();
        case 4:
          if (localValue = loopCursor.sent, (currentFieldValueSecondary = localValue && localValue.data) && Number(currentFieldValueSecondary.code) === 0) {
            loopCursor.next = 8;
            break;
          }
          throw new Error(currentFieldValueSecondary && currentFieldValueSecondary.error ? currentFieldValueSecondary.error : componentInstanceSecondary.$t("customReport.operationFailed"));
        case 8:
          componentInstanceSecondary.sources = Array.isArray(currentFieldValueSecondary.sources) ? currentFieldValueSecondary.sources : [];
          componentInstanceSecondary.drivers = Array.isArray(currentFieldValueSecondary.drivers) ? currentFieldValueSecondary.drivers : [];
          loopCursor.next = 15;
          break;
        case 12:
          loopCursor.prev = 12;
          loopCursor.t0 = loopCursor.catch(1);
          __message.error(loopCursor.t0.message || componentInstanceSecondary.$t("customReport.operationFailed"));
        case 15:
          return loopCursor.prev = 15, componentInstanceSecondary.loading = false, loopCursor.finish(15);
        case 18:
        case "end":
          return loopCursor.stop();
      }
    }, resolveValueSecondary, null, [[1, 12, 15, 18]]);
  }))();
}
function openCreate() {
  __state.editingUuid = "";
  __state.draft = {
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
  __state.resetTest();
  __state.formVisible = true;
}
function openEdit(recordItem) {
  __state.editingUuid = recordItem.uuid;
  __state.draft = mergeRecords(mergeRecords(mergeRecords({}, {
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
  __state.resetTest();
  __state.formVisible = true;
}
function changeDriver() {
  __state.resetTest();
}
function resetTest() {
  __state.testState = "";
  __state.testMessage = "";
}
function resetDraft() {
  __state.formVisible = false;
  __state.draft = {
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
  __state.editingUuid = "";
  __state.resetTest();
}
function payload() {
  return mergeRecords(mergeRecords({}, __state.draft), {}, {
    uuid: __state.editingUuid
  });
}
function defaultPort(itemValue, currentFieldValue) {
  return "influxdb" === itemValue ? "3" === currentFieldValue ? "8181" : "8086" : ({
    mysql: "3306",
    postgres: "5432",
    sqlserver: "1433",
    clickhouse: "9000",
    taos: "6041"
  } as Record<string, DynamicValue>)[itemValue] || "";
}
function validate() {
  if (!__state.draft.name) return __state.$t("customReport.dataSourceNameRequired");
  if ("sqlite" === __state.draft.driver) {
    if (!__state.draft.filePath) return __state.$t("customReport.dataSourceFilePathRequired");
  } else {
    if ("influxdb" === __state.draft.driver) {
      if (!__state.draft.host || !__state.draft.database || "3" !== __state.draft.version && !__state.draft.schema || !__state.draft.password && !__state.editingUuid) return __state.$t("customReport.dataSourceInfluxRequired");
    } else {
      if (!__state.draft.host || !__state.draft.database) return __state.$t("customReport.dataSourceHostDbRequired");
    }
  }
  return "";
}
function testConnection() {
  var componentInstanceTertiary = __state;
  return runTask(getTaskRuntime().mark(function resolveValueTertiary() {
    var currentFieldValueTertiary: DynamicValue, currentFieldValueQuaternary: DynamicValue, currentFieldValueQuinary: DynamicValue;
    return getTaskRuntime().wrap(function (loopCursorSecondary?: DynamicValue) {
      for (;;) switch (loopCursorSecondary.prev = loopCursorSecondary.next) {
        case 0:
          if (!(currentFieldValueTertiary = componentInstanceTertiary.validate())) {
            loopCursorSecondary.next = 4;
            break;
          }
          return __message.warning(currentFieldValueTertiary), loopCursorSecondary.abrupt("return");
        case 4:
          return componentInstanceTertiary.testing = true, componentInstanceTertiary.resetTest(), loopCursorSecondary.prev = 6, loopCursorSecondary.next = 9, customReportApi.customReportDataSourceTest(componentInstanceTertiary.payload());
        case 9:
          if (currentFieldValueQuaternary = loopCursorSecondary.sent, (currentFieldValueQuinary = currentFieldValueQuaternary && currentFieldValueQuaternary.data) && Number(currentFieldValueQuinary.code) === 0) {
            loopCursorSecondary.next = 13;
            break;
          }
          throw new Error(currentFieldValueQuinary && currentFieldValueQuinary.error ? currentFieldValueQuinary.error : componentInstanceTertiary.$t("customReport.dataSourceTestFailed"));
        case 13:
          componentInstanceTertiary.testState = "success";
          componentInstanceTertiary.testMessage = componentInstanceTertiary.$t("customReport.dataSourceTestSuccess");
          loopCursorSecondary.next = 21;
          break;
        case 17:
          loopCursorSecondary.prev = 17;
          loopCursorSecondary.t0 = loopCursorSecondary.catch(6);
          componentInstanceTertiary.testState = "error";
          componentInstanceTertiary.testMessage = loopCursorSecondary.t0.message || componentInstanceTertiary.$t("customReport.dataSourceTestFailed");
        case 21:
          return loopCursorSecondary.prev = 21, componentInstanceTertiary.testing = false, loopCursorSecondary.finish(21);
        case 24:
        case "end":
          return loopCursorSecondary.stop();
      }
    }, resolveValueTertiary, null, [[6, 17, 21, 24]]);
  }))();
}
function save() {
  var componentInstanceQuaternary = __state;
  return runTask(getTaskRuntime().mark(function resolveValueQuaternary() {
    var currentFieldValueSenary: DynamicValue, currentFieldValueSeptenary: DynamicValue, currentFieldValueOctonary: DynamicValue, currentFieldValueNonary: DynamicValue;
    return getTaskRuntime().wrap(function (loopCursorTertiary?: DynamicValue) {
      for (;;) switch (loopCursorTertiary.prev = loopCursorTertiary.next) {
        case 0:
          if (!(currentFieldValueSenary = componentInstanceQuaternary.validate())) {
            loopCursorTertiary.next = 4;
            break;
          }
          return __message.warning(currentFieldValueSenary), loopCursorTertiary.abrupt("return");
        case 4:
          if (componentInstanceQuaternary.saving = true, loopCursorTertiary.prev = 5, currentFieldValueSeptenary = componentInstanceQuaternary.payload(), !componentInstanceQuaternary.editingUuid) {
            loopCursorTertiary.next = 13;
            break;
          }
          return loopCursorTertiary.next = 10, customReportApi.customReportDataSourceSecondary(componentInstanceQuaternary.editingUuid, currentFieldValueSeptenary);
        case 10:
          loopCursorTertiary.t0 = loopCursorTertiary.sent;
          loopCursorTertiary.next = 16;
          break;
        case 13:
          return loopCursorTertiary.next = 15, customReportApi.customReportDataSource(currentFieldValueSeptenary);
        case 15:
          loopCursorTertiary.t0 = loopCursorTertiary.sent;
        case 16:
          if (currentFieldValueOctonary = loopCursorTertiary.t0, (currentFieldValueNonary = currentFieldValueOctonary && currentFieldValueOctonary.data) && Number(currentFieldValueNonary.code) === 0) {
            loopCursorTertiary.next = 20;
            break;
          }
          throw new Error(currentFieldValueNonary && currentFieldValueNonary.error ? currentFieldValueNonary.error : componentInstanceQuaternary.$t("customReport.operationFailed"));
        case 20:
          return __message.success(componentInstanceQuaternary.$t("customReport.dataSourceSaved")), componentInstanceQuaternary.resetDraft(), loopCursorTertiary.next = 24, componentInstanceQuaternary.load();
        case 24:
          componentInstanceQuaternary.$emit("changed");
          loopCursorTertiary.next = 30;
          break;
        case 27:
          loopCursorTertiary.prev = 27;
          loopCursorTertiary.t1 = loopCursorTertiary.catch(5);
          __message.error(loopCursorTertiary.t1.message || componentInstanceQuaternary.$t("customReport.operationFailed"));
        case 30:
          return loopCursorTertiary.prev = 30, componentInstanceQuaternary.saving = false, loopCursorTertiary.finish(30);
        case 33:
        case "end":
          return loopCursorTertiary.stop();
      }
    }, resolveValueQuaternary, null, [[5, 27, 30, 33]]);
  }))();
}
function remove(recordData) {
  var componentInstanceQuinary = __state;
  return runTask(getTaskRuntime().mark(function resolveValueQuinary() {
    var currentFieldValueDenary: DynamicValue, currentFieldValueAuxiliary: DynamicValue;
    return getTaskRuntime().wrap(function (loopCursorQuaternary?: DynamicValue) {
      for (;;) switch (loopCursorQuaternary.prev = loopCursorQuaternary.next) {
        case 0:
          return loopCursorQuaternary.prev = 0, loopCursorQuaternary.next = 3, customReportApi.customReportDataSourceDelete(recordData.uuid);
        case 3:
          if (currentFieldValueDenary = loopCursorQuaternary.sent, (currentFieldValueAuxiliary = currentFieldValueDenary && currentFieldValueDenary.data) && Number(currentFieldValueAuxiliary.code) === 0) {
            loopCursorQuaternary.next = 7;
            break;
          }
          throw new Error(currentFieldValueAuxiliary && currentFieldValueAuxiliary.error ? currentFieldValueAuxiliary.error : componentInstanceQuinary.$t("customReport.operationFailed"));
        case 7:
          return __message.success(componentInstanceQuinary.$t("customReport.dataSourceDeleted")), loopCursorQuaternary.next = 10, componentInstanceQuinary.load();
        case 10:
          componentInstanceQuinary.$emit("changed");
          loopCursorQuaternary.next = 16;
          break;
        case 13:
          loopCursorQuaternary.prev = 13;
          loopCursorQuaternary.t0 = loopCursorQuaternary.catch(0);
          __message.error(loopCursorQuaternary.t0.message || componentInstanceQuinary.$t("customReport.operationFailed"));
        case 16:
        case "end":
          return loopCursorQuaternary.stop();
      }
    }, resolveValueQuinary, null, [[0, 13]]);
  }))();
}
function driverLabel(fieldValue) {
  var findValue = __state.drivers.find(function (entryItem?: DynamicValue) {
    return entryItem.value === fieldValue;
  });
  return findValue ? findValue.label : fieldValue;
}
function endpoint(driverValue) {
  if ("sqlite" === driverValue.driver) return driverValue.filePath || "-";
  var derivedList = "".concat(driverValue.host || "-").concat(driverValue.port ? ":".concat(driverValue.port) : "");
  return "influxdb" === driverValue.driver ? "".concat(derivedList, " / ").concat(driverValue.schema || "-", " / ").concat(driverValue.database || "-") : "".concat(derivedList, " / ").concat(driverValue.database || "-");
}
const __state: Record<string, DynamicValue> = { get $route() { return __route; }, get $router() { return __router; }, get $store() { return __vuex.store; }, get $refs() { return __refs; }, get $t() { return __t; }, get $te() { return __te; }, get $tc() { return __t; }, get $i18n() { return __i18nProxy; }, get $EventBus() { return __eventBus; }, get $emit() { return __emitDecl; }, get $form() { return { createForm: () => __createLegacyForm() }; }, 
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
  const __i18nProxy: DynamicValue = { get locale() { return __locale.value; }, set locale(v: DynamicValue) { __locale.value = v; }, t: (...args: DynamicValue[]) => (__t as DynamicValue)(...args) };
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
defineExpose(__state);</script>
<style>
.source-manager-toolbar{display:-webkit-box;display:-ms-flexbox;display:flex;min-height:32px;-webkit-box-align:center;-ms-flex-align:center;align-items:center;-webkit-box-pack:justify;-ms-flex-pack:justify;justify-content:space-between;gap:12px;margin-bottom:14px;color:#68737d;font-size:12px}.source-form-grid{display:grid;grid-template-columns:1fr 1fr;gap:0 16px}.source-form-grid-3{grid-template-columns:1fr .65fr 1fr}.source-form .ant-form-item{margin-bottom:12px}.source-form .ant-checkbox-wrapper{margin-top:2px;color:#5b6a73;font-size:12px}.source-form-footer{display:-webkit-box;display:-ms-flexbox;display:flex;min-height:40px;-webkit-box-align:center;-ms-flex-align:center;align-items:center;-webkit-box-pack:justify;-ms-flex-pack:justify;justify-content:space-between;gap:12px;margin-top:14px;padding-top:12px;border-top:1px solid #e9eef1}.source-form-footer>span{font-size:12px}.test-success{color:#2f855a}.test-error{color:#c53030}@media (max-width:640px){.source-manager-toolbar{-webkit-box-align:start;-ms-flex-align:start;align-items:flex-start;-webkit-box-orient:vertical;-webkit-box-direction:normal;-ms-flex-direction:column;flex-direction:column}.source-form-grid-3,.source-form-grid{grid-template-columns:1fr;gap:0}}.panel-toolbar{display:-webkit-box;display:-ms-flexbox;display:flex;min-height:32px;-ms-flex-wrap:wrap;flex-wrap:wrap;-webkit-box-align:center;-ms-flex-align:center;align-items:center;-webkit-box-pack:justify;-ms-flex-pack:justify;justify-content:space-between;gap:8px;margin-bottom:12px;color:#748089;font-size:12px}.runtime-mail-hint{margin-bottom:10px}.runtime-mail-hint .ant-alert-message{font-size:12px}.panel-actions{display:-webkit-box;display:-ms-flexbox;display:flex;-ms-flex-wrap:wrap;flex-wrap:wrap;-webkit-box-align:center;-ms-flex-align:center;align-items:center;gap:8px}.panel-actions .ant-input{max-width:100%}.run-parameter-form{max-height:min(60vh,540px);overflow-y:auto}.run-parameter-form .ant-form-item{margin-bottom:12px}.retention-form{padding-top:6px}.retention-row{display:-webkit-box;display:-ms-flexbox;display:flex;-webkit-box-align:center;-ms-flex-align:center;align-items:center;gap:16px;margin-bottom:16px}.retention-row:last-child{margin-bottom:0}.retention-row .ant-checkbox-wrapper{-webkit-box-flex:0;-ms-flex:0 0 auto;flex:0 0 auto;margin:0;color:#5b6a73;font-size:12px}.retention-row .ant-btn{-webkit-box-flex:0;-ms-flex:0 0 auto;flex:0 0 auto}.retention-field{display:-webkit-box;display:-ms-flexbox;display:flex;-webkit-box-align:center;-ms-flex-align:center;align-items:center;gap:8px;-webkit-box-flex:1;-ms-flex:1 1 0px;flex:1 1 0;min-width:0}.retention-label{-webkit-box-flex:0;-ms-flex:0 0 6em;flex:0 0 6em;color:rgba(0,0,0,.85);font-size:14px;white-space:nowrap}.retention-day-input{-webkit-box-flex:1;-ms-flex:1 1 auto;flex:1 1 auto;min-width:0}.retention-unit{-webkit-box-flex:0;-ms-flex:0 0 auto;flex:0 0 auto;color:#5b6a73;font-size:12px}.retention-archive-input{-webkit-box-flex:1;-ms-flex:1 1 auto;flex:1 1 auto;min-width:0}.run-error{display:block;width:100%;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;color:#cf1322;vertical-align:middle}@media (max-width:640px){.retention-row{-webkit-box-align:start;-ms-flex-align:start;align-items:flex-start;-webkit-box-orient:vertical;-webkit-box-direction:normal;-ms-flex-direction:column;flex-direction:column;gap:8px}.retention-field{width:100%}}
</style>
