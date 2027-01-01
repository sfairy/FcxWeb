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
          <template #identifier="slotScope, slotData">
            {{ slotData.identifier }} ({{ numberText(slotData.dataBytes) }},{{ numberText(slotData.decimals) }})
          </template>
          <template #action="slotScope, slotData">
            <a v-auth:role="'edit'" @click="open(slotData)">
              {{ $t('sl651.edit') }}</a>
              <a-divider type="vertical">
              </a-divider>
              <a-popconfirm :title="$t('sl651.confirmPointDelete')" v-auth:role="'delete'" @confirm="remove(slotData.uuid)">
                <a>
                  {{ $t('sl651.delete') }}</a>
                </a-popconfirm>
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
import { ref as __ref, computed as __computed, watch as __watch, provide as __provide, onMounted as __onMounted, onActivated as __onActivated, onBeforeUnmount as __onBeforeUnmount, onUnmounted as __onUnmounted, onUpdated as __onUpdated, onDeactivated as __onDeactivated, nextTick as __nextTick } from "vue";
import { useRoute as __useRoute, useRouter as __useRouter, onBeforeRouteLeave as __onBeforeRouteLeave } from "vue-router";
import { useI18nLocale as __useI18nLocale } from "@/composables/useI18nLocale";
import { createPiniaCompat as __createPiniaCompat } from "@/composables/usePiniaCompat";
import { message as __message, confirm as __confirm, notification as __notification } from "@/utils/feedback";
import { eventBus as __eventBus } from "@/utils/event-bus";
import { createLegacyForm as __createLegacyForm } from "@/composables/useForm";
import { getTaskRuntime } from "@/utils/common/task-runtime";
import { runTask } from "@/utils/common/task-runtime";
import { mergeRecords } from "@/utils/common/collection";
import * as sl651Api from "@/api/services/Sl651Api";
import type { DynamicValue } from "@/types/dynamic";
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
const __route = __useRoute();
const __router = __useRouter();
const { t: __t, te: __te, locale: __locale } = __useI18nLocale();
const __vuex = __createPiniaCompat();
const __form_ref_form = __ref(null);
const form = __createLegacyForm({ formRef: __form_ref_form }) as unknown as Record<string, DynamicValue>;
const tableRows = __ref(undefined);
const loading = __ref(undefined);
const submitting = __ref(undefined);
const visible = __ref(undefined);
const editing = __ref(undefined);
const alarmStatus = __ref(undefined);
const recordStatus = __ref(undefined);
const drawerWidth = __ref(undefined);
const columns = __computed(function () {
  return [{
    title: __state.$t("sl651.name"),
    dataIndex: "name"
  }, {
    title: __state.$t("sl651.identifier"),
    key: "identifier",
    scopedSlots: {
      customRender: "identifier"
    }
  }, {
    title: __state.$t("sl651.unit"),
    dataIndex: "unit"
  }, {
    title: __state.$t("sl651.action"),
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
  __state.drawerWidth = Math.min(640, Math.max(320, window.innerWidth));
}
function load() {
  var componentInstance = __state;
  return runTask(getTaskRuntime().mark(function resolveValue() {
    var localValue: DynamicValue;
    return getTaskRuntime().wrap(function (prevValue?: DynamicValue) {
      for (;;) switch (prevValue.prev = prevValue.next) {
        case 0:
          return componentInstance.loading = true, prevValue.prev = 1, prevValue.next = 4, sl651Api.getSL651DataList({
            muid: componentInstance.$route.params.uid
          });
        case 4:
          localValue = prevValue.sent;
          componentInstance.tableRows = localValue.data && localValue.data.code === 0 && Array.isArray(localValue.data.list) ? localValue.data.list : [];
          localValue.data && localValue.data.code === 0 || __message.error(localValue.data && localValue.data.msg || componentInstance.$t("sl651.loadFailed"));
          prevValue.next = 13;
          break;
        case 9:
          prevValue.prev = 9;
          prevValue.t0 = prevValue.catch(1);
          componentInstance.tableRows = [];
          __message.error(componentInstance.$t("sl651.loadFailed"));
        case 13:
          return prevValue.prev = 13, componentInstance.loading = false, prevValue.finish(13);
        case 16:
        case "end":
          return prevValue.stop();
      }
    }, resolveValue, null, [[1, 9, 13, 16]]);
  }))();
}
function open(alarmValue) {
  __state.editing = Boolean(alarmValue);
  __state.alarmStatus = alarmValue && Number(alarmValue.alarm) === 1 ? 1 : 0;
  __state.recordStatus = alarmValue && Number(alarmValue.record) === 1 ? 1 : 0;
  __state.form = mergeRecords(mergeRecords({}, entityRecord), alarmValue || {});
  __state.form.identifier = String(__state.form.identifier || "").toUpperCase();
  __state.visible = true;
}
function close() {
  __state.visible = false;
}
function save() {
  var componentInstanceSecondary = __state;
  return runTask(getTaskRuntime().mark(function resolveValueSecondary() {
    var currentFieldValue: DynamicValue, currentFieldValueSecondary: DynamicValue, currentFieldValueTertiary: DynamicValue, currentFieldValueQuaternary: DynamicValue;
    return getTaskRuntime().wrap(function (loopCursor?: DynamicValue) {
      for (;;) switch (loopCursor.prev = loopCursor.next) {
        case 0:
          if ((currentFieldValue = componentInstanceSecondary.form).name && /^[0-9A-Fa-f]{2}$/.test(currentFieldValue.identifier)) {
            loopCursor.next = 4;
            break;
          }
          return __message.error(componentInstanceSecondary.$t("sl651.invalidPoint")), loopCursor.abrupt("return");
        case 4:
          if (componentInstanceSecondary.submitting = true, loopCursor.prev = 5, currentFieldValueSecondary = mergeRecords(mergeRecords({}, currentFieldValue), {}, {
            muid: componentInstanceSecondary.$route.params.uid,
            alarm: componentInstanceSecondary.alarmStatus,
            record: componentInstanceSecondary.recordStatus,
            identifier: currentFieldValue.identifier.toUpperCase(),
            dataBytes: Number(currentFieldValue.dataBytes),
            decimals: Number(currentFieldValue.decimals)
          }), !componentInstanceSecondary.editing) {
            loopCursor.next = 13;
            break;
          }
          return loopCursor.next = 10, sl651Api.editSL651Data({
            muid: currentFieldValueSecondary.muid,
            uuid: currentFieldValue.uuid,
            data: currentFieldValueSecondary
          });
        case 10:
          loopCursor.t0 = loopCursor.sent;
          loopCursor.next = 16;
          break;
        case 13:
          return loopCursor.next = 15, sl651Api.addSL651Data(currentFieldValueSecondary);
        case 15:
          loopCursor.t0 = loopCursor.sent;
        case 16:
          if (currentFieldValueTertiary = loopCursor.t0, (currentFieldValueQuaternary = currentFieldValueTertiary.data && currentFieldValueTertiary.data.code) === 200 || currentFieldValueQuaternary === 2002) {
            loopCursor.next = 21;
            break;
          }
          return __message.error(currentFieldValueTertiary.data && currentFieldValueTertiary.data.msg || componentInstanceSecondary.$t("sl651.saveFailed")), loopCursor.abrupt("return");
        case 21:
          return __message.success(componentInstanceSecondary.$t("sl651.saveSuccess")), componentInstanceSecondary.close(), loopCursor.next = 25, componentInstanceSecondary.load();
        case 25:
          loopCursor.next = 30;
          break;
        case 27:
          loopCursor.prev = 27;
          loopCursor.t1 = loopCursor.catch(5);
          __message.error(componentInstanceSecondary.$t("sl651.saveFailed"));
        case 30:
          return loopCursor.prev = 30, componentInstanceSecondary.submitting = false, loopCursor.finish(30);
        case 33:
        case "end":
          return loopCursor.stop();
      }
    }, resolveValueSecondary, null, [[5, 27, 30, 33]]);
  }))();
}
function remove(itemValue) {
  var componentInstanceTertiary = __state;
  return runTask(getTaskRuntime().mark(function resolveValueTertiary() {
    var currentFieldValueQuinary: DynamicValue;
    return getTaskRuntime().wrap(function (loopCursorSecondary?: DynamicValue) {
      for (;;) switch (loopCursorSecondary.prev = loopCursorSecondary.next) {
        case 0:
          return loopCursorSecondary.prev = 0, loopCursorSecondary.next = 3, sl651Api.delSL651Data({
            uuid: itemValue
          });
        case 3:
          if ((currentFieldValueQuinary = loopCursorSecondary.sent).data && currentFieldValueQuinary.data.code === 200) {
            loopCursorSecondary.next = 7;
            break;
          }
          return __message.error(currentFieldValueQuinary.data && currentFieldValueQuinary.data.msg || componentInstanceTertiary.$t("sl651.deleteFailed")), loopCursorSecondary.abrupt("return");
        case 7:
          return __message.success(componentInstanceTertiary.$t("sl651.deleteSuccess")), loopCursorSecondary.next = 10, componentInstanceTertiary.load();
        case 10:
          loopCursorSecondary.next = 15;
          break;
        case 12:
          loopCursorSecondary.prev = 12;
          loopCursorSecondary.t0 = loopCursorSecondary.catch(0);
          __message.error(componentInstanceTertiary.$t("sl651.deleteFailed"));
        case 15:
        case "end":
          return loopCursorSecondary.stop();
      }
    }, resolveValueTertiary, null, [[0, 12]]);
  }))();
}
function back() {
  __state.$router.push("/DeviceModel/SL651Model");
}
const __state: Record<string, DynamicValue> = { get $route() { return __route; }, get $router() { return __router; }, get $store() { return __vuex.store; }, get $refs() { return __refs; }, get $t() { return __t; }, get $te() { return __te; }, get $tc() { return __t; }, get $i18n() { return __i18nProxy; }, get $EventBus() { return __eventBus; }, get $emit() { return __emitDecl; }, get $form() { return { createForm: () => __createLegacyForm() }; }, 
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
const __refsList: Record<string, DynamicValue> = {};
const __refs = new Proxy({}, { get(_target, key) {if (typeof key !== "string") return undefined;const holder = __refsList[key];return holder ? holder.value : undefined;}, set(_target, key, value) {if (typeof key === "string" && __refsList[key]) {__refsList[key].value = value;return true;}return false;} });
  const __i18nProxy: DynamicValue = { get locale() { return __locale.value; }, set locale(v: DynamicValue) { __locale.value = v; }, t: (...args: DynamicValue[]) => (__t as DynamicValue)(...args) };
tableRows.value = [];
loading.value = false;
submitting.value = false;
visible.value = false;
editing.value = false;
alarmStatus.value = 0;
recordStatus.value = 0;
drawerWidth.value = 640;
__onBeforeUnmount(function () {
  window.removeEventListener("resize", __state.resize);
});
(() => {
  __state.resize();
  window.addEventListener("resize", __state.resize);
  __state.load();
})();
defineExpose(__state);</script>
<style src="@/styles/views/protocol/Sl651ModelData.css"></style>
