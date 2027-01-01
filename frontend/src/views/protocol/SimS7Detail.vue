<template>
<a-card>
  <a-spin style="padding: 1px" :spinning="messageShowLoad" tip="Loading...">
    <a-form :form="form" @submit="onSubmit">
      <a-alert style="margin-bottom: 24px" type="error" :closable="true" :message="error" showIcon="" v-show="error">
      </a-alert>
      <a-form-item :label="$t('dataModel.modelName')" :labelCol="{span:7}" :wrapperCol="{span:10}">
        <a-input autocomplete="autocomplete" v-decorator="['name',{rules:[{required:true,message:$t('dataModel.modelName'),whitespace:true}]}]">
        </a-input>
      </a-form-item>
      <a-form-item :label="$t('dataModel.modelDec')" :labelCol="{span:7}" :wrapperCol="{span:10}">
        <a-textarea autocomplete="autocomplete" v-decorator="['dec',{rules:[{required:true,message:$t('dataModel.modelDec'),whitespace:true}]}]">
        </a-textarea>
      </a-form-item>
      <a-form-item :label="$t('device.deviceConfigurationModelName')" :labelCol="{span:7}" :wrapperCol="{span:10}">
        <a-select v-decorator="['configurationModel',{rules:[{required:false,message:$t('device.deviceConfigurationModelName')}]}]" @select="GetDisplayPage">
          <template v-for="(item, index) in configurationModel">
            <a-select-option :value="item.uuid" :key="index">
              {{ item.name }}</a-select-option>
            </template>
          </a-select>
        </a-form-item>
        <a-form-item :label="$t('device.deviceConfigurationPageName')" :labelCol="{span:7}" :wrapperCol="{span:10}">
          <a-select v-decorator="['configurationPageUUID',{rules:[{required:false,message:$t('device.deviceConfigurationPageName')}]}]">
            <template v-for="(item, index) in displayPageList">
              <a-select-option :value="item.value" :key="index">
                {{ item.label }}</a-select-option>
              </template>
            </a-select>
          </a-form-item>
          <a-form-item :labelCol="{span:7}" :wrapperCol="{span:10}">
            <span slot="label">
              {{ $t('dataModel.DataFormat') }}
              <a-tooltip :title="$t('dataModel.DataFormatTips')">
                <a-icon type="question-circle-o">
                </a-icon>
              </a-tooltip>
            </span>
            <a-select autocomplete="autocomplete" v-decorator="['DataFormat',{rules:[{required:true,message:$t('dataModel.DataFormat'),whitespace:true}]}]">
              <a-select-option value="BigEndian">
                {{ $t('dataModel.DataFormatBigEndian') }}</a-select-option>
                <a-select-option value="LittleEndian">
                  {{ $t('dataModel.DataFormatLittleEndian') }}</a-select-option>
                </a-select>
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

<script lang="ts">import { defineLooseComponent } from "@/utils/ComponentFactory";

// any-boundary: restored decompiled component script
import * as snmpApi from "@/api/services/SnmpApi";
import * as displayModelApi from "@/api/services/DisplayModelApi";
import * as s7Api from "@/api/services/S7Api";
export default defineLooseComponent({
  name: "ModbusModelImport",
  data: function(this: any) {
    return {
      error: "",
      configurationModel: [],
      displayPageList: [],
      messageShowLoad: false,
      form: this.$form.createForm(this)
    };
  },
  activated: function(this: any) {},
  mounted: function(this: any) {
    this.getConfigurationModel();
    this.getSingleModelDetail();
  },
  computed: {
    desc: function(this: any) {
      return this.$t("pageDesc");
    }
  },
  methods: {
    getConfigurationModel: function(this: any) {
      this.configurationModel = [];
      var componentInstance = this;
      displayModelApi.displayModelList({
        DisplayType: 1
      }).then(function(this: any, response?: any) {
        var resultRecord: any = {};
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
    },
    GetDisplayPage: function(this: any, itemValue?: any) {
      var muidRecord: Record<string, any> = {
          muid: itemValue
        },
        componentInstanceSecondary = this;
      displayModelApi.getDisplayModelLayerData(muidRecord).then(function(this: any, responseSecondary?: any) {
        if (componentInstanceSecondary.displayPageList = [], responseSecondary.data.code == 0) {
          var layerValue = responseSecondary.data.layer;
          if (!Array.isArray(layerValue)) layerValue = [];
          if (layerValue.length > 0) for (var numericValueSecondary = 0; numericValueSecondary < layerValue.length; numericValueSecondary++) {
            var resultRecordSecondary: any = {};
            resultRecordSecondary.label = layerValue[numericValueSecondary].PageName;
            resultRecordSecondary.value = layerValue[numericValueSecondary].PageId;
            resultRecordSecondary.pageType = layerValue[numericValueSecondary].PageType;
            resultRecordSecondary.pageModelUuid = layerValue[numericValueSecondary].modelId;
            componentInstanceSecondary.displayPageList.push(resultRecordSecondary);
          }
        }
      });
    },
    getSingleModelDetail: function(this: any) {
      var componentInstanceTertiary = this,
        uuidRecord: Record<string, any> = {
          uuid: this.$route.params.uid
        };
      this.messageShowLoad = true;
      snmpApi.snmpmodelget(uuidRecord).then(function(this: any, responseTertiary?: any) {
        componentInstanceTertiary.GetDisplayPage(responseTertiary.data.data.configUid);
        componentInstanceTertiary.messageShowLoad = false;
        componentInstanceTertiary.modbusConnectType = responseTertiary.data.data.modbusConnectType;
        setTimeout(function(this: any) {
          componentInstanceTertiary.form.setFieldsValue({
            name: responseTertiary.data.data.name,
            dec: responseTertiary.data.data.dec,
            timeout: String(responseTertiary.data.data.timeout == null ? "" : responseTertiary.data.data.timeout),
            DataFormat: responseTertiary.data.data.DataFormat,
            configurationModel: responseTertiary.data.data.configUid,
            configurationPageUUID: responseTertiary.data.data.PageUUID,
            modbusConnectType: responseTertiary.data.data.modbusConnectType
          });
          "Serial" == componentInstanceTertiary.modbusConnectType ? componentInstanceTertiary.form.setFieldsValue({
            ModbusType: responseTertiary.data.data.modbusConnectMode,
            SerialPort: responseTertiary.data.data.modbusCom,
            SerialPortBaud: String(responseTertiary.data.data.serialBaud == null ? "" : responseTertiary.data.data.serialBaud),
            SerialPortDataBit: String(responseTertiary.data.data.serialBits == null ? "" : responseTertiary.data.data.serialBits),
            SerialPortVerifyBit: responseTertiary.data.data.serialParity,
            SerialPortStopBit: responseTertiary.data.data.serialStopBits,
            SerialPortFlow: responseTertiary.data.data.serialFlow
          }) : componentInstanceTertiary.form.setFieldsValue({
            IpAddress: responseTertiary.data.data.modbusClientIpaddress,
            Port: String(responseTertiary.data.data.port == null ? "" : responseTertiary.data.data.port),
            ModbusType: responseTertiary.data.data.modbusConnectMode
          });
        }, 300);
      });
    },
    onSubmit: function(this: any, event?: any) {
      var componentInstanceQuaternary = this;
      event.preventDefault();
      var componentInstanceQuinary = this;
      this.form.validateFields(function(this: any, currentValue?: any) {
        if (!currentValue) {
          componentInstanceQuaternary.messageShowLoad = true;
          var uuidRecordSecondary: Record<string, any> = {
            uuid: componentInstanceQuaternary.$route.params.uid,
            data: {
              name: componentInstanceQuaternary.form.getFieldValue("name"),
              dec: componentInstanceQuaternary.form.getFieldValue("dec"),
              type: 15,
              DataFormat: componentInstanceQuaternary.form.getFieldValue("DataFormat"),
              configUid: componentInstanceQuaternary.form.getFieldValue("configurationModel"),
              PageUUID: componentInstanceQuaternary.form.getFieldValue("configurationPageUUID")
            }
          };
          s7Api.editS7Model(uuidRecordSecondary).then(function(this: any, responseQuaternary?: any) {
            componentInstanceQuinary.messageShowLoad = false;
            responseQuaternary.data.code == 200 ? componentInstanceQuinary.$message.success(componentInstanceQuinary.$t("dataModel.editSuccess"), 3) : componentInstanceQuinary.$message.error(componentInstanceQuinary.$t("dataModel.editFailed"), 3);
          }).catch(function(this: any) {
            componentInstanceQuinary.messageShowLoad = false;
            componentInstanceQuinary.$message.error(componentInstanceQuinary.$t("loginPage.serverError"), 3);
          });
        }
      });
    },
    onBlackCLK: function(this: any) {
      this.$router.push("/DeviceModel/SiemensS7Model");
    },
    handleSelectChange: function(this: any, fieldValue?: any) {
      this.modbusConnectType = fieldValue;
    }
  }
});
</script>
<style src="@/styles/views/protocol/SimS7Detail.css"></style>
