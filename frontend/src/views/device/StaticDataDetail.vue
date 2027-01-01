<template>

<a-card :body-style="{padding:'24px 32px'}" :bordered="false">
  <a-form ref="__form_ref_form" :model="form.model"  @submit="onSubmit">
    <a-alert style="margin-bottom: 24px" type="error" :closable="true" :message="error" showIcon="" v-show="error">
    </a-alert>
    <a-form-item :name="'name'" :rules="[{required:true,validator:isValidateTxtNonSpec,message:$t('device.deviceNameVal'),whitespace:true}]" :label="$t('dataModel.static.DataName')" :labelCol="{span:7}" :wrapperCol="{span:10}">
      <a-input v-model:value="form.model['name']" autocomplete="autocomplete" >
      </a-input>
    </a-form-item>
    <a-form-item :name="'DataType'" :rules="[{required:true,message:$t('dataModel.static.DataType'),whitespace:true}]" :label="$t('dataModel.static.DataType')" :labelCol="{span:7}" :wrapperCol="{span:10}">
      <a-select v-model:value="form.model['DataType']" autocomplete="autocomplete" >
        <template :key="item.value" v-for="item in DataTypeList">
          <a-select-option :value="item.value.toString()" >
            {{ $t(item.name) }}</a-select-option>
          </template>
        </a-select>
      </a-form-item>
      <a-form-item :name="'DataDeviceType'" :rules="[{required:true,message:$t('dataModel.static.DataDeviceType'),whitespace:true}]" :labelCol="{span:7}" :wrapperCol="{span:10}">
        <template #label><span >
          {{ $t('dataModel.static.DataDeviceType') }}
          <a-tooltip :title="$t('dataModel.static.DataDevicePublicTips')">
            <AppIcon name="question-circle-o">
            </AppIcon>
          </a-tooltip>
        </span></template>
        <a-select v-model:value="form.model['DataDeviceType']" autocomplete="autocomplete" >
          <template :key="index" v-for="(item, index) in supportDeviceList">
            <a-select-option :value="item.type.toString()" >
              {{ $t(item.name) }}</a-select-option>
            </template>
          </a-select>
        </a-form-item>
        <a-form-item :name="'DataDefaultValue'" :rules="[{required:true,message:$t('dataModel.static.DataDefaultValue'),whitespace:true,initialValue:162}]" :label="$t('dataModel.static.DataDefaultValue')" :labelCol="{span:7}" :wrapperCol="{span:10}">
          <a-input v-model:value="form.model['DataDefaultValue']" autocomplete="autocomplete" >
          </a-input>
        </a-form-item>
        <a-form-item :name="'DataUnit'" :rules="[{required:true,message:$t('dataModel.static.DataUnit'),whitespace:true}]" :label="$t('dataModel.static.DataUnit')" :labelCol="{span:7}" :wrapperCol="{span:10}">
          <a-input v-model:value="form.model['DataUnit']" autocomplete="autocomplete" >
          </a-input>
        </a-form-item>
        <a-form-item :name="'description'" :rules="[{required:true,message:$t('dataModel.static.DataDec')}]" :label="$t('dataModel.static.DataDec')" :labelCol="{span:7}" :wrapperCol="{span:10}">
          <Mtextarea v-model="form.model['description']" rows="4" :showWordLimit="true" :maxLength="100" :autoSize="false"  >
          </Mtextarea>
        </a-form-item>
        <a-form-item style="margin-top: 24px" :wrapperCol="{span:10,offset:7}">
          <a-button type="primary" htmlType="submit">
            {{ $t('dataModel.add') }}</a-button>
            <a-button style="margin-left: 8px" @click="onBlackCLK()">
              {{ $t('dataModel.back') }}</a-button>
            </a-form-item>
          </a-form>
        </a-card>

</template>

<script setup lang="ts">
import { ref as __ref, computed as __computed, watch as __watch, provide as __provide, onMounted as __onMounted, onActivated as __onActivated, onBeforeUnmount as __onBeforeUnmount, onUnmounted as __onUnmounted, onUpdated as __onUpdated, onDeactivated as __onDeactivated, nextTick as __nextTick } from "vue";
import { useRoute as __useRoute, useRouter as __useRouter, onBeforeRouteLeave as __onBeforeRouteLeave } from "vue-router";
import { useI18nLocale as __useI18nLocale } from "@/composables/useI18nLocale";
import { createVuexCompatible as __createVuexCompatible } from "@/stores/vuex-compat";
import { message as __message, confirm as __confirm, notification as __notification } from "@/utils/feedback";
import { eventBus as __eventBus } from "@/utils/event-bus";
import { createLegacyForm as __createLegacyForm } from "@/composables/useForm";
import * as monitorApi from "@/api/services/MonitorApi";
import TextareaWithCountComponent from "@/components/common/TextareaWithCount.vue";
import * as staticDataApi from "@/api/services/StaticDataApi";
import type { DynamicValue } from "@/types/dynamic";
defineOptions({ name: "StaticModelDetail" });
const __emitDecl = defineEmits([]);
function __getPath(obj: DynamicValue, pathValue: string): DynamicValue {const parts = pathValue.split(".");let cur = obj;for (const part of parts) {if (cur == null) return undefined;cur = cur[part];}return cur;}
const Mtextarea = TextareaWithCountComponent;
const __route = __useRoute();
const __router = __useRouter();
const { t: __t, te: __te, locale: __locale } = __useI18nLocale();
const __vuex = __createVuexCompatible();
const __form_ref_form = __ref(null);
const form = __createLegacyForm({ formRef: __form_ref_form }) as unknown as Record<string, DynamicValue>;
const error = __ref(undefined);
const version = __ref(undefined);
const textAreValue = __ref(undefined);
const supportDeviceList = __ref(undefined);
const securityLevel = __ref(undefined);
const DataTypeList = __ref(undefined);
const desc = __computed(function () {
  return __vm.$t("pageDesc");
});
function isSpec(itemValue) {
  return /[~!@#$%^&*<>|'-]/gi.test(itemValue);
}
function isValidateTxtNonSpec(currentValue, charAtValue, fieldValue) {
  if (null != charAtValue && "" !== charAtValue) {
    var charAtValueSecondary = charAtValue.charAt(0);
    __vm.isSpec(charAtValue) || -1 !== charAtValue.indexOf(" ") || !isNaN(parseFloat(charAtValueSecondary)) && isFinite(charAtValueSecondary) ? fieldValue(new Error(__vm.$t("status.noSpecialCharOrSpace"))) : fieldValue();
  } else fieldValue();
}
function getSupportDevice() {
  var componentInstance = __vm;
  monitorApi.supportDevice().then(function (response?: DynamicValue) {
    for (var numericValue = 0; numericValue < response.data.list.length; numericValue++) response.data.list[numericValue].type != 7 && response.data.list[numericValue].type != 6 && componentInstance.supportDeviceList.push(response.data.list[numericValue]);
    componentInstance.supportDeviceList.push({
      name: "dataModel.static.DataDevicePublic",
      type: "158"
    });
  });
}
function onSubmit(event) {
  var componentInstanceSecondary = __vm;
  event.preventDefault();
  __vm.form.validateFields(function (entryValue?: DynamicValue) {
    if (!entryValue) {
      componentInstanceSecondary.logging = true;
      var nameRecord: Record<string, DynamicValue> = {
        Name: componentInstanceSecondary.form.getFieldValue("name"),
        DataDeviceType: parseInt(componentInstanceSecondary.form.getFieldValue("DataDeviceType")),
        DataType: parseInt(componentInstanceSecondary.form.getFieldValue("DataType")),
        DataDefaultValue: componentInstanceSecondary.form.getFieldValue("DataDefaultValue"),
        DataUnit: componentInstanceSecondary.form.getFieldValue("DataUnit"),
        DataDescription: componentInstanceSecondary.form.getFieldValue("description")
      };
      staticDataApi.addStaticData(nameRecord).then(componentInstanceSecondary.addResponse);
    }
  });
}
function onBlackCLK() {
  __vm.$router.push("/DeviceModel/SystemData");
}
function addResponse(responseSecondary) {
  __vm.logging = false;
  responseSecondary.data.code == 0 ? (__message.success(__vm.$t("dataModel.modelAddSuccess"), 3), __vm.$router.push("/DeviceModel/SystemData")) : responseSecondary.data.code == 3001 ? __message.error(__vm.$t("dataModel.modelNameRepeat"), 3) : __message.error(__vm.$t("dataModel.modelAddFailed"), 3);
}
const __state: Record<string, DynamicValue> = {
  get error() {return error.value;},
  set error(v: DynamicValue) {error.value = v;},
  get version() {return version.value;},
  set version(v: DynamicValue) {version.value = v;},
  get textAreValue() {return textAreValue.value;},
  set textAreValue(v: DynamicValue) {textAreValue.value = v;},
  get supportDeviceList() {return supportDeviceList.value;},
  set supportDeviceList(v: DynamicValue) {supportDeviceList.value = v;},
  get securityLevel() {return securityLevel.value;},
  set securityLevel(v: DynamicValue) {securityLevel.value = v;},
  get DataTypeList() {return DataTypeList.value;},
  set DataTypeList(v: DynamicValue) {DataTypeList.value = v;},
  get form() {return form;},
  get desc() {return desc.value;},
  isSpec: isSpec,
  isValidateTxtNonSpec: isValidateTxtNonSpec,
  getSupportDevice: getSupportDevice,
  onSubmit: onSubmit,
  onBlackCLK: onBlackCLK,
  addResponse: addResponse
};
const __refsList: Record<string, DynamicValue> = {};
const __refs = new Proxy({}, { get(_target, key) {if (typeof key !== "string") return undefined;const holder = __refsList[key];return holder ? holder.value : undefined;}, set(_target, key, value) {if (typeof key === "string" && __refsList[key]) {__refsList[key].value = value;return true;}return false;} });
const __i18nProxy: DynamicValue = { get locale() {return __locale.value;}, set locale(v: DynamicValue) {__locale.value = v;}, t: (...args: DynamicValue[]) => (__t as DynamicValue)(...args) };
const __vm: DynamicValue = new Proxy(__state, {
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
error.value = "";
version.value = 1;
textAreValue.value = "";
supportDeviceList.value = [];
securityLevel.value = 1;
DataTypeList.value = [];
(form as unknown as {setInitialValues(v: Record<string, unknown>): void;}).setInitialValues({ "DataType": '1', "DataDeviceType": '158' });
__onMounted(function () {
  __vm.DataTypeList = [{
    name: __vm.$t("dataModel.static.DataTypeInt"),
    value: 1
  }, {
    name: __vm.$t("dataModel.static.DataTypeString"),
    value: 2
  }, {
    name: __vm.$t("dataModel.static.DataTypeDouble"),
    value: 3
  }, {
    name: __vm.$t("dataModel.static.DataTypeJson"),
    value: 4
  }];
  __vm.getSupportDevice();
});
defineExpose(__vm);</script>
<style src="@/styles/views/device/StaticDataDetail.css"></style>
