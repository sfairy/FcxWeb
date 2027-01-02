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
          <template #bodyCell="{ column, record, index, text }">
          <template v-if="(column.scopedSlots && column.scopedSlots.customRender === &quot;driver&quot;) || column.key === &quot;driver&quot; || column.dataIndex === &quot;driver&quot; || column.slotName === &quot;driver&quot;">
            {{ driverLabel(text) }}          </template>
          <template v-if="(column.scopedSlots && column.scopedSlots.customRender === &quot;endpoint&quot;) || column.key === &quot;endpoint&quot; || column.dataIndex === &quot;endpoint&quot; || column.slotName === &quot;endpoint&quot;">
              <span>
                {{ endpoint(record) }}</span>
                        </template>
          <template v-if="(column.scopedSlots && column.scopedSlots.customRender === &quot;enabled&quot;) || column.key === &quot;enabled&quot; || column.dataIndex === &quot;enabled&quot; || column.slotName === &quot;enabled&quot;">
                <a-tag :color="text?'green':'default'">
                  {{ text?$t('customReport.dataSourceEnabled'):$t('customReport.dataSourceDisabled') }}
                </a-tag>
                        </template>
          <template v-if="(column.scopedSlots && column.scopedSlots.customRender === &quot;actions&quot;) || column.key === &quot;actions&quot; || column.dataIndex === &quot;actions&quot; || column.slotName === &quot;actions&quot;">
                <a-button type="link" icon="edit" @click="openEdit(record)">
                  {{ $t('customReport.edit') }}</a-button>
                  <a-popconfirm :title="$t('customReport.dataSourceDeleteConfirm',{name:record.name})" @confirm="remove(record)">
                    <a-button type="link" danger="" icon="delete">
                      {{ $t('customReport.delete') }}</a-button>
                    </a-popconfirm>
                            </template>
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
import { ref, computed, watch, provide, onMounted, onActivated, onBeforeUnmount, onUnmounted, onUpdated, onDeactivated, nextTick } from "vue";
import { useRoute, useRouter, onBeforeRouteLeave } from "vue-router";
import { useI18nLocale as __useI18nLocale } from "@/composables/useI18nLocale";
import { createPiniaCompat } from "@/composables/usePiniaCompat";
import { message, confirm, notification } from "@/utils/feedback";
import { eventBus } from "@/utils/event-bus";
import { createLegacyForm } from "@/composables/useForm";
import { mergeRecords } from "@/utils/common/collection";
import { getTaskRuntime } from "@/utils/common/task-runtime";
import { runTask } from "@/utils/common/task-runtime";
import * as customReportApi from "@/api/services/CustomReportApi";
import type { DynamicValue } from "@/types/dynamic";
defineOptions({ name: "CustomReportDataSourceManager" });
const __emitDecl = defineEmits(["changed"]);
function __getPath(obj: DynamicValue, pathValue: string): DynamicValue {const parts = pathValue.split(".");let cur = obj;for (const part of parts) {if (cur == null) return undefined;cur = cur[part];}return cur;}
const __route = useRoute();
const __router = useRouter();
const { t: __t, te: __te, locale: __locale } = __useI18nLocale();
const __vuex = createPiniaCompat();
const __form_ref_form = ref(null);
const form = createLegacyForm({ formRef: __form_ref_form }) as unknown as Record<string, DynamicValue>;
const visible = ref(undefined);
const formVisible = ref(undefined);
const loading = ref(undefined);
const saving = ref(undefined);
const testing = ref(undefined);
const sources = ref(undefined);
const drivers = ref(undefined);
const draft = ref(undefined);
const editingUuid = ref(undefined);
const testState = ref(undefined);
const testMessage = ref(undefined);
const columns = computed(function () {
  return [{
    title: state.$t("customReport.dataSourceName"),
    dataIndex: "name",
    key: "name"
  }, {
    title: state.$t("customReport.dataSourceType"),
    dataIndex: "driver",
    key: "driver",
    scopedSlots: {
      customRender: "driver"
    },
    width: 120
  }, {
    title: state.$t("customReport.dataSourceEndpoint"),
    key: "endpoint",
    scopedSlots: {
      customRender: "endpoint"
    }
  }, {
    title: state.$t("customReport.dataSourceStatus"),
    dataIndex: "enabled",
    key: "enabled",
    scopedSlots: {
      customRender: "enabled"
    },
    width: 90
  }, {
    title: state.$t("customReport.operation"),
    key: "actions",
    scopedSlots: {
      customRender: "actions"
    },
    width: 145
  }];
});
function open() {
  return runTask(getTaskRuntime().mark(function resolveValue() {
    return getTaskRuntime().wrap(function (prevValue?: DynamicValue) {
      for (;;) switch (prevValue.prev = prevValue.next) {
        case 0:
          return state.visible = true, prevValue.next = 3, state.load();
        case 3:
        case "end":
          return prevValue.stop();
      }
    }, resolveValue);
  }))();
}
function close() {
  state.visible = false;
  state.formVisible = false;
}
function load() {
  return runTask(getTaskRuntime().mark(function resolveValue() {
    var localValue: DynamicValue, fieldValue;
    return getTaskRuntime().wrap(function (loopCursor?: DynamicValue) {
      for (;;) switch (loopCursor.prev = loopCursor.next) {
        case 0:
          return state.loading = true, loopCursor.prev = 1, loopCursor.next = 4, customReportApi.customReportDataSources();
        case 4:
          if (localValue = loopCursor.sent, (fieldValue = localValue && localValue.data) && Number(fieldValue.code) === 0) {
            loopCursor.next = 8;
            break;
          }
          throw new Error(fieldValue && fieldValue.error ? fieldValue.error : state.$t("customReport.operationFailed"));
        case 8:
          state.sources = Array.isArray(fieldValue.sources) ? fieldValue.sources : [];
          state.drivers = Array.isArray(fieldValue.drivers) ? fieldValue.drivers : [];
          loopCursor.next = 15;
          break;
        case 12:
          loopCursor.prev = 12;
          loopCursor.t0 = loopCursor.catch(1);
          message.error(loopCursor.t0.message || state.$t("customReport.operationFailed"));
        case 15:
          return loopCursor.prev = 15, state.loading = false, loopCursor.finish(15);
        case 18:
        case "end":
          return loopCursor.stop();
      }
    }, resolveValue, null, [[1, 12, 15, 18]]);
  }))();
}
function openCreate() {
  state.editingUuid = "";
  state.draft = {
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
  state.resetTest();
  state.formVisible = true;
}
function openEdit(recordItem) {
  state.editingUuid = recordItem.uuid;
  state.draft = mergeRecords(mergeRecords(mergeRecords({}, {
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
  state.resetTest();
  state.formVisible = true;
}
function changeDriver() {
  state.resetTest();
}
function resetTest() {
  state.testState = "";
  state.testMessage = "";
}
function resetDraft() {
  state.formVisible = false;
  state.draft = {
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
  state.editingUuid = "";
  state.resetTest();
}
function payload() {
  return mergeRecords(mergeRecords({}, state.draft), {}, {
    uuid: state.editingUuid
  });
}
function defaultPort(itemValue, fieldValue) {
  return "influxdb" === itemValue ? "3" === fieldValue ? "8181" : "8086" : ({
    mysql: "3306",
    postgres: "5432",
    sqlserver: "1433",
    clickhouse: "9000",
    taos: "6041"
  } as Record<string, DynamicValue>)[itemValue] || "";
}
function validate() {
  if (!state.draft.name) return state.$t("customReport.dataSourceNameRequired");
  if ("sqlite" === state.draft.driver) {
    if (!state.draft.filePath) return state.$t("customReport.dataSourceFilePathRequired");
  } else {
    if ("influxdb" === state.draft.driver) {
      if (!state.draft.host || !state.draft.database || "3" !== state.draft.version && !state.draft.schema || !state.draft.password && !state.editingUuid) return state.$t("customReport.dataSourceInfluxRequired");
    } else {
      if (!state.draft.host || !state.draft.database) return state.$t("customReport.dataSourceHostDbRequired");
    }
  }
  return "";
}
function testConnection() {
  return runTask(getTaskRuntime().mark(function resolveValue() {
    var fieldValue, fieldValue2, fieldValue3;
    return getTaskRuntime().wrap(function (loopCursor) {
      for (;;) switch (loopCursor.prev = loopCursor.next) {
        case 0:
          if (!(fieldValue = state.validate())) {
            loopCursor.next = 4;
            break;
          }
          return message.warning(fieldValue), loopCursor.abrupt("return");
        case 4:
          return state.testing = true, state.resetTest(), loopCursor.prev = 6, loopCursor.next = 9, customReportApi.customReportDataSourceTest(state.payload());
        case 9:
          if (fieldValue2 = loopCursor.sent, (fieldValue3 = fieldValue2 && fieldValue2.data) && Number(fieldValue3.code) === 0) {
            loopCursor.next = 13;
            break;
          }
          throw new Error(fieldValue3 && fieldValue3.error ? fieldValue3.error : state.$t("customReport.dataSourceTestFailed"));
        case 13:
          state.testState = "success";
          state.testMessage = state.$t("customReport.dataSourceTestSuccess");
          loopCursor.next = 21;
          break;
        case 17:
          loopCursor.prev = 17;
          loopCursor.t0 = loopCursor.catch(6);
          state.testState = "error";
          state.testMessage = loopCursor.t0.message || state.$t("customReport.dataSourceTestFailed");
        case 21:
          return loopCursor.prev = 21, state.testing = false, loopCursor.finish(21);
        case 24:
        case "end":
          return loopCursor.stop();
      }
    }, resolveValue, null, [[6, 17, 21, 24]]);
  }))();
}
function save() {
  return runTask(getTaskRuntime().mark(function resolveValue() {
    var fieldValue, fieldValue2, fieldValue3, fieldValue4;
    return getTaskRuntime().wrap(function (loopCursor) {
      for (;;) switch (loopCursor.prev = loopCursor.next) {
        case 0:
          if (!(fieldValue = state.validate())) {
            loopCursor.next = 4;
            break;
          }
          return message.warning(fieldValue), loopCursor.abrupt("return");
        case 4:
          if (state.saving = true, loopCursor.prev = 5, fieldValue2 = state.payload(), !state.editingUuid) {
            loopCursor.next = 13;
            break;
          }
          return loopCursor.next = 10, customReportApi.updateCustomReportDataSource(state.editingUuid, fieldValue2);
        case 10:
          loopCursor.t0 = loopCursor.sent;
          loopCursor.next = 16;
          break;
        case 13:
          return loopCursor.next = 15, customReportApi.createCustomReportDataSource(fieldValue2);
        case 15:
          loopCursor.t0 = loopCursor.sent;
        case 16:
          if (fieldValue3 = loopCursor.t0, (fieldValue4 = fieldValue3 && fieldValue3.data) && Number(fieldValue4.code) === 0) {
            loopCursor.next = 20;
            break;
          }
          throw new Error(fieldValue4 && fieldValue4.error ? fieldValue4.error : state.$t("customReport.operationFailed"));
        case 20:
          return message.success(state.$t("customReport.dataSourceSaved")), state.resetDraft(), loopCursor.next = 24, state.load();
        case 24:
          state.$emit("changed");
          loopCursor.next = 30;
          break;
        case 27:
          loopCursor.prev = 27;
          loopCursor.t1 = loopCursor.catch(5);
          message.error(loopCursor.t1.message || state.$t("customReport.operationFailed"));
        case 30:
          return loopCursor.prev = 30, state.saving = false, loopCursor.finish(30);
        case 33:
        case "end":
          return loopCursor.stop();
      }
    }, resolveValue, null, [[5, 27, 30, 33]]);
  }))();
}
function remove(recordData) {
  return runTask(getTaskRuntime().mark(function resolveValue() {
    var fieldValue, fieldValue2;
    return getTaskRuntime().wrap(function (loopCursor) {
      for (;;) switch (loopCursor.prev = loopCursor.next) {
        case 0:
          return loopCursor.prev = 0, loopCursor.next = 3, customReportApi.customReportDataSourceDelete(recordData.uuid);
        case 3:
          if (fieldValue = loopCursor.sent, (fieldValue2 = fieldValue && fieldValue.data) && Number(fieldValue2.code) === 0) {
            loopCursor.next = 7;
            break;
          }
          throw new Error(fieldValue2 && fieldValue2.error ? fieldValue2.error : state.$t("customReport.operationFailed"));
        case 7:
          return message.success(state.$t("customReport.dataSourceDeleted")), loopCursor.next = 10, state.load();
        case 10:
          state.$emit("changed");
          loopCursor.next = 16;
          break;
        case 13:
          loopCursor.prev = 13;
          loopCursor.t0 = loopCursor.catch(0);
          message.error(loopCursor.t0.message || state.$t("customReport.operationFailed"));
        case 16:
        case "end":
          return loopCursor.stop();
      }
    }, resolveValue, null, [[0, 13]]);
  }))();
}
function driverLabel(fieldValue) {
  var findValue = state.drivers.find(function (entryItem?: DynamicValue) {
    return entryItem.value === fieldValue;
  });
  return findValue ? findValue.label : fieldValue;
}
function endpoint(driverValue) {
  if ("sqlite" === driverValue.driver) return driverValue.filePath || "-";
  var derivedList = "".concat(driverValue.host || "-").concat(driverValue.port ? ":".concat(driverValue.port) : "");
  return "influxdb" === driverValue.driver ? "".concat(derivedList, " / ").concat(driverValue.schema || "-", " / ").concat(driverValue.database || "-") : "".concat(derivedList, " / ").concat(driverValue.database || "-");
}
const state: Record<string, DynamicValue> = { get $route() { return __route; }, get $router() { return __router; }, get $store() { return __vuex.store; }, get $refs() { return refs; }, get $t() { return __t; }, get $te() { return __te; }, get $tc() { return __t; }, get $i18n() { return __i18nProxy; }, get $EventBus() { return eventBus; }, get $emit() { return __emitDecl; }, get $form() { return { createForm: () => createLegacyForm() }; }, 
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
const refsList: Record<string, DynamicValue> = {};
const refs = new Proxy({}, { get(_target, key) {if (typeof key !== "string") return undefined;const holder = refsList[key];return holder ? holder.value : undefined;}, set(_target, key, value) {if (typeof key === "string" && refsList[key]) {refsList[key].value = value;return true;}return false;} });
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
defineExpose(state);</script>
<style src="@/styles/components/customreportdatasourcemanager.css"></style>
