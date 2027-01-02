<template>

<a-spin wrapper-class-name="view-snmp-add u-padding-1px" :spinning="messageShowLoad" tip="Loading...">
  <a-card class="card-body-padding-24-32" :bordered="false">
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
          <a-form-item :name="'port'" :rules="[{required:true,message:$t('dataModel.Port'),whitespace:true,initialValue:162}]" :label="$t('dataModel.Port')" :labelCol="{span:7}" :wrapperCol="{span:10}">
            <a-input v-model:value="form.model['port']" autocomplete="autocomplete" >
            </a-input>
          </a-form-item>
          <a-form-item :name="'gatherNumber'" :rules="[{required:true,message:$t('dataModel.gatherNumber'),whitespace:true}]" :label="$t('dataModel.gatherNumber')" :labelCol="{span:7}" :wrapperCol="{span:10}">
            <a-input v-model:value="form.model['gatherNumber']" autocomplete="autocomplete" >
            </a-input>
          </a-form-item>
          <a-form-item :name="'version'" :rules="[{required:true,message:$t('dataModel.snmpVersion'),whitespace:true}]" :label="$t('dataModel.snmpVersion')" :labelCol="{span:7}" :wrapperCol="{span:10}">
            <a-select v-model:value="form.model['version']" autocomplete="autocomplete"  @change="handleSelectChange">
              <a-select-option value="1">
                V1</a-select-option>
                <a-select-option value="2">
                  V2</a-select-option>
                  <a-select-option value="3">
                    V3</a-select-option>
                  </a-select>
                </a-form-item>
                <template v-if="3!==version">
                  <div>
                    <a-form-item :name="'writecomm'" :rules="[{required:true,message:$t('dataModel.snmpWriteComm'),whitespace:true}]" :label="$t('dataModel.snmpWriteComm')" :labelCol="{span:7}" :wrapperCol="{span:10}">
                      <a-input v-model:value="form.model['writecomm']" autocomplete="autocomplete" >
                      </a-input>
                    </a-form-item>
                    <a-form-item :name="'readcomm'" :rules="[{required:true,message:$t('dataModel.snmpReadComm'),whitespace:true}]" :label="$t('dataModel.snmpReadComm')" :labelCol="{span:7}" :wrapperCol="{span:10}">
                      <a-input v-model:value="form.model['readcomm']" autocomplete="autocomplete" >
                      </a-input>
                    </a-form-item>
                  </div>
                </template>
                <template v-if="3===version">
                  <div>
                    <a-form-item :name="'snmpSecurityLevel'" :rules="[{required:true,message:$t('dataModel.snmpSecurityLevel'),whitespace:true}]" :label="$t('dataModel.snmpSecurityLevel')" :labelCol="{span:7}" :wrapperCol="{span:10}">
                      <a-select v-model:value="form.model['snmpSecurityLevel']" autocomplete="autocomplete"  @change="securityLevelSelectChange">
                        <a-select-option value="1">
                          {{ $t('dataModel.snmpLevelNoAuthNoPrivacy') }}</a-select-option>
                          <a-select-option value="2">
                            {{ $t('dataModel.snmpLevelAuthNoPrivacy') }}</a-select-option>
                            <a-select-option value="3">
                              {{ $t('dataModel.snmpLevelAuthPrivacy') }}</a-select-option>
                            </a-select>
                          </a-form-item>
                          <template v-if="2==securityLevel||3==securityLevel">
                            <a-form-item :name="'snmpUserName'" :rules="[{required:true,message:$t('dataModel.snmpUserName'),whitespace:true}]" :label="$t('dataModel.snmpUserName')" :labelCol="{span:7}" :wrapperCol="{span:10}">
                              <a-input v-model:value="form.model['snmpUserName']" autocomplete="autocomplete" >
                              </a-input>
                            </a-form-item>
                          </template>
                          <template v-if="2==securityLevel||3==securityLevel">
                            <a-form-item :name="'snmpAuthAlgorithm'" :rules="[{required:true,message:$t('dataModel.snmpAuthAlgorithm'),whitespace:true}]" :label="$t('dataModel.snmpAuthAlgorithm')" :labelCol="{span:7}" :wrapperCol="{span:10}">
                              <a-select v-model:value="form.model['snmpAuthAlgorithm']" autocomplete="autocomplete" >
                                <a-select-option value="1">
                                  MD5</a-select-option>
                                  <a-select-option value="2">
                                    SHA</a-select-option>
                                  </a-select>
                                </a-form-item>
                              </template>
                              <template v-if="2==securityLevel||3==securityLevel">
                                <a-form-item :name="'snmpUserPassword'" :rules="[{required:true,message:$t('dataModel.snmpUserPassword'),whitespace:true}]" :label="$t('dataModel.snmpUserPassword')" :labelCol="{span:7}" :wrapperCol="{span:10}">
                                  <a-input v-model:value="form.model['snmpUserPassword']" autocomplete="autocomplete" >
                                  </a-input>
                                </a-form-item>
                              </template>
                              <template v-if="3==securityLevel">
                                <a-form-item :name="'snmpPrivacyAlgorithm'" :rules="[{required:true,message:$t('dataModel.snmpPrivacyAlgorithm'),whitespace:true}]" :label="$t('dataModel.snmpPrivacyAlgorithm')" :labelCol="{span:7}" :wrapperCol="{span:10}">
                                  <a-select v-model:value="form.model['snmpPrivacyAlgorithm']" autocomplete="autocomplete" >
                                    <a-select-option value="1">
                                      DES</a-select-option>
                                      <a-select-option value="2">
                                        AES</a-select-option>
                                        <a-select-option value="3">
                                          AES192</a-select-option>
                                          <a-select-option value="4">
                                            AES256</a-select-option>
                                          </a-select>
                                        </a-form-item>
                                      </template>
                                      <template v-if="3==securityLevel">
                                        <a-form-item :name="'snmpPrivacyPassword'" :rules="[{required:true,message:$t('dataModel.snmpPrivacyPassword'),whitespace:true}]" :label="$t('dataModel.snmpPrivacyPassword')" :labelCol="{span:7}" :wrapperCol="{span:10}">
                                          <a-input v-model:value="form.model['snmpPrivacyPassword']" autocomplete="autocomplete" >
                                          </a-input>
                                        </a-form-item>
                                      </template>
                                    </div>
                                  </template>
                                  <a-form-item class="u-margin-top-24px" :wrapperCol="{span:10,offset:7}">
                                    <a-button type="primary" htmlType="submit">
                                      {{ $t('dataModel.add') }}</a-button>
                                      <a-button class="u-margin-left-8px" @click="onBlackCLK()">
                                        {{ $t('dataModel.back') }}</a-button>
                                      </a-form-item>
                                    </a-form>
                                  </a-card>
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
import * as snmpApi from "@/api/services/SnmpApi";
import * as displayModelApi from "@/api/services/DisplayModelApi";
import type { DynamicValue } from "@/types/dynamic";
import { isSuccessCode } from "@/utils/response";
defineOptions({ name: "BasicForm" });
const __emitDecl = defineEmits([]);
function __getPath(obj: DynamicValue, pathValue: string): DynamicValue {const parts = pathValue.split(".");let cur = obj;for (const part of parts) {if (cur == null) return undefined;cur = cur[part];}return cur;}
const __route = useRoute();
const __router = useRouter();
const { t: __t, te: __te, locale: __locale } = __useI18nLocale();
const __vuex = createPiniaCompat();
const __form_ref_form = ref(null);
const form = createLegacyForm({ formRef: __form_ref_form }) as unknown as Record<string, DynamicValue>;
const error = ref(undefined);
const messageShowLoad = ref(undefined);
const configurationModel = ref(undefined);
const displayPageList = ref(undefined);
const version = ref(undefined);
const securityLevel = ref(undefined);
const fieldValue = ref(undefined);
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
function onSubmit(event) {
  event.preventDefault();
  state.form.validateFields(function (fieldValue) {
    if (!fieldValue) {
      state.messageShowLoad = true;
      var entityRecord: Record<string, DynamicValue> = {
        name: state.form.getFieldValue("name"),
        dec: state.form.getFieldValue("dec"),
        configUid: state.form.getFieldValue("configurationModel"),
        PageUUID: state.form.getFieldValue("configurationPageUUID"),
        type: 1,
        port: parseInt(state.form.getFieldValue("port")),
        version: parseInt(state.form.getFieldValue("version")),
        writecomm: state.form.getFieldValue("writecomm"),
        readcomm: state.form.getFieldValue("readcomm"),
        gatherNumber: parseInt(state.form.getFieldValue("gatherNumber")),
        snmpUserName: state.form.getFieldValue("snmpUserName"),
        snmpSecurityLevel: parseInt(state.form.getFieldValue("snmpSecurityLevel")),
        snmpAuthAlgorithm: parseInt(state.form.getFieldValue("snmpAuthAlgorithm")),
        snmpUserPassword: state.form.getFieldValue("snmpUserPassword"),
        snmpPrivacyAlgorithm: parseInt(state.form.getFieldValue("snmpPrivacyAlgorithm")),
        snmpPrivacyPassword: state.form.getFieldValue("snmpPrivacyPassword")
      };
      snmpApi.snmpmodeladd(entityRecord).then(state.afterLogin);
    }
  });
}
function onBlackCLK() {
  state.$router.push("/DeviceModel/SnmpModel");
}
function afterLogin(response) {
  state.messageShowLoad = false;
  response.data.code == 2002 ? (message.success(state.$t("dataModel.modelAddSuccess"), 3), state.$router.push("/DeviceModel/SnmpModel")) : response.data.code == 2001 ? message.error(state.$t("dataModel.modelNameRepeat"), 3) : message.error(state.$t("dataModel.modelAddFailed"), 3);
}
function handleSelectChange(fieldValue) {
  state.version = parseInt(fieldValue);
}
function securityLevelSelectChange(entryValue) {
  state.securityLevel = parseInt(entryValue);
}
const state: Record<string, DynamicValue> = { get $route() { return __route; }, get $router() { return __router; }, get $store() { return __vuex.store; }, get $refs() { return refs; }, get $t() { return __t; }, get $te() { return __te; }, get $tc() { return __t; }, get $i18n() { return __i18nProxy; }, get $EventBus() { return eventBus; }, get $emit() { return __emitDecl; }, get $form() { return { createForm: () => createLegacyForm() }; }, 
  get error() {return error.value;},
  set error(v: DynamicValue) {error.value = v;},
  get messageShowLoad() {return messageShowLoad.value;},
  set messageShowLoad(v: DynamicValue) {messageShowLoad.value = v;},
  get configurationModel() {return configurationModel.value;},
  set configurationModel(v: DynamicValue) {configurationModel.value = v;},
  get displayPageList() {return displayPageList.value;},
  set displayPageList(v: DynamicValue) {displayPageList.value = v;},
  get version() {return version.value;},
  set version(v: DynamicValue) {version.value = v;},
  get securityLevel() {return securityLevel.value;},
  set securityLevel(v: DynamicValue) {securityLevel.value = v;},
  get fieldValue() {return fieldValue.value;},
  set fieldValue(v: DynamicValue) {fieldValue.value = v;},
  get form() {return form;},
  get desc() {return desc.value;},
  getConfigurationModel: getConfigurationModel,
  GetDisplayPage: GetDisplayPage,
  onSubmit: onSubmit,
  onBlackCLK: onBlackCLK,
  afterLogin: afterLogin,
  handleSelectChange: handleSelectChange,
  securityLevelSelectChange: securityLevelSelectChange
};
const refsList: Record<string, DynamicValue> = {};
const refs = new Proxy({}, { get(_target, key) {if (typeof key !== "string") return undefined;const holder = refsList[key];return holder ? holder.value : undefined;}, set(_target, key, value) {if (typeof key === "string" && refsList[key]) {refsList[key].value = value;return true;}return false;} });
  const __i18nProxy: DynamicValue = { get locale() { return __locale.value; }, set locale(v: DynamicValue) { __locale.value = v; }, t: (...args: DynamicValue[]) => (__t as DynamicValue)(...args) };
error.value = "";
messageShowLoad.value = false;
configurationModel.value = [];
displayPageList.value = [];
version.value = 1;
securityLevel.value = 1;
fieldValue.value = 1;
onMounted(function () {
  state.getConfigurationModel();
});
defineExpose(state);</script>
<style src="@/styles/views/protocol/SnmpAdd.css"></style>
