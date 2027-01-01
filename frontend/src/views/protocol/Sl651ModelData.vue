<template>

<a-card :title="$t('sl651.pointList')">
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
            <a-drawer :open="visible" :title="editing?$t('sl651.editPoint'):$t('sl651.addPoint')" :width="drawerWidth" :body-style="{paddingBottom:'72px'}" @close="close">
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
import { getAsyncRuntime } from "@/utils/common/async-state";
import { runAsync } from "@/utils/common/async-runner";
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
    title: sfcVm.$t("sl651.name"),
    dataIndex: "name"
  }, {
    title: sfcVm.$t("sl651.identifier"),
    key: "identifier",
    scopedSlots: {
      customRender: "identifier"
    }
  }, {
    title: sfcVm.$t("sl651.unit"),
    dataIndex: "unit"
  }, {
    title: sfcVm.$t("sl651.action"),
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
  sfcVm.drawerWidth = Math.min(640, Math.max(320, window.innerWidth));
}
function load() {
  var componentInstance = sfcVm;
  return runAsync(getAsyncRuntime().mark(function resolveValue() {
    var localValue: DynamicValue;
    return getAsyncRuntime().wrap(function (prevValue?: DynamicValue) {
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
  sfcVm.editing = Boolean(alarmValue);
  sfcVm.alarmStatus = alarmValue && Number(alarmValue.alarm) === 1 ? 1 : 0;
  sfcVm.recordStatus = alarmValue && Number(alarmValue.record) === 1 ? 1 : 0;
  sfcVm.form = mergeRecords(mergeRecords({}, entityRecord), alarmValue || {});
  sfcVm.form.identifier = String(sfcVm.form.identifier || "").toUpperCase();
  sfcVm.visible = true;
}
function close() {
  sfcVm.visible = false;
}
function save() {
  var componentInstanceSecondary = sfcVm;
  return runAsync(getAsyncRuntime().mark(function resolveValueSecondary() {
    var currentValue: DynamicValue, currentValueSecondary: DynamicValue, currentValueTertiary: DynamicValue, currentValueQuaternary: DynamicValue;
    return getAsyncRuntime().wrap(function (iteratorState?: DynamicValue) {
      for (;;) switch (iteratorState.prev = iteratorState.next) {
        case 0:
          if ((currentValue = componentInstanceSecondary.form).name && /^[0-9A-Fa-f]{2}$/.test(currentValue.identifier)) {
            iteratorState.next = 4;
            break;
          }
          return __message.error(componentInstanceSecondary.$t("sl651.invalidPoint")), iteratorState.abrupt("return");
        case 4:
          if (componentInstanceSecondary.submitting = true, iteratorState.prev = 5, currentValueSecondary = mergeRecords(mergeRecords({}, currentValue), {}, {
            muid: componentInstanceSecondary.$route.params.uid,
            alarm: componentInstanceSecondary.alarmStatus,
            record: componentInstanceSecondary.recordStatus,
            identifier: currentValue.identifier.toUpperCase(),
            dataBytes: Number(currentValue.dataBytes),
            decimals: Number(currentValue.decimals)
          }), !componentInstanceSecondary.editing) {
            iteratorState.next = 13;
            break;
          }
          return iteratorState.next = 10, sl651Api.editSL651Data({
            muid: currentValueSecondary.muid,
            uuid: currentValue.uuid,
            data: currentValueSecondary
          });
        case 10:
          iteratorState.t0 = iteratorState.sent;
          iteratorState.next = 16;
          break;
        case 13:
          return iteratorState.next = 15, sl651Api.addSL651Data(currentValueSecondary);
        case 15:
          iteratorState.t0 = iteratorState.sent;
        case 16:
          if (currentValueTertiary = iteratorState.t0, (currentValueQuaternary = currentValueTertiary.data && currentValueTertiary.data.code) === 200 || currentValueQuaternary === 2002) {
            iteratorState.next = 21;
            break;
          }
          return __message.error(currentValueTertiary.data && currentValueTertiary.data.msg || componentInstanceSecondary.$t("sl651.saveFailed")), iteratorState.abrupt("return");
        case 21:
          return __message.success(componentInstanceSecondary.$t("sl651.saveSuccess")), componentInstanceSecondary.close(), iteratorState.next = 25, componentInstanceSecondary.load();
        case 25:
          iteratorState.next = 30;
          break;
        case 27:
          iteratorState.prev = 27;
          iteratorState.t1 = iteratorState.catch(5);
          __message.error(componentInstanceSecondary.$t("sl651.saveFailed"));
        case 30:
          return iteratorState.prev = 30, componentInstanceSecondary.submitting = false, iteratorState.finish(30);
        case 33:
        case "end":
          return iteratorState.stop();
      }
    }, resolveValueSecondary, null, [[5, 27, 30, 33]]);
  }))();
}
function remove(itemValue) {
  var componentInstanceTertiary = sfcVm;
  return runAsync(getAsyncRuntime().mark(function resolveValueTertiary() {
    var currentValueQuinary: DynamicValue;
    return getAsyncRuntime().wrap(function (iteratorStateSecondary?: DynamicValue) {
      for (;;) switch (iteratorStateSecondary.prev = iteratorStateSecondary.next) {
        case 0:
          return iteratorStateSecondary.prev = 0, iteratorStateSecondary.next = 3, sl651Api.delSL651Data({
            uuid: itemValue
          });
        case 3:
          if ((currentValueQuinary = iteratorStateSecondary.sent).data && currentValueQuinary.data.code === 200) {
            iteratorStateSecondary.next = 7;
            break;
          }
          return __message.error(currentValueQuinary.data && currentValueQuinary.data.msg || componentInstanceTertiary.$t("sl651.deleteFailed")), iteratorStateSecondary.abrupt("return");
        case 7:
          return __message.success(componentInstanceTertiary.$t("sl651.deleteSuccess")), iteratorStateSecondary.next = 10, componentInstanceTertiary.load();
        case 10:
          iteratorStateSecondary.next = 15;
          break;
        case 12:
          iteratorStateSecondary.prev = 12;
          iteratorStateSecondary.t0 = iteratorStateSecondary.catch(0);
          __message.error(componentInstanceTertiary.$t("sl651.deleteFailed"));
        case 15:
        case "end":
          return iteratorStateSecondary.stop();
      }
    }, resolveValueTertiary, null, [[0, 12]]);
  }))();
}
function back() {
  sfcVm.$router.push("/DeviceModel/SL651Model");
}
const __state: Record<string, DynamicValue> = {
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
tableRows.value = [];
loading.value = false;
submitting.value = false;
visible.value = false;
editing.value = false;
alarmStatus.value = 0;
recordStatus.value = 0;
drawerWidth.value = 640;
__onBeforeUnmount(function () {
  window.removeEventListener("resize", sfcVm.resize);
});
(() => {
  sfcVm.resize();
  window.addEventListener("resize", sfcVm.resize);
  sfcVm.load();
})();
defineExpose(sfcVm);</script>
<style src="@/styles/views/protocol/Sl651ModelData.css"></style>
