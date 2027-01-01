<template>

<a-spin style="padding: 1px" :spinning="messageShowLoad" tip="Loading...">
  <a-card :body-style="{padding:'24px 32px'}" :bordered="false">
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
                                  <a-form-item style="margin-top: 24px" :wrapperCol="{span:10,offset:7}">
                                    <a-button type="primary" htmlType="submit">
                                      {{ $t('dataModel.add') }}</a-button>
                                      <a-button style="margin-left: 8px" @click="onBlackCLK()">
                                        {{ $t('dataModel.back') }}</a-button>
                                      </a-form-item>
                                    </a-form>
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
import * as displayModelApi from "@/api/services/DisplayModelApi";
import type { DynamicValue } from "@/types/dynamic";
defineOptions({ name: "BasicForm" });
const __emitDecl = defineEmits([]);
function __getPath(obj: DynamicValue, pathValue: string): DynamicValue {const parts = pathValue.split(".");let cur = obj;for (const part of parts) {if (cur == null) return undefined;cur = cur[part];}return cur;}
const __route = __useRoute();
const __router = __useRouter();
const { t: __t, te: __te, locale: __locale } = __useI18nLocale();
const __vuex = __createPiniaCompat();
const __form_ref_form = __ref(null);
const form = __createLegacyForm({ formRef: __form_ref_form }) as unknown as Record<string, DynamicValue>;
const error = __ref(undefined);
const messageShowLoad = __ref(undefined);
const configurationModel = __ref(undefined);
const displayPageList = __ref(undefined);
const version = __ref(undefined);
const securityLevel = __ref(undefined);
const fieldValue = __ref(undefined);
const desc = __computed(function () {
  return sfcVm.$t("pageDesc");
});
function getConfigurationModel() {
  sfcVm.configurationModel = [];
  var componentInstance = sfcVm;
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
    componentInstanceSecondary = sfcVm;
  displayModelApi.getDisplayModelLayerData(muidRecord).then(function (responseSecondary?: DynamicValue) {
    if (componentInstanceSecondary.displayPageList = [], responseSecondary.data.code == 0) {
      var layerValue = responseSecondary.data.layer;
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
function onSubmit(event) {
  var componentInstanceTertiary = sfcVm;
  event.preventDefault();
  sfcVm.form.validateFields(function (currentValue?: DynamicValue) {
    if (!currentValue) {
      componentInstanceTertiary.messageShowLoad = true;
      var entityRecord: Record<string, DynamicValue> = {
        name: componentInstanceTertiary.form.getFieldValue("name"),
        dec: componentInstanceTertiary.form.getFieldValue("dec"),
        configUid: componentInstanceTertiary.form.getFieldValue("configurationModel"),
        PageUUID: componentInstanceTertiary.form.getFieldValue("configurationPageUUID"),
        type: 1,
        port: parseInt(componentInstanceTertiary.form.getFieldValue("port")),
        version: parseInt(componentInstanceTertiary.form.getFieldValue("version")),
        writecomm: componentInstanceTertiary.form.getFieldValue("writecomm"),
        readcomm: componentInstanceTertiary.form.getFieldValue("readcomm"),
        gatherNumber: parseInt(componentInstanceTertiary.form.getFieldValue("gatherNumber")),
        snmpUserName: componentInstanceTertiary.form.getFieldValue("snmpUserName"),
        snmpSecurityLevel: parseInt(componentInstanceTertiary.form.getFieldValue("snmpSecurityLevel")),
        snmpAuthAlgorithm: parseInt(componentInstanceTertiary.form.getFieldValue("snmpAuthAlgorithm")),
        snmpUserPassword: componentInstanceTertiary.form.getFieldValue("snmpUserPassword"),
        snmpPrivacyAlgorithm: parseInt(componentInstanceTertiary.form.getFieldValue("snmpPrivacyAlgorithm")),
        snmpPrivacyPassword: componentInstanceTertiary.form.getFieldValue("snmpPrivacyPassword")
      };
      snmpApi.snmpmodeladd(entityRecord).then(componentInstanceTertiary.afterLogin);
    }
  });
}
function onBlackCLK() {
  sfcVm.$router.push("/DeviceModel/SnmpModel");
}
function afterLogin(responseTertiary) {
  sfcVm.messageShowLoad = false;
  responseTertiary.data.code == 2002 ? (__message.success(sfcVm.$t("dataModel.modelAddSuccess"), 3), sfcVm.$router.push("/DeviceModel/SnmpModel")) : responseTertiary.data.code == 2001 ? __message.error(sfcVm.$t("dataModel.modelNameRepeat"), 3) : __message.error(sfcVm.$t("dataModel.modelAddFailed"), 3);
}
function handleSelectChange(fieldValue) {
  sfcVm.version = parseInt(fieldValue);
}
function securityLevelSelectChange(entryValue) {
  sfcVm.securityLevel = parseInt(entryValue);
}
const __state: Record<string, DynamicValue> = {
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
error.value = "";
messageShowLoad.value = false;
configurationModel.value = [];
displayPageList.value = [];
version.value = 1;
securityLevel.value = 1;
fieldValue.value = 1;
__onMounted(function () {
  sfcVm.getConfigurationModel();
});
defineExpose(sfcVm);</script>
<style src="@/styles/views/protocol/SnmpAdd.css"></style>
