<template>

<a-spin style="padding: 1px" :spinning="messageShowLoad" tip="Loading...">
  <a-card>
    <a-space class="operator">
      <a-button type="primary" icon="plus" @click="snmpAdd()">
        {{ $t('dataModel.newModel') }}</a-button>
        <a-button type="default" icon="sync" :loading="refIconLoading" @click="refresh()">
          {{ $t('dataModel.refModel') }}</a-button>
        </a-space>
        <a-spin style="padding: 1px" :spinning="messageShowLoad" tip="Loading...">
          <a-table rowKey="modelName" :pagination="pagination" :columns="columns" :data-source="dataSource">
            <template #headerCell="{ column }"><span>{{ column.title || $t(column.slotName) }}</span></template>
              <template #serial="slotScope, slotData, slotPosition">
                {{ slotPosition+1 }}</template>
                <template #snmpVersion="slotScope">
                  <div style="margin-left: 10px">
                    <template v-if="3==slotScope">
                      <span>
                        V3</span>
                      </template>
                      <template v-if="2==slotScope">
                        <span>
                          V2</span>
                        </template>
                        <template v-if="1==slotScope">
                          <span>
                            V1</span>
                          </template>
                        </div>
                      </template>
                      <template #action="slotScope, slotData">
                        <div>
                          <router-link style="color: #13C2C2" :to="'/DeviceModel/SnmpDetail/'.concat(slotData.key,'/1')">
                            <AppIcon name="edit">
                            </AppIcon>
                            {{ $t('dataModel.modelDetail') }}</router-link>
                            |
                            <router-link style="color: darkorange" :to="'/DeviceModel/SnmpDetail/'.concat(slotData.key,'/2')">
                              <AppIcon name="import">
                              </AppIcon>
                              {{ $t('dataModel.MibManger') }}</router-link>
                              |
                              <a-popconfirm :title="$t('dataModel.deleteConfirm')" @confirm="deleteRecord(slotData.key)">
                                <template #icon><AppIcon style="color: red" name="question-circle-o" >
                                </AppIcon></template>
                                <AppIcon name="delete" theme="twoTone" two-tone-color="#eb2f96">
                                </AppIcon>
                                <a style="color: #eb2f96">
                                  {{ $t('dataModel.delete') }}</a>
                                </a-popconfirm>
                              </div>
                            </template>
                          </a-table>
                        </a-spin>
                      </a-card>
                    </a-spin>

</template>

<script setup lang="ts">
import { ref as __ref, computed as __computed, watch as __watch, provide as __provide, onMounted as __onMounted, onActivated as __onActivated, onBeforeUnmount as __onBeforeUnmount, onUnmounted as __onUnmounted, onUpdated as __onUpdated, onDeactivated as __onDeactivated, nextTick as __nextTick } from "vue";
import { useRoute as __useRoute, useRouter as __useRouter, onBeforeRouteLeave as __onBeforeRouteLeave } from "vue-router";
import { useI18nLocale as __useI18nLocale } from "@/composables/useI18nLocale";
import { createPiniaCompat as __createPiniaCompat } from "@/composables/usePiniaCompat";
import { message as __message, confirm as __confirm, notification as __notification } from "@/utils/feedback";
import { eventBus as __eventBus } from "@/utils/event-bus";
import { createLegacyForm as __createLegacyForm } from "@/composables/useForm";
import * as snmpApi from "@/api/services/SnmpApi";
import type { DynamicValue } from "@/types/dynamic";
defineOptions({ name: "SnmpModelList" });
const __emitDecl = defineEmits([]);
function __getPath(obj: DynamicValue, pathValue: string): DynamicValue {const parts = pathValue.split(".");let cur = obj;for (const part of parts) {if (cur == null) return undefined;cur = cur[part];}return cur;}
const __route = __useRoute();
const __router = __useRouter();
const { t: __t, te: __te, locale: __locale } = __useI18nLocale();
const __vuex = __createPiniaCompat();
const pagination = __ref(undefined);
const messageShowLoad = __ref(undefined);
const advanced = __ref(undefined);
const refIconLoading = __ref(undefined);
const columns = __ref(undefined);
const dataSource = __ref(undefined);
const selectedRows = __ref(undefined);
function refresh() {
  sfcVm.refIconLoading = true;
  sfcVm.getModelList();
}
function getModelList() {
  sfcVm.messageShowLoad = true;
  sfcVm.dataSource = [];
  var componentInstance = sfcVm;
  sfcVm.messageShowLoad = true;
  snmpApi.snmpmodellist({
    DisplayType: 1
  }).then(function (response?: DynamicValue) {
    var resultRecord: DynamicValue = {};
    if (componentInstance.refIconLoading = false, null != response.data.list) {
      for (var numericValue = 0; numericValue < response.data.list.length; numericValue++) {
        resultRecord.key = response.data.list[numericValue].uuid;
        resultRecord.no = response.data.list[numericValue].ID;
        resultRecord.modelName = response.data.list[numericValue].name;
        resultRecord.modelDec = response.data.list[numericValue].dec;
        resultRecord.snmpVersion = response.data.list[numericValue].version;
        componentInstance.dataSource.push(resultRecord);
        resultRecord = {};
      }
    }
    componentInstance.messageShowLoad = false;
  }).catch(function () {
    componentInstance.messageShowLoad = false;
    __message.error(componentInstance.$t("loginPage.serverError"), 3);
  });
}
function deleteRecord(fieldValue) {
  var uuidRecord: Record<string, DynamicValue> = {
      uuid: fieldValue
    },
    componentInstanceSecondary = sfcVm;
  snmpApi.snmpmodeldel(uuidRecord).then(function (responseSecondary?: DynamicValue) {
    responseSecondary.data.code == 200 ? (componentInstanceSecondary.dataSource = componentInstanceSecondary.dataSource.filter(function (entryItem?: DynamicValue) {
      return entryItem.key !== fieldValue;
    }), componentInstanceSecondary.selectedRows = componentInstanceSecondary.selectedRows.filter(function (entryItemSecondary?: DynamicValue) {
      return entryItemSecondary.key !== fieldValue;
    })) : responseSecondary.data.code == 2004 && __message.error(componentInstanceSecondary.$t("dataModel.modelBand"));
  });
}
function toggleAdvanced() {
  sfcVm.advanced = !sfcVm.advanced;
}
function snmpAdd() {
  sfcVm.$router.push("/DeviceModel/SnmpAdd");
}
function remove() {
  var componentInstanceTertiary = sfcVm;
  sfcVm.dataSource = sfcVm.dataSource.filter(function (entryItemTertiary?: DynamicValue) {
    return -1 === componentInstanceTertiary.selectedRows.findIndex(function (entryItemQuaternary?: DynamicValue) {
      return entryItemQuaternary.key === entryItemTertiary.key;
    });
  });
  sfcVm.selectedRows = [];
}
function onClear() {

}
function onStatusTitleClick() {

}
function onChange() {

}
function onSelectChange() {

}
function addNew() {

}
function handleMenuClick(recordItem) {
  "delete" === recordItem.key && sfcVm.remove();
}
const __state: Record<string, DynamicValue> = {
  get pagination() {return pagination.value;},
  set pagination(v: DynamicValue) {pagination.value = v;},
  get messageShowLoad() {return messageShowLoad.value;},
  set messageShowLoad(v: DynamicValue) {messageShowLoad.value = v;},
  get advanced() {return advanced.value;},
  set advanced(v: DynamicValue) {advanced.value = v;},
  get refIconLoading() {return refIconLoading.value;},
  set refIconLoading(v: DynamicValue) {refIconLoading.value = v;},
  get columns() {return columns.value;},
  set columns(v: DynamicValue) {columns.value = v;},
  get dataSource() {return dataSource.value;},
  set dataSource(v: DynamicValue) {dataSource.value = v;},
  get selectedRows() {return selectedRows.value;},
  set selectedRows(v: DynamicValue) {selectedRows.value = v;},
  refresh: refresh,
  getModelList: getModelList,
  deleteRecord: deleteRecord,
  toggleAdvanced: toggleAdvanced,
  snmpAdd: snmpAdd,
  remove: remove,
  onClear: onClear,
  onStatusTitleClick: onStatusTitleClick,
  onChange: onChange,
  onSelectChange: onSelectChange,
  addNew: addNew,
  handleMenuClick: handleMenuClick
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
pagination.value = {
  pageSize: 15,
  showSizeChanger: true
};
messageShowLoad.value = false;
advanced.value = true;
refIconLoading.value = false;
columns.value = [{
  width: "10%",
  slotName: "dataModel.modelTableIndex",
  scopedSlots: {
    customRender: "serial",
    title: "dataModel.modelTableIndex"
  },
  dataIndex: "no"
}, {
  width: "20%",
  slotName: "dataModel.modelName",
  scopedSlots: {
    customRender: "modelName",
    title: "dataModel.modelName"
  },
  dataIndex: "modelName"
}, {
  slotName: "dataModel.modelDec",
  width: "30%",
  scopedSlots: {
    customRender: "modelDec",
    title: "dataModel.modelDec"
  },
  dataIndex: "modelDec"
}, {
  width: "20%",
  slotName: "dataModel.snmpVersion",
  scopedSlots: {
    customRender: "snmpVersion",
    title: "dataModel.snmpVersion"
  },
  dataIndex: "snmpVersion"
}, {
  slotName: "dataModel.modelTableOpt",
  scopedSlots: {
    customRender: "action",
    title: "dataModel.modelTableOpt"
  }
}];
dataSource.value = [];
selectedRows.value = [];
__onMounted(function () {

});
__onActivated(function () {
  sfcVm._hasBeenActivated && (sfcVm.dataSource = [], sfcVm.getModelList());
  sfcVm._hasBeenActivated = true;
});
(() => {
  sfcVm.dataSource = [];
  sfcVm.getModelList();
})();
defineExpose(sfcVm);</script>
<style src="@/styles/views/protocol/SnmpModel.css"></style>
