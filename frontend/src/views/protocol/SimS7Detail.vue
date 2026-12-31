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

<script>import * as snmpApi from "@/api/services/SnmpApi";
import * as displayModelApi from "@/api/services/DisplayModelApi";
import * as s7Api from "@/api/services/S7Api";
import * as componentNormalizer from "@/utils/modules/ComponentNormalizer";
export default {
  name: "ModbusModelImport",
  data: function () {
    return {
      error: "",
      configurationModel: [],
      displayPageList: [],
      messageShowLoad: false,
      form: this.$form.createForm(this)
    };
  },
  activated: function () {},
  mounted: function () {
    this.getConfigurationModel();
    this.getSingleModelDetail();
  },
  computed: {
    desc: function () {
      return this.$t("pageDesc");
    }
  },
  methods: {
    getConfigurationModel: function () {
      this.configurationModel = [];
      var componentInstance = this;
      displayModelApi.displayModelList({
        DisplayType: 1
      }).then(function (response) {
        var resultRecord = {};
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
    GetDisplayPage: function (itemValue) {
      var muidRecord = {
          muid: itemValue
        },
        componentInstanceSecondary = this;
      displayModelApi.getDisplayModelLayerData(muidRecord).then(function (responseSecondary) {
        if (componentInstanceSecondary.displayPageList = [], responseSecondary.data.code == 0) {
          var layerValue = responseSecondary.data.layer;
          if (!Array.isArray(layerValue)) layerValue = [];
          if (layerValue.length > 0) for (var numericValueSecondary = 0; numericValueSecondary < layerValue.length; numericValueSecondary++) {
            var resultRecordSecondary = {};
            resultRecordSecondary.label = layerValue[numericValueSecondary].PageName;
            resultRecordSecondary.value = layerValue[numericValueSecondary].PageId;
            resultRecordSecondary.pageType = layerValue[numericValueSecondary].PageType;
            resultRecordSecondary.pageModelUuid = layerValue[numericValueSecondary].modelId;
            componentInstanceSecondary.displayPageList.push(resultRecordSecondary);
          }
        }
      });
    },
    getSingleModelDetail: function () {
      var componentInstanceTertiary = this,
        uuidRecord = {
          uuid: this.$route.params.uid
        };
      this.messageShowLoad = true;
      snmpApi.snmpmodelget(uuidRecord).then(function (responseTertiary) {
        componentInstanceTertiary.GetDisplayPage(responseTertiary.data.data.configUid);
        componentInstanceTertiary.messageShowLoad = false;
        componentInstanceTertiary.modbusConnectType = responseTertiary.data.data.modbusConnectType;
        setTimeout(function () {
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
    onSubmit: function (event) {
      var componentInstanceQuaternary = this;
      event.preventDefault();
      var componentInstanceQuinary = this;
      this.form.validateFields(function (currentValue) {
        if (!currentValue) {
          componentInstanceQuaternary.messageShowLoad = true;
          var uuidRecordSecondary = {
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
          s7Api.editS7Model(uuidRecordSecondary).then(function (responseQuaternary) {
            componentInstanceQuinary.messageShowLoad = false;
            responseQuaternary.data.code == 200 ? componentInstanceQuinary.$message.success(componentInstanceQuinary.$t("dataModel.editSuccess"), 3) : componentInstanceQuinary.$message.error(componentInstanceQuinary.$t("dataModel.editFailed"), 3);
          }).catch(function () {
            componentInstanceQuinary.messageShowLoad = false;
            componentInstanceQuinary.$message.error(componentInstanceQuinary.$t("loginPage.serverError"), 3);
          });
        }
      });
    },
    onBlackCLK: function () {
      this.$router.push("/DeviceModel/SiemensS7Model");
    },
    handleSelectChange: function (fieldValue) {
      this.modbusConnectType = fieldValue;
    }
  }
};</script>
<style>
/* 反编译自原项目编译样式 chunk-08618c7d.css */
.week-mode {
  overflow: hidden;
  -webkit-filter: invert(80%);
  filter: invert(80%);
}
.beauty-scroll {
  -ms-overflow-style: none;
  position: relative;
}
.beauty-scroll::-webkit-scrollbar {
  width: 3px;
  height: 1px;
}
.beauty-scroll::-webkit-scrollbar-thumb {
  border-radius: 3px;
  background: #13c2c2;
}
.beauty-scroll::-webkit-scrollbar-track {
  -webkit-box-shadow: inset 0 0 1px rgba(0, 0, 0, 0);
  border-radius: 3px;
  background: #87e8de;
}
.ant-cascader-menu,
.ant-select-dropdown-menu,
.ant-select-tree {
  -ms-overflow-style: none;
}
.ant-cascader-menu::-webkit-scrollbar,
.ant-select-dropdown-menu::-webkit-scrollbar,
.ant-select-tree::-webkit-scrollbar {
  width: 3px;
  height: 1px;
}
.ant-cascader-menu::-webkit-scrollbar-thumb,
.ant-select-dropdown-menu::-webkit-scrollbar-thumb,
.ant-select-tree::-webkit-scrollbar-thumb {
  border-radius: 3px;
  background: #13c2c2;
}
.ant-cascader-menu::-webkit-scrollbar-track,
.ant-select-dropdown-menu::-webkit-scrollbar-track,
.ant-select-tree::-webkit-scrollbar-track {
  border-radius: 3px;
  background: #87e8de;
}
.ant-cascader-menu::-webkit-scrollbar-button,
.ant-select-dropdown-menu::-webkit-scrollbar-button,
.ant-select-tree::-webkit-scrollbar-button {
  display: none;
  width: 0;
  height: 0;
}
.split-right:not(:last-child) {
  border-right: 1px solid rgba(98, 98, 98, 0.2);
}
.disabled {
  cursor: not-allowed;
  color: rgba(0, 0, 0, 0.25);
  pointer-events: none;
}
#nprogress {
  pointer-events: none;
}
#nprogress .bar {
  background: #13c2c2;
  position: fixed;
  z-index: 1031;
  top: 0;
  left: 0;
  width: 100%;
  height: 2px;
}
#nprogress .peg {
  display: block;
  position: absolute;
  right: 0;
  width: 100px;
  height: 100%;
  -webkit-box-shadow: 0 0 10px #13c2c2, 0 0 5px #13c2c2;
  box-shadow: 0 0 10px #13c2c2, 0 0 5px #13c2c2;
  opacity: 1;
  -webkit-transform: rotate(3deg) translateY(-4px);
  transform: rotate(3deg) translateY(-4px);
}
#nprogress .spinner {
  display: block;
  position: fixed;
  z-index: 1031;
  top: 15px;
  right: 15px;
}
#nprogress .spinner-icon {
  width: 18px;
  height: 18px;
  -webkit-box-sizing: border-box;
  box-sizing: border-box;
  border: 2px solid transparent;
  border-top-color: #13c2c2;
  border-left-color: #13c2c2;
  border-radius: 50%;
  -webkit-animation: nprogress-spinner-80c6b85e 0.4s linear infinite;
  animation: nprogress-spinner-80c6b85e 0.4s linear infinite;
}
.nprogress-custom-parent {
  overflow: hidden;
  position: relative;
}
.nprogress-custom-parent #nprogress .bar,
.nprogress-custom-parent #nprogress .spinner {
  position: absolute;
}
@-webkit-keyframes nprogress-spinner-80c6b85e {
  0% {
    -webkit-transform: rotate(0deg);
  }
  to {
    -webkit-transform: rotate(1turn);
  }
}
@keyframes nprogress-spinner-80c6b85e {
  0% {
    -webkit-transform: rotate(0deg);
    transform: rotate(0deg);
  }
  to {
    -webkit-transform: rotate(1turn);
    transform: rotate(1turn);
  }
}
.search {
  margin-bottom: 54px;
}
.fold {
  width: calc(100% - 216px);
  display: inline-block;
}
.operator {
  margin-bottom: 18px;
}
@media screen and (max-width: 900px) {
  .fold {
    width: 100%;
  }
}
.editable-row-operations a {
  margin-right: 8px;
}
.ant-table-tbody > tr > td {
  padding: 1px 1px;
  overflow-wrap: break-word;
}
.ant-form-item {
  margin-bottom: 5px;
}
</style>
