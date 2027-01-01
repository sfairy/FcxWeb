<template>

<a-card>
  <a-spin style="padding: 1px" :spinning="messageShowLoad" tip="Loading...">
    <a-form ref="__form_ref_form" :model="form.model"  @submit="onSubmit">
      <a-alert style="margin-bottom: 24px" type="error" :closable="true" :message="error" showIcon="" v-show="error">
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
          <a-form-item :labelCol="{span:7}" :wrapperCol="{span:10}">
            <template #label><span >
              {{ $t('dataModel.Mqtt.setContent') }}
              <a-tooltip :title="$t('dataModel.Mqtt.setContentSm')">
                <AppIcon name="question-circle-o">
                </AppIcon>
              </a-tooltip>
            </span></template>
            <template v-if="isCharge">
              <code-editor :editorValue="CodeContent" language="javascript" @input="changeTextarea">
              </code-editor>
            </template>
          </a-form-item>
          <a-form-item style="margin-top: 24px" :wrapperCol="{span:10,offset:7}">
            <a-button type="primary" htmlType="submit">
              {{ $t('dataModel.add') }}</a-button>
              <a-button style="margin-left: 8px" @click="onBlackCLK()">
                {{ $t('dataModel.back') }}</a-button>
              </a-form-item>
            </a-form>
          </a-spin>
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
import * as snmpApi from "@/api/services/SnmpApi";
import CommonEditorComponent from "@/components/common/CommonEditor.vue";
import * as mqttApi from "@/api/services/MqttApi";
import * as displayModelApi from "@/api/services/DisplayModelApi";
import type { DynamicValue } from "@/types/dynamic";
defineOptions({ name: "MqttModelDetail" });
const __emitDecl = defineEmits([]);
function __getPath(obj: DynamicValue, pathValue: string): DynamicValue {const parts = pathValue.split(".");let cur = obj;for (const part of parts) {if (cur == null) return undefined;cur = cur[part];}return cur;}
const codeEditor = CommonEditorComponent;
const __route = __useRoute();
const __router = __useRouter();
const { t: __t, te: __te, locale: __locale } = __useI18nLocale();
const __vuex = __createVuexCompatible();
const __form_ref_form = __ref(null);
const form = __createLegacyForm({ formRef: __form_ref_form }) as unknown as Record<string, DynamicValue>;
const error = __ref(undefined);
const COMList = __ref(undefined);
const isCharge = __ref(undefined);
const CodeContent = __ref(undefined);
const CertificatePrivateKey = __ref(undefined);
const CertificatePath = __ref(undefined);
const OPCUAConnectType = __ref(undefined);
const SecurityModes = __ref(undefined);
const SecurityPolicy = __ref(undefined);
const Authentication = __ref(undefined);
const configurationModel = __ref(undefined);
const displayPageList = __ref(undefined);
const messageShowLoad = __ref(undefined);
const desc = __computed(function () {
  return __vm.$t("pageDesc");
});
function changeTextarea(itemValue) {
  __vm.CodeContent = itemValue;
}
function getConfigurationModel() {
  __vm.configurationModel = [];
  var componentInstance = __vm;
  displayModelApi.displayModelList({
    DisplayType: 1
  }).then(function (response?: DynamicValue) {
    var resultRecord: DynamicValue = {};
    if (null != response.data.list) {
      for (var numericValue = 0; numericValue < response.data.list.length; numericValue++) {
        resultRecord.name = response.data.list[numericValue].name;
        resultRecord.description = response.data.list[numericValue].description;
        resultRecord.uuid = response.data.list[numericValue].displayUid;
        componentInstance.configurationModel.push(resultRecord);
        resultRecord = {};
      }
    }
  });
}
function GetDisplayPage(currentValue) {
  var muidRecord: Record<string, DynamicValue> = {
      muid: currentValue
    },
    componentInstanceSecondary = __vm;
  displayModelApi.getDisplayModelLayerData(muidRecord).then(function (responseSecondary?: DynamicValue) {
    if (componentInstanceSecondary.displayPageList = [], responseSecondary.data.code == 0) {
      var layerValue = responseSecondary.data.layer;
      if (!Array.isArray(layerValue)) layerValue = [];
      if (layerValue.length > 0) for (var numericValueSecondary = 0; numericValueSecondary < layerValue.length; numericValueSecondary++) {
        var resultRecordSecondary: DynamicValue = {};
        resultRecordSecondary.label = layerValue[numericValueSecondary].PageName;
        resultRecordSecondary.value = layerValue[numericValueSecondary].PageId;
        resultRecordSecondary.pageType = layerValue[numericValueSecondary].PageType;
        resultRecordSecondary.pageModelUuid = layerValue[numericValueSecondary].modelId;
        componentInstanceSecondary.displayPageList.push(resultRecordSecondary);
      }
    }
  });
}
function getSingleModelDetail() {
  var componentInstanceTertiary = __vm,
    uuidRecord: Record<string, DynamicValue> = {
      uuid: __vm.$route.params.uid
    };
  __vm.messageShowLoad = true;
  snmpApi.snmpmodelget(uuidRecord).then(function (responseTertiary?: DynamicValue) {
    componentInstanceTertiary.GetDisplayPage(responseTertiary.data.data.configUid);
    componentInstanceTertiary.messageShowLoad = false;
    componentInstanceTertiary.isCharge = false;
    componentInstanceTertiary.CodeContent = responseTertiary.data.data.MqttSetDataFormat;
    setTimeout(function () {
      componentInstanceTertiary.isCharge = true;
      componentInstanceTertiary.form.setFieldsValue({
        name: responseTertiary.data.data.name,
        dec: responseTertiary.data.data.dec,
        configurationModel: responseTertiary.data.data.configUid,
        configurationPageUUID: responseTertiary.data.data.PageUUID
      });
    }, 200);
  });
}
function onSubmit(event) {
  var componentInstanceQuaternary = __vm;
  event.preventDefault();
  var componentInstanceQuinary = __vm;
  __vm.form.validateFields(function (fieldValue?: DynamicValue) {
    if (!fieldValue) {
      if (componentInstanceQuaternary.CodeContent.length == 0) return void __message.error(componentInstanceQuinary.$t("dataModel.Mqtt.setContentLength"), 3);
      componentInstanceQuaternary.messageShowLoad = true;
      var uuidRecordSecondary: Record<string, DynamicValue> = {
        uuid: componentInstanceQuaternary.$route.params.uid,
        data: {
          name: componentInstanceQuaternary.form.getFieldValue("name"),
          dec: componentInstanceQuaternary.form.getFieldValue("dec"),
          configUid: componentInstanceQuaternary.form.getFieldValue("configurationModel"),
          PageUUID: componentInstanceQuaternary.form.getFieldValue("configurationPageUUID"),
          MqttSetDataFormat: componentInstanceQuaternary.CodeContent,
          type: 20
        }
      };
      mqttApi.mqttModelEdit(uuidRecordSecondary).then(function (responseQuaternary?: DynamicValue) {
        componentInstanceQuinary.messageShowLoad = false;
        responseQuaternary.data.code == 200 ? __message.success(componentInstanceQuinary.$t("dataModel.editSuccess"), 3) : __message.error(componentInstanceQuinary.$t("dataModel.editFailed"), 3);
      }).catch(function () {
        componentInstanceQuinary.messageShowLoad = false;
        __message.error(componentInstanceQuinary.$t("loginPage.serverError"), 3);
      });
    }
  });
}
function onBlackCLK() {
  __vm.$router.push("/DeviceModel/MqttModel");
}
const __state: Record<string, DynamicValue> = {
  get error() {return error.value;},
  set error(v: DynamicValue) {error.value = v;},
  get COMList() {return COMList.value;},
  set COMList(v: DynamicValue) {COMList.value = v;},
  get isCharge() {return isCharge.value;},
  set isCharge(v: DynamicValue) {isCharge.value = v;},
  get CodeContent() {return CodeContent.value;},
  set CodeContent(v: DynamicValue) {CodeContent.value = v;},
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
  changeTextarea: changeTextarea,
  getConfigurationModel: getConfigurationModel,
  GetDisplayPage: GetDisplayPage,
  getSingleModelDetail: getSingleModelDetail,
  onSubmit: onSubmit,
  onBlackCLK: onBlackCLK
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
COMList.value = [];
isCharge.value = true;
CodeContent.value = "{\n\t\"rrr\": \"{{.Identifier}}\",\n\t\"SetValue\": {{.SetValue}},\n\t\"ID\":\"{{.ClientID}}\"\n}";
CertificatePrivateKey.value = "";
CertificatePath.value = "";
OPCUAConnectType.value = 1;
SecurityModes.value = 1;
SecurityPolicy.value = 1;
Authentication.value = 1;
configurationModel.value = [];
displayPageList.value = [];
messageShowLoad.value = false;
__onMounted(function () {
  __vm.getConfigurationModel();
  __vm.getSingleModelDetail();
});
__onActivated(function () {

});
defineExpose(__vm);</script>
<style src="@/styles/views/protocol/MqttDetail.css"></style>
