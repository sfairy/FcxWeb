<template>

<a-card class="view-modbus-detail">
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
                <a-form-item :name="'DataFormat'" :rules="[{required:true,message:$t('dataModel.DataFormat'),whitespace:true}]" :labelCol="{span:7}" :wrapperCol="{span:10}" :label="$t('dataModel.DataFormat')" :tooltip="$t('dataModel.DataFormatTips')">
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
import * as modbusApi from "@/api/services/ModbusApi";
import * as displayModelApi from "@/api/services/DisplayModelApi";
import type { DynamicValue } from "@/types/dynamic";
import { isSuccessCode } from "@/utils/response";
defineOptions({ name: "ModbusModelImport" });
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
const configurationModel = ref(undefined);
const displayPageList = ref(undefined);
const BaudList = ref(undefined);
const SerialDataBitList = ref(undefined);
const SerialStopBitList = ref(undefined);
const SerialFlowList = ref(undefined);
const ModbusSerialMode = ref(undefined);
const ModbusTCPMode = ref(undefined);
const SerialVerifyList = ref(undefined);
const modbusConnectType = ref(undefined);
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
function getCommList() {
  modbusApi.comlist().then(function (response) {
    state.COMList = response.data;
    state.getSingleModelDetail();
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
    setTimeout(function () {
      state.form.setFieldsValue({
        name: response.data.data.name,
        dec: response.data.data.dec,
        timeout: String(response.data.data.timeout == null ? "" : response.data.data.timeout),
        DataFormat: response.data.data.DataFormat,
        configurationModel: response.data.data.configUid,
        configurationPageUUID: response.data.data.PageUUID,
        modbusConnectType: response.data.data.modbusConnectType
      });
      "Serial" == state.modbusConnectType ? state.form.setFieldsValue({
        ModbusType: response.data.data.modbusConnectMode,
        SerialPort: response.data.data.modbusCom,
        SerialPortBaud: String(response.data.data.serialBaud == null ? "" : response.data.data.serialBaud),
        SerialPortDataBit: String(response.data.data.serialBits == null ? "" : response.data.data.serialBits),
        SerialPortVerifyBit: response.data.data.serialParity,
        SerialPortStopBit: response.data.data.serialStopBits,
        SerialPortFlow: response.data.data.serialFlow
      }) : state.form.setFieldsValue({
        IpAddress: response.data.data.modbusClientIpaddress,
        Port: String(response.data.data.port == null ? "" : response.data.data.port),
        ModbusType: response.data.data.modbusConnectMode
      });
    }, 300);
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
          type: 2,
          gatherNumber: 0,
          port: parseInt(state.form.getFieldValue("Port")),
          timeout: parseInt(state.form.getFieldValue("timeout")),
          DataFormat: state.form.getFieldValue("DataFormat"),
          configUid: state.form.getFieldValue("configurationModel"),
          PageUUID: state.form.getFieldValue("configurationPageUUID"),
          modbusClientIpaddress: state.form.getFieldValue("IpAddress"),
          modbusConnectType: state.form.getFieldValue("modbusConnectType"),
          modbusConnectMode: state.form.getFieldValue("ModbusType"),
          modbusCom: state.form.getFieldValue("SerialPort"),
          serialBaud: parseInt(state.form.getFieldValue("SerialPortBaud")),
          serialBits: parseInt(state.form.getFieldValue("SerialPortDataBit")),
          serialParity: state.form.getFieldValue("SerialPortVerifyBit"),
          serialStopBits: state.form.getFieldValue("SerialPortStopBit"),
          serialFlow: state.form.getFieldValue("SerialPortFlow")
        }
      };
      modbusApi.modbusModelEdit(uuidRecord).then(function (response) {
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
  state.$router.push("/DeviceModel/ModbusModel");
}
function handleSelectChange(fieldValue) {
  state.modbusConnectType = fieldValue;
}
const state: Record<string, DynamicValue> = { get $route() { return __route; }, get $router() { return __router; }, get $store() { return __vuex.store; }, get $refs() { return refs; }, get $t() { return __t; }, get $te() { return __te; }, get $tc() { return __t; }, get $i18n() { return __i18nProxy; }, get $EventBus() { return eventBus; }, get $emit() { return __emitDecl; }, get $form() { return { createForm: () => createLegacyForm() }; }, 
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
const refsList: Record<string, DynamicValue> = {};
const refs = new Proxy({}, { get(_target, key) {if (typeof key !== "string") return undefined;const holder = refsList[key];return holder ? holder.value : undefined;}, set(_target, key, value) {if (typeof key === "string" && refsList[key]) {refsList[key].value = value;return true;}return false;} });
  const __i18nProxy: DynamicValue = { get locale() { return __locale.value; }, set locale(v: DynamicValue) { __locale.value = v; }, t: (...args: DynamicValue[]) => (__t as DynamicValue)(...args) };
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
onMounted(function () {
  state.getConfigurationModel();
  state.getCommList();
});
onActivated(function () {
  state.getCommList();
});
defineExpose(state);</script>
<style src="@/styles/views/protocol/ModbusDetail.css"></style>
