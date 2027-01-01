<template>

<a-card class="view-opcua-detail">
  <a-spin class="u-padding-1px" :spinning="messageShowLoad" tip="Loading...">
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
          <a-form-item :name="'gatherNumber'" :rules="[{required:true,message:$t('dataModel.gatherNumber'),whitespace:true}]" :label="$t('dataModel.gatherNumber')" :labelCol="{span:7}" :wrapperCol="{span:10}">
            <a-input v-model:value="form.model['gatherNumber']" autocomplete="autocomplete" >
            </a-input>
          </a-form-item>
          <a-form-item :name="'opcuaConnectType'" :rules="[{required:true,message:$t('dataModel.opcuaModel.connection'),whitespace:true}]" :label="$t('dataModel.opcuaModel.connection')" :labelCol="{span:7}" :wrapperCol="{span:10}">
            <a-select v-model:value="form.model['opcuaConnectType']" autocomplete="autocomplete"  @change="handleConnectionSelectChange">
              <a-select-option value="1">
                {{ $t('dataModel.opcuaModel.connectionTcp') }}</a-select-option>
                <a-select-option value="2">
                  {{ $t('dataModel.opcuaModel.connectionHttps') }}</a-select-option>
                </a-select>
              </a-form-item>
              <a-form-item :name="'SecurityPolicy'" :rules="[{required:true,message:$t('dataModel.opcuaModel.SecurityPolicy'),whitespace:true}]" :label="$t('dataModel.opcuaModel.SecurityPolicy')" :labelCol="{span:7}" :wrapperCol="{span:10}">
                <a-select v-model:value="form.model['SecurityPolicy']" autocomplete="autocomplete"  @change="handleSecurityPolicyChange">
                  <a-select-option value="1">
                    {{ $t('dataModel.opcuaModel.SecurityPolicyNone') }}</a-select-option>
                    <a-select-option value="2">
                      {{ $t('dataModel.opcuaModel.SecurityPolicyBasic128Rsa15') }}</a-select-option>
                      <a-select-option value="3">
                        {{ $t('dataModel.opcuaModel.SecurityPolicyBasic256') }}</a-select-option>
                        <a-select-option value="4">
                          {{ $t('dataModel.opcuaModel.SecurityPolicyBasic256Sha256') }}
                        </a-select-option>
                        <a-select-option value="5">
                          {{ $t('dataModel.opcuaModel.SecurityPolicyAes128Sha256Rsa0aep') }}
                        </a-select-option>
                        <a-select-option value="6">
                          {{ $t('dataModel.opcuaModel.SecurityPolicyAes256Sha256RsaPss') }}
                        </a-select-option>
                      </a-select>
                    </a-form-item>
                    <a-form-item :name="'SecurityModes'" :rules="[{required:true,message:$t('dataModel.opcuaModel.SecurityModes'),whitespace:true}]" :label="$t('dataModel.opcuaModel.SecurityModes')" :labelCol="{span:7}" :wrapperCol="{span:10}">
                      <a-select v-model:value="form.model['SecurityModes']" autocomplete="autocomplete"  @change="handleSecurityModesChange">
                        <a-select-option value="1">
                          {{ $t('dataModel.opcuaModel.SecurityModesNone') }}</a-select-option>
                          <a-select-option value="2">
                            {{ $t('dataModel.opcuaModel.SecurityModesSign') }}</a-select-option>
                            <a-select-option value="3">
                              {{ $t('dataModel.opcuaModel.SecurityModesSignAndEncrypt') }}</a-select-option>
                            </a-select>
                          </a-form-item>
                          <a-form-item :name="'Authentication'" :rules="[{required:true,message:$t('dataModel.opcuaModel.Authentication'),whitespace:true}]" :label="$t('dataModel.opcuaModel.Authentication')" :labelCol="{span:7}" :wrapperCol="{span:10}">
                            <a-select v-model:value="form.model['Authentication']" autocomplete="autocomplete"  @change="handleAuthenticationChange">
                              <a-select-option value="1">
                                {{ $t('dataModel.opcuaModel.AuthenticationAnonymous') }}</a-select-option>
                                <a-select-option value="2">
                                  {{ $t('dataModel.opcuaModel.AuthenticationUserPassword') }}</a-select-option>
                                  <a-select-option value="3">
                                    {{ $t('dataModel.opcuaModel.AuthenticationCertificate') }}</a-select-option>
                                  </a-select>
                                </a-form-item>
                                <template v-if="2==Authentication">
                                  <div>
                                    <a-form-item :name="'AuthenticationUser'" :rules="[{required:true,message:$t('dataModel.opcuaModel.AuthenticationUser'),whitespace:true}]" :label="$t('dataModel.opcuaModel.AuthenticationUser')" :labelCol="{span:7}" :wrapperCol="{span:10}">
                                      <a-input v-model:value="form.model['AuthenticationUser']" >
                                      </a-input>
                                    </a-form-item>
                                    <a-form-item :name="'AuthenticationPassword'" :rules="[{required:true,message:$t('dataModel.opcuaModel.AuthenticationPassword'),whitespace:true}]" :label="$t('dataModel.opcuaModel.AuthenticationPassword')" :labelCol="{span:7}" :wrapperCol="{span:10}">
                                      <a-input v-model:value="form.model['AuthenticationPassword']" >
                                      </a-input>
                                    </a-form-item>
                                  </div>
                                </template>
                                <template v-else>
                                  <template v-if="3==Authentication">
                                    <div>
                                      <a-form-item :name="'CertificatePath'" :rules="[{required:true,message:$t('dataModel.opcuaModel.CertificatePath'),whitespace:true}]" :label="$t('dataModel.opcuaModel.CertificatePath')" :labelCol="{span:7}" :wrapperCol="{span:10}">
                                        <a-input v-model:value="form.model['CertificatePath']"  >
                                        </a-input>
                                      </a-form-item>
                                      <a-form-item :name="'CertificatePrivateKey'" :rules="[{required:true,message:$t('dataModel.opcuaModel.CertificatePrivateKey'),whitespace:true}]" :label="$t('dataModel.opcuaModel.CertificatePrivateKey')" :labelCol="{span:7}" :wrapperCol="{span:10}">
                                        <a-input v-model:value="form.model['CertificatePrivateKey']"  >
                                        </a-input>
                                      </a-form-item>
                                    </div>
                                  </template>
                                </template>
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
import { ref as __ref, computed as __computed, watch as __watch, provide as __provide, onMounted as __onMounted, onActivated as __onActivated, onBeforeUnmount as __onBeforeUnmount, onUnmounted as __onUnmounted, onUpdated as __onUpdated, onDeactivated as __onDeactivated, nextTick as __nextTick } from "vue";
import { useRoute as __useRoute, useRouter as __useRouter, onBeforeRouteLeave as __onBeforeRouteLeave } from "vue-router";
import { useI18nLocale as __useI18nLocale } from "@/composables/useI18nLocale";
import { createPiniaCompat as __createPiniaCompat } from "@/composables/usePiniaCompat";
import { message as __message, confirm as __confirm, notification as __notification } from "@/utils/feedback";
import { eventBus as __eventBus } from "@/utils/event-bus";
import { createLegacyForm as __createLegacyForm } from "@/composables/useForm";
import * as snmpApi from "@/api/services/SnmpApi";
import * as opcuaApi from "@/api/services/OpcuaApi";
import * as displayModelApi from "@/api/services/DisplayModelApi";
import type { DynamicValue } from "@/types/dynamic";
defineOptions({ name: "OPCUAModelDetail" });
const __emitDecl = defineEmits([]);
function __getPath(obj: DynamicValue, pathValue: string): DynamicValue {const parts = pathValue.split(".");let cur = obj;for (const part of parts) {if (cur == null) return undefined;cur = cur[part];}return cur;}
const __route = __useRoute();
const __router = __useRouter();
const { t: __t, te: __te, locale: __locale } = __useI18nLocale();
const __vuex = __createPiniaCompat();
const __form_ref_form = __ref(null);
const form = __createLegacyForm({ formRef: __form_ref_form }) as unknown as Record<string, DynamicValue>;
const error = __ref(undefined);
const COMList = __ref(undefined);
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
  return __state.$t("pageDesc");
});
function getConfigurationModel() {
  __state.configurationModel = [];
  var componentInstance = __state;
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
function GetDisplayPage(itemValue) {
  var muidRecord: Record<string, DynamicValue> = {
      muid: itemValue
    },
    componentInstance = __state;
  displayModelApi.getDisplayModelLayerData(muidRecord).then(function (response) {
    if (componentInstance.displayPageList = [], response.data.code == 0) {
      var layerValue = response.data.layer;
      if (!Array.isArray(layerValue)) layerValue = [];
      if (layerValue.length > 0) for (var numericValue = 0; numericValue < layerValue.length; numericValue++) {
        var resultRecord = {};
        resultRecord.label = layerValue[numericValue].PageName;
        resultRecord.value = layerValue[numericValue].PageId;
        resultRecord.pageType = layerValue[numericValue].PageType;
        resultRecord.pageModelUuid = layerValue[numericValue].modelId;
        componentInstance.displayPageList.push(resultRecord);
      }
    }
  });
}
function getSingleModelDetail() {
  var componentInstance = __state,
    uuidRecord: Record<string, DynamicValue> = {
      uuid: __state.$route.params.uid
    };
  __state.messageShowLoad = true;
  snmpApi.snmpmodelget(uuidRecord).then(function (response) {
    componentInstance.GetDisplayPage(response.data.data.configUid);
    componentInstance.messageShowLoad = false;
    componentInstance.modbusConnectType = response.data.data.modbusConnectType;
    componentInstance.form.setFieldsValue({
      name: response.data.data.name,
      dec: response.data.data.dec,
      configurationModel: response.data.data.configUid,
      configurationPageUUID: response.data.data.PageUUID,
      gatherNumber: String(response.data.data.gatherNumber == null ? "" : response.data.data.gatherNumber),
      opcuaConnectType: String(response.data.data.OPCUAConnectType == null ? "" : response.data.data.OPCUAConnectType),
      SecurityPolicy: String(response.data.data.OPCUASecurityPolicies == null ? "" : response.data.data.OPCUASecurityPolicies),
      SecurityModes: String(response.data.data.OPCUASecurityModes == null ? "" : response.data.data.OPCUASecurityModes),
      Authentication: String(response.data.data.OPCUAAuthModes == null ? "" : response.data.data.OPCUAAuthModes)
    });
    componentInstance.Authentication = response.data.data.OPCUAAuthModes;
    setTimeout(function () {
      response.data.data.OPCUAAuthModes == 2 ? componentInstance.form.setFieldsValue({
        AuthenticationUser: response.data.data.OPCUAConnectUserName,
        AuthenticationPassword: response.data.data.OPCUAConnectPassword
      }) : response.data.data.OPCUAAuthModes == 3 && componentInstance.form.setFieldsValue({
        CertificatePath: response.data.data.OPCUACertificatePath,
        CertificatePrivateKey: response.data.data.OPCUAPrivateKeyPath
      });
    }, 500);
  });
}
function onSubmit(event) {
  var componentInstance = __state;
  event.preventDefault();
  var componentInstance2 = __state;
  __state.form.validateFields(function (fieldValue) {
    if (!fieldValue) {
      componentInstance.messageShowLoad = true;
      var uuidRecord = {
        uuid: componentInstance.$route.params.uid,
        data: {
          name: componentInstance.form.getFieldValue("name"),
          dec: componentInstance.form.getFieldValue("dec"),
          configUid: componentInstance.form.getFieldValue("configurationModel"),
          PageUUID: componentInstance.form.getFieldValue("configurationPageUUID"),
          type: 3,
          gatherNumber: parseInt(componentInstance.form.getFieldValue("gatherNumber")),
          OPCUAConnectType: parseInt(componentInstance.form.getFieldValue("opcuaConnectType")),
          OPCUASecurityPolicies: parseInt(componentInstance.form.getFieldValue("SecurityPolicy")),
          OPCUASecurityModes: parseInt(componentInstance.form.getFieldValue("SecurityModes")),
          OPCUAAuthModes: parseInt(componentInstance.form.getFieldValue("Authentication"))
        }
      };
      uuidRecord.data.OPCUAAuthModes == 2 ? (uuidRecord.data.OPCUAConnectUserName = componentInstance.form.getFieldValue("AuthenticationUser"), uuidRecord.data.OPCUAConnectPassword = componentInstance.form.getFieldValue("AuthenticationPassword")) : uuidRecord.data.OPCUAAuthModes == 3 && (uuidRecord.data.OPCUACertificatePath = componentInstance.form.getFieldValue("CertificatePath"), uuidRecord.data.OPCUAPrivateKeyPath = componentInstance.form.getFieldValue("CertificatePrivateKey"));
      opcuaApi.opcuaModelEdit(uuidRecord).then(function (response) {
        componentInstance2.messageShowLoad = false;
        response.data.code == 200 ? __message.success(componentInstance2.$t("dataModel.editSuccess"), 3) : __message.error(componentInstance2.$t("dataModel.editFailed"), 3);
      }).catch(function () {
        componentInstance2.messageShowLoad = false;
        __message.error(componentInstance2.$t("loginPage.serverError"), 3);
      });
    }
  });
}
function onBlackCLK() {
  __state.$router.push("/DeviceModel/OPCUAModel");
}
function handleSelectChange(fieldValue) {
  __state.modbusConnectType = fieldValue;
}
function handleConnectionSelectChange(entryValue) {
  __state.OPCUAConnectType = entryValue;
}
function handleSecurityModesChange(dataValue) {
  __state.SecurityModes = dataValue;
}
function handleSecurityPolicyChange(optionValue) {
  __state.SecurityPolicy = optionValue;
}
function handleAuthenticationChange(inputValue) {
  __state.Authentication = inputValue;
}
const __state: Record<string, DynamicValue> = { get $route() { return __route; }, get $router() { return __router; }, get $store() { return __vuex.store; }, get $refs() { return __refs; }, get $t() { return __t; }, get $te() { return __te; }, get $tc() { return __t; }, get $i18n() { return __i18nProxy; }, get $EventBus() { return __eventBus; }, get $emit() { return __emitDecl; }, get $form() { return { createForm: () => __createLegacyForm() }; }, 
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
const __refsList: Record<string, DynamicValue> = {};
const __refs = new Proxy({}, { get(_target, key) {if (typeof key !== "string") return undefined;const holder = __refsList[key];return holder ? holder.value : undefined;}, set(_target, key, value) {if (typeof key === "string" && __refsList[key]) {__refsList[key].value = value;return true;}return false;} });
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
__onMounted(function () {
  __state.getConfigurationModel();
  __state.getSingleModelDetail();
});
__onActivated(function () {

});
defineExpose(__state);</script>
<style src="@/styles/views/protocol/OpcuaDetail.css"></style>
