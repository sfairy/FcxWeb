<template>

<a-card class="view-iec61850-detail">
  <a-spin wrapper-class-name="u-padding-1px" :spinning="messageShowLoad" tip="Loading...">
    <a-form ref="__form_ref_form" :model="form.model"  @submit="onSubmit">
      <a-alert class="u-margin-bottom-24px" type="error" :closable="true" :message="error" showIcon="" v-show="error">
      </a-alert>
      <a-form-item :name="'name'" :rules="[{required:true,message:$t('dataModel.modelName'),whitespace:true}]" :label="$t('dataModel.modelName')" :labelCol="{span:7}" :wrapperCol="{span:10}">
        <a-input v-model:value="form.model['name']" autocomplete="autocomplete" >
        </a-input>
      </a-form-item>
      <a-form-item :name="'dec'" :rules="[{required:true,message:$t('dataModel.modelDec'),whitespace:true}]" :label="$t('dataModel.modelDec')" :labelCol="{span:7}" :wrapperCol="{span:10}">
        <a-textarea v-model:value="form.model['dec']" autocomplete="autocomplete" >
        </a-textarea>
      </a-form-item>
      <a-form-item :name="'configurationModel'" :rules="[{required:false,message:$t('device.deviceConfigurationModelName')}]" :label="$t('device.deviceConfigurationModelName')" :labelCol="{span:7}" :wrapperCol="{span:10}">
        <a-select v-model:value="form.model['configurationModel']"  @select="GetDisplayPage">
          <template :key="index" v-for="(item, index) in configurationModel">
            <a-select-option :value="item.uuid" >
              {{ item.name }}</a-select-option>
            </template>
          </a-select>
        </a-form-item>
        <a-form-item :name="'configurationPageUUID'" :rules="[{required:false,message:$t('device.deviceConfigurationPageName')}]" :label="$t('device.deviceConfigurationPageName')" :labelCol="{span:7}" :wrapperCol="{span:10}">
          <a-select v-model:value="form.model['configurationPageUUID']" >
            <template :key="index" v-for="(item, index) in displayPageList">
              <a-select-option :value="item.value" >
                {{ item.label }}</a-select-option>
              </template>
            </a-select>
          </a-form-item>
          <a-form-item class="u-margin-top-24px" :wrapperCol="{span:10,offset:7}">
            <a-button type="primary" htmlType="submit">
              {{ $t('dataModel.add') }}</a-button>
              <a-button class="u-margin-left-8px" @click="onBlackCLK()">
                {{ $t('dataModel.back') }}</a-button>
              </a-form-item>
            </a-form>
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
import * as snmpApi from "@/api/services/SnmpApi";
import * as iec61850Api from "@/api/services/Iec61850Api";
import * as displayModelApi from "@/api/services/DisplayModelApi";
import type { DynamicValue } from "@/types/dynamic";
import { isSuccessCode } from "@/utils/response";
defineOptions({ name: "OPCUAModelDetail" });
const __emitDecl = defineEmits([]);
function __getPath(obj: DynamicValue, pathValue: string): DynamicValue {const parts = pathValue.split(".");let cur = obj;for (const part of parts) {if (cur == null) return undefined;cur = cur[part];}return cur;}
const __route = useRoute();
const __router = useRouter();
const { t: __t, te: __te, locale: __locale } = __useI18nLocale();
const __vuex = createPiniaCompat();
const __form_ref_form = ref(null);
const form = createLegacyForm({ formRef: __form_ref_form }) as unknown as Record<string, DynamicValue>;
const error = ref(undefined);
const COMList = ref(undefined);
const CertificatePrivateKey = ref(undefined);
const CertificatePath = ref(undefined);
const OPCUAConnectType = ref(undefined);
const SecurityModes = ref(undefined);
const SecurityPolicy = ref(undefined);
const Authentication = ref(undefined);
const configurationModel = ref(undefined);
const displayPageList = ref(undefined);
const messageShowLoad = ref(undefined);
const desc = computed(function () {
  return state.$t("pageDesc");
});
function getConfigurationModel() {
  state.configurationModel = [];
  displayModelApi.displayModelList({
    DisplayType: 1
  }).then(function (response?: DynamicValue) {
    var resultRecord: DynamicValue = {};
    if (null != response.data.list) {
      for (var numericValue = 0; numericValue < response.data.list.length; numericValue++) {
        resultRecord.name = response.data.list[numericValue].name;
        resultRecord.description = response.data.list[numericValue].description;
        resultRecord.uuid = response.data.list[numericValue].displayUid;
        state.configurationModel.push(resultRecord);
        resultRecord = {};
      }
    }
  });
}
function GetDisplayPage(itemValue) {
  var muidRecord: Record<string, DynamicValue> = {
      muid: itemValue
    };
  displayModelApi.getDisplayModelLayerData(muidRecord).then(function (response) {
    if (state.displayPageList = [], isSuccessCode(response.data.code)) {
      var layerValue = response.data.layer;
      if (!Array.isArray(layerValue)) layerValue = [];
      if (layerValue.length > 0) for (var numericValue = 0; numericValue < layerValue.length; numericValue++) {
        var resultRecord = {};
        resultRecord.label = layerValue[numericValue].PageName;
        resultRecord.value = layerValue[numericValue].PageId;
        resultRecord.pageType = layerValue[numericValue].PageType;
        resultRecord.pageModelUuid = layerValue[numericValue].modelId;
        state.displayPageList.push(resultRecord);
      }
    }
  });
}
function getSingleModelDetail() {
    var uuidRecord: Record<string, DynamicValue> = {
      uuid: state.$route.params.uid
    };
  state.messageShowLoad = true;
  snmpApi.snmpmodelget(uuidRecord).then(function (response) {
    if (!response || !response.data || !isSuccessCode(response.data.code) || !response.data.data) {
      state.messageShowLoad = false;
      state.isCharge = false;
      message.error(state.$t("loginPage.serverError"), 3);
      return;
    }
    state.GetDisplayPage(response.data.data.configUid);
    state.messageShowLoad = false;
    state.modbusConnectType = response.data.data.modbusConnectType;
    state.form.setFieldsValue({
      name: response.data.data.name,
      dec: response.data.data.dec,
      configurationModel: response.data.data.configUid,
      configurationPageUUID: response.data.data.PageUUID
    });
  });
}
function onSubmit(event) {
  event.preventDefault();
  state.form.validateFields(function (fieldValue) {
    if (!fieldValue) {
      state.messageShowLoad = true;
      var uuidRecord = {
        uuid: state.$route.params.uid,
        data: {
          name: state.form.getFieldValue("name"),
          dec: state.form.getFieldValue("dec"),
          configUid: state.form.getFieldValue("configurationModel"),
          PageUUID: state.form.getFieldValue("configurationPageUUID"),
          type: 350
        }
      };
      iec61850Api.iec61850ModelEdit(uuidRecord).then(function (response) {
        state.messageShowLoad = false;
        isSuccessCode(response.data.code) ? message.success(state.$t("dataModel.editSuccess"), 3) : message.error(state.$t("dataModel.editFailed"), 3);
      }).catch(function () {
        state.messageShowLoad = false;
        message.error(state.$t("loginPage.serverError"), 3);
      });
    }
  });
}
function onBlackCLK() {
  state.$router.push("/DeviceModel/IEC61850Model");
}
function handleSelectChange(fieldValue) {
  state.modbusConnectType = fieldValue;
}
function handleConnectionSelectChange(entryValue) {
  state.OPCUAConnectType = entryValue;
}
function handleSecurityModesChange(dataValue) {
  state.SecurityModes = dataValue;
}
function handleSecurityPolicyChange(optionValue) {
  state.SecurityPolicy = optionValue;
}
function handleAuthenticationChange(inputValue) {
  state.Authentication = inputValue;
}
const state: Record<string, DynamicValue> = { get $route() { return __route; }, get $router() { return __router; }, get $store() { return __vuex.store; }, get $refs() { return refs; }, get $t() { return __t; }, get $te() { return __te; }, get $tc() { return __t; }, get $i18n() { return __i18nProxy; }, get $EventBus() { return eventBus; }, get $emit() { return __emitDecl; }, get $form() { return { createForm: () => createLegacyForm() }; }, 
  get error() {return error.value;},
  set error(v: DynamicValue) {error.value = v;},
  get COMList() {return COMList.value;},
  set COMList(v: DynamicValue) {COMList.value = v;},
  get CertificatePrivateKey() {return CertificatePrivateKey.value;},
  set CertificatePrivateKey(v: DynamicValue) {CertificatePrivateKey.value = v;},
  get CertificatePath() {return CertificatePath.value;},
  set CertificatePath(v: DynamicValue) {CertificatePath.value = v;},
  get OPCUAConnectType() {return OPCUAConnectType.value;},
  set OPCUAConnectType(v: DynamicValue) {OPCUAConnectType.value = v;},
  get SecurityModes() {return SecurityModes.value;},
  set SecurityModes(v: DynamicValue) {SecurityModes.value = v;},
  get SecurityPolicy() {return SecurityPolicy.value;},
  set SecurityPolicy(v: DynamicValue) {SecurityPolicy.value = v;},
  get Authentication() {return Authentication.value;},
  set Authentication(v: DynamicValue) {Authentication.value = v;},
  get configurationModel() {return configurationModel.value;},
  set configurationModel(v: DynamicValue) {configurationModel.value = v;},
  get displayPageList() {return displayPageList.value;},
  set displayPageList(v: DynamicValue) {displayPageList.value = v;},
  get messageShowLoad() {return messageShowLoad.value;},
  set messageShowLoad(v: DynamicValue) {messageShowLoad.value = v;},
  get form() {return form;},
  get desc() {return desc.value;},
  getConfigurationModel: getConfigurationModel,
  GetDisplayPage: GetDisplayPage,
  getSingleModelDetail: getSingleModelDetail,
  onSubmit: onSubmit,
  onBlackCLK: onBlackCLK,
  handleSelectChange: handleSelectChange,
  handleConnectionSelectChange: handleConnectionSelectChange,
  handleSecurityModesChange: handleSecurityModesChange,
  handleSecurityPolicyChange: handleSecurityPolicyChange,
  handleAuthenticationChange: handleAuthenticationChange
};
const refsList: Record<string, DynamicValue> = {};
const refs = new Proxy({}, { get(_target, key) {if (typeof key !== "string") return undefined;const holder = refsList[key];return holder ? holder.value : undefined;}, set(_target, key, value) {if (typeof key === "string" && refsList[key]) {refsList[key].value = value;return true;}return false;} });
  const __i18nProxy: DynamicValue = { get locale() { return __locale.value; }, set locale(v: DynamicValue) { __locale.value = v; }, t: (...args: DynamicValue[]) => (__t as DynamicValue)(...args) };
error.value = "";
COMList.value = [];
CertificatePrivateKey.value = "";
CertificatePath.value = "";
OPCUAConnectType.value = 1;
SecurityModes.value = 1;
SecurityPolicy.value = 1;
Authentication.value = 1;
configurationModel.value = [];
displayPageList.value = [];
messageShowLoad.value = false;
onMounted(function () {
  state.getConfigurationModel();
  state.getSingleModelDetail();
});
onActivated(function () {

});
defineExpose(state);</script>
<style src="@/styles/views/protocol/Iec61850Detail.css"></style>
