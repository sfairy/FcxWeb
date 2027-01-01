<template>

<a-card :title="$t('ethernetip.modelList')">
  <a-space class="operator">
    <a-button type="primary" icon="plus" v-auth:role="'add'" @click="addModel">
      {{ $t('ethernetip.addModel') }}</a-button>
      <a-button icon="sync" :loading="loading" @click="load">
        {{ $t('ethernetip.refresh') }}</a-button>
      </a-space>
      <a-table rowKey="uuid" :loading="loading" :data-source="tableRows" :columns="columns" :pagination="pagination">
        <template #action="slotScope, slotData">
          <router-link :to="'/DeviceModel/EthernetIPModelDetail/'.concat(slotData.uuid)" v-auth:role="'edit'">
            {{ $t('ethernetip.edit') }}</router-link>
            <a-divider type="vertical">
            </a-divider>
            <router-link :to="'/DeviceModel/EthernetIPModelData/'.concat(slotData.uuid)">
              {{ $t('ethernetip.points') }}</router-link>
              <a-divider type="vertical">
              </a-divider>
              <a-popconfirm :title="$t('ethernetip.confirmModelDelete')" v-auth:role="'delete'" @confirm="remove(slotData.uuid)">
                <a>
                  {{ $t('ethernetip.delete') }}</a>
                </a-popconfirm>
              </template>
            </a-table>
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
import * as ethernetIpApi from "@/api/services/EthernetIpApi";
import type { DynamicValue } from "@/types/dynamic";
defineOptions({ name: "EthernetIPModel" });
const __emitDecl = defineEmits([]);
function __getPath(obj: DynamicValue, pathValue: string): DynamicValue {const parts = pathValue.split(".");let cur = obj;for (const part of parts) {if (cur == null) return undefined;cur = cur[part];}return cur;}
const __route = __useRoute();
const __router = __useRouter();
const { t: __t, te: __te, locale: __locale } = __useI18nLocale();
const __vuex = __createPiniaCompat();
const loading = __ref(undefined);
const tableRows = __ref(undefined);
const pagination = __ref(undefined);
const columns = __computed(function () {
  return [{
    title: sfcVm.$t("ethernetip.name"),
    dataIndex: "name"
  }, {
    title: sfcVm.$t("ethernetip.description"),
    dataIndex: "dec"
  }, {
    title: sfcVm.$t("ethernetip.action"),
    key: "action",
    width: 250,
    scopedSlots: {
      customRender: "action"
    }
  }];
});
function addModel() {
  sfcVm.$router.push("/DeviceModel/EthernetIPModelAdd");
}
function errorMessage(response, itemValue) {
  return response && response.data && response.data.msg ? response.data.msg : sfcVm.$t(itemValue);
}
function load() {
  var componentInstance = sfcVm;
  return runAsync(getAsyncRuntime().mark(function resolveValue() {
    var localValue: DynamicValue;
    return getAsyncRuntime().wrap(function (prevValue?: DynamicValue) {
      for (;;) switch (prevValue.prev = prevValue.next) {
        case 0:
          return componentInstance.loading = true, prevValue.prev = 1, prevValue.next = 4, ethernetIpApi.getEthernetIPModelList({
            type: 520
          });
        case 4:
          if ((localValue = prevValue.sent).data && localValue.data.code === 0 && Array.isArray(localValue.data.list)) {
            prevValue.next = 10;
            break;
          }
          return componentInstance.tableRows = [], componentInstance.pagination.total = 0, __message.error(componentInstance.errorMessage(localValue, "ethernetip.loadFailed")), prevValue.abrupt("return");
        case 10:
          componentInstance.tableRows = localValue.data.list;
          componentInstance.pagination.total = Number.isInteger(localValue.data.total) ? localValue.data.total : componentInstance.tableRows.length;
          prevValue.next = 19;
          break;
        case 14:
          prevValue.prev = 14;
          prevValue.t0 = prevValue.catch(1);
          componentInstance.tableRows = [];
          componentInstance.pagination.total = 0;
          __message.error(componentInstance.$t("ethernetip.loadFailed"));
        case 19:
          return prevValue.prev = 19, componentInstance.loading = false, prevValue.finish(19);
        case 22:
        case "end":
          return prevValue.stop();
      }
    }, resolveValue, null, [[1, 14, 19, 22]]);
  }))();
}
function remove(fieldValue) {
  var componentInstanceSecondary = sfcVm;
  return runAsync(getAsyncRuntime().mark(function resolveValueSecondary() {
    var currentValue: DynamicValue;
    return getAsyncRuntime().wrap(function (iteratorState?: DynamicValue) {
      for (;;) switch (iteratorState.prev = iteratorState.next) {
        case 0:
          return iteratorState.prev = 0, iteratorState.next = 3, ethernetIpApi.delEthernetIPModel({
            uuid: fieldValue
          });
        case 3:
          if ((currentValue = iteratorState.sent).data && currentValue.data.code === 200) {
            iteratorState.next = 7;
            break;
          }
          return __message.error(componentInstanceSecondary.errorMessage(currentValue, "ethernetip.deleteFailed")), iteratorState.abrupt("return");
        case 7:
          return __message.success(componentInstanceSecondary.$t("ethernetip.deleteSuccess")), iteratorState.next = 10, componentInstanceSecondary.load();
        case 10:
          iteratorState.next = 15;
          break;
        case 12:
          iteratorState.prev = 12;
          iteratorState.t0 = iteratorState.catch(0);
          __message.error(componentInstanceSecondary.$t("ethernetip.deleteFailed"));
        case 15:
        case "end":
          return iteratorState.stop();
      }
    }, resolveValueSecondary, null, [[0, 12]]);
  }))();
}
const __state: Record<string, DynamicValue> = {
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
loading.value = false;
tableRows.value = [];
pagination.value = {
  pageSize: 15,
  showSizeChanger: true,
  total: 0
};
__onActivated(function () {
  sfcVm._hasBeenActivated && sfcVm.load();
  sfcVm._hasBeenActivated = true;
});
(() => {
  sfcVm.load();
})();
defineExpose(sfcVm);</script>
<style src="@/styles/views/protocol/EthernetIpModel.css"></style>
