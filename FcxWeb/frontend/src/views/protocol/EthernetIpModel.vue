<template>

<a-card class="view-ethernet-ip-model" :title="$t('ethernetip.modelList')">
  <a-space class="operator">
    <a-button type="primary" icon="plus" v-auth:role="'add'" @click="addModel">
      {{ $t('ethernetip.addModel') }}</a-button>
      <a-button icon="sync" :loading="loading" @click="load">
        {{ $t('ethernetip.refresh') }}</a-button>
      </a-space>
      <a-table rowKey="uuid" :loading="loading" :data-source="tableRows" :columns="columns" :pagination="pagination">
        <template #bodyCell="{ column, record, index, text }">
          <template v-if="(column.scopedSlots && column.scopedSlots.customRender === &quot;action&quot;) || column.key === &quot;action&quot; || column.dataIndex === &quot;action&quot; || column.slotName === &quot;action&quot;">
          <router-link :to="'/DeviceModel/EthernetIPModelDetail/'.concat(record.uuid)" v-auth:role="'edit'">
            {{ $t('ethernetip.edit') }}</router-link>
            <a-divider type="vertical">
            </a-divider>
            <router-link :to="'/DeviceModel/EthernetIPModelData/'.concat(record.uuid)">
              {{ $t('ethernetip.points') }}</router-link>
              <a-divider type="vertical">
              </a-divider>
              <a-popconfirm :title="$t('ethernetip.confirmModelDelete')" @confirm="remove(record.uuid)">
                <a v-auth:role="'delete'">
                  {{ $t('ethernetip.delete') }}</a>
                </a-popconfirm>
                        </template>
        </template>
            </a-table>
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
import * as ethernetIpApi from "@/api/services/EthernetIpApi";
import type { DynamicValue } from "@/types/dynamic";
import { isSuccessCode } from "@/utils/response";
defineOptions({ name: "EthernetIPModel" });
const __emitDecl = defineEmits([]);
function __getPath(obj: DynamicValue, pathValue: string): DynamicValue {const parts = pathValue.split(".");let cur = obj;for (const part of parts) {if (cur == null) return undefined;cur = cur[part];}return cur;}
const __route = useRoute();
const __router = useRouter();
const { t: __t, te: __te, locale: __locale } = __useI18nLocale();
const __vuex = createPiniaCompat();
const loading = ref(undefined);
const tableRows = ref(undefined);
const pagination = ref(undefined);
const columns = computed(function () {
  return [{
    title: state.$t("ethernetip.name"),
    dataIndex: "name"
  }, {
    title: state.$t("ethernetip.description"),
    dataIndex: "dec"
  }, {
    title: state.$t("ethernetip.action"),
    key: "action",
    width: 250,
    scopedSlots: {
      customRender: "action"
    }
  }];
});
function addModel() {
  state.$router.push("/DeviceModel/EthernetIPModelAdd");
}
function errorMessage(response, itemValue) {
  return response && response.data && response.data.msg ? response.data.msg : state.$t(itemValue);
}
function load() {
  return runTask(getTaskRuntime().mark(function resolveValue() {
    var localValue: DynamicValue;
    return getTaskRuntime().wrap(function (prevValue?: DynamicValue) {
      for (;;) switch (prevValue.prev = prevValue.next) {
        case 0:
          return state.loading = true, prevValue.prev = 1, prevValue.next = 4, ethernetIpApi.getEthernetIPModelList({
            type: 520
          });
        case 4:
          if ((localValue = prevValue.sent).data && isSuccessCode(localValue.data.code) && Array.isArray(localValue.data.list)) {
            prevValue.next = 10;
            break;
          }
          return state.tableRows = [], state.pagination.total = 0, message.error(state.errorMessage(localValue, "ethernetip.loadFailed")), prevValue.abrupt("return");
        case 10:
          state.tableRows = localValue.data.list;
          state.pagination.total = Number.isInteger(localValue.data.total) ? localValue.data.total : state.tableRows.length;
          prevValue.next = 19;
          break;
        case 14:
          prevValue.prev = 14;
          prevValue.t0 = prevValue.catch(1);
          state.tableRows = [];
          state.pagination.total = 0;
          message.error(state.$t("ethernetip.loadFailed"));
        case 19:
          return prevValue.prev = 19, state.loading = false, prevValue.finish(19);
        case 22:
        case "end":
          return prevValue.stop();
      }
    }, resolveValue, null, [[1, 14, 19, 22]]);
  }))();
}
function remove(fieldValue) {
  return runTask(getTaskRuntime().mark(function resolveValue() {
    var fieldValue;
    return getTaskRuntime().wrap(function (loopCursor?: DynamicValue) {
      for (;;) switch (loopCursor.prev = loopCursor.next) {
        case 0:
          return loopCursor.prev = 0, loopCursor.next = 3, ethernetIpApi.delEthernetIPModel({
            uuid: fieldValue
          });
        case 3:
          if ((fieldValue = loopCursor.sent).data && isSuccessCode(fieldValue.data.code)) {
            loopCursor.next = 7;
            break;
          }
          return message.error(state.errorMessage(fieldValue, "ethernetip.deleteFailed")), loopCursor.abrupt("return");
        case 7:
          return message.success(state.$t("ethernetip.deleteSuccess")), loopCursor.next = 10, state.load();
        case 10:
          loopCursor.next = 15;
          break;
        case 12:
          loopCursor.prev = 12;
          loopCursor.t0 = loopCursor.catch(0);
          message.error(state.$t("ethernetip.deleteFailed"));
        case 15:
        case "end":
          return loopCursor.stop();
      }
    }, resolveValue, null, [[0, 12]]);
  }))();
}
const state: Record<string, DynamicValue> = { get $route() { return __route; }, get $router() { return __router; }, get $store() { return __vuex.store; }, get $refs() { return refs; }, get $t() { return __t; }, get $te() { return __te; }, get $tc() { return __t; }, get $i18n() { return __i18nProxy; }, get $EventBus() { return eventBus; }, get $emit() { return __emitDecl; }, get $form() { return { createForm: () => createLegacyForm() }; }, 
  get loading() {return loading.value;},
  set loading(v: DynamicValue) {loading.value = v;},
  get tableRows() {return tableRows.value;},
  set tableRows(v: DynamicValue) {tableRows.value = v;},
  get pagination() {return pagination.value;},
  set pagination(v: DynamicValue) {pagination.value = v;},
  get columns() {return columns.value;},
  addModel: addModel,
  errorMessage: errorMessage,
  load: load,
  remove: remove
};
const refsList: Record<string, DynamicValue> = {};
const refs = new Proxy({}, { get(_target, key) {if (typeof key !== "string") return undefined;const holder = refsList[key];return holder ? holder.value : undefined;}, set(_target, key, value) {if (typeof key === "string" && refsList[key]) {refsList[key].value = value;return true;}return false;} });
  const __i18nProxy: DynamicValue = { get locale() { return __locale.value; }, set locale(v: DynamicValue) { __locale.value = v; }, t: (...args: DynamicValue[]) => (__t as DynamicValue)(...args) };
loading.value = false;
tableRows.value = [];
pagination.value = {
  pageSize: 15,
  showSizeChanger: true,
  total: 0
};
onActivated(function () {
  state._hasBeenActivated && state.load();
  state._hasBeenActivated = true;
});
(() => {
  state.load();
})();
defineExpose(state);</script>
<style src="@/styles/views/protocol/EthernetIpModel.css"></style>
