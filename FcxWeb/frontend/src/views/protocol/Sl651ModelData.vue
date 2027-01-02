<template>

<a-card class="view-sl651-model-data" :title="$t('sl651.pointList')">
  <a-space class="operator">
    <a-button type="primary" icon="plus" v-auth:role="'add'" @click="open()">
      {{ $t('sl651.addPoint') }}</a-button>
      <a-button icon="sync" :loading="loading" @click="load">
        {{ $t('sl651.refresh') }}</a-button>
        <a-button icon="arrow-left" @click="back">
          {{ $t('sl651.back') }}</a-button>
        </a-space>
        <a-table rowKey="uuid" :loading="loading" :data-source="tableRows" :columns="columns" :pagination="{pageSize:15,showSizeChanger:true}">
          <template #bodyCell="{ column, record, index, text }">
          <template v-if="(column.scopedSlots && column.scopedSlots.customRender === &quot;identifier&quot;) || column.key === &quot;identifier&quot; || column.dataIndex === &quot;identifier&quot; || column.slotName === &quot;identifier&quot;">
            {{ record.identifier }} ({{ numberText(record.dataBytes) }},{{ numberText(record.decimals) }})
                    </template>
          <template v-if="(column.scopedSlots && column.scopedSlots.customRender === &quot;action&quot;) || column.key === &quot;action&quot; || column.dataIndex === &quot;action&quot; || column.slotName === &quot;action&quot;">
            <a v-auth:role="'edit'" @click="open(record)">
              {{ $t('sl651.edit') }}</a>
              <a-divider type="vertical">
              </a-divider>
              <a-popconfirm :title="$t('sl651.confirmPointDelete')" @confirm="remove(record.uuid)">
                <a v-auth:role="'delete'">
                  {{ $t('sl651.delete') }}</a>
                </a-popconfirm>
                        </template>
          </template>
          
            </a-table>
            <a-drawer :open="visible" :title="editing?$t('sl651.editPoint'):$t('sl651.addPoint')" :width="drawerWidth" root-class-name="drawer-body-bottom-72" @close="close">
              <a-form layout="vertical">
                <a-row :gutter="16">
                  <a-col :xs="24" :sm="12">
                    <a-form-item :label="$t('sl651.name')">
                      <a-input :maxlength="250" v-model:value="form.name">
                      </a-input>
                    </a-form-item>
                  </a-col>
                  <a-col :xs="24" :sm="12">
                    <a-form-item :label="$t('sl651.identifier')">
                      <a-input :maxlength="2" placeholder="39" v-model:value="form.identifier">
                      </a-input>
                    </a-form-item>
                  </a-col>
                </a-row>
                <a-row :gutter="16">
                  <a-col :xs="24" :sm="12">
                    <a-form-item :label="$t('sl651.dataBytes')">
                      <a-input-number class="full" :min="1" :max="16" v-model:value="form.dataBytes">
                      </a-input-number>
                    </a-form-item>
                  </a-col>
                  <a-col :xs="24" :sm="12">
                    <a-form-item :label="$t('sl651.decimals')">
                      <a-input-number class="full" :min="0" :max="7" v-model:value="form.decimals">
                      </a-input-number>
                    </a-form-item>
                  </a-col>
                </a-row>
                <a-row :gutter="16">
                  <a-col :xs="24" :sm="12">
                    <a-form-item :label="$t('sl651.unit')">
                      <a-input :maxlength="250" v-model:value="form.unit">
                      </a-input>
                    </a-form-item>
                  </a-col>
                  <a-col :xs="24" :sm="12">
                    <a-form-item :label="$t('sl651.auth')">
                      <a-select v-model:value="form.auth">
                        <a-select-option value="ReadOnly">
                          {{ $t('sl651.readOnly') }}</a-select-option>
                          <a-select-option value="ReadWrite">
                            {{ $t('sl651.readWrite') }}</a-select-option>
                            <a-select-option value="WriteOnly">
                              {{ $t('sl651.writeOnly') }}</a-select-option>
                            </a-select>
                          </a-form-item>
                        </a-col>
                      </a-row>
                      <a-form-item :label="$t('sl651.conversion')">
                        <a-input :maxlength="250" placeholder="v*0.001" v-model:value="form.conversionExpression">
                        </a-input>
                      </a-form-item>
                      <a-row :gutter="16">
                        <a-col :xs="24" :sm="12">
                          <a-form-item :label="$t('dataModel.editData.dataAlarm')">
                            <a-select v-model:value="alarmStatus">
                              <a-select-option :value="1">
                                {{ $t('dataModel.editData.dataAlarmYes') }}</a-select-option>
                                <a-select-option :value="0">
                                  {{ $t('dataModel.editData.dataAlarmNo') }}</a-select-option>
                                </a-select>
                              </a-form-item>
                            </a-col>
                            <a-col :xs="24" :sm="12">
                              <a-form-item :label="$t('dataModel.editData.dataRecord')">
                                <a-select v-model:value="recordStatus">
                                  <a-select-option :value="1">
                                    {{ $t('dataModel.editData.dataAlarmYes') }}</a-select-option>
                                    <a-select-option :value="0">
                                      {{ $t('dataModel.editData.dataAlarmNo') }}</a-select-option>
                                    </a-select>
                                  </a-form-item>
                                </a-col>
                              </a-row>
                              <a-form-item :label="$t('sl651.description')">
                                <a-textarea :rows="3" :maxlength="250" v-model:value="form.Description">
                                </a-textarea>
                              </a-form-item>
                            </a-form>
                            <div class="footer">
                              <a-button class="save" type="primary" icon="save" :loading="submitting" @click="save">
                                {{ $t('sl651.save') }}</a-button>
                                <a-button @click="close">
                                  {{ $t('sl651.cancel') }}</a-button>
                                </div>
                              </a-drawer>
                            </a-card>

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
import { mergeRecords } from "@/utils/common/collection";
import * as sl651Api from "@/api/services/Sl651Api";
import type { DynamicValue } from "@/types/dynamic";
import { isSuccessCode } from "@/utils/response";
defineOptions({ name: "SL651Data" });
const __emitDecl = defineEmits([]);
function __getPath(obj: DynamicValue, pathValue: string): DynamicValue {const parts = pathValue.split(".");let cur = obj;for (const part of parts) {if (cur == null) return undefined;cur = cur[part];}return cur;}
var entityRecord: Record<string, DynamicValue> = {
  name: "",
  identifier: "",
  dataBytes: 2,
  decimals: 2,
  unit: "",
  auth: "ReadOnly",
  conversionExpression: "",
  alarmLevel: 0,
  AlarmMessage: "",
  AlarmClearMessage: "",
  RecordType: 0,
  recordInterval: 0,
  RecordDataCharge: "",
  Description: ""
};
const __route = useRoute();
const __router = useRouter();
const { t: __t, te: __te, locale: __locale } = __useI18nLocale();
const __vuex = createPiniaCompat();
const __form_ref_form = ref(null);
const form = createLegacyForm({ formRef: __form_ref_form }) as unknown as Record<string, DynamicValue>;
const tableRows = ref(undefined);
const loading = ref(undefined);
const submitting = ref(undefined);
const visible = ref(undefined);
const editing = ref(undefined);
const alarmStatus = ref(undefined);
const recordStatus = ref(undefined);
const drawerWidth = ref(undefined);
const columns = computed(function () {
  return [{
    title: state.$t("sl651.name"),
    dataIndex: "name"
  }, {
    title: state.$t("sl651.identifier"),
    key: "identifier",
    scopedSlots: {
      customRender: "identifier"
    }
  }, {
    title: state.$t("sl651.unit"),
    dataIndex: "unit"
  }, {
    title: state.$t("sl651.action"),
    key: "action",
    width: 130,
    scopedSlots: {
      customRender: "action"
    }
  }];
});
function numberText(fieldValue) {
  return null == fieldValue ? "-" : String(fieldValue);
}
function resize() {
  state.drawerWidth = Math.min(640, Math.max(320, window.innerWidth));
}
function load() {
  return runTask(getTaskRuntime().mark(function resolveValue() {
    var localValue: DynamicValue;
    return getTaskRuntime().wrap(function (prevValue?: DynamicValue) {
      for (;;) switch (prevValue.prev = prevValue.next) {
        case 0:
          return state.loading = true, prevValue.prev = 1, prevValue.next = 4, sl651Api.getSL651DataList({
            muid: state.$route.params.uid
          });
        case 4:
          localValue = prevValue.sent;
          state.tableRows = localValue.data && isSuccessCode(localValue.data.code) && Array.isArray(localValue.data.list) ? localValue.data.list : [];
          localValue.data && isSuccessCode(localValue.data.code) || message.error(localValue.data && localValue.data.msg || state.$t("sl651.loadFailed"));
          prevValue.next = 13;
          break;
        case 9:
          prevValue.prev = 9;
          prevValue.t0 = prevValue.catch(1);
          state.tableRows = [];
          message.error(state.$t("sl651.loadFailed"));
        case 13:
          return prevValue.prev = 13, state.loading = false, prevValue.finish(13);
        case 16:
        case "end":
          return prevValue.stop();
      }
    }, resolveValue, null, [[1, 9, 13, 16]]);
  }))();
}
function open(alarmValue) {
  state.editing = Boolean(alarmValue);
  state.alarmStatus = alarmValue && Number(alarmValue.alarm) === 1 ? 1 : 0;
  state.recordStatus = alarmValue && Number(alarmValue.record) === 1 ? 1 : 0;
  state.form = mergeRecords(mergeRecords({}, entityRecord), alarmValue || {});
  state.form.identifier = String(state.form.identifier || "").toUpperCase();
  state.visible = true;
}
function close() {
  state.visible = false;
}
function save() {
  return runTask(getTaskRuntime().mark(function resolveValue() {
    var fieldValue, fieldValue2, fieldValue3, fieldValue4;
    return getTaskRuntime().wrap(function (loopCursor?: DynamicValue) {
      for (;;) switch (loopCursor.prev = loopCursor.next) {
        case 0:
          if ((fieldValue = state.form).name && /^[0-9A-Fa-f]{2}$/.test(fieldValue.identifier)) {
            loopCursor.next = 4;
            break;
          }
          return message.error(state.$t("sl651.invalidPoint")), loopCursor.abrupt("return");
        case 4:
          if (state.submitting = true, loopCursor.prev = 5, fieldValue2 = mergeRecords(mergeRecords({}, fieldValue), {}, {
            muid: state.$route.params.uid,
            alarm: state.alarmStatus,
            record: state.recordStatus,
            identifier: fieldValue.identifier.toUpperCase(),
            dataBytes: Number(fieldValue.dataBytes),
            decimals: Number(fieldValue.decimals)
          }), !state.editing) {
            loopCursor.next = 13;
            break;
          }
          return loopCursor.next = 10, sl651Api.editSL651Data({
            muid: fieldValue2.muid,
            uuid: fieldValue.uuid,
            data: fieldValue2
          });
        case 10:
          loopCursor.t0 = loopCursor.sent;
          loopCursor.next = 16;
          break;
        case 13:
          return loopCursor.next = 15, sl651Api.addSL651Data(fieldValue2);
        case 15:
          loopCursor.t0 = loopCursor.sent;
        case 16:
          if (fieldValue3 = loopCursor.t0, (fieldValue4 = fieldValue3.data && fieldValue3.data.code) === 200 || fieldValue4 === 2002) {
            loopCursor.next = 21;
            break;
          }
          return message.error(fieldValue3.data && fieldValue3.data.msg || state.$t("sl651.saveFailed")), loopCursor.abrupt("return");
        case 21:
          return message.success(state.$t("sl651.saveSuccess")), state.close(), loopCursor.next = 25, state.load();
        case 25:
          loopCursor.next = 30;
          break;
        case 27:
          loopCursor.prev = 27;
          loopCursor.t1 = loopCursor.catch(5);
          message.error(state.$t("sl651.saveFailed"));
        case 30:
          return loopCursor.prev = 30, state.submitting = false, loopCursor.finish(30);
        case 33:
        case "end":
          return loopCursor.stop();
      }
    }, resolveValue, null, [[5, 27, 30, 33]]);
  }))();
}
function remove(itemValue) {
  return runTask(getTaskRuntime().mark(function resolveValue() {
    var fieldValue;
    return getTaskRuntime().wrap(function (loopCursor) {
      for (;;) switch (loopCursor.prev = loopCursor.next) {
        case 0:
          return loopCursor.prev = 0, loopCursor.next = 3, sl651Api.delSL651Data({
            uuid: itemValue
          });
        case 3:
          if ((fieldValue = loopCursor.sent).data && isSuccessCode(fieldValue.data.code)) {
            loopCursor.next = 7;
            break;
          }
          return message.error(fieldValue.data && fieldValue.data.msg || state.$t("sl651.deleteFailed")), loopCursor.abrupt("return");
        case 7:
          return message.success(state.$t("sl651.deleteSuccess")), loopCursor.next = 10, state.load();
        case 10:
          loopCursor.next = 15;
          break;
        case 12:
          loopCursor.prev = 12;
          loopCursor.t0 = loopCursor.catch(0);
          message.error(state.$t("sl651.deleteFailed"));
        case 15:
        case "end":
          return loopCursor.stop();
      }
    }, resolveValue, null, [[0, 12]]);
  }))();
}
function back() {
  state.$router.push("/DeviceModel/SL651Model");
}
const state: Record<string, DynamicValue> = { get $route() { return __route; }, get $router() { return __router; }, get $store() { return __vuex.store; }, get $refs() { return refs; }, get $t() { return __t; }, get $te() { return __te; }, get $tc() { return __t; }, get $i18n() { return __i18nProxy; }, get $EventBus() { return eventBus; }, get $emit() { return __emitDecl; }, get $form() { return { createForm: () => createLegacyForm() }; }, 
  get tableRows() {return tableRows.value;},
  set tableRows(v: DynamicValue) {tableRows.value = v;},
  get loading() {return loading.value;},
  set loading(v: DynamicValue) {loading.value = v;},
  get submitting() {return submitting.value;},
  set submitting(v: DynamicValue) {submitting.value = v;},
  get visible() {return visible.value;},
  set visible(v: DynamicValue) {visible.value = v;},
  get editing() {return editing.value;},
  set editing(v: DynamicValue) {editing.value = v;},
  get alarmStatus() {return alarmStatus.value;},
  set alarmStatus(v: DynamicValue) {alarmStatus.value = v;},
  get recordStatus() {return recordStatus.value;},
  set recordStatus(v: DynamicValue) {recordStatus.value = v;},
  get drawerWidth() {return drawerWidth.value;},
  set drawerWidth(v: DynamicValue) {drawerWidth.value = v;},
  get form() {return form;},
  get columns() {return columns.value;},
  numberText: numberText,
  resize: resize,
  load: load,
  open: open,
  close: close,
  save: save,
  remove: remove,
  back: back
};
const refsList: Record<string, DynamicValue> = {};
const refs = new Proxy({}, { get(_target, key) {if (typeof key !== "string") return undefined;const holder = refsList[key];return holder ? holder.value : undefined;}, set(_target, key, value) {if (typeof key === "string" && refsList[key]) {refsList[key].value = value;return true;}return false;} });
  const __i18nProxy: DynamicValue = { get locale() { return __locale.value; }, set locale(v: DynamicValue) { __locale.value = v; }, t: (...args: DynamicValue[]) => (__t as DynamicValue)(...args) };
tableRows.value = [];
loading.value = false;
submitting.value = false;
visible.value = false;
editing.value = false;
alarmStatus.value = 0;
recordStatus.value = 0;
drawerWidth.value = 640;
onBeforeUnmount(function () {
  window.removeEventListener("resize", state.resize);
});
(() => {
  state.resize();
  window.addEventListener("resize", state.resize);
  state.load();
})();
defineExpose(state);</script>
<style src="@/styles/views/protocol/Sl651ModelData.css"></style>
