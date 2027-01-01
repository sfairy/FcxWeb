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
          <a-form-item :name="'modbusConnectType'" :rules="[{required:true,message:$t('dataModel.modbusModel.connection'),whitespace:true}]" :label="$t('dataModel.modbusModel.connection')" :labelCol="{span:7}" :wrapperCol="{span:10}">
            <a-select v-model:value="form.model['modbusConnectType']" autocomplete="autocomplete"  @change="handleSelectChange">
              <a-select-option value="Serial">
                {{ $t('dataModel.modbusModel.SerialConnection') }}</a-select-option>
                <a-select-option value="TCPClient">
                  {{ $t('dataModel.modbusModel.TCPClientConnection') }}</a-select-option>
                  <a-select-option value="TCPServer">
                    {{ $t('dataModel.modbusModel.TCPServerConnection') }}</a-select-option>
                  </a-select>
                </a-form-item>
                <a-form-item :name="'timeout'" :rules="[{required:true,message:$t('dataModel.TimeOut'),whitespace:true,initialValue:'1000'}]" :label="$t('dataModel.TimeOut')" :labelCol="{span:7}" :wrapperCol="{span:10}">
                  <a-input v-model:value="form.model['timeout']" >
                  </a-input>
                </a-form-item>
                <a-form-item :name="'DataFormat'" :rules="[{required:true,message:$t('dataModel.DataFormat'),whitespace:true}]" :labelCol="{span:7}" :wrapperCol="{span:10}">
                  <template #label><span >
                    {{ $t('dataModel.DataFormat') }}
                    <a-tooltip :title="$t('dataModel.DataFormatTips')">
                      <AppIcon name="question-circle-o">
                      </AppIcon>
                    </a-tooltip>
                  </span></template>
                  <a-select v-model:value="form.model['DataFormat']" autocomplete="autocomplete" >
                    <a-select-option value="BigEndian">
                      {{ $t('dataModel.DataFormatBigEndian') }}</a-select-option>
                      <a-select-option value="LittleEndian">
                        {{ $t('dataModel.DataFormatLittleEndian') }}</a-select-option>
                      </a-select>
                    </a-form-item>
                    <template v-if="'Serial'==modbusConnectType">
                      <div>
                        <a-form-item :name="'ModbusType'" :rules="[{required:true,message:$t('dataModel.modbusModel.ModbusType'),whitespace:true}]" :label="$t('dataModel.modbusModel.ModbusType')" :labelCol="{span:7}" :wrapperCol="{span:10}">
                          <a-select v-model:value="form.model['ModbusType']" >
                            <template :key="item" v-for="item in ModbusSerialMode">
                              <a-select-option :value="item" >
                                {{ item }}</a-select-option>
                              </template>
                            </a-select>
                          </a-form-item>
                          <a-form-item :name="'SerialPort'" :rules="[{required:true,message:$t('dataModel.modbusModel.SerialConnection'),whitespace:true}]" :label="$t('dataModel.modbusModel.SerialConnection')" :labelCol="{span:7}" :wrapperCol="{span:10}">
                            <a-select v-model:value="form.model['SerialPort']" >
                              <template :key="item" v-for="item in COMList">
                                <a-select-option :value="item" >
                                  {{ item }}</a-select-option>
                                </template>
                              </a-select>
                            </a-form-item>
                            <a-form-item :name="'SerialPortBaud'" :rules="[{required:true,message:$t('dataModel.modbusModel.SerialBaud'),whitespace:true}]" :label="$t('dataModel.modbusModel.SerialBaud')" :labelCol="{span:7}" :wrapperCol="{span:10}">
                              <a-select v-model:value="form.model['SerialPortBaud']" >
                                <template :key="item" v-for="item in BaudList">
                                  <a-select-option :value="item" >
                                    {{ item }}</a-select-option>
                                  </template>
                                </a-select>
                              </a-form-item>
                              <a-form-item :name="'SerialPortDataBit'" :rules="[{required:true,message:$t('dataModel.modbusModel.SerialPortDataBit'),whitespace:true}]" :label="$t('dataModel.modbusModel.SerialPortDataBit')" :labelCol="{span:7}" :wrapperCol="{span:10}">
                                <a-select v-model:value="form.model['SerialPortDataBit']" >
                                  <template :key="item" v-for="item in SerialDataBitList">
                                    <a-select-option :value="item" >
                                      {{ item }}</a-select-option>
                                    </template>
                                  </a-select>
                                </a-form-item>
                                <a-form-item :name="'SerialPortVerifyBit'" :rules="[{required:true,message:$t('dataModel.modbusModel.SerialPortVerifyBit'),whitespace:true}]" :label="$t('dataModel.modbusModel.SerialPortVerifyBit')" :labelCol="{span:7}" :wrapperCol="{span:10}">
                                  <a-select v-model:value="form.model['SerialPortVerifyBit']" >
                                    <template :key="item" v-for="item in SerialVerifyList">
                                      <a-select-option :value="item" >
                                        {{ item }}</a-select-option>
                                      </template>
                                    </a-select>
                                  </a-form-item>
                                  <a-form-item :name="'SerialPortStopBit'" :rules="[{required:true,message:$t('dataModel.modbusModel.SerialPortStopBit'),whitespace:true}]" :label="$t('dataModel.modbusModel.SerialPortStopBit')" :labelCol="{span:7}" :wrapperCol="{span:10}">
                                    <a-select v-model:value="form.model['SerialPortStopBit']" >
                                      <template :key="item" v-for="item in SerialStopBitList">
                                        <a-select-option :value="item" >
                                          {{ item }}</a-select-option>
                                        </template>
                                      </a-select>
                                    </a-form-item>
                                    <a-form-item :name="'SerialPortFlow'" :rules="[{required:true,message:$t('dataModel.modbusModel.SerialPortFlow'),whitespace:true}]" :label="$t('dataModel.modbusModel.SerialPortFlow')" :labelCol="{span:7}" :wrapperCol="{span:10}">
                                      <a-select v-model:value="form.model['SerialPortFlow']" >
                                        <template :key="item" v-for="item in SerialFlowList">
                                          <a-select-option :value="item" >
                                            {{ item }}</a-select-option>
                                          </template>
                                        </a-select>
                                      </a-form-item>
                                    </div>
                                  </template>
                                  <template v-else>
                                    <template v-if="'TCPClient'==modbusConnectType">
                                      <div>
                                        <a-form-item :name="'ModbusType'" :rules="[{required:true,message:$t('dataModel.modbusModel.ModbusType'),whitespace:true}]" :label="$t('dataModel.modbusModel.ModbusType')" :labelCol="{span:7}" :wrapperCol="{span:10}">
                                          <a-select v-model:value="form.model['ModbusType']" >
                                            <template :key="item" v-for="item in ModbusTCPMode">
                                              <a-select-option :value="item" >
                                                {{ item }}</a-select-option>
                                              </template>
                                            </a-select>
                                          </a-form-item>
                                        </div>
                                      </template>
                                      <template v-else>
                                        <template v-if="'TCPServer'==modbusConnectType">
                                          <div>
                                            <a-form-item :name="'ModbusType'" :rules="[{required:true,message:$t('dataModel.modbusModel.ModbusType'),whitespace:true}]" :label="$t('dataModel.modbusModel.ModbusType')" :labelCol="{span:7}" :wrapperCol="{span:10}">
                                              <a-select v-model:value="form.model['ModbusType']" >
                                                <template v-for="item in ModbusTCPMode">
                                                  <template v-if="'TCP/IP'!=item">
                                                    <a-select-option :value="item" :key="item">
                                                      {{ item }}</a-select-option>
                                                    </template>
                                                  </template>
                                                </a-select>
                                              </a-form-item>
                                            </div>
                                          </template>
                                        </template>
                                      </template>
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
import * as modbusApi from "@/api/services/ModbusApi";
import * as displayModelApi from "@/api/services/DisplayModelApi";
import type { DynamicValue } from "@/types/dynamic";
defineOptions({ name: "ModbusModelImport" });
const __emitDecl = defineEmits([]);
function __getPath(obj: DynamicValue, pathValue: string): DynamicValue {const parts = pathValue.split(".");let cur = obj;for (const part of parts) {if (cur == null) return undefined;cur = cur[part];}return cur;}
const __route = __useRoute();
const __router = __useRouter();
const { t: __t, te: __te, locale: __locale } = __useI18nLocale();
const __vuex = __createVuexCompatible();
const __form_ref_form = __ref(null);
const form = __createLegacyForm({ formRef: __form_ref_form }) as unknown as Record<string, DynamicValue>;
const error = __ref(undefined);
const COMList = __ref(undefined);
const configurationModel = __ref(undefined);
const displayPageList = __ref(undefined);
const BaudList = __ref(undefined);
const SerialDataBitList = __ref(undefined);
const SerialStopBitList = __ref(undefined);
const SerialFlowList = __ref(undefined);
const ModbusSerialMode = __ref(undefined);
const ModbusTCPMode = __ref(undefined);
const SerialVerifyList = __ref(undefined);
const modbusConnectType = __ref(undefined);
const messageShowLoad = __ref(undefined);
const desc = __computed(function () {
  return __vm.$t("pageDesc");
});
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
function GetDisplayPage(itemValue) {
  var muidRecord: Record<string, DynamicValue> = {
      muid: itemValue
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
function getCommList() {
  var componentInstanceTertiary = __vm;
  modbusApi.comlist().then(function (responseTertiary?: DynamicValue) {
    componentInstanceTertiary.COMList = responseTertiary.data;
    componentInstanceTertiary.getSingleModelDetail();
  });
}
function getSingleModelDetail() {
  var componentInstanceQuaternary = __vm,
    uuidRecord: Record<string, DynamicValue> = {
      uuid: __vm.$route.params.uid
    };
  __vm.messageShowLoad = true;
  snmpApi.snmpmodelget(uuidRecord).then(function (responseQuaternary?: DynamicValue) {
    componentInstanceQuaternary.GetDisplayPage(responseQuaternary.data.data.configUid);
    componentInstanceQuaternary.messageShowLoad = false;
    componentInstanceQuaternary.modbusConnectType = responseQuaternary.data.data.modbusConnectType;
    setTimeout(function () {
      componentInstanceQuaternary.form.setFieldsValue({
        name: responseQuaternary.data.data.name,
        dec: responseQuaternary.data.data.dec,
        timeout: String(responseQuaternary.data.data.timeout == null ? "" : responseQuaternary.data.data.timeout),
        DataFormat: responseQuaternary.data.data.DataFormat,
        configurationModel: responseQuaternary.data.data.configUid,
        configurationPageUUID: responseQuaternary.data.data.PageUUID,
        modbusConnectType: responseQuaternary.data.data.modbusConnectType
      });
      "Serial" == componentInstanceQuaternary.modbusConnectType ? componentInstanceQuaternary.form.setFieldsValue({
        ModbusType: responseQuaternary.data.data.modbusConnectMode,
        SerialPort: responseQuaternary.data.data.modbusCom,
        SerialPortBaud: String(responseQuaternary.data.data.serialBaud == null ? "" : responseQuaternary.data.data.serialBaud),
        SerialPortDataBit: String(responseQuaternary.data.data.serialBits == null ? "" : responseQuaternary.data.data.serialBits),
        SerialPortVerifyBit: responseQuaternary.data.data.serialParity,
        SerialPortStopBit: responseQuaternary.data.data.serialStopBits,
        SerialPortFlow: responseQuaternary.data.data.serialFlow
      }) : componentInstanceQuaternary.form.setFieldsValue({
        IpAddress: responseQuaternary.data.data.modbusClientIpaddress,
        Port: String(responseQuaternary.data.data.port == null ? "" : responseQuaternary.data.data.port),
        ModbusType: responseQuaternary.data.data.modbusConnectMode
      });
    }, 300);
  });
}
function onSubmit(event) {
  var componentInstanceQuinary = __vm;
  event.preventDefault();
  var componentInstanceSenary = __vm;
  __vm.form.validateFields(function (currentValue?: DynamicValue) {
    if (!currentValue) {
      componentInstanceQuinary.messageShowLoad = true;
      var uuidRecordSecondary: Record<string, DynamicValue> = {
        uuid: componentInstanceQuinary.$route.params.uid,
        data: {
          name: componentInstanceQuinary.form.getFieldValue("name"),
          dec: componentInstanceQuinary.form.getFieldValue("dec"),
          type: 2,
          gatherNumber: 0,
          port: parseInt(componentInstanceQuinary.form.getFieldValue("Port")),
          timeout: parseInt(componentInstanceQuinary.form.getFieldValue("timeout")),
          DataFormat: componentInstanceQuinary.form.getFieldValue("DataFormat"),
          configUid: componentInstanceQuinary.form.getFieldValue("configurationModel"),
          PageUUID: componentInstanceQuinary.form.getFieldValue("configurationPageUUID"),
          modbusClientIpaddress: componentInstanceQuinary.form.getFieldValue("IpAddress"),
          modbusConnectType: componentInstanceQuinary.form.getFieldValue("modbusConnectType"),
          modbusConnectMode: componentInstanceQuinary.form.getFieldValue("ModbusType"),
          modbusCom: componentInstanceQuinary.form.getFieldValue("SerialPort"),
          serialBaud: parseInt(componentInstanceQuinary.form.getFieldValue("SerialPortBaud")),
          serialBits: parseInt(componentInstanceQuinary.form.getFieldValue("SerialPortDataBit")),
          serialParity: componentInstanceQuinary.form.getFieldValue("SerialPortVerifyBit"),
          serialStopBits: componentInstanceQuinary.form.getFieldValue("SerialPortStopBit"),
          serialFlow: componentInstanceQuinary.form.getFieldValue("SerialPortFlow")
        }
      };
      modbusApi.modbusModelEdit(uuidRecordSecondary).then(function (responseQuinary?: DynamicValue) {
        componentInstanceSenary.messageShowLoad = false;
        responseQuinary.data.code == 200 ? __message.success(componentInstanceSenary.$t("dataModel.editSuccess"), 3) : __message.error(componentInstanceSenary.$t("dataModel.editFailed"), 3);
      }).catch(function () {
        componentInstanceSenary.messageShowLoad = false;
        __message.error(componentInstanceSenary.$t("loginPage.serverError"), 3);
      });
    }
  });
}
function onBlackCLK() {
  __vm.$router.push("/DeviceModel/ModbusModel");
}
function handleSelectChange(fieldValue) {
  __vm.modbusConnectType = fieldValue;
}
const __state: Record<string, DynamicValue> = {
  get error() {return error.value;},
  set error(v: DynamicValue) {error.value = v;},
  get COMList() {return COMList.value;},
  set COMList(v: DynamicValue) {COMList.value = v;},
  get configurationModel() {return configurationModel.value;},
  set configurationModel(v: DynamicValue) {configurationModel.value = v;},
  get displayPageList() {return displayPageList.value;},
  set displayPageList(v: DynamicValue) {displayPageList.value = v;},
  get BaudList() {return BaudList.value;},
  set BaudList(v: DynamicValue) {BaudList.value = v;},
  get SerialDataBitList() {return SerialDataBitList.value;},
  set SerialDataBitList(v: DynamicValue) {SerialDataBitList.value = v;},
  get SerialStopBitList() {return SerialStopBitList.value;},
  set SerialStopBitList(v: DynamicValue) {SerialStopBitList.value = v;},
  get SerialFlowList() {return SerialFlowList.value;},
  set SerialFlowList(v: DynamicValue) {SerialFlowList.value = v;},
  get ModbusSerialMode() {return ModbusSerialMode.value;},
  set ModbusSerialMode(v: DynamicValue) {ModbusSerialMode.value = v;},
  get ModbusTCPMode() {return ModbusTCPMode.value;},
  set ModbusTCPMode(v: DynamicValue) {ModbusTCPMode.value = v;},
  get SerialVerifyList() {return SerialVerifyList.value;},
  set SerialVerifyList(v: DynamicValue) {SerialVerifyList.value = v;},
  get modbusConnectType() {return modbusConnectType.value;},
  set modbusConnectType(v: DynamicValue) {modbusConnectType.value = v;},
  get messageShowLoad() {return messageShowLoad.value;},
  set messageShowLoad(v: DynamicValue) {messageShowLoad.value = v;},
  get form() {return form;},
  get desc() {return desc.value;},
  getConfigurationModel: getConfigurationModel,
  GetDisplayPage: GetDisplayPage,
  getCommList: getCommList,
  getSingleModelDetail: getSingleModelDetail,
  onSubmit: onSubmit,
  onBlackCLK: onBlackCLK,
  handleSelectChange: handleSelectChange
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
configurationModel.value = [];
displayPageList.value = [];
BaudList.value = ["1200", "2400", "4800", "9600", "19200", "38400", "115200"];
SerialDataBitList.value = ["5", "6", "7", "8"];
SerialStopBitList.value = ["1", "2", "1.5"];
SerialFlowList.value = ["None", "XOn/XOff", "RTS/CTS"];
ModbusSerialMode.value = ["RTU", "ASCII"];
ModbusTCPMode.value = ["RTU", "ASCII", "TCP/IP"];
SerialVerifyList.value = ["None", "Even", "Odd"];
modbusConnectType.value = "Serial";
messageShowLoad.value = false;
__onMounted(function () {
  __vm.getConfigurationModel();
  __vm.getCommList();
});
__onActivated(function () {
  __vm.getCommList();
});
defineExpose(__vm);</script>
<style src="@/styles/views/protocol/ModbusDetail.css"></style>
