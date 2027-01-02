<template>

<a-spin wrapper-class-name="view-system-network u-padding-1px" :spinning="messageShowLoad" tip="Loading...">
  <div class="page-header-index-wide">
    <a-card class="u-height-100pct" :bordered="false" :bodyStyle="{padding:'16px 0',height:'100%'}">
      <div class="account-settings-info-main" :class="{mobile:isMobile}">
        <div class="account-settings-info-left">
          <a-menu :class="['avatar-menu', 'menu-borderless']" :style="{ '--avatar-menu-width': isMobile ? '560px' : 'auto' }" :mode="isMobile?'horizontal':'inline'" type="inner">
            <template :key="index" v-for="(item, index) in NetList">
              <a-menu-item :class="openKeys==item.Name?'ant-menu-item ant-menu-item-selected':''"  @click="onOpenChange(item.Name,index)">
                {{ item.Name }}</a-menu-item>
              </template>
            </a-menu>
          </div>
          <div class="account-settings-info-right">
            <div class="account-settings-info-view">
              <a-row :gutter="16" type="flex" justify="center">
                <a-col :order="isMobile?2:1" :md="24" :lg="16">
                  <a-form ref="__form_ref_NetForm" :model="NetForm.model"  layout="vertical">
                    <a-form-item :name="'NetName'" :rules="[{required:true}]" :label="$t('NetWork.SystemNetwork.NetName')">
                      <a-input v-model:value="NetForm.model['NetName']" disabled="" >
                      </a-input>
                    </a-form-item>
                    <a-form-item :name="'NetMAC'" :rules="[{required:true,message:$t('NetWork.SystemNetwork.NetMAC')}]" :label="$t('NetWork.SystemNetwork.NetMAC')">
                      <a-input v-model:value="NetForm.model['NetMAC']" :placeholder="$t('NetWork.SystemNetwork.NetMAC')" >
                      </a-input>
                    </a-form-item>
                    <a-form-item :name="'GateWay'" :rules="[{required:true,message:$t('NetWork.SystemNetwork.GateWay')}]" :label="$t('NetWork.SystemNetwork.GateWay')">
                      <a-input v-model:value="NetForm.model['GateWay']" :placeholder="$t('NetWork.SystemNetwork.GateWay')" >
                      </a-input>
                    </a-form-item>
                    <a-form-item :label="$t('NetWork.SystemNetwork.IP')">
                      <a-button class="editable-add-btn" v-auth:role="'add'" @click="handleAdd">
                        {{ $t('NetWork.SystemNetwork.Add') }}</a-button>
                        <a-table :columns="columns" :data-source="IPList" :pagination="false" :row-key="getIPRowKey" bordered="">
                          <template #headerCell="{ column }"><span>{{ column.title || $t(column.slotName) }}</span></template>
                            <template #bodyCell="{ column, record, index, text }">
          <template v-if="(column.scopedSlots && column.scopedSlots.customRender === &quot;IP&quot;) || column.key === &quot;IP&quot; || column.dataIndex === &quot;IP&quot; || column.slotName === &quot;IP&quot;">
                              <a-input class="u-margin-neg5px-0" v-model:value="record.IP">
                              </a-input>
                                      </template>
          <template v-if="(column.scopedSlots && column.scopedSlots.customRender === &quot;Mask&quot;) || column.key === &quot;Mask&quot; || column.dataIndex === &quot;Mask&quot; || column.slotName === &quot;Mask&quot;">
                              <div>
                                <a-input class="u-margin-neg5px-0" v-model:value="record.Mask">
                                </a-input>
                              </div>
                                      </template>
          <template v-if="(column.scopedSlots && column.scopedSlots.customRender === &quot;operation&quot;) || column.key === &quot;operation&quot; || column.dataIndex === &quot;operation&quot; || column.slotName === &quot;operation&quot;">
                              <div class="editable-row-operations">
                                <span>
                                  <a-popconfirm :title="$t('NetWork.SystemNetwork.SureDel')" @confirm="DelList(index)">
                                    <a v-auth:role="'delete'">
                                      {{ $t('NetWork.SystemNetwork.Del') }}</a>
                                    </a-popconfirm>
                                  </span>
                                </div>
                                        </template>
                            </template>
                            
                            
                            </a-table>
                          </a-form-item>
                          <a-form-item>
                            <a-button type="primary" v-auth:role="'edit'" @click="SaveNetwork">
                              {{ $t('NetWork.SystemNetwork.Save') }}</a-button>
                            </a-form-item>
                          </a-form>
                        </a-col>
                      </a-row>
                    </div>
                  </div>
                </div>
              </a-card>
            </div>
          </a-spin>

</template>

<script setup lang="ts">
import { ref, computed, watch, provide, onMounted, onActivated, onBeforeUnmount, onUnmounted, onUpdated, onDeactivated, nextTick } from "vue";
import { useRoute, useRouter, onBeforeRouteLeave } from "vue-router";
import { useI18nLocale as __useI18nLocale } from "@/composables/useI18nLocale";
import { createPiniaCompat } from "@/composables/usePiniaCompat";
import { message, confirm, notification } from "@/utils/feedback";
import { eventBus } from "@/utils/event-bus";
import { createLegacyForm } from "@/composables/useForm";
import * as systemApi from "@/api/services/SystemApi";
import type { DynamicValue } from "@/types/dynamic";
import { isSuccessCode } from "@/utils/response";
const __emitDecl = defineEmits([]);
function __getPath(obj: DynamicValue, pathValue: string): DynamicValue {const parts = pathValue.split(".");let cur = obj;for (const part of parts) {if (cur == null) return undefined;cur = cur[part];}return cur;}
const __route = useRoute();
const __router = useRouter();
const { t: __t, te: __te, locale: __locale } = __useI18nLocale();
const __vuex = createPiniaCompat();
const __form_ref_NetForm = ref(null);
const NetForm = createLegacyForm({ formRef: __form_ref_NetForm }) as unknown as Record<string, DynamicValue>;
const mode = ref(undefined);
const columns = ref(undefined);
const messageShowLoad = ref(undefined);
const page = ref(undefined);
const NetList = ref(undefined);
const openKeys = ref(undefined);
const isMobile = ref(undefined);
const selectIndex = ref(undefined);
const IPList = ref(undefined);
var ipRowKeySeq = 0;
function ensureIPRowKey(record) {
  if (record && typeof record === "object" && !record.__rowKey) {
    ipRowKeySeq += 1;
    // 不可枚举，避免随表单数据一起提交给后端
    Object.defineProperty(record, "__rowKey", { value: "ip-" + ipRowKeySeq, enumerable: false, configurable: true });
  }
  return record && record.__rowKey;
}
function getIPRowKey(record) {
  return ensureIPRowKey(record) || "";
}
function validateIP(fieldValue) {
  return /^(?:(?:25[0-5]|2[0-4][0-9]|[01]?[0-9][0-9]?)\.){3}(?:25[0-5]|2[0-4][0-9]|[01]?[0-9][0-9]?)$/.test(fieldValue);
}
function SaveNetwork() {
  state.messageShowLoad = true;
  var flagValue = true;
  state.NetList[state.selectIndex].MacAddress = state.NetForm.getFieldValue("NetMAC");
  state.NetList[state.selectIndex].GateWay = state.NetForm.getFieldValue("GateWay");
  for (var numericValue = 0; numericValue < state.NetList.length; numericValue++) for (var numericValue2 = 0; numericValue2 < state.NetList[numericValue].IPv4.length; numericValue2++) state.validateIP(state.NetList[numericValue].IPv4[numericValue2].IP) && state.validateIP(state.NetList[numericValue].IPv4[numericValue2].Mask) || (flagValue = false);
  if (!flagValue) return state.$error({
    title: state.$t("NetWork.SystemNetwork.IPError"),
    content: state.$t("NetWork.SystemNetwork.IPErrorContent")
  }), void (state.messageShowLoad = false);
  systemApi.saveSystemNetworkInfo(state.NetList).then(function (response?: DynamicValue) {
    isSuccessCode(response.data.code) ? (message.success(state.$t("NetWork.SystemNetwork.SaveSuccess")), confirm({
      title: state.$t("NetWork.SystemNetwork.RebootTips"),
      content: state.$t("NetWork.SystemNetwork.RebootContent"),
      okText: state.$t("NetWork.SystemNetwork.Reboot"),
      cancelText: state.$t("NetWork.SystemNetwork.RebootCancel"),
      onOk: function () {
        state.RebootSystemFunc();
      },
      onCancel: function () {},
      class: "test"
    })) : -4 == response.data.code ? message.error(state.$t("NetWork.SystemNetwork.SaveARMFailed")) : message.error(state.$t("NetWork.SystemNetwork.SaveFailed"));
  }).catch(function (itemValue?: DynamicValue) {
    state.messageShowLoad = false;
    message.error(state.$t("NetWork.SystemNetwork.SaveFailed"));
  }).finally(function () {
    state.messageShowLoad = false;
  });
}
function DelList(fieldValue) {
  state.IPList.splice(fieldValue, 1);
}
function handleAdd() {
  var newRow = {
    IP: "192.168.1.2",
    Mask: "255.255.255.0"
  };
  ensureIPRowKey(newRow);
  state.IPList.push(newRow);
}
function onOpenChange(entryValue, dataValue) {
  state.openKeys = entryValue;
  var value22Value = state.NetList[dataValue];
  state.selectIndex != dataValue && (state.NetList[state.selectIndex].MacAddress = state.NetForm.getFieldValue("NetMAC"), state.NetList[state.selectIndex].GateWay = state.NetForm.getFieldValue("GateWay"), state.NetList[state.selectIndex].IPv4 = state.IPList);
  state.IPList = state.NetList[dataValue].IPv4;
  state.NetForm.setFieldsValue({
    NetName: value22Value.Name,
    NetMAC: value22Value.MacAddress,
    GateWay: value22Value.GateWay
  });
  state.selectIndex = dataValue;
}
function GetSystemNetwork() {
  state.messageShowLoad = true;
  state.NetList = [];
  systemApi.getSystemNetworkInfo().then(function (response) {
    if (isSuccessCode(response.data.code)) {
      for (var numericValue = 0; numericValue < response.data.list.length; numericValue++) {
        var numericValue3Value = response.data.list[numericValue];
        null == numericValue3Value.IPv4 && (numericValue3Value.IPv4 = []);
        null == numericValue3Value.IPv6 && (numericValue3Value.IPv6 = []);
        for (var ipIndex = 0; ipIndex < numericValue3Value.IPv4.length; ipIndex++) ensureIPRowKey(numericValue3Value.IPv4[ipIndex]);
        state.NetList.push(numericValue3Value);
      }
      state.onOpenChange(state.NetList[0].Name, 0);
      message.success(state.$t("NetWork.SystemNetwork.GetSuccess"));
    } else message.error(state.$t("NetWork.SystemNetwork.GetFailed"));
  }).catch(function (optionValue?: DynamicValue) {
    state.messageShowLoad = false;
    message.error(state.$t("NetWork.SystemNetwork.GetFailed"));
  }).finally(function () {
    state.messageShowLoad = false;
  });
}
function RebootSystemFunc() {
  state.messageShowLoad = true;
  systemApi.rebootSystem().then(function (response) {
    isSuccessCode(response.data.code) || -5 == response.data.code ? message.success(state.$t("NetWork.SystemNetwork.RebootSuccess")) : message.error(state.$t("NetWork.SystemNetwork.RebootFailed"));
  }).catch(function (resultValue?: DynamicValue) {
    state.messageShowLoad = false;
    message.error(state.$t("NetWork.SystemNetwork.GetFailed"));
  }).finally(function () {
    state.messageShowLoad = false;
  });
}
const state: Record<string, DynamicValue> = { get $route() { return __route; }, get $router() { return __router; }, get $store() { return __vuex.store; }, get $refs() { return refs; }, get $t() { return __t; }, get $te() { return __te; }, get $tc() { return __t; }, get $i18n() { return __i18nProxy; }, get $EventBus() { return eventBus; }, get $emit() { return __emitDecl; }, get $form() { return { createForm: () => createLegacyForm() }; }, 
  get mode() {return mode.value;},
  set mode(v: DynamicValue) {mode.value = v;},
  get columns() {return columns.value;},
  set columns(v: DynamicValue) {columns.value = v;},
  get messageShowLoad() {return messageShowLoad.value;},
  set messageShowLoad(v: DynamicValue) {messageShowLoad.value = v;},
  get page() {return page.value;},
  set page(v: DynamicValue) {page.value = v;},
  get NetList() {return NetList.value;},
  set NetList(v: DynamicValue) {NetList.value = v;},
  get openKeys() {return openKeys.value;},
  set openKeys(v: DynamicValue) {openKeys.value = v;},
  get isMobile() {return isMobile.value;},
  set isMobile(v: DynamicValue) {isMobile.value = v;},
  get selectIndex() {return selectIndex.value;},
  set selectIndex(v: DynamicValue) {selectIndex.value = v;},
  get IPList() {return IPList.value;},
  set IPList(v: DynamicValue) {IPList.value = v;},
  get NetForm() {return NetForm;},
  validateIP: validateIP,
  SaveNetwork: SaveNetwork,
  DelList: DelList,
  handleAdd: handleAdd,
  onOpenChange: onOpenChange,
  GetSystemNetwork: GetSystemNetwork,
  RebootSystemFunc: RebootSystemFunc
};
const refsList: Record<string, DynamicValue> = {};
const refs = new Proxy({}, { get(_target, key) {if (typeof key !== "string") return undefined;const holder = refsList[key];return holder ? holder.value : undefined;}, set(_target, key, value) {if (typeof key === "string" && refsList[key]) {refsList[key].value = value;return true;}return false;} });
  const __i18nProxy: DynamicValue = { get locale() { return __locale.value; }, set locale(v: DynamicValue) { __locale.value = v; }, t: (...args: DynamicValue[]) => (__t as DynamicValue)(...args) };
mode.value = "inline";
columns.value = [{
  title: "IP",
  dataIndex: "IP",
  width: "25%",
  slotName: "NetWork.SystemNetwork.SureDel",
  scopedSlots: {
    customRender: "IP",
    title: "dataModel.modelTableIndex"
  }
}, {
  title: "Mask",
  dataIndex: "Mask",
  width: "25%",
  slotName: "NetWork.SystemNetwork.SureDel",
  scopedSlots: {
    customRender: "Mask",
    title: "dataModel.modelTableIndex"
  }
}, {
  title: "operation",
  dataIndex: "operation",
  slotName: "NetWork.SystemNetwork.SureDel",
  width: "25%",
  scopedSlots: {
    customRender: "operation",
    title: "dataModel.modelTableIndex"
  }
}];
messageShowLoad.value = false;
page.value = {};
NetList.value = [];
openKeys.value = "basic";
isMobile.value = false;
selectIndex.value = 0;
IPList.value = [];
onMounted(function () {
  state.GetSystemNetwork();
});
defineExpose(state);</script>
<style src="@/styles/views/system/SystemNetwork.css"></style>
