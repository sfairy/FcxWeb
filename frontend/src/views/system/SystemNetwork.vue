<template>

<a-spin style="padding: 1px" :spinning="messageShowLoad" tip="Loading...">
  <div class="page-header-index-wide">
    <a-card :style="{height:'100%'}" :bordered="false" :bodyStyle="{padding:'16px 0',height:'100%'}">
      <div class="account-settings-info-main" :class="{mobile:isMobile}">
        <div class="account-settings-info-left">
          <a-menu :class="['avatar-menu']" :style="{border:'0',width:isMobile?'560px':'auto'}" :mode="isMobile?'horizontal':'inline'" type="inner">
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
                        <a-table :columns="columns" :data-source="IPList" :pagination="false" :rowKey="function(value,index){return index;}" bordered="">
                          <template #headerCell="{ column }"><span>{{ column.title || $t(column.slotName) }}</span></template>
                            <template #IP="slotScope, slotData">
                              <a-input style="margin: -5px 0" v-model:value="slotData.IP">
                              </a-input>
                            </template>
                            <template #Mask="slotScope, slotData">
                              <div>
                                <a-input style="margin: -5px 0" v-model:value="slotData.Mask">
                                </a-input>
                              </div>
                            </template>
                            <template #operation="slotScope, slotData, slotPosition">
                              <div class="editable-row-operations">
                                <span>
                                  <a-popconfirm :title="$t('NetWork.SystemNetwork.SureDel')" v-auth:role="'delete'" @confirm="DelList(slotPosition)">
                                    <a>
                                      {{ $t('NetWork.SystemNetwork.Del') }}</a>
                                    </a-popconfirm>
                                  </span>
                                </div>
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
import { ref as __ref, computed as __computed, watch as __watch, provide as __provide, onMounted as __onMounted, onActivated as __onActivated, onBeforeUnmount as __onBeforeUnmount, onUnmounted as __onUnmounted, onUpdated as __onUpdated, onDeactivated as __onDeactivated, nextTick as __nextTick } from "vue";
import { useRoute as __useRoute, useRouter as __useRouter, onBeforeRouteLeave as __onBeforeRouteLeave } from "vue-router";
import { useI18nLocale as __useI18nLocale } from "@/composables/useI18nLocale";
import { createPiniaCompat as __createPiniaCompat } from "@/composables/usePiniaCompat";
import { message as __message, confirm as __confirm, notification as __notification } from "@/utils/feedback";
import { eventBus as __eventBus } from "@/utils/event-bus";
import { createLegacyForm as __createLegacyForm } from "@/composables/useForm";
import * as systemApi from "@/api/services/SystemApi";
import type { DynamicValue } from "@/types/dynamic";
const __emitDecl = defineEmits([]);
function __getPath(obj: DynamicValue, pathValue: string): DynamicValue {const parts = pathValue.split(".");let cur = obj;for (const part of parts) {if (cur == null) return undefined;cur = cur[part];}return cur;}
const __route = __useRoute();
const __router = __useRouter();
const { t: __t, te: __te, locale: __locale } = __useI18nLocale();
const __vuex = __createPiniaCompat();
const __form_ref_NetForm = __ref(null);
const NetForm = __createLegacyForm({ formRef: __form_ref_NetForm }) as unknown as Record<string, DynamicValue>;
const mode = __ref(undefined);
const columns = __ref(undefined);
const messageShowLoad = __ref(undefined);
const page = __ref(undefined);
const NetList = __ref(undefined);
const openKeys = __ref(undefined);
const isMobile = __ref(undefined);
const selectIndex = __ref(undefined);
const IPList = __ref(undefined);
function validateIP(fieldValueSecondary) {
  return /^(?:(?:25[0-5]|2[0-4][0-9]|[01]?[0-9][0-9]?)\.){3}(?:25[0-5]|2[0-4][0-9]|[01]?[0-9][0-9]?)$/.test(fieldValueSecondary);
}
function SaveNetwork() {
  var componentInstance = sfcVm;
  componentInstance.messageShowLoad = true;
  var flagValue = true;
  sfcVm.NetList[sfcVm.selectIndex].MacAddress = sfcVm.NetForm.getFieldValue("NetMAC");
  sfcVm.NetList[sfcVm.selectIndex].GateWay = sfcVm.NetForm.getFieldValue("GateWay");
  for (var numericValue = 0; numericValue < componentInstance.NetList.length; numericValue++) for (var numericValueSecondary = 0; numericValueSecondary < componentInstance.NetList[numericValue].IPv4.length; numericValueSecondary++) componentInstance.validateIP(componentInstance.NetList[numericValue].IPv4[numericValueSecondary].IP) && componentInstance.validateIP(componentInstance.NetList[numericValue].IPv4[numericValueSecondary].Mask) || (flagValue = false);
  if (!flagValue) return sfcVm.$error({
    title: componentInstance.$t("NetWork.SystemNetwork.IPError"),
    content: componentInstance.$t("NetWork.SystemNetwork.IPErrorContent")
  }), void (componentInstance.messageShowLoad = false);
  systemApi.saveSystemNetworkInfo(componentInstance.NetList).then(function (response?: DynamicValue) {
    response.data.code == 0 ? (__message.success(componentInstance.$t("NetWork.SystemNetwork.SaveSuccess")), __confirm({
      title: componentInstance.$t("NetWork.SystemNetwork.RebootTips"),
      content: componentInstance.$t("NetWork.SystemNetwork.RebootContent"),
      okText: componentInstance.$t("NetWork.SystemNetwork.Reboot"),
      cancelText: componentInstance.$t("NetWork.SystemNetwork.RebootCancel"),
      onOk: function () {
        componentInstance.RebootSystemFunc();
      },
      onCancel: function () {},
      class: "test"
    })) : -4 == response.data.code ? __message.error(componentInstance.$t("NetWork.SystemNetwork.SaveARMFailed")) : __message.error(componentInstance.$t("NetWork.SystemNetwork.SaveFailed"));
  }).catch(function (itemValue?: DynamicValue) {
    componentInstance.messageShowLoad = false;
    __message.error(componentInstance.$t("NetWork.SystemNetwork.SaveFailed"));
  }).finally(function () {
    componentInstance.messageShowLoad = false;
  });
}
function DelList(fieldValue) {
  sfcVm.IPList.splice(fieldValue, 1);
}
function handleAdd() {
  sfcVm.IPList.push({
    IP: "192.168.1.2",
    Mask: "255.255.255.0"
  });
}
function onOpenChange(entryValue, dataValue) {
  sfcVm.openKeys = entryValue;
  var value22Value = sfcVm.NetList[dataValue];
  sfcVm.selectIndex != dataValue && (sfcVm.NetList[sfcVm.selectIndex].MacAddress = sfcVm.NetForm.getFieldValue("NetMAC"), sfcVm.NetList[sfcVm.selectIndex].GateWay = sfcVm.NetForm.getFieldValue("GateWay"), sfcVm.NetList[sfcVm.selectIndex].IPv4 = sfcVm.IPList);
  sfcVm.IPList = sfcVm.NetList[dataValue].IPv4;
  sfcVm.NetForm.setFieldsValue({
    NetName: value22Value.Name,
    NetMAC: value22Value.MacAddress,
    GateWay: value22Value.GateWay
  });
  sfcVm.selectIndex = dataValue;
}
function GetSystemNetwork() {
  var componentInstanceSecondary = sfcVm;
  componentInstanceSecondary.messageShowLoad = true;
  componentInstanceSecondary.NetList = [];
  systemApi.getSystemNetworkInfo().then(function (responseSecondary?: DynamicValue) {
    if (responseSecondary.data.code == 0) {
      for (var numericValueTertiary = 0; numericValueTertiary < responseSecondary.data.list.length; numericValueTertiary++) {
        var numericValue3Value = responseSecondary.data.list[numericValueTertiary];
        null == numericValue3Value.IPv4 && (numericValue3Value.IPv4 = []);
        null == numericValue3Value.IPv6 && (numericValue3Value.IPv6 = []);
        componentInstanceSecondary.NetList.push(numericValue3Value);
      }
      componentInstanceSecondary.onOpenChange(componentInstanceSecondary.NetList[0].Name, 0);
      __message.success(componentInstanceSecondary.$t("NetWork.SystemNetwork.GetSuccess"));
    } else __message.error(componentInstanceSecondary.$t("NetWork.SystemNetwork.GetFailed"));
  }).catch(function (optionValue?: DynamicValue) {
    componentInstanceSecondary.messageShowLoad = false;
    __message.error(componentInstanceSecondary.$t("NetWork.SystemNetwork.GetFailed"));
  }).finally(function () {
    componentInstanceSecondary.messageShowLoad = false;
  });
}
function RebootSystemFunc() {
  var componentInstanceTertiary = sfcVm;
  componentInstanceTertiary.messageShowLoad = true;
  systemApi.rebootSystem().then(function (responseTertiary?: DynamicValue) {
    responseTertiary.data.code == 0 || -5 == responseTertiary.data.code ? __message.success(componentInstanceTertiary.$t("NetWork.SystemNetwork.RebootSuccess")) : __message.error(componentInstanceTertiary.$t("NetWork.SystemNetwork.RebootFailed"));
  }).catch(function (resultValue?: DynamicValue) {
    componentInstanceTertiary.messageShowLoad = false;
    __message.error(componentInstanceTertiary.$t("NetWork.SystemNetwork.GetFailed"));
  }).finally(function () {
    componentInstanceTertiary.messageShowLoad = false;
  });
}
const __state: Record<string, DynamicValue> = {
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
__onMounted(function () {
  sfcVm.GetSystemNetwork();
});
defineExpose(sfcVm);</script>
<style src="@/styles/views/system/SystemNetwork.css"></style>
