<template>

<a-card class="view-opcua-model">
  <a-space class="operator">
    <a-button type="primary" icon="plus" @click="opcuaAdd()">
      {{ $t('dataModel.newModel') }}</a-button>
      <a-button type="default" icon="sync" :loading="refIconLoading" @click="refresh()">
        {{ $t('dataModel.refModel') }}</a-button>
      </a-space>
      <a-spin wrapper-class-name="u-padding-1px" :spinning="messageShowLoad" tip="Loading...">
        <a-table rowKey="modelName" :pagination="pagination" :columns="columns" :data-source="dataSource">
          <template #headerCell="{ column }"><span>{{ column.title || $t(column.slotName) }}</span></template>
            <template #bodyCell="{ column, record, index, text }">
          <template v-if="(column.scopedSlots && column.scopedSlots.customRender === &quot;OPCUAConnectType&quot;) || column.key === &quot;OPCUAConnectType&quot; || column.dataIndex === &quot;OPCUAConnectType&quot; || column.slotName === &quot;OPCUAConnectType&quot;">
              <div>
                <template v-if="1==text">
                  <span>
                    {{ $t('dataModel.opcuaModel.connectionTcp') }}</span>
                  </template>
                  <template v-else>
                    <template v-if="2==text">
                      <span>
                        {{ $t('dataModel.opcuaModel.connectionHttps') }}</span>
                      </template>
                    </template>
                  </div>
                          </template>
          <template v-if="(column.scopedSlots && column.scopedSlots.customRender === &quot;OPCUAAuthModes&quot;) || column.key === &quot;OPCUAAuthModes&quot; || column.dataIndex === &quot;OPCUAAuthModes&quot; || column.slotName === &quot;OPCUAAuthModes&quot;">
                  <div>
                    <template v-if="1==text">
                      <span>
                        {{ $t('dataModel.opcuaModel.AuthenticationAnonymous') }}</span>
                      </template>
                      <template v-else>
                        <template v-if="2==text">
                          <span>
                            {{ $t('dataModel.opcuaModel.AuthenticationUserPassword') }}</span>
                          </template>
                          <template v-else>
                            <template v-if="3==text">
                              <span>
                                {{ $t('dataModel.opcuaModel.AuthenticationCertificate') }}</span>
                              </template>
                            </template>
                          </template>
                        </div>
                                </template>
          <template v-if="(column.scopedSlots && column.scopedSlots.customRender === &quot;action&quot;) || column.key === &quot;action&quot; || column.dataIndex === &quot;action&quot; || column.slotName === &quot;action&quot;">
                        <div>
                          <router-link class="u-color-13c2c2" :to="'/DeviceModel/OpcuaDetail/'.concat(record.key)">
                            <AppIcon name="edit">
                            </AppIcon>
                            {{ $t('dataModel.modelDetail') }}</router-link>
                            |
                            <router-link class="u-color-darkorange" :to="'/DeviceModel/OpcuaNodeid/'.concat(record.key)">
                              <AppIcon name="unordered-list">
                              </AppIcon>
                              {{ $t('dataModel.opcuaModel.NodeIDConfig') }}</router-link>
                              |
                              <a-popconfirm :title="$t('dataModel.deleteConfirm')" @confirm="deleteRecord(record.key)">
                                <template #icon><AppIcon class="u-color-red" name="question-circle-o" >
                                </AppIcon></template>
                                <AppIcon name="delete" theme="twoTone" two-tone-color="#eb2f96">
                                </AppIcon>
                                <a class="u-color-eb2f96">
                                  {{ $t('dataModel.delete') }}</a>
                                </a-popconfirm>
                              </div>
                                      </template>
            </template>
                
                      
                          </a-table>
                        </a-spin>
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
import * as opcuaApi from "@/api/services/OpcuaApi";
import type { DynamicValue } from "@/types/dynamic";
import { isSuccessCode } from "@/utils/response";
defineOptions({ name: "OpcuaModelList" });
const __emitDecl = defineEmits([]);
function __getPath(obj: DynamicValue, pathValue: string): DynamicValue {const parts = pathValue.split(".");let cur = obj;for (const part of parts) {if (cur == null) return undefined;cur = cur[part];}return cur;}
const __route = useRoute();
const __router = useRouter();
const { t: __t, te: __te, locale: __locale } = __useI18nLocale();
const __vuex = createPiniaCompat();
const pagination = ref(undefined);
const messageShowLoad = ref(undefined);
const advanced = ref(undefined);
const refIconLoading = ref(undefined);
const columns = ref(undefined);
const dataSource = ref(undefined);
const selectedRows = ref(undefined);
function refresh() {
  state.refIconLoading = true;
  state.getModelList();
}
function getModelList() {
  state.dataSource = [];
  state.messageShowLoad = true;
  opcuaApi.opcuaModelList({
    type: 3
  }).then(function (response?: DynamicValue) {
    var resultRecord: DynamicValue = {};
    if (state.refIconLoading = false, state.messageShowLoad = false, null != response.data.list) {
      for (var numericValue = 0; numericValue < response.data.list.length; numericValue++) {
        resultRecord.key = response.data.list[numericValue].uuid;
        resultRecord.no = response.data.list[numericValue].ID;
        resultRecord.modelName = response.data.list[numericValue].name;
        resultRecord.modelDec = response.data.list[numericValue].dec;
        resultRecord.OPCUAConnectType = response.data.list[numericValue].OPCUAConnectType;
        resultRecord.OPCUAAuthModes = response.data.list[numericValue].OPCUAAuthModes;
        state.dataSource.push(resultRecord);
        resultRecord = {};
      }
    }
  }).catch(function () {
    state.messageShowLoad = false;
    message.error(state.$t("loginPage.serverError"), 3);
  });
}
function deleteRecord(fieldValue) {
  var uuidRecord: Record<string, DynamicValue> = {
      uuid: fieldValue
    };
  opcuaApi.opcuaModelDel(uuidRecord).then(function (response) {
    isSuccessCode(response.data.code) ? (state.dataSource = state.dataSource.filter(function (entryItem?: DynamicValue) {
      return entryItem.key !== fieldValue;
    }), state.selectedRows = state.selectedRows.filter(function (entryItem) {
      return entryItem.key !== fieldValue;
    })) : response.data.code == 2004 && message.error(state.$t("dataModel.modelBand"));
  });
}
function opcuaAdd() {
  state.$router.push("/DeviceModel/OpcuaAdd");
}
const state: Record<string, DynamicValue> = { get $route() { return __route; }, get $router() { return __router; }, get $store() { return __vuex.store; }, get $refs() { return refs; }, get $t() { return __t; }, get $te() { return __te; }, get $tc() { return __t; }, get $i18n() { return __i18nProxy; }, get $EventBus() { return eventBus; }, get $emit() { return __emitDecl; }, get $form() { return { createForm: () => createLegacyForm() }; }, 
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
  opcuaAdd: opcuaAdd
};
const refsList: Record<string, DynamicValue> = {};
const refs = new Proxy({}, { get(_target, key) {if (typeof key !== "string") return undefined;const holder = refsList[key];return holder ? holder.value : undefined;}, set(_target, key, value) {if (typeof key === "string" && refsList[key]) {refsList[key].value = value;return true;}return false;} });
  const __i18nProxy: DynamicValue = { get locale() { return __locale.value; }, set locale(v: DynamicValue) { __locale.value = v; }, t: (...args: DynamicValue[]) => (__t as DynamicValue)(...args) };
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
    customRender: "no",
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
  width: "20%",
  scopedSlots: {
    customRender: "modelDec",
    title: "dataModel.modelDec"
  },
  dataIndex: "modelDec"
}, {
  width: "10%",
  slotName: "dataModel.opcuaModel.connection",
  scopedSlots: {
    customRender: "OPCUAConnectType",
    title: "dataModel.opcuaModel.connection"
  },
  dataIndex: "OPCUAConnectType"
}, {
  width: "20%",
  slotName: "dataModel.opcuaModel.Authentication",
  scopedSlots: {
    customRender: "OPCUAAuthModes",
    title: "dataModel.opcuaModel.Authentication"
  },
  dataIndex: "OPCUAAuthModes"
}, {
  slotName: "dataModel.modelTableOpt",
  scopedSlots: {
    customRender: "action",
    title: "dataModel.modelTableOpt"
  }
}];
dataSource.value = [];
selectedRows.value = [];
onMounted(function () {

});
onActivated(function () {
  state._hasBeenActivated && (state.dataSource = [], state.getModelList());
  state._hasBeenActivated = true;
});
(() => {
  state.dataSource = [];
  state.getModelList();
})();
defineExpose(state);</script>
<style src="@/styles/views/protocol/OpcuaModel.css"></style>
